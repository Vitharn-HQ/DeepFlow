import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Package, Truck, MapPin, AlertTriangle, TrendingUp, Clock, Activity, Zap, ArrowRight, CheckCircle, XCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [trafficData, setTrafficData] = useState([])
  const [alerts, setAlerts] = useState([])
  const [vehicles, setVehicles] = useState([])

  useEffect(() => {
    const generateTrafficData = () => {
      const data = []
      for (let i = 0; i < 12; i++) {
        data.push({
          time: `${i * 2}:00`,
          forklifts: Math.floor(Math.random() * 15) + 5,
          agvs: Math.floor(Math.random() * 10) + 3,
            humans: Math.floor(Math.random() * 8) + 2,
          congestion: (Math.random() * 40 + 20).toFixed(0)
        })
      }
      setTrafficData(data)
    }

    const generateAlerts = () => {
      const alertData = [
        { id: 1, type: 'congestion', location: 'Zone A-3', severity: 'high', time: '2 min ago', status: 'active' },
        { id: 2, type: 'collision', location: 'Intersection B-7', severity: 'critical', time: '5 min ago', status: 'resolved' },
        { id: 3, type: 'delay', location: 'Loading Dock 2', severity: 'medium', time: '12 min ago', status: 'active' },
        { id: 4, type: 'bottleneck', location: 'Aisle C-12', severity: 'high', time: '18 min ago', status: 'resolved' }
      ]
      setAlerts(alertData)
    }

    const generateVehicles = () => {
      const vehicleData = [
        { id: 'AGV-001', type: 'AGV', status: 'active', location: 'Zone A-1', battery: 87, load: 'Full' },
        { id: 'AGV-002', type: 'AGV', status: 'active', location: 'Zone B-3', battery: 92, load: 'Partial' },
        { id: 'FLT-003', type: 'Forklift', status: 'idle', location: 'Charging Station', battery: 45, load: 'Empty' },
        { id: 'AGV-004', type: 'AGV', status: 'maintenance', location: 'Workshop', battery: 0, load: 'Empty' },
        { id: 'FLT-005', type: 'Forklift', status: 'active', location: 'Zone C-5', battery: 78, load: 'Full' }
      ]
      setVehicles(vehicleData)
    }

    generateTrafficData()
    generateAlerts()
    generateVehicles()
  }, [])

  const glassCard = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px'
  }

  return (
    <div className="min-h-screen p-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-600">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
                DeepFlow
              </h1>
              <p className="text-gray-400 text-sm">Real-time Warehouse Traffic Optimizer</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 min-w-0">{['dashboard', 'vehicles', 'alerts'].map(tab => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                  { label: 'Active Vehicles', value: '23', icon: Truck, color: 'orange' },
                  { label: 'Throughput', value: '847/hr', icon: TrendingUp, color: 'green' },
                  { label: 'Avg Wait Time', value: '2.3s', icon: Clock, color: 'blue' },
                  { label: 'Efficiency', value: '94.2%', icon: Zap, color: 'purple' }
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05 }}
                    style={glassCard}
                    className="p-6"
                  >
                    <stat.icon className={`w-6 h-6 text-${stat.color}-400 mb-3`} />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Activity className="w-5 h-5 text-orange-400" />
                    Traffic Volume (24h)
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={trafficData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Area type="monotone" dataKey="forklifts" stroke="#f97316" fill="#f97316" fillOpacity={0.3} name="Forklifts" />
                      <Area type="monotone" dataKey="agvs" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} name="AGVs" />
                      <Area type="monotone" dataKey="humans" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} name="Humans" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div style={glassCard} className="p-6">
                  <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-orange-400" />
                    Congestion Levels
                  </h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={trafficData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="time" stroke="#666" />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{ background: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                      />
                      <Bar dataKey="congestion" fill="#f97316" name="Congestion %" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div style={glassCard} className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  Zone Overview
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { zone: 'Zone A', status: 'optimal', vehicles: 8, efficiency: 96 },
                    { zone: 'Zone B', status: 'busy', vehicles: 12, efficiency: 88 },
                    { zone: 'Zone C', status: 'congested', vehicles: 15, efficiency: 72 },
                    { zone: 'Zone D', status: 'optimal', vehicles: 6, efficiency: 98 }
                  ].map((zone, i) => (
                    <motion.div
                      key={zone.zone}
                      whileHover={{ scale: 1.05 }}
                      className={`p-4 rounded-xl border ${
                        zone.status === 'optimal' ? 'bg-green-500/10 border-green-500/30' :
                        zone.status === 'busy' ? 'bg-yellow-500/10 border-yellow-500/30' :
                        'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <p className="font-semibold mb-2">{zone.zone}</p>
                      <p className="text-sm text-gray-400">{zone.vehicles} vehicles</p>
                      <p className="text-sm text-gray-400">{zone.efficiency}% efficiency</p>
                      <div className={`mt-2 text-xs font-medium ${
                        zone.status === 'optimal' ? 'text-green-400' :
                        zone.status === 'busy' ? 'text-yellow-400' :
                        'text-red-400'
                      }`}>
                        {zone.status.toUpperCase()}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'vehicles' && (
            <motion.div
              key="vehicles"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Truck className="w-5 h-5 text-orange-400" />
                Fleet Management
              </h2>
              <div className="space-y-3">
                {vehicles.map((vehicle, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-wrap gap-2 items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        vehicle.status === 'active' ? 'bg-green-500/20' :
                        vehicle.status === 'idle' ? 'bg-yellow-500/20' :
                        'bg-red-500/20'
                      }`}>
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold">{vehicle.id}</p>
                        <p className="text-gray-400 text-sm">{vehicle.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-400">Location</p>
                        <p className="font-medium">{vehicle.location}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-400">Battery</p>
                        <p className={`font-medium ${vehicle.battery > 50 ? 'text-green-400' : vehicle.battery > 20 ? 'text-yellow-400' : 'text-red-400'}`}>
                          {vehicle.battery}%
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-400">Load</p>
                        <p className="font-medium">{vehicle.load}</p>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        vehicle.status === 'active' ? 'bg-green-500/20 text-green-400' :
                        vehicle.status === 'idle' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {vehicle.status}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              style={glassCard}
              className="p-6"
            >
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                System Alerts
              </h2>
              <div className="space-y-3">
                {alerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`p-4 rounded-xl border flex items-center justify-between ${
                      alert.severity === 'critical' ? 'bg-red-500/10 border-red-500/30' :
                      alert.severity === 'high' ? 'bg-orange-500/10 border-orange-500/30' :
                      'bg-yellow-500/10 border-yellow-500/30'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${
                        alert.severity === 'critical' ? 'bg-red-500/20' :
                        alert.severity === 'high' ? 'bg-orange-500/20' :
                        'bg-yellow-500/20'
                      }`}>
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold capitalize">{alert.type}</p>
                        <p className="text-gray-400 text-sm">{alert.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-400">{alert.time}</p>
                        <p className={`text-xs font-medium capitalize ${
                          alert.severity === 'critical' ? 'text-red-400' :
                          alert.severity === 'high' ? 'text-orange-400' :
                          'text-yellow-400'
                        }`}>
                          {alert.severity}
                        </p>
                      </div>
                      {alert.status === 'resolved' ? (
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-400" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

export default App
