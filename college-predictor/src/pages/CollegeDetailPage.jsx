import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCollegeById, getTopColleges } from '../data/collegesData';

function CollegeDetailPage() {
    const { collegeId } = useParams();
    const [activeTab, setActiveTab] = useState('overview');
    const college = getCollegeById(collegeId);
    const topColleges = getTopColleges(3).filter(c => c.id !== collegeId);

    if (!college) {
        return (
            <main className="main-content">
                <div className="content-container">
                    <div className="section-card" style={{ textAlign: 'center', padding: '4rem' }}>
                        <h1 className="section-title">College Not Found</h1>
                        <p style={{ color: '#6B7280', marginTop: '1rem' }}>
                            The college you're looking for doesn't exist in our database.
                        </p>
                        <Link to="/colleges" className="btn-primary-about" style={{ marginTop: '2rem', display: 'inline-flex' }}>
                            Browse All Colleges
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="college-detail-main">
            {/* Hero Section */}
            <section className="college-detail-hero">
                <div className="college-detail-hero-bg"></div>
                <div className="college-detail-hero-container">
                    <div className="college-detail-breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="material-symbols-outlined">chevron_right</span>
                        <Link to="/colleges">Colleges</Link>
                        <span className="material-symbols-outlined">chevron_right</span>
                        <span>{college.shortName}</span>
                    </div>

                    <div className="college-detail-hero-content">
                        <div className="college-logo-large">
                            <img src={college.image} alt={college.shortName} />
                        </div>
                        <div className="college-hero-info">
                            <h1>{college.name}</h1>
                            <div className="college-hero-meta">
                                <span className="location-badge">
                                    <span className="material-symbols-outlined">location_on</span>
                                    {college.location}, {college.state}
                                </span>
                                <span className="type-badge">{college.type}</span>
                                <span className="rating-badge">
                                    <span className="material-symbols-outlined">star</span>
                                    {college.rating}/5 Rating
                                </span>
                                <span className="match-badge">NIRF #{college.nirfRank}</span>
                            </div>
                        </div>
                    </div>

                    <div className="college-hero-stats">
                        <div className="hero-stat">
                            <span className="label">AVG PACKAGE</span>
                            <span className="value">₹ {college.avgSalary}</span>
                        </div>
                        <div className="hero-stat">
                            <span className="label">HIGHEST PACKAGE</span>
                            <span className="value">₹ {college.highestSalary}</span>
                        </div>
                        <div className="hero-stat">
                            <span className="label">TOTAL FEES</span>
                            <span className="value">₹ {college.fees.totalFees}</span>
                        </div>
                        <div className="hero-stat">
                            <span className="label">EXAMS ACCEPTED</span>
                            <span className="value">{college.examsAccepted.join(', ')}</span>
                        </div>
                        <a href={college.website} target="_blank" rel="noopener noreferrer" className="apply-btn">
                            Apply Now
                        </a>
                    </div>
                </div>
            </section>

            {/* Tabs Navigation */}
            <nav className="college-tabs">
                <div className="college-tabs-container">
                    <button
                        className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                        onClick={() => setActiveTab('overview')}
                    >
                        Overview
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'courses' ? 'active' : ''}`}
                        onClick={() => setActiveTab('courses')}
                    >
                        Courses & Fees
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'cutoff' ? 'active' : ''}`}
                        onClick={() => setActiveTab('cutoff')}
                    >
                        Cutoff
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'placements' ? 'active' : ''}`}
                        onClick={() => setActiveTab('placements')}
                    >
                        Placements
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                        onClick={() => setActiveTab('reviews')}
                    >
                        Reviews
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <div className="college-detail-content">
                <div className="college-detail-container">
                    <div className="college-detail-grid">
                        {/* Left Column - Main Content */}
                        <div className="college-main-content">
                            {/* About Section */}
                            <section className="college-section">
                                <h2>
                                    <span className="material-symbols-outlined">info</span>
                                    About {college.shortName}
                                </h2>
                                <p>{college.about}</p>
                                <div className="highlights-grid">
                                    {college.highlights.map((item, index) => (
                                        <div key={index} className="highlight-item">
                                            <span className="highlight-value">{item.value}</span>
                                            <span className="highlight-label">{item.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Courses Section */}
                            <section className="college-section">
                                <h2>
                                    <span className="material-symbols-outlined">school</span>
                                    Courses Offered at {college.shortName}
                                </h2>
                                <div className="courses-list-detail">
                                    {college.courses.map((course, index) => (
                                        <div key={index} className="course-card-detail">
                                            <div className="course-info">
                                                <h3>{course.name}</h3>
                                                <div className="course-meta">
                                                    <span><span className="material-symbols-outlined">schedule</span> {course.duration}</span>
                                                    <span><span className="material-symbols-outlined">school</span> {course.mode}</span>
                                                </div>
                                            </div>
                                            <div className="course-fees">
                                                <span className="fees-label">Total Fees</span>
                                                <span className="fees-value">₹ {course.fees}</span>
                                                <span className="seats-info">{course.seats} Seats</span>
                                            </div>
                                            <Link to={`/predictor?college=${college.id}`} className="view-details-btn">
                                                View Details <span className="material-symbols-outlined">chevron_right</span>
                                            </Link>
                                        </div>
                                    ))}
                                </div>
                            </section>

                            {/* Placements Section */}
                            <section className="college-section">
                                <h2>
                                    <span className="material-symbols-outlined">work</span>
                                    Placement Highlights (2024)
                                </h2>
                                <div className="placement-stats">
                                    <div className="placement-recruiters">
                                        <h4>TOP RECRUITERS</h4>
                                        <div className="recruiters-grid">
                                            {college.topRecruiters.slice(0, 6).map((recruiter, index) => (
                                                <span key={index} className="recruiter-badge">{recruiter}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="placement-metrics">
                                        <div className="metric">
                                            <span className="metric-label">Placement Rate</span>
                                            <div className="metric-bar">
                                                <div className="metric-fill" style={{ width: `${college.placementRate}%` }}></div>
                                            </div>
                                            <span className="metric-value">{college.placementRate}%</span>
                                        </div>
                                        <div className="metric">
                                            <span className="metric-label">Avg Package</span>
                                            <span className="metric-value-large">₹ {college.avgSalary}</span>
                                        </div>
                                        <div className="metric">
                                            <span className="metric-label">Highest Package</span>
                                            <span className="metric-value-large">₹ {college.highestSalary}</span>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Right Column - Sidebar */}
                        <aside className="college-sidebar">
                            {/* Enquiry Form */}
                            <div className="sidebar-card-college">
                                <h3>Interested in this College?</h3>
                                <form className="enquiry-form">
                                    <input type="text" placeholder="Full Name" />
                                    <input type="email" placeholder="Email Address" />
                                    <input type="tel" placeholder="Mobile Number" />
                                    <label className="checkbox-label">
                                        <input type="checkbox" />
                                        <span>I agree to receive information about this college via Call/WhatsApp</span>
                                    </label>
                                    <button type="submit" className="btn-callback">
                                        Request Callback
                                    </button>
                                    <a href={college.website} target="_blank" rel="noopener noreferrer" className="btn-brochure-full">
                                        Download Brochure
                                    </a>
                                </form>
                            </div>

                            {/* Compare Colleges */}
                            <div className="sidebar-card-college">
                                <h3>
                                    <span className="material-symbols-outlined">compare</span>
                                    Compare Colleges
                                </h3>
                                <div className="compare-list">
                                    {topColleges.map((c) => (
                                        <Link key={c.id} to={`/colleges/${c.id}`} className="compare-item">
                                            <img src={c.image} alt={c.shortName} />
                                            <div>
                                                <span className="compare-name">{c.shortName}</span>
                                                <span className="compare-location">{c.location}</span>
                                            </div>
                                            <button className="add-btn">Add</button>
                                        </Link>
                                    ))}
                                </div>
                                <button className="compare-now-btn">Compare Now</button>
                            </div>

                            {/* Contact Info */}
                            <div className="sidebar-card-college">
                                <h3>
                                    <span className="material-symbols-outlined">contact_phone</span>
                                    Contact Info
                                </h3>
                                <div className="contact-info">
                                    <p><strong>Address:</strong> {college.location}, {college.state}</p>
                                    <a href={college.website} target="_blank" rel="noopener noreferrer" className="website-link">
                                        <span className="material-symbols-outlined">language</span>
                                        Visit Official Website
                                    </a>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default CollegeDetailPage;
