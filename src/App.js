import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Importing Page Components
// Note: You will create these files in the next step.
import Home from './pages/Home';
import AboutMe from './pages/AboutMe';
import Certificates from './pages/Certificates';
import Projects from './pages/Projects';

function App() {
  return (
    <Router>
      <div className="App">
        {/* We will add a Navigation Bar here later */}
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/projects" element={<Projects />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;