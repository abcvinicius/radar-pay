
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Gastos from './pages/Gastos'
import Configuracoes from './pages/Configuracoes'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900 to-slate-900">
        <Layout>
          <Routes>
            <Route path="/" element={<Navigate to="/radar-pay" replace />} />
            <Route path="/radar-pay" element={<Dashboard />} />
            <Route path="/gastos" element={<Gastos />} />
            <Route path="/configuracoes" element={<Configuracoes />} />
          </Routes>
        </Layout>
        <Toaster position="top-right" />
      </div>
    </Router>
  )
}

export default App
