import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@pages/home/HomePage';
import { VeterinariansPage } from '@pages/veterinarians/VeterinariansPage';

export function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Petclinic
          </h1>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/veterinarians" element={<VeterinariansPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
