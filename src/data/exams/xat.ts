import { ExamInfo } from '../../types';

export const xatVersions: Record<string, ExamInfo> = {
  'XAT-2027': {
    id: 'XAT',
    version: 'XAT-2027',
    name: 'XAT 2027',
    fullName: 'Xavier Aptitude Test 2027',
    fullNameHindi: 'जेवियर एप्टीट्यूड टेस्ट 2027 (ज़ैट)',
    conductingBody: 'XLRI Jamshedpur on behalf of XAMI (Xavier Association of Management Institutes)',
    conductingBodyHindi: 'एक्सएलआरआई जमशेदपुर (XAMI की ओर से)',
    examLevel: 'National Level Management Entrance Examination',
    frequency: 'Once a year (First Sunday of January)',
    mode: 'Computer Based Test (Single afternoon session across India)',
    status: 'APPLICATION CLOSED',
    officialLinks: {
      officialWebsite: 'https://xatonline.in',
      notification: 'https://xatonline.in',
      registration: 'https://xatonline.in',
      syllabus: 'https://xatonline.in',
      admitCard: 'https://xatonline.in',
      result: 'https://xatonline.in',
      scorecard: 'https://xatonline.in',
      admission: 'https://xatonline.in',
      lastVerified: '2026-12-12',
    },
    eligibility: {
      qualification: 'Recognized Bachelor’s degree of minimum three years duration or equivalent in any discipline',
      minimumMarks: 'Pass in Graduation (no strict 50% cutoff for general appearing; university passing rules apply)',
      finalYearEligible: true,
      ageLimit: 'No age limit',
      workExRequired: 'Not mandatory; relevant professional experience valued in XLRI interviews',
      criteriaList: [
        'Recognized Bachelor’s degree of minimum three years duration or equivalent in any discipline.',
        'Candidates completing their final examination by June 10 of the admission year may also apply.',
        'No restriction on the number of attempts or upper age limit.',
        'NRI and foreign candidates can also apply through GMAT / GRE scores within stipulated deadlines.'
      ],
      criteriaListHindi: [
        'किसी भी विषय में न्यूनतम तीन वर्ष की स्नातक डिग्री या समकक्ष योग्यता।',
        'प्रवेश वर्ष के जून तक अपनी अंतिम परीक्षा पूरी करने वाले उम्मीदवार भी आवेदन कर सकते हैं।',
        'प्रयासों की संख्या या अधिकतम आयु सीमा पर कोई प्रतिबंध नहीं है।'
      ]
    },
    pattern: {
      totalQuestions: 95,
      totalDurationMinutes: 180,
      totalMarks: 'Part 1: 75 Marks + Part 2: GK (20 Q, 20 Marks)',
      markingScheme: '+1 for correct in Part 1 & GK; -0.25 for wrong in Part 1; -0.10 for >12 unattempted questions in Part 1; No negative marking in GK',
      negativeMarkingRule: '-0.25 for wrong answer in Part 1. Up to 12 unattempted questions carry zero penalty; -0.10 marks per question is deducted beyond 12 unattempted questions in Part 1. GK has NO negative marking. Essay writing is assessed during GD/PI rounds rather than inside the CBT window.',
      negativeMarkingRuleHindi: 'भाग 1 में गलत उत्तर पर -0.25 अंक। 12 अनुत्तरित प्रश्नों तक कोई दंड नहीं; 12 से अधिक अनुत्तरित प्रश्नों पर -0.10 अंक प्रति प्रश्न की कटौती। GK में कोई नकारात्मक अंकन नहीं है।',
      sections: [
        {
          name: 'Verbal Ability & Logical Reasoning (VALR)',
          nameHindi: 'मौखिक क्षमता और तार्किक तर्क (VALR)',
          questions: 26,
          durationMinutes: 170,
          marksPerQuestion: 1,
          negativeMarks: 0.25,
          isSectionalTimed: false,
          questionType: 'Reading Comprehension, Critical Reasoning, Poem Comprehension, Vocabulary, Grammar, Para Jumbles',
          description: 'Part of 170-minute Part 1 pool. Candidate can distribute time freely across VALR, DM, and QA-DI.'
        },
        {
          name: 'Decision Making (DM)',
          nameHindi: 'निर्णय लेना (Decision Making - DM)',
          questions: 21,
          durationMinutes: 170,
          marksPerQuestion: 1,
          negativeMarks: 0.25,
          isSectionalTimed: false,
          questionType: 'Ethical dilemmas, Business management caselets, HR disputes, Stakeholder prioritization',
          description: 'The defining and unique section of XAT. Tests nuanced managerial judgment.'
        },
        {
          name: 'Quantitative Aptitude & Data Interpretation (QA-DI)',
          nameHindi: 'मात्रात्मक योग्यता और डेटा व्याख्या (QA-DI)',
          questions: 28,
          durationMinutes: 170,
          marksPerQuestion: 1,
          negativeMarks: 0.25,
          isSectionalTimed: false,
          questionType: 'High-level Quant problems, Tables, Caselets, Graphs, Advanced Geometry & Algebra',
          description: 'Comprehensive evaluation of mathematical rigour and multi-step data interpretation.'
        },
        {
          name: 'General Knowledge (GK)',
          nameHindi: 'सामान्य ज्ञान (GK)',
          questions: 20,
          durationMinutes: 10,
          marksPerQuestion: 1,
          negativeMarks: 0,
          isSectionalTimed: true,
          questionType: '20 GK MCQs (8 Static GK + 12 Current Affairs)',
          description: 'Part 2 (10 mins). GK marks do not count toward XAT percentile shortlisting, but are evaluated by XLRI during final PI rounds.'
        }
      ]
    },
    importantDates: {
      notificationDate: 'July 2026',
      applicationStart: 'July 2026',
      applicationEnd: 'December 11, 2026 (Extended Deadline — Closed)',
      correctionWindow: 'Mid-December 2026 (via xatonline.in)',
      admitCardDate: 'December 20, 2026 (Tentative)',
      examDates: 'January 3, 2027 (Sunday, 2:00 PM to 5:00 PM)',
      resultDate: 'Third week of January 2027',
      scorecardValidity: 'Valid for 1 year (Academic Session 2027-2029)',
      lastUpdated: '2026-12-12',
      lastVerified: '2026-12-12'
    },
    admissionSummary: {
      topInstitutes: [
        'XLRI Jamshedpur (BM & HRM)', 'XLRI Delhi-NCR',
        'XIM University (XIMB) Bhubaneswar', 'IMT Ghaziabad',
        'TAPMI Manipal', 'GIM Goa', 'FORE School of Management New Delhi',
        'IRMA Anand', 'MICA Ahmedabad', 'K J Somaiya Institute of Management'
      ],
      selectionStages: [
        'Stage 1: XAT Sectional & Overall Percentile Shortlist (BM & HRM have distinct sectional cutoffs)',
        'Stage 2: Group Discussion (GD) / Personal Interview (PI) + Written Essay Evaluation during interview phase',
        'Stage 3: Final Selection based on XAT Score, Interview, Academic Background, Work Experience, and GK'
      ],
      weightageOverview: 'XLRI gives strong emphasis to Decision Making sectional score and PI communication clarity.'
    },
    historicalCutoffs: [
      { category: 'XLRI BM (Business Management)', percentileScore: 'Overall: 94-96+ %ile (Male: ~94+, Female: ~88+)', remarks: 'Sectional cutoffs apply across VALR, DM, and QADI' },
      { category: 'XLRI HRM (Human Resource Management)', percentileScore: 'Overall: 90-95+ %ile (Male Eng: 92+, Non-Eng: 90+)', remarks: 'Female cutoffs ~84-87%ile; strong weightage on VALR & DM' },
      { category: 'XIMB Bhubaneswar', percentileScore: 'Overall: 90-92+ %ile', remarks: 'Domiciled Odisha candidates have separate criteria' },
      { category: 'IMT Ghaziabad / GIM Goa / TAPMI', percentileScore: 'Overall: 85-90 %ile', remarks: 'Good profile-based shortlists available' }
    ]
  },

  'XAT-2026': {
    id: 'XAT',
    version: 'XAT-2026',
    name: 'XAT 2026',
    fullName: 'Xavier Aptitude Test 2026',
    fullNameHindi: 'जेवियर एप्टीट्यूड टेस्ट 2026 (ज़ैट)',
    conductingBody: 'XLRI Jamshedpur on behalf of XAMI',
    conductingBodyHindi: 'एक्सएलआरआई जमशेदपुर (XAMI की ओर से)',
    examLevel: 'National Level Management Entrance Examination',
    frequency: 'Once a year (First Sunday of January)',
    mode: 'Computer Based Test (Single afternoon session across India)',
    status: 'COMPLETED',
    officialLinks: {
      officialWebsite: 'https://xatonline.in',
      notification: 'https://xatonline.in',
      registration: 'https://xatonline.in',
      syllabus: 'https://xatonline.in',
      admitCard: 'https://xatonline.in',
      result: 'https://xatonline.in',
      scorecard: 'https://xatonline.in',
      admission: 'https://xatonline.in',
      lastVerified: '2026-12-06',
    },
    eligibility: {
      qualification: 'Recognized Bachelor’s degree of minimum three years duration or equivalent',
      minimumMarks: 'Pass in Graduation',
      finalYearEligible: true,
      ageLimit: 'No age limit',
      workExRequired: 'Not mandatory',
      criteriaList: [
        'Recognized Bachelor’s degree of minimum three years duration in any discipline.',
        'Final year graduation students were eligible.'
      ],
      criteriaListHindi: [
        'किसी भी विषय में न्यूनतम तीन वर्ष की स्नातक डिग्री।',
        'स्नातक अंतिम वर्ष के छात्र पात्र थे।'
      ]
    },
    pattern: {
      totalQuestions: 95,
      totalDurationMinutes: 180,
      totalMarks: 'Part 1: 75 Marks + Part 2: GK (20 Q, 20 Marks)',
      markingScheme: '+1 for correct in Part 1 & GK; -0.25 for incorrect; -0.10 for >12 unattempted; 0 in GK',
      negativeMarkingRule: '-0.25 for wrong answer in Part 1; -0.10 beyond 12 unattempted questions. GK had NO negative marking.',
      negativeMarkingRuleHindi: 'भाग 1 में गलत उत्तर पर -0.25; 12 से अधिक अनुत्तरित प्रश्नों पर -0.10; GK में कोई नकारात्मक अंकन नहीं।',
      sections: [
        { name: 'VALR', nameHindi: 'VALR', questions: 26, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Verbal & LR', description: 'Part 1 Pool (170m)' },
        { name: 'Decision Making', nameHindi: 'Decision Making', questions: 21, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Caselets', description: 'Part 1 Pool (170m)' },
        { name: 'QA & DI', nameHindi: 'QA & DI', questions: 28, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Quant & DI', description: 'Part 1 Pool (170m)' },
        { name: 'General Knowledge (GK)', nameHindi: 'सामान्य ज्ञान (GK)', questions: 20, durationMinutes: 10, marksPerQuestion: 1, negativeMarks: 0, isSectionalTimed: true, questionType: '8 Static + 12 Current Affairs', description: 'Part 2 (10m)' }
      ]
    },
    importantDates: {
      notificationDate: 'July 2025',
      applicationStart: 'July 2025',
      applicationEnd: 'December 2025',
      correctionWindow: 'December 2025',
      admitCardDate: 'December 2025',
      examDates: 'January 4, 2026 (2:00 PM to 5:00 PM)',
      resultDate: 'January 16, 2026',
      scorecardValidity: 'Valid for Academic Session 2026-2028',
      lastUpdated: '2026-12-06',
      lastVerified: '2026-12-06'
    },
    admissionSummary: {
      topInstitutes: ['XLRI Jamshedpur, XLRI Delhi-NCR, XIMB, IMT Ghaziabad, GIM Goa, TAPMI'],
      selectionStages: ['XAT Score -> GD/PI-WAT -> Final Offer'],
      weightageOverview: 'Official XLRI 2026 shortlisting criteria applied.'
    },
    historicalCutoffs: [
      { category: 'XLRI BM (Male)', percentileScore: 'Overall: 94.0 %ile', remarks: 'Female / Third Gender: 88.0 %ile' },
      { category: 'XLRI HRM (Male Eng / Non-Eng)', percentileScore: '92.0 %ile / 90.0 %ile', remarks: 'Female Eng: 87.0 %ile | Female Non-Eng: 84.0 %ile' },
      { category: 'XIMB / IMT / GIM', percentileScore: '85-91 %ile', remarks: 'Program-specific cutoffs' }
    ]
  },

  'XAT-2025': {
    id: 'XAT',
    version: 'XAT-2025',
    name: 'XAT 2025',
    fullName: 'Xavier Aptitude Test 2025',
    fullNameHindi: 'जेवियर एप्टीट्यूड टेस्ट 2025',
    conductingBody: 'XLRI Jamshedpur',
    conductingBodyHindi: 'एक्सएलआरआई जमशेदपुर',
    examLevel: 'National Level',
    frequency: 'Once a year',
    mode: 'CBT (Single Slot)',
    status: 'COMPLETED',
    officialLinks: {
      officialWebsite: 'https://xatonline.in',
      notification: 'https://xatonline.in',
      registration: 'https://xatonline.in',
      syllabus: 'https://xatonline.in',
      admitCard: 'https://xatonline.in',
      result: 'https://xatonline.in',
      scorecard: 'https://xatonline.in',
      admission: 'https://xatonline.in',
      lastVerified: '2025-02-01'
    },
    eligibility: {
      qualification: "Bachelor's degree in any discipline",
      minimumMarks: 'Pass marks',
      finalYearEligible: true,
      ageLimit: 'None',
      workExRequired: 'None',
      criteriaList: ['Standard XLRI eligibility fulfilled.'],
      criteriaListHindi: ['मानक पात्रता मानदंड लागू।']
    },
    pattern: {
      totalQuestions: 95,
      totalDurationMinutes: 210,
      totalMarks: '75 Marks (Part 1) + 25 Marks GK (Part 2) + Essay',
      markingScheme: '+1 / -0.25; -0.10 for >8 unattempted; 0 in GK',
      negativeMarkingRule: '-0.25 in Part 1; -0.10 for >8 unattempted; GK no negative',
      negativeMarkingRuleHindi: '-0.25 भाग 1 में; >8 अनुत्तरित पर -0.10; GK में शून्य नकारात्मक।',
      sections: [
        { name: 'VALR', nameHindi: 'VALR', questions: 26, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Verbal & LR', description: 'Part 1' },
        { name: 'Decision Making', nameHindi: 'Decision Making', questions: 21, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Caselets', description: 'Part 1' },
        { name: 'QA & DI', nameHindi: 'QA & DI', questions: 28, durationMinutes: 170, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Quant & DI', description: 'Part 1' },
        { name: 'GK & Essay', nameHindi: 'GK & Essay', questions: 25, durationMinutes: 35, marksPerQuestion: 1, negativeMarks: 0, isSectionalTimed: true, questionType: '25 GK + 1 Essay', description: 'Part 2' }
      ]
    },
    importantDates: {
      notificationDate: 'July 15, 2024',
      applicationStart: 'July 15, 2024',
      applicationEnd: 'December 10, 2024',
      correctionWindow: 'December 15, 2024',
      admitCardDate: 'December 20, 2024',
      examDates: 'January 5, 2025',
      resultDate: 'January 19, 2025',
      scorecardValidity: 'March 31, 2026',
      lastUpdated: '2025-02-01',
      lastVerified: '2025-02-01'
    },
    admissionSummary: {
      topInstitutes: ['XLRI, XIMB, IMT, GIM, TAPMI'],
      selectionStages: ['XAT Score -> GD/PI -> Final Offer'],
      weightageOverview: 'Applied XLRI 2025 admission policy.'
    },
    historicalCutoffs: [
      { category: 'XLRI BM Male Engineer', percentileScore: '96.0%ile (VALR 75, DM 75, QA 86)', remarks: 'BM Program' },
      { category: 'XLRI HRM Male Engineer', percentileScore: '95.0%ile (VALR 80, DM 75, QA 75)', remarks: 'HRM Program' }
    ]
  },

  'XAT-2024': {
    id: 'XAT',
    version: 'XAT-2024',
    name: 'XAT 2024',
    fullName: 'Xavier Aptitude Test 2024',
    fullNameHindi: 'जेवियर एप्टीट्यूड टेस्ट 2024',
    conductingBody: 'XLRI Jamshedpur',
    conductingBodyHindi: 'एक्सएलआरआई जमशेदपुर',
    examLevel: 'National Level',
    frequency: 'Once a year',
    mode: 'CBT (Single Slot)',
    status: 'COMPLETED',
    officialLinks: {
      officialWebsite: 'https://xatonline.in',
      notification: 'https://xatonline.in',
      registration: 'https://xatonline.in',
      syllabus: 'https://xatonline.in',
      admitCard: 'https://xatonline.in',
      result: 'https://xatonline.in',
      scorecard: 'https://xatonline.in',
      admission: 'https://xatonline.in',
      lastVerified: '2024-02-01'
    },
    eligibility: {
      qualification: "Bachelor's degree in any discipline",
      minimumMarks: 'Pass marks',
      finalYearEligible: true,
      ageLimit: 'None',
      workExRequired: 'None',
      criteriaList: ['Standard XLRI eligibility fulfilled.'],
      criteriaListHindi: ['मानक पात्रता मानदंड लागू।']
    },
    pattern: {
      totalQuestions: 95,
      totalDurationMinutes: 210,
      totalMarks: '75 Marks + GK + Essay',
      markingScheme: '+1 / -0.25; -0.10 for >8 unattempted',
      negativeMarkingRule: '-0.25 in Part 1; -0.10 for >8 unattempted',
      negativeMarkingRuleHindi: '-0.25 भाग 1 में; >8 अनुत्तरित पर -0.10',
      sections: [
        { name: 'VALR', nameHindi: 'VALR', questions: 26, durationMinutes: 175, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Verbal & LR', description: 'Part 1' },
        { name: 'Decision Making', nameHindi: 'Decision Making', questions: 22, durationMinutes: 175, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Caselets', description: 'Part 1' },
        { name: 'QA & DI', nameHindi: 'QA & DI', questions: 28, durationMinutes: 175, marksPerQuestion: 1, negativeMarks: 0.25, isSectionalTimed: false, questionType: 'Quant & DI', description: 'Part 1' },
        { name: 'GK & Essay', nameHindi: 'GK & Essay', questions: 25, durationMinutes: 30, marksPerQuestion: 1, negativeMarks: 0, isSectionalTimed: true, questionType: 'GK & Essay', description: 'Part 2' }
      ]
    },
    importantDates: {
      notificationDate: 'July 15, 2023',
      applicationStart: 'July 15, 2023',
      applicationEnd: 'December 10, 2023',
      correctionWindow: 'December 15, 2023',
      admitCardDate: 'December 20, 2023',
      examDates: 'January 7, 2024',
      resultDate: 'January 20, 2024',
      scorecardValidity: 'March 31, 2025',
      lastUpdated: '2024-02-01',
      lastVerified: '2024-02-01'
    },
    admissionSummary: {
      topInstitutes: ['XLRI, XIMB, IMT, GIM, TAPMI'],
      selectionStages: ['XAT Score -> GD/PI -> Final Offer'],
      weightageOverview: 'Applied XLRI 2024 admission policy.'
    },
    historicalCutoffs: [
      { category: 'XLRI BM Male Engineer', percentileScore: '95+ %ile', remarks: 'Cutoff 2024' }
    ]
  }
};
