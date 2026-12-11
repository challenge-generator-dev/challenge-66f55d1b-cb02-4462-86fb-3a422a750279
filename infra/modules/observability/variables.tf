variable "project_name" {
  description = "Nombre del proyecto propietario de los recursos de observabilidad. Participa en los nombres y en las etiquetas obligatorias."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente observado. Se utiliza para separar tableros, grupos de logs, etiquetas y costos entre despliegues."
  type        = string
  default     = "dev"
}

variable "aws_region" {
  description = "Region en la que se consultan las metricas y los logs del servicio."
  type        = string
  default     = "us-east-1"
}

variable "service_workload_resource" {
  description = "Contrato compuesto publicado por el modulo service. Permite obtener el ARN, nombre, cluster, logs y balanceador sin duplicar recursos ni acoplar los modulos."
  type        = any
  default     = null
}

variable "service_arn" {
  description = "ARN del servicio ECS. Si no se informa, se obtiene del contrato service_workload_resource."
  type        = string
  default     = null
}

variable "service_name" {
  description = "Nombre del servicio ECS usado como dimension de las metricas AWS/ECS."
  type        = string
  default     = null
}

variable "service_url" {
  description = "URL publica de la API que se muestra en el resumen operativo del tablero."
  type        = string
  default     = null
}

variable "cluster_arn" {
  description = "ARN del cluster ECS. Se utiliza para derivar el nombre del cluster cuando no se declara explicitamente."
  type        = string
  default     = null
}

variable "cluster_name" {
  description = "Nombre del cluster ECS usado junto con service_name en las metricas de CloudWatch."
  type        = string
  default     = null
}

variable "load_balancer_dns_name" {
  description = "DNS del balanceador. Permite construir la URL del servicio cuando no se entrega service_url."
  type        = string
  default     = null
}

variable "load_balancer_arn_suffix" {
  description = "Sufijo del balanceador requerido por las dimensiones de las metricas AWS/ApplicationELB."
  type        = string
  default     = null
}

variable "target_group_arn_suffix" {
  description = "Sufijo del target group requerido para las metricas de destinos saludables y errores HTTP."
  type        = string
  default     = null
}

variable "log_group_name" {
  description = "Grupo de logs de aplicacion creado por el modulo service. El tablero lo consulta sin copiar ni modificar sus eventos."
  type        = string
  default     = null
}

variable "observability_log_group_name" {
  description = "Nombre opcional del grupo de logs propio del componente de observabilidad. Por defecto se deriva del grupo de aplicacion con el sufijo /observability."
  type        = string
  default     = null
}

variable "log_retention_in_days" {
  description = "Retencion aplicada al grupo de logs de observabilidad. Debe ser uno de los periodos admitidos por CloudWatch Logs."
  type        = number
  default     = 30

  validation {
    condition     = var.log_retention_in_days > 0
    error_message = "La retencion de logs debe ser un numero positivo de dias."
  }
}

variable "dashboard_name" {
  description = "Nombre opcional del tablero de CloudWatch. Si no se informa, se construye con proyecto y ambiente."
  type        = string
  default     = null
}

variable "enable_dashboard" {
  description = "Permite desactivar el tablero en ambientes donde solo se requiere el grupo de logs."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Umbral de CPU que se dibuja como referencia horizontal en el tablero. No crea una alarma duplicada de la ya administrada por el modulo service."
  type        = number
  default     = 80

  validation {
    condition     = var.cpu_alarm_threshold > 0 && var.cpu_alarm_threshold <= 100
    error_message = "El umbral de CPU debe estar entre 1 y 100."
  }
}

variable "tags" {
  description = "Etiquetas adicionales para el grupo de logs y el tablero. Project, Environment y ManagedBy se agregan siempre desde el modulo."
  type        = map(string)
  default     = {}
}