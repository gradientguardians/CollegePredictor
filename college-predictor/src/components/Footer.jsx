import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="footer-logo">
                            <div className="footer-logo-icon-wrapper">
                                <span className="material-symbols-outlined footer-logo-icon">school</span>
                            </div>
                            <span className="footer-logo-text">College<span className="text-secondary">Predictor</span></span>
                        </div>
                        <p>
                            Helping students find their dream colleges through data-driven rank prediction and counseling guidance. Accurate predictions for your bright future.
                        </p>
                        <div className="footer-social">
                            <a href="#" className="social-link"><span className="material-symbols-outlined">facebook</span></a>
                            <a href="#" className="social-link"><span className="material-symbols-outlined">music_note</span></a>
                            <a href="#" className="social-link"><span className="material-symbols-outlined">smart_display</span></a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h4>Explore</h4>
                        <ul>
                            <li><a href="#">Engineering Colleges</a></li>
                            <li><a href="#">Management Colleges</a></li>
                            <li><a href="#">Medical Colleges</a></li>
                            <li><a href="#">Top Universities</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Tools</h4>
                        <ul>
                            <li><Link to="/predictor">College Predictor</Link></li>
                            <li><a href="#">Rank Predictor</a></li>
                            <li><a href="#">College Comparer</a></li>
                            <li><a href="#">QnA Forum</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Legal</h4>
                        <ul>
                            <li><Link to="/about">About Us</Link></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Grievance Redressal</a></li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2024 College Predictor Inc. All rights reserved.</p>
                    <div className="footer-bottom-text">
                        <span>Designed with</span>
                        <span className="material-symbols-outlined heart">favorite</span>
                        <span>for students.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
