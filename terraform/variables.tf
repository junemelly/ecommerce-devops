variable "region" {
  description = "AWS region"
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Project name"
  type        = string
  default     = "ecommerce-devops"
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t2.micro"
}

variable "key_name" {
  description = "AWS SSH key pair name"
  type        = string
}

variable "github_user" {
  description = "GitHub username"
  type        = string
}

variable "repo_name" {
  description = "GitHub repository name"
  type        = string
  default     = "ecommerce-devops"
}