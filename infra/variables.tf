variable "project_name" {
  description = "Nombre corto del proyecto. Se usa como prefijo de los recursos y como etiqueta comun para facilitar su identificacion y facturacion."
  type        = string
  default     = "orders-api"

  validation {
    condition     = can(regex("^[a-z0-9-]+$", var.project_name))
    error_message = "El nombre del proyecto solo puede contener minusculas, numeros y guiones."
  }
}

variable "environment" {
  description = "Nombre del ambiente desplegado, por ejemplo dev, staging o prod. Forma parte del nombre y de las etiquetas de los recursos."
  type        = string
  default     = "dev"

  validation {
    condition     = length(trimspace(var.environment)) > 0
    error_message = "El ambiente no puede estar vacio."
  }
}

variable "aws_region" {
  description = "Region AWS donde se despliegan la tabla, el servicio y los recursos de observabilidad. Debe coincidir con la region configurada en el proveedor."
  type        = string
  default     = "us-east-1"
}

variable "table_name" {
  description = "Nombre fisico de la tabla DynamoDB que almacena las ordenes. Se recomienda incluir el ambiente para evitar colisiones entre despliegues."
  type        = string
  default     = "orders"

  validation {
    condition     = length(var.table_name) >= 3 && length(var.table_name) <= 255
    error_message = "El nombre de la tabla debe tener entre 3 y 255 caracteres."
  }
}

variable "gsi_name" {
  description = "Nombre del indice secundario global que permite consultar las ordenes por tipo de entidad y fecha de creacion sin ejecutar operaciones Scan."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "billing_mode" {
  description = "Modo de facturacion de la tabla. El diseno del reto usa capacidad bajo demanda para evitar aprovisionamiento manual y escalar con la carga de ordenes."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "Este modulo esta disenado para PAY_PER_REQUEST; no se deben definir capacidades fijas para la tabla ni para el indice."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Habilita la recuperacion a un punto en el tiempo para proteger la tabla frente a escrituras o eliminaciones accidentales."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Impide eliminar la tabla y el balanceador mediante Terraform o llamadas directas a la API. Debe permanecer activo en produccion."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "ARN opcional de una clave KMS administrada por el cliente para cifrar la tabla. Si es null se utiliza la clave administrada por AWS para DynamoDB."
  type        = string
  default     = null
}

variable "container_image" {
  description = "Imagen del contenedor que implementa la API de ordenes. Debe exponer el puerto configurado y responder correctamente en la ruta de health check."
  type        = string
  default     = "public.ecr.aws/docker/library/tomcat:10.1-jre21-temurin-jammy"
}

variable "container_port" {
  description = "Puerto HTTP en el que escucha el contenedor de la API dentro de la tarea Fargate."
  type        = number
  default     = 8080

  validation {
    condition     = var.container_port > 0 && var.container_port < 65536
    error_message = "El puerto del contenedor debe estar entre 1 y 65535."
  }
}

variable "health_check_path" {
  description = "Ruta HTTP usada por el balanceador para comprobar la salud del servicio. Para la API de ordenes se recomienda apuntar al endpoint de salud que no expone informacion del dominio."
  type        = string
  default     = "/"
}

variable "cpu" {
  description = "Unidades de CPU asignadas a cada tarea Fargate. El valor debe ser una combinacion valida con la memoria configurada."
  type        = number
  default     = 512
}

variable "memory" {
  description = "Memoria en MiB asignada a cada tarea Fargate. El valor debe ser compatible con la CPU seleccionada."
  type        = number
  default     = 1024
}

variable "desired_count" {
  description = "Numero de tareas identicas que deben permanecer activas para atender la API. Un valor mayor que uno permite tolerancia a fallos entre zonas."
  type        = number
  default     = 2

  validation {
    condition     = var.desired_count >= 1
    error_message = "El servicio debe mantener al menos una tarea activa."
  }
}

variable "vpc_id" {
  description = "VPC donde se crean el balanceador y las tareas. Si es null se utiliza la VPC predeterminada de la cuenta, comportamiento destinado a laboratorios."
  type        = string
  default     = null
}

variable "subnet_ids" {
  description = "Subredes para el balanceador y las tareas Fargate. En produccion se deben indicar subredes de al menos dos zonas de disponibilidad."
  type        = list(string)
  default     = []
}

variable "assign_public_ip" {
  description = "Asigna IP publica a las tareas. Es util en subredes publicas de laboratorio; en produccion se prefiere salida mediante NAT y subredes privadas."
  type        = bool
  default     = true
}

variable "allowed_ingress_cidr_blocks" {
  description = "Bloques CIDR autorizados para invocar el listener HTTP del balanceador. En produccion se debe restringir al rango corporativo o colocar una capa de seguridad adicional."
  type        = list(string)
  default     = ["0.0.0.0/0"]
}

variable "dynamodb_endpoint" {
  description = "Endpoint alternativo de DynamoDB. Solo debe configurarse para desarrollo local o emuladores; en AWS debe permanecer null para usar el endpoint regional estandar."
  type        = string
  default     = null
}

variable "log_retention_in_days" {
  description = "Dias de retencion del grupo de logs del servicio. Permite controlar costos sin conservar indefinidamente informacion operativa."
  type        = number
  default     = 30
}

variable "enable_container_insights" {
  description = "Activa CloudWatch Container Insights en el cluster para publicar metricas de CPU, memoria, red y tareas sin incluir datos de las ordenes."
  type        = bool
  default     = true
}

variable "cpu_alarm_threshold" {
  description = "Porcentaje de CPU promedio que dispara la alarma operativa del servicio ECS."
  type        = number
  default     = 80
}

variable "alarm_actions" {
  description = "ARNs de acciones de alarma, por ejemplo topicos SNS, que se ejecutan cuando una metrica supera su umbral. Puede quedar vacio en ambientes de prueba."
  type        = list(string)
  default     = []
}

variable "tags" {
  description = "Etiquetas adicionales que se combinan con las etiquetas obligatorias de proyecto, ambiente y administracion mediante Terraform."
  type        = map(string)
  default     = {}
}