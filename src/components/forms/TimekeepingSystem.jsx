import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  QrCode, 
  Smartphone, 
  Monitor, 
  Fingerprint,
  Calendar,
  Users,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Upload,
  MapPin,
  Camera,
  Wifi,
  WifiOff,
  RefreshCw,
  Play,
  Pause,
  Square
} from 'lucide-react';

const TimekeepingSystem = ({ onClose }) => {
  const [activeMethod, setActiveMethod] = useState('qr');
  const [isScanning, setIsScanning] = useState(false);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Sample attendance data
  const sampleAttendance = [
    {
      id: 1,
      employeeId: 'EMP001',
      employeeName: 'Nguyễn Văn An',
      department: 'IT',
      checkIn: '08:30:00',
      checkOut: '17:45:00',
      status: 'present',
      method: 'qr',
      location: 'Văn phòng chính',
      date: '2024-01-15'
    },
    {
      id: 2,
      employeeId: 'EMP002',
      employeeName: 'Trần Thị Bình',
      department: 'Marketing',
      checkIn: '08:45:00',
      checkOut: null,
      status: 'working',
      method: 'mobile',
      location: 'Chi nhánh 2',
      date: '2024-01-15'
    },
    {
      id: 3,
      employeeId: 'EMP003',
      employeeName: 'Lê Văn Cường',
      department: 'Sales',
      checkIn: null,
      checkOut: null,
      status: 'absent',
      method: null,
      location: null,
      date: '2024-01-15'
    }
  ];

  useEffect(() => {
    setAttendanceRecords(sampleAttendance);
  }, []);

  const timekeepingMethods = [
    {
      id: 'qr',
      title: 'QR Code',
      icon: QrCode,
      description: 'Chấm công bằng mã QR',
      color: 'blue',
      features: ['Nhanh chóng', 'Không cần tiếp xúc', 'Dễ sử dụng']
    },
    {
      id: 'mobile',
      title: 'Mobile App',
      icon: Smartphone,
      description: 'Chấm công qua ứng dụng di động',
      color: 'green',
      features: ['GPS tracking', 'Chụp ảnh xác thực', 'Offline mode']
    },
    {
      id: 'manual',
      title: 'Manual Entry',
      icon: Monitor,
      description: 'Nhập thủ công bởi admin',
      color: 'yellow',
      features: ['Linh hoạt', 'Chỉnh sửa dễ dàng', 'Backup method']
    },
    {
      id: 'biometric',
      title: 'Biometric',
      icon: Fingerprint,
      description: 'Chấm công bằng vân tay',
      color: 'purple',
      features: ['Bảo mật cao', 'Không thể giả mạo', 'Chính xác 100%']
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'bg-green-100 text-green-800';
      case 'working': return 'bg-blue-100 text-blue-800';
      case 'absent': return 'bg-red-100 text-red-800';
      case 'late': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return CheckCircle;
      case 'working': return Clock;
      case 'absent': return XCircle;
      case 'late': return AlertTriangle;
      default: return Clock;
    }
  };

  const handleCheckIn = (method) => {
    console.log(`Check in using ${method}`);
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      // Simulate successful check-in
      alert('Chấm công thành công!');
    }, 2000);
  };

  const QRCodeScanner = () => (
    <div className="bg-white rounded-lg p-6">
      <div className="text-center">
        <div className="w-64 h-64 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
          {isScanning ? (
            <div className="animate-spin">
              <RefreshCw className="w-12 h-12 text-blue-600" />
            </div>
          ) : (
            <QrCode className="w-24 h-24 text-gray-400" />
          )}
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {isScanning ? 'Đang quét mã QR...' : 'Quét mã QR để chấm công'}
        </h3>
        <p className="text-gray-600 mb-4">
          Đưa camera về phía mã QR để chấm công
        </p>
        <button
          onClick={() => handleCheckIn('qr')}
          disabled={isScanning}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isScanning ? 'Đang quét...' : 'Bắt đầu quét'}
        </button>
      </div>
    </div>
  );

  const MobileApp = () => (
    <div className="bg-white rounded-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Chấm công di động</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <MapPin className="w-5 h-5 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Vị trí hiện tại</p>
                <p className="text-sm text-green-700">123 Đường ABC, Quận 1, TP.HCM</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <Wifi className="w-5 h-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-900">Kết nối mạng</p>
                <p className="text-sm text-blue-700">Đã kết nối - Tín hiệu mạnh</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <Camera className="w-5 h-5 text-purple-600" />
              <div>
                <p className="font-medium text-purple-900">Camera</p>
                <p className="text-sm text-purple-700">Sẵn sàng chụp ảnh xác thực</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <div className="w-32 h-32 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-4">
            <Users className="w-16 h-16 text-gray-500" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-2">Nguyễn Văn An</h4>
          <p className="text-gray-600 mb-4">Nhân viên IT</p>
          
          <div className="space-y-3">
            <button
              onClick={() => handleCheckIn('mobile')}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              <Play className="w-4 h-4" />
              <span>Chấm công vào</span>
            </button>
            
            <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700">
              <Square className="w-4 h-4" />
              <span>Chấm công ra</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const ManualEntry = () => (
    <div className="bg-white rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Nhập chấm công thủ công</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nhân viên
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option value="">Chọn nhân viên</option>
              <option value="emp001">Nguyễn Văn An</option>
              <option value="emp002">Trần Thị Bình</option>
              <option value="emp003">Lê Văn Cường</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ngày
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Giờ vào
              </label>
              <input
                type="time"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Giờ ra
              </label>
              <input
                type="time"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ghi chú
            </label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="Ghi chú về chấm công..."
            />
          </div>

          <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            Lưu chấm công
          </button>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-3">Lịch sử chấm công gần đây</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {attendanceRecords.slice(0, 5).map((record) => (
              <div key={record.id} className="p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{record.employeeName}</p>
                    <p className="text-sm text-gray-600">{record.date}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                    {record.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const BiometricSystem = () => (
    <div className="bg-white rounded-lg p-6">
      <div className="text-center">
        <div className="w-48 h-48 mx-auto bg-gradient-to-br from-purple-100 to-purple-200 rounded-lg flex items-center justify-center mb-4">
          <Fingerprint className="w-24 h-24 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Hệ thống chấm công vân tay
        </h3>
        <p className="text-gray-600 mb-6">
          Đặt ngón tay lên cảm biến để chấm công
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-purple-50 rounded-lg">
            <CheckCircle className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-purple-900">Bảo mật cao</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-purple-900">Nhanh chóng</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-purple-900">Chính xác</p>
          </div>
        </div>

        <button
          onClick={() => handleCheckIn('biometric')}
          className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Kích hoạt cảm biến
        </button>
      </div>
    </div>
  );

  const AttendanceReport = () => {
    const filteredRecords = attendanceRecords.filter(record => {
      const matchesSearch = record.employeeName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
      const matchesDate = record.date === selectedDate;
      return matchesSearch && matchesStatus && matchesDate;
    });

    return (
      <div className="bg-white rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Báo cáo chấm công</h3>
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              <Download className="w-4 h-4" />
              <span>Xuất báo cáo</span>
          </button>
          <button className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Upload className="w-4 h-4" />
            <span>Nhập dữ liệu</span>
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-6">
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
          
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="present">Có mặt</option>
            <option value="working">Đang làm việc</option>
            <option value="absent">Vắng mặt</option>
            <option value="late">Đi muộn</option>
          </select>
        </div>

        {/* Attendance Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">Nhân viên</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Phòng ban</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Giờ vào</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Giờ ra</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Trạng thái</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Phương thức</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => {
                const StatusIcon = getStatusIcon(record.status);
                return (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-900">{record.employeeName}</p>
                        <p className="text-sm text-gray-600">{record.employeeId}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{record.department}</td>
                    <td className="py-3 px-4 text-gray-600">{record.checkIn || '-'}</td>
                    <td className="py-3 px-4 text-gray-600">{record.checkOut || '-'}</td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {record.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      {record.method && (
                        <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                          {record.method}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Không có dữ liệu chấm công</h3>
            <p className="text-gray-600">Thử thay đổi bộ lọc hoặc chọn ngày khác.</p>
          </div>
        )}
      </div>
    );
  };

  const renderMethodContent = () => {
    switch (activeMethod) {
      case 'qr': return <QRCodeScanner />;
      case 'mobile': return <MobileApp />;
      case 'manual': return <ManualEntry />;
      case 'biometric': return <BiometricSystem />;
      case 'report': return <AttendanceReport />;
      default: return <QRCodeScanner />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-50 rounded-lg w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Hệ thống chấm công</h2>
              <p className="text-gray-600">Quản lý chấm công đa phương thức</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <XCircle className="w-6 h-6 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="flex h-[calc(90vh-120px)]">
          {/* Sidebar */}
          <div className="w-64 bg-white border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {timekeepingMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setActiveMethod(method.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeMethod === method.id
                        ? 'bg-primary-50 text-primary-700 border border-primary-200'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <div>
                      <p className="font-medium">{method.title}</p>
                      <p className="text-xs text-gray-500">{method.description}</p>
                    </div>
                  </button>
                );
              })}
              
              <button
                onClick={() => setActiveMethod('report')}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                  activeMethod === 'report'
                    ? 'bg-primary-50 text-primary-700 border border-primary-200'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Calendar className="w-5 h-5" />
                <div>
                  <p className="font-medium">Báo cáo</p>
                  <p className="text-xs text-gray-500">Xem báo cáo chấm công</p>
                </div>
              </button>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {renderMethodContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimekeepingSystem;