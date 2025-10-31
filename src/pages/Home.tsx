import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Bus, Users, Shield, CheckCircle } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-8rem)]">
      {/* Hero Section */}
      <section className="bg-gradient-hero text-primary-foreground py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            SGU Campus Buses Management System
          </h1>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Book your campus bus seat easily and manage your transportation for the academic year
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/student/signup">
              <Button size="lg" variant="secondary" className="font-semibold">
                Get Started
              </Button>
            </Link>
            <Link to="/student/login">
              <Button size="lg" variant="outline" className="bg-white/10 text-primary-foreground border-primary-foreground/20 hover:bg-white/20">
                Student Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Simple and efficient bus booking process for students
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Register</CardTitle>
                <CardDescription>
                  Create your student account with basic details
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Bus className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Select Route</CardTitle>
                <CardDescription>
                  Choose your city, route, and preferred bus timing
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Book & Pay</CardTitle>
                <CardDescription>
                  Select your seat and complete the payment process
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Admin Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Administration Panel</CardTitle>
              <CardDescription>
                Manage student records, verify payments, and send receipts
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Link to="/admin/login">
                <Button size="lg">
                  Access Admin Panel
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Available Routes</h2>
            <p className="text-muted-foreground mb-8">
              We provide bus services from multiple cities including Gurugram, Delhi, Faridabad, and Noida
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <p className="font-semibold mb-2">Multiple Routes</p>
                  <p className="text-sm text-muted-foreground">Choose from various pickup points in your city</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <p className="font-semibold mb-2">Flexible Timings</p>
                  <p className="text-sm text-muted-foreground">Morning buses available from 6:30 AM to 8:00 AM</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <p className="font-semibold mb-2">Comfortable Seats</p>
                  <p className="text-sm text-muted-foreground">Modern buses with 30-45 seats capacity</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <p className="font-semibold mb-2">Annual Pass</p>
                  <p className="text-sm text-muted-foreground">One-time payment for the entire academic year</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
