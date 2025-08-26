import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock, UserPlus, User } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { registerSchema, RegisterInput } from '@shared/schema';
import { authAPI } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  const registerMutation = useMutation({
    mutationFn: authAPI.register,
    onSuccess: () => {
      toast({
        title: 'Успешно!',
        description: 'Регистрация прошла успешно. Теперь вы можете войти в систему.',
      });
      setLocation('/login');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Ошибка регистрации';
      toast({
        title: 'Ошибка',
        description: message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: RegisterInput) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-quasar-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-material-2">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-quasar-secondary rounded-full flex items-center justify-center">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-medium text-gray-800">Регистрация</CardTitle>
          <CardDescription>Создайте новую учетную запись</CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                Имя
              </Label>
              <div className="relative">
                <Input
                  id="name"
                  type="text"
                  placeholder="Ваше имя"
                  className="pl-10 py-3 focus:ring-quasar-secondary focus:border-quasar-secondary"
                  data-testid="input-name"
                  {...form.register('name')}
                />
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
              {form.formState.errors.name && (
                <Alert variant="destructive">
                  <AlertDescription data-testid="error-name">
                    {form.formState.errors.name.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="example@domain.com"
                  className="pl-10 py-3 focus:ring-quasar-secondary focus:border-quasar-secondary"
                  data-testid="input-email"
                  {...form.register('email')}
                />
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              </div>
              {form.formState.errors.email && (
                <Alert variant="destructive">
                  <AlertDescription data-testid="error-email">
                    {form.formState.errors.email.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                Пароль
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="pl-10 pr-10 py-3 focus:ring-quasar-secondary focus:border-quasar-secondary"
                  data-testid="input-password"
                  {...form.register('password')}
                />
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  data-testid="button-toggle-password"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                Минимум 8 символов, включая цифры и буквы
              </p>
              {form.formState.errors.password && (
                <Alert variant="destructive">
                  <AlertDescription data-testid="error-password">
                    {form.formState.errors.password.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                Подтвердите пароль
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="pl-10 pr-10 py-3 focus:ring-quasar-secondary focus:border-quasar-secondary"
                  data-testid="input-confirm-password"
                  {...form.register('confirmPassword')}
                />
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  data-testid="button-toggle-confirm-password"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
              {form.formState.errors.confirmPassword && (
                <Alert variant="destructive">
                  <AlertDescription data-testid="error-confirm-password">
                    {form.formState.errors.confirmPassword.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="terms"
                checked={form.watch('terms')}
                onCheckedChange={(checked) => form.setValue('terms', checked as boolean)}
                data-testid="checkbox-terms"
              />
              <Label htmlFor="terms" className="text-sm text-gray-600 leading-5">
                Я согласен с{' '}
                <Link href="/terms">
                  <Button
                    variant="link"
                    className="px-0 h-auto text-quasar-secondary hover:underline"
                    data-testid="link-terms"
                  >
                    условиями использования
                  </Button>
                </Link>{' '}
                и{' '}
                <Link href="/privacy">
                  <Button
                    variant="link"
                    className="px-0 h-auto text-quasar-secondary hover:underline"
                    data-testid="link-privacy"
                  >
                    политикой конфиденциальности
                  </Button>
                </Link>
              </Label>
            </div>
            {form.formState.errors.terms && (
              <Alert variant="destructive">
                <AlertDescription data-testid="error-terms">
                  {form.formState.errors.terms.message}
                </AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              className="w-full bg-quasar-secondary hover:bg-teal-600 text-white py-3"
              disabled={registerMutation.isPending}
              data-testid="button-submit"
            >
              {registerMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Регистрируемся...
                </>
              ) : (
                'Зарегистрироваться'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Уже есть аккаунт?{' '}
              <Link href="/login">
                <Button
                  variant="link"
                  className="px-0 text-quasar-secondary hover:underline font-medium"
                  data-testid="link-login"
                >
                  Войти
                </Button>
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
