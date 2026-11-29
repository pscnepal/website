import type { QuizQuestion } from '../../types/assessment';

const COMP_TECH_PHASE2_PDF =
  'https://psc.gov.np/site_uploads/course/20231110070338654dd5cad73731.pdf';

export const EXTRA_BATCH7_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-607',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Pride & Infrastructure',
    subtopicId: 'CA-NAT-23',
    subtopic: 'Melamchi Water Supply Project (26.5 km Diversion Tunnel)',
    question:
      'Conveying raw river water from Ambathan in Sindhupalchok District across a ~26.5-km gravity tunnel to the Sundarijal Water Treatment Plant, which National Pride Project supplies bulk drinking water to the Kathmandu Valley?',
    questionNe:
      'सिन्धुपाल्चोकको अम्बाथानबाट करिब २६.५ कि.मि. लामो गुरुत्वाकर्षण सुरुङमार्फत सुन्दरीजल पानी प्रशोधन केन्द्रमा पानी ल्याई काठमाडौँ उपत्यकामा खानेपानी आपूर्ति गर्ने राष्ट्रिय गौरवको आयोजना कुन हो?',
    options: [
      { key: 'A', text: 'Melamchi Water Supply Project (मेलम्ची खानेपानी आयोजना)', textNe: 'मेलम्ची खानेपानी आयोजना' },
      { key: 'B', text: 'Sunkoshi–Marin Diversion Project', textNe: 'सुनकोशी–मरिण डाइभर्सन आयोजना' },
      { key: 'C', text: 'Babai Irrigation Project', textNe: 'बबई सिँचाइ आयोजना' },
      { key: 'D', text: 'Mahakali Irrigation Project', textNe: 'महाकाली सिँचाइ आयोजना' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The Melamchi Water Supply Project channels ~170 million liters per day (MLD) in Phase I through a 26.5-km headrace tunnel from Sindhupalchok to Sundarijal, with Yangri and Larke expansion planned for subsequent phases.',
    explanationNe:
      'मेलम्ची खानेपानी आयोजनाले सिन्धुपाल्चोकको अम्बाथानबाट २६.५ कि.मि. सुरुङमार्फत सुन्दरीजल हुँदै काठमाडौँ उपत्यकामा दैनिक करिब १७ करोड लिटर खानेपानी आपूर्ति गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Water Supply & National Pride Projects Brief',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-608',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Energy & Power Sector Policy',
    subtopicId: 'CA-NAT-24',
    subtopic: 'Run-of-River Seasonal Surplus vs Reservoir Storage Priority',
    question:
      'Why does Nepal’s electricity grid currently export surplus power during monsoon months while still importing electricity during dry winter months, making reservoir/storage projects like Budhigandaki and Dudhkoshi a strategic priority?',
    questionNe:
      'नेपालको विद्युत प्रणालीले वर्षायाममा बिजुली निर्यात गरे पनि सुख्खा हिउँदयाममा किन अझै विद्युत आयात गर्नुपर्दछ र बूढीगण्डकी तथा दूधकोशीजस्ता जलाशययुक्त आयोजना किन उच्च प्राथमिकतामा राखिएका छन्?',
    options: [
      {
        key: 'A',
        text: 'Because over 90% of Nepal’s existing hydropower plants are Run-of-River (RoR) projects whose river discharge—and electricity output—drops sharply in winter',
        textNe: 'किनकि नेपालका अधिकांश (९०% भन्दा बढी) विद्यमान जलविद्युत आयोजना नदी प्रवाही (Run-of-River) प्रकृतिका भएकाले हिउँदमा नदी बहाव घट्दा उत्पादन स्वतः कम हुन्छ',
      },
      {
        key: 'B',
        text: 'Because Nepal generates 80% of its electricity from offshore wind turbines',
        textNe: 'किनकि नेपालमा ८०% बिजुली समुद्री हावाबाट उत्पादन हुन्छ',
      },
      {
        key: 'C',
        text: 'Because domestic transmission lines automatically shut down every January',
        textNe: 'किनकि प्रसारण लाइन प्रत्येक माघ महिनामा बन्द गरिन्छ',
      },
      {
        key: 'D',
        text: 'Because Kulekhani generates zero electricity in winter',
        textNe: 'किनकि कुलेखानीले हिउँदमा बिजुली निकाल्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Run-of-River plants produce peak power during monsoon snowmelt/rainfall (exporting surplus to India/Bangladesh) but drop to ~30–40% capacity in dry winter months, underscoring the urgent need for seasonal storage reservoirs (Budhigandaki 1,200 MW, Dudhkoshi 635 MW, Uttar Ganga).',
    explanationNe:
      'नदी प्रवाही (RoR) आयोजनाले वर्षामा उच्च र हिउँदमा न्यून उत्पादन गर्ने असन्तुलन हटाउन जलाशययुक्त (Storage) आयोजना निर्माण आवश्यक मानिएको हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Electricity Authority (NEA) Annual Report',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-609',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECO',
    topic: 'Digital Financial Infrastructure',
    subtopicId: 'CA-ECO-06',
    subtopic: 'RTGS & ConnectIPS / National Payment Switch (NPS)',
    question:
      'Under the Payment and Settlement Act, 2075 overseen by Nepal Rastra Bank, what distinct roles do RTGS (Real-Time Gross Settlement) and the National Payment Switch / ConnectIPS perform in Nepal’s payment ecosystem?',
    questionNe:
      'नेपाल राष्ट्र बैंकको नियमनमा रहेको भुक्तानी तथा फर्स्योट ऐन, २०७५ अन्तर्गत RTGS र National Payment Switch (ConnectIPS) ले क्रमशः कुन भूमिका निर्वाह गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'RTGS settles high-value, time-critical interbank transfers individually in real time without netting, whereas NPS/ConnectIPS routes interoperable retail digital account-to-account and card/QR payments',
        textNe: 'RTGS ले ठुलो रकमका अन्तरबैंक भुक्तानी तत्काल व्यक्तिगत आधारमा फर्स्योट गर्दछ भने NPS/ConnectIPS ले खुद्रा डिजिटल खाता, कार्ड र QR भुक्तानी अन्तरआबद्धता सञ्जाल सञ्चालन गर्दछ',
      },
      {
        key: 'B',
        text: 'RTGS handles only paper postage stamps; ConnectIPS prints polymer banknotes',
        textNe: 'RTGS ले हुलाक टिकट र ConnectIPS ले नोट छपाइ गर्दछन्',
      },
      {
        key: 'C',
        text: 'RTGS settles small mobile top-ups under NPR 100 once a year',
        textNe: 'RTGS ले रु. १०० मुनिको रिचार्ज वर्षमा एक पटक फर्स्योट गर्छ',
      },
      {
        key: 'D',
        text: 'Both systems operate solely for foreign stock-market derivatives',
        textNe: 'दुवै प्रणाली विदेशी सेयर डेरिभेटिभका लागि मात्र हुन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'NRB operates RTGS for high-value wholesale/interbank settlement (reducing systemic credit risk), while NCHL’s National Payment Switch and ConnectIPS power instant retail interoperability across banks and wallets.',
    explanationNe:
      'RTGS ले ठुला परिमाणका अन्तरबैंक कारोबारको वास्तविक–समय फर्स्योट गर्दछ भने NPS/ConnectIPS ले खुद्रा डिजिटल भुक्तानी र अन्तरबैंक ट्रान्सफरलाई सहज बनाउँछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NRB Payment Systems Oversight Report',
    sourcePath: '/materials/nrb-monetary-policy.pdf',
  },
  {
    id: 'PSC-CA-610',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Protected Areas & Conservation',
    subtopicId: 'CA-NAT-25',
    subtopic: 'Dhorpatan Hunting Reserve & National Protected Area Count',
    question:
      'Accounting for ~23.39% of Nepal’s total land area, Nepal’s protected-area network comprises 12 National Parks, 1 Wildlife Reserve (Koshi Tappu), 6 Conservation Areas, and ONE unique Hunting Reserve. Where is Nepal’s sole Hunting Reserve located?',
    questionNe:
      'नेपालको कुल क्षेत्रफलको करिब २३.३९% भूभाग ओगटेका १२ राष्ट्रिय निकुञ्ज, १ वन्यजन्तु आरक्ष, ६ संरक्षण क्षेत्रबाहेक नेपालको एकमात्र सिकार आरक्ष (ढोरपाटन सिकार आरक्ष) कुन–कुन जिल्लामा फैलिएको छ?',
    options: [
      { key: 'A', text: 'Dhorpatan Hunting Reserve across Baglung, Myagdi, and Rukum East districts', textNe: 'बागलुङ, म्याग्दी र रुकुम पूर्व जिल्लामा फैलिएको ढोरपाटन सिकार आरक्ष' },
      { key: 'B', text: 'Parsa Hunting Reserve in Bara and Makwanpur', textNe: 'बारा र मकवानपुरको पर्सा सिकार आरक्ष' },
      { key: 'C', text: 'Api–Nampa Hunting Reserve in Darchula', textNe: 'दार्चुलाको अपि–नाम्पा सिकार आरक्ष' },
      { key: 'D', text: 'Gaurishankar Hunting Reserve in Dolakha', textNe: 'दोलखाको गौरीशङ्कर सिकार आरक्ष' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Established in 1987 AD (2044 BS) covering 1,325 km² across Baglung, Myagdi, and Rukum East, Dhorpatan is Nepal’s only Hunting Reserve, famous for controlled Himalayan Blue Sheep (नाउर) and Himalayan Tahr conservation.',
    explanationNe:
      'वि.सं. २०४४ मा स्थापित १,३२५ वर्ग कि.मि. क्षेत्रफलको ढोरपाटन सिकार आरक्ष बागलुङ, म्याग्दी र रुकुम पूर्वमा फैलिएको नेपालको एकमात्र सिकार आरक्ष हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'DNPWC Protected Areas Network Statistics',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-611',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Labor Migration & Diplomacy',
    subtopicId: 'CA-NAT-26',
    subtopic: 'EPS South Korea & Japan SSW G2G Labor Programs',
    question:
      'Alongside Gulf and Malaysian corridors, which two East Asian economies operate formal Government-to-Government (G2G) or language-verified skilled labor frameworks with Nepal (such as EPS and SSW)?',
    questionNe:
      'खाडी र मलेसिया बाहेक नेपालसँग सरकारी/भाषा–परीक्षामा आधारित व्यवस्थित श्रम आप्रवासन प्रणाली (EPS र SSW) सञ्चालन गर्ने दुई प्रमुख पूर्वी एसियाली राष्ट्र कुन–कुन हुन्?',
    options: [
      { key: 'A', text: 'South Korea (Employment Permit System — EPS) and Japan (Specified Skilled Worker — SSW)', textNe: 'दक्षिण कोरिया (EPS) र जापान (SSW)' },
      { key: 'B', text: 'North Korea and Mongolia', textNe: 'उत्तर कोरिया र मङ्गोलिया' },
      { key: 'C', text: 'Brunei and Timor-Leste', textNe: 'ब्रुनाई र टिमोर–लेस्टे' },
      { key: 'D', text: 'Taiwan and Bhutan', textNe: 'ताइवान र भुटान' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Managed by the Department of Foreign Employment (DoFE), South Korea’s G2G Employment Permit System (EPS-TOPIK) and Japan’s Specified Skilled Worker (SSW) framework provide safer, transparent, higher-wage pathways for Nepali workers.',
    explanationNe:
      'दक्षिण कोरियाको EPS प्रणाली र जापानको SSW प्रणालीमार्फत भाषा तथा सीप परीक्षा उत्तीर्ण नेपाली श्रमिकहरू सुरक्षित र उच्च पारिश्रमिकयुक्त रोजगारीमा जाने गर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Labour, Employment & Social Security (MoLESS)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-612',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Science & Global Awards',
    subtopicId: 'CA-HON-10',
    subtopic: '2024 Nobel Prize in Physiology or Medicine (microRNA)',
    question:
      'Who jointly won the 2024 Nobel Prize in Physiology or Medicine for discovering microRNA and its crucial role in post-transcriptional gene regulation across multicellular organisms?',
    questionNe:
      'माइक्रो–आरएनए (microRNA) को खोज र बहुकोशिकीय जीवमा जीन नियमनमा यसको भूमिका पत्ता लगाएबापत सन् २०२४ को चिकित्साशास्त्रतर्फको नोबेल पुरस्कार संयुक्त रूपमा कसलाई प्रदान गरियो?',
    options: [
      { key: 'A', text: 'Victor Ambros and Gary Ruvkun', textNe: 'भिक्टर एम्ब्रोस र ग्यारी रुभकुन' },
      { key: 'B', text: 'Katalin Karikó and Drew Weissman', textNe: 'कातालिन कारिको र ड्रयु वेसम्यान' },
      { key: 'C', text: 'Jennifer Doudna and Emmanuelle Charpentier', textNe: 'जेनिफर डाउडना र इमानुएल शार्पेंतिए' },
      { key: 'D', text: 'Svante Pääbo and Ardem Patapoutian', textNe: 'स्भान्ते पाबो र आर्देम पाटापाउटियन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'American biologists Victor Ambros and Gary Ruvkun earned the 2024 Nobel Prize in Physiology or Medicine for discovering microRNA molecules governing post-transcriptional gene expression.',
    explanationNe:
      'भिक्टर एम्ब्रोस र ग्यारी रुभकुनले microRNA र जीन नियमनसम्बन्धी ऐतिहासिक अनुसन्धानका लागि सन् २०२४ को चिकित्सा नोबेल पुरस्कार प्राप्त गरेका हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nobel Assembly at Karolinska Institutet (2024)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-613',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-HON',
    topic: 'Honors, Science & Global Awards',
    subtopicId: 'CA-HON-11',
    subtopic: '2024 Nobel Prize in Physics (Hopfield & Hinton — Neural Networks)',
    question:
      'Recognized for foundational breakthroughs enabling modern machine learning with artificial neural networks, which two scientists won the 2024 Nobel Prize in Physics?',
    questionNe:
      'आधुनिक मेसिन लर्निङ र कृत्रिम न्युरल नेटवर्क (Artificial Neural Networks) को आधारशिला तयार पार्ने खोजका लागि सन् २०२४ को भौतिकशास्त्रतर्फको नोबेल पुरस्कार कुन दुई वैज्ञानिकले प्राप्त गरे?',
    options: [
      { key: 'A', text: 'John J. Hopfield and Geoffrey E. Hinton', textNe: 'जोन जे. हपफिल्ड र जेफ्री ई. हिन्टन' },
      { key: 'B', text: 'Demis Hassabis and John Jumper (who won Chemistry 2024)', textNe: 'डेमिस हासाबिस र जोन जम्पर (रसायनशास्त्र २०२४ विजेता)' },
      { key: 'C', text: 'Alain Aspect and John Clauser', textNe: 'एलेन आस्पेक्ट र जोन क्लसर' },
      { key: 'D', text: 'Roger Penrose and Kip Thorne', textNe: 'रोजर पेनरोज र किप थोर्न' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'John Hopfield (Hopfield associative memory networks) and Geoffrey Hinton (Boltzmann machines & backpropagation pioneering) won the 2024 Physics Nobel, while Demis Hassabis, John Jumper, and David Baker won Chemistry 2024 for protein structure prediction/design.',
    explanationNe:
      'जोन हपफिल्ड र जेफ्री हिन्टनले सन् २०२४ को भौतिकशास्त्र नोबेल पुरस्कार तथा डेमिस हासाबिस, जोन जम्पर र डेभिड बेकरले रसायनशास्त्र नोबेल प्राप्त गरेका हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Royal Swedish Academy of Sciences — 2024 Nobel Prizes',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-614',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-ECO',
    topic: 'Capital Markets & Financial Regulation',
    subtopicId: 'CA-ECO-07',
    subtopic: 'SEBON Regulatory Role & NEPSE Capital Market',
    question:
      'Established under the Securities Act, 2063, which statutory body serves as Nepal’s apex capital market regulator overseeing NEPSE, CDSC, merchant bankers, mutual funds, and IPO/book-building issuances?',
    questionNe:
      'धितोपत्र ऐन, २०६३ बमोजिम स्थापित भई नेपाल स्टक एक्सचेन्ज (NEPSE), CDSC, मर्चेन्ट बैंकर, म्युचुअल फन्ड तथा IPO/बुक बिल्डिङ निष्कासनको नियमन गर्ने सर्वोच्च पुँजी बजार नियामक निकाय कुन हो?',
    options: [
      { key: 'A', text: 'Securities Board of Nepal (SEBON — नेपाल धितोपत्र बोर्ड)', textNe: 'नेपाल धितोपत्र बोर्ड (SEBON)' },
      { key: 'B', text: 'Nepal Insurance Authority', textNe: 'नेपाल बीमा प्राधिकरण' },
      { key: 'C', text: 'Employee Provident Fund', textNe: 'कर्मचारी सञ्चय कोष' },
      { key: 'D', text: 'Social Security Fund', textNe: 'सामाजिक सुरक्षा कोष' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SEBON regulates Nepal’s primary and secondary securities markets, licensing brokers/merchant banks and enforcing investor-protection disclosures under the Securities Act, 2063.',
    explanationNe:
      'नेपाल धितोपत्र बोर्ड (SEBON) ले धितोपत्र ऐन, २०६३ अनुसार नेपालको सम्पूर्ण पुँजी बजार र लगानीकर्ताको हित संरक्षणको नियमन गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Securities Board of Nepal (SEBON) & MoF Financial Reports',
    sourcePath: '/materials/nrb-monetary-policy.pdf',
  },
  {
    id: 'PSC-CA-615',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Agriculture Modernization Policy',
    subtopicId: 'CA-NAT-27',
    subtopic: 'PM Agriculture Modernization Project (PMAMP) Cluster Tiers',
    question:
      'Operationalizing commercial value-chain farming across Nepal (such as Jhapa Rice Super-Zone, Mustang Apple Zone, and Kavre Potato Zone), what four ascending spatial production cluster tiers structure the Prime Minister Agriculture Modernization Project (PMAMP)?',
    questionNe:
      'नेपालमा व्यावसायिक कृषि मूल्य शृङ्खला विकास गर्न सञ्चालित "प्रधानमन्त्री कृषि आधुनिकीकरण परियोजना" (PMAMP) ले कृषि उत्पादन क्षेत्रलाई सानादेखि ठुला कुन चार क्रमिक एकाइमा वर्गीकरण गरेको छ?',
    options: [
      { key: 'A', text: 'Pocket (पकेट — ≥10 ha), Block (ब्लक — ≥100 ha), Zone (जोन — ≥500 ha), and Super-Zone (सुपरजोन — ≥1,000 ha)', textNe: 'पकेट (१० हे.+), ब्लक (१०० हे.+), जोन (५०० हे.+) र सुपरजोन (१,००० हे.+)' },
      { key: 'B', text: 'Village, Ward, District, and Continent', textNe: 'गाउँ, वडा, जिल्ला र महादेश' },
      { key: 'C', text: 'Macro, Micro, Nano, and Pico farms', textNe: 'म्याक्रो, माइक्रो, न्यानो र पिको फार्म' },
      { key: 'D', text: 'Forest, River, Glacier, and Desert belts', textNe: 'वन, नदी, हिमनदी र मरुभूमि क्षेत्र' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Launched in FY 2073/74, PMAMP clusters specialized crops/livestock from 10-ha Pockets and 100-ha Blocks up to 500-ha Zones and 1,000-ha Super-Zones to achieve economies of scale, mechanization, and processing.',
    explanationNe:
      'प्रधानमन्त्री कृषि आधुनिकीकरण परियोजनाले कृषि क्षेत्रको यान्त्रिकीकरण र व्यावसायिकीकरणका लागि पकेट, ब्लक, जोन र सुपरजोन गरी चार तहको क्लस्टर ढाँचा अपनाएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Agriculture & Livestock Development — PMAMP Brief',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-616',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Trade Logistics & Dry Ports',
    subtopicId: 'CA-NAT-28',
    subtopic: 'Inland Clearance Depots (ICDs): Birgunj Sirsiya & Chobhar Dry Port',
    question:
      'As a landlocked country relying heavily on Indian seaports (Kolkata/Haldia and Visakhapatnam), which two landmark Inland Clearance Depots (Dry Ports) handle Nepal’s rail-linked container freight at the southern border and bulk urban customs clearance inside Kathmandu Valley respectively?',
    questionNe:
      'भूपरिवेष्टित नेपालको समुद्री व्यापार सहज बनाउन दक्षिणी सीमामा रेल्वे सञ्जालसँग जोडिएको मुख्य सुक्खा बन्दरगाह र काठमाडौँ उपत्यकाभित्र सञ्चालनमा ल्याइएको सुक्खा बन्दरगाह क्रमशः कुन–कुन हुन्?',
    options: [
      { key: 'A', text: 'Sirsiya Dry Port (Birgunj, Parsa) and Chobhar Dry Port (Kathmandu)', textNe: 'सिर्सिया सुक्खा बन्दरगाह (वीरगन्ज) र चोभार सुक्खा बन्दरगाह (काठमाडौँ)' },
      { key: 'B', text: 'Jomsom Dry Port and Lukla Dry Port', textNe: 'जोमसोम र लुक्ला सुक्खा बन्दरगाह' },
      { key: 'C', text: 'Rara Dry Port and Jumla Dry Port', textNe: 'रारा र जुम्ला सुक्खा बन्दरगाह' },
      { key: 'D', text: 'Koshi Tappu Dry Port and Dolpa Dry Port', textNe: 'कोशी टप्पु र डोल्पा सुक्खा बन्दरगाह' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Sirsiya ICD in Birgunj (connected by broad-gauge rail to Kolkata/Visakhapatnam) and Chobhar Dry Port in Kathmandu (alongside Bhairahawa, Nepalgunj, Kakarbhitta, Tatopani, and Rasuwagadhi ICDs) are managed by NITDB.',
    explanationNe:
      'नेपाल इन्टरमोडल यातायात विकास समितिअन्तर्गत वीरगन्जको सिर्सिया (रेल्वे लिङ्कसहित) र काठमाडौँको चोभार सुक्खा बन्दरगाह व्यापार सहजीकरणका प्रमुख केन्द्र हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Intermodal Transport Development Board (NITDB)',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-617',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-INT',
    topic: 'Nepal in International Affairs',
    subtopicId: 'CA-INT-13',
    subtopic: 'Nepal’s Dialogue Partner Status in the Shanghai Cooperation Organisation (SCO)',
    question:
      'While holding full membership in the UN, WTO, SAARC, and BIMSTEC, what official status does Nepal hold in the Shanghai Cooperation Organisation (SCO) since signing its Memorandum in March 2016?',
    questionNe:
      'UN, WTO, SAARC र BIMSTEC मा पूर्ण सदस्य रहेको नेपालले सन् २०१६ मार्चदेखि साङ्घाई सहयोग संगठन (SCO) मा कुन आधिकारिक हैसियत प्राप्त गरेको छ?',
    options: [
      { key: 'A', text: 'Dialogue Partner (संवाद साझेदार)', textNe: 'संवाद साझेदार (Dialogue Partner)' },
      { key: 'B', text: 'Permanent Veto Member of the Executive Council', textNe: 'भिटो अधिकारसहितको स्थायी सदस्य' },
      { key: 'C', text: 'Founding Secretariat Host', textNe: 'संस्थापक सचिवालय आयोजक राष्ट्र' },
      { key: 'D', text: 'Nepal has never established any formal relationship with SCO', textNe: 'नेपालको SCO सँग कुनै औपचारिक सम्बन्ध छैन' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal became an official SCO Dialogue Partner on 22 March 2016 (joining regional connectivity, energy, and counter-terrorism dialogues alongside neighbors India and China as full members).',
    explanationNe:
      'नेपाल सन् २०१६ मार्च २२ देखि साङ्घाई सहयोग संगठन (SCO) को "संवाद साझेदार" (Dialogue Partner) राष्ट्रका रूपमा आबद्ध छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs (MoFA) Multilateral Briefs',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-618',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Clean Mobility & Energy Transition',
    subtopicId: 'CA-NAT-29',
    subtopic: 'Rapid Electric Vehicle (EV) Shift & Petroleum Import Substitution',
    question:
      'Driven by domestic hydroelectricity surplus and preferential customs/excise tax differentials compared to internal-combustion cars, what notable shift occurred in Nepal’s passenger four-wheeler vehicle imports during FY 2080/81?',
    questionNe:
      'स्वदेशी जलविद्युतको उपलब्धता र भन्सार/अन्तःशुल्क सहुलियत नीतिसँगै आव २०८०/८१ मा नेपालको यात्रुवाहक चारपाङ्ग्रे सवारीसाधन आयातमा कुन उल्लेखनीय रूपान्तरण देखियो?',
    options: [
      {
        key: 'A',
        text: 'Electric Vehicles (EVs) surged to account for roughly 70%+ of all new private passenger car/jeep/van imports, ranking Nepal among global leaders in EV adoption share',
        textNe: 'विद्युतीय सवारीसाधन (EV) ले कुल नयाँ यात्रुवाहक कार/जिप/भ्यान आयातको करिब ७०% भन्दा बढी हिस्सा ओगट्दै नेपाललाई तीव्र EV रूपान्तरण गर्ने अग्रणी राष्ट्रमा उभ्यायो',
      },
      {
        key: 'B',
        text: 'EV imports fell to 0% due to complete ban on lithium batteries',
        textNe: 'लिथियम ब्याट्री प्रतिबन्धका कारण EV आयात ०% मा झर्‍यो',
      },
      {
        key: 'C',
        text: 'Only steam-powered coal locomotives were imported for urban roads',
        textNe: 'सहरमा कोइलाबाट चल्ने बाफ इन्जिन मात्र आयात गरियो',
      },
      {
        key: 'D',
        text: 'Nepal switched 100% of domestic taxis to imported jet fuel',
        textNe: 'ट्याक्सीहरू शतप्रतिशत जेट इन्धनमा सारिए',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'According to Department of Customs data for FY 2080/81, battery-electric vehicles captured ~70%+ of new passenger car/jeep/van imports—directly supporting Nepal’s NDC 2030/2045 net-zero goals and curbing fossil-fuel import bills.',
    explanationNe:
      'भन्सार विभागको तथ्याङ्कअनुसार आव २०८०/८१ मा आयातित नयाँ यात्रुवाहक चारपाङ्ग्रेमध्ये करिब ७०% भन्दा बढी हिस्सा विद्युतीय सवारी (EV) ले ओगटेका थिए।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Customs & Economic Survey 2080/81',
    sourcePath: '/materials/mof-economic-survey.pdf',
  },
  {
    id: 'PSC-CA-619',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Social & Health Legislation',
    subtopicId: 'CA-NAT-30',
    subtopic: 'Right to Safe Motherhood Act 2075 (98-Day Paid Maternity Leave)',
    question:
      'Aligning with Constitution Article 38(2) across both public and private employers, how many days of fully paid maternity leave (प्रसूति बिदा) are guaranteed under the Right to Safe Motherhood and Reproductive Health Act, 2075?',
    questionNe:
      'संविधानको धारा ३८(२) बमोजिम सरकारी तथा निजी दुवै क्षेत्रका कामदार महिलालाई "सुरक्षित मातृत्व तथा प्रजनन स्वास्थ्य अधिकार ऐन, २०७५" ले कम्तीमा कति दिनको पूर्ण तलबसहितको प्रसूति बिदा सुनिश्चित गरेको छ?',
    options: [
      { key: 'A', text: '60 days', textNe: '६० दिन' },
      { key: 'B', text: '98 days (minimum paid maternity leave across all sectors)', textNe: 'कम्तीमा ९८ दिन (पूर्ण पारिश्रमिकसहितको प्रसूति बिदा)' },
      { key: 'C', text: '45 days', textNe: '४५ दिन' },
      { key: 'D', text: '180 days unpaid', textNe: '१८० दिन बेतलबी' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 13 of the Right to Safe Motherhood and Reproductive Health Act, 2075 mandates at least 98 days of paid maternity leave before/after delivery for every employed woman across government, private, and non-governmental workplaces.',
    explanationNe:
      'सुरक्षित मातृत्व तथा प्रजनन स्वास्थ्य अधिकार ऐन, २०७५ को दफा १३ ले सरकारी, निजी तथा गैर–सरकारी सबै संस्थामा कार्यरत महिलालाई कम्तीमा ९८ दिनको सशुल्क प्रसूति बिदाको हक सुनिश्चित गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Right to Safe Motherhood & Reproductive Health Act, 2075',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
  {
    id: 'PSC-CA-620',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'Sixteenth Periodic Plan Social Targets',
    subtopicId: 'CA-NAT-31',
    subtopic: '16th Plan Broadband Internet & Digital Literacy Targets',
    question:
      'To narrow the digital divide across provinces under the 16th Periodic Plan (2081/82–2085/86), which twin digital-access benchmarks is Nepal targeting by FY 2085/86?',
    questionNe:
      'सोह्रौँ आवधिक योजना (२०८१/८२–२०८५/८६) अन्तर्गत डिजिटल विभेद अन्त्य गर्न आव २०८५/८६ सम्म नेपालले जनसङ्ख्याको कुन डिजिटल पहुँच लक्ष्य निर्धारण गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Expanding broadband/internet household & population access toward ~90% while expanding e-governance integration and digital literacy nationwide',
        textNe: 'करिब ९०% जनसङ्ख्यामा गुणस्तरीय इन्टरनेट/ब्रोडब्यान्ड पहुँच र देशव्यापी ई–गभर्नेन्स तथा डिजिटल साक्षरता विस्तार',
      },
      {
        key: 'B',
        text: 'Restricting internet access strictly to Kathmandu Ring Road offices',
        textNe: 'इन्टरनेट पहुँच काठमाडौँ चक्रपथभित्र मात्र सीमित गर्ने',
      },
      {
        key: 'C',
        text: 'Reducing mobile telephone penetration below 20%',
        textNe: 'मोबाइल पहुँच २०% भन्दा तल झार्ने',
      },
      {
        key: 'D',
        text: 'Eliminating fiber-optic backbones in rural municipalities',
        textNe: 'गाउँपालिकाबाट अप्टिकल फाइबर हटाउने',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The 16th Plan prioritizes ICT infrastructure, broadband connectivity (~90% target), digital public infrastructure, and e-service delivery across all 753 local units.',
    explanationNe:
      'सोह्रौँ आवधिक योजनाले आव २०८५/८६ सम्म करिब ९०% जनसङ्ख्यामा इन्टरनेट पहुँच र सबै स्थानीय तहमा डिजिटल सार्वजनिक सेवा विस्तार गर्ने लक्ष्य राखेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Planning Commission — 16th Periodic Plan Summary',
    sourcePath: '/materials/npc-16th-plan-summary.pdf',
  },
  {
    id: 'PSC-CA-621',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge (Current Affairs)',
    subject: 'Current Affairs & Samasamayik',
    topicId: 'CA-NAT',
    topic: 'National Observances & Heritage',
    subtopicId: 'CA-NAT-32',
    subtopic: 'Martyrs’ Day (Magh 16) & National Unity Day (Poush 27)',
    question:
      'Which matching correctly pairs Nepal’s official commemorative days in Magh and Poush with their historical significance?',
    questionNe:
      'नेपालमा पुस र माघ महिनामा मनाइने आधिकारिक राष्ट्रिय स्मृति दिवसहरू र तिनको ऐतिहासिक सन्दर्भको सही जोडा कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Poush 27 → National Unity Day (Prithvi Jayanti); Magh 16 → Martyrs’ Day (सहिद दिवस) honoring the 1997 BS anti-Rana martyrs and all freedom fighters',
        textNe: 'पुस २७ → राष्ट्रिय एकता दिवस (पृथ्वी जयन्ती); माघ १६ → सहिद दिवस (१९९७ सालका चार सहिदलगायत सम्पूर्ण अमर सहिदको सम्मानमा)',
      },
      {
        key: 'B',
        text: 'Poush 27 → Republic Day; Magh 16 → Constitution Day',
        textNe: 'पुस २७ → गणतन्त्र दिवस; माघ १६ → संविधान दिवस',
      },
      {
        key: 'C',
        text: 'Poush 27 → Civil Service Day; Magh 16 → International Women’s Day',
        textNe: 'पुस २७ → निजामती सेवा दिवस; माघ १६ → अन्तर्राष्ट्रिय महिला दिवस',
      },
      {
        key: 'D',
        text: 'Poush 27 → Democracy Day; Magh 16 → Education Day',
        textNe: 'पुस २७ → प्रजातन्त्र दिवस; माघ १६ → शिक्षा दिवस',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Poush 27 marks Prithvi Narayan Shah’s birth anniversary (National Unity Day), while Magh 16 concludes Martyrs’ Week (Magh 10–16) honoring Shukraraj Shastri, Dharma Bhakta Mathema, Dasharath Chand, Ganga Lal Shrestha, and all martyrs.',
    explanationNe:
      'पुस २७ गते पृथ्वीनारायण शाहको जन्मजयन्ती (राष्ट्रिय एकता दिवस) र माघ १६ गते १९९७ सालका अमर सहिदहरूको स्मृतिमा सहिद दिवस मनाइन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Government of Nepal Official Calendar & DoIB',
    sourcePath: '/materials/doib-nepal-bimonthly.pdf',
  },
];

export const EXTRA_BATCH7_NTC_TECH_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-106',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'IP Addressing & Address Translation',
    subtopicId: 'NTC-NET-13',
    subtopic: 'PAT (NAPT) Port Translation Mechanics',
    question:
      'How does Port Address Translation (PAT / NAPT — NAT Overload) allow thousands of private RFC 1918 LAN hosts to share a single public IPv4 address simultaneously?',
    questionNe:
      'Port Address Translation (PAT / NAT Overload) प्रविधिले एउटै सार्वजनिक IPv4 ठेगानामार्फत हजारौँ निजी (RFC 1918) LAN उपकरणहरूलाई एकैसाथ इन्टरनेटमा कसरी सञ्चार गर्न दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'By rewriting both the private source IP AND the TCP/UDP source port number to unique ephemeral ports on the public IP and maintaining a stateful translation table',
        textNe: 'निजी स्रोत IP सँगै TCP/UDP सोर्स पोर्ट नम्बरलाई समेत अद्वितीय सार्वजनिक पोर्टमा रूपान्तरण गरी स्टेटफुल ट्रान्सलेसन तालिका कायम राखेर',
      },
      {
        key: 'B',
        text: 'By assigning the exact same Layer-2 MAC address to every device worldwide',
        textNe: 'सबै उपकरणलाई उही एउटै MAC ठेगाना दिएर',
      },
      {
        key: 'C',
        text: 'By encapsulating all packets inside ICMP Echo frames without ports',
        textNe: 'पोर्टबिना ICMP Echo फ्रेममा मात्र पठाएर',
      },
      {
        key: 'D',
        text: 'By disabling DNS resolution across the LAN',
        textNe: 'LAN भित्र DNS सेवा बन्द गरेर',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'PAT maps `(Private_IP, Private_Port)` pairs to `(Public_IP, Unique_Ephemeral_Port)` up to ~64K concurrent TCP/UDP flows per protocol per public IP (unlike basic 1:1 static NAT).',
    explanationNe:
      'PAT ले निजी IP र पोर्टको जोडालाई सार्वजनिक IP का विभिन्न पोर्ट नम्बरसँग म्याप गरी एउटै सार्वजनिक IP मा बहु–सत्र सञ्चालन गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-107',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Network Management & Monitoring',
    subtopicId: 'NTC-NET-14',
    subtopic: 'SNMP Manager, Agent, MIB & UDP Ports 161/162',
    question:
      'In carrier network monitoring with SNMP (Simple Network Management Protocol), what data structure defines managed device objects (OIDs), and which UDP ports carry polling requests versus asynchronous Trap alerts?',
    questionNe:
      'टेलिकम नेटवर्क निगरानीमा प्रयोग हुने SNMP (Simple Network Management Protocol) मा उपकरणका मानक सूचक (OIDs) कुन संरचनामा परिभाषित हुन्छन् र Polling तथा Trap सन्देश कुन–कुन UDP पोर्टमा चल्दछन्?',
    options: [
      {
        key: 'A',
        text: 'MIB (Management Information Base); UDP port 161 for Manager polling (Get/Set) and UDP port 162 for asynchronous Agent Traps',
        textNe: 'MIB (Management Information Base); Polling (Get/Set) का लागि UDP पोर्ट १६१ र Agent Trap का लागि UDP पोर्ट १६२',
      },
      {
        key: 'B',
        text: 'ARP Cache; TCP port 22 and TCP port 443',
        textNe: 'ARP Cache; TCP पोर्ट २२ र ४४३',
      },
      {
        key: 'C',
        text: 'BGP RIB; UDP port 53 and UDP port 67',
        textNe: 'BGP RIB; UDP पोर्ट ५३ र ६७',
      },
      {
        key: 'D',
        text: 'Syslog DB; TCP port 25 and TCP port 110',
        textNe: 'Syslog DB; TCP पोर्ट २५ र ११०',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'SNMP Agents expose hierarchical OIDs structured in a MIB (SMI specification); the NMS polls agents on UDP/161 and receives unsolicited SNMP Traps/Informs on UDP/162 (SNMPv3 adds USM authentication and encryption).',
    explanationNe:
      'SNMP मा उपकरणका प्यारामिटर MIB भित्र OID को रूपमा रहन्छन्; Get/Set अनुरोध UDP 161 मा र आकस्मिक Trap सन्देश UDP 162 मा पठाइन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-108',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-NET',
    topic: 'Autonomous System & BGP Routing',
    subtopicId: 'NTC-NET-15',
    subtopic: 'iBGP Split-Horizon Rule & Route Reflectors',
    question:
      'To prevent routing loops inside an Autonomous System (AS) where AS_PATH does not change across internal peers, what strict forwarding rule applies to iBGP speakers, and how do large ISP cores avoid an N(N−1)/2 full mesh?',
    questionNe:
      'Autonomous System (AS) भित्र आन्तरिक iBGP पियरहरूबीच AS_PATH परिवर्तन नहुने हुँदा राउटिङ लुप रोक्न कुन नियम लागू हुन्छ र ठुला ISP नेटवर्कमा N(N−1)/2 Full-Mesh झन्झट हटाउन के प्रयोग गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'iBGP split-horizon rule forbids re-advertising routes learned from one iBGP peer to another iBGP peer; large ISPs deploy BGP Route Reflectors (or Confederations)',
        textNe: 'iBGP Split-Horizon नियमले एक iBGP पियरबाट सिकेको रूट अर्को iBGP पियरलाई पुनः पठाउन दिँदैन; ठुला ISP ले Route Reflector (वा Confederation) प्रयोग गर्दछन्',
      },
      {
        key: 'B',
        text: 'iBGP floods every packet via Layer-2 ARP broadcast',
        textNe: 'iBGP ले Layer-2 ARP ब्रोडकास्टबाट पठाउँछ',
      },
      {
        key: 'C',
        text: 'eBGP replaces all iBGP sessions using static RIP timers',
        textNe: 'eBGP ले RIP टाइमर प्रयोग गरी प्रतिस्थापन गर्छ',
      },
      {
        key: 'D',
        text: 'iBGP relies exclusively on hop-count ≤ 15 like RIP',
        textNe: 'iBGP ले १५ हप सीमा प्रयोग गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Because iBGP does not prepend the local AS number to AS_PATH, iBGP routers will not relay iBGP-learned prefixes to other iBGP peers—requiring either a full mesh or centralized Route Reflectors / AS Confederations.',
    explanationNe:
      'iBGP मा AS_PATH नथपिने भएकाले लुप रोक्न एक iBGP बाट सिकेको रूट अर्को iBGP मा पठाइँदैन; स्केलेबिलिटीका लागि Route Reflector प्रयोग गरिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-109',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Software-Defined Networking (SDN)',
    subtopicId: 'NTC-TEL-12',
    subtopic: 'SDN Decoupled Control Plane vs Data Plane & OpenFlow',
    question:
      'What architectural shift defines Software-Defined Networking (SDN) in modern programmable telecom transport networks, and what role does a southbound protocol such as OpenFlow play?',
    questionNe:
      'आधुनिक प्रोग्रामेबल टेलिकम नेटवर्कमा Software-Defined Networking (SDN) को मुख्य संरचनात्मक परिवर्तन के हो र OpenFlow जस्तो Southbound प्रोटोकलले के कार्य गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'SDN decouples the centralized programmable Control Plane (Controller) from the hardware Data/Forwarding Plane (Switches); OpenFlow lets the Controller program flow tables on switches',
        textNe: 'SDN ले केन्द्रीकृत Control Plane (Controller) लाई Data/Forwarding Plane (Switches) बाट अलग गर्छ; OpenFlow ले Controller बाट स्विचका Flow Tables प्रोग्राम गर्न मद्दत गर्छ',
      },
      {
        key: 'B',
        text: 'SDN embeds manual CLI scripts directly inside physical copper RJ-45 plugs',
        textNe: 'SDN ले तामाको तारको प्लगमै म्यानुअल CLI राख्छ',
      },
      {
        key: 'C',
        text: 'SDN eliminates all routing tables and forces random packet flooding',
        textNe: 'SDN ले राउटिङ टेबल हटाएर अनियमित फ्लडिङ गर्छ',
      },
      {
        key: 'D',
        text: 'OpenFlow is a Layer-1 fiber splicing laser standard',
        textNe: 'OpenFlow लेजर स्प्लाइसिङ मापदण्ड हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'By separating logically centralized routing intelligence (Control Plane) from fast match-action packet forwarding (Data Plane), SDN controllers program switches dynamically via southbound APIs (OpenFlow, P4Runtime, NETCONF).',
    explanationNe:
      'SDN ले Control Plane लाई केन्द्रीकृत कन्ट्रोलरमा सार्छ र स्विचहरूलाई केवल छिटो Data Forwarding Plane बनाउँछ, जहाँ OpenFlow ले कन्ट्रोलर–स्विच संवाद गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-110',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Graph Traversal & Applications',
    subtopicId: 'NTC-DSA-11',
    subtopic: 'BFS Unweighted Shortest Path vs DFS Strongly Connected Components',
    question:
      'In graph algorithms on a graph with V vertices and E edges, which statement accurately contrasts Breadth-First Search (BFS) and Depth-First Search (DFS)?',
    questionNe:
      'V भर्टेक्स र E एज भएको ग्राफमा Breadth-First Search (BFS) र Depth-First Search (DFS) बीचको सही प्राविधिक तुलना कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Both run in O(V + E) on adjacency lists; BFS uses a FIFO queue to guarantee shortest hop-count paths in unweighted graphs, whereas DFS uses a stack/recursion ideal for cycle detection, topological sorting, and Kosaraju/Tarjan SCCs',
        textNe: 'दुवै O(V + E) समयमा चल्छन्; BFS ले FIFO क्यु प्रयोग गरी तौल–रहित (Unweighted) ग्राफमा सबैभन्दा छोटो बाटो दिन्छ भने DFS ले Stack/Recursion द्वारा चक्र जाँच, टोपोलोजिकल सर्ट र SCC निकाल्छ',
      },
      {
        key: 'B',
        text: 'BFS always requires O(V³) time; DFS guarantees shortest paths in weighted graphs with negative edges',
        textNe: 'BFS ले O(V³) समय लिन्छ र DFS ले ऋणात्मक भारयुक्त छोटो बाटो दिन्छ',
      },
      {
        key: 'C',
        text: 'DFS uses a FIFO queue while BFS uses a priority min-heap',
        textNe: 'DFS ले FIFO क्यु र BFS ले min-heap प्रयोग गर्दछ',
      },
      {
        key: 'D',
        text: 'Neither traversal can detect cycles in an undirected graph',
        textNe: 'कुनैले पनि Undirected ग्राफमा लुप पत्ता लगाउन सक्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'BFS expands level by level via a queue (finding minimum-edge paths in O(V+E)), while DFS explores deep branches via a call stack (powering cycle checks, articulation points, topological order, and Strongly Connected Components).',
    explanationNe:
      'Adjacency list मा दुवै O(V+E) मा चल्छन्: BFS ले अनवेटेड ग्राफमा न्यूनतम हप बाटो दिन्छ भने DFS ले चक्र पहिचान, टोपोलोजिकल क्रम र SCC विश्लेषण गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-111',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DSA',
    topic: 'Algorithm Analysis & Data Structures',
    subtopicId: 'NTC-DSA-12',
    subtopic: 'Amortized O(1) Push in Dynamically Resized Arrays',
    question:
      'When a dynamic array (such as C++ `std::vector` or Python `list`) doubles its capacity whenever it becomes full (copying existing elements), what are the worst-case single-push cost and the amortized per-push cost over n insertions respectively?',
    questionNe:
      'जब एउटा डायनामिक एरे (जस्तै C++ `std::vector` वा Python `list`) भरिनासाथ क्षमता दोब्बर (Capacity Doubling) गर्दछ, तब n पटक थप्दा एकल Push को Worst-Case समय र प्रति Push Amortized समय क्रमशः कति हुन्छ?',
    options: [
      { key: 'A', text: 'Worst-case single push: O(n); Amortized per push: O(1)', textNe: 'एकल Worst-case: O(n); Amortized प्रति Push: O(1)' },
      { key: 'B', text: 'Worst-case single push: O(1); Amortized per push: O(n²)', textNe: 'एकल Worst-case: O(1); Amortized: O(n²)' },
      { key: 'C', text: 'Both worst-case and amortized are O(log n)', textNe: 'दुवै O(log n)' },
      { key: 'D', text: 'Both worst-case and amortized are O(n)', textNe: 'दुवै O(n)' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Although resizing at powers of 2 copies O(n) elements on that single push, total copies across n insertions sum to 1 + 2 + 4 + ... + n < 2n, yielding O(2n)/n = O(1) amortized time per push (unlike fixed-increment resizing which degrades to Θ(n) amortized).',
    explanationNe:
      'क्षमता दोब्बर गर्दा रिसाइज हुने चरणमा O(n) लागे पनि कुल n इन्सर्सनमा प्रतिलिपि खर्च < 2n मात्र हुने भएकाले औसत Amortized लागत O(1) हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-112',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'Operating Systems & IPC',
    subtopicId: 'NTC-OS-09',
    subtopic: 'Shared Memory vs Message Passing Inter-Process Communication',
    question:
      'Comparing the two fundamental OS Inter-Process Communication (IPC) models—Shared Memory (`shm_open`/`mmap`) versus Message Passing (pipes, sockets, message queues)—why does Shared Memory deliver superior throughput for bulk local data?',
    questionNe:
      'अपरेटिङ सिस्टमको दुई मुख्य Inter-Process Communication (IPC) ढाँचा—Shared Memory र Message Passing (Pipes/Sockets)—तुलना गर्दा ठुलो स्थानीय डाटा आदानप्रदानमा Shared Memory ले किन उच्च गति दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Once the shared physical memory region is mapped into both processes’ address spaces, reads/writes proceed at RAM speed with zero kernel syscalls or kernel-buffer copying per transfer (though processes must synchronize explicitly)',
        textNe: 'एक पटक साझा मेमोरी क्षेत्र दुवै प्रोसेसको एड्रेस स्पेसमा म्याप भएपछि प्रत्येक डाटा ट्रान्सफरमा कर्नेल सिस्टम कल वा बफर कपी नगरी सिधै RAM गतिमा पढ्न–लेख्न मिल्ने भएकाले',
      },
      {
        key: 'B',
        text: 'Because Shared Memory automatically encrypts every byte with 4096-bit RSA',
        textNe: 'किनकि Shared Memory ले स्वतः 4096-bit RSA इन्क्रिप्सन गर्छ',
      },
      {
        key: 'C',
        text: 'Because Message Passing can only run over Ethernet cables across continents',
        textNe: 'किनकि Message Passing महादेशीय इथरनेटमा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'Because Shared Memory requires zero synchronization primitives even for concurrent writers',
        textNe: 'किनकि समानान्तर लेखनमा पनि कुनै सिङ्क्रोनाइजेसन नचाहिने भएकाले',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Message passing requires OS kernel intervention (`send`/`recv` traps + copying user→kernel→user), whereas Shared Memory only invokes the kernel during initial setup—making it ultra-fast when paired with mutexes/semaphores.',
    explanationNe:
      'Message Passing मा हरेक सन्देशमा कर्नेल कल र मेमोरी प्रतिलिपि लाग्छ, तर Shared Memory सेटअपपछि सिधै RAM बाट कार्य हुने भएकाले अत्यधिक तीव्र हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-113',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-OS',
    topic: 'File Systems & Storage Internals',
    subtopicId: 'NTC-OS-10',
    subtopic: 'Unix i-node Multi-Level Indexed Allocation',
    question:
      'In classic Unix/ext-style file systems using an `i-node` (Index Node) structure with Direct, Single-Indirect, Double-Indirect, and Triple-Indirect block pointers, why is this multi-level indexed design chosen over simple Linked Allocation (FAT)?',
    questionNe:
      'Unix/ext फाइल सिस्टममा Direct, Single-Indirect, Double-Indirect र Triple-Indirect ब्लक प्वाइन्टरसहितको `i-node` संरचना सामान्य Linked Allocation (FAT) भन्दा किन श्रेष्ठ मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'It supports fast O(1) direct random access to arbitrary file offsets without traversing pointer chains, keeps metadata compact for small files, and scales smoothly to huge multi-gigabyte/terabyte files without external fragmentation',
        textNe: 'यसले बीचका ब्लक नछोई सिधै जुनसुकै फाइल अफसेटमा O(1) रेन्डम पहुँच दिन्छ, साना फाइलका लागि कम मेटाडाटा लिन्छ र ठुला फाइलमा External Fragmentation बिना सहजै विस्तार हुन्छ',
      },
      {
        key: 'B',
        text: 'It eliminates the need for any disk blocks on storage media',
        textNe: 'यसले डिस्क ब्लक नै नचाहिने बनाउँछ',
      },
      {
        key: 'C',
        text: 'It stores file names directly inside the CPU registers permanently',
        textNe: 'यसले फाइल नाम स्थायी रूपमा CPU रजिस्टरमा राख्छ',
      },
      {
        key: 'D',
        text: 'It limits maximum file size strictly to 512 bytes',
        textNe: 'यसले अधिकतम फाइल साइज ५१२ बाइटमा सीमित गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Multi-level `i-node` indexing serves small files immediately via direct pointers in the inode while supporting massive files via indirect trees—combining zero external fragmentation with fast random seeking (unlike linear FAT traversal).',
    explanationNe:
      'बहु–तह `i-node` इन्डेक्सिङले साना फाइललाई Direct प्वाइन्टरबाट र ठुला फाइललाई Indirect प्वाइन्टर ट्रीबाट छिटो रेन्डम पहुँच तथा Fragmentation-मुक्त भण्डारण दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-114',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'Relational Database Theory',
    subtopicId: 'NTC-DB-08',
    subtopic: 'Lossless-Join Decomposition Necessary & Sufficient Condition',
    question:
      'When decomposing a relation R into two sub-relations R₁ and R₂ under a set of functional dependencies F, what is the necessary and sufficient condition guaranteeing a Lossless-Join Decomposition (no spurious tuples when naturally joined)?',
    questionNe:
      'कुनै रिलेसन R लाई Functional Dependencies (F) अन्तर्गत दुई उप–रिलेसन R₁ र R₂ मा विभाजन गर्दा प्राकृतिक Join पछि नक्कली टपल (Spurious Tuples) नआउने Lossless-Join Decomposition को अनिवार्य सर्त के हो?',
    options: [
      {
        key: 'A',
        text: 'Their common attribute intersection (R₁ ∩ R₂) MUST be a Superkey of at least one of R₁ or R₂ (i.e., (R₁ ∩ R₂) → R₁ or (R₁ ∩ R₂) → R₂ in F⁺)',
        textNe: 'दुवैको साझा गुण (R₁ ∩ R₂) कम्तीमा R₁ वा R₂ मध्ये एकको Superkey हुनैपर्छ (अर्थात् (R₁ ∩ R₂) → R₁ वा R₂)',
      },
      {
        key: 'B',
        text: 'R₁ and R₂ must have completely empty intersection (R₁ ∩ R₂ = ∅)',
        textNe: 'R₁ र R₂ बीच कुनै साझा गुण हुनुहुँदैन',
      },
      {
        key: 'C',
        text: 'Both R₁ and R₂ must have identical column counts',
        textNe: 'दुवैमा स्तम्भ सङ्ख्या बराबर हुनैपर्छ',
      },
      {
        key: 'D',
        text: 'All foreign keys must be deleted prior to decomposition',
        textNe: 'विभाजनअघि सबै Foreign Key हटाउनुपर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'By Heath’s Theorem, decomposing R into (R₁, R₂) is lossless iff `(R₁ ∩ R₂)⁺` contains all attributes of `R₁` or all attributes of `R₂`—preventing spurious rows on `R₁ ⋈ R₂`.',
    explanationNe:
      'Heath को प्रमेयअनुसार साझा विशेषता (R₁ ∩ R₂) ले कम्तीमा R₁ वा R₂ को पूरै टपल निर्धारण (Superkey) गरेमा मात्र विभाजन Lossless हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-115',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-DB',
    topic: 'NoSQL Data Models & Architecture',
    subtopicId: 'NTC-DB-09',
    subtopic: 'Wide-Column, Document, Key-Value & Graph NoSQL Use Cases',
    question:
      'Which NoSQL database pairing accurately matches the data model to real-world telecom and large-scale engineering workloads?',
    questionNe:
      'टेलिकम तथा बृहत् प्रणालीमा प्रयोग हुने NoSQL डाटाबेस मोडेल र तिनका प्रमुख उपयोग क्षेत्रको सही जोडा कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Key–Value (Redis) → ultra-low-latency session cache/rate limiting; Document (MongoDB) → flexible nested JSON catalogs; Wide-Column (Cassandra) → high-write time-series/CDR logs; Graph (Neo4j) → fraud/network topology traversal',
        textNe: 'Key–Value (Redis) → अति–छिटो क्यास/सेसन; Document (MongoDB) → लचिलो JSON अभिलेख; Wide-Column (Cassandra) → उच्च–लेखन टाइम–सिरिज/CDR लग; Graph (Neo4j) → नेटवर्क/जालो सम्बन्ध विश्लेषण',
      },
      {
        key: 'B',
        text: 'Redis is strictly for offline batch SQL joins across petabyte disks',
        textNe: 'Redis केवल पेटाबाइट डिस्क SQL Join का लागि मात्र हो',
      },
      {
        key: 'C',
        text: 'Cassandra enforces single-node synchronous 2PC across all queries',
        textNe: 'Cassandra एकल–नोड 2PC मा मात्र चल्छ',
      },
      {
        key: 'D',
        text: 'Neo4j cannot represent multi-hop relationships',
        textNe: 'Neo4j ले बहु–चरण सम्बन्ध देखाउन सक्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Each NoSQL family optimizes a distinct access pattern: in-memory Key-Value (Redis), semi-structured Document (MongoDB), partitioned LSM Wide-Column (Cassandra for write-heavy CDRs/telemetry), and index-free-adjacency Graph (Neo4j).',
    explanationNe:
      'Redis छिटो क्यासिङ, MongoDB JSON दस्तावेज, Cassandra उच्च–गति CDR/टाइम–सिरिज लेखन र Neo4j जटिल सम्बन्ध ग्राफ विश्लेषणमा उत्कृष्ट हुन्छन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-116',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Pipelining & Speculative Execution',
    subtopicId: 'NTC-COA-10',
    subtopic: 'Dynamic Branch Prediction & Speculative Pipeline Flushing',
    question:
      'In deep superscalar CPU pipelines, why does a 2-bit saturating counter branch predictor outperform a naive 1-bit predictor on nested loops?',
    questionNe:
      'गहिरो सुपरस्केलर CPU पाइपलाइनमा Nested Loop जस्ता कोड चल्दा सामान्य १–बिट Branch Predictor भन्दा २–बिट Saturating Counter Predictor ले किन उच्च सटीकता दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because a 2-bit predictor requires TWO consecutive mispredictions to flip its Strongly Taken/Not-Taken state, preventing double misprediction penalties on every inner-loop exit and re-entry',
        textNe: 'किनकि २–बिट प्रेडिक्टरमा अवस्था उल्टिन लगातार २ पटक गलत अनुमान हुनुपर्छ, जसले प्रत्येक इनर–लुप बाहिरिँदा र पुनः छिर्दा लाग्ने दोहोरो Misprediction जरिवाना घटाउँछ',
      },
      {
        key: 'B',
        text: 'Because a 2-bit predictor halts the CPU clock until branch outcomes arrive from SSD',
        textNe: 'किनकि यसले SSD बाट नतिजा नआउन्जेल घडी रोक्छ',
      },
      {
        key: 'C',
        text: 'Because a 1-bit predictor uses infinite floating-point registers',
        textNe: 'किनकि १–बिटमा अनन्त फ्लोटिङ–प्वाइन्ट रजिस्टर चाहिन्छ',
      },
      {
        key: 'D',
        text: 'Because a 2-bit predictor eliminates all ALU instruction dependencies',
        textNe: 'किनकि यसले सबै ALU निर्भरता हटाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'With a 1-bit predictor, exiting an inner loop flips the bit to Not-Taken, causing a second misprediction on the next loop entry; a 2-bit hysteresis counter (00, 01, 10, 11) ignores the isolated loop-exit exception.',
    explanationNe:
      '१–बिटमा लुप बाहिरिने एक मात्र घटनाले अवस्था उल्ट्याएर अर्को प्रवेशमा पुनः गल्ती गराउँछ, तर २–बिट हिस्टेरेसिसले एकल अपवादमा भविष्यवाणी नबदली उच्च हिट–दर दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-117',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-COA',
    topic: 'Sequential Digital Logic',
    subtopicId: 'NTC-COA-11',
    subtopic: 'JK Flip-Flop Race-Around Condition & Edge-Triggered Solution',
    question:
      'In a level-triggered JK Latch/Flip-Flop when J = 1, K = 1, and Clock = 1 remains HIGH longer than the gate propagation delay (t_p), what phenomenon occurs, and how do synchronous designs eliminate it?',
    questionNe:
      'Level-triggered JK फ्लिप–फ्लपमा J = १ र K = १ हुँदा Clock पल्स HIGH रहने अवधि प्रोपागेसन ढिलाइभन्दा लामो भएमा कुन समस्या देखा पर्दछ र डिजिटल सर्किटमा यसलाई कसरी समाधान गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Race-Around Condition (output toggles uncontrollably multiple times within one clock pulse); resolved via Master–Slave configuration or strict Edge-Triggered Flip-Flops',
        textNe: 'Race-Around Condition (एउटै क्लक पल्सभित्र आउटपुट बारम्बार अनियन्त्रित पल्टिरहने); Master–Slave वा Edge-Triggered संरचना प्रयोग गरी समाधान गरिन्छ',
      },
      {
        key: 'B',
        text: 'Thermal Runway Shutdown; solved by increasing clock pulse width to 1 second',
        textNe: 'Thermal Shutdown; क्लक पल्स १ सेकेन्ड लामो बनाएर समाधान',
      },
      {
        key: 'C',
        text: 'Invalid Gray-code overflow; solved by tying J=0 and K=0 permanently',
        textNe: 'Gray-code ओभरफ्लो; J=0, K=0 गरेर समाधान',
      },
      {
        key: 'D',
        text: 'No toggling happens when J = 1 and K = 1',
        textNe: 'J=1 र K=1 मा कुनै परिवर्तन हुँदैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'When J=K=1 in a level-sensitive latch with `t_pw > t_pd`, feedback causes continuous oscillation ("race-around"); Master–Slave flip-flops or edge-triggered D/JK designs sample only at the clock transition.',
    explanationNe:
      'Level-triggered JK मा J=K=1 र पल्स चौडाइ लामो हुँदा आउटपुट लगातार पल्टिने Race-Around समस्या आउँछ, जसलाई Master–Slave वा Edge-Triggering बाट रोकिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-118',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-TEL',
    topic: 'Digital Modulation & RF Engineering',
    subtopicId: 'NTC-TEL-13',
    subtopic: 'Spectral Efficiency vs Noise Resilience (BPSK, QPSK, 16-QAM, 256-QAM)',
    question:
      'In adaptive modulation and coding (AMC) used by 4G LTE and 5G NR cellular links, what happens when a base station upgrades a user’s downlink from QPSK to 256-QAM as SNR rises?',
    questionNe:
      '4G LTE र 5G NR वायरलेस नेटवर्कको Adaptive Modulation (AMC) मा सिग्नल गुणस्तर (SNR) उच्च हुँदा QPSK बाट 256-QAM मा स्तरोन्नति गर्दा के परिवर्तन आउँछ?',
    options: [
      {
        key: 'A',
        text: 'Bits per symbol jump from 2 (QPSK) to 8 (256-QAM), quadrupling spectral bit-rate efficiency—at the cost of tighter constellation spacing requiring much higher SNR/Eb/N0 to maintain low BER',
        textNe: 'प्रति सिम्बोल बिट २ (QPSK) बाट ८ (256-QAM) पुगेर स्पेक्ट्रल क्षमता चार गुणा बढ्दछ, तर Constellation बिन्दु नजिकिने हुँदा कम त्रुटि (BER) राख्न धेरै उच्च SNR चाहिन्छ',
      },
      {
        key: 'B',
        text: 'Data throughput drops by 75% while cell coverage radius doubles automatically',
        textNe: 'डाटा गति ७५% घट्छ र कभरेज दायरा दोब्बर हुन्छ',
      },
      {
        key: 'C',
        text: 'Both QPSK and 256-QAM carry exactly 1 bit per symbol',
        textNe: 'दुवैले ठीक १ बिट प्रति सिम्बोल बोक्दछन्',
      },
      {
        key: 'D',
        text: '256-QAM requires zero carrier phase synchronization',
        textNe: '256-QAM लाई फेज सिङ्क्रोनाइजेसन चाहिँदैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Higher-order M-QAM packs `log₂(M)` bits per symbol (QPSK=2, 16-QAM=4, 64-QAM=6, 256-QAM=8) for dramatic peak throughput near the tower, while falling back to robust QPSK/BPSK at noisy cell edges.',
    explanationNe:
      'QPSK (२ बिट/सिम्बोल) बाट 256-QAM (८ बिट/सिम्बोल) मा जाँदा स्पेक्ट्रल दक्षता बढ्छ तर नजिकिएका सिग्नल अवस्था छुट्याउन उच्च SNR आवश्यक पर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-119',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-SEC',
    topic: 'Enterprise & Cloud Security Architecture',
    subtopicId: 'NTC-SEC-07',
    subtopic: 'Zero-Trust Architecture Principles (Never Trust, Always Verify)',
    question:
      'Replacing legacy "castle-and-moat" perimeter security, which principle defines a modern Zero-Trust Network Architecture (ZTNA) for cloud and telecom enterprise services?',
    questionNe:
      'परम्परागत पेरिमिटर–आधारित सुरक्षा ढाँचालाई प्रतिस्थापन गर्ने आधुनिक "Zero-Trust Architecture (ZTNA)" को मूल सिद्धान्त के हो?',
    options: [
      {
        key: 'A',
        text: '"Never trust, always verify": no user, device, or workload is implicitly trusted based on internal IP/LAN location; every request requires strong identity verification, least-privilege authorization, micro-segmentation, and encrypted transport (e.g., mTLS)',
        textNe: '"कहिल्यै अन्धो विश्वास नगर्ने, सधैँ प्रमाणित गर्ने": आन्तरिक LAN/IP भित्रै भए पनि कुनै प्रयोगकर्ता वा डिभाइसलाई स्वतः विश्वास नगरी हरेक अनुरोधमा पहिचान प्रमाणीकरण, Least Privilege, Micro-segmentation र इन्क्रिप्सन (mTLS) लागू गरिन्छ',
      },
      {
        key: 'B',
        text: 'All internal servers allow passwordless root login once traffic passes the outer office firewall',
        textNe: 'बाहिरी फायरवाल पार गरेपछि भित्री सर्भरमा पासवर्डबिना पूर्ण पहुँच दिइन्छ',
      },
      {
        key: 'C',
        text: 'Removing authentication on internal APIs to save 2 milliseconds of latency',
        textNe: 'गति बढाउन आन्तरिक API बाट प्रमाणीकरण हटाइन्छ',
      },
      {
        key: 'D',
        text: 'Using a single shared plaintext admin password across all Kubernetes nodes',
        textNe: 'सबै नोडमा एउटै साझा पासवर्ड राखिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Zero Trust assumes breach inside the perimeter and enforces continuous per-request authentication, device posture checks, micro-segmentation, least privilege, and end-to-end mTLS.',
    explanationNe:
      'Zero-Trust सुरक्षामा नेटवर्क स्थानको भर नपरी हरेक सेवा–अनुरोधमा कडा प्रमाणीकरण, न्यूनतम अधिकार र माइक्रो–सेग्मेन्टेसन अनिवार्य गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
  {
    id: 'NTC-L7-120',
    level: 'Officer Level 7',
    service: 'Nepal Telecom (NTC)',
    group: 'Technical — Computer Engineering',
    post: 'Computer Engineer (Level 7)',
    paper: 'Paper I: General Computer Engineering',
    subject: 'Computer Engineering & Telecom',
    topicId: 'NTC-AI',
    topic: 'Deep Learning Architectures',
    subtopicId: 'NTC-AI-05',
    subtopic: 'Vanishing Gradients, ReLU Activation & Residual Skip Connections',
    question:
      'In training very deep neural networks, why do deep stacked sigmoid layers suffer from the Vanishing Gradient problem during backpropagation, and which two architectural advances directly solve it?',
    questionNe:
      'धेरै गहिरा न्युरल नेटवर्क (Deep Neural Networks) तालिम दिँदा Sigmoid तहहरूमा किन "Vanishing Gradient" समस्या देखिन्छ र यसलाई समाधान गर्ने दुई प्रमुख उपाय कुन–कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Sigmoid derivatives peak at 0.25 (≤ 0.25), so multiplying small gradients across many layers exponentially shrinks early-layer updates toward zero; mitigated by ReLU-family activations (derivative = 1 for x > 0) and Residual Skip Connections (ResNet: y = F(x) + x)',
        textNe: 'Sigmoid को डेरिभेटिभ अधिकतम ०.२५ मात्र हुने भएकाले धेरै तहमा गुणन हुँदा सुरुवाती तहको ग्रेडिएन्ट शून्यतर्फ झर्छ; यसलाई ReLU सक्रियता र Residual Skip Connections (ResNet) ले समाधान गर्दछन्',
      },
      {
        key: 'B',
        text: 'Sigmoid derivatives equal infinity everywhere; solved by setting learning rate to 1000',
        textNe: 'Sigmoid डेरिभेटिभ अनन्त हुने भएकाले लर्निङ रेट १००० राखेर समाधान हुन्छ',
      },
      {
        key: 'C',
        text: 'Backpropagation updates only the output bias and never touches hidden weights',
        textNe: 'Backpropagation ले हिडन तौल कहिल्यै अद्यावधिक गर्दैन',
      },
      {
        key: 'D',
        text: 'Initializing every weight identically to 0 solves vanishing gradients and symmetry',
        textNe: 'सबै तौल ० बाट सुरु गर्दा समस्या समाधान हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Because `σ′(z) ≤ 0.25`, chaining L sigmoid layers scales gradients by `(0.25)^L → 0`. Non-saturating ReLU (`f′(x)=1` for `x>0`), Layer/Batch Normalization, and ResNet identity skip connections keep gradient flow healthy across hundreds of layers.',
    explanationNe:
      'Sigmoid को डेरिभेटिभ ≤ 0.25 हुनाले धेरै तह पार गर्दा ग्रेडिएन्ट हराउँदै जान्छ; ReLU र ResNet का Skip Connections ले ग्रेडिएन्ट प्रवाह जीवित राख्दछन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC / NTC Computer Engineering Official Syllabus',
    sourcePath: COMP_TECH_PHASE2_PDF,
  },
];
