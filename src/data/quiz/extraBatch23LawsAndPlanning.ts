import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH23_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-615',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Sectoral Legislation',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Sports Governance — National Sports Development Act, 2077 BS',
    subtopicId: 'LAW-SOC-05',
    subtopic: 'National Sports Council (NSC), Member-Secretary Appointment & Federation Governance',
    question:
      'Replacing the 1991 statute to align Nepal’s athletics governance with federal restructuring and anti-doping accountability, how does the **National Sports Development Act, 2077 BS (राष्ट्रिय खेलकुद विकास ऐन, २०७७)** structure the **National Sports Council (राखेप)**?',
    questionNe:
      'सङ्घीय संरचनाअनुरूप खेलकुद क्षेत्रको नियमन र विकास गर्न जारी **राष्ट्रिय खेलकुद विकास ऐन, २०७७** ले **राष्ट्रिय खेलकुद परिषद् (राखेप)** को संरचना र नेतृत्व कसरी व्यवस्था गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Places NSC strictly under the Ministry of Foreign Affairs with lifetime hereditary members',
        textNe: 'राखेपलाई परराष्ट्र मन्त्रालयअन्तर्गत आजीवन सदस्यसहित राख्ने',
      },
      {
        key: 'B',
        text: 'Designates the Minister for Youth and Sports as Chairperson of NSC, sets a 4-year executive term for the Member-Secretary (selected via open competition/recommendation), mandates provincial/local sports bodies, and penalizes match-fixing and doping',
        textNe: 'युवा तथा खेलकुद मन्त्री राखेपको अध्यक्ष रहने, खुला प्रतिस्पर्धा/सिफारिसबाट ४ वर्षे कार्यकालका लागि सदस्य–सचिव नियुक्त हुने, प्रादेशिक–स्थानीय खेलकुद संरचना रहने तथा म्याच–फिक्सिङ र डोपिङलाई दण्डनीय बनाइएको',
      },
      {
        key: 'C',
        text: 'Abolishes all national sports associations and bans private sports clubs nationwide',
        textNe: 'सबै खेल सङ्घ र निजी क्लबहरू पूर्णतः खारेज गर्ने',
      },
      {
        key: 'D',
        text: 'Transfers Olympic Committee licensing exclusively to the Auditor General',
        textNe: 'ओलम्पिक कमिटीको दर्ता महालेखापरीक्षकमा सार्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The National Sports Development Act, 2077 BS modernized NSC under the Minister for Youth & Sports (Chair), introduced transparent selection of the Member-Secretary (4-year tenure), aligned federations with federal–provincial tiers, and criminalized match-fixing and doping.',
    explanationNe:
      'राष्ट्रिय खेलकुद विकास ऐन, २०७७ ले युवा तथा खेलकुद मन्त्रीको अध्यक्षतामा परिषद् गठन, सदस्य–सचिवको ४ वर्षे कार्यकाल, सङ्घीयताअनुरूप खेल सङ्घ व्यवस्थापन र डोपिङ/म्याच–फिक्सिङमा सजायको व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Sports Development Act, 2077 BS (Nepal Law Commission)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-616',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Infrastructure Law',
    post: 'Section Officer / Engineering Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INF',
    topic: 'Transport Infrastructure — Public Roads Act, 2031 BS',
    subtopicId: 'LAW-INF-03',
    subtopic: 'Fourfold Road Classification & Statutory Right-of-Way (RoW / सडक सीमा) Protection',
    question:
      'Under Section 3 and related provisions of Nepal’s **Public Roads Act, 2031 BS (सार्वजनिक सडक ऐन, २०३१)**, into which **four standard statutory classes** are public roads categorized—and what authority does the Act grant regarding road boundaries (**Right-of-Way / सडक सीमा**)?',
    questionNe:
      '**सार्वजनिक सडक ऐन, २०३१** बमोजिम सार्वजनिक सडकहरूलाई कुन **चार वर्ग** मा वर्गीकरण गरिएको छ र **सडक सीमा (Right-of-Way)** भित्र बनेका अनधिकृत संरचनाबारे ऐनले के अधिकार प्रदान गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Toll Roads, Dirt Trails, Cart Paths, and Airfields; private fences automatically become permanent property after 2 years',
        textNe: 'टोल रोड, गोरेटो, गाडा बाटो र हवाइ मैदान; निजी पर्खाल २ वर्षमा स्थायी मानिने',
      },
      {
        key: 'B',
        text: 'National Highways (राजमार्ग), Feeder Roads (सहायक मार्ग), District Roads (जिल्ला मार्ग), and Urban Roads (सहरी मार्ग); empowering the Government/Department of Roads to notify up to 25 m–31 m centerline RoW setbacks, prohibit permanent construction without approval, and clear encroachments',
        textNe: 'राजमार्ग, सहायक मार्ग, जिल्ला मार्ग र सहरी मार्ग गरी चार वर्ग; नेपाल सरकार/सडक विभागले राजपत्रमा सूचना प्रकाशित गरी केन्द्ररेखाबाट दायाँ–बायाँ निश्चित सडक सीमा तोक्न, अनुमति बिना स्थायी संरचना रोक्न र अतिक्रमण हटाउन सक्ने',
      },
      {
        key: 'C',
        text: 'Only Expressway and Railway corridors managed exclusively by municipal wards',
        textNe: 'केवल वडा कार्यालयद्वारा व्यवस्थित एक्सप्रेसवे र रेलमार्ग मात्र',
      },
      {
        key: 'D',
        text: 'Private footpaths exempt from eminent-domain compensation nationwide',
        textNe: 'कुनै मुआब्जा नदिईकन जग्गा लिइने निजी गोरेटो मात्र',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 3 of the Public Roads Act, 2031 divides roads into National Highways, Feeder Roads, District Roads, and Urban Roads, while Sections 3A, 16, and 19 enable notified RoW corridors (commonly 25 m each side for major highways like Mahendra Highway), building setbacks, and encroachment removal.',
    explanationNe:
      'सार्वजनिक सडक ऐन, २०३१ को दफा ३ ले सडकलाई राजमार्ग, सहायक, जिल्ला र सहरी मार्गमा वर्गीकरण गर्छ तथा तोकिएको सडक सीमाभित्र अनधिकृत निर्माण रोक्ने र हटाउने कानुनी अधिकार दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Public Roads Act, 2031 BS (Department of Roads)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-617',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Natural Resources',
    post: 'Section Officer / Engineering & Irrigation target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-RES',
    topic: 'Water Governance — Water Resources Act, 2049 BS',
    subtopicId: 'LAW-RES-04',
    subtopic: 'State Vesting & Section 7 Mandatory Priority Order of Water Utilization',
    question:
      'Declaring all water resources within Nepal vested in the State, what **statutory priority order** does **Section 7** of the **Water Resources Act, 2049 BS (जलस्रोत ऐन, २०४९)** mandate when allocating competing water uses?',
    questionNe:
      'नेपालभित्रको सम्पूर्ण जलस्रोतको स्वामित्व राज्यमा निहित रहेको घोषणा गर्दै **जलस्रोत ऐन, २०४९ को दफा ७** ले जलस्रोत उपयोगको **प्राथमिकता क्रम** कसरी तोकेको छ?',
    options: [
      {
        key: 'A',
        text: 'Hydropower Generation → Industrial Cooling → Boating & Tourism → Drinking Water',
        textNe: 'जलविद्युत् → औद्योगिक प्रयोग → जलयात्रा/मनोरञ्जन → खानेपानी',
      },
      {
        key: 'B',
        text: 'Drinking water & domestic uses (1st) → Irrigation (2nd) → Agricultural/animal husbandry & fisheries (3rd) → Hydroelectricity (4th) → Cottage/industrial enterprises & mining (5th) → Navigation (6th) → Recreational & other uses',
        textNe: 'खानेपानी र घरेलु उपयोग (प्रथम) → सिँचाइ (दोस्रो) → कृषि/पशुपालन र मत्स्यपालन (तेस्रो) → जलविद्युत् (चौथो) → कुटिर, औद्योगिक तथा खानी व्यवसाय (पाँचौँ) → जलयात्रा (छैटौँ) → मनोरञ्जन र अन्य उपयोग',
      },
      {
        key: 'C',
        text: 'Industrial Mining → Navigation → Irrigation → Domestic Drinking Water',
        textNe: 'खानी व्यवसाय → जलयात्रा → सिँचाइ → खानेपानी',
      },
      {
        key: 'D',
        text: 'Equal random lottery allocation regardless of human consumption needs',
        textNe: 'मानवीय उपभोग नहेरी समान चिट्ठा प्रणालीबाट बाँडफाँड',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 7 of the Water Resources Act, 2049 places human survival first: (1) Drinking water & domestic uses, (2) Irrigation, (3) Animal husbandry & fisheries, (4) Hydroelectricity, (5) Cottage/industrial/mining uses, (6) Navigation, (7) Recreational uses, and (8) Other uses.',
    explanationNe:
      'जलस्रोत ऐन, २०४९ को दफा ७ अनुसार जलस्रोत उपयोगको पहिलो प्राथमिकता खानेपानी र घरेलु उपयोग, दोस्रो सिँचाइ, तेस्रो कृषि/पशुपालन र मत्स्यपालन, चौथो जलविद्युत् तथा त्यसपछि उद्योग, जलयात्रा र मनोरञ्जन तोकिएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Water Resources Act, 2049 BS, Section 7',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-618',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Natural Resources',
    post: 'Section Officer / Mines & Geology target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-RES',
    topic: 'Subsurface Wealth — Mines and Minerals Act, 2042 BS',
    subtopicId: 'LAW-RES-05',
    subtopic: 'State Ownership of Minerals & Prospecting vs Mining Operations Licensing',
    question:
      'Under Nepal’s **Mines and Minerals Act, 2042 BS (खानी तथा खनिज पदार्थ ऐन, २०४२)**, who holds underlying title to minerals found beneath private agricultural land, and how are mineral activities legally licensed?',
    questionNe:
      '**खानी तथा खनिज पदार्थ ऐन, २०४२** बमोजिम व्यक्तिको निजी जग्गाको भू–सतह वा गर्भभित्र पाइने खनिज पदार्थको स्वामित्व कसको हुन्छ र उत्खनन अनुमति कसरी दिइन्छ?',
    options: [
      {
        key: 'A',
        text: 'Private landowners hold absolute subsurface ownership of gold, oil, and limestone forever without state permits',
        textNe: 'निजी जग्गाधनीकै गर्भभित्रको सुन/चुनढुङ्गामा पूर्ण स्वामित्व भई सरकारी अनुमति नचाहिने',
      },
      {
        key: 'B',
        text: 'All minerals beneath or on land vest exclusively in the **Government of Nepal**; licenses are issued distinctly by the Department of Mines and Geology for **Prospecting (खोजतलास)** vs **Mining Operations (उत्खनन)** categorized across minor, ordinary, valuable, and special minerals',
        textNe: 'निजी वा सरकारी जुनसुकै जग्गामा पाइने खनिज पदार्थको स्वामित्व **नेपाल सरकार** मा निहित रहन्छ; खानी तथा भूगर्भ विभागले **खोजतलास** र **उत्खनन** का लागि खनिजको वर्गीकरणअनुसार छुट्टाछुट्टै अनुमतिपत्र जारी गर्दछ',
      },
      {
        key: 'C',
        text: 'Municipal cooperatives auction coal mines directly without geological clearance',
        textNe: 'गाउँपालिकाको सहकारीले भूगर्भ विभाग बिना नै कोइला खानी लिलाम गर्ने',
      },
      {
        key: 'D',
        text: 'Surface ownership automatically forfeits when any gravel is discovered',
        textNe: 'बालुवा वा गिट्टी भेटिनासाथ जग्गाधनीको सतही लालपुर्जा स्वतः रद्द हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 3 of the Mines and Minerals Act, 2042 vests all minerals in the Government of Nepal regardless of surface ownership. Operators require sequential Prospecting and Mining Operation licenses with royalty obligations and environmental safeguards.',
    explanationNe:
      'खानी तथा खनिज पदार्थ ऐन, २०४२ को दफा ३ अनुसार जग्गा निजी भए पनि गर्भभित्रको खनिज नेपाल सरकारको हुन्छ र खोजतलास तथा उत्खननका लागि अलग अनुमतिपत्र लिनुपर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Mines and Minerals Act, 2042 BS (Department of Mines & Geology)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-619',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Communications Law',
    post: 'Section Officer / Communications target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INF',
    topic: 'Sovereign Mail Privilege — Postal Act, 2019 BS',
    subtopicId: 'LAW-INF-04',
    subtopic: 'Exclusive State Privilege for Letters, Postage Stamps & Prohibited Postal Articles',
    question:
      'Under Nepal’s longstanding **Postal Act, 2019 BS (हुलाक ऐन, २०१९)**, which authority holds the exclusive sovereign privilege to convey ordinary **letter mail** and issue official **postage stamps (हुलाक टिकट)**?',
    questionNe:
      '**हुलाक ऐन, २०१९** बमोजिम नेपालभित्र साधारण चिठ्ठीपत्र ओसारपसार गर्ने र आधिकारिक **हुलाक टिकट** निष्कासन गर्ने अनन्य अधिकार कसलाई प्राप्त छ?',
    options: [
      {
        key: 'A',
        text: 'Any private courier company may freely print national postage stamps',
        textNe: 'कुनै पनि निजी कुरियर कम्पनीले राष्ट्रिय हुलाक टिकट छाप्न पाउने',
      },
      {
        key: 'B',
        text: 'The **Government of Nepal** holds the exclusive statutory privilege (Sec. 4 & 16) over carrying letter mail and issuing postage stamps (administered via the Department of Postal Services, alongside regulated courier licensing)',
        textNe: '**नेपाल सरकार** (हुलाक सेवा विभागमार्फत) लाई चिठ्ठी ओसारपसार र हुलाक टिकट प्रकाशन गर्ने अनन्य कानुनी एकाधिकार (दफा ४ र १६) प्राप्त छ',
      },
      {
        key: 'C',
        text: 'Nepal Rastra Bank regulates postal stamp philately exclusively as paper currency',
        textNe: 'नेपाल राष्ट्र बैंकले हुलाक टिकटलाई कागजी नोटसरह जारी गर्ने',
      },
      {
        key: 'D',
        text: 'Provincial assemblies issue independent international postal stamps under UPU treaties',
        textNe: 'प्रदेश सभाहरूले स्वतन्त्र अन्तर्राष्ट्रिय हुलाक टिकट जारी गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Sections 4 and 16 of the Postal Act, 2019 BS confer exclusive state privilege upon the Government of Nepal (executed by the Department of Postal Services) for conveying letters and issuing legal-tender postage stamps, subject to narrow statutory exceptions.',
    explanationNe:
      'हुलाक ऐन, २०१९ ले चिठ्ठीपत्र सङ्कलन/वितरण र हुलाक टिकट प्रकाशनको विशेषाधिकार नेपाल सरकार (हुलाक सेवा विभाग) मा सुरक्षित गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Postal Act, 2019 BS (Ministry of Communications & IT)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-620',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Commercial & IP Law',
    post: 'Section Officer / Industry & Commerce target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COM',
    topic: 'Industrial Property Protection — Patent, Design and Trademark Act, 2022 BS',
    subtopicId: 'LAW-COM-09',
    subtopic: 'Protection Terms & Renewals (Patent 7×3=21 yrs, Design 5×3=15 yrs, Trademark 7 yrs Perpetual)',
    question:
      'Administered by the **Department of Industry**, what are the respective **initial registration terms and maximum renewal durations** under the **Patent, Design and Trademark Act, 2022 BS (पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२)**?',
    questionNe:
      'उद्योग विभागले प्रशासन गर्ने **पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२** बमोजिम **पेटेन्ट**, **डिजाइन** र **ट्रेडमार्क** को दर्ता अवधि र नवीकरण सीमा क्रमशः कति हुन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Patent: 20 yrs non-renewable; Design: 10 yrs once; Trademark: 5 yrs max twice (15 yrs)',
        textNe: 'पेटेन्ट २० वर्ष, डिजाइन १० वर्ष र ट्रेडमार्क अधिकतम १५ वर्ष',
      },
      {
        key: 'B',
        text: '**Patent**: **7 years**, renewable **twice** for 7 years each (**21 years max**); **Design**: **5 years**, renewable **twice** for 5 years each (**15 years max**); **Trademark**: **7 years**, renewable **for an unlimited number of 7-year terms**',
        textNe: '**पेटेन्ट**: **७ वर्ष** (७/७ वर्ष गरी **२ पटक** नवीकरण — अधिकतम **२१ वर्ष**); **डिजाइन**: **५ वर्ष** (५/५ वर्ष गरी **२ पटक** नवीकरण — अधिकतम **१५ वर्ष**); **ट्रेडमार्क**: **७ वर्ष** (**असीमित पटक** ७/७ वर्षमा नवीकरण गर्न सकिने)',
      },
      {
        key: 'C',
        text: 'All three intellectual property rights expire permanently after 10 years',
        textNe: 'तीनै बौद्धिक सम्पत्ति १० वर्षपछि सधैँका लागि समाप्त हुने',
      },
      {
        key: 'D',
        text: 'Trademark lasts 15 years max while Patents can be renewed indefinitely',
        textNe: 'ट्रेडमार्क १५ वर्ष र पेटेन्ट अनन्तकालसम्म नवीकरण हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Sections 8, 14A, and 18D of the Patent, Design and Trademark Act, 2022 BS: Patents hold a 7-year initial term renewable twice (21 years ceiling); Industrial Designs hold 5 years renewable twice (15 years ceiling); Trademarks hold 7-year terms renewable indefinitely upon timely fee payment.',
    explanationNe:
      'पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२ अनुसार पेटेन्ट ७+७+७ (अधिकतम २१ वर्ष), डिजाइन ५+५+५ (अधिकतम १५ वर्ष) र ट्रेडमार्क ७–७ वर्षमा जतिपटक पनि नवीकरण गर्न सकिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Patent, Design and Trademark Act, 2022 BS (Department of Industry)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-621',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Agriculture & Biosecurity',
    post: 'Section Officer / Veterinary & Quarantine target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-AGR',
    topic: 'Sanitary & Quarantine Biosecurity — Animal Health & Livestock Services Act, 2055 BS',
    subtopicId: 'LAW-AGR-01',
    subtopic: 'Border Animal Quarantine Checkposts, Health Certification & Notifiable Epizootic Control',
    question:
      'To protect Nepal’s livestock economy and public health from transboundary zoonotic diseases, what core mechanisms does the **Animal Health and Livestock Services Act, 2055 BS (पशु स्वास्थ्य तथा पशु सेवा ऐन, २०५५)** enforce?',
    questionNe:
      'पशुपन्छीजन्य महामारी र सीमापार रोग भित्रिन नदिन **पशु स्वास्थ्य तथा पशु सेवा ऐन, २०५५** ले कुन प्रमुख कानुनी संयन्त्रहरू कार्यान्वयन गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Free, uninspected cross-border movement of cattle and poultry without health certificates',
        textNe: 'कुनै स्वास्थ्य प्रमाणपत्र बिना नै सीमापार पशुपन्छी ओसारपसार गर्न पाइने',
      },
      {
        key: 'B',
        text: 'Establishment of border **Animal Quarantine Checkposts**, mandatory veterinary **sanitary/health certificates** for livestock/meat/biological imports and exports, quarantine detention/destruction powers for infected stock, and mandatory reporting of notifiable infectious diseases',
        textNe: 'सीमानाकामा **पशु क्वारेन्टाइन जाँच चौकी** स्थापना, पशु तथा पशुजन्य उत्पादन आयात–निर्यातमा अनिवार्य **स्वास्थ्य प्रमाणपत्र**, सङ्क्रमित पशु क्वारेन्टाइन/नष्ट गर्ने अधिकार र महामारीजन्य रोगको अनिवार्य सूचना',
      },
      {
        key: 'C',
        text: 'Licensing of municipal slaughterhouses strictly by the Ministry of Tourism',
        textNe: 'वधशालाको अनुमति पर्यटन मन्त्रालयले मात्र दिने',
      },
      {
        key: 'D',
        text: 'Banning all domestic dairy cooperatives from keeping veterinary records',
        textNe: 'दुग्ध सहकारीलाई पशु उपचार अभिलेख राख्न प्रतिबन्ध लगाउने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Animal Health and Livestock Services Act, 2055 empowers Quarantine Officers at designated checkposts to inspect, detain, treat, or order humane destruction of diseased imported animals/products lacking sanitary clearance, alongside domestic outbreak notification duties.',
    explanationNe:
      'पशु स्वास्थ्य तथा पशु सेवा ऐन, २०५५ ले सीमा क्वारेन्टाइन चौकी, आयात–निर्यातमा पशु चिकित्सकीय स्वास्थ्य प्रमाणपत्र र सङ्क्रामक रोगको रोकथाम तथा सूचना प्रणाली अनिवार्य गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Animal Health & Livestock Services Act, 2055 BS',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-622',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Market Regulation',
    post: 'Section Officer / Market Inspection target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COM',
    topic: 'Price Gouging & Hoarding — Black-Marketing Act, 2032 BS',
    subtopicId: 'LAW-COM-10',
    subtopic: '20% Maximum Profit Ceiling & Anti-Hoarding / Adulteration Sanctions',
    question:
      'Frequently invoked during festival shortages and supply disruptions, what statutory profit-margin threshold triggers the offense of **profiteering (नाफाखोरी)** under Nepal’s **Black-marketing and Some Other Social Offences and Punishment Act, 2032 BS (कालोबजार तथा केही अन्य सामाजिक अपराध ऐन, २०३२)**?',
    questionNe:
      '**कालोबजार तथा केही अन्य सामाजिक अपराध तथा सजाय ऐन, २०३२** बमोजिम सामान्य व्यापारिक प्रचलनबाहेक लागतमा **कति प्रतिशतभन्दा बढी मुनाफा** लिई मालवस्तु बिक्री गरेमा **नाफाखोरी (Profiteering)** को कसुर मानिन्छ?',
    options: [
      { key: 'A', text: 'More than 5% profit margin', textNe: '५ प्रतिशतभन्दा बढी मुनाफा' },
      { key: 'B', text: 'More than **20% profit margin** over purchase/production cost (excluding ordinary transport/incidental expenses)', textNe: 'खरिद/उत्पादन लागतमा सामान्य ढुवानी र प्रचलित खर्चबाहेक **२० प्रतिशतभन्दा बढी मुनाफा**' },
      { key: 'C', text: 'More than 50% profit margin', textNe: '५० प्रतिशतभन्दा बढी मुनाफा' },
      { key: 'D', text: 'More than 100% profit margin', textNe: '१०० प्रतिशतभन्दा बढी मुनाफा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 3(1) of the Black-marketing and Some Other Social Offences and Punishment Act, 2032 penalizes any trader collecting more than **20 percent** profit above cost (excluding authorized transport/overhead norms) during normal or scarce supply conditions, alongside criminalizing artificial hoarding and price manipulation.',
    explanationNe:
      'कालोबजार तथा केही अन्य सामाजिक अपराध तथा सजाय ऐन, २०३२ को दफा ३(१) अनुसार सयकडा २० प्रतिशत (२०%) भन्दा बढी मुनाफा लिएर मालवस्तु बिक्री गर्नु दण्डनीय नाफाखोरी कसुर हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Black-marketing & Some Other Social Offences Act, 2032 BS, Sec. 3',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-623',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Legal Institutions',
    post: 'Section Officer / Judicial & Law Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Legal Certification — Notary Public Act, 2063 BS',
    subtopicId: 'LAW-JUD-05',
    subtopic: 'Nepal Notary Public Council (Chaired by Attorney General) & Certification / Translation Authority',
    question:
      'Regulating certified document authentication and legal translation in Nepal, who serves as the *ex-officio* Chairperson of the **Nepal Notary Public Council** established under the **Notary Public Act, 2063 BS (नोटरी पब्लिक सम्बन्धी ऐन, २०६३)**?',
    questionNe:
      'कागजात प्रमाणीकरण र आधिकारिक कानुनी अनुवाद नियमन गर्ने **नोटरी पब्लिक सम्बन्धी ऐन, २०६३** बमोजिम गठित **नेपाल नोटरी पब्लिक परिषद्** को पदेन अध्यक्ष को रहने व्यवस्था छ?',
    options: [
      { key: 'A', text: 'Chief Secretary of Nepal', textNe: 'नेपाल सरकारको मुख्य सचिव' },
      { key: 'B', text: 'The Attorney General of Nepal (नेपालको महान्यायाधिवक्ता)', textNe: 'नेपालको महान्यायाधिवक्ता' },
      { key: 'C', text: 'Chairperson of Nepal Law Commission', textNe: 'नेपाल कानुन आयोगको अध्यक्ष' },
      { key: 'D', text: 'Chief Justice of the Supreme Court', textNe: 'सर्वोच्च अदालतको प्रधानन्यायाधीश' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under Section 4 of the Notary Public Act, 2063 BS, the **Attorney General** chairs the Nepal Notary Public Council (with senior Ministry of Law, Supreme Court Registrar, Nepal Bar, and Notary representatives), licensing advocates with ≥7 years practice or eligible retired judicial officers to certify copies, attest signatures, administer oaths, and translate documents.',
    explanationNe:
      'नोटरी पब्लिक सम्बन्धी ऐन, २०६३ को दफा ४ अनुसार नेपाल नोटरी पब्लिक परिषद्को पदेन अध्यक्ष महान्यायाधिवक्ता रहने कानुनी व्यवस्था छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Notary Public Act, 2063 BS, Sections 4 & 19',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-624',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Human Rights & Welfare',
    post: 'Section Officer / Social Development target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-SOC',
    topic: 'Child Rights & Juvenile Justice — Act Relating to Children, 2075 BS',
    subtopicId: 'LAW-SOC-06',
    subtopic: 'Under-18 Definition, Absolute Ban on Corporal Punishment & Juvenile Bench Diversion/Sentencing Limits',
    question:
      'Superseding the 2048 BS statute to implement Article 39 of the Constitution and the UN CRC, what core protections are enacted by the **Act Relating to Children, 2075 BS (बालबालिका सम्बन्धी ऐन, २०७५)**?',
    questionNe:
      'नेपालको संविधानको धारा ३९ कार्यान्वयन गर्न ल्याइएको **बालबालिका सम्बन्धी ऐन, २०७५** ले बालअधिकार र बालन्यायसम्बन्धी कुन प्रमुख प्रावधानहरू गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Defines a child as anyone under 14 years and permits physical caning in primary schools',
        textNe: '१४ वर्षमुनिकालाई मात्र बालबालिका मानी विद्यालयमा शारीरिक सजाय दिन पाउने',
      },
      {
        key: 'B',
        text: 'Defines a child as **under 18 years**, strictly prohibits all corporal/humiliating punishment at home or school, bans employment under 14 (and hazardous labor under 18), mandates dedicated Juvenile Courts/Benches with reformative **Child Reform Homes**, and treats children under **10 years** as immune from criminal liability',
        textNe: '**१८ वर्ष पूरा नगरेको** व्यक्तिलाई बालबालिका मानी घर वा विद्यालयमा हुने शारीरिक/मानसिक दण्ड पूर्णतः निषेध गरेको, १४ वर्षमुनि श्रम र १८ वर्षमुनि जोखिमपूर्ण काममा प्रतिबन्ध लगाएको, **१० वर्षमुनिका** बालबालिकालाई फौजदारी दायित्व नहुने र बाल अदालत/बालसुधार गृहको व्यवस्था गरेको',
      },
      {
        key: 'C',
        text: 'Subjects 12-year-olds to adult life imprisonment inside central prisons',
        textNe: '१२ वर्षका बालबालिकालाई केन्द्रीय कारागारमा वयस्कसरह जन्मकैद दिने',
      },
      {
        key: 'D',
        text: 'Eliminates birth registration requirements for minors born in rural municipalities',
        textNe: 'गाउँपालिकामा जन्मदर्ता अनिवार्य नहुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The Act Relating to Children, 2075 BS sets childhood uniformly at under 18 (Sec. 2(j)), criminalizes corporal punishment anywhere (Sec. 66), bars criminal prosecution below age 10 and provides graduated reformative/reduced juvenile sanctions from 10–18 (Sec. 36), plus Child Welfare Officers and National Child Rights Council coordination.',
    explanationNe:
      'बालबालिका सम्बन्धी ऐन, २०७५ ले १८ वर्षमुनिकालाई बालबालिका परिभाषित गरी शारीरिक दण्ड निषेध, १० वर्षमुनि आपराधिक दायित्व शून्य तथा बाल इजलास/बालसुधार गृह र बालअधिकार परिषद्को व्यवस्था गरेको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Act Relating to Children, 2075 BS (Nepal Law Commission)',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-625',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Labour & Social Protection',
    post: 'Section Officer / Labour & Finance target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-LAB',
    topic: 'Social Security Fund — Contribution-Based Social Security Act, 2074 BS',
    subtopicId: 'LAW-LAB-03',
    subtopic: '31% Combined Contribution (20% Employer + 11% Worker) & Four Core SSF Benefit Schemes',
    question:
      'Implementing Article 34(2) of the Constitution for formal-sector workers under the **Contribution-Based Social Security Act, 2074 BS (योगदानमा आधारित सामाजिक सुरक्षा ऐन, २०७४)**, what total percentage of monthly **basic remuneration** is contributed into the **Social Security Fund (SSF)**—split how between employer and employee?',
    questionNe:
      '**योगदानमा आधारित सामाजिक सुरक्षा ऐन, २०७४** बमोजिम औपचारिक क्षेत्रका श्रमिकका लागि आधारभूत पारिश्रमिकको **कुल कति प्रतिशत** रकम रोजगारदाता र श्रमिकको के–कति अनुपातमा **सामाजिक सुरक्षा कोष** मा जम्मा गरिन्छ?',
    options: [
      { key: 'A', text: '20% total (10% employer + 10% employee)', textNe: 'कुल २०% (१०% रोजगारदाता + १०% श्रमिक)' },
      { key: 'B', text: '**31% total** (**20% employer** + **11% employee** of basic monthly wage), funding Medical/Health/Maternity, Accident/Disability, Dependent Family, and Old-Age Security schemes', textNe: '**कुल ३१%** (**२०% रोजगारदाता** + **११% श्रमिक** को आधारभूत तलबबाट — औषधि/मातृत्व, दुर्घटना/अशक्तता, आश्रित परिवार र वृद्धावस्था सुरक्षा योजनाका लागि)' },
      { key: 'C', text: '15% total paid exclusively by the employee', textNe: 'कुल १५% श्रमिकले मात्र तिर्ने' },
      { key: 'D', text: '40% total (25% employer + 15% employee)', textNe: 'कुल ४०% (२५% + १५%)' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Under the Contribution-Based Social Security Act, 2074 and Schemes Rules, 2075, enrolled employers deposit 20% and deduct 11% from employees’ basic salary (**31% total**) monthly into SSF, financing medical/maternity, accident/disability, dependent family pension, and old-age pension/retirement benefits.',
    explanationNe:
      'सामाजिक सुरक्षा कोषमा श्रमिकको आधारभूत पारिश्रमिकको ११ प्रतिशत र रोजगारदाताको तर्फबाट २० प्रतिशत गरी कुल ३१ प्रतिशत रकम मासिक रूपमा योगदान गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Contribution-Based Social Security Act, 2074 BS / Social Security Fund Nepal',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-626',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial & Evidentiary Law',
    post: 'Section Officer / Law & Justice Service target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Law of Evidence — Doctrine of Estoppel (Evidence Act, 2031 BS)',
    subtopicId: 'LAW-JUD-06',
    subtopic: 'Section 34 Estoppel (विबन्धनको सिद्धान्त) Preventing Repudiation of Induced Facts',
    question:
      'Codified in **Section 34 of Nepal’s Evidence Act, 2031 BS (प्रमाण ऐन, २०३१ को दफा ३४)**, what legal principle prohibits a person from denying the truth of a fact in judicial proceedings after they intentionally led another party to believe and act upon it?',
    questionNe:
      'एक पक्षले आफ्नो भनाइ, लेखोट वा आचरणद्वारा अर्को पक्षलाई कुनै कुरा सत्य हो भनी विश्वास दिलाई सोही विश्वासमा कार्य गराइसकेपछि पछि अदालतमा उक्त कुरा होइन भनी इन्कार गर्न नपाउने **प्रमाण ऐन, २०३१ को दफा ३४** मा उल्लिखित सिद्धान्त कुन हो?',
    options: [
      { key: 'A', text: 'Double Jeopardy (दोहोरो खतराको सिद्धान्त)', textNe: 'दोहोरो खतराको सिद्धान्त' },
      { key: 'B', text: 'Doctrine of Estoppel (विबन्धनको सिद्धान्त)', textNe: 'विबन्धनको सिद्धान्त (Estoppel)' },
      { key: 'C', text: 'Adverse Possession (भोगचलन अधिकार)', textNe: 'भोगचलन अधिकार' },
      { key: 'D', text: 'Sovereign Immunity (सार्वभौम उन्मुक्ति)', textNe: 'सार्वभौम उन्मुक्ति' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 34 of the Evidence Act, 2031 establishes the **Doctrine of Estoppel (विबन्धन)**: when one party by declaration, act, or omission intentionally causes another to believe a thing true and act upon that belief to their detriment, neither they nor their representative may later deny its truth in a suit.',
    explanationNe:
      'प्रमाण ऐन, २०३१ को दफा ३४ (विबन्धन / Estoppel) अनुसार आफ्नै आचरण वा भनाइबाट अर्को पक्षलाई विश्वासमा पारी कार्य गराएपछि पछि अदालतमा आफ्नै अघिल्लो भनाइको खण्डन गर्न रोक लाग्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Evidence Act, 2031 BS, Section 34',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
  {
    id: 'PSC-LAW-627',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution of Nepal',
    topicId: 'CON-PART29',
    topic: 'Constitutional Regulation of Political Parties — Part 29 (Articles 269–272)',
    subtopicId: 'CON-271',
    subtopic: 'Article 271 Mandatory Registration with Election Commission for Election Participation',
    question:
      'Under **Part 29 (Articles 269–272)** of the Constitution of Nepal (2072 BS), what constitutional precondition does **Article 271** impose on an already-registered political party before it may obtain an election symbol and field candidates in federal, provincial, or local elections?',
    questionNe:
      'नेपालको संविधानको **भाग २९ (धारा २६९–२७२)** अन्तर्गत **धारा २७१** ले निर्वाचन चिन्ह प्राप्त गर्न र निर्वाचनमा भाग लिन राजनीतिक दलहरूले अनिवार्य रूपमा के गर्नुपर्ने व्यवस्था गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Obtain written clearance from the Supreme Court Bar Association 6 months before polling',
        textNe: 'सर्वोच्च अदालत बारबाट ६ महिनाअगावै लिखित अनुमति लिनुपर्ने',
      },
      {
        key: 'B',
        text: 'Register specifically **for election purposes** with the **Election Commission** in accordance with federal law—certifying democratic internal elections (every 5 years under Art. 269), inclusive executive committees, and public audit compliance',
        textNe: 'निर्वाचन प्रयोजनका लागि संघीय कानुनबमोजिम **निर्वाचन आयोगमा दल दर्ता** गराउनुपर्ने (धारा २६९ अनुसार कम्तीमा ५ वर्षमा आन्तरिक निर्वाचन, समावेशी कार्यसमिति र लेखापरीक्षण विवरणसहित)',
      },
      {
        key: 'C',
        text: 'Pay a non-refundable bond directly into the Prime Minister’s Relief Fund',
        textNe: 'प्रधानमन्त्री राहत कोषमा धरौटी जम्मा गर्नुपर्ने',
      },
      {
        key: 'D',
        text: 'No Election Commission registration is ever required after a party files once under Art. 269',
        textNe: 'धारा २६९ मा दर्ता भएपछि निर्वाचनका लागि कहिल्यै पुनः दर्ता गर्नु नपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'While Article 269 governs general party formation/registration (requiring democratic constitution, 5-year office-bearer elections, and inclusive representation) and Article 270 prohibits banning parties (except single-party systems), **Article 271** mandates dedicated party registration with the Election Commission *for election purposes* before contesting elections.',
    explanationNe:
      'संविधानको धारा २६९ ले दल गठन/दर्ता र आन्तरिक लोकतन्त्र, धारा २७० ले राजनीतिक दलमाथि प्रतिबन्ध नलगाइने व्यवस्था र **धारा २७१** ले निर्वाचन प्रयोजनका लागि निर्वाचन आयोगमा छुट्टै दल दर्ता गर्नुपर्ने संवैधानिक व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 29 (Articles 269–272)',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-628',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Diplomacy & Constitutional Law target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution of Nepal',
    topicId: 'CON-MISC',
    topic: 'Titles, Treaties & Inclusive Appointments — Articles 277, 278 & 283',
    subtopicId: 'CON-277-283',
    subtopic: 'Titles Prohibition Without Gov Approval (277), Treaty Power (278), & Inclusive Appointments (283)',
    question:
      'Read together within **Part 31 (Miscellaneous)** of the Constitution of Nepal (2072 BS), which constitutional provisions are accurately paired with **Articles 277, 278, and 283**?',
    questionNe:
      'नेपालको संविधानको **भाग ३१ (विविध)** अन्तर्गत रहेका **धारा २७७, २७८ र २८३** मा क्रमशः के–के संवैधानिक व्यवस्थाहरू समेटिएका छन्?',
    options: [
      {
        key: 'A',
        text: 'Art. 277: Federal Capital; Art. 278: Citizenship Revocation; Art. 283: Military Court Jurisdiction',
        textNe: 'धारा २७७: राजधानी; धारा २७८: नागरिकता; धारा २८३: सैनिक अदालत',
      },
      {
        key: 'B',
        text: '**Art. 277**: **Titles, Honours & Decorations** (requiring Nepal Government approval before any citizen accepts foreign titles/awards); **Art. 278**: **Power to Conclude Treaties** (vested in the Federation, consulting affected Provinces on matters inside the Provincial List); **Art. 283**: Appointments to Constitutional Organs/Services on **Inclusive Principles**',
        textNe: '**धारा २७७**: **उपाधि, सम्मान र विभूषण** (सरकारको स्वीकृति बिना विदेशी उपाधि वा पदक ग्रहण गर्न नहुने); **धारा २७८**: **सन्धि वा सम्झौता गर्ने अधिकार** (संघमा रहने, प्रदेश सूचीको विषयमा प्रदेशसँग परामर्श गर्नुपर्ने); **धारा २८३**: संवैधानिक अङ्ग र निकायमा **समावेशी सिद्धान्त** बमोजिम नियुक्ति',
      },
      {
        key: 'C',
        text: 'Art. 277: Official Language Devanagari; Art. 278: Vice-President Vacancy; Art. 283: Emergency Powers',
        textNe: 'धारा २७७: सरकारी कामकाजको भाषा; धारा २७८: उपराष्ट्रपति; धारा २८३: सङ्कटकाल',
      },
      {
        key: 'D',
        text: 'Art. 277: Budget Tabling Date (Jestha 15); Art. 278: Judicial Council; Art. 283: Supreme Court Writs',
        textNe: 'धारा २७७: बजेट जेठ १५; धारा २७८: न्याय परिषद्; धारा २८३: रिट क्षेत्राधिकार',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Part 31 of the Constitution contains key operational rules: Article 277 bars citizens from accepting foreign titles/honours without Government of Nepal consent; Article 278 vests treaty-making in the Federation (requiring consultation with Provinces on Provincial List items, alongside Art. 279 parliamentary ratification); and Article 283 mandates inclusivity in appointments to Constitutional Organs and Commissions.',
    explanationNe:
      'संविधानको भाग ३१ अनुसार धारा २७७ मा उपाधि/विभूषण (सरकारी स्वीकृति बिना विदेशी उपाधि लिन नपाइने), धारा २७८ मा सन्धि/सम्झौता गर्ने अधिकार (प्रदेश सूचीको विषयमा प्रदेशको परामर्श) र धारा २८३ मा संवैधानिक निकायमा समावेशी सिद्धान्तबमोजिम नियुक्ति हुने व्यवस्था छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 277, 278 & 283',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-629',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Constitution of Nepal',
    topicId: 'CON-MISC',
    topic: 'Special Rights Review & Capitals — Articles 281 & 288',
    subtopicId: 'CON-281-288',
    subtopic: 'Ten-Year Review of Special Rights (Art. 281) & Kathmandu Capital / 2/3 Provincial Capital Vote (Art. 288)',
    question:
      'Under **Articles 281 and 288** of the Constitution of Nepal (2072 BS), at what interval must the implementation of **special rights (विशेष अधिकार)** for marginalized groups be reviewed, and what legislative majority is required to fix a **Province’s capital**?',
    questionNe:
      'नेपालको संविधानको **धारा २८१ र २८८** बमोजिम महिला र दलितलगायतका विशेष अधिकारको कार्यान्वयन अवस्था **कति वर्षमा** पुनरावलोकन गरिनुपर्दछ र **प्रदेशको राजधानी** तोक्न प्रदेश सभाको कति बहुमत आवश्यक पर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Every 5 years; simple majority of Provincial Assembly members present',
        textNe: 'प्रत्येक ५ वर्षमा; प्रदेश सभाको साधारण बहुमत',
      },
      {
        key: 'B',
        text: 'Every **10 years** (Art. 281 mandatory review & evaluation against human development index); **Kathmandu** is Nepal’s Capital, while each Province’s capital is decided by a **two-thirds (2/3) majority** of the total members of its Provincial Assembly (Art. 288)',
        textNe: 'प्रत्येक **१० वर्षमा** (धारा २८१: मानव विकास सूचकाङ्क र कार्यान्वयनको पुनरावलोकन); नेपालको राजधानी **काठमाडौँ** रहने र प्रदेशको राजधानी सम्बन्धित प्रदेश सभामा तत्काल कायम रहेका सम्पूर्ण सदस्य सङ्ख्याको **दुई तिहाइ बहुमत** बाट निर्णय हुने (धारा २८८)',
      },
      {
        key: 'C',
        text: 'Every 20 years; decided solely by the Federal Cabinet without Provincial Assembly voting',
        textNe: 'प्रत्येक २० वर्षमा; सङ्घीय मन्त्रिपरिषद्ले मात्र तोक्ने',
      },
      {
        key: 'D',
        text: 'No review period is set; Provincial capitals require a national referendum',
        textNe: 'पुनरावलोकन अवधि नभएको; राष्ट्रिय जनमतसङ्ग्रह चाहिने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Article 281 mandates that the Government of Nepal review and evaluate the implementation of constitutional special rights every 10 years alongside Human Development Index metrics. Article 288 names Kathmandu as the Capital of Nepal and requires a two-thirds majority of the total Provincial Assembly membership to finalize each Provincial capital.',
    explanationNe:
      'धारा २८१ अनुसार विशेष अधिकारको कार्यान्वयन र असर प्रत्येक १० वर्षमा पुनरावलोकन गरिन्छ, र धारा २८८ अनुसार नेपालको राजधानी काठमाडौँ रहने तथा प्रदेश राजधानी प्रदेश सभाको कुल सदस्यको दुई तिहाइ बहुमतबाट तय गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 281 & 288',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
  },
  {
    id: 'PSC-LAW-630',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration',
    post: 'Section Officer / Law & Governance target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-MIX',
    topic: 'Statutory Terms, Priorities & Constitutional Safeguards (Multi-Select)',
    subtopicId: 'LAW-MIX-14',
    subtopic: 'Cross-Act Synthesis: Water Act Sec. 7, IP Terms 2022, Black-Marketing 20%, Art. 281',
    question:
      '**[Multi-Select]** Verify the accuracy of these statutory and constitutional provisions across Nepal’s legal framework: which **THREE** statements are completely true?',
    questionNe:
      '**[बहु–छनोट]** नेपालको प्रचलित ऐन तथा संविधानका प्रावधानहरूमध्ये निम्न **तीन** सही कथनहरू पहिचान गर्नुहोस्।',
    options: [
      {
        key: 'A',
        text: 'Section 7 of the Water Resources Act, 2049 ranks **Drinking Water & Domestic Uses** ahead of **Irrigation**, which in turn ranks ahead of **Hydroelectricity**',
        textNe: 'जलस्रोत ऐन, २०४९ को दफा ७ ले **खानेपानी तथा घरेलु उपयोग** लाई पहिलो, **सिँचाइ** लाई दोस्रो र **जलविद्युत्** लाई चौथो प्राथमिकतामा राखेको छ',
      },
      {
        key: 'B',
        text: 'Under the Patent, Design and Trademark Act, 2022 BS, **Trademarks** enjoy indefinite 7-year renewals whereas **Patents** cap at 21 years (7+7+7) and **Designs** at 15 years (5+5+5)',
        textNe: 'पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२ अनुसार **ट्रेडमार्क** ७–७ वर्षमा असीमित पटक नवीकरण गर्न सकिन्छ भने **पेटेन्ट** अधिकतम २१ वर्ष र **डिजाइन** अधिकतम १५ वर्षमा सीमित छन्',
      },
      {
        key: 'C',
        text: 'Collecting more than **20% profit margin** above cost constitutes actionable profiteering under the Black-marketing Act, 2032 BS, and **Article 281** requires a **10-year review** of constitutional special rights',
        textNe: 'कालोबजार ऐन, २०३२ अनुसार लागतको **२० प्रतिशतभन्दा बढी नाफा** लिनु दण्डनीय नाफाखोरी मानिन्छ र संविधानको **धारा २८१** ले विशेष अधिकारको **१० बर्से पुनरावलोकन** अनिवार्य गरेको छ',
      },
      {
        key: 'D',
        text: 'Under the Contribution-Based Social Security Act, 2074 BS, employers deposit 5% while employees pay 26% to form the 31% SSF rate',
        textNe: 'सामाजिक सुरक्षा ऐन, २०७४ अनुसार ३१% मध्ये रोजगारदाताले ५% र श्रमिकले २६% जम्मा गर्दछन्',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C match the exact text of the Water Resources Act 2049, Patent/Design/Trademark Act 2022, Black-marketing Act 2032, and Constitution Article 281. Statement D reverses the SSF split (actually 20% employer + 11% employee = 31%).',
    explanationNe:
      'कथन A (जलस्रोत उपयोग प्राथमिकता), B (पेटेन्ट/डिजाइन/ट्रेडमार्क अवधि) र C (२०% नाफा सीमा र धारा २८१) सही छन्; D गलत छ (सही योगदान: २०% रोजगारदाता + ११% श्रमिक = ३१%)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Nepal Law Commission / Constitution of Nepal 2072',
    sourcePath: '/materials/nepal-statutes-psc.pdf',
  },
];

export const EXTRA_BATCH23_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-699',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Public Policy',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-WEL',
    topic: 'Welfare Economics — Kaldor–Hicks Compensation Criterion',
    subtopicId: 'ECO-WEL-02',
    subtopic: 'Potential Pareto Improvement vs Actual Side-Payment Compensation & Scitovsky Reversal Paradox',
    question:
      'Unlike strict **Pareto improvement** (requiring nobody be made worse off), how does the **Kaldor–Hicks Compensation Criterion** evaluate whether a public infrastructure or trade policy raises net social welfare?',
    questionNe:
      'कसैलाई पनि हानि नपुर्‍याई अरूको कल्याण बढाउनुपर्ने कडा **पारेटो सुधार** भन्दा भिन्न, **काल्डोर–हिक्स क्षतिपूर्ति मापदण्ड (Kaldor–Hicks Criterion)** ले सार्वजनिक नीति वा आयोजनाबाट समाजको कल्याण बढेको भनी कसरी मूल्याङ्कन गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Requires unanimous consent and real cash transfers before any road is ever built',
        textNe: 'कुनै पनि आयोजना सुरु गर्नुअघि नै सबैलाई प्रत्यक्ष नगद बाँडी शतप्रतिशत सहमति जुटाउनुपर्ने',
      },
      {
        key: 'B',
        text: 'A policy passes the criterion if **gainers could hypothetically compensate losers** and still remain strictly better off (a **potential Pareto improvement**)—forming the theoretical backbone of modern Cost–Benefit Analysis (even without requiring actual payout)',
        textNe: 'नीतिबाट **लाभ पाउनेहरूले हानि बेहोर्नेहरूलाई सैद्धान्तिक रूपमा क्षतिपूर्ति तिर्दा पनि आफू नाफामै रहन सकेमा** (अर्थात् **सम्भावित पारेटो सुधार**) उक्त नीतिले कुल कल्याण बढाएको मानिन्छ—जुन आधुनिक लागत–लाभ विश्लेषणको आधार हो',
      },
      {
        key: 'C',
        text: 'Measures welfare solely by maximizing nominal import tariff revenues',
        textNe: 'केवल भन्सार राजस्व अधिकतम बनाउनुलाई नै सामाजिक कल्याण मान्ने',
      },
      {
        key: 'D',
        text: 'Assumes interpersonal marginal utility of income is infinitely negative for the poor',
        textNe: 'गरिबका लागि आयको सीमान्त उपयोगिता अनन्त ऋणात्मक हुने मान्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Kaldor (1939) and Hicks (1939) recognized that almost all real reforms create winners and losers; a change yields a **potential Pareto improvement** if aggregate monetized benefits exceed losses (`ΔCS + ΔPS > 0`), though equity critics note actual compensation may not happen and the **Scitovsky Reversal Test** checks against inconsistent price-weighted reversals.',
    explanationNe:
      'काल्डोर–हिक्स मापदण्डअनुसार नीतिबाट लाभान्वित वर्गले पीडित वर्गलाई क्षतिपूर्ति दिन सक्षम रही खुद अधिशेष बच्ने अवस्था (भले वास्तविक भुक्तानी नभए पनि) नै लागत–लाभ विश्लेषणको सैद्धान्तिक आधार हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Boardman et al. — Cost-Benefit Analysis / Welfare Economics',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-700',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Economist & Governance target',
    paper: 'Paper I & III: Public Choice & Institutional Economics',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-PUB',
    topic: 'Social Choice Theory — Arrow’s Impossibility Theorem',
    subtopicId: 'ECO-PUB-06',
    subtopic: 'Universal Domain, Non-Dictatorship, Pareto Efficiency & Independence of Irrelevant Alternatives (IIA)',
    question:
      'Demonstrated by Nobel laureate Kenneth Arrow (1951), what fundamental limitation does **Arrow’s Impossibility Theorem** prove about collective voting systems when society faces **three or more** distinct policy alternatives?',
    questionNe:
      'नोबेल पुरस्कार विजेता केनेथ एरो (१९५१) ले प्रतिपादन गरेको **एरोको असम्भवता प्रमेय (Arrow’s Impossibility Theorem)** ले **तीन वा सोभन्दा बढी** विकल्प भएको सामूहिक मतदान प्रणालीबारे कुन आधारभूत सीमा प्रमाणित गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'No democracy can ever count simple majority votes between two candidates accurately',
        textNe: 'दुई उम्मेदवारबीच पनि बहुमत गणना असम्भव हुने',
      },
      {
        key: 'B',
        text: 'No ranked social welfare aggregation rule can simultaneously satisfy **Unrestricted Domain**, **Weak Pareto Efficiency**, **Independence of Irrelevant Alternatives (IIA)**, and **Non-Dictatorship** while guaranteeing a transitive collective ordering',
        textNe: 'कुनै पनि श्रेणीक्रम मतदान विधिले **असीमित प्राथमिकता क्षेत्र (Unrestricted Domain)**, **पारेटो दक्षता**, **अप्रासङ्गिक विकल्पबाट स्वतन्त्रता (IIA)** र **गैर–तानाशाही (Non-Dictatorship)** यी चारै सर्त एकसाथ पूरा गरी चक्ररहित निर्णय दिन सक्दैन',
      },
      {
        key: 'C',
        text: 'Proportional representation always eliminates Condorcet voting cycles automatically',
        textNe: 'समानुपातिक निर्वाचन प्रणालीले सधैँ कन्डोर्सेट चक्र स्वतः हटाउँछ',
      },
      {
        key: 'D',
        text: 'Public choice implies all taxes must be 100% lump-sum poll taxes',
        textNe: 'सबै कर एकमुष्ट हुनैपर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Arrow proved that generalizing the **Condorcet Voting Paradox** across ≥3 options makes it mathematically impossible for any ordinal preference-aggregation mechanism to guarantee transitive social rankings while respecting Unrestricted Domain, Pareto unanimity, IIA, and Non-Dictatorship.',
    explanationNe:
      'एरोको प्रमेयले तीन वा बढी विकल्पमा व्यक्तिका श्रेणीबद्ध रोजाइ जोड्दा असीमित क्षेत्र, पारेटो एकमत, अप्रासङ्गिक विकल्पबाट स्वतन्त्रता (IIA) र गैर–तानाशाही चारै गुण एकैसाथ असम्भव हुने प्रमाणित गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Arrow (1951) Social Choice & Individual Values / Public Finance',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-701',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Macroeconomist target',
    paper: 'Paper I & III: Macroeconomics & Monetary Policy',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-MAC',
    topic: 'Investment & Asset Valuation — Tobin’s q Theory',
    subtopicId: 'ECO-MAC-14',
    subtopic: 'Market Valuation / Replacement Cost Ratio (q > 1) Driving Net Capital Formation',
    question:
      'Formulated by James Tobin (1969) to link equity markets with real capital accumulation, how is **Tobin’s $q$** defined and when does it incentivize private firms to undertake **positive net physical investment**?',
    questionNe:
      'पुँजी बजार र वास्तविक भौतिक लगानीबीच सम्बन्ध जोड्ने जेम्स टोबिनको **टोबिनको q सिद्धान्त (Tobin’s $q$)** कसरी परिभाषित गरिन्छ र फर्महरूले कहिले नयाँ भौतिक पुँजी लगानी विस्तार गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '$q = \\text{Nominal GDP} / \\text{Money Supply}$; investment booms when $q < 0$',
        textNe: 'मुद्रा आपूर्ति घट्दा लगानी बढ्ने',
      },
      {
        key: 'B',
        text: '$q = \\frac{\\text{Market Value of Installed Capital}}{\\text{Replacement Cost of Physical Capital}}$; firms expand net investment whenever **$q > 1$** (equity valuation exceeds cost of buying new plant/machinery)',
        textNe: '$q = \\frac{\\text{स्थापित पुँजीको बजार मूल्य}}{\\text{नयाँ प्रतिस्थापन लागत}}$; जब **$q > 1$** हुन्छ तब फर्मले नयाँ कारखाना/मेसिन किनेर लगानी बढाउनु लाभदायक हुन्छ',
      },
      {
        key: 'C',
        text: '$q = \\text{Depreciation} / \\text{Gross Profit}$; firms invest maximally when $q = 0$',
        textNe: '$q = 0$ हुँदा अधिकतम लगानी हुने',
      },
      {
        key: 'D',
        text: 'Measures tariff-rate quotas exclusively for agricultural exports',
        textNe: 'केवल कृषि निर्यातको कोटा नाप्ने सूचक',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'When $q > 1$, markets value existing capital stock above its physical replacement cost—meaning firms can issue shares (or raise capital) cheaply relative to buying new equipment, generating positive net investment; when $q < 1$, buying existing firms is cheaper than building new capacity.',
    explanationNe:
      'टोबिनको $q$ मा बजार मूल्य प्रतिस्थापन लागतभन्दा बढी ($q > 1$) हुँदा नयाँ मेसिनरी/प्लान्ट स्थापना गर्नु सस्तो र फाइदाजनक हुने भएकाले वास्तविक लगानी बढ्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Mankiw Macroeconomics / Tobin (1969)',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-702',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Public Administration & Economics target',
    paper: 'Paper I & III: Monetary Policy & Governance Metrics',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-MAC',
    topic: 'Policy Measurement Pitfalls — Goodhart’s Law',
    subtopicId: 'ECO-MAC-15',
    subtopic: '"When a Measure Becomes a Target, It Ceases to Be a Good Measure" (Monetary Aggregates & KPIs)',
    question:
      'Originally articulated by British economist Charles Goodhart (1975) regarding central-bank monetary targeting and widely applied to public-sector performance KPIs, what does **Goodhart’s Law** warn policymakers against?',
    questionNe:
      'सन् १९७५ मा अर्थशास्त्री चार्ल्स गुडहार्टले केन्द्रीय बैंकको मौद्रिक लक्ष्य र सार्वजनिक प्रशासनका सूचकबारे प्रतिपादन गरेको **गुडहार्टको नियम (Goodhart’s Law)** ले नीति–निर्मातालाई कुन चेतावनी दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Doubling central bank reserve ratios always eliminates structural inflation permanently',
        textNe: 'रिजर्भ अनुपात दोब्बर पार्दा सधैँका लागि मूल्यवृद्धि शून्य हुने',
      },
      {
        key: 'B',
        text: '**"When a measure becomes a target, it ceases to be a good measure"**—because economic agents and institutions game or distort behavior toward that statistical proxy, breaking its historical empirical correlation with the true underlying goal',
        textNe: '**"जब कुनै मापन सूचकलाई नै लक्ष्य (Target) बनाइन्छ, तब त्यो असल मापक रहँदैन"**—किनकि सरोकारवालाहरूले वास्तविक नतिजाभन्दा सूचक मात्र मिलाउने (Gaming) व्यवहार देखाउँदा पुरानो अनुभवजन्य सम्बन्ध टुट्छ',
      },
      {
        key: 'C',
        text: 'Bad money always drives good money out of circulation under fixed metallic parity',
        textNe: 'खराब मुद्राले असल मुद्रालाई चलनचल्तीबाट विस्थापित गर्छ (ग्रेसमको नियम)',
      },
      {
        key: 'D',
        text: 'Marginal utility of public expenditure rises monotonically beyond 100% of GDP',
        textNe: 'सार्वजनिक खर्चको सीमान्त उपयोगिता सदैव बढिरहन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Goodhart’s Law (related to Campbell’s Law and the Lucas Critique) observed that once the Bank of England targeted M3 money supply, financial institutions shifted liabilities into uncounted instruments—breaking M3’s link to inflation. In bureaucracy, purely chasing paper KPI counts similarly encourages gaming at the expense of service quality. (Option C describes *Gresham’s Law*.)',
    explanationNe:
      'गुडहार्टको नियमअनुसार कुनै सूचकलाई नै कडा लक्ष्य तोक्दा एजेन्टहरूले सूचक मिलाउन कृत्रिम व्यवहार गर्ने हुँदा उक्त सूचकको वास्तविक अवस्था झल्काउने क्षमता नष्ट हुन्छ (विकल्प C चाहिँ *ग्रेसमको नियम* हो)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Goodhart (1975) / Central Banking & Public Policy Analysis',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-703',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Development Economist target',
    paper: 'Paper I & III: Growth Theory & National Planning',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-DEV',
    topic: 'Modern Growth Economics — Endogenous Growth Theory (Romer & Lucas)',
    subtopicId: 'ECO-DEV-14',
    subtopic: 'Non-Rival Knowledge, Human Capital Externalities & Sustained Per-Capita Growth Without Exogenous Shock',
    question:
      'Breaking out of the neoclassical Solow–Swan conclusion where diminishing returns force steady-state per-capita growth down to zero without external shocks, how do **Endogenous Growth Models (Romer, Lucas)** explain **sustained long-run per-capita growth**?',
    questionNe:
      'नव–शास्त्रीय सोलो मोडलमा घट्दो प्रतिफलका कारण बाह्य प्राविधिक झट्का बिना दीर्घकालीन प्रतिव्यक्ति वृद्धिदर शून्यमा झर्ने निष्कर्षलाई उल्ट्याउँदै **आन्तरिक वृद्धि सिद्धान्त (Endogenous Growth Theory — रोमर/लुकास)** ले दिगो आर्थिक वृद्धिको व्याख्या कसरी गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'By assuming constant diminishing returns to land and zero technological progress forever',
        textNe: 'भूमिमा घट्दो प्रतिफल र शून्य प्रविधि मानेर',
      },
      {
        key: 'B',
        text: 'By modeling **knowledge/R&D (non-rival ideas)** and **human capital accumulation** with positive external spillovers—yielding constant or increasing returns to broad capital so internal investment in education, innovation, and institutions sustains perpetual growth',
        textNe: 'प्रतिस्पर्धी नहुने **ज्ञान/अनुसन्धान (R&D)** र **मानव पुँजी** का सकारात्मक बाह्य प्रभाव (Spillovers) मार्फत बृहत् पुँजीमा स्थिर वा बढ्दो प्रतिफल उत्पन्न हुने भएकाले शिक्षा, नवप्रवर्तन र नीतिले आन्तरिक रूपमै दीर्घकालीन वृद्धि निरन्तर राख्दछ',
      },
      {
        key: 'C',
        text: 'By attributing 100% of long-run GDP growth exclusively to population expansion',
        textNe: 'दीर्घकालीन वृद्धि केवल जनसङ्ख्या विस्तारबाट मात्र हुने मानेर',
      },
      {
        key: 'D',
        text: 'By recommending zero domestic savings and full prohibition of R&D patents',
        textNe: 'बचत र अनुसन्धान पूर्णतः बन्द गरेर',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'In Paul Romer’s R&D-driven model (non-rival ideas generating knowledge spillovers) and Robert Lucas’s human-capital model (learning externalities raising economy-wide productivity), aggregate returns to accumulable factors avoid diminishing-returns stagnation—making domestic R&D, education, and pro-innovation policy engines of long-term growth.',
    explanationNe:
      'रोमर (गैर–प्रतिस्पर्धी विचार/अनुसन्धान) र लुकास (मानव पुँजी बाह्य लाभ) का आन्तरिक वृद्धि मोडलमा शिक्षा र अनुसन्धानमा गरिने लगानीले घट्दो प्रतिफललाई रोकेर देशभित्रैबाट दिगो प्रतिव्यक्ति वृद्धि कायम राख्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Todaro & Smith / Romer (1990) & Lucas (1988)',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-704',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Project Appraisal & NPC target',
    paper: 'Paper I & III: Public Investment Appraisal',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-PRJ',
    topic: 'Capital Budgeting — NPV vs IRR Conflict & Reinvestment Assumption',
    subtopicId: 'ECO-PRJ-04',
    subtopic: 'Why NPV Dominates Mutually Exclusive Ranking (Discount Rate r vs IRR Reinvestment & Multiple IRRs)',
    question:
      'When evaluating **two mutually exclusive** public infrastructure projects of different sizes or cash-flow timing, why do economists and NPC appraisal guidelines recommend **Net Present Value (NPV)** over **Internal Rate of Return (IRR)** when their rankings conflict?',
    questionNe:
      'परस्पर निषेधी (Mutually Exclusive) दुई सार्वजनिक आयोजनाको आकार वा नगद प्रवाह समय फरक भई **NPV** र **IRR** को वरियता आपसमा बाझिँदा आर्थिक मूल्याङ्कनमा **NPV** लाई किन श्रेष्ठ मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'IRR implicitly assumes intermediate positive cash inflows are reinvested at the **opportunity cost of capital $r$**, whereas NPV unrealistically assumes 0% reinvestment',
        textNe: 'IRR ले पुँजीको अवसर लागतमा पुनर्निवेश मान्छ र NPV ले ०% मान्छ',
      },
      {
        key: 'B',
        text: '**NPV** measures absolute net economic wealth added and implicitly assumes intermediate cash flows reinvest at the realistic **market/social discount rate $r$**, whereas **IRR** ignores project scale, assumes unrealistic reinvestment at the **project’s own high IRR**, and can suffer from **multiple sign-change IRRs**',
        textNe: '**NPV** ले आयोजनाको वास्तविक खुद मूल्यवृद्धि नाप्दै मध्यवर्ती नगद प्रवाह **बजार/सामाजिक छुट दर $r$** मा पुनर्निवेश हुने यथार्थपरक मान्यता राख्छ, जबकि **IRR** ले आयोजनाको आकार (Scale) बेवास्ता गर्छ, **आयोजनाकै उच्च IRR दर** मा पुनर्निवेश ठान्छ र चिह्न फेरिँदा **बहु–IRR** समस्या दिन सक्छ',
      },
      {
        key: 'C',
        text: 'IRR is completely invariant to discount rates while NPV ignores all cash flows beyond Year 1',
        textNe: 'NPV ले पहिलो वर्षपछिका सबै नगद प्रवाह छोड्दछ',
      },
      {
        key: 'D',
        text: 'IRR always yields a unique positive number even when all cash flows are negative',
        textNe: 'सबै नगद प्रवाह ऋणात्मक हुँदा पनि IRR धनात्मक आउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Mathematically, discounting at $r$ treats intermediate inflows as compounding at the opportunity cost of funds $r$ (NPV), maximizing absolute net benefit under budget/mutually-exclusive choices. IRR suffers from scale blindness (preferring a tiny 50%-IRR kiosk over a massive NPR 10B 22%-IRR hydro plant when $r=10\\%$), reinvestment distortion, and multiple roots in non-conventional cash flows.',
    explanationNe:
      'NPV ले यथार्थपरक छुट दर $r$ मा पुनर्निवेश र आयोजनाको आकारअनुसार कुल खुद लाभ गणना गर्छ; IRR ले सानो र ठूलो आयोजनाको परिमाण फरक नदेख्ने, उच्च IRR मै पुनर्निवेश मान्ने र गैर–परम्परागत नगद प्रवाहमा बहु–उत्तर दिने कमजोरी राख्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'NPC Project Appraisal Manual / Brealey, Myers & Allen',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-705',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Public Finance & Taxation target',
    paper: 'Paper I & III: Public Finance & Taxation',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-TAX',
    topic: 'Optimal Commodity Taxation — Ramsey Rule',
    subtopicId: 'ECO-TAX-05',
    subtopic: 'Inverse Elasticity Rule Minimizing Excess Deadweight Loss vs Regressive Equity Trade-off',
    question:
      'Seeking to raise a fixed amount of commodity tax revenue while **minimizing total excess burden (deadweight loss)** across independent markets, what prescription does Frank Ramsey’s **Optimal Commodity Taxation Rule** yield?',
    questionNe:
      'अर्थतन्त्रमा निश्चित राजस्व संकलन गर्दा वस्तुहरूमा लाग्ने करबाट हुने **कुल निष्क्रिय भार (Deadweight Loss / Excess Burden)** न्यूनतम राख्न फ्र्याङ्क राम्सेको **इष्टतम वस्तु कर नियम (Ramsey Rule)** ले कस्तो कर संरचना सुझाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Impose the highest ad-valorem tax rates on luxury goods with infinite price elasticity of demand',
        textNe: 'मागको मूल्य लोच अनन्त भएका विलासिता वस्तुमा सर्वाधिक कर लगाउने',
      },
      {
        key: 'B',
        text: 'Tax rates should be set **inversely proportional to the sum of price elasticities** of demand and supply (**Inverse Elasticity Rule**)—taxing price-**inelastic** goods at higher rates so compensated quantities distort proportionally equally across commodities (creating a classic **efficiency-vs-equity** dilemma on necessities)',
        textNe: 'कर दर वस्तुको माग/आपूर्ति लोचसँग **व्युत्क्रमानुपातिक (Inverse Elasticity Rule)** हुनुपर्छ—अर्थात् **बेलोचदार (Inelastic)** माग भएका वस्तुमा उच्च कर लगाउँदा परिमाणमा हुने विकृति न्यूनतम हुन्छ (यद्यपि अत्यावश्यक वस्तुमा लगाउँदा समतामूलक न्यायसँग टकराव पर्छ)',
      },
      {
        key: 'C',
        text: 'Eliminate all excise and VAT taxes and raise 100% of revenue exclusively from a 99% capital-gains tax',
        textNe: 'सबै अप्रत्यक्ष कर हटाएर केवल ९९% पुँजीगत लाभ कर मात्र लगाउने',
      },
      {
        key: 'D',
        text: 'Tax every commodity identically at 50% regardless of elasticity',
        textNe: 'लोच नहेरी सबै वस्तुमा एकनास ५०% कर लगाउने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Because deadweight loss scales as $\\frac{1}{2} \\varepsilon \\, t^2 \\, p Q$, Ramsey’s Inverse Elasticity Rule sets $t_i / (1+t_i) \\propto 1/|\\varepsilon_i^D|$ (with horizontal supply) so every good suffers the same percentage drop in compensated demand—minimizing efficiency loss, though later Atkinson–Stiglitz/Many-Person Ramsey extensions temper heavy taxes on necessities consumed disproportionately by the poor.',
    explanationNe:
      'राम्सेको नियमअनुसार बेलोचदार माग भएका वस्तुमा कर लगाउँदा खपत परिमाण धेरै नखस्कने हुँदा करको कार्यकुशलता हानि (DWL) न्यूनतम हुन्छ, तर अत्यावश्यक वस्तु बेलोचदार हुने भएकाले यसले दक्षता बनाम सामाजिक समताको बहस निम्त्याउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Rosen & Gayer Public Finance / Ramsey (1927)',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-706',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Public Economics target',
    paper: 'Paper I & III: Public Goods & Fiscal Economics',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-PUB',
    topic: 'Voluntary Public-Good Provision — Lindahl Equilibrium',
    subtopicId: 'ECO-PUB-07',
    subtopic: 'Personalized Lindahl Tax Prices (∑MRS = MRT) & Free-Rider Preference Revelation Problem',
    question:
      'In Erik **Lindahl’s model** of efficient **pure public-good provision**, how are personalized voluntary tax shares determined at equilibrium—and what fundamental practical flaw limits its real-world implementation?',
    questionNe:
      'विशुद्ध सार्वजनिक वस्तुको कुशल आपूर्तिका लागि एरिक **लिन्डाल मोडल (Lindahl Equilibrium)** मा व्यक्तिगत कर हिस्सा कसरी निर्धारण गरिन्छ र व्यवहारमा यसको मुख्य कमजोरी के हो?',
    options: [
      {
        key: 'A',
        text: 'Everyone pays an identical flat head tax while equating each consumer’s MRS directly to MRT individually',
        textNe: 'प्रत्येकले समान एकमुष्ट कर तिरेर व्यक्तिगत MRS = MRT बराबर पारिन्छ',
      },
      {
        key: 'B',
        text: 'Each citizen faces a personalized **Lindahl tax price** equal to their marginal benefit ($t_i = MRS_i$) such that all unanimously agree on the Samuelson optimal quantity where **$\\sum MRS_i = MRT$**—yet it breaks down in practice due to the **free-rider / strategic preference-misrepresentation problem**',
        textNe: 'प्रत्येक नागरिकले आफूले पाउने सीमान्त लाभ बराबरको व्यक्तिगत कर मूल्य ($t_i = MRS_i$) बेहोरेर **$\\sum MRS_i = MRT$** स्तरमा सर्वसम्मत पुगिन्छ; तर व्यवहारमा व्यक्तिले वास्तविक लाभ लुकाउने **निःशुल्क सवारी (Free-Rider)** समस्याले यो विफल बनाउँछ',
      },
      {
        key: 'C',
        text: 'Private monopolies auction non-rival street lighting with zero transaction costs',
        textNe: 'निजी एकाधिकारले सडक बत्ती लिलाम गर्छ',
      },
      {
        key: 'D',
        text: 'Assumes pure public goods are completely rivalrous and excludable',
        textNe: 'सार्वजनिक वस्तुलाई पूर्ण प्रतिस्पर्धी र बहिष्करणीय मान्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Lindahl equilibrium mirrors market pricing by setting personalized marginal benefit shares $h_i$ summing to unit cost ($\sum h_i = 1 \implies \sum MRS_i = MRT$). Because tax liability rises with declared willingness-to-pay, rational individuals face incentives to understate benefits (free-ride).',
    explanationNe:
      'लिन्डाल सन्तुलनमा प्रत्येक व्यक्तिले आफ्नो सीमान्त सन्तुष्टिअनुसार कर अंश तिर्दा $\\sum MRS_i = MRT$ को साम्य हासिल हुन्छ, तर कर घट्ने लोभमा उपभोक्ताले वास्तविक लाभ लुकाउने "फ्रि–राइडर" समस्या व्यावहारिक बाधक हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Musgrave & Musgrave / Stiglitz Economics of the Public Sector',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-707',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Econometrics & Macroeconomic Theory',
    subject: 'Planning & Economic Development',
    topicId: 'ECO-MAC',
    topic: 'Productivity Accounting & Policy Modeling — Solow Residual & Lucas Critique (Multi-Select)',
    subtopicId: 'ECO-MAC-16',
    subtopic: 'Total Factor Productivity (TFP) Growth Accounting & Rational-Expectations Policy Invariance Critique',
    question:
      '**[Multi-Select]** Regarding Robert Solow’s **Total Factor Productivity (Solow Residual)** and Robert Lucas’s famous **Lucas Critique (1976)**, which **THREE** statements are rigorously correct?',
    questionNe:
      '**[बहु–छनोट]** रोबर्ट सोलोको **सोलो अवशेष (TFP)** र रोबर्ट लुकासको **लुकास आलोचना (Lucas Critique, 1976)** बारे निम्नमध्ये कुन **तीन** कथनहरू सही छन्?',
    options: [
      {
        key: 'A',
        text: 'In growth accounting ($g_Y = \\Delta A/A + \\alpha g_K + (1-\\alpha) g_L$), the **Solow Residual (TFP growth)** captures output expansion unexplained by measured physical capital and labor inputs—reflecting technology, organizational efficiency, and institutional quality',
        textNe: 'आर्थिक वृद्धि लेखांकनमा भौतिक पुँजी र श्रमको योगदान घटाएपछि बाँकी रहने अंश **सोलो अवशेष (TFP)** हो, जसले प्रविधि, संस्थागत दक्षता र उत्पादकत्व सुधारलाई प्रतिनिधित्व गर्दछ',
      },
      {
        key: 'B',
        text: 'Because it is measured as an unexplained residual, the Solow Residual also absorbs factor-utilization swings (e.g., labor hoarding in recessions) and measurement errors alongside pure technological innovation',
        textNe: 'अवशेषका रूपमा गणना गरिने भएकाले सोलो अवशेषमा शुद्ध प्रविधि मात्र नभई मन्दीका बेला हुने क्षमता उपयोगको उतारचढाव र मापन त्रुटिसमेत मिसिन सक्दछ',
      },
      {
        key: 'C',
        text: 'The **Lucas Critique** warns that predicting policy outcomes using historical reduced-form econometric correlations (like a static Phillips curve) fails because **rational forward-looking agents alter their decision rules** when the policy regime itself changes',
        textNe: '**लुकास आलोचना** अनुसार पुरानो ऐतिहासिक तथ्याङ्कबाट बनाइएका सरल समीकरण प्रयोग गरी नयाँ नीतिगत परिणाम अनुमान गर्न सकिँदैन, किनकि नीति बदलिनासाथ **विवेकशील र दूरदर्शी व्यक्ति/फर्मले आफ्ना अपेक्षा र निर्णय–नियम नै बदल्दछन्**',
      },
      {
        key: 'D',
        text: 'The Lucas Critique concludes that monetary and fiscal policies should rely purely on arbitrary backward-looking parameters invariant to expectations',
        textNe: 'लुकास आलोचनाले अपेक्षाहरू नीति परिवर्तनबाट कहिल्यै प्रभावित हुँदैनन् भन्ने निष्कर्ष निकाल्दछ',
      },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and C accurately summarize TFP growth accounting ($g_A = g_Y - \\alpha g_K - (1-\\alpha) g_L$), procyclical utilization bias in raw Solow residuals, and the Lucas Critique’s insistence on deep structural micro-founded parameters rather than reduced-form historical regressions. Statement D directly contradicts Lucas (1976).',
    explanationNe:
      'कथन A (TFP वृद्धि लेखांकन), B (क्षमता उपयोग र मापन त्रुटिको प्रभाव) र C (नीति परिवर्तनसँगै अपेक्षा र व्यवहार नियम बदलिने लुकास आलोचना) सही हुन्; D लुकास आलोचनाको विपरीत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Lucas (1976) / Blanchard & Fischer Macroeconomics',
    sourcePath: '/materials/npc-planning-economics.pdf',
  },
  {
    id: 'PSC-PLN-708',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Ability / Quantitative Aptitude',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-NUM',
    topic: 'Pipes, Cisterns & Sequential Valve Scheduling',
    subtopicId: 'IQ-NUM-31',
    subtopic: 'Two Filling Pipes Followed by Fill-Plus-Drain Operation',
    question:
      'Inlet Pipe A can fill an empty reservoir in **16 hours** and Inlet Pipe B can fill it in **24 hours**, while Outlet Pipe C can empty the full reservoir in **48 hours**. Pipes A and B are opened together for **4 hours**; then Pipe B is closed and Pipe C is opened alongside Pipe A. How many **total hours** from the start will it take to completely fill the reservoir?',
    questionNe:
      'एउटा रित्तो ट्याङ्की भर्न इनलेट पाइप A लाई **१६ घण्टा** र पाइप B लाई **२४ घण्टा** लाग्छ, जबकि आउटलेट पाइप C ले पूरै भरिएको ट्याङ्की **४८ घण्टा** मा रित्याउन सक्छ। सुरुमा A र B सँगै **४ घण्टा** खोलिन्छन्; त्यसपछि B बन्द गरी A सँगै निकास पाइप C खोलिन्छ भने ट्याङ्की पूरै भर्न सुरुदेखि **कुल कति घण्टा** लाग्नेछ?',
    options: [
      { key: 'A', text: '14 hours', textNe: '१४ घण्टा' },
      { key: 'B', text: '16 hours', textNe: '१६ घण्टा' },
      { key: 'C', text: '18 hours', textNe: '१८ घण्टा' },
      { key: 'D', text: '20 hours', textNe: '२० घण्टा' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Take tank capacity $= \\text{LCM}(16, 24, 48) = 48$ units. Rates: $A = +3$ units/h, $B = +2$ units/h, $C = -1$ unit/h. First 4 hours ($A + B$): $4 \\times (3 + 2) = 20$ units filled, leaving $48 - 20 = 28$ units. Next ($A + C$): net rate $= 3 - 1 = +2$ units/h, taking $28 / 2 = 14$ hours. Total time $= 4 + 14 = \\mathbf{18\\text{ hours}}$.',
    explanationNe:
      'कुल क्षमता ४८ एकाइ मान्दा: $A = +3$, $B = +2$, $C = -1$ एकाइ/घण्टा हुन्छ। पहिलो ४ घण्टामा A+B ले $4 \\times 5 = 20$ एकाइ भर्छन्; बाँकी २८ एकाइ A र C खुल्दा $(3 - 1) = 2$ एकाइ/घण्टाको दरले $28 / 2 = 14$ घण्टामा भरिन्छ। कुल समय $= 4 + 14 = \\mathbf{१८\\text{ घण्टा}}$।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Officer Aptitude — Pipes & Cisterns',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-709',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Ability / Quantitative Aptitude',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-NUM',
    topic: '3-Year Compound vs Simple Interest Differential',
    subtopicId: 'IQ-NUM-32',
    subtopic: 'Solving Principal Given CI − SI = NPR 930 at 10% p.a. Over 3 Years',
    question:
      'If the difference between **Compound Interest** (compounded annually) and **Simple Interest** on a certain principal sum at **10% per annum** over **3 years** is **NPR 930**, what is the principal sum?',
    questionNe:
      'कुनै निश्चित साँवामा वार्षिक **१०% ब्याजदर** ले **३ वर्ष** मा प्राप्त हुने **चक्रवृद्धि ब्याज** र **साधारण ब्याज** बीचको अन्तर **रु. ९३०** छ भने साँवा रकम कति होला?',
    options: [
      { key: 'A', text: 'NPR 25,000', textNe: 'रु. २५,०००' },
      { key: 'B', text: 'NPR 30,000', textNe: 'रु. ३०,०००' },
      { key: 'C', text: 'NPR 31,000', textNe: 'रु. ३१,०००' },
      { key: 'D', text: 'NPR 35,000', textNe: 'रु. ३५,०००' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Over 3 years at $r = 10\\% = 0.1$, simple interest is $30\\%$, while compound interest is $(1.1^3 - 1) = 33.1\\%$. Thus $\\text{CI} - \\text{SI} = 3.1\\%$ of Principal $P$. Setting $0.031 P = 930 \\implies P = 930 / 0.031 = \\mathbf{\\text{NPR } 30,000}$.',
    explanationNe:
      '१०% दरमा ३ वर्षको साधारण ब्याज ३०% र चक्रवृद्धि ब्याज $(1.1^3 - 1) = 33.1\\%$ हुने हुँदा अन्तर $3.1\\%$ बराबर रु. ९३० छ। तसर्थ साँवा $= 930 / 0.031 = \\mathbf{\\text{रु. ३०,०००}}$।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Financial Quantitative Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-710',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Ability / Quantitative Aptitude',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-NUM',
    topic: 'Time-Weighted Business Partnership Accounting',
    subtopicId: 'IQ-NUM-33',
    subtopic: 'Staggered Capital Entry Profit Division (12 vs 9 vs 6 Months)',
    question:
      'A starts a venture with **NPR 40,000**. After **3 months**, B joins with **NPR 60,000**; and **3 months after B** (i.e., for the last 6 months of the year), C joins with **NPR 80,000**. Out of a total year-end profit of **NPR 1,25,000**, what is **B’s** exact share?',
    questionNe:
      'A ले **रु. ४०,०००** लगानी गरी व्यवसाय सुरु गर्छ। **३ महिनापछि** B **रु. ६०,०००** लिएर र त्यसको **अर्को ३ महिनापछि** (अर्थात् वर्षको अन्तिम ६ महिनाका लागि) C **रु. ८०,०००** लिएर साझेदार बन्छन्। वर्षको अन्त्यमा प्राप्त कुल नाफा **रु. १,२५,०००** मध्ये **B को हिस्सा** कति पर्दछ?',
    options: [
      { key: 'A', text: 'NPR 40,000', textNe: 'रु. ४०,०००' },
      { key: 'B', text: 'NPR 42,500', textNe: 'रु. ४२,५००' },
      { key: 'C', text: 'NPR 45,000', textNe: 'रु. ४५,०००' },
      { key: 'D', text: 'NPR 50,000', textNe: 'रु. ५०,०००' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Effective capital-month products: $A = 40 \\times 12 = 480$, $B = 60 \\times 9 = 540$, $C = 80 \\times 6 = 480$. Dividing by 60 gives ratio $A : B : C = 8 : 9 : 8$ (sum $= 25$ parts). Hence $B\\text{’s share} = \\frac{9}{25} \\times 125,000 = 9 \\times 5,000 = \\mathbf{\\text{NPR } 45,000}$.',
    explanationNe:
      'समय–भारित लगानी अनुपात: $A = 40 \\times 12 = 480$, $B = 60 \\times 9 = 540$, $C = 80 \\times 6 = 480$ अर्थात् $8 : 9 : 8$ (जम्मा २५ भाग)। अतः B को हिस्सा $= \\frac{9}{25} \\times 1,25,000 = \\mathbf{\\text{रु. ४५,०००}}$।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Ratio & Partnership',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-711',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Ability / Number Series',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-SER',
    topic: 'Cube-Offset Integer Progression',
    subtopicId: 'IQ-SER-13',
    subtopic: 'Sequence n³ + 2 (3, 10, 29, 66, 127, ?)',
    question:
      'Find the missing next term in the numerical sequence: **`3, 10, 29, 66, 127, ?`**',
    questionNe:
      'दिइएको सङ्ख्या श्रेणीमा प्रश्नवाचक चिन्ह (?) को स्थानमा कुन सङ्ख्या आउँछ? **`३, १०, २९, ६६, १२७, ?`**',
    options: [
      { key: 'A', text: '198', textNe: '१९८' },
      { key: 'B', text: '214', textNe: '२१४' },
      { key: 'C', text: '218', textNe: '२१८' },
      { key: 'D', text: '226', textNe: '२२६' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Each $n$-th term follows $n^3 + 2$: $1^3 + 2 = 3$, $2^3 + 2 = 10$, $3^3 + 2 = 29$, $4^3 + 2 = 66$, $5^3 + 2 = 127$, so the 6th term is $6^3 + 2 = 216 + 2 = \\mathbf{218}$. (Second differences also increase uniformly by $+6$.)',
    explanationNe:
      'श्रेणीको प्रत्येक पद $n^3 + 2$ नियममा छ: $1^3+2=3, 2^3+2=10, 3^3+2=29, 4^3+2=66, 5^3+2=127$, त्यसैले छैटौँ पद $6^3 + 2 = 216 + 2 = \\mathbf{२१८}$ हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC General Mental Ability Series',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-712',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Statistical Reasoning target',
    paper: 'Paper I: General Ability / Quantitative Aptitude',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-PRB',
    topic: 'Combinatorics & Union of Disjoint Dice Events',
    subtopicId: 'IQ-PRB-08',
    subtopic: 'Two-Dice Sum Being Either Prime OR a Multiple of 4',
    question:
      'Two unbiased six-sided dice are rolled simultaneously. What is the probability that the **sum of the two faces** is **either a prime number or a multiple of 4**?',
    questionNe:
      'दुईवटा निष्पक्ष छ–पाटे पासा एकैपटक गुडाउँदा आउने अङ्कहरूको **योगफल अभाज्य सङ्ख्या (Prime) वा ४ को गुणन (Multiple of 4)** हुने सम्भाव्यता (Probability) कति हुन्छ?',
    options: [
      { key: 'A', text: '5/12', textNe: '५/१२' },
      { key: 'B', text: '7/12', textNe: '७/१२' },
      { key: 'C', text: '2/3', textNe: '२/३' },
      { key: 'D', text: '3/4', textNe: '३/४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Out of $36$ equally likely pairs, prime sums are `2`(1), `3`(2), `5`(4), `7`(6), `11`(2) $\\rightarrow 15$ outcomes; multiples of 4 are `4`(3), `8`(5), `12`(1) $\\rightarrow 9$ outcomes. Because no sum $\\ge 2$ is both prime and divisible by 4, total favorable outcomes $= 15 + 9 = 24$, giving probability $24/36 = \\mathbf{2/3}$.',
    explanationNe:
      'कुल ३६ परिणाममध्ये अभाज्य योगफल `2, 3, 5, 7, 11` हुने १५ र ४ को गुणन `4, 8, 12` हुने ९ परिणाम छन् (दुवैमा मिल्ने साझा सङ्ख्या छैन)। तसर्थ सम्भाव्यता $= (15 + 9)/36 = 24/36 = \\mathbf{२/३}$।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Aptitude — Probability',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-713',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Ability / Analytical Reasoning',
    subject: 'IQ & Analytical Reasoning',
    topicId: 'IQ-ARR',
    topic: 'Linear Seating Arrangement Deduction',
    subtopicId: 'IQ-ARR-06',
    subtopic: 'Seven Officers Facing North Under Relative Positional Clues',
    question:
      'Seven officers **P, Q, R, S, T, U, and V** sit in a straight row facing **North**:\n1. R sits in the **exact middle** of the row.\n2. P sits **third to the left** of R.\n3. T sits **immediately to the right** of R.\n4. Exactly **two persons** sit between Q and T.\n5. U is **not** at either extreme end and sits **immediately to the left** of V.\n\nWho sits **immediately to the left of R** (between Q and R)?',
    questionNe:
      'सात जना अधिकृत **P, Q, R, S, T, U र V** उत्तरतर्फ फर्केर एउटै लहरमा बसेका छन्:\n१. R लहरको **ठिक बीचमा** बसेका छन्।\n२. P, R को **बायाँतर्फ तेस्रो** स्थानमा छन्।\n३. T, R को **ठिक दायाँ** छन्।\n४. Q र T को बीचमा **ठिक दुई जना** बसेका छन्।\n५. U कुनै पनि छेउमा छैनन् र V को **ठिक बायाँ** बसेका छन्।\n\nत्यसो भए **R को ठिक बायाँ** (Q र R को बीचमा) को बसेका छन्?',
    options: [
      { key: 'A', text: 'Q', textNe: 'Q' },
      { key: 'B', text: 'S', textNe: 'S' },
      { key: 'C', text: 'U', textNe: 'U' },
      { key: 'D', text: 'V', textNe: 'V' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Number seats $1$ (leftmost) to $7$ (rightmost): (1) $R = 4$; (2) $P = 4 - 3 = 1$; (3) $T = 5$; (4) 2 people between Q and T places $Q = 2$ (since $5+3=8 > 7$); (5) remaining slots are `{3, 6, 7}`, so adjacent pair $(U, V)$ where U is immediately left of V must be `(6, 7)`. Thus $S$ takes slot `3`—giving complete order **`P, Q, S, R, T, U, V`**. Hence **S** sits immediately left of R.',
    explanationNe:
      'सिट १–७ मा: R बीचमा (४), P बायाँ तेस्रो (१), T ठिक दायाँ (५), Q र T बीच २ जना हुँदा Q=२। बाँकी ३, ६, ७ मध्ये सँगै जोडिएको जोडी (U, V) = (६, ७) हुन्छ। अतः ३ मा **S** आउँछ (क्रम: `P, Q, S, R, T, U, V`)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Analytical & Seating Logic',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-714',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Nayab Subba / Kharidar target',
    paper: 'Paper I: General Ability / Set Logic',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-SET',
    topic: 'Two-Set Inclusion–Exclusion Venn Reasoning',
    subtopicId: 'IQ-SET-04',
    subtopic: 'Computing Intersection Given Universe, Two Subsets & Outside Complement',
    question:
      'In a NASC training cohort of **120 officers**, **75** speak Maithili, **60** speak Bhojpuri, and **25** speak **neither** Maithili nor Bhojpuri. How many officers speak **both** Maithili and Bhojpuri?',
    questionNe:
      'तालिममा सहभागी **१२० जना अधिकृत** मध्ये **७५ जना** मैथिली बोल्छन्, **६० जना** भोजपुरी बोल्छन् र **२५ जना** ले यी **दुवैमध्ये कुनै पनि भाषा बोल्दैनन्** भने **दुवै भाषा** (मैथिली र भोजपुरी) बोल्ने अधिकृत कति जना होलान्?',
    options: [
      { key: 'A', text: '30 officers', textNe: '३० जना' },
      { key: 'B', text: '35 officers', textNe: '३५ जना' },
      { key: 'C', text: '40 officers', textNe: '४० जना' },
      { key: 'D', text: '45 officers', textNe: '४५ जना' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Officers speaking at least one of the two languages $= 120 - 25 = 95$. By inclusion–exclusion, $|M \\cap B| = |M| + |B| - |M \\cup B| = 75 + 60 - 95 = \\mathbf{40\\text{ officers}}$.',
    explanationNe:
      'कम्तीमा एक भाषा बोल्ने $= 120 - 25 = 95$। तसर्थ दुवै भाषा बोल्ने $= 75 + 60 - 95 = \\mathbf{४०\\text{ जना}}$।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Set Theory & Venn Quantitative Aptitude',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-715',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & IQ',
    post: 'Section Officer / Analytical Reasoning target',
    paper: 'Paper I: General Ability / Coding–Decoding',
    subject: 'IQ & Analytical Reasoning',
    topicId: 'IQ-COD',
    topic: 'Alternating Positional Cipher Verification (Multi-Select)',
    subtopicId: 'IQ-COD-06',
    subtopic: 'Verifying Uniform (+2, −1, +2, −1, +2, −1) Alphabetical Shift Across 6-Letter Words',
    question:
      '**[Multi-Select]** In a secret cipher code, the 6-letter word **`PUBLIC`** is encoded as **`RTDKKB`** using a uniform position-by-position alphabetical shift pattern (`A=1 ... Z=26`). Applying the **exact same cipher rule**, which **THREE** word-to-code pairs below are validly encoded?',
    questionNe:
      '**[बहु–छनोट]** कुनै गोप्य कूट भाषामा ६–अक्षरे शब्द **`PUBLIC`** लाई स्थानअनुसारको निश्चित वर्णमाला नियमबाट **`RTDKKB`** लेखिन्छ भने **ठिक त्यही नियम** अनुसार सही कूट लेखिएका **तीन** जोडीहरू छान्नुहोस्।',
    options: [
      { key: 'A', text: '`SYSTEM` → `UXUSGL`', textNe: '`SYSTEM` → `UXUSGL`' },
      { key: 'B', text: '`OFFICE` → `QEHHED`', textNe: '`OFFICE` → `QEHHED`' },
      { key: 'C', text: '`RECORD` → `TDENTC`', textNe: '`RECORD` → `TDENTC`' },
      { key: 'D', text: '`BUDGET` → `DTFEGT`', textNe: '`BUDGET` → `DTFEGT`' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Comparing `PUBLIC` (`16,21,2,12,9,3`) → `RTDKKB` (`18,20,4,11,11,2`) reveals the alternating shift **`+2, -1, +2, -1, +2, -1`**. Checking each option: `SYSTEM` (`S+2=U, Y-1=X, S+2=U, T-1=S, E+2=G, M-1=L`) $\\rightarrow$ `UXUSGL` ✓; `OFFICE` $\\rightarrow$ `QEHHED` ✓; `RECORD` $\\rightarrow$ `TDENTC` ✓; whereas `BUDGET` under `+2,-1,+2,-1,+2,-1` yields **`DTFFGS`**, not `DTFEGT` ✗.',
    explanationNe:
      '`PUBLIC` → `RTDKKB` मा क्रमशः **`+२, -१, +२, -१, +२, -१`** को नियम छ। जसअनुसार `SYSTEM` → `UXUSGL`, `OFFICE` → `QEHHED` र `RECORD` → `TDENTC` ठिक छन्, तर `BUDGET` बाट `DTFFGS` बन्ने हुँदा विकल्प D गलत छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PSC Analytical & Symbolic Reasoning',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
