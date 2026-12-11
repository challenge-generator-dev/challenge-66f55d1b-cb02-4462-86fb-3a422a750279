variable "project_name" {
  description = "Nombre del proyecto propietario del servicio. Se utiliza en nombres de recursos, logs y etiquetas."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente del despliegue. Se inyecta al contenedor como variable no sensible y participa en los nombres de los recursos."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "Region AWS que recibe el contenedor para configurar el cliente de DynamoDB y el agente de logs."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre de la tabla DynamoDB entregada por el modulo de persistencia."
  type        = string
  default     = "orders"
}

variable "table_arn" {
  description = "ARN de la tabla de ordenes. Si es null, el modulo lo construye con la cuenta, la region y el nombre de tabla para mantener los modulos desacoplados."
  type        = string
  default     = null
}

variable "gsi_name" {
  description = "Nombre del indice de consulta. Se usa para construir el ARN exacto autorizado en la politica IAM de la tarea."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "dynamodb_endpoint" {
  description = "Endpoint opcional para DynamoDB Local. Cuando es null no se inyecta la variable y el SDK resuelve el endpoint regional estandar de AWS."
  type        = string
  default     = null
}

variable "container_image" {
  description = "Imagen de la API de ordenes. En un despliegue real se recomienda una etiqueta inmutable publicada por el pipeline de integracion continua."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
}

variable "container_port" {
  description = "Puerto en el que escucha la aplicacion dentro del contenedor y que registra el balanceador como destino."
  type        = number
  default     = 8080

  validation {
    condition     = var.container_port > 0 && var.container_port < 65536
    error_message = "El puerto del contenedor debe estar entre 1 y 65535."
  }
}

variable "health_check_path" {
  description = "Ruta que responde el estado del servicio. No debe consultar ni devolver ordenes, clientes u otros datos de negocio."
  type        = string
  default     = "/"
}

variable "cpu" {
  description = "CPU asignada a cada tarea Fargate, expresada en unidades de 1024 por vCPU."
  type        = number
  default     = 512
}

variable "memory" {
  description = "Memoria en MiB asignada a cada tarea Fargate."
  type        = number
  default     = 1024
}

variable "desired_count" {
  description = "Cantidad de tareas activas del servicio. Dos tareas permiten mantener disponibilidad durante despliegues y fallos de una zona."
  type        = number
  default     = 2
}

variable "vpc_id" {
  description = "VPC de red para el balanceador, los grupos de seguridad y las tareas. Si es null se consulta la VPC predeterminada."
  type        = string
  default     = null
}

variable "subnet_ids" {
  description = "Subredes del servicio. Si la lista esta vacia se descubren las subredes de la VPC seleccionada; para produccion se recomienda declararlas explicitamente."
  type        = list(string)
  default     = []
}

variable "assign_public_ip" {
  description = "Indica si Fargate asigna una IP publica a cada tarea. En subredes privadas debe desactivarse y proporcionar salida NAT para ECR, logs y DynamoDB."
  type        = bool
  default     = true
}

variable "allowed_ingress_cidr_blocks" {
  description = "Origenes CIDR permitidos hacia el listener HTTP. Restringir este valor reduce la exposicion publica del servicio."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "enable_deletion_protection" {
  description = "Protege el balanceador contra eliminaciones accidentales. Se recomienda activarlo en produccion junto con la proteccion de DynamoDB."
  type        = bool
  default     = true
}

variable "log_retention_in_days" {
  description = "Retencion del grupo de logs de CloudWatch asociado al contenedor."
  type        = number
  default     = 30
}

variable "enable_container_insights" {
  description = "Habilita metricas de infraestructura del cluster ECS sin agregar payloads de ordenes a logs o metricas."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Umbral de CPU promedio del servicio ECS para generar una alarma operativa."
  type        = number
  default     = 80
}

variable "alarm_actions" {
  description = "Lista de ARNs notificados cuando se activan las alarmas de CPU o destinos no saludables."
  type        = list(string)
  default     = []
}

variable "tags" {
  description = "Etiquetas adicionales aplicadas de forma consistente a la tabla, el servicio, los logs, las alarmas y los roles."
  type        = map(string)
  default     = {}
}