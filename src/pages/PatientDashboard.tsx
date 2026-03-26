import { 
  User, MapPin, Mail, Calendar, Clock, CreditCard, 
  ChevronRight, Download, Plus, History, TrendingUp,
  Stethoscope, Activity, Heart, FileText, ShieldCheck, Settings
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const PatientDashboard = () => {
  const navigate = useNavigate();

  const upcomingAppointments = [
    { id: 1, service: 'Full Body Scan', date: 'Oct 24, 2024', time: '09:00 AM', status: 'Confirmed', icon: Activity },
  ];

  const pastAppointments = [
    { id: 2, service: 'General Checkup', date: 'Aug 12, 2024', time: '10:30 AM', status: 'Completed', icon: Stethoscope },
    { id: 3, service: 'Cardiology', date: 'Jun 05, 2024', time: '02:00 PM', status: 'Completed', icon: Heart },
  ];

  const billingHistory = [
    { id: 'INV-001', date: 'Oct 24, 2024', amount: '$165.00', status: 'Paid' },
    { id: 'INV-002', date: 'Aug 12, 2024', amount: '$120.00', status: 'Paid' },
    { id: 'INV-003', date: 'Jun 05, 2024', amount: '$250.00', status: 'Paid' },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9fa] pt-24 pb-12 px-8">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[350px_1fr] gap-10">
        
        {/* Profile Sidebar */}
        <aside className="space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-[2rem] bg-slate-100 mx-auto mb-4 overflow-hidden border-4 border-white shadow-md">
                <img src="https://i.pravatar.cc/150?u=me" alt="Profile" referrerPolicy="no-referrer" />
              </div>
              <h2 className="text-2xl font-bold text-on-surface">Rahul Sharma</h2>
              <p className="text-sm text-on-surface-variant">Patient ID: #P-88291</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Email Address</div>
                  <div className="text-sm font-bold">rahul.sharma@example.com</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Billing Address</div>
                  <div className="text-sm font-bold leading-relaxed">
                    123 Clinical Way, Sector 4<br />
                    Indiranagar, Bangalore<br />
                    Karnataka - 560038
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-primary">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">Total Billing</div>
                  <div className="text-xl font-extrabold text-primary">$535.00</div>
                </div>
              </div>
            </div>

            <button className="w-full mt-8 py-3 border-2 border-slate-200 text-on-surface-variant font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
              Edit Profile
            </button>
          </div>

          <div className="bg-primary text-white rounded-[2rem] p-8 shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Need a new checkup?</h3>
              <p className="text-[11px] text-blue-100 mb-6 leading-relaxed">Book your next appointment in seconds with our smart engine.</p>
              <button 
                onClick={() => navigate('/book')}
                className="w-full py-3 bg-white text-primary font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-50 transition-all shadow-md"
              >
                <Plus className="w-4 h-4" /> Book Now
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10">
              <TrendingUp className="w-32 h-32" />
            </div>
          </div>
        </aside>

        {/* Main Dashboard Content */}
        <div className="space-y-10">
          <header className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-extrabold text-on-surface mb-2">Welcome back, Rahul</h1>
              <p className="text-on-surface-variant">Here is an overview of your medical journey with QueueZero.</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center min-w-[120px]">
                <div className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Upcoming</div>
                <div className="text-2xl font-extrabold text-primary">1</div>
              </div>
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 text-center min-w-[120px]">
                <div className="text-[10px] font-bold text-on-surface-variant uppercase mb-1">Completed</div>
                <div className="text-2xl font-extrabold text-tertiary">12</div>
              </div>
            </div>
          </header>

          {/* Quick Actions */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all text-center group">
              <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-primary mx-auto mb-3 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-on-surface">Medical Records</span>
            </button>
            <button className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all text-center group">
              <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-tertiary mx-auto mb-3 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-on-surface">Insurance</span>
            </button>
            <button className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all text-center group">
              <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mx-auto mb-3 group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-on-surface">Messages</span>
            </button>
            <button className="p-4 bg-white rounded-2xl shadow-sm border border-slate-100 hover:border-primary/20 transition-all text-center group">
              <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 mx-auto mb-3 group-hover:scale-110 transition-transform">
                <Settings className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-on-surface">Settings</span>
            </button>
          </section>

          {/* Upcoming Appointments */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold">Upcoming Appointments</h2>
            </div>
            <div className="space-y-4">
              {upcomingAppointments.map(app => (
                <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-md transition-all group">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                      <app.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{app.service}</h3>
                      <div className="flex items-center gap-4 text-sm text-on-surface-variant">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {app.date}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {app.time}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded-full uppercase tracking-wider">{app.status}</span>
                    <button className="p-2 rounded-full hover:bg-slate-100 text-slate-400 group-hover:text-primary transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Past Appointments Grid */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <History className="w-5 h-5 text-on-surface-variant" />
              <h2 className="text-xl font-bold">Past Appointments</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {pastAppointments.map(app => (
                <div key={app.id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                      <app.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm">{app.service}</h3>
                      <div className="text-[11px] text-on-surface-variant">{app.date}</div>
                    </div>
                  </div>
                  <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                    View Report <Download className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Billing Summary */}
          <section>
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="w-5 h-5 text-on-surface-variant" />
              <h2 className="text-xl font-bold">Billing History</h2>
            </div>
            <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100">
                    <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Invoice ID</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Date</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Amount</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {billingHistory.map(inv => (
                    <tr key={inv.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-4 text-sm font-bold text-slate-700">{inv.id}</td>
                      <td className="px-8 py-4 text-sm text-on-surface-variant">{inv.date}</td>
                      <td className="px-8 py-4 text-sm font-extrabold text-primary">{inv.amount}</td>
                      <td className="px-8 py-4">
                        <span className="px-2 py-0.5 bg-tertiary/10 text-tertiary text-[9px] font-bold rounded uppercase">{inv.status}</span>
                      </td>
                      <td className="px-8 py-4">
                        <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
