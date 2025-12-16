export const examsData = {
  'jee-mains': {
    id: 'jee-mains',
    name: 'JEE Mains',
    fullName: 'Joint Entrance Examination (Main)',
    year: '2026',
    level: 'National Level Exam',
    badgeClass: 'jee',
    badgeText: 'JEE',
    officialWebsite: 'https://jeemain.nta.nic.in/',
    heroStats: [
      { value: '12L+', label: 'Applicants' },
      { value: 'Jan 26', label: 'Exam Date' },
      { value: 'Online', label: 'Mode' },
      { value: '3 Hrs', label: 'Duration' }
    ],
    description: `The Joint Entrance Examination (Main), colloquially known as JEE Main, is an Indian standardized computer-based test for admission to various technical undergraduate programs in engineering, architecture, and planning across colleges in India.

The exam is conducted by the National Testing Agency (NTA). Admission for B.Tech / B.Arch programs in the premier NITs, IIITs, and other Centrally Funded Technical Institutions (CFTIs) is based on the rank secured in the JEE Main.

JEE Main is also the qualifying examination for JEE Advanced, which is the entrance examination for the prestigious Indian Institutes of Technology (IITs).`,
    importantDates: [
      { event: 'Application Start (Session 1)', date: 'Oct 31, 2025', status: 'closed' },
      { event: 'Application Deadline (Session 1)', date: 'Nov 27, 2025', status: 'closed' },
      { event: 'Admit Card Release', date: 'Jan 15, 2026', status: 'upcoming' },
      { event: 'Exam Session 1', date: 'Jan 21 - Jan 30, 2026', status: 'upcoming' },
      { event: 'Exam Session 2', date: 'Apr 2 - Apr 9, 2026', status: 'upcoming' },
      { event: 'Result Declaration', date: 'Feb 12, 2026 (Session 1)', status: 'upcoming' }
    ],
    examPattern: {
      overview: 'JEE Main is conducted in Computer Based Test (CBT) mode with multiple papers for different courses.',
      papers: [
        {
          name: 'Paper 1 (B.E./B.Tech)',
          icon: '🔧',
          color: '#3B82F6',
          details: [
            'Subjects: Physics, Chemistry, Mathematics',
            'Total Questions: 75 (25 per subject)',
            'MCQs: 20 per subject, NVQs: 5 per subject',
            'Total Marks: 300',
            'Duration: 3 hours',
            'Marking: +4 for correct, -1 for wrong'
          ]
        },
        {
          name: 'Paper 2A (B.Arch)',
          icon: '🏛️',
          color: '#8B5CF6',
          details: [
            'Subjects: Mathematics, Aptitude, Drawing',
            'Total Questions: 77 (25 + 50 + 2)',
            'Total Marks: 400',
            'Duration: 3 hours',
            'Drawing: Pen & Paper mode'
          ]
        },
        {
          name: 'Paper 2B (B.Planning)',
          icon: '📐',
          color: '#10B981',
          details: [
            'Subjects: Mathematics, Aptitude, Planning',
            'Total Questions: 100',
            'Total Marks: 400',
            'Duration: 3 hours',
            'All MCQ-based questions'
          ]
        }
      ]
    },
    eligibility: [
      {
        title: 'Educational Qualification',
        description: 'Must have passed Class 12 (10+2) or equivalent in 2024, 2025, or appearing in 2026 with Physics, Mathematics, and Chemistry/Biology as mandatory subjects.'
      },
      {
        title: 'Age Limit',
        description: 'No minimum or maximum age limit specified by NTA for JEE Main 2026.'
      },
      {
        title: 'Number of Attempts',
        description: 'Candidates can appear for 3 consecutive years from the year of passing Class 12. Both sessions (Jan & Apr) count as one attempt.'
      },
      {
        title: 'Minimum Marks for NITs/IIITs',
        description: 'General/EWS/OBC: 75% in Class 12 or top 20 percentile. SC/ST: 65% in Class 12. No minimum marks just to appear for JEE Main.'
      }
    ],
    conductingBody: 'National Testing Agency (NTA)',
    courses: ['B.E.', 'B.Tech', 'B.Arch', 'B.Planning']
  },
  'ts-eamcet': {
    id: 'ts-eamcet',
    name: 'TS EAMCET',
    fullName: 'Telangana State Engineering, Agriculture & Medical Common Entrance Test',
    year: '2025',
    level: 'State Level Exam',
    badgeClass: 'ts',
    badgeText: 'TS',
    officialWebsite: 'https://tgeapcet.nic.in/default.aspx',
    heroStats: [
      { value: '3L+', label: 'Applicants' },
      { value: 'May 25', label: 'Exam Date' },
      { value: 'CBT', label: 'Mode' },
      { value: '3 Hrs', label: 'Duration' }
    ],
    description: `The Telangana State Engineering, Agriculture and Pharmacy Common Entrance Test (TG EAPCET), formerly known as TS EAMCET, is a state-level entrance examination conducted for admission to various undergraduate courses in Engineering, Agriculture, and Pharmacy in colleges across Telangana.

The exam is conducted by Jawaharlal Nehru Technological University (JNTU), Hyderabad on behalf of the Telangana State Council of Higher Education (TSCHE).

TG EAPCET serves as the gateway for students seeking admission to professional courses in Telangana's government, private, and university colleges.`,
    importantDates: [
      { event: 'Notification Release', date: 'Feb 20, 2025', status: 'released' },
      { event: 'Application Start', date: 'Mar 1, 2025', status: 'open' },
      { event: 'Application Deadline (Without Late Fee)', date: 'Apr 4, 2025', status: 'upcoming' },
      { event: 'Admit Card Release', date: 'Apr 19, 2025', status: 'upcoming' },
      { event: 'Exam (Agriculture & Pharmacy)', date: 'Apr 29 - 30, 2025', status: 'upcoming' },
      { event: 'Exam (Engineering)', date: 'May 2 - 5, 2025', status: 'upcoming' },
      { event: 'Answer Key Release', date: 'May 10, 2025', status: 'upcoming' },
      { event: 'Result Declaration', date: 'May 15, 2025', status: 'upcoming' }
    ],
    examPattern: {
      overview: 'TG EAPCET is conducted as Computer Based Test (CBT) in online mode with 160 MCQ questions. No negative marking.',
      papers: [
        {
          name: 'Engineering Stream (MPC)',
          icon: '⚙️',
          color: '#3B82F6',
          details: [
            'Mathematics: 80 Questions',
            'Physics: 40 Questions',
            'Chemistry: 40 Questions',
            'Total: 160 Questions / 160 Marks',
            'Duration: 3 hours (180 minutes)',
            'No Negative Marking'
          ]
        },
        {
          name: 'Agriculture & Pharmacy Stream (BiPC)',
          icon: '🧬',
          color: '#10B981',
          details: [
            'Botany: 40 Questions',
            'Zoology: 40 Questions',
            'Physics: 40 Questions',
            'Chemistry: 40 Questions',
            'Total: 160 Questions / 160 Marks',
            'Duration: 3 hours (180 minutes)'
          ]
        }
      ]
    },
    eligibility: [
      {
        title: 'Nationality & Domicile',
        description: 'Indian Nationals, PIO, or OCI Card holders. Must belong to Telangana/Andhra Pradesh and satisfy local/non-local status requirements.'
      },
      {
        title: 'Educational Qualification',
        description: 'Passed or appearing for Intermediate (10+2) with Mathematics, Physics, Chemistry (for Engineering) or Biology, Physics, Chemistry (for Pharmacy/Agriculture).'
      },
      {
        title: 'Minimum Marks',
        description: '45% marks in qualifying subjects for General category. 40% for reserved categories (SC/ST/BC).'
      },
      {
        title: 'Age Criteria',
        description: 'Engineering & Pharmacy: Minimum 16 years (no upper limit). Agriculture courses: Minimum 17 years, max 22 years (General) / 25 years (SC/ST).'
      },
      {
        title: 'Qualifying Marks in Exam',
        description: 'Minimum 25% marks (40 out of 160) required for ranking. SC/ST candidates exempt from minimum qualifying marks.'
      }
    ],
    conductingBody: 'JNTU Hyderabad on behalf of TSCHE',
    courses: ['B.E.', 'B.Tech', 'B.Pharmacy', 'Pharm.D', 'B.Sc Agriculture']
  },
  'ap-eamcet': {
    id: 'ap-eamcet',
    name: 'AP EAMCET',
    fullName: 'Andhra Pradesh Engineering, Agriculture & Pharmacy Common Entrance Test',
    year: '2025',
    level: 'State Level Exam',
    badgeClass: 'ap',
    badgeText: 'AP',
    officialWebsite: 'https://eapcet-sche.aptonline.in/EAPCET/',
    heroStats: [
      { value: '3L+', label: 'Applicants' },
      { value: 'May 25', label: 'Exam Date' },
      { value: 'CBT', label: 'Mode' },
      { value: '3 Hrs', label: 'Duration' }
    ],
    description: `The Andhra Pradesh Engineering, Agriculture and Pharmacy Common Entrance Test (AP EAPCET), formerly known as AP EAMCET, is a state-level entrance examination conducted for admission to undergraduate professional courses in Engineering, Agriculture, and Pharmacy colleges in Andhra Pradesh.

The exam is conducted by Jawaharlal Nehru Technological University (JNTU), Kakinada on behalf of the Andhra Pradesh State Council of Higher Education (APSCHE).

AP EAPCET is crucial for students seeking admission to government, private, and university engineering colleges across Andhra Pradesh.`,
    importantDates: [
      { event: 'Notification Release', date: 'Mar 12, 2025', status: 'upcoming' },
      { event: 'Application Start', date: 'Mar 15, 2025', status: 'upcoming' },
      { event: 'Application Deadline (Without Late Fee)', date: 'Apr 24, 2025', status: 'upcoming' },
      { event: 'Application (With ₹1000 Late Fee)', date: 'May 1, 2025', status: 'upcoming' },
      { event: 'Hall Ticket Release', date: 'May 12, 2025', status: 'upcoming' },
      { event: 'Exam (Agriculture & Pharmacy)', date: 'May 19 - 20, 2025', status: 'upcoming' },
      { event: 'Exam (Engineering)', date: 'May 21 - 27, 2025', status: 'upcoming' },
      { event: 'Answer Key Release', date: 'May 28, 2025', status: 'upcoming' }
    ],
    examPattern: {
      overview: 'AP EAPCET is conducted as Computer Based Test (CBT) in English, Telugu, and Urdu with 160 MCQ questions. No negative marking.',
      papers: [
        {
          name: 'Engineering Stream (MPC)',
          icon: '⚙️',
          color: '#3B82F6',
          details: [
            'Mathematics: 80 Questions',
            'Physics: 40 Questions',
            'Chemistry: 40 Questions',
            'Total: 160 Questions / 160 Marks',
            'Duration: 3 hours (180 minutes)',
            'No Negative Marking'
          ]
        },
        {
          name: 'Agriculture & Pharmacy Stream (BiPC)',
          icon: '🌿',
          color: '#10B981',
          details: [
            'Botany: 40 Questions',
            'Zoology: 40 Questions',
            'Physics: 40 Questions',
            'Chemistry: 40 Questions',
            'Total: 160 Questions / 160 Marks',
            'Duration: 3 hours (180 minutes)'
          ]
        }
      ]
    },
    eligibility: [
      {
        title: 'Nationality & Domicile',
        description: 'Indian Nationals, PIO, or OCI Card holders. Must satisfy local/non-local status requirements as per AP State guidelines.'
      },
      {
        title: 'Educational Qualification',
        description: 'Passed or appearing for Intermediate (10+2) with Mathematics, Physics, Chemistry (for Engineering) or Biology, Physics, Chemistry (for Pharmacy/Agriculture).'
      },
      {
        title: 'Minimum Marks',
        description: '45% marks in qualifying subjects for General category. 40% for reserved categories (SC/ST/BC).'
      },
      {
        title: 'Age Criteria',
        description: 'Engineering & B.Pharmacy: Minimum 16 years (no upper limit). Agriculture courses: Minimum 17 years, max 22 years (General) / 25 years (SC/ST).'
      }
    ],
    conductingBody: 'JNTU Kakinada on behalf of APSCHE',
    courses: ['B.E.', 'B.Tech', 'B.Pharmacy', 'Pharm.D', 'B.Sc Agriculture', 'B.Sc Horticulture']
  }
};

export const getExamById = (id) => examsData[id];
export const getAllExams = () => Object.values(examsData);
