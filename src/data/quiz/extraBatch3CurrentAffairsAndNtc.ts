import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH3_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-547',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Regional & Multilateral Organizations',
    subtopicId: 'CA-INT-03',
    subtopic: 'BIMSTEC Charter & Nepal Lead Sector',
    question:
      'Following the historic entry into force of the BIMSTEC Charter in May 2024 after ratification by all seven member states, which single priority sector is Nepal designated to lead under BIMSTEC’s reorganized 7-sector framework?',
    questionNe:
      'सबै सात सदस्य राष्ट्रबाट अनुमोदन भई सन् २०२४ मे महिनामा बिम्स्टेक (BIMSTEC) बडापत्र लागू भएपश्चात् पुनर्गठित ७ कार्यक्षेत्रमध्ये नेपालले कुन क्षेत्रको नेतृत्व गर्दछ?',
    options: [
      { key: 'A', text: 'People-to-People Contact (Culture, Tourism & Forums)', textNe: 'जनस्तरको सम्पर्क (संस्कृति, पर्यटन तथा मञ्चहरू)' },
      { key: 'B', text: 'Security & Counter-Terrorism', textNe: 'सुरक्षा तथा प्रति-आतङ्कवाद' },
      { key: 'C', text: 'Blue Economy & Maritime Transport', textNe: 'ब्लु इकोनोमी तथा सामुद्रिक यातायात' },
      { key: 'D', text: 'Science, Technology & Innovation', textNe: 'विज्ञान, प्रविधि तथा नवप्रवर्तन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under the streamlined 7-sector allocation finalized alongside the BIMSTEC Charter (which took effect on 20 May 2024), Nepal leads "People-to-People Contact" (covering Culture, Tourism, and Poverty/Think-Tank dialogue).',
    explanationNe:
      'सन् २०२४ मे २० बाट लागू भएको बिम्स्टेक बडापत्रअनुसारको ७ क्षेत्रीय कार्यविभाजनमा नेपालले संस्कृति, पर्यटन र जनसम्बन्ध समेट्ने "जनस्तरको सम्पर्क" (People-to-People Contact) क्षेत्रको नेतृत्व गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs (MoFA) — BIMSTEC Charter & Regional Cooperation',
    sourcePath: '/materials/mofa-foreign-policy-brief.pdf',
  },
  {
    id: 'PSC-CA-548',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-03',
    subtopic: 'Paris 2024 Summer Olympics',
    question:
      'In the 2024 Summer Olympics (Games of the XXXIII Olympiad) held in Paris, France, how many Nepali athletes competed across six sporting disciplines, including Nepal’s first-ever Olympic Table Tennis qualifier?',
    questionNe:
      'फ्रान्सको पेरिसमा सम्पन्न सन् २०२४ को ग्रीष्मकालीन ओलम्पिक (३३औँ ओलम्पियाड) मा पहिलोपटक ओलम्पिक छनोट पार गर्ने टेबलटेनिस खेलाडी (स्यान्टु श्रेष्ठ) सहित कति जना नेपाली खेलाडी ६ विधामा सहभागी भएका थिए?',
    options: [
      { key: 'A', text: '7 athletes across 6 sports', textNe: '६ खेल विधामा ७ जना खेलाडी' },
      { key: 'B', text: '18 athletes across 10 sports', textNe: '१० खेल विधामा १८ जना खेलाडी' },
      { key: 'C', text: '3 athletes across 2 sports', textNe: '२ खेल विधामा ३ जना खेलाडी' },
      { key: 'D', text: '12 athletes across 8 sports', textNe: '८ खेल विधामा १२ जना खेलाडी' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal fielded 7 athletes across 6 disciplines (Athletics, Badminton, Judo, Shooting, Swimming [2], and Table Tennis — Santoo Shrestha qualifying directly via South Asian Olympic Qualifiers) at Paris 2024.',
    explanationNe:
      'पेरिस २०२४ ओलम्पिकमा नेपालबाट एथलेटिक्स, ब्याडमिन्टन, जुडो, सुटिङ, पौडी (२) र टेबलटेनिस गरी ६ विधामा ७ जना नेपाली खेलाडी सहभागी भएका थिए।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Olympic Committee & National Sports Council Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-549',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECON',
    topic: 'Federal Budget & Economic Survey',
    subtopicId: 'CA-ECON-03',
    subtopic: 'Fitch First Sovereign Credit Rating',
    question:
      'In November 2024 (Mangsir 2081 BS), what historic first-ever Sovereign Credit Rating and Outlook did international rating agency Fitch Ratings assign to Nepal?',
    questionNe:
      'वि.सं. २०८१ मङ्सिर (नोभेम्बर २०२४) मा अन्तर्राष्ट्रिय रेटिङ एजेन्सी फिच (Fitch Ratings) ले नेपाललाई इतिहासमा पहिलोपटक प्रदान गरेको सार्वभौम साख मूल्याङ्कन (Sovereign Credit Rating) कति रहेको छ?',
    options: [
      { key: 'A', text: 'BB- with a Stable outlook', textNe: '‘BB-’ (स्थिर / Stable परिदृश्यसहित)' },
      { key: 'B', text: 'AAA with a Negative outlook', textNe: '‘AAA’ (नकारात्मक परिदृश्य)' },
      { key: 'C', text: 'CCC+ with a Watch Negative outlook', textNe: '‘CCC+’' },
      { key: 'D', text: 'A+ with a Positive outlook', textNe: '‘A+’' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Fitch Ratings assigned Nepal its inaugural Long-Term Foreign-Currency Issuer Default Rating (IDR) of "BB-" with a "Stable" outlook in November 2024, reflecting strong foreign exchange reserves, low external debt service ratios, and macro stability.',
    explanationNe:
      'फिच रेटिङ्सले नोभेम्बर २०२४ मा नेपालको पर्याप्त विदेशी विनिमय सञ्चिति र न्यून बाह्य ऋण बोझलाई आधार मानी पहिलोपटक "BB-" (Stable Outlook) सार्वभौम साख रेटिङ प्रदान गरेको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Finance — Sovereign Credit Rating Press Release (2081)',
    sourcePath: '/materials/mof-economic-survey.pdf',
  },
  {
    id: 'PSC-CA-550',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Nepal Parichaya & National Updates',
    subtopicId: 'CA-NAT-04',
    subtopic: 'Tourism Capital Declaration',
    question:
      'On 4 Chaitra 2080 BS (17 March 2024), which city was officially declared as the "Tourism Capital of Nepal" (नेपालको पर्यटन राजधानी)?',
    questionNe:
      'वि.सं. २०८० चैत ४ गते नेपाल सरकार र गण्डकी प्रदेश सरकारद्वारा कुन सहरलाई औपचारिक रूपमा "नेपालको पर्यटन राजधानी" घोषणा गरिएको हो?',
    options: [
      { key: 'A', text: 'Lumbini', textNe: 'लुम्बिनी' },
      { key: 'B', text: 'Pokhara', textNe: 'पोखरा' },
      { key: 'C', text: 'Janakpurdham', textNe: 'जनकपुरधाम' },
      { key: 'D', text: 'Dharan', textNe: 'धरान' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Pokhara Metropolitan City was formally proclaimed the Tourism Capital of Nepal on 4 Chaitra 2080 BS in recognition of its Phewa lakeside ecosystem, Annapurna gateway role, and hospitality infrastructure.',
    explanationNe:
      'फेवाताल, अन्नपूर्ण पदमार्गको प्रवेशद्वार तथा पर्यटकीय पूर्वाधारका कारण वि.सं. २०८० चैत ४ मा पोखरालाई औपचारिक रूपमा "नेपालको पर्यटन राजधानी" घोषणा गरिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Parichaya & DoIB Official Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-551',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-CLIM',
    topic: 'Climate Diplomacy & International Events',
    subtopicId: 'CA-CLIM-03',
    subtopic: 'Sagarmatha Sambaad Platform',
    question:
      'What is the thematic focus of "Sagarmatha Sambaad", the Government of Nepal’s signature global multi-stakeholder dialogue forum?',
    questionNe:
      'नेपाल सरकारद्वारा अन्तर्राष्ट्रिय स्तरमा हिमाली मुद्दा उजागर गर्न आयोजना गरिने बहुसरोकारवाला संवाद मञ्च "सगरमाथा संवाद" (Sagarmatha Sambaad) को मुख्य विषयवस्तु के हो?',
    options: [
      {
        key: 'A',
        text: 'Climate change, mountain ecosystems, glacier melt, and the future of humanity',
        textNe: 'जलवायु परिवर्तन, हिमाली पारिस्थितिकीय प्रणाली र मानवताको भविष्य',
      },
      {
        key: 'B',
        text: 'Global cryptocurrency exchange regulation',
        textNe: 'विश्वव्यापी क्रिप्टोकरेन्सी नियमन',
      },
      {
        key: 'C',
        text: 'Deep-sea seabed mining treaties',
        textNe: 'गहिरो समुद्री खनिज उत्खनन सन्धि',
      },
      {
        key: 'D',
        text: 'Nuclear non-proliferation in Europe',
        textNe: 'युरोपमा आणविक निःशस्त्रीकरण',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Sagarmatha Sambaad serves as Nepal’s flagship global dialogue uniting Heads of State, scientists, and civil society around "Climate Change, Mountains and the Future of Humanity".',
    explanationNe:
      '"जलवायु परिवर्तन, हिमाल र मानवताको भविष्य" मूल विषयवस्तुसहित नेपालको हिमाली सङ्कट र जलवायु न्यायबारे विश्वको ध्यानाकर्षण गराउन "सगरमाथा संवाद" मञ्च स्थापना गरिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs — Climate & Mountain Diplomacy',
    sourcePath: '/materials/mofa-foreign-policy-brief.pdf',
  },
  {
    id: 'PSC-CA-552',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-PROJ',
    topic: 'Pride Projects & Aviation',
    subtopicId: 'CA-PROJ-03',
    subtopic: 'Nagdhunga Tunnel Breakthrough',
    question:
      'Achieving its main 2,688-meter tunnel breakthrough in Baisakh 2081 BS (April 2024), which project stands as Nepal’s FIRST modern vehicular highway tunnel?',
    questionNe:
      'वि.सं. २०८१ वैशाख ३ (अप्रिल २०२४) मा २,६८८ मिटर लामो मुख्य सुरुङ छेडिएको (Breakthrough) नेपालको पहिलो आधुनिक सवारी सुरुङमार्ग कुन हो?',
    options: [
      { key: 'A', text: 'Siddhababa Tunnel (Palpa)', textNe: 'सिद्धबाबा सुरुङमार्ग (पाल्पा)' },
      { key: 'B', text: 'Nagdhunga–Sisnekhola Tunnel (Kathmandu–Dhading)', textNe: 'नागढुङ्गा–सिस्नेखोला सुरुङमार्ग (काठमाडौँ–धादिङ)' },
      { key: 'C', text: 'Tinau–Dovan Tunnel', textNe: 'तिनाउ–दोभान सुरुङमार्ग' },
      { key: 'D', text: 'Kulekhani Tunnel', textNe: 'कुलेखानी सुरुङमार्ग' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Constructed with Japanese ODA support (JICA) along the Tribhuvan Highway entry corridor between Thankot/Nagdhunga and Sisnekhola, the Nagdhunga–Sisnekhola Tunnel became Nepal’s first modern highway tunnel upon its April 2024 breakthrough.',
    explanationNe:
      'जापानको सहयोगमा निर्मित काठमाडौँ–धादिङ जोड्ने २.६८८ कि.मि. लामो नागढुङ्गा–सिस्नेखोला सुरुङमार्ग नेपालको पहिलो आधुनिक सवारी सुरुङमार्ग हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Roads & DoIB Infrastructure Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-553',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INTG',
    topic: 'Integrity, AML & Governance',
    subtopicId: 'CA-INTG-03',
    subtopic: 'AML/CFT Omnibus Amendment 2080 & FATF',
    question:
      'Why did Nepal enact the "Act to Amend Certain Nepal Acts Relating to Prevention of Money Laundering and Promotion of Business Environment, 2080" across 19 statutes in Chaitra 2080 BS?',
    questionNe:
      'वि.सं. २०८० चैतमा १९ वटा प्रचलित ऐनहरू संशोधन गर्ने गरी "सम्पत्ति शुद्धीकरण (मनी लाउन्डरिङ) निवारण तथा व्यावसायिक वातावरण प्रवर्द्धनसम्बन्धी केही नेपाल ऐनलाई संशोधन गर्ने ऐन, २०८०" ल्याइनुको प्रमुख उद्देश्य के थियो?',
    options: [
      {
        key: 'A',
        text: 'To strengthen FATF/APG AML-CFT compliance, expand predicate offenses, and modernize beneficial ownership & virtual-asset supervision',
        textNe: 'FATF/APG का मापदण्डअनुसार सम्पत्ति शुद्धीकरण तथा आतङ्कवादी क्रियाकलापमा वित्तीय लगानी निवारण कानुनी संरचना सुदृढ गरी खैरो सूची (Grey List) जोखिम न्यूनीकरण गर्न',
      },
      {
        key: 'B',
        text: 'To abolish corporate income tax and dissolve Nepal Rastra Bank',
        textNe: 'संस्थागत आयकर खारेज गरी नेपाल राष्ट्र बैंक विघटन गर्न',
      },
      {
        key: 'C',
        text: 'To replace the Nepali Rupee with foreign currency',
        textNe: 'नेपाली रुपैयाँको सट्टा विदेशी मुद्रा चलाउन',
      },
      {
        key: 'D',
        text: 'To waive audit requirements for all public enterprises',
        textNe: 'सार्वजनिक संस्थानको लेखापरीक्षण खारेज गर्न',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Following the Asia/Pacific Group (APG) 2023 Mutual Evaluation Report, Nepal amended 19 laws via this omnibus statute in Chaitra 2080 BS to bolster financial intelligence, beneficial ownership transparency, and AML/CFT enforcement.',
    explanationNe:
      'एपीजी (APG) को पारस्परिक मूल्याङ्कन प्रतिवेदनका सिफारिस कार्यान्वयन गरी वित्तीय पारदर्शिता र सम्पत्ति शुद्धीकरण निवारण व्यवस्था बलियो बनाउन २०८० चैतमा १९ ऐन संशोधन गरिएको हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Gazette — AML/CFT Omnibus Amendment Act, 2080',
    sourcePath: '/materials/aml-act-2064.pdf',
  },
  {
    id: 'PSC-CA-554',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-DIG',
    topic: 'Digital Public Infrastructure',
    subtopicId: 'CA-DIG-02',
    subtopic: 'National Cyber Security Policy 2080',
    question:
      'Under Nepal’s National Cyber Security Policy, 2080 (राष्ट्रिय साइबर सुरक्षा नीति, २०८०), which dedicated central institution was established under the Ministry of Communications and Information Technology (MoCIT) to coordinate national cyber incident response?',
    questionNe:
      'राष्ट्रिय साइबर सुरक्षा नीति, २०८० कार्यान्वयनअन्तर्गत सञ्चार तथा सूचना प्रविधि मन्त्रालय मातहत स्थापना गरिएको राष्ट्रिय स्तरको साइबर सुरक्षा समन्वय निकाय कुन हो?',
    options: [
      { key: 'A', text: 'National Cyber Security Center (राष्ट्रिय साइबर सुरक्षा केन्द्र)', textNe: 'राष्ट्रिय साइबर सुरक्षा केन्द्र' },
      { key: 'B', text: 'National Space Exploration Board', textNe: 'राष्ट्रिय अन्तरिक्ष अन्वेषण बोर्ड' },
      { key: 'C', text: 'Postal Savings Directorate', textNe: 'हुलाक बचत निर्देशनालय' },
      { key: 'D', text: 'Press Council Cyber Wing', textNe: 'प्रेस काउन्सिल साइबर एकाइ' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Approved in Shrawan 2080 BS, the National Cyber Security Policy, 2080 led to the establishment of the National Cyber Security Center (NCSC) in Magh 2080 BS to safeguard critical digital infrastructure and oversee incident response.',
    explanationNe:
      'राष्ट्रिय साइबर सुरक्षा नीति, २०८० बमोजिम महत्त्वपूर्ण डिजिटल पूर्वाधारको सुरक्षा तथा साइबर घटना प्रतिकार्य समन्वय गर्न २०८० माघमा "राष्ट्रिय साइबर सुरक्षा केन्द्र" स्थापना गरिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'MoCIT — National Cyber Security Policy, 2080',
    sourcePath: '/materials/digital-nepal-framework.pdf',
  },
  {
    id: 'PSC-CA-555',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENG',
    topic: 'Clean Energy & Hydropower Milestones',
    subtopicId: 'CA-ENG-02',
    subtopic: 'Nepal–India 10,000 MW Power Trade Agreement',
    question:
      'Signed on 4 January 2024 (20 Poush 2080 BS) during the 7th Nepal–India Joint Commission meeting in Kathmandu, what clean-energy export target does the 25-year Nepal–India Long-Term Power Trade Agreement establish?',
    questionNe:
      'वि.सं. २०८० पुस २० (जनवरी ४, २०२४) मा काठमाडौँमा हस्ताक्षरित नेपाल–भारत दीर्घकालीन विद्युत् व्यापार सम्झौताले आगामी १० वर्षभित्र नेपालबाट भारततर्फ कति मेगावाट विद्युत् निर्यात गर्ने लक्ष्य राखेको छ?',
    options: [
      { key: 'A', text: '1,000 MW over 10 years', textNe: '१० वर्षमा १,००० मेगावाट' },
      { key: 'B', text: '10,000 MW over 10 years', textNe: '१० वर्षमा १०,००० मेगावाट' },
      { key: 'C', text: '50,000 MW over 5 years', textNe: '५ वर्षमा ५०,००० मेगावाट' },
      { key: 'D', text: '500 MW over 25 years', textNe: '२५ वर्षमा ५०० मेगावाट' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The 25-year bilateral Long-Term Agreement for Power Trade commits to exporting 10,000 MW of clean hydroelectric power from Nepal to India within a 10-year horizon.',
    explanationNe:
      'नेपाल र भारतबीच सम्पन्न २५ वर्षे दीर्घकालीन विद्युत् व्यापार सम्झौताले आगामी १० वर्षमा नेपालबाट भारततर्फ १०,००० मेगावाट जलविद्युत् निर्यात गर्ने लक्ष्य निर्धारण गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Energy, Water Resources & Irrigation (MoEWRI)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-556',
    level: 'Gazetted Third Class',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ENG',
    topic: 'Clean Energy & Hydropower Milestones',
    subtopicId: 'CA-ENG-03',
    subtopic: 'Green Hydrogen Policy 2080',
    question:
      'Approved by the Council of Ministers in Magh 2080 BS, Nepal’s first "Green Hydrogen Policy, 2080" primarily seeks to utilize surplus monsoon hydroelectricity for:',
    questionNe:
      'वि.सं. २०८० माघमा मन्त्रिपरिषद्बाट स्वीकृत नेपालको प्रथम "हरित हाइड्रोजन नीति, २०८०" ले वर्षायामको अतिरिक्त जलविद्युत् उपयोग गरी मुख्यतः कुन क्षेत्र प्रवर्द्धन गर्ने लक्ष्य राखेको छ?',
    options: [
      {
        key: 'A',
        text: 'Electrolysis-based zero-carbon green hydrogen fuel and domestic green ammonia/chemical fertilizer production',
        textNe: 'विद्युत् विच्छेदन प्रविधिबाट शून्य-कार्बन हरित हाइड्रोजन इन्धन तथा स्वदेशमै रासायनिक मल (ग्रीन एमोनिया) उत्पादन',
      },
      {
        key: 'B',
        text: 'Expanding imported diesel thermal power stations',
        textNe: 'आयातित डिजेल थर्मल प्लान्ट विस्तार',
      },
      {
        key: 'C',
        text: 'Exporting raw coal reserves across the Himalayas',
        textNe: 'कोइला निर्यात प्रवर्द्धन',
      },
      {
        key: 'D',
        text: 'Phasing out all renewable solar mini-grids',
        textNe: 'सौर्य मिनी-ग्रिड विस्थापन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Green Hydrogen Policy, 2080 promotes producing green hydrogen via water electrolysis using surplus clean hydroelectricity, targeting decarbonized transport, industrial heat, and domestic chemical fertilizer (green ammonia/urea) manufacturing.',
    explanationNe:
      'हरित हाइड्रोजन नीति, २०८० ले खेर जाने जलविद्युत्बाट पानीको इलेक्ट्रोलाइसिस गरी हरित हाइड्रोजन र स्वदेशमै रासायनिक मल (ग्रीन एमोनिया) उत्पादन गर्ने दीर्घकालीन मार्गचित्र प्रस्तुत गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'MoEWRI — Green Hydrogen Policy, 2080',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-557',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Regional & Multilateral Organizations',
    subtopicId: 'CA-INT-04',
    subtopic: 'G77 & Non-Aligned Movement Diplomacy',
    question:
      'In multilateral UN diplomacy, which coalition of 134 developing nations (where Nepal holds founding/active membership and chaired the LDC group) serves as the largest intergovernmental bargaining bloc of the Global South on trade, climate finance, and SDG implementation?',
    questionNe:
      'संयुक्त राष्ट्रसङ्घीय कूटनीतिमा नेपालसमेत सक्रिय सदस्य रहेको, विकासोन्मुख तथा ग्लोबल साउथका १३४ राष्ट्रहरूको सबैभन्दा ठूलो अन्तर-सरकारी आर्थिक तथा विकास समन्वय समूह कुन हो?',
    options: [
      { key: 'A', text: 'Group of 77 and China (G77)', textNe: 'जी-७७ तथा चीन समूह (Group of 77 and China)' },
      { key: 'B', text: 'G7 Industrialized Nations', textNe: 'जी-७ औद्योगिक राष्ट्र समूह' },
      { key: 'C', text: 'OECD', textNe: 'ओईसीडी (OECD)' },
      { key: 'D', text: 'European Free Trade Association (EFTA)', textNe: 'इफ्टा (EFTA)' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Established on 15 June 1964 by 77 developing countries (including Nepal) and now comprising 134 members, G77 and China articulates collective Global South positions at the UN on trade, debt, LDC graduation, and climate finance.',
    explanationNe:
      'सन् १९६४ मा ७७ विकासोन्मुख देशहरू (नेपालसमेत) बाट स्थापित भई हाल १३४ सदस्य पुगेको "जी-७७ र चीन" समूह संयुक्त राष्ट्रसङ्घमा विकासोन्मुख राष्ट्रहरूको सबैभन्दा ठूलो सामूहिक आवाज हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs — Multilateral Diplomacy Brief',
    sourcePath: '/materials/mofa-foreign-policy-brief.pdf',
  },
  {
    id: 'PSC-CA-558',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Sports & Literature GK',
    subtopicId: 'CA-HON-04',
    subtopic: '2024 Nobel Peace & Economics Prizes',
    question:
      'Who were awarded the 2024 Nobel Peace Prize and the 2024 Sveriges Riksbank Prize in Economic Sciences respectively?',
    questionNe:
      'सन् २०२४ को नोबेल शान्ति पुरस्कार र अर्थशास्त्रतर्फको नोबेल पुरस्कार क्रमशः कसलाई प्रदान गरिएको थियो?',
    options: [
      {
        key: 'A',
        text: 'Nihon Hidankyo (Peace, for nuclear-free advocacy) and Daron Acemoglu, Simon Johnson & James A. Robinson (Economics, for institutions & prosperity)',
        textNe: 'निहोन् हिदान्क्यो (शान्ति) र ड्यारोन एसेमोग्लु, साइमन जोन्सन तथा जेम्स ए. रोबिन्सन (अर्थशास्त्र)',
      },
      {
        key: 'B',
        text: 'Narges Mohammadi (Peace) and Claudia Goldin (Economics)',
        textNe: 'नर्गेस मोहम्मदी (शान्ति) र क्लाउडिया गोल्डिन (अर्थशास्त्र)',
      },
      {
        key: 'C',
        text: 'WHO (Peace) and Amartya Sen (Economics)',
        textNe: 'विश्व स्वास्थ्य सङ्गठन (शान्ति) र अमर्त्य सेन (अर्थशास्त्र)',
      },
      {
        key: 'D',
        text: 'Maria Ressa (Peace) and Ben Bernanke (Economics)',
        textNe: 'मारिया रेसा (शान्ति) र बेन बर्नान्के (अर्थशास्त्र)',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In October 2024, the Norwegian Nobel Committee awarded the Peace Prize to Japanese Hibakusha organization Nihon Hidankyo, while Acemoglu, Johnson, and Robinson won Economics for researching how inclusive institutions shape national prosperity.',
    explanationNe:
      'सन् २०२४ को नोबेल शान्ति पुरस्कार परमाणु हतियारमुक्त विश्व अभियानका लागि जापानी संस्था "निहोन् हिदान्क्यो" लाई र अर्थशास्त्रतर्फको नोबेल संस्थागत संरचना र समृद्धिसम्बन्धी अनुसन्धानका लागि एसेमोग्लु, जोन्सन र रोबिन्सनलाई दिइयो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Current Affairs Digest (Nobel Foundation 2024)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-559',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-DIG',
    topic: 'Digital Public Infrastructure',
    subtopicId: 'CA-DIG-03',
    subtopic: 'e-Governance Commission & Interoperability',
    question:
      'Chaired by the Prime Minister, which high-level national body oversees cross-agency digital public infrastructure, data-exchange standards, and unified e-service delivery across Nepal’s federal, provincial, and local tiers?',
    questionNe:
      'प्रधानमन्त्रीको अध्यक्षतामा रहने कुन उच्चस्तरीय निकायले नेपालमा सङ्घ, प्रदेश र स्थानीय तहबीच डिजिटल सार्वजनिक सेवा, डाटा आदानप्रदान मापदण्ड र विद्युतीय सुशासनको समन्वय गर्दछ?',
    options: [
      { key: 'A', text: 'e-Governance Commission / Board (विद्युतीय सुशासन आयोग / बोर्ड)', textNe: 'विद्युतीय सुशासन आयोग / बोर्ड' },
      { key: 'B', text: 'Tariff Fixation Commission', textNe: 'महसुल निर्धारण आयोग' },
      { key: 'C', text: 'National Film Development Board', textNe: 'राष्ट्रिय चलचित्र विकास बोर्ड' },
      { key: 'D', text: 'Tea and Coffee Development Board', textNe: 'चिया तथा कफी विकास बोर्ड' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Constituted under the Prime Minister’s leadership with expert commissioners and federal ministers, the e-Governance Commission/Board drives national interoperability, digital governance blueprints, and paperless service delivery.',
    explanationNe:
      'प्रधानमन्त्रीको अध्यक्षतामा गठित "विद्युतीय सुशासन आयोग/बोर्ड" ले सरकारी निकायबीच अन्तर–आबद्धता (Interoperability), डिजिटल डाटा आदानप्रदान र कागजरहित सेवा प्रवाहको नीतिगत समन्वय गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'OPMCM — e-Governance Framework Updates',
    sourcePath: '/materials/digital-nepal-framework.pdf',
  },
  {
    id: 'PSC-CA-560',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-CLIM',
    topic: 'Climate Diplomacy & International Events',
    subtopicId: 'CA-CLIM-04',
    subtopic: 'UNFCCC Loss and Damage Fund',
    question:
      'Operationalized through UNFCCC COP28–COP29 milestones with its Board hosted by the Philippines and the World Bank serving as interim trustee, what is the primary mandate of the global "Loss and Damage Fund"?',
    questionNe:
      'फिलिपिन्समा बोर्ड सचिवालय रहने गरी विश्व बैंकको अन्तरिम ट्रस्टीशिपमा COP28–COP29 बाट कार्यान्वयनमा ल्याइएको विश्वव्यापी "हानी तथा नोक्सानी कोष" (Loss and Damage Fund) को मुख्य उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'Providing climate finance to vulnerable developing countries to recover from irreversible climate-induced disasters (glacial floods, sea-level rise) beyond adaptation limits',
        textNe: 'अनुकूलनको सीमा नाघिसकेका अपरिवर्तनीय जलवायुजन्य विपद् (हिमताल विस्फोट, बाढी, समुद्री सतह वृद्धि) बाट पीडित संवेदनशील विकासोन्मुख राष्ट्रलाई वित्तीय क्षतिपूर्ति र सहयोग उपलब्ध गराउने',
      },
      {
        key: 'B',
        text: 'Subsidizing coal exploration in industrialized nations',
        textNe: 'औद्योगिक देशमा कोइला उत्खनन अनुदान दिने',
      },
      {
        key: 'C',
        text: 'Refinancing commercial aviation airlines globally',
        textNe: 'अन्तर्राष्ट्रिय हवाई कम्पनीहरूलाई कर्जा पुनर्संरचना गर्ने',
      },
      {
        key: 'D',
        text: 'Replacing the International Monetary Fund’s SDR reserve basket',
        textNe: 'अन्तर्राष्ट्रिय मुद्रा कोषको SDR प्रणाली प्रतिस्थापन गर्ने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Crucial to mountain LDCs like Nepal facing GLOFs and extreme monsoon landslides, the UNFCCC Loss and Damage Fund channels dedicated grants/finance for unavoidable climate impacts exceeding adaptation capacity.',
    explanationNe:
      'हिमताल विस्फोट र अतिवृष्टिजस्ता अपरिवर्तनीय जलवायु विपद्को सामना गरिरहेका नेपालजस्ता संवेदनशील राष्ट्रलाई वित्तीय राहत र पुनर्स्थापना सहायता दिन "हानी तथा नोक्सानी कोष" सञ्चालनमा ल्याइएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UNFCCC Climate Finance & Nepal COP Updates',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-561',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Social Protection & SSF',
    subtopicId: 'CA-NAT-05',
    subtopic: 'Contribution-Based Social Security Fund',
    question:
      'Under Nepal’s Contribution-Based Social Security Act, 2074 (योगदानमा आधारित सामाजिक सुरक्षा ऐन), what total percentage of a formal employee’s basic monthly remuneration is deposited into the Social Security Fund (SSF), split between Employer and Employee?',
    questionNe:
      'योगदानमा आधारित सामाजिक सुरक्षा ऐन, २०७४ बमोजिम औपचारिक क्षेत्रका श्रमिकको आधारभूत मासिक पारिश्रमिकको कुल कति प्रतिशत रकम रोजगारदाता र श्रमिकको योगदानबाट सामाजिक सुरक्षा कोष (SSF) मा जम्मा गरिन्छ?',
    options: [
      {
        key: 'A',
        text: '31% total (20% contributed by Employer + 11% by Employee)',
        textNe: 'कुल ३१% (रोजगारदाताबाट २०% र श्रमिकबाट ११%)',
      },
      {
        key: 'B',
        text: '10% total (5% Employer + 5% Employee)',
        textNe: 'कुल १०% (५% + ५%)',
      },
      {
        key: 'C',
        text: '20% total (10% Employer + 10% Employee)',
        textNe: 'कुल २०% (१०% + १०%)',
      },
      {
        key: 'D',
        text: '40% total (25% Employer + 15% Employee)',
        textNe: 'कुल ४०% (२५% + १५%)',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SSF collects 31% of basic monthly salary (20% from the employer + 11% from the employee) to fund medical/maternity care, accident/disability benefits, dependent family protection, and old-age pension schemes.',
    explanationNe:
      'सामाजिक सुरक्षा कोषमा रोजगारदाताको तर्फबाट २०% र योगदानकर्ता श्रमिकको तर्फबाट ११% गरी आधारभूत पारिश्रमिकको कुल ३१% रकम जम्मा हुने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Contribution-Based Social Security Act, 2074 & SSF',
    sourcePath: '/materials/labour-act-2074.pdf',
  },
];

export const EXTRA_BATCH3_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-046',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I & II: Computer Engineering & Telecom',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'TCP/IP Suite & Network Diagnostics',
    subtopicId: 'NTC-NET-04',
    subtopic: 'ARP Resolution & ICMP Diagnostics',
    question:
      'On an Ethernet LAN segment, which protocol resolves a known destination IPv4 address into its 48-bit hardware MAC address, and which Network-layer protocol powers `ping` echo requests and `traceroute` TTL-exceeded feedback?',
    questionNe:
      'इथरनेट LAN नेटवर्कमा ज्ञात IPv4 ठेगानालाई ४८-बिट MAC ठेगानामा रूपान्तरण गर्ने प्रोटोकल कुन हो र `ping` तथा `traceroute` निदान सन्देशका लागि कुन नेटवर्क-लेयर प्रोटोकल प्रयोग हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'ARP (Address Resolution Protocol) and ICMP (Internet Control Message Protocol)',
        textNe: 'ARP (Address Resolution Protocol) र ICMP (Internet Control Message Protocol)',
      },
      {
        key: 'B',
        text: 'DHCP and SNMP',
        textNe: 'DHCP र SNMP',
      },
      {
        key: 'C',
        text: 'BGP and SMTP',
        textNe: 'BGP र SMTP',
      },
      {
        key: 'D',
        text: 'NAT and Telnet',
        textNe: 'NAT र Telnet',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'ARP broadcasts an IP-to-MAC query across the local Layer-2 domain to populate the ARP cache, while ICMP conveys operational error and diagnostic messages (Echo Request/Reply type 8/0, Time Exceeded type 11).',
    explanationNe:
      'ARP ले स्थानीय नेटवर्कमा IP ठेगानाबाट MAC ठेगाना पत्ता लगाउँछ भने ICMP ले Echo Request/Reply (ping) र Time Exceeded (traceroute) जस्ता नियन्त्रण सन्देश प्रवाह गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-047',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'TCP State Machine & Connection Teardown',
    subtopicId: 'NTC-NET-05',
    subtopic: 'Purpose of TCP TIME_WAIT (2·MSL)',
    question:
      'During graceful 4-way TCP connection teardown, why does the host initiating the active close remain in the `TIME_WAIT` state for `2 × MSL` (twice the Maximum Segment Lifetime) before freeing the socket tuple?',
    questionNe:
      'TCP कनेक्सन समाप्त गर्दा सक्रिय रूपमा बन्द गर्ने पक्ष (Active Closer) अन्तिम ACK पठाएपछि किन `2 × MSL` अवधिसम्म `TIME_WAIT` अवस्थामा रहन्छ?',
    options: [
      {
        key: 'A',
        text: 'To let any delayed duplicate segments from the old connection expire in the network and allow retransmission if the final ACK is lost',
        textNe: 'पुरानो कनेक्सनका ढिला भएका डुप्लिकेट प्याकेट नेटवर्कबाट नष्ट हुन दिन र अन्तिम ACK हराएमा पुनः पठाउन सक्षम हुन',
      },
      {
        key: 'B',
        text: 'To flush the DNS root zone cache on every router',
        textNe: 'सबै राउटरको DNS क्याश खाली गर्न',
      },
      {
        key: 'C',
        text: 'To perform RSA key generation for the next HTTP packet',
        textNe: 'अर्को प्याकेटका लागि RSA साँचो सिर्जना गर्न',
      },
      {
        key: 'D',
        text: 'To convert unicast frames into Layer-2 broadcast loops',
        textNe: 'युनिकास्ट फ्रेमलाई ब्रोडकास्ट लुपमा बदल्न',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Holding the 4-tuple in `TIME_WAIT` for 2·MSL prevents stale delayed segments from corrupting a newly incarnated connection on the same ports and ensures the peer’s retransmitted `FIN` receives a proper `ACK`.',
    explanationNe:
      '`TIME_WAIT` (2·MSL) ले पुरानो सेसनका बाटोमा अड्किएका प्याकेटहरू नयाँ कनेक्सनमा मिसिन नदिन र अन्तिम ACK हराएर आएको `FIN` पुन:प्रेसणलाई सम्बोधन गर्न सुरक्षा प्रदान गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-048',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: '5G NR & LTE EPC Core',
    subtopicId: 'NTC-TEL-03',
    subtopic: '5G Control Plane: AMF vs SMF',
    question:
      'In a 5G Standalone (SA) Core control plane, which two Network Functions handle respectively (i) UE registration, reachability, and mobility management, and (ii) PDU session establishment and UE IP address allocation?',
    questionNe:
      '5G Standalone (SA) कोरको कन्ट्रोल प्लेनमा (i) UE दर्ता र मोबिलिटी व्यवस्थापन र (ii) PDU सेसन स्थापना तथा IP ठेगाना वितरण गर्ने नेटवर्क फङ्सनहरू क्रमशः कुन-कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'AMF (Access & Mobility Management Function) and SMF (Session Management Function)',
        textNe: 'AMF (Access & Mobility Management Function) र SMF (Session Management Function)',
      },
      {
        key: 'B',
        text: 'BGP and OSPF',
        textNe: 'BGP र OSPF',
      },
      {
        key: 'C',
        text: 'NRF and NEF',
        textNe: 'NRF र NEF',
      },
      {
        key: 'D',
        text: 'gNodeB and eNodeB',
        textNe: 'gNodeB र eNodeB',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      '5G SBA splits traditional LTE MME duties cleanly: AMF manages connection/registration/mobility over N1/N2, while SMF handles session setup, UPF steering (N4), and subscriber IP addressing.',
    explanationNe:
      '5G कोरमा AMF ले पहुँच तथा मोबिलिटी व्यवस्थापन गर्दछ भने SMF ले PDU सेसन व्यवस्थापन र IP वितरण गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (5G/LTE)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-049',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Optical Fiber & FTTH',
    subtopicId: 'NTC-TEL-04',
    subtopic: 'ITU-T G.984 GPON Wavelength Plan',
    question:
      'In ITU-T G.984 Gigabit Passive Optical Network (GPON) FTTH deployments operated by telecom carriers like NTC, which standard optical wavelengths carry Downstream data (OLT → ONT) and Upstream data (ONT → OLT) over a single fiber strand?',
    questionNe:
      'NTC को FTTH ब्रोडब्यान्डमा प्रयुक्त ITU-T G.984 GPON प्रणालीमा एउटै अप्टिकल फाइबरमार्फत Downstream (OLT → ONT) र Upstream (ONT → OLT) डाटा प्रवाह गर्न क्रमशः कुन वेभलेन्थ (Wavelength) प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: '1490 nm downstream and 1310 nm upstream (with 1550 nm reserved for optional RF overlay video)',
        textNe: '१४९० nm डाउनस्ट्रिम र १३१० nm अपस्ट्रिम (वैकल्पिक RF भिडियोका लागि १५५० nm)',
      },
      {
        key: 'B',
        text: '850 nm downstream and 650 nm upstream',
        textNe: '८५० nm डाउनस्ट्रिम र ६५० nm अपस्ट्रिम',
      },
      {
        key: 'C',
        text: '2.4 GHz downstream and 5 GHz upstream',
        textNe: '२.४ GHz डाउनस्ट्रिम र ५ GHz अपस्ट्रिम',
      },
      {
        key: 'D',
        text: '1310 nm downstream and 1310 nm upstream simultaneously',
        textNe: 'दुवै दिशामा एउटै १३१० nm',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'GPON uses Wavelength Division Multiplexing (WDM) on one single-mode fiber: 1490 nm downstream (~2.488 Gbps) and 1310 nm upstream TDMA (~1.244 Gbps), leaving 1550 nm free for CATV overlay.',
    explanationNe:
      'GPON मा WDM प्रविधिद्वारा डाउनस्ट्रिमका लागि १४९० nm (२.४८८ Gbps) र अपस्ट्रिमका लागि १३१० nm (१.२४४ Gbps) वेभलेन्थ प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (Optical/FTTH)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-050',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ALG',
    topic: 'Algorithm Design Paradigms',
    subtopicId: 'NTC-ALG-04',
    subtopic: 'Greedy Fractional vs 0/1 Knapsack',
    question:
      'Why does sorting items greedily by highest value-to-weight ratio (v_i / w_i) guarantee an optimal solution for the Fractional Knapsack problem in O(n log n) time, yet fail for the 0/1 Knapsack problem?',
    questionNe:
      'मूल्य/तौल अनुपात (v_i / w_i) का आधारमा छान्ने Greedy विधिले Fractional Knapsack समस्यामा सधैँ उत्तम (Optimal) नतिजा दिए तापनि 0/1 Knapsack समस्यामा किन सधैँ सही नतिजा दिँदैन?',
    options: [
      {
        key: 'A',
        text: '0/1 Knapsack forbids splitting items, so picking the highest-ratio item may leave unusable slack capacity that prevents a higher-total combination; 0/1 Knapsack requires Dynamic Programming in O(nW)',
        textNe: '0/1 Knapsack मा वस्तु टुक्र्याउन नपाइने हुँदा खाली ठाउँ (Slack) बाँकी रहन सक्छ, जसले गर्दा उच्च मूल्यको संयोजन छुट्न सक्छ; यसको समाधान Dynamic Programming O(nW) बाट गरिन्छ',
      },
      {
        key: 'B',
        text: 'Because 0/1 Knapsack has negative weights by definition',
        textNe: '0/1 Knapsack मा ऋणात्मक तौल हुने भएकाले',
      },
      {
        key: 'C',
        text: 'Because sorting takes O(2^n) time on integers',
        textNe: 'सर्टिङ गर्न O(2^n) समय लाग्ने भएकाले',
      },
      {
        key: 'D',
        text: 'Because Fractional Knapsack is NP-Complete',
        textNe: 'Fractional Knapsack NP-Complete भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Fractional Knapsack exhibits the greedy-choice property because any remaining capacity can be filled proportionally. In 0/1 Knapsack, indivisible items break that greedy property, necessitating DP over capacity (or branch-and-bound).',
    explanationNe:
      'Fractional Knapsack मा बाँकी ठाउँ आंशिक भागले भर्न मिल्छ, तर 0/1 Knapsack मा सिंगै वस्तु मात्र राख्न पाइने हुँदा Greedy छनोटले इष्टतम नतिजा नदिन सक्छ र Dynamic Programming आवश्यक पर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-051',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ALG',
    topic: 'Hashing & Data Structures',
    subtopicId: 'NTC-ALG-05',
    subtopic: 'Open Addressing vs Separate Chaining',
    question:
      'When implementing an in-memory subscriber lookup hash table, how do Separate Chaining and Open Addressing (linear probing) differ with respect to load factor α = n / m and clustering?',
    questionNe:
      'ह्याश टेबल (Hash Table) मा Separate Chaining र Open Addressing (Linear Probing) बीच लोड फ्याक्टर α = n / m र क्लस्टरिङका आधारमा मुख्य भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'Open Addressing requires α ≤ 1 (slots inside table) and linear probing suffers primary clustering; Separate Chaining handles α > 1 gracefully via linked buckets with O(1 + α) expected search',
        textNe: 'Open Addressing मा α ≤ १ अनिवार्य हुन्छ र Linear Probing मा Primary Clustering देखापर्छ; Separate Chaining मा α > १ हुँदा पनि चेनमार्फत O(1 + α) मा खोजी सम्भव हुन्छ',
      },
      {
        key: 'B',
        text: 'Separate Chaining always fails once α exceeds 0.5',
        textNe: 'Separate Chaining α > ०.५ हुनासाथ विफल हुन्छ',
      },
      {
        key: 'C',
        text: 'Linear probing guarantees O(1) worst-case lookup even when all keys collide',
        textNe: 'सबै साँचो जुधे पनि Linear Probing ले सधैँ O(1) worst-case समय लिन्छ',
      },
      {
        key: 'D',
        text: 'Open Addressing stores pointers outside the table array in balanced AVL trees',
        textNe: 'Open Addressing ले टेबलबाहिर AVL ट्रीमा डाटा राख्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'In Open Addressing every item lives in the hash array itself (requiring n ≤ m, α ≤ 1) and linear probing creates contiguous occupied runs (primary clustering). Separate Chaining appends colliding entries to bucket lists/trees.',
    explanationNe:
      'Open Addressing मा एरेभित्रै डाटा राखिने हुँदा α ≤ १ सीमितता हुन्छ र Linear Probing ले Primary Clustering निम्त्याउँछ, जबकि Separate Chaining मा α > १ मा पनि कार्य गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-052',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'CPU Scheduling & Real-Time Systems',
    subtopicId: 'NTC-OS-04',
    subtopic: 'Round Robin Quantum & Priority Inversion',
    question:
      'In OS kernel scheduling, what happens as the Round-Robin time quantum `q` becomes very large (approaching ∞), and which protocol resolves unbounded Priority Inversion when a low-priority task holds a mutex needed by a high-priority task?',
    questionNe:
      'अपरेटिङ सिस्टमको Round-Robin सिड्युलिङमा टाइम क्वान्टम `q` अत्यधिक ठूलो (∞ तर्फ) भएमा यो कुन एल्गोरिदममा बदलिन्छ, र उच्च प्राथमिकताको कार्यलाई निम्न प्राथमिकताको कार्यले म्युटेक्स रोक्दा हुने Priority Inversion कसरी समाधान गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Degenerates into FCFS (First-Come, First-Served); Priority Inheritance Protocol (PIP)',
        textNe: 'FCFS (First-Come, First-Served) मा बदलिन्छ; Priority Inheritance Protocol (PIP) बाट समाधान हुन्छ',
      },
      {
        key: 'B',
        text: 'Degenerates into Shortest Remaining Time First; Banker’s Algorithm',
        textNe: 'SRTF मा बदलिन्छ; Banker’s Algorithm बाट समाधान हुन्छ',
      },
      {
        key: 'C',
        text: 'Turns into Multi-Level Feedback Queue; Belady’s Protocol',
        textNe: 'MLFQ मा बदलिन्छ; Belady प्रोटोकल',
      },
      {
        key: 'D',
        text: 'Zero context switches occur at q → 0; Round-Robin fixes Priority Inversion',
        textNe: 'q → ० मा कन्टेक्स्ट स्विच शून्य हुन्छ; Round-Robin ले समाधान गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'If `q` exceeds every CPU burst, Round-Robin executes processes sequentially to completion just like FCFS (whereas tiny `q` increases context-switch overhead). Priority Inheritance temporarily elevates the lock-holding low-priority task to the waiting high-priority task’s priority.',
    explanationNe:
      'टाइम क्वान्टम `q` धेरै ठूलो हुँदा हरेक प्रोसेस नटुङ्गिई नछुट्ने हुनाले Round-Robin FCFS बन्छ, र Priority Inversion हटाउन लक समातेको प्रोसेसलाई अस्थायी उच्च प्राथमिकता दिने Priority Inheritance प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-053',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Linux Filesystems & Inodes',
    subtopicId: 'NTC-OS-05',
    subtopic: 'Hard Links vs Symbolic (Soft) Links',
    question:
      'On a Linux server hosting telecom mediation logs, suppose `/var/log/cdr.dat` has both a Hard Link `cdr_hard` and a Symbolic (Soft) Link `cdr_soft`. What happens if the original `/var/log/cdr.dat` entry is removed with `rm`?',
    questionNe:
      'लिनक्स सर्भरमा `/var/log/cdr.dat` को एउटा Hard Link (`cdr_hard`) र अर्को Symbolic Link (`cdr_soft`) बनाइएको छ। मूल फाइल `rm` गरी हटाउँदा के प्रभाव पर्दछ?',
    options: [
      {
        key: 'A',
        text: '`cdr_hard` remains completely readable with intact data (same inode, link count decrements from 2 to 1), whereas `cdr_soft` becomes a broken/dangling link',
        textNe: '`cdr_hard` मा डाटा सुरक्षित भई पढ्न मिल्छ (एउटै inode र link count १ बाँकी रहन्छ), तर `cdr_soft` टुटेको (Dangling) लिङ्क बन्दछ',
      },
      {
        key: 'B',
        text: 'Both `cdr_hard` and `cdr_soft` immediately lose all data blocks',
        textNe: 'दुवै लिङ्कको डाटा तुरुन्तै नष्ट हुन्छ',
      },
      {
        key: 'C',
        text: '`cdr_soft` preserves the inode data while `cdr_hard` turns dangling',
        textNe: '`cdr_soft` ले डाटा बचाउँछ तर `cdr_hard` टुट्छ',
      },
      {
        key: 'D',
        text: 'Hard links can span across different mounted filesystems and point to directories freely',
        textNe: 'Hard link ले फरक फाइलसिस्टम पार गर्न र डाइरेक्टरीमा सहजै बन्न सक्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'A hard link points directly to the file’s inode (data blocks stay allocated while `st_nlink > 0`), whereas a symlink stores a pathname reference and fails with `ENOENT` once the target name is unlinked.',
    explanationNe:
      'Hard link ले सीधै inode लाई सङ्केत गर्ने हुनाले link count शून्य नभएसम्म डाटा सुरक्षित रहन्छ, तर Soft link ले पाथ नाम मात्र राख्ने भएकाले मूल नाम हटेपछि Dangling हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-054',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Transactions, ACID & Recovery',
    subtopicId: 'NTC-DB-04',
    subtopic: 'Write-Ahead Logging (REDO & UNDO)',
    question:
      'During database crash recovery under Write-Ahead Logging (WAL) with STEAL / NO-FORCE buffer management (such as ARIES), what exact roles do the REDO and UNDO phases perform?',
    questionNe:
      'Write-Ahead Logging (WAL) र STEAL / NO-FORCE बफर नीतिमा आधारित डाटाबेस क्र्यास रिकभरी (जस्तै ARIES) मा REDO र UNDO चरणहरूको मुख्य कार्य के हो?',
    options: [
      {
        key: 'A',
        text: 'REDO replays committed transactions whose dirty pages were not yet flushed to disk (NO-FORCE); UNDO rolls back uncommitted transactions whose dirty pages had already reached disk (STEAL)',
        textNe: 'REDO ले कमिट भइसकेका तर डिस्कमा नपुगेका परिवर्तन पुनः लागू गर्छ (NO-FORCE); UNDO ले कमिट नहुँदै डिस्कमा लेखिएका परिवर्तन फिर्ता गर्छ (STEAL)',
      },
      {
        key: 'B',
        text: 'REDO drops all tables while UNDO rebuilds secondary B+ Tree indexes only',
        textNe: 'REDO ले टेबल मेटाउँछ र UNDO ले इन्डेक्स मात्र बनाउँछ',
      },
      {
        key: 'C',
        text: 'UNDO replays committed writes and REDO deletes committed checkpoints',
        textNe: 'UNDO ले कमिटेड डाटा लेख्छ र REDO ले चेकपोइन्ट मेटाउँछ',
      },
      {
        key: 'D',
        text: 'Both phases run only when transactions violate First Normal Form',
        textNe: 'यी चरण 1NF उल्लङ्घन हुँदा मात्र चल्दछन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Under NO-FORCE, committed changes may still reside only in the WAL log at crash time (requiring REDO for Durability). Under STEAL, uncommitted buffer frames may have been flushed to disk (requiring UNDO for Atomicity).',
    explanationNe:
      'NO-FORCE नीतिले गर्दा कमिटेड डाटा डिस्कमा पुग्न बाँकी हुन सक्ने हुँदा Durability का लागि REDO र STEAL ले गर्दा कमिट नभएका डाटा डिस्कमा पुग्न सक्ने हुँदा Atomicity का लागि UNDO आवश्यक पर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-055',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Indexing & Concurrency Control',
    subtopicId: 'NTC-DB-05',
    subtopic: 'Clustered vs Non-Clustered Index',
    question:
      'In relational database physical storage, what fundamentally differentiates a Clustered Index from a Non-Clustered Index on a table?',
    questionNe:
      'रिलेसनल डाटाबेसमा Clustered Index र Non-Clustered Index बीचको मुख्य संरचनात्मक भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'A Clustered Index dictates the actual physical sort order of table data pages at its leaf level (so at most ONE per table), whereas a Non-Clustered Index maintains a separate structure storing key + row locator/clustering key',
        textNe: 'Clustered Index ले टेबलको वास्तविक डाटा पङ्क्तिहरूको भौतिक क्रम (Physical Order) नै निर्धारण गर्छ (अधिकतम १ मात्र सम्भव), तर Non-Clustered Index ले छुट्टै संरचनामा की र पोइन्टर/लोकेटर राख्दछ',
      },
      {
        key: 'B',
        text: 'A table can have 50 Clustered Indexes but at most 1 Non-Clustered Index',
        textNe: 'एउटा टेबलमा ५० वटा Clustered तर १ मात्र Non-Clustered Index हुन्छ',
      },
      {
        key: 'C',
        text: 'Clustered Indexes cannot be built on integer primary keys',
        textNe: 'Clustered Index पूर्णांक प्राइमरी कीमा बनाउन मिल्दैन',
      },
      {
        key: 'D',
        text: 'Non-Clustered Indexes permanently duplicate all table columns across disk sectors',
        textNe: 'Non-Clustered Index ले पूरै टेबल अनिवार्य रूपमा डुप्लिकेट गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Because data rows can only be physically sorted in one sequence on disk, a table has at most one Clustered Index, whereas multiple Non-Clustered Indexes can exist independently pointing to heap RIDs or the clustering key.',
    explanationNe:
      'टेबलको डाटा डिस्कमा एउटै भौतिक क्रममा मात्र मिलाउन सकिने हुँदा प्रतिटेबल अधिकतम एउटा मात्र Clustered Index हुन्छ, तर धेरैवटा Non-Clustered Index बनाउन सकिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-056',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-ARCH',
    topic: 'Pipelining & Memory Hierarchy',
    subtopicId: 'NTC-ARCH-03',
    subtopic: 'Single-Level Page Table Size Math',
    question:
      'A 32-bit virtual-address processor uses a 4 KB (2^12 bytes) page size and 4-byte Page Table Entries (PTEs). What is the memory size of a single-level flat page table required per process?',
    questionNe:
      'एउटा ३२-बिट भर्चुअल एड्रेस स्पेस भएको प्रोसेसरमा ४ KB (2^12 बाइट) को पेज साइज र ४ बाइटको Page Table Entry (PTE) छ भने प्रतिप्रोसेस सिङ्गल-लेभल पेज टेबलको आकार कति हुन्छ?',
    options: [
      { key: 'A', text: '4 MB', textNe: '४ MB' },
      { key: 'B', text: '512 KB', textNe: '५१२ KB' },
      { key: 'C', text: '16 MB', textNe: '१६ MB' },
      { key: 'D', text: '64 KB', textNe: '६४ KB' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'With 32-bit addresses and 12-bit page offsets (4 KB), 32 − 12 = 20 bits identify the Virtual Page Number (2^20 = 1,048,576 entries). At 4 bytes per PTE, size = 2^20 × 4 B = 4 MB.',
    explanationNe:
      '३२-बिट एड्रेसमा ४ KB (१२ बिट अफसेट) हटाउँदा २० बिट (2^20) पेज प्रविष्टि हुन्छन्; प्रतिप्रविष्टि ४ बाइटका दरले 2^20 × ४ बाइट = ४ MB हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-057',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DIG',
    topic: 'Digital Logic & Finite State Machines',
    subtopicId: 'NTC-DIG-02',
    subtopic: 'Universal Gates & Minimum NAND XOR',
    question:
      'Because any Boolean expression can be synthesized purely using them, NAND and NOR are termed "Universal Gates". What is the MINIMUM number of 2-input NAND gates needed to construct a 2-input XOR gate (A ⊕ B)?',
    questionNe:
      'सबै बुलियन फङ्सनहरू निर्माण गर्न सकिने भएकाले NAND र NOR लाई "Universal Gates" भनिन्छ। २-इनपुट XOR गेट (A ⊕ B) बनाउन न्यूनतम कतिवटा २-इनपुट NAND गेट आवश्यक पर्दछन्?',
    options: [
      { key: 'A', text: '3 NAND gates', textNe: '३ वटा' },
      { key: 'B', text: '4 NAND gates', textNe: '४ वटा' },
      { key: 'C', text: '5 NAND gates', textNe: '५ वटा' },
      { key: 'D', text: '6 NAND gates', textNe: '६ वटा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'A 2-input XOR gate takes exactly 4 two-input NAND gates (compute G1 = NAND(A,B), then G2 = NAND(A,G1), G3 = NAND(B,G1), and output = NAND(G2,G3)). By contrast, XNOR requires 5 two-input NAND gates.',
    explanationNe:
      '२-इनपुट XOR गेट निर्माण गर्न न्यूनतम ४ वटा २-इनपुट NAND गेट चाहिन्छ (जबकि XNOR बनाउन ५ वटा NAND गेट आवश्यक पर्दछन्)।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-058',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Digital Modulation & Microwave Links',
    subtopicId: 'NTC-TEL-05',
    subtopic: '64-QAM Bits per Symbol',
    question:
      'In modern broadband microwave backhaul and LTE/5G physical links using 64-QAM (Quadrature Amplitude Modulation), how many bits of information are encoded per transmitted constellation symbol?',
    questionNe:
      'आधुनिक माइक्रोवेभ ब्याकहल तथा LTE/5G रेडियो लिङ्कमा प्रयोग हुने 64-QAM (Quadrature Amplitude Modulation) प्रविधिमा प्रतिसिम्बोल (Symbol) कति बिट डाटा सङ्केतित (Encode) हुन्छ?',
    options: [
      { key: 'A', text: '4 bits per symbol', textNe: '४ बिट प्रतिसिम्बोल' },
      { key: 'B', text: '6 bits per symbol', textNe: '६ बिट प्रतिसिम्बोल' },
      { key: 'C', text: '8 bits per symbol', textNe: '८ बिट प्रतिसिम्बोल' },
      { key: 'D', text: '16 bits per symbol', textNe: '१६ बिट प्रतिसिम्बोल' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'An M-QAM constellation maps log₂(M) bits to each symbol; for 64-QAM, log₂(64) = 6 bits per symbol (compared to 2 bits for QPSK, 4 for 16-QAM, and 8 for 256-QAM).',
    explanationNe:
      'M-QAM मोड्युलेसनमा प्रतिसिम्बोल log₂(M) बिट पठाइन्छ; तसर्थ 64-QAM मा log₂(64) = ६ बिट प्रतिसिम्बोल पठाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-059',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SE',
    topic: 'Architecture & Reliability',
    subtopicId: 'NTC-SE-03',
    subtopic: 'SOLID Dependency Inversion Principle',
    question:
      'In Object-Oriented Software Architecture (SOLID principles), what does the Dependency Inversion Principle (DIP) stipulate for decoupled enterprise telecom billing services?',
    questionNe:
      'Object-Oriented सफ्टवेयर आर्किटेक्चरका SOLID सिद्धान्तमध्ये Dependency Inversion Principle (DIP) ले के निर्दिष्ट गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'High-level policy modules should NOT depend directly on low-level implementation details; both should depend on abstractions (interfaces)',
        textNe: 'उच्च-स्तरीय मोड्युलहरू निम्न-स्तरीय कार्यान्वयन विवरणमा प्रत्यक्ष निर्भर हुनुहुँदैन; दुवै Abstraction (Interface) मा निर्भर हुनुपर्दछ',
      },
      {
        key: 'B',
        text: 'Every class must inherit concretely from a single global God Object',
        textNe: 'सबै क्लास एउटै God Object बाट प्रत्यक्ष उत्तराधिकार लिनुपर्दछ',
      },
      {
        key: 'C',
        text: 'Interfaces should bundle 50 unrelated methods so callers depend on unused APIs',
        textNe: 'सबै विधि एउटै विशाल इन्टरफेसमा राख्नुपर्दछ',
      },
      {
        key: 'D',
        text: 'Database SQL drivers must be hard-instantiated inside UI buttons',
        textNe: 'UI बटनभित्रै डाटाबेस ड्राइभर प्रत्यक्ष बनाइनुपर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'DIP states: (1) High-level modules must not depend on low-level modules; both must depend on abstractions. (2) Abstractions must not depend on details; details must depend on abstractions — enabling clean Dependency Injection and testability.',
    explanationNe:
      'DIP अनुसार उच्च-स्तरीय बिजनेस लजिक र निम्न-स्तरीय डाटाबेस/API विवरण दुवै ठोस क्लासको सट्टा अमूर्त इन्टरफेस (Abstraction) मा निर्भर हुनुपर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-060',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper II: Specialized Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-AI',
    topic: 'Machine Learning Evaluation & Overfitting',
    subtopicId: 'NTC-AI-03',
    subtopic: 'Bias–Variance Trade-off & Cross-Validation',
    question:
      'In supervised machine learning model diagnosis, which behavior characterizes a High-Variance (Overfitting) model vs a High-Bias (Underfitting) model, and why do engineers apply k-fold Cross-Validation during hyperparameter tuning?',
    questionNe:
      'सुपरभाइज्ड मेसिन लर्निङमा High-Variance (Overfitting) र High-Bias (Underfitting) मोडेल कसरी चिनिन्छन् र हाइपरप्यारामिटर ट्युनिङमा k-fold Cross-Validation किन प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'High Variance shows very low training error yet high validation/test error; High Bias shows high error on both training and validation; k-fold CV evaluates generalization reliably without leaking the final test set',
        textNe: 'High Variance मा ट्रेनिङ त्रुटि अति कम तर टेस्ट/भ्यालिडेसन त्रुटि उच्च हुन्छ; High Bias मा दुवैमा उच्च त्रुटि हुन्छ; k-fold CV ले टेस्ट सेट लीक नगरी सामान्यीकरण क्षमता जाँच्छ',
      },
      {
        key: 'B',
        text: 'High Variance improves when removing all regularization and adding noisy polynomial features',
        textNe: 'नियमन हटाएर थप नोइज थप्दा High Variance घट्दछ',
      },
      {
        key: 'C',
        text: 'k-fold CV trains only on the final test split and ignores training folds',
        textNe: 'k-fold CV ले टेस्ट सेटमै मात्र तालिम दिन्छ',
      },
      {
        key: 'D',
        text: 'High Bias means the model memorized every single training sample perfectly',
        textNe: 'High Bias ले मोडेलले ट्रेनिङ डाटा शतप्रतिशत कण्ठ गरेको जनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Overfitting (High Variance) memorizes training noise—yielding near-zero train error but poor generalization—whereas Underfitting (High Bias) fails to capture underlying patterns even on training data. k-fold CV averages validation scores across k folds for unbiased tuning.',
    explanationNe:
      'Overfitting (High Variance) मा ट्रेनिङ डाटा कण्ठ भएर टेस्टमा प्रदर्शन खस्किन्छ र Underfitting (High Bias) मा ट्रेनिङमै उच्च त्रुटि देखिन्छ; k-fold CV ले k भागमा पालैपालो परीक्षण गरी विश्वसनीय मूल्याङ्कन गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NTC Computer Engineer Level 7 Specialized Syllabus (AI/ML)',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
