import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import BrandManagement from './pages/BrandManagement';
import OrderManagement from './pages/OrderManagement';
import ProductManagement from './pages/ProductManagement';
import FinishedProductProcessing from './pages/FinishedProductProcessing';
import MaterialDistribution from './pages/MaterialDistribution';
import HRManagement from './pages/HRManagement';
import TeamManagement from './pages/TeamManagement';
import WarehouseManagement from './pages/WarehouseManagement';
import SupplyChainManagement from './pages/SupplyChainManagement';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="brands" element={<BrandManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="finished-products" element={<FinishedProductProcessing />} />
          <Route path="materials" element={<MaterialDistribution />} />
          <Route path="hr" element={<HRManagement />} />
          <Route path="teams" element={<TeamManagement />} />
          <Route path="warehouse" element={<WarehouseManagement />} />
          <Route path="supply-chain" element={<SupplyChainManagement />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
