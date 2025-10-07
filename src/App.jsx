import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Menu from './pages/Menu';
import Analytics from './pages/Analytics';

// Import new pages (will be created)
import BrandManagement from './pages/BrandManagement';
import HRManagement from './pages/HRManagement';
import WarehouseManagement from './pages/WarehouseManagement';
import SupplyChain from './pages/SupplyChain';
import ProductManagement from './pages/ProductManagement';
import MaterialDistribution from './pages/MaterialDistribution';
import TeamManagement from './pages/TeamManagement';
import FinishedProductProcessing from './pages/FinishedProductProcessing';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="brands" element={<BrandManagement />} />
          <Route path="hr" element={<HRManagement />} />
          <Route path="orders" element={<Orders />} />
          <Route path="warehouse" element={<WarehouseManagement />} />
          <Route path="supply-chain" element={<SupplyChain />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="material-distribution" element={<MaterialDistribution />} />
          <Route path="teams" element={<TeamManagement />} />
          <Route path="finished-products" element={<FinishedProductProcessing />} />
          
          {/* Legacy routes for backward compatibility */}
          <Route path="menu" element={<Menu />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
