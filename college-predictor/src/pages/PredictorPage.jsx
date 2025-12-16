import { useState } from 'react';

function PredictorPage() {
    const [selectedExam, setSelectedExam] = useState('jee-mains');
    const [rank, setRank] = useState('');
    const [category, setCategory] = useState('General / Open');
    const [round, setRound] = useState('Round 1');
    const [gender, setGender] = useState('Neutral / Male');

    const examOptions = [
        { id: 'jee-mains', name: 'JEE Mains', icon: 'engineering' },
        { id: 'jee-adv', name: 'JEE Advanced', icon: 'science' },
        { id: 'ts-eamcet', name: 'TS EAMCET', icon: 'location_on' },
        { id: 'ap-eamcet', name: 'AP EAMCET', icon: 'map' }
    ];

    const topColleges = [
        { name: 'IIT Bombay', branch: 'Computer Science', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9_0pkbSO1FunW7xpZHvXgnx0F-Fz6dcLvDixhVq7Q0f7IFpPqtjqTTvFEUstjY8sqXI6Lwc1aD6A4waf3VvKxRXQdW4GQSdg2DWhy3-O0SrBJiov0T1lwMFm_-oBRK9nsi8qVulqO6zn1mq-0M1NHxdCDo-HTw5-BzvPmJOWl6qH4DCqwDDqjLqyPcly2lpU0n94uzQC3coAG691h6yZpndN1jVVLaT4OT05rZ5E9_yFC82zV2hDziqDyaoTfEfMqTAsOeYLZdWHr' },
        { name: 'NIT Trichy', branch: 'Mechanical Eng.', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKD1VuE26Leslv7WyzyuqeMHTN_kI9_ycnCc8Ve8rASfPN1iU_crkxVqdWzgduO0AySWhRyNBxaBpdu-0z4MhkDKrKVGtRcllpPajaH5zMG1D7zuZcv5TCB084kQDXcywtAJznQL_lXFuCddfdKuQw29hqY4sbEEaEpWD3-99Jl51f6Vql95vSrY3TAvkB7I_3XuPYowyEEhYU2C5mjRCQV90nh8ZMfL1y53M79I8bpGMJa8R1dlsNfSEk-mE0mWsy1negUvtSsiyk' },
        { name: 'BITS Pilani', branch: 'Electronics', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDV0o6xdvbZcA82EfvkY2gtCkE50CA5wAXgEceMvGIKt71H1WokiK5kfnek7bQVLNirrGs4Wsqod9PNU50LNLjxuxs-iMyfF_AJga7rlYhSm4U0iISLDJPFlm8LuluSbFT9WqViuMacKzjpqc82no0UPgom10XnHR-6HVwy_-Eq5Q0SErR0rrzbGqbyXBm_fDxNDrPsDEGFjHjutO-IYm5PjhAbq4qltd75HPzMiwofwGKLHsvPDMuzv3ABA01V4D2Bi3kKFhI7hN88' }
    ];

    const handlePredict = () => {
        alert(`Predicting colleges for:\nExam: ${selectedExam}\nRank: ${rank}\nCategory: ${category}\nRound: ${round}\nGender: ${gender}`);
    };

    return (
        <main className="predictor-main">
            {/* Background Elements */}
            <div className="predictor-bg">
                <div className="predictor-bg-top"></div>
                <div className="predictor-blob blue"></div>
                <div className="predictor-blob amber"></div>
            </div>

            <div className="predictor-container">
                {/* Header Section */}
                <div className="predictor-header">
                    <h1>Find Your Dream College</h1>
                    <p>Enter your rank and details below to see which colleges you have the best chance of getting into for TS-EAMCET, AP EAMCET, JEE Mains, and Advanced.</p>
                </div>

                <div className="predictor-grid">
                    {/* Main Form */}
                    <div className="predictor-form-wrapper">
                        <div className="predictor-card">
                            <div className="predictor-card-header">
                                <div className="predictor-card-title">
                                    <span className="material-symbols-outlined">tune</span>
                                    <h2>Prediction Parameters</h2>
                                </div>
                                <span className="predictor-badge">Updated for 2024-25</span>
                            </div>

                            <form className="predictor-form">
                                {/* Step 1: Select Exam */}
                                <div className="form-section">
                                    <label className="form-label">
                                        <span className="step-number">1</span>
                                        Select Entrance Exam
                                    </label>
                                    <div className="exam-options">
                                        {examOptions.map((exam) => (
                                            <label
                                                key={exam.id}
                                                className={`exam-option ${selectedExam === exam.id ? 'selected' : ''}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="exam"
                                                    value={exam.id}
                                                    checked={selectedExam === exam.id}
                                                    onChange={(e) => setSelectedExam(e.target.value)}
                                                />
                                                <span className="material-symbols-outlined exam-icon">{exam.icon}</span>
                                                <span className="exam-name">{exam.name}</span>
                                                {selectedExam === exam.id && <span className="selected-dot"></span>}
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Step 2 & 3: Rank and Category */}
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="rank">
                                            <span className="step-number">2</span>
                                            Enter Your Rank
                                        </label>
                                        <div className="input-wrapper">
                                            <span className="input-prefix">#</span>
                                            <input
                                                type="number"
                                                id="rank"
                                                value={rank}
                                                onChange={(e) => setRank(e.target.value)}
                                                placeholder="e.g. 15400"
                                                className="form-input with-prefix"
                                            />
                                        </div>
                                        <p className="input-hint">Enter your All India or State rank based on exam.</p>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="category">
                                            <span className="step-number">3</span>
                                            Category / Caste
                                        </label>
                                        <select
                                            id="category"
                                            value={category}
                                            onChange={(e) => setCategory(e.target.value)}
                                            className="form-select"
                                        >
                                            <option>General / Open</option>
                                            <option>OBC - NCL</option>
                                            <option>SC</option>
                                            <option>ST</option>
                                            <option>EWS</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Step 4 & 5: Round and Gender */}
                                <div className="form-row">
                                    <div className="form-group">
                                        <label className="form-label" htmlFor="round">
                                            <span className="step-number">4</span>
                                            Counselling Round
                                        </label>
                                        <select
                                            id="round"
                                            value={round}
                                            onChange={(e) => setRound(e.target.value)}
                                            className="form-select"
                                        >
                                            <option>Round 1</option>
                                            <option>Round 2</option>
                                            <option>Round 3</option>
                                            <option>Mop-up Round</option>
                                            <option>Spot Admission</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label" htmlFor="gender">
                                            <span className="step-number">5</span>
                                            Gender
                                        </label>
                                        <select
                                            id="gender"
                                            value={gender}
                                            onChange={(e) => setGender(e.target.value)}
                                            className="form-select"
                                        >
                                            <option>Neutral / Male</option>
                                            <option>Female (Supernumerary)</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="form-actions">
                                    <button type="button" className="btn-predict" onClick={handlePredict}>
                                        <span className="material-symbols-outlined">auto_awesome</span>
                                        Predict Colleges
                                    </button>
                                    <button type="button" className="btn-download">
                                        <span className="material-symbols-outlined">download</span>
                                        Download Report
                                    </button>
                                </div>

                                <p className="form-disclaimer">
                                    By clicking predict, you agree to our Terms of Service. Results are based on previous year cutoff data.
                                </p>
                            </form>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="predictor-sidebar">
                        {/* Why Use This Tool */}
                        <div className="predictor-sidebar-card">
                            <h3 className="sidebar-title">
                                <span className="material-symbols-outlined icon-yellow">lightbulb</span>
                                Why use this tool?
                            </h3>
                            <ul className="benefits-list">
                                <li>
                                    <span className="material-symbols-outlined check-icon">check_circle</span>
                                    <span>Detailed analysis of last 3 years opening & closing ranks.</span>
                                </li>
                                <li>
                                    <span className="material-symbols-outlined check-icon">check_circle</span>
                                    <span>Category-wise breakdown including reserved seats.</span>
                                </li>
                                <li>
                                    <span className="material-symbols-outlined check-icon">check_circle</span>
                                    <span>Branch-specific predictions (CSE, ECE, Mech, etc).</span>
                                </li>
                            </ul>
                        </div>

                        {/* Database Stats */}
                        <div className="stats-card">
                            <div className="stats-blob"></div>
                            <div className="stats-header">
                                <h3>Database Stats</h3>
                                <span className="material-symbols-outlined">database</span>
                            </div>
                            <div className="stats-grid">
                                <div className="stat-box">
                                    <div className="stat-value">400+</div>
                                    <div className="stat-label">Colleges</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-value">50k+</div>
                                    <div className="stat-label">Cutoff Records</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-value">15+</div>
                                    <div className="stat-label">Entrance Exams</div>
                                </div>
                                <div className="stat-box">
                                    <div className="stat-value">98%</div>
                                    <div className="stat-label">Accuracy</div>
                                </div>
                            </div>
                        </div>

                        {/* Top Searched Colleges */}
                        <div className="predictor-sidebar-card">
                            <h3 className="sidebar-section-title">Top Searched Colleges</h3>
                            <div className="top-colleges-list">
                                {topColleges.map((college, index) => (
                                    <div key={index} className="college-item">
                                        <img src={college.image} alt={college.name} className="college-img" />
                                        <div className="college-info">
                                            <div className="college-name">{college.name}</div>
                                            <div className="college-branch">{college.branch}</div>
                                        </div>
                                        <span className="material-symbols-outlined arrow">chevron_right</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default PredictorPage;
