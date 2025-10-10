import React, { useState } from 'react';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { getOrders, orderStatuses } from '../data/orders';
import { restaurants } from '../data/restaurants';

const OrderManagement = () => {
  const [orders] = useState(getOrders());
  const [restaurantList] = useState(restaurants);
  const [selectedStatus, setSelectedStatus] = useState('tat-ca');

  const filteredOrders = selectedStatus === 'tat-ca' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);

  const statusCounts = {
    'tat-ca': orders.length,
    'cho-xu-ly': orders.filter(o => o.status === 'cho-xu-ly').length,
    'da-xac-nhan': orders.filter(o => o.status === 'da-xac-nhan').length,
    'dang-chuan-bi': orders.filter(o => o.status === 'dang-chuan-bi').length,
    'dang-giao': orders.filter(o => o.status === 'dang-giao').length,
    'hoan-thanh': orders.filter(o => o.status === 'hoan-thanh').length,
    'da-huy': orders.filter(o => o.status === 'da-huy').length,
  };

  const columns = [
    { key: 'id', title: 'Mã đơn' },
    { 
      key: 'restaurant', 
      title: 'Nhà hàng',
      render: (value) => value.name
    },
    { 
      key: 'customer', 
      title: 'Khách hàng',
      render: (value) => value.name
    },
    { 
      key: 'total', 
      title: 'Tổng tiền',
      render: (value) => new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
      }).format(value)
    },
    { 
      key: 'status', 
      title: 'Trạng thái',
      render: (value) => {
        const status = orderStatuses[value];
        return (
          <Badge 
            variant={status.variant} 
            className="capitalize"
          >
            {status.label}
          </Badge>
        );
      }
    },
    { 
      key: 'createdAt', 
      title: 'Thời gian',
      render: (value) => new Date(value).toLocaleString('vi-VN')
    },
    {
      key: 'actions',
      title: 'Thao tác',
      render: (_, order) => (
        <div className="flex space-x-2">
          <Button size="sm" variant="outline">
            Xem
          </Button>
          {order.status === 'cho-xu-ly' && (
            <Button size="sm">
              Xác nhận
            </Button>
          )}
          {order.status === 'da-xac-nhan' && (
            <Button size="sm">
              Chuẩn bị
            </Button>
          )}
          {order.status === 'dang-chuan-bi' && (
            <Button size="sm">
              Giao hàng
            </Button>
          )}
        </div>
      )
    }
  ];

  const statusTabs = [
    { key: 'tat-ca', label: 'Tất cả', count: statusCounts['tat-ca'] },
    { key: 'cho-xu-ly', label: 'Chờ xử lý', count: statusCounts['cho-xu-ly'] },
    { key: 'da-xac-nhan', label: 'Đã xác nhận', count: statusCounts['da-xac-nhan'] },
    { key: 'dang-chuan-bi', label: 'Đang chuẩn bị', count: statusCounts['dang-chuan-bi'] },
    { key: 'dang-giao', label: 'Đang giao', count: statusCounts['dang-giao'] },
    { key: 'hoan-thanh', label: 'Hoàn thành', count: statusCounts['hoan-thanh'] },
    { key: 'da-huy', label: 'Đã hủy', count: statusCounts['da-huy'] },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý đơn hàng</h1>
          <p className="text-gray-600">Theo dõi và xử lý đơn hàng</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Xuất Excel
          </Button>
          <Button>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Tạo đơn mới
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm đơn hàng..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
            <option value="">Tất cả nhà hàng</option>
            {restaurantList.map(restaurant => (
              <option key={restaurant.id} value={restaurant.id}>
                {restaurant.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
      </Card>

      {/* Status Tabs */}
      <div className="flex space-x-2 overflow-x-auto">
        {statusTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setSelectedStatus(tab.key)}
            className={`
              px-4 py-2 rounded-lg font-medium whitespace-nowrap flex items-center space-x-2
              ${selectedStatus === tab.key
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            <span>{tab.label}</span>
            <span className={`
              px-2 py-1 rounded-full text-xs
              ${selectedStatus === tab.key
                ? 'bg-white bg-opacity-20 text-white'
                : 'bg-gray-100 text-gray-600'
              }
            `}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <Card>
        <Table columns={columns} data={filteredOrders} />
        
        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">Không có đơn hàng</h3>
            <p className="mt-1 text-sm text-gray-500">Không tìm thấy đơn hàng nào phù hợp với bộ lọc.</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default OrderManagement;