# Portfolio Site

1. Setup AWS credentials:

```shell
aws configure
```

2. Deploy infrastructure:

```shell
cd terraform
cp terraform.tfvars.example terraform.tfvars
terraform init
terraform apply
```

3. Update Namecheap nameservers with the Route 53 nameservers from output

4. Deploy your site:

```shell
./deploy.sh
```