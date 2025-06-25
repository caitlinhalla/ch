# IAM resources for GitHub Actions deployment
# This file creates the necessary IAM user and policies for GitHub Actions to deploy to S3 and invalidate CloudFront

# IAM User for GitHub Actions
resource "aws_iam_user" "github_actions" {
  name = "${var.domain_name}-github-actions"
  path = "/"

  tags = {
    Name        = "GitHub Actions Deployment User"
    Environment = var.environment
    Purpose     = "Automated deployment from GitHub"
  }
}

# IAM Access Key for GitHub Actions User
resource "aws_iam_access_key" "github_actions" {
  user = aws_iam_user.github_actions.name
}

# IAM Policy for S3 Operations
resource "aws_iam_policy" "github_actions_s3" {
  name        = "${var.domain_name}-github-actions-s3"
  path        = "/"
  description = "S3 permissions for GitHub Actions deployment"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "s3:PutObject",
          "s3:PutObjectAcl",
          "s3:GetObject",
          "s3:DeleteObject",
          "s3:ListBucket"
        ]
        Resource = [
          aws_s3_bucket.website_bucket.arn,
          "${aws_s3_bucket.website_bucket.arn}/*"
        ]
      }
    ]
  })

  tags = {
    Name        = "GitHub Actions S3 Policy"
    Environment = var.environment
  }
}

# IAM Policy for CloudFront Operations
resource "aws_iam_policy" "github_actions_cloudfront" {
  name        = "${var.domain_name}-github-actions-cloudfront"
  path        = "/"
  description = "CloudFront permissions for GitHub Actions deployment"

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "cloudfront:CreateInvalidation"
        ]
        Resource = aws_cloudfront_distribution.website_distribution.arn
      }
    ]
  })

  tags = {
    Name        = "GitHub Actions CloudFront Policy"
    Environment = var.environment
  }
}

# Attach S3 Policy to User
resource "aws_iam_user_policy_attachment" "github_actions_s3" {
  user       = aws_iam_user.github_actions.name
  policy_arn = aws_iam_policy.github_actions_s3.arn
}

# Attach CloudFront Policy to User
resource "aws_iam_user_policy_attachment" "github_actions_cloudfront" {
  user       = aws_iam_user.github_actions.name
  policy_arn = aws_iam_policy.github_actions_cloudfront.arn
}