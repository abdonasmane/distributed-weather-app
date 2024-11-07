# Monitoring Setup

This repository contains files and configurations for setting up a monitoring stack using **Prometheus**, **Grafana**, and **cAdvisor**, this setup aims for gathering and visualizing metrics for real-time monitoring.

## Folder Structure

### `config/`
- Contains `prometheus.yaml`, which holds the Prometheus configuration settings (scrape interval, targets to monitor, and other Prometheus-specific settings).

### `docker/`
- Contains `docker-compose.yaml`, which defines and configures three main containers:
  - **Prometheus**: Collects metrics from configured targets.
  - **Grafana**: Provides a dashboard to visualize metrics collected by Prometheus.
  - **cAdvisor**: Monitors resource usage and performance of Docker containers.

## Getting Started

1. **Set up Prometheus**: Ensure that `prometheus.yaml` is configured correctly with your desired scrape interval, targets, and any additional settings.
2. **Run Docker Compose**: Use `docker-compose up` in the `docker/` directory to start Prometheus, Grafana, and cAdvisor.
3. **Access Grafana**: Once running, you can access Grafana at `http://localhost:3000` to view metrics and dashboards.

## To-do list

- [x] Add Prometheus configuration
- [x] Add Docker Compose for Prometheus, Grafana, and cAdvisor
- [x] Use Grafana Provisioning
- [x] Add Node Exporter for system metrics
- [x] Add a custom Grafana Dashboard for Node Exporter
- [ ] Alert Configuration
- [ ] Test in real-time usage environment
- ...