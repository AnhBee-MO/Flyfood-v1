// Restaurants data for F&B Management Dashboard

export const restaurants = [
  {
    id: 1,
    name: "Flyfood Central",
    code: "FFC001",
    address: "123 Main Street, Downtown",
    city: "Ho Chi Minh City",
    district: "District 1",
    phone: "+84 28 1234 5678",
    email: "central@flyfood.com",
    manager: "Nguyen Van A",
    openingHours: "06:00 - 22:00",
    status: "active",
    type: "flagship",
    capacity: 150,
    establishedDate: "2020-01-15",
    rating: 4.8,
    totalOrders: 15420,
    monthlyRevenue: 850000000,
    coordinates: {
      lat: 10.7769,
      lng: 106.7009
    },
    features: ["wifi", "parking", "delivery", "takeaway", "outdoor_seating"],
    cuisine: ["vietnamese", "asian", "international"],
    priceRange: "$$",
    images: [
      "/assets/restaurants/flyfood-central-1.jpg",
      "/assets/restaurants/flyfood-central-2.jpg"
    ]
  },
  {
    id: 2,
    name: "Flyfood Express",
    code: "FFE002",
    address: "456 Nguyen Hue Street",
    city: "Ho Chi Minh City",
    district: "District 1",
    phone: "+84 28 2345 6789",
    email: "express@flyfood.com",
    manager: "Tran Thi B",
    openingHours: "07:00 - 21:00",
    status: "active",
    type: "express",
    capacity: 80,
    establishedDate: "2021-03-20",
    rating: 4.5,
    totalOrders: 8750,
    monthlyRevenue: 420000000,
    coordinates: {
      lat: 10.7740,
      lng: 106.7010
    },
    features: ["wifi", "delivery", "takeaway", "quick_service"],
    cuisine: ["vietnamese", "fast_food"],
    priceRange: "$",
    images: [
      "/assets/restaurants/flyfood-express-1.jpg"
    ]
  },
  {
    id: 3,
    name: "Flyfood Garden",
    code: "FFG003",
    address: "789 Le Loi Boulevard",
    city: "Ho Chi Minh City",
    district: "District 3",
    phone: "+84 28 3456 7890",
    email: "garden@flyfood.com",
    manager: "Le Van C",
    openingHours: "06:30 - 23:00",
    status: "active",
    type: "premium",
    capacity: 200,
    establishedDate: "2019-08-10",
    rating: 4.9,
    totalOrders: 12300,
    monthlyRevenue: 1200000000,
    coordinates: {
      lat: 10.7691,
      lng: 106.6917
    },
    features: ["wifi", "parking", "delivery", "takeaway", "outdoor_seating", "private_dining", "live_music"],
    cuisine: ["vietnamese", "asian", "international", "fine_dining"],
    priceRange: "$$$",
    images: [
      "/assets/restaurants/flyfood-garden-1.jpg",
      "/assets/restaurants/flyfood-garden-2.jpg",
      "/assets/restaurants/flyfood-garden-3.jpg"
    ]
  },
  {
    id: 4,
    name: "Flyfood Cafe",
    code: "FFC004",
    address: "321 Dong Khoi Street",
    city: "Ho Chi Minh City",
    district: "District 1",
    phone: "+84 28 4567 8901",
    email: "cafe@flyfood.com",
    manager: "Pham Thi D",
    openingHours: "06:00 - 20:00",
    status: "active",
    type: "cafe",
    capacity: 60,
    establishedDate: "2022-01-05",
    rating: 4.6,
    totalOrders: 6890,
    monthlyRevenue: 280000000,
    coordinates: {
      lat: 10.7700,
      lng: 106.7020
    },
    features: ["wifi", "takeaway", "outdoor_seating", "study_space"],
    cuisine: ["coffee", "pastries", "light_meals"],
    priceRange: "$",
    images: [
      "/assets/restaurants/flyfood-cafe-1.jpg"
    ]
  },
  {
    id: 5,
    name: "Flyfood Street",
    code: "FFS005",
    address: "654 Ben Thanh Market Area",
    city: "Ho Chi Minh City",
    district: "District 1",
    phone: "+84 28 5678 9012",
    email: "street@flyfood.com",
    manager: "Hoang Van E",
    openingHours: "10:00 - 22:00",
    status: "maintenance",
    type: "street_food",
    capacity: 40,
    establishedDate: "2021-11-15",
    rating: 4.3,
    totalOrders: 5420,
    monthlyRevenue: 180000000,
    coordinates: {
      lat: 10.7720,
      lng: 106.6980
    },
    features: ["takeaway", "street_style", "local_cuisine"],
    cuisine: ["vietnamese", "street_food"],
    priceRange: "$",
    images: [
      "/assets/restaurants/flyfood-street-1.jpg"
    ]
  }
];

// Restaurant types
export const restaurantTypes = [
  { value: "flagship", label: "Flagship Store", color: "purple" },
  { value: "express", label: "Express", color: "blue" },
  { value: "premium", label: "Premium", color: "gold" },
  { value: "cafe", label: "Cafe", color: "brown" },
  { value: "street_food", label: "Street Food", color: "orange" }
];

// Restaurant statuses
export const restaurantStatuses = [
  { value: "active", label: "Active", color: "green" },
  { value: "maintenance", label: "Maintenance", color: "yellow" },
  { value: "closed", label: "Closed", color: "red" },
  { value: "coming_soon", label: "Coming Soon", color: "blue" }
];

// Restaurant features
export const restaurantFeatures = [
  { value: "wifi", label: "WiFi", icon: "Wifi" },
  { value: "parking", label: "Parking", icon: "Car" },
  { value: "delivery", label: "Delivery", icon: "Truck" },
  { value: "takeaway", label: "Takeaway", icon: "ShoppingBag" },
  { value: "outdoor_seating", label: "Outdoor Seating", icon: "TreePine" },
  { value: "private_dining", label: "Private Dining", icon: "Users" },
  { value: "live_music", label: "Live Music", icon: "Music" },
  { value: "quick_service", label: "Quick Service", icon: "Zap" },
  { value: "study_space", label: "Study Space", icon: "BookOpen" },
  { value: "street_style", label: "Street Style", icon: "MapPin" },
  { value: "local_cuisine", label: "Local Cuisine", icon: "ChefHat" }
];

// Price ranges
export const priceRanges = [
  { value: "$", label: "Budget ($)", description: "Under 100,000 VND" },
  { value: "$$", label: "Moderate ($$)", description: "100,000 - 300,000 VND" },
  { value: "$$$", label: "Expensive ($$$)", description: "300,000 - 500,000 VND" },
  { value: "$$$$", label: "Very Expensive ($$$$)", description: "Over 500,000 VND" }
];

// Cuisine types
export const cuisineTypes = [
  { value: "vietnamese", label: "Vietnamese", flag: "🇻🇳" },
  { value: "asian", label: "Asian", flag: "🍜" },
  { value: "international", label: "International", flag: "🌍" },
  { value: "fast_food", label: "Fast Food", flag: "🍔" },
  { value: "fine_dining", label: "Fine Dining", flag: "🍽️" },
  { value: "coffee", label: "Coffee & Beverages", flag: "☕" },
  { value: "pastries", label: "Pastries & Desserts", flag: "🧁" },
  { value: "light_meals", label: "Light Meals", flag: "🥗" },
  { value: "street_food", label: "Street Food", flag: "🍢" }
];

export default restaurants;