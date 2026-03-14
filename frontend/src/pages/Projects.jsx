import { useState, useRef, useEffect } from 'react';

// ── Constants ─────────────────────────────────────────────────────────────────

const GRADIENTS = [
  'from-orange-900 via-slate-800 to-slate-900',
  'from-teal-900 via-slate-800 to-slate-900',
  'from-purple-900 via-slate-800 to-slate-900',
  'from-rose-900 via-slate-800 to-slate-900',
];

const STATUS_COLORS = {
  Active:   'bg-emerald-500 text-white',
  Draft:    'bg-amber-500 text-white',
  Archived: 'bg-slate-400 text-white',
  Idea:     'bg-purple-500 text-white',
};

// Preset link types → auto-assign icon
const LINK_TYPES = {
  GitHub: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22',
  Demo:   'M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664zM21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  Docs:   'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  Paper:  'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
  Other:  'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
};

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Neural Sentiment Analyzer',
    description: 'A high-performance NLP pipeline for real-time sentiment analysis on streaming customer feedback data using transformer models.',
    status: 'Active',
    gradient: GRADIENTS[0],
    notes: 'Implemented using PyTorch and FastAPI. Optimized for low-latency inference. Current accuracy: 94.2%.',
    links: [
      { label: 'GitHub', href: '#', icon: LINK_TYPES.GitHub },
      { label: 'Demo',   href: '#', icon: LINK_TYPES.Demo   },
      { label: 'Docs',   href: '#', icon: LINK_TYPES.Docs   },
    ],
    references: [
      'Devlin et al. (2018) "BERT: Pre-training of Deep Bidirectional Transformers"',
      'Stanford Sentiment Treebank v2 Dataset',
    ],
    action: 'View Analytics',
    team: ['AC', 'BK', '+3'],
  },
  {
    id: 2,
    title: 'Predictive Maintenance Engine',
    description: 'Fault detection system for industrial machinery using time-series anomaly detection and sensor fusion.',
    status: 'Draft',
    gradient: GRADIENTS[1],
    notes: 'Exploring LSTM-Autoencoder architectures. Initial tests show promise in detecting bearing failures 48 hours in advance.',
    links: [{ label: 'GitHub', href: '#', icon: LINK_TYPES.GitHub }],
    references: [
      'NASA Prognostics Data Repository',
      '"Deep Learning for Anomaly Detection" (Pankaj et al.)',
    ],
    action: 'Resume Work',
    team: ['SK', 'AC'],
  },
  {
    id: 3,
    title: 'Image Classification API',
    description: 'ResNet-50 based image classifier serving 20 categories with REST API, optimised for mobile edge deployment.',
    status: 'Active',
    gradient: GRADIENTS[2],
    notes: 'Deployed on GCP Cloud Run with auto-scaling. P99 latency under 120 ms. Next: add model explainability layer.',
    links: [
      { label: 'GitHub', href: '#', icon: LINK_TYPES.GitHub },
      { label: 'Demo',   href: '#', icon: LINK_TYPES.Demo   },
    ],
    references: [
      'He et al. (2015) "Deep Residual Learning for Image Recognition"',
      'ImageNet Large Scale Visual Recognition Challenge',
    ],
    action: 'View Analytics',
    team: ['BK', '+1'],
  },
  {
    id: 4,
    title: 'Churn Prediction Pipeline',
    description: 'XGBoost-based model predicting customer churn 30-days ahead using behavioural & transactional features.',
    status: 'Idea',
    gradient: GRADIENTS[3],
    notes: 'Planning phase — need to finalise feature engineering approach and get access to CRM dataset.',
    links: [],
    references: ['Chen & Guestrin (2016) "XGBoost: A Scalable Tree Boosting System"'],
    action: 'Start Project',
    team: ['AC'],
  },
];

// ── Tiny helpers ──────────────────────────────────────────────────────────────

const Avatar = ({ label }) => (
  <div className={`w-7 h-7 rounded-full border-2 border-white flex items-center justify-center
    text-[10px] font-bold -ml-2 first:ml-0
    ${label.startsWith('+') ? 'bg-brand-100 text-brand-600' : 'bg-slate-200 text-slate-700'}`}>
    {label}
  </div>
);

const LinkBadge = ({ label, icon, href }) => (
  <a href={href}
    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200
               rounded-lg text-xs font-semibold text-slate-700 hover:border-brand-500 hover:text-brand-600 transition-colors">
    <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d={icon} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {label}
  </a>
);

// ── Input styles shared across edit forms ─────────────────────────────────────
const inputCls = 'w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 ' +
  'focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 bg-white';

// ── Delete Confirmation Modal ─────────────────────────────────────────────────
const DeleteModal = ({ title, onCancel, onConfirm }) => {
  const [typed, setTyped] = useState('');
  const required = 'DELETE';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onCancel}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 overflow-hidden"
        onClick={e => e.stopPropagation()}>
        {/* Red header */}
        <div className="bg-red-600 px-6 py-5 flex items-start gap-3">
          <svg className="w-6 h-6 text-white shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <div>
            <h2 className="text-white font-bold text-base leading-tight">Delete Project</h2>
            <p className="text-red-100 text-xs mt-0.5">This action is <span className="font-black underline">irreversible</span></p>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          <p className="text-sm text-slate-700 leading-relaxed">
            You are about to permanently delete <span className="font-bold text-slate-900">"{title}"</span>.
            All notes, links, and references will be lost forever.
          </p>

          <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex gap-2">
            <svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <p className="text-xs text-red-700">There is no undo, recycle bin, or recovery option. Once deleted it is gone.</p>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Type <span className="text-red-600 font-black">DELETE</span> to confirm
            </label>
            <input
              value={typed} onChange={e => setTyped(e.target.value)}
              placeholder="DELETE"
              className={`mt-1.5 ${inputCls} border-slate-300`}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-5 flex gap-3">
          <button onClick={onCancel}
            className="flex-1 py-2 rounded-xl text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={typed !== required}
            className={`flex-1 py-2 rounded-xl text-sm font-bold text-white transition-all
              ${typed === required
                ? 'bg-red-600 hover:bg-red-700 shadow-lg shadow-red-600/25 hover:scale-[1.02] active:scale-95'
                : 'bg-red-200 cursor-not-allowed'}`}>
            Delete Forever
          </button>
        </div>
      </div>
    </div>
  );
};

// ── New Project Modal ─────────────────────────────────────────────────────────
const NewProjectModal = ({ onClose, onAdd }) => {
  const [form, setForm] = useState({ title: '', description: '', status: 'Draft', notes: '' });
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onAdd({
      id: Date.now(),
      ...form,
      gradient: GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)],
      links: [], references: [], action: 'Open Project', team: [],
    });
    onClose();
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={submit} onClick={e => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="bg-brand-500 px-6 py-5 flex items-center justify-between">
          <h2 className="text-white font-bold text-lg">New Project</h2>
          <button type="button" onClick={onClose} className="text-white/70 hover:text-white">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Title *</label>
            <input name="title" value={form.title} onChange={handle} required placeholder="e.g. Fraud Detection Model"
              className={`mt-1 ${inputCls}`}/>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Description</label>
            <textarea name="description" value={form.description} onChange={handle} rows={2}
              placeholder="One-line summary..." className={`mt-1 ${inputCls} resize-none`}/>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status</label>
            <select name="status" value={form.status} onChange={handle} className={`mt-1 ${inputCls}`}>
              {Object.keys(STATUS_COLORS).map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Initial Notes</label>
            <textarea name="notes" value={form.notes} onChange={handle} rows={3}
              placeholder="Key ideas, approach, constraints..." className={`mt-1 ${inputCls} resize-none`}/>
          </div>
        </div>
        <div className="px-6 pb-5 flex justify-end gap-3">
          <button type="button" onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-colors">
            Cancel
          </button>
          <button type="submit"
            className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-500/25 transition-all hover:scale-[1.02] active:scale-95">
            Create Project
          </button>
        </div>
      </form>
    </div>
  );
};

// ── Three-dot Dropdown ────────────────────────────────────────────────────────
const CardMenu = ({ onEdit, onDelete }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(o => !o)}
        className="p-1.5 text-slate-300 hover:text-brand-500 hover:bg-brand-50 rounded-lg transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
            strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/>
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-8 w-36 bg-white border border-slate-200 rounded-xl shadow-lg z-30 overflow-hidden">
          <button onClick={() => { setOpen(false); onEdit(); }}
            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Edit Project
          </button>
          <div className="border-t border-slate-100"/>
          <button onClick={() => { setOpen(false); onDelete(); }}
            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

// ── Project Card (View + Edit modes) ─────────────────────────────────────────
const ProjectCard = ({ project, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing]       = useState(false);
  const [showDelete, setShowDelete]     = useState(false);
  const [draft, setDraft]               = useState({ ...project });

  // Reset draft when project prop changes externally
  useEffect(() => setDraft({ ...project }), [project]);

  // ── Draft helpers ──
  const set = (field, val) => setDraft(d => ({ ...d, [field]: val }));

  // Links
  const addLink    = ()          => set('links', [...draft.links, { label: 'GitHub', href: 'https://', icon: LINK_TYPES.GitHub }]);
  const removeLink = (i)        => set('links', draft.links.filter((_, idx) => idx !== i));
  const updateLink = (i, f, v)  => {
    const links = draft.links.map((l, idx) => idx !== i ? l : {
      ...l, [f]: v,
      icon: f === 'label' ? (LINK_TYPES[v] ?? LINK_TYPES.Other) : l.icon,
    });
    set('links', links);
  };

  // References
  const addRef    = ()        => set('references', [...draft.references, '']);
  const removeRef = (i)      => set('references', draft.references.filter((_, idx) => idx !== i));
  const updateRef = (i, v)   => set('references', draft.references.map((r, idx) => idx === i ? v : r));

  const saveEdit   = () => { onUpdate(draft); setIsEditing(false); };
  const cancelEdit = () => { setDraft({ ...project }); setIsEditing(false); };

  // ── VIEW MODE ──────────────────────────────────────────────────────────────
  if (!isEditing) return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 group">
        <div className="flex flex-col lg:flex-row">
          {/* Cover */}
          <div className={`lg:w-64 lg:flex-shrink-0 h-44 lg:h-auto bg-gradient-to-br ${project.gradient} relative`}>
            <span className={`absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold rounded-lg uppercase tracking-wider
              ${STATUS_COLORS[project.status] ?? 'bg-slate-400 text-white'}`}>
              {project.status}
            </span>
            <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id={`g-${project.id}`} width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="200" height="200" fill={`url(#g-${project.id})`}/>
            </svg>
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/5 rounded-tl-full"/>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 flex flex-col min-w-0">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-slate-900 truncate group-hover:text-brand-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{project.description}</p>
              </div>
              <CardMenu onEdit={() => setIsEditing(true)} onDelete={() => setShowDelete(true)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
              {/* Left: Notes + Links */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Notes
                  </h4>
                  {project.notes
                    ? <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-sm text-slate-600 italic leading-relaxed">{project.notes}</div>
                    : <div className="border border-dashed border-slate-200 rounded-xl p-3 text-sm text-slate-400 italic">No notes yet</div>}
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Links
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.links.length > 0
                      ? project.links.map(l => <LinkBadge key={l.label} {...l} />)
                      : <span className="px-3 py-1.5 bg-slate-50 text-slate-400 text-xs rounded-lg border border-dashed border-slate-200">No links</span>}
                  </div>
                </div>
              </div>

              {/* Right: References + Team */}
              <div className="space-y-4">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    References
                  </h4>
                  {project.references.length > 0
                    ? <ul className="space-y-1.5">
                        {project.references.map((r, i) => (
                          <li key={i} className="flex gap-2 text-xs text-slate-500 leading-relaxed">
                            <span className="text-brand-500 mt-0.5 shrink-0">•</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    : <p className="text-xs text-slate-400 italic">No references added</p>}
                </div>

                <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
                  <div className="flex items-center">
                    {project.team.map(t => <Avatar key={t} label={t} />)}
                  </div>
                  <button className="px-4 py-2 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold
                                     hover:bg-brand-500 hover:text-white transition-all duration-200">
                    {project.action}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDelete && (
        <DeleteModal
          title={project.title}
          onCancel={() => setShowDelete(false)}
          onConfirm={() => { setShowDelete(false); onDelete(project.id); }}
        />
      )}
    </>
  );

  // ── EDIT MODE ──────────────────────────────────────────────────────────────
  return (
    <div className="bg-white rounded-2xl border-2 border-brand-500 shadow-lg shadow-brand-500/10 overflow-hidden">
      {/* Edit header */}
      <div className="bg-brand-500 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-sm font-bold">Editing: {project.title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={cancelEdit}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 transition-colors">
            Cancel
          </button>
          <button onClick={saveEdit}
            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-white text-brand-600 hover:bg-brand-50 transition-colors shadow-sm">
            Save Changes
          </button>
        </div>
      </div>

      <div className="p-6 space-y-6">

        {/* ── Section 1: Basic Info ── */}
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-500 mb-3">Basic Info</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Project Title</label>
              <input value={draft.title} onChange={e => set('title', e.target.value)}
                placeholder="Project name" className={inputCls}/>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Status</label>
              <select value={draft.status} onChange={e => set('status', e.target.value)} className={inputCls}>
                {Object.keys(STATUS_COLORS).map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="md:col-span-3">
              <label className="text-xs font-semibold text-slate-500 mb-1 block">Description</label>
              <textarea value={draft.description} onChange={e => set('description', e.target.value)}
                rows={2} placeholder="One-line summary of the project..." className={`${inputCls} resize-none`}/>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100"/>

        {/* ── Section 2: Notes ── */}
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-500 mb-3">Notes</h4>
          <textarea value={draft.notes} onChange={e => set('notes', e.target.value)}
            rows={4} placeholder="Key ideas, results, blockers, next steps..." className={`${inputCls} resize-y`}/>
        </div>

        <div className="border-t border-slate-100"/>

        {/* ── Section 3: Links ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-500">Links</h4>
            <button onClick={addLink}
              className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Add Link
            </button>
          </div>

          {draft.links.length === 0
            ? <p className="text-xs text-slate-400 italic">No links added yet. Click "Add Link" to add one.</p>
            : <div className="space-y-2">
                {draft.links.map((link, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    {/* Type selector */}
                    <select
                      value={link.label}
                      onChange={e => updateLink(i, 'label', e.target.value)}
                      className="border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 w-32 shrink-0"
                    >
                      {Object.keys(LINK_TYPES).map(t => <option key={t}>{t}</option>)}
                    </select>
                    {/* URL input */}
                    <input
                      value={link.href}
                      onChange={e => updateLink(i, 'href', e.target.value)}
                      placeholder="https://..."
                      className={`${inputCls} flex-1`}
                    />
                    {/* Remove */}
                    <button onClick={() => removeLink(i)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
          }
        </div>

        <div className="border-t border-slate-100"/>

        {/* ── Section 4: References ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-500">References</h4>
            <button onClick={addRef}
              className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-lg transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Add Reference
            </button>
          </div>

          {draft.references.length === 0
            ? <p className="text-xs text-slate-400 italic">No references added yet.</p>
            : <div className="space-y-2">
                {draft.references.map((ref, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <input value={ref} onChange={e => updateRef(i, e.target.value)}
                      placeholder="Paper title, dataset name, or URL..."
                      className={`${inputCls} flex-1`}/>
                    <button onClick={() => removeRef(i)}
                      className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
          }
        </div>

        <div className="border-t border-slate-100"/>

        {/* ── Section 5: Danger Zone ── */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-red-700">Danger Zone</p>
            <p className="text-xs text-red-500 mt-0.5">Deleting this project is permanent and cannot be undone.</p>
          </div>
          <button onClick={() => setShowDelete(true)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-bold
                       hover:bg-red-700 shadow-md shadow-red-600/20 hover:scale-[1.02] active:scale-95 transition-all shrink-0">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Delete Project
          </button>
        </div>

      </div>

      {/* Delete modal (also accessible from edit mode) */}
      {showDelete && (
        <DeleteModal
          title={project.title}
          onCancel={() => setShowDelete(false)}
          onConfirm={() => { setShowDelete(false); onDelete(project.id); }}
        />
      )}
    </div>
  );
};

// ── Filter tabs ───────────────────────────────────────────────────────────────
const FILTERS = ['All Projects', 'Active', 'Draft', 'Archived', 'Idea'];

// ── Main Projects page ────────────────────────────────────────────────────────
const Projects = () => {
  const [projects, setProjects]   = useState(INITIAL_PROJECTS);
  const [filter, setFilter]       = useState('All Projects');
  const [search, setSearch]       = useState('');
  const [showModal, setShowModal] = useState(false);

  const updateProject = (updated) =>
    setProjects(ps => ps.map(p => p.id === updated.id ? updated : p));

  const deleteProject = (id) =>
    setProjects(ps => ps.filter(p => p.id !== id));

  const filtered = projects.filter(p => {
    const matchFilter = filter === 'All Projects' || p.status === filter;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
                        p.description.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="min-h-full bg-slate-50">

      {/* Sticky header */}
      <header className="sticky top-0 z-10 h-16 flex items-center justify-between px-8 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="relative max-w-md w-full">
          <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 rounded-xl border-none
                       focus:outline-none focus:ring-2 focus:ring-brand-500/20 text-slate-900 placeholder:text-slate-500"/>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-500 text-white rounded-xl text-sm font-bold
                       shadow-lg shadow-brand-500/25 hover:bg-brand-600 hover:scale-[1.02] active:scale-95 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            New Project
          </button>
        </div>
      </header>

      {/* Page body */}
      <div className="px-8 py-8 space-y-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-slate-900">Project Portfolio</h2>
          <p className="text-slate-500 mt-1 text-sm">
            Manage and monitor your machine learning models and research pipelines.
            Click <span className="font-semibold text-slate-700">⋯</span> on any card to edit or delete.
          </p>
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                filter === f
                  ? 'bg-brand-500/10 text-brand-600 border-brand-500/30'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-brand-500/30 hover:text-brand-600'
              }`}>
              {f}
            </button>
          ))}
        </div>

        {/* Project list */}
        {filtered.length > 0 ? (
          <div className="flex flex-col gap-6">
            {filtered.map(p => (
              <ProjectCard key={p.id} project={p} onUpdate={updateProject} onDelete={deleteProject} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-brand-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No projects found</h3>
            <p className="text-slate-500 text-sm mb-6">
              {search ? `No results for "${search}"` : 'Click "New Project" to get started.'}
            </p>
            <button onClick={() => setShowModal(true)}
              className="px-5 py-2.5 bg-brand-500 text-white rounded-xl text-sm font-bold hover:bg-brand-600 transition-colors shadow-lg shadow-brand-500/25">
              + New Project
            </button>
          </div>
        )}

        {/* Pagination bar */}
        {filtered.length > 0 && (
          <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">Showing {filtered.length} of {projects.length} projects</p>
            <div className="flex items-center gap-1.5">
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-500 text-white text-xs font-bold">1</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 text-xs font-bold hover:border-brand-500">2</button>
              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* New project modal */}
      {showModal && (
        <NewProjectModal
          onClose={() => setShowModal(false)}
          onAdd={p => setProjects([p, ...projects])}
        />
      )}
    </div>
  );
};

export default Projects;
