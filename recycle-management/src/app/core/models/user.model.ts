export enum UserRole {
  RESIDENT = 'resident',
  COLLECTOR = 'collector',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  name: string;
  phone: string;
  address: string;
  points: number;
  createdAt: Date;
  isActive: boolean;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  message: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: UserRole;
  name: string;
  phone: string;
  address: string;
}
