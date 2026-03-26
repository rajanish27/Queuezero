import { Bell, Settings, Link } from 'lucide-react';
import { useLocation, Link as RouterLink } from 'react-router-dom';

export const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="flex items-center justify-between px-8 py-3 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-12">
          <RouterLink to="/" className="text-2xl font-bold text-primary font-headline tracking-tight">QueueZero</RouterLink>
          <div className="hidden lg:flex items-center gap-8">
            <RouterLink 
              to="/dashboard" 
              className={`text-sm font-semibold py-1 px-1 transition-all ${location.pathname === '/dashboard' ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'}`}
            >
              Dashboard
            </RouterLink>
            <RouterLink 
              to="/book" 
              className={`text-sm font-semibold py-1 px-1 transition-all ${location.pathname === '/book' ? 'text-primary border-b-2 border-primary' : 'text-slate-500 hover:text-primary'}`}
            >
              Book Appointment
            </RouterLink>
            <RouterLink to="#" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">Schedules</RouterLink>
            <RouterLink to="#" className="text-sm font-medium text-slate-500 hover:text-primary transition-colors">Patients</RouterLink>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <button className="p-2 text-slate-400 hover:text-primary transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <RouterLink to="/dashboard" className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-slate-200 cursor-pointer hover:ring-2 hover:ring-primary/20 transition-all">
            <img src="https://i.pravatar.cc/150?u=me" alt="Profile" referrerPolicy="no-referrer" />
          </RouterLink>
        </div>
      </div>
    </nav>
  );
};
