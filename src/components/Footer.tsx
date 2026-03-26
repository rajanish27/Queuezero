import { Globe, Mail } from 'lucide-react';

export const Footer = () => (
  <footer className="bg-slate-50 w-full border-t border-slate-200/15">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 py-12 max-w-7xl mx-auto">
      <div>
        <div className="text-lg font-bold text-slate-700 mb-4">QueueZero</div>
        <p className="font-body text-sm text-slate-500 max-w-xs mb-8">
          © 2024 QueueZero Medical Systems. All rights reserved. Professional clinical software.
        </p>
        <div className="flex gap-4">
          <a className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
            <Globe className="w-4 h-4" />
          </a>
          <a className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="#">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div className="flex flex-col gap-3">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Links</h5>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Privacy Policy</a>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Terms of Service</a>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Medical Disclaimer</a>
        </div>
        <div className="flex flex-col gap-3">
          <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Support</h5>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Accessibility</a>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Contact Support</a>
          <a className="text-slate-500 hover:text-primary font-body text-sm transition-colors" href="#">Help Center</a>
        </div>
      </div>
    </div>
  </footer>
);
