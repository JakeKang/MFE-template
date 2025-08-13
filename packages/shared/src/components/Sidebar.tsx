import React from 'react';

interface SidebarItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

interface SidebarProps {
  items: SidebarItem[];
  activeItem?: string;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  activeItem,
  className = '',
}) => {
  return (
    <div
      className={`bg-white border-r border-gray-200 w-64 min-h-screen ${className}`}
    >
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">메뉴</h2>
        <nav className="space-y-1">
          {items.map((item) => {
            const isActive = activeItem === item.id;
            const baseClasses =
              'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors';
            const activeClasses = isActive
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900';

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={item.onClick}
                className={`${baseClasses} ${activeClasses}`}
              >
                {item.icon && <span className="mr-3 h-5 w-5">{item.icon}</span>}
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
