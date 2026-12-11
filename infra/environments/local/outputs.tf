# Salidas del entorno local. Estos valores permiten conectar la API de ordenes
# con el emulador de DynamoDB y verificar el despliegue sin inspeccionar la
# consola de AWS ni el estado de Terraform.

output "dynamodb_table_name" {
  description = "Nombre real de la tabla creada en DynamoDB Local. La aplicacion lo recibe como DYNAMODB_TABLE_NAME."
  value       = module.dynamodb.table_name
}

output "dynamodb_table_arn" {
  description = "ARN reportado por el emulador para la tabla de ordenes. Es util para validar la paridad de nombres con el entorno raiz."
  value       = module.dynamodb.table_arn
}

output "dynamodb_endpoint" {
  description = "Endpoint HTTP del emulador local. Solo debe configurarse en desarrollo; en AWS el SDK resuelve el endpoint regional estandar."
  value       = "http://localhost:8000"
}

output "aws_region" {
  description = "Region que la aplicacion utiliza para construir el cliente de DynamoDB, aunque las credenciales sean locales."
  value       = var.aws_region
}

output "service_name" {
  description = "Nombre logico del servicio local. Se usa para identificar el contenedor y los recursos asociados."
  value       = var.service_name
}

output "service_url" {
  description = "URL base para invocar la API en la maquina del desarrollador."
  value       = "http://localhost:${var.service_port}"
}

output "service_port" {
  description = "Puerto publicado por el servicio local para las peticiones HTTP de la API de ordenes."
  value       = var.service_port
}

output "container_image" {
  description = "Imagen que ejecuta el servicio local. Permite confirmar que se esta probando la version esperada del artefacto."
  value       = var.container_image
}

output "desired_count" {
  description = "Cantidad de instancias configurada para el servicio local. En desarrollo normalmente basta con una."
  value       = var.desired_count
}

output "application_environment" {
  description = "Variables de entorno no sensibles que deben entregarse a la API para que apunte a la tabla y al endpoint locales."
  value = {
    AWS_REGION          = var.aws_region
    DYNAMODB_TABLE_NAME = module.dynamodb.table_name
    DYNAMODB_ENDPOINT   = "http://localhost:8000"
    SERVICE_PORT        = tostring(var.service_port)
  }
}