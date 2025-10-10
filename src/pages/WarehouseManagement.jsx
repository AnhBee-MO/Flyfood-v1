import React, { useState } from 'react';
import { 
  Warehouse, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown,
  Search, 
  Filter, 
  Plus,
  Edit,
  Eye,
  BarChart3,
  RefreshCw,
  Download,
  Upload,
  ShoppingCart,
  Truck,
  Clock,
  CheckCircle
} from 'lucide-react';

const WarehouseManagement = () => {
  const [activeTab, setActiveTab] = useState('ton-kho');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tat-ca');
  const [selectedStatus, setSelectedStatus] = useState('tat-ca');

  // Sample inventory data
  const inventoryItems = [
    {
      id: 1,
      name: 'Beef Patty',
      category: 'Meat',
      currentStock: 150,
      minStock: 100,
      maxStock: 500,
      unit: 'kg',
      costPerUnit: 180000,
      supplier: 'Fresh Meat Co.',
      lastRestocked: '2024-01-15',
      expiryDate: '2024-01-25',
      status: 'con-hang',
      location: 'Freezer A-1'
    },
    {
      id: 2,
      name: 'Pizza Dough',
      category: 'Bakery',
      currentStock: 45,
      minStock: 50,
      maxStock: 200,
      unit: 'kg',
      costPerUnit: 25000,
      supplier: 'Bakery Supplies Ltd.',
      lastRestocked: '2024-01-14',
      expiryDate: '2024-01-20',
      status: 'sap-het',
      location: 'Cooler B-2'
    },
    {
      id: 3,
      name: 'Tomatoes',
      category: 'Vegetables',
      currentStock: 80,
      minStock: 30,
      maxStock: 150,
      unit: 'kg',
      costPerUnit: 15000,
      supplier: 'Fresh Produce Inc.',
      lastRestocked: '2024-01-16',
      expiryDate: '2024-01-22',
      status: 'con-hang',
      location: 'Cooler C-1'
    },
    {
      id: 4,
      name: 'Cheese',
      category: 'Dairy',
      currentStock: 5,
      minStock: 20,
      maxStock: 100,
      unit: 'kg',
      costPerUnit: 120000,
      supplier: 'Dairy Fresh Co.',
      lastRestocked: '2024-01-10',
      expiryDate: '2024-01-18',
      status: 'nguy-hiem',
      location: 'Cooler A-3'
    },
    {
      id: 5,
      name: 'French Fries',
      category: 'Frozen',
      currentStock: 200,
      minStock: 100,
      maxStock: 400,
      unit: 'kg',
      costPerUnit: 35000,
      supplier: 'Frozen Foods Ltd.',
      lastRestocked: '2024-01-12',
      expiryDate: '2024-06-15',
      status: 'con-hang',
      location: 'Freezer B-1'
    }
  ];

  const categories = ['Meat', 'Bakery', 'Vegetables', 'Dairy', 'Frozen', 'Beverages', 'Condiments'];
  const statuses = ['con-hang', 'sap-het', 'nguy-hiem', 'het-hang'];

  // Recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'restock',
      item: 'Beef Patty',
      quantity: 100,
      timestamp: '2024-01-16 09:30',
      user: 'Nguyễn Văn An'
    },
    {
      id: 2,
      type: 'usage',
      item: 'Pizza Dough',
      quantity: -25,
      timestamp: '2024-01-16 08:15',
      user: 'System Auto'
    },
    {
      id: 3,
      type: 'alert',
      item: 'Cheese',
      message: 'Stock below minimum threshold',
      timestamp: '2024-01-16 07:45',
      user: 'System Alert'
    }
  ];

  // Filter inventory
  const filteredInventory = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'tat-ca' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'tat-ca' || item.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'con-hang': return 'bg-green-100 text-green-800';
      case 'sap-het': return 'bg-yellow-100 text-yellow-800';
      case 'nguy-hiem': return 'bg-red-100 text-red-800';
      case 'het-hang': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStockPercentage = (current, max) => {
    return Math.min((current / max) * 100, 100);
  };

  const getStockBarColor = (status) => {
    switch (status) {
      case 'con-hang': return 'bg-green-500';
      case 'sap-het': return 'bg-yellow-500';
      case 'nguy-hiem': return 'bg-red-500';
      case 'het-hang': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  // Calculate stats
  const totalItems = inventoryItems.length;
  const lowStockItems = inventoryItems.filter(item => item.status === 'sap-het' || item.status === 'nguy-hiem').length;
  const totalValue = inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0);
  const criticalItems = inventoryItems.filter(item => item.status === 'nguy-hiem').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý kho hàng</h1>
          <p className="text-gray-600 mt-2">Tổng quan tồn kho và quản lý hàng hóa</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            <span>Xuất dữ liệu</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Upload className="w-4 h-4" />
            <span>Nhập dữ liệu</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Thêm sản phẩm</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng sản phẩm</p>
              <p className="text-xl font-bold text-gray-900">{totalItems}</p>
            </div>
            <Package className="w-7 h-7 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Cảnh báo tồn kho thấp</p>
              <p className="text-xl font-bold text-yellow-600">{lowStockItems}</p>
            </div>
            <AlertTriangle className="w-7 h-7 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Sản phẩm cần chú ý</p>
              <p className="text-xl font-bold text-red-600">{criticalItems}</p>
            </div>
            <AlertTriangle className="w-7 h-7 text-red-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng giá trị</p>
              <p className="text-xl font-bold text-green-600">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND',
                  notation: 'compact'
                }).format(totalValue)}
              </p>
            </div>
            <TrendingUp className="w-7 h-7 text-green-600" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('ton-kho')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'ton-kho'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Tổng quan tồn kho
            </button>
            <button
              onClick={() => setActiveTab('hoat-dong')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'hoat-dong'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Hoạt động gần đây
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'ton-kho' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm tồn kho..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả danh mục</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả trạng thái</option>
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>

                <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                  <RefreshCw className="w-4 h-4" />
                  <span>Làm mới</span>
                </button>
              </div>

              {/* Inventory Table */}
              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Sản phẩm
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mức tồn kho
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Giá trị
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hạn sử dụng
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredInventory.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{item.name}</div>
                            <div className="text-sm text-gray-500">{item.category} • {item.location}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="space-y-1">
                            <div className="text-sm text-gray-900">
                              {item.currentStock} {item.unit} / {item.maxStock} {item.unit}
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${getStockBarColor(item.status)}`}
                                style={{ width: `${getStockPercentage(item.currentStock, item.maxStock)}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(item.currentStock * item.costPerUnit)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {new Date(item.expiryDate).toLocaleDateString('vi-VN')}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 hover:text-purple-900">
                              <ShoppingCart className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'hoat-dong' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Hoạt động gần đây</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Thêm hoạt động</span>
                </button>
              </div>

              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          activity.type === 'restock' ? 'bg-green-100' :
                          activity.type === 'usage' ? 'bg-blue-100' :
                          'bg-red-100'
                        }`}>
                          {activity.type === 'restock' && <TrendingUp className="w-5 h-5 text-green-600" />}
                          {activity.type === 'usage' && <TrendingDown className="w-5 h-5 text-blue-600" />}
                          {activity.type === 'alert' && <AlertTriangle className="w-5 h-5 text-red-600" />}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {activity.type === 'restock' && `Restocked ${activity.item}`}
                            {activity.type === 'usage' && `Used ${activity.item}`}
                            {activity.type === 'alert' && activity.message}
                          </div>
                          <div className="text-sm text-gray-500">
                            {activity.quantity && `Quantity: ${activity.quantity > 0 ? '+' : ''}${activity.quantity}`}
                            {activity.user && ` • By: ${activity.user}`}
                          </div>
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">
                        {activity.timestamp}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WarehouseManagement;