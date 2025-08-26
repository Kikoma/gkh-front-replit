import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Plus, Building, Edit, Trash2, Eye } from 'lucide-react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';

interface House {
  id: number;
  address: string;
  floors: number;
  apartments: number;
  year: number;
  type: string;
}

export default function HousesPage() {
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('cards');

  const { data: houses, isLoading } = useQuery({
    queryKey: ['/directories/houses'],
    queryFn: async () => {
      const response = await api.get('/directories/houses');
      return response.data as House[];
    },
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Панельный':
        return 'bg-quasar-info bg-opacity-10 text-quasar-info border-quasar-info';
      case 'Кирпичный':
        return 'bg-quasar-secondary bg-opacity-10 text-quasar-secondary border-quasar-secondary';
      case 'Монолитный':
        return 'bg-quasar-positive bg-opacity-10 text-quasar-positive border-quasar-positive';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-300';
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-gray-800" data-testid="page-title">
            Справочник: Дома
          </h1>
          <p className="text-gray-600 mt-2">
            Управление домами в системе
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'cards' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('cards')}
              data-testid="view-cards"
            >
              Карточки
            </Button>
            <Button
              variant={viewMode === 'table' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('table')}
              data-testid="view-table"
            >
              Таблица
            </Button>
          </div>
          <Button className="bg-quasar-primary hover:bg-blue-700" data-testid="button-add-house">
            <Plus className="mr-2 h-4 w-4" />
            Добавить дом
          </Button>
        </div>
      </div>

      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {houses?.map((house) => (
            <Card key={house.id} className="shadow-material-1 hover:shadow-material-2 transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <Building className="h-5 w-5 text-quasar-primary" />
                    <CardTitle className="text-lg" data-testid={`house-title-${house.id}`}>
                      {house.address}
                    </CardTitle>
                  </div>
                  <Badge variant="outline" className={getTypeColor(house.type)}>
                    {house.type}
                  </Badge>
                </div>
                <CardDescription>
                  Год постройки: {house.year}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Этажей:</span>
                      <div className="font-medium" data-testid={`house-floors-${house.id}`}>
                        {house.floors}
                      </div>
                    </div>
                    <div>
                      <span className="text-gray-600">Квартир:</span>
                      <div className="font-medium" data-testid={`house-apartments-${house.id}`}>
                        {house.apartments}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-3 border-t border-gray-100">
                    <Button size="sm" variant="outline" data-testid={`button-view-${house.id}`}>
                      <Eye className="h-4 w-4 mr-1" />
                      Просмотр
                    </Button>
                    <Button size="sm" variant="outline" data-testid={`button-edit-${house.id}`}>
                      <Edit className="h-4 w-4 mr-1" />
                      Изменить
                    </Button>
                    <Button size="sm" variant="outline" className="text-quasar-negative hover:bg-quasar-negative hover:text-white" data-testid={`button-delete-${house.id}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="shadow-material-1">
          <CardHeader>
            <CardTitle>Список домов</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Адрес</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead>Этажей</TableHead>
                  <TableHead>Квартир</TableHead>
                  <TableHead>Год постройки</TableHead>
                  <TableHead>Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {houses?.map((house) => (
                  <TableRow key={house.id}>
                    <TableCell className="font-medium" data-testid={`table-address-${house.id}`}>
                      {house.address}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getTypeColor(house.type)}>
                        {house.type}
                      </Badge>
                    </TableCell>
                    <TableCell data-testid={`table-floors-${house.id}`}>
                      {house.floors}
                    </TableCell>
                    <TableCell data-testid={`table-apartments-${house.id}`}>
                      {house.apartments}
                    </TableCell>
                    <TableCell data-testid={`table-year-${house.id}`}>
                      {house.year}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline" data-testid={`table-view-${house.id}`}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`table-edit-${house.id}`}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="text-quasar-negative hover:bg-quasar-negative hover:text-white" data-testid={`table-delete-${house.id}`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}