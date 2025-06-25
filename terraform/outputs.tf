output "s3_bucket_name" {
  description = "Name of the S3 bucket"
  value       = aws_s3_bucket.website_bucket.bucket
}

output "s3_bucket_arn" {
  description = "ARN of the S3 bucket"
  value       = aws_s3_bucket.website_bucket.arn
}

output "cloudfront_distribution_id" {
  description = "ID of the CloudFront distribution"
  value       = aws_cloudfront_distribution.website_distribution.id
}

output "cloudfront_distribution_arn" {
  description = "ARN of the CloudFront distribution"
  value       = aws_cloudfront_distribution.website_distribution.arn
}

output "cloudfront_domain_name" {
  description = "Domain name of the CloudFront distribution"
  value       = aws_cloudfront_distribution.website_distribution.domain_name
}

output "route53_zone_id" {
  description = "Route 53 hosted zone ID"
  value       = aws_route53_zone.main.zone_id
}

output "route53_name_servers" {
  description = "Route 53 name servers (update these in Namecheap)"
  value       = aws_route53_zone.main.name_servers
}

output "acm_certificate_arn" {
  description = "ARN of the ACM certificate"
  value       = aws_acm_certificate_validation.ssl_validation.certificate_arn
}

output "website_url" {
  description = "URL of the website"
  value       = "https://${var.domain_name}"
}

output "github_actions_aws_access_key_id" {
  description = "AWS Access Key ID for GitHub Actions (add to GitHub secrets)"
  value       = aws_iam_access_key.github_actions.id
  sensitive   = true
}

output "github_actions_aws_secret_access_key" {
  description = "AWS Secret Access Key for GitHub Actions (add to GitHub secrets)"
  value       = aws_iam_access_key.github_actions.secret
  sensitive   = true
}

output "github_secrets_setup" {
  description = "GitHub Secrets setup instructions"
  value = <<-EOT
    GitHub Secrets Setup:
    
    Add these secrets to your GitHub repository (Settings → Secrets and variables → Actions):
    
    AWS_ACCESS_KEY_ID: ${aws_iam_access_key.github_actions.id}
    AWS_SECRET_ACCESS_KEY: [SENSITIVE - Use: terraform output github_actions_aws_secret_access_key]
    S3_BUCKET_NAME: ${aws_s3_bucket.website_bucket.bucket}
    CLOUDFRONT_DISTRIBUTION_ID: ${aws_cloudfront_distribution.website_distribution.id}
  EOT
}

output "deployment_instructions" {
  description = "Instructions for deploying the website"
  value = <<-EOT
    Deployment Instructions:
    
    AUTOMATED (Recommended):
    1. Push code to main branch - GitHub Actions will automatically deploy
    
    MANUAL:
    1. Build your React app:
       yarn build
    
    2. Upload the built files to S3:
       aws s3 sync ./dist s3://${aws_s3_bucket.website_bucket.bucket} --delete
    
    3. Invalidate CloudFront cache:
       aws cloudfront create-invalidation --distribution-id ${aws_cloudfront_distribution.website_distribution.id} --paths "/*"
    
    4. Update Namecheap nameservers with these values:
       ${join("\n       ", aws_route53_zone.main.name_servers)}
  EOT
}