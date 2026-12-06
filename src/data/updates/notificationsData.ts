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
    id: 'notif-cat-2026-answerkey',
    exam: 'CAT',
    title: 'CAT 2026 Provisional Answer Key & Response Sheet Released by IIM Indore',
    titleHindi: 'आईआईएम इंदौर द्वारा कैट 2026 की अनंतिम उत्तर कुंजी और रिस्पांस शीट जारी',
    stage: 'Answer Key',
    date: '2026-12-03',
    status: 'ACTIVE',
    officialUrl: 'https://iimcat.ac.in',
    summary: 'Following the November 29, 2026 CBT exam across 3 slots, IIM Indore released provisional answer keys and candidate response sheets on December 3, 2026. The official objection window will remain open from December 8 to December 10, 2026.',
    summaryHindi: '29 नवंबर 2026 की परीक्षा के बाद आईआईएम इंदौर ने 3 दिसंबर 2026 को अनंतिम उत्तर कुंजी और रिस्पांस शीट जारी की। आपत्ति दर्ज करने की विंडो 8 से 10 दिसंबर 2026 तक खुली रहेगी।'
  },
  {
    id: 'notif-xat-2027-reg-deadline',
    exam: 'XAT',
    title: 'XAT 2027 Registration Closes December 6, 2026 — Exam on January 3, 2027',
    titleHindi: 'ज़ैट 2027 पंजीकरण 6 दिसंबर 2026 को समाप्त — परीक्षा 3 जनवरी 2027 को',
    stage: 'Registration',
    date: '2026-12-06',
    status: 'ACTIVE',
    officialUrl: 'https://xatonline.in',
    summary: 'XLRI Jamshedpur closes online registration for XAT 2027 today (December 6, 2026) at xatonline.in. Admit cards are tentatively scheduled for December 20, 2026 ahead of the January 3, 2027 CBT (2:00 PM – 5:00 PM).',
    summaryHindi: 'एक्सएलआरआई जमशेदपुर द्वारा ज़ैट 2027 का ऑनलाइन पंजीकरण 6 दिसंबर 2026 को समाप्त हो रहा है। प्रवेश पत्र 20 दिसंबर 2026 को जारी होने की संभावना है और परीक्षा 3 जनवरी 2027 को होगी।'
  },
  {
    id: 'notif-snap-2026-admitcard',
    exam: 'SNAP',
    title: 'SNAP 2026 Test 1 Admit Card Releases Dec 7 — Exams on Dec 13, 19 & 26',
    titleHindi: 'स्नैप 2026 टेस्ट 1 एडमिट कार्ड 7 दिसंबर को — परीक्षा 13, 19 और 26 दिसंबर को',
    stage: 'Admit Card',
    date: '2026-12-06',
    status: 'ACTIVE',
    officialUrl: 'https://www.snaptest.org',
    summary: 'Following registration closure on November 30, 2026, SIU releases SNAP Test 1 admit cards on December 7 (exam Dec 13), Test 2 admit cards on Dec 11 (exam Dec 19), and Test 3 admit cards on Dec 18 (exam Dec 26). Results are slated for January 12, 2027.',
    summaryHindi: '30 नवंबर को पंजीकरण बंद होने के बाद, एसआईयू 7 दिसंबर को टेस्ट 1 (परीक्षा 13 दिसंबर), 11 दिसंबर को टेस्ट 2 (परीक्षा 19 दिसंबर) और 18 दिसंबर को टेस्ट 3 (परीक्षा 26 दिसंबर) के एडमिट कार्ड जारी करेगा।'
  },
  {
    id: 'notif-nmat-2026-exam-window',
    exam: 'NMAT',
    title: 'NMAT 2026 Exam Window Active Until Dec 20 — Retakes Open Till Dec 17',
    titleHindi: 'एनमैट 2026 परीक्षा विंडो 20 दिसंबर तक सक्रिय — रीटेक बुकिंग 17 दिसंबर तक',
    stage: 'Exam',
    date: '2026-12-06',
    status: 'ACTIVE',
    officialUrl: 'https://www.mba.com/exams/nmat',
    summary: 'GMAC’s NMAT 2026 testing window runs from November 2 through December 20, 2026. Candidates can book retakes (15-day gap rule, max 3 attempts) or reschedule slots via mba.com through December 17, 2026.',
    summaryHindi: 'एनमैट 2026 की परीक्षा विंडो 2 नवंबर से 20 दिसंबर 2026 तक सक्रिय है। उम्मीदवार 17 दिसंबर 2026 तक mba.com पर रीटेक या स्लॉट पुनर्निर्धारण कर सकते हैं।'
  }
];
