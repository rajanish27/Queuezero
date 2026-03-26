import { 
  Calendar, BarChart3, Stethoscope, Eye, Activity, Heart, Info, Zap, ArrowRight 
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const BookingDashboard = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState('Full Body Scan');
  const [selectedDate, setSelectedDate] = useState('Today, 24 Oct');
  const [selectedTime, setSelectedTime] = useState('09:00 AM');
  const [patientName, setPatientName] = useState('');
  const [patientEmail, setPatientEmail] = useState('');

  const services = [
    { id: 'general', name: 'General Checkup', desc: 'Routine wellness exam', icon: Stethoscope },
    { id: 'scan', name: 'Full Body Scan', desc: 'Advanced diagnostics', icon: Activity },
    { id: 'dental', name: 'Dental', desc: 'Oral health & hygiene', icon: Info },
    { id: 'eye', name: 'Eye Checkup', desc: 'Vision & optical care', icon: Eye },
    { id: 'neuro', name: 'Neurology', desc: 'Cognitive & nerve health', icon: BarChart3 },
    { id: 'cardio', name: 'Cardiology', desc: 'Heart & vascular wellness', icon: Heart },
  ];

  const dates = ['Today, 24 Oct', 'Tomorrow, 25 Oct', 'Friday, 26 Oct'];
  const times = ['09:00 AM', '10:30 AM', '11:00 AM', '01:30 PM', '02:00 PM', '03:30 PM'];

  const handleGenerateToken = () => {
    navigate('/confirmation', { state: { name: patientName || 'Rahul Sharma', service: selectedService, date: selectedDate, time: selectedTime } });
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-24 pb-12 px-8">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1fr_380px] gap-10">
        
        {/* Main Content */}
        <div className="space-y-12">
          <header>
            <h1 className="text-5xl font-extrabold text-on-surface mb-3 tracking-tight">What do you need today?</h1>
            <p className="text-on-surface-variant text-lg">Experience clinical precision with a touch of serenity. Select your service to begin your journey.</p>
          </header>

          {/* Step 1: Select Service */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">1. Select Service</h2>
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Step 01/03</span>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {services.map(service => (
                <button 
                  key={service.id}
                  onClick={() => setSelectedService(service.name)}
                  className={`p-6 rounded-2xl text-left transition-all border-2 ${selectedService === service.name ? 'border-primary bg-white shadow-lg' : 'border-transparent bg-white hover:border-primary/20'}`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${selectedService === service.name ? 'text-primary' : 'text-primary/60'}`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-sm mb-1">{service.name}</h3>
                  <p className="text-[11px] text-on-surface-variant">{service.desc}</p>
                </button>
              ))}
            </div>
          </section>

          {/* Step 2: Choose Time */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">2. Choose Time</h2>
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Step 02/03</span>
            </div>
            <div className="space-y-6">
              <div className="flex gap-3">
                {dates.map(date => (
                  <button 
                    key={date}
                    onClick={() => setSelectedDate(date)}
                    className={`px-6 py-2.5 rounded-full text-xs font-bold transition-all ${selectedDate === date ? 'bg-primary text-white shadow-md' : 'bg-slate-200/60 text-on-surface-variant hover:bg-slate-200'}`}
                  >
                    {date}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                {times.map(time => (
                  <button 
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 rounded-xl border-2 text-xs font-bold transition-all ${selectedTime === time ? 'border-primary text-primary bg-white' : 'border-slate-200 text-on-surface-variant bg-white hover:border-primary/20'}`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Step 3: Patient Details */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">3. Patient Details</h2>
              <span className="text-[10px] font-bold text-primary tracking-widest uppercase">Step 03/03</span>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Full Legal Name</label>
                <input 
                  type="text" 
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full bg-transparent border-b border-slate-300 py-3 focus:border-primary outline-none transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Email Address</label>
                <input 
                  type="email" 
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  placeholder="e.g. rahul@example.com"
                  className="w-full bg-transparent border-b border-slate-300 py-3 focus:border-primary outline-none transition-all font-medium"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-[0_10px_40px_-10px_rgba(76,97,113,0.08)]">
            <h2 className="text-xl font-bold mb-8">Booking Summary</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-primary">
                  <BarChart3 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Selected Service</div>
                  <div className="text-sm font-bold">{selectedService}</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center text-primary">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Schedule</div>
                  <div className="text-sm font-bold">{selectedDate} • {selectedTime}</div>
                </div>
              </div>
            </div>

            <div className="bg-tertiary-container/10 p-4 rounded-2xl flex items-center gap-3 mb-8">
              <Zap className="w-5 h-5 text-tertiary" />
              <div>
                <div className="text-[11px] font-bold text-tertiary">Direct Access Active</div>
                <div className="text-[10px] text-tertiary/70">Zero queue time detected for this slot.</div>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <div className="flex justify-between text-xs">
                <span className="text-on-surface-variant">Consultation Fee</span>
                <span className="font-bold">$120.00</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-on-surface-variant">Lab Resources</span>
                <span className="font-bold">$45.00</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                <span className="text-sm font-bold">Total</span>
                <span className="text-2xl font-extrabold text-primary">$165.00</span>
              </div>
            </div>

            <button 
              onClick={handleGenerateToken}
              className="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20 active:scale-95 transition-all mb-4"
            >
              Generate My Token
            </button>
            <p className="text-[9px] text-center text-on-surface-variant leading-relaxed">
              By clicking, you agree to our clinical terms. A unique digital token will be generated for your priority entry.
            </p>
          </div>

          <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400" alt="Support" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-[11px] text-slate-400 mb-6 leading-relaxed">Our clinical assistants are available 24/7 for technical support.</p>
              <button className="text-xs font-bold flex items-center gap-2 text-primary">
                Contact Support <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
