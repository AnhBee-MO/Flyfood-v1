import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const KPICard = ({ 
  title, 
  value, 
  change, 
  trend, 
  color = 'blue', 
  icon: Icon,
  onClick,
  loading = false,
  subtitle,
  format = 'number'
}) => {
  const formatValue = (val) => {
    if (loading) return '---';
    
    switch (format) {
      case 'currency':
        return new Intl.NumberFormat('vi-VN', {
          style: 'currency',
          currency: 'VND'
        }).format(val);
      case 'percentage':
        return `${val}%`;
      case 'number':
      default:
        return new Intl.NumberFormat('vi-VN').format(val);
    }
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getTrendColor = () => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-500';
  };

  const getColorClasses = () => {
    const colors = {
      blue: {
        bg: 'bg-blue-50',
        icon: 'bg-blue-500',
        text: 'text-blue-600',
        border: 'border-blue-200'
      },
      green: {
        bg: 'bg-green-50',
        icon: 'bg-green-500',
        text: 'text-green-600',
        border: 'border-green-200'
      },
      purple: {
        bg: 'bg-purple-50',
        icon: 'bg-purple-500',
        text: 'text-purple-600',
        border: 'border-purple-200'
      },
      orange: {
        bg: 'bg-orange-50',
        icon: 'bg-orange-500',
        text: 'text-orange-600',
        border: 'border-orange-200'
      },
      red: {
        bg: 'bg-red-50',
        icon: 'bg-red-500',
        text: 'text-red-600',
        border: 'border-red-200'
      }
    };
    return colors[color] || colors.blue;
  };

  const colorClasses = getColorClasses();

  return (
    <div
      className={`card p-6 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 border ${
        onClick ? 'hover:border-gray-300' : ''
      } ${colorClasses.border}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-4">
            {Icon && (
              <div className={`w-12 h-12 ${colorClasses.icon} rounded-lg flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
            )}
            <div>
              <h3 className="text-sm font-medium text-gray-600">{title}</h3>
              {subtitle && (
                <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold text-gray-900">
                {formatValue(value)}
              </span>
              {loading && (
                <div className="animate-pulse">
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              )}
            </div>

            {change !== undefined && !loading && (
              <div className={`flex items-center space-x-1 text-sm ${getTrendColor()}`}>
                {getTrendIcon()}
                <span className="font-medium">
                  {Math.abs(change)}%
                </span>
                <span className="text-gray-500">vs last period</span>
              </div>
            )}
          </div>
        </div>

        {/* Trend Indicator */}
        {trend && !loading && (
          <div className={`${colorClasses.bg} p-2 rounded-lg`}>
            <div className={getTrendColor()}>
              {getTrendIcon()}
            </div>
          </div>
        )}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="mt-4 space-y-2">
          <div className="animate-pulse">
            <div className="h-2 bg-gray-200 rounded w-3/4"></div>
          </div>
          <div className="animate-pulse">
            <div className="h-2 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      )}

      {/* Hover Effect Indicator */}
      {onClick && (
        <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="text-xs text-gray-500 flex items-center">
            <span>Click to view details</span>
            <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

// Preset KPI Cards for common metrics
export const RevenueCard = (props) => (
  <KPICard
    {...props}
    color="green"
    format="currency"
    title="Total Revenue"
  />
);

export const OrdersCard = (props) => (
  <KPICard
    {...props}
    color="blue"
    format="number"
    title="Total Orders"
  />
);

export const InventoryCard = (props) => (
  <KPICard
    {...props}
    color="orange"
    format="number"
    title="Inventory Items"
  />
);

export const PerformanceCard = (props) => (
  <KPICard
    {...props}
    color="purple"
    format="percentage"
    title="Performance Score"
  />
);

export default KPICard;