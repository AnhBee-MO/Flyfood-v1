import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  ShoppingCart, 
  Warehouse, 
  Truck, 
  Package, 
  GitBranch, 
  UserCheck, 
  CheckCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ collapsed, onToggle }) => {
  const location = useLocation();
  
  const menuItems = [
    {
      name: 'Tổng quan',
      path: '/dashboard',
      icon: LayoutDashboard,
      description: 'Thống kê & Phân tích'
    },
    {
      name: 'Quản lý thương hiệu',
      path: '/brands',
      icon: Building2,
      description: 'Vận hành 4 thương hiệu'
    },
    {
      name: 'Quản lý nhân sự',
      path: '/hr',
      icon: Users,
      description: 'Nhân viên & Chấm công'
    },
    {
      name: 'Quản lý đơn hàng',
      path: '/orders',
      icon: ShoppingCart,
      description: 'Quy trình 9 trạng thái'
    },
    {
      name: 'Quản lý kho',
      path: '/warehouse',
      icon: Warehouse,
      description: 'Tồn kho & Hàng hóa'
    },
    {
      name: 'Chuỗi cung ứng',
      path: '/supply-chain',
      icon: Truck,
      description: 'Nhà cung cấp & Mua hàng'
    },
    {
      name: 'Quản lý sản phẩm',
      path: '/products',
      icon: Package,
      description: 'Danh mục & Công thức'
    },
    {
      name: 'Phân phối nguyên liệu',
      path: '/materials',
      icon: GitBranch,
      description: 'Quy trình sản xuất'
    },
    {
      name: 'Quản lý nhóm',
      path: '/teams',
      icon: UserCheck,
      description: 'Vận hành 6 trạm'
    },
    {
      name: 'Xử lý thành phẩm',
      path: '/finished-products',
      icon: CheckCircle,
      description: 'Quy trình 14 bước'
    }
  ];

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${
      collapsed ? 'w-16' : 'w-64'
    } h-screen sticky top-0 lg:relative lg:translate-x-0 ${
      collapsed ? 'translate-x-0' : 'translate-x-0'
    } fixed lg:static z-40`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Flyfood</h1>
              <p className="text-xs text-gray-500">Hệ thống quản lý</p>
            </div>
          </div>
        )}
        
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 text-gray-600" />
          ) : (
            <ChevronLeft className="w-4 h-4 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-item flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
                active
                  ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
              title={collapsed ? item.name : ''}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${
                active ? 'text-primary-600' : 'text-gray-500 group-hover:text-gray-700'
              }`} />
              
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <div className={`font-medium text-sm ${
                    active ? 'text-primary-700' : 'text-gray-900'
                  }`}>
                    {item.name}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {item.description}
                  </div>
                </div>
              )}
              
              {!collapsed && active && (
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full flex-shrink-0"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-200">
          <div className="text-xs text-gray-500 text-center">
            <div className="font-medium">Hệ thống quản lý Flyfood v2.0</div>
            <div className="mt-1">© 2024 Bản quyền thuộc về</div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;