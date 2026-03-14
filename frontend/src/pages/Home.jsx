import { useState } from 'react';

const CopyButton = ({ getText }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(getText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-white transition-colors"
      title="Copy to clipboard"
    >
      {copied ? (
        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
        </svg>
      )}
    </button>
  );
};

// ── Syntax colour logic ────────────────────────────────────────────────────
const getLineColor = (line) => {
  const t = line.trimStart(); // trimmed version for prefix checks

  // Empty / blank separator lines
  if (t === '') return 'text-slate-600';  // subtle spacer line

  // File-path annotation lines  e.g.  # 📄 backend/routers/my_model.py
  if (t.startsWith('# 📄') || t.startsWith('// 📄'))
    return 'text-sky-400 font-semibold';

  // Section-divider comments  e.g.  # ── Section ──────
  if (t.startsWith('# ──') || t.startsWith('# ─'))
    return 'text-slate-500 tracking-wider';

  // Full-line Python-style comments  (# ...)
  if (t.startsWith('#')) return 'text-slate-500 italic';

  // Full-line JS/JSX block comments  (/* ... */ or {/* ... */})
  if (t.startsWith('/*') || t.startsWith('{/*') || t.startsWith('*'))
    return 'text-slate-500 italic';

  // Full-line JS single-line comments  (// ...)
  if (t.startsWith('//')) return 'text-slate-500 italic';

  // Python decorators  (@router.post, @app.get, etc.)
  if (t.startsWith('@')) return 'text-yellow-400';

  // Import / export / from keywords
  if (t.startsWith('import ') || t.startsWith('from ') || t.startsWith('export '))
    return 'text-purple-400';

  // Class / function definitions
  if (
    t.startsWith('class ') ||
    t.startsWith('async def ') ||
    t.startsWith('def ') ||
    t.startsWith('const ') ||
    t.startsWith('return ')
  ) return 'text-emerald-400';

  // Shell commands  (cd, git, npm, source, uvicorn, pip)
  if (
    t.startsWith('cd ') ||
    t.startsWith('git ') ||
    t.startsWith('npm ') ||
    t.startsWith('pip ') ||
    t.startsWith('source ') ||
    t.startsWith('uvicorn ')
  ) return 'text-brand-500';  // brand-500 = #3b82f6 (defined in tailwind.config.js)


  // Default code colour
  return 'text-slate-200';
};

const CodeSnippet = ({ lines }) => {
  const text = lines.join('\n');
  return (
    <div className="relative mt-3 mb-6">
      <div className="bg-terminal rounded-2xl p-6 font-mono text-sm overflow-x-auto">
        <CopyButton getText={() => text} />
        <div className="pt-2 pr-8">  {/* pr-8 keeps text away from copy button */}
          {lines.map((line, i) => (
            <div
              key={i}
              className={getLineColor(line)}
              style={{ whiteSpace: 'pre', lineHeight: '1.75', minHeight: '1.1em' }}
            >
              {/* Render empty lines as a non-breaking space so the row has height */}
              {line === '' ? '\u00A0' : line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto px-8 py-12">

      {/* Header */}
      <header className="mb-12">
        <h1 className="text-5xl font-extrabold text-brand-900 tracking-tight mb-4">Welcome to DeployHub</h1>
        <p className="text-xl text-slate-500 font-medium">Your centralized hub for hosting and managing data science models.</p>
      </header>

      {/* Overview Card */}
      <section className="mb-10 bg-white border border-slate-200 rounded-3xl p-8 card-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-100 rounded-lg text-brand-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Overview</h2>
        </div>
        <div className="max-w-3xl">
          <p className="text-slate-600 leading-relaxed mb-4">
            DeployHub is a premium, minimal dashboard designed to host your Data Science and Machine Learning projects.
            When you finish training a new model, you shouldn't have to start a new project from scratch.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Instead, use this codebase as your central hub. Simply drop in your{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-sm">.pkl</code>{' '}
            file, map an endpoint, and add a page to the sidebar.
          </p>
        </div>
      </section>

      {/* Quick Start Guide */}
      <section className="mb-10 bg-white border-l-4 border-l-brand-600 border border-slate-200 rounded-3xl p-8 card-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-100 rounded-lg text-brand-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Quick Start Guide</h2>
        </div>
        <p className="text-slate-600 mb-8">
          To run the application locally, you need to start <strong className="text-slate-900">both</strong> the backend and frontend servers in separate terminal windows.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Terminal 1 - Backend */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              Terminal 1 (Backend)
            </div>
            <div className="bg-terminal rounded-2xl p-6 font-mono text-sm relative">
              <CopyButton getText={() => 'cd backend\nsource ../venv/bin/activate\nuvicorn main:app --reload --port 8000'} />
              <div className="space-y-1">
                <p className="text-slate-400">cd backend</p>
                <p className="text-brand-500">source ../venv/bin/activate</p>
                <p className="text-slate-300">uvicorn main:app --reload --port 8000</p>
              </div>
            </div>
          </div>

          {/* Terminal 2 - Frontend */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              Terminal 2 (Frontend)
            </div>
            <div className="bg-terminal rounded-2xl p-6 font-mono text-sm relative">
              <CopyButton getText={() => 'cd frontend\nnpm run dev'} />
              <div className="space-y-1">
                <p className="text-slate-400">cd frontend</p>
                <p className="text-brand-500">npm run dev</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs font-mono text-slate-400 italic">
          <span>Windows users:</span>
          <span className="text-brand-600/70">..\venv\Scripts\activate</span>
        </div>
      </section>

      {/* Adding a New Model */}
      <section className="mb-10 bg-white border border-slate-200 rounded-3xl p-8 card-shadow">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-slate-100 rounded-lg text-brand-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Adding a New Model</h2>
        </div>
        <p className="text-slate-500 mb-10 text-sm leading-relaxed">
          Just finished training a model in a Jupyter notebook? This guide walks you through every file you need to touch — no deployment experience required.
        </p>

        <div className="flex flex-col gap-12">

          {/* ── STEP 1 ── */}
          <div>
            <h3 className="flex items-center gap-4 text-lg font-bold text-slate-800 mb-1">
              <span className="w-8 h-8 rounded-xl border border-brand-200 bg-white text-brand-600 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">1</span>
              Save your Model &amp; Preprocessing Artifacts
            </h3>
            <p className="text-slate-500 text-sm mb-6 ml-12">
              Run the snippets below at the end of your training notebook. Every object that transforms data — scalers, encoders — must be saved separately so the backend can recreate the exact same pipeline at prediction time.
            </p>

            <p className="text-slate-700 text-sm font-semibold mb-1 ml-12">If your model only takes raw numbers (no encoding / scaling):</p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '# ── At the end of your training notebook / script ───────────────',
                'import pickle',
                '',
                '# Save the trained model to a binary file',
                'with open("my_model.pkl", "wb") as f:',
                '    pickle.dump(model, f)   # "wb" = write-binary mode',
                '',
                '# ✅ Done — copy  my_model.pkl  →  backend/models/',
              ]} />
            </div>

            <p className="text-slate-700 text-sm font-semibold mb-1 ml-12 mt-2">If you used StandardScaler / MinMaxScaler:</p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '# ── You already trained these — now just save them ──────────────',
                '# scaler = StandardScaler()',
                '# scaler.fit(X_train)         ← this "teaches" the scaler your data',
                '',
                'import pickle',
                '',
                'with open("my_model.pkl", "wb") as f:',
                '    pickle.dump(model, f)',
                '',
                'with open("scaler.pkl", "wb") as f:',
                '    pickle.dump(scaler, f)   # save scaler separately — it must match training',
                '',
                '# ✅ Copy BOTH files  →  backend/models/',
              ]} />
            </div>

            <p className="text-slate-700 text-sm font-semibold mb-1 ml-12 mt-2">If you used OneHotEncoder, LabelEncoder, or OrdinalEncoder:</p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '# ── Option A: you used LabelEncoder on one column ───────────────',
                '# le = LabelEncoder()',
                '# le.fit(X_train["City"])   ← binds "City" categories to integer codes',
                '',
                'import pickle',
                '',
                'with open("my_model.pkl", "wb") as f:',
                '    pickle.dump(model, f)',
                '',
                'with open("label_encoder.pkl", "wb") as f:',
                '    pickle.dump(le, f)   # ✏️ one file per encoder you used',
                '',
                '# ── Option B: you used Pipeline / ColumnTransformer ─────────────',
                '# The encoder is already INSIDE the pipeline object.',
                '# Just pickle the whole pipeline — no separate encoder file needed.',
                '',
                'with open("pipeline.pkl", "wb") as f:',
                '    pickle.dump(pipeline, f)   # includes encoder + model in one object',
                '',
                '# ✅ Copy ALL .pkl files  →  backend/models/',
              ]} />
            </div>

            <div className="ml-12 mt-2 flex gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4">
              <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <p className="text-amber-800 text-sm leading-relaxed">
                <strong>Rule of thumb:</strong> if you called <code className="bg-amber-100 px-1 rounded font-mono text-xs">.fit()</code> on it during training, you must pickle it and load it in the backend. The model cannot encode or scale data on its own — it needs the exact same fitted objects used during training.
              </p>
            </div>
          </div>

          {/* ── STEP 2 ── */}
          <div>
            <h3 className="flex items-center gap-4 text-lg font-bold text-slate-800 mb-1">
              <span className="w-8 h-8 rounded-xl border border-brand-200 bg-white text-brand-600 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">2</span>
              Create a Backend Router File
            </h3>
            <p className="text-slate-500 text-sm mb-4 ml-12">
              Create a new file inside <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-xs">backend/routers/</code>. The template below is fully annotated — just edit the highlighted parts. You can also open <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-xs">routers/example_model.py</code> as a live working reference.
            </p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '# 📄 backend/routers/my_model.py',
                '',
                '# ── Imports ───────────────────────────────────────────────────────',
                'from fastapi import APIRouter, HTTPException',
                'from pydantic import BaseModel',
                'import pickle',
                'import numpy as np',
                'import os',
                '',
                'router = APIRouter()',
                '',
                '# ── 1. Input Schema ───────────────────────────────────────────────',
                '# ✏️ Rename fields to match YOUR feature names.',
                '# ✏️ Keep the same ORDER as the columns during training.',
                'class MyModelInput(BaseModel):',
                '    age:          float   # numerical feature — no encoding needed',
                '    income:       float   # numerical feature — no encoding needed',
                '    city_encoded: int     # ← only if you manually encode before sending',
                '',
                '# ── 2. Load Artifacts at Startup ──────────────────────────────────',
                '# Runs once when FastAPI starts — not on every request.',
                'MODELS_DIR = os.path.join(os.path.dirname(__file__), "..", "models")',
                '',
                'with open(os.path.join(MODELS_DIR, "my_model.pkl"), "rb") as f:',
                '    model = pickle.load(f)   # ✏️ change filename to match your .pkl',
                '',
                '# Uncomment the block below ONLY if you saved a separate scaler:',
                '# with open(os.path.join(MODELS_DIR, "scaler.pkl"), "rb") as f:',
                '#     scaler = pickle.load(f)',
                '',
                '# Uncomment the block below ONLY if you saved a separate encoder:',
                '# with open(os.path.join(MODELS_DIR, "label_encoder.pkl"), "rb") as f:',
                '#     le = pickle.load(f)',
                '',
                '# ── 3. Prediction Endpoint ────────────────────────────────────────',
                '@router.post("/predict")        # → POST /api/mymodel/predict',
                'async def predict(data: MyModelInput):',
                '    try:',
                '        # Build feature array — ORDER must match training columns exactly',
                '        features = np.array([[',
                '            data.age,',
                '            data.income,',
                '            data.city_encoded,',
                '        ]])',
                '',
                '        # ── If you used a scaler, apply it BEFORE prediction: ──────',
                '        # features = scaler.transform(features)',
                '',
                '        # ── If you pickled a full Pipeline, replace the two lines ──',
                '        # ── above with this single call:                      ──────',
                '        # prediction = pipeline.predict(features)',
                '',
                '        prediction = model.predict(features)',
                '        return {',
                '            "prediction": prediction[0],   # first element of numpy array',
                '            "status":     "success",',
                '        }',
                '    except Exception as e:',
                '        raise HTTPException(status_code=500, detail=str(e))',
              ]} />
            </div>
          </div>

          {/* ── STEP 3 ── */}
          <div>
            <h3 className="flex items-center gap-4 text-lg font-bold text-slate-800 mb-1">
              <span className="w-8 h-8 rounded-xl border border-brand-200 bg-white text-brand-600 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">3</span>
              Register the Router in <code className="font-mono text-brand-700 text-base font-semibold">backend/main.py</code>
            </h3>
            <p className="text-slate-500 text-sm mb-4 ml-12">
              Open <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-xs">backend/main.py</code> and add two lines. This tells FastAPI that your router exists and what URL to give it. You can then test it interactively at <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-xs">http://localhost:8000/docs</code>.
            </p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '# 📄 backend/main.py',
                '',
                '# ── Step A: add this import near the top of the file ─────────────',
                'from routers.my_model import router as my_model_router',
                '#                    ✏️ ^^^^^^^^^  match your filename',
                '#                              ✏️ ^^^^^^^^^^^^^^^^  choose any alias',
                '',
                '# ── Step B: register the router (after existing include_router) ───',
                'app.include_router(',
                '    my_model_router,',
                '    prefix="/api/mymodel",   # ✏️ URL prefix — keep it short and lowercase',
                '    tags=["My Model"],        # ✏️ label shown in /docs',
                ')',
                '',
                '# ── Result ────────────────────────────────────────────────────────',
                '# POST  http://localhost:8000/api/mymodel/predict   ← your endpoint',
                '# GET   http://localhost:8000/docs                  ← interactive test UI',
              ]} />
            </div>
          </div>

          {/* ── STEP 4 ── */}
          <div>
            <h3 className="flex items-center gap-4 text-lg font-bold text-slate-800 mb-1">
              <span className="w-8 h-8 rounded-xl border border-brand-200 bg-white text-brand-600 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">4</span>
              Create a Frontend Page
            </h3>
            <p className="text-slate-500 text-sm mb-4 ml-12">
              Create a new file at <code className="bg-slate-100 px-1.5 py-0.5 rounded text-brand-600 font-mono text-xs">frontend/src/pages/MyModel.jsx</code>. The template below gives you a working form with a result display — just change the input fields to match your model's features.
            </p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '// 📄 frontend/src/pages/MyModel.jsx',
                '',
                "import { useState } from 'react';",
                '',
                'const MyModel = () => {',
                '',
                '  // ── State: one variable per input field + UI state ───────────',
                '  const [age,     setAge]     = useState("");   // ✏️ rename per feature',
                '  const [income,  setIncome]  = useState("");   // ✏️ add more as needed',
                '  const [result,  setResult]  = useState(null);',
                '  const [loading, setLoading] = useState(false);',
                '  const [error,   setError]   = useState(null);',
                '',
                '  // ── Submit handler: calls the FastAPI endpoint ───────────────',
                '  const handleSubmit = async (e) => {',
                '    e.preventDefault();',
                '    setLoading(true);',
                '    setError(null);',
                '    try {',
                "      const res = await fetch('http://localhost:8000/api/mymodel/predict', {",
                "        method:  'POST',",
                "        headers: { 'Content-Type': 'application/json' },",
                '        body: JSON.stringify({',
                '          age:    parseFloat(age),     // ✏️ match Pydantic field names (Step 2)',
                '          income: parseFloat(income),  // ✏️ add/remove fields as needed',
                '        }),',
                '      });',
                '      const data = await res.json();',
                '      setResult(data.prediction);   // "prediction" key matches Step 2 return',
                '    } catch (err) {',
                "      setError('Request failed. Is the backend running?');  // basic guard",
                '    } finally {',
                '      setLoading(false);',
                '    }',
                '  };',
                '',
                '  // ── Render ────────────────────────────────────────────────────',
                '  return (',
                '    <div className="max-w-xl mx-auto px-8 py-12">',
                '      <h1 className="text-4xl font-extrabold text-brand-900 mb-8">My Model</h1>',
                '',
                '      {/* Input form */}',
                '      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 card-shadow border border-slate-200 space-y-4">',
                '',
                '        {/* ✏️ Add one <input> per feature — keep names consistent */}',
                '        <input',
                '          type="number" placeholder="Age"',
                '          value={age} onChange={e => setAge(e.target.value)}',
                '          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800',
                '                     focus:outline-none focus:ring-2 focus:ring-brand-500" />',
                '',
                '        <input',
                '          type="number" placeholder="Income"',
                '          value={income} onChange={e => setIncome(e.target.value)}',
                '          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-slate-800',
                '                     focus:outline-none focus:ring-2 focus:ring-brand-500" />',
                '',
                '        <button type="submit" disabled={loading}',
                '          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-xl transition-colors">',
                '          {loading ? "Predicting..." : "Predict"}',
                '        </button>',
                '      </form>',
                '',
                '      {/* Error message */}',
                '      {error && <p className="mt-4 text-red-500 text-sm">{error}</p>}',
                '',
                '      {/* Result card — shown only after a successful prediction */}',
                '      {result !== null && (',
                '        <div className="mt-6 bg-white rounded-3xl p-8 card-shadow border border-slate-200">',
                '          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Prediction</p>',
                '          <p className="text-4xl font-extrabold text-brand-900">{String(result)}</p>',
                '        </div>',
                '      )}',
                '    </div>',
                '  );',
                '};',
                '',
                'export default MyModel;',
              ]} />
            </div>
          </div>

          {/* ── STEP 5 ── */}
          <div>
            <h3 className="flex items-center gap-4 text-lg font-bold text-slate-800 mb-1">
              <span className="w-8 h-8 rounded-xl border border-brand-200 bg-white text-brand-600 flex items-center justify-center font-bold text-sm shadow-sm shrink-0">5</span>
              Wire the Sidebar &amp; Routes
            </h3>
            <p className="text-slate-500 text-sm mb-4 ml-12">Two small edits and your model will appear in the left sidebar and get its own URL.</p>

            <p className="text-slate-700 text-sm font-semibold mb-1 ml-12">Add a sidebar link — <code className="font-mono text-brand-600 text-xs">frontend/src/components/Sidebar.jsx</code></p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '// 📄 frontend/src/components/Sidebar.jsx',
                '',
                '// ── Inside the <nav> block ────────────────────────────────────',
                '// Copy any existing <NavLink> and change the two ✏️ parts below.',
                '',
                '<NavLink',
                '  to="/mymodel"                   {/* ✏️ URL path — must match App.jsx Route */}',
                '  className={({ isActive }) =>',
                '    isActive',
                '      ? "flex items-center gap-3 px-4 py-3 text-brand-600 bg-brand-50 rounded-xl font-medium transition-all"',
                '      : "flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-brand-600 hover:bg-slate-50 rounded-xl font-medium transition-all"',
                '  }',
                '>',
                '  {/* Status dot — change colour to reflect model state */}',
                '  <div className="w-2 h-2 rounded-full bg-emerald-500" />   {/* green = online */}',
                '  My Model   {/* ✏️ replace with your model name */}',
                '</NavLink>',
              ]} />
            </div>

            <p className="text-slate-700 text-sm font-semibold mb-1 ml-12 mt-4">Register the route — <code className="font-mono text-brand-600 text-xs">frontend/src/App.jsx</code></p>
            <div className="ml-12">
              <CodeSnippet lines={[
                '// 📄 frontend/src/App.jsx',
                '',
                "// ── Step A: import your new page at the top of the file ─────────",
                "import MyModel from './pages/MyModel';   // ✏️ match your filename",
                '',
                '// ── Step B: add a Route inside <Routes> ──────────────────────────',
                '// Place it alongside the existing <Route path="/example" .../> line.',
                '<Route path="/mymodel" element={<MyModel />} />',
                '//           ✏️ ^^^^^^^^  must match the "to" prop in Sidebar.jsx',
              ]} />
            </div>



            <div className="ml-12 mt-4 flex gap-3 bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
              <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
              </svg>
              <p className="text-emerald-800 text-sm leading-relaxed">
                <strong>Done!</strong> Both servers are already running. Save these files and Vite will hot-reload the frontend instantly. FastAPI with <code className="bg-emerald-100 px-1 rounded font-mono text-xs">--reload</code> picks up new Python files automatically — no restarts needed.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Git Instructions */}
      <section className="mb-10 bg-white border border-slate-200 rounded-3xl p-8 card-shadow">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-slate-100 rounded-lg text-brand-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M10 9V5a2 2 0 00-2-2H5a2 2 0 00-2 2v4m14 0V5a2 2 0 00-2-2h-3a2 2 0 00-2 2v4M3 9h18M3 9v10a2 2 0 002 2h14a2 2 0 002-2V9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Saving Your Changes (Git)</h2>
        </div>
        <p className="text-slate-600 mb-2">Once you have added a new model and verified it works, save your progress to your repository:</p>
        <CodeSnippet lines={[
          '# 1. Check what files changed',
          'git status',
          '',
          '# 2. Add all your new code and models',
          'git add .',
          '',
          '# 3. Commit the changes',
          'git commit -m "Added my amazing model to DeployHub"',
          '',
          '# 4. Push the changes to GitHub',
          'git push origin main',
        ]} />
      </section>

      {/* Active Models Grid */}
      <section className="mt-4 mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Active Models</h2>
          <button className="text-sm font-semibold text-brand-600 hover:text-brand-700">View all models →</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Model Card 1 - Online */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-brand-500/50 transition-all card-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700">Online</span>
            </div>
            <h3 className="font-bold text-slate-800 mb-1">Customer Churn v2</h3>
            <p className="text-sm text-slate-500 mb-6">XGBoost Classifier • 4.2k requests/hr</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[92%]"></div>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accuracy</span>
              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">92.4%</span>
            </div>
          </div>

          {/* Model Card 2 - Training */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-brand-500/50 transition-all card-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-brand-700">Training</span>
            </div>
            <h3 className="font-bold text-slate-800 mb-1">Sentiment Engine</h3>
            <p className="text-sm text-slate-500 mb-6">BERT Transformer • Epoch 12/20</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-brand-500 h-full w-[65%] animate-pulse"></div>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Completion</span>
              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">65%</span>
            </div>
          </div>

          {/* Model Card 3 - Offline */}
          <div className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-brand-500/50 transition-all card-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                </svg>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500">Offline</span>
            </div>
            <h3 className="font-bold text-slate-800 mb-1">Price Forecaster</h3>
            <p className="text-sm text-slate-500 mb-6">Prophet TimeSeries • Deprecated</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-slate-300 h-full w-full"></div>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</span>
              <span className="text-[10px] font-bold text-slate-700 uppercase tracking-widest">Archived</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
