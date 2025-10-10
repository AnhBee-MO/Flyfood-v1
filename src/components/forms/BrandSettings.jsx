import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Palette, 
  Settings, 
  Save,
  Eye,
  RefreshCw,
  Image as ImageIcon,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react';

const BrandSettings = ({ brand, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    // Brand Colors
    primaryColor: brand?.primaryColor || '#3B82F6',
    secondaryColor: brand?.secondaryColor || '#10B981',
    accentColor: brand?.accentColor || '#F59E0B',
    backgroundColor: brand?.backgroundColor || '#FFFFFF',
    textColor: brand?.textColor || '#1F2937',
    
    // Logo Settings
    logo: brand?.logo || null,
    logoUrl: brand?.logoUrl || '',
    favicon: brand?.favicon || null,
    faviconUrl: brand?.faviconUrl || '',
    
    // Theme Settings
    theme: brand?.theme || 'light',
    borderRadius: brand?.borderRadius || 'medium',
    fontFamily: brand?.fontFamily || 'Inter',
    
    // Layout Settings
    sidebarStyle: brand?.sidebarStyle || 'default',
    headerStyle: brand?.headerStyle || 'default',
    cardStyle: brand?.cardStyle || 'default',
    
    // Custom CSS
    customCSS: brand?.customCSS || '',
    
    // Feature Settings
    enableDarkMode: brand?.enableDarkMode || false,
    enableAnimations: brand?.enableAnimations || true,
    enableNotifications: brand?.enableNotifications || true,
    enableAutoSave: brand?.enableAutoSave || true
  });

  const [activeTab, setActiveTab] = useState('colors');
  const [previewMode, setPreviewMode] = useState('desktop');
  const logoInputRef = useRef(null);
  const faviconInputRef = useRef(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = (field, file) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          [field]: file,
          [`${field}Url`]: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const resetToDefaults = () => {
    setFormData({
      primaryColor: '#3B82F6',
      secondaryColor: '#10B981',
      accentColor: '#F59E0B',
      backgroundColor: '#FFFFFF',
      textColor: '#1F2937',
      logo: null,
      logoUrl: '',
      favicon: null,
      faviconUrl: '',
      theme: 'light',
      borderRadius: 'medium',
      fontFamily: 'Inter',
      sidebarStyle: 'default',
      headerStyle: 'default',
      cardStyle: 'default',
      customCSS: '',
      enableDarkMode: false,
      enableAnimations: true,
      enableNotifications: true,
      enableAutoSave: true
    });
  };

  const tabs = [
    { id: 'colors', label: 'Colors & Theme', icon: Palette },
    { id: 'logos', label: 'Logos & Assets', icon: ImageIcon },
    { id: 'layout', label: 'Layout & Style', icon: Monitor },
    { id: 'features', label: 'Features', icon: Settings }
  ];

  const colorPresets = [
    { name: 'Blue Ocean', primary: '#3B82F6', secondary: '#10B981', accent: '#F59E0B' },
    { name: 'Purple Dream', primary: '#8B5CF6', secondary: '#EC4899', accent: '#F97316' },
    { name: 'Green Nature', primary: '#10B981', secondary: '#059669', accent: '#84CC16' },
    { name: 'Red Passion', primary: '#EF4444', secondary: '#F97316', accent: '#FBBF24' },
    { name: 'Dark Professional', primary: '#1F2937', secondary: '#374151', accent: '#6B7280' }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Brand Settings</h2>
            <p className="text-gray-600 mt-1">Customize your brand appearance and behavior</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={resetToDefaults}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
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

            {/* Preview Mode Selector */}
            <div className="mt-8">
              <h4 className="text-sm font-medium text-gray-700 mb-3">Preview Mode</h4>
              <div className="space-y-2">
                {[
                  { id: 'desktop', icon: Monitor, label: 'Desktop' },
                  { id: 'tablet', icon: Tablet, label: 'Tablet' },
                  { id: 'mobile', icon: Smartphone, label: 'Mobile' }
                ].map((mode) => {
                  const Icon = mode.icon;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setPreviewMode(mode.id)}
                      className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-colors ${
                        previewMode === mode.id
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            <form onSubmit={handleSubmit} className="p-6">
              {/* Colors & Theme Tab */}
              {activeTab === 'colors' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Colors</h3>
                    
                    {/* Color Presets */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Presets</h4>
                      <div className="grid grid-cols-5 gap-3">
                        {colorPresets.map((preset, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => {
                              setFormData(prev => ({
                                ...prev,
                                primaryColor: preset.primary,
                                secondaryColor: preset.secondary,
                                accentColor: preset.accent
                              }));
                            }}
                            className="p-3 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                          >
                            <div className="flex space-x-1 mb-2">
                              <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.primary }}></div>
                              <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.secondary }}></div>
                              <div className="w-4 h-4 rounded" style={{ backgroundColor: preset.accent }}></div>
                            </div>
                            <p className="text-xs text-gray-600">{preset.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Individual Color Pickers */}
                    <div className="grid grid-cols-2 gap-6">
                      {[
                        { key: 'primaryColor', label: 'Primary Color', description: 'Main brand color' },
                        { key: 'secondaryColor', label: 'Secondary Color', description: 'Supporting color' },
                        { key: 'accentColor', label: 'Accent Color', description: 'Highlight color' },
                        { key: 'backgroundColor', label: 'Background Color', description: 'Page background' },
                        { key: 'textColor', label: 'Text Color', description: 'Primary text color' }
                      ].map((color) => (
                        <div key={color.key} className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            {color.label}
                          </label>
                          <p className="text-xs text-gray-500">{color.description}</p>
                          <div className="flex items-center space-x-3">
                            <input
                              type="color"
                              value={formData[color.key]}
                              onChange={(e) => handleInputChange(color.key, e.target.value)}
                              className="w-12 h-12 rounded-lg border border-gray-300 cursor-pointer"
                            />
                            <input
                              type="text"
                              value={formData[color.key]}
                              onChange={(e) => handleInputChange(color.key, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                              placeholder="#000000"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Theme Settings */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Theme Settings</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                        <select
                          value={formData.theme}
                          onChange={(e) => handleInputChange('theme', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Border Radius</label>
                        <select
                          value={formData.borderRadius}
                          onChange={(e) => handleInputChange('borderRadius', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="none">None</option>
                          <option value="small">Small</option>
                          <option value="medium">Medium</option>
                          <option value="large">Large</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                        <select
                          value={formData.fontFamily}
                          onChange={(e) => handleInputChange('fontFamily', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="Inter">Inter</option>
                          <option value="Roboto">Roboto</option>
                          <option value="Open Sans">Open Sans</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Montserrat">Montserrat</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Logos & Assets Tab */}
              {activeTab === 'logos' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Brand Assets</h3>
                    
                    {/* Logo Upload */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Brand Logo</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                          {formData.logoUrl ? (
                            <div className="space-y-3">
                              <img src={formData.logoUrl} alt="Logo preview" className="max-h-20 mx-auto" />
                              <button
                                type="button"
                                onClick={() => logoInputRef.current?.click()}
                                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                              >
                                Change Logo
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                              <div>
                                <button
                                  type="button"
                                  onClick={() => logoInputRef.current?.click()}
                                  className="text-primary-600 hover:text-primary-700 font-medium"
                                >
                                  Upload Logo
                                </button>
                                <p className="text-sm text-gray-500 mt-1">PNG, JPG, SVG up to 2MB</p>
                              </div>
                            </div>
                          )}
                          <input
                            ref={logoInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload('logo', e.target.files[0])}
                            className="hidden"
                          />
                        </div>
                      </div>

                      {/* Favicon Upload */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Favicon</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                          {formData.faviconUrl ? (
                            <div className="space-y-3">
                              <img src={formData.faviconUrl} alt="Favicon preview" className="w-8 h-8 mx-auto" />
                              <button
                                type="button"
                                onClick={() => faviconInputRef.current?.click()}
                                className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                              >
                                Change Favicon
                              </button>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <Upload className="w-8 h-8 text-gray-400 mx-auto" />
                              <div>
                                <button
                                  type="button"
                                  onClick={() => faviconInputRef.current?.click()}
                                  className="text-primary-600 hover:text-primary-700 font-medium"
                                >
                                  Upload Favicon
                                </button>
                                <p className="text-sm text-gray-500 mt-1">ICO, PNG 32x32px</p>
                              </div>
                            </div>
                          )}
                          <input
                            ref={faviconInputRef}
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload('favicon', e.target.files[0])}
                            className="hidden"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Layout & Style Tab */}
              {activeTab === 'layout' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Layout Settings</h3>
                    
                    <div className="grid grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sidebar Style</label>
                        <select
                          value={formData.sidebarStyle}
                          onChange={(e) => handleInputChange('sidebarStyle', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="default">Default</option>
                          <option value="compact">Compact</option>
                          <option value="minimal">Minimal</option>
                          <option value="floating">Floating</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Header Style</label>
                        <select
                          value={formData.headerStyle}
                          onChange={(e) => handleInputChange('headerStyle', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="default">Default</option>
                          <option value="minimal">Minimal</option>
                          <option value="prominent">Prominent</option>
                          <option value="transparent">Transparent</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Style</label>
                        <select
                          value={formData.cardStyle}
                          onChange={(e) => handleInputChange('cardStyle', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        >
                          <option value="default">Default</option>
                          <option value="flat">Flat</option>
                          <option value="elevated">Elevated</option>
                          <option value="outlined">Outlined</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Custom CSS */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Custom CSS</label>
                    <p className="text-sm text-gray-500 mb-3">Add custom CSS to override default styles</p>
                    <textarea
                      value={formData.customCSS}
                      onChange={(e) => handleInputChange('customCSS', e.target.value)}
                      rows={8}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
                      placeholder="/* Add your custom CSS here */
.custom-button {
  background-color: var(--primary-color);
  border-radius: 8px;
}"
                    />
                  </div>
                </div>
              )}

              {/* Features Tab */}
              {activeTab === 'features' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Feature Settings</h3>
                    
                    <div className="space-y-4">
                      {[
                        { key: 'enableDarkMode', label: 'Enable Dark Mode', description: 'Allow users to switch to dark theme' },
                        { key: 'enableAnimations', label: 'Enable Animations', description: 'Show smooth transitions and animations' },
                        { key: 'enableNotifications', label: 'Enable Notifications', description: 'Show system notifications' },
                        { key: 'enableAutoSave', label: 'Enable Auto Save', description: 'Automatically save form data' }
                      ].map((feature) => (
                        <div key={feature.key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <h4 className="font-medium text-gray-900">{feature.label}</h4>
                            <p className="text-sm text-gray-500">{feature.description}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData[feature.key]}
                              onChange={(e) => handleInputChange(feature.key, e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Eye className="w-4 h-4" />
            <span>Changes will be applied immediately</span>
          </div>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSettings;