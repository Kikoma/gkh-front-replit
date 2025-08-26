import { Link } from 'wouter';
import { LogOut, User, Settings } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="bg-quasar-primary text-white shadow-material-2 sticky top-0 z-50" style={{textShadow: '0 1px 2px rgba(0,0,0,0.3)'}}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <User className="w-6 h-6" />
            <h1 className="text-xl font-medium">Auth App</h1>
          </div>
          
          {!isAuthenticated ? (
            <nav className="flex space-x-6">
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white hover:bg-opacity-10"
                  data-testid="nav-login"
                >
                  Вход
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white hover:bg-opacity-10"
                  data-testid="nav-register"
                >
                  Регистрация
                </Button>
              </Link>
            </nav>
          ) : (
            <div className="flex items-center space-x-4">
              <Link href="/profile">
                <Button
                  variant="ghost"
                  className="text-white hover:bg-white hover:bg-opacity-10"
                  data-testid="nav-profile"
                >
                  Профиль
                </Button>
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-8 w-8 rounded-full hover:bg-white hover:bg-opacity-10"
                    data-testid="user-menu"
                  >
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user?.avatar} alt={user?.name} />
                      <AvatarFallback className="bg-white text-quasar-primary">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <div className="flex flex-col space-y-1 p-2">
                    <p className="text-sm font-medium leading-none" data-testid="text-user-name">
                      {user?.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground" data-testid="text-user-email">
                      {user?.email}
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Настройки</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Выйти</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
