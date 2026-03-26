import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-surface">
      <main className="pt-32 px-8 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary-container text-primary rounded-full text-[10px] font-bold tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Next-Gen Medical Access
          </div>
          <h1 className="text-6xl lg:text-8xl font-extrabold text-on-surface tracking-tight leading-[1.1]">
            Skip the Queue. <br /> <span className="text-primary">Book in Seconds.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Experience the clinical sanctuary. Our smart hospital booking engine reduces wait times to near zero while you manage your health journey digitally.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button onClick={() => navigate('/book')} className="px-10 py-5 bg-primary text-white font-bold rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all active:scale-95">
              Book Your Appointment
            </button>
            <button onClick={() => navigate('/dashboard')} className="px-10 py-5 bg-white text-primary font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all">
              My Dashboard
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};
