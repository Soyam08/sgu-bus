const Footer = () => {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SGU Campus Buses Management System. All rights reserved.</p>
          <p className="text-sm mt-2">Shri Guru Gobind Singhji Institute of Engineering and Technology</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
