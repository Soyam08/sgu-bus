import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface City {
  id: string;
  name: string;
}

interface Route {
  id: string;
  cityId: string;
  name: string;
  description: string;
}

interface Bus {
  id: string;
  routeId: string;
  busNumber: string;
  totalSeats: number;
  availableSeats: number;
  departureTime: string;
}

interface DataContextType {
  cities: City[];
  routes: Route[];
  buses: Bus[];
  getRoutesByCity: (cityId: string) => Route[];
  getBusesByRoute: (routeId: string) => Bus[];
  updateBusSeats: (busId: string, seatsBooked: number) => void;
  getAllStudents: () => any[];
  updateStudentPayment: (studentId: string, status: 'verified') => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const CITIES: City[] = [
  { id: '1', name: 'Gurugram' },
  { id: '2', name: 'Delhi' },
  { id: '3', name: 'Faridabad' },
  { id: '4', name: 'Noida' },
];

const ROUTES: Route[] = [
  { id: 'r1', cityId: '1', name: 'Sector 14 - SGU Campus', description: 'Via DLF Phase 1, Golf Course Road' },
  { id: 'r2', cityId: '1', name: 'MG Road - SGU Campus', description: 'Via Sohna Road' },
  { id: 'r3', cityId: '2', name: 'Connaught Place - SGU Campus', description: 'Via NH-48, Rajokri' },
  { id: 'r4', cityId: '2', name: 'Dwarka - SGU Campus', description: 'Via NH-48' },
  { id: 'r5', cityId: '3', name: 'NIT Faridabad - SGU Campus', description: 'Via Faridabad-Gurgaon Road' },
  { id: 'r6', cityId: '4', name: 'Sector 18 - SGU Campus', description: 'Via DND Flyway, NH-48' },
];

const INITIAL_BUSES: Bus[] = [
  { id: 'b1', routeId: 'r1', busNumber: 'SGU-HR-01', totalSeats: 40, availableSeats: 40, departureTime: '07:00 AM' },
  { id: 'b2', routeId: 'r1', busNumber: 'SGU-HR-02', totalSeats: 40, availableSeats: 40, departureTime: '08:00 AM' },
  { id: 'b3', routeId: 'r2', busNumber: 'SGU-HR-03', totalSeats: 35, availableSeats: 35, departureTime: '07:15 AM' },
  { id: 'b4', routeId: 'r3', busNumber: 'SGU-DL-01', totalSeats: 45, availableSeats: 45, departureTime: '06:30 AM' },
  { id: 'b5', routeId: 'r3', busNumber: 'SGU-DL-02', totalSeats: 45, availableSeats: 45, departureTime: '07:30 AM' },
  { id: 'b6', routeId: 'r4', busNumber: 'SGU-DL-03', totalSeats: 40, availableSeats: 40, departureTime: '06:45 AM' },
  { id: 'b7', routeId: 'r5', busNumber: 'SGU-FD-01', totalSeats: 30, availableSeats: 30, departureTime: '07:00 AM' },
  { id: 'b8', routeId: 'r6', busNumber: 'SGU-ND-01', totalSeats: 40, availableSeats: 40, departureTime: '06:30 AM' },
];

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [buses, setBuses] = useState<Bus[]>(() => {
    const stored = localStorage.getItem('buses');
    return stored ? JSON.parse(stored) : INITIAL_BUSES;
  });

  useEffect(() => {
    localStorage.setItem('buses', JSON.stringify(buses));
  }, [buses]);

  const getRoutesByCity = (cityId: string): Route[] => {
    return ROUTES.filter(route => route.cityId === cityId);
  };

  const getBusesByRoute = (routeId: string): Bus[] => {
    return buses.filter(bus => bus.routeId === routeId);
  };

  const updateBusSeats = (busId: string, seatsBooked: number) => {
    setBuses(prevBuses =>
      prevBuses.map(bus =>
        bus.id === busId
          ? { ...bus, availableSeats: bus.availableSeats - seatsBooked }
          : bus
      )
    );
  };

  const getAllStudents = () => {
    const stored = localStorage.getItem('students');
    return stored ? JSON.parse(stored) : [];
  };

  const updateStudentPayment = (studentId: string, status: 'verified') => {
    const students = getAllStudents();
    const updatedStudents = students.map((s: any) =>
      s.id === studentId ? { ...s, paymentStatus: status } : s
    );
    localStorage.setItem('students', JSON.stringify(updatedStudents));
  };

  return (
    <DataContext.Provider
      value={{
        cities: CITIES,
        routes: ROUTES,
        buses,
        getRoutesByCity,
        getBusesByRoute,
        updateBusSeats,
        getAllStudents,
        updateStudentPayment,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
