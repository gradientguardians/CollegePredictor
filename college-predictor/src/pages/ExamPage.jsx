import { useParams, Link } from 'react-router-dom';
import { getExamById, getAllExams } from '../data/examsData';

function ExamPage() {
    const { examId } = useParams();
    const exam = getExamById(examId);
    const allExams = getAllExams();

    if (!exam) {
        return (
            <div className="main-content">
                <div className="content-container">
                    <div className="section-card" style={{ textAlign: 'center', padding: '4rem' }}>
                        <h2>Exam Not Found</h2>
                        <p>The exam you're looking for doesn't exist.</p>
                        <Link to="/" className="btn-primary" style={{ marginTop: '1rem' }}>Go Home</Link>
                    </div>
                </div>
            </div>
        );
    }

    const relatedExams = allExams.filter(e => e.id !== exam.id);

    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-bg">
                    <div className="hero-blob blue"></div>
                    <div className="hero-blob amber"></div>
                </div>
                <div className="hero-container">
                    <div className="hero-content">
                        <div className="hero-main">
                            <div className="hero-badge">
                                <span className="hero-badge-dot"></span>
                                {exam.level}
                            </div>
                            <h1 className="hero-title">
                                {exam.name} <span className="hero-title-highlight">{exam.year}</span>
                            </h1>
                            <p className="hero-description">
                                {exam.description.split('\n\n')[0]}
                            </p>
                            <div className="hero-actions">
                                <Link to="/predictor" className="btn-primary">
                                    <span className="material-symbols-outlined">analytics</span>
                                    Predict Your College
                                </Link>
                                <a href="#" className="btn-secondary">
                                    <span className="material-symbols-outlined">download</span>
                                    Download Syllabus
                                </a>
                            </div>
                        </div>
                        <div className="hero-stats">
                            <div className="stats-card">
                                <div className="stats-grid">
                                    {exam.heroStats.map((stat, index) => (
                                        <div key={index} className="stat-item">
                                            <div className="stat-value">{stat.value}</div>
                                            <div className="stat-label">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <main className="main-content">
                <div className="content-container">
                    <div className="content-grid">
                        {/* Sidebar */}
                        <aside className="sidebar">
                            <div className="sidebar-sticky">
                                <nav className="toc-card">
                                    <div className="toc-header">
                                        <h3 className="toc-title">
                                            <span className="material-symbols-outlined toc-icon">list</span>
                                            Table of Contents
                                        </h3>
                                    </div>
                                    <div className="toc-nav">
                                        <a href="#overview" className="toc-link active">Overview & Highlights</a>
                                        <a href="#dates" className="toc-link">Important Dates</a>
                                        <a href="#pattern" className="toc-link">Exam Pattern</a>
                                        <a href="#eligibility" className="toc-link">Eligibility Criteria</a>
                                        <a href="#related" className="toc-link">Related Exams</a>
                                    </div>
                                </nav>

                                <div className="cta-card">
                                    <div className="cta-bg"></div>
                                    <h4 className="cta-title">Need Admission Help?</h4>
                                    <p className="cta-text">Get personalized counseling from expert mentors based on your rank.</p>
                                    <button className="cta-btn">Book Free Session</button>
                                </div>
                            </div>
                        </aside>

                        {/* Content Area */}
                        <div className="content-area">
                            {/* About Section */}
                            <section className="section-card" id="overview">
                                <div className="section-header">
                                    <span className="section-icon">
                                        <span className="material-symbols-outlined">info</span>
                                    </span>
                                    <h2 className="section-title">About {exam.name} {exam.year}</h2>
                                </div>
                                <div className="section-content">
                                    {exam.description.split('\n\n').map((para, index) => (
                                        <p key={index}>{para}</p>
                                    ))}
                                    <p><strong>Conducting Body:</strong> {exam.conductingBody}</p>
                                    <p><strong>Courses:</strong> {exam.courses.join(', ')}</p>
                                </div>
                            </section>

                            {/* Important Dates Section */}
                            <section className="section-card" id="dates">
                                <div className="section-header">
                                    <span className="section-icon amber">
                                        <span className="material-symbols-outlined">calendar_month</span>
                                    </span>
                                    <h2 className="section-title">Important Dates</h2>
                                </div>
                                <div className="table-container">
                                    <table className="data-table">
                                        <thead>
                                            <tr>
                                                <th>Event</th>
                                                <th>Date</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {exam.importantDates.map((item, index) => (
                                                <tr key={index}>
                                                    <td className="event-name">{item.event}</td>
                                                    <td className="event-date">{item.date}</td>
                                                    <td>
                                                        <span className={`status-badge ${item.status}`}>
                                                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            {/* Exam Pattern Section */}
                            <section className="section-card" id="pattern">
                                <div className="section-header">
                                    <span className="section-icon red">
                                        <span className="material-symbols-outlined">assignment</span>
                                    </span>
                                    <h2 className="section-title">Exam Pattern</h2>
                                </div>
                                <div className="section-content">
                                    <p>{exam.examPattern.overview}</p>
                                </div>
                                <div className="pattern-grid">
                                    {exam.examPattern.papers.map((paper, index) => (
                                        <div key={index} className="pattern-card">
                                            <div className="pattern-card-header">
                                                <span
                                                    className="pattern-icon"
                                                    style={{ backgroundColor: `${paper.color}20`, color: paper.color }}
                                                >
                                                    {paper.icon}
                                                </span>
                                                <h4 className="pattern-card-title">{paper.name}</h4>
                                            </div>
                                            <ul className="pattern-list">
                                                {paper.details.map((detail, idx) => (
                                                    <li key={idx}>{detail}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Eligibility Section */}
                            <section className="section-card" id="eligibility">
                                <div className="section-header">
                                    <span className="section-icon">
                                        <span className="material-symbols-outlined">checklist</span>
                                    </span>
                                    <h2 className="section-title">Eligibility Criteria</h2>
                                </div>
                                <ul className="eligibility-list">
                                    {exam.eligibility.map((item, index) => (
                                        <li key={index} className="eligibility-item">
                                            <span className="eligibility-icon">
                                                <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check</span>
                                            </span>
                                            <div className="eligibility-text">
                                                <h4 className="eligibility-title">{item.title}</h4>
                                                <p className="eligibility-desc">{item.description}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                                {/* Read More Button */}
                                <div className="read-more-section">
                                    <a
                                        href={exam.officialWebsite}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="read-more-btn"
                                    >
                                        <span className="material-symbols-outlined">open_in_new</span>
                                        Read More on Official Website
                                    </a>
                                </div>
                            </section>

                            {/* CTA Banner */}
                            <section className="cta-banner">
                                <div className="cta-banner-bg"></div>
                                <div className="cta-banner-content">
                                    <div className="cta-banner-text">
                                        <h3>Predict Your Admission Chance</h3>
                                        <p>Enter your {exam.name} rank, category, and state to find out which colleges you can get into.</p>
                                    </div>
                                    <Link to="/predictor" className="cta-banner-btn">
                                        Predict Now
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </Link>
                                </div>
                            </section>

                            {/* Related Exams Section */}
                            <section className="section-card" id="related">
                                <h3 style={{
                                    fontWeight: 700,
                                    marginBottom: '1.25rem',
                                    textTransform: 'uppercase',
                                    fontSize: '0.875rem',
                                    letterSpacing: '0.05em',
                                    borderBottom: '1px solid #E5E7EB',
                                    paddingBottom: '0.5rem'
                                }}>
                                    Related Exams
                                </h3>
                                <div className="related-exams">
                                    {relatedExams.map((relExam) => (
                                        <Link
                                            key={relExam.id}
                                            to={`/exams/${relExam.id}`}
                                            className="related-exam-item"
                                        >
                                            <span className={`related-exam-badge exam-badge ${relExam.badgeClass}`}>
                                                {relExam.badgeText}
                                            </span>
                                            <div className="related-exam-info">
                                                <div className="related-exam-name">{relExam.name}</div>
                                                <div className="related-exam-desc">{relExam.level}</div>
                                            </div>
                                            <span className="material-symbols-outlined arrow-icon">chevron_right</span>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}

export default ExamPage;
