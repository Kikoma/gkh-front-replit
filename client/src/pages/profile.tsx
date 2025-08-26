import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { User, Settings, History, Shield, Bell, Lock, Edit, Camera } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';
import { authAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['/auth/profile'],
    queryFn: () => authAPI.getProfile(),
    initialData: user || undefined,
  });

  const updateProfileMutation = useMutation({
    mutationFn: authAPI.updateProfile,
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      queryClient.invalidateQueries({ queryKey: ['/auth/profile'] });
      toast({
        title: 'Успешно!',
        description: 'Профиль обновлен.',
      });
    },
    onError: () => {
      toast({
        title: 'Ошибка',
        description: 'Не удалось обновить профиль.',
        variant: 'destructive',
      });
    },
  });

  const mockActivities = [
    { id: 1, type: 'login', description: 'Вход в систему', ip: '192.168.1.1', time: '2 часа назад' },
    { id: 2, type: 'edit', description: 'Обновление профиля', time: '1 день назад' },
    { id: 3, type: 'security', description: 'Изменение пароля', time: '3 дня назад' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'login':
        return <User className="w-4 h-4 text-quasar-positive" />;
      case 'edit':
        return <Edit className="w-4 h-4 text-quasar-info" />;
      case 'security':
        return <Shield className="w-4 h-4 text-quasar-secondary" />;
      default:
        return <History className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-quasar-bg p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          <Skeleton className="h-48 w-full" />
          <div className="grid md:grid-cols-2 gap-6">
            <Skeleton className="h-80 w-full" />
            <Skeleton className="h-80 w-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-quasar-bg p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <Card className="shadow-material-2">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
              <div className="relative">
                <Avatar className="w-24 h-24 border-4 border-quasar-primary">
                  <AvatarImage src={profile?.avatar} alt={profile?.name} />
                  <AvatarFallback className="bg-quasar-primary text-white text-2xl">
                    {profile?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <Button
                  size="sm"
                  className="absolute bottom-0 right-0 rounded-full p-2 bg-quasar-primary hover:bg-blue-700"
                  data-testid="button-edit-avatar"
                >
                  <Camera className="w-3 h-3" />
                </Button>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-2xl font-medium text-gray-800" data-testid="text-user-name">
                  {profile?.name}
                </h2>
                <p className="text-gray-600" data-testid="text-user-email">
                  {profile?.email}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Участник с {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('ru-RU') : 'марта 2024'}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-4 justify-center md:justify-start">
                  <Badge variant="outline" className="bg-quasar-positive bg-opacity-10 text-quasar-positive border-quasar-positive">
                    Активный пользователь
                  </Badge>
                  {profile?.isVerified && (
                    <Badge variant="outline" className="bg-quasar-info bg-opacity-10 text-quasar-info border-quasar-info">
                      Верифицирован
                    </Badge>
                  )}
                </div>
              </div>

              <Button 
                className="bg-quasar-primary hover:bg-blue-700"
                data-testid="button-edit-profile"
              >
                Редактировать профиль
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Profile Information Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="shadow-material-1">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <User className="mr-2 w-5 h-5 text-quasar-primary" />
                Личная информация
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Имя:</span>
                  <span className="font-medium" data-testid="text-first-name">
                    {profile?.firstName || 'Не указано'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Фамилия:</span>
                  <span className="font-medium" data-testid="text-last-name">
                    {profile?.lastName || 'Не указано'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Телефон:</span>
                  <span className="font-medium" data-testid="text-phone">
                    {profile?.phone || 'Не указан'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Дата рождения:</span>
                  <span className="font-medium" data-testid="text-birth-date">
                    {profile?.birthDate || 'Не указана'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="shadow-material-1">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Settings className="mr-2 w-5 h-5 text-quasar-secondary" />
                Настройки аккаунта
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2">
                  <div>
                    <span className="text-gray-700 font-medium">Уведомления по email</span>
                    <p className="text-sm text-gray-500">Получать уведомления на почту</p>
                  </div>
                  <Switch
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                    data-testid="switch-email-notifications"
                  />
                </div>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <span className="text-gray-700 font-medium">Двухфакторная аутентификация</span>
                    <p className="text-sm text-gray-500">Дополнительная защита аккаунта</p>
                  </div>
                  <Switch
                    checked={twoFactorAuth}
                    onCheckedChange={setTwoFactorAuth}
                    data-testid="switch-two-factor"
                  />
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <Button
                    variant="outline"
                    className="text-quasar-warning border-quasar-warning hover:bg-quasar-warning hover:text-white"
                    data-testid="button-change-password"
                  >
                    <Lock className="mr-2 w-4 h-4" />
                    Изменить пароль
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <History className="mr-2 w-5 h-5 text-quasar-info" />
              Последняя активность
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg"
                  data-testid={`activity-${activity.id}`}
                >
                  {getActivityIcon(activity.type)}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.description}</p>
                    <p className="text-xs text-gray-500">
                      {activity.ip && `IP: ${activity.ip} • `}{activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
