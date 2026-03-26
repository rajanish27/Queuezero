import { CheckCircle2, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const DownloadSuccessPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/dashboard');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center space-y-8">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 bg-primary text-white rounded-[2rem] flex items-center justify-center mx-auto shadow-2xl shadow-primary/30"
        >
          <CheckCircle2 className="w-12 h-12" />
        </motion.div>
        
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tight">Token Downloaded Successfully</h1>
          <p className="text-on-surface-variant leading-relaxed">
            Your medical token is now saved to your device. You can use this for secure clinical verification.
          </p>
        </div>

        <button 
          onClick={() => navigate('/dashboard')}
          className="px-8 py-3 bg-secondary-container text-primary font-bold rounded-full flex items-center gap-3 mx-auto hover:bg-secondary-container/80 transition-all"
        >
          <RefreshCw className="w-4 h-4 animate-spin-slow" /> Redirecting to your Dashboard...
        </button>
      </div>
    </div>
  );
};
