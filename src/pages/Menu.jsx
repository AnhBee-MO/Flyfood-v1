import React, { useState } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import { getMenuItems, categories } from '../data/menuItems';
import { getRestaurants } from '../data/restaurants';

const Menu = () => {
  const [menuItems] = useState(getMenuItems());
  const [restaurants] = useState(getRestaurants());
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [selectedRestaurant, setSelectedRestaurant] = useState('all');

  const filteredItems = menuItems.filter(item => {
    const categoryMatch = selectedCategory === 'Tất cả' || item.category === selectedCategory;
    const restaurantMatch = selectedRestaurant === 'all' || item.restaurantId === parseInt(selectedRestaurant);
    return categoryMatch && restaurantMatch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Quản lý thực đơn</h1>
          <p className="text-gray-600">Quản lý món ăn và giá cả</p>
        </div>
        <Button>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Thêm món mới
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tìm kiếm món ăn..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <select 
            value={selectedRestaurant}
            onChange={(e) => setSelectedRestaurant(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Tất cả nhà hàng</option>
            {restaurants.map(restaurant => (
              <option key={restaurant.id} value={restaurant.id}>
                {restaurant.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Category Tabs */}
      <div className="flex space-x-2 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`
              px-4 py-2 rounded-lg font-medium whitespace-nowrap
              ${selectedCategory === category
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredItems.map(item => {
          const restaurant = restaurants.find(r => r.id === item.restaurantId);
          return (
            <Card key={item.id} padding="p-0" className="overflow-hidden">
              <div className="aspect-w-16 aspect-h-9">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg">{item.name}</h3>
                  <Badge variant={item.available ? 'success' : 'danger'} size="sm">
                    {item.available ? 'Có sẵn' : 'Hết hàng'}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-2">{restaurant?.name}</p>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-primary-600">
                    {new Intl.NumberFormat('vi-VN', {
                      style: 'currency',
                      currency: 'VND'
                    }).format(item.price)}
                  </span>
                  <Badge variant="secondary" size="sm">
                    {item.category}
                  </Badge>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    Chỉnh sửa
                  </Button>
                  <Button 
                    size="sm" 
                    variant={item.available ? "danger" : "primary"}
                    className="flex-1"
                  >
                    {item.available ? 'Ẩn' : 'Hiện'}
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">Không có món ăn</h3>
            <p className="mt-1 text-sm text-gray-500">Không tìm thấy món ăn nào phù hợp với bộ lọc.</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Menu;