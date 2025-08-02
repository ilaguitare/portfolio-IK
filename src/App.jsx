import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import ContactPage from './pages/ContactPage';
import CVPage from './pages/creation/CVPage';
import SocialPage from './pages/creation/SocialMediaPage';
import PosterPage from './pages/creation/PosterPage';
import PresentationPage from './pages/creation/PresentationPage';
import Header from './components/Header/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/creation/cv" element={<CVPage />} />
        <Route path="/creation/social" element={<SocialPage />} />
        <Route path="/creation/poster" element={<PosterPage />} />
        <Route path="/creation/presentation" element={<PresentationPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
