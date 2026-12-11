terraform {
  required_version = ">= 1.9.0, < 2.0.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "= 5.100.0"
    }
  }
}

# El entorno local reutiliza el mismo modulo de DynamoDB que los ambientes AWS,
# pero dirige unicamente las operaciones del proveedor hacia DynamoDB Local.
# La API se ejecuta desde el IDE o mediante el componente infra-local; no se
# crean clusters, balanceadores ni otros recursos que no son necesarios para
# desarrollar y probar el CRUD en una estacion de trabajo.
provider "aws" {
  region = var.aws_region

  access_key = "test"
  secret_key = "test"

  skip_credentials_validation = true
  skip_metadata_api_check     = true
  skip_requesting_account_id  = true

  endpoints {
    dynamodb = var.dynamodb_endpoint
  }
}

locals {
  common_tags = merge(
    var.tags,
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "Terraform"
      Purpose     = "local-development"
    }
  )
}

module "dynamodb" {
  source = "../../modules/dynamodb"

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = var.table_name
  gsi_name                      = var.gsi_name
  billing_mode                  = "PAY_PER_REQUEST"
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  enable_deletion_protection    = var.enable_deletion_protection
  tags                          = local.common_tags
}