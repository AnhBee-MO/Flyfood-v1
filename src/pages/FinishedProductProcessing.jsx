import React, { useState } from 'react';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { 
  Package, 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  Thermometer,
  Scale,
  QrCode,
  BarChart3,
  Plus
} from 'lucide-react';

const FinishedProductProcessing = () => {
  const [products] = useState([
    {
      id: 1,
      name: 'Bánh mì Việt Nam',
      batch: 'BM001',
      quantity: 500,
      unit: 'cái',
      status: 'dang-che-bien',
      startTime: '08:00',
      estimatedCompletion: '12:00',
      quality: 'A',
      temperature: '25°C',
      weight: '50g/cái',
      operator: 'Nguyễn Văn A'
    },
    {
      id: 2,
      name: 'Phở bò tái',
      batch: 'PB002',
      quantity: 200,
      unit: 'phần',
      status: 'hoan-thanh',
      startTime: '06:00',
      estimatedCompletion: '10:00',
      quality: 'A+',
      temperature: '65°C',
      weight: '800g/phần',
      operator: 'Trần Thị B'
    },
    {
      id: 3,
      name: 'Gỏi cuốn tôm thịt',
      batch: 'GC003',
      quantity: 300,
      unit: 'cuốn',
      status: 'kiem-tra-chat-luong',
      startTime: '09:00',
      estimatedCompletion: '11:30',
      quality: 'A',
      temperature: '4°C',
      weight: '120g/cuốn',
      operator: 'Lê Văn C'
    },
    {
      id: 4,
      name: 'Chả cá Lã Vọng',
      batch: 'CC004',
      quantity: 150,
      unit: 'phần',
      status: 'dong-goi',
      startTime: '07:30',
      estimatedCompletion: '13:00',
      quality: 'A',
      temperature: '60°C',
      weight: '300g/phần',
      operator: 'Phạm Thị D'
    }
  ]);

  const [stats] = useState({
    totalBatches: 45,
    completedToday: 32,
    qualityRate: 98.5,
    avgProcessingTime: 4.2
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      'dang-che-bien': { color: 'blue', text: 'Đang chế biến' },
      'kiem-tra-chat-luong': { color: 'yellow', text: 'Kiểm tra chất lượng' },
      'dong-goi': { color: 'purple', text: 'Đóng gói' },
      'hoan-thanh': { color: 'green', text: 'Hoàn thành' },
      'loi': { color: 'red', text: 'Lỗi' }
    };
    
    const config = statusConfig[status] || statusConfig['dang-che-bien'];
    return <Badge color={config.color}>{config.text}</Badge>;
  };

  const getQualityBadge = (quality) => {
    const qualityConfig = {
      'A+': { color: 'green', text: 'A+' },
      'A': { color: 'blue', text: 'A' },
      'B': { color: 'yellow', text: 'B' },
      'C': { color: 'red', text: 'C' }
    };
    
    const config = qualityConfig[quality] || qualityConfig.A;
    return <Badge color={config.color}>{config.text}</Badge>;
  };

  const productColumns = [
    { 
      key: 'name', 
      title: 'Sản phẩm',
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">Lô: {row.batch}</div>
        </div>
      )
    },
    { 
      key: 'quantity', 
      title: 'Số lượng',
      render: (value, row) => (
        <div className="flex items-center gap-1">
          <Package className="w-4 h-4 text-gray-400" />
          <span>{value} {row.unit}</span>
        </div>
      )
    },
    { 
      key: 'status', 
      title: 'Trạng thái',
      render: (value) => getStatusBadge(value)
    },
    { 
      key: 'startTime', 
      title: 'Thời gian',
      render: (value, row) => (
        <div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm">{value} - {row.estimatedCompletion}</span>
          </div>
        </div>
      )
    },
    { 
      key: 'quality', 
      title: 'Chất lượng',
      render: (value) => getQualityBadge(value)
    },
    { 
      key: 'temperature', 
      title: 'Nhiệt độ',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Thermometer className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    { 
      key: 'weight', 
      title: 'Khối lượng',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Scale className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    { key: 'operator', title: 'Người thực hiện' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý chế biến thành phẩm</h1>
          <p className="text-gray-600">Theo dõi và quản lý quy trình chế biến các sản phẩm thành phẩm</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Báo cáo sản xuất
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Tạo lô sản xuất
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Tổng số lô"
          value={stats.totalBatches}
          icon={<Package className="w-6 h-6" />}
          trend={{ value: 5, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Hoàn thành hôm nay"
          value={stats.completedToday}
          icon={<CheckCircle className="w-6 h-6" />}
          trend={{ value: 8, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Tỷ lệ chất lượng"
          value={`${stats.qualityRate}%`}
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 1.2, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Thời gian chế biến TB"
          value={`${stats.avgProcessingTime}h`}
          icon={<Clock className="w-6 h-6" />}
          trend={{ value: 0.3, isPositive: false }}
          color="orange"
        />
      </div>

      {/* Processing Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Đang chế biến</p>
                <p className="text-2xl font-bold text-blue-600">12</p>
              </div>
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Kiểm tra chất lượng</p>
                <p className="text-2xl font-bold text-yellow-600">8</p>
              </div>
              <div className="p-2 bg-yellow-100 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Đóng gói</p>
                <p className="text-2xl font-bold text-purple-600">5</p>
              </div>
              <div className="p-2 bg-purple-100 rounded-lg">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Hoàn thành</p>
                <p className="text-2xl font-bold text-green-600">32</p>
              </div>
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Product Processing Table */}
      <Card>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Danh sách lô sản xuất</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <QrCode className="w-4 h-4 mr-2" />
                Quét mã QR
              </Button>
              <Button variant="outline" size="sm">
                <TrendingUp className="w-4 h-4 mr-2" />
                Xuất báo cáo
              </Button>
            </div>
          </div>
          
          <Table
            columns={productColumns}
            data={products}
            pagination={{
              currentPage: 1,
              totalPages: 1,
              pageSize: 10,
              total: products.length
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
                <Thermometer className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold">Kiểm soát nhiệt độ</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Theo dõi và kiểm soát nhiệt độ trong quá trình chế biến
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Xem chi tiết
            </Button>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold">Kiểm tra chất lượng</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Quy trình kiểm tra và đảm bảo chất lượng sản phẩm
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Bắt đầu kiểm tra
            </Button>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <QrCode className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-semibold">Truy xuất nguồn gốc</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Theo dõi nguồn gốc và lịch sử chế biến sản phẩm
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Truy xuất
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FinishedProductProcessing;