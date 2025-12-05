import React from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import IqPage from './pages/IqPage';
import TermsPage from './pages/TermsPage';
import VideosPage from './pages/VideosPage';

const App: React.FC = () => {
  return (
    <>
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/iq" element={<IqPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/videos" element={<VideosPage />} />
        </Routes>
      </main>
    </>
  );
};

export default App;
