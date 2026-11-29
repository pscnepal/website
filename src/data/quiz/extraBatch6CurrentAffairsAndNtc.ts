import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH6_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-592',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-08',
    subtopic: '2024 Nobel Prize in Literature (Han Kang)',
    question:
      'Who won the 2024 Nobel Prize in Literature—"for her intense poetic prose that confronts historical traumas and exposes the fragility of human life"—becoming the first South Korean and first Asian woman laureate in Literature?',
    questionNe:
      'सन् २०२४ को साहित्यतर्फको नोबेल पुरस्कार जित्दै साहित्य विधामा नोबेल पुरस्कार प्राप्त गर्ने प्रथम दक्षिण कोरियाली र प्रथम एसियाली महिला साहित्यकार बन्न सफल लेखिका को हुन्?',
    options: [
      { key: 'A', text: 'Han Kang (हान काङ)', textNe: 'हान काङ (Han Kang)' },
      { key: 'B', text: 'Haruki Murakami', textNe: 'हारुकी मुराकामी' },
      { key: 'C', text: 'Arundhati Roy', textNe: 'अरुन्धती रोय' },
      { key: 'D', text: 'Olga Tokarczuk', textNe: 'ओल्गा टोकार्चुक' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'South Korean author Han Kang (acclaimed for "The Vegetarian" and "Human Acts") was awarded the 2024 Nobel Prize in Literature by the Swedish Academy.',
    explanationNe:
      '"द भेजिटेरियन" र "ह्युमन एक्ट्स" जस्ता कृतिकी दक्षिण कोरियाली लेखिका हान काङले सन् २०२४ को साहित्यतर्फको नोबेल पुरस्कार प्राप्त गरेकी हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nobel Foundation Announcements 2024',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-593',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Pride & Infrastructure',
    subtopicId: 'CA-NAT-16',
    subtopic: 'Bheri–Babai Diversion: Nepal’s First TBM Tunnel Breakthrough',
    question:
      'Predating the Sunkoshi–Marin breakthrough, which project marked the first-ever use of a Tunnel Boring Machine (TBM) in Nepal’s construction history, completing a 12.2-km diversion tunnel in Baisakh 2076 BS?',
    questionNe:
      'सुनकोशी–मरिणभन्दा अगाडि नेपालको निर्माण इतिहासमै पहिलो पटक टनेल बोरिङ मेसिन (TBM) प्रयोग गरी वि.सं. २०७६ वैशाखमा १२.२ कि.मि. सुरुङ छिचोलेको राष्ट्रिय गौरवको आयोजना कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Bheri–Babai Diversion Multipurpose Project (भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना)',
        textNe: 'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजना',
      },
      {
        key: 'B',
        text: 'Melamchi Water Supply Project',
        textNe: 'मेलम्ची खानेपानी आयोजना',
      },
      {
        key: 'C',
        text: 'Sikta Irrigation Headworks',
        textNe: 'सिक्टा सिँचाइ आयोजना',
      },
      {
        key: 'D',
        text: 'Rani Jamara Kulariya Irrigation Project',
        textNe: 'रानी जमरा कुलरिया सिँचाइ आयोजना',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Bheri–Babai Diversion Multipurpose Project in Surkhet/Bardiya pioneered TBM tunneling in Nepal, breaking through its 12.2-km headrace tunnel ahead of schedule on 3 Baisakh 2076 BS (to irrigate ~51,000 ha and generate 46.8 MW).',
    explanationNe:
      'भेरी–बबई डाइभर्सन बहुउद्देश्यीय आयोजनाले वि.सं. २०७६ वैशाख ३ मा नेपालमै पहिलो पटक TBM बाट १२.२ कि.मि. सुरुङ निर्माण सम्पन्न गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Water Resources & Irrigation / NPC',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-594',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Social Protection & Health Policy',
    subtopicId: 'CA-NAT-17',
    subtopic: 'National Health Insurance Program (स्वास्थ्य बीमा बोर्ड)',
    question:
      'Administered by the Health Insurance Board (स्वास्थ्य बीमा बोर्ड) under the Health Insurance Act, 2074, what is the standard annual family contribution and annual inpatient/outpatient medical benefit ceiling for a five-member household?',
    questionNe:
      'स्वास्थ्य बीमा ऐन, २०७४ अन्तर्गत स्वास्थ्य बीमा बोर्डद्वारा सञ्चालित राष्ट्रिय स्वास्थ्य बीमा कार्यक्रममा ५ जनासम्मको परिवारका लागि वार्षिक प्रिमियम (योगदान) र वार्षिक उपचार सुविधा सीमा क्रमशः कति तोकिएको छ?',
    options: [
      {
        key: 'A',
        text: 'NPR 3,500 annual family premium for up to NPR 100,000 annual healthcare coverage (with senior citizens 70+, FCHVs, and ultra-poor families subsidized)',
        textNe: 'वार्षिक रु. ३,५०० प्रिमियम योगदानमा रु. १,००,००० (एक लाख) सम्मको स्वास्थ्य उपचार सुविधा (७० वर्षमाथिका ज्येष्ठ नागरिक, अति विपन्न आदिमा सरकारी सहुलियतसहित)',
      },
      {
        key: 'B',
        text: 'NPR 15,000 premium for NPR 25,000 coverage',
        textNe: 'रु. १५,००० प्रिमियममा रु. २५,००० को सुविधा',
      },
      {
        key: 'C',
        text: 'NPR 500 premium for NPR 1,000,000 coverage',
        textNe: 'रु. ५०० प्रिमियममा रु. १० लाखको सुविधा',
      },
      {
        key: 'D',
        text: 'Available exclusively to federal cabinet ministers',
        textNe: 'संघीय मन्त्रीहरूका लागि मात्र सीमित',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal’s National Health Insurance Program covers up to NPR 100,000 per year for a 5-member household against an annual contribution of NPR 3,500 (NPR 700 per extra member adding NPR 20,000 cover), advancing Universal Health Coverage.',
    explanationNe:
      'राष्ट्रिय स्वास्थ्य बीमा कार्यक्रममा ५ जनासम्मको परिवारले वार्षिक रु. ३,५०० तिरेर रु. १ लाख बराबरको स्वास्थ्य उपचार सेवा पाउने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Health Insurance Board (HIB) Operational Guidelines',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-595',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECO',
    topic: 'Macroeconomic & External Sector',
    subtopicId: 'CA-ECO-05',
    subtopic: 'NRB Foreign Exchange Reserve Adequacy Floor',
    question:
      'In Nepal Rastra Bank’s Monetary Policy framework, what minimum months-of-imports floor is used as the baseline benchmark for Foreign Exchange Reserve adequacy to cover prospective merchandise and services imports?',
    questionNe:
      'नेपाल राष्ट्र बैंकको मौद्रिक नीति ढाँचामा वस्तु तथा सेवा आयात धान्न पर्याप्त हुने विदेशी विनिमय सञ्चितिको न्यूनतम आधारभूत सीमा कति महिनाको आयात बराबर राखिने गरिएको छ?',
    options: [
      { key: 'A', text: 'At least 2 months of imports', textNe: 'कम्तीमा २ महिनाको आयात' },
      { key: 'B', text: 'At least 7 months of prospective goods & services imports', textNe: 'कम्तीमा ७ महिनाको वस्तु तथा सेवा आयात धान्न पुग्ने' },
      { key: 'C', text: 'At least 36 months of imports', textNe: 'कम्तीमा ३६ महिनाको आयात' },
      { key: 'D', text: 'Exactly 15 days of imports', textNe: 'ठीक १५ दिनको आयात' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'NRB targets maintaining foreign exchange reserves sufficient for at least 7 months of prospective goods and services imports (comfortably exceeded in recent cycles due to strong remittances and tourism recovery).',
    explanationNe:
      'नेपाल राष्ट्र बैंकले कम्तीमा ७ महिनाको वस्तु तथा सेवा आयात धान्न पर्याप्त विदेशी विनिमय सञ्चिति कायम राख्ने मौद्रिक नीतिगत लक्ष्य राख्ने गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Monetary Policy 2081/82',
    sourcePath: '/materials/nrb-monetary-policy.pdf',
  },
  {
    id: 'PSC-CA-596',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Tourism & Cultural Economy',
    subtopicId: 'CA-NAT-18',
    subtopic: 'Nepal Tourism Decade (2023–2032)',
    question:
      'Following the post-pandemic recovery strategy approved by the Government of Nepal, which ten-year timeframe has been declared as "Visit Nepal Decade" (नेपाल भ्रमण दशक)?',
    questionNe:
      'कोभिडपछिको पर्यटन पुनरुत्थानका लागि नेपाल सरकारले कुन दशवर्षे अवधिलाई "नेपाल भ्रमण दशक" (Visit Nepal Decade) का रूपमा घोषणा गरेको छ?',
    options: [
      { key: 'A', text: '2020–2029 AD', textNe: 'सन् २०२०–२०२९' },
      { key: 'B', text: '2023–2032 AD', textNe: 'सन् २०२३–२०३२' },
      { key: 'C', text: '2025–2035 AD', textNe: 'सन् २०२५–२०३५' },
      { key: 'D', text: '2030–2039 AD', textNe: 'सन् २०३०–२०३९' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Ministry of Culture, Tourism and Civil Aviation unveiled the Visit Nepal Decade (2023–2032) strategic action plan aiming to scale annual tourist arrivals to 3.5 million and boost sector employment and foreign-exchange earnings.',
    explanationNe:
      'संस्कृति, पर्यटन तथा नागरिक उड्डयन मन्त्रालयले सन् २०२३–२०३२ लाई "नेपाल भ्रमण दशक" घोषणा गरी पर्यटन प्रवर्द्धन रणनीतिक कार्ययोजना अघि बढाएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Culture, Tourism & Civil Aviation — Action Plan',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-597',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-09',
    subtopic: 'Paris 2024 Paralympics Historic Medal (Palesha Goverdhan)',
    question:
      'Who created Nepali sporting history at the Paris 2024 Summer Paralympic Games by winning a Bronze medal in Taekwondo (K44 women’s -57 kg)—becoming the FIRST Nepali athlete ever to win an official Olympic or Paralympic medal?',
    questionNe:
      'पेरिस २०२४ ग्रीष्मकालीन पारा–ओलम्पिक खेलकुदको तेक्वान्दो (K44 महिला -५७ के.जी.) तर्फ कांस्य पदक जित्दै ओलम्पिक वा पारा–ओलम्पिकको इतिहासमै नेपालका लागि पहिलो आधिकारिक पदक दिलाउने खेलाडी को हुन्?',
    options: [
      { key: 'A', text: 'Palesha Goverdhan (पलेशा गोवर्धन)', textNe: 'पलेशा गोवर्धन' },
      { key: 'B', text: 'Gaurika Singh', textNe: 'गौरिका सिंह' },
      { key: 'C', text: 'Bidhan Lama', textNe: 'विधान लामा' },
      { key: 'D', text: 'Sangina Baidya', textNe: 'संगीना वैद्य' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'On 30 August 2024 (14 Bhadra 2081 BS), para-taekwondo athlete Palesha Goverdhan defeated Serbia’s Marija Micev to claim Nepal’s first-ever official Olympic/Paralympic medal (note Bidhan Lama’s 1988 Seoul bronze was in a demonstration event).',
    explanationNe:
      'पारा तेक्वान्दो खेलाडी पलेशा गोवर्धनले वि.सं. २०८१ भदौ १४ मा पेरिस पारा–ओलम्पिकमा कांस्य पदक जित्दै नेपालको ओलम्पिक इतिहासमा पहिलो आधिकारिक पदक दिलाएकी हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Sports Council & Paris 2024 Paralympic Records',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-598',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Regional Cooperation (SAARC & BIMSTEC)',
    subtopicId: 'CA-INT-10',
    subtopic: 'SAARC Secretariat Host & 15th Secretary-General',
    question:
      'Where is the permanent Secretariat of SAARC located (inaugurated in January 1987), and which member country’s diplomat Md. Golam Sarwar assumed office as the 15th Secretary-General of SAARC?',
    questionNe:
      'सार्क (SAARC) को स्थायी सचिवालय कहाँ अवस्थित छ (सन् १९८७ जनवरीमा उद्घाटित) र सार्कका १५औँ महासचिव मोहम्मद गोलाम सरवार कुन सदस्य राष्ट्रका कूटनीतिज्ञ हुन्?',
    options: [
      { key: 'A', text: 'Kathmandu, Nepal; diplomat from Bangladesh', textNe: 'काठमाडौँ, नेपाल; बङ्गलादेशका कूटनीतिज्ञ' },
      { key: 'B', text: 'Dhaka, Bangladesh; diplomat from Sri Lanka', textNe: 'ढाका, बङ्गलादेश; श्रीलङ्काका कूटनीतिज्ञ' },
      { key: 'C', text: 'New Delhi, India; diplomat from Maldives', textNe: 'नयाँ दिल्ली, भारत; माल्दिभ्सका कूटनीतिज्ञ' },
      { key: 'D', text: 'Colombo, Sri Lanka; diplomat from Bhutan', textNe: 'कोलम्बो, श्रीलङ्का; भुटानका कूटनीतिज्ञ' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The SAARC Secretariat is hosted in Kathmandu (Thamel/Tridevi Marg), inaugurated on 16 January 1987; Bangladeshi career diplomat Md. Golam Sarwar took charge as the 15th Secretary-General in October 2023.',
    explanationNe:
      'सार्क सचिवालय काठमाडौँमा अवस्थित छ र बङ्गलादेशका कूटनीतिज्ञ मोहम्मद गोलाम सरवार सार्कका १५औँ महासचिवका रूपमा कार्यरत छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs & SAARC Secretariat Records',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-599',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Regional Cooperation (SAARC & BIMSTEC)',
    subtopicId: 'CA-INT-11',
    subtopic: 'BIMSTEC Bangkok Vision 2030 & Master Plan',
    question:
      'Comprising seven Bay of Bengal littoral and Himalayan states (Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka, Thailand), which regional connectivity framework adopted by BIMSTEC seeks seamless physical, energy, and maritime linkages toward 2030?',
    questionNe:
      'बङ्गालको खाडी आसपासका सात राष्ट्र (नेपाल, भारत, बङ्गलादेश, भुटान, म्यानमार, श्रीलङ्का र थाइल्यान्ड) आबद्ध BIMSTEC ले सन् २०३० सम्म भौतिक, ऊर्जा तथा यातायात सञ्जाल विस्तार गर्न अपनाएको प्रमुख रणनीतिक खाका कुन हो?',
    options: [
      {
        key: 'A',
        text: 'BIMSTEC Master Plan for Transport Connectivity & BIMSTEC Bangkok Vision 2030',
        textNe: 'BIMSTEC यातायात सञ्जाल गुरुयोजना र BIMSTEC बैंकक भिजन २०३०',
      },
      {
        key: 'B',
        text: 'Schengen Monetary Union Pact',
        textNe: 'सेन्जेन मौद्रिक सङ्घ सम्झौता',
      },
      {
        key: 'C',
        text: 'North Atlantic Security Charter',
        textNe: 'उत्तर एटलान्टिक सुरक्षा बडापत्र',
      },
      {
        key: 'D',
        text: 'Andean Customs Federation',
        textNe: 'एन्डियन भन्सार महासङ्घ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'BIMSTEC anchors regional integration around the BIMSTEC Charter (effective May 2024), the ADB-backed Master Plan for Transport Connectivity, grid interconnection MoU, and Bangkok Vision 2030.',
    explanationNe:
      'BIMSTEC ले यातायात सञ्जाल गुरुयोजना, ऊर्जा ग्रिड जडान र बैंकक भिजन २०३० मार्फत क्षेत्रीय सहकार्य र समृद्धि प्रवर्द्धन गरिरहेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'BIMSTEC Secretariat & MoFA Briefs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-600',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Public Health Achievements',
    subtopicId: 'CA-NAT-19',
    subtopic: 'WHO Recognition: Nepal’s Trachoma Elimination Milestone',
    question:
      'Recognized by the World Health Organization (WHO) in 2018 as the FIRST country in the WHO South-East Asia Region (SEAR) to eliminate a major blinding neglected tropical disease as a public health problem, which disease did Nepal eradicate?',
    questionNe:
      'विश्व स्वास्थ्य संगठन (WHO) ले सन् २०१८ मा दक्षिण–पूर्वी एसिया क्षेत्रकै पहिलो राष्ट्रका रूपमा नेपाललाई कुन आँखाको रोग (Neglected Tropical Disease) जनस्वास्थ्य समस्याका रूपमा निवारण गरेको प्रमाणपत्र प्रदान गर्‍यो?',
    options: [
      { key: 'A', text: 'Trachoma (ट्रकोमा / खस्रे रोग)', textNe: 'ट्रकोमा (Trachoma / खस्रे रोग)' },
      { key: 'B', text: 'Tuberculosis (क्षयरोग)', textNe: 'क्षयरोग' },
      { key: 'C', text: 'Dengue Fever', textNe: 'डेङ्गी ज्वरो' },
      { key: 'D', text: 'Seasonal Influenza', textNe: 'मौसमी रुघाखोकी' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In 2018, WHO validated Nepal as the first country in South-East Asia to eliminate Trachoma as a public health problem (complementing Maternal & Neonatal Tetanus elimination and Measles/Rubella drives).',
    explanationNe:
      'सन् २०१८ मा नेपाल WHO दक्षिण–पूर्वी एसिया क्षेत्रमै ट्रकोमा (खस्रे रोग) निवारण गर्ने पहिलो देश घोषित भएको थियो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'WHO South-East Asia & Ministry of Health and Population',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-601',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Sixteenth Periodic Plan & Energy Targets',
    subtopicId: 'CA-NAT-20',
    subtopic: '16th Plan Installed Electricity Generation Target (2085/86)',
    question:
      'In Nepal’s Sixteenth Periodic Plan (2081/82–2085/86), roughly what installed electricity generation capacity target (MW) has the National Planning Commission set to achieve by the end of FY 2085/86 (alongside expanding per-capita electricity consumption)?',
    questionNe:
      'नेपालको सोह्रौँ आवधिक योजना (२०८१/८२–२०८५/८६) को अन्त्य (आव २०८५/८६) सम्म कुल जडित विद्युत उत्पादन क्षमता कति मेगावाट पुर्‍याउने लक्ष्य निर्धारण गरिएको छ?',
    options: [
      { key: 'A', text: '4,500 MW', textNe: '४,५०० मेगावाट' },
      { key: 'B', text: '11,769 MW', textNe: '११,७६९ मेगावाट' },
      { key: 'C', text: '28,500 MW (10-year 2035 target, not 2085/86)', textNe: '२८,५०० मेगावाट (यो सन् २०३५ को दीर्घकालीन लक्ष्य हो)' },
      { key: 'D', text: '2,200 MW', textNe: '२,२०० मेगावाट' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The 16th Plan targets expanding installed electricity generation capacity from ~3,157 MW (baseline) to 11,769 MW by FY 2085/86 (distinct from the long-term 28,500 MW Energy Development Roadmap to 2035).',
    explanationNe:
      'सोह्रौँ योजनाले आव २०८५/८६ सम्म कुल जडित विद्युत उत्पादन क्षमता ११,७६९ मेगावाट पुर्‍याउने लक्ष्य राखेको छ (जबकि सन् २०३५ को दीर्घकालीन ऊर्जा मार्गचित्रमा २८,५०० मेगावाटको लक्ष्य छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Planning Commission — 16th Periodic Plan Targets',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-CA-602',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Digital Governance & E-Services',
    subtopicId: 'CA-NAT-21',
    subtopic: 'Nagarik App Unified Government Service Platform',
    question:
      'Launched by the Government of Nepal to reduce physical queues and consolidate citizen-facing records—such as Citizenship, Passport, PAN, National ID, Driving License, Academic Certificates, and SSF—what is the name of the official unified government mobile platform?',
    questionNe:
      'नागरिकता, राहदानी, प्यान (PAN), राष्ट्रिय परिचयपत्र, सवारी चालक अनुमतिपत्र र शैक्षिक प्रमाणपत्रलगायतका सरकारी सेवा एउटै डिजिटल माध्यमबाट उपलब्ध गराउन नेपाल सरकारले सञ्चालन गरेको आधिकारिक एकीकृत मोबाइल एप कुन हो?',
    options: [
      { key: 'A', text: 'Nagarik App (नागरिक एप)', textNe: 'नागरिक एप (Nagarik App)' },
      { key: 'B', text: 'NepaliPay Pro', textNe: 'नेपालीपे प्रो' },
      { key: 'C', text: 'e-Sarkari Portal', textNe: 'ई–सरकारी पोर्टल' },
      { key: 'D', text: 'Hamro Administration', textNe: 'हाम्रो प्रशासन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Developed under MoCIT/NITC and Digital Nepal Framework initiatives, Nagarik App links verified citizen SIMs with government registries for paperless PAN registration, police clearance, and digital ID verification.',
    explanationNe:
      'डिजिटल नेपाल फ्रेमवर्कअन्तर्गत सञ्चालित "नागरिक एप" ले विभिन्न सरकारी निकायका सेवाहरूलाई एउटै मोबाइल प्लेटफर्ममा एकीकृत गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'MoCIT — Nagarik App & Digital Nepal Initiatives',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-603',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Observances & Media History',
    subtopicId: 'CA-NAT-22',
    subtopic: 'National Journalism Day (Baisakh 24) & Republic Day (Jestha 15)',
    question:
      'Observed on Baisakh 24 each year to commemorate the first publication of Gorkhapatra in 1958 BS, and on Jestha 15 each year to mark the historic 2065 BS Constituent Assembly proclamation, which pair of national days is celebrated respectively?',
    questionNe:
      'वि.सं. १९५८ मा गोरखापत्रको प्रथम प्रकाशन भएको दिन वैशाख २४ र वि.सं. २०६५ मा संविधानसभाबाट ऐतिहासिक घोषणा भएको दिन जेठ १५ मा क्रमशः कुन–कुन राष्ट्रिय दिवस मनाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'National Journalism Day (राष्ट्रिय पत्रकारिता दिवस) on Baisakh 24; Republic Day (गणतन्त्र दिवस) on Jestha 15',
        textNe: 'वैशाख २४ मा राष्ट्रिय पत्रकारिता दिवस; जेठ १५ मा गणतन्त्र दिवस',
      },
      {
        key: 'B',
        text: 'Constitution Day on Baisakh 24; Democracy Day on Jestha 15',
        textNe: 'वैशाख २४ मा संविधान दिवस; जेठ १५ मा प्रजातन्त्र दिवस',
      },
      {
        key: 'C',
        text: 'Civil Service Day on Baisakh 24; Education Day on Jestha 15',
        textNe: 'वैशाख २४ मा निजामती सेवा दिवस; जेठ १५ मा शिक्षा दिवस',
      },
      {
        key: 'D',
        text: 'Martyrs Day on Baisakh 24; Unity Day on Jestha 15',
        textNe: 'वैशाख २४ मा सहिद दिवस; जेठ १५ मा एकता दिवस',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Baisakh 24 marks National Journalism Day (honoring Gorkhapatra’s debut on 24 Baisakh 1958 BS), while Jestha 15 marks Republic Day (declaration of Federal Democratic Republic on 15 Jestha 2065 BS—and also annual Federal Budget tabling day under Art. 119).',
    explanationNe:
      'वैशाख २४ मा गोरखापत्र प्रकाशनको सम्झनामा राष्ट्रिय पत्रकारिता दिवस र जेठ १५ मा २०६५ को ऐतिहासिक घोषणाको सम्झनामा गणतन्त्र दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Government of Nepal Official Calendar & DoIB',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-604',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENV',
    topic: 'Climate Finance & Sustainability',
    subtopicId: 'CA-ENV-04',
    subtopic: 'Green Climate Fund (GCF) & Nepal’s Direct-Access Entities',
    question:
      'Serving as the financial mechanism of the UNFCCC/Paris Agreement to channel adaptation and mitigation grants to developing nations, which two Nepali national institutions have gained Direct Access Entity (DAE) accreditation with the Green Climate Fund (GCF)?',
    questionNe:
      'UNFCCC र पेरिस सम्झौताअन्तर्गत विकासशील राष्ट्रलाई जलवायु वित्त परिचालन गर्ने हरित जलवायु कोष (Green Climate Fund — GCF) बाट प्रत्यक्ष पहुँच निकाय (Direct Access Entity) को मान्यता प्राप्त गरेका नेपालका दुई राष्ट्रिय संस्था कुन–कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Alternative Energy Promotion Centre (AEPC) and National Trust for Nature Conservation (NTNC)',
        textNe: 'वैकल्पिक ऊर्जा प्रवर्द्धन केन्द्र (AEPC) र राष्ट्रिय प्रकृति संरक्षण कोष (NTNC)',
      },
      {
        key: 'B',
        text: 'Nepal Airlines Corporation and Nepal Telecom',
        textNe: 'नेपाल वायुसेवा निगम र नेपाल टेलिकम',
      },
      {
        key: 'C',
        text: 'Nepal Stock Exchange and Salt Trading Corporation',
        textNe: 'नेपाल स्टक एक्सचेन्ज र साल्ट ट्रेडिङ कर्पोरेसन',
      },
      {
        key: 'D',
        text: 'Tribhuvan University and Nepal Dairy Development Corporation',
        textNe: 'त्रिभुवन विश्वविद्यालय र दुग्ध विकास संस्थान',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Both AEPC (clean energy/clean cooking) and NTNC (biodiversity & watershed climate resilience) hold GCF Direct Access accreditation, enabling Nepal to mobilize international climate finance without sole reliance on multilateral intermediaries.',
    explanationNe:
      'वैकल्पिक ऊर्जा प्रवर्द्धन केन्द्र (AEPC) र राष्ट्रिय प्रकृति संरक्षण कोष (NTNC) ले GCF को प्रत्यक्ष पहुँच निकाय (DAE) मान्यता प्राप्त गरी जलवायु वित्त परिचालन गर्दै आएका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Finance (IECCD) & UNFCCC Climate Finance Briefs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-605',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Global Institutions & Geopolitics',
    subtopicId: 'CA-INT-12',
    subtopic: 'International Court of Justice (ICJ) Seat & Composition',
    question:
      'As the principal judicial organ of the United Nations settling legal disputes submitted by States, where is the International Court of Justice (ICJ) seated, and how many judges compose the Court for 9-year terms?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घको प्रमुख न्यायिक अङ्गका रूपमा राज्य–राज्यबीचका कानुनी विवाद निरूपण गर्ने अन्तर्राष्ट्रिय न्यायालय (ICJ) को मुख्यालय कहाँ छ र यसमा ९ वर्षे कार्यकालका लागि कति जना न्यायाधीश रहन्छन्?',
    options: [
      { key: 'A', text: 'The Hague (Peace Palace), Netherlands; 15 judges elected for 9-year terms', textNe: 'हेग (Peace Palace), नेदरल्यान्ड्स; ९ वर्षे कार्यकालका लागि १५ न्यायाधीश' },
      { key: 'B', text: 'Geneva, Switzerland; 9 judges elected for 5-year terms', textNe: 'जेनेभा, स्विट्जरल्यान्ड; ५ वर्षे कार्यकालका ९ न्यायाधीश' },
      { key: 'C', text: 'Vienna, Austria; 21 judges elected for life', textNe: 'भियना, अस्ट्रिया; आजीवन २१ न्यायाधीश' },
      { key: 'D', text: 'New York, USA; 5 permanent judges only', textNe: 'न्युयोर्क, अमेरिका; ५ स्थायी न्यायाधीश मात्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Seated at the Peace Palace in The Hague (the only principal UN organ located outside New York), the ICJ consists of 15 judges elected concurrently by the UNGA and UNSC for staggered 9-year terms.',
    explanationNe:
      'नेदरल्यान्ड्सको हेगस्थित पिस प्यालेसमा मुख्यालय रहेको अन्तर्राष्ट्रिय न्यायालय (ICJ) मा महासभा र सुरक्षा परिषद्बाट ९ वर्षका लागि निर्वाचित १५ जना न्यायाधीश रहन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'United Nations Charter & ICJ Statute',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-606',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENV',
    topic: 'Ecological Conservation Governance',
    subtopicId: 'CA-ENV-05',
    subtopic: 'Chure–Terai Madhesh Conservation Board & Ecological Mandate',
    question:
      'Spanning 37 districts along the fragile Siwalik foothills from Ilam to Kanchanpur (~12.78% of Nepal’s area), why was the President Chure–Terai Madhesh Conservation Development Board established?',
    questionNe:
      'इलामदेखि कञ्चनपुरसम्म ३७ जिल्लामा फैलिएको संवेदनशील चुरे/शिवालिक क्षेत्र (नेपालको करिब १२.७८% भूभाग) संरक्षण गर्न "राष्ट्रपति चुरे–तराई मधेश संरक्षण विकास समिति" स्थापना गर्नुको प्रमुख उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'To curb deforestation, unmanaged riverbed mining, landslides, and groundwater depletion in the fragile Chure hills that directly protect Terai–Madhesh agricultural fertility and flood security',
        textNe: 'कमजोर भू–बनोट भएको चुरे क्षेत्रमा वन फँडानी, अनियन्त्रित ढुङ्गा–गिट्टी दोहन, भू–क्षय र भूमिगत जलस्रोत सुक्ने समस्या रोकी तराई–मधेशको कृषि उर्वरता र बाढी सुरक्षा जोगाउनु',
      },
      {
        key: 'B',
        text: 'To expand open-pit coal mining across the Terai plains',
        textNe: 'तराईको समथर भूभागमा खुला कोइला खानी विस्तार गर्नु',
      },
      {
        key: 'C',
        text: 'To convert all Chure forests into international airport runways',
        textNe: 'चुरेका सबै वनलाई अन्तर्राष्ट्रिय विमानस्थलमा रूपान्तरण गर्नु',
      },
      {
        key: 'D',
        text: 'To regulate high-altitude mountaineering expeditions above 8,000 meters',
        textNe: '८,००० मिटरमाथिका हिमाल आरोहण नियमन गर्नु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Chure (Siwalik) belt acts as the critical water-recharge sponge for Nepal’s Terai–Madhesh breadbasket; the 20-Year Chure Master Plan coordinates soil, watershed, and river-training conservation across 37 districts.',
    explanationNe:
      'तराई–मधेशको जलभण्डार र उर्वरता जोगाउन संवेदनशील चुरे–शिवालिक क्षेत्रको भू–क्षय, अनियन्त्रित उत्खनन र वन विनाश रोक्न राष्ट्रपति चुरे–तराई मधेश संरक्षण कार्यक्रम सञ्चालन गरिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'President Chure–Terai Madhesh Conservation Master Plan',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
];

export const EXTRA_BATCH6_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-091',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Internet Protocol & Packet Forwarding',
    subtopicId: 'NTC-NET-11',
    subtopic: 'IPv4 Header Checksum vs TTL Re-computation at Routers',
    question:
      'When an intermediate IPv4 router decrements the Time-To-Live (TTL) field by 1 before forwarding a packet, which checksum(s) MUST the router recalculate?',
    questionNe:
      'जब एउटा IPv4 राउटरले प्याकेट फरवार्ड गर्नुअघि TTL (Time-To-Live) मान १ ले घटाउँछ, तब उक्त राउटरले अनिवार्य रूपमा कुन Checksum पुनः गणना (Recalculate) गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Only the IPv4 Header Checksum (using fast incremental RFC 1624 update); it never recalculates the TCP/UDP payload checksum',
        textNe: 'केवल IPv4 Header Checksum मात्र (TCP/UDP पेलोड चेकसम राउटरले पुनः गणना गर्दैन)',
      },
      {
        key: 'B',
        text: 'Both the TCP checksum and application-layer TLS HMAC',
        textNe: 'TCP checksum र TLS HMAC दुवै',
      },
      {
        key: 'C',
        text: 'No checksum needs updating because TTL is excluded from the IPv4 header checksum',
        textNe: 'TTL समावेश नहुने भएकाले कुनै चेकसम अपडेट गर्नु पर्दैन',
      },
      {
        key: 'D',
        text: 'Only the HTTP Content-Length header',
        textNe: 'केवल HTTP Content-Length हेडर मात्र',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The IPv4 header checksum covers the 20+ byte IP header (including TTL) and must be updated at every hop (one reason IPv6 removed the IP-layer header checksum entirely, relying on L2 FCS and L4 TCP/UDP checksums).',
    explanationNe:
      'TTL घट्दा IPv4 हेडरको बाइट परिवर्तन हुने भएकाले राउटरले प्रत्येक हपमा केवल IPv4 Header Checksum अद्यावधिक गर्नुपर्छ (IPv6 मा भने यो हटाइएको छ)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-092',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Application Layer & DNS Architecture',
    subtopicId: 'NTC-NET-12',
    subtopic: 'DNS Resource Records (A, AAAA, CNAME, MX, NS) & Resolution',
    question:
      'Which DNS Resource Record (RR) type maps a domain name to an IPv6 address, and which RR identifies the mail exchange server responsible for accepting SMTP email for that domain?',
    questionNe:
      'DNS मा डोमेन नामलाई IPv6 ठेगानासँग जोड्ने Resource Record र उक्त डोमेनको इमेल (SMTP) प्राप्त गर्ने मेल सर्भर पहिचान गर्ने Resource Record क्रमशः कुन–कुन हुन्?',
    options: [
      { key: 'A', text: 'A record for IPv6; PTR record for mail server', textNe: 'IPv6 का लागि A र मेलका लागि PTR' },
      { key: 'B', text: 'AAAA record for IPv6 (128-bit); MX (Mail Exchange) record for email servers', textNe: 'IPv6 का लागि AAAA र इमेल सर्भरका लागि MX रेकर्ड' },
      { key: 'C', text: 'CNAME record for IPv6; TXT record exclusively for SMTP routing', textNe: 'IPv6 का लागि CNAME र मेलका लागि TXT' },
      { key: 'D', text: 'NS record for IPv6; SOA record for mail delivery', textNe: 'IPv6 का लागि NS र मेलका लागि SOA' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In DNS, `A` stores 32-bit IPv4, `AAAA` ("quad-A") stores 128-bit IPv6, `CNAME` aliases canonical names, `NS` delegates authoritative name servers, and `MX` specifies prioritized mail servers.',
    explanationNe:
      'DNS मा AAAA रेकर्डले १२८–बिट IPv6 ठेगाना र MX (Mail Exchange) रेकर्डले डोमेनको मेल सर्भर निर्धारण गर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-093',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: '5G NR & Software-Defined Telecom',
    subtopicId: 'NTC-TEL-10',
    subtopic: '5G End-to-End Network Slicing & Massive MIMO',
    question:
      'Enabled by SDN/NFV and the 5G Standalone core, what does "5G Network Slicing" achieve over a single shared physical telecom infrastructure?',
    questionNe:
      'SDN/NFV र 5G Standalone कोरमा आधारित "5G Network Slicing" प्रविधिले एउटै साझा भौतिक टेलिकम पूर्वाधारमाथि के कार्य सम्भव बनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Creates multiple isolated end-to-end logical virtual networks tailored to distinct SLA profiles (e.g., eMBB high throughput, URLLC ultra-low latency, mMTC massive IoT) on shared physical hardware',
        textNe: 'एउटै भौतिक नेटवर्कमाथि भिन्न सेवा गुणस्तर (eMBB उच्च गति, URLLC अति–न्यून विलम्बता, mMTC विशाल IoT) अनुसारका पृथक् र सुरक्षित तार्किक भर्चुअल नेटवर्क (Slices) निर्माण गर्दछ',
      },
      {
        key: 'B',
        text: 'Physically cuts optical fiber cores with mechanical blades for each subscriber',
        textNe: 'प्रत्येक ग्राहकका लागि अप्टिकल फाइबर भौतिक रूपमै काटेर छुट्याउँछ',
      },
      {
        key: 'C',
        text: 'Restricts 5G towers to circuit-switched 2G voice calls only',
        textNe: '5G टावरलाई केवल 2G भ्वाइस कलमा सीमित गर्दछ',
      },
      {
        key: 'D',
        text: 'Disables encryption across all wireless base stations',
        textNe: 'सबै बेस स्टेसनमा इन्क्रिप्सन बन्द गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Network slicing partitions RAN, transport, and core resources into logically isolated virtual networks with independent SLAs—allowing eMBB, URLLC, and mMTC traffic to coexist safely.',
    explanationNe:
      'Network Slicing ले एउटै साझा भौतिक 5G पूर्वाधारमा eMBB, URLLC र mMTC जस्ता अलग–अलग आवश्यकताका लागि स्वतन्त्र भर्चुअल नेटवर्क तयार पार्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-094',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Optical Fiber Transmission & Testing',
    subtopicId: 'NTC-TEL-11',
    subtopic: 'OTDR Operation via Rayleigh Backscattering',
    question:
      'In telecom optical fiber maintenance, how does an Optical Time-Domain Reflectometer (OTDR) locate fiber breaks, fusion-splice losses, and connector reflections from a single end of the cable?',
    questionNe:
      'अप्टिकल फाइबर नेटवर्क मर्मतमा OTDR (Optical Time-Domain Reflectometer) उपकरणले केबलको एकै छेउबाट फाइबर चुँडिएको स्थान, स्प्लाइस लस र कनेक्टर परावर्तन कसरी पत्ता लगाउँछ?',
    options: [
      {
        key: 'A',
        text: 'By injecting short optical pulses and analyzing the timing and power of returning Rayleigh backscattered light and Fresnel reflections',
        textNe: 'छोटो अप्टिकल पल्स पठाएर फिर्ता आउने Rayleigh Backscattering र Fresnel परावर्तनको समय तथा शक्ति विश्लेषण गरेर',
      },
      {
        key: 'B',
        text: 'By sending high-voltage DC electricity down the glass core',
        textNe: 'काँचको कोरभित्र उच्च भोल्टेज DC करेन्ट पठाएर',
      },
      {
        key: 'C',
        text: 'By measuring acoustic sound echoes at 20 Hz',
        textNe: '२० हर्ट्जको ध्वनि प्रतिध्वनि नापेर',
      },
      {
        key: 'D',
        text: 'By digging up the entire trench physically at 1-meter intervals',
        textNe: 'प्रत्येक १ मिटरमा जमिन खनेर जाँच गरी',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'An OTDR acts like optical radar: using the round-trip time of Rayleigh backscatter and Fresnel reflection spikes plus glass refractive index, it computes exact fault distances and dB/km attenuation slopes.',
    explanationNe:
      'OTDR ले पठाइएको प्रकाश पल्सको Rayleigh Backscattering र Fresnel परावर्तन फिर्ता आउन लाग्ने समय तथा सिग्नल क्षय विश्लेषण गरी सटीक दूरी र लस पत्ता लगाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-095',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Algorithm Design Paradigms',
    subtopicId: 'NTC-DSA-09',
    subtopic: 'Dynamic Programming Prerequisites & Memoization vs Tabulation',
    question:
      'Which two structural properties MUST a problem exhibit to be solved efficiently via Dynamic Programming (DP), avoiding exponential re-computation?',
    questionNe:
      'कुनै समस्यालाई Dynamic Programming (DP) मार्फत प्रभावकारी रूपमा समाधान गर्न त्यस समस्यामा कुन दुई आधारभूत गुणहरू अनिवार्य हुनुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Optimal Substructure AND Overlapping Subproblems',
        textNe: 'Optimal Substructure र Overlapping Subproblems',
      },
      {
        key: 'B',
        text: 'NP-Completeness AND Disjoint Independent Subproblems only',
        textNe: 'NP-Completeness र असम्बद्ध उप–समस्या मात्र',
      },
      {
        key: 'C',
        text: 'Negative-weight cycles AND exponential space requirement',
        textNe: 'ऋणात्मक चक्र र एक्सपोनेन्सियल स्पेस',
      },
      {
        key: 'D',
        text: 'Strict greedy choice property without state caching',
        textNe: 'नतिजा भण्डारण नगरी केवल Greedy गुण',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'DP relies on Optimal Substructure (optimal global solutions built from optimal subproblem solutions) and Overlapping Subproblems (caching results via top-down memoization or bottom-up tabulation rather than recomputing).',
    explanationNe:
      'DP का लागि Optimal Substructure (उप–समस्याको उत्तम हलबाट मूल हल बन्ने) र Overlapping Subproblems (दोहोरिने उप–समस्याको नतिजा मेमोइज/टेबलमा राख्ने) गुण आवश्यक हुन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-096',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Graph Algorithms & Minimum Spanning Trees',
    subtopicId: 'NTC-DSA-10',
    subtopic: 'Kruskal’s (Union-Find) vs Prim’s MST Algorithm',
    question:
      'For finding a Minimum Spanning Tree (MST) in a sparse weighted undirected graph (E ≈ V), why is Kruskal’s algorithm with Disjoint-Set Union (Union-Find) particularly natural, and what is its asymptotic time complexity?',
    questionNe:
      'कम एज भएको (Sparse) भारयुक्त ग्राफमा Minimum Spanning Tree (MST) निकाल्न Disjoint-Set (Union-Find) सहितको Kruskal एल्गोरिदम किन उपयुक्त हुन्छ र यसको समय जटिलता कति हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'It sorts the E edges once and uses Union-Find with path compression/union-by-rank to avoid cycles in O(E log E) [equivalently O(E log V)] time',
        textNe: 'यसले E वटा एजलाई क्रमबद्ध गरी Union-Find द्वारा चक्र जाँच्दै O(E log E) वा O(E log V) समयमा MST बनाउँछ',
      },
      {
        key: 'B',
        text: 'It requires O(V³) adjacency matrix multiplication on every iteration',
        textNe: 'यसलाई प्रत्येक चरणमा O(V³) म्याट्रिक्स गुणन चाहिन्छ',
      },
      {
        key: 'C',
        text: 'It works only on directed graphs with negative cycles',
        textNe: 'यो ऋणात्मक चक्र भएको Directed ग्राफमा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'It executes in O(1) constant time regardless of graph size',
        textNe: 'यसले ग्राफ जतिसुकै ठुलो भए पनि O(1) समय लिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Kruskal’s algorithm sorts edges by weight in O(E log E) and checks cycle-freedom via Union-Find in near-constant O(α(V)) amortized time per edge—ideal for sparse graphs (whereas binary/Fibonacci-heap Prim’s shines on dense graphs).',
    explanationNe:
      'Kruskal ले एजहरूलाई तौलका आधारमा Sort गरी Union-Find मार्फत लुप नबनाई O(E log E) समयमा MST तयार गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-097',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Operating Systems & Virtual Memory',
    subtopicId: 'NTC-OS-07',
    subtopic: 'TLB Miss vs Page Fault Exception Handling',
    question:
      'In paged virtual memory hardware, how does a "TLB Miss" (where the valid page entry exists in the in-RAM Page Table) differ fundamentally from a "Major Page Fault"?',
    questionNe:
      'पेज्ड भर्चुअल मेमोरी प्रणालीमा "TLB Miss" (जहाँ पेज RAM को Page Table मा भेटिन्छ) र "Major Page Fault" बीचको आधारभूत भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'A TLB miss resolves in nanoseconds via a hardware/OS page-table walk in RAM, whereas a Major Page Fault traps to the OS kernel and suspends the thread for milliseconds to load the missing page from backing disk/SSD',
        textNe: 'TLB Miss केही न्यानोसेकेन्डमै RAM को Page Table हेरेर समाधान हुन्छ, जबकि Major Page Fault मा OS कर्नेलले हार्ड डिस्क/SSD बाट पेज RAM मा लोड गर्नुपर्ने भएकाले मिलिसेकेन्ड स्तरको ढिलाइ हुन्छ',
      },
      {
        key: 'B',
        text: 'A TLB miss immediately crashes the computer with a hardware reset',
        textNe: 'TLB Miss हुँदा कम्प्युटर तुरुन्त रिस्टार्ट हुन्छ',
      },
      {
        key: 'C',
        text: 'A Page Fault is faster than an L1 cache hit',
        textNe: 'Page Fault L1 क्यास हिटभन्दा छिटो हुन्छ',
      },
      {
        key: 'D',
        text: 'Both terms mean a physical CPU register parity failure',
        textNe: 'दुवैले CPU रजिस्टर खराबी जनाउँछन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'On a TLB miss, if the PTE valid bit is 1, memory translation completes purely in RAM without disk I/O. If the valid/present bit is 0 (page not in RAM), the MMU raises a Page Fault trap requiring kernel swap-in from storage.',
    explanationNe:
      'TLB Miss मा पेज RAM भित्रै रहेको Page Table बाट म्याप हुन्छ, तर पेज RAM मै नभएको अवस्थामा Page Fault भई OS ले डिस्कबाट पेज लोड गर्नुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-098',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Linux Systems Administration',
    subtopicId: 'NTC-OS-08',
    subtopic: 'Unix/Linux Octal Permissions (chmod 750)',
    question:
      'In a Linux server environment, running the command `chmod 750 deploy.sh` assigns which exact permissions to Owner, Group, and Others?',
    questionNe:
      'लिनक्स (Linux) प्रणालीमा `chmod 750 deploy.sh` कमान्ड चलाउँदा Owner, Group र Others लाई क्रमशः कस्ता अनुमति (Permissions) प्राप्त हुन्छन्?',
    options: [
      { key: 'A', text: 'Owner: rwx (read, write, execute); Group: r-x (read, execute); Others: --- (no permissions)', textNe: 'Owner: rwx; Group: r-x; Others: --- (कुनै अनुमति छैन)' },
      { key: 'B', text: 'Owner: r-x; Group: rwx; Others: r--', textNe: 'Owner: r-x; Group: rwx; Others: r--' },
      { key: 'C', text: 'Owner: rw-; Group: r--; Others: --x', textNe: 'Owner: rw-; Group: r--; Others: --x' },
      { key: 'D', text: 'Everyone gets full read, write, and execute permissions', textNe: 'सबैलाई पूर्ण rwx अनुमति मिल्छ' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Octal weights are read=4, write=2, execute=1. Thus 7 = 4+2+1 (`rwx` for Owner), 5 = 4+0+1 (`r-x` for Group), and 0 = `---` (no access for Others).',
    explanationNe:
      'अक्टल मानमा r=४, w=२, x=१ हुने भएकाले ७=rwx (Owner), ५=r-x (Group) र ०=--- (Others) हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-099',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Database Concurrency Control',
    subtopicId: 'NTC-DB-06',
    subtopic: 'MVCC (Multi-Version Concurrency Control) Non-Blocking Reads',
    question:
      'Used in PostgreSQL, Oracle, and InnoDB, how does Multi-Version Concurrency Control (MVCC) allow readers and writers to execute concurrently with minimal lock contention?',
    questionNe:
      'PostgreSQL, Oracle र InnoDB मा प्रयोग हुने Multi-Version Concurrency Control (MVCC) ले Read र Write ट्रान्जेक्सनहरूलाई एकअर्कालाई ब्लक नगरी समानान्तर रूपमा कसरी चल्न दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'By retaining multiple timestamped/transaction-ID versions of modified tuples so each reader observes a consistent snapshot without acquiring shared read locks that block writers (or being blocked by writers)',
        textNe: 'डाटा अद्यावधिक गर्दा पुरानो संस्करण सुरक्षित राखी प्रत्येक पाठकलाई स्थिर स्न्यापसट देखाइन्छ, जसले गर्दा Readers ले Writers लाई र Writers ले Readers लाई रोक्दैनन्',
      },
      {
        key: 'B',
        text: 'By locking the entire database table globally for every SELECT query',
        textNe: 'हरेक SELECT क्वेरीमा सम्पूर्ण टेबल लक गरेर',
      },
      {
        key: 'C',
        text: 'By discarding transaction logs and permitting dirty reads everywhere',
        textNe: 'ट्रान्जेक्सन लग हटाएर Dirty Read अनुमति दिएर',
      },
      {
        key: 'D',
        text: 'By restricting SQL databases to single-threaded execution',
        textNe: 'डाटाबेसलाई एकल–थ्रेडमा सीमित गरेर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'MVCC guarantees "readers do not block writers, and writers do not block readers" by storing tuple version visibility metadata (xmin/xmax or undo logs) tied to transaction snapshots.',
    explanationNe:
      'MVCC मा डाटाका बहु–संस्करण राखिनाले प्रत्येक ट्रान्जेक्सनले आफ्नो समयको सुसंगत स्न्यापसट पढ्न पाउँछ र Read–Write बीच लक अवरोध कम हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-100',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Distributed Transactions',
    subtopicId: 'NTC-DB-07',
    subtopic: 'Two-Phase Commit (2PC) Blocking Problem',
    question:
      'What is the well-known fault-tolerance weakness of the classical Two-Phase Commit (2PC) atomic commit protocol in distributed databases?',
    questionNe:
      'वितरित डाटाबेसमा परम्परागत Two-Phase Commit (2PC) प्रोटोकलको प्रमुख Fault-Tolerance कमजोरी के हो?',
    options: [
      {
        key: 'A',
        text: '2PC is a blocking protocol: if the Coordinator crashes after participants vote "YES" (Prepared) and before sending Commit/Abort, participants remain indefinitely blocked holding locks',
        textNe: 'यो Blocking प्रोटोकल हो: सहभागीहरूले "YES" (Prepared) भनिसकेपछि Coordinator क्र्यास भएमा निर्णय नआउन्जेल सहभागीहरू लक समातेर अनिश्चितकाल अड्किन्छन्',
      },
      {
        key: 'B',
        text: '2PC cannot execute across more than one CPU core on a single laptop',
        textNe: '2PC एउटै ल्यापटपबाहेक अन्यत्र चल्दैन',
      },
      {
        key: 'C',
        text: '2PC uses UDP multicast without acknowledgments',
        textNe: '2PC ले ACK बिनाको UDP प्रयोग गर्दछ',
      },
      {
        key: 'D',
        text: '2PC guarantees zero latency across intercontinental WANs',
        textNe: '2PC ले शून्य विलम्बता ग्यारेन्टी गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Because a participant that voted YES cannot unilaterally decide to commit or abort without knowing whether another participant failed or the coordinator already logged commit, a coordinator crash leaves prepared participants blocked until recovery.',
    explanationNe:
      'Phase 1 मा Prepared भइसकेका सहभागी नोडहरूले Coordinator क्र्यास भएमा स्वतन्त्र निर्णय लिन नसक्ने भएकाले लक समातेर अड्किरहने (Blocking) समस्या 2PC मा रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-101',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'CPU Cache & Memory Architecture',
    subtopicId: 'NTC-COA-09',
    subtopic: 'Cache Mapping Associativity & Conflict Miss Reduction',
    question:
      'When upgrading a fixed-capacity CPU L1 cache from Direct-Mapped (1-way) to 4-way Set-Associative (keeping total cache size and block size unchanged), which specific category of cache misses ("3Cs") decreases?',
    questionNe:
      'कुल साइज र ब्लक साइज उही राखी CPU L1 क्यासलाई Direct-Mapped (1-way) बाट 4-way Set-Associative बनाउँदा "3Cs" मध्ये कुन प्रकारको Cache Miss घट्दछ?',
    options: [
      { key: 'A', text: 'Conflict Misses (collision misses)', textNe: 'Conflict Misses' },
      { key: 'B', text: 'Compulsory (Cold-start) Misses', textNe: 'Compulsory (Cold) Misses' },
      { key: 'C', text: 'Capacity Misses (requires larger total cache size)', textNe: 'Capacity Misses' },
      { key: 'D', text: 'None; associativity increases conflict misses', textNe: 'कुनै पनि घट्दैन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Among the 3Cs (Compulsory, Capacity, Conflict): increasing associativity lets multiple blocks mapping to the same set coexist, slashing Conflict misses (whereas Compulsory misses depend on block size/prefetching and Capacity misses depend on total cache bytes).',
    explanationNe:
      'Set-Associativity बढाउँदा एउटै सेटमा म्याप हुने धेरै ब्लक सँगै रहन सक्ने भएकाले Conflict Misses घट्दछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-102',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Digital Logic Minimization',
    subtopicId: 'NTC-COA-09',
    subtopic: 'Karnaugh Map Don’t-Care (X) Conditions',
    question:
      'When simplifying a Boolean combinational circuit with a Karnaugh Map (K-map), how should "Don’t-Care" cells (marked X) be treated to achieve the minimal Sum-of-Products (SOP) expression?',
    questionNe:
      'Karnaugh Map (K-map) प्रयोग गरी बुलियन फङ्सनलाई न्यूनतम Sum-of-Products (SOP) रूपमा सरलीकरण गर्दा "Don’t-Care" (X) कक्षहरूलाई कसरी उपयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Include an X cell as 1 ONLY if it helps form a larger power-of-two grouping around existing 1s; ignore remaining Xs (never create a group of Xs alone)',
        textNe: 'पहिले रहेका १ हरूको ठुलो (२ को घात आकारको) समूह बनाउन मद्दत पुग्ने भए मात्र X लाई १ मानेर समेट्ने, तर केवल X मात्रको छुट्टै समूह नबनाउने',
      },
      {
        key: 'B',
        text: 'Every X cell must always be grouped even if no 1s are inside the group',
        textNe: 'कुनै १ नभए पनि हरेक X को अनिवार्य छुट्टै समूह बनाउनैपर्छ',
      },
      {
        key: 'C',
        text: 'All X cells must strictly be forced to 0 so grouping stays small',
        textNe: 'सबै X लाई सधैँ ० मानेर सानो समूह बनाइन्छ',
      },
      {
        key: 'D',
        text: 'X cells indicate illegal clock frequency glitches that cannot be synthesized',
        textNe: 'X ले सर्किट नै बन्न नसक्ने त्रुटि जनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Don’t-Care minterms correspond to input combinations that never occur; selectively treating them as 1s expands prime implicants covering true 1s to eliminate extra literals, while leftover Xs are treated as 0s.',
    explanationNe:
      'Don’t-Care अवस्थाहरू वास्तविक १ समेट्ने समूहलाई ठुलो बनाई लिटरल घटाउन सहयोगी हुँदा मात्र १ मानिन्छन्; अनावश्यक X लाई ० छाडिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-103',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSP',
    topic: 'Digital Signal Processing & ADC',
    subtopicId: 'NTC-DSP-03',
    subtopic: 'Uniform PCM Quantization SQNR Formula (~6.02N + 1.76 dB)',
    question:
      'For a full-scale sinusoidal analog signal uniformly quantized by an N-bit Analog-to-Digital Converter (ADC), by approximately how many decibels (dB) does the Signal-to-Quantization-Noise Ratio (SQNR) improve for each additional quantization bit?',
    questionNe:
      'एकसमान (Uniform) N–बिट ADC बाट पूर्ण–स्केल साइन वेभ सिग्नल Quantize गर्दा प्रत्येक १ थप बिट थपिँदा Signal-to-Quantization-Noise Ratio (SQNR) करिब कति डेसिबल (dB) ले बढ्दछ?',
    options: [
      { key: 'A', text: '~1.5 dB per bit', textNe: 'करिब १.५ dB प्रति बिट' },
      { key: 'B', text: '~3.01 dB per bit', textNe: 'करिब ३.०१ dB प्रति बिट' },
      { key: 'C', text: '~6.02 dB per bit (from SQNR ≈ 6.02N + 1.76 dB)', textNe: 'करिब ६.०२ dB प्रति बिट (SQNR ≈ 6.02N + 1.76 dB)' },
      { key: 'D', text: '~12.0 dB per bit', textNe: 'करिब १२.० dB प्रति बिट' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Uniform N-bit PCM quantization of a full-scale sinusoid yields SQNR_dB ≈ 6.02N + 1.76 dB, meaning every extra bit quadruples quantization levels’ power efficiency (+6.02 dB).',
    explanationNe:
      'साइन वेभ सिग्नलका लागि SQNR ≈ 6.02N + 1.76 dB हुने भएकाले प्रत्येक अतिरिक्त बिटले करिब ६.०२ dB सुधार दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-104',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SEC',
    topic: 'Applied Cryptography & Network Security',
    subtopicId: 'NTC-SEC-06',
    subtopic: 'Hybrid Encryption in TLS (Asymmetric Key Exchange + Symmetric Bulk Cipher)',
    question:
      'Why does TLS (HTTPS) use a hybrid cryptographic design—combining asymmetric primitives (ECDHE/ECDSA/RSA) during the handshake with symmetric authenticated encryption (AES-GCM/ChaCha20-Poly1305) for application data—rather than encrypting all bulk traffic directly with RSA?',
    questionNe:
      'TLS (HTTPS) मा सम्पूर्ण डाटा सिधै RSA ले इन्क्रिप्ट नगरी Handshake मा Asymmetric (ECDHE/RSA) र मुख्य डाटा पठाउन Symmetric AEAD (AES-GCM/ChaCha20-Poly1305) प्रयोग गर्ने हाइब्रिड प्रणाली किन अपनाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'Asymmetric cryptography solves key distribution & authentication over untrusted networks, while symmetric AEAD ciphers are orders of magnitude faster for bulk data and provide integrity/authentication',
        textNe: 'Asymmetric प्रविधिले असुरक्षित नेटवर्कमा साँचो आदानप्रदान र प्रमाणीकरण गर्छ भने Symmetric AEAD साइफरले हजारौँ गुणा छिटो गतिमा मुख्य डाटाको गोपनीयता र अखण्डता सुरक्षा दिन्छ',
      },
      {
        key: 'B',
        text: 'Because AES is incapable of encrypting text longer than 16 bytes',
        textNe: 'AES ले १६ बाइटभन्दा लामो डाटा इन्क्रिप्ट गर्न नसक्ने भएकाले',
      },
      {
        key: 'C',
        text: 'Because ECDHE sends the private key in plaintext over port 80',
        textNe: 'ECDHE ले प्राइभेट साँचो प्लेनटेक्स्टमा पठाउने भएकाले',
      },
      {
        key: 'D',
        text: 'Because asymmetric keys cannot be verified using X.509 certificates',
        textNe: 'Asymmetric साँचो X.509 प्रमाणपत्रबाट जाँच्न नमिल्ने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Public-key modular arithmetic/EC operations are computationally expensive and size-bounded; TLS uses asymmetric certs + ECDHE to authenticate and derive ephemeral symmetric session keys, then switches to hardware-accelerated AES-GCM or ChaCha20-Poly1305.',
    explanationNe:
      'पब्लिक–की गणित धीमा हुने भएकाले Handshake मा साँचो स्थापना र प्रमाणीकरण गरी त्यसपछि उच्च गतिको Symmetric AEAD बाट वास्तविक डाटा इन्क्रिप्ट गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-105',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Distributed APIs & Microservices',
    subtopicId: 'NTC-SE-07',
    subtopic: 'gRPC (HTTP/2 + Protocol Buffers) vs JSON REST APIs',
    question:
      'For high-throughput internal microservice-to-microservice RPCs, why does gRPC typically outperform traditional JSON-over-HTTP/1.1 REST endpoints?',
    questionNe:
      'माइक्रोसर्भिसहरूबीचको उच्च–गतिको आन्तरिक सञ्चारका लागि परम्परागत JSON-over-HTTP/1.1 REST को तुलनामा gRPC ले किन प्रायः उच्च प्रदर्शन (Performance) दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'gRPC runs over HTTP/2 (multiplexed bidirectional streams & HPACK header compression) and serializes strongly typed messages in compact binary Protocol Buffers rather than verbose text JSON',
        textNe: 'gRPC ले HTTP/2 (मल्टिप्लेक्सिङ र हेडर कम्प्रेसन) र छरितो बाइनरी Protocol Buffers प्रयोग गर्ने भएकाले पाठ्यात्मक JSON भन्दा कम पेलोड र कम CPU खर्च हुन्छ',
      },
      {
        key: 'B',
        text: 'gRPC transmits uncompressed XML documents over SMTP email',
        textNe: 'gRPC ले SMTP इमेलमार्फत XML पठाउने भएकाले',
      },
      {
        key: 'C',
        text: 'gRPC bypasses TCP/IP completely and runs directly on Ethernet ARP frames',
        textNe: 'gRPC ले TCP/IP छोडेर सिधै ARP फ्रेममा चल्ने भएकाले',
      },
      {
        key: 'D',
        text: 'gRPC enforces 10-second sleep intervals between every RPC call',
        textNe: 'gRPC ले हरेक कलबीच १० सेकेन्ड रोक्ने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Combining HTTP/2 stream multiplexing (avoiding head-of-line HTTP/1.1 connection blocking) with compact schema-driven binary Protobuf encoding gives gRPC lower latency and bandwidth overhead for internal service meshes.',
    explanationNe:
      'HTTP/2 को बाइनरी मल्टिप्लेक्सिङ र Protocol Buffers को संकुचित बाइनरी सिरियलाइजेसनका कारण gRPC ले आन्तरिक सेवाहरूबीच उच्च गति र कम ब्यान्डविथ खपत दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
