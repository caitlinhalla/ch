# Portfolio Website Infrastructure

This Terraform configuration deploys Caitlin Halla's portfolio website to AWS using:

- **S3** - Static website hosting
- **CloudFront** - CDN for global distribution and HTTPS
- **Route 53** - DNS management
- **ACM** - SSL/TLS certificates

## Prerequisites

1. **AWS CLI** configured with appropriate credentials
2. **Terraform** installed (>= 1.0)
3. **Domain ownership** of `caitlinhalla.com` at Namecheap

## Setup Instructions

### 1. Configure Terraform Variables

```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your specific values
```

### 2. Initialize and Plan

```bash
terraform init
terraform plan
```

### 3. Deploy Infrastructure

```bash
terraform apply
```

### 4. Update Namecheap DNS

After deployment, update your Namecheap domain's nameservers with the Route 53 nameservers from the output:

```bash
terraform output route53_name_servers
```

In Namecheap:
1. Go to Domain List → Manage
2. Select "Custom DNS" 
3. Add the 4 nameservers from the Terraform output

### 5. Deploy Website Content

Build and upload your React app:

```bash
# From the project root
yarn build

# Upload to S3
aws s3 sync ./dist s3://caitlinhalla.com --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation \
  --distribution-id $(terraform output -raw cloudfront_distribution_id) \
  --paths "/*"
```

## Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Namecheap     │────│    Route 53      │────│   CloudFront    │
│   (DNS)         │    │   (DNS Records)  │    │     (CDN)       │
└─────────────────┘    └──────────────────┘    └─────────────────┘
                                                         │
                                                         │
                                               ┌─────────────────┐
                                               │       S3        │
                                               │  (Static Files) │
                                               └─────────────────┘
```

## Features

- **HTTPS by default** with automatic certificate management
- **Global CDN** with CloudFront for fast loading worldwide
- **SPA routing support** with proper error page handling
- **Security best practices** with OAC and bucket policies
- **Cost optimization** with intelligent caching rules

## Cost Considerations

- **Route 53**: ~$0.50/month per hosted zone
- **S3**: ~$0.023/GB/month for storage
- **CloudFront**: Free tier includes 1TB/month transfer
- **ACM**: Free SSL certificates

Expected monthly cost: **$2-10** depending on traffic.

## Deployment Automation

Consider setting up GitHub Actions for automatic deployments:

```yaml
# .github/workflows/deploy.yml
name: Deploy to AWS
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: yarn install
      - run: yarn build
      - uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1
      - run: aws s3 sync ./dist s3://caitlinhalla.com --delete
      - run: aws cloudfront create-invalidation --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} --paths "/*"
```

## Troubleshooting

### Certificate Validation Issues
- Ensure you're running `terraform apply` in us-east-1 region
- DNS validation can take 5-10 minutes

### Nameserver Propagation
- DNS changes can take up to 48 hours to propagate globally
- Use `dig caitlinhalla.com NS` to check propagation

### Build Issues
- Ensure `yarn build` creates a `dist` folder with `index.html`
- Check that the build output is production-ready

## Security Notes

- S3 bucket is private with CloudFront-only access
- All traffic is redirected to HTTPS
- CloudFront includes security headers
- No public S3 bucket policies