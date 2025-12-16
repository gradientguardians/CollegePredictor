import { useState } from 'react';
import { Link } from 'react-router-dom';

function AboutPage() {
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    const methodologySteps = [
        {
            icon: 'input',
            title: 'Data Input',
            description: 'We collect your specific details including entrance exam rank, category (caste), region, and specific round preferences.',
            color: 'blue'
        },
        {
            icon: 'analytics',
            title: 'Historical Analysis',
            description: 'Our system cross-references your profile against 5+ years of official cutoff data from JoSAA, CSAB, and state counseling boards.',
            color: 'orange'
        },
        {
            icon: 'school',
            title: 'Smart Prediction',
            description: 'Receive a tailored list of "Safe", "Moderate", and "Ambitious" college options sorted by your preferred branches.',
            color: 'green'
        }
    ];

    const trustPoints = [
        {
            icon: 'verified',
            title: 'Official Data Sources',
            description: 'We only use verified data released by official counseling authorities like APSCHE, TSCHE, and NTA.',
            color: 'blue'
        },
        {
            icon: 'category',
            title: 'Comprehensive Category Support',
            description: 'Detailed breakdowns for OC, BC-A/B/C/D/E, SC, ST, and EWS categories, including gender-specific quotas.',
            color: 'orange'
        },
        {
            icon: 'update',
            title: 'Real-time Updates',
            description: 'Our database is updated immediately after every counseling round results are declared.',
            color: 'green'
        }
    ];

    const teamMembers = [
        {
            name: 'Rahul Verma',
            role: 'Founder & Lead Data Scientist',
            description: 'IIT Bombay Alumnus with a vision to democratize education guidance through data.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDozF-l0kAro2Q3ooVg8gdcHEvSUo_kAzS3ZWlPmK-f5s9ZNB8vN7R9oTMJ0NeDENbt68IUr3YOUqqKdntmEu9Vmbl2Gx3kfzs_WqwEM-qbI6FKv7K7QxrRYnZw3R894EPv-FU91oiS3iwycsDEtZivFfsPng3U0k8uXwLXQLzabtdQ25hd9zxv1cz-YX7Bi575XXnmwUb624OajQD0cHi7a7oRmdw-A9eaorB-BrADSSMsP24LOL7Q4LWJN4p_xxbqyb0tCmgnN9Tn'
        },
        {
            name: 'Priya Reddy',
            role: 'Head of Counseling',
            description: '10+ years experience in EAMCET and JEE counseling processes.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5iPtArw4tNsaFyz170ouWxiiDcWJ3NarjsuMdDM-jQCogMZqEfs60Zpu4dYTFV3jo1ukXkdvFR-D8hzS2QFLGH1xjkuFCyUN9RR_7JaYkggvSYcyyd_ZljgD2ZKpugSvp0v42mgpqGy3cc8wJHYVjjtMLWTKKWioZzSMNl540ekBp35ndh4i97-eY0fC1zGk75Y7l1oEJuoje-cysrbLa5XsbnDlhWDUvJo0wXort5p_l7xcX2KwyGONlap4NFHWlmjUT9t6Xo8pN'
        },
        {
            name: 'Karthik Rao',
            role: 'Tech Lead',
            description: 'Building scalable systems to handle lakhs of student queries seamlessly.',
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxnTvlaPVLPI8kQ8fza-f5Gzn1KjaKMN6JFsC1FILMzsbDUnzJHbN0ojtO0BzL8-SV5lJp3SWHR1jjGxGUdzDOuRJ5ycfioQ00Wdwv6uaIae2B2E23pm8KPXKR2i96dklrSOgMeqm6cgqDQ3LwQWIH_7S6JXJ_bHckBMEDmz6UD7z20C9X7B37XgzeAfyxlJ8L0I-A8F-XeUOLqvYlfHOOhopNDDbmYhh_4MWijMKXY3rY19M8pvLdq2gcmBzm91S_zaHk6xJSbD8H'
        }
    ];

    const faqs = [
        {
            question: 'How accurate is the college predictor?',
            answer: 'Our predictor is highly accurate as it relies on official cutoff data from previous years. However, cutoffs can vary slightly each year due to factors like exam difficulty and the number of applicants. We provide a range of "Safe" to "Ambitious" options to help you plan better.'
        },
        {
            question: 'Which exams are supported?',
            answer: 'Currently, we support predictions for TS-EAMCET, AP EAMCET, JEE Mains (for NITs, IIITs, GFTIs), and JEE Advanced (for IITs). We are working on adding more state-level entrance exams soon.'
        },
        {
            question: 'Do you consider reservation categories?',
            answer: 'Yes, absolutely. Our algorithm takes into account all major reservation categories including SC, ST, OBC-NCL, EWS, and PwD, as well as specific state categories like BC-A/B/C/D/E for Andhra Pradesh and Telangana.'
        },
        {
            question: 'Is this service free to use?',
            answer: 'We offer a basic version that is completely free. For advanced features like round-wise analysis, trend reports, and personalized counseling support, we offer a premium subscription.'
        }
    ];

    return (
        <main className="about-main">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="about-hero-bg">
                    <div className="about-blob blue"></div>
                    <div className="about-blob amber"></div>
                </div>
                <div className="about-hero-container">
                    <div className="about-hero-grid">
                        <div className="about-hero-content">
                            <div className="about-hero-badge">
                                <span className="badge-dot"></span>
                                Empowering Students
                            </div>
                            <h1>
                                Empowering your<br />
                                <span className="highlight">academic future</span>
                            </h1>
                            <p>
                                We bridge the gap between your rank and your dream college. Our advanced algorithm analyzes years of cutoff data from TS-EAMCET, AP EAMCET, JEE Mains, and JEE Advanced to give you the most accurate predictions.
                            </p>
                            <div className="about-hero-actions">
                                <Link to="/predictor" className="btn-primary-about">
                                    <span className="material-symbols-outlined">analytics</span>
                                    Start Predicting
                                </Link>
                                <a href="#methodology" className="btn-secondary-about">
                                    Learn More
                                </a>
                            </div>
                        </div>
                        <div className="about-hero-image">
                            <div className="image-wrapper">
                                <img
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwsC7IqmfxnAuSbmq33CEDJ9DRB_tLKYZsJyZR-9BRzo1yKFlWyM9-4Hz0GnqdnRJ5iUTKMvXJbfEAqjecM4Q5l6eMgmKcidW9xlU1xbi3WWK00FFjhNm1dfj3_8PDmdjp77bbe-2-264ZhWNG-Np2F6qtEaHF-0A72kSRvHJ9AtYtkAQKcteNCIrEWzLNnADdb1hcUZEIFEpHn28iYHUnRMOMG-w_M_ZhPK-fvD9GIR84mfD2vDj2y1f_LGSnqdsSUljvTJRpQQ-N"
                                    alt="Students studying"
                                />
                                <div className="image-overlay"></div>
                                <div className="image-stat">
                                    <div>
                                        <p className="stat-label">Predictions Made</p>
                                        <p className="stat-value">100,000+</p>
                                    </div>
                                    <div className="stat-icon">
                                        <span className="material-symbols-outlined">trending_up</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section className="about-methodology" id="methodology">
                <div className="about-container">
                    <div className="section-header-center">
                        <span className="section-label">Methodology</span>
                        <h2>How Our Prediction Works</h2>
                        <p>We use a data-driven approach to ensure you get realistic and actionable insights into your admission chances.</p>
                    </div>
                    <div className="methodology-grid">
                        {methodologySteps.map((step, index) => (
                            <div key={index} className={`methodology-card border-${step.color}`}>
                                <div className={`methodology-icon icon-${step.color}`}>
                                    <span className="material-symbols-outlined">{step.icon}</span>
                                </div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="about-trust">
                <div className="about-container">
                    <div className="trust-grid">
                        <div className="trust-content">
                            <h2>Why students trust us</h2>
                            <p className="trust-intro">Navigating college admissions is stressful. We simplify the chaos with transparency and precision.</p>
                            <div className="trust-points">
                                {trustPoints.map((point, index) => (
                                    <div key={index} className="trust-point">
                                        <div className={`trust-icon icon-${point.color}`}>
                                            <span className="material-symbols-outlined">{point.icon}</span>
                                        </div>
                                        <div>
                                            <h3>{point.title}</h3>
                                            <p>{point.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="trust-image">
                            <div className="trust-image-glow"></div>
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn3u1jOnsbzwDzC4RnzLuqPI81lDU4sh2vUcji5xBebx2Q9MGlFepWZQmVjVTo1Sy3Bcc_vCZm_YRlP3DP-hpad6Z4Ras_DqoLF7vfaWtKSERMUBXwb9KiAUUzFuvBAdaJ0vh9H4kGVVzAWyIRdm2esNBOS3OGzv2jW-HB9fY_z5AMa3H_cxF-U1RxLbU0qA3YIHHc74Fx83khz1rL8Xi1gMa9Am3ELRuK2AZO8g_alfqvFGr1BOy0UxrCZgi2OrMuMrczPt1TPLKv"
                                alt="Students collaborating"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="about-stats">
                <div className="about-container">
                    <div className="stats-banner">
                        <div className="stats-blob-left"></div>
                        <div className="stats-blob-right"></div>
                        <div className="stats-content">
                            <h2>Trusted by thousands of aspirants</h2>
                            <p>Our platform processes millions of data points to serve students across India.</p>
                        </div>
                        <div className="stats-boxes">
                            <div className="stat-box-about">
                                <div className="stat-number">500+</div>
                                <div className="stat-title">Colleges Tracked</div>
                            </div>
                            <div className="stat-box-about">
                                <div className="stat-number">100k+</div>
                                <div className="stat-title">Predictions Generated</div>
                            </div>
                            <div className="stat-box-about">
                                <div className="stat-number">96%</div>
                                <div className="stat-title">Accuracy Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="about-team">
                <div className="about-container">
                    <div className="section-header-center">
                        <h2>Meet Our Team</h2>
                        <p>Passionate educators and engineers dedicated to your success.</p>
                    </div>
                    <div className="team-grid">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="team-card">
                                <div className="team-image-wrapper">
                                    <div className="team-image-glow"></div>
                                    <img src={member.image} alt={member.name} />
                                </div>
                                <div className="team-info">
                                    <h3>{member.name}</h3>
                                    <span className="team-role">{member.role}</span>
                                    <p>{member.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="about-faq">
                <div className="about-container-narrow">
                    <h2>Frequently Asked Questions</h2>
                    <div className="faq-list">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openFaq === index ? 'open' : ''}`}
                            >
                                <button
                                    className="faq-question"
                                    onClick={() => toggleFaq(index)}
                                >
                                    <span>{faq.question}</span>
                                    <span className="faq-toggle">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M6 9l6 6 6-6" />
                                        </svg>
                                    </span>
                                </button>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default AboutPage;
