import React, { useState } from 'react';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import { 
  getDashboardStats, 
  getRevenueData, 
  getTopRestaurants, 
  getOrderStatusDistribution,
  getPopularDishes,
  getHourlyOrderData 
} from '../data/analytics';

const Analytics = () => {
  const [stats] = useState(getDashboardStats());
  const [revenueData] = useState(getRevenueData());
  const [topRestaurants] = useState(getTopRestaurants());
  const [orderDistribution] = useState(getOrderStatusDistribution());
  const [popularDishes] = useState(getPopularDishes());
  const [hourlyData] = useState(getHourlyOrderData());

  const restaurantColumns = [
    {
      key: 'rank',
      title: 'Hạng',
      render: (_, __, index) => (
        <div className="flex items-center">
          <span className={`
            w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
            ${index === 0 ? 'bg-yellow-100 text-yellow-800' : 
              index === 1 ? 'bg-gray-100 text-gray-800' :
              index === 2 ? 'bg-orange-100 text-orange-800' :
              'bg-blue-100 text-blue-800'}
          `}>
            {index + 1}
          </span>
        </div>
      )
    },
    { key: 'name', title: 'Nhà hàng' },
    { 
      key: 'revenue', 
      title: 'Doanh thu',
      render: (value) => new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    },
    { key: 'orders', title: 'Đơn hàng' },
    { 
      key: 'rating', 
      title: 'Đánh giá',
      render: (value) => (
        <div className="flex items-center">
          <span className="text-yellow-500 mr-1">★</span>
          {value}
        </div>
      )
    }
  ];

  const dishColumns = [
    { key: 'name', title: 'Món ăn' },
    { key: 'restaurant', title: 'Nhà hàng' },
    { key: 'orders', title: 'Số lượng bán' },
    { 
      key: 'revenue', 
      title: 'Doanh thu',
      render: (value) => new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Báo cáo & Thống kê</h1>
          <p className="text-gray-600">Phân tích hiệu suất kinh doanh</p>
        </div>
        <div className="flex space-x-3">
          <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
            <option>7 ngày qua</option>
            <option>30 ngày qua</option>
            <option>3 tháng qua</option>
            <option>1 năm qua</option>
          </select>
          <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 flex items-center">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Xuất báo cáo
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Tổng doanh thu"
          value={stats.totalRevenue}
          change={{ type: 'positive', value: 12.5 }}
          icon="💰"
          format="currency"
        />
        <StatCard
          title="Tổng đơn hàng"
          value={stats.totalOrders}
          change={{ type: 'positive', value: 8.2 }}
          icon="📦"
        />
        <StatCard
          title="Khách hàng mới"
          value={stats.newCustomers}
          change={{ type: 'positive', value: 15.3 }}
          icon="👥"
        />
        <StatCard
          title="Đánh giá trung bình"
          value={stats.averageRating}
          change={{ type: 'positive', value: 2.1 }}
          icon="⭐"
        />
      </div>

      {/* Revenue Chart */}
      <Card title="Doanh thu theo thời gian">
        <div className="h-64 flex items-end justify-between space-x-2">
          {revenueData.map((item, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div 
                className="w-full bg-primary-500 rounded-t-sm"
                style={{ height: `${(item.revenue / Math.max(...revenueData.map(d => d.revenue))) * 200}px` }}
              ></div>
              <span className="text-xs text-gray-600 mt-2">{item.date}</span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order Status Distribution */}
        <Card title="Phân bố trạng thái đơn hàng">
          <div className="space-y-4">
            {orderDistribution.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <Badge 
                    variant={
                      item.status === 'completed' ? 'success' :
                      item.status === 'pending' ? 'warning' :
                      item.status === 'cancelled' ? 'danger' : 'info'
                    }
                    className="mr-3"
                  >
                    {item.status === 'completed' ? 'Hoàn thành' :
                     item.status === 'pending' ? 'Chờ xử lý' :
                     item.status === 'cancelled' ? 'Đã hủy' : 'Đang giao'}
                  </Badge>
                  <span className="text-sm text-gray-600">{item.count} đơn</span>
                </div>
                <span className="font-semibold">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Hourly Orders */}
        <Card title="Đơn hàng theo giờ">
          <div className="h-48 flex items-end justify-between space-x-1">
            {hourlyData.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-secondary-500 rounded-t-sm"
                  style={{ height: `${(item.orders / Math.max(...hourlyData.map(d => d.orders))) * 150}px` }}
                ></div>
                <span className="text-xs text-gray-600 mt-1">{item.hour}h</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Restaurants */}
        <Card title="Top nhà hàng">
          <Table columns={restaurantColumns} data={topRestaurants} />
        </Card>

        {/* Popular Dishes */}
        <Card title="Món ăn bán chạy">
          <Table columns={dishColumns} data={popularDishes} />
        </Card>
      </div>
    </div>
  );
};

export default Analytics;