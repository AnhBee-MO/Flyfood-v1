import React, { useState } from 'react';
import { 
  Truck, 
  Users, 
  Package, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Search, 
  Filter, 
  Plus,
  Edit,
  Eye,
  Phone,
  Mail,
  MapPin,
  Star,
  Calendar,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  FileText,
  Download,
  Upload
} from 'lucide-react';

const SupplyChainManagement = () => {
  const [activeTab, setActiveTab] = useState('suppliers');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tat-ca');
  const [selectedStatus, setSelectedStatus] = useState('tat-ca');

  // Sample suppliers data
  const suppliers = [
    {
      id: 1,
      name: 'Fresh Meat Co.',
      category: 'Meat & Poultry',
      contact: {
        phone: '+84 901 234 567',
        email: 'contact@freshmeat.vn',
        address: '123 Nguyen Trai, District 1, Ho Chi Minh City'
      },
      rating: 4.8,
      totalOrders: 156,
      totalValue: 2450000000,
      status: 'hoat-dong',
      lastOrder: '2024-01-15',
      products: ['Beef Patty', 'Chicken Breast', 'Pork Belly'],
      paymentTerms: '30 days',
      deliveryTime: '1-2 days'
    },
    {
      id: 2,
      name: 'Bakery Supplies Ltd.',
      category: 'Bakery & Grains',
      contact: {
        phone: '+84 902 345 678',
        email: 'orders@bakerysupplies.vn',
        address: '456 Le Loi, District 3, Ho Chi Minh City'
      },
      rating: 4.6,
      totalOrders: 89,
      totalValue: 890000000,
      status: 'hoat-dong',
      lastOrder: '2024-01-14',
      products: ['Pizza Dough', 'Bread Rolls', 'Flour'],
      paymentTerms: '15 days',
      deliveryTime: '2-3 days'
    },
    {
      id: 3,
      name: 'Fresh Produce Inc.',
      category: 'Vegetables & Fruits',
      contact: {
        phone: '+84 903 456 789',
        email: 'sales@freshproduce.vn',
        address: '789 Hai Ba Trung, District 1, Ho Chi Minh City'
      },
      rating: 4.9,
      totalOrders: 234,
      totalValue: 1200000000,
      status: 'hoat-dong',
      lastOrder: '2024-01-16',
      products: ['Tomatoes', 'Lettuce', 'Onions', 'Bell Peppers'],
      paymentTerms: '7 days',
      deliveryTime: '1 day'
    },
    {
      id: 4,
      name: 'Dairy Fresh Co.',
      category: 'Dairy Products',
      contact: {
        phone: '+84 904 567 890',
        email: 'info@dairyfresh.vn',
        address: '321 Dong Khoi, District 1, Ho Chi Minh City'
      },
      rating: 4.3,
      totalOrders: 67,
      totalValue: 780000000,
      status: 'cho-duyet',
      lastOrder: '2024-01-10',
      products: ['Cheese', 'Milk', 'Butter', 'Yogurt'],
      paymentTerms: '21 days',
      deliveryTime: '1-2 days'
    },
    {
      id: 5,
      name: 'Frozen Foods Ltd.',
      category: 'Frozen Products',
      contact: {
        phone: '+84 905 678 901',
        email: 'contact@frozenfoods.vn',
        address: '654 Nguyen Hue, District 1, Ho Chi Minh City'
      },
      rating: 4.7,
      totalOrders: 123,
      totalValue: 1560000000,
      status: 'hoat-dong',
      lastOrder: '2024-01-12',
      products: ['French Fries', 'Ice Cream', 'Frozen Vegetables'],
      paymentTerms: '30 days',
      deliveryTime: '2-4 days'
    }
  ];

  // Sample procurement orders
  const procurementOrders = [
    {
      id: 'PO-2024-001',
      supplier: 'Fresh Meat Co.',
      items: [
        { name: 'Beef Patty', quantity: 100, unit: 'kg', unitPrice: 180000 },
        { name: 'Chicken Breast', quantity: 50, unit: 'kg', unitPrice: 120000 }
      ],
      totalAmount: 24000000,
      status: 'delivered',
      orderDate: '2024-01-10',
      expectedDelivery: '2024-01-12',
      actualDelivery: '2024-01-12'
    },
    {
      id: 'PO-2024-002',
      supplier: 'Fresh Produce Inc.',
      items: [
        { name: 'Tomatoes', quantity: 30, unit: 'kg', unitPrice: 15000 },
        { name: 'Lettuce', quantity: 20, unit: 'kg', unitPrice: 25000 }
      ],
      totalAmount: 950000,
      status: 'in-transit',
      orderDate: '2024-01-14',
      expectedDelivery: '2024-01-16',
      actualDelivery: null
    },
    {
      id: 'PO-2024-003',
      supplier: 'Dairy Fresh Co.',
      items: [
        { name: 'Cheese', quantity: 25, unit: 'kg', unitPrice: 120000 }
      ],
      totalAmount: 3000000,
      status: 'cho-duyet',
      orderDate: '2024-01-15',
      expectedDelivery: '2024-01-17',
      actualDelivery: null
    }
  ];

  const categories = ['Meat & Poultry', 'Bakery & Grains', 'Vegetables & Fruits', 'Dairy Products', 'Frozen Products', 'Beverages', 'Condiments'];
  const statuses = ['hoat-dong', 'cho-duyet', 'khong-hoat-dong'];

  // Filter suppliers
  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         supplier.contact.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'tat-ca' || supplier.category === selectedCategory;
    const matchesStatus = selectedStatus === 'tat-ca' || supplier.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'hoat-dong': return 'bg-green-100 text-green-800';
      case 'cho-duyet': return 'bg-yellow-100 text-yellow-800';
      case 'khong-hoat-dong': return 'bg-gray-100 text-gray-800';
      case 'da-giao': return 'bg-green-100 text-green-800';
      case 'dang-van-chuyen': return 'bg-blue-100 text-blue-800';
      case 'da-xac-nhan': return 'bg-purple-100 text-purple-800';
      case 'da-huy': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'da-giao': return <CheckCircle className="w-4 h-4" />;
      case 'dang-van-chuyen': return <Truck className="w-4 h-4" />;
      case 'cho-duyet': return <Clock className="w-4 h-4" />;
      case 'da-huy': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  // Calculate stats
  const totalSuppliers = suppliers.length;
  const activeSuppliers = suppliers.filter(s => s.status === 'hoat-dong').length;
  const totalSpend = suppliers.reduce((sum, supplier) => sum + supplier.totalValue, 0);
  const avgRating = suppliers.reduce((sum, supplier) => sum + supplier.rating, 0) / suppliers.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý chuỗi cung ứng</h1>
          <p className="text-gray-600 mt-2">Danh bạ nhà cung cấp và quản lý mua sắm</p>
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
            <span>Thêm nhà cung cấp</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng nhà cung cấp</p>
              <p className="text-2xl font-bold text-gray-900">{totalSuppliers}</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Nhà cung cấp hoạt động</p>
              <p className="text-2xl font-bold text-green-600">{activeSuppliers}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng chi tiêu</p>
              <p className="text-2xl font-bold text-purple-600">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND',
                  notation: 'compact'
                }).format(totalSpend)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Đánh giá trung bình</p>
              <p className="text-2xl font-bold text-yellow-600">{avgRating.toFixed(1)}</p>
            </div>
            <Star className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('suppliers')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'suppliers'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Danh bạ nhà cung cấp
            </button>
            <button
              onClick={() => setActiveTab('procurement')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'procurement'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Đơn hàng mua sắm
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'suppliers' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm nhà cung cấp..."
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
              </div>

              {/* Suppliers Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredSuppliers.map((supplier) => (
                  <div key={supplier.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{supplier.name}</h3>
                        <p className="text-sm text-gray-600">{supplier.category}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(supplier.status)}`}>
                        {supplier.status}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <span>{supplier.contact.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{supplier.contact.email}</span>
                      </div>
                      <div className="flex items-start space-x-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mt-0.5" />
                        <span>{supplier.contact.address}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500">Đánh giá</p>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium">{supplier.rating}</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tổng đơn hàng</p>
                        <p className="text-sm font-medium">{supplier.totalOrders}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Tổng giá trị</p>
                        <p className="text-sm font-medium">
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND',
                            notation: 'compact'
                          }).format(supplier.totalValue)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Đơn hàng cuối</p>
                        <p className="text-sm font-medium">
                          {new Date(supplier.lastOrder).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs text-gray-500 mb-2">Sản phẩm</p>
                      <div className="flex flex-wrap gap-1">
                        {supplier.products.slice(0, 3).map((product, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {product}
                          </span>
                        ))}
                        {supplier.products.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            +{supplier.products.length - 3} thêm
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="text-xs text-gray-500">
                        Thanh toán: {supplier.paymentTerms} • Giao hàng: {supplier.deliveryTime}
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-purple-600 hover:text-purple-900">
                          <FileText className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'procurement' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Đơn hàng mua sắm</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Đơn hàng mới</span>
                </button>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã đơn hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nhà cung cấp
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Sản phẩm
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Số tiền
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Giao hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {procurementOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{order.id}</div>
                          <div className="text-sm text-gray-500">
                            {new Date(order.orderDate).toLocaleDateString('vi-VN')}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{order.supplier}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {order.items.map((item, index) => (
                              <div key={index}>
                                {item.name} ({item.quantity} {item.unit})
                              </div>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(order.totalAmount)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(order.status)}
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div>Dự kiến: {new Date(order.expectedDelivery).toLocaleDateString('vi-VN')}</div>
                          {order.actualDelivery && (
                            <div>Thực tế: {new Date(order.actualDelivery).toLocaleDateString('vi-VN')}</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-purple-600 hover:text-purple-900">
                              <FileText className="w-4 h-4" />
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
        </div>
      </div>
    </div>
  );
};

export default SupplyChainManagement;