import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, LoginInput } from '@shared/schema';
import { authAPI } from '@/lib/api';
import { useAuthStore } from '@/lib/auth-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [, setLocation] = useLocation();
  const { login } = useAuthStore();
  const { toast } = useToast();

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      remember: false,
    },
  });

  const loginMutation = useMutation({
    mutationFn: authAPI.login,
    onSuccess: (data) => {
      login(data.user, data.access_token, data.refresh_token);
      toast({
        title: 'Успешно!',
        description: 'Вы успешно вошли в систему.',
      });
      setLocation('/dashboard');
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Ошибка входа в систему';
      toast({
        title: 'Ошибка',
        description: message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: LoginInput) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-quasar-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-material-2">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-quasar-primary rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl font-medium text-gray-800">Авторизация</CardTitle>
          <CardDescription>Войдите в свою учетную запись</CardDescription>
        </CardHeader>
        
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="example@domain.com"
                  className="pl-10 py-3 focus:ring-quasar-primary focus:border-quasar-primary"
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
                  className="pl-10 pr-10 py-3 focus:ring-quasar-primary focus:border-quasar-primary"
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
              {form.formState.errors.password && (
                <Alert variant="destructive">
                  <AlertDescription data-testid="error-password">
                    {form.formState.errors.password.message}
                  </AlertDescription>
                </Alert>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={form.watch('remember')}
                  onCheckedChange={(checked) => form.setValue('remember', checked as boolean)}
                  data-testid="checkbox-remember"
                />
                <Label htmlFor="remember" className="text-sm text-gray-600">
                  Запомнить меня
                </Label>
              </div>
              <Link href="/forgot-password">
                <Button
                  variant="link"
                  className="px-0 text-quasar-primary hover:underline"
                  data-testid="link-forgot-password"
                >
                  Забыли пароль?
                </Button>
              </Link>
            </div>

            <Button
              type="submit"
              className="w-full bg-quasar-primary hover:bg-blue-700 text-white py-3"
              disabled={loginMutation.isPending}
              data-testid="button-submit"
            >
              {loginMutation.isPending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Входим...
                </>
              ) : (
                'Войти'
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Нет аккаунта?{' '}
              <Link href="/register">
                <Button
                  variant="link"
                  className="px-0 text-quasar-primary hover:underline font-medium"
                  data-testid="link-register"
                >
                  Зарегистрироваться
                </Button>
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
