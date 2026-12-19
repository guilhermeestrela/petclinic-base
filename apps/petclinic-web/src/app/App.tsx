import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';

function Shell() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-6xl items-center px-6 py-4"
        >
          <Link className="text-lg font-semibold tracking-tight" to="/">
            Petclinic
          </Link>
        </nav>
      </header>
      <main aria-label="Page content" className="mx-auto max-w-6xl px-6 py-8" />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shell />} />
      </Routes>
    </BrowserRouter>
  );
}
