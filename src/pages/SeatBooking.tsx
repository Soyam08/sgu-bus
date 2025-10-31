import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { CheckCircle2 } from 'lucide-react';

const SeatBooking = () => {
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const { currentUser, updateStudent } = useAuth();
  const { buses, updateBusSeats } = useData();
  const navigate = useNavigate();

  if (!currentUser?.bus) {
    navigate('/student/bus-selection');
    return null;
  }

  const bus = buses.find(b => b.busNumber === currentUser.bus);
  const totalSeats = bus?.totalSeats || 40;
  const availableSeats = bus?.availableSeats || 0;

  // Generate seat layout
  const seats = Array.from({ length: totalSeats }, (_, i) => i + 1);
  const bookedSeatsCount = totalSeats - availableSeats;
  const bookedSeats = seats.slice(0, bookedSeatsCount);

  const isSeatBooked = (seatNum: number) => bookedSeats.includes(seatNum);

  const handleSeatSelect = (seatNum: number) => {
    if (isSeatBooked(seatNum)) return;
    setSelectedSeat(seatNum);
  };

  const handleConfirmBooking = () => {
    if (!selectedSeat) {
      toast.error('Please select a seat');
      return;
    }

    updateStudent({
      seatNumber: selectedSeat.toString(),
      bookingStatus: 'confirmed',
    });

    if (bus) {
      updateBusSeats(bus.id, 1);
    }

    toast.success('Seat booked successfully!');
    navigate('/student/payment');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Select Your Seat</h1>
          <p className="text-muted-foreground">Bus: {currentUser.bus}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-success"></div>
                <span className="text-sm">Available</span>
              </div>
              <p className="text-2xl font-bold">{availableSeats}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-muted"></div>
                <span className="text-sm">Booked</span>
              </div>
              <p className="text-2xl font-bold">{bookedSeatsCount}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-primary"></div>
                <span className="text-sm">Selected</span>
              </div>
              <p className="text-2xl font-bold">{selectedSeat || '-'}</p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Seat Layout</CardTitle>
            <CardDescription>Click on a seat to select it</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 p-8 rounded-lg">
              <div className="mb-6 text-center">
                <div className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-t-full font-semibold">
                  Driver
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4 max-w-md mx-auto">
                {seats.map(seatNum => (
                  <button
                    key={seatNum}
                    onClick={() => handleSeatSelect(seatNum)}
                    disabled={isSeatBooked(seatNum)}
                    className={`
                      aspect-square rounded-lg font-semibold transition-all
                      ${isSeatBooked(seatNum)
                        ? 'bg-muted cursor-not-allowed opacity-50'
                        : selectedSeat === seatNum
                        ? 'bg-primary text-primary-foreground scale-105 shadow-lg'
                        : 'bg-success text-success-foreground hover:scale-105 hover:shadow-md'
                      }
                    `}
                  >
                    {seatNum}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            onClick={handleConfirmBooking}
            disabled={!selectedSeat}
            size="lg"
            className="min-w-[200px]"
          >
            <CheckCircle2 className="h-5 w-5 mr-2" />
            Confirm Booking
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SeatBooking;
