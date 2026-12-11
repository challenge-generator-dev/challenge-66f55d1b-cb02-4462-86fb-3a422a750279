# Infraestructura como código: API de órdenes sobre DynamoDB

Este componente define la infraestructura de una API REST de órdenes con
Terraform. La tabla, el servicio de contenedores y la observabilidad se
describen como módulos pequeños y reutilizables; la raíz los compone para los
ambientes remotos y el directorio environments/local mantiene una configuración
separada para desarrollar contra DynamoDB Local.

La infraestructura no contiene la lógica CRUD. Su responsabilidad es entregar
una tabla con el modelo de acceso requerido, ejecutar la imagen de la API con
permisos mínimos, exponer un endpoint HTTP verificable y publicar señales de
operación que no incluyan datos de órdenes.

## Estructura

El árbol siguiente se muestra desde la raíz del componente de infraestructura:

    .
    |-- main.tf                      Composición raíz de los módulos
    |-- variables.tf                 Entradas comunes de los ambientes remotos
    |-- outputs.tf                   Salidas públicas del despliegue raíz
    |-- versions.tf                  Restricciones de Terraform y proveedores
    |-- providers.tf                 Configuración base del proveedor AWS
    |-- modules/
    |   |-- dynamodb/                Tabla de órdenes, GSI y protección de datos
    |   |-- service/                 ECS Fargate, balanceador, IAM, logs y alarmas
    |   |-- observability/           Grupo de logs y tablero de CloudWatch
    |-- environments/
    |   |-- dev/
    |   |   |-- terraform.tfvars     Valores del ambiente de desarrollo remoto
    |   |-- local/
    |       |-- main.tf              Composición para desarrollo local
    |       |-- variables.tf         Entradas reducidas del entorno local
    |       |-- outputs.tf           Tabla, endpoint y variables de la aplicación
    |       |-- terraform.tfvars.example
    |-- README.md

Los archivos de orquestación local con contenedores, como docker-compose.yml y
el contenido de infra-local, se entregan por separado en la raíz del
repositorio. Este componente no los duplica.

## Módulos

### Persistencia: modules/dynamodb

Crea la tabla de órdenes con capacidad bajo demanda mediante PAY_PER_REQUEST,
por lo que no es necesario aprovisionar lectura ni escritura. El cifrado del
lado servidor, la recuperación a un punto en el tiempo y las etiquetas
obligatorias forman parte de la definición base. La protección contra borrado
puede activarse en ambientes compartidos y productivos.

La tabla conserva la clave de la orden y los atributos del dominio: fecha de
creación, estado y detalle del producto. El índice global
entityType-createdAt-index usa entityType como clave de partición y createdAt
como clave de ordenación. Ese índice permite listar órdenes por tipo y rango de
fecha sin ejecutar operaciones Scan.

El módulo publica table_name, table_arn, table_id, gsi_name y gsi_arn. Esos
valores alimentan al servicio y permiten construir políticas IAM sobre ARNs
concretos, incluida la ruta del índice.

### Servicio: modules/service

Ejecuta la imagen de la API en ECS Fargate detrás de un balanceador de carga
HTTP. La definición de tarea recibe por variables de entorno la región, el
nombre de la tabla y, únicamente cuando se configura, el endpoint de DynamoDB.
En un despliegue AWS normal el endpoint queda vacío y el SDK resuelve el
servicio regional sin modificaciones en el código.

El rol de ejecución solo obtiene los permisos necesarios para descargar la
imagen y escribir logs. El rol de tarea es independiente y limita las acciones
de datos a la tabla de órdenes y a su índice: lectura puntual, escritura,
actualización, eliminación y consultas. No se requieren permisos de Scan ni
recursos comodín.

El balanceador comprueba una ruta de salud que no devuelve órdenes ni datos de
clientes. El grupo de logs aplica retención configurable y el clúster puede
publicar Container Insights. Las alarmas de CPU y de destinos no saludables
forman parte de la operación básica. El módulo publica service_arn y
service_url.

### Observabilidad: modules/observability

Centraliza el grupo de logs y el tablero de CloudWatch del servicio. Su
propósito es que la telemetría describa disponibilidad, latencia, errores y
consumo de infraestructura sin registrar payloads, identificadores de clientes
ni el detalle de las órdenes. El módulo publica log_group_name y
dashboard_arn.

## Composición raíz

El archivo main.tf de la raíz compone los módulos con nombres y etiquetas
consistentes. No duplica recursos: recibe las variables de ambiente, las traduce
a entradas de cada módulo y conecta las salidas de persistencia con el servicio
y la observabilidad.

El archivo environments/dev/terraform.tfvars contiene los valores del ambiente
de desarrollo remoto. Los archivos tfvars reales no deben incluir credenciales.
Las credenciales se obtienen del perfil del AWS CLI, de variables de entorno o
del rol de ejecución del pipeline.

Flujo de despliegue remoto, ejecutado desde la raíz del componente:

    terraform init
    terraform fmt -check
    terraform validate
    terraform plan -var-file=environments/dev/terraform.tfvars
    terraform apply -var-file=environments/dev/terraform.tfvars

Después del apply, la salida principal es service_url. Con ella se puede
invocar la API y comprobar la ruta de salud antes de ejercitar las operaciones
CRUD. Para retirar un ambiente de pruebas se usa el mismo archivo de variables:

    terraform destroy -var-file=environments/dev/terraform.tfvars

## Entorno local

El entorno environments/local existe para desarrollar sin depender de una tabla
compartida. Reutiliza la definición de persistencia para crear la tabla y el GSI
en DynamoDB Local, de modo que las claves, los índices y las etiquetas se
parezcan a los de AWS. El endpoint local es http://localhost:8000 y solo se
inyecta en este entorno; nunca debe propagarse a los tfvars remotos.

Antes de aplicar, inicie el emulador y los servicios auxiliares con los
artefactos entregados por infra-local. Luego prepare sus valores personales:

    cd environments/local
    cp terraform.tfvars.example terraform.tfvars
    terraform init
    terraform validate
    terraform plan
    terraform apply

El archivo de ejemplo define región, nombre del servicio, imagen, puerto,
cantidad de instancias, tabla y etiquetas. No contiene secretos. Las claves
ficticias del emulador se configuran en el proceso local y no se versionan.

Las salidas del entorno local incluyen dynamodb_table_name,
dynamodb_table_arn, dynamodb_endpoint, aws_region, service_name, service_url,
service_port, container_image, desired_count y application_environment. La
última entrega un mapa listo para configurar la aplicación:

    AWS_REGION
    DYNAMODB_TABLE_NAME
    DYNAMODB_ENDPOINT
    SERVICE_PORT

Para consultarlas sin leer el estado completo:

    terraform output
    terraform output -json application_environment

Con service_url se invoca la API en localhost. La prueba mínima consiste en
crear una orden, consultarla por su identificador, actualizar su estado,
verificar el conflicto al repetir una creación y confirmar la respuesta de una
orden inexistente. Después se puede destruir el entorno local:

    terraform destroy

## Estado, secretos y seguridad

El estado de Terraform puede contener identificadores y metadatos de la cuenta,
por lo que no debe versionarse. En ambientes compartidos se recomienda un
backend remoto con bloqueo de estado y cifrado. Los archivos terraform.tfvars,
los planes binarios y los directorios .terraform quedan fuera del control de
versiones.

La protección contra borrado de la tabla y del balanceador debe permanecer
activa en producción. Si una eliminación controlada es necesaria, se cambia la
variable de forma explícita, se revisa el plan y se vuelve a activar la
protección. Las claves administradas por AWS son suficientes para la base; una
clave KMS propia solo se configura cuando exista un requisito de gobierno.

## Verificación y diagnóstico

Antes de cada cambio ejecute fmt, validate y plan. Un plan válido debe mostrar
la tabla, el índice, los roles, el servicio y los recursos de observabilidad
sin reemplazos inesperados. Si el servicio no responde, revise en este orden:
estado de las tareas, eventos del balanceador, resultado de la ruta de salud,
logs del contenedor y permisos del rol de tarea.

Si la aplicación no encuentra la tabla, compare DYNAMODB_TABLE_NAME con la
salida dynamodb_table_name y confirme que la región coincide. Si solo falla en
local, compruebe que DYNAMODB_ENDPOINT apunte al emulador y que el proceso
pueda alcanzar el puerto 8000. Si falla una consulta de listado, verifique que
use el GSI y que no dependa de Scan.