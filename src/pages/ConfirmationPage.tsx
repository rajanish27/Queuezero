import { 
  Calendar, CheckCircle2, Stethoscope, MapPin, Download, Clock, Info 
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export const ConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { name, service, date, time } = location.state || { name: 'Rahul Sharma', service: 'Full Body Scan', date: 'Mar 27 2026', time: '10:30 AM' };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-24 pb-12 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-16 h-16 bg-tertiary/10 text-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-extrabold text-on-surface mb-2">Booking Confirmed!</h1>
        <p className="text-on-surface-variant mb-12">Your clinical appointment is secured and synchronized.</p>

        <div className="grid md:grid-cols-[1fr_300px] gap-6 text-left">
          <div className="bg-white rounded-[2rem] p-10 shadow-sm space-y-8">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Patient Name</div>
                <h2 className="text-2xl font-bold">{name}</h2>
              </div>
              <div className="text-right">
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Token ID</div>
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">#QZ-4821</span>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Service Type</div>
                  <div className="text-sm font-bold">{service}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Facility</div>
                  <div className="text-sm font-bold">City Medical Center</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button 
                onClick={() => navigate('/download')}
                className="flex-1 py-3 border-2 border-primary text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-primary/5 transition-all"
              >
                <Download className="w-4 h-4" /> Download Token
              </button>
              <button 
                onClick={() => navigate('/book')}
                className="flex-1 py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all"
              >
                Book Another
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-primary text-white rounded-[2rem] p-8 shadow-lg">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-5 h-5" />
                <h3 className="font-bold">Schedule</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-bold text-blue-100 uppercase tracking-wider">Date</div>
                  <div className="text-lg font-bold">{date}</div>
                  <div className="text-xs text-blue-100/70">Thursday</div>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-blue-100 uppercase tracking-wider">Time Slot</div>
                  <div className="text-lg font-bold">{time}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm space-y-6">
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Payment Status</div>
                <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded-full flex items-center gap-1.5 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary"></span> CONFIRMED
                </span>
              </div>
              <div>
                <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-2">Arrival Status</div>
                <div className="bg-secondary-container/30 p-3 rounded-xl flex items-center gap-3">
                  <Clock className="w-4 h-4 text-secondary" />
                  <div>
                    <div className="text-[10px] font-bold text-secondary uppercase">Confirmed Arrival</div>
                    <div className="text-[10px] font-bold text-secondary/60">PENDING</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white/50 border border-slate-200 p-4 rounded-2xl flex items-center gap-4 text-left">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Info className="w-4 h-4" />
          </div>
          <p className="text-xs text-on-surface-variant">
            <span className="font-bold text-on-surface">Reminder:</span> You will receive a reminder notification 1 hour before your appointment via SMS and Email.
          </p>
        </div>
      </div>
    </div>
  );
};
