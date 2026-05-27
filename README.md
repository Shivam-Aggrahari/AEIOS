# AEIOS

<div align="center">

# 🚀 AI-Enhanced Infrastructure Observability System

### Real-Time Cloud-Native Observability Platform

Built with Kubernetes, ASP.NET Core, React, Prometheus, Grafana, Redis, PostgreSQL, and SignalR.

![React](https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge\&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?style=for-the-badge\&logo=typescript)
![.NET](https://img.shields.io/badge/Backend-.NET%208-purple?style=for-the-badge\&logo=dotnet)
![Kubernetes](https://img.shields.io/badge/Infrastructure-Kubernetes-blue?style=for-the-badge\&logo=kubernetes)
![Prometheus](https://img.shields.io/badge/Monitoring-Prometheus-orange?style=for-the-badge\&logo=prometheus)
![Grafana](https://img.shields.io/badge/Dashboard-Grafana-orange?style=for-the-badge\&logo=grafana)

</div>

---

# 📖 Overview

AEIOS is a production-style infrastructure observability and telemetry platform designed to simulate modern cloud-native operational systems.

The platform combines:

* 📡 Real-time telemetry streaming
* 📊 Operational dashboards
* ☸️ Kubernetes orchestration
* 📈 Distributed monitoring
* ⚡ SignalR live communication
* 🧠 Future AI-powered infrastructure intelligence
* 🔍 Observability tooling
* 🚀 Scalable cloud-native architecture

This project was built to explore:

* Distributed systems engineering
* DevOps workflows
* Cloud-native infrastructure
* Real-time telemetry pipelines
* Infrastructure observability
* Production-style frontend architecture
* AI operational intelligence systems

---

# 🏗️ System Architecture

```text
                    ┌────────────────────┐
                    │      Frontend      │
                    │ React + Vite + TS  │
                    └─────────┬──────────┘
                              │
                              ▼
                    ┌────────────────────┐
                    │    ASP.NET API     │
                    │  SignalR + REST    │
                    └─────────┬──────────┘
                              │
         ┌────────────────────┼────────────────────┐
         ▼                    ▼                    ▼
 ┌──────────────┐    ┌──────────────┐    ┌────────────────┐
 │ PostgreSQL   │    │    Redis     │    │  Prometheus    │
 │ Persistence  │    │   Caching    │    │ Metrics Engine │
 └──────────────┘    └──────────────┘    └────────────────┘
                                                      │
                                                      ▼
                                            ┌────────────────┐
                                            │    Grafana     │
                                            │ Dashboards UI  │
                                            └────────────────┘
```

---

# ✨ Features

## ⚙️ Backend

* ASP.NET Core Web API
* Entity Framework Core
* PostgreSQL integration
* Redis caching
* SignalR real-time communication
* OpenTelemetry instrumentation
* Prometheus metrics endpoint
* Kubernetes-native deployment
* Horizontal Pod Autoscaling support

---

## 🎨 Frontend

* React + TypeScript
* Vite
* Zustand state management
* React Query
* SignalR telemetry streaming
* Recharts visualizations
* TailwindCSS
* Modular dashboard architecture
* Real-time operational dashboards

---

## ☸️ Infrastructure

* Dockerized services
* Kubernetes orchestration
* Prometheus monitoring
* Grafana dashboards
* Jaeger tracing integration
* NGINX ingress routing
* ConfigMaps & Secrets
* Horizontal Pod Autoscaling

---

# 🧰 Tech Stack

## Frontend

| Technology  | Purpose                 |
| ----------- | ----------------------- |
| React       | UI Framework            |
| TypeScript  | Type Safety             |
| Vite        | Frontend Tooling        |
| Zustand     | State Management        |
| React Query | Server State Management |
| SignalR     | Real-Time Communication |
| Recharts    | Metrics Visualization   |
| TailwindCSS | Styling                 |

---

## Backend

| Technology            | Purpose                   |
| --------------------- | ------------------------- |
| ASP.NET Core          | API Backend               |
| Entity Framework Core | ORM                       |
| PostgreSQL            | Persistent Storage        |
| Redis                 | Caching Layer             |
| SignalR               | Real-Time Communication   |
| OpenTelemetry         | Telemetry Instrumentation |

---

## Infrastructure & DevOps

| Technology    | Purpose                 |
| ------------- | ----------------------- |
| Docker        | Containerization        |
| Kubernetes    | Orchestration           |
| Prometheus    | Metrics Collection      |
| Grafana       | Dashboard Visualization |
| Jaeger        | Distributed Tracing     |
| NGINX Ingress | Routing                 |

---

# 📂 Project Structure

```text
AEIOS/
│
├── backend/
│   └── AEIOS.API/
│
├── frontend/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── router/
│       ├── store/
│       └── types/
│
├── k8s/
│   ├── api.yaml
│   ├── postgres.yaml
│   ├── redis.yaml
│   ├── prometheus.yaml
│   ├── grafana.yaml
│   ├── jaeger.yaml
│   └── ingress.yaml
│
└── README.md
```

---

# 🚀 Local Development

## 📋 Prerequisites

Install:

* Docker Desktop
* Kubernetes enabled
* .NET 8 SDK
* Node.js 20+
* kubectl
* Helm

---

# ⚙️ Backend Setup

```bash
cd backend/AEIOS.API
dotnet restore
dotnet run
```

---

# 🎨 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

# ☸️ Kubernetes Deployment

Apply manifests:

```bash
kubectl apply -f k8s/
```

Check pods:

```bash
kubectl get pods -A
```

---

# 📊 Monitoring Stack

## Prometheus

```text
http://localhost:9090
```

---

## Grafana

```text
http://localhost:3000
```

---

## Jaeger

```text
http://localhost:16686
```

---

# 📡 Real-Time Telemetry

AEIOS uses SignalR to stream:

* Live metrics
* Operational events
* Infrastructure updates
* Telemetry feeds

into the frontend dashboards in real time.

---

# 🧠 Future AI Integration

Planned capabilities:

* Telemetry summarization
* Infrastructure anomaly explanation
* AI-powered operational insights
* Incident analysis
* Infrastructure Q&A
* Automated remediation recommendations

---

# 🤖 Future Agentic Systems

Long-term architecture goals:

* Autonomous remediation
* Self-healing infrastructure
* Alert triage agents
* Multi-agent orchestration
* Infrastructure reasoning systems

---

# 🎯 Why This Project Matters

AEIOS explores how modern operational systems combine:

* Cloud-native engineering
* Observability
* Distributed systems
* Real-time telemetry pipelines
* Infrastructure orchestration
* Scalable frontend systems
* AI operational reasoning

This project represents the foundation for a future AI-native operational intelligence platform.

---

# 👨‍💻 Author

Built by Shivam Aggrahari.
