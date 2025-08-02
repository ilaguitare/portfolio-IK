import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage/HomePage';
import ContactPage from './pages/ContactPage/ContactPage';
import CVPage from './pages/CreationPage/creation/CVPage';
import SocialPage from './pages/CreationPage/creation/SocialMediaPage';
import PosterPage from './pages/CreationPage/creation/PosterPage';
import PresentationPage from './pages/CreationPage/creation/PresentationPage';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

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
