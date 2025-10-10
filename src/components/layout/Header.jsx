import React, { useState } from 'react';
import { Search, Bell, User, ChevronDown, Settings, LogOut, Menu } from 'lucide-react';
import { brands } from '../../data/brands';

const Header = ({ currentBrand, onBrandChange, onToggleSidebar }) => {
  const [showBrandDropdown, setShowBrandDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifications = [
    { id: 1, title: 'Đơn hàng mới', message: 'Đơn hàng #12345 từ Flyfood Central', time: '2 phút trước', unread: true },
    { id: 2, title: 'Cảnh báo tồn kho', message: 'Thịt bò sắp hết hàng', time: '15 phút trước', unread: true },
    { id: 3, title: 'Nhân viên chấm công', message: 'Nguyễn Văn A đã chấm công tại Flyfood Express', time: '1 giờ trước', unread: false },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  const currentBrandData = brands.find(b => b.id === currentBrand) || brands[0];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      {/* Left Section */}
      <div className="flex items-center space-x-3">
        {/* Sidebar Toggle */}
        <button
          onClick={onToggleSidebar}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors lg:hidden"
        >
          <Menu className="w-4 h-4 text-gray-600" />
        </button>

        {/* Brand Switcher */}
        <div className="relative hidden md:block">
          <button
            onClick={() => setShowBrandDropdown(!showBrandDropdown)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div 
              className="w-7 h-7 rounded-lg flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: currentBrandData.primaryColor }}
            >
              {currentBrandData.name.charAt(0)}
            </div>
            <div className="text-left hidden lg:block">
              <div className="font-semibold text-gray-900 text-sm">{currentBrandData.name}</div>
              <div className="text-xs text-gray-500">{currentBrandData.category}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {/* Brand Dropdown */}
          {showBrandDropdown && (
            <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 text-sm font-medium text-gray-700 border-b border-gray-100">
                Chuyển đổi thương hiệu
              </div>
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  onClick={() => {
                    onBrandChange(brand.id);
                    setShowBrandDropdown(false);
                  }}
                  className={`w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                    brand.id === currentBrand ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                  }`}
                >
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: brand.primaryColor }}
                  >
                    {brand.name.charAt(0)}
                  </div>
                  <div className="text-left flex-1">
                    <div className="font-medium text-gray-900">{brand.name}</div>
                    <div className="text-xs text-gray-500">{brand.category} • {brand.totalRestaurants} cửa hàng</div>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${brand.status === 'active' ? 'bg-green-400' : 'bg-gray-300'}`}></div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="flex-1 max-w-md mx-3 md:mx-6 hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Bell className="w-4 h-4 text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 text-sm font-medium text-gray-700 border-b border-gray-100 flex items-center justify-between">
                <span>Thông báo</span>
                <span className="text-xs text-blue-600 cursor-pointer hover:underline">Đánh dấu đã đọc</span>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`px-4 py-3 hover:bg-gray-50 cursor-pointer border-l-2 ${
                      notification.unread ? 'border-blue-500 bg-blue-50' : 'border-transparent'
                    }`}
                  >
                    <div className="font-medium text-sm text-gray-900">{notification.title}</div>
                    <div className="text-sm text-gray-600 mt-1">{notification.message}</div>
                    <div className="text-xs text-gray-400 mt-1">{notification.time}</div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-gray-100">
                <button className="text-sm text-blue-600 hover:underline">Xem tất cả thông báo</button>
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="w-7 h-7 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <div className="text-left hidden md:block">
              <div className="text-sm font-medium text-gray-900">Quản trị viên</div>
              <div className="text-xs text-gray-500">Quản trị cấp cao</div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>

          {/* User Dropdown */}
          {showUserDropdown && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              <div className="px-4 py-2 text-sm text-gray-700 border-b border-gray-100">
                <div className="font-medium">Quản trị viên</div>
                <div className="text-xs text-gray-500">admin@flyfood.com</div>
              </div>
              <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <Settings className="w-4 h-4" />
                <span>Cài đặt</span>
              </button>
              <button className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;