export interface NotificationItem {
  id: string;
  exam: 'CAT' | 'XAT' | 'SNAP' | 'NMAT';
  title: string;
  titleHindi: string;
  stage: 
    | 'Notification' 
    | 'Registration' 
    | 'Correction' 
    | 'Admit Card' 
    | 'Exam' 
    | 'Answer Key' 
    | 'Result' 
    | 'Scorecard' 
    | 'Interview' 
    | 'Admission';
  date: string;
  status: 'ACTIVE' | 'UPCOMING' | 'CLOSED';
  officialUrl: string;
  summary: string;
  summaryHindi: string;
}

export const notificationsData: NotificationItem[] = [
  {
    id: 'notif-snap-2026-admitcard',
    exam: 'SNAP',
    title: 'SNAP 2026 Test 1 (Dec 13) & Test 2 (Dec 19) Admit Cards Live on snaptest.org',
    titleHindi: 'स्नैप 2026 टेस्ट 1 (13 दिसंबर) और टेस्ट 2 (19 दिसंबर) एडमिट कार्ड लाइव',
    stage: 'Exam',
    date: '2026-12-13',
    status: 'ACTIVE',
    officialUrl: 'https://www.snaptest.org',
    summary: 'SNAP Test 1 admit cards (Dec 7) and Test 2 admit cards (Dec 11) are live on snaptest.org ahead of Test 1 on Dec 13, Test 2 on Dec 19, and Test 3 on Dec 26 (admit card Dec 18). Carry a color A4 printout and valid photo ID.',
    summaryHindi: 'स्नैप टेस्ट 1 (13 दिसंबर) और टेस्ट 2 (19 दिसंबर) के एडमिट कार्ड snaptest.org पर जारी हो चुके हैं। परीक्षा केंद्र पर रंगीन A4 प्रिंटआउट और वैध फोटो पहचान पत्र ले जाना अनिवार्य है।'
  },
  {
    id: 'notif-cat-2026-answerkey',
    exam: 'CAT',
    title: 'CAT 2026 Objection Window Closed (Dec 10) — Final Answer Key Awaited',
    titleHindi: 'कैट 2026 आपत्ति विंडो बंद (10 दिसंबर) — अंतिम उत्तर कुंजी शीघ्र जारी होगी',
    stage: 'Answer Key',
    date: '2026-12-11',
    status: 'ACTIVE',
    officialUrl: 'https://iimcat.ac.in',
    summary: 'IIM Indore closed the CAT 2026 provisional answer key objection window on December 10, 2026 (11:55 PM; ₹1,500 per challenge). Subject experts are reviewing challenges ahead of the final answer key and late-Dec / Jan result.',
    summaryHindi: 'आईआईएम इंदौर ने 10 दिसंबर 2026 को कैट 2026 की आपत्ति विंडो बंद कर दी है। अब विषय विशेषज्ञ आपत्तियों की समीक्षा कर रहे हैं जिसके बाद अंतिम उत्तर कुंजी और परिणाम घोषित होंगे।'
  },
  {
    id: 'notif-xat-2027-reg-deadline',
    exam: 'XAT',
    title: 'XAT 2027 Extended Registration Closed Dec 11 — Admit Card Expected Dec 20',
    titleHindi: 'ज़ैट 2027 पंजीकरण 11 दिसंबर को बंद — एडमिट कार्ड 20 दिसंबर को संभावित',
    stage: 'Admit Card',
    date: '2026-12-11',
    status: 'UPCOMING',
    officialUrl: 'https://xatonline.in',
    summary: 'XLRI Jamshedpur closed the extended XAT 2027 registration window on December 11, 2026 at xatonline.in. Admit cards are tentatively scheduled for December 20, 2026 ahead of the January 3, 2027 exam (2:00 PM – 5:00 PM).',
    summaryHindi: 'एक्सएलआरआई जमशेदपुर ने 11 दिसंबर 2026 को ज़ैट 2027 पंजीकरण समाप्त किया। प्रवेश पत्र 20 दिसंबर को संभावित हैं और परीक्षा 3 जनवरी 2027 को होगी।'
  },
  {
    id: 'notif-nmat-2026-exam-window',
    exam: 'NMAT',
    title: 'NMAT 2026 Exam Window Active Until Dec 20 — Retakes Open Till Dec 17',
    titleHindi: 'एनमैट 2026 परीक्षा विंडो 20 दिसंबर तक सक्रिय — रीटेक बुकिंग 17 दिसंबर तक',
    stage: 'Exam',
    date: '2026-12-12',
    status: 'ACTIVE',
    officialUrl: 'https://www.mba.com/exams/nmat',
    summary: 'GMAC’s NMAT 2026 testing window runs from November 2 through December 20, 2026. Candidates can book retakes (15-day gap rule, max 3 attempts) or reschedule slots via mba.com through December 17, 2026.',
    summaryHindi: 'एनमैट 2026 की परीक्षा विंडो 2 नवंबर से 20 दिसंबर 2026 तक सक्रिय है। उम्मीदवार 17 दिसंबर 2026 तक mba.com पर रीटेक या स्लॉट पुनर्निर्धारण कर सकते हैं।'
  }
];
