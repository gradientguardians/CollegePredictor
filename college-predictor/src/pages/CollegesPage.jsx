import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllColleges } from '../data/collegesData';

function CollegesPage() {
    const [examFilter, setExamFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('rank');
    const [currentPage, setCurrentPage] = useState(1);
    const collegesPerPage = 10;

    const allColleges = getAllColleges();

    const filteredColleges = useMemo(() => {
        let result = [...allColleges];

        // Filter by exam type
        if (examFilter === 'ts eamcet') {
            // For TS EAMCET, only show colleges that exclusively accept TS EAMCET (not IITs/NITs)
            result = result.filter(college => college.examCategory === 'ts-state');
        } else if (examFilter === 'ap eamcet') {
            // For AP EAMCET, only show colleges that exclusively accept AP EAMCET (not IITs/NITs)
            result = result.filter(college => college.examCategory === 'ap-state');
        } else if (examFilter !== 'all') {
            // For other exams (JEE Advanced, JEE Mains), use the original logic
            result = result.filter(college =>
                college.examsAccepted.some(exam =>
                    exam.toLowerCase().includes(examFilter.toLowerCase())
                )
            );
        }

        // Filter by college type
        if (typeFilter !== 'all') {
            result = result.filter(college => college.type === typeFilter);
        }

        // Search filter
        if (searchQuery) {
            result = result.filter(college =>
                college.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                college.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                college.location.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort
        if (sortBy === 'rank') {
            result.sort((a, b) => a.nirfRank - b.nirfRank);
        } else if (sortBy === 'fees-low') {
            result.sort((a, b) => parseFloat(a.fees.totalFees) - parseFloat(b.fees.totalFees));
        } else if (sortBy === 'salary') {
            result.sort((a, b) => parseFloat(b.avgSalary) - parseFloat(a.avgSalary));
        }

        return result;
    }, [allColleges, examFilter, typeFilter, searchQuery, sortBy]);

    // Reset to page 1 when filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [examFilter, typeFilter, searchQuery, sortBy]);

    // Pagination calculations
    const totalPages = Math.ceil(filteredColleges.length / collegesPerPage);
    const startIndex = (currentPage - 1) * collegesPerPage;
    const endIndex = startIndex + collegesPerPage;
    const paginatedColleges = filteredColleges.slice(startIndex, endIndex);

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
        }
        return pages;
    };

    return (
        <main className="colleges-main">
            {/* Hero Section */}
            <section className="colleges-hero">
                <div className="colleges-hero-bg"></div>
                <div className="colleges-hero-container">
                    <div className="colleges-breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="material-symbols-outlined">chevron_right</span>
                        <span>Top Colleges</span>
                    </div>
                    <h1>Top Engineering Colleges in India 2025</h1>
                    <p>Find the best engineering colleges for you. Use our comprehensive filters to sort by exam type, rankings, fees, and affiliation. Updated based on NIRF 2025 data.</p>
                </div>
            </section>

            <div className="colleges-content">
                <div className="colleges-container">
                    <div className="colleges-grid-layout">
                        {/* Filters Sidebar */}
                        <aside className="colleges-filters">
                            <div className="filters-header">
                                <span className="material-symbols-outlined">tune</span>
                                <span>Filters</span>
                                <button
                                    className="reset-btn"
                                    onClick={() => {
                                        setExamFilter('all');
                                        setTypeFilter('all');
                                        setSearchQuery('');
                                    }}
                                >
                                    Reset All
                                </button>
                            </div>

                            <div className="filter-section">
                                <h3>Exam Type</h3>
                                <div className="filter-options">
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="exam"
                                            checked={examFilter === 'all'}
                                            onChange={() => setExamFilter('all')}
                                        />
                                        <span>All Exams</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="exam"
                                            checked={examFilter === 'jee advanced'}
                                            onChange={() => setExamFilter('jee advanced')}
                                        />
                                        <span>JEE Advanced (IITs)</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="exam"
                                            checked={examFilter === 'jee mains'}
                                            onChange={() => setExamFilter('jee mains')}
                                        />
                                        <span>JEE Mains (NITs)</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="exam"
                                            checked={examFilter === 'ts eamcet'}
                                            onChange={() => setExamFilter('ts eamcet')}
                                        />
                                        <span>TS EAMCET</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="exam"
                                            checked={examFilter === 'ap eamcet'}
                                            onChange={() => setExamFilter('ap eamcet')}
                                        />
                                        <span>AP EAMCET</span>
                                    </label>
                                </div>
                            </div>

                            <div className="filter-section">
                                <h3>Affiliation</h3>
                                <div className="filter-options">
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="type"
                                            checked={typeFilter === 'all'}
                                            onChange={() => setTypeFilter('all')}
                                        />
                                        <span>All Types</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="type"
                                            checked={typeFilter === 'Government'}
                                            onChange={() => setTypeFilter('Government')}
                                        />
                                        <span>Government</span>
                                    </label>
                                    <label className="filter-option">
                                        <input
                                            type="radio"
                                            name="type"
                                            checked={typeFilter === 'Private'}
                                            onChange={() => setTypeFilter('Private')}
                                        />
                                        <span>Private</span>
                                    </label>
                                </div>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <div className="colleges-list-section">
                            {/* Sort and Search Bar */}
                            <div className="colleges-toolbar">
                                <div className="sort-options">
                                    <span>Rank by:</span>
                                    <button
                                        className={`sort-btn ${sortBy === 'rank' ? 'active' : ''}`}
                                        onClick={() => setSortBy('rank')}
                                    >
                                        NIRF 2025
                                    </button>
                                    <button
                                        className={`sort-btn ${sortBy === 'salary' ? 'active' : ''}`}
                                        onClick={() => setSortBy('salary')}
                                    >
                                        Avg Salary
                                    </button>
                                </div>
                                <div className="search-box-colleges">
                                    <input
                                        type="text"
                                        placeholder="Search college in list..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <span className="material-symbols-outlined">search</span>
                                </div>
                            </div>

                            {/* College List */}
                            <div className="colleges-list">
                                {paginatedColleges.map((college) => (
                                    <div key={college.id} className="college-card-main">
                                        <div className="college-rank-badge">
                                            <span className="rank-number">#{college.nirfRank}</span>
                                            <span className="rank-label">NIRF RANK</span>
                                        </div>

                                        <div className="college-logo">
                                            <img src={college.image} alt={college.shortName} />
                                        </div>

                                        <div className="college-details">
                                            <div className="college-header">
                                                <h3>
                                                    <Link to={`/colleges/${college.id}`}>
                                                        {college.name}
                                                    </Link>
                                                    <span className={`college-type-badge ${college.type.toLowerCase()}`}>
                                                        {college.type}
                                                    </span>
                                                </h3>
                                                <div className="college-meta">
                                                    <span className="rating">
                                                        {college.rating} <span className="material-symbols-outlined">star</span>
                                                        <span className="review-count">({college.reviewCount})</span>
                                                    </span>
                                                    <span className="location">
                                                        <span className="material-symbols-outlined">location_on</span>
                                                        {college.location}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="college-stats">
                                                <div className="stat">
                                                    <span className="stat-label">TOTAL FEES</span>
                                                    <span className="stat-value">₹ {college.fees.totalFees}</span>
                                                </div>
                                                <div className="stat">
                                                    <span className="stat-label">AVG SALARY</span>
                                                    <span className="stat-value">₹ {college.avgSalary}</span>
                                                </div>
                                                <div className="stat">
                                                    <span className="stat-label">EXAMS ACCEPTED</span>
                                                    <span className="stat-value">{college.examsAccepted.join(', ')}</span>
                                                </div>
                                            </div>

                                            <div className="college-actions-row">
                                                <Link to={`/colleges/${college.id}`} className="action-link">Admissions</Link>
                                                <Link to={`/colleges/${college.id}`} className="action-link">Courses</Link>
                                                <Link to={`/colleges/${college.id}`} className="action-link">Placements</Link>
                                            </div>
                                        </div>

                                        <div className="college-buttons">
                                            <a href={college.website} target="_blank" rel="noopener noreferrer" className="btn-brochure">
                                                <span className="material-symbols-outlined">description</span>
                                                Brochure
                                            </a>
                                            <Link to={`/colleges/${college.id}`} className="btn-compare">
                                                <span className="material-symbols-outlined">compare</span>
                                                Compare
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {filteredColleges.length === 0 && (
                                <div className="no-results">
                                    <span className="material-symbols-outlined">search_off</span>
                                    <h3>No colleges found</h3>
                                    <p>Try adjusting your filters or search query</p>
                                </div>
                            )}

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="pagination">
                                    <div className="pagination-info">
                                        Showing {startIndex + 1}-{Math.min(endIndex, filteredColleges.length)} of {filteredColleges.length} colleges
                                    </div>
                                    <div className="pagination-controls">
                                        <button
                                            className="pagination-btn"
                                            onClick={() => setCurrentPage(1)}
                                            disabled={currentPage === 1}
                                        >
                                            <span className="material-symbols-outlined">first_page</span>
                                        </button>
                                        <button
                                            className="pagination-btn"
                                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                            disabled={currentPage === 1}
                                        >
                                            <span className="material-symbols-outlined">chevron_left</span>
                                        </button>

                                        {getPageNumbers().map(page => (
                                            <button
                                                key={page}
                                                className={`pagination-btn pagination-number ${currentPage === page ? 'active' : ''}`}
                                                onClick={() => setCurrentPage(page)}
                                            >
                                                {page}
                                            </button>
                                        ))}

                                        <button
                                            className="pagination-btn"
                                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                            disabled={currentPage === totalPages}
                                        >
                                            <span className="material-symbols-outlined">chevron_right</span>
                                        </button>
                                        <button
                                            className="pagination-btn"
                                            onClick={() => setCurrentPage(totalPages)}
                                            disabled={currentPage === totalPages}
                                        >
                                            <span className="material-symbols-outlined">last_page</span>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default CollegesPage;
