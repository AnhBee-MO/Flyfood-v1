import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, Building2 } from 'lucide-react';
import { brands } from '../../data/brands';

const BrandSwitcher = ({ 
  currentBrand, 
  onBrandChange, 
  userPermissions = [], 
  showSearch = true,
  compact = false 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  // Filter brands based on permissions and search
  const filteredBrands = brands.filter(brand => {
    // Check permissions (if provided)
    const hasPermission = userPermissions.length === 0 || 
                         userPermissions.includes('all') || 
                         userPermissions.includes(brand.id);
    
    // Check search query
    const matchesSearch = !searchQuery || 
                         brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         brand.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return hasPermission && matchesSearch && brand.status === 'active';
  });

  const currentBrandData = brands.find(b => b.id === currentBrand) || brands[0];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleBrandSelect = (brandId) => {
    onBrandChange(brandId);
    setIsOpen(false);
    setSearchQuery('');
  };

  const getBrandStats = (brand) => {
    return {
      restaurants: brand.totalRestaurants || 0,
      orders: brand.monthlyOrders || 0,
      revenue: brand.monthlyRevenue || 0
    };
  };

  if (compact) {
    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div 
            className="w-6 h-6 rounded flex items-center justify-center text-white font-bold text-xs"
            style={{ backgroundColor: currentBrandData.primaryColor }}
          >
            {currentBrandData.name.charAt(0)}
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
            {filteredBrands.map((brand) => (
              <button
                key={brand.id}
                onClick={() => handleBrandSelect(brand.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors ${
                  brand.id === currentBrand ? 'bg-blue-50' : ''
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
                  <div className="text-xs text-gray-500">{brand.category}</div>
                </div>
                {brand.id === currentBrand && (
                  <Check className="w-4 h-4 text-blue-500" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Main Brand Selector */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
      >
        <div className="flex items-center space-x-4">
          <div 
            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm"
            style={{ backgroundColor: currentBrandData.primaryColor }}
          >
            {currentBrandData.name.charAt(0)}
          </div>
          <div className="text-left">
            <div className="font-semibold text-gray-900 text-lg">{currentBrandData.name}</div>
            <div className="text-sm text-gray-500">{currentBrandData.category}</div>
            <div className="flex items-center space-x-4 mt-1">
              <span className="text-xs text-gray-400">
                {currentBrandData.totalRestaurants} locations
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                currentBrandData.status === 'active' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-700'
              }`}>
                {currentBrandData.status}
              </span>
            </div>
          </div>
        </div>
        
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
          isOpen ? 'transform rotate-180' : ''
        }`} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 max-h-96 overflow-hidden">
          {/* Search */}
          {showSearch && filteredBrands.length > 3 && (
            <div className="px-4 py-2 border-b border-gray-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Tìm kiếm thương hiệu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
          )}

          {/* Brand List */}
          <div className="max-h-80 overflow-y-auto">
            {filteredBrands.length === 0 ? (
              <div className="px-4 py-8 text-center text-gray-500">
                <Building2 className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                <p className="text-sm">Không tìm thấy thương hiệu</p>
              </div>
            ) : (
              filteredBrands.map((brand) => {
                const stats = getBrandStats(brand);
                const isSelected = brand.id === currentBrand;
                
                return (
                  <button
                    key={brand.id}
                    onClick={() => handleBrandSelect(brand.id)}
                    className={`w-full flex items-center space-x-4 px-4 py-4 hover:bg-gray-50 transition-colors ${
                      isSelected ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                    }`}
                  >
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-sm"
                      style={{ backgroundColor: brand.primaryColor }}
                    >
                      {brand.name.charAt(0)}
                    </div>
                    
                    <div className="flex-1 text-left">
                      <div className={`font-medium ${
                        isSelected ? 'text-blue-900' : 'text-gray-900'
                      }`}>
                        {brand.name}
                      </div>
                      <div className="text-sm text-gray-500 mb-1">{brand.category}</div>
                      
                      {/* Brand Stats */}
                      <div className="flex items-center space-x-3 text-xs text-gray-400">
                        <span>{stats.restaurants} locations</span>
                        <span>•</span>
                        <span>{stats.orders.toLocaleString()} orders/mo</span>
                        <span>•</span>
                        <span className={`px-2 py-1 rounded-full ${
                          brand.status === 'active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {brand.status}
                        </span>
                      </div>
                    </div>
                    
                    {isSelected && (
                      <Check className="w-5 h-5 text-blue-500 flex-shrink-0" />
                    )}
                  </button>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-2 border-t border-gray-100 text-xs text-gray-500">
            {filteredBrands.length} trong số {brands.length} thương hiệu có sẵn
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandSwitcher;