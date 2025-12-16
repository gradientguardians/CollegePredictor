import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getAllExams } from '../data/examsData';

function Header() {
    const [isDark, setIsDark] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const location = useLocation();
    const exams = getAllExams();

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.body.classList.toggle('dark');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    <span className="material-symbols-outlined logo-icon">school</span>
                    <span className="logo-text">College<span className="logo-highlight">Predictor</span></span>
                </Link>

                <nav className="nav">
                    <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>

                    <div
                        className={`dropdown ${dropdownOpen ? 'active' : ''}`}
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                    >
                        <span className="dropdown-toggle">
                            Exams
                            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                                expand_more
                            </span>
                        </span>
                        <div className="dropdown-menu">
                            {exams.map((exam) => (
                                <Link key={exam.id} to={`/exams/${exam.id}`} onClick={() => setDropdownOpen(false)}>
                                    <span className={`exam-badge ${exam.badgeClass}`}>{exam.badgeText}</span>
                                    <div>
                                        <div style={{ fontWeight: 600 }}>{exam.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{exam.level}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link to="/predictor" className={isActive('/predictor') ? 'active' : ''}>Predictor</Link>
                    <Link to="/colleges" className={isActive('/colleges') ? 'active' : ''}>Colleges</Link>
                    <Link to="/about" className={isActive('/about') ? 'active' : ''}>About Us</Link>
                    <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact Us</Link>
                </nav>

                <div className="header-actions">
                    <a href="#" className="login-link">Login</a>
                    <button className="btn-signup">Sign Up</button>
                </div>
            </div>
        </header>
    );
}

export default Header;
