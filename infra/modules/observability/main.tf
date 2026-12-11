locals {
  name_prefix = "${var.project_name}-${var.environment}"

  workload_arn             = try(var.service_workload_resource.arn, null)
  workload_name            = try(var.service_workload_resource.name, null)
  workload_cluster_arn     = try(var.service_workload_resource.cluster_arn, null)
  workload_cluster_name    = try(var.service_workload_resource.cluster_name, null)
  workload_log_group_name  = try(var.service_workload_resource.log_group_name, null)
  workload_lb_suffix       = try(var.service_workload_resource.load_balancer_arn_suffix, null)
  workload_tg_suffix       = try(var.service_workload_resource.target_group_arn_suffix, null)
  workload_url             = try(var.service_workload_resource.url, null)

  service_arn = coalesce(var.service_arn, local.workload_arn, "")
  service_name = coalesce(
    var.service_name,
    local.workload_name,
    "${local.name_prefix}-service"
  )

  cluster_arn = coalesce(var.cluster_arn, local.workload_cluster_arn, "")
  cluster_name_from_arn = (
    local.cluster_arn != ""
    ? try(split("/", local.cluster_arn)[1], null)
    : null
  )
  cluster_name = coalesce(
    var.cluster_name,
    local.workload_cluster_name,
    local.cluster_name_from_arn,
    "${local.name_prefix}-cluster"
  )

  application_log_group_name = coalesce(
    var.log_group_name,
    local.workload_log_group_name,
    "/aws/ecs/${local.name_prefix}"
  )

  # El modulo service es dueno del log group de aplicacion. Este grupo adicional
  # evita una colision de nombres y mantiene separados los eventos de observabilidad.
  observability_log_group_name = coalesce(
    var.observability_log_group_name,
    "${local.application_log_group_name}/observability"
  )

  load_balancer_arn_suffix = coalesce(
    var.load_balancer_arn_suffix,
    local.workload_lb_suffix,
    ""
  )
  target_group_arn_suffix = coalesce(
    var.target_group_arn_suffix,
    local.workload_tg_suffix,
    ""
  )

  service_url = coalesce(
    var.service_url,
    local.workload_url,
    var.load_balancer_dns_name != null && var.load_balancer_dns_name != ""
      ? "http://${var.load_balancer_dns_name}"
      : null,
    ""
  )

  dashboard_name = coalesce(
    var.dashboard_name,
    "${local.name_prefix}-observability"
  )

  tags = merge(
    {
      Project     = var.project_name
      Environment = var.environment
      ManagedBy   = "terraform"
    },
    var.tags
  )

  summary_widget = {
    type   = "text"
    x      = 0
    y      = 0
    width  = 24
    height = 3
    properties = {
      markdown = join("\n", compact([
        "## Observabilidad de ${local.service_name}",
        "",
        "- Ambiente: `${var.environment}`",
        "- Region: `${var.aws_region}`",
        "- Cluster ECS: `${local.cluster_name}`",
        local.service_arn != "" ? "- ARN del servicio: `${local.service_arn}`" : "",
        local.service_url != "" ? "- URL del servicio: ${local.service_url}" : "",
        "- Logs de aplicacion: `${local.application_log_group_name}`"
      ]))
    }
  }

  ecs_widgets = [
    {
      type   = "metric"
      x      = 0
      y      = 3
      width  = 12
      height = 6
      properties = {
        title   = "CPU promedio del servicio ECS"
        region  = var.aws_region
        view    = "timeSeries"
        stacked = false
        period  = 300
        stat    = "Average"
        metrics = [
          [
            "AWS/ECS",
            "CPUUtilization",
            "ClusterName",
            local.cluster_name,
            "ServiceName",
            local.service_name
          ]
        ]
        annotations = {
          horizontal = [
            {
              label = "Umbral de referencia"
              value = var.cpu_alarm_threshold
            }
          ]
        }
      }
    },
    {
      type   = "metric"
      x      = 12
      y      = 3
      width  = 12
      height = 6
      properties = {
        title   = "Memoria promedio del servicio ECS"
        region  = var.aws_region
        view    = "timeSeries"
        stacked = false
        period  = 300
        stat    = "Average"
        metrics = [
          [
            "AWS/ECS",
            "MemoryUtilization",
            "ClusterName",
            local.cluster_name,
            "ServiceName",
            local.service_name
          ]
        ]
      }
    }
  ]

  alb_widgets = local.load_balancer_arn_suffix != "" ? concat(
    [
      {
        type   = "metric"
        x      = 0
        y      = 9
        width  = 12
        height = 6
        properties = {
          title   = "Solicitudes procesadas por el balanceador"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Sum"
          metrics = [
            [
              "AWS/ApplicationELB",
              "RequestCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix
            ]
          ]
        }
      },
      {
        type   = "metric"
        x      = 12
        y      = 9
        width  = 12
        height = 6
        properties = {
          title   = "Latencia promedio de los destinos"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Average"
          metrics = [
            [
              "AWS/ApplicationELB",
              "TargetResponseTime",
              "LoadBalancer",
              local.load_balancer_arn_suffix
            ]
          ]
        }
      }
    ],
    local.target_group_arn_suffix != "" ? [
      {
        type   = "metric"
        x      = 0
        y      = 15
        width  = 12
        height = 6
        properties = {
          title   = "Destinos saludables y no saludables"
          region  = var.aws_region
          view    = "timeSeries"
          stacked = false
          period  = 300
          stat    = "Average"
          metrics = [
            [
              "AWS/ApplicationELB",
              "HealthyHostCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix,
              "TargetGroup",
              local.target_group_arn_suffix
            ],
            [
              "AWS/ApplicationELB",
              "UnHealthyHostCount",
              "LoadBalancer",
              local.load_balancer_arn_suffix,
              "TargetGroup",
              local.target_group_arn_suffix
            ]
          ]
        }
      }
    ] : []
  ) : []

  log_widget = {
    type   = "log"
    x      = 0
    y      = 21
    width  = 24
    height = 6
    properties = {
      title  = "Eventos recientes de la aplicacion"
      region = var.aws_region
      view   = "table"
      query  = "SOURCE '${local.application_log_group_name}' | fields @timestamp, @message | sort @timestamp desc | limit 50"
    }
  }

  dashboard_widgets = concat(
    [local.summary_widget],
    local.ecs_widgets,
    local.alb_widgets,
    [local.log_widget]
  )
}

resource "aws_cloudwatch_log_group" "service" {
  name              = local.observability_log_group_name
  retention_in_days = var.log_retention_in_days
  tags              = local.tags
}

resource "aws_cloudwatch_dashboard" "service" {
  count = var.enable_dashboard ? 1 : 0

  dashboard_name = local.dashboard_name
  dashboard_body = jsonencode({
    widgets = local.dashboard_widgets
  })
}