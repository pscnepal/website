import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH20_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-829',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Climate Diplomacy — UNFCCC COP30',
    subtopicId: 'CA-ENV-35',
    subtopic: 'COP30 Host City — Belém, Brazil (Amazonia Climate Summit 2025)',
    question:
      'Following COP29 in Baku, Azerbaijan (2024), which Amazonian host city and country staged the **30th UN Climate Change Conference (COP30)** in November 2025?',
    questionNe:
      'बाकु, अजरबैजानमा सम्पन्न COP29 (२०२४) पछि नोभेम्बर २०२५ मा **३०औँ संयुक्त राष्ट्र जलवायु परिवर्तन सम्मेलन (COP30)** कुन देश र सहरमा आयोजना गरियो?',
    options: [
      { key: 'A', text: 'Buenos Aires, Argentina', textNe: 'ब्युनस आयर्स, अर्जेन्टिना' },
      { key: 'B', text: 'Bogotá, Colombia', textNe: 'बोगोटा, कोलम्बिया' },
      { key: 'C', text: 'Belém, Brazil', textNe: 'बेलेम, ब्राजिल' },
      { key: 'D', text: 'Lima, Peru', textNe: 'लिमा, पेरु' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'COP30 was hosted by Brazil in the Amazon gateway city of Belém (Pará state) in November 2025, spotlighting tropical forest conservation and updated NDC 3.0 climate pledges.',
    explanationNe:
      'सन् २०२५ नोभेम्बरमा ब्राजिलको अमेजन क्षेत्रको सहर बेलेम (Belém) मा COP30 जलवायु सम्मेलन आयोजना गरिएको थियो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNFCCC COP30 Official Host Designation',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-830',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-EDU',
    topic: 'UNESCO Global Education Observances',
    subtopicId: 'CA-EDU-05',
    subtopic: 'World Teachers’ Day (October 5 — 1966 UNESCO/ILO Recommendation)',
    question:
      'Commemorating the anniversary of the adoption of the 1966 ILO/UNESCO Recommendation concerning the Status of Teachers, on which annual date is **World Teachers’ Day** celebrated globally?',
    questionNe:
      'शिक्षकहरूको मर्यादा र अधिकारसम्बन्धी सन् १९६६ को ILO/UNESCO सिफारिस पारित भएको सम्झनामा प्रत्येक वर्ष कुन मितिमा **विश्व शिक्षक दिवस (World Teachers’ Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'September 5', textNe: 'सेप्टेम्बर ५' },
      { key: 'B', text: 'September 8', textNe: 'सेप्टेम्बर ८' },
      { key: 'C', text: 'November 14', textNe: 'नोभेम्बर १४' },
      { key: 'D', text: 'October 5', textNe: 'अक्टोबर ५' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'UNESCO established World Teachers’ Day on October 5 (celebrated annually since 1994) to mark the signing of the October 5, 1966 UNESCO/ILO Recommendation concerning the Status of Teachers.',
    explanationNe:
      'UNESCO ले सन् १९९४ देखि प्रत्येक वर्ष अक्टोबर ५ का दिन विश्व शिक्षक दिवस मनाउँदै आएको छ (सेप्टेम्बर ५ भारतको राष्ट्रिय शिक्षक दिवस हो भने सेप्टेम्बर ८ अन्तर्राष्ट्रिय साक्षरता दिवस हो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — World Teachers’ Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-831',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-09',
    subtopic: 'World Tuberculosis Day (March 24 — Dr. Robert Koch 1882)',
    question:
      'Marking the date in 1882 when Dr. Robert Koch announced the discovery of the bacterium causing tuberculosis (*Mycobacterium tuberculosis*), when is **World Tuberculosis (TB) Day** observed each year?',
    questionNe:
      'सन् १८८२ मा डा. रोबर्ट कोखले क्षयरोगको जीवाणु पत्ता लगाएको ऐतिहासिक दिनको सम्झनामा प्रत्येक वर्ष कुन मितिमा **विश्व क्षयरोग दिवस (World TB Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 4', textNe: 'फेब्रुअरी ४' },
      { key: 'B', text: 'March 24', textNe: 'मार्च २४' },
      { key: 'C', text: 'April 7', textNe: 'अप्रिल ७' },
      { key: 'D', text: 'May 8', textNe: 'मे ८' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'WHO marks World Tuberculosis Day on March 24 every year to raise public awareness about the End TB Strategy and Koch’s March 24, 1882 discovery.',
    explanationNe:
      'डा. रोबर्ट कोखले सन् १८८२ मार्च २४ मा क्षयरोगको जीवाणु घोषणा गरेको दिनको स्मरणमा प्रत्येक वर्ष मार्च २४ मा विश्व क्षयरोग दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'World Health Organization — World TB Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-832',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-10',
    subtopic: 'World Kidney Day (Second Thursday of March)',
    question:
      'Observed through a joint campaign of the International Society of Nephrology (ISN) and IFKF, on which recurring calendar schedule does **World Kidney Day** fall each year?',
    questionNe:
      'अन्तर्राष्ट्रिय नेफ्रोलोजी सोसाइटी (ISN) को पहलमा प्रत्येक वर्ष **विश्व मिर्गौला दिवस (World Kidney Day)** कुन दिन मनाइन्छ?',
    options: [
      { key: 'A', text: 'First Monday of February', textNe: 'फेब्रुअरीको पहिलो सोमबार' },
      { key: 'B', text: 'Last Sunday of April', textNe: 'अप्रिलको अन्तिम आइतबार' },
      { key: 'C', text: 'Second Thursday of March', textNe: 'मार्च महिनाको दोस्रो बिहीबार' },
      { key: 'D', text: 'Third Wednesday of October', textNe: 'अक्टोबरको तेस्रो बुधबार' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Kidney Day is observed annually on the second Thursday of March worldwide to highlight preventive screening for chronic kidney disease.',
    explanationNe:
      'प्रत्येक वर्ष मार्च महिनाको दोस्रो बिहीबार विश्व मिर्गौला दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Kidney Day Global Campaign',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-833',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Health & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-11',
    subtopic: 'World Stroke Day (October 29)',
    question:
      'Established by the World Stroke Organization (WSO) to promote early FAST symptom recognition and stroke prevention, on which annual date is **World Stroke Day** observed?',
    questionNe:
      'मस्तिष्कघात (Stroke) को शीघ्र पहिचान र रोकथामबारे जनचेतना फैलाउन विश्व स्ट्रोक सङ्गठन (WSO) द्वारा **विश्व मस्तिष्कघात दिवस (World Stroke Day)** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'September 29', textNe: 'सेप्टेम्बर २९' },
      { key: 'B', text: 'October 10', textNe: 'अक्टोबर १०' },
      { key: 'C', text: 'November 12', textNe: 'नोभेम्बर १२' },
      { key: 'D', text: 'October 29', textNe: 'अक्टोबर २९' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'World Stroke Day falls every October 29 (note: September 29 is World Heart Day, and October 10 is World Mental Health Day).',
    explanationNe:
      'प्रत्येक वर्ष अक्टोबर २९ मा विश्व मस्तिष्कघात दिवस (World Stroke Day) मनाइन्छ (सेप्टेम्बर २९ विश्व मुटु दिवस हो भने अक्टोबर १० विश्व मानसिक स्वास्थ्य दिवस हो)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Stroke Organization (WSO)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-834',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Social Affairs target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SOC',
    topic: 'UN Disability & Inclusion Observances',
    subtopicId: 'CA-SOC-07',
    subtopic: 'World Down Syndrome Day (March 21 — Symbolizing Triplication of Chromosome 21)',
    question:
      'Chosen specifically as the `21st day of the 3rd month` to signify the uniqueness of the triplication (**trisomy**) of the `21st chromosome`, when is **World Down Syndrome Day** observed by the United Nations?',
    questionNe:
      '२१औँ क्रोमोजोमको त्रिगुणन (**Trisomy 21**) को प्रतीकात्मक अर्थ झल्काउने गरी तेस्रो महिनाको २१औँ दिन छनोट गरिएको **विश्व डाउन सिन्ड्रोम दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'April 2', textNe: 'अप्रिल २' },
      { key: 'B', text: 'March 21', textNe: 'मार्च २१' },
      { key: 'C', text: 'May 17', textNe: 'मे १७' },
      { key: 'D', text: 'December 3', textNe: 'डिसेम्बर ३' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under UNGA Resolution 66/149 (adopted 2011), March 21 (3/21 = three copies of chromosome 21) has been officially observed as World Down Syndrome Day since 2012.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ६६/१४९ बमोजिम सन् २०१२ देखि प्रत्येक वर्ष मार्च २१ (३/२१ = २१औँ क्रोमोजोमका ३ प्रति) मा विश्व डाउन सिन्ड्रोम दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'United Nations — World Down Syndrome Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-835',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'United Nations Peace & Human Rights Days',
    subtopicId: 'CA-UN-19',
    subtopic: 'International Day of Non-Violence (October 2 — Mahatma Gandhi Birth Anniversary)',
    question:
      'Adopted by UN General Assembly Resolution 61/271 in 2007 to disseminate peace, tolerance, and non-violent civic action, on which annual date is the **International Day of Non-Violence** marked?',
    questionNe:
      'शान्ति, सहिष्णुता र अहिंसाको सन्देश प्रवर्द्धन गर्न संयुक्त राष्ट्र महासभाको प्रस्ताव ६१/२७१ द्वारा सन् २००७ मा घोषित **अन्तर्राष्ट्रिय अहिंसा दिवस (International Day of Non-Violence)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 30', textNe: 'जनवरी ३०' },
      { key: 'B', text: 'September 21', textNe: 'सेप्टेम्बर २१' },
      { key: 'C', text: 'October 2', textNe: 'अक्टोबर २' },
      { key: 'D', text: 'November 16', textNe: 'नोभेम्बर १६' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'October 2—the birth anniversary of Mahatma Gandhi—was designated by the UN General Assembly as the International Day of Non-Violence.',
    explanationNe:
      'महात्मा गान्धीको जन्मजयन्तीको अवसर पारेर संयुक्त राष्ट्रसङ्घले प्रत्येक वर्ष अक्टोबर २ लाई अन्तर्राष्ट्रिय अहिंसा दिवसका रूपमा मनाउने गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — Resolution 61/271',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-836',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Technical & Hydrology target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SCI',
    topic: 'UN Specialized Technical Agencies',
    subtopicId: 'CA-SCI-11',
    subtopic: 'World Meteorological Day (March 23 — WMO Convention 1950)',
    question:
      'Commemorating the entry into force of the Convention establishing the **World Meteorological Organization (WMO)** on that date in 1950, when is **World Meteorological Day** observed?',
    questionNe:
      'सन् १९५० मा **विश्व मौसम विज्ञान सङ्गठन (WMO)** स्थापना गर्ने महासन्धि लागू भएको दिनको सम्झनामा प्रत्येक वर्ष कुन मितिमा **विश्व मौसम दिवस (World Meteorological Day)** मनाइन्छ?',
    options: [
      { key: 'A', text: 'March 20', textNe: 'मार्च २०' },
      { key: 'B', text: 'April 26', textNe: 'अप्रिल २६' },
      { key: 'C', text: 'May 20', textNe: 'मे २०' },
      { key: 'D', text: 'March 23', textNe: 'मार्च २३' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'World Meteorological Day is celebrated every March 23 (immediately following World Water Day on March 22), marking the 1950 founding of the Geneva-based WMO.',
    explanationNe:
      'सन् १९५० मार्च २३ मा विश्व मौसम विज्ञान सङ्गठन (WMO) को महासन्धि लागू भएको दिनको स्मरणमा प्रत्येक वर्ष मार्च २३ मा विश्व मौसम दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'World Meteorological Organization (WMO)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-837',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Global Wellness & Cultural Observances',
    subtopicId: 'CA-UN-20',
    subtopic: 'International Day of Yoga (June 21 — Summer Solstice & UNGA 69/131)',
    question:
      'Proclaimed by UN General Assembly Resolution 69/131 in December 2014 and coinciding with the summer solstice in the Northern Hemisphere, on which annual date is the **International Day of Yoga** celebrated?',
    questionNe:
      'सन् २०१४ मा संयुक्त राष्ट्र महासभाको प्रस्ताव ६९/१३१ द्वारा घोषित र उत्तरी गोलार्धको ग्रीष्म अयनान्त (वर्षको लामो दिन) सँग मेल खाने **अन्तर्राष्ट्रिय योग दिवस** प्रत्येक वर्ष कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 21', textNe: 'मे २१' },
      { key: 'B', text: 'June 21', textNe: 'जुन २१' },
      { key: 'C', text: 'July 21', textNe: 'जुलाई २१' },
      { key: 'D', text: 'January 15', textNe: 'जनवरी १५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'International Day of Yoga has been celebrated globally on June 21 since 2015. Note: Nepal additionally celebrates its National Yoga Day on Magh 1.',
    explanationNe:
      'सन् २०१५ देखि प्रत्येक वर्ष जुन २१ मा अन्तर्राष्ट्रिय योग दिवस मनाइन्छ (नेपालमा राष्ट्रिय योग दिवस भने माघ १ गते मनाइन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — Resolution 69/131',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-838',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Social Security & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SOC',
    topic: 'UN Human Rights & Ageing Protection',
    subtopicId: 'CA-SOC-08',
    subtopic: 'World Elder Abuse Awareness Day (June 15 — UNGA 66/127)',
    question:
      'Designated by UN General Assembly Resolution 66/127 to promote dignity, social protection, and legal safeguards for senior citizens, on which date is **World Elder Abuse Awareness Day (WEAAD)** observed?',
    questionNe:
      'ज्येष्ठ नागरिकको सम्मान, सामाजिक सुरक्षा र दुर्व्यवहारविरुद्धको सचेतनाका लागि संयुक्त राष्ट्र महासभाको प्रस्ताव ६६/१२७ द्वारा घोषित **विश्व ज्येष्ठ नागरिक दुर्व्यवहारविरुद्धको सचेतना दिवस** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'October 1', textNe: 'अक्टोबर १' },
      { key: 'B', text: 'May 15', textNe: 'मे १५' },
      { key: 'C', text: 'June 15', textNe: 'जुन १५' },
      { key: 'D', text: 'August 19', textNe: 'अगस्ट १९' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'World Elder Abuse Awareness Day is observed every June 15 (distinct from the UN International Day of Older Persons on October 1).',
    explanationNe:
      'प्रत्येक वर्ष जुन १५ मा विश्व ज्येष्ठ नागरिक दुर्व्यवहारविरुद्ध सचेतना दिवस मनाइन्छ (अक्टोबर १ भने अन्तर्राष्ट्रिय ज्येष्ठ नागरिक दिवस हो)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'United Nations — World Elder Abuse Awareness Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-839',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-NPL',
    topic: 'National Civic & Constitutional Milestones of Nepal',
    subtopicId: 'CA-NPL-12',
    subtopic: 'Constitution Day of Nepal (Ashwin 3 — Promulgated 2072 BS)',
    question:
      'Marking the historic promulgation of the Constitution of Nepal by the Constituent Assembly on September 20, 2015, on which Bikram Sambat date does Nepal officially celebrate **Constitution Day (संविधान दिवस)**?',
    questionNe:
      'संविधानसभाबाट नेपालको संविधान जारी भएको ऐतिहासिक दिनको स्मरणमा नेपालमा प्रत्येक वर्ष **संविधान दिवस** कुन विक्रम संवत् मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'Falgun 7', textNe: 'फागुन ७' },
      { key: 'B', text: 'Baisakh 11', textNe: 'वैशाख ११' },
      { key: 'C', text: 'Jestha 15', textNe: 'जेठ १५' },
      { key: 'D', text: 'Ashwin 3', textNe: 'असोज ३' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Constitution of Nepal was promulgated on Ashwin 3, 2072 BS (September 20, 2015), celebrated annually as Constitution Day and National Day (Falgun 7 = National Democracy Day; Baisakh 11 = Loktantra Day; Jestha 15 = Republic Day).',
    explanationNe:
      '२०७२ असोज ३ गते संविधानसभाबाट नेपालको संविधान जारी भएकाले प्रत्येक वर्ष असोज ३ गते संविधान दिवस तथा राष्ट्रिय दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Government of Nepal — National Days Calendar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-840',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-NPL',
    topic: 'National Civic & Historical Observances of Nepal',
    subtopicId: 'CA-NPL-13',
    subtopic: 'Martyrs’ Day of Nepal (Magh 16 — Four Great Martyrs of 1997 BS)',
    question:
      'Commemorating the democratic sacrifice of Nepal’s four great martyrs — Shukraraj Shastri, Dharma Bhakta Mathema, Dashrath Chand, and Ganga Lal Shrestha (executed in Magh 1997 BS) — on which BS date is **Martyrs’ Day (शहीद दिवस)** observed across Nepal?',
    questionNe:
      'विसं १९९७ माघमा शहादत प्राप्त गर्ने चार महान् शहीदहरू (शुक्रराज शास्त्री, धर्मभक्त माथेमा, दशरथ चन्द र गङ्गालाल श्रेष्ठ) तथा ज्ञात–अज्ञात शहीदहरूको सम्मानमा नेपालमा प्रत्येक वर्ष **शहीद दिवस** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'Magh 10', textNe: 'माघ १०' },
      { key: 'B', text: 'Magh 16', textNe: 'माघ १६' },
      { key: 'C', text: 'Magh 19', textNe: 'माघ १९' },
      { key: 'D', text: 'Poush 27', textNe: 'पुस २७' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Martyrs’ Week (Magh 10–16) culminates every year on Magh 16 as Martyrs’ Day (शहीद दिवस): Shukraraj Shastri (Magh 10, Teku), Dharma Bhakta Mathema (Magh 13, Sifal), and Dashrath Chand & Ganga Lal Shrestha (Magh 15, Shobha Bhagawati).',
    explanationNe:
      'माघ १० देखि १६ सम्म मनाइने शहीद सप्ताहको अन्तिम दिन माघ १६ गते नेपालमा राष्ट्रिय शहीद दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Government of Nepal — Civic Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-841',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Education & PSC target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-NPL',
    topic: 'Nepal’s National Education Policy Milestone',
    subtopicId: 'CA-NPL-14',
    subtopic: 'National Education Day of Nepal (Ashwin 2 — Compulsory & Free Education Act 2075)',
    question:
      'By decision of the Government of Nepal (effective 2080 BS), on which Bikram Sambat date corresponding to the enactment of the **Compulsory and Free Education Act, 2075 BS** is **National Education Day (राष्ट्रिय शिक्षा दिवस)** now celebrated?',
    questionNe:
      'नेपाल सरकारको निर्णयअनुसार **अनिवार्य तथा निःशुल्क शिक्षा ऐन, २०७५** प्रमाणीकरण भएको ऐतिहासिक दिनका रूपमा विसं २०८० देखि **राष्ट्रिय शिक्षा दिवस** कुन मितिमा मनाइन्छ?',
    options: [
      { key: 'A', text: 'Bhadra 22', textNe: 'भदौ २२' },
      { key: 'B', text: 'Falgun 12', textNe: 'फागुन १२' },
      { key: 'C', text: 'Ashwin 2', textNe: 'असोज २' },
      { key: 'D', text: 'Poush 15', textNe: 'पुस १५' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The Compulsory and Free Education Act, 2075 was authenticated on Ashwin 2, 2075 BS. In 2080 BS, the Cabinet designated Ashwin 2 as Nepal’s National Education Day (note: Bhadra 22 is Civil Service Day / निजामती सेवा दिवस).',
    explanationNe:
      'अनिवार्य तथा निःशुल्क शिक्षा ऐन, २०७५ असोज २ गते प्रमाणीकरण भएकाले २०८० सालदेखि असोज २ गतेलाई राष्ट्रिय शिक्षा दिवसका रूपमा मनाउने निर्णय गरिएको हो (भदौ २२ निजामती सेवा दिवस हो)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Education, Science & Technology (MoEST Nepal)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-842',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Gender Equality & UN Global Observances',
    subtopicId: 'CA-UN-21',
    subtopic: 'International Women’s Day (March 8)',
    question:
      'Adopted by the United Nations in 1975 during International Women’s Year and celebrated each year in Nepal as *Nari Diwas*, on which date does **International Women’s Day** occur?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घले सन् १९७५ देखि औपचारिक रूपमा मनाउन थालेको र नेपालमा समेत विशेष रूपमा मनाइने **अन्तर्राष्ट्रिय महिला दिवस (International Women’s Day)** कुन मितिमा पर्दछ?',
    options: [
      { key: 'A', text: 'February 11', textNe: 'फेब्रुअरी ११' },
      { key: 'B', text: 'May 1', textNe: 'मे १' },
      { key: 'C', text: 'November 25', textNe: 'नोभेम्बर २५' },
      { key: 'D', text: 'March 8', textNe: 'मार्च ८' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'International Women’s Day is observed every March 8 (typically Falgun 24 in BS years). Note: Feb 11 is Int’l Day of Women and Girls in Science; Nov 25 is Elimination of Violence against Women.',
    explanationNe:
      'प्रत्येक वर्ष मार्च ८ मा अन्तर्राष्ट्रिय महिला दिवस मनाइन्छ (फेब्रुअरी ११ विज्ञानमा महिला र बालिका दिवस हो भने नोभेम्बर २५ महिला हिंसाविरुद्धको दिवस हो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations — International Women’s Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-843',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Multilateral Chemical & Hazardous Waste Treaties',
    subtopicId: 'CA-ENV-36',
    subtopic: 'Rotterdam (PIC), Stockholm (POPs) & Minamata (Mercury) Conventions',
    question:
      'Which statements accurately describe the **Rotterdam**, **Stockholm**, and **Minamata** international environmental conventions? *(Select all that apply)*',
    questionNe:
      'अन्तर्राष्ट्रिय वातावरणीय महासन्धिहरू **रोटरड्याम**, **स्टकहोम** र **मिनामाता** महासन्धिहरूका सम्बन्धमा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'The Rotterdam Convention (1998) establishes the Prior Informed Consent (PIC) procedure for international trade in hazardous chemicals and pesticides',
        textNe: 'रोटरड्याम महासन्धि (१९९८) ले जोखिमपूर्ण रसायन तथा कीटनाशकको अन्तर्राष्ट्रिय व्यापारमा पूर्वसूचित सहमति (PIC) प्रणाली लागू गर्छ',
      },
      {
        key: 'B',
        text: 'The Stockholm Convention (2001) targets the elimination or restriction of Persistent Organic Pollutants (POPs) such as DDT, PCBs, and dioxins',
        textNe: 'स्टकहोम महासन्धि (२००१) ले लामो समय वातावरणमा टिक्ने जैविक प्रदूषक (POPs जस्तै DDT, PCB) नियन्त्रण वा उन्मूलन गर्ने लक्ष्य राख्छ',
      },
      {
        key: 'C',
        text: 'The Minamata Convention (2013) is a legally binding global treaty designed to protect human health and the environment from anthropogenic emissions and releases of mercury',
        textNe: 'मिनामाता महासन्धि (२०१३) मानव स्वास्थ्य र वातावरणलाई पारो (Mercury) को हानिकारक उत्सर्जनबाट जोगाउने बाध्यकारी अन्तर्राष्ट्रिय सन्धि हो',
      },
      {
        key: 'D',
        text: 'All three treaties exclusively govern marine oil-tanker piracy in the Arctic Ocean',
        textNe: 'यी तीनवटै महासन्धि आर्कटिक महासागरको तेल ट्याङ्कर समुद्री डकैती नियन्त्रणमा मात्र सीमित छन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Rotterdam (PIC for hazardous chemicals), Stockholm (POPs), and Minamata (Mercury — named after Minamata, Japan) form the core UN chemicals and mercury governance cluster alongside the Basel Convention (hazardous waste movement). Statement D is fabricated.',
    explanationNe:
      'कथन A (रोटरड्याम: पूर्वसूचित सहमति/PIC), कथन B (स्टकहोम: POPs रसायन नियन्त्रण) र कथन C (मिनामाता: पारो/Mercury नियन्त्रण) सही छन्। कथन D गलत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNEP — BRS & Minamata Conventions',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-844',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Engineering & National Pride target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal’s National Pride Projects — TBM Breakthrough',
    subtopicId: 'CA-INF-07',
    subtopic: 'Bheri–Babai Diversion Multipurpose Project (First TBM Tunnel in Nepal)',
    question:
      'Which National Pride infrastructure project in Karnali/Lumbini Provinces became the **first project in Nepal** to excavate a tunnel using a **Tunnel Boring Machine (TBM)** (~12.2 km tunnel, 46.8 MW power & ~51,000 ha irrigation)?',
    questionNe:
      'नेपालमा **पहिलोपटक टनेल बोरिङ मेसिन (TBM)** प्रयोग गरी करिब १२.२ कि.मि. सुरुङ निर्माण गरिएको राष्ट्रिय गौरवको बहुउद्देश्यीय आयोजना (४६.८ मे.वा. विद्युत् र करिब ५१,००० हेक्टर सिँचाइ) कुन हो?',
    options: [
      { key: 'A', text: 'Upper Karnali Hydropower Project', textNe: 'माथिल्लो कर्णाली जलविद्युत् आयोजना' },
      { key: 'B', text: 'Sikta Irrigation Project', textNe: 'सिक्टा सिँचाइ आयोजना' },
      { key: 'C', text: 'Bheri–Babai Diversion Multipurpose Project', textNe: 'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना' },
      { key: 'D', text: 'Rani Jamara Kulariya Irrigation Project', textNe: 'रानी जमरा कुलरिया सिँचाइ आयोजना' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Constructed in Surkhet and Bardiya, the Bheri–Babai Diversion Multipurpose Project achieved Nepal’s historic first TBM tunnel breakthrough (12.2 km) in Baisakh 2076 BS (April 2019), diverting Bheri River water into the Babai River for year-round irrigation and 46.8 MW power.',
    explanationNe:
      'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना नेपालमा पहिलोपटक TBM प्रविधिबाट १२.२ कि.मि. सुरुङ खनिएको आयोजना हो (सुरुङ ब्रेकथ्रु विसं २०७६ वैशाखमा भएको थियो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Planning Commission — National Pride Projects',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-845',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Engineering & National Pride target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Nepal’s National Pride Projects — Inter-Basin Water Transfer',
    subtopicId: 'CA-INF-08',
    subtopic: 'Sunkoshi–Marin Diversion Multipurpose Project (13.3 km TBM Tunnel to Bagmati Basin)',
    question:
      'Achieving its 13.3 km TBM tunnel breakthrough in Baisakh 2081 BS (May 2024) to divert water from Sindhuli/Ramechhap across the Mahabharat range into the Bagmati basin to irrigate ~122,000 hectares across five Terai districts, which National Pride Project is this?',
    questionNe:
      'विसं २०८१ वैशाखमा १३.३ कि.मि. लामो TBM सुरुङ ब्रेकथ्रु भई सिन्धुली/रामेछापको पानी मधेस प्रदेशका ५ जिल्लाको करिब १ लाख २२ हजार हेक्टर जमिन सिँचाइ र ३१.०७ मे.वा. विद्युत् उत्पादन लक्षित राष्ट्रिय गौरवको आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Kankai Multipurpose Project', textNe: 'कन्काई बहुउद्देश्यीय आयोजना' },
      { key: 'B', text: 'Budhi Gandaki Storage Project', textNe: 'बुढीगण्डकी जलाशययुक्त आयोजना' },
      { key: 'C', text: 'Mahakali Irrigation Third Phase', textNe: 'महाकाली सिँचाइ तेस्रो चरण' },
      { key: 'D', text: 'Sunkoshi–Marin Diversion Multipurpose Project', textNe: 'सुनकोसी–मरिन डाइभर्सन बहुउद्देश्यीय आयोजना' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Sunkoshi–Marin Diversion Multipurpose Project diverts Sunkoshi River water through a 13.3 km TBM tunnel into the Marin Khola (a Bagmati tributary), boosting Bagmati Irrigation Project command area to 122,000 ha across Bara, Rautahat, Sarlahi, Mahottari, and Dhanusha plus ~31.07 MW hydro.',
    explanationNe:
      'सुनकोसी–मरिन डाइभर्सन बहुउद्देश्यीय आयोजनाको १३.३ कि.मि. सुरुङ २०८१ वैशाख २६ मा TBM मार्फत ब्रेकथ्रु भएको हो, जसले मधेस प्रदेशका ५ जिल्लामा सिँचाइ र ३१.०७ मेगावाट विद्युत् उत्पादन लक्ष्य राखेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Department of Water Resources & Irrigation / NPC Nepal',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-846',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Economics & Foreign Affairs target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-INF',
    topic: 'Cross-Border Energy & Transport Grant Infrastructure',
    subtopicId: 'CA-INF-09',
    subtopic: 'MCC Nepal Compact (400 kV Transmission Network & Strategic Road Maintenance)',
    question:
      'Implemented by **MCA-Nepal** with a USD 500 million US grant alongside Nepal’s counterpart funding (following Entry Into Force on Bhadra 13, 2080 BS / August 30, 2023), which two core infrastructure sectors does the **MCC Nepal Compact** finance?',
    questionNe:
      '२०८० भदौ १३ (३० अगस्ट २०२३) देखि कार्यान्वयन चरण (Entry Into Force) मा प्रवेश गरी **एमसीए–नेपाल (MCA-Nepal)** मार्फत सञ्चालित ५० करोड अमेरिकी डलर अनुदानसहितको **एमसीसी (MCC) नेपाल कम्प्याक्ट** कुन दुई पूर्वाधार क्षेत्रमा केन्द्रित छ?',
    options: [
      {
        key: 'A',
        text: 'Seaport container terminals and international rail gauge electrification',
        textNe: 'समुद्री बन्दरगाह टर्मिनल र अन्तर्राष्ट्रिय रेल विद्युतीकरण',
      },
      {
        key: 'B',
        text: 'High-voltage 400 kV Electricity Transmission lines & substations (~315 km Lapsiphedi–Ratmate–Damauli–Butwal–Indian border) and Strategic Road Maintenance (East–West Highway upgrading)',
        textNe: '४०० केभी उच्च भोल्टेज विद्युत् प्रसारण लाइन तथा सबस्टेसन (~३१५ कि.मि. लप्सीफेदी–रातमाटे–दमौली–बुटवल–भारतीय सीमा) र रणनीतिक सडक मर्मत/स्तरोन्नति',
      },
      {
        key: 'C',
        text: 'Municipal solid waste incineration plants and domestic airline purchases',
        textNe: 'नगरपालिकाको फोहोर जलाउने प्लान्ट र आन्तरिक हवाईजहाज खरिद',
      },
      {
        key: 'D',
        text: 'National biometric passport printing and hydropower dam privatization',
        textNe: 'राष्ट्रिय बायोमेट्रिक राहदानी छपाइ र जलविद्युत् बाँध निजीकरण',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Millennium Challenge Corporation (MCC) Nepal Compact finances two projects through MCA-Nepal: the Electricity Transmission Project (~315 km of 400 kV double-circuit lines and 400 kV substations at Ratmate, New Damauli, and New Butwal) and the Road Maintenance Project along strategic highways.',
    explanationNe:
      'MCC नेपाल कम्प्याक्टअन्तर्गत MCA-Nepal मार्फत ४०० केभी विद्युत् प्रसारण लाइन तथा सबस्टेसन निर्माण र रणनीतिक सडक मर्मत गरी दुई प्रमुख परियोजना सञ्चालनमा छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Millennium Challenge Account Nepal (MCA-Nepal)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH20_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-343',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Computer Networks & Telecom Transport',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-L2',
    topic: 'Carrier Ethernet Ring Protection',
    subtopicId: 'NET-L2-11',
    subtopic: 'ITU-T G.8032 ERPS (RPL Owner & Sub-50ms R-APS Failover)',
    question:
      'In telecom metro transport rings running **ITU-T G.8032 Ethernet Ring Protection Switching (ERPS)**, how are Layer 2 broadcast loops prevented in normal state while still guaranteeing `<50 ms` protection switching upon link failure?',
    questionNe:
      'टेलिकम मेट्रो रिङ नेटवर्कमा प्रयोग हुने **ITU-T G.8032 ERPS** प्रविधिले सामान्य अवस्थामा Layer 2 लुप कसरी रोक्छ र लिङ्क टुट्दा `<50 ms` भित्र कसरी रिङ पुनःस्थापना गर्छ?',
    options: [
      {
        key: 'A',
        text: 'By running OSPF across every Layer 2 Ethernet repeater and broadcasting BPDUs every 2 seconds',
        textNe: 'प्रत्येक Layer 2 रिपिटरमा OSPF चलाएर प्रत्येक २ सेकेन्डमा BPDU पठाउँदै',
      },
      {
        key: 'B',
        text: 'By disabling MAC address aging permanently on all ring ports',
        textNe: 'सबै रिङ पोर्टमा MAC एड्रेस एजिङ स्थायी रूपमा बन्द गरेर',
      },
      {
        key: 'C',
        text: 'An RPL Owner node blocks traffic on the Ring Protection Link (RPL) during idle/normal state; upon link failure, adjacent nodes block the failed port and propagate R-APS (SF) frames over the ring, prompting the RPL Owner to unblock the RPL and flush MAC FDBs in under 50 ms',
        textNe: 'सामान्य अवस्थामा RPL Owner नोडले Ring Protection Link (RPL) लाई ब्लक गरी लुप रोक्छ; कुनै लिङ्क फेल हुँदा नजिकका नोडले उक्त लिङ्क ब्लक गरी R-APS (SF) फ्रेम पठाउँछन् र RPL Owner ले ५० मिलिसेकेन्डभन्दा कम समयमा RPL अनब्लक तथा MAC FDB फ्लस गर्छ',
      },
      {
        key: 'D',
        text: 'By converting all Ethernet VLAN frames into ATM AAL5 cells on every switch hop',
        textNe: 'प्रत्येक स्विच हपमा सबै इथरनेट फ्रेमलाई ATM AAL5 सेलमा रूपान्तरण गरेर',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Unlike STP/RSTP (which suffer slow convergence on large telecom rings), ITU-T G.8032 ERPS designates one Ring Protection Link (RPL) blocked by the RPL Owner during normal operation and uses hardware-assisted R-APS control PDUs to achieve carrier-grade sub-50 ms failover and reversible/non-reversible recovery.',
    explanationNe:
      'ITU-T G.8032 ERPS मा सामान्य अवस्थामा RPL Owner ले RPL पोर्ट ब्लक राखेर लुप रोक्छ र लिङ्क टुट्नासाथ R-APS सन्देशमार्फत ५० ms भित्रै RPL खोलेर वैकल्पिक मार्ग सुचारु गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-T G.8032/Y.1344 — Ethernet Ring Protection Switching',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-344',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Computer Networks & Routing',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTG',
    topic: 'Carrier Core IGPs — IS-IS',
    subtopicId: 'NET-RTG-09',
    subtopic: 'IS-IS Link-State Protocol (CLNS/L2 Framing, Level 1/Level 2 & DIS vs OSPF DR)',
    question:
      'Why do large MPLS/telecom service-provider backbones frequently deploy **IS-IS (Intermediate System to Intermediate System)** alongside or instead of OSPF, and how do its protocol mechanics differ from OSPF?',
    questionNe:
      'ठूला टेलिकम/MPLS सेवा प्रदायक ब्याकबोनमा प्रायः **IS-IS** राउटिङ प्रोटोकल किन रोजिन्छ र यसको कार्यप्रणाली OSPF भन्दा कसरी फरक छ?',
    options: [
      {
        key: 'A',
        text: 'IS-IS is a distance-vector protocol using UDP port 520 with a 15-hop limit',
        textNe: 'IS-IS १५ हप सीमासहित UDP पोर्ट ५२० प्रयोग गर्ने डिस्ट्यान्स-भेक्टर प्रोटोकल हो',
      },
      {
        key: 'B',
        text: 'IS-IS encapsulates Link State PDUs inside TCP port 179 and elects a Backup DIS',
        textNe: 'IS-IS ले LSP हरूलाई TCP पोर्ट १७९ भित्र राखी Backup DIS चयन गर्छ',
      },
      {
        key: 'C',
        text: 'IS-IS operates strictly inside Layer 3 IPv4 packets and divides routers across areas on a per-interface boundary',
        textNe: 'IS-IS केवल Layer 3 IPv4 प्याकेटभित्र चल्छ र इन्टरफेस सीमामा क्षेत्र विभाजन गर्छ',
      },
      {
        key: 'D',
        text: 'IS-IS runs directly over Layer 2 Data Link frames (OSI CLNS using NSAP/NET addressing, decoupling IP dependency and easing IPv4/IPv6 dual-stack TLV extensions); routers sit cleanly INSIDE Level-1 or Level-2 areas (with link boundaries between areas), and broadcast LANs elect a preemptable Designated Intermediate System (DIS) with NO Backup DIS',
        textNe: 'IS-IS सिधै Layer 2 (CLNS/NSAP NET ठेगाना) माथि चल्ने हुँदा IP निर्भरता बिना नै TLV मार्फत IPv4/IPv6 सँगै बोक्न सहज हुन्छ; राउटरहरू Level-1 वा Level-2 एरियाभित्रै पर्छन् र ब्रोडकास्ट LAN मा Backup DIS बिना नै preemptive DIS चयन गरिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'IS-IS (RFC 1195 / ISO 10589) is a Dijkstra SPF link-state IGP encapsulated directly in Layer 2 frames (immune to IP-layer spoofing/attacks), extensible via TLVs for IPv6/Segment Routing/TE, with per-router area membership (Level 1 intra-area, Level 2 backbone, L1/L2 border) and a single preemptable DIS.',
    explanationNe:
      'IS-IS प्रोटोकल Layer 2 फ्रेममाथि चल्ने लिंक-स्टेट IGP हो जसले TLV संरचनाबाट IPv6/MPLS-TE सजिलै समेट्छ; यसमा एरिया सीमा राउटरबीचको लिङ्कमा हुन्छ र Backup DIS रहँदैन।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ISO 10589 / RFC 1195 — IS-IS Routing Architecture',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-345',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Computer Networks & IPTV',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-MC',
    topic: 'IP Multicast for IPTV & Video Delivery',
    subtopicId: 'NET-MC-01',
    subtopic: 'IGMP Group Membership & PIM-SM Rendezvous Point (*,G) to (S,G) SPT Switchover',
    question:
      'In an ISP IPTV network delivering live television via IP multicast using **IGMP** and **PIM-SM (Protocol Independent Multicast – Sparse Mode)**, how are multicast trees initially built and subsequently optimized?',
    questionNe:
      'IPTV लाइभ प्रसारणका लागि प्रयोग हुने **IGMP** र **PIM-SM** मल्टिकास्ट नेटवर्कमा मल्टिकास्ट ट्री (Tree) सुरुमा कसरी बन्छ र पछि कसरी अनुकूलित (Optimize) गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Receivers run BGP to request unicast TCP streams from the IPTV headend',
        textNe: 'रिसिभरहरूले BGP चलाएर IPTV हेडएन्डबाट युनिकास्ट TCP स्ट्रिम माग्छन्',
      },
      {
        key: 'B',
        text: 'Hosts signal channel joins to their local router via IGMP (v2/v3); PIM-SM first establishes a Shared Tree (*, G) rooted at the Rendezvous Point (RP) and, once traffic arrives above threshold, the last-hop router switches over to a more optimal Source-Based Shortest Path Tree (S, G) toward source S',
        textNe: 'होस्टले IGMP (v2/v3) मार्फत स्थानीय राउटरमा च्यानल जोडिन अनुरोध गर्छ; PIM-SM ले सुरुमा Rendezvous Point (RP) मा आधारित Shared Tree (*, G) बनाउँछ र ट्राफिक आएपछि अन्तिम राउटरले स्रोत S तर्फको Shortest Path Tree (S, G) मा स्विचओभर गर्छ',
      },
      {
        key: 'C',
        text: 'PIM-SM floods every multicast channel permanently to every subnet across the entire AS',
        textNe: 'PIM-SM ले प्रत्येक मल्टिकास्ट च्यानललाई सधैँभर नेटवर्कका सबै सबनेटमा फ्लड गरिरहन्छ',
      },
      {
        key: 'D',
        text: 'IGMP operates between core BGP ASBR routers only while PIM runs strictly inside host browsers',
        textNe: 'IGMP कोर BGP राउटरहरूबीच मात्र चल्छ र PIM ब्राउजरभित्र मात्र चल्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'IGMP handles last-hop host-to-router signaling (and IGMP Snooping constrains Layer 2 switch flooding). Between routers, PIM-SM uses a Rendezvous Point (*, G) tree to discover active sources without global flooding, then triggers an SPT switchover to (S, G) to eliminate suboptimal RP hairpinning.',
    explanationNe:
      'IGMP ले प्रयोगकर्ता होस्ट र स्थानीय राउटरबीच सदस्यता आदानप्रदान गर्छ भने PIM-SM ले सुरुमा RP मार्फत Shared Tree (*, G) बनाई पछि सिधै स्रोत S तर्फको Shortest Path Tree (S, G) मा रूपान्तरण गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 7761 (PIM-SM) & RFC 3376 (IGMPv3)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-346',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: QoS & Congestion Control',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-QOS',
    topic: 'IP QoS & Active Queue Management',
    subtopicId: 'NET-QOS-04',
    subtopic: 'DiffServ DSCP (EF 46, AF Classes) & WRED Preventing TCP Global Synchronization',
    question:
      'In carrier QoS engineering combining **DiffServ (DSCP)** with **WRED (Weighted Random Early Detection)**, what specific roles do DSCP `EF (46)` and WRED’s probabilistic dropping play?',
    questionNe:
      'नेटवर्क QoS इन्जिनियरिङमा **DiffServ (DSCP)** र **WRED (Weighted Random Early Detection)** सँगै प्रयोग गर्दा DSCP `EF (46)` र WRED को सम्भाव्य प्याकेट ड्रपिङले के भूमिका खेल्छन्?',
    options: [
      {
        key: 'A',
        text: 'DSCP EF drops all VoIP packets first while WRED waits until buffer is 100% full before dropping all flows simultaneously',
        textNe: 'DSCP EF ले VoIP प्याकेट पहिले खसाल्छ र WRED ले बफर १००% नभरिएसम्म पर्खेर सबै फ्लो एकैचोटि खसाल्छ',
      },
      {
        key: 'B',
        text: 'DiffServ reserves end-to-end stateful per-flow circuits using RSVP signaling at every router',
        textNe: 'DiffServ ले प्रत्येक राउटरमा प्रति-फ्लो RSVP सिग्नलिङमार्फत स्टेटफुल सर्किट आरक्षित गर्छ',
      },
      {
        key: 'C',
        text: 'DSCP EF (Expedited Forwarding, binary 101110 = 46) provides strict low-delay/low-jitter priority queuing for real-time voice/signaling, while WRED drops lower-precedence packets probabilistically BEFORE queue exhaustion (using DSCP/IP precedence thresholds) to avoid TCP tail-drop global synchronization',
        textNe: 'DSCP EF (Expedited Forwarding = ४६) ले वास्तविक समयको भ्वाइस/सिग्नलिङलाई न्यून विलम्ब (Low-jitter) प्राथमिकता दिन्छ भने WRED ले बफर पूरै भरिनुअगावै प्राथमिकताअनुसार छिटपुट प्याकेट ड्रप गरी TCP Global Synchronization हुनबाट जोगाउँछ',
      },
      {
        key: 'D',
        text: 'WRED operates purely on physical optical fibers to amplify weak 1550 nm lasers',
        textNe: 'WRED ले केवल अप्टिकल फाइबरमा १५५० nm लेजर सिग्नल प्रवर्धन गर्ने काम गर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'DiffServ uses the 6-bit DSCP field in the IP header for stateless per-hop behavior (EF 46 for low-latency priority queuing; AFxy for assured forwarding with drop precedence). WRED selectively triggers early TCP backoff via drop probability curves scaled by DSCP/AF drop precedence, preventing synchronized TCP sawtooth collapse.',
    explanationNe:
      'DiffServ मा DSCP EF (४६) ले VoIP जस्ता संवेदनशील ट्राफिकलाई न्यून ढिलाइ प्राथमिकता दिन्छ भने WRED ले क्यु पूरै भरिएर एकैपटक Tail Drop हुँदा आउने TCP Global Synchronization रोक्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'RFC 2474 / 2475 (DiffServ) & Active Queue Management',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-347',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: IoT & Web Application Protocols',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-APP',
    topic: 'IoT & Real-Time Application Protocols',
    subtopicId: 'NET-APP-06',
    subtopic: 'MQTT vs CoAP vs WebSocket (Transport, Architecture & Reliability)',
    question:
      'Comparing **MQTT**, **CoAP**, and **WebSocket** in IoT and real-time telecom portals, which technical statements are **TRUE**? *(Select all that apply)*',
    questionNe:
      'IoT तथा वास्तविक-समय टेलिकम प्रणालीमा प्रयोग हुने **MQTT**, **CoAP** र **WebSocket** प्रोटोकलहरूबारे कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'MQTT runs over TCP (default port 1883 / TLS 8883) using a decoupled Publish/Subscribe broker architecture with three QoS levels (0: at most once, 1: at least once, 2: exactly once)',
        textNe: 'MQTT प्रोटोकल TCP (पोर्ट १८८३/८८८३) माथि Publish/Subscribe ब्रोकर मोडेलमा चल्छ र QoS स्तर ०, १ र २ प्रदान गर्छ',
      },
      {
        key: 'B',
        text: 'CoAP mandates persistent TCP connections and multi-megabyte XML headers identical to SOAP',
        textNe: 'CoAP ले स्थायी TCP जडान र SOAP जस्तै ठूला XML हेडरहरू अनिवार्य गर्छ',
      },
      {
        key: 'C',
        text: 'CoAP (RFC 7252) runs over UDP (port 5683 / DTLS 5684) using a lightweight binary REST request/response model (GET/POST/PUT/DELETE) with Confirmable (CON) and Non-confirmable (NON) messages for constrained sensors',
        textNe: 'CoAP (RFC 7252) हल्का बाइनरी REST मोडेलसहित UDP (पोर्ट ५६८३ / DTLS ५६८४) मा चल्छ र सीमित क्षमताका सेन्सरका लागि CON तथा NON सन्देश प्रयोग गर्छ',
      },
      {
        key: 'D',
        text: 'WebSocket (RFC 6455) initiates via an HTTP/1.1 Upgrade handshake and transitions to a single persistent full-duplex framed TCP channel suitable for low-overhead bidirectional web telemetry',
        textNe: 'WebSocket (RFC 6455) ले HTTP Upgrade ह्यान्डसेकबाट सुरु भई स्थायी full-duplex TCP च्यानलमा द्विदिशात्मक डेटा आदानप्रदान गर्छ',
      },
    ],
    correct_options: ['A', 'C', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A, C, and D accurately contrast the three protocols. Statement B is false: CoAP (Constrained Application Protocol) was specifically designed around UDP and compact 4-byte binary headers to minimize RAM/energy overhead on Class-1 IoT microcontrollers.',
    explanationNe:
      'कथन A, C र D सही छन्। कथन B गलत छ किनकि CoAP ले TCP/XML को सट्टा UDP र सानो ४-बाइट बाइनरी हेडरसहितको REST ढाँचा प्रयोग गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'RFC 7252 (CoAP), RFC 6455 (WebSocket) & OASIS MQTT 5.0',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-348',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Data Structures & Algorithms',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-STR',
    topic: 'Exact Pattern Matching Optimization',
    subtopicId: 'DSA-STR-04',
    subtopic: 'Boyer–Moore Algorithm (Right-to-Left Scan, Bad-Character & Good-Suffix Rules)',
    question:
      'How does the **Boyer–Moore** exact string-matching algorithm often achieve **sublinear `O(n / m)`** average comparisons when searching a pattern of length `m` inside text of length `n`?',
    questionNe:
      'लम्बाइ `n` भएको पाठमा लम्बाइ `m` भएको ढाँचा (Pattern) खोज्दा **बोयर–मूर (Boyer–Moore)** अल्गोरिदमले औसत अवस्थामा उप-रेखीय (**`O(n/m)`**) तुलना कसरी हासिल गर्छ?',
    options: [
      {
        key: 'A',
        text: 'By building an O(n²) suffix matrix and scanning characters strictly left-to-right one step at a time',
        textNe: 'O(n²) सफिक्स म्याट्रिक्स बनाएर बायाँबाट दायाँ एक–एक अक्षर सार्दै स्क्यान गरेर',
      },
      {
        key: 'B',
        text: 'By hashing every substring with SHA-256 before comparison',
        textNe: 'तुलना गर्नुअघि प्रत्येक सबस्ट्रिङलाई SHA-256 ले ह्यास गरेर',
      },
      {
        key: 'C',
        text: 'By sorting the entire input text alphabetically before binary searching',
        textNe: 'बाइनरी खोज गर्नुअघि सम्पूर्ण इनपुट पाठलाई वर्णानुक्रममा मिलाएर',
      },
      {
        key: 'D',
        text: 'By aligning the pattern left-to-right while comparing characters RIGHT-TO-LEFT from index m−1 down to 0, then taking the maximum safe shift from preprocessed Bad-Character and Good-Suffix tables to skip entire blocks of text on mismatch',
        textNe: 'प्याटर्नलाई बायाँबाट दायाँ राखे पनि अक्षर तुलना भने दायाँबाट बायाँ (m−1 देखि ० तर्फ) गरी बेमेल भेटिँदा Bad-Character र Good-Suffix तालिकाको अधिकतम सुरक्षित फड्को (Shift) लिएर एकैपटक धेरै अक्षर छलेर',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Scanning right-to-left enables jumping up to m characters whenever a text character does not occur in the pattern (Bad-Character rule), and the Good-Suffix heuristic handles repeating substrings (guaranteeing O(n+m) worst-case with Galil’s rule).',
    explanationNe:
      'बोयर–मूर अल्गोरिदममा दायाँबाट बायाँ तुलना गरिन्छ र बेमेल हुँदा Bad-Character तथा Good-Suffix नियममध्ये ठूलो फड्को प्रयोग गरी मध्यका अनावश्यक तुलना छलिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Algorithms — Boyer–Moore String Search',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-349',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Algorithms & Network Flow',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-GRF',
    topic: 'Maximum Flow / Minimum Cut Networks',
    subtopicId: 'DSA-GRF-09',
    subtopic: 'Ford–Fulkerson Method vs Edmonds–Karp BFS O(VE²) Bound',
    question:
      'Why is **Edmonds–Karp** guaranteed to terminate in **`O(V · E²)`** worst-case time on any real-valued flow network, whereas generic **Ford–Fulkerson** (e.g., arbitrary DFS augmenting paths) can scale poorly or even fail to terminate on irrational capacities?',
    questionNe:
      'जेनेरिक **फोर्ड–फल्कर्सन (Ford–Fulkerson)** विधि अत्यधिक ठूलो पूर्णांक वा अपरिमेय क्षमतामा सुस्त वा अनन्त हुन सक्ने अवस्थामा **एडमन्ड्स–कार्प (Edmonds–Karp)** ले कसरी सधैँ **`O(V · E²)`** समयमै समाप्त हुने ग्यारेन्टी दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Edmonds–Karp deletes all backward residual edges from the residual graph',
        textNe: 'एडमन्ड्स–कार्पले रेजिडुअल ग्राफबाट सबै ब्याकवर्ड एज हटाउँछ',
      },
      {
        key: 'B',
        text: 'Edmonds–Karp always selects the SHORTEST augmenting path (fewest edges) in the residual network using Breadth-First Search (BFS), ensuring monotonically non-decreasing s-t distances and at most O(VE) flow augmentations regardless of capacity magnitudes',
        textNe: 'एडमन्ड्स–कार्पले सधैँ BFS प्रयोग गरी सबैभन्दा कम एज भएको छोटो Augmenting Path छान्छ, जसले दूरी घट्न नदिई क्षमता मान जतिसुकै भए पनि अधिकतम O(VE) पटक मात्र मार्ग वृद्धि हुने सुनिश्चित गर्छ',
      },
      {
        key: 'C',
        text: 'Edmonds–Karp runs Kruskal’s MST once and multiplies edge weights by |V|',
        textNe: 'एडमन्ड्स–कार्पले एकपटक Kruskal MST चलाएर तौललाई |V| ले गुणन गर्छ',
      },
      {
        key: 'D',
        text: 'Edmonds–Karp restricts input graphs to planar trees without cycles',
        textNe: 'एडमन्ड्स–कार्प केवल साइकल नभएको ट्री ग्राफमा मात्र चल्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Generic Ford–Fulkerson takes O(E·|f*|) when augmenting paths alter capacities by 1 repeatedly across bottlenecks, and can diverge with irrational capacities. Using BFS (Edmonds–Karp) bounds critical-edge saturations per edge to O(V), yielding O(VE) augmentations × O(E) BFS = O(VE²).',
    explanationNe:
      'फोर्ड–फल्कर्सनमा स्वैच्छिक मार्ग छान्दा क्षमताअनुसार O(E·|f*|) समय लाग्न सक्छ; तर एडमन्ड्स–कार्पमा BFS बाट सधैँ न्यूनतम हपको मार्ग छानिँदा अधिकतम O(VE) चरणमै पूर्ण प्रवाह भेटिन्छ (कुल जटिलता O(VE²))।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'CLRS Chapter 26 — Maximum Flow',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-350',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Dynamic Programming Algorithms',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-DP',
    topic: 'Sequence Comparison Dynamic Programming',
    subtopicId: 'DSA-DP-05',
    subtopic: 'Longest Common Subsequence (LCS) & Levenshtein Edit Distance Recurrence',
    question:
      'Given two strings `X` of length `m` and `Y` of length `n`, which dynamic programming recurrences compute **Longest Common Subsequence (LCS)** length `L[i][j]` and **Levenshtein Edit Distance** `D[i][j]` (unit cost insert/delete/substitute) in `O(m·n)` time?',
    questionNe:
      'क्रमशः `m` र `n` लम्बाइका दुई स्ट्रिङ `X` र `Y` का लागि `O(m·n)` समयमा **Longest Common Subsequence (LCS)** `L[i][j]` र **Levenshtein Edit Distance** `D[i][j]` पत्ता लगाउने सही Dynamic Programming सूत्र कुन हो?',
    options: [
      {
        key: 'A',
        text: 'LCS increments on mismatch and Edit Distance takes max of three neighbors on mismatch',
        textNe: 'अक्षर नमिल्दा LCS बढ्छ र Edit Distance ले तीन छिमेकीको अधिकतम मान लिन्छ',
      },
      {
        key: 'B',
        text: 'Both require greedy sorting of X and Y prior to linear scan in O(m+n)',
        textNe: 'दुवैले X र Y लाई पहिले क्रमबद्ध (Sort) गरी O(m+n) मा गणना गर्दछन्',
      },
      {
        key: 'C',
        text: 'For LCS: if X[i]==Y[j], L[i][j] = 1 + L[i−1][j−1], else max(L[i−1][j], L[i][j−1]); for Levenshtein: if X[i]==Y[j], D[i][j] = D[i−1][j−1], else 1 + min(D[i−1][j], D[i][j−1], D[i−1][j−1])',
        textNe: 'LCS मा X[i]==Y[j] भए L[i][j] = 1 + L[i−1][j−1], नत्र max(L[i−1][j], L[i][j−1]); Levenshtein मा X[i]==Y[j] भए D[i][j] = D[i−1][j−1], नत्र 1 + min(D[i−1][j], D[i][j−1], D[i−1][j−1])',
      },
      {
        key: 'D',
        text: 'Levenshtein distance forbids substitution and only permits full string reversal',
        textNe: 'Levenshtein दूरीमा प्रतिस्थापन (Substitution) निषेध गरी स्ट्रिङ उल्ट्याउन मात्र दिइन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Standard 2D DP tables fill i = 0..m, j = 0..n in O(mn) time (and O(min(m,n)) space via rolling two-row arrays when only scores/distances are needed). LCS omits substitution transitions while Levenshtein considers delete D[i−1][j], insert D[i][j−1], and substitute D[i−1][j−1].',
    explanationNe:
      'LCS मा अक्षर मिल्दा १ जोडिन्छ र नमिल्दा बायाँ वा माथिको अधिकतम मान लिइन्छ; Levenshtein दूरीमा मिल्दा लागत ० र नमिल्दा मेटाउने, थप्ने वा बदल्ने तीन विकल्पको न्यूनतममा १ जोडिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CLRS / Sequence Alignment Dynamic Programming',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-351',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Theory of Computation & Complexity',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-NP',
    topic: 'Computational Complexity & Reductions',
    subtopicId: 'DSA-NP-02',
    subtopic: 'Cook–Levin Theorem (SAT as Foundational NP-Complete Problem)',
    question:
      'What landmark result in computational complexity theory did the **Cook–Levin Theorem** (1971/1973) establish, making subsequent NP-completeness proofs (like 3-SAT, Clique, Vertex Cover) possible via Karp reductions?',
    questionNe:
      'कम्प्युटेसनल जटिलता सिद्धान्तमा **कुक–लेभिन प्रमेय (Cook–Levin Theorem)** ले कुन आधारभूत नतिजा प्रमाणित गर्‍यो, जसले गर्दा पछि अन्य समस्याहरूलाई NP-Complete प्रमाणित गर्न सम्भव भयो?',
    options: [
      {
        key: 'A',
        text: 'Every problem in PSPACE can be solved in O(log n) deterministic time',
        textNe: 'PSPACE भित्रका सबै समस्याहरू O(log n) समयमै समाधान हुन्छन्',
      },
      {
        key: 'B',
        text: 'Integer factorization is strictly undecidable on all Turing machines',
        textNe: 'पूर्णांक खण्डीकरण (Factorization) सबै ट्युरिङ मेसिनमा अनिर्णनीय (Undecidable) छ',
      },
      {
        key: 'C',
        text: 'P equals NP for all graph coloring problems with at least 4 colors',
        textNe: '४ वा बढी रङ भएका सबै ग्राफ रङ्याउने समस्यामा P = NP हुन्छ',
      },
      {
        key: 'D',
        text: 'The Boolean Satisfiability problem (SAT) is NP-Complete: SAT belongs to NP AND every problem in NP reduces to SAT in deterministic polynomial time by encoding any polynomial-time Nondeterministic Turing Machine computation tableau into a Boolean CNF formula',
        textNe: 'Boolean Satisfiability (SAT) समस्या NP-Complete हो: अर्थात् SAT स्वयं NP मा पर्छ र NP का अन्य सबै समस्याको Nondeterministic Turing Machine गणना तालिकालाई बहुपदीय समयमै SAT सूत्रमा रूपान्तरण (Reduce) गर्न सकिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Before Cook (1971) and Levin (1973), no explicit NP-complete problem was known. By directly translating the accepting computation history (tableau) of an arbitrary polynomial-time NTM into a propositional formula, Cook–Levin proved SAT is NP-hard and in NP, unlocking polynomial-time reductions to Karp’s 21 NP-complete problems.',
    explanationNe:
      'कुक–लेभिन प्रमेयले पहिलोपटक SAT लाई NP-Complete प्रमाणित गर्‍यो। कुनै पनि NP समस्याको बहुपदीय-समय Nondeterministic Turing Machine गणनालाई बहुपदीय समयमै Boolean सूत्रमा बदल्न सकिने भएकाले त्यसपछि अरू समस्याहरूलाई SAT बाट रिडक्सन गर्न सम्भव भयो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Theory of Computation — Cook (1971) / Sipser',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-352',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Operating Systems Internals',
    subject: 'Operating Systems & Systems Programming',
    topicId: 'OS-SCH',
    topic: 'Linux Kernel Process Scheduling',
    subtopicId: 'OS-SCH-06',
    subtopic: 'Completely Fair Scheduler (CFS) — vruntime & Red-Black Tree Selection',
    question:
      'How does the Linux kernel’s **Completely Fair Scheduler (CFS)** choose which runnable task executes next while respecting Unix `nice` priorities?',
    questionNe:
      'लिनक्स कर्नेलको **कम्प्लिट्ली फेयर सेड्युलर (CFS)** ले `nice` प्राथमिकतासमेत सम्मान गर्दै अर्को कुन प्रक्रियालाई CPU मा चलाउने भन्ने निर्णय कसरी गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Using 140 static FIFO priority bitmask arrays checked from highest to lowest every millisecond',
        textNe: 'प्रत्येक मिलिसेकेन्डमा उच्चदेखि न्यून १४० वटा स्थिर FIFO बिटमास्क एरे जाँचेर',
      },
      {
        key: 'B',
        text: 'Using a single unsorted linked list scanned linearly in O(N) on every clock tick',
        textNe: 'प्रत्येक क्लक टिकमा O(N) समय लगाएर क्रमबद्ध नभएको लिङ्क्ड लिस्ट खोजेर',
      },
      {
        key: 'C',
        text: 'Tracking each task’s weighted virtual runtime (`vruntime`, which advances slower for higher-priority / lower-nice tasks) inside a time-ordered Red-Black Tree (`rb_tree`) and picking the LEFTMOST node (smallest `vruntime`) in O(1) cached access / O(log N) reinsertion',
        textNe: 'प्रत्येक कार्यको भारित भर्चुअल रनटाइम (`vruntime` — उच्च प्राथमिकता/कम `nice` मानका लागि ढिलो बढ्ने) लाई Red-Black Tree मा राखी सधैँ सबैभन्दा कम `vruntime` भएको बायाँ छेउको (Leftmost) नोड छानेर',
      },
      {
        key: 'D',
        text: 'By hashing each process PID modulo core count and banning preemption',
        textNe: 'प्रक्रियाको PID लाई कोर सङ्ख्याले मोडुलो गरी प्रि-एम्प्सन रोकेर',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Instead of fixed timeslices, CFS models an ideal multitasking processor: tasks accumulate vruntime scaled inversely by weight (priority). Runnable tasks sit in a Red-Black Tree keyed by vruntime, and CFS always picks rb_leftmost (cached in O(1); tree updates in O(log N)).',
    explanationNe:
      'CFS मा प्रक्रियाहरूले कति CPU समय पाए भन्ने आधारमा `vruntime` गणना हुन्छ (कम `nice` अर्थात् उच्च प्राथमिकताको `vruntime` बिस्तारै बढ्छ)। Red-Black Tree को सबैभन्दा बायाँ रहेको न्यूनतम `vruntime` भएको कार्यलाई सधैँ अर्को पालो दिइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Linux Kernel Scheduling — CFS Architecture',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-353',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Operating Systems & Concurrency',
    subject: 'Operating Systems & Systems Programming',
    topicId: 'OS-VM',
    topic: 'Real-Time Locking & Multicore Virtual Memory Coherence',
    subtopicId: 'OS-VM-07',
    subtopic: 'Priority Ceiling Protocol (PCP) & Multicore TLB Shootdown (IPI)',
    question:
      'In real-time OS synchronization and symmetric multiprocessing (SMP) kernels, what distinct problems do the **Priority Ceiling Protocol (PCP)** and a **TLB Shootdown** solve?',
    questionNe:
      'रियल-टाइम अपरेटिङ सिस्टम र मल्टिकोर SMP कर्नेलमा **Priority Ceiling Protocol (PCP)** र **TLB Shootdown** ले क्रमशः कुन समस्याहरू समाधान गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'PCP compresses swap files while TLB Shootdown cools CPU voltage regulators',
        textNe: 'PCP ले स्वाप फाइल कम्प्रेस गर्छ र TLB Shootdown ले CPU भोल्टेज चिस्याउँछ',
      },
      {
        key: 'B',
        text: 'PCP assigns each mutex the priority of its highest-priority potential caller (preventing BOTH unbounded priority inversion AND chained blocking/deadlocks in single-processor RTOS), while TLB Shootdown uses Inter-Processor Interrupts (IPIs) to invalidate stale private per-core TLB entries after page-table permission downgrades or unmaps',
        textNe: 'PCP ले प्रत्येक म्युटेक्सलाई प्रयोग गर्न सक्ने उच्चतम थ्रेडको प्राथमिकता सीमा (Ceiling) तोकेर अनबाउन्डेड Priority Inversion र डेडलक दुवै रोक्छ; जबकि TLB Shootdown ले पेज अनम्याप वा अनुमति घटाइँदा अन्य कोरका निजी TLB बाट पुराना प्रविष्टि हटाउन Inter-Processor Interrupt (IPI) पठाउँछ',
      },
      {
        key: 'C',
        text: 'Both run strictly inside user-space JavaScript engines to trigger garbage collection',
        textNe: 'दुवै केवल युजर-स्पेस जाभास्क्रिप्ट इन्जिनभित्र गार्बेज कलेक्सनका लागि चल्दछन्',
      },
      {
        key: 'D',
        text: 'TLB Shootdown disables virtual memory paging across NUMA nodes permanently',
        textNe: 'TLB Shootdown ले NUMA नोडहरूमा भर्चुअल मेमोरी पेजिङ स्थायी रूपमा बन्द गर्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Unlike basic Priority Inheritance (which prevents unbounded priority inversion but still permits deadlock/chained blocking), Priority Ceiling Protocol guarantees single-blocking and deadlock freedom. Separately, because per-core TLBs are not hardware-coherent across page unmaps/COW on x86/ARM SMP, kernels perform IPI-based TLB shootdowns.',
    explanationNe:
      'Priority Ceiling Protocol ले Priority Inheritance भन्दा एक कदम अगाडि बढेर डेडलक र चेन ब्लकिङसमेत रोक्छ। उता SMP कोरहरूको TLB हार्डवेयरबाट स्वतः समन्वय नहुने हुँदा पेज तालिका परिवर्तनपछि IPI मार्फत TLB Shootdown गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Real-Time Systems (Sha et al.) & OS Virtual Memory Internals',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-354',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Distributed Databases & Systems',
    subject: 'Databases & Distributed Systems',
    topicId: 'DB-DST',
    topic: 'Consensus & Distributed Trade-Offs',
    subtopicId: 'DB-DST-06',
    subtopic: 'Paxos vs Raft Consensus & Abadi’s PACELC Theorem',
    question:
      'Which comparison accurately characterizes **Paxos**, **Raft**, and Daniel Abadi’s **PACELC Theorem** in distributed data stores?',
    questionNe:
      'डिस्ट्रिब्युटेड डाटाबेस प्रणालीका सन्दर्भमा **Paxos**, **Raft** र ड्यानियल अबादीको **PACELC प्रमेय** बीचको सही व्याख्या कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Raft permits leaderless multi-master conflicts whereas PACELC proves partitions never occur',
        textNe: 'Raft ले लिडरविहीन मल्टि-मास्टर द्वन्द्व अनुमति दिन्छ र PACELC ले नेटवर्क पार्टिसन कहिल्यै नहुने प्रमाणित गर्छ',
      },
      {
        key: 'B',
        text: 'Paxos requires synchronous wall-clock GPS sync and drops minority quorums to eventual consistency without quorum intersection',
        textNe: 'Paxos लाई सिङ्क्रोनस GPS घडी चाहिन्छ र क्वोरम प्रतिच्छेदन बिना नै निर्णय लिन्छ',
      },
      {
        key: 'C',
        text: 'PACELC claims that during normal operation systems must trade off Storage size against Energy cost only',
        textNe: 'PACELC अनुसार सामान्य अवस्थामा प्रणालीले भण्डारण र ऊर्जाबीच मात्र सम्झौता गर्छ',
      },
      {
        key: 'D',
        text: 'Paxos (Prepare/Promise + Accept/Accepted phases) and Raft (strong leader election + strictly sequential log replication, designed for understandability) provide identical safety under crash faults via majority quorums; PACELC extends CAP: "If Partition (P), trade off Availability vs Consistency (A/C); Else (E, normal operation), trade off Latency vs Consistency (L/C)"',
        textNe: 'Paxos (Prepare/Promise र Accept/Accepted चरण) र Raft (स्पष्ट लिडर चयन र क्रमिक लग रिप्लिकेसनद्वारा सहज बनाइएको) दुवैले बहुमत क्वोरमबाट समान सुरक्षा दिन्छन्; र PACELC ले CAP विस्तार गर्दै नेटवर्क विभाजन (P) हुँदा A/C बीच र सामान्य अवस्थामा (E) विलम्ब (Latency) र संगति (Consistency) बीच सन्तुलन छान्नुपर्ने बताउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Raft decomposes consensus cleanly into Leader Election, Log Replication, and Safety while remaining formally equivalent in safety to Multi-Paxos. PACELC reminds architects (e.g., Dynamo/Cassandra PA/EL vs Spanner/PNUTS PC/EC) that even WITHOUT network partitions, replication imposes a fundamental Latency vs Consistency trade-off.',
    explanationNe:
      'Paxos र Raft दुवै Crash-fault सहने बहुमत क्वोरममा आधारित Consensus प्रोटोकल हुन् (Raft सहजताका लागि बलियो लिडरमा आधारित छ)। PACELC ले पार्टिसन नभएको सामान्य अवस्थामा पनि Latency र Consistency बीच रोजाइ हुने तथ्य स्पष्ट पार्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ongaro & Ousterhout (Raft) / Abadi (PACELC)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-355',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Streaming Analytics & Hashing',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-PRB',
    topic: 'Sublinear Streaming Sketches & Worst-Case Hashing',
    subtopicId: 'DSA-PRB-02',
    subtopic: 'Count-Min Sketch (Overestimation Bound) & Cuckoo Hashing O(1) Lookup',
    question:
      'In high-speed telecom packet telemetry and in-memory routing tables, how do a **Count-Min Sketch** and **Cuckoo Hashing** achieve their respective guarantees?',
    questionNe:
      'उच्च-गतिको टेलिकम प्याकेट टेलिमेट्री र इन-मेमोरी राउटिङ तालिकामा **Count-Min Sketch** र **Cuckoo Hashing** ले क्रमशः आफ्ना ग्यारेन्टीहरू कसरी पूरा गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Count-Min Sketch underestimates frequencies by subtracting hashes; Cuckoo Hashing uses linked-list chaining of length O(n)',
        textNe: 'Count-Min Sketch ले ह्यास घटाएर आवृत्ति कम अनुमान गर्छ र Cuckoo Hashing ले O(n) लिङ्क्ड लिस्ट चेनिङ प्रयोग गर्छ',
      },
      {
        key: 'B',
        text: 'Both require O(N²) disk B-Trees and prohibit point queries',
        textNe: 'दुवैले O(N²) डिस्क B-Tree प्रयोग गरी पोइन्ट क्वेरी रोक्छन्',
      },
      {
        key: 'C',
        text: 'Count-Min Sketch uses d independent hash rows of w counters, incrementing all d cells on update and returning the MINIMUM across the d cells (so it never underestimates, only possibly overestimates); Cuckoo Hashing uses two hash functions/buckets where insertion may kick out existing keys iteratively to achieve deterministic O(1) worst-case lookup (checking at most 2 slots)',
        textNe: 'Count-Min Sketch ले d वटा स्वतन्त्र ह्यास पङ्क्ति प्रयोग गरी अपडेटमा सबैमा +१ गर्छ र क्वेरीमा न्यूनतम मान फर्काउँछ (कहिल्यै कम अनुमान नगरी बढी मात्र देखाउन सक्छ); जबकि Cuckoo Hashing ले २ ह्यास स्थान प्रयोग गरी इन्सर्टमा पुराना की सार्दै खोज्दा (Lookup) निश्चित O(1) समय (अधिकतम २ स्थान) सुनिश्चित गर्छ',
      },
      {
        key: 'D',
        text: 'Cuckoo Hashing sorts keys in an AVL tree while Count-Min Sketch stores every exact raw packet payload',
        textNe: 'Cuckoo Hashing ले AVL ट्रीमा की मिलाउँछ र Count-Min Sketch ले प्रत्येक पूरा प्याकेट पेलोड भण्डारण गर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Because hash collisions in Count-Min Sketch only add positive counts from other items, every counter is >= true frequency, making the minimum across d rows the tightest unbiased-direction upper bound (never underestimates). Cuckoo hashing resolves collisions via displacement cycles, guaranteeing O(1) worst-case lookups in hardware/packet switches.',
    explanationNe:
      'Count-Min Sketch मा कोलिजनले मान बढाउन मात्र सक्ने भएकाले d पङ्क्तिमध्येको न्यूनतम मान वास्तविक आवृत्तिभन्दा कहिल्यै कम हुँदैन। Cuckoo Hashing मा प्रत्येक की अधिकतम दुई स्थानमध्ये एकमै बस्ने हुँदा Lookup सधैँ O(1) हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Cormode & Muthukrishnan (CMS) / Pagh & Rodler (Cuckoo)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-356',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Divide & Conquer Arithmetic',
    subject: 'Algorithms & Data Structures',
    topicId: 'DSA-DC',
    topic: 'Sub-Quadratic Multiplication & Sub-Cubic Matrix Multiply',
    subtopicId: 'DSA-DC-02',
    subtopic: 'Karatsuba Integer Multiplication (3 Calls, O(n^1.585)) & Strassen Matrix Multiply (7 Calls, O(n^2.807))',
    question:
      'Applying the Master Theorem to Divide-and-Conquer algebra, how do **Karatsuba’s integer multiplication** and **Strassen’s matrix multiplication** beat the naive `O(n²)` and `O(n³)` bounds?',
    questionNe:
      'Divide-and-Conquer सिद्धान्त र Master Theorem अनुसार **कारात्सुबा (Karatsuba) पूर्णांक गुणन** र **स्ट्रासेन (Strassen) म्याट्रिक्स गुणन** ले क्रमशः `O(n²)` र `O(n³)` भन्दा कम जटिलता कसरी हासिल गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Karatsuba uses 4 recursive half-size multiplications (O(n²)) and Strassen uses 8 block multiplications (O(n³))',
        textNe: 'कारात्सुबाले ४ वटा र स्ट्रासेनले ८ वटा उप-गुणन प्रयोग गर्छन्',
      },
      {
        key: 'B',
        text: 'Karatsuba reduces 4 half-word multiplications to 3 (T(n) = 3T(n/2) + O(n) = Θ(n^{log₂ 3}) ≈ O(n^{1.585})), while Strassen reduces 8 (n/2)×(n/2) block multiplications to 7 (T(n) = 7T(n/2) + O(n²) = Θ(n^{log₂ 7}) ≈ O(n^{2.807}))',
        textNe: 'कारात्सुबाले ४ को सट्टा ३ वटा अर्ध-आकार गुणन (Θ(n^{log₂ 3}) ≈ O(n^{1.585})) र स्ट्रासेनले ८ को सट्टा ७ वटा उप-म्याट्रिक्स गुणन (Θ(n^{log₂ 7}) ≈ O(n^{2.807})) गरी गुणन घटाउँदै अतिरिक्त जोड/घटाउबाट सन्तुलन मिलाउँछन्',
      },
      {
        key: 'C',
        text: 'Both transform inputs into prime finite-field logarithms in O(n) time with zero additions',
        textNe: 'दुवैले शून्य जोड/घटाउसहित O(n) समयमा लोगारिदमबाट गुणन गर्छन्',
      },
      {
        key: 'D',
        text: 'Strassen works only on 1D bit vectors while Karatsuba requires floating-point eigenvalues',
        textNe: 'स्ट्रासेन 1D बिट भेक्टरमा मात्र चल्छ र कारात्सुबालाई Eigenvalues चाहिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Karatsuba trades 1 multiplication for extra O(n) additions/shifts via (a₁+a₀)(b₁+b₀) − a₁b₁ − a₀b₀, dropping complexity to n^{log₂3} ≈ n^{1.585}. Strassen trades 1 recursive matrix block multiply (7 vs 8) for 18 additions, dropping O(n³) to n^{log₂7} ≈ n^{2.807}.',
    explanationNe:
      'कारात्सुबा विधिमा (a₁+a₀)(b₁+b₀) को प्रयोगले ४ बाट ३ गुणनमा झर्दा समय O(n^{1.585}) बन्छ भने स्ट्रासेन विधिमा ७ उप-म्याट्रिक्स गुणन मात्र गरिँदा O(n^{2.807}) मा घट्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CLRS Chapter 4 & 28 — Karatsuba & Strassen',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-357',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Digital VLSI & Hardware Design',
    subject: 'Digital Logic & Computer Architecture',
    topicId: 'DIG-TIM',
    topic: 'Static Timing Analysis & Clock Domain Crossing',
    subtopicId: 'DIG-TIM-01',
    subtopic: 'Setup/Hold Violations, Metastability MTBF & 2-FF / Gray-Code FIFO CDC',
    question:
      'In synchronous digital VLSI design, how do **Setup/Hold timing violations** differ, and how are **Metastability** and **multi-bit Clock Domain Crossing (CDC)** reliably mitigated?',
    questionNe:
      'डिजिटल VLSI डिजाइनमा **Setup र Hold समय उल्लङ्घन** बीच के भिन्नता छ र **Metastability** तथा **Multi-bit Clock Domain Crossing (CDC)** समस्या कसरी सुरक्षित रूपमा समाधान गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Setup violations are fixed solely by lowering clock frequency, and Hold violations are equally fixed just by slowing the clock frequency',
        textNe: 'क्लक फ्रिक्वेन्सी घटाएर मात्र Setup र Hold दुवै उल्लङ्घन सधैँ समाधान हुन्छन्',
      },
      {
        key: 'B',
        text: 'Multi-bit binary counters can be passed directly across unrelated clocks with a single combinational XOR gate',
        textNe: 'असम्बन्धित क्लकहरूबीच बहु-बिट बाइनरी काउन्टरलाई एउटै XOR गेटबाट सिधै पठाउन सकिन्छ',
      },
      {
        key: 'C',
        text: 'Metastability occurs only in combinational adders and never inside D flip-flops',
        textNe: 'Metastability केवल कम्बिनेसनल एडरमा मात्र हुन्छ, D फ्लिप-फ्लपमा हुँदैन',
      },
      {
        key: 'D',
        text: 'Setup violation (data arrives too late before active clock edge) depends on clock period T_clk and is cured by slowing T_clk or reducing combinational delay, whereas Hold violation (data changes too soon after clock edge) is frequency-INDEPENDENT and fixed by inserting datapath buffer delay; asynchronous single-bit CDC uses a 2-flip-flop synchronizer (exponentially boosting metastability MTBF) and multi-bit buses use Gray-coded asynchronous FIFOs or handshake protocols',
        textNe: 'Setup उल्लङ्घन क्लक अवधि T_clk मा निर्भर हुन्छ (क्लक ढिलो वा पाथ छिटो पारेर सुध्रन्छ), तर Hold उल्लङ्घन क्लक फ्रिक्वेन्सीबाट स्वतन्त्र हुन्छ (डेटापाथमा बफर ढिलाइ थपेर सुधार्नुपर्छ); असिङ्क्रोनस एक-बिट CDC मा २-FF सिङ्क्रोनाइजर (MTBF बढाउन) र बहु-बिटमा Gray-कोडेड Async FIFO प्रयोग गरिन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'A classic VLSI exam distinction: Hold time checks happen on the SAME clock edge (T_clk_to_q + T_comb >= T_hold + T_skew), independent of clock period—slowing the clock CANNOT fix a hold violation! For CDC, 2-FF synchronizers cut metastability failure exponentially, while Gray encoding ensures at most 1 bit toggles per FIFO pointer increment.',
    explanationNe:
      'Setup समय क्लक अवधिमा निर्भर हुन्छ तर Hold समय एउटै क्लक एजमा जाँचिने भएकाले क्लक गति घटाउँदैमा Hold उल्लङ्घन सुध्रँदैन। CDC मा एकल बिटका लागि 2-FF सिङ्क्रोनाइजर र बहु-बिटका लागि १ बिट मात्र बदलिने Gray-कोडेड Async FIFO प्रयोग गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Digital Design & Static Timing Analysis (VHDL/Verilog)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-358',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: SoC Buses, Embedded & Hardware Test',
    subject: 'Microprocessors & Embedded Systems',
    topicId: 'EMB-BUS',
    topic: 'SoC Interconnects, Automotive/Industrial Fieldbus & JTAG',
    subtopicId: 'EMB-BUS-03',
    subtopic: 'AMBA AXI4 5-Channel Protocol, CAN Bitwise Arbitration & JTAG IEEE 1149.1',
    question:
      'Which technical descriptions of **AMBA AXI4**, **CAN Bus**, and **JTAG (IEEE 1149.1)** are **CORRECT**? *(Select all that apply)*',
    questionNe:
      '**AMBA AXI4**, **CAN Bus** र **JTAG (IEEE 1149.1)** प्रोटोकलहरूसम्बन्धी कुन प्राविधिक विवरणहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'AMBA AXI4 uses 5 independent VALID/READY handshake channels (AR: Read Address, R: Read Data, AW: Write Address, W: Write Data, B: Write Response) supporting burst transfers and out-of-order/outstanding transactions',
        textNe: 'AMBA AXI4 ले ५ वटा स्वतन्त्र VALID/READY ह्यान्डसेक च्यानल (AR, R, AW, W, B) प्रयोग गरी बर्स्ट र आउट-अफ-अर्डर ट्रान्जेक्सन समर्थन गर्छ',
      },
      {
        key: 'B',
        text: 'CAN (Controller Area Network) performs non-destructive CSMA/CR bitwise arbitration using wired-AND bus logic where a dominant bit (0) overrides a recessive bit (1), so lower numerical Message IDs have higher priority',
        textNe: 'CAN बसमा wired-AND लजिकमार्फत बिना क्षति बिटवाइज आर्बिट्रेसन हुन्छ जहाँ dominant (०) ले recessive (१) लाई जित्ने भएकाले सानो Message ID को प्राथमिकता उच्च हुन्छ',
      },
      {
        key: 'C',
        text: 'JTAG IEEE 1149.1 uses strictly 2 analog RF pins and excludes boundary-scan shift registers',
        textNe: 'JTAG IEEE 1149.1 ले २ वटा मात्र एनालग RF पिन प्रयोग गर्छ र बाउन्ड्री-स्क्यान रजिस्टर नराख्ने गर्छ',
      },
      {
        key: 'D',
        text: 'JTAG (IEEE 1149.1) provides a 4/5-wire TAP (Test Access Port: TCK, TMS, TDI, TDO, optional TRST) driven by a 16-state FSM for boundary-scan PCB testing, chip debugging, and firmware programming',
        textNe: 'JTAG (IEEE 1149.1) ले TCK, TMS, TDI, TDO (र वैकल्पिक TRST) पिनमार्फत १६-अवस्थाको TAP कन्ट्रोलरबाट बाउन्ड्री-स्क्यान परीक्षण र डिबगिङ सुविधा दिन्छ',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and D accurately state AXI4, CAN, and JTAG mechanics. Statement C is false: JTAG is a digital synchronous serial boundary-scan interface (TCK, TMS, TDI, TDO) designed precisely around boundary-scan cells along IC pins.',
    explanationNe:
      'कथन A, B र D सही छन्। कथन C गलत छ किनकि JTAG डिजिटल बाउन्ड्री-स्क्यान (TCK, TMS, TDI, TDO) र १६-अवस्थाको TAP स्टेट मेसिनमा आधारित इन्टरफेस हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ARM AMBA AXI4 Spec, ISO 11898 (CAN) & IEEE 1149.1 (JTAG)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-359',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Information Theory, Security & Applied AI',
    subject: 'Information Security & Modern Computing',
    topicId: 'SEC-INFO',
    topic: 'Shannon Capacity, SHA-3 Sponge & Parameter-Efficient LLM Adaptation',
    subtopicId: 'SEC-INFO-07',
    subtopic: 'Shannon–Hartley Theorem (AWGN Capacity), Keccak/SHA-3 Sponge & LoRA Weights',
    question:
      'Across communications theory, cryptography, and modern AI deployment, which combination correctly describes the **Shannon–Hartley capacity**, **SHA-3 (Keccak)**, and **LoRA (Low-Rank Adaptation)**?',
    questionNe:
      'सञ्चार सिद्धान्त, क्रिप्टोग्राफी र आधुनिक AI मोडेल ट्युनिङका सन्दर्भमा **Shannon–Hartley क्षमता**, **SHA-3 (Keccak)** र **LoRA (Low-Rank Adaptation)** को सही संयोजन कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Shannon–Hartley is C = B / SNR; SHA-3 uses Merkle–Damgård strictly like MD5; LoRA updates 100% of original dense weights',
        textNe: 'Shannon–Hartley सूत्र C = B / SNR हो; SHA-3 ले MD5 जस्तै Merkle–Damgård प्रयोग गर्छ र LoRA ले १००% मूल वेटहरू अपडेट गर्छ',
      },
      {
        key: 'B',
        text: 'Shannon–Hartley ignores noise power completely; Keccak uses asymmetric RSA primes; LoRA drops attention heads permanently',
        textNe: 'Shannon–Hartley ले न्वाइजलाई बेवास्ता गर्छ; Keccak ले RSA प्राइम प्रयोग गर्छ र LoRA ले अटेन्सन हेड हटाउँछ',
      },
      {
        key: 'C',
        text: 'Shannon–Hartley states C = B · log₂(1 + S/N) bps over an AWGN channel; SHA-3 (Keccak) replaces Merkle–Damgård with a Sponge Construction (absorbing input into state r⊕ and squeezing output, immune to length-extension attacks); LoRA freezes pretrained weights W₀ and injects trainable low-rank decomposition matrices ΔW = B·A (rank r ≪ d)',
        textNe: 'Shannon–Hartley सूत्र C = B · log₂(1 + S/N) bps हो; SHA-3 (Keccak) ले Merkle–Damgård को सट्टा Sponge Construction (Length-Extension आक्रमणबाट सुरक्षित) प्रयोग गर्छ; र LoRA ले पूर्वप्रशिक्षित W₀ स्थिर राखी कम रैंकको ΔW = B·A मात्र तालिम दिन्छ',
      },
      {
        key: 'D',
        text: 'LoRA encrypts weights with SHA-3 while Shannon–Hartley compresses PNG images losslessly',
        textNe: 'LoRA ले SHA-3 बाट वेट इन्क्रिप्ट गर्छ र Shannon–Hartley ले PNG चित्र कम्प्रेस गर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Each domain matches its exact theoretical foundation: Shannon–Hartley upper bound C = B log₂(1 + SNR); NIST FIPS 202 SHA-3 (Keccak) sponge construction avoiding length-extension flaws of SHA-1/SHA-2; and Hu et al.’s LoRA freezing W₀ while training compact rank-r adapters W₀ + BA.',
    explanationNe:
      'विकल्प C ले तीनवटै अवधारणा—AWGN च्यानलको Shannon–Hartley सीमा C = B log₂(1+S/N), Sponge Construction मा आधारित SHA-3 (Keccak), र W₀ फ्रिज गरी सानो ΔW = B·A तालिम दिने LoRA—लाई सटीक रूपमा जोड्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Shannon (1948), NIST FIPS 202 (SHA-3) & LoRA (2021)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
