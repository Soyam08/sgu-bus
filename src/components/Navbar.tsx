import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Bus, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { currentUser, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-gradient-primary shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 text-primary-foreground">
            <Bus className="h-8 w-8" />
            <span className="text-xl font-bold">SGU Campus Buses</span>
          </Link>

          <div className="flex items-center gap-4">
            {currentUser && (
              <>
                <Link to="/student/dashboard">
                  <Button variant="ghost" className="text-primary-foreground hover:bg-white/10">
                    <User className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                </Link>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="text-primary-foreground hover:bg-white/10"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            )}

            {isAdmin && (
              <Button
                onClick={handleLogout}
                variant="ghost"
                className="text-primary-foreground hover:bg-white/10"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Admin Logout
              </Button>
            )}

            {!currentUser && !isAdmin && (
              <>
                <Link to="/student/login">
                  <Button variant="ghost" className="text-primary-foreground hover:bg-white/10">
                    Student Login
                  </Button>
                </Link>
                <Link to="/admin/login">
                  <Button variant="ghost" className="text-primary-foreground hover:bg-white/10">
                    Admin Login
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
