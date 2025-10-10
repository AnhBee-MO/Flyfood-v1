import React, { useState } from 'react';
import { 
  X, 
  Users, 
  Shield, 
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Check,
  AlertTriangle,
  User,
  Crown,
  Settings,
  Eye,
  Save
} from 'lucide-react';

const BrandPermissions = ({ brand, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [showAddUser, setShowAddUser] = useState(false);

  // Mock data - in real app, this would come from API
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'admin',
      avatar: null,
      permissions: ['read', 'write', 'delete', 'manage_users', 'manage_settings'],
      lastActive: '2024-01-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'manager',
      avatar: null,
      permissions: ['read', 'write', 'manage_orders'],
      lastActive: '2024-01-14',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike@example.com',
      role: 'staff',
      avatar: null,
      permissions: ['read', 'write'],
      lastActive: '2024-01-13',
      status: 'inactive'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      email: 'sarah@example.com',
      role: 'viewer',
      avatar: null,
      permissions: ['read'],
      lastActive: '2024-01-12',
      status: 'active'
    }
  ]);

  const [roles, setRoles] = useState([
    {
      id: 'admin',
      name: 'Quản trị viên',
      description: 'Toàn quyền truy cập tất cả tính năng và cài đặt',
      permissions: ['read', 'write', 'delete', 'manage_users', 'manage_settings', 'manage_brand'],
      userCount: 1,
      color: 'red'
    },
    {
      id: 'manager',
      name: 'Quản lý',
      description: 'Có thể quản lý hoạt động và xem báo cáo',
      permissions: ['read', 'write', 'manage_orders', 'view_reports'],
      userCount: 1,
      color: 'blue'
    },
    {
      id: 'staff',
      name: 'Nhân viên',
      description: 'Có thể thực hiện các hoạt động hàng ngày',
      permissions: ['read', 'write'],
      userCount: 1,
      color: 'green'
    },
    {
      id: 'viewer',
      name: 'Người xem',
      description: 'Chỉ có quyền xem dữ liệu',
      permissions: ['read'],
      userCount: 1,
      color: 'gray'
    }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'viewer'
  });

  const availablePermissions = [
    { id: 'read', name: 'Read', description: 'View data and reports' },
    { id: 'write', name: 'Write', description: 'Create and edit records' },
    { id: 'delete', name: 'Delete', description: 'Remove records' },
    { id: 'manage_users', name: 'Manage Users', description: 'Add, edit, and remove users' },
    { id: 'manage_orders', name: 'Manage Orders', description: 'Process and manage orders' },
    { id: 'manage_settings', name: 'Manage Settings', description: 'Configure system settings' },
    { id: 'manage_brand', name: 'Manage Brand', description: 'Edit brand settings and permissions' },
    { id: 'view_reports', name: 'View Reports', description: 'Access analytics and reports' }
  ];

  const getRoleIcon = (role) => {
    switch (role) {
      case 'admin': return Crown;
      case 'manager': return Shield;
      case 'staff': return User;
      case 'viewer': return Eye;
      default: return User;
    }
  };

  const getRoleColor = (role) => {
    const roleData = roles.find(r => r.id === role);
    return roleData?.color || 'gray';
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      const user = {
        id: Date.now(),
        ...newUser,
        avatar: null,
        permissions: roles.find(r => r.id === newUser.role)?.permissions || [],
        lastActive: new Date().toISOString().split('T')[0],
        status: 'active'
      };
      setUsers(prev => [...prev, user]);
      setNewUser({ name: '', email: '', role: 'viewer' });
      setShowAddUser(false);
    }
  };

  const handleRemoveUser = (userId) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
  };

  const handleUpdateUserRole = (userId, newRole) => {
    setUsers(prev => prev.map(user => 
      user.id === userId 
        ? { 
            ...user, 
            role: newRole, 
            permissions: roles.find(r => r.id === newRole)?.permissions || []
          }
        : user
    ));
  };

  const handleUpdateRolePermissions = (roleId, permissions) => {
    setRoles(prev => prev.map(role => 
      role.id === roleId ? { ...role, permissions } : role
    ));
    
    // Update users with this role
    setUsers(prev => prev.map(user => 
      user.role === roleId ? { ...user, permissions } : user
    ));
  };

  const handleSave = () => {
    const permissionsData = {
      users,
      roles,
      brandId: brand?.id
    };
    onSave(permissionsData);
  };

  const tabs = [
    { id: 'users', label: 'Users', icon: Users },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Brand Permissions</h2>
            <p className="text-gray-600 mt-1">
              Manage user access and permissions for {brand?.name || 'this brand'}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex h-[calc(90vh-140px)]">
          {/* Sidebar Navigation */}
          <div className="w-64 bg-gray-50 border-r border-gray-200 p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-100 text-primary-700 border border-primary-200'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Quick Stats */}
            <div className="mt-8 space-y-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-2xl font-bold text-gray-900">{users.length}</div>
                <div className="text-sm text-gray-600">Total Users</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="text-2xl font-bold text-gray-900">{roles.length}</div>
                <div className="text-sm text-gray-600">Active Roles</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-6">
              {/* Users Tab */}
              {activeTab === 'users' && (
                <div className="space-y-6">
                  {/* Header Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                        <input
                          type="text"
                          placeholder="Tìm kiếm người dùng..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="all">Tất cả vai trò</option>
                        {roles.map(role => (
                          <option key={role.id} value={role.id}>{role.name}</option>
                        ))}
                      </select>
                    </div>
                    <button
                      onClick={() => setShowAddUser(true)}
                      className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Thêm người dùng</span>
                    </button>
                  </div>

                  {/* Users List */}
                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              User
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Role
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Permissions
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Last Active
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Status
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {filteredUsers.map((user) => {
                            const RoleIcon = getRoleIcon(user.role);
                            const roleColor = getRoleColor(user.role);
                            
                            return (
                              <tr key={user.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                      <User className="w-5 h-5 text-gray-500" />
                                    </div>
                                    <div className="ml-4">
                                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                                      <div className="text-sm text-gray-500">{user.email}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <select
                                    value={user.role}
                                    onChange={(e) => handleUpdateUserRole(user.id, e.target.value)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium border-0 focus:ring-2 focus:ring-primary-500 bg-${roleColor}-100 text-${roleColor}-800`}
                                  >
                                    {roles.map(role => (
                                      <option key={role.id} value={role.id}>{role.name}</option>
                                    ))}
                                  </select>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex flex-wrap gap-1">
                                    {user.permissions.slice(0, 3).map(permission => (
                                      <span
                                        key={permission}
                                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                                      >
                                        {availablePermissions.find(p => p.id === permission)?.name}
                                      </span>
                                    ))}
                                    {user.permissions.length > 3 && (
                                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                                        +{user.permissions.length - 3} more
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {user.lastActive}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                    user.status === 'active' 
                                      ? 'bg-green-100 text-green-800' 
                                      : 'bg-red-100 text-red-800'
                                  }`}>
                                    {user.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                  <div className="flex items-center space-x-2">
                                    <button className="text-primary-600 hover:text-primary-900">
                                      <Edit className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => handleRemoveUser(user.id)}
                                      className="text-red-600 hover:text-red-900"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* Roles Tab */}
              {activeTab === 'roles' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {roles.map((role) => {
                      const RoleIcon = getRoleIcon(role.id);
                      
                      return (
                        <div key={role.id} className="bg-white rounded-lg border border-gray-200 p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded-lg bg-${role.color}-100`}>
                                <RoleIcon className={`w-5 h-5 text-${role.color}-600`} />
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                                <p className="text-sm text-gray-500">{role.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-gray-900">{role.userCount}</div>
                              <div className="text-xs text-gray-500">users</div>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-sm font-medium text-gray-700">Permissions</h4>
                            <div className="space-y-2">
                              {availablePermissions.map((permission) => (
                                <label key={permission.id} className="flex items-center space-x-3">
                                  <input
                                    type="checkbox"
                                    checked={role.permissions.includes(permission.id)}
                                    onChange={(e) => {
                                      const newPermissions = e.target.checked
                                        ? [...role.permissions, permission.id]
                                        : role.permissions.filter(p => p !== permission.id);
                                      handleUpdateRolePermissions(role.id, newPermissions);
                                    }}
                                    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                                  />
                                  <div className="flex-1">
                                    <div className="text-sm font-medium text-gray-900">{permission.name}</div>
                                    <div className="text-xs text-gray-500">{permission.description}</div>
                                  </div>
                                </label>
                              ))}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Add User Modal */}
        {showAddUser && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New User</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Nhập tên người dùng"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Nhập địa chỉ email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser(prev => ({ ...prev, role: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    {roles.map(role => (
                      <option key={role.id} value={role.id}>{role.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowAddUser(false)}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddUser}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add User
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <AlertTriangle className="w-4 h-4" />
            <span>Changes will affect user access immediately</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Permissions</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandPermissions;