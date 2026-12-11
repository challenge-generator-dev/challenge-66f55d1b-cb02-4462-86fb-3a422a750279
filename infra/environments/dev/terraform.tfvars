# Valores del ambiente de desarrollo. No incluir credenciales ni secretos:
# la autenticación se resuelve mediante el proveedor y la cadena estándar de AWS.
project_name = "orders-api"
environment  = "dev"
aws_region   = "us-east-1"

table_name                  = "orders-dev"
gsi_name                    = "entityType-createdAt-index"
billing_mode                = "PAY_PER_REQUEST"
enable_point_in_time_recovery = true
enable_deletion_protection    = false
kms_key_arn                   = null

container_image  = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
container_port   = 8080
health_check_path = "/"
cpu              = 256
memory           = 512
desired_count    = 1

vpc_id                      = null
subnet_ids                  = []
assign_public_ip            = true
allowed_ingress_cidr_blocks = ["0.0.0.0/0"]

dynamodb_endpoint        = null
log_retention_in_days    = 7
enable_container_insights = false
cpu_alarm_threshold      = 80
alarm_actions            = []

tags = {
  Owner       = "platform-team"
  CostCenter  = "engineering"
  Purpose     = "orders-api-development"
  DataClass   = "non-production"
}