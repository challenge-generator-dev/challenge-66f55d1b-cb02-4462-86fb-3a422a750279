# El workload es el servicio ECS. Las salidas individuales y el contrato compuesto
# evitan que los modulos consumidores conozcan la implementacion interna del servicio.
# En el provider AWS el ARN del aws_ecs_service se expone en el atributo "id".

output "service_arn" {
  description = "ARN del servicio ECS Fargate que ejecuta la API de ordenes."
  value       = aws_ecs_service.service.id
}

output "service_name" {
  description = "Nombre del servicio ECS utilizado por las metricas y el tablero de CloudWatch."
  value       = aws_ecs_service.service.name
}

output "service_url" {
  description = "URL HTTP publica del balanceador que expone la API de ordenes."
  value       = "http://${aws_lb.service.dns_name}"
}

output "service_endpoint" {
  description = "Alias del endpoint publico del servicio para consumidores que usan la convencion endpoint."
  value       = "http://${aws_lb.service.dns_name}"
}

output "load_balancer_dns_name" {
  description = "Nombre DNS del Application Load Balancer asociado al servicio."
  value       = aws_lb.service.dns_name
}

output "load_balancer_arn" {
  description = "ARN del Application Load Balancer del servicio."
  value       = aws_lb.service.arn
}

output "load_balancer_arn_suffix" {
  description = "Sufijo del balanceador requerido por las metricas AWS/ApplicationELB de CloudWatch."
  value       = aws_lb.service.arn_suffix
}

output "target_group_arn" {
  description = "ARN del target group que registra las tareas Fargate."
  value       = aws_lb_target_group.service.arn
}

output "target_group_arn_suffix" {
  description = "Sufijo del target group requerido para las metricas de salud y errores del balanceador."
  value       = aws_lb_target_group.service.arn_suffix
}

output "cluster_arn" {
  description = "ARN del cluster ECS donde se ejecuta el workload."
  value       = aws_ecs_cluster.service.arn
}

output "cluster_name" {
  description = "Nombre del cluster ECS requerido como dimension de las metricas del servicio."
  value       = aws_ecs_cluster.service.name
}

output "task_definition_arn" {
  description = "ARN de la definicion de tarea activa del servicio."
  value       = aws_ecs_task_definition.service.arn
}

output "log_group_name" {
  description = "Nombre del grupo de logs de aplicacion configurado en la definicion del contenedor."
  value       = aws_cloudwatch_log_group.service.name
}

output "log_group_arn" {
  description = "ARN del grupo de logs de aplicacion del servicio."
  value       = aws_cloudwatch_log_group.service.arn
}

output "service_security_group_id" {
  description = "Security group asociado a las tareas Fargate."
  value       = aws_security_group.service.id
}

output "alb_security_group_id" {
  description = "Security group asociado al listener HTTP del balanceador."
  value       = aws_security_group.alb.id
}

output "task_role_arn" {
  description = "Rol IAM asumido por la aplicacion para acceder exclusivamente a la tabla y su indice."
  value       = aws_iam_role.task.arn
}

output "execution_role_arn" {
  description = "Rol IAM utilizado por ECS para descargar la imagen y publicar logs."
  value       = aws_iam_role.execution.arn
}

output "service_workload_resource" {
  description = "Contrato compuesto del workload desplegado. Observabilidad lo consume para construir el tablero sin referencias cruzadas entre modulos."
  value = {
    arn                      = aws_ecs_service.service.id
    name                     = aws_ecs_service.service.name
    cluster_arn              = aws_ecs_cluster.service.arn
    cluster_name             = aws_ecs_cluster.service.name
    log_group_name           = aws_cloudwatch_log_group.service.name
    load_balancer_arn_suffix = aws_lb.service.arn_suffix
    target_group_arn_suffix  = aws_lb_target_group.service.arn_suffix
    url                      = "http://${aws_lb.service.dns_name}"
  }
}