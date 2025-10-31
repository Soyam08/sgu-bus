import { createContext, useContext, useState, ReactNode } from 'react';

interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  year: string;
  password: string;
  city?: string;
  route?: string;
  bus?: string;
  seatNumber?: string;
  bookingStatus?: 'pending' | 'confirmed';
  paymentStatus?: 'pending' | 'paid' | 'verified';
}

interface Admin {
  email: string;
  password: string;
}

interface AuthContextType {
  currentUser: Student | null;
  isAdmin: boolean;
  login: (email: string, password: string) => boolean;
  adminLogin: (email: string, password: string) => boolean;
  signup: (student: Omit<Student, 'id'>) => boolean;
  logout: () => void;
  updateStudent: (updates: Partial<Student>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ADMIN_CREDENTIALS: Admin = {
  email: 'admin@sgu.com',
  password: 'admin123',
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<Student | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Get students from localStorage or use default
  const getStudents = (): Student[] => {
    const stored = localStorage.getItem('students');
    return stored ? JSON.parse(stored) : [];
  };

  const saveStudents = (students: Student[]) => {
    localStorage.setItem('students', JSON.stringify(students));
  };

  const signup = (studentData: Omit<Student, 'id'>): boolean => {
    const students = getStudents();
    
    // Check if email already exists
    if (students.some(s => s.email === studentData.email)) {
      return false;
    }

    const newStudent: Student = {
      ...studentData,
      id: Date.now().toString(),
      bookingStatus: 'pending',
      paymentStatus: 'pending',
    };

    students.push(newStudent);
    saveStudents(students);
    setCurrentUser(newStudent);
    return true;
  };

  const login = (email: string, password: string): boolean => {
    const students = getStudents();
    const student = students.find(s => s.email === email && s.password === password);
    
    if (student) {
      setCurrentUser(student);
      setIsAdmin(false);
      return true;
    }
    return false;
  };

  const adminLogin = (email: string, password: string): boolean => {
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      setIsAdmin(true);
      setCurrentUser(null);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAdmin(false);
  };

  const updateStudent = (updates: Partial<Student>) => {
    if (!currentUser) return;

    const students = getStudents();
    const updatedStudents = students.map(s => 
      s.id === currentUser.id ? { ...s, ...updates } : s
    );
    
    saveStudents(updatedStudents);
    setCurrentUser({ ...currentUser, ...updates });
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      isAdmin,
      login,
      adminLogin,
      signup,
      logout,
      updateStudent,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
