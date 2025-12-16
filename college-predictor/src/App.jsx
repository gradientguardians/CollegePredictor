import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ExamPage from './pages/ExamPage';
import PredictorPage from './pages/PredictorPage';
import AboutPage from './pages/AboutPage';
import CollegesPage from './pages/CollegesPage';
import CollegeDetailPage from './pages/CollegeDetailPage';
import './index.css';

function App() {
  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/exams/:examId" element={<ExamPage />} />
            <Route path="/predictor" element={<PredictorPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/colleges" element={<CollegesPage />} />
            <Route path="/colleges/:collegeId" element={<CollegeDetailPage />} />
            <Route path="/contact" element={<PlaceholderPage title="Contact Us" />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

function PlaceholderPage({ title }) {
  return (
    <main className="main-content">
      <div className="content-container">
        <div className="section-card" style={{ textAlign: 'center', padding: '4rem' }}>
          <h1 className="section-title">{title}</h1>
          <p style={{ color: '#6B7280', marginTop: '1rem' }}>This page is coming soon!</p>
        </div>
      </div>
    </main>
  );
}

export default App;
