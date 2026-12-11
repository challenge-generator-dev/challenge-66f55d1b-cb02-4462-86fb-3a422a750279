variable "project_name" {
  description = "Nombre logico del proyecto. Se utiliza para las etiquetas y para mantener la misma identidad de recursos que en los ambientes desplegados en AWS."
  type        = string
  default     = "orders-api"

  validation {
    condition     = length(trimspace(var.project_name)) > 0
    error_message = "El nombre del proyecto no puede estar vacio."
  }
}

variable "environment" {
  description = "Nombre del ambiente local. Se fija en local para evitar que una configuracion destinada al desarrollo pueda aplicarse accidentalmente sobre un ambiente compartido."
  type        = string
  default     = "local"

  validation {
    condition     = var.environment == "local"
    error_message = "Esta configuracion solo puede utilizarse con el ambiente local."
  }
}

variable "aws_region" {
  description = "Region que utiliza el proveedor aunque las operaciones se dirijan a DynamoDB Local. Debe coincidir con la region configurada en la API para que el SDK resuelva de forma consistente las credenciales y el endpoint."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre de la tabla de ordenes creada en DynamoDB Local. Se recomienda un nombre distinto al de produccion para evitar confusiones al inspeccionar datos o registros."
  type        = string
  default     = "orders-local"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]+$", var.table_name))
    error_message = "El nombre de la tabla solo admite letras, numeros, punto, guion y guion bajo."
  }
}

variable "gsi_name" {
  description = "Nombre del indice global que permite consultar ordenes por tipo de entidad y fecha de creacion sin ejecutar operaciones Scan."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "dynamodb_endpoint" {
  description = "URL HTTP de DynamoDB Local o de un emulador compatible. Terraform utiliza este endpoint para crear la tabla y el GSI; la aplicacion debe recibir el mismo valor mediante su configuracion local."
  type        = string
  default     = "http://localhost:8000"

  validation {
    condition     = can(regex("^https?://[A-Za-z0-9.-]+(:[0-9]+)?(/.*)?$", var.dynamodb_endpoint))
    error_message = "El endpoint debe ser una URL HTTP o HTTPS valida, por ejemplo http://localhost:8000."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Controla la recuperacion continua de la tabla local. Se mantiene habilitada por defecto para reproducir el comportamiento del ambiente productivo; puede desactivarse si el emulador elegido no implementa esta operacion."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Impide eliminar accidentalmente la tabla mientras la configuracion este aplicada. En local se desactiva por defecto para permitir ciclos rapidos de creacion y destruccion del entorno."
  type        = bool
  default     = false
}

variable "tags" {
  description = "Etiquetas adicionales para los recursos locales. Las etiquetas Project, Environment, ManagedBy y Purpose se agregan siempre desde main.tf para conservar una clasificacion minima."
  type        = map(string)
  default     = {}
}

variable "service_name" {
  description = "Nombre del servicio ECS que ejecuta la aplicación. Se utiliza para nombrar los recursos asociados como el cluster, task definition y load balancer."
  type        = string
  default     = "orders-api-service"

  validation {
    condition     = length(trimspace(var.service_name)) > 0
    error_message = "El nombre del servicio no puede estar vacío."
  }
}

variable "service_port" {
  description = "Puerto expuesto por el contenedor de la aplicación. Debe coincidir con el puerto configurado en la aplicación para que el tráfico sea correctamente redirigido."
  type        = number
  default     = 8080

  validation {
    condition     = var.service_port > 0 && var.service_port <= 65535
    error_message = "El puerto debe ser un número válido entre 1 y 65535."
  }
}

variable "container_image" {
  description = "Imagen Docker utilizada para desplegar el contenedor de la aplicación. Debe ser accesible desde el entorno donde se ejecuta ECS."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"

  validation {
    condition     = length(trimspace(var.container_image)) > 0
    error_message = "La imagen del contenedor no puede estar vacía."
  }
}

variable "desired_count" {
  description = "Número de instancias del servicio ECS que deben estar en ejecución. En el ambiente local se recomienda mantener un valor bajo para evitar consumo excesivo de recursos."
  type        = number
  default     = 1

  validation {
    condition     = var.desired_count >= 0
    error_message = "El número deseado de instancias no puede ser negativo."
  }
}