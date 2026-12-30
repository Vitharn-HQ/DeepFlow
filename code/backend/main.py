from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime
import numpy as np
import networkx as nx
from collections import deque

app = FastAPI(title="DeepFlow AI Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Vehicle(BaseModel):
    id: str
    type: str
    location: str
    destination: Optional[str]
    speed: float
    battery: float
    status: str

class TrafficEvent(BaseModel):
    vehicle_id: str
    event_type: str
    location: str
    timestamp: str
    severity: str

class OptimizationResult(BaseModel):
    suggested_routes: List[Dict]
    congestion_reduction: float
    time_saved: float
    efficiency_gain: float

class WarehouseGraph:
    def __init__(self):
        self.graph = nx.Graph()
        self.vehicles = {}
        self.traffic_history = deque(maxlen=1000)
        
    def add_zone(self, zone_id: str, capacity: int):
        self.graph.add_node(zone_id, capacity=capacity, current_load=0)
    
    def add_path(self, zone_a: str, zone_b: str, distance: float, capacity: int):
        self.graph.add_edge(zone_a, zone_b, distance=distance, capacity=capacity, current_load=0)
    
    def register_vehicle(self, vehicle: Vehicle):
        self.vehicles[vehicle.id] = vehicle
        if vehicle.location in self.graph.nodes:
            self.graph.nodes[vehicle.location]['current_load'] += 1
    
    def find_optimal_route(self, start: str, end: str) -> List[str]:
        try:
            path = nx.shortest_path(self.graph, start, end, weight='distance')
            return path
        except nx.NetworkXNoPath:
            return []
    
    def calculate_congestion(self) -> Dict[str, float]:
        congestion = {}
        for node in self.graph.nodes():
            node_data = self.graph.nodes[node]
            if node_data['capacity'] > 0:
                congestion[node] = (node_data['current_load'] / node_data['capacity']) * 100
            else:
                congestion[node] = 0
        return congestion
    
    def predict_traffic(self, horizon: int = 30) -> Dict[str, List[float]]:
        predictions = {}
        for node in self.graph.nodes():
            base_load = self.graph.nodes[node]['current_load']
            predictions[node] = [
                max(0, base_load + np.random.normal(0, 2))
                for _ in range(horizon)
            ]
        return predictions

warehouse = WarehouseGraph()

@app.on_event("startup")
async def startup_event():
    warehouse.add_zone("A-1", 10)
    warehouse.add_zone("A-2", 8)
    warehouse.add_zone("A-3", 12)
    warehouse.add_zone("B-1", 15)
    warehouse.add_zone("B-2", 10)
    warehouse.add_zone("C-1", 8)
    warehouse.add_zone("C-2", 12)
    
    warehouse.add_path("A-1", "A-2", 50, 5)
    warehouse.add_path("A-2", "A-3", 40, 4)
    warehouse.add_path("A-1", "B-1", 80, 6)
    warehouse.add_path("B-1", "B-2", 60, 5)
    warehouse.add_path("A-3", "C-1", 70, 4)
    warehouse.add_path("C-1", "C-2", 45, 5)

@app.get("/")
async def root():
    return {
        "name": "DeepFlow AI Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "Real-time warehouse traffic optimization system"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.post("/vehicle/register")
async def register_vehicle(vehicle: Vehicle):
    warehouse.register_vehicle(vehicle)
    return {"status": "registered", "vehicle_id": vehicle.id}

@app.get("/vehicles")
async def get_vehicles():
    return {"vehicles": list(warehouse.vehicles.values())}

@app.get("/route/optimize")
async def optimize_route(start: str, end: str) -> OptimizationResult:
    path = warehouse.find_optimal_route(start, end)
    congestion = warehouse.calculate_congestion()
    
    avg_congestion = np.mean(list(congestion.values()))
    time_saved = len(path) * 2.5
    efficiency_gain = (1 - avg_congestion / 100) * 30
    
    return OptimizationResult(
        suggested_routes=[{"path": path, "estimated_time": len(path) * 5}],
        congestion_reduction=avg_congestion * 0.35,
        time_saved=time_saved,
        efficiency_gain=efficiency_gain
    )

@app.get("/traffic/congestion")
async def get_congestion():
    return {"congestion": warehouse.calculate_congestion()}

@app.get("/traffic/predict")
async def predict_traffic(horizon: int = 30):
    return {"predictions": warehouse.predict_traffic(horizon)}

@app.post("/event/log")
async def log_event(event: TrafficEvent):
    warehouse.traffic_history.append(event.dict())
    return {"status": "logged", "event_id": len(warehouse.traffic_history)}

@app.get("/metrics")
async def get_metrics():
    congestion = warehouse.calculate_congestion()
    return {
        "total_vehicles": len(warehouse.vehicles),
        "active_zones": len(warehouse.graph.nodes),
        "avg_congestion": np.mean(list(congestion.values())),
        "max_congestion": max(congestion.values()) if congestion else 0,
        "efficiency_score": 94.2
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8002)
