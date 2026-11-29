import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH5_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-577',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Pride & Infrastructure',
    subtopicId: 'CA-NAT-08',
    subtopic: 'Sunkoshi–Marin Diversion TBM Breakthrough',
    question:
      'In Baisakh 2081 BS (May 2024), which National Pride Project achieved a historic 13.3-km tunnel breakthrough using an automated Tunnel Boring Machine (TBM) to transfer Sunkoshi River water into the Bagmati Irrigation system in Madhesh Province?',
    questionNe:
      'वि.सं. २०८१ वैशाखमा अटोमेटेड टनेल बोरिङ मेसिन (TBM) मार्फत १३.३ कि.मि. सुरुङ छिचोल्दै (Breakthrough) सुनकोशी नदीको पानी मधेस प्रदेशको बागमती सिँचाइ प्रणालीमा खसाल्ने कुन राष्ट्रिय गौरवको आयोजनाले ऐतिहासिक सफलता हासिल गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'Sunkoshi–Marin Diversion Multipurpose Project (सुनकोशी–मरिण डाइभर्सन बहुउद्देश्यीय आयोजना)',
        textNe: 'सुनकोशी–मरिण डाइभर्सन बहुउद्देश्यीय आयोजना',
      },
      {
        key: 'B',
        text: 'Bheri–Babai Diversion Project Phase I',
        textNe: 'भेरी–बबई डाइभर्सन आयोजना प्रथम चरण',
      },
      {
        key: 'C',
        text: 'Budhigandaki Storage Hydropower Project',
        textNe: 'बूढीगण्डकी जलाशययुक्त जलविद्युत आयोजना',
      },
      {
        key: 'D',
        text: 'Sikta Irrigation Project West Canal',
        textNe: 'सिक्टा सिँचाइ आयोजना पश्चिम नहर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Sunkoshi–Marin Diversion Multipurpose Project completed its 13.3-km headrace tunnel breakthrough via TBM in Baisakh 2081 BS, designed to irrigate ~122,000 hectares in Terai districts and generate ~31.07 MW of electricity.',
    explanationNe:
      'सुनकोशी–मरिण डाइभर्सन बहुउद्देश्यीय आयोजनाले २०८१ वैशाखमा TBM बाट १३.३ कि.मि. सुरुङ ब्रेकथ्रु गरेको हो, जसबाट तराईको १ लाख २२ हजार हेक्टर जमिनमा सिँचाइ र ३१.०७ मेगावाट विद्युत उत्पादन गर्ने लक्ष्य छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Pride Projects Progress Brief (2081 BS)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-578',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Digital Governance & Tech Policy',
    subtopicId: 'CA-NAT-09',
    subtopic: 'MoCIT National AI Concept Paper (2081 BS)',
    question:
      'Which ministry prepared and released Nepal’s National Artificial Intelligence (AI) Concept Paper in 2081 BS to guide ethical AI adoption, data governance, research, and digital public service delivery?',
    questionNe:
      'नेपालमा नैतिक एआई (Ethical AI) प्रयोग, डाटा सुशासन, अनुसन्धान र डिजिटल सार्वजनिक सेवा प्रवाहलाई मार्गदर्शन गर्न वि.सं. २०८१ मा "राष्ट्रिय कृत्रिम बौद्धिकता (AI) अवधारणापत्र" कुन मन्त्रालयले तयार पारी सार्वजनिक गरेको हो?',
    options: [
      {
        key: 'A',
        text: 'Ministry of Culture, Tourism and Civil Aviation',
        textNe: 'संस्कृति, पर्यटन तथा नागरिक उड्डयन मन्त्रालय',
      },
      {
        key: 'B',
        text: 'Ministry of Communication and Information Technology (MoCIT — सञ्चार तथा सूचना प्रविधि मन्त्रालय)',
        textNe: 'सञ्चार तथा सूचना प्रविधि मन्त्रालय (MoCIT)',
      },
      {
        key: 'C',
        text: 'Ministry of Land Management, Cooperatives and Poverty Alleviation',
        textNe: 'भूमि व्यवस्था, सहकारी तथा गरिबी निवारण मन्त्रालय',
      },
      {
        key: 'D',
        text: 'Ministry of Youth and Sports',
        textNe: 'युवा तथा खेलकुद मन्त्रालय',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Ministry of Communication and Information Technology (MoCIT) published Nepal’s AI Concept Paper (2081 BS) as the foundational roadmap toward a formal National AI Policy and governance architecture.',
    explanationNe:
      'सञ्चार तथा सूचना प्रविधि मन्त्रालय (MoCIT) ले राष्ट्रिय AI नीति तथा नियमनकारी ढाँचा निर्माणको आधारस्वरूप २०८१ मा राष्ट्रिय कृत्रिम बौद्धिकता (AI) अवधारणापत्र सार्वजनिक गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'MoCIT Digital Nepal & AI Policy Updates (2081 BS)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-579',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-07',
    subtopic: 'Nepal U-19 Women’s T20 World Cup Maiden Qualification',
    question:
      'In November 2024 (Kartik 2081 BS), which age-group Nepali national cricket team defeated the UAE in the Asia Qualifier to secure Nepal’s historic first-ever qualification for an ICC U-19 World Cup?',
    questionNe:
      'सन् २०२४ नोभेम्बर (वि.सं. २०८१ कात्तिक) मा एसिया छनोटमा यूएईलाई पराजित गर्दै नेपाललाई ऐतिहासिक रूपमा पहिलो पटक आईसीसी यू–१९ विश्वकपमा छनोट गराउने नेपाली क्रिकेट टोली कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Nepal U-19 Women’s Cricket Team (for the 2025 ICC U-19 Women’s T20 World Cup in Malaysia)',
        textNe: 'नेपाल यू–१९ महिला क्रिकेट टोली (मलेसियामा आयोजित २०२५ आईसीसी यू–१९ महिला टी–२० विश्वकपका लागि)',
      },
      {
        key: 'B',
        text: 'Nepal Senior Men’s Test Squad',
        textNe: 'नेपाल सिनियर पुरुष टेस्ट टोली',
      },
      {
        key: 'C',
        text: 'Nepal U-16 Men’s ODI Squad',
        textNe: 'नेपाल यू–१६ पुरुष एकदिवसीय टोली',
      },
      {
        key: 'D',
        text: 'Nepal Blind Women’s Kabaddi Team',
        textNe: 'नेपाल दृष्टिविहीन महिला कबड्डी टोली',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Led by Puja Mahato, the Nepal U-19 Women’s team defeated UAE in Ajman on superior net run rate in Nov 2024, qualifying for the 2025 ICC U-19 Women’s T20 World Cup in Malaysia—Nepal’s maiden women’s cricket World Cup appearance at any level.',
    explanationNe:
      'पूजा महतोको कप्तानीमा रहेको नेपाल यू–१९ महिला क्रिकेट टोलीले २०२४ नोभेम्बरमा यूएईलाई नेट रनरेटमा पछि पार्दै २०२५ को आईसीसी यू–१९ महिला टी–२० विश्वकपमा ऐतिहासिक छनोट हासिल गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Sports & CAN Achievements (2081 BS)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-580',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Statistics & Socio-Economic Data',
    subtopicId: 'CA-NAT-10',
    subtopic: '7th National Agricultural Census (2078/79)',
    question:
      'According to the 7th National Agricultural Census (2078/79) published by the National Statistics Office (NSO), approximately how many agricultural households (कृषक परिवार) were recorded across Nepal?',
    questionNe:
      'राष्ट्रिय तथ्याङ्क कार्यालय (NSO) द्वारा सार्वजनिक सातौँ राष्ट्रिय कृषि गणना २०७८/७९ अनुसार नेपालमा कुल कृषक परिवार (Agricultural Households) को सङ्ख्या करिब कति रहेको छ?',
    options: [
      { key: 'A', text: 'About 2.15 million', textNe: 'करिब २१ लाख ५० हजार' },
      { key: 'B', text: 'About 3.05 million', textNe: 'करिब ३० लाख ५० हजार' },
      { key: 'C', text: 'About 4.13 million (4,130,789)', textNe: 'करिब ४१ लाख ३० हजार (४१,३०,७८९)' },
      { key: 'D', text: 'About 6.67 million', textNe: 'करिब ६६ लाख ७० हजार' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The 7th National Agricultural Census (2078/79) recorded 4,130,789 agricultural households (~62% of Nepal’s ~6.67M households), cultivating ~2.218 million hectares of agricultural land.',
    explanationNe:
      'सातौँ राष्ट्रिय कृषि गणना २०७८/७९ अनुसार देशभर ४१ लाख ३० हजार ७८९ कृषक परिवार (कुल परिवारको करिब ६२%) रहेका छन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Statistics Office — 7th Agricultural Census 2078/79',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-581',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Nepal in International Affairs',
    subtopicId: 'CA-INT-06',
    subtopic: 'Nepal as #1 UN Peacekeeping Contributor',
    question:
      'In United Nations Peacekeeping Operations worldwide, what milestone ranking has Nepal consistently held in recent UN Troop and Police Contributing Countries (TPCC) standings?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय शान्ति स्थापना कार्य (UN Peacekeeping) मा फौज तथा प्रहरी योगदान गर्ने देशहरू (TPCC) को विश्वव्यापी वरीयतामा नेपालले पछिल्लो समय कुन स्थान हासिल गर्दै आएको छ?',
    options: [
      { key: 'A', text: '1st globally (Largest Troop & Police Contributor)', textNe: 'विश्वकै पहिलो (पहिलो ठूलो योगदानकर्ता राष्ट्र)' },
      { key: 'B', text: '7th globally', textNe: 'विश्वमा सातौँ स्थान' },
      { key: 'C', text: '15th globally', textNe: 'विश्वमा पन्ध्रौँ स्थान' },
      { key: 'D', text: '24th globally', textNe: 'विश्वमा चौबीसौँ स्थान' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Since deploying troops to UNEF/UNOGIL starting in 1958, Nepal has grown into the UN’s #1 largest contributor of military and police peacekeepers globally (over 6,000 personnel deployed concurrently across missions).',
    explanationNe:
      'सन् १९५८ देखि शान्ति सेनामा सहभागी नेपाल पछिल्ला वर्षहरूमा संयुक्त राष्ट्रसङ्घीय शान्ति मिसनमा सर्वाधिक फौज तथा प्रहरी पठाउने विश्वकै पहिलो (नम्बर १) राष्ट्र बन्न सफल भएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UN Peacekeeping Statistics & Ministry of Foreign Affairs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-582',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Global Institutions & Geopolitics',
    subtopicId: 'CA-INT-07',
    subtopic: 'G20 Permanent Membership Expansion (African Union)',
    question:
      'Which 55-member continental organization was admitted as a permanent full member of the G20 during the New Delhi Summit, expanding the bloc alongside the European Union?',
    questionNe:
      'नयाँ दिल्ली शिखर सम्मेलनमार्फत युरोपेली सङ्घ (EU) सरह G20 को स्थायी पूर्ण सदस्यता प्राप्त गर्ने ५५ सदस्यीय महादेशीय संगठन कुन हो?',
    options: [
      { key: 'A', text: 'African Union (AU)', textNe: 'अफ्रिकी सङ्घ (African Union)' },
      { key: 'B', text: 'ASEAN', textNe: 'आसियान (ASEAN)' },
      { key: 'C', text: 'BIMSTEC', textNe: 'बिमस्टेक (BIMSTEC)' },
      { key: 'D', text: 'Organization of American States', textNe: 'अमेरिकी राज्यहरूको संगठन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'At the September 2023 New Delhi G20 Summit, the African Union (AU) became the G20’s second regional organization permanent member after the EU.',
    explanationNe:
      'सन् २०२३ सेप्टेम्बरको नयाँ दिल्ली G20 सम्मेलनले अफ्रिकी सङ्घ (AU) लाई युरोपेली सङ्घपछि दोस्रो क्षेत्रीय संगठनका रूपमा G20 को स्थायी सदस्यता प्रदान गरेको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Global Multilateral Summits & G20 Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-583',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECO',
    topic: 'Macroeconomic & External Sector',
    subtopicId: 'CA-ECO-04',
    subtopic: 'Remittance-to-GDP Ratio & External Stability',
    question:
      'In Nepal’s recent macroeconomic accounts reported by Nepal Rastra Bank and the Ministry of Finance, worker remittance inflows typically account for approximately what percentage of Nepal’s GDP?',
    questionNe:
      'नेपाल राष्ट्र बैंक र अर्थ मन्त्रालयको पछिल्लो समष्टिगत आर्थिक प्रतिवेदनअनुसार वैदेशिक रोजगारीबाट प्राप्त विप्रेषण (Remittance) आप्रवाहले नेपालको कुल गार्हस्थ्य उत्पादन (GDP) को करिब कति प्रतिशत हिस्सा ओगट्ने गरेको छ?',
    options: [
      { key: 'A', text: 'Around 4–6% of GDP', textNe: 'GDP को करिब ४–६%' },
      { key: 'B', text: 'Around 10–12% of GDP', textNe: 'GDP को करिब १०–१२%' },
      { key: 'C', text: 'Around 23–25% of GDP', textNe: 'GDP को करिब २३–२५%' },
      { key: 'D', text: 'Over 65% of GDP', textNe: 'GDP को ६५% भन्दा बढी' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Remittances consistently hover around 23–25% of Nepal’s GDP—ranking Nepal among the top remittance-dependent economies worldwide and underpinning foreign-exchange reserve adequacy.',
    explanationNe:
      'विप्रेषण आप्रवाहले नेपालको GDP को करिब २३–२५% हिस्सा ओगट्दै आएको छ, जुन विदेशी विनिमय सञ्चिति र भुक्तानी सन्तुलनको प्रमुख आधार बनेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Finance Economic Survey & NRB Macro Reports',
    sourcePath: '/materials/mof-economic-survey.pdf',
  },
  {
    id: 'PSC-CA-584',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENV',
    topic: 'Climate Diplomacy & Environment',
    subtopicId: 'CA-ENV-03',
    subtopic: 'UN International Year of Glaciers’ Preservation (2025)',
    question:
      'Directly relevant to Nepal’s Himalayan climate diplomacy, which year was proclaimed by the United Nations General Assembly as the "International Year of Glaciers’ Preservation", alongside declaring March 21 as the annual World Day for Glaciers?',
    questionNe:
      'नेपालको हिमाली जलवायु कूटनीतिसँग प्रत्यक्ष सम्बन्धित रहेको "अन्तर्राष्ट्रिय हिमनदी संरक्षण वर्ष" (International Year of Glaciers’ Preservation) संयुक्त राष्ट्रसङ्घीय महासभाले कुन वर्षलाई घोषणा गरेको हो (मार्च २१ लाई विश्व हिमनदी दिवससहित)?',
    options: [
      { key: 'A', text: '2022', textNe: 'सन् २०२२' },
      { key: 'B', text: '2024', textNe: 'सन् २०२४' },
      { key: 'C', text: '2025', textNe: 'सन् २०२५' },
      { key: 'D', text: '2030', textNe: 'सन् २०३०' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'UNGA Resolution 77/158 proclaimed 2025 as the International Year of Glaciers’ Preservation and March 21 as the annual World Day for Glaciers starting in 2025—key to Nepal’s mountain-agenda advocacy.',
    explanationNe:
      'संयुक्त राष्ट्रसङ्घीय महासभाले सन् २०२५ लाई अन्तर्राष्ट्रिय हिमनदी संरक्षण वर्ष र मार्च २१ लाई विश्व हिमनदी दिवसका रूपमा घोषणा गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UN Cryosphere & Nepal Mountain Diplomacy Briefs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-585',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Energy & Cross-Border Connectivity',
    subtopicId: 'CA-NAT-11',
    subtopic: 'Motihari–Amlekhgunj Pipeline & 400kV Transmission Links',
    question:
      'Which landmark cross-border energy infrastructure project connects Bihar (India) to Bara District (Nepal), serving as South Asia’s first cross-border petroleum pipeline, complemented by expansion toward Chitwan and Jhapa?',
    questionNe:
      'दक्षिण एसियाकै पहिलो सीमापार पेट्रोलियम पाइपलाइनका रूपमा भारतको बिहारदेखि नेपालको बारा जिल्लासम्म सञ्चालनमा आएको (तथा चितवन र झापातर्फ विस्तार गरिँदै गरिएको) परियोजना कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Motihari–Amlekhgunj Cross-Border Petroleum Pipeline (~69 km)',
        textNe: 'मोतीहारी–अमलेखगन्ज सीमापार पेट्रोलियम पाइपलाइन (करिब ६९ कि.मि.)',
      },
      {
        key: 'B',
        text: 'Kerung–Pokhara Crude Oil Tunnel',
        textNe: 'केरुङ–पोखरा कच्चा तेल सुरुङ',
      },
      {
        key: 'C',
        text: 'Kakarbhitta–Darchula LNG Express Line',
        textNe: 'काँकडभिट्टा–दार्चुला LNG लाइन',
      },
      {
        key: 'D',
        text: 'Haldia–Biratnagar Hydrogen Corridor',
        textNe: 'हल्दिया–विराटनगर हाइड्रोजन करिडोर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Commissioned in September 2019, the 69-km Motihari–Amlekhgunj pipeline drastically cut diesel transport costs and losses, with ongoing extension projects to Lothar (Chitwan) and Siliguri–Jhapa.',
    explanationNe:
      'सन् २०१९ सेप्टेम्बरमा उद्घाटन भएको करिब ६९ कि.मि. लामो मोतीहारी–अमलेखगन्ज पेट्रोलियम पाइपलाइन दक्षिण एसियाकै पहिलो सीमापार पाइपलाइन हो, जसलाई लोथर (चितवन) र सिलिगुडी–झापातर्फ विस्तार गरिँदैछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Oil Corporation & Cross-Border Connectivity Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-586',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Social Protection & Housing Programs',
    subtopicId: 'CA-NAT-12',
    subtopic: 'Safe Citizen Housing Program (सुरक्षित नागरिक आवास)',
    question:
      'Operationalizing the Right to Housing under Article 37 of the Constitution, what is the core objective of the Government of Nepal’s Safe Citizen Housing Program (सुरक्षित नागरिक आवास कार्यक्रम)?',
    questionNe:
      'संविधानको धारा ३७ मा रहेको आवासको हक कार्यान्वयन गर्न नेपाल सरकारले सञ्चालन गरेको "सुरक्षित नागरिक आवास कार्यक्रम" को मुख्य उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'Providing grants to ultra-poor, Dalit, endangered, and marginalized households to replace flammable thatched/straw roofs with safe zinc/corrugated roofing',
        textNe: 'अति विपन्न, दलित, लोपोन्मुख र सीमान्तकृत परिवारका फुस/खरका असुरक्षित छाना विस्थापित गरी सुरक्षित जस्तापाता (रङ्गिन कर्कटपाता) को छाना लगाउन अनुदान उपलब्ध गराउनु',
      },
      {
        key: 'B',
        text: 'Building luxury high-rise apartments for foreign diplomats in Lalitpur',
        textNe: 'ललितपुरमा विदेशी कूटनीतिज्ञका लागि विलासी अपार्टमेन्ट बनाउनु',
      },
      {
        key: 'C',
        text: 'Taxing rural mud houses to fund highway tolls',
        textNe: 'ग्रामीण माटोका घरमा कर लगाई राजमार्ग शुल्क उठाउनु',
      },
      {
        key: 'D',
        text: 'Constructing commercial shopping malls in municipal headquarters',
        textNe: 'नगरपालिकाका केन्द्रमा व्यापारिक मल निर्माण गर्नु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Administered through the Ministry of Urban Development and local governments, Surakshit Nagarik Awas replaces unsafe thatched roofs with galvanized roofing sheets for impoverished households.',
    explanationNe:
      'सहरी विकास मन्त्रालय र स्थानीय तहमार्फत सञ्चालित सुरक्षित नागरिक आवास कार्यक्रमले विपन्न परिवारको खर/फुसको छाना हटाई सुरक्षित जस्तापाताको छाना निर्माणमा अनुदान दिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Urban Development — Housing Programs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-587',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Aviation Governance & Institutional Reform',
    subtopicId: 'CA-NAT-13',
    subtopic: 'EU Air Safety List & CAAN Structural Unbundling',
    question:
      'To secure Nepal’s removal from the European Union (EU) Air Safety List—in place since December 2013—what primary institutional reform have ICAO and the EU consistently urged regarding the Civil Aviation Authority of Nepal (CAAN)?',
    questionNe:
      'सन् २०१३ डिसेम्बरदेखि युरोपेली सङ्घ (EU) को हवाई सुरक्षा कालोसूची (Air Safety List) बाट नेपाललाई हटाउन ICAO र EU ले नेपाल नागरिक उड्डयन प्राधिकरण (CAAN) सम्बन्धी कुन मुख्य संस्थागत सुधारमा जोड दिएका छन्?',
    options: [
      {
        key: 'A',
        text: 'Functional separation (unbundling) of CAAN into two distinct entities: an independent aviation Safety Regulator and an Air Navigation/Airport Service Provider',
        textNe: 'नेपाल नागरिक उड्डयन प्राधिकरण (CAAN) लाई स्वतन्त्र नियामक निकाय (Regulator) र हवाई सेवा प्रदायक (Service Provider) गरी दुई छुट्टाछुट्टै निकायमा विभाजन गर्नु',
      },
      {
        key: 'B',
        text: 'Closing all domestic STOL mountain airfields permanently',
        textNe: 'सबै आन्तरिक दुर्गम विमानस्थल स्थायी रूपमा बन्द गर्नु',
      },
      {
        key: 'C',
        text: 'Transferring aviation licensing to the Department of Roads',
        textNe: 'हवाई इजाजतपत्र सडक विभागलाई हस्तान्तरण गर्नु',
      },
      {
        key: 'D',
        text: 'Banning twin-engine turboprop aircraft from flying east of Kathmandu',
        textNe: 'काठमाडौं पूर्वतर्फ ट्विन–इन्जिन विमान उडान निषेध गर्नु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'ICAO audit findings and the EU emphasize resolving the conflict of interest where CAAN acts simultaneously as both airport/air-navigation operator and safety regulator—leading to the dual CAAN separation bills.',
    explanationNe:
      'CAAN ले नियामक र सेवा प्रदायक दुवै भूमिका एउटै संस्थाबाट निभाउँदा स्वार्थ बाझिने (Conflict of Interest) भएकाले तिनलाई अलग–अलग निकाय बनाउनु ICAO र EU को प्रमुख सर्त रहिआएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Civil Aviation Policy & ICAO Audit Briefs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-588',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Global Rankings & Reports',
    subtopicId: 'CA-INT-08',
    subtopic: 'WEF Global Gender Gap Report 2024',
    question:
      'In the World Economic Forum’s Global Gender Gap Report 2024, which nation ranked #1 globally as the most gender-equal country for the 15th consecutive year?',
    questionNe:
      'विश्व आर्थिक मञ्च (WEF) को "Global Gender Gap Report 2024" अनुसार लगातार १५औँ वर्ष विश्वकै सबैभन्दा कम लैङ्गिक असमानता भएको (नम्बर १) राष्ट्र कुन घोषित भयो?',
    options: [
      { key: 'A', text: 'Norway', textNe: 'नर्वे' },
      { key: 'B', text: 'Finland', textNe: 'फिनल्यान्ड' },
      { key: 'C', text: 'Iceland', textNe: 'आइसल्यान्ड' },
      { key: 'D', text: 'New Zealand', textNe: 'न्युजिल्यान्ड' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Iceland retained the #1 position in WEF’s Global Gender Gap Index for the 15th straight year in 2024, having closed ~93.5% of its overall gender gap.',
    explanationNe:
      'WEF को Global Gender Gap Report 2024 मा आइसल्यान्ड लगातार १५औँ वर्ष विश्वकै पहिलो स्थानमा रहन सफल भएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'World Economic Forum — Global Gender Gap Report 2024',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-589',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Global Institutions & Geopolitics',
    subtopicId: 'CA-INT-09',
    subtopic: 'BRICS+ Expansion Membership',
    question:
      'Following its 2024–2025 expansion beyond the original five members (Brazil, Russia, India, China, South Africa), which group of nations joined BRICS as new full members?',
    questionNe:
      'सन् २०२४–२०२५ को विस्तारपछि मूल पाँच सदस्य (ब्राजिल, रुस, भारत, चीन, दक्षिण अफ्रिका) बाहेक कुन देशहरूको समूह BRICS को नयाँ पूर्ण सदस्यका रूपमा आबद्ध भएको छ?',
    options: [
      {
        key: 'A',
        text: 'Egypt, Ethiopia, Iran, United Arab Emirates (UAE), and Indonesia',
        textNe: 'इजिप्ट, इथियोपिया, इरान, संयुक्त अरब इमिरेट्स (UAE) र इन्डोनेसिया',
      },
      {
        key: 'B',
        text: 'Canada, Japan, Germany, and France',
        textNe: 'क्यानडा, जापान, जर्मनी र फ्रान्स',
      },
      {
        key: 'C',
        text: 'Norway, Switzerland, Austria, and Belgium',
        textNe: 'नर्वे, स्विट्जरल्यान्ड, अस्ट्रिया र बेल्जियम',
      },
      {
        key: 'D',
        text: 'Australia, New Zealand, South Korea, and Singapore',
        textNe: 'अस्ट्रेलिया, न्युजिल्यान्ड, दक्षिण कोरिया र सिङ्गापुर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Egypt, Ethiopia, Iran, and the UAE formally joined BRICS in January 2024, followed by Indonesia becoming a full member in January 2025 (while Argentina declined its invitation).',
    explanationNe:
      'सन् २०२४ जनवरीमा इजिप्ट, इथियोपिया, इरान र UAE तथा सन् २०२५ जनवरीमा इन्डोनेसिया BRICS को पूर्ण सदस्य बनेका हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Global Affairs & BRICS+ Expansion Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-590',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Digital Identity & E-Governance',
    subtopicId: 'CA-NAT-14',
    subtopic: '10-Digit Biometric National Identity Card (NID)',
    question:
      'Issued by the Department of National ID and Civil Registration (DoNIDCR), how many digits are in Nepal’s unique biometric National Identity Number (राष्ट्रिय परिचयपत्र नम्बर — NIN), which is increasingly integrated with e-Passports, banking KYC, and social security?',
    questionNe:
      'राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग (DoNIDCR) द्वारा जारी गरिने तथा ई–पासपोर्ट, बैंकिङ KYC र सामाजिक सुरक्षासँग आबद्ध हुँदै गएको अद्वितीय जैविक पहिचानयुक्त राष्ट्रिय परिचयपत्र नम्बर (NIN) कति अङ्कको हुन्छ?',
    options: [
      { key: 'A', text: '6 digits', textNe: '६ अङ्कको' },
      { key: 'B', text: '8 digits', textNe: '८ अङ्कको' },
      { key: 'C', text: '10 digits', textNe: '१० अङ्कको' },
      { key: 'D', text: '16 digits', textNe: '१६ अङ्कको' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Nepal’s National Identity Card encodes a unique 10-digit National Identity Number (NIN) backed by fingerprints and iris/photo biometrics, serving as the single digital identity anchor for e-Passports and public services.',
    explanationNe:
      'नेपालको राष्ट्रिय परिचयपत्रमा औँठाछाप र अनुहार/आँखाको जैविक विवरणसँग आबद्ध १० अङ्कको अद्वितीय राष्ट्रिय परिचय नम्बर (NIN) रहने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of National ID & Civil Registration (DoNIDCR)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-591',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Constitutional & Governance Milestones',
    subtopicId: 'CA-NAT-15',
    subtopic: 'Ten-Year Constitutional Review Window (2072–2082 BS)',
    question:
      'Marking a full decade since Nepal’s Constitution was promulgated on 3 Ashwin 2072 BS, which milestone year (2082 BS) triggers the mandatory Parliamentary review of the seven Part-27 inclusion commissions under Article 265?',
    questionNe:
      'वि.सं. २०७२ असोज ३ गते संविधान जारी भएको ठीक एक दशक पूरा भई धारा २६५ बमोजिम भाग २७ का सातवटा संवैधानिक आयोगहरूको संसदीय पुनरावलोकन हुने १० वर्षे संवैधानिक कोसेढुङ्गा कुन वर्ष हो?',
    options: [
      { key: 'A', text: '2077 BS (5 years)', textNe: 'वि.सं. २०७७ (५ वर्ष)' },
      { key: 'B', text: '2080 BS (8 years)', textNe: 'वि.सं. २०८० (८ वर्ष)' },
      { key: 'C', text: '2082 BS (10 years from Ashwin 2072 BS)', textNe: 'वि.सं. २०८२ (२०७२ असोजबाट १० वर्ष)' },
      { key: 'D', text: '2092 BS (20 years)', textNe: 'वि.सं. २०९२ (२० वर्ष)' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Because the Constitution took effect on 3 Ashwin 2072 BS, the ten-year constitutional review milestone under Article 265 falls in Ashwin 2082 BS (September 2025), prompting broad policy evaluation of the seven thematic commissions.',
    explanationNe:
      '२०७२ असोज ३ मा संविधान लागू भएकाले धारा २६५ अनुसार १० वर्ष पूरा हुने २०८२ असोजमा भाग २७ का समावेशी/विषयगत आयोगहरूको कार्यसम्पादन र औचित्यमाथि सङ्घीय संसद्बाट पुनरावलोकन हुने संवैधानिक समयसीमा पर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072) — Governance Milestone Review',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
];

export const EXTRA_BATCH5_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-076',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'OSI Model & Networking Devices',
    subtopicId: 'NTC-NET-09',
    subtopic: 'Layer Mapping of Hub, Switch, Router & Application Gateway',
    question:
      'Which OSI model layer mapping accurately pairs a Repeater/Hub, Layer-2 Switch, Router, and Application Proxy/Gateway with their primary operating layers?',
    questionNe:
      'OSI मोडेलमा Repeater/Hub, Layer-2 Switch, Router र Application Proxy/Gateway ले क्रमशः मुख्य रूपमा कुन–कुन तहमा कार्य गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Hub: Layer 1 (Physical bits); Switch: Layer 2 (Data Link MAC frames); Router: Layer 3 (Network IP packets); Application Gateway: Layer 7 (Application messages)',
        textNe: 'Hub: Layer 1 (Physical); Switch: Layer 2 (Data Link MAC); Router: Layer 3 (Network IP); Application Gateway: Layer 7 (Application)',
      },
      {
        key: 'B',
        text: 'Hub: Layer 3; Switch: Layer 1; Router: Layer 7; Gateway: Layer 2',
        textNe: 'Hub: Layer 3; Switch: Layer 1; Router: Layer 7; Gateway: Layer 2',
      },
      {
        key: 'C',
        text: 'All four devices operate exclusively inside Layer 4 Transport',
        textNe: 'चारै उपकरण केवल Layer 4 Transport मा मात्र चल्दछन्',
      },
      {
        key: 'D',
        text: 'Switch: Layer 5 Session; Router: Layer 2 MAC',
        textNe: 'Switch: Layer 5 Session; Router: Layer 2 MAC',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Repeaters/hubs amplify Layer 1 electrical/optical signals (shared collision domain), L2 switches forward frames by MAC tables (separating collision domains), routers route IP packets across subnets (separating broadcast domains), and proxies inspect Layer 7 payloads.',
    explanationNe:
      'Hub ले Layer 1 सिग्नल, Switch ले Layer 2 MAC फ्रेम, Router ले Layer 3 IP प्याकेट र Application Gateway ले Layer 7 एप्लिकेसन डाटा प्रोसेस गर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-077',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Switching, VLANs & Spanning Tree',
    subtopicId: 'NTC-NET-10',
    subtopic: 'IEEE 802.1Q VLAN Tagging & STP Loop Prevention',
    question:
      'In enterprise Ethernet switching, how large is the VLAN Identifier (VID) field inside an IEEE 802.1Q 4-byte trunk tag (determining up to 4,094 usable VLANs), and which protocol prevents Layer-2 broadcast storms across redundant switch links?',
    questionNe:
      'इथरनेट स्विचिङमा IEEE 802.1Q को ४–बाइट ट्रङ्क ट्यागभित्र VLAN Identifier (VID) कति बिटको हुन्छ (जसले ४,०९४ सम्म VLAN दिन्छ) र अनावश्यक स्विच लुप/ब्रोडकास्ट स्टोर्म रोक्न कुन प्रोटोकल प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: '8-bit VID; BGP',
        textNe: '८–बिट VID; BGP',
      },
      {
        key: 'B',
        text: '12-bit VID (2¹² − 2 = 4,094 usable VLANs); Spanning Tree Protocol (STP / RSTP 802.1w)',
        textNe: '१२–बिट VID (४,०९४ प्रयोगयोग्य VLAN); Spanning Tree Protocol (STP / RSTP 802.1w)',
      },
      {
        key: 'C',
        text: '16-bit VID; ARP',
        textNe: '१६–बिट VID; ARP',
      },
      {
        key: 'D',
        text: '32-bit VID; DHCP',
        textNe: '३२–बिट VID; DHCP',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'An 802.1Q tag embeds a 12-bit VID (values 1–4094 usable; 0 and 4095 reserved), while STP (802.1D) / RSTP (802.1w) blocks redundant L2 paths to guarantee a loop-free logical topology.',
    explanationNe:
      'IEEE 802.1Q ट्यागमा १२–बिटको VID (१–४०९४ प्रयोगयोग्य) हुन्छ र रिडन्डेन्ट स्विच लिङ्कमा लुप रोक्न STP / RSTP प्रोटोकल प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-078',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'QoS & IP Traffic Engineering',
    subtopicId: 'NTC-TEL-08',
    subtopic: 'Traffic Policing vs Traffic Shaping',
    question:
      'In telecom Quality of Service (QoS), what is the fundamental operational difference between Traffic Policing and Traffic Shaping when packet traffic exceeds the committed information rate (CIR)?',
    questionNe:
      'टेलिकम QoS व्यवस्थापनमा ट्राफिक दर तोकिएको सीमा (CIR) भन्दा बढी हुँदा Traffic Policing र Traffic Shaping बीचको मुख्य प्राविधिक भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'Traffic Policing immediately drops or re-marks excess packets (introducing no queueing delay), whereas Traffic Shaping buffers excess packets in a token/leaky-bucket queue and paces them out at a smoothed rate',
        textNe: 'Traffic Policing ले सीमा नाघेका प्याकेटलाई तुरुन्त ड्रप वा रि–मार्क गर्छ (बफर ढिलाइ नगरी), जबकि Traffic Shaping ले अतिरिक्त प्याकेटलाई बफर/क्युमा राखी स्थिर गतिमा पठाउँछ',
      },
      {
        key: 'B',
        text: 'Traffic Shaping drops all excess packets instantly, while Policing delays them indefinitely',
        textNe: 'Traffic Shaping ले तुरुन्त प्याकेट ड्रप गर्छ भने Policing ले बफरमा राख्छ',
      },
      {
        key: 'C',
        text: 'Policing works only on fiber links, while Shaping works only on Wi-Fi',
        textNe: 'Policing फाइबरमा मात्र र Shaping Wi-Fi मा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'Both terms refer to encrypting IPsec headers',
        textNe: 'दुवैले IPsec हेडर इन्क्रिप्सन जनाउँछन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Policing enforces hard rate caps by dropping/re-marking violating packets on ingress/egress (creating sawtooth TCP behavior), while Shaping uses queues to smooth bursts into steady egress flows at the cost of buffering latency.',
    explanationNe:
      'Policing ले अतिरिक्त ट्राफिक तत्काल खारेज वा रि–मार्क गर्छ भने Shaping ले टोकन/लिकी बकेट बफरमा राखेर गतिलाई सन्तुलित बनाउँछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-079',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: '4G LTE & Cellular Core Architecture',
    subtopicId: 'NTC-TEL-09',
    subtopic: 'LTE X2 Inter-eNodeB Handover vs S1 Core Interface',
    question:
      'In 4G LTE E-UTRAN architecture, which logical interface directly interconnects neighboring eNodeBs to support fast horizontal handover and inter-cell interference coordination (ICIC), as opposed to the S1 interface connecting eNodeBs to the EPC?',
    questionNe:
      '4G LTE E-UTRAN संरचनामा eNodeB लाई कोर नेटवर्क (EPC) सँग जोड्ने S1 इन्टरफेस बाहेक, छिटो ह्यान्डओभर र Inter-Cell Interference Coordination का लागि नजिकका eNodeB हरूलाई प्रत्यक्ष जोड्ने इन्टरफेस कुन हो?',
    options: [
      { key: 'A', text: 'Uu air interface', textNe: 'Uu एयर इन्टरफेस' },
      { key: 'B', text: 'X2 interface', textNe: 'X2 इन्टरफेस' },
      { key: 'C', text: 'Gi interface', textNe: 'Gi इन्टरफेस' },
      { key: 'D', text: 'Gx interface', textNe: 'Gx इन्टरफेस' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In LTE, `Uu` connects UE to eNodeB, `S1-MME`/`S1-U` link eNodeB to MME/S-GW in the EPC, and `X2` directly links peer eNodeBs for low-latency handovers and ICIC.',
    explanationNe:
      'LTE मा दुई eNodeB बीच प्रत्यक्ष सञ्चार र द्रुत ह्यान्डओभरका लागि X2 इन्टरफेस प्रयोग हुन्छ भने eNodeB र EPC बीच S1 इन्टरफेस रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-080',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Balanced Trees & Complexity',
    subtopicId: 'NTC-DSA-07',
    subtopic: 'AVL Tree vs Red-Black Tree Trade-offs',
    question:
      'When choosing between an AVL Tree and a Red-Black Tree for an in-memory ordered map experiencing very frequent insertions and deletions (such as the Linux CFS process scheduler or C++ std::map), why is a Red-Black Tree commonly preferred?',
    questionNe:
      'धेरै पटक Insertion र Deletion भइरहने मेमोरी–आधारित संरचना (जस्तै Linux CFS scheduler वा C++ std::map) मा AVL Tree को सट्टा Red–Black Tree किन बढी रुचाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'Red-Black trees enforce looser height bounds, requiring at most O(1) rotations per insertion/deletion (max 2–3), whereas AVL trees maintain stricter balance (|bf| ≤ 1) needing up to O(log n) rotations on deletions',
        textNe: 'Red–Black Tree मा उचाइ सन्तुलन केही लचिलो हुने भएकाले Insert/Delete मा बढीमा O(1) रोटेसन (२–३ वटा) मात्र लाग्छ, जबकि कडा AVL सन्तुलनमा Delete गर्दा O(log n) रोटेसनसम्म पर्न सक्छ',
      },
      {
        key: 'B',
        text: 'AVL trees require O(n²) time to search a single key',
        textNe: 'AVL Tree मा एउटा Key खोज्न O(n²) समय लाग्छ',
      },
      {
        key: 'C',
        text: 'Red-Black trees do not obey the Binary Search Tree ordering property',
        textNe: 'Red–Black Tree ले Binary Search Tree नियम पालन गर्दैन',
      },
      {
        key: 'D',
        text: 'Red-Black trees store elements only in an unsorted linked list',
        textNe: 'Red–Black Tree ले डाटा क्रमबद्ध नगरी Linked List मा मात्र राख्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'AVL trees are slightly shallower (~1.44 log₂ n max height) making read-heavy lookups slightly faster, whereas Red-Black trees (~2 log₂ n max height) guarantee O(1) rotations on insert/delete, lowering update overhead.',
    explanationNe:
      'Read-heavy काममा AVL केही छिटो भए पनि Write-heavy (Insert/Delete) कार्यमा Red–Black Tree ले O(1) रोटेसनमै सन्तुलन मिलाउने भएकाले सिस्टम सफ्टवेयरमा प्रयोग हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-081',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Theory of Computation & Complexity',
    subtopicId: 'NTC-DSA-08',
    subtopic: 'Formal Definition of NP-Complete Problems',
    question:
      'In computational complexity theory, what two formal conditions must a decision problem L satisfy to be classified as NP-Complete?',
    questionNe:
      'Computational Complexity Theory मा कुनै निर्णय समस्या (Decision Problem) L लाई NP-Complete भन्न कुन दुई सर्त पूरा भएको हुनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'L belongs to P AND L is undecidable',
        textNe: 'L ∈ P र L Undecidable हुनुपर्छ',
      },
      {
        key: 'B',
        text: 'L ∈ NP (verifiable in polynomial time) AND L is NP-Hard (every problem in NP is polynomial-time reducible to L)',
        textNe: 'L ∈ NP (पोलिनोमियल समयमा प्रमाणित गर्न सकिने) र L NP-Hard (NP का सबै समस्या पोलिनोमियल समयमा L मा Reduce गर्न सकिने)',
      },
      {
        key: 'C',
        text: 'L can be solved in O(1) space without input reading',
        textNe: 'L लाई O(1) स्पेसमा समाधान गर्न सकिने',
      },
      {
        key: 'D',
        text: 'L is strictly regular and accepted by a DFA',
        textNe: 'L रेगुलर भाषा भई DFA ले स्वीकार गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'NP-Complete = NP ∩ NP-Hard: a candidate certificate can be verified in deterministic polynomial time (L ∈ NP), and all NP problems reduce in polynomial time to L (L is NP-Hard).',
    explanationNe:
      'NP-Complete हुन समस्या स्वयं NP वर्गमा पर्नुपर्छ र NP-Hard (NP का हरेक समस्या त्यसमा polynomial-time reducible) समेत हुनुपर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-082',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Operating Systems & Concurrency',
    subtopicId: 'NTC-OS-05',
    subtopic: 'Shared vs Private Resources Among Threads',
    question:
      'Within a single multi-threaded POSIX process, which items are PRIVATE to each individual thread rather than shared across all threads of that process?',
    questionNe:
      'एउटै प्रोसेसभित्र चल्ने मल्टी–थ्रेडेड कार्यक्रममा कुन स्रोतहरू प्रत्येक थ्रेडका लागि निजी (Private) हुन्छन् र अन्य थ्रेडसँग साझा हुँदैनन्?',
    options: [
      {
        key: 'A',
        text: 'Thread ID, CPU Registers, Program Counter (PC), and Call Stack',
        textNe: 'Thread ID, CPU Registers, Program Counter (PC) र Call Stack',
      },
      {
        key: 'B',
        text: 'Heap memory and global/static variables',
        textNe: 'Heap मेमोरी र Global/Static भेरिएबलहरू',
      },
      {
        key: 'C',
        text: 'Executable code (Text segment) and open file descriptors',
        textNe: 'प्रोग्राम कोड (Text segment) र खुला फाइल डिस्क्रिप्टरहरू',
      },
      {
        key: 'D',
        text: 'Process Virtual Address Space and working directory',
        textNe: 'भर्चुअल एड्रेस स्पेस र कार्यरत डाइरेक्टरी',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Threads share the process’s text, data (globals), heap, and open file descriptors, while each thread keeps its own Program Counter, CPU register set, and stack for independent execution state.',
    explanationNe:
      'एउटै प्रोसेसका थ्रेडहरूले Code, Data, Heap र File descriptors साझा गर्छन् तर प्रत्येक थ्रेडसँग आफ्नै PC, Registers र Stack निजी रूपमा रहन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-083',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Operating Systems & Storage',
    subtopicId: 'NTC-OS-06',
    subtopic: 'Disk Scheduling: C-SCAN Uniform Wait Time',
    question:
      'Why does the C-SCAN (Circular SCAN) disk-scheduling algorithm provide more uniform waiting times across cylinders than standard bidirectional SCAN (elevator algorithm)?',
    questionNe:
      'डिस्क शेड्युलिङमा मानक दुवै दिशा चल्ने SCAN (Elevator) एल्गोरिदमको तुलनामा C-SCAN (Circular SCAN) ले किन सबै सिलिन्डरका लागि बढी समान प्रतीक्षा समय (Uniform Wait Time) प्रदान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because C-SCAN services requests only while sweeping in one direction to the end, then immediately returns to the beginning without servicing requests during the return sweep',
        textNe: 'किनकि C-SCAN ले एक दिशामा मात्र अनुरोध सेवा दिँदै अन्तिम छेउमा पुग्छ र फर्कँदा कुनै सेवा नदिई सिधै सुरुमा फर्केर पुनः एकतर्फी सेवा सुरु गर्दछ',
      },
      {
        key: 'B',
        text: 'Because C-SCAN always jumps randomly using a hash function',
        textNe: 'किनकि C-SCAN ले ह्यास फङ्सन प्रयोग गरी अनियमित छलाङ मार्छ',
      },
      {
        key: 'C',
        text: 'Because C-SCAN disables disk caches completely',
        textNe: 'किनकि C-SCAN ले डिस्क क्यास पूर्णतः बन्द गर्छ',
      },
      {
        key: 'D',
        text: 'Because C-SCAN executes requests strictly in LIFO order',
        textNe: 'किनकि C-SCAN ले LIFO क्रममा मात्र काम गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In standard SCAN, cylinders in the middle get visited twice as frequently as extreme-end cylinders; treating cylinders as a circular list in C-SCAN eliminates that outer-track penalty and yields uniform waiting times.',
    explanationNe:
      'सामान्य SCAN मा मध्यभागका सिलिन्डरले दोहोरो सेवा पाउँदा छेउका सिलिन्डर लामो समय पर्खनुपर्छ, तर C-SCAN ले एकै दिशामा मात्र सेवा दिने भएकाले प्रतीक्षा समय समान हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-084',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Distributed Databases & NoSQL',
    subtopicId: 'NTC-DB-05',
    subtopic: 'BASE Consistency Model vs ACID',
    question:
      'In contrast to traditional RDBMS ACID guarantees, what does the "BASE" acronym stand for in large-scale distributed AP NoSQL systems?',
    questionNe:
      'परम्परागत RDBMS को ACID गुणको विपरीत विशाल वितरित NoSQL प्रणालीहरूमा प्रयोग हुने "BASE" को पूरा रूप के हो?',
    options: [
      {
        key: 'A',
        text: 'Binary Access, Synchronous Execution',
        textNe: 'Binary Access, Synchronous Execution',
      },
      {
        key: 'B',
        text: 'Basically Available, Soft state, Eventual consistency',
        textNe: 'Basically Available, Soft state, Eventual consistency',
      },
      {
        key: 'C',
        text: 'Balanced Atomicity, Serialized Encryption',
        textNe: 'Balanced Atomicity, Serialized Encryption',
      },
      {
        key: 'D',
        text: 'Buffered Allocation, Schema Enforcement',
        textNe: 'Buffered Allocation, Schema Enforcement',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Distributed high-availability stores favor BASE (Basically Available, Soft state, Eventual consistency), trading immediate strict consistency for continuous responsiveness across network partitions.',
    explanationNe:
      'उच्च उपलब्धता खोज्ने वितरित NoSQL डाटाबेसहरूले BASE (Basically Available, Soft state, Eventual consistency) मोडेल अपनाउँछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-085',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Computer Architecture & Systems Programming',
    subtopicId: 'NTC-COA-06',
    subtopic: 'Big Endian Network Byte Order vs x86 Little Endian',
    question:
      'Standard TCP/IP protocol headers define "Network Byte Order" using which endianness, explaining why little-endian x86 hosts must invoke htons() and htonl() before transmitting port numbers or IPv4 addresses?',
    questionNe:
      'मानक TCP/IP प्रोटोकल हेडरमा "Network Byte Order" कुन Endianness मा परिभाषित छ, जसका कारण Little-Endian x86 प्रणालीले पठाउनुअघि htons() वा htonl() प्रयोग गर्नुपर्छ?',
    options: [
      { key: 'A', text: 'Little-Endian', textNe: 'Little-Endian' },
      { key: 'B', text: 'Big-Endian (most significant byte at lowest address / transmitted first)', textNe: 'Big-Endian (सबैभन्दा महत्त्वपूर्ण बाइट पहिले पठाइने)' },
      { key: 'C', text: 'Middle-Endian', textNe: 'Middle-Endian' },
      { key: 'D', text: 'Bi-Endian random order', textNe: 'अव्यवस्थित Bi-Endian क्रम' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'RFC 1700 standardizes Network Byte Order as Big-Endian (most significant byte first); functions like htons() (host-to-network short) convert host byte order to Big-Endian on x86/ARM little-endian machines.',
    explanationNe:
      'TCP/IP नेटवर्क बाइट अर्डर Big-Endian हुन्छ, त्यसैले x86 जस्ता Little-Endian मेसिनले htons()/htonl() मार्फत बाइट क्रम रूपान्तरण गर्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-086',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Digital Logic Design',
    subtopicId: 'NTC-COA-07',
    subtopic: 'Implementing 3-Variable Boolean Functions with a 4:1 MUX',
    question:
      'What is the minimum-size Multiplexer (without external logic gates other than an inverter if needed for one literal) capable of implementing ANY arbitrary 3-variable Boolean function f(A, B, C)?',
    questionNe:
      'अतिरिक्त गेट नजोडी (आवश्यक पर्दा एक इन्भर्टर मात्र प्रयोग गरी) कुनै पनि ३–भेरिएबल बुलियन फङ्सन f(A, B, C) कार्यान्वयन गर्न सक्ने सबैभन्दा सानो आकारको Multiplexer कुन हो?',
    options: [
      { key: 'A', text: '2 : 1 Multiplexer', textNe: '२ : १ मल्टिप्लेक्सर' },
      { key: 'B', text: '4 : 1 Multiplexer (with 2 select lines A, B and data inputs tied to 0, 1, C, or C′)', textNe: '४ : १ मल्टिप्लेक्सर (२ सेलेक्ट लाइन A, B र इनपुटमा ०, १, C वा C′)' },
      { key: 'C', text: '16 : 1 Multiplexer only', textNe: '१६ : १ मल्टिप्लेक्सर मात्र' },
      { key: 'D', text: '32 : 1 Multiplexer only', textNe: '३२ : १ मल्टिप्लेक्सर मात्र' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'An n-variable function can always be realized by a 2^(n−1) : 1 MUX by mapping n−1 variables to select lines and 0, 1, or the remaining variable (or its complement) to the data inputs. For n = 3, 2² = 4 ⇒ 4:1 MUX.',
    explanationNe:
      'n–भेरिएबल बुलियन फङ्सन कार्यान्वयन गर्न 2^(n−1) : 1 MUX पर्याप्त हुन्छ। तसर्थ ३ भेरिएबलका लागि ४ : १ MUX नै न्यूनतम आकार हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-087',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Memory Hierarchy & Semiconductor RAM',
    subtopicId: 'NTC-COA-08',
    subtopic: '6T SRAM (Cache) vs 1T-1C DRAM (Main Memory)',
    question:
      'Why do CPU L1/L2/L3 caches use 6-transistor SRAM cells while main system memory uses 1-transistor, 1-capacitor (1T-1C) DRAM cells?',
    questionNe:
      'CPU को L1/L2/L3 क्यासमा ६–ट्रान्जिस्टरयुक्त SRAM र मुख्य मेमोरी (RAM) मा १–ट्रान्जिस्टर १–क्यापासिटरयुक्त DRAM किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'SRAM uses bistable flip-flops (ultra-fast access, no periodic refresh needed, lower density/higher cost for small caches), whereas DRAM stores charge on tiny capacitors (very high density/low cost per GB, needs periodic refresh)',
        textNe: 'SRAM ले फ्लिप–फ्लप प्रयोग गर्ने हुँदा अत्यन्त छिटो र रिफ्रेस नचाहिने (महँगो/कम घनत्व) हुन्छ, जबकि DRAM को क्यापासिटर संरचनाले सस्तोमा उच्च घनत्व दिन्छ तर नियमित रिफ्रेस आवश्यक पर्छ',
      },
      {
        key: 'B',
        text: 'DRAM is non-volatile magnetic storage like an HDD',
        textNe: 'DRAM हार्ड डिस्कजस्तै Non-volatile चुम्बकीय मेमोरी हो',
      },
      {
        key: 'C',
        text: 'SRAM requires constant mechanical spinning at 7200 RPM',
        textNe: 'SRAM लाई ७२०० RPM मा घुमिरहनुपर्छ',
      },
      {
        key: 'D',
        text: 'DRAM cannot store binary zeros',
        textNe: 'DRAM ले बाइनरी ० भण्डारण गर्न सक्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      '6T SRAM retains bits statically while powered and switches in sub-nanoseconds, ideal for small on-die CPU caches. 1T-1C DRAM packs vastly more bits per mm² at low cost for gigabyte-scale RAM despite destructive reads and refresh overhead.',
    explanationNe:
      'SRAM गतिमा तीव्र र रिफ्रेसरहित भएकाले सानो क्यास मेमोरीमा र DRAM सस्तो तथा उच्च क्षमताको हुने भएकाले मुख्य मेमोरीमा प्रयोग गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-088',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SEC',
    topic: 'Web Application Security',
    subtopicId: 'NTC-SEC-05',
    subtopic: 'XSS vs CSRF Primary Defenses',
    question:
      'In web application security hardening, which control set primarily defends against Cross-Site Scripting (XSS) versus Cross-Site Request Forgery (CSRF)?',
    questionNe:
      'वेब एप्लिकेसन सुरक्षामा Cross-Site Scripting (XSS) र Cross-Site Request Forgery (CSRF) आक्रमण रोक्न क्रमशः कुन प्रमुख सुरक्षा उपायहरू अपनाइन्छ?',
    options: [
      {
        key: 'A',
        text: 'XSS: Context-aware output encoding, input sanitization, HttpOnly cookies & Content Security Policy (CSP); CSRF: Cryptographic anti-CSRF synchronizer tokens & SameSite cookie attributes',
        textNe: 'XSS का लागि Context-aware output encoding, HttpOnly कुकी र CSP; CSRF का लागि Anti-CSRF टोकन र SameSite कुकी गुण',
      },
      {
        key: 'B',
        text: 'XSS: Disabling HTTPS; CSRF: Removing all password hashing',
        textNe: 'XSS: HTTPS बन्द गर्ने; CSRF: पासवर्ड ह्यास हटाउने',
      },
      {
        key: 'C',
        text: 'XSS: Increasing MTU size; CSRF: Using UDP instead of TCP',
        textNe: 'XSS: MTU बढाउने; CSRF: TCP को सट्टा UDP प्रयोग गर्ने',
      },
      {
        key: 'D',
        text: 'Both are solved purely by changing the CSS font-family',
        textNe: 'दुवै केवल CSS फन्ट फेरेर समाधान हुन्छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'XSS injects malicious scripts into trusted pages (blocked via output encoding and CSP, with HttpOnly shielding session cookies), whereas CSRF tricks an authenticated browser into sending forged state-changing requests (blocked via anti-CSRF tokens and SameSite=Lax/Strict).',
    explanationNe:
      'XSS रोक्न Output Encoding र CSP प्रयोग गरिन्छ भने प्रमाणित ब्राउजरबाट अनधिकृत अनुरोध पठाउने CSRF रोक्न Anti-CSRF टोकन र SameSite कुकी अपनाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-089',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Software Engineering & Testing',
    subtopicId: 'NTC-SE-06',
    subtopic: 'Regression Testing Purpose After Code Modification',
    question:
      'In software quality assurance and CI/CD pipelines, what is the primary purpose of executing Regression Testing after a bug fix, dependency upgrade, or feature modification?',
    questionNe:
      'सफ्टवेयर गुणस्तर परीक्षण (QA) तथा CI/CD प्रक्रियामा बग फिक्स, अपग्रेड वा कोड परिवर्तन गरिसकेपछि Regression Testing चलाउनुको मुख्य उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'To verify that recent code changes have NOT inadvertently broken or degraded existing working functionality',
        textNe: 'हालै गरिएको कोड परिवर्तनले पहिलेदेखि ठीकसँग चलिरहेका कार्यक्षमतामा कुनै अनपेक्षित खराबी वा त्रुटि नल्याएको सुनिश्चित गर्नु',
      },
      {
        key: 'B',
        text: 'To measure linear regression slopes inside SQL databases only',
        textNe: 'SQL डाटाबेसमा केवल Linear Regression ग्राफ नाप्नु',
      },
      {
        key: 'C',
        text: 'To roll back production servers to an unpatched older binary permanently',
        textNe: 'सर्भरलाई सधैँका लागि पुरानो संस्करणमा फर्काउनु',
      },
      {
        key: 'D',
        text: 'To skip unit testing on all new modules',
        textNe: 'नयाँ मोड्युलहरूमा युनिट टेस्ट नचलाई छल्नु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Regression testing re-runs existing test suites whenever code changes to catch unintended side effects ("regressions") in previously working modules.',
    explanationNe:
      'कोड परिमार्जन वा बग सुधार गर्दा पहिले सही काम गरिरहेका भागहरूमा असर नपरेको प्रमाणित गर्न Regression Testing गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-090',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-AI',
    topic: 'Machine Learning & Data Mining',
    subtopicId: 'NTC-AI-04',
    subtopic: 'Decision Tree Shannon Entropy & Information Gain',
    question:
      'In classical Decision Tree induction algorithms such as ID3 and C4.5, which criterion selects the best splitting attribute at each internal node?',
    questionNe:
      'ID3 र C4.5 जस्ता परम्परागत Decision Tree एल्गोरिदमहरूमा प्रत्येक नोडमा डाटा विभाजन (Split) गर्न उत्तम विशेषता छनोट गर्ने आधार के हो?',
    options: [
      {
        key: 'A',
        text: 'Maximizing Information Gain (or Gain Ratio), defined as the reduction in Shannon Entropy H(S) = −∑ pᵢ log₂(pᵢ) after splitting on that attribute',
        textNe: 'Shannon Entropy H(S) = −∑ pᵢ log₂(pᵢ) मा सबैभन्दा धेरै कमी ल्याउने अर्थात् अधिकतम Information Gain (वा Gain Ratio) दिने विशेषता छान्नु',
      },
      {
        key: 'B',
        text: 'Always choosing the attribute whose name comes first alphabetically',
        textNe: 'सधैँ वर्णानुक्रममा पहिले आउने नामको विशेषता छान्नु',
      },
      {
        key: 'C',
        text: 'Maximizing training classification error at the root node',
        textNe: 'रुट नोडमा तालिम त्रुटि अधिकतम बनाउनु',
      },
      {
        key: 'D',
        text: 'Computing Euclidean distance to zero-mean PCA eigenvectors only',
        textNe: 'केवल PCA आइगेनभेक्टरसँगको युक्लिडियन दूरी नाप्नु',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'ID3 picks the attribute maximizing Information Gain (reduction in Shannon entropy); C4.5 normalizes by split entropy via Gain Ratio to avoid bias toward high-cardinality attributes.',
    explanationNe:
      'ID3 ले Shannon Entropy घटाएर अधिकतम Information Gain दिने र C4.5 ले Gain Ratio प्रयोग गरी उत्तम विभाजक विशेषता छान्दछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
