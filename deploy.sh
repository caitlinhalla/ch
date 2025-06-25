#!/bin/bash

# Portfolio Website Deployment Script
# This script builds the React app and deploys it to AWS S3 + CloudFront

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Please run this script from the project root."
    exit 1
fi

# Check if terraform directory exists
if [ ! -d "terraform" ]; then
    print_error "terraform directory not found. Please ensure infrastructure is set up."
    exit 1
fi

# Get CloudFront distribution ID from Terraform output
print_status "Getting CloudFront distribution ID..."
cd terraform
if [ ! -f "terraform.tfstate" ]; then
    print_error "Terraform state not found. Please run 'terraform apply' first."
    exit 1
fi

DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id 2>/dev/null)
BUCKET_NAME=$(terraform output -raw s3_bucket_name 2>/dev/null)

if [ -z "$DISTRIBUTION_ID" ] || [ -z "$BUCKET_NAME" ]; then
    print_error "Could not get AWS resource information from Terraform. Please check your Terraform state."
    exit 1
fi

print_success "Found CloudFront distribution: $DISTRIBUTION_ID"
print_success "Found S3 bucket: $BUCKET_NAME"

cd ..

# Build the React application
print_status "Building React application..."
if ! yarn build; then
    print_error "Build failed. Please fix build errors and try again."
    exit 1
fi

print_success "Build completed successfully"

# Check if dist directory exists and has content
if [ ! -d "dist" ] || [ ! -f "dist/index.html" ]; then
    print_error "Build output not found. Expected dist/index.html to exist."
    exit 1
fi

print_status "Build output verified"

# Check AWS CLI credentials
print_status "Checking AWS CLI configuration..."
if ! aws sts get-caller-identity > /dev/null 2>&1; then
    print_error "AWS CLI not configured or credentials invalid. Please run 'aws configure'."
    exit 1
fi

print_success "AWS credentials verified"

# Upload files to S3
print_status "Uploading files to S3 bucket: $BUCKET_NAME"
if ! aws s3 sync ./dist s3://$BUCKET_NAME --delete --exact-timestamps; then
    print_error "S3 upload failed"
    exit 1
fi

print_success "Files uploaded to S3"

# Create CloudFront invalidation
print_status "Creating CloudFront invalidation..."
INVALIDATION_ID=$(aws cloudfront create-invalidation \
    --distribution-id $DISTRIBUTION_ID \
    --paths "/*" \
    --query 'Invalidation.Id' \
    --output text)

if [ $? -eq 0 ]; then
    print_success "CloudFront invalidation created: $INVALIDATION_ID"
    print_status "Invalidation typically takes 1-5 minutes to complete"
else
    print_warning "CloudFront invalidation failed, but deployment may still work"
fi

# Show deployment summary
echo ""
echo "🚀 Deployment Summary:"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Build completed successfully"
echo "✅ Files uploaded to S3: s3://$BUCKET_NAME"
echo "✅ CloudFront invalidation created: $INVALIDATION_ID"
echo ""
echo "🌐 Your website should be available at:"
echo "   https://caitlinhalla.com"
echo "   https://www.caitlinhalla.com"
echo ""
echo "⏱️  Note: Changes may take 1-5 minutes to propagate globally"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"