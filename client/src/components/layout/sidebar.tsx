import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { 
  ChevronDown, 
  ChevronRight, 
  Home, 
  BookOpen, 
  Building,
  User,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MenuItem {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  href?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    title: 'Главная',
    icon: Home,
    href: '/dashboard',
  },
  {
    id: 'directories',
    title: 'Справочники',
    icon: BookOpen,
    children: [
      {
        id: 'houses',
        title: 'Дома',
        icon: Building,
        href: '/directories/houses',
      },
    ],
  },
  {
    id: 'profile',
    title: 'Профиль',
    icon: User,
    href: '/profile',
  },
  {
    id: 'settings',
    title: 'Настройки',
    icon: Settings,
    href: '/settings',
  },
];

export function Sidebar() {
  const [location] = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['directories']);

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const renderMenuItem = (item: MenuItem, level = 0) => {
    const isExpanded = expandedItems.includes(item.id);
    const isActive = item.href === location;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <div key={item.id} className="space-y-1">
        {hasChildren ? (
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start text-left font-normal text-gray-700 dark:text-gray-300",
              "hover:bg-quasar-primary hover:bg-opacity-10 hover:text-quasar-primary",
              level > 0 && "ml-4 text-sm"
            )}
            onClick={() => toggleExpanded(item.id)}
            data-testid={`menu-${item.id}`}
          >
            <item.icon className="mr-2 h-4 w-4" />
            <span className="flex-1">{item.title}</span>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
          </Button>
        ) : (
          <Link href={item.href || '#'}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start text-left font-normal text-gray-700 dark:text-gray-300",
                "hover:bg-quasar-primary hover:bg-opacity-10 hover:text-quasar-primary",
                isActive && "bg-quasar-primary bg-opacity-15 text-quasar-primary font-medium",
                level > 0 && "ml-4 text-sm"
              )}
              data-testid={`menu-${item.id}`}
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.title}
            </Button>
          </Link>
        )}

        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {item.children?.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="sidebar w-64 h-full bg-card border-r border-border p-4 space-y-2">
      <div className="space-y-1">
        {menuItems.map(item => renderMenuItem(item))}
      </div>
    </div>
  );
}