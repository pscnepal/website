import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH4_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-562',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Science, Space & Innovation',
    subtopicId: 'CA-NAT-06',
    subtopic: 'NepaliSat-1 & Space Milestones',
    question:
      'Launched into low Earth orbit in April 2019 (4 Baisakh 2076 BS) under NAST and Japan’s Kyushu Institute of Technology BIRDS-3 project, what was the official name of Nepal’s first-ever CubeSat nanosatellite?',
    questionNe:
      'नास्ट (NAST) र जापानको क्युसु इन्स्टिच्युट अफ टेक्नोलोजीको सहकार्यमा वि.सं. २०७६ वैशाख ४ गते अन्तरिक्षमा प्रक्षेपण गरिएको नेपालको इतिहासको पहिलो भू–उपग्रह (Nanosatellite) को नाम के हो?',
    options: [
      { key: 'A', text: 'NepaliSat-1', textNe: 'नेपाली स्याट–१ (NepaliSat-1)' },
      { key: 'B', text: 'Sagarmatha-1', textNe: 'सगरमाथा–१' },
      { key: 'C', text: 'GarudaSat-2', textNe: 'गरुड स्याट–२' },
      { key: 'D', text: 'Himalaya-X', textNe: 'हिमालय–X' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Built by Nepali engineers Abhas Maskey and Hariram Shrestha with NAST support, NepaliSat-1 launched on 17 April 2019 and was deployed from the ISS, paving the way for indigenous follow-on satellite projects like Munal.',
    explanationNe:
      'नेपाली इन्जिनियर आभास मास्के र हरिराम श्रेष्ठद्वारा निर्मित तथा नास्टको पहलमा सन् २०१९ अप्रिल १७ (२०७६ वैशाख ४) मा प्रक्षेपित "नेपाली स्याट–१" नेपालको पहिलो भू–उपग्रह हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Academy of Science & Technology (NAST) Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-563',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-05',
    subtopic: 'Inaugural Nepal Premier League (NPL 2081)',
    question:
      'Which franchise cricket team won the inaugural 2024/2081 BS edition of the Nepal Premier League (NPL) organized by the Cricket Association of Nepal (CAN), defeating Sudurpashchim Royals in the final at TU Cricket Ground?',
    questionNe:
      'नेपाल क्रिकेट सङ्घ (CAN) द्वारा वि.सं. २०८१ मङ्सिर–पुसमा आयोजित पहिलो "नेपाल प्रिमियर लिग (NPL)" को फाइनलमा सुदूरपश्चिम रोयल्सलाई पराजित गर्दै प्रथम उपाधि कुन टोलीले जित्यो?',
    options: [
      { key: 'A', text: 'Janakpur Bolts', textNe: 'जनकपुर बोल्ट्स' },
      { key: 'B', text: 'Kathmandu Gurkhas', textNe: 'काठमाडौँ गोर्खाज' },
      { key: 'C', text: 'Pokhara Avengers', textNe: 'पोखरा एभेन्जर्स' },
      { key: 'D', text: 'Biratnagar Kings', textNe: 'विराटनगर किङ्स' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Janakpur Bolts defeated Sudurpashchim Royals by 5 wickets in the final on 6 Poush 2081 BS (21 Dec 2024) at Kirtipur to lift the maiden Nepal Premier League trophy.',
    explanationNe:
      'वि.सं. २०८१ पुस ६ मा कीर्तिपुरस्थित त्रिवि क्रिकेट मैदानमा सम्पन्न फाइनलमा सुदूरपश्चिम रोयल्सलाई ५ विकेटले हराउँदै "जनकपुर बोल्ट्स" पहिलो NPL च्याम्पियन बनेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Cricket Association of Nepal (CAN) — NPL 2081 Digest',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-564',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-06',
    subtopic: 'SAFF Women’s Championship 2024 (Kathmandu)',
    question:
      'During the 2024 SAFF Women’s Championship hosted at Dasharath Rangashala in Kathmandu, which defending champion nation defeated host Nepal 2–1 in the final match?',
    questionNe:
      'काठमाडौँको दशरथ रङ्गशालामा सम्पन्न २०२४ साफ महिला च्याम्पियनसिप (SAFF Women’s Championship) को फाइनलमा आयोजक नेपाललाई २–१ गोलले पराजित गर्दै कुन राष्ट्रले उपाधि रक्षा गऱ्यो?',
    options: [
      { key: 'A', text: 'India', textNe: 'भारत' },
      { key: 'B', text: 'Bangladesh', textNe: 'बङ्गलादेश' },
      { key: 'C', text: 'Bhutan', textNe: 'भुटान' },
      { key: 'D', text: 'Sri Lanka', textNe: 'श्रीलङ्का' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Bangladesh edged Nepal 2–1 in the packed Dasharath Stadium final on 30 October 2024 to retain the SAFF Women’s Championship title.',
    explanationNe:
      'सन् २०२४ अक्टोबर ३० मा दशरथ रङ्गशालामा भएको फाइनलमा नेपाललाई २–१ ले पराजित गर्दै बङ्गलादेशले लगातार दोस्रो पटक साफ महिला च्याम्पियनसिप जितेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'SAFF & ANFA Regional Football Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-565',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENG',
    topic: 'Clean Energy & Hydropower Milestones',
    subtopicId: 'CA-ENG-04',
    subtopic: 'Storage (Reservoir) Hydropower Projects',
    question:
      'Unlike Run-of-River (RoR) hydro projects whose winter generation drops sharply, which operational project in Makwanpur (Kulekhani I, II, III) stands as Nepal’s sole major operational STORAGE/RESERVOIR hydropower cascade, and which 1,200 MW project is designed as Nepal’s largest planned storage reservoir?',
    questionNe:
      'नदी प्रवाही (Run-of-River) बाहेक हिउँदमा समेत विद्युत् सन्तुलन कायम राख्ने नेपालको हाल सञ्चालनमा रहेको प्रमुख जलाशययुक्त आयोजना कुन हो र १,२०० मेगावाट क्षमताको प्रस्तावित सबैभन्दा ठूलो जलाशययुक्त आयोजना कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Operational: Kulekhani (Indrasarobar); Planned 1,200 MW Storage: Budhigandaki Hydroelectric Project',
        textNe: 'सञ्चालित: कुलेखानी (इन्द्रसरोवर); प्रस्तावित १,२०० मे.वा.: बूढीगण्डकी जलाशययुक्त आयोजना',
      },
      {
        key: 'B',
        text: 'Operational: Middle Marsyangdi; Planned: Tinau Micro-Hydro',
        textNe: 'सञ्चालित: मध्य मर्स्याङ्दी; प्रस्तावित: तिनाउ',
      },
      {
        key: 'C',
        text: 'Operational: Trishuli; Planned: Phewa Canal',
        textNe: 'सञ्चालित: त्रिशूली; प्रस्तावित: फेवा नहर',
      },
      {
        key: 'D',
        text: 'Operational: Kali Gandaki A; Planned: Sun Koshi Diversion',
        textNe: 'सञ्चालित: कालीगण्डकी ए; प्रस्तावित: सुनकोशी डाइभर्सन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Kulekhani (Indrasarobar reservoir, Makwanpur) remains Nepal’s critical operational storage cascade, while the 1,200 MW Budhigandaki project (Gorkha/Dhading) is prioritized alongside Dudhkoshi and Tanahu to secure dry-season grid stability.',
    explanationNe:
      'मकवानपुरको कुलेखानी (इन्द्रसरोवर) नेपालको सञ्चालनमा रहेको प्रमुख जलाशययुक्त आयोजना हो भने गोर्खा–धादिङ सीमाको १,२०० मेगावाट क्षमताको बूढीगण्डकी सबैभन्दा ठूलो प्रस्तावित जलाशययुक्त आयोजना हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Electricity Authority (NEA) — Annual Generation Brief',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-566',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-LDC',
    topic: 'LDC Graduation & Trade Diplomacy',
    subtopicId: 'CA-LDC-04',
    subtopic: 'Nepal WTO Accession Milestone',
    question:
      'On 23 April 2004 (11 Baisakh 2061 BS), Nepal achieved a global multilateral trade milestone by becoming the FIRST Least Developed Country (LDC) to join the World Trade Organization (WTO) through full accession negotiations as its:',
    questionNe:
      'सन् २००४ अप्रिल २३ (वि.सं. २०६१ वैशाख ११) मा पूर्ण वार्ता प्रक्रियाबाट विश्व व्यापार सङ्गठन (WTO) को सदस्यता प्राप्त गर्ने पहिलो अतिकम विकसित राष्ट्र (LDC) बन्दा नेपाल WTO को कतिऔँ सदस्य राष्ट्र बनेको थियो?',
    options: [
      { key: 'A', text: '147th member', textNe: '१४७ औँ सदस्य' },
      { key: 'B', text: '75th member', textNe: '७५ औँ सदस्य' },
      { key: 'C', text: '164th member', textNe: '१६४ औँ सदस्य' },
      { key: 'D', text: '193rd member', textNe: '१९३ औँ सदस्य' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal officially acceded to the WTO on 23 April 2004 as its 147th member (and the first LDC to enter via the Uruguay Round Article XII negotiation protocol).',
    explanationNe:
      'नेपाल सन् २००४ अप्रिल २३ (२०६१ वैशाख ११) मा विश्व व्यापार सङ्गठन (WTO) को १४७ औँ सदस्य राष्ट्र बनेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Industry, Commerce & Supplies — Trade Brief',
    sourcePath: '/materials/mof-economic-survey.pdf',
  },
  {
    id: 'PSC-CA-567',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-PLN',
    topic: 'Planning & Economic Policy',
    subtopicId: 'CA-PLN-04',
    subtopic: '16th Plan Social & Life Expectancy Targets',
    question:
      'Under the human-development targets of Nepal’s Sixteenth Periodic Plan (FY 2081/82–2085/86), from the baseline of 71.3 years and 76.2%, what are the Plan’s 2085/86 targets for Average Life Expectancy and Overall Literacy Rate respectively?',
    questionNe:
      'नेपालको सोह्रौँ आवधिक योजना (आ.व. २०८१/८२–२०८५/८६) ले आधार वर्षमा रहेको ७१.३ वर्ष औसत आयु र ७६.२% साक्षरता दरलाई योजना अवधि (२०८५/८६) को अन्त्यसम्ममा क्रमशः कति पुऱ्याउने लक्ष्य राखेको छ?',
    options: [
      { key: 'A', text: 'Life expectancy: 73 years; Literacy rate: 85%', textNe: 'औसत आयु: ७३ वर्ष; साक्षरता दर: ८५%' },
      { key: 'B', text: 'Life expectancy: 82 years; Literacy rate: 100%', textNe: 'औसत आयु: ८२ वर्ष; साक्षरता दर: १००%' },
      { key: 'C', text: 'Life expectancy: 68 years; Literacy rate: 70%', textNe: 'औसत आयु: ६८ वर्ष; साक्षरता दर: ७०%' },
      { key: 'D', text: 'Life expectancy: 78 years; Literacy rate: 98%', textNe: 'औसत आयु: ७८ वर्ष; साक्षरता दर: ९८%' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The 16th Plan targets lifting average life expectancy at birth from 71.3 to 73 years, raising overall literacy (5+ yrs) from 76.2% to 85%, and elevating Nepal’s HDI from 0.601 toward 0.650.',
    explanationNe:
      'सोह्रौँ योजनाले नेपालीको औसत आयु ७१.३ वर्षबाट ७३ वर्ष, साक्षरता दर ७६.२% बाट ८५% र मानव विकास सूचकाङ्क ०.६०१ बाट ०.६५० पुऱ्याउने सामाजिक लक्ष्य निर्धारण गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Planning Commission (NPC) — 16th Periodic Plan',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-CA-568',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECON',
    topic: 'Monetary Policy & Central Banking',
    subtopicId: 'CA-ECON-04',
    subtopic: 'NRB Nepal Green Finance Taxonomy 2024',
    question:
      'Issued by Nepal Rastra Bank in October 2024 (Kartik 2081 BS), what is the core regulatory purpose of the "Nepal Green Finance Taxonomy"?',
    questionNe:
      'नेपाल राष्ट्र बैंकले सन् २०२४ अक्टोबर (वि.सं. २०८१ कात्तिक) मा जारी गरेको "नेपाल हरित वित्त वर्गीकरण" (Nepal Green Finance Taxonomy) को मुख्य नियामकीय उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'To define standardized criteria classifying environmentally sustainable economic activities, guide climate-aligned bank lending/green bonds, and prevent greenwashing',
        textNe: 'वातावरणीय रूपमा दिगो आर्थिक गतिविधि, जलवायु–मैत्री बैंक कर्जा र हरित बन्डको मापदण्ड तोकी हरित लगानीमा पारदर्शिता र "ग्रीनवासिङ" नियन्त्रण गर्न',
      },
      {
        key: 'B',
        text: 'To ban commercial banks from lending to hydroelectric plants',
        textNe: 'जलविद्युत् क्षेत्रमा बैंक कर्जा प्रतिबन्ध लगाउन',
      },
      {
        key: 'C',
        text: 'To replace Nepali paper currency notes exclusively with green plastic coins',
        textNe: 'कागजी नोट हटाएर हरियो प्लास्टिक सिक्का चलाउन',
      },
      {
        key: 'D',
        text: 'To abolish statutory Cash Reserve Ratio (CRR) requirements',
        textNe: 'अनिवार्य नगद अनुपात (CRR) खारेज गर्न',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal’s first Green Finance Taxonomy establishes clear green/amber/ineligible sector thresholds for Banks and Financial Institutions (BFIs), supporting clean energy, EVs, sustainable agriculture, and climate adaptation finance.',
    explanationNe:
      'नेपाल हरित वित्त वर्गीकरणले बैंक तथा वित्तीय संस्थाहरूलाई नवीकरणीय ऊर्जा, विद्युतीय यातायात र दिगो कृषिमा हरित कर्जा प्रवाह गर्न स्पष्ट मापदण्ड प्रदान गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Nepal Green Finance Taxonomy (2024)',
    sourcePath: '/materials/nrb-monetary-policy-2083-84.pdf',
  },
  {
    id: 'PSC-CA-569',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Foreign Policy & Multilateral Forums',
    subtopicId: 'CA-INT-05',
    subtopic: 'Nepal–China BRI Cooperation Framework 2024',
    question:
      'Signed in Beijing on 4 December 2024 (19 Mangsir 2081 BS), the Nepal–China "Framework for Belt and Road Cooperation" advances bilateral connectivity projects primarily through which mutually agreed financing terminology?',
    questionNe:
      'वि.सं. २०८१ मङ्सिर १९ (डिसेम्बर ४, २०२४) मा बेइजिङमा हस्ताक्षरित नेपाल–चीन "बेल्ट एण्ड रोड सहकार्य ढाँचा" (BRI Cooperation Framework) मा परियोजना लगानीका लागि कुन सहमतीय शब्दावली अपनाइएको छ?',
    options: [
      { key: 'A', text: 'Aid financing / grant-and-technical cooperation modalities (सहायता वित्तीयकरण)', textNe: 'सहायता वित्तीयकरण (Aid Financing) तथा अनुदान–प्राविधिक सहकार्य ढाँचा' },
      { key: 'B', text: 'Mandatory 12% short-term commercial military loans', textNe: 'अनिवार्य १२% व्यावसायिक सैन्य ऋण' },
      { key: 'C', text: 'Sovereign equity surrender of customs offices', textNe: 'भन्सार कार्यालयको स्वामित्व हस्तान्तरण' },
      { key: 'D', text: 'Exclusive maritime shipping tariffs', textNe: 'सामुद्रिक ढुवानी कर मात्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Following the 2017 MoU, the December 2024 BRI Cooperation Framework introduced "aid financing" language aligned with Nepal’s priority for grants/concessional assistance across 10 identified connectivity and infrastructure projects.',
    explanationNe:
      '२०७४ को समझदारीपत्रपछि २०८१ मङ्सिर १९ मा हस्ताक्षरित BRI सहकार्य ढाँचामा नेपालको अनुदान तथा सहुलियत प्राथमिकताअनुसार "सहायता वित्तीयकरण" (Aid Financing) मार्फत १० परियोजना अघि बढाउने सहमति भएको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs (MoFA) — Bilateral Releases (2081)',
    sourcePath: '/materials/mofa-foreign-policy-brief.pdf',
  },
  {
    id: 'PSC-CA-570',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Social Protection & Food Sovereignty',
    subtopicId: 'CA-NAT-07',
    subtopic: 'Right to Food & Food Sovereignty Act 2075',
    question:
      'Implementing Article 36 of the Constitution, the "Right to Food and Food Sovereignty Act, 2075" obligates federal, provincial, and local governments to ensure:',
    questionNe:
      'संविधानको धारा ३६ को कार्यान्वयनका लागि जारी "खाद्य अधिकार तथा खाद्य सम्प्रभुतासम्बन्धी ऐन, २०७५" ले तीनै तहका सरकारलाई मुख्यतः कुन दायित्व तोकेको छ?',
    options: [
      {
        key: 'A',
        text: 'Protection against hunger, emergency food reserves, farmer registration/classification, and protection of indigenous agricultural seeds',
        textNe: 'भोकमरीबाट सुरक्षा, आपत्कालीन खाद्य भण्डारण, किसानको पहिचान तथा वर्गीकरण र रैथाने कृषि बीउबिजनको संरक्षण',
      },
      {
        key: 'B',
        text: 'Mandatory substitution of all domestic crops with imported packaged foods',
        textNe: 'स्वदेशी बाली मासेर आयातित प्रशोधित खाद्यमात्र प्रयोग गर्ने',
      },
      {
        key: 'C',
        text: 'Criminalizing smallholder farmers who save heritage seeds',
        textNe: 'स्थानीय बीउ जोगाउने किसानलाई दण्डित गर्ने',
      },
      {
        key: 'D',
        text: 'Eliminating agricultural extension services at local wards',
        textNe: 'स्थानीय तहबाट कृषि सेवा खारेज गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Right to Food and Food Sovereignty Act, 2075 operationalizes Article 36 by guaranteeing freedom from starvation, strategic food banks, farmer identity cards, and protection of local agro-biodiversity.',
    explanationNe:
      'खाद्य अधिकार तथा खाद्य सम्प्रभुता ऐन, २०७५ ले भोकमरीबाट नागरिकको जीवन रक्षा, रणनीतिक खाद्य भण्डार, किसान परिचयपत्र तथा रैथाने बीउ संरक्षण सुनिश्चित गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Right to Food and Food Sovereignty Act, 2075',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-571',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Nepal Parichaya & National Updates',
    subtopicId: 'CA-NAT-08',
    subtopic: 'TX2 Tiger Conservation Achievement',
    question:
      'Exceeding the global TX2 pledge to double wild tiger numbers from its 2009 baseline (121 tigers), what milestone Bengal tiger population did Nepal record in its National Tiger Survey (centered in Chitwan & Bardiya)?',
    questionNe:
      'सन् २००९ को आधारसङ्ख्या (१२१ बाघ) लाई दोब्बर बनाउने विश्वव्यापी "TX2" लक्ष्य पार गर्दै नेपालको राष्ट्रिय बाघ गणना प्रतिवेदनले नेपालमा पाटे बाघको सङ्ख्या कति पुगेको देखाएको छ?',
    options: [
      { key: 'A', text: '235 tigers', textNe: '२३५ वटा' },
      { key: 'B', text: '355 tigers', textNe: '३५५ वटा' },
      { key: 'C', text: '150 tigers', textNe: '१५० वटा' },
      { key: 'D', text: '520 tigers', textNe: '५२० वटा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Nepal nearly tripled its wild Bengal tiger population from 121 (2009) to 355 in the 2022 National Survey (led by Chitwan NP with 128 and Bardiya NP with 125), earning international conservation acclaim.',
    explanationNe:
      'चितवन (१२८) र बर्दिया (१२५) राष्ट्रिय निकुञ्जको प्रमुख योगदानसहित नेपालमा पाटे बाघको सङ्ख्या १२१ बाट लगभग तेब्बर भई ३५५ पुगेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'DNPWC National Tiger & Prey Survey — DoIB Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-572',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-DIG',
    topic: 'Digital Public Infrastructure',
    subtopicId: 'CA-DIG-04',
    subtopic: 'Cross-Border QR Interoperability',
    question:
      'Which payment interoperability milestone launched in 2024 enables tourists and merchants between Nepal and India (via Fonepay / NCHL NepalPAY QR and NPCI International UPI) to settle retail transactions directly in real time via mobile QR?',
    questionNe:
      'नेपाल र भारतबीच सन् २०२४ मा सुरु भएको कुन डिजिटल भुक्तानी अन्तर–आबद्धता (Interoperability) सेवाले दुवै देशका नागरिक तथा पर्यटकलाई मोबाइल QR मार्फत प्रत्यक्ष सीमापार खुद्रा भुक्तानी गर्न सम्भव बनाएको छ?',
    options: [
      {
        key: 'A',
        text: 'Cross-Border QR Merchant Payment integration linking Nepal’s QR networks (Fonepay / NepalPAY QR) with India’s UPI (NPCI)',
        textNe: 'नेपालको QR प्रणाली (Fonepay / NepalPAY QR) र भारतको UPI (NPCI) बीचको सीमापार QR भुक्तानी सेवा',
      },
      {
        key: 'B',
        text: 'Physical paper cheque clearing at border police posts',
        textNe: 'सीमा चौकीमा कागजी चेक साटफेर सेवा',
      },
      {
        key: 'C',
        text: 'Mandatory gold bullion barter settlement',
        textNe: 'सुन सट्टापट्टा प्रणाली',
      },
      {
        key: 'D',
        text: 'Postal money order telegraphy only',
        textNe: 'हुलाक टेलिग्राफ मनिअर्डर मात्र',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Launched in early 2024 following NRB–RBI policy facilitation, cross-border UPI–Fonepay/NepalPAY QR interoperability (alongside Alipay+ integrations) boosted formal retail tourism receipts and digital payments.',
    explanationNe:
      'नेपाल राष्ट्र बैंक र भारतीय रिजर्भ बैंकको समन्वयमा सुरु भएको Fonepay/NepalPAY QR र भारतीय UPI बीचको अन्तर–आबद्धताले सीमापार डिजिटल भुक्तानी र पर्यटन व्यापार सहज बनाएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Payment Systems Oversight Updates',
    sourcePath: '/materials/digital-nepal-framework.pdf',
  },
  {
    id: 'PSC-CA-573',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Nayab Subba / Section Officer / Kharidar target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Days & Institutional Milestones',
    subtopicId: 'CA-NAT-09',
    subtopic: 'Civil Service Day (Bhadra 22)',
    question:
      'Why does the Government of Nepal celebrate National Civil Service Day (निजामती सेवा दिवस) every year on 22 Bhadra?',
    questionNe:
      'नेपाल सरकारले प्रत्येक वर्ष भाद्र २२ गतेका दिन किन "निजामती सेवा दिवस" मनाउने गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'To commemorate the promulgation of Nepal’s first-ever Civil Service Act on 22 Bhadra 2013 BS under Prime Minister Tanka Prasad Acharya',
        textNe: 'तत्कालीन प्रधानमन्त्री टङ्कप्रसाद आचार्यको पालामा वि.सं. २०१३ भाद्र २२ गते नेपालको पहिलो निजामती सेवा ऐन जारी भएको ऐतिहासिक दिनको स्मरणमा',
      },
      {
        key: 'B',
        text: 'To mark the promulgation of the 2072 BS Constitution',
        textNe: '२०७२ सालको संविधान जारी भएको दिन भएकाले',
      },
      {
        key: 'C',
        text: 'To celebrate the establishment of Nepal Rastra Bank',
        textNe: 'नेपाल राष्ट्र बैंक स्थापना भएको दिन भएकाले',
      },
      {
        key: 'D',
        text: 'To mark the end of the Fiscal Year',
        textNe: 'आर्थिक वर्ष समाप्त हुने दिन भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal’s first Civil Service Act was enacted on 22 Bhadra 2013 BS (1956 AD); since 2061 BS, Bhadra 22 is observed annually as Civil Service Day recognizing exemplary public servants.',
    explanationNe:
      'वि.सं. २०१३ भाद्र २२ मा नेपालको पहिलो निजामती सेवा ऐन जारी भएको दिनको स्मरणमा वि.सं. २०६१ देखि प्रत्येक वर्ष भाद्र २२ मा निजामती सेवा दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'MoFAGA & PSC Institutional Milestones',
    sourcePath: '/materials/civil-service-act-2049.pdf',
  },
  {
    id: 'PSC-CA-574',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-PLN',
    topic: 'Planning & Economic Policy',
    subtopicId: 'CA-PLN-05',
    subtopic: 'UNDP Human Development Report 2023/24',
    question:
      'In UNDP’s Human Development Report 2023/24, with an HDI score of 0.601 and global rank of 146th out of 193 countries, which Human Development tier does Nepal occupy?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय विकास कार्यक्रम (UNDP) को मानव विकास प्रतिवेदन २०२३/२४ अनुसार ०.६०१ अङ्कसहित १९३ देशमध्ये १४६ औँ स्थानमा रहेको नेपाल कुन मानव विकास श्रेणीमा पर्दछ?',
    options: [
      { key: 'A', text: 'Low Human Development', textNe: 'निम्न मानव विकास (Low)' },
      { key: 'B', text: 'Medium Human Development', textNe: 'मध्यम मानव विकास (Medium)' },
      { key: 'C', text: 'High Human Development', textNe: 'उच्च मानव विकास (High)' },
      { key: 'D', text: 'Very High Human Development', textNe: 'अति उच्च मानव विकास (Very High)' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Scoring 0.601 (above the 0.550 threshold), Nepal sits in the "Medium Human Development" tier (0.550–0.699) at 146th position in HDR 2023/24.',
    explanationNe:
      '०.५५० देखि ०.६९९ भित्र पर्ने ०.६०१ सूचकाङ्क हासिल गर्दै नेपाल मानव विकास प्रतिवेदन २०२३/२४ मा "मध्यम मानव विकास" (Medium Human Development) श्रेणीको १४६ औँ स्थानमा रहेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'UNDP Human Development Report 2023/24 & 16th Plan',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-CA-575',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-DIS',
    topic: 'Disaster Resilience & Reconstruction',
    subtopicId: 'CA-DIS-02',
    subtopic: 'DRRM Act 2074 & NDRRMA Mandate',
    question:
      'Established under the Disaster Risk Reduction and Management Act, 2074 under the Ministry of Home Affairs, which specialized national agency serves as Nepal’s central operational hub for multi-hazard preparedness, early warning, and post-disaster recovery?',
    questionNe:
      'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४ बमोजिम विपद् पूर्वतयारी, पूर्वसूचना प्रणाली र विपद्पछिको पुनर्स्थापना समन्वय गर्न स्थापित केन्द्रीय राष्ट्रिय निकाय कुन हो?',
    options: [
      {
        key: 'A',
        text: 'National Disaster Risk Reduction and Management Authority (NDRRMA / राष्ट्रिय विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन प्राधिकरण)',
        textNe: 'राष्ट्रिय विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन प्राधिकरण (NDRRMA)',
      },
      { key: 'B', text: 'Department of Archaeology', textNe: 'पुरातत्त्व विभाग' },
      { key: 'C', text: 'Nepal Stock Exchange (NEPSE)', textNe: 'नेपाल स्टक एक्सचेन्ज' },
      { key: 'D', text: 'Department of Passport', textNe: 'राहदानी विभाग' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'NDRRMA executes national disaster risk governance under the Council chaired by the Prime Minister and Executive Committee chaired by the Home Minister.',
    explanationNe:
      'ऐन, २०७४ अनुसार स्थापित NDRRMA ले सङ्घ, प्रदेश र स्थानीय विपद् समितिहरूसँग समन्वय गर्दै बहु–प्रकोप जोखिम न्यूनीकरण र प्रतिकार्यको नेतृत्व गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Disaster Risk Reduction and Management Act, 2074',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-576',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Regional & Multilateral Organizations',
    subtopicId: 'CA-INT-06',
    subtopic: 'SAFTA Regional Free Trade Pact',
    question:
      'Signed during the 12th SAARC Summit (Islamabad, 2004) to gradually reduce customs tariffs across South Asia, on which date did the Agreement on South Asian Free Trade Area (SAFTA) formally enter into force?',
    questionNe:
      'सन् २००४ मा इस्लामाबादमा सम्पन्न १२ औँ सार्क शिखर सम्मेलनबाट हस्ताक्षरित दक्षिण एसियाली स्वतन्त्र व्यापार क्षेत्र (SAFTA) सम्झौता औपचारिक रूपमा कहिलेदेखि लागू भएको हो?',
    options: [
      { key: 'A', text: '8 December 1985', textNe: 'सन् १९८५ डिसेम्बर ८' },
      { key: 'B', text: '1 January 2006', textNe: 'सन् २००६ जनवरी १' },
      { key: 'C', text: '23 April 2004', textNe: 'सन् २००४ अप्रिल २३' },
      { key: 'D', text: '15 August 1995', textNe: 'सन् १९९५ अगस्ट १५' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Replacing the earlier SAPTA preferential regime, SAFTA entered into force on 1 January 2006 to foster regional tariff liberalization among the eight SAARC states.',
    explanationNe:
      'दक्षिण एसियाली क्षेत्रभित्र भन्सार दर क्रमशः घटाउँदै व्यापार प्रवर्द्धन गर्न SAFTA सम्झौता सन् २००६ जनवरी १ बाट कार्यान्वयनमा आएको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'SAARC Secretariat & Trade Diplomacy Digest',
    sourcePath: '/materials/mofa-foreign-policy-brief.pdf',
  },
];

export const EXTRA_BATCH4_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-061',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Error Detection & Channel Coding',
    subtopicId: 'NTC-NET-06',
    subtopic: 'Hamming Distance Detection vs Correction Bounds',
    question:
      'In digital link-layer error-control coding, if a block code has minimum Hamming distance `d_min = 7`, how many bit errors per codeword can it guarantee to (i) DETECT and (ii) CORRECT respectively?',
    questionNe:
      'डाटा लिङ्क लेयरको त्रुटि नियन्त्रण कोडिङमा यदि कुनै ब्लक कोडको न्यूनतम ह्यामिङ दूरी `d_min = 7` छ भने उक्त कोडले प्रतिकोडवर्ड कतिवटा बिट त्रुटि क्रमशः (i) पत्ता लगाउन (Detect) र (ii) सच्याउन (Correct) सुनिश्चित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Detect up to 6 errors (d_min − 1) and Correct up to 3 errors (⌊(d_min − 1)/2⌋)',
        textNe: '६ वटा त्रुटि पत्ता लगाउन (d_min − १) र ३ वटा त्रुटि सच्याउन (⌊(d_min − १)/२⌋)',
      },
      {
        key: 'B',
        text: 'Detect up to 7 errors and Correct up to 7 errors',
        textNe: '७ पत्ता लगाउन र ७ सच्याउन',
      },
      {
        key: 'C',
        text: 'Detect up to 3 errors and Correct up to 6 errors',
        textNe: '३ पत्ता लगाउन र ६ सच्याउन',
      },
      {
        key: 'D',
        text: 'Detect up to 1 error and Correct up to 0 errors',
        textNe: '१ पत्ता लगाउन र ० सच्याउन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'To detect up to `s` errors, `d_min ≥ s + 1` ⇒ `s = d_min − 1 = 6`. To correct up to `t` errors, `d_min ≥ 2t + 1` ⇒ `t = ⌊(7 − 1)/2⌋ = 3`.',
    explanationNe:
      'त्रुटि पत्ता लगाउन `d_min ≥ s + 1` (अर्थात् ६ बिट) र त्रुटि सच्याउन `d_min ≥ 2t + 1` (अर्थात् ३ बिट) नियम लागू हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-062',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'MAC Layer & Wireless LANs',
    subtopicId: 'NTC-NET-07',
    subtopic: 'Why Wi-Fi Uses CSMA/CA Instead of CSMA/CD',
    question:
      'Why does IEEE 802.11 Wi-Fi employ CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance, optional RTS/CTS & mandatory link-layer ACK) rather than CSMA/CD used in legacy half-duplex Ethernet?',
    questionNe:
      'पुरानो हाफ-डुप्लेक्स इथरनेटमा जस्तो CSMA/CD को सट्टा IEEE 802.11 Wi-Fi मा किन CSMA/CA (Collision Avoidance र अनिवार्य ACK) प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Wireless radios cannot reliably sense remote collisions while transmitting (self-interference) and suffer the Hidden Terminal Problem, requiring explicit link ACKs and RTS/CTS channel reservation',
        textNe: 'वायरलेस रेडियोले पठाउँदै गर्दा टाढाको टकराव सुन्न नसक्ने (Self-interference) र Hidden Terminal समस्याका कारण अनिवार्य ACK र RTS/CTS चाहिने भएकाले',
      },
      {
        key: 'B',
        text: 'Because Wi-Fi frames have infinite MTU size',
        textNe: 'Wi-Fi फ्रेमको आकार असीमित हुने भएकाले',
      },
      {
        key: 'C',
        text: 'Because 802.11 operates without any MAC addresses',
        textNe: '802.11 मा MAC ठेगाना नहुने भएकाले',
      },
      {
        key: 'D',
        text: 'Because fiber optic cables carry Wi-Fi radio waves directly',
        textNe: 'फाइबर केबलमा Wi-Fi चल्ने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Over RF airwaves, transmitted power drowns out incoming signals at the same antenna and out-of-range stations create Hidden Terminals, making collision detection impossible and necessitating CSMA/CA.',
    explanationNe:
      'रेडियो माध्यममा ट्रान्समिटरको उच्च शक्तिले गर्दा पठाउँदै गर्दा सुन्न असम्भव हुने र Hidden Terminal समस्या रहने भएकाले CSMA/CA र ACK अपनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-063',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'IPv4 Address Conservation & CGNAT',
    subtopicId: 'NTC-NET-08',
    subtopic: 'RFC 6598 Shared CGNAT Address Block',
    question:
      'To conserve scarce public IPv4 space across hundreds of thousands of FTTH/4G subscribers without colliding with RFC 1918 enterprise LANs (`192.168.0.0/16`, `10.0.0.0/8`), which dedicated Shared Address Space block did IANA reserve under RFC 6598 for Carrier-Grade NAT (CGNAT)?',
    questionNe:
      'हजारौँ FTTH तथा मोबाइल ग्राहकलाई निजी LAN (RFC 1918) सँग नजुध्ने गरी Carrier-Grade NAT (CGNAT) प्रदान गर्न IANA ले RFC 6598 अन्तर्गत कुन विशेष Shared IPv4 ब्लक आरक्षित गरेको छ?',
    options: [
      { key: 'A', text: '100.64.0.0/10', textNe: '100.64.0.0/10' },
      { key: 'B', text: '127.0.0.0/8', textNe: '127.0.0.0/8' },
      { key: 'C', text: '224.0.0.0/4', textNe: '224.0.0.0/4' },
      { key: 'D', text: '169.254.0.0/16', textNe: '169.254.0.0/16' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'RFC 6598 allocates `100.64.0.0/10` (`100.64.0.0`–`100.127.255.255`) exclusively for service-provider CGNAT pools between CPE routers and ISP NAT gateways (`169.254.0.0/16` is link-local APIPA, `224.0.0.0/4` is multicast).',
    explanationNe:
      'RFC 6598 ले ISP/टेलिकम प्रदायकहरूको CGNAT नेटवर्कका लागि `100.64.0.0/10` ब्लक आरक्षित गरेको छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (IP/CGNAT)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-064',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Routing Protocols & MPLS',
    subtopicId: 'NTC-NET-09',
    subtopic: 'BGP Best-Path Selection: LOCAL_PREF vs MED',
    question:
      'For a multi-homed ISP Autonomous System running BGP-4, which path attribute steers OUTBOUND traffic inside the local AS (higher value preferred, well-known discretionary) versus signaling preferred INBOUND return paths to a neighboring AS (lower metric preferred)?',
    questionNe:
      'बहु-लिङ्क (Multi-homed) ISP को BGP-4 राउटिङमा आन्तरिक AS बाट बाहिर जाने (Outbound) ट्राफिक मार्ग छनोट गर्न कुन एट्रिब्युट (उच्च मान प्राथमिकता) र छिमेकी AS बाट भित्रिने (Inbound) मार्ग सुझाउन कुन एट्रिब्युट (न्यून मान प्राथमिकता) प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'LOCAL_PREF (Outbound within AS) and MED / Multi-Exit Discriminator (Inbound suggestion to neighbor AS)',
        textNe: 'LOCAL_PREF (Outbound का लागि) र MED / Multi-Exit Discriminator (Inbound का लागि)',
      },
      {
        key: 'B',
        text: 'OSPF Cost and ARP TTL',
        textNe: 'OSPF Cost र ARP TTL',
      },
      {
        key: 'C',
        text: 'RIP Hop Count and ICMP Type 8',
        textNe: 'RIP Hop Count र ICMP Type 8',
      },
      {
        key: 'D',
        text: 'VLAN ID and STP Priority',
        textNe: 'VLAN ID र STP Priority',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'After Cisco Weight, BGP evaluates `LOCAL_PREF` (highest preferred, propagated across iBGP peers) to select outbound exit points, whereas `MED` (lowest preferred, shared across eBGP links to the same neighbor AS) influences inbound return routing.',
    explanationNe:
      'BGP मा iBGP भित्र आउटबाउन्ड गेटवे रोज्न `LOCAL_PREF` (उच्च मान उत्तम) र छिमेकी AS बाट इनबाउन्ड प्रवेश बिन्दु सुझाउन `MED` (न्यून मान उत्तम) प्रयोग गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (BGP/Routing)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-065',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'VoLTE, IMS & Telecom Signaling',
    subtopicId: 'NTC-TEL-06',
    subtopic: 'SIP Session Signaling vs RTP Media',
    question:
      'In VoLTE (Voice over LTE) and IP Multimedia Subsystem (IMS) voice calls, which text-based signaling protocol establishes, modifies, and tears down call sessions (`INVITE`, `200 OK`, `ACK`, `BYE`) while RTP/UDP streams the real-time voice audio?',
    questionNe:
      'VoLTE तथा IMS प्रणालीमा भ्वाइस कल सेसन स्थापना, परिमार्जन र विच्छेद (`INVITE`, `200 OK`, `ACK`, `BYE`) गर्न प्रयोग हुने सिग्नलिङ प्रोटोकल कुन हो (जबकि आवाजको मिडिया RTP बाट पठाइन्छ)?',
    options: [
      { key: 'A', text: 'SIP (Session Initiation Protocol — RFC 3261, ports 5060/5061)', textNe: 'SIP (Session Initiation Protocol — पोर्ट ५०६०/५०६१)' },
      { key: 'B', text: 'FTP (File Transfer Protocol)', textNe: 'FTP' },
      { key: 'C', text: 'IMAP (Internet Message Access Protocol)', textNe: 'IMAP' },
      { key: 'D', text: 'BGP-4', textNe: 'BGP-4' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SIP (using SDP inside payloads to negotiate codecs/ports) manages session control over ports 5060 (UDP/TCP) or 5061 (TLS), while RTP/RTCP delivers low-latency voice packets.',
    explanationNe:
      'VoLTE/IMS मा SIP प्रोटोकल (पोर्ट ५०६०/५०६१) ले कल सिग्नलिङ र सेसन नियन्त्रण गर्दछ र RTP ले वास्तविक आवाज स्ट्रीम गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (IMS/VoLTE)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-066',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ALG',
    topic: 'Graph & Dynamic Programming Algorithms',
    subtopicId: 'NTC-ALG-06',
    subtopic: 'Topological Sort DAG Requirement',
    question:
      'For which class of graphs does a valid Topological Ordering of vertices exist (computable in `O(V + E)` time via Kahn’s in-degree queue or DFS finishing times)?',
    questionNe:
      'कुन प्रकारको ग्राफका भर्टेक्सहरूको मात्र वैध टोपोलोजिकल क्रम (Topological Ordering — `O(V + E)` समयमा Kahn वा DFS विधिबाट) सम्भव हुन्छ?',
    options: [
      { key: 'A', text: 'Directed Acyclic Graph (DAG)', textNe: 'डाइरेक्टेड एसाइक्लिक ग्राफ (DAG)' },
      { key: 'B', text: 'Complete Undirected Graph K_n (n ≥ 3)', textNe: 'पूर्ण अनडाइरेक्टेड ग्राफ' },
      { key: 'C', text: 'Any cyclic directed graph containing strongly connected components of size > 1', textNe: 'चक्र (Cycle) भएको निर्देशित ग्राफ' },
      { key: 'D', text: 'Disconnected graphs only if all edge weights are negative', textNe: 'ऋणात्मक तौल भएको ग्राफ मात्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'A topological sort imposes a linear ordering where every directed edge `u → v` places `u` before `v`, which is mathematically possible if and only if the directed graph has no directed cycles (a DAG).',
    explanationNe:
      'टोपोलोजिकल क्रममा हरेक निर्देशित किनारा `u → v` का लागि `u` अगाडि आउनुपर्ने हुँदा ग्राफमा कुनै चक्र (Cycle) नभएको Directed Acyclic Graph (DAG) अनिवार्य हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-067',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ALG',
    topic: 'Asymptotic Time Complexity',
    subtopicId: 'NTC-ALG-07',
    subtopic: 'Master Theorem Evaluation',
    question:
      'Using the Master Theorem for divide-and-conquer recurrences `T(n) = a T(n/b) + f(n)`, what is the tight asymptotic bound for `T(n) = 4 T(n/2) + n`?',
    questionNe:
      'Divide-and-Conquer को Master Theorem अनुसार रिकरेन्स सम्बन्ध `T(n) = 4 T(n/2) + n` को सटीक एसिम्प्टोटिक टाइम कम्प्लेक्सिटी कति हुन्छ?',
    options: [
      { key: 'A', text: 'Θ(n)', textNe: 'Θ(n)' },
      { key: 'B', text: 'Θ(n log n)', textNe: 'Θ(n log n)' },
      { key: 'C', text: 'Θ(n²)', textNe: 'Θ(n²)' },
      { key: 'D', text: 'Θ(n² log n)', textNe: 'Θ(n² log n)' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Here `a = 4, b = 2`, so `n^(log_b a) = n^(log_2 4) = n²`. Since `f(n) = n = O(n^(2 − ε))` for `ε = 1`, Master Theorem Case 1 applies, yielding `T(n) = Θ(n²)`.',
    explanationNe:
      'यहाँ `a = 4, b = 2` भएकाले `n^(log₂ 4) = n²` हुन्छ र `f(n) = n` यसभन्दा सानो भएकाले Master Theorem को Case 1 अनुसार `Θ(n²)` हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-068',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Storage Architecture & RAID',
    subtopicId: 'NTC-OS-06',
    subtopic: 'RAID 5 vs RAID 6 Dual Parity',
    question:
      'In telecom CDR storage arrays, which RAID level uses block-level striping with TWO independent distributed parity blocks (`P + Q`) so that the array survives up to TWO simultaneous disk failures without data loss?',
    questionNe:
      'टेलिकम डाटा भण्डारण सर्भरमा कुन RAID स्तरले ब्लक स्ट्राइपिङसँगै दुईवटा स्वतन्त्र वितरित प्यारिटी (`P + Q`) प्रयोग गरी एकैसाथ २ वटा हार्डडिस्क बिग्रिए पनि डाटा सुरक्षित राख्दछ?',
    options: [
      { key: 'A', text: 'RAID 0', textNe: 'RAID 0' },
      { key: 'B', text: 'RAID 5', textNe: 'RAID 5' },
      { key: 'C', text: 'RAID 6', textNe: 'RAID 6' },
      { key: 'D', text: 'RAID 4', textNe: 'RAID 4' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'RAID 5 tolerates 1 disk failure (single parity), whereas RAID 6 computes dual parity (`P` and `Q`) across at least 4 drives to survive 2 concurrent disk failures; RAID 0 provides zero redundancy.',
    explanationNe:
      'RAID 5 ले १ डिस्क विफलता मात्र धान्छ, तर RAID 6 ले कम्तीमा ४ डिस्कमा दोहोरो प्यारिटी (`P+Q`) राखी एकैपटक २ वटा डिस्क बिग्रिए पनि डाटा जोगाउँछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-069',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Transactions, ACID & Recovery',
    subtopicId: 'NTC-DB-06',
    subtopic: 'Conflict Serializability & Precedence Graph',
    question:
      'How can a database concurrency engine determine whether a concurrent schedule `S` of transactions is Conflict-Serializable?',
    questionNe:
      'कुनै समवर्ती ट्रान्जेक्सन अनुसूची (Concurrent Schedule `S`) "Conflict-Serializable" छ कि छैन भनी डाटाबेस इन्जिनले कसरी प्रमाणित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Construct its Precedence (Serialization) Graph from conflicting operations; `S` is conflict-serializable if and only if the graph is acyclic (contains no directed cycles)',
        textNe: 'द्वन्द्वपूर्ण कार्यहरूबाट Precedence Graph बनाइन्छ; उक्त ग्राफमा कुनै चक्र (Cycle) नभएमा (Acyclic भएमा) अनुसूची Conflict-Serializable हुन्छ',
      },
      {
        key: 'B',
        text: 'Count whether total read operations equal total write operations',
        textNe: 'Read र Write को सङ्ख्या बराबर भए नभएको गनेर',
      },
      {
        key: 'C',
        text: 'Verify that every relation in the database is only in 1NF',
        textNe: 'सबै टेबल 1NF मा मात्र छन् कि छैनन् जाँचेर',
      },
      {
        key: 'D',
        text: 'Check that the schedule contains at least one deadlock cycle',
        textNe: 'कम्तीमा एउटा डेडलक चक्र छ कि छैन हेरेर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Adding directed edges `T_i → T_j` whenever `T_i` conflicts with a later `T_j` on the same item yields a precedence graph; any topological order of an acyclic precedence graph gives an equivalent serial schedule.',
    explanationNe:
      'साझा डाटामा पर्ने द्वन्द्वपूर्ण अपरेसन (RW, WR, WW) का आधारमा निर्मित Precedence Graph चक्ररहित (Acyclic) भएमा मात्र अनुसूची Conflict-Serializable हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-070',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ARCH',
    topic: 'Pipelining & Memory Hierarchy',
    subtopicId: 'NTC-ARCH-04',
    subtopic: 'Write-Back vs Write-Through Cache Policy',
    question:
      'In CPU L1/L2 cache design, how does a Write-Back cache policy reduce main-memory bus traffic compared to a Write-Through cache policy?',
    questionNe:
      'CPU क्याश डिजाइनमा Write-Through नीतिको तुलनामा Write-Back नीतिले मेन मेमोरी बसको ट्राफिक कसरी घटाउँदछ?',
    options: [
      {
        key: 'A',
        text: 'Write-Back writes updates only to the cache initially and marks a dirty bit, deferring the write to main memory until that cache block is evicted',
        textNe: 'Write-Back ले सुरुमा क्याशमा मात्र लेखी Dirty Bit सेट गर्छ र उक्त क्याश ब्लक बाहिर निकाल्दा (Eviction) मात्र मेन मेमोरीमा अद्यावधिक गर्दछ',
      },
      {
        key: 'B',
        text: 'Write-Back bypasses CPU caches entirely on every store instruction',
        textNe: 'Write-Back ले हरेक स्टोरमा क्याश नै प्रयोग गर्दैन',
      },
      {
        key: 'C',
        text: 'Write-Back writes every byte simultaneously to disk and RAM on each clock cycle',
        textNe: 'हरेक घडी चक्रमा सिधै हार्डडिस्कमा लेख्दछ',
      },
      {
        key: 'D',
        text: 'Write-Back disables cache coherence protocols in multicore CPUs',
        textNe: 'मल्टीकोर क्याश कोहिरेन्स बन्द गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Write-Through propagates every write immediately to lower memory, consuming bandwidth; Write-Back coalesces repeated writes to hot variables inside cache and flushes dirty lines only upon replacement.',
    explanationNe:
      'Write-Back मा एउटै ठेगानामा बारम्बार हुने लेखन क्याशमै सीमित रहन्छ र ब्लक Evict हुँदा Dirty Bit जाँचेर एकैपटक मेमोरीमा पठाइने हुँदा बस ट्राफिक घट्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-071',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Kernel Architecture & Protection Rings',
    subtopicId: 'NTC-OS-07',
    subtopic: 'User Mode to Kernel Mode Privilege Transition',
    question:
      'When a user-space telecom daemon calls `read()` or `socket()`, what hardware/OS mechanism safely transitions CPU execution from unprivileged User Mode into privileged Kernel Mode?',
    questionNe:
      'युजर-स्पेस प्रोग्रामले `read()` वा `socket()` जस्ता कार्य अनुरोध गर्दा CPU लाई User Mode बाट सुरक्षित रूपमा Kernel Mode मा प्रवेश गराउने संयन्त्र कुन हो?',
    options: [
      {
        key: 'A',
        text: 'A synchronous software trap / system call instruction (`syscall` / `int`) indexing the kernel’s protected syscall table',
        textNe: 'सिन्क्रोनस सफ्टवेयर ट्र्याप / सिस्टम कल निर्देशन (`syscall` / `int`), जसले कर्नेलको सुरक्षित सिस्टम कल टेबलमा नियन्त्रण सार्दछ',
      },
      {
        key: 'B',
        text: 'Direct unrestricted jump from application code to an arbitrary kernel address',
        textNe: 'प्रयोगकर्ता कोडबाट सिधै कर्नेल ठेगानामा बिना रोकटोक Jump',
      },
      {
        key: 'C',
        text: 'Disabling the CPU clock oscillator',
        textNe: 'CPU क्लक बन्द गरेर',
      },
      {
        key: 'D',
        text: 'Rewriting BIOS firmware inside the user process',
        textNe: 'युजर प्रोसेसभित्रै BIOS बदलेर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Dual-mode protection prevents user programs from running privileged I/O instructions directly; instead, a controlled trap (`syscall` / `svc`) switches privilege bits and dispatches via the kernel’s interrupt/syscall vector table.',
    explanationNe:
      'सुरक्षित डुअल-मोड प्रणालीमा युजर प्रोग्रामले सिधै I/O चलाउन नपाउने हुँदा सिस्टम कल (सफ्टवेयर ट्र्याप) मार्फत कर्नेलको निर्धारित गेटबाट मात्र Kernel Mode मा प्रवेश गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-072',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSP',
    topic: 'Digital Signal Processing & Filters',
    subtopicId: 'NTC-DSP-03',
    subtopic: 'FIR vs IIR Filter Stability & Linear Phase',
    question:
      'Why are Finite Impulse Response (FIR) digital filters inherently guaranteed to be BIBO stable and easily designed for exact Linear Phase response compared to Infinite Impulse Response (IIR) filters?',
    questionNe:
      'IIR डिजिटल फिल्टरको तुलनामा Finite Impulse Response (FIR) फिल्टरहरू किन स्वतः पूर्णतः BIBO स्थिर (Stable) हुन्छन् र यिनमा सटीक Linear Phase हासिल गर्न सजिलो हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'FIR filters are non-recursive (all non-trivial poles reside strictly at `z = 0` inside the unit circle), and symmetric/antisymmetric coefficients yield exact linear phase',
        textNe: 'FIR फिल्टरमा फिडब्याक नहुने हुँदा सबै पोलहरू `z = 0` (युनिट सर्कलभित्रै) रहन्छन् र सममित गुणांकबाट सटीक Linear Phase प्राप्त हुन्छ',
      },
      {
        key: 'B',
        text: 'FIR filters place all poles outside the unit circle `|z| > 2`',
        textNe: 'FIR का सबै पोल युनिट सर्कलबाहिर हुने भएकाले',
      },
      {
        key: 'C',
        text: 'FIR filters cannot be implemented on DSP processors',
        textNe: 'FIR फिल्टर DSP मा कार्यान्वयन गर्न नमिल्ने भएकाले',
      },
      {
        key: 'D',
        text: 'IIR filters never use feedback coefficients',
        textNe: 'IIR फिल्टरमा कहिल्यै फिडब्याक नहुने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Because an FIR transfer function `H(z) = ∑ h[n] z^(−n)` has no feedback denominator poles away from `z = 0`, it is always BIBO stable and achieves linear phase (zero phase distortion) whenever `h[n] = ±h[N − 1 − n]`.',
    explanationNe:
      'FIR फिल्टरमा असीमित फिडब्याक नहुने हुँदा प्रणाली सधैँ BIBO स्थिर रहन्छ र सममित गुणांक राख्दा फेज विकृति बिनाको Linear Phase प्राप्त हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (DSP)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-073',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SEC',
    topic: 'Cryptography & Hash Functions',
    subtopicId: 'NTC-SEC-03',
    subtopic: 'Three Security Properties of SHA-256',
    question:
      'Which THREE fundamental cryptographic properties must a secure hash function such as SHA-256 satisfy for digital signatures and integrity verification? (Select all correct options)',
    questionNe:
      'डिजिटल हस्ताक्षर तथा डाटा अखण्डता परीक्षणमा प्रयोग हुने SHA-256 जस्ता सुरक्षित क्रिप्टोग्राफिक ह्याश फङ्सनमा तलकामध्ये कुन तीन मौलिक गुणहरू अनिवार्य हुनुपर्दछ? (सही विकल्पहरू छान्नुहोस्)',
    options: [
      {
        key: 'A',
        text: 'Preimage resistance (One-wayness): given `h = H(m)`, computationally infeasible to find any `m`',
        textNe: 'Preimage Resistance (एकतर्फीपन): ह्याश मानबाट मूल सन्देश पत्ता लगाउन नसकिने',
      },
      {
        key: 'B',
        text: 'Second-preimage resistance: given `m₁`, infeasible to find `m₂ ≠ m₁` with `H(m₂) = H(m₁)`',
        textNe: 'Second-Preimage Resistance: एक सन्देशको समान ह्याश आउने अर्को सन्देश खोज्न नसकिने',
      },
      {
        key: 'C',
        text: 'Collision resistance: infeasible to find ANY pair `m₁ ≠ m₂` such that `H(m₁) = H(m₂)`',
        textNe: 'Collision Resistance: समान ह्याश मान दिने कुनै पनि दुई फरक सन्देश जोडी फेला पार्न नसकिने',
      },
      {
        key: 'D',
        text: 'Reversibility via a secret decryption key to recover exact original input length',
        textNe: 'गोप्य साँचो प्रयोग गरी ह्याशबाट मूल सन्देश डिक्रिप्ट गर्न सकिने',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Cryptographic hash functions are strictly non-reversible digests requiring Preimage, Second-Preimage, and Collision resistance (unlike symmetric/asymmetric encryption ciphers, hashes have no decryption operation).',
    explanationNe:
      'क्रिप्टोग्राफिक ह्याश फङ्सन डिक्रिप्ट गर्न सकिँदैन; यसमा Preimage, Second-Preimage र Collision Resistance गरी तीन सुरक्षा गुण अनिवार्य हुन्छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-074',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Web Services & API Architecture',
    subtopicId: 'NTC-SE-04',
    subtopic: 'HTTP Method Safety & Idempotency',
    question:
      'According to HTTP/REST specifications (RFC 9110), among standard methods `GET`, `PUT`, `DELETE`, and `POST`, which method is NEITHER safe NOR idempotent because repeating identical requests generally creates multiple side effects/resources?',
    questionNe:
      'HTTP/REST मापदण्ड (RFC 9110) अनुसार `GET`, `PUT`, `DELETE` र `POST` मध्ये कुन विधि न त Safe हो न त Idempotent नै (अर्थात् समान अनुरोध दोहोऱ्याउँदा बारम्बार नयाँ प्रभाव/संसाधन सिर्जना हुन्छ)?',
    options: [
      { key: 'A', text: 'GET', textNe: 'GET' },
      { key: 'B', text: 'PUT', textNe: 'PUT' },
      { key: 'C', text: 'POST', textNe: 'POST' },
      { key: 'D', text: 'DELETE', textNe: 'DELETE' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      '`GET` (and `HEAD`) is both safe and idempotent; `PUT` and `DELETE` mutate state (not safe) yet are idempotent (repeating the exact request produces the same server state); `POST` is neither safe nor idempotent.',
    explanationNe:
      '`GET` Safe र Idempotent दुवै हो; `PUT` र `DELETE` Idempotent हुन्; तर `POST` न त Safe हो न Idempotent (दोहोऱ्याउँदा नयाँ रेकर्ड बन्छ)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-075',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Distributed Cloud & Microservices',
    subtopicId: 'NTC-SE-05',
    subtopic: 'Circuit Breaker Pattern',
    question:
      'In distributed cloud-native telecom billing microservices, what operational failure mode does the Circuit Breaker resilience pattern (Closed → Open → Half-Open states) prevent?',
    questionNe:
      'वितरित माइक्रोसर्भिस आर्किटेक्चरमा Circuit Breaker प्याटर्न (Closed → Open → Half-Open अवस्थाहरू) ले कुन जोखिमपूर्ण समस्या रोक्न मद्दत गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Cascading failures and thread-pool exhaustion caused by repeatedly waiting/retrying against an unresponsive downstream service — by failing fast while probing recovery periodically',
        textNe: 'डाउन भएको बाह्य सेवामा बारम्बार प्रतीक्षा/पुनःप्रयास गर्दा समग्र प्रणालीको थ्रेड र स्रोत सकिने Cascading Failure बाट जोगाउन (Open अवस्थामा तुरुन्तै Fail-fast गरी Half-Open बाट पुनःजाँच गर्ने)',
      },
      {
        key: 'B',
        text: 'SQL database primary key auto-increment collisions',
        textNe: 'डाटाबेसको प्राइमरी की जुध्ने समस्या',
      },
      {
        key: 'C',
        text: 'Optical fiber chromatic dispersion on submarine cables',
        textNe: 'अप्टिकल फाइबरको क्रोम्याटिक डिस्पर्सन',
      },
      {
        key: 'D',
        text: 'Static CMOS leakage current in L1 caches',
        textNe: 'CMOS क्याशको लिकेज करेन्ट',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'When error/timeout thresholds trip, the Circuit Breaker opens to short-circuit calls instantaneously (preventing cascading upstream thread starvation), then enters Half-Open after a cooldown to test recovery before closing.',
    explanationNe:
      'तल्लो तहको सेवा असफल हुँदा Circuit Breaker Open भएर तुरुन्तै त्रुटि फर्काउँछ, जसले गर्दा अन्य सेवाहरू अवरुद्ध हुने Cascading Failure रोकिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (Cloud/SE)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
