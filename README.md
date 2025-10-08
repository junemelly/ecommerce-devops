# E-Commerce DevOps Project
## Project Overview

This project implements a modern e-commerce API with a complete CI/CD pipeline deployment using GitHub Actions, Docker, containerization, and AWS cloud infrastructure. The implementation follows DevOps best practices, including continuous integration, continuous deployment, container security scanning, and monitoring.

## Architecture Diagram

```
┌─────────────────┐     ┌──────────────────┐     ┌───────────────────┐
│   GitHub Repo   │────▶│  GitHub Actions  │────▶│   Docker Hub      │
│  (Source Code)  │     │  (CI/CD Pipeline) │     │ (Container Registry)
└─────────────────┘     └──────────────────┘     └───────────────────┘
                                │                          │
                                ▼                          │
┌─────────────────────────────────────────────────────────┘
▼
┌─────────────────┐     ┌──────────────────┐     ┌───────────────────┐
│    AWS EC2      │────▶│  Docker Compose  │────▶│   PostgreSQL      │
│  (Host Server)  │     │(Container Orchestration)│  (Database)      │
└─────────────────┘     └──────────────────┘     └───────────────────┘
        │                        │
        │                        │
        ▼                        ▼
┌─────────────────┐     ┌──────────────────┐
│   Prometheus    │────▶│     Grafana      │
│  (Monitoring)   │     │  (Visualization) │
└─────────────────┘     └──────────────────┘
```

## Tech Stack

- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions
- **Security Scanning**: Trivy
- **Monitoring**: Prometheus & Grafana
- **Cloud**: AWS EC2

## API Features

- RESTful API for e-commerce operations
- Product management (listing, searching by category, creation)
- Order processing and management
- Health and metrics endpoints for monitoring
- Data persistence with PostgreSQL

## CI/CD Pipeline

The project features a robust CI/CD pipeline with GitHub Actions that:

1. **Testing**: Runs automated tests with a PostgreSQL test database
2. **Security Scan**: Performs container security scanning with Trivy
3. **Build & Push**: Builds and pushes Docker image to DockerHub
4. **Deployment**: Automatically deploys to AWS EC2

## Monitoring Solution

The monitoring stack includes:

- **Prometheus**: Collects and stores metrics from the application
- **Grafana**: Visualizes metrics with customizable dashboards
- **Application Metrics**: Exposed through `/metrics` endpoint

## Security Features

- Containerized application with Docker security best practices
- Trivy vulnerability scanning integrated into CI/CD pipeline
- Non-root user in container for enhanced security
- Health checks to ensure application availability

## Deployment

The application is automatically deployed to AWS EC2 when changes are pushed to the main branch, following the GitOps approach to infrastructure management.

## API Endpoints

| Method | Endpoint         | Description                                       |
|--------|------------------|---------------------------------------------------|
| GET    | `/health`        | Health check endpoint                             |
| GET    | `/metrics`       | Application metrics for monitoring                |
| GET    | `/api/products`  | List all products (supports filtering)            |
| POST   | `/api/products`  | Create a new product                              |
| GET    | `/api/orders`    | List all orders                                   |
| POST   | `/api/orders`    | Create a new order                                |

## Getting Started

### Prerequisites

- Node.js (v18+)
- Docker and Docker Compose
- AWS CLI (for deployment)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/junemelly/ecommerce-devops.git
   cd ecommerce-devops
   ```

2. Run with Docker Compose:
   ```bash
   docker-compose up -d
   ```

3. Access the API at `http://54.196.66.253:3000`

## Monitoring Dashboard

The Prometheus dashboard is accessible at `http://http://54.196.66.253:9090`

The Grafana dashboard is accessible at `http://http://54.196.66.253:3001/login` with the following metrics:

- API request rates and latencies
- Database query performance
- System resource utilization (CPU, memory)
- Product and order statistics

## Deliverables Checklist

- [x] GitHub repository with complete code
- [x] CI/CD pipeline with GitHub Actions
- [x] Dockerized application with multi-container setup
- [x] Automated testing in CI pipeline
- [x] Security scanning with Trivy
- [x] Monitoring with Prometheus and Grafana
- [x] Automated deployment to AWS EC2
- [x] API documentation





Developed by [June Melly](https://github.com/junemelly)
