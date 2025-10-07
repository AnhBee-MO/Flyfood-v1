import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  Users, 
  TrendingUp, 
  DollarSign, 
  ShoppingCart,
  Star,
  Clock,
  Settings,
  BarChart3,
  Plus,
  Edit,
  Eye,
  Filter,
  Search
} from 'lucide-react';
import { brands } from '../data/brands';
import { getDashboardStats } from '../data/analytics';

const BrandManagement = () => {
  const { currentBrand, onBrandChange } = useOutletContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [viewMode, setViewMode] = useState('cards'); // cards or table

  // Get brand-specific stats
  const stats = getDashboardStats();

  // Brand performance data
  const brandPerformance = brands.map(brand => ({
    ...brand,
    revenue: Math.floor(Math.random() * 1000000) + 500000,
    orders: Math.floor(Math.random() * 1000) + 200,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1),
    growth: (Math.random() * 20 - 10).toFixed(1),
    activeStores: Math.floor(Math.random() * 10) + 5,
    employees: Math.floor(Math.random() * 50) + 20,
    lastUpdate: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
  }));

  const filteredBrands = brandPerformance.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedFilter === 'all') return matchesSearch;
    if (selectedFilter === 'active') return matchesSearch && brand.status === 'active';
    if (selectedFilter === 'high-performance') return matchesSearch && parseFloat(brand.growth) > 5;
    if (selectedFilter === 'needs-attention') return matchesSearch && parseFloat(brand.growth) < 0;
    
    return matchesSearch;
  });

  const BrandCard = ({ brand }) => (
    <div className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] ${
      currentBrand === brand.id ? 'border-primary-500 ring-2 ring-primary-100' : 'border-gray-200'
    }`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div 
              className="w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl font-bold"
              style={{ backgroundColor: brand.primaryColor }}
            >
              {brand.name.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{brand.name}</h3>
              <p className="text-gray-600 text-sm mt-1">{brand.description}</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <MapPin className="w-4 h-4" />
                  <span>{brand.activeStores} stores</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Users className="w-4 h-4" />
                  <span>{brand.employees} employees</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onBrandChange(brand.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                currentBrand === brand.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {currentBrand === brand.id ? 'Active' : 'Switch'}
            </button>
            <div className="flex items-center space-x-1">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Eye className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Edit className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="p-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">Revenue</p>
                <p className="text-2xl font-bold text-green-900">
                  {new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND',
                    notation: 'compact'
                  }).format(brand.revenue)}
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Orders</p>
                <p className="text-2xl font-bold text-blue-900">{brand.orders.toLocaleString()}</p>
              </div>
              <ShoppingCart className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-gray-600">Rating</span>
            </div>
            <span className="font-semibold text-gray-900">{brand.rating}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className={`w-4 h-4 ${parseFloat(brand.growth) >= 0 ? 'text-green-500' : 'text-red-500'}`} />
              <span className="text-sm text-gray-600">Growth</span>
            </div>
            <span className={`font-semibold ${parseFloat(brand.growth) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {brand.growth}%
            </span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>Updated {brand.lastUpdate.toLocaleDateString('vi-VN')}</span>
            </div>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Brand Management</h1>
          <p className="text-gray-600 mt-2">Manage and monitor your 4 brand operations</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Add Brand</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Brands</option>
              <option value="active">Active Only</option>
              <option value="high-performance">High Performance</option>
              <option value="needs-attention">Needs Attention</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'cards' ? 'bg-primary-100 text-primary-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Building2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'table' ? 'bg-primary-100 text-primary-600' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Brand Cards Grid */}
      {viewMode === 'cards' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredBrands.map(brand => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      )}

      {/* Summary Stats */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Performance</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                notation: 'compact'
              }).format(brandPerformance.reduce((sum, brand) => sum + brand.revenue, 0))}
            </div>
            <div className="text-sm text-gray-600">Total Revenue</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.orders, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Orders</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.activeStores, 0)}
            </div>
            <div className="text-sm text-gray-600">Active Stores</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.employees, 0)}
            </div>
            <div className="text-sm text-gray-600">Total Employees</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandManagement;