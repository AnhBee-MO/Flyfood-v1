import React, { useState, useMemo } from 'react';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Truck, 
  ChefHat, 
  Package, 
  MapPin,
  Filter,
  MoreHorizontal,
  AlertCircle
} from 'lucide-react';

const OrderStatusPipeline = ({ 
  orders = [], 
  onOrderClick,
  showFilters = true,
  compact = false 
}) => {
  const [selectedStatuses, setSelectedStatuses] = useState([]);
  const [timeFilter, setTimeFilter] = useState('today');

  // Order status definitions with colors and icons - wrapped in useMemo
  const orderStatuses = useMemo(() => [
    {
      id: 'pending',
      name: 'Pending',
      icon: Clock,
      color: 'gray',
      bgColor: 'bg-gray-100',
      textColor: 'text-gray-700',
      borderColor: 'border-gray-300'
    },
    {
      id: 'confirmed',
      name: 'Confirmed',
      icon: CheckCircle,
      color: 'blue',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-700',
      borderColor: 'border-blue-300'
    },
    {
      id: 'preparing',
      name: 'Preparing',
      icon: ChefHat,
      color: 'yellow',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-700',
      borderColor: 'border-yellow-300'
    },
    {
      id: 'cooking',
      name: 'Cooking',
      icon: ChefHat,
      color: 'orange',
      bgColor: 'bg-orange-100',
      textColor: 'text-orange-700',
      borderColor: 'border-orange-300'
    },
    {
      id: 'ready',
      name: 'Ready',
      icon: Package,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      borderColor: 'border-green-300'
    },
    {
      id: 'pickup',
      name: 'Pickup',
      icon: MapPin,
      color: 'purple',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-700',
      borderColor: 'border-purple-300'
    },
    {
      id: 'delivering',
      name: 'Delivering',
      icon: Truck,
      color: 'indigo',
      bgColor: 'bg-indigo-100',
      textColor: 'text-indigo-700',
      borderColor: 'border-indigo-300'
    },
    {
      id: 'completed',
      name: 'Completed',
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-100',
      textColor: 'text-green-700',
      borderColor: 'border-green-300'
    },
    {
      id: 'cancelled',
      name: 'Cancelled',
      icon: XCircle,
      color: 'red',
      bgColor: 'bg-red-100',
      textColor: 'text-red-700',
      borderColor: 'border-red-300'
    }
  ], []);

  // Filter orders by time and status
  const filteredOrders = useMemo(() => {
    let filtered = [...orders];

    // Time filter
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (timeFilter) {
      case 'today': {
        filtered = filtered.filter(order => new Date(order.createdAt) >= today);
        break;
      }
      case 'week': {
        const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(order => new Date(order.createdAt) >= weekAgo);
        break;
      }
      case 'month': {
        const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(order => new Date(order.createdAt) >= monthAgo);
        break;
      }
      default:
        break;
    }

    // Status filter
    if (selectedStatuses.length > 0) {
      filtered = filtered.filter(order => selectedStatuses.includes(order.status));
    }

    return filtered;
  }, [orders, timeFilter, selectedStatuses]);

  // Group orders by status
  const ordersByStatus = useMemo(() => {
    const grouped = {};
    orderStatuses.forEach(status => {
      grouped[status.id] = filteredOrders.filter(order => order.status === status.id);
    });
    return grouped;
  }, [filteredOrders, orderStatuses]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = filteredOrders.length;
    const completed = ordersByStatus.completed?.length || 0;
    const cancelled = ordersByStatus.cancelled?.length || 0;
    const active = total - completed - cancelled;
    
    return {
      total,
      active,
      completed,
      cancelled,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }, [filteredOrders, ordersByStatus]);

  const handleStatusFilter = (statusId) => {
    setSelectedStatuses(prev => 
      prev.includes(statusId) 
        ? prev.filter(id => id !== statusId)
        : [...prev, statusId]
    );
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (compact) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Quy trình đơn hàng</h3>
          <div className="text-sm text-gray-500">
            {stats.active} active • {stats.completed} completed
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {orderStatuses.slice(0, 6).map((status) => {
            const count = ordersByStatus[status.id]?.length || 0;
            const Icon = status.icon;
            
            return (
              <div key={status.id} className={`${status.bgColor} rounded-lg p-3 text-center`}>
                <Icon className={`w-5 h-5 mx-auto mb-1 ${status.textColor}`} />
                <div className="text-lg font-bold text-gray-900">{count}</div>
                <div className="text-xs text-gray-600">{status.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Quy trình trạng thái đơn hàng</h2>
            <p className="text-sm text-gray-500 mt-1">
              Theo dõi đơn hàng theo thời gian thực qua tất cả các giai đoạn
            </p>
          </div>
          
          {/* Stats Summary */}
          <div className="flex items-center space-x-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
              <div className="text-xs text-gray-500">Tổng đơn hàng</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{stats.active}</div>
              <div className="text-xs text-gray-500">Đang xử lý</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{stats.completionRate}%</div>
              <div className="text-xs text-gray-500">Hoàn thành</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">Thời gian:</span>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="today">Hôm nay</option>
                <option value="week">Tuần này</option>
                <option value="month">Tháng này</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Trạng thái:</span>
              <div className="flex space-x-1">
                {orderStatuses.slice(0, 5).map((status) => (
                  <button
                    key={status.id}
                    onClick={() => handleStatusFilter(status.id)}
                    className={`px-2 py-1 text-xs rounded ${
                      selectedStatuses.includes(status.id)
                        ? `${status.bgColor} ${status.textColor}`
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {status.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Pipeline */}
      <div className="p-6">
        <div className="grid grid-cols-9 gap-4">
          {orderStatuses.map((status, index) => {
            const statusOrders = ordersByStatus[status.id] || [];
            const Icon = status.icon;
            
            return (
              <div key={status.id} className="relative">
                {/* Status Header */}
                <div className={`${status.bgColor} rounded-lg p-3 mb-4`}>
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-5 h-5 ${status.textColor}`} />
                    <span className="text-lg font-bold text-gray-900">
                      {statusOrders.length}
                    </span>
                  </div>
                  <div className={`text-sm font-medium ${status.textColor}`}>
                    {status.name}
                  </div>
                </div>

                {/* Orders List */}
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {statusOrders.map((order) => (
                    <div
                      key={order.id}
                      onClick={() => onOrderClick?.(order)}
                      className={`${status.bgColor} border ${status.borderColor} rounded-lg p-3 cursor-pointer hover:shadow-sm transition-shadow`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-900">
                          #{order.id}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatTime(order.createdAt)}
                        </span>
                      </div>
                      
                      <div className="text-xs text-gray-600 mb-1">
                        {order.customerName}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-gray-900">
                          {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                          }).format(order.total)}
                        </span>
                        
                        {order.priority === 'high' && (
                          <AlertCircle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {statusOrders.length === 0 && (
                    <div className="text-center py-8 text-gray-400">
                      <div className="text-sm">Không có đơn hàng</div>
                    </div>
                  )}
                </div>

                {/* Pipeline Connector */}
                {index < orderStatuses.length - 1 && (
                  <div className="absolute top-8 -right-2 w-4 h-0.5 bg-gray-300 z-10">
                    <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-2 h-2 bg-gray-300 rounded-full"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <div>
            Cập nhật lần cuối: {new Date().toLocaleTimeString('vi-VN')}
          </div>
          <div className="flex items-center space-x-4">
            <span>Thời gian xử lý trung bình: 25 phút</span>
            <button className="text-blue-600 hover:text-blue-700">
              Xem phân tích
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderStatusPipeline;