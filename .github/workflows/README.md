# GitHub Actions Deployment

This repository uses GitHub Actions to automatically deploy the portfolio website to AWS S3 whenever code is pushed to the `main` branch.

## Setup Instructions

### 1. Create AWS IAM User for GitHub Actions

Create an IAM user with the following permissions:

```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "s3:PutObject",
                "s3:PutObjectAcl",
                "s3:GetObject",
                "s3:DeleteObject",
                "s3:ListBucket"
            ],
            "Resource": [
                "arn:aws:s3:::caitlinhalla.com",
                "arn:aws:s3:::caitlinhalla.com/*"
            ]
        },
        {
            "Effect": "Allow",
            "Action": [
                "cloudfront:CreateInvalidation"
            ],
            "Resource": "*"
        }
    ]
}
```

### 2. Add GitHub Secrets

Go to your GitHub repository → Settings → Secrets and variables → Actions, and add these secrets:

| Secret Name | Description | How to Get |
|-------------|-------------|------------|
| `AWS_ACCESS_KEY_ID` | AWS Access Key ID | From IAM user credentials |
| `AWS_SECRET_ACCESS_KEY` | AWS Secret Access Key | From IAM user credentials |
| `S3_BUCKET_NAME` | S3 bucket name | `caitlinhalla.com` |
| `CLOUDFRONT_DISTRIBUTION_ID` | CloudFront distribution ID | From Terraform output: `terraform output cloudfront_distribution_id` |

### 3. Get Required Values

If you've already deployed with Terraform, get the CloudFront distribution ID:

```bash
cd terraform
terraform output cloudfront_distribution_id
```

Copy this value and add it as the `CLOUDFRONT_DISTRIBUTION_ID` secret.

## Workflow Details

The deployment workflow:

1. **Triggers** on pushes to `main` branch or manual dispatch
2. **Builds** the React application using `yarn build`
3. **Syncs** the `dist` folder to S3 bucket
4. **Invalidates** CloudFront cache for instant updates
5. **Reports** deployment status

## Manual Deployment

You can also trigger deployments manually:

1. Go to Actions tab in GitHub
2. Select "Deploy to AWS S3" workflow
3. Click "Run workflow"
4. Choose the `main` branch and click "Run workflow"

## Deployment Status

- ✅ **Automatic**: Deploys on every merge to `main`
- ⚡ **Fast**: Typical deployment time: 2-3 minutes
- 🔄 **Cache**: CloudFront cache is automatically invalidated
- 📊 **Logs**: View deployment logs in GitHub Actions tab

## Troubleshooting

### Common Issues:

**❌ AWS Credentials Error**
- Verify secrets are correctly set in GitHub
- Check IAM user has required permissions

**❌ S3 Sync Fails**
- Ensure bucket name matches exactly
- Verify bucket exists and is accessible

**❌ CloudFront Invalidation Fails**
- Check distribution ID is correct
- Verify IAM user has CloudFront permissions

**❌ Build Fails**
- Check for TypeScript errors locally
- Ensure all dependencies are in package.json

### Debug Commands:

```bash
# Test build locally
yarn build

# Test AWS credentials
aws sts get-caller-identity

# Test S3 access
aws s3 ls s3://caitlinhalla.com

# Test CloudFront access
aws cloudfront list-distributions
```

## Security Notes

- AWS credentials are stored as encrypted GitHub secrets
- IAM user has minimal required permissions only
- No sensitive data is exposed in workflow logs
- All deployments are logged and auditable