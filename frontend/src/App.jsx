import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import ExampleModel from './pages/ExampleModel';
import Projects from './pages/Projects';

function App() {
  return (
    <Router>
      <div className="flex h-full overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50/50">
          <Routes>
            <Route path="/" element={<Home />} />

            {/* 
              HOW TO ADD A NEW MODEL (Routing):
              1. Import your new page component above (e.g., import MyModel from './pages/MyModel';)
              2. Add a new Route block below (e.g., <Route path="/mymodel" element={<MyModel />} />)
            */}
            <Route path="/example" element={<ExampleModel />} />
            <Route path="/projects" element={<Projects />} />

          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
