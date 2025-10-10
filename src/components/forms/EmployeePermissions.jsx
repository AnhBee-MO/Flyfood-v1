import React, { useState, useEffect } from 'react';
import { 
  X, 
  Shield, 
  Users, 
  Settings, 
  Eye, 
  Edit, 
  Trash2, 
  Check, 
  AlertTriangle,
  UserCheck,
  Lock,
  Unlock,
  Crown,
  Star,
  User
} from 'lucide-react';

const EmployeePermissions = ({ employee, onClose, onSave }) => {
  const [selectedRole, setSelectedRole] = useState('');
  const [permissions, setPermissions] = useState({});
  const [customPermissions, setCustomPermissions] = useState({});
  const [loading, setSaving] = useState(false);

  // Available roles with their default permissions
  const roles = [
    {
      id: 'admin',
      name: 'Administrator',
      description: 'Toàn quyền truy cập và quản lý hệ thống',
      icon: Crown,
      color: 'red',
      permissions: {
        users: { view: true, create: true, edit: true, delete: true },
        orders: { view: true, create: true, edit: true, delete: true },
        products: { view: true, create: true, edit: true, delete: true },
        reports: { view: true, create: true, edit: true, delete: true },
        settings: { view: true, create: true, edit: true, delete: true },
        brands: { view: true, create: true, edit: true, delete: true },
        hr: { view: true, create: true, edit: true, delete: true },
        finance: { view: true, create: true, edit: true, delete: true }
      }
    },
    {
      id: 'manager',
      name: 'Manager',
      description: 'Quản lý nhân viên và hoạt động kinh doanh',
      icon: Star,
      color: 'blue',
      permissions: {
        users: { view: true, create: true, edit: true, delete: false },
        orders: { view: true, create: true, edit: true, delete: false },
        products: { view: true, create: true, edit: true, delete: false },
        reports: { view: true, create: true, edit: false, delete: false },
        settings: { view: true, create: false, edit: false, delete: false },
        brands: { view: true, create: false, edit: true, delete: false },
        hr: { view: true, create: true, edit: true, delete: false },
        finance: { view: true, create: false, edit: false, delete: false }
      }
    },
    {
      id: 'staff',
      name: 'Nhân viên',
      description: 'Nhân viên thực hiện các tác vụ hàng ngày',
      icon: UserCheck,
      color: 'green',
      permissions: {
        users: { view: true, create: false, edit: false, delete: false },
        orders: { view: true, create: true, edit: true, delete: false },
        products: { view: true, create: false, edit: true, delete: false },
        reports: { view: true, create: false, edit: false, delete: false },
        settings: { view: false, create: false, edit: false, delete: false },
        brands: { view: true, create: false, edit: false, delete: false },
        hr: { view: false, create: false, edit: false, delete: false },
        finance: { view: false, create: false, edit: false, delete: false }
      }
    },
    {
      id: 'viewer',
      name: 'Người xem',
      description: 'Chỉ có quyền xem thông tin cơ bản',
      icon: Eye,
      color: 'gray',
      permissions: {
        users: { view: false, create: false, edit: false, delete: false },
        orders: { view: true, create: false, edit: false, delete: false },
        products: { view: true, create: false, edit: false, delete: false },
        reports: { view: true, create: false, edit: false, delete: false },
        settings: { view: false, create: false, edit: false, delete: false },
        brands: { view: true, create: false, edit: false, delete: false },
        hr: { view: false, create: false, edit: false, delete: false },
        finance: { view: false, create: false, edit: false, delete: false }
      }
    }
  ];

  // Permission modules
  const modules = [
    { id: 'users', name: 'Quản lý người dùng', icon: Users },
    { id: 'orders', name: 'Quản lý đơn hàng', icon: Settings },
    { id: 'products', name: 'Quản lý sản phẩm', icon: Settings },
    { id: 'reports', name: 'Báo cáo', icon: Settings },
    { id: 'settings', name: 'Cài đặt hệ thống', icon: Settings },
    { id: 'brands', name: 'Quản lý thương hiệu', icon: Settings },
    { id: 'hr', name: 'Quản lý nhân sự', icon: Users },
    { id: 'finance', name: 'Tài chính', icon: Settings }
  ];

  const actions = [
    { id: 'view', name: 'Xem', icon: Eye },
    { id: 'create', name: 'Tạo', icon: Settings },
    { id: 'edit', name: 'Sửa', icon: Edit },
    { id: 'delete', name: 'Xóa', icon: Trash2 }
  ];

  useEffect(() => {
    if (employee) {
      setSelectedRole(employee.role || 'staff');
      setPermissions(employee.permissions || {});
      setCustomPermissions(employee.customPermissions || {});
    } else {
      setSelectedRole('staff');
      setPermissions({});
      setCustomPermissions({});
    }
  }, [employee]);

  useEffect(() => {
    if (selectedRole) {
      const role = roles.find(r => r.id === selectedRole);
      if (role) {
        setPermissions(role.permissions);
      }
    }
  }, [selectedRole]);

  const handleRoleChange = (roleId) => {
    setSelectedRole(roleId);
    const role = roles.find(r => r.id === roleId);
    if (role) {
      setPermissions(role.permissions);
      setCustomPermissions({});
    }
  };

  const handlePermissionChange = (moduleId, actionId, value) => {
    setCustomPermissions(prev => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        [actionId]: value
      }
    }));
  };

  const getEffectivePermission = (moduleId, actionId) => {
    if (customPermissions[moduleId] && customPermissions[moduleId][actionId] !== undefined) {
      return customPermissions[moduleId][actionId];
    }
    return permissions[moduleId] ? permissions[moduleId][actionId] : false;
  };

  const handleSave = async () => {
    setSaving(true);
    
    try {
      const finalPermissions = { ...permissions };
      
      // Apply custom permissions
      Object.keys(customPermissions).forEach(moduleId => {
        if (!finalPermissions[moduleId]) {
          finalPermissions[moduleId] = {};
        }
        Object.keys(customPermissions[moduleId]).forEach(actionId => {
          finalPermissions[moduleId][actionId] = customPermissions[moduleId][actionId];
        });
      });

      const permissionData = {
        role: selectedRole,
        permissions: finalPermissions,
        customPermissions
      };

      await onSave(permissionData);
    } catch (error) {
      console.error('Error saving permissions:', error);
    } finally {
      setSaving(false);
    }
  };

  const selectedRoleData = roles.find(r => r.id === selectedRole);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Phân quyền nhân viên
              </h2>
              <p className="text-sm text-gray-600">
                {employee ? `Cấu hình quyền cho ${employee.fullName}` : 'Cấu hình quyền cho nhân viên mới'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Role Selection */}
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Chọn vai trò</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {roles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <div
                      key={role.id}
                      onClick={() => handleRoleChange(role.id)}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedRole === role.id
                          ? `border-${role.color}-500 bg-${role.color}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg bg-${role.color}-100`}>
                          <Icon className={`w-5 h-5 text-${role.color}-600`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{role.name}</h4>
                          <p className="text-sm text-gray-600 mt-1">{role.description}</p>
                        </div>
                        {selectedRole === role.id && (
                          <Check className={`w-5 h-5 text-${role.color}-600`} />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Permission Matrix */}
            {selectedRoleData && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Chi tiết quyền</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Lock className="w-4 h-4" />
                    <span>Quyền mặc định</span>
                    <Unlock className="w-4 h-4 ml-4" />
                    <span>Quyền tùy chỉnh</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 font-medium text-gray-900">Chức năng</th>
                          {actions.map(action => (
                            <th key={action.id} className="text-center py-3 px-4 font-medium text-gray-900">
                              <div className="flex items-center justify-center space-x-1">
                                <action.icon className="w-4 h-4" />
                                <span>{action.name}</span>
                              </div>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {modules.map(module => {
                          const ModuleIcon = module.icon;
                          return (
                            <tr key={module.id} className="border-b border-gray-100">
                              <td className="py-3 px-4">
                                <div className="flex items-center space-x-2">
                                  <ModuleIcon className="w-4 h-4 text-gray-500" />
                                  <span className="font-medium text-gray-900">{module.name}</span>
                                </div>
                              </td>
                              {actions.map(action => {
                                const hasPermission = getEffectivePermission(module.id, action.id);
                                const isCustom = customPermissions[module.id] && 
                                               customPermissions[module.id][action.id] !== undefined;
                                
                                return (
                                  <td key={action.id} className="py-3 px-4 text-center">
                                    <label className="inline-flex items-center">
                                      <input
                                        type="checkbox"
                                        checked={hasPermission}
                                        onChange={(e) => handlePermissionChange(module.id, action.id, e.target.checked)}
                                        className="form-checkbox h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                                      />
                                      {isCustom && (
                                        <Unlock className="w-3 h-3 text-orange-500 ml-1" />
                                      )}
                                    </label>
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Warning for custom permissions */}
                {Object.keys(customPermissions).length > 0 && (
                  <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-800">Quyền tùy chỉnh</h4>
                      <p className="text-sm text-yellow-700 mt-1">
                        Bạn đã thay đổi một số quyền khỏi cài đặt mặc định của vai trò. 
                        Điều này có thể ảnh hưởng đến bảo mật hệ thống.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            disabled={loading || !selectedRole}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Đang lưu...' : 'Lưu quyền'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeePermissions;