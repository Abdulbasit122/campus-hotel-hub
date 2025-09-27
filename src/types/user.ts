export enum UserRole {
  STUDENT = 'student',
  ADMIN = 'admin'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  rollNumber?: string; // For students
  roomNumber?: string; // For students
  department?: string;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  capacity: number;
  occupied: number;
  students: string[];
  facilities: string[];
  status: 'available' | 'occupied' | 'maintenance';
}

export interface MessMenu {
  id: string;
  date: string;
  day: string;
  breakfast: string[];
  lunch: string[];
  dinner: string[];
}

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  type: 'room' | 'mess' | 'facilities' | 'other';
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'resolved';
  createdAt: string;
  resolvedAt?: string;
}

export interface Fee {
  id: string;
  studentId: string;
  studentName: string;
  rollNumber: string;
  roomFee: number;
  messFee: number;
  totalAmount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  paidAt?: string;
}