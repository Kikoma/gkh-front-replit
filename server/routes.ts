import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { loginSchema, registerSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Авторизация
  app.post('/api/auth/login', async (req, res) => {
    try {
      const data = loginSchema.parse(req.body);
      
      // Заглушка для авторизации admin@admin.ru с паролем 123
      if (data.email === 'admin@admin.ru' && data.password === '123') {
        const mockUser = {
          id: 1,
          name: 'Администратор',
          email: 'admin@admin.ru',
          firstName: 'Администратор',
          lastName: 'Системы',
          isVerified: true,
          createdAt: new Date().toISOString(),
        };
        
        const mockToken = 'mock-jwt-token-' + Date.now();
        
        res.json({
          user: mockUser,
          access_token: mockToken,
          refresh_token: 'mock-refresh-token',
        });
      } else {
        res.status(401).json({ message: 'Неверный email или пароль' });
      }
    } catch (error) {
      res.status(400).json({ message: 'Ошибка валидации данных' });
    }
  });

  app.post('/api/auth/register', async (req, res) => {
    try {
      const data = registerSchema.parse(req.body);
      const mockUser = {
        id: 2,
        name: data.name,
        email: data.email,
        isVerified: false,
        createdAt: new Date().toISOString(),
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      res.json({
        user: mockUser,
        access_token: mockToken,
        refresh_token: 'mock-refresh-token',
      });
    } catch (error) {
      res.status(400).json({ message: 'Registration failed' });
    }
  });

  app.post('/api/auth/logout', (req, res) => {
    res.json({ message: 'Logged out successfully' });
  });

  app.get('/api/auth/profile', (req, res) => {
    const mockUser = {
      id: 1,
      name: 'Администратор',
      email: 'admin@admin.ru',
      firstName: 'Администратор',
      lastName: 'Системы',
      phone: '+7 (999) 123-45-67',
      birthDate: '1990-01-01',
      avatar: undefined,
      isVerified: true,
      createdAt: '2024-01-01T00:00:00.000Z',
    };
    
    res.json(mockUser);
  });

  app.patch('/api/auth/profile', (req, res) => {
    const updatedUser = {
      id: 1,
      name: 'Администратор',
      email: 'admin@admin.ru',
      firstName: req.body.firstName || 'Администратор',
      lastName: req.body.lastName || 'Системы',
      phone: req.body.phone || '+7 (999) 123-45-67',
      birthDate: req.body.birthDate || '1990-01-01',
      avatar: req.body.avatar,
      isVerified: true,
      createdAt: '2024-01-01T00:00:00.000Z',
      ...req.body,
    };
    
    res.json(updatedUser);
  });

  // API для справочников
  app.get('/api/directories/houses', (req, res) => {
    const mockHouses = [
      {
        id: 1,
        address: 'ул. Ленина, д. 1',
        floors: 5,
        apartments: 60,
        year: 1985,
        type: 'Панельный',
      },
      {
        id: 2,
        address: 'ул. Пушкина, д. 15',
        floors: 9,
        apartments: 108,
        year: 1992,
        type: 'Кирпичный',
      },
      {
        id: 3,
        address: 'пр. Мира, д. 33',
        floors: 12,
        apartments: 144,
        year: 2005,
        type: 'Монолитный',
      },
    ];
    
    res.json(mockHouses);
  });

  app.post('/api/directories/houses', (req, res) => {
    const newHouse = {
      id: Date.now(),
      ...req.body,
    };
    
    res.json(newHouse);
  });

  const httpServer = createServer(app);

  return httpServer;
}
