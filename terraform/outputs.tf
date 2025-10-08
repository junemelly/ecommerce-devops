output "deployment_summary" {
  description = "Summary of deployment details"
  value = {
    instance_id     = aws_instance.app_server.id
    public_ip       = aws_instance.app_server.public_ip
    app_url         = "http://${aws_instance.app_server.public_ip}:3000"
    health_check    = "http://${aws_instance.app_server.public_ip}:3000/health"
    prometheus      = "http://${aws_instance.app_server.public_ip}:9090"
    grafana         = "http://${aws_instance.app_server.public_ip}:3001"
    s3_bucket       = aws_s3_bucket.app_bucket.id
    ssh_command     = "ssh -i ${var.key_name}.pem ubuntu@${aws_instance.app_server.public_ip}"
  }
}