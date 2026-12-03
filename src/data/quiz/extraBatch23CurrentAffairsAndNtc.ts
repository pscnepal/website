import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH23_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-883',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Disability & Inclusion Observances',
    subtopicId: 'CA-UN-23',
    subtopic: 'World Braille Day (January 4 — Louis Braille Birth Anniversary)',
    question:
      'Observed globally since 2019 by UN General Assembly Resolution 73/161 to promote tactile literacy and equal human rights for visually impaired persons—honoring the birthday of French inventor **Louis Braille**—when does **World Braille Day** fall?',
    questionNe:
      'दृष्टिविहीन व्यक्तिहरूको पहुँचयुक्त शिक्षा र मानवअधिकार प्रवर्द्धन गर्न फ्रान्सेली आविष्कारक **लुइस ब्रेल** को जन्मजयन्तीको अवसरमा संयुक्त राष्ट्रसङ्घद्वारा **विश्व ब्रेल दिवस (World Braille Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 4', textNe: 'जनवरी ४' },
      { key: 'B', text: 'February 2', textNe: 'फेब्रुअरी २' },
      { key: 'C', text: 'March 8', textNe: 'मार्च ८' },
      { key: 'D', text: 'December 3', textNe: 'डिसेम्बर ३' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Born on January 4, 1809, Louis Braille invented the six-dot tactile reading system; UNGA Resolution 73/161 formally established January 4 as World Braille Day beginning in 2019 (distinct from International Day of Persons with Disabilities on December 3).',
    explanationNe:
      'सन् १८०९ जनवरी ४ मा जन्मिएका लुइस ब्रेलको सम्मानमा संयुक्त राष्ट्र महासभाको प्रस्ताव ७३/१६१ अनुसार सन् २०१९ देखि प्रत्येक जनवरी ४ मा विश्व ब्रेल दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNGA Resolution 73/161 — World Braille Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-884',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Public Health Awareness target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-HLT',
    topic: 'Global Public Health Observances',
    subtopicId: 'CA-HLT-19',
    subtopic: 'World Leprosy Day (Last Sunday of January — WHO / Hansen’s Disease)',
    question:
      'Initiated by French philanthropist Raoul Follereau in 1954 to dismantle stigma surrounding Hansen’s disease and ensure multidrug therapy access, **World Leprosy Day** is observed internationally every year on:',
    questionNe:
      'कुष्ठरोग (ह्यान्सेन्स डिजिज) विरुद्धको लाञ्छना हटाउन र समयमै उपचार प्रवर्द्धन गर्न **विश्व कुष्ठरोग दिवस (World Leprosy Day)** अन्तर्राष्ट्रिय स्तरमा प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'First Friday of April', textNe: 'अप्रिल महिनाको पहिलो शुक्रबार' },
      { key: 'B', text: 'Last Sunday of January', textNe: 'जनवरी महिनाको अन्तिम आइतबार' },
      { key: 'C', text: 'May 19 annually', textNe: 'प्रत्येक मे १९' },
      { key: 'D', text: 'November 14 annually', textNe: 'प्रत्येक नोभेम्बर १४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Leprosy Day is observed globally on the last Sunday of January (with India notably marking it on January 30 alongside Mahatma Gandhi’s death anniversary, reflecting his work with leprosy-affected communities).',
    explanationNe:
      'सन् १९५४ मा राउल फोलेरोद्वारा सुरु गरिएको विश्व कुष्ठरोग दिवस अन्तर्राष्ट्रिय रूपमा प्रत्येक वर्ष जनवरी महिनाको अन्तिम आइतबार मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'WHO — Global Leprosy / World Leprosy Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-885',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Agriculture & Nutrition target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-AGR',
    topic: 'UN Sustainable Food Observances',
    subtopicId: 'CA-AGR-06',
    subtopic: 'World Pulses Day (February 10 — UNGA Res 73/251 / FAO)',
    question:
      'Building on the success of the 2016 International Year of Pulses to highlight nitrogen-fixing legumes (lentils, chickpeas, beans) in sustainable soil and protein security, **World Pulses Day** (UNGA Res 73/251) falls annually on:',
    questionNe:
      'माटोको उर्वराशक्ति (नाइट्रोजन स्थिरीकरण) र वनस्पति प्रोटिन सुरक्षामा दलहन बालीको महत्त्व उजागर गर्न संयुक्त राष्ट्र महासभा प्रस्ताव ७३/२५१ द्वारा घोषित **विश्व दलहन दिवस (World Pulses Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 10', textNe: 'फेब्रुअरी १०' },
      { key: 'B', text: 'March 22', textNe: 'मार्च २२' },
      { key: 'C', text: 'June 7', textNe: 'जुन ७' },
      { key: 'D', text: 'October 16', textNe: 'अक्टोबर १६' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'FAO coordinates World Pulses Day every February 10 since 2019 under UNGA Resolution 73/251 (especially relevant for Nepal, where red lentils / *musuro dal* remain a notable agricultural export).',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७३/२५१ अनुसार सन् २०१९ देखि प्रत्येक वर्ष फेब्रुअरी १० मा विश्व दलहन दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'FAO / UNGA Res 73/251 — World Pulses Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-886',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Social Welfare target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SOC',
    topic: 'Global Social Welfare Observances',
    subtopicId: 'CA-SOC-05',
    subtopic: 'World Social Work Day (Third Tuesday of March — IFSW)',
    question:
      'Coordinated worldwide by the **International Federation of Social Workers (IFSW)** to honor frontline social workers advancing community dignity and solidarity, **World Social Work Day** falls annually on:',
    questionNe:
      'अन्तर्राष्ट्रिय सामाजिक कार्यकर्ता महासङ्घ (IFSW) को अगुवाइमा सामाजिक न्याय र सामुदायिक ऐक्यबद्धता सम्मानार्थ **विश्व सामाजिक कार्य दिवस (World Social Work Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'First Wednesday of February', textNe: 'फेब्रुअरी महिनाको पहिलो बुधबार' },
      { key: 'B', text: 'Third Tuesday of March', textNe: 'मार्च महिनाको तेस्रो मङ्गलबार' },
      { key: 'C', text: 'Second Thursday of August', textNe: 'अगस्ट महिनाको दोस्रो बिहीबार' },
      { key: 'D', text: 'November 25 annually', textNe: 'प्रत्येक नोभेम्बर २५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'IFSW has marked World Social Work Day every year since 2007 on the third Tuesday of March (often partnered across the UN Social Work Day at Geneva/New York/Bangkok).',
    explanationNe:
      'IFSW ले सन् २००७ देखि प्रत्येक वर्ष मार्च महिनाको तेस्रो मङ्गलबार विश्व सामाजिक कार्य दिवस मनाउँदै आएको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'International Federation of Social Workers (IFSW)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-887',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Conservation target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Global Urban Biodiversity Observances',
    subtopicId: 'CA-ENV-39',
    subtopic: 'World Sparrow Day (March 20 — Nature Forever Society / Urban Avian Conservation)',
    question:
      'Coinciding symbolically with the March equinox alongside International Day of Happiness, **World Sparrow Day**—launched in 2010 to safeguard declining house sparrows (*भङ्गेरा*) and common urban birds—is marked each year on:',
    questionNe:
      'सहरी तथा ग्रामीण जैविक विविधताको अभिन्न अङ्ग घरभङ्गेरा र साधारण पन्छीहरूको संरक्षणका लागि सन् २०१० देखि मनाउन थालिएको **विश्व भङ्गेरा दिवस (World Sparrow Day)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'March 3', textNe: 'मार्च ३' },
      { key: 'B', text: 'March 20', textNe: 'मार्च २०' },
      { key: 'C', text: 'May 22', textNe: 'मे २२' },
      { key: 'D', text: 'September 16', textNe: 'सेप्टेम्बर १६' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Started by the Nature Forever Society (India) and Eco-Sys Action Foundation (France) in 2010, World Sparrow Day is celebrated every March 20 across South Asia and globally.',
    explanationNe:
      'प्रत्येक वर्ष मार्च २० (अन्तर्राष्ट्रिय खुसी दिवसकै दिन) मा विश्व भङ्गेरा दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nature Forever Society / Conservation Birding Calendar',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-888',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Culture & Archaeology target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-CUL',
    topic: 'ICOMOS & UNESCO Heritage Protection Calendar',
    subtopicId: 'CA-CUL-07',
    subtopic: 'World Heritage Day / International Day for Monuments and Sites (April 18 — ICOMOS)',
    question:
      'Proposed by **ICOMOS** in 1982 and approved by UNESCO’s 22nd General Conference in 1983, **World Heritage Day** (officially International Day for Monuments and Sites) is celebrated globally every year on:',
    questionNe:
      'सन् १९८२ मा **ICOMOS** ले प्रस्ताव गरी सन् १९८३ मा UNESCO बाट अनुमोदित ऐतिहासिक स्मारक तथा स्थल संरक्षण दिवस अर्थात् **विश्व सम्पदा दिवस (World Heritage Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'February 21', textNe: 'फेब्रुअरी २१' },
      { key: 'B', text: 'April 18', textNe: 'अप्रिल १८' },
      { key: 'C', text: 'May 18 (International Museum Day)', textNe: 'मे १८' },
      { key: 'D', text: 'October 27', textNe: 'अक्टोबर २७' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'April 18 is observed worldwide as World Heritage Day (International Day for Monuments and Sites), distinct from International Museum Day (May 18) and World Tourism Day (September 27).',
    explanationNe:
      'UNESCO र ICOMOS को आह्वानमा प्रत्येक वर्ष अप्रिल १८ का दिन विश्व सम्पदा दिवस (अन्तर्राष्ट्रिय स्मारक तथा स्थल दिवस) मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO / ICOMOS — April 18 Heritage Observance',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-889',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Agriculture & Livestock target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-AGR',
    topic: 'FAO Global Food & Dairy Observances',
    subtopicId: 'CA-AGR-07',
    subtopic: 'World Milk Day (June 1 — FAO 2001)',
    question:
      'Established by the UN Food and Agriculture Organization (FAO) in 2001 to recognize dairy’s contribution to rural livelihoods and nutrition, on which date is **World Milk Day** celebrated worldwide (and widely observed by Nepal’s Dairy Development Board)?',
    questionNe:
      'ग्रामीण जीविकोपार्जन र पोषणमा दुग्ध क्षेत्रको महत्त्व उजागर गर्न संयुक्त राष्ट्र सङ्घको खाद्य तथा कृषि सङ्गठन (FAO) ले सन् २००१ देखि घोषणा गरेको **विश्व दूध दिवस (World Milk Day)** कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 15', textNe: 'मे १५' },
      { key: 'B', text: 'June 1', textNe: 'जुन १' },
      { key: 'C', text: 'July 11', textNe: 'जुलाई ११' },
      { key: 'D', text: 'August 15', textNe: 'अगस्ट १५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'FAO inaugurated World Milk Day on June 1, 2001; in Nepal, the National Dairy Development Board and dairy cooperatives mark June 1 annually alongside Nepal’s National Yogurt/Dahi-Chiura traditions.',
    explanationNe:
      'FAO ले सन् २००१ देखि प्रत्येक वर्ष जुन १ का दिन विश्व दूध दिवस मनाउने घोषणा गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'FAO — World Milk Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-890',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Sustainable Mobility target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Sustainable Transport Observances',
    subtopicId: 'CA-UN-24',
    subtopic: 'World Bicycle Day (June 3 — UNGA Res 72/272)',
    question:
      'Adopted by consensus in UN General Assembly Resolution 72/272 (2018) recognizing a simple, affordable, zero-emission transport tool advancing SDGs and physical fitness, **World Bicycle Day** falls on:',
    questionNe:
      'दिगो विकास लक्ष्य र शून्य–उत्सर्जन यातायात साधनको प्रवर्द्धनार्थ संयुक्त राष्ट्र महासभाको प्रस्ताव ७२/२७२ ले सन् २०१८ मा घोषणा गरेको **विश्व साइकल दिवस (World Bicycle Day)** कहिले पर्दछ?',
    options: [
      { key: 'A', text: 'April 22', textNe: 'अप्रिल २२' },
      { key: 'B', text: 'June 3', textNe: 'जुन ३' },
      { key: 'C', text: 'September 22 (Car-Free Day)', textNe: 'सेप्टेम्बर २२' },
      { key: 'D', text: 'November 19', textNe: 'नोभेम्बर १९' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Initiated by sociologist Leszek Sibilski and championed by Turkmenistan and 56 co-sponsors, UNGA Resolution 72/272 designated June 3 as World Bicycle Day.',
    explanationNe:
      'संयुक्त राष्ट्र महासभाको प्रस्ताव ७२/२७२ बमोजिम सन् २०१८ देखि प्रत्येक वर्ष जुन ३ मा विश्व साइकल दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNGA Resolution 72/272 — World Bicycle Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-891',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Environment & Conservation target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-ENV',
    topic: 'Marine & Reptile Biodiversity Days',
    subtopicId: 'CA-ENV-40',
    subtopic: 'World Turtle Day (May 23) & UN World Oceans Day (June 8 — UNGA Res 63/111)',
    question:
      'Observed respectively to protect endangered freshwater/marine tortoises & turtles and to coordinate global marine ecosystem governance under UNGA Resolution 63/111, when are **World Turtle Day** and **World Oceans Day** celebrated?',
    questionNe:
      'सङ्कटापन्न कछुवा संरक्षणार्थ **विश्व कछुवा दिवस** र समुद्री पारिस्थितिकी संरक्षणका लागि संयुक्त राष्ट्र महासभा प्रस्ताव ६३/१११ अनुसार **विश्व महासागर दिवस (World Oceans Day)** क्रमशः कहिले मनाइन्छन्?',
    options: [
      { key: 'A', text: 'March 3 and April 22', textNe: 'मार्च ३ र अप्रिल २२' },
      { key: 'B', text: 'May 23 (World Turtle Day) and June 8 (World Oceans Day)', textNe: 'मे २३ (विश्व कछुवा दिवस) र जुन ८ (विश्व महासागर दिवस)' },
      { key: 'C', text: 'June 5 and July 29', textNe: 'जुन ५ र जुलाई २९' },
      { key: 'D', text: 'August 12 and October 4', textNe: 'अगस्ट १२ र अक्टोबर ४' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'American Tortoise Rescue launched World Turtle Day on May 23, 2000; following the 1992 Rio Earth Summit proposal, the UN General Assembly formally designated June 8 as World Oceans Day in 2008 (Res 63/111).',
    explanationNe:
      'सन् २००० देखि मे २३ मा विश्व कछुवा दिवस तथा संयुक्त राष्ट्र महासभा प्रस्ताव ६३/१११ बमोजिम सन् २००९ देखि प्रत्येक जुन ८ मा विश्व महासागर दिवस मनाइँदै आएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNGA Res 63/111 / IUCN Tortoise & Marine Observances',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-892',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Science & Global Awareness target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SCI',
    topic: 'International Hydrography & Planetary Defense Observances',
    subtopicId: 'CA-SCI-10',
    subtopic: 'World Hydrography Day (June 21 — IHO) & International Asteroid Day (June 30 — UNGA Res 71/90)',
    question:
      'Which two UN-recognized June scientific dates mark **World Hydrography Day** (honoring the 1921 establishment of the International Hydrographic Organization) and **International Asteroid Day** (marking the 1908 Siberian **Tunguska event**)?',
    questionNe:
      'सन् १९२१ मा अन्तर्राष्ट्रिय जलसर्वेक्षण सङ्गठन (IHO) स्थापनाको स्मृतिमा **विश्व हाइड्रोग्राफी दिवस** र सन् १९०८ को साइबेरिया **तुङ्गुस्का घटना** को सम्झनामा **अन्तर्राष्ट्रिय क्षुद्रग्रह दिवस (International Asteroid Day)** जुन महिनाका कुन–कुन मितिमा पर्दछन्?',
    options: [
      { key: 'A', text: 'June 5 and June 17', textNe: 'जुन ५ र जुन १७' },
      { key: 'B', text: 'June 21 (World Hydrography Day) and June 30 (International Asteroid Day)', textNe: 'जुन २१ (विश्व हाइड्रोग्राफी दिवस) र जुन ३० (अन्तर्राष्ट्रिय क्षुद्रग्रह दिवस)' },
      { key: 'C', text: 'June 14 and June 26', textNe: 'जुन १४ र जुन २६' },
      { key: 'D', text: 'June 1 and June 20', textNe: 'जुन १ र जुन २०' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'UNGA Resolution 60/30 welcomed June 21 as World Hydrography Day (IHO founding date), and UNGA Resolution 71/90 (2016) declared June 30—the anniversary of Earth’s largest recorded asteroid airburst in Tunguska, Siberia on June 30, 1908—as International Asteroid Day.',
    explanationNe:
      'प्रत्येक वर्ष जुन २१ मा विश्व हाइड्रोग्राफी दिवस (अन्तर्राष्ट्रिय योग दिवसकै दिन) तथा सन् १९०८ को तुङ्गुस्का विस्फोटको सम्झनामा संयुक्त राष्ट्र महासभा प्रस्ताव ७१/९० अनुसार जुन ३० मा अन्तर्राष्ट्रिय क्षुद्रग्रह दिवस मनाइन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IHO / UNGA Resolution 71/90 — International Asteroid Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-893',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Demography target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Demographic Milestones',
    subtopicId: 'CA-UN-25',
    subtopic: 'World Population Day (July 11 — Commemorating 5 Billion Day on July 11, 1987)',
    question:
      'Established by the UNDP Governing Council in 1989 after global human population reached approximately **5 billion** on that date in 1987, **World Population Day** is marked each year on:',
    questionNe:
      'सन् १९८७ मा विश्व जनसङ्ख्या **५ अर्ब** पुगेको ऐतिहासिक दिनको सम्झनामा UNDP द्वारा सन् १९८९ देखि घोषणा गरिएको **विश्व जनसङ्ख्या दिवस (World Population Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'May 11', textNe: 'मे ११' },
      { key: 'B', text: 'July 11', textNe: 'जुलाई ११' },
      { key: 'C', text: 'August 12', textNe: 'अगस्ट १२' },
      { key: 'D', text: 'November 15 (8 Billion Day 2022)', textNe: 'नोभेम्बर १५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Following "Five Billion Day" on July 11, 1987, UNDP launched World Population Day on July 11, 1989 (UNGA Res 45/216 formalized it UN-wide), whereas UN DESA subsequently marked November 15, 2022 as the "Day of 8 Billion".',
    explanationNe:
      'सन् १९८७ जुलाई ११ मा विश्व जनसङ्ख्या ५ अर्ब नाघेपछि सन् १९८९ देखि प्रत्येक जुलाई ११ का दिन विश्व जनसङ्ख्या दिवस मनाइँदै आएको छ (जबकि सन् २०२२ नोभेम्बर १५ मा विश्व जनसङ्ख्या ८ अर्ब पुगेको थियो)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNFPA / UN DESA — World Population Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-894',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Social & Public Health target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'UN Social Solidarity & Maternal-Child Nutrition Weeks',
    subtopicId: 'CA-UN-26',
    subtopic: 'International Day of Friendship (July 30) & World Breastfeeding Week (August 1–7)',
    question:
      'Under UNGA Resolution 65/275 and the WHO/UNICEF 1990 **Innocenti Declaration** respectively, when are the **UN International Day of Friendship** and **World Breastfeeding Week** observed?',
    questionNe:
      'संयुक्त राष्ट्र महासभा प्रस्ताव ६५/२७५ अनुसार **अन्तर्राष्ट्रिय मित्रता दिवस** र WHO/UNICEF द्वारा मातृ–शिशु पोषण प्रवर्द्धनार्थ मनाइने **विश्व स्तनपान सप्ताह (World Breastfeeding Week)** क्रमशः कहिले पर्दछन्?',
    options: [
      { key: 'A', text: 'February 14 and May 1–7', textNe: 'फेब्रुअरी १४ र मे १–७' },
      { key: 'B', text: 'July 30 (International Day of Friendship) and August 1–7 (World Breastfeeding Week)', textNe: 'जुलाई ३० (अन्तर्राष्ट्रिय मित्रता दिवस) र अगस्ट १–७ (विश्व स्तनपान सप्ताह)' },
      { key: 'C', text: 'September 21 and October 10–17', textNe: 'सेप्टेम्बर २१ र अक्टोबर १०–१७' },
      { key: 'D', text: 'November 20 and December 1–7', textNe: 'नोभेम्बर २० र डिसेम्बर १–७' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'While some countries celebrate local friendship Sundays in August, the official UN International Day of Friendship (UNGA 65/275) is July 30. World Breastfeeding Week runs annually August 1–7 (WABA / WHO / UNICEF, also actively campaigned nationwide by Nepal’s Ministry of Health & Population).',
    explanationNe:
      'संयुक्त राष्ट्रसङ्घीय अन्तर्राष्ट्रिय मित्रता दिवस जुलाई ३० मा र WHO/UNICEF/WABA को विश्व स्तनपान सप्ताह प्रत्येक वर्ष अगस्ट १ देखि ७ सम्म मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNGA 65/275 / WHO–UNICEF World Breastfeeding Week',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-895',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Education target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-EDU',
    topic: 'UNESCO Global Education Observances',
    subtopicId: 'CA-EDU-03',
    subtopic: 'International Literacy Day (September 8 — UNESCO 1966)',
    question:
      'Proclaimed by UNESCO in 1966 following the 1965 Tehran World Conference of Ministers of Education on the Eradication of Illiteracy, on which date is **International Literacy Day** celebrated worldwide?',
    questionNe:
      'निरक्षरता उन्मूलन र जीवनपर्यन्त सिकाइ प्रवर्द्धन गर्न UNESCO ले सन् १९६६ मा घोषणा गरेको **अन्तर्राष्ट्रिय साक्षरता दिवस (International Literacy Day)** प्रत्येक वर्ष कहिले मनाइन्छ?',
    options: [
      { key: 'A', text: 'January 24 (International Day of Education)', textNe: 'जनवरी २४' },
      { key: 'B', text: 'September 8', textNe: 'सेप्टेम्बर ८' },
      { key: 'C', text: 'October 5', textNe: 'अक्टोबर ५' },
      { key: 'D', text: 'November 10', textNe: 'नोभेम्बर १०' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'UNESCO established International Literacy Day every September 8 (first observed in 1967), whereas UNGA later proclaimed January 24 as International Day of Education (and Nepal observes Ashwin 2 as National Education Day under the Compulsory & Free Education Act 2075).',
    explanationNe:
      'UNESCO ले सन् १९६६ मा घोषणा गरी सन् १९६७ देखि प्रत्येक वर्ष सेप्टेम्बर ८ मा अन्तर्राष्ट्रिय साक्षरता दिवस मनाइँदै आएको छ (नेपालमा पहिले सोही दिन राष्ट्रिय शिक्षा दिवस मनाइने गरिए पनि हाल आश्विन २ मा राष्ट्रिय शिक्षा दिवस मनाइन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNESCO — International Literacy Day',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-896',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Urban Development & Health target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Professional Health & UN-Habitat Observances',
    subtopicId: 'CA-UN-27',
    subtopic: 'World Pharmacist Day (September 25 — FIP) & World Habitat Day (First Monday of October)',
    question:
      'Which dates mark **World Pharmacist Day** (commemorating the 1912 founding of the International Pharmaceutical Federation — FIP) and **World Habitat Day** (UN-Habitat / UNGA Resolution 40/202)?',
    questionNe:
      'अन्तर्राष्ट्रिय औषधि महासङ्घ (FIP) स्थापनाको स्मृतिमा **विश्व फार्मासिस्ट दिवस** र सुरक्षित सहरी आवासका लागि संयुक्त राष्ट्र महासभा प्रस्ताव ४०/२०२ अनुसार **विश्व बसोबास दिवस (World Habitat Day)** क्रमशः कहिले पर्दछन्?',
    options: [
      { key: 'A', text: 'August 25 and September 1', textNe: 'अगस्ट २५ र सेप्टेम्बर १' },
      { key: 'B', text: 'September 25 (World Pharmacist Day) and the First Monday of October (World Habitat Day)', textNe: 'सेप्टेम्बर २५ (विश्व फार्मासिस्ट दिवस) र अक्टोबर महिनाको पहिलो सोमबार (विश्व बसोबास दिवस)' },
      { key: 'C', text: 'October 10 and November 1', textNe: 'अक्टोबर १० र नोभेम्बर १' },
      { key: 'D', text: 'December 1 and December 10', textNe: 'डिसेम्बर १ र डिसेम्बर १०' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'FIP (founded Sept 25, 1912) instituted World Pharmacist Day on September 25, while UNGA Resolution 40/202 (1985) set the First Monday of October as World Habitat Day ("Urban October" kickoff, closing on Oct 31 World Cities Day).',
    explanationNe:
      'सेप्टेम्बर २५ मा विश्व फार्मासिस्ट दिवस र अक्टोबर महिनाको पहिलो सोमबार (UN-Habitat को Urban October सुरुवात) विश्व बसोबास दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'FIP / UN-Habitat (UNGA Res 40/202)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-897',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Science & Aviation Diplomacy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-SCI',
    topic: 'UN Space Exploration & ICAO Aviation Milestones',
    subtopicId: 'CA-SCI-11',
    subtopic: 'World Space Week (Oct 4–10 — Sputnik & Outer Space Treaty) & International Civil Aviation Day (Dec 7)',
    question:
      'Bracketing Sputnik 1’s launch (1957) and the Outer Space Treaty’s entry into force (1967), when is **World Space Week** observed by UNGA Resolution 54/68—and on what date is **International Civil Aviation Day** (marking the 1944 Chicago Convention / ICAO founding) observed?',
    questionNe:
      'सन् १९५७ मा स्पुत्निक–१ प्रक्षेपण र १९६७ मा बाह्य अन्तरिक्ष सन्धि लागू भएको सन्दर्भमा **विश्व अन्तरिक्ष सप्ताह (World Space Week)** तथा सन् १९४४ को सिकागो महासन्धि (ICAO स्थापना) को सम्झनामा **अन्तर्राष्ट्रिय नागरिक उड्डयन दिवस** क्रमशः कहिले मनाइन्छन्?',
    options: [
      { key: 'A', text: 'April 12–18 and May 17', textNe: 'अप्रिल १२–१८ र मे १७' },
      { key: 'B', text: 'October 4–10 (World Space Week) and December 7 (International Civil Aviation Day)', textNe: 'अक्टोबर ४–१० (विश्व अन्तरिक्ष सप्ताह) र डिसेम्बर ७ (अन्तर्राष्ट्रिय नागरिक उड्डयन दिवस)' },
      { key: 'C', text: 'July 20–26 and September 27', textNe: 'जुलाई २०–२६ र सेप्टेम्बर २७' },
      { key: 'D', text: 'November 1–7 and December 18', textNe: 'नोभेम्बर १–७ र डिसेम्बर १८' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'World Space Week spans October 4 (Sputnik 1 launch, Oct 4, 1957) to October 10 (Outer Space Treaty entry into force, Oct 10, 1967); International Civil Aviation Day falls every December 7 (Chicago Convention signature date, Dec 7, 1944, establishing ICAO).',
    explanationNe:
      'अक्टोबर ४ (स्पुत्निक–१ प्रक्षेपण) देखि अक्टोबर १० (बाह्य अन्तरिक्ष सन्धि लागू) सम्म विश्व अन्तरिक्ष सप्ताह र डिसेम्बर ७ (सन् १९४४ सिकागो महासन्धि) मा अन्तर्राष्ट्रिय नागरिक उड्डयन दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNOOSA (UNGA 54/68) / ICAO Chicago Convention 1944',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-898',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Communications & Integrity target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-UN',
    topic: 'Global Postal & Anti-Corruption Conventions',
    subtopicId: 'CA-UN-28',
    subtopic: 'World Post Day (October 9 — UPU 1874 Bern Treaty) & UN International Anti-Corruption Day (December 9 — UNCAC)',
    question:
      'Commemorating the **1874 Treaty of Bern** (founding the Universal Postal Union) and the 2003 opening for signature of **UNCAC** (UN Convention against Corruption) respectively, when are **World Post Day** and **International Anti-Corruption Day** marked?',
    questionNe:
      'सन् १८७४ को बर्न सन्धि (UPU स्थापना) को सम्झनामा **विश्व हुलाक दिवस** र सन् २००३ को संयुक्त राष्ट्र सङ्घीय भ्रष्टाचारविरुद्धको महासन्धि (UNCAC) सँग सम्बन्धित **अन्तर्राष्ट्रिय भ्रष्टाचारविरुद्धको दिवस** क्रमशः कहिले पर्दछन्?',
    options: [
      { key: 'A', text: 'September 9 and November 9', textNe: 'सेप्टेम्बर ९ र नोभेम्बर ९' },
      { key: 'B', text: 'October 9 (World Post Day) and December 9 (International Anti-Corruption Day)', textNe: 'अक्टोबर ९ (विश्व हुलाक दिवस) र डिसेम्बर ९ (अन्तर्राष्ट्रिय भ्रष्टाचारविरुद्धको दिवस)' },
      { key: 'C', text: 'May 17 and October 24', textNe: 'मे १७ र अक्टोबर २४' },
      { key: 'D', text: 'August 19 and November 25', textNe: 'अगस्ट १९ र नोभेम्बर २५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Declared at the 1969 UPU Congress in Tokyo, World Post Day falls on October 9 (Bern Treaty anniversary, Oct 9, 1874). UNGA Resolution 58/4 established December 9 as International Anti-Corruption Day alongside UNCAC’s adoption.',
    explanationNe:
      'सन् १८७४ अक्टोबर ९ मा विश्व हुलाक सङ्घ स्थापना भएको दिनलाई विश्व हुलाक दिवस र संयुक्त राष्ट्र महासभा प्रस्ताव ५८/४ अनुसार डिसेम्बर ९ लाई अन्तर्राष्ट्रिय भ्रष्टाचारविरुद्धको दिवसका रूपमा मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Universal Postal Union (UPU) / UNODC (UNGA Res 58/4)',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-899',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Regional Diplomacy & Social Policy target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-REG',
    topic: 'Regional & Global Solidarity Dates',
    subtopicId: 'CA-REG-08',
    subtopic: 'BIMSTEC Day (June 6 — 1997 Bangkok Declaration) & International Day of Older Persons (October 1)',
    question:
      'Marking the signing of the **1997 Bangkok Declaration** (initially BIST-EC, joined later by Nepal and Bhutan in 2004) and UNGA Resolution 45/106 honoring senior citizens respectively, which dates correspond to **BIMSTEC Day** and the **International Day of Older Persons**?',
    questionNe:
      'सन् १९९७ को बैंकक घोषणापत्र (जसमा नेपाल र भुटान सन् २००४ मा जोडिए) को सम्झनामा **बिम्स्टेक दिवस (BIMSTEC Day)** र ज्येष्ठ नागरिकको सम्मानार्थ संयुक्त राष्ट्र महासभा प्रस्ताव ४५/१०६ अनुसार **अन्तर्राष्ट्रिय ज्येष्ठ नागरिक दिवस** क्रमशः कहिले मनाइन्छन्?',
    options: [
      { key: 'A', text: 'June 6 (BIMSTEC Day) and October 1 (International Day of Older Persons)', textNe: 'जुन ६ (बिम्स्टेक दिवस) र अक्टोबर १ (अन्तर्राष्ट्रिय ज्येष्ठ नागरिक दिवस)' },
      { key: 'B', text: 'December 8 (BIMSTEC Day) and September 21', textNe: 'डिसेम्बर ८ र सेप्टेम्बर २१' },
      { key: 'C', text: 'May 8 and October 16', textNe: 'मे ८ र अक्टोबर १६' },
      { key: 'D', text: 'February 8 and November 14', textNe: 'फेब्रुअरी ८ र नोभेम्बर १४' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'BIMSTEC was launched on June 6, 1997 via the Bangkok Declaration (with Nepal becoming a full member in February 2004), celebrated annually as BIMSTEC Day (while SAARC Charter Day is December 8). UNGA Res 45/106 designates October 1 as International Day of Older Persons.',
    explanationNe:
      'सन् १९९७ जुन ६ को बैंकक घोषणापत्रको स्मृतिमा जुन ६ मा बिम्स्टेक दिवस (डिसेम्बर ८ मा सार्क चार्टर दिवस) र अक्टोबर १ मा अन्तर्राष्ट्रिय ज्येष्ठ नागरिक दिवस मनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'BIMSTEC Secretariat Dhaka / UNGA Resolution 45/106',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
  {
    id: 'PSC-CA-900',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs & General Awareness',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Current Affairs',
    topicId: 'CA-NAT',
    topic: 'Nepal’s National & Agrarian–Cultural Observances (Multi-Select)',
    subtopicId: 'CA-NAT-19',
    subtopic: 'Prithvi Jayanti (Poush 27), Asar 15 (Ropai / Dahi-Chiura) & Shrawan 15 (Kheer Day)',
    question:
      '**[Multi-Select]** Which **THREE** pairings of Nepal’s official national and socio-cultural calendar observances with their traditional Bikram Sambat dates are completely accurate?',
    questionNe:
      '**[बहु–छनोट]** नेपालका राष्ट्रिय तथा सांस्कृतिक दिवस र तिनका विक्रम सम्वत् मितिहरूमध्ये कुन **तीन** जोडीहरू पूर्णतः सही छन्?',
    options: [
      {
        key: 'A',
        text: '**Poush 27**: **Prithvi Jayanti & National Unity Day** (birth anniversary of unifier King Prithvi Narayan Shah in 1779 BS)',
        textNe: '**पुस २७**: **पृथ्वी जयन्ती तथा राष्ट्रिय एकता दिवस** (वि.सं. १७७९ मा राष्ट्रनिर्माता पृथ्वीनारायण शाहको जन्मदिन)',
      },
      {
        key: 'B',
        text: '**Asar 15**: Celebrated nationwide as the **Monsoon Rice-Transplanting Festival & Dahi–Chiura Day** (since BS 2061 institutionalization)',
        textNe: '**असार १५**: देशभर **दही–चिउरा खाने तथा रोपाइँ (धान दिवस)** का रूपमा मनाइने पर्व',
      },
      {
        key: 'C',
        text: '**Shrawan 15**: Widely observed across Nepali households as **Kheer (Rice Pudding) Day** during peak monsoon agrarian nutrition traditions',
        textNe: '**साउन १५**: नेपाली समाजमा वर्षायामको कृषि र पोषण परम्पराअनुरूप **खिर खाने दिन** का रूपमा मनाइने सांस्कृतिक दिवस',
      },
      {
        key: 'D',
        text: '**Falgun 7**: Observed as Nepal’s **Republic Day (गणतन्त्र दिवस)** marking the 2065 BS Constituent Assembly proclamation',
        textNe: '**फागुन ७**: वि.सं. २०६५ को पहिलो संविधानसभाबाट गणतन्त्र घोषणा भएको **गणतन्त्र दिवस**',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Poush 27 is Prithvi Jayanti / National Unity Day, Asar 15 is Nepal’s monsoon transplanting & Dahi–Chiura festival, and Shrawan 15 is Kheer Day. Statement D confuses Democracy Day (Falgun 7, celebrating 2007 BS overthrow of Rana rule) with **Republic Day (Jestha 15)**.',
    explanationNe:
      'पुस २७ (पृथ्वी जयन्ती), असार १५ (रोपाइँ र दही–चिउरा) र साउन १५ (खिर खाने दिन) सही हुन्; फागुन ७ **प्रजातन्त्र दिवस** हो (गणतन्त्र दिवस जेठ १५ मा पर्दछ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Government of Nepal Official Calendar / Ministry of Culture',
    sourcePath: '/materials/current-affairs-2082-psc.pdf',
  },
];

export const EXTRA_BATCH23_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-394',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Core IP Architecture & Routing Scaling',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-RTR',
    topic: 'Identifier–Locator Split — LISP (RFC 9300 / 9301)',
    subtopicId: 'NET-RTR-09',
    subtopic: 'EID vs RLOC Namespace Decoupling, ITR/ETR Map-and-Encap & DFZ Routing Table Scaling',
    question:
      'Standardized by IETF (RFC 9300/9301) to solve BGP Default-Free Zone (DFZ) table bloat and support seamless multi-homing/VM mobility without renumbering, what core architectural split does **LISP (Locator/ID Separation Protocol)** introduce?',
    questionNe:
      'अन्तर्राष्ट्रिय BGP राउटिङ तालिका (DFZ) को अनावश्यक वृद्धि रोक्न तथा IP ठेगाना नबदली मल्टिहोमिङ र गतिशीलता (Mobility) दिन **LISP (Locator/ID Separation Protocol)** ले कुन दुई नामस्थान (Namespace) अलग गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'It replaces Ethernet MAC frames with Token Ring tokens inside core fiber trunks',
        textNe: 'यसले फाइबर ट्रङ्कमा इथरनेट MAC लाई टोकन रिङले विस्थापित गर्छ',
      },
      {
        key: 'B',
        text: 'It splits IP semantics into **EIDs (Endpoint Identifiers)**—stable topological/identity addresses assigned to hosts/VMs—and **RLOCs (Routing Locators)**—globally routable edge router addresses—using **ITR/ETR** UDP-encapsulation and a **Map-Server/Map-Resolver** control plane',
        textNe: 'यसले होस्ट पहिचानका लागि स्थिर **EID (Endpoint Identifier)** र राउटिङ स्थानका लागि **RLOC (Routing Locator)** अलग्याई **ITR/ETR** बीच UDP टनेल र **Map-Server/Map-Resolver** मार्फत मार्ग पत्ता लगाउँछ',
      },
      {
        key: 'C',
        text: 'It eliminates IPv4 NAT by encrypting all DNS AAAA queries inside ARP replies',
        textNe: 'यसले ARP भित्र DNS प्रश्न इन्क्रिप्ट गरी IPv4 NAT हटाउँछ',
      },
      {
        key: 'D',
        text: 'It is strictly a Layer-1 optical wavelength-division multiplexing framing standard',
        textNe: 'यो पूर्णतः Layer-1 अप्टिकल WDM फ्रेमिङ मानक हो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Classical IP addresses overload *who you are* and *where you attach*. LISP decouples **EID** (host identity, kept inside sites/VMs) from **RLOC** (provider-aggregatable border router address). Ingress Tunnel Routers (ITRs) query the Mapping System (`Map-Request`/`Map-Reply`) and encapsulate EID packets in outer RLOC UDP headers (port 4341) toward Egress Tunnel Routers (ETRs).',
    explanationNe:
      'परम्परागत IP ले "को हो" र "कहाँ छ" दुवै काम गर्दा ग्लोबल BGP तालिका फुल्छ। LISP ले पहिचान (**EID**) र नेटवर्क स्थान (**RLOC**) छुट्याएर ITR–ETR बीच UDP 4341 टनेलिङ र Map-Server प्रणाली चलाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 9300 / RFC 9301 — LISP',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-395',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Carrier Ethernet & MPLS VPNs',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-MPLS',
    topic: 'Carrier L2VPN — VPLS (Virtual Private LAN Service)',
    subtopicId: 'NET-MPLS-04',
    subtopic: 'Full-Mesh Pseudowires, Split-Horizon Loop Prevention & LDP (RFC 4762) vs BGP Auto-Discovery (RFC 4761)',
    question:
      'When deploying a multipoint Layer-2 **VPLS (Virtual Private LAN Service)** over an MPLS carrier core to emulate one distributed Ethernet switch across distant branches, how does VPLS prevent broadcast/switching loops without running customer STP across the MPLS core?',
    questionNe:
      'दूर–दराजका शाखाहरूलाई एउटै वितरित इथरनेट स्विचझैँ जोड्न MPLS कोरमा **VPLS (Virtual Private LAN Service)** चलाउँदा कोर नेटवर्कभरि ग्राहकको STP नचलाईकन ब्रोडकास्ट लुप कसरी रोकिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Every PE sets IPv4 TTL = 1 inside customer Ethernet headers before switching',
        textNe: 'प्रत्येक PE ले ग्राहकको इथरनेट फ्रेममा TTL = 1 सेट गरेर पठाउँछ',
      },
      {
        key: 'B',
        text: 'PE routers form a **full mesh of Pseudowires (PWs)** and enforce the **VPLS Split-Horizon rule**: any frame received over one core Pseudowire is **never forwarded onto any other core Pseudowire** (only out local Attachment Circuits)',
        textNe: 'PE राउटरहरूबीच **पूर्ण जालो (Full Mesh Pseudowires)** बनाई **स्प्लिट–होराइजन (Split-Horizon)** नियम लागू गरिन्छ—अर्थात् एउटा कोर स्यूडोवायरबाट आएको फ्रेम **अर्को कोर स्यूडोवायरतर्फ कहिल्यै पठाइँदैन** (केवल स्थानीय AC पोर्टमा मात्र जान्छ)',
      },
      {
        key: 'C',
        text: 'All remote PE routers share identical MAC addresses inside an OSPF Area 0 LSDB',
        textNe: 'सबै PE राउटरले एउटै MAC ठेगाना OSPF Area 0 मा साझा गर्छन्',
      },
      {
        key: 'D',
        text: 'VPLS operates strictly point-to-point between two customer sites like E-Line VPWS',
        textNe: 'VPLS केवल दुई बिन्दु जोड्ने पोइन्ट–टु–पोइन्ट E-Line सेवा मात्र हो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Whether signaled via LDP (RFC 4762) or MP-BGP auto-discovery/signaling (RFC 4761), VPLS connects all PEs in a single logical hub-less pseudowire full mesh. Combined with MAC address learning and flooding on Attachment Circuits, the mandatory split-horizon rule (never re-inject core-received frames back into core PWs) guarantees loop-free MPLS transport.',
    explanationNe:
      'VPLS मा PE राउटरहरूबीच फुल–मेश स्यूडोवायर जोडिन्छ र **Split-Horizon नियम** (एउटा PW बाट आएको ट्राफिक अर्को PW मा नपठाउने) द्वारा MPLS कोरमा STP नचलाई लुप पूर्णतः रोकिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 4761 (BGP VPLS) & RFC 4762 (LDP VPLS)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-396',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: SDN & Carrier Traffic Engineering',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-SDN',
    topic: 'Centralized Path Computation — PCEP (RFC 5440 & Stateful PCE)',
    subtopicId: 'NET-SDN-04',
    subtopic: 'PCC–PCE TCP 4189 Session, PCReq/PCRep & Stateful PCE LSP Initiation/Update (PCInitiate/PCUpd)',
    question:
      'Used heavily in modern SDN transport controllers to compute globally optimal Segment Routing (SR-MPLS) or RSVP-TE paths across multiple IGP domains, how does **PCEP (Path Computation Element Communication Protocol)** operate between a headend router (**PCC**) and central controller (**PCE**)?',
    questionNe:
      'आधुनिक SDN ट्रान्सपोर्ट कन्ट्रोलरमा बहु–डोमेन Segment Routing वा TE मार्गहरूको केन्द्रीय गणना गर्न हेडएन्ड राउटर (**PCC**) र नियन्त्रक (**PCE**) बीच **PCEP** ले कसरी कार्य गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Over connectionless ICMP echo packets carrying raw RIPv2 vectors',
        textNe: 'ICMP इको प्याकेटमा RIPv2 भेक्टर पठाएर',
      },
      {
        key: 'B',
        text: 'Over reliable **TCP port 4189**: stateless PCE answers `PCReq`/`PCRep` constraint queries, while **Active Stateful PCE** (RFC 8231/8281) tracks real-time LSP state (`PCRpt`) and delegates/pushes global re-optimization directly via **`PCUpd`** and **`PCInitiate`** messages',
        textNe: 'विश्वसनीय **TCP पोर्ट ४१८९** मार्फत: स्टेटलेस PCE ले `PCReq`/`PCRep` अनुरोध–उत्तर दिन्छ भने **Active Stateful PCE** ले `PCRpt` बाट टनेल स्थिति बुझी **`PCUpd`** र **`PCInitiate`** सन्देशद्वारा मार्ग अद्यावधिक वा सिर्जना गर्छ',
      },
      {
        key: 'C',
        text: 'PCEP broadcasts ARP requests across Layer-2 Ethernet trunks every 100 ms',
        textNe: 'PCEP ले प्रत्येक १०० ms मा Layer-2 ARP ब्रोडकास्ट पठाउँछ',
      },
      {
        key: 'D',
        text: 'PCEP forwards every user HTTP packet synchronously through the central PCE server CPU',
        textNe: 'प्रयोगकर्ताका हरेक डेटा प्याकेट PCE सर्भर CPU भएरै पठाइन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'PCEP (TCP 4189) cleanly separates heavy multi-domain / global-concurrent path computation onto a centralized PCE while routers stay PCCs forwarding packets in hardware. Active Stateful PCE extensions allow routers to delegate LSP control (`PCRpt`) so controllers dynamically rebalance bandwidth (`PCUpd`) or instantiate SR policies (`PCInitiate`).',
    explanationNe:
      'PCEP (TCP 4189) मा राउटर (PCC) र केन्द्रीय कन्ट्रोलर (PCE) बीच `PCReq`/`PCRep`, `PCRpt`, `PCUpd` र `PCInitiate` सन्देश आदानप्रदान भई नेटवर्क–व्यापी अनुकूलित मार्ग निर्माण गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 5440 / RFC 8231 (Stateful PCE)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-397',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Carrier SLA Assurance & Telemetry',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NET-OAM',
    topic: 'Active IP Performance Monitoring — TWAMP (RFC 5357)',
    subtopicId: 'NET-OAM-02',
    subtopic: 'TWAMP-Control (TCP 862) + TWAMP-Test UDP Timestamps Measuring Directional Delay, Jitter & Loss',
    question:
      'Unlike basic ICMP `ping` (which cannot distinguish forward vs reverse asymmetric congestion and often gets deprioritized/rate-limited by router CPUs), why do mobile backhaul carriers deploy **TWAMP (Two-Way Active Measurement Protocol, RFC 5357)**?',
    questionNe:
      'साधारण ICMP `ping` ले जाने र फर्कने मार्गको असमान विलम्ब छुट्याउन नसक्ने र राउटर CPU मा न्यून प्राथमिकता पाउने हुँदा टेलिकम ब्याकहल नेटवर्कमा SLA नाप्न **TWAMP (RFC 5357)** किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'TWAMP transmits test probes exclusively over Layer-2 Spanning Tree BPDUs',
        textNe: 'TWAMP ले केवल STP BPDU फ्रेममा परीक्षण सन्देश पठाउँछ',
      },
      {
        key: 'B',
        text: 'Separating **TWAMP-Control (TCP 862)** session setup from hardware-timestamped **TWAMP-Test UDP** probes echoed by a Session-Reflector enables **sub-millisecond measurement of one-way forward/reverse latency, IPDV jitter, and packet loss** (often with DSCP QoS classes)',
        textNe: '**TWAMP-Control (TCP 862)** बाट सत्र व्यवस्थापन र हार्डवेयर टाइमस्ट्याम्पसहित **TWAMP-Test UDP** प्रोबद्वारा रिफ्लेक्टरबाट **जाने र आउने अलग–अलग एकतर्फी डिले (One-Way Delay), जिटर र प्याकेट लस** सूक्ष्म रूपमा नाप्न सकिने हुनाले',
      },
      {
        key: 'C',
        text: 'TWAMP encrypts customer HTTP traffic replacing TLS 1.3 altogether',
        textNe: 'TWAMP ले TLS 1.3 को सट्टा ग्राहकको HTTP ट्राफिक इन्क्रिप्ट गर्छ',
      },
      {
        key: 'D',
        text: 'TWAMP works only when routers share no IP connectivity and no NTP/PTP sync',
        textNe: 'TWAMP बिना IP जडान र समय सिङ्क नै चल्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Standardized in RFC 5357 (building on OWAMP), TWAMP uses TCP 862 for authenticated negotiation (TWAMP-Control) and fast UDP test packets carrying sender (`T1`), reflector receive (`T2`), reflector transmit (`T3`), and sender receive (`T4`) timestamps—allowing exact subtraction of reflector processing time (`T3 - T2`) and directional asymmetric SLA analytics.',
    explanationNe:
      'TWAMP मा TCP 862 नियन्त्रण र UDP परीक्षण प्याकेटका ४ टाइमस्ट्याम्प (`T1..T4`) मार्फत रिफ्लेक्टर प्रोसेसिङ समय घटाएर प्रत्येक QoS वर्गको एकतर्फी तथा दुईतर्फी डिले, जिटर र लस यथार्थ रूपमा मापन गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 5357 — Two-Way Active Measurement Protocol (TWAMP)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-398',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Enterprise & Carrier Network Access Security',
    subject: 'Information Security & Cyber Law',
    topicId: 'SEC-NET',
    topic: 'Certificate-Based Network Admission — EAP-TLS (RFC 5216)',
    subtopicId: 'SEC-NET-08',
    subtopic: 'Mutual X.509 Authentication Between Supplicant & RADIUS/AAA Over IEEE 802.1X Without Shared Passwords',
    question:
      'Among extensible authentication methods transported over **IEEE 802.1X (EAPOL)** and RADIUS/Diameter to an enterprise Wi-Fi or wired switch port, why is **EAP-TLS (RFC 5216)** regarded as the gold standard against rogue access points and credential phishing?',
    questionNe:
      'IEEE 802.1X नेटवर्क प्रवेश नियन्त्रणमा प्रयोग हुने विभिन्न EAP विधिहरूमध्ये **EAP-TLS (RFC 5216)** लाई नक्कली एक्सेस पोइन्ट र पासवर्ड चोरीविरुद्ध सबैभन्दा सुरक्षित मानक किन मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'It sends plaintext passwords inside Wi-Fi beacon frames for rapid roaming',
        textNe: 'यसले तीव्र रोमिङका लागि पासवर्डलाई प्लेनटेक्स्टमै पठाउँछ',
      },
      {
        key: 'B',
        text: 'Both the **RADIUS/AAA authentication server AND the client Supplicant** authenticate each other using cryptographic **X.509 client & server certificates** inside a TLS handshake—eliminating phishable user passwords and blocking rogue servers cleanly',
        textNe: 'यसमा TLS ह्यान्डशेकभित्र **RADIUS/AAA सर्भर र ग्राहक डिभाइस (Supplicant) दुवैले X.509 डिजिटल प्रमाणपत्र** मार्फत पारस्परिक प्रमाणीकरण (Mutual Auth) गर्ने भएकाले पासवर्ड फिसिङ वा नक्कली AP बाट पूर्ण सुरक्षा मिल्दछ',
      },
      {
        key: 'C',
        text: 'It relies purely on unencrypted static WEP keys shared globally on one SSID',
        textNe: 'यो एउटै स्थिर WEP साँचोमा आधारित हुन्छ',
      },
      {
        key: 'D',
        text: 'Only the server holds a certificate while clients log in with 4-digit PINs over HTTP',
        textNe: 'यसमा सर्भरसँग मात्र प्रमाणपत्र हुन्छ र ग्राहकले HTTP बाट ४–अङ्कको PIN हाल्छन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Unlike PEAP-MSCHAPv2 or EAP-TTLS where only the server uses a certificate and users authenticate inside the tunnel with passwords (vulnerable if users click past invalid CA warnings), **EAP-TLS** enforces **mutual PKI certificate authentication**, resisting offline cracking, evil-twin APs, and credential phishing.',
    explanationNe:
      'EAP-TLS ले सर्भर र क्लाइन्ट दुवैतर्फ X.509 प्रमाणपत्रद्वारा पारस्परिक TLS प्रमाणीकरण अनिवार्य गर्ने हुँदा पासवर्डमा आधारित फिसिङ र रोग–एक्सेस पोइन्ट आक्रमणहरू रोकिन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IETF RFC 5216 / RFC 9190 (EAP-TLS 1.3)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-399',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: IoT & Short-Range Wireless Systems',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-IOT',
    topic: 'Low-Power Personal Area Mesh — IEEE 802.15.4 & Zigbee',
    subtopicId: 'TEL-IOT-01',
    subtopic: 'IEEE 802.15.4 PHY/MAC (2.4 GHz 250 kbps, O-QPSK, CSMA/CA) & Zigbee Coordinator/Router/End-Device Mesh',
    question:
      'Targeting ultra-low-power sensor networks and smart-home automation rather than high-speed broadband, which physical/MAC and network-topology characteristics define **IEEE 802.15.4** and **Zigbee**?',
    questionNe:
      'उच्च गतिको डेटाभन्दा न्यून ऊर्जा खपत हुने सेन्सर र स्मार्ट–अटोमेसन सञ्जालका लागि निर्मित **IEEE 802.15.4** र **Zigbee** का प्रमुख PHY/MAC र मेस टोपोलोजी विशेषता कुन हुन्?',
    options: [
      {
        key: 'A',
        text: '20 MHz–160 MHz OFDMA channels delivering 1 Gbps over 5 GHz using only star topology',
        textNe: '५ GHz मा १६० MHz च्यानल प्रयोग गरी १ Gbps गति दिने स्टार–मात्र नेटवर्क',
      },
      {
        key: 'B',
        text: 'Built atop **IEEE 802.15.4** PHY/MAC (**250 kbps** O-QPSK/DSSS at 2.4 GHz across 16 channels, unslotted/slotted CSMA-CA, **127-byte MTU**), Zigbee adds self-healing **mesh routing** across a **PAN Coordinator**, Full-Function **Routers**, and battery-sleeping **End Devices**',
        textNe: '**IEEE 802.15.4** (२.४ GHz मा **२५० kbps** O-QPSK/DSSS, CSMA-CA र **१२७–बाइट MTU**) माथि निर्मित Zigbee ले **PAN Coordinator**, **Router** र ब्याट्री–बचत गर्ने **End Device** मार्फत स्वतः मर्मत हुने **मेस (Mesh)** सञ्जाल प्रदान गर्छ',
      },
      {
        key: 'C',
        text: 'Operates strictly at 15 km–40 km range using licensed 700 MHz LTE base stations',
        textNe: 'लाइसेन्सप्राप्त ७०० MHz LTE टावरबाट ४० किमी सम्म चल्ने प्रणाली',
      },
      {
        key: 'D',
        text: 'Uses full TCP/IP HTTP/2 headers unmodified without any header compression or frame limits',
        textNe: 'कुनै फ्रेम सीमा बिना सिधै पूर्ण HTTP/2 चलाउने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'IEEE 802.15.4 defines the ultra-light PHY/MAC (250 kbps at 2.4 GHz, max PSDU 127 bytes, FFD vs RFD nodes, optional beacon-enabled GTS). Zigbee builds NWK/APL layers above it for multi-hop AODV-like mesh forwarding with 128-bit AES security.',
    explanationNe:
      'IEEE 802.15.4 ले २.४ GHz मा २५० kbps, १२७–बाइट फ्रेम र CSMA-CA दिन्छ भने यसमाथि Zigbee ले Coordinator, Router र End Device मार्फत आत्म–मर्मतशील मेस नेटवर्क निर्माण गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IEEE 802.15.4 / Zigbee Alliance Specification',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-400',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: LPWAN & Massive Machine-Type Communications',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-IOT',
    topic: 'Unlicensed LPWAN — LoRaWAN Classes (A, B, C) & ADR',
    subtopicId: 'TEL-IOT-02',
    subtopic: 'Chirp Spread Spectrum, Star-of-Stars Gateways & Downlink Receive Windows (Class A vs B vs C)',
    question:
      'In a **LoRaWAN** wide-area IoT deployment using unlicensed sub-GHz Chirp Spread Spectrum (e.g., 868/915 MHz), how do **Device Classes A, B, and C** trade off **battery lifetime** against **downlink command latency**?',
    questionNe:
      'लामो दूरीको कम–ऊर्जा IoT नेटवर्क **LoRaWAN** मा डिभाइस वर्ग **Class A, Class B र Class C** ले **ब्याट्री आयु** र **डाउनलिङ्क विलम्ब (Latency)** बीच कसरी सन्तुलन मिलाउँछन्?',
    options: [
      {
        key: 'A',
        text: '**Class A** offers the lowest power (opens two brief **RX1/RX2** receive windows *only* after each uplink TX); **Class B** adds periodic GPS-beacon-synchronized **ping slots** for scheduled downlinks; **Class C** keeps the receiver **continuously open** (except when transmitting) for near-zero downlink latency on mains-powered nodes',
        textNe: '**Class A** ले सबैभन्दा कम ऊर्जा खान्छ (अपलिङ्क पठाएपछि मात्र दुई छोटा **RX1/RX2** झ्याल खोल्छ); **Class B** ले बीकन–सिङ्क गरिएका नियमित **पिङ स्लट** थप्छ; **Class C** ले (प्रसारण बाहेक) रिसीभर **निरन्तर खुला** राखी तत्काल डाउनलिङ्क दिन्छ',
      },
      {
        key: 'B',
        text: 'Class C runs on coin cells for 15 years while Class A keeps its radio 100% on continuously',
        textNe: 'Class C ले कोइन सेलमा १५ वर्ष काम गर्छ र Class A सधैँ खुला रहन्छ',
      },
      {
        key: 'C',
        text: 'LoRaWAN requires every node to route neighbors’ packets in a 10-hop IPv6 mesh',
        textNe: 'LoRaWAN मा प्रत्येक सेन्सरले १०–हप मेस राउटिङ गर्नुपर्छ',
      },
      {
        key: 'D',
        text: 'Adaptive Data Rate (ADR) maximizes Spreading Factor SF12 even for sensors sitting 50 meters from the gateway',
        textNe: 'ADR ले नजिकका सेन्सरमा पनि सदैव SF12 प्रयोग गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'LoRaWAN uses a star-of-stars topology via transparent gateways to a central Network Server. Mandatory **Class A** maximizes multi-year battery life via uplink-triggered RX1/RX2 windows; **Class B** schedules periodic downlink ping slots via gateway beacons; **Class C** sacrifices battery (mains-powered actuators/meters) for immediate downlink reachability, while **ADR** lowers SF (`SF12→SF7`) for nearby high-SNR devices to save airtime and power.',
    explanationNe:
      'LoRaWAN को Class A मा अपलिङ्कपछि मात्र छोटो RX झ्याल खुल्दा वर्षौँ ब्याट्री टिक्छ; Class B मा निर्धारित समय–स्लट र Class C मा निरन्तर रिसीभर खुला रही तत्काल नियन्त्रण सन्देश प्राप्त हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'LoRa Alliance — LoRaWAN L2 Specification',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-401',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Cellular IoT & IPv6 Adaptation',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'TEL-IOT',
    topic: 'Licensed Cellular LPWAN (NB-IoT) & 6LoWPAN Adaptation',
    subtopicId: 'TEL-IOT-03',
    subtopic: 'NB-IoT 180 kHz PRB + 164 dB MCL (PSM/eDRX) & 6LoWPAN IPv6/UDP Compression + L2 Fragmentation',
    question:
      'How does **3GPP NB-IoT** achieve deep indoor penetration on licensed telecom spectrum, and what exact problem does the IETF **6LoWPAN** adaptation layer solve for constrained sensor radios?',
    questionNe:
      'लाइसेन्सप्राप्त टेलिकम स्पेक्ट्रममा **NB-IoT** ले गहिरो भित्री कभरेज र लामो ब्याट्री कसरी दिन्छ, तथा **6LoWPAN** तहले सानो फ्रेम आकार भएका IoT रेडियोमा कुन समस्या समाधान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'NB-IoT needs 20 MHz dedicated 5G mmWave carriers while 6LoWPAN increases IPv6 packet size to 65 KB',
        textNe: 'NB-IoT लाई २० MHz mmWave र 6LoWPAN ले ६५ KB हेडर आवश्यक पार्छ',
      },
      {
        key: 'B',
        text: '**NB-IoT** fits inside a **180 kHz** LTE PRB (in-band, guard-band, or standalone GSM refarm), achieving **~164 dB Maximum Coupling Loss (+20 dB)** via narrowband PSD & repetition plus **PSM/eDRX** sleep; **6LoWPAN** (RFC 4944/6282) bridges standard **IPv6 (1280-byte min MTU)** onto **127-byte IEEE 802.15.4 frames** via header compression (`IPHC`) and link-layer fragmentation',
        textNe: '**NB-IoT** एउटै **१८० kHz** LTE PRB मा अटी दोहोर्‍याइ र साँघुरो ब्यान्डमार्फत **~१६४ dB** गहिरो कभरेज तथा **PSM/eDRX** निद्रा दिन्छ; **6LoWPAN** ले १२८०–बाइट न्यूनतम MTU भएको **IPv6** लाई १२७–बाइटको **IEEE 802.15.4** फ्रेममा पठाउन हेडर कम्प्रेसन (`IPHC`) र फ्रेग्मेन्टेसन गर्दछ',
      },
      {
        key: 'C',
        text: 'Both NB-IoT and 6LoWPAN abandon IP addressing permanently in favor of 16-bit DECnet addresses',
        textNe: 'दुवैले IP ठेगाना त्यागेर १६–बिट DECnet चलाउँछन्',
      },
      {
        key: 'D',
        text: '6LoWPAN is an optical WDM standard for submarine transatlantic repeaters',
        textNe: '6LoWPAN समुद्रमुनिको अप्टिकल फाइबर रिपिटर मानक हो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'NB-IoT (3GPP Release 13+) slots into just one 180 kHz resource block (standalone, LTE guard-band, or in-band) gaining +20 dB link budget (164 dB MCL) for basements/utility meters alongside Power Saving Mode (PSM) and eDRX. Separately, 6LoWPAN fits 40-byte IPv6 + 8-byte UDP headers and 1280-byte IPv6 MTU into 127-byte 802.15.4 MAC frames via `IPHC` compression and L2 fragmentation.',
    explanationNe:
      'NB-IoT ले १८० kHz साँघुरो च्यानल, पुनरावृत्ति र PSM/eDRX बाट उच्च कभरेज (+२० dB) तथा वर्षौँ ब्याट्री दिन्छ; 6LoWPAN ले हेडर कम्प्रेसन र फ्रेग्मेन्टेसनद्वारा IPv6 प्याकेटलाई सानो 802.15.4 फ्रेममा अटाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 36.211 (NB-IoT) / IETF RFC 6282 (6LoWPAN)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-402',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Advanced Data Structures & Algorithms',
    subject: 'Data Structures & Algorithms',
    topicId: 'DSA-ADV',
    topic: 'Dynamic Trees, Offline Range Queries & Spatial Search (Multi-Select)',
    subtopicId: 'DSA-ADV-06',
    subtopic: 'Link-Cut Trees (Splay-Based Amortized O(log n)), Mo’s Algorithm (O((N+Q)√N)) & K-d Tree Pruning',
    question:
      '**[Multi-Select]** Which **THREE** complexity and structural characterizations of **Link-Cut Trees**, **Mo’s Algorithm**, and **$k$-d Trees** are technically true?',
    questionNe:
      '**[बहु–छनोट]** उन्नत डेटा संरचनाहरू **Link-Cut Tree**, **Mo’s Algorithm** र **$k$-d Tree** सम्बन्धी निम्नमध्ये कुन **तीन** कथनहरू प्राविधिक रूपमा सही छन्?',
    options: [
      {
        key: 'A',
        text: 'Sleator and Tarjan’s **Link-Cut Tree** represents a dynamic forest decomposed into preferred paths stored as **Splay trees**, supporting dynamic edge `link`, `cut`, `evert` (re-rooting), and root-to-node path aggregates in **$O(\\log n)$ amortized time**',
        textNe: 'स्लिएटर र टार्जनको **Link-Cut Tree** ले गतिशील जङ्गल (Dynamic Forest) का पथहरूलाई **Splay Tree** मा राखी `link`, `cut` र पथ गणना **$O(\\log n)$ एमोरटाइज्ड** समयमा गर्दछ',
      },
      {
        key: 'B',
        text: '**Mo’s Algorithm** answers $Q$ **offline** array range queries (`[L, R]`) without updates by sorting queries into blocks of size $\\lfloor L / \\sqrt{N} \\rfloor$ (breaking ties by $R$), bounding pointer increments/decrements to **$O((N + Q)\\sqrt{N})$** when single-element transitions take $O(1)$',
        textNe: '**Mo’s Algorithm** ले $Q$ वटा **अफलाइन** रेन्ज प्रश्नहरूलाई $\\sqrt{N}$ साइजको ब्लकअनुसार क्रमबद्ध गरी एक–एक तत्व सार्दै **$O((N + Q)\\sqrt{N})$** समयमा हल गर्छ',
      },
      {
        key: 'C',
        text: 'A **$k$-d Tree** partitions $k$-dimensional Euclidean space via alternating axis-aligned hyperplanes ($O(n \\log n)$ static build), accelerating **nearest-neighbor** and **orthogonal range queries** via bounding-box distance pruning (though degrading toward linear scan when dimension $k$ becomes very large)',
        textNe: '**$k$-d Tree** ले $k$–आयामिक स्थानलाई क्रमिक अक्ष–समान्तर हाइपरप्लेनद्वारा विभाजन गरी बक्स–दूरी छँटनीबाट **Nearest-Neighbor** खोज छिटो बनाउँछ (यद्यपि उच्च आयाम $k$ मा दक्षता घट्छ)',
      },
      {
        key: 'D',
        text: 'Mo’s Algorithm requires dynamic arbitrary pointer updates inside real-time online streams where query `[L_i, R_i]` depends interactively on the output of `[L_{i-1}, R_{i-1}]`',
        textNe: 'Mo’s Algorithm ले अघिल्लो प्रश्नको उत्तरमा निर्भर रहने कडा अनलाइन प्रश्नहरू मात्र समाधान गर्न सक्छ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Link-Cut Trees (Splay-backed dynamic trees) run in amortized $O(\\log n)$; Mo’s offline square-root decomposition achieves $O((N+Q)\\sqrt{N})$ (cannot serve interactive/encrypted online queries); $k$-d trees partition $k$-D space cleanly for low dimensions before the curse of dimensionality sets in. Thus A, B, and C are correct and D is false.',
    explanationNe:
      'A (Splay–आधारित Link-Cut Tree $O(\\log n)$), B (अफलाइन $\\sqrt{N}$ ब्लक Mo’s Algorithm) र C ($k$-d Tree को हाइपरप्लेन विभाजन र उच्च आयाम सीमा) सही छन्; D गलत छ किनकि Mo’s मूलतः अफलाइन विधि हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Sleator & Tarjan (1983) / Bentley (1975) / Competitive DSA',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-403',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Operating Systems & Parallel Runtimes',
    subject: 'Operating Systems & Concurrency',
    topicId: 'OS-CON',
    topic: 'Parallel Task Scheduling — Chase–Lev Work-Stealing Deques',
    subtopicId: 'OS-CON-07',
    subtopic: 'Owner LIFO Bottom Push/Pop (Cache Locality) vs Idle-Worker FIFO Top Steal (Reduced Contention)',
    question:
      'Powering parallel runtimes such as Go’s goroutine scheduler, Java ForkJoinPool, Tokio (Rust), and Cilk, how does a **Chase–Lev work-stealing deque** balance **CPU cache locality** against **inter-core lock contention**?',
    questionNe:
      'Go, Java ForkJoinPool, Tokio र Cilk जस्ता समानान्तर रनटाइमहरूमा प्रयुक्त **वर्क–स्टिलिङ डेक (Work-Stealing Deque)** ले **CPU क्यास लोकालिटी** र **थ्रेड कन्टेन्सन** बीच सन्तुलन कसरी मिलाउँछ?',
    options: [
      {
        key: 'A',
        text: 'All worker threads push and pop from the single global FIFO queue protected by one coarse spinlock',
        textNe: 'सबै थ्रेडहरूले एउटै ग्लोबल FIFO क्युमा एउटै स्पिनलक प्रयोग गरेर काम गर्छन्',
      },
      {
        key: 'B',
        text: 'Each worker thread maintains a local double-ended queue: the **owner pushes and pops LIFO from the bottom** (preserving hot L1/L2 cache lines & requiring atomic CAS only on the last item), while **idle thieves steal FIFO from the top** (grabbing older/coarser subtrees with minimal cache & CAS interference)',
        textNe: 'प्रत्येक वर्करको स्थानीय डेक हुन्छ: **मालिक थ्रेडले तलबाट LIFO** तरिकाले राख्ने/झिक्ने गर्दा क्यास हिट उच्च रहन्छ (अन्तिम तत्व बाहेक लक–रहित), र खाली भएका **चोर (Idle) थ्रेडले माथिबाट FIFO** तरिकाले पुराना/ठूला कार्य चोरेर कन्टेन्सन घटाउँछन्',
      },
      {
        key: 'C',
        text: 'Thieves steal LIFO from the bottom so two cores always fight over the freshest warm task',
        textNe: 'चोर थ्रेडले तलबाटै LIFO चोर्दा दुई कोर सधैँ एउटै ताजा काममा जुध्दछन्',
      },
      {
        key: 'D',
        text: 'Idle cores remain halted until the operating system reboots the NUMA node',
        textNe: 'खाली कोरहरू अर्को रिबुट नहुन्जेल सुतेरै बस्दछन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In divide-and-conquer fork–join trees, pushing/popping LIFO at the local bottom mirrors sequential DFS—keeping newly spawned child frames hot in L1/L2 cache with zero synchronization in the common case. Stealing FIFO from the opposite top steals the largest remaining coarse subtrees once per steal, minimizing steal frequency and cache-line bouncing.',
    explanationNe:
      'स्थानीय वर्करले डेकको तल्लो छेउमा LIFO चल्दा ताजा कार्य L1/L2 क्यासमै रहन्छ र कन्टेन्सन कम हुन्छ; अर्कोतर्फ खाली थ्रेडले माथिल्लो छेउबाट FIFO चोर्दा ठूला सब–ट्री हात पारेर थ्रेड–झगडा न्यूनतम गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Chase & Lev (2005) — Dynamic Circular Work-Stealing Deque',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-404',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Algorithms & Memory-Hierarchy Engineering',
    subject: 'Data Structures & Algorithms',
    topicId: 'DSA-MEM',
    topic: 'Memory-Hierarchy Optimization — Cache-Oblivious Algorithms',
    subtopicId: 'DSA-MEM-01',
    subtopic: 'Parameter-Free Divide-and-Conquer Achieving Optimal O(N³ / (B√M)) Transfers Across All Cache Levels',
    question:
      'What defines a **Cache-Oblivious Algorithm** (introduced by Frigo, Leiserson, Prokop & Ramachandran) compared with traditional loop-tiled **cache-aware** matrix multiplication?',
    questionNe:
      'परम्परागत लुप–टाइल्ड **Cache-Aware** एल्गोरिदमको तुलनामा **Cache-Oblivious एल्गोरिदम** को मुख्य विशेषता र फाइदा के हो?',
    options: [
      {
        key: 'A',
        text: 'It intentionally disables L1, L2, and L3 hardware caches so every access reads DRAM directly',
        textNe: 'यसले L1/L2/L3 क्यास बन्द गरी सिधै DRAM पढ्छ',
      },
      {
        key: 'B',
        text: 'Its code contains **no hardware cache-size ($M$) or cache-line-size ($B$) parameters**—instead using recursive divide-and-conquer (plus Z-order/van Emde Boas memory layouts) so subproblems naturally fit inside **every cache level simultaneously**, hitting optimal $O(N^3 / (B\\sqrt{M}))$ I/O complexity automatically',
        textNe: 'यसको कोडमा **क्यास साइज ($M$) वा ब्लक साइज ($B$) को मान हार्डकोड नगरी** पुनरावर्ती (Recursive Divide-and-Conquer / Z-order) संरचनाबाटै सब–समस्याहरू **L1, L2, L3 र RAM सबै तहमा एकैपटक स्वतः अटाएर** इष्टतम I/O जटिलता हासिल हुन्छ',
      },
      {
        key: 'C',
        text: 'It runs only on GPUs lacking any shared memory hierarchy',
        textNe: 'यो केवल सेयर मेमोरी नभएका GPU मा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'It degrades cache miss rate quadratically to $O(N^4)$ on multi-level caches',
        textNe: 'बहु–तह क्यासमा यसको मिस दर $O(N^4)$ सम्म बिग्रन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'By recursing down until a subproblem’s footprint shrinks below $M$ (at whatever unknown size each L1/L2/L3/page tier happens to have!) under an Ideal-Cache model, cache-oblivious algorithms (recursive matrix multiply, funnelsort, Z-order Morton layouts) are simultaneously I/O-optimal across *all* levels of an arbitrary memory hierarchy without retuning constants per CPU.',
    explanationNe:
      'हार्डवेयरको ठ्याक्कै $M$ र $B$ थाहा नपाइकनै पुनरावर्ती विभाजनमार्फत प्रत्येक मेमोरी तह (L1, L2, L3, पेज) मा स्वतः इष्टतम क्यास–मिस बाउन्ड प्राप्त गर्नु नै Cache-Oblivious एल्गोरिदमको विशेषता हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Frigo et al. (FOCS 1999) — Cache-Oblivious Algorithms',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-405',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Distributed Databases & Cloud Systems',
    subject: 'Database Management & Distributed Systems',
    topicId: 'DB-DIST',
    topic: 'Globally Distributed Consistency — Spanner TrueTime & External Consistency',
    subtopicId: 'DB-DIST-06',
    subtopic: 'Bounded Physical Time Uncertainty [earliest, latest] + Commit Wait (2ε) for Global Linearizability',
    question:
      'How does Google **Spanner** guarantee **External Consistency (Strict Serializability)** across globally geo-replicated shards without a single global clock bottleneck?',
    questionNe:
      'विश्वव्यापी रूपमा छरिएका डेटाबेस शार्डहरूबीच एउटै केन्द्रीय घडीको अवरोध बिना **External Consistency (Strict Serializability)** सुनिश्चित गर्न Google **Spanner** ले **TrueTime** कसरी प्रयोग गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'By trusting uncalibrated OS `gettimeofday()` timestamps across continents and dropping conflicting writes silently',
        textNe: 'अप्रमाणित OS घडीमा भरोसा गरी द्वन्द्व भएका लेखन खारेज गरेर',
      },
      {
        key: 'B',
        text: 'Each datacenter combines GPS receivers and Rubidium atomic clocks to expose **TrueTime** bounded uncertainty `[earliest, latest]` ($\\pm \\varepsilon \\approx 1\\text{–}7\\text{ ms}$); coordinators execute a **Commit Wait** (delaying release/visibility until `TT.now().earliest > s`) so non-overlapping transactions satisfy real-time timestamp ordering ($t_{\\text{abs}}(T_1) < t_{\\text{abs}}(T_2) \\implies s_1 < s_2$)',
        textNe: 'GPS र आणविक घडीबाट समय अनिश्चितता `[earliest, latest]` ($\\pm \\varepsilon$) पत्ता लगाई ट्रान्जेक्सन कमिट हुँदा **Commit Wait** (`TT.now().earliest > s` नपुगुन्जेल कुर्ने) द्वारा वास्तविक समय र टाइमस्ट्याम्प क्रम सदैव एकरूप राखिन्छ',
      },
      {
        key: 'C',
        text: 'By enforcing Eventual Consistency and forbidding multi-shard 2PC transactions',
        textNe: 'केवल Eventual Consistency अपनाई बहु–शार्ड 2PC रोकेर',
      },
      {
        key: 'D',
        text: 'By running Lamport logical clocks without ever acknowledging real-world wall-clock time',
        textNe: 'भौतिक समय पूरै बेवास्ता गरी ल्याम्पोर्ट लजिकल घडी मात्र चलाएर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Lamport clocks capture causality, not wall-clock order between independent transactions. Spanner equips datacenters with redundant GPS + atomic clocks (`TrueTime` returning `[earliest, latest]`). By picking timestamp `s ≥ TT.now().latest` ("Start" rule) and waiting before committing until `TT.now().earliest > s` ("Commit Wait"), any subsequent transaction `T2` starting in real time after `T1` commits is guaranteed `s2 > s1`, preserving lock-free consistent historical reads everywhere.',
    explanationNe:
      'TrueTime ले `[earliest, latest]` दायरामा वास्तविक समयको त्रुटि सीमा दिन्छ र **Commit Wait** ले ट्रान्जेक्सन कमिट समय `s` बितिसकेको निश्चित गरी विश्वव्यापी रूपमा Lock-Free स्न्यापसट पढाइ र Strict Serializability प्रदान गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Corbett et al. (OSDI 2012) — Spanner: Google’s Globally-Distributed Database',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-406',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Operating Systems & Storage Engineering',
    subject: 'Operating Systems & Concurrency',
    topicId: 'OS-FS',
    topic: 'Storage Architecture — Log-Structured File System (LFS)',
    subtopicId: 'OS-FS-04',
    subtopic: 'Sequential Segment Append, Dynamic Inode Map (imap), Checkpoint Region & Garbage-Collection Cleaner',
    question:
      'Designed by Rosenblum and Ousterhout (1992) to eliminate random small-write disk seeks—and later inspiring modern flash/SSD FTLs and Linux `F2FS`—how does a **Log-Structured File System (LFS)** write data and locate mutable inodes?',
    questionNe:
      'साना अनियमित डिस्क लेखन (Random Seeks) हटाई आधुनिक SSD र `F2FS` को समेत जग बसाएको **Log-Structured File System (LFS)** ले डेटा र बदलिइरहने इनोड (Inode) कसरी भण्डारण र पत्ता लगाउँछ?',
    options: [
      {
        key: 'A',
        text: 'It overwrites fixed-location inode tables and cylinder-group bitmaps in-place on every byte change',
        textNe: 'प्रत्येक सानो परिवर्तनमा एउटै निश्चित स्थानका इनोड र बिटम्याप ओभरराइट गर्छ',
      },
      {
        key: 'B',
        text: 'All dirty data blocks, metadata, and newly updated **inodes** are buffered in RAM and **appended sequentially** as large contiguous **segments**; because inode locations move dynamically in the log, an **`imap` (inode map)** referenced from fixed **Checkpoint Regions** locates each inode, while a background **Segment Cleaner** reclaims stale blocks',
        textNe: 'सबै नयाँ डेटा र अद्यावधिक **इनोडहरू** RAM मा बफर गरी ठूला **क्रमिक सेगमेन्ट (Sequential Segments)** का रूपमा लगको अन्त्यमा लेखिन्छन्; इनोडको स्थान सरिरहने हुँदा स्थिर **Checkpoint Region** मा रहेको **`imap`** ले इनोड पत्ता लगाउँछ र **Cleaner** ले पुराना खण्ड सफा गर्छ',
      },
      {
        key: 'C',
        text: 'It stores files exclusively in contiguous uncompressed sectors via a FAT12 linked list',
        textNe: 'यसले FAT12 लिङ्क्ड लिस्टबाट मात्र फाइल राख्छ',
      },
      {
        key: 'D',
        text: 'It deletes old segments automatically without copying live blocks inside them',
        textNe: 'सक्रिय ब्लक नसारिकनै पुराना सेगमेन्ट मेटाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In LFS, memory caches satisfy reads while disk bandwidth goes to sequential multi-block segment appends (making random small writes fast and crash recovery quick via roll-forward from Checkpoint Regions). Because moving inodes break fixed-offset inode lookup, LFS adds an indirect **`imap`** (cached in RAM, flushed into the log and indexed by fixed-offset Checkpoint Regions) plus Segment Usage Tables for copy-and-compact garbage collection.',
    explanationNe:
      'LFS ले सबै अद्यावधिक डेटा र इनोड क्रमशः लगमा थप्दै जान्छ। इनोडको स्थान गतिशील हुने हुँदा **`imap` + Checkpoint Region** मार्फत ट्र्याक गरिन्छ र ब्याकग्राउन्ड क्लिनरले खाली सेगमेन्ट पुनः प्राप्त गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Rosenblum & Ousterhout (SOSP 1991 / ACM TOCS 1992) / OSTEP',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-407',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Microarchitecture & Pipelined CPUs',
    subject: 'Computer Architecture & Embedded Systems',
    topicId: 'ARCH-PIPE',
    topic: 'High-Accuracy Branch Prediction — Gshare & TAGE',
    subtopicId: 'ARCH-PIPE-04',
    subtopic: 'Two-Level Global-History XOR Indexing (Gshare) & Multi-Geometric-Length TAGE Predictors',
    question:
      'Why do modern superscalar CPUs replace simple 2-bit per-PC Branch History Tables with **Gshare** or **TAGE (TAgged GEometric history length)** dynamic branch predictors?',
    questionNe:
      'आधुनिक सुपरस्केलर प्रोसेसरहरूमा सामान्य २–बिट काउन्टरको सट्टा **Gshare** वा **TAGE** जस्ता उन्नत ब्रान्च प्रेडिक्टर किन प्रयोग गरिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Simple per-PC 2-bit predictors suffer excessive aliasing and ignore **branch correlation** across neighboring conditional branches; **Gshare** XORs the branch PC with a **Global History Register (GHR)** to index shared 2-bit Pattern History Tables without exploding table size, while **TAGE** combines **multiple tagged tables indexed by geometrically increasing history lengths** ($L_i = \\alpha^i L_1$)',
        textNe: 'सामान्य २–बिट तालिकाले वरपरका ब्रान्चबीचको **सहसम्बन्ध (Correlation)** नदेख्ने हुँदा **Gshare** ले ब्रान्च PC र **Global History Register (GHR)** को **XOR** बाट तालिका छान्छ, र **TAGE** ले **ज्यामितीय लम्बाइका बहु–ट्याग गरिएका इतिहास तालिका** संयोजन गरी अत्यन्त उच्च शुद्धता दिन्छ',
      },
      {
        key: 'B',
        text: 'Gshare eliminates instruction fetch entirely by executing both taken and untaken paths to commit simultaneously',
        textNe: 'Gshare ले दुवै बाटा एकैसाथ कमिट गराएर फेच चरण नै हटाउँछ',
      },
      {
        key: 'C',
        text: 'TAGE relies on static compile-time `if` hints without runtime hardware state tables',
        textNe: 'TAGE मा हार्डवेयर तालिका नभई कम्पाइलरको स्थायी सङ्केत मात्र हुन्छ',
      },
      {
        key: 'D',
        text: '2-bit saturating counters achieve 100% accuracy on data-dependent loops automatically',
        textNe: 'सामान्य २–बिट काउन्टरले नै १००% शुद्धता दिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Local 2-bit counters only observe one branch’s own history. McFarling’s **Gshare** XORs global branch outcome bits (GHR) with lower PC bits so the same branch picks distinct saturating counters under different prior execution paths. **TAGE** (Seznec) pushes accuracy >99% by querying a bimodal base predictor plus multiple partially-tagged tables capturing short, medium, and ultra-long geometric history patterns, picking the longest matching tag.',
    explanationNe:
      'Gshare ले `PC XOR GHR` प्रयोग गरी अन्य ब्रान्चको इतिहाससँग सहसम्बन्ध समात्छ भने TAGE ले ज्यामितीय रूपमा बढ्दै जाने इतिहास लम्बाइका ट्याग गरिएका बहु–तालिकाबाट उत्कृष्ट मिलान छानी ९९%+ शुद्धता हासिल गर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Hennessy & Patterson / McFarling (1993) & Seznec (2006 TAGE)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-408',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Domain-Specific & Parallel Computer Architecture',
    subject: 'Computer Architecture & Embedded Systems',
    topicId: 'ARCH-ACC',
    topic: 'AI Hardware Accelerators — Systolic Arrays (TPU) vs General GPUs',
    subtopicId: 'ARCH-ACC-01',
    subtopic: 'Rhythmic Nearest-Neighbor PE Dataflow (Weight/Output-Stationary) Eliminating SRAM/Register Bandwidth Bottlenecks',
    question:
      'Architecturally popularized by Google’s **Tensor Processing Unit (TPU)** Matrix Multiply Unit (`MXU`), why does a **2D Systolic Array** achieve vastly higher TOPS/Watt on dense neural-network matrix multiplications (`GEMM`) than a general-purpose scalar CPU or classic SIMT register-heavy pipeline?',
    questionNe:
      'Google **TPU** को म्याट्रिक्स एकाइमा प्रयुक्त **२डी सिस्टोलिक एरे (Systolic Array)** ले सघन म्याट्रिक्स गुणनमा परम्परागत CPU वा सामान्य रजिस्टर–आधारित पाइपलाइनभन्दा धेरै उच्च ऊर्जा दक्षता (TOPS/Watt) कसरी हासिल गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Each MAC processing element reads and writes its local register file or DRAM twice on every single clock cycle',
        textNe: 'प्रत्येक MAC एकाइले हरेक क्लकमा DRAM बाट डेटा पढ्ने र लेख्ने गर्छ',
      },
      {
        key: 'B',
        text: 'Data waves flow **rhythmically directly from neighbor PE to neighbor PE** in lockstep (e.g., **Weight-Stationary** or Output-Stationary dataflow), reusing each fetched weight and partial sum across dozens of MAC operations **without repeatedly hitting SRAM, register files, or instruction-decode logic**',
        textNe: 'डेटा र आंशिक योगफलहरू **नजिकका प्रोसेसिङ एलिमेन्ट (PE) बाट सीधै अर्को PE मा लयबद्ध तरिकाले सर्दछन्** (जस्तै Weight-Stationary), जसले गर्दा बारम्बार महँगो **SRAM, रजिस्टर फाइल वा इन्स्ट्रक्सन डिकोड** नछोईकन एउटै लोडमा धेरै MAC गणना सम्पन्न हुन्छ',
      },
      {
        key: 'C',
        text: 'Systolic arrays run out-of-order speculative branch prediction on every arithmetic neuron',
        textNe: 'सिस्टोलिक एरेले प्रत्येक न्यूरनमा आउट–अफ–अर्डर ब्रान्च प्रेडिक्सन चलाउँछ',
      },
      {
        key: 'D',
        text: 'It converts 8-bit integer tensor operations into arbitrary-precision 128-bit IEEE floats',
        textNe: 'यसले सबै ८–बिट इन्टिजरलाई १२८–बिट फ्लोटमा बदल्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memory/register-file energy dominates arithmetic MAC energy by >100× in modern silicon. Kung & Leiserson’s systolic array wires thousands of simple MAC units in a 2D mesh: weights sit stationary (or flow deterministically) while activations stream horizontally and partial sums accumulate vertically from neighbor to neighbor—turning 90%+ of chip area/power into productive compute.',
    explanationNe:
      'सिलिकन चिपमा मेमोरी/रजिस्टर पहुँचमा सबैभन्दा बढी ऊर्जा खर्च हुन्छ। सिस्टोलिक एरेमा छिमेकी PE हरूबीच सिधै डेटा प्रवाह र पुनःप्रयोग हुँदा नियन्त्रण र मेमोरी ओभरहेड हटेर विशाल म्याट्रिक्स दक्षता प्राप्त हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Jouppi et al. (ISCA 2017 TPU) / Kung & Leiserson Systolic Arrays',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-409',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Software Engineering & Formal Verification',
    subject: 'Software Engineering & Formal Methods',
    topicId: 'SE-FORM',
    topic: 'Temporal Logic Model Checking — LTL Safety & Liveness Properties',
    subtopicId: 'SE-FORM-01',
    subtopic: 'Linear Temporal Logic Operators (G Globally, F Finally, X Next, U Until) & Safety vs Liveness',
    question:
      'In automated **formal verification (model checking)** of safety-critical telecom protocols and mutex designs using **Linear Temporal Logic (LTL)**, what do the temporal formulas **`G ¬(crit1 ∧ crit2)`** and **`G (req → F ack)`** respectively assert?',
    questionNe:
      'टेलिकम प्रोटोकल वा म्युचुअल एक्सक्लुजन प्रणालीको औपचारिक प्रमाणीकरण (**Formal Model Checking**) मा **Linear Temporal Logic (LTL)** सूत्रहरू **`G ¬(crit1 ∧ crit2)`** र **`G (req → F ack)`** ले क्रमशः कुन गुण प्रमाणित गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'The first asserts **Safety** ("*Globally/Always* both processes are never in the critical section simultaneously"—mutual exclusion); the second asserts **Liveness** ("*Globally*, every request is *Finally/Eventually* followed by an acknowledgment")',
        textNe: 'पहिलोले **Safety गुण** ("सधैँ दुवै प्रक्रिया एकसाथ क्रिटिकल सेक्सनमा नपर्ने") र दोस्रोले **Liveness गुण** ("हरेक अनुरोधले अन्ततः स्वीकृति पाउने नै") प्रमाणित गर्दछन्',
      },
      {
        key: 'B',
        text: 'Both specify physical hardware gate propagation delays exclusively in nanoseconds',
        textNe: 'दुवैले केवल न्यानोसेकेन्डमा गेट डिले निर्दिष्ट गर्छन्',
      },
      {
        key: 'C',
        text: '`F ack` forces acknowledgment only on the exact first initial clock cycle and never afterward',
        textNe: '`F ack` ले केवल सुरुआती एक साइकलमा मात्र ack माग्छ',
      },
      {
        key: 'D',
        text: '`G` denotes existential branching along at least one lucky path ("Maybe exists")',
        textNe: '`G` ले कम्तीमा एउटा बाटोमा मात्र सत्य हुने बुझाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In LTL over execution traces: **G** (Always/Globally), **F** (Eventually/Finally), **X** (Next), and **U** (Until). **Safety** properties ("nothing bad ever happens", e.g., `G ¬(crit1 ∧ crit2)`) have finite counterexample prefixes; **Liveness** properties ("something good eventually happens", e.g., `G (req → F ack)`) require infinite-trace / Büchi automata cycle checks in tools like SPIN or NuSMV.',
    explanationNe:
      'LTL मा **G** (सधैँ) र **F** (अन्ततः) प्रयोग गरी `G ¬(crit1 ∧ crit2)` बाट **Safety** (खराब अवस्था कहिल्यै नआउने) तथा `G (req → F ack)` बाट **Liveness** (इच्छित काम अन्ततः पूरा हुने) गुण मोडेल–चेक गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Baier & Katoen — Principles of Model Checking / Clarke et al.',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-410',
    level: 'NTC Level 7 practice',
    service: 'Nepal Telecom Technical Service',
    group: 'Telecom Engineering (Computer)',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Systems, Networking & Storage Synthesis (Multi-Select)',
    subject: 'Computer Networks & Telecommunications',
    topicId: 'NTC-MIX',
    topic: 'Telecom OAM, Distributed Systems & Microarchitecture Synthesis (Multi-Select)',
    subtopicId: 'NTC-MIX-14',
    subtopic: 'TWAMP Directional SLA Telemetry, TrueTime Commit Wait, Work-Stealing & Systolic Arrays',
    question:
      '**[Multi-Select]** Synthesizing carrier telemetry, distributed storage, and modern hardware architecture, select all **THREE** technically accurate engineering statements.',
    questionNe:
      '**[बहु–छनोट]** टेलिकम अनुगमन, वितरित प्रणाली र आधुनिक हार्डवेयर संरचनाबारे निम्नमध्ये कुन **तीन** कथनहरू प्राविधिक रूपमा सही छन्?',
    options: [
      {
        key: 'A',
        text: '**TWAMP (RFC 5357)** uses TCP 862 control and timestamped UDP test packets to measure directional forward/reverse latency, jitter, and loss independently across asymmetric IP paths',
        textNe: '**TWAMP (RFC 5357)** ले TCP 862 नियन्त्रण र टाइमस्ट्याम्पसहित UDP परीक्षण प्याकेटबाट असमान IP मार्गमा अलग–अलग एकतर्फी डिले, जिटर र लस नाप्दछ',
      },
      {
        key: 'B',
        text: 'Google **Spanner** uses **TrueTime** bounded clock-error intervals plus a **Commit Wait** to uphold lock-free consistent distributed reads and strict external consistency across global shards',
        textNe: 'Google **Spanner** ले **TrueTime** को सीमित घडी त्रुटि र **Commit Wait** बाट विश्वव्यापी शार्डहरूमा कडा बाह्य एकरूपता (External Consistency) कायम राख्दछ',
      },
      {
        key: 'C',
        text: 'In a **Chase–Lev work-stealing deque**, the owner worker operates LIFO on one end for cache locality while idle thieves steal FIFO from the opposite end; likewise, **2D Systolic Arrays** forward data directly between neighbor PEs to minimize SRAM/register traffic',
        textNe: '**वर्क–स्टिलिङ डेक** मा मालिक थ्रेडले क्यास हितका लागि LIFO र चोर थ्रेडले अर्को छेउबाट FIFO चोर्दछ; त्यस्तै **सिस्टोलिक एरे** ले SRAM/रजिस्टर भार घटाउन छिमेकी PE बीच सिधै डेटा प्रवाहित गर्छ',
      },
      {
        key: 'D',
        text: '**NB-IoT** requires a minimum 40 MHz dedicated carrier and disables all power-saving sleep states so sensors deplete coin batteries within 48 hours',
        textNe: '**NB-IoT** लाई न्यूनतम ४० MHz च्यानल चाहिन्छ र यसले ऊर्जा बचत निद्रा प्रणाली बन्द गरी ४८ घण्टामै ब्याट्री सिध्याउँछ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A (TWAMP directional SLA probes), B (Spanner TrueTime + Commit Wait), and C (Chase–Lev work-stealing + Systolic Array neighbor dataflow) are spot-on. Statement D is completely false: NB-IoT uses just 180 kHz bandwidth with PSM/eDRX for multi-year (10+ yr) battery operation.',
    explanationNe:
      'कथन A (TWAMP), B (Spanner TrueTime) र C (Work-Stealing र Systolic Array) सही छन्; D गलत छ किनकि NB-IoT १८० kHz मा चल्दै PSM/eDRX बाट वर्षौँ ब्याट्री टिकाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF RFC 5357 / Spanner / TPU / 3GPP NB-IoT',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
