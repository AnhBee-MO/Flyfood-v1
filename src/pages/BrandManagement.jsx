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
  Search,
  Shield
} from 'lucide-react';
import { brands } from '../data/brands';
import BrandForm from '../components/forms/BrandForm';
import BrandSettings from '../components/forms/BrandSettings';
import BrandPermissions from '../components/forms/BrandPermissions';

const BrandManagement = () => {
  const { currentBrand, currentBrandData, onBrandChange } = useOutletContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('tat-ca');
  const [viewMode, setViewMode] = useState('cards'); // cards or table
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);

  // KPI data for dashboard
  const kpiData = [
    {
      title: 'Tổng số thương hiệu',
      value: brands.length,
      change: '+2',
      changeType: 'positive',
      icon: Building2,
      color: 'blue'
    },
    {
      title: 'Thương hiệu hoạt động',
      value: brands.filter(b => b.status === 'hoat-dong').length,
      change: '+1',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Doanh thu tháng',
      value: '₫2.4B',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'emerald'
    },
    {
      title: 'Đơn hàng tháng',
      value: '15.2K',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'purple'
    }
  ];

  // Quick actions for dashboard
  const quickActions = [
    {
      title: 'Tạo thương hiệu mới',
      description: 'Thêm thương hiệu mới vào hệ thống',
      icon: Plus,
      action: () => setShowCreateForm(true),
      color: 'blue'
    },
    {
      title: 'Cấu hình thương hiệu',
      description: 'Chỉnh sửa cài đặt thương hiệu hiện tại',
      icon: Settings,
      action: () => setShowSettings(true),
      color: 'gray'
    },
    {
      title: 'Báo cáo hiệu suất',
      description: 'Xem báo cáo chi tiết về hiệu suất',
      icon: BarChart3,
      action: () => console.log('Show reports'),
      color: 'green'
    }
  ];

  const handleSaveBrand = async (brandData) => {
    try {
      // Here you would typically make an API call to save the brand
      console.log('Saving brand:', brandData);
      
      // For now, just close the form
      setShowCreateForm(false);
      setSelectedBrand(null);
      
      // You could also update local state or refetch data here
      // setBrands(prev => [...prev, brandData]); // if managing local state
      
    } catch (error) {
      console.error('Error saving brand:', error);
      // Handle error (show notification, etc.)
    }
  };

  const handleEditBrand = (brand) => {
    setSelectedBrand(brand);
    setShowCreateForm(true);
  };

  const handleCancelForm = () => {
    setShowCreateForm(false);
    setSelectedBrand(null);
  };

  const handleSaveSettings = async (settingsData) => {
    try {
      // Here you would typically make an API call to save brand settings
      console.log('Saving brand settings:', settingsData);
      
      // Close the settings modal
      setShowSettings(false);
      setSelectedBrand(null);
      
      // You could also update local state or refetch data here
      
    } catch (error) {
      console.error('Error saving brand settings:', error);
      // Handle error (show notification, etc.)
    }
  };

  const handleCancelSettings = () => {
    setShowSettings(false);
    setSelectedBrand(null);
  };

  const handleSavePermissions = async (permissionsData) => {
    try {
      // Here you would typically make an API call to save brand permissions
      console.log('Saving brand permissions:', permissionsData);
      
      // Close the permissions modal
      setShowPermissions(false);
      setSelectedBrand(null);
      
      // You could also update local state or refetch data here
      
    } catch (error) {
      console.error('Error saving brand permissions:', error);
      // Handle error (show notification, etc.)
    }
  };

  const handleCancelPermissions = () => {
    setShowPermissions(false);
    setSelectedBrand(null);
  };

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
    
    if (selectedFilter === 'tat-ca') return matchesSearch;
    if (selectedFilter === 'hoat-dong') return matchesSearch && brand.status === 'hoat-dong';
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
                  <span>{brand.activeStores} cửa hàng</span>
                </div>
                <div className="flex items-center space-x-1 text-sm text-gray-500">
                  <Users className="w-4 h-4" />
                  <span>{brand.employees} nhân viên</span>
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
              {currentBrand === brand.id ? 'Đang hoạt động' : 'Chuyển đổi'}
            </button>
            <div className="flex items-center space-x-1">
               <button 
                 onClick={() => console.log('View brand details:', brand.id)}
                 className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
               >
                 <Eye className="w-4 h-4 text-gray-600" />
               </button>
               <button 
                 onClick={() => handleEditBrand(brand)}
                 className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
               >
                 <Edit className="w-4 h-4 text-gray-600" />
               </button>
               <button 
                   onClick={() => {
                     setSelectedBrand(brand);
                     setShowSettings(true);
                   }}
                   className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                 >
                   <Settings className="w-4 h-4 text-gray-600" />
                 </button>
                 <button 
                   onClick={() => {
                     setSelectedBrand(brand);
                     setShowPermissions(true);
                   }}
                   className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                   title="Quản lý quyền"
                 >
                   <Shield className="w-4 h-4 text-gray-600" />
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
                <p className="text-green-600 text-sm font-medium">Doanh thu</p>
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
                <p className="text-blue-600 text-sm font-medium">Đơn hàng</p>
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
              <span className="text-sm text-gray-600">Đánh giá</span>
            </div>
            <span className="font-semibold text-gray-900">{brand.rating}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <TrendingUp className={`w-4 h-4 ${parseFloat(brand.growth) >= 0 ? 'text-green-500' : 'text-red-500'}`} />
              <span className="text-sm text-gray-600">Tăng trưởng</span>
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
              <span>Cập nhật {brand.lastUpdate.toLocaleDateString('vi-VN')}</span>
            </div>
            <button className="text-primary-600 hover:text-primary-700 font-medium">
              Xem chi tiết
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* KPI Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => {
          const IconComponent = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{kpi.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      kpi.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">so với tháng trước</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg bg-${kpi.color}-100`}>
                  <IconComponent className={`w-6 h-6 text-${kpi.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Thao tác nhanh</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className={`p-4 rounded-lg border-2 border-dashed border-${action.color}-200 hover:border-${action.color}-300 hover:bg-${action.color}-50 transition-all duration-200 text-left group`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-${action.color}-100 group-hover:bg-${action.color}-200 transition-colors`}>
                    <IconComponent className={`w-5 h-5 text-${action.color}-600`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{action.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{action.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý thương hiệu</h1>
          <p className="text-gray-600 mt-2">Quản lý và giám sát hoạt động của 4 thương hiệu</p>
        </div>
        
        <div className="flex items-center space-x-3">
           <button 
             onClick={() => setShowCreateForm(true)}
             className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
           >
             <Plus className="w-4 h-4" />
             <span>Thêm thương hiệu</span>
           </button>
           <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
             <BarChart3 className="w-4 h-4" />
             <span>Phân tích</span>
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
                placeholder="Tìm kiếm thương hiệu..."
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
              <option value="tat-ca">Tất cả thương hiệu</option>
              <option value="hoat-dong">Chỉ đang hoạt động</option>
              <option value="high-performance">Hiệu suất cao</option>
              <option value="needs-attention">Cần chú ý</option>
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
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Hiệu suất tổng thể</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND',
                notation: 'compact'
              }).format(brandPerformance.reduce((sum, brand) => sum + brand.revenue, 0))}
            </div>
            <div className="text-sm text-gray-600">Tổng doanh thu</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.orders, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Tổng đơn hàng</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.activeStores, 0)}
            </div>
            <div className="text-sm text-gray-600">Cửa hàng hoạt động</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">
              {brandPerformance.reduce((sum, brand) => sum + brand.employees, 0)}
            </div>
            <div className="text-sm text-gray-600">Tổng nhân viên</div>
          </div>
        </div>
      </div>

       {/* Brand Form Modal */}
       {showCreateForm && (
         <BrandForm
           brand={selectedBrand}
           onSave={handleSaveBrand}
           onCancel={handleCancelForm}
         />
       )}

       {/* Brand Settings Modal */}
       {showSettings && (
         <BrandSettings
           brand={selectedBrand}
           onSave={handleSaveSettings}
           onCancel={handleCancelSettings}
         />
       )}

       {/* Brand Permissions Modal */}
       {showPermissions && (
         <BrandPermissions
           brand={selectedBrand}
           onSave={handleSavePermissions}
           onCancel={handleCancelPermissions}
         />
       )}
     </div>
   );
 };
 
 export default BrandManagement;