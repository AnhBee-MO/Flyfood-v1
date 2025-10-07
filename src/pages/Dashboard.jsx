import React, { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import KPICard from '../components/dashboard/KPICard';
import BrandSwitcher from '../components/dashboard/BrandSwitcher';
import OrderStatusPipeline from '../components/dashboard/OrderStatusPipeline';
import { 
  getDashboardStats, 
  getTopRestaurants, 
  getOrderStatusDistribution,
  getPopularDishes,
  getRevenueData,
  getHourlyOrderData
} from '../data/analytics';
import { getOrders, orderStatuses } from '../data/orders';
import { 
  TrendingUp, 
  ShoppingCart, 
  Building2, 
  DollarSign,
  Users,
  Package,
  AlertTriangle,
  Activity,
  Bell,
  Calendar,
  Filter
} from 'lucide-react';

const Dashboard = () => {
  const { currentBrand, currentBrandData, onBrandChange } = useOutletContext();
  const [timeFilter, setTimeFilter] = useState('today');
  const [refreshKey, setRefreshKey] = useState(0);

  const stats = getDashboardStats();
  const topRestaurants = getTopRestaurants();
  const orderDistribution = getOrderStatusDistribution();
  const popularDishes = getPopularDishes();
  const revenueData = getRevenueData();
  const hourlyData = getHourlyOrderData();
  const recentOrders = getOrders().slice(0, 8);

  // Sample alerts and notifications
  const alerts = [
    {
      id: 1,
      type: 'warning',
      title: 'Low Stock Alert',
      message: 'Pizza dough running low at Pizza Corner',
      time: '5 min ago',
      priority: 'high'
    },
    {
      id: 2,
      type: 'info',
      title: 'New Order Peak',
      message: 'Lunch rush started - 15% above average',
      time: '12 min ago',
      priority: 'medium'
    },
    {
      id: 3,
      type: 'success',
      title: 'Daily Target Achieved',
      message: 'Revenue target reached for Tokyo Sushi Bar',
      time: '1 hour ago',
      priority: 'low'
    }
  ];

  // Quick actions
  const quickActions = [
    {
      title: 'Create New Order',
      description: 'Add manual order entry',
      icon: ShoppingCart,
      color: 'blue',
      action: () => console.log('Create order')
    },
    {
      title: 'Add New Product',
      description: 'Expand menu catalog',
      icon: Package,
      color: 'green',
      action: () => console.log('Add product')
    },
    {
      title: 'Staff Schedule',
      description: 'Manage team shifts',
      icon: Users,
      color: 'purple',
      action: () => console.log('Staff schedule')
    },
    {
      title: 'Inventory Check',
      description: 'Review stock levels',
      icon: AlertTriangle,
      color: 'orange',
      action: () => console.log('Inventory check')
    }
  ];

  // Auto-refresh data every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(prev => prev + 1);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const orderColumns = [
    {
      key: 'id',
      header: 'Mã đơn',
      render: (value) => <span className="font-medium">{value}</span>
    },
    {
      key: 'restaurantName',
      header: 'Nhà hàng'
    },
    {
      key: 'customerName',
      header: 'Khách hàng'
    },
    {
      key: 'totalAmount',
      header: 'Tổng tiền',
      render: (value) => new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    },
    {
      key: 'status',
      header: 'Trạng thái',
      render: (value) => {
        const status = orderStatuses[value];
        const variants = {
          blue: 'info',
          yellow: 'warning',
          purple: 'secondary',
          green: 'success',
          red: 'danger'
        };
        return (
          <Badge variant={variants[status.color]}>
            {status.label}
          </Badge>
        );
      }
    }
  ];

  const restaurantColumns = [
    {
      key: 'name',
      header: 'Nhà hàng',
      render: (value) => <span className="font-medium">{value}</span>
    },
    {
      key: 'orders',
      header: 'Đơn hàng',
      render: (value) => new Intl.NumberFormat('vi-VN').format(value)
    },
    {
      key: 'revenue',
      header: 'Doanh thu',
      render: (value) => new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    },
    {
      key: 'growth',
      header: 'Tăng trưởng',
      render: (value) => (
        <span className={`font-medium ${value > 0 ? 'text-green-600' : 'text-red-600'}`}>
          {value > 0 ? '+' : ''}{value}%
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6 p-6">
      {/* Header with Brand Switcher */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening with your business today.
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Time Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
            </select>
          </div>
          
          {/* Brand Switcher */}
          <BrandSwitcher
            currentBrand={currentBrand}
            onBrandChange={onBrandChange}
            compact={true}
          />
          
          {/* Refresh Button */}
          <button
            onClick={() => setRefreshKey(prev => prev + 1)}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            title="Refresh Data"
          >
            <Activity className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Revenue"
          value={stats.totalRevenue}
          change={stats.growthRate.revenue}
          trend="up"
          format="currency"
          icon={DollarSign}
          color="green"
          onClick={() => console.log('Revenue drill-down')}
        />
        
        <KPICard
          title="Total Orders"
          value={stats.totalOrders}
          change={stats.growthRate.orders}
          trend="up"
          format="number"
          icon={ShoppingCart}
          color="blue"
          onClick={() => console.log('Orders drill-down')}
        />
        
        <KPICard
          title="Active Restaurants"
          value={stats.activeRestaurants}
          change={stats.growthRate.restaurants}
          trend="neutral"
          format="number"
          icon={Building2}
          color="purple"
          onClick={() => console.log('Restaurants drill-down')}
        />
        
        <KPICard
          title="Avg Order Value"
          value={stats.averageOrderValue}
          change={stats.growthRate.averageOrder}
          trend="up"
          format="currency"
          icon={TrendingUp}
          color="orange"
          onClick={() => console.log('AOV drill-down')}
        />
      </div>

      {/* Order Status Pipeline */}
      <OrderStatusPipeline
        orders={recentOrders}
        onStatusChange={(orderId, newStatus) => console.log('Status change:', orderId, newStatus)}
        onOrderClick={(order) => console.log('Order clicked:', order)}
        showFilters={true}
      />

      {/* Quick Actions & Alerts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <Card title="Quick Actions">
            <div className="grid grid-cols-2 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                const colorClasses = {
                  blue: 'bg-blue-50 text-blue-600 border-blue-200',
                  green: 'bg-green-50 text-green-600 border-green-200',
                  purple: 'bg-purple-50 text-purple-600 border-purple-200',
                  orange: 'bg-orange-50 text-orange-600 border-orange-200'
                };
                
                return (
                  <button
                    key={index}
                    onClick={action.action}
                    className={`p-4 rounded-lg border-2 border-dashed transition-all hover:shadow-md ${colorClasses[action.color]}`}
                  >
                    <Icon className="w-8 h-8 mb-2" />
                    <div className="text-left">
                      <div className="font-semibold text-gray-900">{action.title}</div>
                      <div className="text-sm text-gray-600">{action.description}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Alerts & Notifications */}
        <Card title="Recent Alerts" icon={Bell}>
          <div className="space-y-3">
            {alerts.map((alert) => {
              const alertColors = {
                warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
                info: 'bg-blue-50 border-blue-200 text-blue-800',
                success: 'bg-green-50 border-green-200 text-green-800'
              };
              
              return (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border ${alertColors[alert.type]}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-sm">{alert.title}</div>
                      <div className="text-xs mt-1 opacity-80">{alert.message}</div>
                    </div>
                    <div className="text-xs opacity-60 ml-2">{alert.time}</div>
                  </div>
                </div>
              );
            })}
            
            <button className="w-full text-sm text-blue-600 hover:text-blue-700 py-2">
              View All Notifications
            </button>
          </div>
        </Card>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <Card title="Revenue Trend" className="lg:col-span-2">
          <div className="h-64 flex items-end justify-between space-x-2 px-4">
            {revenueData.slice(-7).map((item, index) => {
              const maxRevenue = Math.max(...revenueData.map(d => d.revenue));
              const height = (item.revenue / maxRevenue) * 200;
              
              return (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="relative group">
                    <div 
                      className="w-full bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-sm transition-all hover:from-blue-600 hover:to-blue-500 cursor-pointer"
                      style={{ height: `${height}px` }}
                    />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {new Intl.NumberFormat('vi-VN', {
                        style: 'currency',
                        currency: 'VND',
                        notation: 'compact'
                      }).format(item.revenue)}
                    </div>
                  </div>
                  <span className="text-xs text-gray-600 mt-2">{item.month}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
            <span>Last 7 months</span>
            <span className="text-green-600 font-medium">↗ 12.5% growth</span>
          </div>
        </Card>

        {/* Top Performing Items */}
        <Card title="Top Dishes">
          <div className="space-y-3">
            {popularDishes.slice(0, 5).map((dish, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === 0 ? 'bg-yellow-100 text-yellow-800' :
                    index === 1 ? 'bg-gray-100 text-gray-800' :
                    index === 2 ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{dish.name}</div>
                    <div className="text-xs text-gray-500">{dish.restaurant}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">{dish.orders}</div>
                  <div className="text-xs text-gray-500">orders</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Analytics Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Distribution */}
        <Card title="Order Status Distribution">
          <div className="space-y-4">
            {orderDistribution.map((item) => {
              const status = orderStatuses[item.status];
              const variants = {
                blue: 'info',
                yellow: 'warning',
                purple: 'secondary',
                green: 'success',
                red: 'danger'
              };
              
              return (
                <div key={item.status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Badge variant={variants[status.color]} size="sm">
                      {status.label}
                    </Badge>
                    <span className="text-sm text-gray-600">{item.count} orders</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all" 
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Top Restaurants Performance */}
        <Card title="Restaurant Performance">
          <Table columns={restaurantColumns} data={topRestaurants} />
        </Card>
      </div>

      {/* Recent Orders */}
      <Card title="Đơn hàng gần đây">
        <Table columns={orderColumns} data={recentOrders} />
      </Card>
    </div>
  );
};

export default Dashboard;