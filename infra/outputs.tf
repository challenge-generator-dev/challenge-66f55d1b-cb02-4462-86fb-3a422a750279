# Salidas de la composición raíz. Permiten que un pipeline, otro módulo o una
# verificación posterior al despliegue conozca los recursos sin inspeccionar
# el estado interno de Terraform.

output "dynamodb_table_name" {
  description = "Nombre físico de la tabla de órdenes creada por el módulo de persistencia."
  value       = module.dynamodb.table_name
}

output "dynamodb_table_arn" {
  description = "ARN de la tabla de órdenes utilizado por las políticas IAM del servicio."
  value       = module.dynamodb.table_arn
}

output "dynamodb_gsi_name" {
  description = "Nombre del índice que soporta las consultas de listado por tipo de entidad y fecha."
  value       = module.dynamodb.gsi_name
}

output "dynamodb_gsi_arn" {
  description = "ARN del índice secundario global autorizado para operaciones Query."
  value       = module.dynamodb.gsi_arn
}

output "service_arn" {
  description = "ARN del servicio desplegado en ECS."
  value       = module.service.service_arn
}

output "service_name" {
  description = "Nombre del servicio de órdenes dentro del cluster."
  value       = module.service.service_name
}

output "service_url" {
  description = "URL pública del balanceador que expone la API de órdenes."
  value       = module.service.service_url
}

output "service_endpoint" {
  description = "Endpoint de conexión publicado por el módulo del servicio."
  value       = module.service.service_endpoint
}

output "load_balancer_dns_name" {
  description = "Nombre DNS del balanceador de carga asociado al servicio."
  value       = module.service.load_balancer_dns_name
}

output "ecs_cluster_arn" {
  description = "ARN del cluster ECS que ejecuta las tareas de la API."
  value       = module.service.cluster_arn
}

output "ecs_cluster_name" {
  description = "Nombre del cluster ECS utilizado para localizar métricas y tareas."
  value       = module.service.cluster_name
}

output "ecs_task_definition_arn" {
  description = "ARN de la definición de tarea activa que referencia la imagen del contenedor."
  value       = module.service.task_definition_arn
}

output "application_log_group_name" {
  description = "Grupo de CloudWatch donde el contenedor escribe los logs de la aplicación."
  value       = module.service.log_group_name
}

output "observability_log_group_name" {
  description = "Grupo de logs administrado por el módulo de observabilidad."
  value       = module.observability.log_group_name
}

output "observability_dashboard_arn" {
  description = "ARN del dashboard de CloudWatch con las señales operativas del servicio."
  value       = module.observability.dashboard_arn
}

output "task_role_arn" {
  description = "Rol IAM que las tareas asumen para acceder exclusivamente a los recursos autorizados."
  value       = module.service.task_role_arn
}