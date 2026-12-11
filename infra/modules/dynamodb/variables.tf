variable "project_name" {
  description = "Nombre del proyecto propietario de la tabla. Se utiliza en las etiquetas obligatorias para identificar el recurso."
  type        = string
  default     = "orders-api"
}

variable "environment" {
  description = "Ambiente en el que se crea la tabla. Se propaga a las etiquetas y permite separar los costos y las politicas de retencion."
  type        = string
  default     = "dev"
}

variable "table_name" {
  description = "Nombre fisico de la tabla de ordenes. El modulo no agrega sufijos implicitos para que el valor sea completamente predecible."
  type        = string
  default     = "orders"

  validation {
    condition     = can(regex("^[A-Za-z0-9_.-]+$", var.table_name))
    error_message = "El nombre de la tabla solo admite letras, numeros, punto, guion y guion bajo."
  }
}

variable "gsi_name" {
  description = "Nombre del indice global que almacena entityType como clave de particion y createdAt como clave de ordenacion."
  type        = string
  default     = "entityType-createdAt-index"
}

variable "billing_mode" {
  description = "Modo de capacidad de DynamoDB. Se fija en PAY_PER_REQUEST para que la tabla y el indice escalen sin capacidad aprovisionada."
  type        = string
  default     = "PAY_PER_REQUEST"

  validation {
    condition     = var.billing_mode == "PAY_PER_REQUEST"
    error_message = "El modulo solo admite PAY_PER_REQUEST para mantener la tabla y el GSI sin capacidad manual."
  }
}

variable "enable_point_in_time_recovery" {
  description = "Controla la recuperacion continua de la tabla. Debe estar habilitada en ambientes compartidos y productivos."
  type        = bool
  default     = true
}

variable "enable_deletion_protection" {
  description = "Activa la proteccion nativa de DynamoDB contra eliminaciones. Es independiente del ciclo de vida de Terraform y reduce el riesgo de perdida accidental."
  type        = bool
  default     = true
}

variable "kms_key_arn" {
  description = "Clave KMS opcional para el cifrado del lado servidor. Si no se informa, DynamoDB utiliza su clave administrada sin costo adicional de configuracion."
  type        = string
  default     = null
}

variable "tags" {
  description = "Etiquetas adicionales del recurso. Las claves Project, Environment y ManagedBy se agregan siempre desde el modulo."
  type        = map(string)
  default     = {}
}