import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH22_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-865',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Health Awareness target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-13',
    subtopic: 'World Sight Day (Second Thursday of October — IAPB / WHO)',
    question:
      'Coordinated globally by the International Agency for the Prevention of Blindness (IAPB) under WHO’s VISION 2020 legacy to combat avoidable blindness, when is **World Sight Day** observed each year?',
    questionNe:
      'रोकथाम गर्न सकिने अन्धोपनविरुद्ध जनचेतना जगाउन विश्व स्वास्थ्य सङ्गठन र IAPB को समन्वयमा **विश्व दृष्टि दिवस (World Sight Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'First Monday of March', textNe: 'मार्च महिनाको पहिलो सोमबार' },
      { key: 'B', text: 'Second Thursday of October', textNe: 'अक्टोबर महिनाको दोस्रो बिहीबार' },
      { key: 'C', text: 'Last Sunday of January', textNe: 'जनवरी महिनाको अन्तिम आइतबार' },
      { key: 'D', text: 'April 7 annually', textNe: 'प्रत्येक अप्रिल ७' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Sight Day falls annually on the second Thursday of October, spotlighting eye health, cataract/trachoma elimination (which Nepal achieved as the first South-East Asian nation in 2018), and refractive care.',
    explanationNe:
      'प्रत्येक वर्ष अक्टोबर महिनाको दोस्रो बिहीबार विश्व दृष्टि दिवस मनाइन्छ। नेपाल दक्षिण–पूर्वी एसियामा सन् २०१८ मा आँखा पाक्ने रोग (Trachoma) निवारण गर्ने पहिलो राष्ट्र बनेको थियो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'WHO / IAPB — World Sight Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-866',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-14',
    subtopic: 'World Thalassemia Day (May 8 — TIF)',
    question:
      'Observed to raise awareness about inherited hemoglobin blood disorders and honor patients worldwide, **World Thalassemia Day** is commemorated annually on which date?',
    questionNe:
      'वंशाणुगत रक्तअल्पतासम्बन्धी रोग थ्यालेसेमियाबारे जनचेतना फैलाउन **विश्व थ्यालेसेमिया दिवस (World Thalassemia Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 4', textNe: 'फेब्रुअरी ४' },
      { key: 'B', text: 'April 17', textNe: 'अप्रिल १७' },
      { key: 'C', text: 'May 8', textNe: 'मे ८' },
      { key: 'D', text: 'June 14', textNe: 'जुन १४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Established by the Thalassemia International Federation (TIF) in 1994, World Thalassemia Day is marked every May 8 (sharing the calendar date with World Red Cross and Red Crescent Day).',
    explanationNe:
      'Thalassemia International Federation ले सन् १९९४ देखि प्रत्येक वर्ष मे ८ (विश्व रेडक्रस दिवसकै दिन) मा विश्व थ्यालेसेमिया दिवस मनाउँदै आएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Thalassemia International Federation (TIF) — May 8',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-867',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-15',
    subtopic: 'World Asthma Day (First Tuesday of May — GINA)',
    question:
      'Organized by the Global Initiative for Asthma (GINA) since 1998 to promote early diagnosis and inhaled corticosteroid access, **World Asthma Day** takes place every year on:',
    questionNe:
      'Global Initiative for Asthma (GINA) द्वारा सन् १९९८ देखि दम रोगको समयमै पहिचान र उपचार प्रवर्द्धन गर्न आयोजना गरिने **विश्व दम दिवस (World Asthma Day)** प्रत्येक वर्ष कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'May 31 every year', textNe: 'प्रत्येक मे ३१' },
      { key: 'B', text: 'Third Wednesday of November', textNe: 'नोभेम्बरको तेस्रो बुधबार' },
      { key: 'C', text: 'First Tuesday of May', textNe: 'मे महिनाको पहिलो मङ्गलबार' },
      { key: 'D', text: 'March 24 every year', textNe: 'प्रत्येक मार्च २४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'GINA schedules World Asthma Day annually on the first Tuesday of May (while World COPD Day is observed on the third Wednesday of November and World No Tobacco Day on May 31).',
    explanationNe:
      'GINA ले प्रत्येक वर्ष मे महिनाको पहिलो मङ्गलबार विश्व दम दिवस मनाउँछ (जबकि COPD दिवस नोभेम्बरको तेस्रो बुधबार र तम्बाकूरहित दिवस मे ३१ मा मनाइन्छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Global Initiative for Asthma (GINA)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-868',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Health Policy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-16',
    subtopic: 'World Sickle Cell Awareness Day (June 19 — UNGA Res 63/237)',
    question:
      'Relevant to Nepal’s Terai Tharu community where screening and free-care programs operate, **World Sickle Cell Awareness Day** (proclaimed by UNGA Resolution 63/237) is marked annually on:',
    questionNe:
      'नेपालको तराई क्षेत्रका थारु समुदायलगायतमा समेत विशेष स्क्रिनिङ तथा निःशुल्क उपचार कार्यक्रम सञ्चालित **विश्व सिकल सेल सचेतना दिवस (World Sickle Cell Awareness Day)** संयुक्त राष्ट्र महासभा प्रस्ताव ६३/२३७ अनुसार कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 2', textNe: 'अप्रिल २' },
      { key: 'B', text: 'May 12', textNe: 'मे १२' },
      { key: 'C', text: 'June 19', textNe: 'जुन १९' },
      { key: 'D', text: 'September 29', textNe: 'सेप्टेम्बर २९' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Adopted by UN General Assembly Resolution 63/237 in 2008, World Sickle Cell Awareness Day is observed every June 19 to spotlight genetic screening, hydroxyurea therapy, and community support.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६३/२३७ ले सन् २००८ मा प्रत्येक वर्ष जुन १९ लाई विश्व सिकल सेल सचेतना दिवसका रूपमा घोषणा गरेको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'United Nations General Assembly Res 63/237',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-869',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Cultural & Archival Studies target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'UNESCO Memory & Heritage Observances',
    subtopicId: 'CA-CUL-05',
    subtopic: 'World Day for Audiovisual Heritage (October 27 — UNESCO)',
    question:
      'Commemorating UNESCO’s 1980 Recommendation for the Safeguarding and Preservation of Moving Images, **World Day for Audiovisual Heritage** is celebrated globally on:',
    questionNe:
      'चलचित्र, ध्वनि अभिलेख तथा श्रव्य–दृश्य सम्पदाको संरक्षणार्थ सन् १९८० को सिफारिसको सम्झनामा UNESCO द्वारा मनाइने **विश्व श्रव्य–दृश्य सम्पदा दिवस (World Day for Audiovisual Heritage)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'May 18', textNe: 'मे १८' },
      { key: 'B', text: 'August 9', textNe: 'अगस्ट ९' },
      { key: 'C', text: 'October 27', textNe: 'अक्टोबर २७' },
      { key: 'D', text: 'December 18', textNe: 'डिसेम्बर १८' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'UNESCO’s 33rd General Conference (2005) designated October 27 as World Day for Audiovisual Heritage to preserve fragile film, radio, and television archives.',
    explanationNe:
      'सन् २००५ को UNESCO महासम्मेलनले सन् १९८० को दस्तावेजको सम्मानमा प्रत्येक वर्ष अक्टोबर २७ लाई विश्व श्रव्य–दृश्य सम्पदा दिवसका रूपमा तय गरेको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNESCO — World Day for Audiovisual Heritage',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-870',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Trade & Agriculture target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ECON',
    topic: 'UN Commodity & Trade Observances',
    subtopicId: 'CA-ECON-11',
    subtopic: 'World Cotton Day (October 7 — UNGA / WTO Cotton-Four Initiative)',
    question:
      'Initiated by the "Cotton-4" African producers (Benin, Burkina Faso, Chad, Mali) with the WTO in 2019 and later adopted by UNGA Resolution 75/318, **World Cotton Day** is marked each year on:',
    questionNe:
      'अफ्रिकी "Cotton-4" राष्ट्रहरूको पहलमा WTO बाट सन् २०१९ मा सुरु भई संयुक्त राष्ट्र महासभा प्रस्ताव ७५/३१८ ले अनुमोदन गरेको **विश्व कपास दिवस (World Cotton Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 21', textNe: 'मे २१' },
      { key: 'B', text: 'September 16', textNe: 'सेप्टेम्बर १६' },
      { key: 'C', text: 'October 7', textNe: 'अक्टोबर ७' },
      { key: 'D', text: 'November 21', textNe: 'नोभेम्बर २१' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Cotton Day is observed every October 7 to highlight natural fiber value chains and fair market access for least-developed cotton-producing economies.',
    explanationNe:
      'प्राकृतिक रेशा उद्योग र अतिकम विकसित कपास उत्पादक राष्ट्रहरूको व्यापार पहुँच प्रवर्द्धन गर्न प्रत्येक वर्ष अक्टोबर ७ मा विश्व कपास दिवस मनाइन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNGA Res 75/318 / WTO — World Cotton Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-871',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Agriculture & Nutrition target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-AGR',
    topic: 'Food & Livestock Global Observances',
    subtopicId: 'CA-AGR-05',
    subtopic: 'World Egg Day (Second Friday of October — IEC 1996)',
    question:
      'Proclaimed at the 1996 Vienna conference of the International Egg Commission (IEC) to promote affordable protein nutrition, on which day is **World Egg Day** celebrated annually?',
    questionNe:
      'सुलभ प्रोटिन पोषण प्रवर्द्धन गर्न सन् १९९६ मा भियना सम्मेलनबाट घोषित **विश्व अण्डा दिवस (World Egg Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'First Sunday of June', textNe: 'जुन महिनाको पहिलो आइतबार' },
      { key: 'B', text: 'Second Friday of October', textNe: 'अक्टोबर महिनाको दोस्रो शुक्रबार' },
      { key: 'C', text: 'Last Tuesday of March', textNe: 'मार्च महिनाको अन्तिम मङ्गलबार' },
      { key: 'D', text: 'November 14 annually', textNe: 'प्रत्येक नोभेम्बर १४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Egg Day has been celebrated on the second Friday of October since 1996; Nepal frequently observes it via the Poultry Entrepreneurs’ Forum alongside World Milk Day (June 1).',
    explanationNe:
      'सन् १९९६ देखि प्रत्येक वर्ष अक्टोबर महिनाको दोस्रो शुक्रबार विश्व अण्डा दिवस मनाउने गरिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Egg Commission / FAO Livestock Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-872',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-17',
    subtopic: 'World Arthritis Day (October 12 — EULAR / ARI 1996)',
    question:
      'Established by Arthritis and Rheumatism International (ARI) in 1996 to draw attention to rheumatic and musculoskeletal diseases, **World Arthritis Day** falls on which date?',
    questionNe:
      'बाथरोग तथा जोर्नीसम्बन्धी दीर्घ रोगबारे सचेतना जगाउन सन् १९९६ देखि मनाइँदै आएको **विश्व बाथरोग दिवस (World Arthritis Day)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'October 1', textNe: 'अक्टोबर १' },
      { key: 'B', text: 'October 12', textNe: 'अक्टोबर १२' },
      { key: 'C', text: 'October 20', textNe: 'अक्टोबर २०' },
      { key: 'D', text: 'October 29', textNe: 'अक्टोबर २९' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Arthritis Day has been observed every October 12 since 1996, emphasizing early rheumatology screening and rehabilitation.',
    explanationNe:
      'प्रत्येक वर्ष अक्टोबर १२ का दिन विश्व बाथरोग (Arthritis) दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'EULAR / ARI — World Arthritis Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-873',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-18',
    subtopic: 'World Osteoporosis Day (October 20 — IOF)',
    question:
      'Led globally by the International Osteoporosis Foundation (IOF) to promote bone mineral density awareness and fracture prevention, **World Osteoporosis Day** is observed annually on:',
    questionNe:
      'हड्डी कमजोर हुने अस्टियोपोरोसिस रोगको रोकथाम र बोन–मिनरल घनत्व सचेतनाका लागि International Osteoporosis Foundation (IOF) ले नेतृत्व गर्ने **विश्व अस्टियोपोरोसिस दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'July 28', textNe: 'जुलाई २८' },
      { key: 'B', text: 'September 21', textNe: 'सेप्टेम्बर २१' },
      { key: 'C', text: 'October 20', textNe: 'अक्टोबर २०' },
      { key: 'D', text: 'November 12', textNe: 'नोभेम्बर १२' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Launched in 1996 (and led by IOF since 1998), World Osteoporosis Day is observed every October 20.',
    explanationNe:
      'प्रत्येक वर्ष अक्टोबर २० मा विश्व अस्टियोपोरोसिस दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Osteoporosis Foundation (IOF)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-874',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'Global Lifestyle & Ethical Observances',
    subtopicId: 'CA-CUL-06',
    subtopic: 'World Vegan Day (November 1 — The Vegan Society 50th Anniversary 1994)',
    question:
      'Established in 1994 to mark the 50th anniversary of The Vegan Society (coining the term "vegan" in 1944), **World Vegan Day** is celebrated annually on which date?',
    questionNe:
      'सन् १९४४ मा स्थापित The Vegan Society को ५०औँ वार्षिकोत्सवको अवसरमा सन् १९९४ देखि मनाउन थालिएको **विश्व भेगन दिवस (World Vegan Day)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'October 1 (World Vegetarian Day)', textNe: 'अक्टोबर १' },
      { key: 'B', text: 'October 4 (World Animal Day)', textNe: 'अक्टोबर ४' },
      { key: 'C', text: 'November 1', textNe: 'नोभेम्बर १' },
      { key: 'D', text: 'December 10', textNe: 'डिसेम्बर १०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Vegetarian Day is October 1 and World Animal Day is October 4, whereas Louise Wallis (Chair of The Vegan Society UK) instituted World Vegan Day on November 1, 1994.',
    explanationNe:
      'विश्व शाकाहारी दिवस अक्टोबर १ मा पर्छ भने The Vegan Society को ५०औँ वर्षगाँठका अवसरमा सन् १९९४ देखि प्रत्येक नोभेम्बर १ मा विश्व भेगन दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'The Vegan Society — World Vegan Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-875',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Regional Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-REG',
    topic: 'SAARC Specialized Bodies & Disaster Governance',
    subtopicId: 'CA-REG-06',
    subtopic: 'SAARC Disaster Management Centre (SDMC-IU — Gandhinagar, Gujarat)',
    question:
      'Following the 2015–2016 consolidation of earlier regional centers (including New Delhi, Thimphu, Male, and Colombo), where is the **SAARC Disaster Management Centre (Interim Unit / SDMC)** currently hosted?',
    questionNe:
      'पहिलेका चारवटा क्षेत्रीय केन्द्रहरूलाई एकीकृत गरिएपश्चात् हाल **सार्क विपद् व्यवस्थापन केन्द्र (SAARC Disaster Management Centre — SDMC)** कुन स्थानमा अवस्थित छ?',
    options: [
      { key: 'A', text: 'Dhaka, Bangladesh', textNe: 'ढाका, बङ्गलादेश' },
      { key: 'B', text: 'Kathmandu, Nepal', textNe: 'काठमाडौँ, नेपाल' },
      { key: 'C', text: 'Gandhinagar, Gujarat (GIDM campus), India', textNe: 'गान्धीनगर, गुजरात (GIDM परिसर), भारत' },
      { key: 'D', text: 'Islamabad, Pakistan', textNe: 'इस्लामाबाद, पाकिस्तान' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'After merging the SAARC Disaster Management Centre (New Delhi), Coastal Zone Management Centre (Male), Forestry Centre (Thimphu), and Meteorological Research Centre (Dhaka), SDMC-IU was operationalized at the Gujarat Institute of Disaster Management (GIDM) in Gandhinagar, India in November 2016.',
    explanationNe:
      'अघिल्ला विभिन्न क्षेत्रीय केन्द्रहरू गाभिएपछि सन् २०१६ नोभेम्बरदेखि भारतको गुजरातस्थित गान्धीनगर (GIDM परिसर) मा SDMC सञ्चालनमा रहेको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'SAARC Secretariat / SDMC Gandhinagar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-876',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Regional Diplomacy & Energy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-REG',
    topic: 'BIMSTEC Regional Power & Institutional Frameworks',
    subtopicId: 'CA-REG-07',
    subtopic: 'BIMSTEC Energy Centre (Bengaluru) & MoU on Grid Interconnection (2018)',
    question:
      'Highly strategic for Nepal’s cross-border electricity exports to India and Bangladesh, where is the permanent **BIMSTEC Energy Centre (BEC)** located, complementing the 2018 **BIMSTEC MoU on Establishment of the Grid Interconnection**?',
    questionNe:
      'नेपालको भारत र बङ्गलादेशसँगको अन्तरदेशीय विद्युत् व्यापारका लागि महत्त्वपूर्ण मानिने **बिम्स्टेक ऊर्जा केन्द्र (BIMSTEC Energy Centre)** कुन सहरमा स्थापना गरिएको छ?',
    options: [
      { key: 'A', text: 'Bangkok, Thailand', textNe: 'बैंकक, थाइल्याण्ड' },
      { key: 'B', text: 'Bengaluru, India', textNe: 'बेङ्गलुरु, भारत' },
      { key: 'C', text: 'Colombo, Sri Lanka', textNe: 'कोलम्बो, श्रीलङ्का' },
      { key: 'D', text: 'Dhaka, Bangladesh (Secretariat city)', textNe: 'ढाका, बङ्गलादेश' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The BIMSTEC Energy Centre (BEC) is hosted in Bengaluru, India (within the Central Power Research Institute complex). At the 4th BIMSTEC Summit in Kathmandu (2018), member states signed the landmark MoU on Grid Interconnection to facilitate regional electricity trade.',
    explanationNe:
      'बिम्स्टेक ऊर्जा केन्द्र भारतको बेङ्गलुरुमा अवस्थित छ भने सन् २०१८ मा काठमाडौँमा सम्पन्न चौथो बिम्स्टेक शिखर सम्मेलनमा क्षेत्रीय विद्युत् ग्रिड अन्तरआबद्धतासम्बन्धी समझदारीपत्र (MoU) मा हस्ताक्षर भएको थियो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'BIMSTEC Secretariat / Kathmandu 4th Summit Outcomes',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-877',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Infrastructure & Hydropower target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal Mega Hydropower Projects',
    subtopicId: 'CA-INF-10',
    subtopic: 'West Seti (750 MW) & Seti River-6 (450 MW) — IBN–NHPC Joint Mandate',
    question:
      'Under Investment Board Nepal (IBN) development agreements signed with India’s state-owned **NHPC Limited**, what are the respective installed capacities planned for the **West Seti** storage project and the downstream **Seti River-6 (SR-6)** project in Sudurpashchim Province?',
    questionNe:
      'लगानी बोर्ड नेपाल (IBN) ले भारतीय सरकारी कम्पनी **NHPC Limited** सँग विकास अध्ययनका लागि सम्झौता गरेको सुदूरपश्चिम प्रदेशका **पश्चिम सेती (West Seti)** र **सेती नदी–६ (SR-6)** जलविद्युत् आयोजनाहरूको प्रस्तावित जडित क्षमता क्रमशः कति हो?',
    options: [
      { key: 'A', text: '450 MW and 300 MW', textNe: '४५० मेगावाट र ३०० मेगावाट' },
      { key: 'B', text: '750 MW (West Seti) and 450 MW (Seti River-6)', textNe: '७५० मेगावाट (पश्चिम सेती) र ४५० मेगावाट (सेती नदी–६)' },
      { key: 'C', text: '1,200 MW and 600 MW', textNe: '१,२०० मेगावाट र ६०० मेगावाट' },
      { key: 'D', text: '900 MW and 400 MW', textNe: '९०० मेगावाट र ४०० मेगावाट' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'IBN entrusted NHPC with developing the flagship 750 MW West Seti storage hydropower project alongside the 450 MW Seti River-6 (SR-6) cascade project (total 1,200 MW across both schemes) after signing the MoU in August 2022.',
    explanationNe:
      'लगानी बोर्ड नेपाल र भारतीय कम्पनी NHPC बीच ७५० मेगावाट क्षमताको पश्चिम सेती र ४५० मेगावाटको सेती नदी–६ (कुल १,२०० मेगावाट) आयोजनाको विस्तृत अध्ययन तथा विकासका लागि समझदारी भएको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Investment Board Nepal (IBN) — West Seti & SR-6 Profile',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-878',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Diplomacy & Water Resources target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal–India Transboundary Water Treaties',
    subtopicId: 'CA-INF-11',
    subtopic: 'Pancheshwar Multipurpose Project (1996 Mahakali Treaty & PDA HQ in Mahendranagar)',
    question:
      'Which bilateral treaty provides the legal foundation for the proposed **Pancheshwar Multipurpose Project** on the Mahakali (Sharda) border river—with the **Pancheshwar Development Authority (PDA)** headquartered in Nepal at which city?',
    questionNe:
      'नेपाल–भारत सीमा नदी महाकालीमा प्रस्तावित **पञ्चेश्वर बहुउद्देश्यीय आयोजना** कुन सन्धिमा आधारित छ र **पञ्चेश्वर विकास प्राधिकरण (PDA)** को मुख्यालय नेपालको कुन सहरमा राखिएको छ?',
    options: [
      { key: 'A', text: '1954 Koshi Agreement; Biratnagar', textNe: 'सन् १९५४ को कोशी सम्झौता; विराटनगर' },
      { key: 'B', text: '1959 Gandak Agreement; Bhairahawa', textNe: 'सन् १९५९ को गण्डक सम्झौता; भैरहवा' },
      { key: 'C', text: '1996 Mahakali Treaty; Mahendranagar (Bhimdatta), Kanchanpur', textNe: 'सन् १९९६ (२०५२ माघ २९) को महाकाली सन्धि; महेन्द्रनगर (भीमदत्त), कञ्चनपुर' },
      { key: 'D', text: '1950 Peace & Friendship Treaty; Dhangadhi', textNe: 'सन् १९५० को सन्धि; धनगढी' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Signed on February 12, 1996 (Magh 29, 2052 BS), the Treaty Concerning the Integrated Development of the Mahakali River designates Pancheshwar Multipurpose Project as its centerpiece on the basis of equal entitlement to Mahakali waters; the binational Pancheshwar Development Authority (PDA) headquarters was established in Mahendranagar, Kanchanpur.',
    explanationNe:
      'सन् १९९६ फेब्रुअरी १२ (वि.सं. २०५२ माघ २९) मा हस्ताक्षरित महाकाली सन्धि पञ्चेश्वर बहुउद्देश्यीय आयोजनाको मुख्य आधार हो र यसको द्विपक्षीय पञ्चेश्वर विकास प्राधिकरण (PDA) को मुख्यालय कञ्चनपुरको महेन्द्रनगरमा रहेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Mahakali Treaty 1996 / Ministry of Energy, Water Resources & Irrigation',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-879',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Trade & Agriculture target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ECON',
    topic: 'Nepal Export Commodities & Collective Trademarks',
    subtopicId: 'CA-ECON-12',
    subtopic: 'Nepal Orthodox Tea Collective Trademark ("Nepal Tea — Quality from the Himalayas")',
    question:
      'Listed among priority export items under Nepal’s Trade Integration Strategy (NTIS) and produced chiefly across eastern hills (Ilam, Panchthar, Jhapa, Dhankuta, Terhathum), what is the official collective trademark registered internationally for **Nepal Orthodox Tea**?',
    questionNe:
      'नेपाल व्यापार एकीकरण रणनीति (NTIS) को प्राथमिकतामा रहेको तथा मुख्यतः इलाम, पाँचथर, झापा, धनकुटा र तेह्रथुममा उत्पादित **नेपाली अर्थोडक्स चिया** को अन्तर्राष्ट्रिय सामूहिक ट्रेडमार्क (Collective Trademark) कुन हो?',
    options: [
      { key: 'A', text: 'Himalayan Darjeeling Gold', textNe: 'हिमालयन दार्जिलिङ गोल्ड' },
      { key: 'B', text: 'Nepal Tea — Quality from the Himalayas', textNe: 'Nepal Tea — Quality from the Himalayas' },
      { key: 'C', text: 'Everest Organic Leaf 100', textNe: 'सगरमाथा अर्ग्यानिक लिफ १००' },
      { key: 'D', text: 'Mechi Green Stamp', textNe: 'मेची ग्रीन स्ट्याम्प' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Implemented by the National Tea and Coffee Development Board (NTCDB) with Nepal’s Trade & Export Promotion Centre, the collective trademark "Nepal Tea — Quality from the Himalayas" certifies authentic Nepali orthodox tea for global markets.',
    explanationNe:
      'राष्ट्रिय चिया तथा कफी विकास बोर्ड (NTCDB) मार्फत नेपाली अर्थोडक्स चियाको पहिचान र निर्यात प्रवर्द्धनका लागि "Nepal Tea — Quality from the Himalayas" सामूहिक ट्रेडमार्क कार्यान्वयनमा ल्याइएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Tea and Coffee Development Board (NTCDB) / NTIS',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-880',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Economy & Industry target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ECON',
    topic: 'Nepal Industrial Milestones & Export Diversification',
    subtopicId: 'CA-ECON-13',
    subtopic: 'Nepal Clinker & Cement Exports to India (2022–Present Milestone & Export Cash Subsidy)',
    question:
      'Transitioning from a net importer to an exporter of limestone-based construction materials after the FY 2079/80 budget introduced an **8% export cash incentive**, which company initiated Nepal’s **historic first commercial cement export** ("Tansen" brand) to India in July 2022 (Asar 2079), followed by Arghakhanchi and other domestic plants?',
    questionNe:
      'आ.व. २०७९/८० को बजेटले सिमेन्ट निर्यातमा ८ प्रतिशत नगद अनुदानको व्यवस्था गरेपछि वि.सं. २०७९ असार (जुलाई २०२२) मा भारततर्फ नेपालको इतिहासकै **पहिलो व्यावसायिक सिमेन्ट निर्यात** ("तानसेन" ब्रान्ड) सुरु गर्ने उद्योग कुन हो?',
    options: [
      { key: 'A', text: 'Hetauda Cement Industries Limited', textNe: 'हेटौँडा सिमेन्ट उद्योग लिमिटेड' },
      { key: 'B', text: 'Palpa Cement Industries Limited (Sunawal, Nawalparasi West)', textNe: 'पाल्पा सिमेन्ट इण्डस्ट्रिज लिमिटेड (सुनवल, नवलपरासी पश्चिम)' },
      { key: 'C', text: 'Udayapur Cement Industries Limited', textNe: 'उदयपुर सिमेन्ट उद्योग लिमिटेड' },
      { key: 'D', text: 'Chobhar Himal Cement', textNe: 'चोभार हिमाल सिमेन्ट' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Using domestic limestone reserves and the FY 2079/80 export subsidy, Palpa Cement Industries ("Tansen Cement") shipped Nepal’s first commercial export consignment to India via Sunauli–Bhairahawa in July 2022, soon joined by Arghakhanchi Cement and other clinker/cement producers.',
    explanationNe:
      '२०७९ असार २४ (जुलाई २०२२) मा सुनवलस्थित पाल्पा सिमेन्ट इण्डस्ट्रिजले "तानसेन सिमेन्ट" भैरहवा नाका हुँदै भारततर्फ पठाएर नेपालको पहिलो सिमेन्ट निर्यातको ऐतिहासिक थालनी गरेको हो (लगत्तै अर्घाखाँची लगायत अन्य सिमेन्ट उद्योग पनि निर्यातमा जोडिए)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ministry of Industry, Commerce and Supplies / Nepal Rastra Bank Trade Briefs',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-881',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Science & Technology target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SCI',
    topic: 'Nepal Space & Nanosatellite Milestones',
    subtopicId: 'CA-SCI-09',
    subtopic: 'NepaliSat-1 (2019 BIRDS-3 CubeSat) & Munal (2024 Antarikchya Pratisthan / KU Satellite)',
    question:
      'Tracking Nepal’s indigenous nanosatellite timeline: **NepaliSat-1** (1U CubeSat built by Nepali engineers under Kyushu Institute of Technology’s BIRDS-3 program via NAST) entered orbit in April 2019; which domestically assembled satellite—built with high-school students via **Antarikchya Pratisthan Nepal (APN)** and **Kathmandu University**—represents Nepal’s subsequent follow-on satellite mission (launched via ISRO’s PSLV-C60/POEM platform milestone)?',
    questionNe:
      'सन् २०१९ मा NAST को पहलमा जापानको BIRDS-3 कार्यक्रमअन्तर्गत प्रक्षेपित **नेपालीस्याट–१ (NepaliSat-1)** पछि **अन्तरिक्ष प्रतिष्ठान नेपाल (APN)** र **काठमाडौँ विश्वविद्यालय (KU)** का विद्यार्थीहरूको संलग्नतामा स्वदेशमै निर्माण गरिएको अर्को चर्चित नानो–स्याटेलाइट कुन हो?',
    options: [
      { key: 'A', text: 'Danfe-2', textNe: 'डाँफे–२' },
      { key: 'B', text: 'Munal (मुनाल)', textNe: 'मुनाल (Munal)' },
      { key: 'C', text: 'Sagarmatha-One', textNe: 'सगरमाथा–वान' },
      { key: 'D', text: 'Rara-Cube', textNe: 'रारा–क्युब' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Following NepaliSat-1 (2019) and private PicoSat SanoSat-1 (2022), "Munal" (named after Nepal’s Himalayan pheasant/satyr tragopan, developed by Antarikchya Pratisthan Nepal with Kathmandu University and NAST backing) advanced local CubeSat engineering and vegetation/Earth-observation experimentation.',
    explanationNe:
      'नेपालीस्याट–१ (२०१९) र सानोस्याट–१ (२०२२) पछि अन्तरिक्ष प्रतिष्ठान नेपाल (APN) र काठमाडौँ विश्वविद्यालयको सहकार्यमा निर्माण गरिएको नानो–स्याटेलाइट **"मुनाल" (Munal)** नेपालको स्वदेशी भू–उपग्रह विकासको अर्को महत्त्वपूर्ण कोशेढुङ्गा हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NAST / Antarikchya Pratisthan Nepal (APN)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-882',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Diplomacy & Tech Governance target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INT',
    topic: '2024–2025 Global Regulation & Geopolitics (Multi-Select)',
    subtopicId: 'CA-INT-17',
    subtopic: 'EU AI Act Risk Tiers, BRICS+ Expansion (Incl. Indonesia Jan 2025), & UN LDC Schedule',
    question:
      '**[Multi-Select]** Which THREE statements accurately reflect landmark international governance and economic developments across 2024–2025?',
    questionNe:
      '**[बहु–छनोट]** सन् २०२४–२०२५ का प्रमुख अन्तर्राष्ट्रिय नियमन र भू–राजनीतिक घटनाक्रमबारे निम्नमध्ये कुन **तीन** कथनहरू सही छन्?',
    options: [
      {
        key: 'A',
        text: 'The European Union AI Act (Regulation (EU) 2024/1689, entering into force in August 2024) became the world’s first comprehensive binding AI law using a risk-based four-tier framework (unacceptable, high, limited, and minimal risk)',
        textNe: 'अगस्ट २०२४ मा लागू भएको युरोपेली सङ्घको AI ऐन (EU AI Act) अस्वीकार्य, उच्च, सीमित र न्यूनतम जोखिम गरी चार तहको जोखिम–आधारित कानुनी ढाँचा ल्याउने विश्वको पहिलो व्यापक बाध्यकारी AI कानुन बन्यो',
      },
      {
        key: 'B',
        text: 'Following the January 2024 accession of Egypt, Ethiopia, Iran, and the UAE alongside Brazil, Russia, India, China, and South Africa, Indonesia formally joined BRICS as a full member in January 2025',
        textNe: 'सन् २०२४ जनवरीमा इजिप्ट, इथियोपिया, इरान र UAE थपिएपछि सन् २०२५ जनवरीमा इन्डोनेसिया समेत BRICS को पूर्ण सदस्य राष्ट्रका रूपमा प्रवेश गर्‍यो',
      },
      {
        key: 'C',
        text: 'Under UN General Assembly Resolution 76/8 (extending standard transition by 2 years), Nepal’s scheduled graduation date from the Least Developed Country (LDC) category is November 24, 2026',
        textNe: 'संयुक्त राष्ट्र महासभाको प्रस्ताव ७६/८ अनुसार नेपाल सन् २०२६ नोभेम्बर २४ मा अतिकम विकसित राष्ट्र (LDC) को सूचीबाट स्तरोन्नति (Graduation) हुने कार्यतालिका तय छ',
      },
      {
        key: 'D',
        text: 'BRICS headquarters was permanently relocated from Shanghai to Geneva inside the World Trade Organization campus in 2025',
        textNe: 'सन् २०२५ मा BRICS को मुख्यालय सांघाईबाट जेनेभास्थित WTO परिसरमा स्थानान्तरण गरियो',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C are accurate: the EU AI Act (EU 2024/1689) classifies AI systems into 4 risk tiers; BRICS expanded in Jan 2024 (Egypt, Ethiopia, Iran, UAE) and welcomed Indonesia as a full member in Jan 2025; and UNGA 76/8 confirmed Nepal’s LDC graduation for November 24, 2026. Option D is fabricated (New Development Bank remains headquartered in Shanghai, and BRICS has no Geneva WTO secretariat).',
    explanationNe:
      'कथन A (EU AI Act २०२४ का ४ जोखिम तह), B (सन् २०२४ मा ४ राष्ट्र र २०२५ जनवरीमा इन्डोनेसियाको BRICS पूर्ण सदस्यता) र C (सन् २०२६ नोभेम्बर २४ मा नेपालको LDC स्तरोन्नति) सही हुन्; D असत्य हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Official Journal of the EU (2024/1689) / BRICS / UNGA Res 76/8',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH22_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-377',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP Routing & MPLS',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTR',
    topic: 'BGP Load Balancing — eBGP & iBGP Multipath',
    subtopicId: 'NET-RTR-08',
    subtopic: 'BGP Best-Path Tie-Break Criteria for Multipath & as-path multipath-relax',
    question:
      'By default, BGP installs only **one best path** per prefix in the RIB. Which exact condition must candidate paths satisfy before **BGP Multipath** (`maximum-paths`) inserts multiple paths into the forwarding table for ECMP load sharing?',
    questionNe:
      'सामान्यतया BGP ले प्रति प्रिफिक्स एउटा मात्र उत्कृष्ट मार्ग राउटिङ तालिकामा राख्छ। **BGP Multipath** (`maximum-paths`) सक्षम गरी एकभन्दा बढी मार्गबाट ECMP लोड–सेयरिङ गर्न उम्मेदवार मार्गहरूमा कुन विशेषताहरू बराबर हुनुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Only the BGP Router-ID and TCP port number need to match; AS_PATH length and ORIGIN may differ freely',
        textNe: 'BGP राउटर–आईडी र TCP पोर्ट मात्र मिले पुग्छ; AS_PATH लम्बाइ र ORIGIN फरक भए पनि फरक पर्दैन',
      },
      {
        key: 'B',
        text: 'Candidate paths must match across Weight, Local Preference, AS_PATH length (and identically ordered ASNs unless multipath-relax is configured), ORIGIN, MED, and IGP metric to the BGP NEXT_HOP—and each path must have a distinct NEXT_HOP',
        textNe: 'सबै मार्गहरूमा Weight, Local Preference, AS_PATH लम्बाइ (र `multipath-relax` नभएमा उही ASN क्रम), ORIGIN, MED तथा BGP NEXT_HOP सम्मको IGP लागत बराबर हुनुपर्छ, साथै NEXT_HOP फरक हुनुपर्छ',
      },
      {
        key: 'C',
        text: 'BGP Multipath automatically divides bandwidth proportionally across unequal-cost paths by default without UCMP link-bandwidth communities',
        textNe: 'BGP Multipath ले कुनै विशेष कम्युनिटी बिना नै असमान लागत भएका मार्गमा स्वतः समानुपातिक ब्यान्डविथ बाँड्छ',
      },
      {
        key: 'D',
        text: 'Multipath works only in RIPv2 and is strictly prohibited in BGP RFC 4271',
        textNe: 'Multipath केवल RIPv2 मा चल्छ र BGP मा पूर्णतः निषेधित छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Before reaching the lowest-Router-ID / oldest-eBGP tie-breaker, BGP requires candidate paths to tie all the way down through Weight, LOCAL_PREF, locally originated, AS_PATH (identical sequence by default, or equal length with `bgp bestpath as-path multipath-relax`), ORIGIN, MED, eBGP-over-iBGP preference, and IGP cost to NEXT_HOP, with distinct next-hop IPs.',
    explanationNe:
      'BGP Multipath मा Weight, Local Preference, AS_PATH लम्बाइ (तथा सामान्यतया उही ASN क्रम), ORIGIN, MED र NEXT_HOP सम्मको IGP लागत सबै बराबर भई फरक–फरक NEXT_HOP हुँदा मात्र एकभन्दा बढी मार्ग ECMP का लागि राखिन्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 4271 / Carrier BGP Engineering',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-378',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP Routing & MPLS',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-MPLS',
    topic: 'MPLS Label Distribution Protocol (LDP)',
    subtopicId: 'NET-MPLS-02',
    subtopic: 'LDP Discovery (UDP 646), TCP Session (646), Downstream Unsolicited & PHP Implicit Null (Label 3)',
    question:
      'How does **MPLS LDP (RFC 5036)** establish neighbor adjacencies and eliminate redundant double-lookup at the egress LER via **Penultimate Hop Popping (PHP)**?',
    questionNe:
      '**MPLS LDP** ले कसरी छिमेकी राउटर पत्ता लगाई लेबल आदानप्रदान गर्छ र **Penultimate Hop Popping (PHP)** मार्फत अन्तिम राउटरमा हुने दोहोरो लुकअप कसरी हटाउँछ?',
    options: [
      {
        key: 'A',
        text: 'LDP discovers neighbors over multicast UDP port 646 (`224.0.0.2`), exchanges label bindings reliably over TCP port 646 using Downstream Unsolicited + Liberal Retention, and the egress PE advertises **Implicit Null (Label 3)** so the penultimate LSR pops the top MPLS label before forwarding',
        textNe: 'LDP ले UDP पोर्ट ६४६ बाट मल्टिकास्ट हेल्लो पठाई TCP पोर्ट ६४६ मा विश्वसनीय सत्र बनाउँछ र इग्रेस राउटरले **Implicit Null (लेबल ३)** विज्ञापन गर्दा पेनल्टिमेट LSR ले अगावै बाहिरी MPLS लेबल पप गरी पठाउँछ',
      },
      {
        key: 'B',
        text: 'LDP runs exclusively inside OSPF LSA Type 9 opaque payloads and uses Label 0 for PHP popping',
        textNe: 'LDP केवल OSPF भित्र चल्छ र PHP का लागि लेबल ० प्रयोग गर्छ',
      },
      {
        key: 'C',
        text: 'Penultimate Hop Popping strips IPv4 headers off the packet inside the ingress PE router',
        textNe: 'PHP ले इन्ग्रेस राउटरमै IPv4 हेडर हटाएर पठाउँछ',
      },
      {
        key: 'D',
        text: 'LDP assigns global static labels manually on every P router using ARP broadcasts',
        textNe: 'LDP ले ARP ब्रोडकास्टबाट सबै राउटरमा स्थायी लेबल तोक्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'LDP Hello packets go to all-routers multicast `224.0.0.2` on UDP 646, then transport sessions use TCP 646. Downstream Unsolicited advertising + Liberal Label Retention enables fast IGP failover. Advertising reserved Label 3 (Implicit Null) instructs the penultimate hop to pop the transport label so the egress PE performs just one lookup (either inner VPN service label or IPv4 FIB).',
    explanationNe:
      'LDP ले UDP 646 बाट छिमेकी खोजेर TCP 646 सत्रबाट लेबल बाँड्छ। इग्रेस LER ले पठाउने लेबल ३ (Implicit Null) को अर्थ अघिल्लो राउटरले नै ट्याग फुकालेर पठाउनु हो, जसले गर्दा अन्तिम राउटरमा दोहोरो लुकअप बच्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 5036 — LDP Specification',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-379',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP Routing & MPLS',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-MPLS',
    topic: 'MPLS Traffic Engineering (MPLS-TE)',
    subtopicId: 'NET-MPLS-03',
    subtopic: 'IGP-TE Extensions, CSPF Path Calculation & RSVP-TE Explicit Route Signaling',
    question:
      'Unlike best-effort LDP following pure IGP shortest paths, which **three-stage architecture** enables **MPLS Traffic Engineering (MPLS-TE)** to steer LSP tunnels along bandwidth-guaranteed or affinity-constrained paths?',
    questionNe:
      'साधारण IGP छोटो बाटो मात्र पछ्याउने LDP भन्दा भिन्न, ब्यान्डविथ तथा प्रशासनिक सर्त पूरा गर्ने टनेल मार्ग तय गर्न **MPLS Traffic Engineering (MPLS-TE)** ले कुन तीन प्रविधिको संयोजन प्रयोग गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'RIPv1 hop-count tables, IGMP snooping, and DHCP Option 82',
        textNe: 'RIPv1 हप–काउन्ट, IGMP स्नुपिङ र DHCP Option 82',
      },
      {
        key: 'B',
        text: 'Opaque OSPF/IS-IS TE flooded link-attribute extensions (TEDB), headend **CSPF** (Constrained Shortest Path First), and **RSVP-TE** Path/Resv signaling carrying ERO & Label Objects',
        textNe: 'लिङ्क ब्यान्डविथ/रङ सूचना फैलाउने OSPF/IS-IS TE विस्तार (TEDB), हेडएन्डमा चल्ने **CSPF** गणना र ERO सहित लेबल रिजर्भ गर्ने **RSVP-TE** सिग्नलिङ',
      },
      {
        key: 'C',
        text: 'Spanning Tree BPDU Root Guard combined with NAT64 translation',
        textNe: 'STP Root Guard र NAT64 अनुवाद',
      },
      {
        key: 'D',
        text: 'TCP Congestion Window reduction coupled with DNS SRV records',
        textNe: 'TCP विन्डो कटौती र DNS SRV रेकर्ड',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'MPLS-TE populates a Traffic Engineering Database (TEDB) via OSPF Type-10 Opaque LSAs or IS-IS Sub-TLVs, computes feasible paths on the headend using CSPF (pruning links lacking reservable bandwidth or matching SRLG/affinity rules), and signals the Explicit Route Object (ERO) downstream via RSVP-TE `Path` and allocates labels upstream via `Resv`.',
    explanationNe:
      'MPLS-TE मा IGP TE ले लिंक क्षमताको TEDB बनाउँछ, हेडएन्डले CSPF बाट उपयुक्त मार्ग छान्छ र RSVP-TE ले ERO पथ हुँदै ब्यान्डविथ तथा लेबल आरक्षित गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 3209 (RSVP-TE) & RFC 3630',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-380',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Enterprise & Carrier Switching',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-L2',
    topic: 'Layer-2 Topology Discovery — LLDP vs CDP',
    subtopicId: 'NET-L2-11',
    subtopic: 'IEEE 802.1AB LLDP Ethertype 0x88CC, Multicast MAC & TLV Structure (incl. LLDP-MED)',
    question:
      'In multi-vendor telecom data centers and campus access networks, how does **LLDP (IEEE 802.1AB)** advertise directly connected device capabilities across Ethernet links without crossing switches?',
    questionNe:
      'बहु–भेन्डर टेलिकम नेटवर्क र डेटा सेन्टरमा सिधा जोडिएका उपकरणहरूको पहिचान र क्षमता (जस्तै PoE, पोर्ट आईडी, भ्वाइस VLAN) आदानप्रदान गर्न **LLDP (IEEE 802.1AB)** कसरी सञ्चालन हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Encapsulated inside IPv4 UDP port 520 packets flooded across all Layer-3 VLANs',
        textNe: 'सबै Layer-3 VLAN मा बाढीझैँ पठाइने IPv4 UDP पोर्ट ५२० भित्र',
      },
      {
        key: 'B',
        text: 'Using Type-Length-Value (TLV) frames carried in Ethertype `0x88CC` addressed to non-forwarded nearest-bridge multicast MAC `01:80:C2:00:00:0E` (plus LLDP-MED extensions for VoIP/PoE)',
        textNe: 'स्विचले अन्य पोर्टमा नपठाउने म्याक ठेगाना `01:80:C2:00:00:0E` र इथरटाइप `0x88CC` मा Type-Length-Value (TLV) फ्रेममार्फत (VoIP/PoE का लागि LLDP-MED सहित)',
      },
      {
        key: 'C',
        text: 'Operating strictly as a Cisco-proprietary protocol over SNAP 0x2000 exclusively',
        textNe: 'यो पूर्णतः सिस्कोको निजी प्रोटोकल भई SNAP 0x2000 मा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'Requiring an active BGP EVPN control plane before any TLV can be parsed',
        textNe: 'कुनै पनि TLV पढ्न पहिले BGP EVPN सक्रिय हुनैपर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'LLDP (IEEE 802.1AB) sends periodic link-local Layer-2 frames with Ethertype `0x88CC` to `01:80:C2:00:00:0E` (blocked by IEEE 802.1D bridges so neighbors stay one-hop local), packing mandatory Chassis ID, Port ID, TTL, and optional System/Management/LLDP-MED TLVs.',
    explanationNe:
      'LLDP मानक IEEE 802.1AB प्रोटोकल हो जसले Ethertype `0x88CC` र म्याक `01:80:C2:00:00:0E` (एउटै लिङ्कमा सीमित) प्रयोग गरी TLV ढाँचामा पोर्ट, च्यासिस र PoE/VLAN जानकारी आदानप्रदान गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IEEE 802.1AB — LLDP Standard',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-381',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: 5G Transport & Timing Synchronization',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-SYNC',
    topic: 'Packet Timing Synchronization — IEEE 1588v2 PTP',
    subtopicId: 'NET-SYNC-02',
    subtopic: 'Two-Step Sync/Follow_Up/Delay_Req/Delay_Resp & Boundary/Transparent Clocks vs NTP',
    question:
      'Why do 4G LTE-TDD and 5G NR base stations (gNodeBs) rely on **IEEE 1588v2 PTP (with SyncE)** rather than classic NTP over IP, and how does PTP compute clock offset?',
    questionNe:
      '4G LTE-TDD र 5G NR बेस स्टेसनहरूमा सामान्य NTP को सट्टा **IEEE 1588v2 PTP** किन प्रयोग गरिन्छ र यसले समयको फरक (Offset) कसरी गणना गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'NTP provides sub-nanosecond phase accuracy without hardware support while PTP only achieves ±50 ms precision',
        textNe: 'NTP ले हार्डवेयर बिना न्यानोसेकेन्ड शुद्धता दिन्छ र PTP ले ±५० ms मात्र दिन्छ',
      },
      {
        key: 'B',
        text: 'PTP uses NIC/PHY hardware timestamping (`Sync`, `Follow_Up`, `Delay_Req`, `Delay_Resp`) plus Boundary/Transparent Clocks along switches to eliminate queuing jitter, achieving sub-microsecond phase sync (±1.5 µs TDD requirement vs millisecond-scale software NTP)',
        textNe: 'PTP ले NIC/PHY स्तरको हार्डवेयर टाइमस्ट्याम्पिङ (`Sync`, `Follow_Up`, `Delay_Req`, `Delay_Resp`) तथा Boundary/Transparent Clock द्वारा स्विच क्यु जिटर हटाएर माइक्रोसेकेन्डभन्दा सानो (±१.५ µs) फेज सिङ्क दिन्छ',
      },
      {
        key: 'C',
        text: 'PTP relies exclusively on GPS satellites inside every basement DU without any Ethernet packets',
        textNe: 'PTP ले इथरनेट प्याकेट नै नपठाई प्रत्येक बेसमेन्ट भित्र सिधै GPS मात्र चलाउँछ',
      },
      {
        key: 'D',
        text: 'PTP assumes one-way propagation delay without ever sending Delay_Req from the slave clock',
        textNe: 'PTP मा स्लेभ घडीले कहिल्यै Delay_Req सन्देश पठाउँदैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'From timestamps `t1` (Master `Sync` egress), `t2` (Slave `Sync` ingress), `t3` (Slave `Delay_Req` egress), and `t4` (Master `Delay_Req` ingress), PTP solves `offset = [(t2 - t1) - (t4 - t3)] / 2` and `mean_delay = [(t2 - t1) + (t4 - t3)] / 2` assuming symmetric paths. Hardware timestamping plus ITU-T G.8275.1 Boundary Clocks achieve sub-microsecond accuracy required by 5G TDD frames.',
    explanationNe:
      'PTP ले `t1, t2, t3, t4` हार्डवेयर टाइमस्ट्याम्प र मध्यमार्गमा Boundary/Transparent Clock प्रयोग गरी `offset = [(t2 - t1) - (t4 - t3)] / 2` सूत्रबाट ५जी TDD का लागि आवश्यक उप–माइक्रोसेकेन्ड फेज सिङ्क्रोनाइजेसन प्राप्त गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IEEE 1588v2 / ITU-T G.8275.1 Telecom Profile',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-382',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: VoIP, IMS & Multimedia Signaling',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-VOIP',
    topic: 'SIP Call Control & Voice Codec Trade-offs',
    subtopicId: 'TEL-VOIP-02',
    subtopic: 'SIP Three-Way Handshake (INVITE/200 OK/ACK), SDP Offer/Answer & G.711 vs G.729',
    question:
      'During a VoIP/VoLTE call controlled by **SIP (RFC 3261)** carrying **SDP** media negotiation, which statement accurately captures the signaling sequence and the contrast between **G.711** and **G.729** audio codecs?',
    questionNe:
      '**SIP (RFC 3261)** र **SDP** प्रयोग हुने VoIP कल स्थापना प्रक्रिया तथा **G.711** र **G.729** अडियो कोडेकबीचको भिन्नताबारे निम्नमध्ये कुन कथन सही छ?',
    options: [
      {
        key: 'A',
        text: 'SIP transmits live RTP voice samples inside TCP REGISTER messages at 128 kbps',
        textNe: 'SIP ले प्रत्यक्ष आवाजका RTP नमुनाहरू TCP REGISTER सन्देशभित्रै पठाउँछ',
      },
      {
        key: 'B',
        text: 'Session setup uses an `INVITE` (SDP offer) → `180 Ringing` → `200 OK` (SDP answer) → `ACK` three-way handshake before bidirectional RTP media flows (`BYE` tears down); uncompressed companded **G.711** uses **64 kbps** PCM (8 kHz × 8-bit μ/A-law) with minimal DSP delay, while **G.729** compresses speech to **8 kbps** (CS-ACELP) trading higher algorithmic delay/CPU for bandwidth efficiency',
        textNe: '`INVITE` (SDP अफर) → `180 Ringing` → `200 OK` (SDP उत्तर) → `ACK` पश्चात् दुवैतर्फ RTP आवाज प्रवाह हुन्छ (`BYE` ले कल टुङ्ग्याउँछ); **G.711** ले कम्प्रेसन बिना **६४ kbps** PCM प्रयोग गर्छ भने **G.729** ले CS-ACELP द्वारा ब्यान्डविथ बचाउँदै **८ kbps** मा झार्छ',
      },
      {
        key: 'C',
        text: 'G.729 consumes 64 kbps while G.711 compresses audio down to 5.3 kbps',
        textNe: 'G.729 ले ६४ kbps लिन्छ र G.711 ले आवाजलाई ५.३ kbps मा खुम्च्याउँछ',
      },
      {
        key: 'D',
        text: 'SIP uses HTTP HTML pages inside the Media Access Control trailer instead of MIME/SDP',
        textNe: 'SIP ले SDP को सट्टा MAC ट्रेलरमा HTML पृष्ठ पठाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'SIP uses an `INVITE` / `200 OK` / `ACK` transaction specifically so provisional alerting (`180 Ringing`) can span tens of seconds without TCP-like retransmission timeouts breaking `INVITE` reliability; SDP inside offer/answer negotiates RTP IPs, UDP ports, and payload codecs (`PCMU/PCMA` G.711 = 64 kbps vs `G.729` = 8 kbps).',
    explanationNe:
      'SIP को `INVITE`–`200 OK`–`ACK` त्रिपक्षीय ह्यान्डशेकले SDP मार्फत RTP पोर्ट र कोडेक तय गर्छ। G.711 (६४ kbps) ले उच्च गुणस्तर र न्यून डिले दिन्छ भने G.729 (८ kbps) ले कम ब्यान्डविथमा चल्ने फाइदा दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IETF RFC 3261 (SIP) / ITU-T G.711 & G.729',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-383',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core Telecom AAA & Subscriber Management',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-AAA',
    topic: 'Carrier AAA Evolution — RADIUS vs Diameter (Multi-Select)',
    subtopicId: 'TEL-AAA-01',
    subtopic: 'Diameter RFC 6733 (TCP/SCTP 3868, AVPs, Peer-to-Peer) Replacing Legacy UDP RADIUS in 4G EPC/IMS',
    question:
      '**[Multi-Select]** Why did 3GPP LTE Evolved Packet Core (e.g., S6a, Gx) and IMS interfaces standardize on **Diameter (RFC 6733)** instead of legacy **RADIUS (RFC 2865)**? Select all **THREE** valid architectural distinctions.',
    questionNe:
      '**[बहु–छनोट]** 3GPP LTE कोर (जस्तै S6a, Gx) र IMS नेटवर्कमा पुरानो **RADIUS** को सट्टा **Diameter (RFC 6733)** किन अपनाइयो? सही **तीन** प्राविधिक कारणहरू छान्नुहोस्।',
    options: [
      {
        key: 'A',
        text: 'Diameter runs over reliable connection-oriented transport (**TCP or SCTP**, port 3868) with application-layer watchdog (`DWR`/`DWA`) failover, whereas classic RADIUS relies on connectionless UDP (1812/1813)',
        textNe: 'RADIUS कनेक्सन–रहित UDP (1812/1813) मा चल्छ भने Diameter ले भरपर्दो **TCP वा SCTP** (पोर्ट 3868) र वाचडग (`DWR`/`DWA`) फेलओभर प्रयोग गर्छ',
      },
      {
        key: 'B',
        text: 'Diameter uses standardized 32-bit **AVPs (Attribute-Value Pairs)** supporting peer-to-peer server-initiated commands (e.g., Re-Auth-Request `RAR` / Abort-Session) and full packet TLS/IPsec security—unlike RADIUS which encrypts only the User-Password attribute',
        textNe: 'Diameter ले ३२–बिटको **AVP** र पियर–टु–पियर सर्भर–प्रारम्भित कमान्ड (`RAR`) सँगै सम्पूर्ण सन्देश TLS/IPsec बाट सुरक्षित गर्न सक्छ, जबकि RADIUS ले पासवर्ड मात्र इन्क्रिप्ट गर्थ्यो',
      },
      {
        key: 'C',
        text: 'Diameter preserves guaranteed 100% accounting delivery and larger payload capacity beyond RADIUS’s 8-bit attribute length limit (253-byte value ceiling)',
        textNe: 'Diameter ले ग्यारेन्टेड अकाउन्टिङ डेलिभरी र RADIUS को २५३–बाइट एट्रिब्युट सीमाभन्दा ठूलो पेलोड क्षमता प्रदान गर्छ',
      },
      {
        key: 'D',
        text: 'Diameter operates strictly at OSI Layer 2 without requiring IP addresses or transport sockets',
        textNe: 'Diameter बिना IP ठेगाना र ट्रान्सपोर्ट सकेट सिधै OSI Layer 2 मा चल्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Diameter solved RADIUS’s UDP unreliability, 8-bit attribute-length constraint, lack of peer-initiated push messages, and weak shared-secret partial encryption—moving carrier AAA onto TCP/SCTP with full TLS/IPsec and structured 32-bit AVPs. Option D is false (Diameter sits at the Application layer over TCP/SCTP).',
    explanationNe:
      'A (TCP/SCTP र DWR/DWA), B (AVP, सर्भरबाट पठाइने RAR तथा TLS/IPsec सुरक्षा) र C (विश्वसनीय अकाउन्टिङ र ठूलो AVP क्षमता) Diameter का प्रमुख सुधार हुन्; D गलत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 6733 (Diameter Base Protocol) / 3GPP TS 29.272',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-384',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Wireless & Cellular Access Networks',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-RAD',
    topic: 'Error Control in 4G/5G Air Interface — HARQ',
    subtopicId: 'TEL-RAD-07',
    subtopic: 'Soft-Combining HARQ: Chase Combining (CC) vs Incremental Redundancy (IR)',
    question:
      'Instead of discarding corrupted packets like pure Stop-and-Wait ARQ, how do **Chase Combining (CC)** and **Incremental Redundancy (IR)** operate within LTE / 5G NR **Hybrid ARQ (HARQ)**?',
    questionNe:
      'त्रुटिपूर्ण प्याकेट पूरै फाल्ने सामान्य ARQ को सट्टा LTE / 5G NR को **Hybrid ARQ (HARQ)** अन्तर्गत **Chase Combining (CC)** र **Incremental Redundancy (IR)** ले कसरी काम गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Corrupted soft bits are buffered in the receiver; **Chase Combining** retransmits the exact same coded block for maximal-ratio SNR soft-combining, whereas **Incremental Redundancy** sends different redundancy versions (additional parity bits) that incrementally lower the effective code rate for coding gain',
        textNe: 'रिसीभरले त्रुटिपूर्ण सफ्ट–बिटहरू सुरक्षित राख्छ; **Chase Combining** ले SNR बढाउन उही कोडेड ब्लक पुनः पठाउँछ भने **Incremental Redundancy** ले फरक–फरक प्यारिटी बिट (Redundancy Versions) पठाई कोडिङ गेन समेत बढाउँछ',
      },
      {
        key: 'B',
        text: 'Both CC and IR discard the failed frame at Layer 1 and wait for TCP slow-start retransmission after 1 second',
        textNe: 'CC र IR दुवैले त्रुटिपूर्ण फ्रेम Layer 1 मै फालेर TCP को १ सेकेन्डको टाइमर कुर्दछन्',
      },
      {
        key: 'C',
        text: 'Incremental Redundancy changes carrier frequency from 1800 MHz to 28 GHz on every NACK',
        textNe: 'Incremental Redundancy ले प्रत्येक NACK मा फ्रिक्वेन्सी १८०० MHz बाट २८ GHz मा बदल्छ',
      },
      {
        key: 'D',
        text: 'Chase Combining works only in wired gigabit fiber links with zero channel noise',
        textNe: 'Chase Combining केवल तारयुक्त फाइबरमा मात्र प्रयोग हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'HARQ combines FEC with fast Layer-1 MAC/PHY retransmissions (N-process Stop-and-Wait). Retaining soft LLR values from failed attempts lets Chase Combining add signal energy across identical transmissions (energy combining gain), while Incremental Redundancy (used in LTE/5G) transmits fresh punctured parity sets (`RV0..RV3`), obtaining both SNR gain and additional coding gain.',
    explanationNe:
      'HARQ मा अघिल्लो त्रुटिपूर्ण सफ्ट–बिट नफाली नयाँ पुनःप्रसारणसँग जोडिन्छ। Chase Combining ले उही बिट दोहोर्‍याएर SNR सुधार्छ भने Incremental Redundancy ले थप प्यारिटी संस्करण पठाई कोडिङ गेन समेत थप्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 36.212 / TS 38.212 — HARQ Processing',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-385',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Information Theory & Digital Communications',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-PHY',
    topic: 'Capacity-Approaching FEC — Turbo Codes',
    subtopicId: 'TEL-PHY-04',
    subtopic: 'Parallel Concatenated Convolutional Codes (PCCC), Interleaver & Iterative BCJR/MAP Decoding',
    question:
      'Introduced by Berrou, Glavieux, and Thitimajshima (1993) and standardized across 3G UMTS and 4G LTE traffic channels, what structural elements allow **Turbo Codes** to operate within fractions of a dB of the Shannon capacity limit?',
    questionNe:
      '3G UMTS र 4G LTE च्यानलहरूमा प्रयुक्त **टर्बो कोड (Turbo Codes)** लाई शान्नोन क्षमता सीमाको अत्यन्त नजिक पुर्‍याउने मुख्य संरचनात्मक तत्वहरू के–के हुन्?',
    options: [
      {
        key: 'A',
        text: 'Single-parity check bits interleaved with differential Manchester line coding',
        textNe: 'म्यान्चेस्टर लाइन कोडिङसँग सिङ्गल प्यारिटी बिट',
      },
      {
        key: 'B',
        text: 'Two Parallel Concatenated Recursive Systematic Convolutional (RSC) encoders separated by a pseudo-random **interleaver**, paired with **iterative SISO (BCJR/MAP)** decoders exchanging extrinsic log-likelihood information',
        textNe: 'छद्म–यादृच्छिक **इन्टर्लिभर (Interleaver)** द्वारा अलग्याइएका दुई समानान्तर **RSC** इन्कोडरहरू र बाह्य जानकारी (Extrinsic LLR) साटासाट गर्दै चक्रिय रूपमा डिकोड गर्ने **इटररेटिभ SISO (BCJR/MAP)** डिकोडर',
      },
      {
        key: 'C',
        text: 'Hard-decision Hamming (7,4) block repetition decoded in one non-iterative pass',
        textNe: 'एकपटक मात्र डिकोड हुने हार्ड–डिसिजन ह्यामिङ (७,४) कोड',
      },
      {
        key: 'D',
        text: 'Unencoded analog FM modulation coupled with Reed–Solomon erasure without interleaving',
        textNe: 'इन्टर्लिभर बिनाको एनालग FM मोडुलेसन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Turbo codes feed the same information stream into two parallel RSC encoders—the second operating on a pseudo-randomly interleaved permutation so low-weight error patterns in one encoder produce high-weight codewords in the other. At the receiver, two Soft-Input Soft-Output (SISO / BCJR) decoders iterate several passes, exchanging extrinsic LLRs until convergence.',
    explanationNe:
      'टर्बो कोडमा दुईवटा समानान्तर RSC इन्कोडरबीच इन्टर्लिभर राखिन्छ र रिसीभरमा दुई SISO डिकोडरले चक्रीय रूपमा बाह्य विश्वास मान (Extrinsic LLR) साटासाट गर्दै अत्यन्त न्यून त्रुटि दर हासिल गर्दछन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Berrou et al. (1993) / 3GPP TS 36.212 Channel Coding',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-386',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Wireless & Cellular Access Networks',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-PHY',
    topic: 'Multicarrier Modulation — OFDM Cyclic Prefix & SC-FDMA',
    subtopicId: 'TEL-PHY-05',
    subtopic: 'Cyclic Prefix Guard Interval (≥ Delay Spread) for ISI/ICI Mitigation & LTE Uplink SC-FDMA PAPR Advantage',
    question:
      'Why does OFDM insert a **Cyclic Prefix (CP)** before each IFFT symbol, and why did 4G LTE choose **SC-FDMA (DFT-spread OFDM)** instead of plain OFDMA for the mobile handset **uplink**?',
    questionNe:
      'OFDM प्रणालीमा प्रत्येक सिम्बोलअघि **साइक्लिक प्रिफिक्स (Cyclic Prefix)** किन राखिन्छ र 4G LTE को मोबाइल **अपलिङ्क** मा साधारण OFDMA को सट्टा **SC-FDMA** किन रोजियो?',
    options: [
      {
        key: 'A',
        text: 'Copying the tail of the OFDM symbol to its front (length ≥ maximum multipath delay spread) eliminates **ISI** and preserves circular convolution to prevent **ICI** (subcarrier orthogonality loss); **SC-FDMA** adds a pre-IFFT DFT spreading stage to drastically lower **PAPR**, saving UE power-amplifier battery and cost',
        textNe: 'सिम्बोलको अन्तिम भाग अगाडि सारेर राखिने CP (लम्बाइ ≥ अधिकतम मल्टिपाथ डिले स्प्रेड) ले **ISI** हटाउनुका साथै सर्कुलर कन्भोलुसन कायम राखी **ICI** रोक्छ; **SC-FDMA** ले IFFT अघि DFT फैलाउने चरण थपी **PAPR** घटाउँछ, जसले मोबाइल ब्याट्री र PA दक्षता जोगाउँछ',
      },
      {
        key: 'B',
        text: 'Cyclic Prefix raises PAPR deliberately to quadruple amplifier power dissipation in smartphones',
        textNe: 'साइक्लिक प्रिफिक्सले स्मार्टफोनमा ब्याट्री खपत चार गुणा बढाउन PAPR बढाउँछ',
      },
      {
        key: 'C',
        text: 'SC-FDMA uses analog frequency hopping without any FFT/IFFT hardware',
        textNe: 'SC-FDMA मा कुनै FFT/IFFT हार्डवेयर हुँदैन',
      },
      {
        key: 'D',
        text: 'Cyclic Prefix compresses user payload data at a 10:1 lossless ratio',
        textNe: 'साइक्लिक प्रिफिक्सले डेटा १०:१ अनुपातमा कम्प्रेस गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Making the CP duration longer than the channel impulse response turns linear multipath convolution into circular convolution, allowing simple single-tap frequency-domain equalization (`Y[k] = H[k]X[k]`) with zero ISI/ICI. Because pure OFDMA sums many independent subcarriers into high Peak-to-Average Power Ratio (PAPR) spikes, LTE uplink adds an M-point DFT precoder (SC-FDMA) so battery-constrained phones transmit single-carrier-like low-PAPR waveforms.',
    explanationNe:
      'मल्टिपाथ डिले स्प्रेडभन्दा लामो साइक्लिक प्रिफिक्सले ISI र उप–वाहकबीचको ICI दुवै रोक्छ। अपलिङ्कमा मोबाइल ब्याट्री र पावर एम्प्लिफायर जोगाउन उच्च PAPR घटाउने DFT–प्रीकोडेड SC-FDMA प्रयोग गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 36.211 / Goldsmith Wireless Communications',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-387',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Digital Modulation & RF Quality',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-MOD',
    topic: 'Constellation Geometry, Gray Coding & EVM',
    subtopicId: 'TEL-MOD-03',
    subtopic: 'M-QAM vs M-PSK Distance Scaling, Gray Bit-Mapping & Error Vector Magnitude (EVM)',
    question:
      'When scaling from **16-QAM** to **256-QAM** under constant average transmit power, what happens to the **minimum Euclidean distance** between constellation points, and what roles do **Gray coding** and **EVM** play?',
    questionNe:
      'औसत प्रसारण पावर स्थिर राख्दै **16-QAM** बाट **256-QAM** मा जाँदा कन्स्टेलेसन विन्दुहरूबीचको न्यूनतम दूरीमा के असर पर्छ, तथा **Gray कोडिङ** र **EVM** को भूमिका के हो?',
    options: [
      {
        key: 'A',
        text: 'Euclidean spacing doubles with higher QAM order, making 256-QAM much more noise-tolerant than QPSK',
        textNe: 'उच्च QAM सँगै दूरी दोब्बर हुने भएकाले 256-QAM ले QPSK भन्दा धेरै नोइज सहन सक्छ',
      },
      {
        key: 'B',
        text: 'Adjacent symbol spacing **shrinks sharply** (requiring much higher SNR/CINR); **Gray coding** ensures adjacent constellation neighbors differ by **only 1 bit** to minimize BER per symbol error, while **EVM** quantifies the RMS vector deviation between measured and ideal I/Q points',
        textNe: 'नजिकका विन्दुबीचको दूरी **धेरै साँघुरिन्छ** (उच्च SNR आवश्यक पर्छ); **Gray कोडिङ** ले छेउछाउका सिम्बोलबीच **१ बिट मात्र** फरक पारी BER घटाउँछ, र **EVM** ले वास्तविक तथा आदर्श I/Q विन्दुबीचको त्रुटि परिमाण नाप्छ',
      },
      {
        key: 'C',
        text: '256-QAM encodes 16 bits per symbol using only phase variations on the unit circle',
        textNe: '256-QAM ले एकाइ वृत्तमा फेज मात्र बदलेर प्रति सिम्बोल १६ बिट पठाउँछ',
      },
      {
        key: 'D',
        text: 'EVM measures optical chromatic dispersion exclusively in picoseconds/nm',
        textNe: 'EVM ले केवल अप्टिकल फाइबरको क्रोमेटिक डिस्पर्सन नाप्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Higher-order rectangular QAM (4→6→8 bits/symbol) packs dense amplitude+phase grids into the same power envelope, shrinking `d_min` and demanding higher SNR (and stricter PA linearity / phase noise, measured directly by low Error Vector Magnitude % or dB). Gray labeling ensures most likely nearest-neighbor symbol errors flip only 1 of the `log2(M)` bits.',
    explanationNe:
      'उच्च क्रमको QAM मा उही पावरभित्र धेरै विन्दु खाँदिँदा विन्दुबीचको दूरी घट्छ र कडा SNR र कम EVM चाहिन्छ। Gray कोडिङले नजिकका सिम्बोलमा त्रुटि हुँदा १ बिट मात्र बिग्रने व्यवस्था गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Proakis Digital Communications / 3GPP RF Conformance',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-388',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Digital Electronics & VLSI Fundamentals',
    subject: 'Computer Architecture & Embedded Systems',
    topicId: 'EE-DIG',
    topic: 'Static CMOS Inverter — Noise Margins & Dynamic Power',
    subtopicId: 'EE-DIG-01',
    subtopic: 'CMOS Inverter VTC (NM_H = V_OH − V_IH, NM_L = V_IL − V_OL) & Dynamic Power P = α C_L V_DD² f',
    question:
      'For a static **CMOS inverter** (PMOS pull-up, NMOS pull-down) driving load capacitance $C_L$ at clock frequency $f$ and supply voltage $V_{DD}$, which set of expressions correctly describes its **noise margins** and **dynamic switching power**?',
    questionNe:
      'लोड क्यापासिट्यान्स $C_L$, आवृत्ति $f$ र सप्लाई भोल्टेज $V_{DD}$ मा चल्ने **CMOS इन्भर्टर** को **Noise Margins** र **Dynamic Switching Power** का सही सूत्र कुन हुन्?',
    options: [
      {
        key: 'A',
        text: '$NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$, and dynamic switching power scales quadratically with supply voltage as $P_{\\text{dyn}} = \\alpha \\, C_L \\, V_{DD}^2 \\, f$ (negligible static DC current in steady state)',
        textNe: '$NM_H = V_{OH} - V_{IH}$, $NM_L = V_{IL} - V_{OL}$ र डाइनामिक स्विचिङ पावर $P_{\\text{dyn}} = \\alpha \\, C_L \\, V_{DD}^2 \\, f$ हुन्छ (स्थिर अवस्थामा करिब शून्य स्थिर करेन्ट)',
      },
      {
        key: 'B',
        text: '$P_{\\text{dyn}}$ decreases linearly as $V_{DD}$ rises and static CMOS conducts 50% $V_{DD}$ current whenever output is logic HIGH',
        textNe: '$V_{DD}$ बढ्दा डाइनामिक पावर घट्छ र स्थिर HIGH अवस्थामा धेरै DC करेन्ट बगिरहन्छ',
      },
      {
        key: 'C',
        text: '$NM_H = V_{OL} - V_{IL}$ and $P_{\\text{dyn}} = I^2 R / V_{DD}$ independent of clock frequency $f$',
        textNe: '$NM_H = V_{OL} - V_{IL}$ र पावर आवृत्ति $f$ मा निर्भर हुँदैन',
      },
      {
        key: 'D',
        text: 'NMOS sits in the pull-up network connected to $V_{DD}$ and PMOS connects exclusively to GND',
        textNe: 'NMOS $V_{DD}$ तर्फ पुल–अप र PMOS GND तर्फ पुल–डाउनमा जोडिन्छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In static CMOS, full rail-to-rail swing gives $V_{OH}=V_{DD}$ and $V_{OL}=0$, maximizing $NM_H = V_{OH}-V_{IH}$ and $NM_L = V_{IL}-V_{OL}$ with near-zero steady-state current (only subthreshold/gate leakage). Switching charges and discharges $C_L$, yielding $P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f$—which is why lowering $V_{DD}$ (DVFS) produces quadratic power savings.',
    explanationNe:
      'CMOS इन्भर्टरमा $NM_H = V_{OH} - V_{IH}$ तथा $NM_L = V_{IL} - V_{OL}$ हुन्छ र डाइनामिक पावर $P_{\\text{dyn}} = \\alpha C_L V_{DD}^2 f$ हुने भएकाले $V_{DD}$ घटाउँदा ऊर्जा खपतमा वर्ग–अनुपातमा बचत हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Rabaey / Weste & Harris — CMOS VLSI Design',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-389',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Embedded Systems & Hardware Interfaces',
    subject: 'Computer Architecture & Embedded Systems',
    topicId: 'EMB-BUS',
    topic: 'Serial Peripheral Buses — SPI vs I²C',
    subtopicId: 'EMB-BUS-03',
    subtopic: 'SPI (4-Wire Full-Duplex Push-Pull CS) vs I²C (2-Wire Open-Drain SDA/SCL, Addressing & ACK)',
    question:
      'When interfacing sensors, EEPROMs, and RF transceivers on an embedded PCB, how do **SPI** and **I²C** differ in physical wiring, duplexing, and device addressing?',
    questionNe:
      'इम्बेडेड PCB मा सेन्सर वा ट्रान्ससिभर जोड्दा प्रयोग हुने **SPI** र **I²C** बसहरू तारको सङ्ख्या, डुप्लेक्स र डिभाइस एड्रेसिङमा कसरी फरक पर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'I²C is 4-wire full-duplex running natively at 50 MHz with per-slave chip-select lines, while SPI uses 2 open-drain wires with 7-bit addresses',
        textNe: 'I²C ४–तारको फुल–डुप्लेक्स बस हो र SPI ले २ ओपन–ड्रेन तार र ७–बिट ठेगाना प्रयोग गर्छ',
      },
      {
        key: 'B',
        text: '**SPI** uses 4 push-pull wires (`SCLK`, `MOSI`, `MISO`, per-target `CS/SS`) enabling high-speed **full-duplex** transfer with no addressing protocol overhead; **I²C** uses **2 open-drain lines** (`SDA`, `SCL` with pull-up resistors) supporting multi-controller **half-duplex** communication via **7-bit/10-bit addresses** and byte-level `ACK/NACK`',
        textNe: '**SPI** ले ४ पुस–पुल तार (`SCLK`, `MOSI`, `MISO`, प्रत्येक डिभाइसका लागि `CS`) प्रयोग गरी एड्रेस ओभरहेड बिना उच्च गतिको **फुल–डुप्लेक्स** प्रसारण गर्छ; **I²C** ले पुल–अप रेसिस्टरसहितका **२ ओपन–ड्रेन तार** (`SDA`, `SCL`) मा **७/१०–बिट ठेगाना** र बाइटपिच्छे `ACK/NACK` मार्फत **हाफ–डुप्लेक्स** संवाद गर्छ',
      },
      {
        key: 'C',
        text: 'Both SPI and I²C require external 120 Ω differential termination resistors like CAN/RS-485',
        textNe: 'SPI र I²C दुवैमा CAN जस्तै १२० Ω डिफरेन्सियल टर्मिनेसन चाहिन्छ',
      },
      {
        key: 'D',
        text: 'I²C cannot support more than one slave device on the same SDA/SCL bus',
        textNe: 'I²C को एउटै SDA/SCL बसमा एकभन्दा बढी स्लेभ डिभाइस जोड्न मिल्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'SPI trades extra chip-select GPIO pins (`3 + N` wires) for tens of MHz push-pull full-duplex throughput without start/address framing. I²C saves pins (`SDA` + `SCL` with pull-ups, supporting clock stretching & arbitration) at standard speeds (100/400 kHz / 1–3.4 MHz) using 7/10-bit addresses and `ACK/NACK` bits.',
    explanationNe:
      'SPI ले अलग `CS` पिनसहित ४ तारमा तीव्र फुल–डुप्लेक्स डेटा पठाउँछ भने I²C ले २ ओपन–ड्रेन तार (`SDA`/`SCL`) मा ७/१०–बिट ठेगाना र `ACK/NACK` सहित धेरै डिभाइस जोड्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Embedded Systems Architecture / NXP UM10204 (I²C) & Motorola SPI',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-390',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Cryptography & Information Security',
    subject: 'Information Security & Cyber Law',
    topicId: 'SEC-CRY',
    topic: 'Public-Key Cryptosystems — ElGamal Encryption',
    subtopicId: 'SEC-CRY-07',
    subtopic: 'Discrete Logarithm Assumption, Ephemeral Nonce k Randomization & 2:1 Ciphertext Expansion',
    question:
      'Resting on the computational hardness of the **Discrete Logarithm Problem (DLP)** over a cyclic group $\\mathbb{Z}_p^*$, what distinguishes **ElGamal encryption** from textbook deterministic RSA?',
    questionNe:
      'साइक्लिक ग्रुप $\\mathbb{Z}_p^*$ मा **डिस्क्रिट लोगारिदम समस्या (DLP)** को कठिनतामा आधारित **ElGamal इन्क्रिप्सन** परम्परागत निर्धारक (Textbook) RSA भन्दा कुन गुणहरूले फरक हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'ElGamal is deterministic: encrypting the same plaintext twice with the same public key always yields identical ciphertext',
        textNe: 'ElGamal पूर्णतः निर्धारक हुने भएकाले उही प्लेनटेक्स्टलाई दोहोर्‍याएर इन्क्रिप्ट गर्दा सधैँ उही साइफरटेक्स्ट आउँछ',
      },
      {
        key: 'B',
        text: 'Each encryption draws a **fresh random ephemeral nonce $k$**, outputting pair $(c_1 = g^k \\bmod p,\\; c_2 = m \\cdot y^k \\bmod p)$—providing **probabilistic semantic security (IND-CPA)** at the cost of **2× ciphertext expansion** (reusing $k$ leaks plaintext ratios immediately!)',
        textNe: 'प्रत्येक इन्क्रिप्सनमा **नयाँ यादृच्छिक $k$** छानी $(c_1 = g^k \\bmod p,\\; c_2 = m \\cdot y^k \\bmod p)$ जोडी बनाइने हुँदा यो **प्रोब्याबिलिस्टिक (IND-CPA)** सुरक्षित हुन्छ र साइफरटेक्स्ट आकार **दोब्बर** हुन्छ (तर $k$ दोहोर्‍याए गोपनीयता भङ्ग हुन्छ)',
      },
      {
        key: 'C',
        text: 'ElGamal relies on integer factorization of $n = pq$ and cuts ciphertext size in half',
        textNe: 'ElGamal $n = pq$ को गुणनखण्डनमा आधारित भई साइफरटेक्स्ट आधा बनाउँछ',
      },
      {
        key: 'D',
        text: 'ElGamal is a symmetric stream cipher with a 56-bit DES key schedule',
        textNe: 'ElGamal ५६–बिटको सिमेट्रिक स्ट्रिम साइफर हो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'With public key $(p, g, y = g^x \\bmod p)$, choosing a fresh uniform random $k$ per message makes ElGamal randomized (semantic security under DDH). Ciphertext $(c_1, c_2)$ is twice the group element size, and reusing $k$ lets an attacker compute $c_2 / c_2\' = m / m\'$, breaking confidentiality just like nonce reuse in ECDSA breaks signing keys.',
    explanationNe:
      'ElGamal मा प्रत्येक पटक नयाँ $k$ प्रयोग गरिने भएकाले एउटै सन्देशको साइफरटेक्स्ट फरक–फरक आउँछ (IND-CPA सुरक्षा), आकार २ गुणाले बढ्छ, र $k$ दोहोर्‍याएमा प्लेनटेक्स्ट अनुपात खुल्ने गम्भीर त्रुटि हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Katz & Lindell — Introduction to Modern Cryptography',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-391',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Network & Web Security Operations',
    subject: 'Information Security & Cyber Law',
    topicId: 'SEC-PKI',
    topic: 'Automated PKI — ACME Protocol (RFC 8555)',
    subtopicId: 'SEC-PKI-04',
    subtopic: 'Automated Certificate Issuance/Renewal & HTTP-01, DNS-01 (Wildcards) & TLS-ALPN-01 Challenges',
    question:
      'Powering automated X.509 certificate issuance and short-lived rotation at scale (e.g., Let’s Encrypt / Certbot), how does the **ACME protocol (RFC 8555)** verify domain control?',
    questionNe:
      'आधुनिक वेब तथा क्लाउड सेवाहरूमा X.509 TLS प्रमाणपत्र स्वतः जारी र नवीकरण गर्न प्रयोग हुने **ACME प्रोटोकल (RFC 8555)** ले डोमेन स्वामित्व कसरी प्रमाणित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'By emailing scanned passport documents to an IANA registrar every 90 days',
        textNe: 'प्रत्येक ९० दिनमा इमेलबाट राहदानी पठाएर',
      },
      {
        key: 'B',
        text: 'Through automated signed JSON HTTPS exchanges where the CA issues cryptographic challenges—`HTTP-01` (`/.well-known/acme-challenge/` on port 80), **`DNS-01`** (`_acme-challenge` TXT record, **required for wildcard `*.domain` certs**), or `TLS-ALPN-01` (port 443)',
        textNe: 'स्वचालित HTTPS/JSON विनियममार्फत CA ले दिने **`HTTP-01`** (पोर्ट ८० पथ), **`DNS-01`** (`_acme-challenge` TXT रेकर्ड — **वाइल्डकार्ड `*.domain` का लागि अनिवार्य**), वा `TLS-ALPN-01` (पोर्ट ४४३) चुनौती पूरा गरेर',
      },
      {
        key: 'C',
        text: 'By disabling TLS verification inside clients and broadcasting private keys over BGP',
        textNe: 'क्लाइन्टमा TLS जाँच बन्द गरी BGP मा निजी साँचो पठाएर',
      },
      {
        key: 'D',
        text: 'Only via physical USB smart-card tokens mailed to every nginx reverse proxy',
        textNe: 'केवल प्रत्येक सर्भरमा भौतिक USB टोकन जोडेर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'ACME (RFC 8555) automates Domain Validation (DV) using JSON Web Signatures (JWS). `HTTP-01` proves control via `/.well-known/acme-challenge/<token>`, `TLS-ALPN-01` validates over port 443 ALPN `acme-tls/1`, and `DNS-01` writes a SHA-256 authorization TXT record under `_acme-challenge.<domain>` (the only standard method supporting wildcard certificates and non-public-HTTP hosts).',
    explanationNe:
      'ACME प्रोटोकलले `HTTP-01`, `TLS-ALPN-01` वा `DNS-01` चुनौतीमार्फत डोमेन नियन्त्रण प्रमाणित गरी स्वतः प्रमाणपत्र जारी/नवीकरण गर्छ; वाइल्डकार्ड (`*.example.com`) प्रमाणपत्रका लागि `DNS-01` अनिवार्य हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IETF RFC 8555 — Automatic Certificate Management Environment (ACME)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-392',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Application & Authentication Security',
    subject: 'Information Security & Cyber Law',
    topicId: 'SEC-AUTH',
    topic: 'Password Hashing & KDF Resistance — PBKDF2 vs scrypt / Argon2id',
    subtopicId: 'SEC-AUTH-05',
    subtopic: 'CPU-Bound Iteration Stretching (PBKDF2) vs Memory-Hard ASIC/GPU Resistance (Argon2id)',
    question:
      'Why do modern security standards (OWASP, RFC 9106) recommend **Argon2id** (or **scrypt**) over **PBKDF2-HMAC-SHA256**—and never bare SHA-256—for storing user password verifiers?',
    questionNe:
      'प्रयोगकर्ताको पासवर्ड ह्यास सुरक्षित राख्न साधारण SHA-256 कहिल्यै प्रयोग नगरी आधुनिक मापदण्डले **PBKDF2** भन्दा पनि **Argon2id** (वा **scrypt**) लाई किन प्राथमिकता दिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Bare SHA-256 cannot handle ASCII characters longer than 8 bytes',
        textNe: 'साधारण SHA-256 ले ८ बाइटभन्दा लामो पासवर्ड लिन सक्दैन',
      },
      {
        key: 'B',
        text: 'PBKDF2 is purely **CPU-bound** (tiny RAM footprint), letting attackers parallelize millions of hashes cheaply on **GPUs/ASICs**; **Argon2id** combines tunable **memory-hardness**, CPU iterations, and parallelism—making large-scale GPU/ASIC cracking economically prohibitive while hybridizing Argon2i (side-channel resistance) and Argon2d (GPU resistance)',
        textNe: 'PBKDF2 केवल **CPU–आधारित** (न्यून RAM चाहिने) भएकाले GPU/ASIC मा छिटो ब्रुट–फोर्स गर्न सकिन्छ; तर **Argon2id** ले कन्फिगर गर्न मिल्ने उच्च **मेमोरी–कठिनता (Memory-Hardness)**, समय लागत र साइड–च्यानल प्रतिरोध जोडी GPU/ASIC आक्रमणलाई आर्थिक रूपले असम्भवप्रायः बनाउँछ',
      },
      {
        key: 'C',
        text: 'Argon2id makes password hashing completely reversible using a master AES key',
        textNe: 'Argon2id ले मास्टर AES साँचोबाट मूल पासवर्ड सजिलै फिर्ता निकाल्न मिल्ने बनाउँछ',
      },
      {
        key: 'D',
        text: 'PBKDF2 automatically omits per-user cryptographic salts, whereas Argon2id omits outputs shorter than 1 MB',
        textNe: 'PBKDF2 ले कहिल्यै सल्ट (Salt) प्रयोग गर्न दिँदैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'General cryptographic hashes (SHA-256) are engineered for maximum speed (>10⁹ hashes/sec on GPUs). PBKDF2 slows CPUs via iterations `c`, yet fits easily inside tiny L1/register memory on GPUs/ASICs. Memory-hard KDFs like scrypt and the Password Hashing Competition winner **Argon2id** (RFC 9106) force megabytes of sequential/random RAM access per guess, crippling massively parallel hardware attackers.',
    explanationNe:
      'साधारण SHA-256 अति छिटो चल्ने भएकाले पासवर्डमा असुरक्षित हुन्छ। PBKDF2 ले CPU समय थपे पनि कम मेमोरीमै चल्ने हुँदा GPU/ASIC ले सजिलै तोड्न सक्छ; मेमोरी–हार्ड **Argon2id** ले ठूलो RAM माग गरी त्यस्ता हार्डवेयर आक्रमण रोक्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 9106 (Argon2) / OWASP Password Storage Cheat Sheet',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-393',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Artificial Intelligence & Deep Learning',
    subject: 'Artificial Intelligence & Machine Learning',
    topicId: 'AI-DL',
    topic: 'Generative Latent Models & Regularization (Multi-Select)',
    subtopicId: 'AI-DL-05',
    subtopic: 'Variational Autoencoder (ELBO + Reparameterization Trick) & Inverted Dropout Scaling',
    question:
      '**[Multi-Select]** Which **THREE** statements accurately describe training mechanics in **Variational Autoencoders (VAEs)** and **Dropout** regularization in deep neural networks?',
    questionNe:
      '**[बहु–छनोट]** गहिरो न्यूरल नेटवर्कमा प्रयुक्त **Variational Autoencoder (VAE)** र **Dropout** नियन्त्रण विधिसम्बन्धी निम्नमध्ये कुन **तीन** कथनहरू सही छन्?',
    options: [
      {
        key: 'A',
        text: 'A VAE maximizes the **ELBO (Evidence Lower Bound)**, balancing reconstruction likelihood against the **KL-divergence** $D_{KL}(q_\\phi(z|x) \\parallel p(z))$ that regularizes the encoder latent distribution toward a prior (typically $\\mathcal{N}(0, I)$)',
        textNe: 'VAE ले पुनर्निर्माण शुद्धता र ल्याटेन्ट वितरणलाई $\\mathcal{N}(0, I)$ नजिक राख्ने **KL–डाइभर्जेन्स** बीच सन्तुलन राख्दै **ELBO** अधिकतम पार्दछ',
      },
      {
        key: 'B',
        text: 'Because backpropagating gradients directly through random sampling $z \\sim \\mathcal{N}(\\mu, \\sigma^2)$ is blocked, the **reparameterization trick** writes $z = \\mu + \\sigma \\odot \\varepsilon$ with $\\varepsilon \\sim \\mathcal{N}(0, I)$ so gradients flow cleanly through $\\mu$ and $\\sigma$',
        textNe: 'यादृच्छिक स्याम्प्लिङ $z \\sim \\mathcal{N}(\\mu, \\sigma^2)$ बाट ब्याकप्रोपागेसन सम्भव नहुने भएकाले **रिप्यारामिटराइजेसन ट्रिक** ($z = \\mu + \\sigma \\odot \\varepsilon$, $\\varepsilon \\sim \\mathcal{N}(0, I)$) ले $\\mu$ र $\\sigma$ तर्फ ग्रेडिएन्ट प्रवाहित गराउँछ',
      },
      {
        key: 'C',
        text: 'Under **inverted dropout** (drop probability $p$), surviving activations during training are scaled by $1/(1 - p)$ so that **at inference time** no weight/activation scaling is needed and expected magnitudes match',
        textNe: '**Inverted Dropout** मा तालिमका क्रममा बाँकी रहेका सक्रिय न्यूरनलाई $1/(1 - p)$ ले गुणन गरिने भएकाले **अनुमान (Inference) समयमा** कुनै स्केलिङ गर्नुपर्दैन',
      },
      {
        key: 'D',
        text: 'Dropout randomly drops 50% of weights **only during production inference** while keeping 100% of units always active during backpropagation training',
        textNe: 'Dropout ले तालिममा सबै न्यूरन सक्रिय राखी केवल उत्पादन **इन्फरेन्सका बेला** आधा न्यूरन काट्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C precisely capture VAE ELBO optimization, the reparameterization trick decoupling noise $\\varepsilon$ from differentiable $(\\mu, \\sigma)$, and PyTorch/TensorFlow inverted dropout (`mask / (1 - p)` at train time, identity pass at `eval()`). Statement D is inverted—dropout masks activations stochastically during training to curb co-adaptation and runs the full ensemble deterministically at test time.',
    explanationNe:
      'कथन A (VAE को ELBO र KL–डाइभर्जेन्स), B (रिप्यारामिटराइजेसन ट्रिक $z = \\mu + \\sigma \\odot \\varepsilon$) र C (तालिममै $1/(1-p)$ स्केलिङ गर्ने Inverted Dropout) सही हुन्; D ठिक उल्टो र गलत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Kingma & Welling (2013 VAE) / Srivastava et al. (2014 Dropout)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
