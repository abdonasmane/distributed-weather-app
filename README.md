# Distributed weather app

A weather application built as a set of small services that communicate through Kafka. Anyone can look up the current weather in a city; registered users can save favourite cities and see when rain is expected there.

The project is mostly about what surrounds the app: automated deployment to Google Cloud with Terraform and Ansible, monitoring with Prometheus and Grafana, and load testing with Locust.

## Architecture

```mermaid
flowchart LR
    U[Browser] --> F[Frontend<br/>Vue]
    F --> B[Backend<br/>Express]
    B <--> M[(MongoDB)]
    B <-->|weather-requests<br/>weather-responses| K{{Kafka}}
    K <--> W[Weather fetcher<br/>Node.js]
    W --> O[OpenWeather API]
    C[Collector<br/>Python] -->|weather_data| K
    C --> O
    C --> M
    K --> A[Alert service<br/>Python]
    A --> M
```

| Service | Role |
|---------|------|
| `frontend` | Vue single-page app |
| `backend` | REST API, JWT authentication, favourite cities |
| `weather-fetch-server` | Answers weather requests from Kafka by calling OpenWeather |
| `collect-server` | Fetches the forecast of every favourite city at startup, then daily at midnight |
| `alert-server` | Reads the forecasts and saves rain alerts for the users concerned |
| `monitoring` | Prometheus, Alertmanager and Grafana with ready-made dashboards |

## Run locally

Requires Docker, and an [OpenWeather](https://openweathermap.org/api) API key. Rain alerts use the hourly forecast endpoint, which needs a paid plan.

Set your key as `OPENWEATHER_API_KEY` in the `.env` file at the root, then:

```bash
docker compose up --build
```

Kafka takes two to three minutes to become ready after the containers start.

| Interface | Address |
|-----------|---------|
| Application | http://localhost |
| Grafana (`admin` / `admin`) | http://localhost:3002 |
| Prometheus | http://localhost:9090 |
| Locust | http://localhost:8089 |

## Deployment

The GitLab CI pipeline deploys everything to Google Cloud:

1. Resources left over from the previous deployment are removed.
2. Terraform creates the network, the firewall rules and seven virtual machines.
3. Ansible installs Docker on each machine, then copies and starts the services.

It expects the Google Cloud credentials, SSH keys and application secrets as CI variables. See [`.gitlab-ci.yml`](.gitlab-ci.yml), [`terraform/`](terraform) and [`ansible/`](ansible).

## Monitoring and load testing

Prometheus collects metrics from the backend, Kafka, MongoDB, the containers and the machines. Alerts are defined for CPU usage above 80% and for spikes in request rate.

The Locust scenario follows a full user journey: sign up, log in, manage favourite cities and request the weather. Watch the OpenWeather rate limits when raising the number of users.

The [project report](report.pdf) (in French) covers the design choices in more detail.

## Authors

Anas Chakir, Adnane El Asli, Abdelhadi Nasmane, Ayman Lmimouni and Yassine Rjeb. Distributed systems project at Grenoble INP - Ensimag.
