> **Lab demonstration — not production.** Mock process simulation; no validated engineering predictions. Backend-independent demonstration UI: existing frontend uses local synthetic data; any separately supplied backend is a separate prototype. Original conceptual claims and benchmark figures below are unverified. [Engineering audit and limitations](docs/LABS_AUDIT.md).

**Frontend local preview:** `cd code/frontend && npm install && npm run dev` (sample data only).

# DeepFlow
# Real-time Warehouse Traffic Optimizer

[![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react)](https://reactjs.org)
[![AI/ML](https://img.shields.io/badge/AI-ML-orange?style=for-the-badge&logo=tensorflow)](https://tensorflow.org)
[![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)](LICENSE)

> AI-powered warehouse traffic optimization for maximum efficiency

## 🌟 Overview

DeepFlow is an intelligent warehouse traffic optimization system that uses AI and graph theory to manage real-time vehicle movements. It optimizes paths for AGVs, forklifts, and human workers, reducing congestion and maximizing throughput in complex logistics environments.

## ✨ Features

- **Real-time Optimization**: Dynamic path planning based on live traffic
- **Multi-Agent System**: Autonomous vehicle coordination
- **Traffic Prediction**: ML-powered forecasting up to 30 minutes ahead
- **Congestion Management**: Proactive bottleneck prevention
- **Heterogeneous Support**: AGVs, forklifts, and human workers
- **Safety First**: Collision detection and emergency stops
- **Scalable Architecture**: Decentralized control for fault tolerance
- **WMS Integration**: Seamless enterprise system connectivity

## 🏗️ Architecture

```mermaid
graph TB
    A[IoT Sensors] --> B[Perception Layer]
    B --> C[Vehicle Tracking]
    C --> D[Traffic Graph]
    D --> E[Path Planning]
    E --> F[Optimization Engine]
    F --> G[Route Assignment]
    G --> H[Vehicle Control]
    
    I[Computer Vision] --> B
    J[RFID Tags] --> C
    K[ML Prediction] --> F
    L[WMS Integration] --> F
    
    M[Dashboard UI] --> N[Real-time Monitoring]
    N --> F
    
    style A fill:#f97316
    style D fill:#3b82f6
    style F fill:#a855f7
    style H fill:#22c55e
```

## 🚀 Quick Start

### Backend Setup

```bash
cd code/backend
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8002`

### Frontend Setup

```bash
cd code/frontend
npm install
npm run dev
```

The application will be available at `http://localhost:3002`

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Wait Time Reduction | 35% |
| Throughput Increase | 22% |
| Incident Reduction | 28% |
| Prediction Horizon | 30 min |
| Optimization Latency | <100ms |

## 🔧 API Endpoints

- `GET /` - System status
- `GET /health` - Health check
- `POST /vehicle/register` - Register vehicle
- `GET /vehicles` - List all vehicles
- `GET /route/optimize` - Get optimal route
- `GET /traffic/congestion` - Current congestion levels
- `GET /traffic/predict` - Traffic predictions
- `POST /event/log` - Log traffic event
- `GET /metrics` - System performance metrics

## 🏭 Use Cases

- **Distribution Centers**: Large-scale e-commerce fulfillment
- **Manufacturing**: Just-in-time material handling
- **Cold Storage**: Temperature-controlled logistics
- **Automotive**: Parts and assembly line management
- **Retail**: Regional distribution hubs

## 🔒 Safety Features

- **Collision Detection**: Real-time proximity monitoring
- **Emergency Stops**: Instant vehicle halt capability
- **Speed Zones**: Dynamic speed adjustment
- **Human Awareness**: Worker detection and avoidance
- **Audit Logging**: Complete movement history

## 📈 Business Impact

- **Cost Reduction**: 18-25% lower operational costs
- **Throughput**: 22% increase in daily operations
- **Safety**: 28% reduction in incidents
- **Efficiency**: 35% faster vehicle movements
- **Scalability**: Support for 500+ vehicles

## 📚 Documentation

Detailed academic abstract available in [docs/Abstract.md](docs/Abstract.md)

## 🤝 Contributing

Contributions welcome! Please review our guidelines before submitting.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- NetworkX for graph algorithms
- OpenCV for computer vision
- Scikit-learn for ML components

---

Optimizing the future of logistics
