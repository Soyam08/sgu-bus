import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { MapPin, Route, Bus, Clock, Users } from 'lucide-react';

const BusSelection = () => {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedBus, setSelectedBus] = useState('');
  const { currentUser, updateStudent } = useAuth();
  const { cities, getRoutesByCity, getBusesByRoute } = useData();
  const navigate = useNavigate();

  const routes = selectedCity ? getRoutesByCity(selectedCity) : [];
  const buses = selectedRoute ? getBusesByRoute(selectedRoute) : [];

  const handleProceed = () => {
    if (!selectedCity || !selectedRoute || !selectedBus) {
      toast.error('Please select city, route, and bus');
      return;
    }

    const cityName = cities.find(c => c.id === selectedCity)?.name;
    const routeName = routes.find(r => r.id === selectedRoute)?.name;
    const bus = buses.find(b => b.id === selectedBus);

    if (!bus || bus.availableSeats === 0) {
      toast.error('Selected bus is fully booked');
      return;
    }

    updateStudent({
      city: cityName,
      route: routeName,
      bus: bus.busNumber,
    });

    navigate('/student/booking');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Select Your Bus Route</h1>
          <p className="text-muted-foreground">Choose your city, route, and preferred bus</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Step 1: Select City
            </CardTitle>
            <CardDescription>Choose your pickup city</CardDescription>
          </CardHeader>
          <CardContent>
            <Select onValueChange={setSelectedCity} value={selectedCity}>
              <SelectTrigger>
                <SelectValue placeholder="Select a city" />
              </SelectTrigger>
              <SelectContent>
                {cities.map(city => (
                  <SelectItem key={city.id} value={city.id}>
                    {city.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {selectedCity && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Route className="h-5 w-5 text-primary" />
                Step 2: Select Route
              </CardTitle>
              <CardDescription>Choose your preferred route</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {routes.map(route => (
                <div
                  key={route.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedRoute === route.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedRoute(route.id)}
                >
                  <h3 className="font-semibold mb-1">{route.name}</h3>
                  <p className="text-sm text-muted-foreground">{route.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {selectedRoute && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bus className="h-5 w-5 text-primary" />
                Step 3: Select Bus
              </CardTitle>
              <CardDescription>Choose your bus timing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {buses.map(bus => (
                <div
                  key={bus.id}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedBus === bus.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedBus(bus.id)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold mb-1">{bus.busNumber}</h3>
                      <div className="flex gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {bus.departureTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {bus.availableSeats} seats available
                        </span>
                      </div>
                    </div>
                    {bus.availableSeats === 0 && (
                      <span className="text-destructive text-sm font-medium">Full</span>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="flex justify-end">
          <Button
            onClick={handleProceed}
            disabled={!selectedBus}
            size="lg"
            className="min-w-[200px]"
          >
            Proceed to Booking
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BusSelection;
