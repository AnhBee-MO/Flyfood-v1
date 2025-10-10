import React, { useState } from 'react';
import { 
  Package, 
  ChefHat, 
  Star, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Search, 
  Filter, 
  Plus,
  Edit,
  Eye,
  Copy,
  Trash2,
  Clock,
  Users,
  Heart,
  ShoppingCart,
  Image,
  FileText,
  BarChart3,
  Tag,
  Zap,
  Award,
  AlertTriangle
} from 'lucide-react';

const ProductManagement = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tat-ca');
  const [selectedBrand, setSelectedBrand] = useState('tat-ca');

  // Sample products data
  const products = [
    {
      id: 1,
      name: 'Big Mac Burger',
      brand: 'McDonald\'s',
      category: 'Burger',
      price: 89000,
      cost: 45000,
      margin: 49.4,
      image: '/api/placeholder/150/150',
      description: 'Hai miếng thịt bò, sốt đặc biệt, rau xà lách, phô mai, dưa chua, hành tây trên bánh mì vừng.',
      ingredients: ['Thịt Bò', 'Sốt Đặc Biệt', 'Rau Xà Lách', 'Phô Mai', 'Dưa Chua', 'Hành Tây', 'Bánh Mì Vừng'],
      preparationTime: 8,
      difficulty: 'Trung bình',
      calories: 563,
      rating: 4.8,
      totalOrders: 2456,
      revenue: 218584000,
      status: 'hoat-dong',
      allergens: ['Gluten', 'Sữa', 'Vừng'],
      nutritionFacts: {
        protein: 25,
        carbs: 45,
        fat: 33,
        fiber: 3,
        sugar: 6
      }
    },
    {
      id: 2,
      name: 'Pizza Margherita',
      brand: 'Pizza Hut',
      category: 'Pizza',
      price: 159000,
      cost: 65000,
      margin: 59.1,
      image: '/api/placeholder/150/150',
      description: 'Pizza cổ điển với sốt cà chua, phô mai mozzarella và lá húng quế tươi.',
      ingredients: ['Bột Pizza', 'Sốt Cà Chua', 'Mozzarella', 'Húng Quế Tươi', 'Dầu Olive'],
      preparationTime: 15,
      difficulty: 'Dễ',
      calories: 285,
      rating: 4.6,
      totalOrders: 1834,
      revenue: 291606000,
      status: 'hoat-dong',
      allergens: ['Gluten', 'Sữa'],
      nutritionFacts: {
        protein: 12,
        carbs: 36,
        fat: 10,
        fiber: 2,
        sugar: 4
      }
    },
    {
      id: 3,
      name: 'Gà Giòn',
      brand: 'KFC',
      category: 'Gà',
      price: 75000,
      cost: 35000,
      margin: 53.3,
      image: '/api/placeholder/150/150',
      description: 'Gà rán giòn với 11 loại thảo mộc và gia vị.',
      ingredients: ['Ức Gà', 'Bột Mì', 'Gia Vị Bí Mật', 'Dầu'],
      preparationTime: 12,
      difficulty: 'Trung bình',
      calories: 320,
      rating: 4.7,
      totalOrders: 3245,
      revenue: 243375000,
      status: 'hoat-dong',
      allergens: ['Gluten'],
      nutritionFacts: {
        protein: 28,
        carbs: 8,
        fat: 20,
        fiber: 0,
        sugar: 0
      }
    },
    {
      id: 4,
      name: 'Beef Pho',
      brand: 'Pho 24',
      category: 'Vietnamese',
      price: 65000,
      cost: 25000,
      margin: 61.5,
      image: '/api/placeholder/150/150',
      description: 'Traditional Vietnamese noodle soup with beef and herbs.',
      ingredients: ['Rice Noodles', 'Beef Broth', 'Beef Slices', 'Onions', 'Herbs'],
      preparationTime: 10,
      difficulty: 'Dễ',
      calories: 350,
      rating: 4.9,
      totalOrders: 1567,
      revenue: 101855000,
      status: 'hoat-dong',
      allergens: [],
      nutritionFacts: {
        protein: 20,
        carbs: 45,
        fat: 8,
        fiber: 2,
        sugar: 3
      }
    },
    {
      id: 5,
      name: 'Chocolate Sundae',
      brand: 'Dairy Queen',
      category: 'Desserts',
      price: 45000,
      cost: 18000,
      margin: 60.0,
      image: '/api/placeholder/150/150',
      description: 'Vanilla ice cream topped with chocolate sauce and whipped cream.',
      ingredients: ['Vanilla Ice Cream', 'Chocolate Sauce', 'Whipped Cream', 'Cherry'],
      preparationTime: 3,
      difficulty: 'Dễ',
      calories: 280,
      rating: 4.5,
      totalOrders: 987,
      revenue: 44415000,
      status: 'hoat-dong',
      allergens: ['Dairy'],
      nutritionFacts: {
        protein: 5,
        carbs: 35,
        fat: 14,
        fiber: 1,
        sugar: 32
      }
    }
  ];

  // Sample recipes data
  const recipes = [
    {
      id: 1,
      productId: 1,
      name: 'Big Mac Burger Recipe',
      servings: 1,
      prepTime: 8,
      cookTime: 5,
      totalTime: 13,
      difficulty: 'Trung bình',
      instructions: [
        'Toast the sesame seed bun halves',
        'Cook the beef patties on the grill for 2-3 minutes each side',
        'Apply special sauce to the bottom bun',
        'Add lettuce, cheese, pickles, and onions',
        'Place the first beef patty',
        'Add the middle bun with more sauce',
        'Add second beef patty and top bun'
      ],
      ingredients: [
        { name: 'Beef Patty', quantity: 2, unit: 'pieces', cost: 20000 },
        { name: 'Sesame Bun', quantity: 1, unit: 'set', cost: 8000 },
        { name: 'Special Sauce', quantity: 30, unit: 'ml', cost: 3000 },
        { name: 'Lettuce', quantity: 20, unit: 'g', cost: 2000 },
        { name: 'Cheese', quantity: 2, unit: 'slices', cost: 6000 },
        { name: 'Pickles', quantity: 3, unit: 'pieces', cost: 2000 },
        { name: 'Onions', quantity: 10, unit: 'g', cost: 1000 }
      ],
      totalCost: 42000,
      notes: 'Ensure patties are cooked to 75°C internal temperature'
    }
  ];

  const categories = ['Burgers', 'Pizza', 'Chicken', 'Vietnamese', 'Desserts', 'Beverages', 'Sides'];
  const brands = ['McDonald\'s', 'Pizza Hut', 'KFC', 'Pho 24', 'Dairy Queen'];

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'tat-ca' || product.category === selectedCategory;
    const matchesBrand = selectedBrand === 'tat-ca' || product.brand === selectedBrand;
    
    return matchesSearch && matchesCategory && matchesBrand;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Dễ': return 'bg-green-100 text-green-800';
      case 'Trung bình': return 'bg-yellow-100 text-yellow-800';
      case 'Khó': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'hoat-dong': return 'bg-green-100 text-green-800';
      case 'khong-hoat-dong': return 'bg-gray-100 text-gray-800';
      case 'ngung-ban': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Calculate stats
  const totalProducts = products.length;
  const avgRating = products.reduce((sum, product) => sum + product.rating, 0) / products.length;
  const totalRevenue = products.reduce((sum, product) => sum + product.revenue, 0);
  const avgMargin = products.reduce((sum, product) => sum + product.margin, 0) / products.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Quản lý sản phẩm</h1>
          <p className="text-gray-600 mt-2">Danh mục sản phẩm và quản lý công thức</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <FileText className="w-4 h-4" />
            <span>Xuất menu</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <BarChart3 className="w-4 h-4" />
            <span>Phân tích</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Thêm sản phẩm</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng sản phẩm</p>
              <p className="text-2xl font-bold text-gray-900">{totalProducts}</p>
            </div>
            <Package className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Đánh giá TB</p>
              <p className="text-2xl font-bold text-yellow-600">{avgRating.toFixed(1)}</p>
            </div>
            <Star className="w-8 h-8 text-yellow-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Tổng doanh thu</p>
              <p className="text-2xl font-bold text-green-600">
                {new Intl.NumberFormat('vi-VN', {
                  style: 'currency',
                  currency: 'VND',
                  notation: 'compact'
                }).format(totalRevenue)}
              </p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Lợi nhuận TB</p>
              <p className="text-2xl font-bold text-purple-600">{avgMargin.toFixed(1)}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('products')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'products'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Danh mục sản phẩm
            </button>
            <button
              onClick={() => setActiveTab('recipes')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'recipes'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Quản lý công thức
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'products' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm sản phẩm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả danh mục</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
                
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="tat-ca">Tất cả thương hiệu</option>
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                          {product.status}
                        </span>
                      </div>
                      <div className="absolute bottom-2 left-2">
                        <span className="bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                          {product.brand}
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                          <p className="text-sm text-gray-600">{product.category}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>

                      <div className="grid grid-cols-2 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-500">Giá</p>
                          <p className="text-sm font-medium">
                            {new Intl.NumberFormat('vi-VN', {
                              style: 'currency',
                              currency: 'VND'
                            }).format(product.price)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Lợi nhuận</p>
                          <p className="text-sm font-medium text-green-600">{product.margin}%</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Đơn hàng</p>
                          <p className="text-sm font-medium">{product.totalOrders.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Thời gian chuẩn bị</p>
                          <p className="text-sm font-medium">{product.preparationTime} phút</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(product.difficulty)}`}>
                          {product.difficulty}
                        </span>
                        <div className="flex items-center space-x-1 text-xs text-gray-500">
                          <Zap className="w-3 h-3" />
                          <span>{product.calories} cal</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                        <div className="text-xs text-gray-500">
                          Doanh thu: {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND',
                            notation: 'compact'
                          }).format(product.revenue)}
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="text-purple-600 hover:text-purple-900">
                            <Copy className="w-4 h-4" />
                          </button>
                          <button className="text-orange-600 hover:text-orange-900">
                            <ChefHat className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'recipes' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Quản lý công thức</h3>
                <button className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Thêm công thức</span>
                </button>
              </div>

              <div className="space-y-6">
                {recipes.map((recipe) => (
                  <div key={recipe.id} className="bg-white border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">{recipe.name}</h3>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{recipe.servings} khẩu phần</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{recipe.totalTime} phút tổng</span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(recipe.difficulty)}`}>
                            {recipe.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button className="text-purple-600 hover:text-purple-900">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Nguyên liệu</h4>
                        <div className="space-y-2">
                          {recipe.ingredients.map((ingredient, index) => (
                            <div key={index} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded">
                              <div>
                                <span className="font-medium">{ingredient.name}</span>
                                <span className="text-gray-600 ml-2">
                                  {ingredient.quantity} {ingredient.unit}
                                </span>
                              </div>
                              <span className="text-sm text-gray-500">
                                {new Intl.NumberFormat('vi-VN', {
                                  style: 'currency',
                                  currency: 'VND'
                                }).format(ingredient.cost)}
                              </span>
                            </div>
                          ))}
                          <div className="flex items-center justify-between py-2 px-3 bg-primary-50 rounded font-medium">
                            <span>Tổng chi phí</span>
                            <span className="text-primary-600">
                              {new Intl.NumberFormat('vi-VN', {
                                style: 'currency',
                                currency: 'VND'
                              }).format(recipe.totalCost)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-900 mb-3">Hướng dẫn</h4>
                        <div className="space-y-3">
                          {recipe.instructions.map((instruction, index) => (
                            <div key={index} className="flex space-x-3">
                              <div className="flex-shrink-0 w-6 h-6 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-medium">
                                {index + 1}
                              </div>
                              <p className="text-gray-700">{instruction}</p>
                            </div>
                          ))}
                        </div>

                        {recipe.notes && (
                          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
                            <div className="flex items-start space-x-2">
                              <AlertTriangle className="w-4 h-4 text-yellow-600 mt-0.5" />
                              <div>
                                <p className="text-sm font-medium text-yellow-800">Ghi chú</p>
                                <p className="text-sm text-yellow-700">{recipe.notes}</p>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductManagement;