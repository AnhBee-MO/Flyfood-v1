import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Mail,
  Badge as BadgeIcon,
  TrendingUp,
  UserCheck,
  UserX,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  Award,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Pause,
  BarChart3,
  FileText,
  Settings,
  Download,
  Upload,
  QrCode,
  Smartphone,
  Monitor,
  Fingerprint
} from 'lucide-react';
import { employees, departments, positions, employeeStatuses } from '../data/employees';
import EmployeeForm from '../components/forms/EmployeeForm';
import EmployeePermissions from '../components/forms/EmployeePermissions';
import TimekeepingSystem from '../components/forms/TimekeepingSystem';
import HRReports from '../components/forms/HRReports';

const HRManagement = () => {
  const { currentBrand, currentBrandData } = useOutletContext();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('tat-ca');
  const [selectedStatus, setSelectedStatus] = useState('tat-ca');
  const [viewMode, setViewMode] = useState('cards');
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [showPermissions, setShowPermissions] = useState(false);
  const [showTimekeeping, setShowTimekeeping] = useState(false);
  const [showReports, setShowReports] = useState(false);

  // KPI data for HR dashboard
  const hrKpiData = [
    {
      title: 'Tổng số nhân viên',
      value: employees.length,
      change: '+3',
      changeType: 'positive',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Nhân viên hoạt động',
      value: employees.filter(emp => emp.status === 'hoat-dong').length,
      change: '+2',
      changeType: 'positive',
      icon: UserCheck,
      color: 'green'
    },
    {
      title: 'Tỷ lệ chấm công',
      value: '94.5%',
      change: '+2.1%',
      changeType: 'positive',
      icon: Clock,
      color: 'purple'
    },
    {
      title: 'Lương trung bình',
      value: '$42,500',
      change: '+5.2%',
      changeType: 'positive',
      icon: DollarSign,
      color: 'yellow'
    },
    {
      title: 'Đánh giá trung bình',
      value: '4.2/5',
      change: '+0.3',
      changeType: 'positive',
      icon: Award,
      color: 'orange'
    },
    {
      title: 'Nhân viên nghỉ phép',
      value: employees.filter(emp => emp.status === 'nghi-phep').length,
      change: '-1',
      changeType: 'negative',
      icon: Pause,
      color: 'gray'
    }
  ];

  // Quick actions for HR
  const quickActions = [
    {
      title: 'Thêm nhân viên mới',
      description: 'Tạo hồ sơ nhân viên mới',
      icon: UserPlus,
      color: 'blue',
      action: () => {
        setSelectedEmployee(null);
        setShowEmployeeForm(true);
      }
    },
    {
      title: 'Chấm công',
      description: 'Quản lý chấm công nhân viên',
      icon: Clock,
      color: 'green',
      action: () => setShowTimekeeping(true)
    },
    {
      title: 'Báo cáo HR',
      description: 'Xem báo cáo và thống kê',
      icon: BarChart3,
      color: 'purple',
      action: () => setActiveTab('reports')
    },
    {
      title: 'Phân quyền',
      description: 'Quản lý quyền truy cập',
      icon: Settings,
      color: 'orange',
      action: () => setShowPermissions(true)
    },
    {
      title: 'Import/Export',
      description: 'Nhập/xuất dữ liệu nhân viên',
      icon: Upload,
      color: 'indigo',
      action: () => console.log('Import/Export')
    },
    {
      title: 'Đánh giá hiệu suất',
      description: 'Quản lý đánh giá nhân viên',
      icon: Award,
      color: 'pink',
      action: () => console.log('Performance Review')
    }
  ];

  // Filter employees based on search and filters
  const filteredEmployees = employees.filter(employee => {
    const matchesSearch = employee.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         employee.position.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDepartment = selectedDepartment === 'tat-ca' || employee.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'tat-ca' || employee.status === selectedStatus;
    
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      case 'on_leave': return 'bg-yellow-100 text-yellow-800';
      case 'terminated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'inactive': return XCircle;
      case 'on_leave': return Pause;
      case 'terminated': return AlertTriangle;
      default: return XCircle;
    }
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowEmployeeForm(true);
  };

  const handleDeleteEmployee = (employeeId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa nhân viên này?')) {
      console.log('Delete employee:', employeeId);
      // Implement delete logic here
    }
  };

  const EmployeeCard = ({ employee }) => {
    const StatusIcon = getStatusIcon(employee.status);
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
              <Users className="w-6 h-6 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{employee.fullName}</h3>
              <p className="text-sm text-gray-600">{employee.position}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
              <StatusIcon className="w-3 h-3 mr-1" />
              {employee.status}
            </span>
            <div className="relative">
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreVertical className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <BadgeIcon className="w-4 h-4 mr-2" />
            <span>{employee.department}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Mail className="w-4 h-4 mr-2" />
            <span>{employee.email}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="w-4 h-4 mr-2" />
            <span>{employee.phone}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2" />
            <span>Ngày vào: {new Date(employee.hireDate).toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900">${employee.salary.toLocaleString()}</p>
              <p className="text-xs text-gray-500">Lương</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-900">{employee.performance.rating}/5</p>
              <p className="text-xs text-gray-500">Đánh giá</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleEditEmployee(employee)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Chỉnh sửa"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => console.log('View employee:', employee.id)}
              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
              title="Xem chi tiết"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleDeleteEmployee(employee.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Xóa"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý nhân sự</h1>
          <p className="text-gray-600">Quản lý nhân sự và chấm công</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setSelectedEmployee(null);
              setShowEmployeeForm(true);
            }}
            className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Thêm nhân viên</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'employees', label: 'Nhân viên', icon: Users },
            { id: 'timekeeping', label: 'Chấm công', icon: Clock },
            { id: 'reports', label: 'Báo cáo', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dashboard Tab */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hrKpiData.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <div key={index} className="bg-white rounded-lg border border-gray-200 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                      <p className="text-xl font-bold text-gray-900 mt-1">{kpi.value}</p>
                    </div>
                    <div className={`p-2.5 rounded-lg bg-${kpi.color}-100`}>
                      <Icon className={`w-5 h-5 text-${kpi.color}-600`} />
                    </div>
                  </div>
                  <div className="mt-3 flex items-center">
                    <span className={`text-sm font-medium ${
                      kpi.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">so với tháng trước</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Thao tác nhanh</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <button
                    key={index}
                    onClick={action.action}
                    className="flex items-center space-x-3 p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow text-left"
                  >
                    <div className={`p-2 rounded-lg bg-${action.color}-100`}>
                      <Icon className={`w-5 h-5 text-${action.color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Employees Tab */}
      {activeTab === 'employees' && (
        <div className="space-y-6">
          {/* Filters */}
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm nhân viên..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent w-full sm:w-64"
                  />
                </div>
                
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả phòng ban</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả trạng thái</option>
                  {employeeStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode('cards')}
                    className={`p-2 rounded ${viewMode === 'cards' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <div className="w-4 h-4 grid grid-cols-2 gap-0.5">
                      <div className="bg-gray-400 rounded-sm"></div>
                      <div className="bg-gray-400 rounded-sm"></div>
                      <div className="bg-gray-400 rounded-sm"></div>
                      <div className="bg-gray-400 rounded-sm"></div>
                    </div>
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`p-2 rounded ${viewMode === 'table' ? 'bg-white shadow-sm' : ''}`}
                  >
                    <div className="w-4 h-4 flex flex-col space-y-1">
                      <div className="h-0.5 bg-gray-400 rounded"></div>
                      <div className="h-0.5 bg-gray-400 rounded"></div>
                      <div className="h-0.5 bg-gray-400 rounded"></div>
                    </div>
                  </button>
                </div>
                
                <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <Download className="w-4 h-4" />
                  <span>Xuất dữ liệu</span>
                </button>
              </div>
            </div>
          </div>

          {/* Employee List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEmployees.map(employee => (
              <EmployeeCard key={employee.id} employee={employee} />
            ))}
          </div>

          {filteredEmployees.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Không tìm thấy nhân viên</h3>
              <p className="text-gray-600">Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác.</p>
            </div>
          )}
        </div>
      )}

      {/* Timekeeping Tab */}
      {activeTab === 'timekeeping' && (
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Hệ thống chấm công</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: 'QR Code', icon: QrCode, description: 'Chấm công bằng QR code', color: 'blue' },
                { title: 'Mobile App', icon: Smartphone, description: 'Chấm công qua ứng dụng di động', color: 'green' },
                { title: 'Manual', icon: Monitor, description: 'Chấm công thủ công', color: 'yellow' },
                { title: 'Biometric', icon: Fingerprint, description: 'Chấm công bằng vân tay', color: 'purple' }
              ].map((method, index) => {
                const Icon = method.icon;
                return (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className={`p-3 rounded-lg bg-${method.color}-100 w-fit mb-3`}>
                      <Icon className={`w-6 h-6 text-${method.color}-600`} />
                    </div>
                    <h3 className="font-medium text-gray-900 mb-1">{method.title}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Reports Tab */}
       {activeTab === 'reports' && (
         <div className="space-y-6">
           <div className="bg-white rounded-lg border border-gray-200 p-6">
             <div className="flex items-center justify-between mb-6">
               <div>
                 <h2 className="text-lg font-semibold text-gray-900">Báo cáo HR</h2>
                 <p className="text-gray-600">Phân tích và thống kê dữ liệu nhân sự</p>
               </div>
               <button
                 onClick={() => setShowReports(true)}
                 className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
               >
                 <BarChart3 className="w-4 h-4" />
                 <span>Xem báo cáo chi tiết</span>
               </button>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {[
                 { title: 'Tổng quan', description: 'KPI và metrics tổng quan', icon: BarChart3, color: 'blue' },
                 { title: 'Chấm công', description: 'Báo cáo chấm công chi tiết', icon: Clock, color: 'green' },
                 { title: 'Hiệu suất', description: 'Đánh giá hiệu suất nhân viên', icon: Award, color: 'purple' },
                 { title: 'Lương thưởng', description: 'Phân tích lương và thưởng', icon: DollarSign, color: 'yellow' }
               ].map((report, index) => {
                 const Icon = report.icon;
                 return (
                   <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => setShowReports(true)}>
                     <div className={`p-3 rounded-lg bg-${report.color}-100 w-fit mb-3`}>
                       <Icon className={`w-6 h-6 text-${report.color}-600`} />
                     </div>
                     <h3 className="font-medium text-gray-900 mb-1">{report.title}</h3>
                     <p className="text-sm text-gray-600">{report.description}</p>
                   </div>
                 );
               })}
             </div>
           </div>
         </div>
       )}

      {/* Employee Form Modal */}
      {showEmployeeForm && (
        <EmployeeForm
          employee={selectedEmployee}
          onClose={() => {
            setShowEmployeeForm(false);
            setSelectedEmployee(null);
          }}
          onSave={(employeeData) => {
            console.log('Save employee:', employeeData);
            // Implement save logic here
            setShowEmployeeForm(false);
            setSelectedEmployee(null);
          }}
        />
      )}

      {/* Employee Permissions Modal */}
      {showPermissions && (
        <EmployeePermissions
          employee={selectedEmployee}
          onClose={() => {
            setShowPermissions(false);
            setSelectedEmployee(null);
          }}
          onSave={(permissionData) => {
            console.log('Save permissions:', permissionData);
            // Implement permission save logic here
            setShowPermissions(false);
            setSelectedEmployee(null);
          }}
        />
      )}

      {/* Timekeeping System Modal */}
      {showTimekeeping && (
        <TimekeepingSystem
          onClose={() => setShowTimekeeping(false)}
        />
      )}

      {/* HR Reports Modal */}
      {showReports && (
        <HRReports
          onClose={() => setShowReports(false)}
        />
      )}
     </div>
   );
 };

 export default HRManagement;