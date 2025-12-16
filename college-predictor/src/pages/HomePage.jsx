import { Link } from 'react-router-dom';
import { getAllExams } from '../data/examsData';

function HomePage() {
    const exams = getAllExams();

    const examCards = [
        {
            name: 'JEE Advanced',
            description: 'Predict your IIT seat based on your Advanced rank and category.',
            icon: 'engineering',
            color: 'blue',
            link: '/exams/jee-mains',
            linkText: 'Predict Now'
        },
        {
            name: 'JEE Mains',
            description: 'Find NITs, IIITs, and CFTIs suitable for your Mains percentile.',
            icon: 'school',
            color: 'orange',
            link: '/exams/jee-mains',
            linkText: 'Check Colleges'
        },
        {
            name: 'TS EAMCET',
            description: 'Explore top engineering colleges in Telangana by rank.',
            icon: 'map',
            color: 'green',
            link: '/exams/ts-eamcet',
            linkText: 'View Cutoffs'
        },
        {
            name: 'AP EAMCET',
            description: 'Detailed analysis for Andhra Pradesh engineering seats.',
            icon: 'analytics',
            color: 'purple',
            link: '/exams/ap-eamcet',
            linkText: 'Start Prediction'
        }
    ];

    const topColleges = [
        { name: 'IIT Bombay', location: 'Mumbai, Maharashtra', rank: 1, avgPkg: '₹23 LPA', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvIej_TaszpaCTeEplYKcAQlv_RbY8pO6kCQ6ppEFV8O4Rbqc-ap_hwjbD3vDp_Pvcz-wqcIOvIoHU2JcV62xf2iagbemNdVnUj_OZX72dN0uUNbKHcO4j_RGJmjGF5Tz9MG0Y7feUTDIvdAlHYYk7pPj8ex9YroPZuOSN8Np22kGbibiXZS8sNiA_9r_-oXn8g3Yy0FPVVrHrNMjVrcvJoAwbZotkzT59f4L7V7smZO9kkq0HZk8f-aIgAh95Gun8xkIbeRTOvtzF' },
        { name: 'IIT Madras', location: 'Chennai, Tamil Nadu', rank: 4, avgPkg: '₹21 LPA', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuHaheV_hetYHhddE1Jv6O4x3_qtzuc-PRe-NyvUMS4yNxc8FMUhLG63FlkAwd-05auVYUlOLNqS-Mf9ByD5o1cDY7z9aymFiw1Zn0oErY0aqJVmFTvn4P2I2BZQS05lMol5B-jxVCTIuPp8RH7KJZ5kZm2qie5zquDCiGkPEWUaBR4dVPaKBOsLorg9fxQ_ODcwFiqVq4KCSA8Kaaps1bEVyxsnXyOcX9HUsgzHcePyjfrwwRH_QLpET0u_nQ1vL92cNsiaaDxBbL' }
    ];

    const trendingColleges = [
        { name: 'JNTU Hyderabad', type: 'Autonomous', location: 'Hyderabad', badge: 'Govt', rating: 4.2, cutoff: 'TS EAMCET Cutoff: 2500', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBQwYHCGG8CdlUKRqEOcIzAM6mpjauRTcgsAtsbZ098l2KBX1q9e_9q_lqyaFep9b6glbi_zcF4WUXDjfkdA38vR1ht5jxUh8pKaoFHS2fgudkuyRnsTcU8cUt5ortE4xTGF6xvwjpmy8z6dNpQ1B4_bdi3BTibaYry8zEDCsU4wyfke5i5-eH_YZGzXja-PRC87SQSUFXDbZWlg333MP9GT6V6xVwA5Ca0QguqmfGyh8kyOvMZM4faq8FyLbl06jHA2ojfPXqV2eM' },
        { name: 'BITS Pilani', type: 'Deemed', location: 'Hyderabad Campus', badge: 'Pvt', rating: 4.8, cutoff: 'BITSAT Score: 320+', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcV03-OdyLcvzcaiPyMLaEhdOXn3Ni0JB6MAs-D4zSSwcwHMM_pTJ5ixLnSEkL3Ryv0PX1Bh5fi3uFuGKClWxwl03b3ufSdTlcGX71D62hyJVjFpMpOEckwN_78xUQrhUzbAseyFZfu8EGM8oXx7eJuwP6CgO2MddYkCrdTonrkBXAUjDqYPbwbygudN2uEWOrdekgkp4NpAKvyR9ARoHK0stHl4r_gTwJPmZ1ElR5_083j_MDKMaCRnhHbVoq_YceLlw8KCRpIQjS' }
    ];

    const topEnggColleges = [
        { rank: 1, name: 'Indian Institute of Technology, Delhi', location: 'New Delhi, Delhi NCR', nirfRank: 2, highestPkg: '2Cr+' },
        { rank: 2, name: 'National Institute of Technology, Warangal', location: 'Warangal, Telangana', nirfRank: 21, highestPkg: '88LPA' },
        { rank: 3, name: 'Osmania University', location: 'Hyderabad, Telangana', nirfRank: 112, highestPkg: '45LPA' }
    ];

    const examNews = [
        { time: '2 Hours ago', isNew: true, title: 'JEE Advanced 2024 Results Declared: Check Toppers List and Cutoff', desc: 'IIT Madras has released the results. Link active now on jeeadv.ac.in.' },
        { time: 'Yesterday', isNew: false, title: 'TS EAMCET Counseling Phase 1 Dates Revised', desc: 'The first phase of counseling registration date extended to July 15th.' },
        { time: '2 Days ago', isNew: false, title: 'AP EAMCET Rank Cards Released Download Now', desc: 'Students can download their rank cards using hall ticket number.' },
        { time: '4 Days ago', isNew: false, title: 'BITSAT Session 2 Admit Cards Available', desc: 'Slot booking closed. Download admit cards for Aug session.' }
    ];

    return (
        <main className="home-main">
            {/* Hero Section */}
            <section className="home-hero">
                <div className="home-hero-bg">
                    <img
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRAZwvVQJI9wxj1-ypFaay3RlL9IOZw8XDxPABSauMGFh1XZ52vUoH-Qcpps0X0EcqPt6bDe4D5bewccqPS1hatRdosgkIKg61sO1xiJuaF2DlQvslX7J0aWvMe42P71OQhL4UYseSQANYsAJOcpvs1Ip4CnJHDfasMhTxXRGR1S1UntsFP7fyTLga5BbC7Y437cQZdF34EakwDrkRvLI5LQj8XHnl9eCTBrgMUj1X_GEFbMBQs-6o5RVpNKY33E4vbS_4JNUEIrvo"
                        alt="University Campus"
                        className="home-hero-img"
                    />
                </div>
                <div className="home-hero-overlay"></div>
                <div className="home-hero-content">
                    <span className="home-hero-badge">India's #1 College Predictor</span>
                    <h1 className="home-hero-title">
                        Predict Your <span className="highlight">Dream College</span>
                    </h1>
                    <p className="home-hero-subtitle">
                        Use your TS-EAMCET, AP EAMCET, JEE Mains, or Advanced rank to find the best engineering colleges for you.
                    </p>

                    <div className="home-search-wrapper">
                        <div className="home-search-box">
                            <span className="material-symbols-outlined search-icon">search</span>
                            <input
                                type="text"
                                placeholder="Enter Exam Name, College, or Rank..."
                                className="home-search-input"
                            />
                            <select className="home-search-select">
                                <option>All Exams</option>
                                <option>TS EAMCET</option>
                                <option>AP EAMCET</option>
                                <option>JEE Mains</option>
                                <option>JEE Advanced</option>
                            </select>
                            <button className="home-search-btn">Get Prediction</button>
                        </div>
                    </div>

                    <p className="home-popular-links">
                        Popular: <Link to="/exams/jee-mains">IIT Bombay</Link>, <Link to="/exams/ts-eamcet">JNTU Hyderabad</Link>, <Link to="/exams/jee-mains">BITS Pilani</Link>
                    </p>
                </div>
            </section>

            {/* Exam Cards Section */}
            <section className="home-exam-cards">
                <div className="home-container">
                    <div className="exam-cards-grid">
                        {examCards.map((exam, index) => (
                            <Link key={index} to={exam.link} className={`exam-card exam-card-${exam.color}`}>
                                <div className={`exam-card-icon icon-${exam.color}`}>
                                    <span className="material-symbols-outlined">{exam.icon}</span>
                                </div>
                                <h3>{exam.name}</h3>
                                <p>{exam.description}</p>
                                <span className="exam-card-link">
                                    {exam.linkText} <span className="material-symbols-outlined">arrow_forward</span>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Banner */}
            <section className="home-featured">
                <div className="home-container">
                    <div className="featured-banner">
                        <div className="featured-bg" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBCWHRuN8HJLxFzTlBfkOHK7PO4LoAQ5s2TOqBkdsvPA5Ak9A7C6uh3x7cK_tnYi_uYWyKnXyrfuo97yCeBIt23xDPyIULHQSJLPiO3YMyXJIwZsFBwI-uX9hGoRouNwRyHFOUpJ0WUtUAdEUlvu20ve5aT6JrJNl7SlmuKH8BDDMbZTlBWEcdb5Vr8Gv7O6OJN5O4QqkGZlxc80jwCic_gGLQl_qNET_pp_z8tpcqg_o6r-TYLH9g-CA9zqSk6VOxsareOjndXkio6')" }}></div>
                        <div className="featured-content">
                            <span className="featured-badge">Featured</span>
                            <h2>Admissions 2024: <br />Counseling Dates Announced</h2>
                            <p>Get the latest schedule for TS EAMCET and AP EAMCET counseling rounds. Check document verification dates now.</p>
                            <div className="featured-actions">
                                <button className="btn-featured">Read More</button>
                                <button className="btn-featured-outline">View Schedule</button>
                            </div>
                        </div>
                        <div className="featured-dots">
                            <span className="dot active"></span>
                            <span className="dot"></span>
                            <span className="dot"></span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="home-content">
                <div className="home-container">
                    <div className="content-grid-3">
                        {/* Left Content - 2 columns */}
                        <div className="content-main">
                            {/* Best Engineering Colleges */}
                            <div className="content-section">
                                <div className="section-header-row">
                                    <div>
                                        <h2><span className="material-symbols-outlined">workspace_premium</span> Best Engineering Colleges</h2>
                                        <p>Top rated institutions based on placement and infrastructure</p>
                                    </div>
                                    <a href="#" className="view-all-link">View All</a>
                                </div>
                                <div className="colleges-grid">
                                    {topColleges.map((college, index) => (
                                        <div key={index} className="college-card">
                                            <div className="college-card-image">
                                                <img src={college.image} alt={college.name} />
                                                <span className="rank-badge">Rank #{college.rank}</span>
                                            </div>
                                            <div className="college-card-content">
                                                <h3>{college.name}</h3>
                                                <p className="location"><span className="material-symbols-outlined">location_on</span> {college.location}</p>
                                                <div className="college-card-footer">
                                                    <span><b>Avg. Package:</b> {college.avgPkg}</span>
                                                    <a href="#">Details</a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Trending Colleges */}
                            <div className="content-section">
                                <div className="section-header-row">
                                    <div>
                                        <h2><span className="material-symbols-outlined trending">trending_up</span> Trending Colleges</h2>
                                        <p>Most searched colleges this week by students</p>
                                    </div>
                                    <a href="#" className="view-all-link">View All</a>
                                </div>
                                <div className="colleges-grid">
                                    {trendingColleges.map((college, index) => (
                                        <div key={index} className="trending-card">
                                            <div className="trending-card-row">
                                                <div className="trending-image">
                                                    <img src={college.image} alt={college.name} />
                                                </div>
                                                <div className="trending-info">
                                                    <h3>{college.name}</h3>
                                                    <p>{college.type} • {college.location}</p>
                                                    <div className="trending-badges">
                                                        <span className={`badge badge-${college.badge.toLowerCase()}`}>{college.badge}</span>
                                                        <span className="rating">{college.rating} <span className="material-symbols-outlined star">star</span></span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="trending-footer">
                                                <span>{college.cutoff}</span>
                                                <a href="#">Predict</a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Top Engineering Colleges List */}
                            <div className="content-section">
                                <div className="section-header-row">
                                    <div>
                                        <h2><span className="material-symbols-outlined blue">apartment</span> Top Engineering Colleges</h2>
                                    </div>
                                    <a href="#" className="view-all-link">View Ranking</a>
                                </div>
                                <div className="colleges-list">
                                    {topEnggColleges.map((college, index) => (
                                        <div key={index} className="college-list-item">
                                            <div className="college-list-left">
                                                <div className="rank-number">{college.rank}</div>
                                                <div>
                                                    <h4>{college.name}</h4>
                                                    <p>{college.location}</p>
                                                </div>
                                            </div>
                                            <div className="college-list-right">
                                                <div className="nirf">NIRF Rank: {college.nirfRank}</div>
                                                <div className="highest-pkg">Highest PKG: {college.highestPkg}</div>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="list-footer">
                                        <button>Show More Colleges</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar */}
                        <div className="content-sidebar">
                            {/* Latest Exam News */}
                            <div className="sidebar-card news-card">
                                <div className="sidebar-card-header">
                                    <h3><span className="material-symbols-outlined">notifications_active</span> Latest Exam News</h3>
                                </div>
                                <div className="news-list">
                                    {examNews.map((news, index) => (
                                        <div key={index} className={`news-item ${news.isNew ? 'new' : ''}`}>
                                            <div className={`news-dot ${news.isNew ? 'active' : ''}`}></div>
                                            <span className="news-time">{news.time}</span>
                                            <a href="#" className="news-title">{news.title}</a>
                                            <p className="news-desc">{news.desc}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="sidebar-card-footer">
                                    <a href="#">View All Updates</a>
                                </div>
                            </div>

                            {/* Aptitude Test CTA */}
                            <div className="sidebar-cta">
                                <span className="material-symbols-outlined">psychology</span>
                                <h3>Confused about Branch?</h3>
                                <p>Take our free aptitude test to find the engineering branch that suits your personality.</p>
                                <button>Start Test</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Use Section */}
            <section className="home-why">
                <div className="home-container">
                    <div className="why-header">
                        <h2>Why Use College Predictor?</h2>
                        <p>We provide the most accurate and up-to-date data to help you make informed decisions.</p>
                    </div>
                    <div className="why-grid">
                        <div className="why-item">
                            <div className="why-icon blue">
                                <span className="material-symbols-outlined">verified</span>
                            </div>
                            <h3>99% Accuracy</h3>
                            <p>Our algorithms are trained on last 5 years of counseling data to ensure high precision.</p>
                        </div>
                        <div className="why-item">
                            <div className="why-icon amber">
                                <span className="material-symbols-outlined">update</span>
                            </div>
                            <h3>Real-time Updates</h3>
                            <p>We update our database immediately after every round of counseling.</p>
                        </div>
                        <div className="why-item">
                            <div className="why-icon green">
                                <span className="material-symbols-outlined">psychology</span>
                            </div>
                            <h3>Smart Suggestions</h3>
                            <p>Get personalized college options based on your category, region, and preferences.</p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default HomePage;
