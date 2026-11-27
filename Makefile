# Configuration
DOMAIN_NAME ?= caitlinhalla.com
S3_BUCKET ?= $(DOMAIN_NAME)
CLOUDFRONT_DISTRIBUTION_ID ?= $(shell terraform output -raw cloudfront_distribution_id 2>/dev/null || echo "")
AWS_REGION ?= us-west-2
BUILD_DIR ?= dist

# Colors for output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[0;33m
BLUE := \033[0;34m
NC := \033[0m # No Color

# Default target
.PHONY: help
help: ## Show this help message
	@echo "$(BLUE)Available targets:$(NC)"
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-20s$(NC) %s\n", $$1, $$2}'

# Prerequisites check
.PHONY: check-prereqs
check-prereqs: ## Check if required tools are installed
	@echo "$(BLUE)Checking prerequisites...$(NC)"
	@command -v node >/dev/null 2>&1 || { echo "$(RED)Error: Node.js is required$(NC)"; exit 1; }
	@command -v npm >/dev/null 2>&1 || { echo "$(RED)Error: npm is required$(NC)"; exit 1; }
	@command -v aws >/dev/null 2>&1 || { echo "$(RED)Error: AWS CLI is required$(NC)"; exit 1; }
	@command -v terraform >/dev/null 2>&1 || { echo "$(RED)Error: Terraform is required$(NC)"; exit 1; }
	@echo "$(GREEN)All prerequisites satisfied$(NC)"

# Check AWS credentials
.PHONY: check-aws
check-aws: ## Check AWS credentials
	@echo "$(BLUE)Checking AWS credentials...$(NC)"
	@aws sts get-caller-identity >/dev/null 2>&1 || { echo "$(RED)Error: AWS credentials not configured$(NC)"; exit 1; }
	@echo "$(GREEN)AWS credentials OK$(NC)"

# Install dependencies
.PHONY: install
install: check-prereqs ## Install npm dependencies
	@echo "$(BLUE)Installing dependencies...$(NC)"
	yarn install
	@echo "$(GREEN)Dependencies installed$(NC)"

# Build the application
.PHONY: build
build: check-prereqs ## Build the Vite application
	@echo "$(BLUE)Building application...$(NC)"
	yarn run build
	@echo "$(GREEN)Build completed$(NC)"

# Lint (ESLint incl. jsx-a11y rules)
.PHONY: lint
lint: check-prereqs ## Run ESLint, including accessibility rules
	yarn lint

# Accessibility tests (axe + keyboard checks against the production build)
.PHONY: test-a11y
test-a11y: check-prereqs ## Run Playwright + axe accessibility tests
	yarn playwright install chromium
	yarn test:a11y

# Regenerate responsive portrait images from public/ch.png
.PHONY: portrait
portrait: check-prereqs ## Regenerate portrait AVIF/WebP from public/images/ch.png
	node scripts/portrait.mjs

# Clean build artifacts
.PHONY: clean
clean: ## Clean build artifacts
	@echo "$(BLUE)Cleaning build artifacts...$(NC)"
	rm -rf $(BUILD_DIR)
	rm -rf node_modules/.vite
	@echo "$(GREEN)Clean completed$(NC)"

# Terraform operations
.PHONY: tf-init
tf-init: check-prereqs check-aws ## Initialize Terraform
	@echo "$(BLUE)Initializing Terraform...$(NC)"
	terraform init
	@echo "$(GREEN)Terraform initialized$(NC)"

.PHONY: tf-plan
tf-plan: tf-init ## Plan Terraform changes
	@echo "$(BLUE)Planning Terraform changes...$(NC)"
	@if [ -z "$(DOMAIN_NAME)" ] || [ "$(DOMAIN_NAME)" = "example.com" ]; then \
		echo "$(RED)Error: Please set DOMAIN_NAME variable$(NC)"; \
		echo "$(YELLOW)Usage: make tf-plan DOMAIN_NAME=yourdomain.com$(NC)"; \
		exit 1; \
	fi
	terraform plan -var="domain_name=$(DOMAIN_NAME)" -var="aws_region=$(AWS_REGION)"

.PHONY: tf-apply
tf-apply: tf-init ## Apply Terraform changes
	@echo "$(BLUE)Applying Terraform changes...$(NC)"
	@if [ -z "$(DOMAIN_NAME)" ] || [ "$(DOMAIN_NAME)" = "example.com" ]; then \
		echo "$(RED)Error: Please set DOMAIN_NAME variable$(NC)"; \
		echo "$(YELLOW)Usage: make tf-apply DOMAIN_NAME=yourdomain.com$(NC)"; \
		exit 1; \
	fi
	terraform apply -var="domain_name=$(DOMAIN_NAME)" -var="aws_region=$(AWS_REGION)"
	@echo "$(GREEN)Infrastructure deployed$(NC)"
	@echo "$(YELLOW)Don't forget to update nameservers in Namecheap:$(NC)"
	@terraform output -raw route53_name_servers

.PHONY: tf-destroy
tf-destroy: check-aws ## Destroy Terraform infrastructure
	@echo "$(RED)WARNING: This will destroy all infrastructure!$(NC)"
	@read -p "Are you sure? (y/N): " confirm && [ "$$confirm" = "y" ] || exit 1
	terraform destroy -var="domain_name=$(DOMAIN_NAME)" -var="aws_region=$(AWS_REGION)"

# S3 sync
.PHONY: sync-s3
sync-s3: check-aws ## Sync files to S3 bucket
	@echo "$(BLUE)Syncing files to S3...$(NC)"
	@if [ ! -d "$(BUILD_DIR)" ]; then \
		echo "$(RED)Error: Build directory $(BUILD_DIR) not found. Run 'make build' first$(NC)"; \
		exit 1; \
	fi
	@if [ -z "$(S3_BUCKET)" ]; then \
		echo "$(RED)Error: S3_BUCKET not set$(NC)"; \
		exit 1; \
	fi
	aws s3 sync $(BUILD_DIR)/ s3://$(S3_BUCKET)/ \
		--delete \
		--cache-control "public,max-age=31536000,immutable" \
		--exclude "*.html" \
		--exclude "*.json"
	aws s3 sync $(BUILD_DIR)/ s3://$(S3_BUCKET)/ \
		--delete \
		--cache-control "public,max-age=0,must-revalidate" \
		--exclude "*" \
		--include "*.html" \
		--include "*.json"
	@echo "$(GREEN)S3 sync completed$(NC)"

# CloudFront invalidation
.PHONY: invalidate-cache
invalidate-cache: check-aws ## Invalidate CloudFront cache
	@echo "$(BLUE)Invalidating CloudFront cache...$(NC)"
	@if [ -z "$(CLOUDFRONT_DISTRIBUTION_ID)" ]; then \
		echo "$(RED)Error: CLOUDFRONT_DISTRIBUTION_ID not found$(NC)"; \
		echo "$(YELLOW)Run terraform first or set CLOUDFRONT_DISTRIBUTION_ID manually$(NC)"; \
		exit 1; \
	fi
	aws cloudfront create-invalidation \
		--distribution-id $(CLOUDFRONT_DISTRIBUTION_ID) \
		--paths "/*" \
		--no-cli-pager
	@echo "$(GREEN)Cache invalidation started$(NC)"

# Deploy pipeline
.PHONY: deploy
deploy: build sync-s3 invalidate-cache ## Build and deploy the site
	@echo "$(GREEN)Deployment completed successfully!$(NC)"
	@echo "$(BLUE)Website URL: https://$(DOMAIN_NAME)$(NC)"

# Quick deploy (skip build)
.PHONY: deploy-fast
deploy-fast: sync-s3 invalidate-cache ## Deploy without building (use existing build)
	@echo "$(GREEN)Fast deployment completed!$(NC)"

# Development build and local preview
.PHONY: dev
dev: check-prereqs ## Start development server
	@echo "$(BLUE)Starting development server...$(NC)"
	yarn run dev

# Preview production build locally
.PHONY: preview
preview: build ## Preview production build locally
	@echo "$(BLUE)Starting preview server...$(NC)"
	yarn run preview

# Check website status
.PHONY: status
status: ## Check website and infrastructure status
	@echo "$(BLUE)Checking website status...$(NC)"
	@if [ -n "$(DOMAIN_NAME)" ] && [ "$(DOMAIN_NAME)" != "example.com" ]; then \
		echo "Testing website: https://$(DOMAIN_NAME)"; \
		curl -s -o /dev/null -w "HTTP Status: %{http_code}\nResponse Time: %{time_total}s\n" https://$(DOMAIN_NAME) || echo "$(RED)Website unreachable$(NC)"; \
	fi
	@if [ -n "$(CLOUDFRONT_DISTRIBUTION_ID)" ]; then \
		echo "CloudFront Distribution: $(CLOUDFRONT_DISTRIBUTION_ID)"; \
		aws cloudfront get-distribution --id $(CLOUDFRONT_DISTRIBUTION_ID) --query 'Distribution.Status' --output text 2>/dev/null || echo "$(RED)Distribution not found$(NC)"; \
	fi

# Show terraform outputs
.PHONY: outputs
outputs: ## Show Terraform outputs
	@echo "$(BLUE)Terraform outputs:$(NC)"
	@terraform output 2>/dev/null || echo "$(YELLOW)No Terraform state found$(NC)"

# Complete setup from scratch
.PHONY: setup
setup: install tf-apply ## Complete setup: install deps and deploy infrastructure
	@echo "$(GREEN)Setup completed!$(NC)"
	@echo "$(YELLOW)Next steps:$(NC)"
	@echo "1. Update nameservers in Namecheap with:"
	@terraform output -raw route53_name_servers 2>/dev/null || echo "   (run 'make outputs' to see nameservers)"
	@echo "2. Wait for DNS propagation (5-60 minutes)"
	@echo "3. Run 'make deploy' to build and deploy your site"

# Full deployment pipeline
.PHONY: full-deploy
full-deploy: check-prereqs check-aws tf-apply deploy ## Complete deployment: infrastructure + site
	@echo "$(GREEN)Full deployment completed!$(NC)"

# Configuration template
.PHONY: config
config: ## Show configuration template
	@echo "$(BLUE)Configuration variables:$(NC)"
	@echo "DOMAIN_NAME=$(DOMAIN_NAME)"
	@echo "S3_BUCKET=$(S3_BUCKET)"
	@echo "AWS_REGION=$(AWS_REGION)"
	@echo "CLOUDFRONT_DISTRIBUTION_ID=$(CLOUDFRONT_DISTRIBUTION_ID)"
	@echo ""
	@echo "$(YELLOW)Example usage:$(NC)"
	@echo "make deploy DOMAIN_NAME=mysite.com"
	@echo "make tf-apply DOMAIN_NAME=mysite.com AWS_REGION=us-east-1"