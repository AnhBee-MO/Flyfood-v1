import React, { useState } from 'react';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { 
  Package, 
  Truck, 
  MapPin, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  BarChart3
} from 'lucide-react';

const MaterialDistribution = () => {
  const [materials] = useState([
    {
      id: 1,
      name: 'Thịt bò Wagyu A5',
      category: 'Protein',
      quantity: 150,
      unit: 'kg',
      destination: 'Nhà hàng Sài Gòn',
      status: 'dang-giao',
      estimatedTime: '2 giờ',
      driver: 'Nguyễn Văn A',
      temperature: '-2°C'
    },
    {
      id: 2,
      name: 'Rau xanh hữu cơ',
      category: 'Vegetables',
      quantity: 50,
      unit: 'kg',
      destination: 'Nhà hàng Hà Nội',
      status: 'da-giao',
      estimatedTime: 'Đã giao',
      driver: 'Trần Thị B',
      temperature: '4°C'
    },
    {
      id: 3,
      name: 'Gia vị cao cấp',
      category: 'Spices',
      quantity: 25,
      unit: 'kg',
      destination: 'Nhà hàng Đà Nẵng',
      status: 'cho-giao',
      estimatedTime: '4 giờ',
      driver: 'Chưa phân công',
      temperature: 'Thường'
    }
  ]);

  const [stats] = useState({
    totalDeliveries: 156,
    onTimeRate: 94.5,
    activeRoutes: 12,
    avgDeliveryTime: 2.3
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      'cho-giao': { color: 'yellow', text: 'Chờ giao' },
      'dang-giao': { color: 'blue', text: 'Đang giao' },
      'da-giao': { color: 'green', text: 'Đã giao' },
      'tre-hen': { color: 'red', text: 'Trễ hẹn' }
    };
    
    const config = statusConfig[status] || statusConfig['cho-giao'];
    return <Badge color={config.color}>{config.text}</Badge>;
  };

  const materialColumns = [
    { 
      key: 'name', 
      title: 'Nguyên vật liệu',
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">{row.category}</div>
        </div>
      )
    },
    { 
      key: 'quantity', 
      title: 'Số lượng',
      render: (value, row) => `${value} ${row.unit}`
    },
    { key: 'destination', title: 'Điểm đến' },
    { 
      key: 'status', 
      title: 'Trạng thái',
      render: (value) => getStatusBadge(value)
    },
    { 
      key: 'estimatedTime', 
      title: 'Thời gian dự kiến',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-gray-400" />
          <span>{value}</span>
        </div>
      )
    },
    { key: 'driver', title: 'Tài xế' },
    { 
      key: 'temperature', 
      title: 'Nhiệt độ',
      render: (value) => (
        <span className={`px-2 py-1 rounded text-xs ${
          value.includes('-') ? 'bg-blue-100 text-blue-800' :
          value.includes('4') ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Phân phối nguyên vật liệu</h1>
          <p className="text-gray-600">Quản lý và theo dõi việc phân phối nguyên vật liệu đến các nhà hàng</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Báo cáo
          </Button>
          <Button>
            <Package className="w-4 h-4 mr-2" />
            Tạo đơn phân phối
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Tổng số chuyến giao"
          value={stats.totalDeliveries}
          icon={<Truck className="w-6 h-6" />}
          trend={{ value: 12, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Tỷ lệ đúng hẹn"
          value={`${stats.onTimeRate}%`}
          icon={<CheckCircle className="w-6 h-6" />}
          trend={{ value: 2.1, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Tuyến đường hoạt động"
          value={stats.activeRoutes}
          icon={<MapPin className="w-6 h-6" />}
          trend={{ value: 3, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Thời gian giao TB"
          value={`${stats.avgDeliveryTime}h`}
          icon={<Clock className="w-6 h-6" />}
          trend={{ value: 0.2, isPositive: false }}
          color="orange"
        />
      </div>

      {/* Material Distribution Table */}
      <Card>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Danh sách phân phối nguyên vật liệu</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Package className="w-4 h-4 mr-2" />
                Xuất Excel
              </Button>
            </div>
          </div>
          
          <Table
            columns={materialColumns}
            data={materials}
            pagination={{
              currentPage: 1,
              totalPages: 1,
              pageSize: 10,
              total: materials.length
            }}
          />
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Truck className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold">Theo dõi xe giao hàng</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Xem vị trí và trạng thái của tất cả xe giao hàng đang hoạt động
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Xem bản đồ
            </Button>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold">Lập kế hoạch phân phối</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Tối ưu hóa tuyến đường và lập kế hoạch phân phối hiệu quả
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Lập kế hoạch
            </Button>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-semibold">Cảnh báo & Thông báo</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Theo dõi các cảnh báo về nhiệt độ, thời gian giao hàng
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Xem cảnh báo
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MaterialDistribution;