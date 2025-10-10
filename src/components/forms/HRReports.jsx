import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign, 
  Award,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  PieChart,
  Activity,
  Target,
  AlertCircle,
  CheckCircle,
  X
} from 'lucide-react';

const HRReports = ({ onClose }) => {
  const [activeReport, setActiveReport] = useState('overview');
  const [dateRange, setDateRange] = useState('month');
  const [selectedDepartment, setSelectedDepartment] = useState('all');

  // Sample data for reports
  const reportData = {
    overview: {
      totalEmployees: 156,
      activeEmployees: 142,
      attendanceRate: 94.5,
      avgSalary: 42500,
      avgRating: 4.2,
      turnoverRate: 8.3
    },
    attendance: {
      daily: [
        { date: '2024-01-01', present: 135, absent: 7, late: 14 },
        { date: '2024-01-02', present: 142, absent: 5, late: 9 },
        { date: '2024-01-03', present: 138, absent: 8, late: 10 },
        { date: '2024-01-04', present: 145, absent: 4, late: 7 },
        { date: '2024-01-05', present: 140, absent: 6, late: 10 }
      ],
      byDepartment: [
        { department: 'IT', rate: 96.2 },
        { department: 'Sales', rate: 94.8 },
        { department: 'Marketing', rate: 93.5 },
        { department: 'HR', rate: 97.1 },
        { department: 'Finance', rate: 95.3 }
      ]
    },
    performance: {
      ratings: [
        { rating: '5 Stars', count: 45, percentage: 28.8 },
        { rating: '4 Stars', count: 62, percentage: 39.7 },
        { rating: '3 Stars', count: 35, percentage: 22.4 },
        { rating: '2 Stars', count: 12, percentage: 7.7 },
        { rating: '1 Star', count: 2, percentage: 1.3 }
      ],
      topPerformers: [
        { name: 'Nguyễn Văn A', department: 'IT', rating: 4.9, achievements: 12 },
        { name: 'Trần Thị B', department: 'Sales', rating: 4.8, achievements: 10 },
        { name: 'Lê Văn C', department: 'Marketing', rating: 4.7, achievements: 8 },
        { name: 'Phạm Thị D', department: 'HR', rating: 4.6, achievements: 9 },
        { name: 'Hoàng Văn E', department: 'Finance', rating: 4.5, achievements: 7 }
      ]
    },
    salary: {
      byDepartment: [
        { department: 'IT', avg: 55000, min: 35000, max: 85000 },
        { department: 'Sales', avg: 42000, min: 28000, max: 75000 },
        { department: 'Marketing', avg: 38000, min: 25000, max: 65000 },
        { department: 'HR', avg: 45000, min: 30000, max: 70000 },
        { department: 'Finance', avg: 48000, min: 32000, max: 78000 }
      ],
      trends: [
        { month: 'Jan', amount: 6580000 },
        { month: 'Feb', amount: 6620000 },
        { month: 'Mar', amount: 6750000 },
        { month: 'Apr', amount: 6890000 },
        { month: 'May', amount: 6950000 },
        { month: 'Jun', amount: 7120000 }
      ]
    }
  };

  const reportTypes = [
    { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
    { id: 'attendance', label: 'Chấm công', icon: Clock },
    { id: 'performance', label: 'Hiệu suất', icon: Award },
    { id: 'salary', label: 'Lương thưởng', icon: DollarSign }
  ];

  const OverviewReport = () => (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'Tổng nhân viên', value: reportData.overview.totalEmployees, icon: Users, color: 'blue', change: '+3' },
          { title: 'Nhân viên hoạt động', value: reportData.overview.activeEmployees, icon: CheckCircle, color: 'green', change: '+2' },
          { title: 'Tỷ lệ chấm công', value: `${reportData.overview.attendanceRate}%`, icon: Clock, color: 'purple', change: '+2.1%' },
          { title: 'Lương trung bình', value: `$${reportData.overview.avgSalary.toLocaleString()}`, icon: DollarSign, color: 'yellow', change: '+5.2%' },
          { title: 'Đánh giá TB', value: `${reportData.overview.avgRating}/5`, icon: Award, color: 'orange', change: '+0.3' },
          { title: 'Tỷ lệ nghỉ việc', value: `${reportData.overview.turnoverRate}%`, icon: TrendingUp, color: 'red', change: '-1.2%' }
        ].map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${kpi.color}-100`}>
                  <Icon className={`w-6 h-6 text-${kpi.color}-600`} />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${kpi.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                  {kpi.change}
                </span>
                <span className="text-sm text-gray-500 ml-2">so với tháng trước</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Xu hướng nhân viên</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Biểu đồ xu hướng nhân viên</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân bố theo phòng ban</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <div className="text-center">
              <PieChart className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500">Biểu đồ phân bố phòng ban</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const AttendanceReport = () => (
    <div className="space-y-6">
      {/* Attendance Summary */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tỷ lệ chấm công theo phòng ban</h3>
        <div className="space-y-4">
          {reportData.attendance.byDepartment.map((dept, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="font-medium text-gray-900">{dept.department}</span>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${dept.rate}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-gray-900 w-12">{dept.rate}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Attendance Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chấm công hàng ngày</h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <Activity className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Biểu đồ chấm công hàng ngày</p>
          </div>
        </div>
      </div>
    </div>
  );

  const PerformanceReport = () => (
    <div className="space-y-6">
      {/* Performance Ratings */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Phân bố đánh giá hiệu suất</h3>
        <div className="space-y-3">
          {reportData.performance.ratings.map((rating, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="font-medium text-gray-900">{rating.rating}</span>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${rating.percentage}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600 w-16">{rating.count} người</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Performers */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Nhân viên xuất sắc</h3>
        <div className="space-y-4">
          {reportData.performance.topPerformers.map((performer, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <h4 className="font-medium text-gray-900">{performer.name}</h4>
                <p className="text-sm text-gray-600">{performer.department}</p>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-900">{performer.rating}/5</p>
                <p className="text-sm text-gray-600">{performer.achievements} thành tích</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const SalaryReport = () => (
    <div className="space-y-6">
      {/* Salary by Department */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Lương theo phòng ban</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Phòng ban</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">Trung bình</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">Thấp nhất</th>
                <th className="text-right py-3 px-4 font-medium text-gray-900">Cao nhất</th>
              </tr>
            </thead>
            <tbody>
              {reportData.salary.byDepartment.map((dept, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{dept.department}</td>
                  <td className="py-3 px-4 text-right text-gray-900">${dept.avg.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-600">${dept.min.toLocaleString()}</td>
                  <td className="py-3 px-4 text-right text-gray-600">${dept.max.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Salary Trends */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Xu hướng tổng lương</h3>
        <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-gray-500">Biểu đồ xu hướng lương</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderReport = () => {
    switch (activeReport) {
      case 'overview': return <OverviewReport />;
      case 'attendance': return <AttendanceReport />;
      case 'performance': return <PerformanceReport />;
      case 'salary': return <SalaryReport />;
      default: return <OverviewReport />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Báo cáo HR</h2>
            <p className="text-gray-600">Phân tích và thống kê nhân sự</p>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
            >
              <option value="week">Tuần này</option>
              <option value="month">Tháng này</option>
              <option value="quarter">Quý này</option>
              <option value="year">Năm này</option>
            </select>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
              <Download className="w-4 h-4" />
              <span>Xuất báo cáo</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex h-[calc(90vh-80px)]">
          {/* Sidebar */}
          <div className="w-64 border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {reportTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setActiveReport(type.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeReport === type.id
                        ? 'bg-primary-100 text-primary-700 border border-primary-200'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {renderReport()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRReports;