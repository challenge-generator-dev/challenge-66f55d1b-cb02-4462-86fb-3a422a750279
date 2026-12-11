# Las salidas referencian los recursos reales definidos en main.tf del modulo.
# Los consumidores no reconstruyen nombres ni duplican la convencion interna,
# asi que los cambios internos se propagan sin romper la composicion de ambientes.

output "log_group_name" {
  description = "Nombre fisico del grupo de CloudWatch Logs creado para el servicio. Permite configurar el destino de logs sin acoplar al consumidor con la convencion interna de nombres del modulo."
  value       = aws_cloudwatch_log_group.service.name
}

output "log_group_arn" {
  description = "ARN del grupo de CloudWatch Logs del servicio. Util para politicas IAM y automatizaciones que necesitan referenciar el destino de logs."
  value       = aws_cloudwatch_log_group.service.arn
}

output "dashboard_name" {
  description = "Nombre del tablero de CloudWatch que muestra la salud del servicio, las metricas de ECS, del balanceador y los logs de la aplicacion."
  value       = aws_cloudwatch_dashboard.service[*].dashboard_name
}

output "dashboard_arn" {
  description = "ARN del tablero de CloudWatch creado para observar la salud del servicio. Puede utilizarse en automatizaciones, politicas o documentacion operativa sin exponer credenciales ni datos de las ordenes."
  value       = aws_cloudwatch_dashboard.service[*].dashboard_arn
}