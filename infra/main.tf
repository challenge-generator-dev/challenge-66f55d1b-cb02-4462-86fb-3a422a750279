# Composición raíz del ambiente desplegado. Los recursos se definen dentro de
# módulos especializados; este archivo únicamente propaga configuración y
# conecta persistencia, servicio y observabilidad sin duplicar recursos.

module "dynamodb" {
  source = "./modules/dynamodb"

  project_name                  = var.project_name
  environment                   = var.environment
  table_name                    = var.table_name
  gsi_name                      = var.gsi_name
  billing_mode                  = var.billing_mode
  enable_point_in_time_recovery = var.enable_point_in_time_recovery
  enable_deletion_protection    = var.enable_deletion_protection
  kms_key_arn                   = var.kms_key_arn
  tags                          = var.tags
}

module "service" {
  source = "./modules/service"

  project_name = var.project_name
  environment  = var.environment
  aws_region   = var.aws_region

  # La identidad y el ARN de la tabla provienen del módulo de persistencia.
  # El servicio puede construir así permisos IAM acotados a esos recursos.
  table_name        = module.dynamodb.table_name
  table_arn         = module.dynamodb.table_arn
  gsi_name          = var.gsi_name
  dynamodb_endpoint = var.dynamodb_endpoint

  container_image   = var.container_image
  container_port    = var.container_port
  health_check_path = var.health_check_path
  cpu               = var.cpu
  memory            = var.memory
  desired_count     = var.desired_count

  vpc_id                     = var.vpc_id
  subnet_ids                 = var.subnet_ids
  assign_public_ip           = var.assign_public_ip
  allowed_ingress_cidr_blocks = var.allowed_ingress_cidr_blocks

  enable_deletion_protection = var.enable_deletion_protection
  log_retention_in_days      = var.log_retention_in_days
  enable_container_insights  = var.enable_container_insights
  cpu_alarm_threshold        = var.cpu_alarm_threshold
  alarm_actions              = var.alarm_actions
  tags                       = var.tags
}

module "observability" {
  source = "./modules/observability"

  project_name = var.project_name
  environment  = var.environment
  aws_region   = var.aws_region

  # Se entrega tanto la descripción agregada del workload como sus
  # identificadores individuales para que el dashboard y las alarmas
  # conserven una única fuente de verdad en el módulo del servicio.
  service_workload_resource  = module.service.service_workload_resource
  service_arn                = module.service.service_arn
  service_name               = module.service.service_name
  service_url                = module.service.service_url
  cluster_arn                = module.service.cluster_arn
  cluster_name               = module.service.cluster_name
  load_balancer_dns_name     = module.service.load_balancer_dns_name
  load_balancer_arn_suffix   = module.service.load_balancer_arn_suffix
  target_group_arn_suffix    = module.service.target_group_arn_suffix
  log_group_name             = module.service.log_group_name
  log_retention_in_days      = var.log_retention_in_days
  cpu_alarm_threshold        = var.cpu_alarm_threshold
  tags                       = var.tags
}