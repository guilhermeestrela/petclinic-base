import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Router>
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Petclinic React Shell</h1>
            <p className="text-gray-600">Minimal React application shell for Petclinic</p>
          </header>
          
          <main>
            <Routes>
              <Route path="/" element={<div className="text-center py-12">Welcome to the Petclinic React Shell</div>} />
            </Routes>
          </main>
        </div>
      </Router>
    </div>
  );
}

export default App;