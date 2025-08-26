import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Building, Users, FileText, Activity } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      title: 'Общее количество домов',
      value: '3',
      description: 'Дома в системе',
      icon: Building,
      color: 'text-quasar-primary',
    },
    {
      title: 'Жильцы',
      value: '312',
      description: 'Активных жильцов',
      icon: Users,
      color: 'text-quasar-secondary',
    },
    {
      title: 'Справочники',
      value: '1',
      description: 'Активных справочников',
      icon: FileText,
      color: 'text-quasar-info',
    },
    {
      title: 'Активность',
      value: '24/7',
      description: 'Система работает',
      icon: Activity,
      color: 'text-quasar-positive',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-gray-800" data-testid="page-title">
          Панель управления
        </h1>
        <p className="text-gray-600 mt-2">
          Добро пожаловать в систему управления
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="shadow-material-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid={`stat-${index}`}>
                {stat.value}
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle>Последние обновления</CardTitle>
            <CardDescription>Недавние изменения в системе</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-quasar-positive rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Добавлен новый дом</p>
                  <p className="text-xs text-gray-500">пр. Мира, д. 33 - 2 часа назад</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-quasar-info rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Обновлена информация</p>
                  <p className="text-xs text-gray-500">ул. Пушкина, д. 15 - 1 день назад</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-quasar-secondary rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium">Система обновлена</p>
                  <p className="text-xs text-gray-500">Версия 1.0.1 - 3 дня назад</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle>Быстрые действия</CardTitle>
            <CardDescription>Часто используемые функции</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <button 
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-quasar-primary hover:bg-opacity-5 hover:border-quasar-primary transition-colors"
                data-testid="action-add-house"
              >
                <div className="flex items-center space-x-3">
                  <Building className="h-5 w-5 text-quasar-primary" />
                  <span className="font-medium">Добавить новый дом</span>
                </div>
              </button>
              <button 
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-quasar-secondary hover:bg-opacity-5 hover:border-quasar-secondary transition-colors"
                data-testid="action-view-directories"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-quasar-secondary" />
                  <span className="font-medium">Просмотр справочников</span>
                </div>
              </button>
              <button 
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-quasar-info hover:bg-opacity-5 hover:border-quasar-info transition-colors"
                data-testid="action-reports"
              >
                <div className="flex items-center space-x-3">
                  <Activity className="h-5 w-5 text-quasar-info" />
                  <span className="font-medium">Генерация отчетов</span>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}