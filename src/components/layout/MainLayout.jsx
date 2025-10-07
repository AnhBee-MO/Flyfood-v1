import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import { brands } from '../../data/brands';

const MainLayout = () => {
  const [currentBrand, setCurrentBrand] = useState('flyfood-central');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      
      // Auto-collapse sidebar on mobile
      if (mobile) {
        setSidebarCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Load saved preferences
  useEffect(() => {
    const savedBrand = localStorage.getItem('flyfood-current-brand');
    const savedSidebarState = localStorage.getItem('flyfood-sidebar-collapsed');
    
    if (savedBrand && brands.find(b => b.id === savedBrand)) {
      setCurrentBrand(savedBrand);
    }
    
    if (savedSidebarState !== null && !isMobile) {
      setSidebarCollapsed(JSON.parse(savedSidebarState));
    }
  }, [isMobile]);

  // Save preferences
  useEffect(() => {
    localStorage.setItem('flyfood-current-brand', currentBrand);
  }, [currentBrand]);

  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('flyfood-sidebar-collapsed', JSON.stringify(sidebarCollapsed));
    }
  }, [sidebarCollapsed, isMobile]);

  const handleBrandChange = (brandId) => {
    setCurrentBrand(brandId);
    
    // You can add brand-specific logic here
    const brand = brands.find(b => b.id === brandId);
    if (brand) {
      // Update CSS custom properties for brand colors
      document.documentElement.style.setProperty('--brand-primary', brand.primaryColor);
      document.documentElement.style.setProperty('--brand-secondary', brand.secondaryColor);
    }
  };

  const handleToggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const currentBrandData = brands.find(b => b.id === currentBrand) || brands[0];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={handleToggleSidebar}
        currentBrand={currentBrand}
      />

      {/* Mobile Sidebar Overlay */}
      {isMobile && !sidebarCollapsed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={handleToggleSidebar}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header
          currentBrand={currentBrand}
          onBrandChange={handleBrandChange}
          onToggleSidebar={handleToggleSidebar}
          sidebarCollapsed={sidebarCollapsed}
        />

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="h-full">
            {/* Brand Context Provider */}
            <div 
              className="h-full"
              data-brand={currentBrand}
              style={{
                '--brand-primary': currentBrandData.primaryColor,
                '--brand-secondary': currentBrandData.secondaryColor,
              }}
            >
              <Outlet context={{ 
                currentBrand, 
                currentBrandData, 
                onBrandChange: handleBrandChange 
              }} />
            </div>
          </div>
        </main>
      </div>

      {/* Brand Theme Styles */}
      <style jsx>{`
        :root {
          --brand-primary: ${currentBrandData.primaryColor};
          --brand-secondary: ${currentBrandData.secondaryColor};
        }
        
        .brand-primary {
          background-color: var(--brand-primary);
        }
        
        .brand-secondary {
          background-color: var(--brand-secondary);
        }
        
        .text-brand-primary {
          color: var(--brand-primary);
        }
        
        .text-brand-secondary {
          color: var(--brand-secondary);
        }
        
        .border-brand-primary {
          border-color: var(--brand-primary);
        }
        
        .border-brand-secondary {
          border-color: var(--brand-secondary);
        }
      `}</style>
    </div>
  );
};

export default MainLayout;