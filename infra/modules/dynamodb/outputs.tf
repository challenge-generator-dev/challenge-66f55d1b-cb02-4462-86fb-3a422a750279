output "table_name" {
  description = "Nombre fisico de la tabla de ordenes. El servicio lo recibe mediante la variable de entorno DYNAMODB_TABLE_NAME."
  value       = aws_dynamodb_table.orders.name
}

output "table_arn" {
  description = "ARN de la tabla de ordenes. Se utiliza para construir politicas IAM limitadas al recurso y evitar permisos sobre otras tablas de la cuenta."
  value       = aws_dynamodb_table.orders.arn
}

output "table_id" {
  description = "Identificador del recurso administrado por Terraform. Es equivalente al nombre de la tabla y resulta util para dependencias explicitas entre modulos."
  value       = aws_dynamodb_table.orders.id
}

output "gsi_name" {
  description = "Nombre del indice entityType-createdAt-index que soporta las consultas de listado sin requerir operaciones Scan."
  value       = var.gsi_name
}

output "gsi_arn" {
  description = "ARN del indice secundario global. Puede entregarse al modulo del servicio para autorizar Query unicamente sobre la tabla y su indice."
  value       = "${aws_dynamodb_table.orders.arn}/index/${var.gsi_name}"
}