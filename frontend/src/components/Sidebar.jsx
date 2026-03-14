import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  // Reusable className function for NavLinks
  const navCls = ({ isActive }) =>
    isActive
      ? 'flex items-center gap-3 px-4 py-3 text-brand-600 bg-brand-50 rounded-xl font-medium transition-all'
      : 'flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-brand-600 hover:bg-brand-50 rounded-xl font-medium transition-all';

  return (
    <aside className="w-72 bg-white h-full flex flex-col border-r border-slate-200 sidebar-shadow z-20">
      {/* Logo Section */}
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-brand-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <span className="text-xl font-bold tracking-tight text-slate-900">DeployHub</span>
          <p className="text-xs text-slate-500 leading-none mt-0.5">Data Science Platform</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-6 space-y-1">
        <NavLink to="/" end className={navCls}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
          </svg>
          Dashboard
        </NavLink>

        <NavLink to="/projects" className={navCls}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
          </svg>
          Projects
        </NavLink>

        <NavLink to="/models" className={navCls}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
          </svg>
          Models
        </NavLink>

        <NavLink to="/api-keys" className={navCls}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
          </svg>
          API Keys
        </NavLink>

        <div className="pt-8 pb-4">
          <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Models</p>
        </div>

        {/*
          HOW TO ADD A NEW MODEL LINK:
          1. Copy the NavLink block below.
          2. Change 'to' to your new route (e.g., "/iris").
          3. Change the text to your model's name (e.g., "Iris Classifier").
          4. Change the dot color class (e.g., bg-purple-500).
        */}
        <NavLink to="/example" className={navCls}>
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          Churn Predictor
        </NavLink>

        <NavLink to="/nlp" className={navCls}>
          <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div>
          NLP Analyzer
        </NavLink>
      </nav>

      {/* Bottom Settings */}
      <div className="p-6 border-t border-slate-100">
        <a className="flex items-center gap-3 px-2 py-2 text-slate-500 hover:text-brand-600 rounded-xl font-medium transition-all" href="#">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
            <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
          </svg>
          Settings
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;

