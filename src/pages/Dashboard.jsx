import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Users, 
  ShoppingCart, 
  DollarSign,
  Building2,
  Package,
  Truck,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  Bell
} from 'lucide-react';

const Dashboard = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('hom-nay');

  // KPI Data
  const kpiData = [
    {
      title: 'Tổng doanh thu',
      value: '2.4 tỷ VNĐ',
      change: '+12.5%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'green'
    },
    {
      title: 'Đơn hàng hôm nay',
      value: '1,247',
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCart,
      color: 'blue'
    },
    {
      title: 'Nhân viên hoạt động',
      value: '156',
      change: '+2.1%',
      changeType: 'positive',
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Cửa hàng hoạt động',
      value: '12',
      change: '0%',
      changeType: 'neutral',
      icon: Building2,
      color: 'orange'
    }
  ];

  // Recent Activities
  const recentActivities = [
    {
      id: 1,
      type: 'don-hang',
      title: 'Đơn hàng mới #12345',
      description: 'Flyfood Central - 3 món, 450,000 VNĐ',
      time: '2 phút trước',
      status: 'moi'
    },
    {
      id: 2,
      type: 'kho-hang',
      title: 'Cảnh báo tồn kho',
      description: 'Thịt bò sắp hết hàng tại Flyfood Express',
      time: '15 phút trước',
      status: 'canh-bao'
    },
    {
      id: 3,
      type: 'nhan-vien',
      title: 'Nhân viên chấm công',
      description: 'Nguyễn Văn A đã chấm công ca sáng',
      time: '1 giờ trước',
      status: 'thanh-cong'
    },
    {
      id: 4,
      type: 'giao-hang',
      title: 'Giao hàng hoàn thành',
      description: 'Đơn #12340 đã được giao thành công',
      time: '2 giờ trước',
      status: 'thanh-cong'
    }
  ];

  // Quick Actions
  const quickActions = [
    {
      title: 'Tạo đơn hàng mới',
      description: 'Thêm đơn hàng cho khách hàng',
      icon: ShoppingCart,
      color: 'blue',
      link: '/orders'
    },
    {
      title: 'Quản lý nhân viên',
      description: 'Xem và quản lý nhân viên',
      icon: Users,
      color: 'purple',
      link: '/hr'
    },
    {
      title: 'Kiểm tra kho hàng',
      description: 'Theo dõi tồn kho và nhập hàng',
      icon: Package,
      color: 'green',
      link: '/warehouse'
    },
    {
      title: 'Báo cáo doanh thu',
      description: 'Xem báo cáo và thống kê',
      icon: BarChart3,
      color: 'orange',
      link: '/brands'
    }
  ];

  // Performance Data
  const performanceData = [
    {
      title: 'Flyfood Central',
      revenue: '850M VNĐ',
      orders: 420,
      growth: '+15.2%',
      status: 'xuat-sac'
    },
    {
      title: 'Flyfood Express',
      revenue: '620M VNĐ',
      orders: 315,
      growth: '+8.7%',
      status: 'tot'
    },
    {
      title: 'Flyfood Deluxe',
      revenue: '1.2B VNĐ',
      orders: 280,
      growth: '+22.1%',
      status: 'xuat-sac'
    },
    {
      title: 'Flyfood Cafe',
      revenue: '380M VNĐ',
      orders: 195,
      growth: '+5.3%',
      status: 'trung-binh'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'xuat-sac': return 'text-green-600 bg-green-100';
      case 'tot': return 'text-blue-600 bg-blue-100';
      case 'trung-binh': return 'text-yellow-600 bg-yellow-100';
      case 'canh-bao': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'don-hang': return ShoppingCart;
      case 'kho-hang': return Package;
      case 'nhan-vien': return Users;
      case 'giao-hang': return Truck;
      default: return Bell;
    }
  };

  const getActivityColor = (status) => {
    switch (status) {
      case 'moi': return 'text-blue-600 bg-blue-100';
      case 'canh-bao': return 'text-yellow-600 bg-yellow-100';
      case 'thanh-cong': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Tổng quan hệ thống</h1>
          <p className="text-gray-600 mt-1 text-sm">Chào mừng trở lại! Đây là tổng quan về hoạt động kinh doanh của bạn.</p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="hom-nay">Hôm nay</option>
            <option value="tuan-nay">Tuần này</option>
            <option value="thang-nay">Tháng này</option>
            <option value="nam-nay">Năm này</option>
          </select>
          <button className="flex items-center space-x-2 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
            <Calendar className="w-4 h-4" />
            <span>Xuất báo cáo</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-xl font-bold text-gray-900 mt-2">{kpi.value}</p>
                  <div className="flex items-center mt-2">
                    {kpi.changeType === 'positive' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : kpi.changeType === 'negative' ? (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    ) : null}
                    <span className={`text-sm font-medium ${
                      kpi.changeType === 'positive' ? 'text-green-600' : 
                      kpi.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {kpi.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">so với hôm qua</span>
                  </div>
                </div>
                <div className={`p-2.5 rounded-lg bg-${kpi.color}-100`}>
                  <Icon className={`w-5 h-5 text-${kpi.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Performance by Brand */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Hiệu suất theo thương hiệu</h3>
              <Link to="/brands" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Xem tất cả →
              </Link>
            </div>
            <div className="space-y-4">
              {performanceData.map((brand, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{brand.title}</h4>
                      <p className="text-sm text-gray-600">{brand.orders} đơn hàng</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{brand.revenue}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(brand.status)}`}>
                        {brand.growth}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Hoạt động gần đây</h3>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Xem tất cả →
              </button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`p-2 rounded-lg ${getActivityColor(activity.status)}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Thao tác nhanh</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors group"
              >
                <div className={`p-2 rounded-lg bg-${action.color}-100 group-hover:bg-${action.color}-200 transition-colors`}>
                  <Icon className={`w-5 h-5 text-${action.color}-600`} />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 group-hover:text-blue-900">{action.title}</h4>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* System Status */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Trạng thái hệ thống</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">Tất cả dịch vụ đang hoạt động bình thường</p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">API Server</span>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Hoạt động</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Database</span>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Hoạt động</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Payment Gateway</span>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">Hoạt động</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Cảnh báo</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">2 cảnh báo cần xử lý</p>
          <div className="space-y-2">
            <div className="p-2 bg-yellow-50 rounded border-l-2 border-yellow-400">
              <p className="text-sm font-medium text-yellow-800">Tồn kho thấp</p>
              <p className="text-xs text-yellow-600">Thịt bò tại Flyfood Express</p>
            </div>
            <div className="p-2 bg-red-50 rounded border-l-2 border-red-400">
              <p className="text-sm font-medium text-red-800">Giao hàng trễ</p>
              <p className="text-xs text-red-600">Đơn #12338 quá 30 phút</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900">Lịch hôm nay</h3>
          </div>
          <p className="text-sm text-gray-600 mb-3">3 sự kiện đã lên lịch</p>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-700">09:00 - Họp nhóm quản lý</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700">14:00 - Kiểm tra kho hàng</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-700">16:30 - Đào tạo nhân viên</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;