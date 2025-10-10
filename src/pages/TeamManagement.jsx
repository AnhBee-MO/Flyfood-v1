import React, { useState } from 'react';
import Card from '../components/common/Card';
import StatCard from '../components/common/StatCard';
import Table from '../components/common/Table';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { 
  Users, 
  UserPlus, 
  Award, 
  Target, 
  TrendingUp,
  Calendar,
  Clock,
  Star,
  BarChart3
} from 'lucide-react';

const TeamManagement = () => {
  const [teams] = useState([
    {
      id: 1,
      name: 'Tổ Bếp Chính',
      leader: 'Nguyễn Văn A',
      members: 8,
      restaurant: 'Nhà hàng Sài Gòn',
      performance: 95,
      status: 'hoat-dong',
      shift: 'Sáng (6:00-14:00)',
      speciality: 'Món Á'
    },
    {
      id: 2,
      name: 'Tổ Phục Vụ',
      leader: 'Trần Thị B',
      members: 12,
      restaurant: 'Nhà hàng Hà Nội',
      performance: 88,
      status: 'hoat-dong',
      shift: 'Chiều (14:00-22:00)',
      speciality: 'Dịch vụ khách hàng'
    },
    {
      id: 3,
      name: 'Tổ Pha Chế',
      leader: 'Lê Văn C',
      members: 5,
      restaurant: 'Nhà hàng Đà Nẵng',
      performance: 92,
      status: 'dao-tao',
      shift: 'Tối (18:00-02:00)',
      speciality: 'Đồ uống & Cocktail'
    },
    {
      id: 4,
      name: 'Tổ Giao Hàng',
      leader: 'Phạm Thị D',
      members: 15,
      restaurant: 'Tất cả chi nhánh',
      performance: 90,
      status: 'hoat-dong',
      shift: 'Cả ngày',
      speciality: 'Logistics'
    }
  ]);

  const [stats] = useState({
    totalTeams: 24,
    totalMembers: 156,
    avgPerformance: 91.2,
    activeTeams: 22
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      'hoat-dong': { color: 'green', text: 'Hoạt động' },
      'dao-tao': { color: 'yellow', text: 'Đào tạo' },
      'tam-nghi': { color: 'red', text: 'Tạm nghỉ' },
      'lap-ke-hoach': { color: 'blue', text: 'Lập kế hoạch' }
    };
    
    const config = statusConfig[status] || statusConfig['hoat-dong'];
    return <Badge color={config.color}>{config.text}</Badge>;
  };

  const getPerformanceColor = (performance) => {
    if (performance >= 95) return 'text-green-600';
    if (performance >= 85) return 'text-blue-600';
    if (performance >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const teamColumns = [
    { 
      key: 'name', 
      title: 'Tên tổ',
      render: (value, row) => (
        <div>
          <div className="font-medium">{value}</div>
          <div className="text-sm text-gray-500">{row.speciality}</div>
        </div>
      )
    },
    { 
      key: 'leader', 
      title: 'Tổ trưởng',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <span>{value}</span>
        </div>
      )
    },
    { 
      key: 'members', 
      title: 'Số thành viên',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-gray-400" />
          <span>{value} người</span>
        </div>
      )
    },
    { key: 'restaurant', title: 'Chi nhánh' },
    { 
      key: 'performance', 
      title: 'Hiệu suất',
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                value >= 95 ? 'bg-green-500' :
                value >= 85 ? 'bg-blue-500' :
                value >= 75 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${value}%` }}
            />
          </div>
          <span className={`text-sm font-medium ${getPerformanceColor(value)}`}>
            {value}%
          </span>
        </div>
      )
    },
    { 
      key: 'status', 
      title: 'Trạng thái',
      render: (value) => getStatusBadge(value)
    },
    { 
      key: 'shift', 
      title: 'Ca làm việc',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-sm">{value}</span>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản trị các tổ</h1>
          <p className="text-gray-600">Quản lý và theo dõi hiệu suất các tổ làm việc trong hệ thống</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <BarChart3 className="w-4 h-4 mr-2" />
            Báo cáo hiệu suất
          </Button>
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Tạo tổ mới
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Tổng số tổ"
          value={stats.totalTeams}
          icon={<Users className="w-6 h-6" />}
          trend={{ value: 2, isPositive: true }}
          color="blue"
        />
        <StatCard
          title="Tổng thành viên"
          value={stats.totalMembers}
          icon={<UserPlus className="w-6 h-6" />}
          trend={{ value: 8, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Hiệu suất trung bình"
          value={`${stats.avgPerformance}%`}
          icon={<Target className="w-6 h-6" />}
          trend={{ value: 3.2, isPositive: true }}
          color="purple"
        />
        <StatCard
          title="Tổ đang hoạt động"
          value={stats.activeTeams}
          icon={<Award className="w-6 h-6" />}
          trend={{ value: 1, isPositive: true }}
          color="orange"
        />
      </div>

      {/* Team Management Table */}
      <Card>
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Danh sách các tổ</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Lập lịch
              </Button>
              <Button variant="outline" size="sm">
                <TrendingUp className="w-4 h-4 mr-2" />
                Xuất báo cáo
              </Button>
            </div>
          </div>
          
          <Table
            columns={teamColumns}
            data={teams}
            pagination={{
              currentPage: 1,
              totalPages: 1,
              pageSize: 10,
              total: teams.length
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
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="font-semibold">Đánh giá hiệu suất</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Theo dõi và đánh giá hiệu suất làm việc của từng tổ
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
                <Calendar className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="font-semibold">Lập lịch làm việc</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Quản lý ca làm việc và phân công nhiệm vụ cho các tổ
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Lập lịch
            </Button>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Star className="w-5 h-5 text-orange-600" />
              </div>
              <h3 className="font-semibold">Đào tạo & Phát triển</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              Chương trình đào tạo và phát triển kỹ năng cho nhân viên
            </p>
            <Button variant="outline" size="sm" className="w-full">
              Xem khóa học
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TeamManagement;