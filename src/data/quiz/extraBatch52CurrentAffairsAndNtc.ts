import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH52_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-1483',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Monetary Policy & Banking Regulation',
    topicId: 'CA-ECO',
    topic: '**NRB Monetary Policy `2081/82 BS`**: Interest Rate Corridor (`SDF 3% / Bank Rate 6.5%`) & Sectoral Relief',
    subtopicId: 'CA-ECO-76',
    subtopic: 'Working Capital Loan Tweaks, Construction-Sector Loan Rescheduling & Liquidity Absorption',
    question:
      'In **Nepal Rastra Bank’s Monetary Policy for FY `2081/82 BS`**, how did the central bank calibrate its **Interest Rate Corridor (`IRC`)** and **regulatory relief measures** to revive credit demand without sacrificing external stability?',
    questionNe:
      '**नेपाल राष्ट्र बैंकको आर्थिक वर्ष `२०८१/८२` को मौद्रिक नीति** ले बाह्य क्षेत्र स्थायित्व कायम राख्दै आन्तरिक कर्जा प्रवाह चलायमान बनाउन **ब्याजदर करिडोर (`IRC`)** र **नियमनकारी सहुलियत** कसरी समायोजन गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'Lowered the **Policy Rate to `5.0%`** and **Bank Rate (`upper ceiling`) to `6.5%`** while maintaining the **Standing Deposit Facility (`SDF`) floor at `3.0%`**, alongside **easing Working Capital Loan Guideline thresholds**, **extending construction-sector loan rescheduling/restructuring windows** (`with cheque-blacklist relief`), and raising **share-collateral loan ceilings for institutional investors** (`removing NPR 20 crore cap for institutions`)' ,
        textNe: '**नीतिगत दर `५.०%`** र **बैंक दर (`माथिल्लो सीमा`) `६.५%`** मा झार्दै **स्थायी निक्षेप सुविधा (`SDF` तल्लो सीमा) `३.०%`** कायम राख्यो; साथै **चालु पुँजी कर्जा मार्गदर्शन लचिलो बनाउने**, **निर्माण व्यवसायसम्बन्धी कर्जा पुनर्संरचना/पुनर्तालिकीकरण म्याद थप्ने** र **संस्थागत लगानीकर्ताका लागि सेयर धितो कर्जाको `२० करोड` सीमा हटाउने** जस्ता सहुलियत ल्याइयो',
      },
      {
        key: 'B',
        text: 'Hiked the Bank Rate to 25% and abolished the Standing Deposit Facility completely',
        textNe: 'बैंक दर २५ प्रतिशत पुर्‍याई स्थायी निक्षेप सुविधा पूर्ण रूपमा खारेज गर्‍यो',
      },
      {
        key: 'C',
        text: 'Banned all commercial banks from lending to hydropower, agriculture, or construction firms',
        textNe: 'सबै वाणिज्य बैंकहरूलाई जलविद्युत्, कृषि र निर्माण क्षेत्रमा कर्जा दिन पूर्ण प्रतिबन्ध लगायो',
      },
      {
        key: 'D',
        text: 'Converted all bank deposits into mandatory 50-year zero-interest sovereign bonds',
        textNe: 'बैंकका सबै निक्षेपलाई ५० वर्षे शून्य–ब्याज सरकारी बन्डमा परिणत गर्‍यो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Macro link: Notice **Bank Rate (`6.5%`) → Policy/Repo Rate (`5.0%`) → SDF Floor (`3.0%`)** bounds interbank call money rates cleanly—while excess commercial-bank liquidity regularly sits in NRB’s **`3%` SDF deposit-collection window** because post-pandemic risk-aversion and slow capital spending suppressed private credit uptake!',
    explanationNe:
      'ब्याजदर करिडोर याद राख्नुहोस्: **बैंक दर (`६.५%`, माथिल्लो) → नीतिगत दर (`५.०%`, बीच) → स्थायी निक्षेप सुविधा `SDF` (`३.०%`, तल्लो)**! अधिक तरलता हुँदा बैंकहरूले ३% ब्याजमै राष्ट्र बैंकको `SDF` मा रकम राख्ने प्रवृत्ति देखियो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Monetary Policy FY 2081/82 BS',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1484',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Financial Inclusion & Regulation',
    topicId: 'CA-ECO',
    topic: 'Nepal’s **Microfinance (`लघुवित्त`) Over-Indebtedness Crisis** & NRB `15%` Interest Cap Reforms (`2080–2081 BS`)',
    subtopicId: 'CA-ECO-77',
    subtopic: 'Multiple Borrowing Spirals, Dividend Distribution Caps & Single-Borrower Institutional Limits',
    question:
      'What structural flaws triggered the **2079–2081 BS Microfinance (`Laghubitta`) borrowers’ crisis** in Nepal, and how did **Nepal Rastra Bank** tighten governance over **MFIs**?',
    questionNe:
      'वि.सं. **२०७९–२०८१** अवधिमा नेपालमा देखिएको **लघुवित्त (`Microfinance`) ऋणी सङ्कट** को प्रमुख कारण के थियो र **नेपाल राष्ट्र बैंक** ले कस्तो नियामकीय कडाइ लागू गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'Aggressive **mission drift toward profit-maximization** led borrowers to **borrow simultaneously from `5–10+` MFIs** to repay earlier loans (**debt-cycling**), aggravated by steep fees and post-COVID income drops; NRB responded by capping **MFI lending rates at `15%`** and **service charges at `1.5%`**, restricting borrowers to **at most TWO MFIs (`eventually single-lender ceiling enforcement`)**, and tying **dividends (`>15%`)** strictly to Reserve/Capital buffers!' ,
        textNe: 'नाफामुखी प्रतिस्पर्धाका कारण एउटै ऋणीले **धेरैवटा लघुवित्तबाट कर्जा लिएर पुरानो कर्जा तिर्ने (`ऋण चक्रवात / Multiple Borrowing`)** र उच्च सेवा शुल्कले सङ्कट निम्त्यायो; राष्ट्र बैंकले **ब्याजदर अधिकतम `१५%`**, **सेवा शुल्क `१.५%`**, एउटै व्यक्तिले दोहोरो/बहु–संस्था कर्जा लिन कडाइ, र **`१५%` भन्दा बढी लाभांश वितरणमा कडा जगेडा कोष शर्त** लागू गर्‍यो',
      },
      {
        key: 'B',
        text: 'Microfinance institutions charged 0.1% interest and prohibited rural women from opening accounts',
        textNe: 'लघुवित्तहरूले ०.१% ब्याज मात्र लिएका कारण नाफा नभएर सङ्कट आएको हो',
      },
      {
        key: 'C',
        text: 'All microfinance banks merged into Nepal Airlines Corporation in 2080 BS',
        textNe: '२०८० सालमा सबै लघुवित्तहरू नेपाल वायुसेवा निगममा गाभिएकाले विवाद सुरु भयो',
      },
      {
        key: 'D',
        text: 'NRB raised microfinance interest ceilings to 60% per annum to eliminate borrowers completely',
        textNe: 'राष्ट्र बैंकले लघुवित्तको ब्याजदर सीमा वार्षिक ६० प्रतिशत पुर्‍याएकाले सङ्कट आयो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Lesson for Paper III Governance: True **Grameen/MFI microcredit** relies on **peer monitoring and income-generating credit**, NOT overlapping consumption debt! Integrating MFIs into the **Credit Information Bureau (`CICB`)** is crucial so lenders see existing borrower debt before approving new loans.',
    explanationNe:
      'सुशासन शिक्षा: **कर्जा सूचना केन्द्र (`CICB`)** मार्फत बहु–बैंकिङ दोहोरो कर्जा ट्र्याक नगर्दा वित्तीय समावेशीकरण नै ऋणपासोमा बदलिन सक्छ भन्ने पाठ लघुवित्त सङ्कटले सिकाएको छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NRB Unified Directives for Class D Microfinance Institutions (2080/81 BS)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1485',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Fiscal Federalism & Local Governance',
    topicId: 'CA-POL',
    topic: '**`LISA` (`Local Government Institutional Capacity Self-Assessment`)** & **NNRFC Performance Grants**',
    subtopicId: 'CA-POL-71',
    subtopic: '10 Thematic Indicators (`100` Marks), Fiscal Discipline & Conditional vs Equalization Grant Reform',
    question:
      'In Nepal’s local governance monitoring system, how do **`LISA` (`स्थानीय तह संस्थागत क्षमता स्वमूल्याङ्कन`)** and **NNRFC’s Performance Evaluation** strengthen municipal accountability across all **`753` local levels**?',
    questionNe:
      'नेपालका **`७५३` स्थानीय तह** को सुशासन र कार्यसम्पादन सुदृढ गर्न **`LISA` (स्थानीय तह संस्थागत क्षमता स्वमूल्याङ्कन)** र **प्राकृतिक स्रोत तथा वित्त आयोग (`NNRFC`)** को कार्यसम्पादन मूल्याङ्कनले कसरी भूमिका खेल्दछन्?',
    options: [
      {
        key: 'A',
        text: '**MoFAGA’s `LISA`** evaluates every municipality across **10 thematic areas (`100` total indicators/points)**: *Governance Procedures, Organization & Admin, Annual Budget/Planning, Financial Management, Service Delivery, Judicial Committee Work, Physical Infrastructure, Social Inclusion, Environment/DRRM, & Coordination*; meanwhile **NNRFC scores (`17` local performance indicators like timely Ashar 10 budget tabling & audit clearance)** directly weight **5% of Fiscal Equalization Grant allocation**!' ,
        textNe: '**संघीय मामिला मन्त्रालयको `LISA`** ले **१० विषयक्षेत्र (`१०० अङ्क`: शासकीय प्रबन्ध, सङ्गठन/प्रशासन, वार्षिक बजेट/योजना, वित्तीय व्यवस्थापन, सेवा प्रवाह, न्यायिक कार्यसम्पादन, भौतिक पूर्वाधार, सामाजिक समावेशीकरण, वातावरण/विपद्, सहकार्य)** मा स्वमूल्याङ्कन गर्छ; उता **`NNRFC` ले असार १० भित्र बजेट पेस, बेरुजु फर्स्योट आदि `१७` सूचकका आधारमा वित्तीय समानीकरण अनुदानको कार्यसम्पादन हिस्सा निर्धारण गर्दछ**',
      },
      {
        key: 'B',
        text: 'LISA strictly ranks municipal mayors solely by social-media follower counts',
        textNe: 'LISA ले केवल सामाजिक सञ्जालको फलोअर सङ्ख्याका आधारमा मात्र स्थानीय तहको श्रेणी तोक्दछ',
      },
      {
        key: 'C',
        text: 'Municipalities never need to present budgets by Ashar 10 and face zero audit linkage',
        textNe: 'नगरपालिकाले असार १० मा बजेट पेस गर्नु नपर्ने र बेरुजुसँग अनुदानको कुनै सम्बन्ध नहुने व्यवस्था छ',
      },
      {
        key: 'D',
        text: 'LISA applies exclusively to foreign embassies outside Nepal',
        textNe: 'LISA प्रणाली केवल विदेशस्थित नेपाली राजदूतावासहरूमा मात्र लागू हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Connect **`LISA` (`MoFAGA`)** with **`FRA` (`Fiduciary Risk Assessment` — वित्तीय सुशासन जोखिम मूल्याङ्कन)** and **`NNRFC` Performance Indicators**! Notice under **Intergovernmental Fiscal Arrangement Act `2074`**, local governments MUST table annual budgets by **Ashar 10** (`Provinces by Ashar 1`, `Federation by Jestha 15` Constitution Art. 119!)—or lose NNRFC performance points!',
    explanationNe:
      'बजेट मिति र मूल्याङ्कन एकसाथ सम्झनुहोस्: **सङ्घ = जेठ १५**, **प्रदेश = असार १**, **स्थानीय तह = असार १०**! असार १० भित्र बजेट नल्याउने स्थानीय तहको **NNRFC कार्यसम्पादन अङ्क घटेर समानीकरण अनुदानमा असर** पर्दछ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'MoFAGA LISA Guidelines & NNRFC Performance Evaluation Framework',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1486',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Transport Connectivity & Dry Ports',
    topicId: 'CA-INF',
    topic: '**`Jaynagar–Kurtha–Bijalpura–Bardibas` Railway** & Nepal’s **Cross-Border Freight Dry Ports (`ICD`)**',
    subtopicId: 'CA-INF-20',
    subtopic: 'First Operational Broad-Gauge Passenger Line vs Chobhar, Birgunj, Nepalgunj & Dodhara-Chandani ICDs',
    question:
      'In modernizing Nepal’s rail and freight logistics to cut high landlocked trade costs, what marks the operational status of the **Jaynagar–Bardibas Broad-Gauge Rail Corridor** and **Inland Clearance Depots (`ICDs`)**?',
    questionNe:
      'भूपरिवेष्टित नेपालको ढुवानी लागत घटाउने **जयनगर–कुर्था–बिजलपुरा–बर्दिबास ब्रोडगेज रेलमार्ग** र **सुक्खा बन्दरगाह (`ICD`)** सञ्जालको वर्तमान अवस्था र महत्त्व के हो?',
    options: [
      {
        key: 'A',
        text: 'India-assisted **Broad-Gauge passenger trains (`Nepal Railway Company`)** operate along **`52 km` from Jaynagar to Kurtha (Janakpur) and Bhangaha/Bijalpura (Mahottari)** (*awaiting land acquisition/bridge completion along final `~17 km` to Bardibas!*), complemented by broad-gauge freight spurs like **Bathnaha–Biratnagar (`Nepal Customs Yard`)**, active ICDs at **Birgunj (`Sirsiya`), Bhairahawa, Biratnagar, Kakarbhitta, Chobhar (`Kathmandu`)**, and new **Nepalgunj / Dodhara-Chandani (`Far West`)** ICD pipelines!',
        textNe: 'भारत सरकारको सहयोगमा निर्मित ब्रोडगेज रेल **जयनगर–कुर्था (`जनकपुर`) हुँदै भङ्गाहा/बिजलपुरा (`महोत्तरी`, करिब `५२ किमि`)** सम्म यात्रुवाहक सेवामा सञ्चालनमा छ (*बर्दिबाससम्मको बाँकी खण्ड निर्माणाधीन*), साथै **बथनाहा–विराटनगर कार्गो रेल**, **सिर्सिया (वीरगन्ज), चोभार, भैरहवा, काँकरभिट्टा सुक्खा बन्दरगाह (`ICD`)** र निर्माणाधीन **नेपालगन्ज / दोधारा–चाँदनी ICD** ले व्यापार सहजीकरण गरिरहेका छन्',
      },
      {
        key: 'B',
        text: 'All 77 mountain districts are currently connected by high-speed 350 km/h bullet trains',
        textNe: 'नेपालका ७७ वटै जिल्लामा हाल ३५० किमि/घण्टा गतिको बुलेट ट्रेन सञ्चालनमा छ',
      },
      {
        key: 'C',
        text: 'Birgunj Sirsiya Dry Port serves exclusively ocean cruise ships sailing up the Bagmati River',
        textNe: 'वीरगन्ज सिर्सिया सुक्खा बन्दरगाह बागमती नदीमा चल्ने समुद्री जहाजका लागि मात्र हो',
      },
      {
        key: 'D',
        text: 'Nepal dismantled every border dry port and closed Chobhar ICD permanently in 2078 BS',
        textNe: 'नेपालले २०७८ सालमा सबै सुक्खा बन्दरगाह र चोभार ICD सधैँका लागि बन्द गर्‍यो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Strategic logistics insight: Nepal’s freight costs run `~2–3×` coastal averages because imports transfer from Kolkata/Visakhapatnam ships to trucks/single-rail spurs! Extending **rail-linked ICDs** (`Birgunj, Biratnagar Customs Yard, Nepalgunj, Dodhara-Chandani`) plus **Chobhar** shifts bulk cargo (`coal, clinker, grain, containers`) from congested highways to cleaner rail!',
    explanationNe:
      'आर्थिक महत्त्व: जयनगर–जनकपुर पुरानो *न्यारोगेज* रेल **ब्रोडगेज** मा स्तरोन्नति भई जनकपुर हुँदै महोत्तरीको **बिजलपुरा (`५२ किमि`)** सम्म चल्नुका साथै **बथनाहा–विराटनगर कार्गो रेल** ले पूर्वी औद्योगिक करिडोरको ढुवानी लागत घटाउन थालेको छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Department of Railways & Nepal Intermodal Transport Development Board (NITDB)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1487',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Cultural Heritage & Urban Conservation',
    topicId: 'CA-CUL',
    topic: '**Kathmandu Valley UNESCO Heritage Conservation** — Post-2015 Reconstruction & `Danger List` Vigilance',
    subtopicId: 'CA-CUL-12',
    subtopic: 'Kasthamandap, Rani Pokhari (`Shikhara` vs Neo-Classical), Dharahara & Traditional Timber Craftsmanship',
    question:
      'Evaluating Nepal’s decade-long **post-2015 earthquake heritage reconstruction (`Patan, Bhaktapur, Hanumandhoka, Swayambhu, Changunarayan`)**, what core lesson distinguished **successful community-led restorations (`e.g., Kasthamandap, Rani Pokhari`)** from controversial concrete rebuilds?',
    questionNe:
      'वि.सं. **२०७२ को भूकम्पपछिको काठमाडौँ उपत्यका विश्वसम्पदा पुनर्निर्माण** (**काष्ठमण्डप, रानीपोखरी, पाटन र भक्तपुर दरबार क्षेत्र**) ले पुरातात्त्विक संरक्षण र **UNESCO खतराको सूची (`Danger List`)** बाट जोगिने सन्दर्भमा कस्तो मुख्य पाठ सिकायो?',
    options: [
      {
        key: 'A',
        text: 'Public advocacy halted modern concrete retrofits—reviving **authentic Malla-era `Shikhara` (`Grantha-kuta`) style** at **Rani Pokhari (`Bal Gopaleshwar`)** and **traditional Sal-timber interlocking joinery, brick, and clay mortar (`surkhi/lime`)** at **Kasthamandap** through local *guthi/community users*—preserving **Outstanding Universal Value (`OUV`)** and keeping Kathmandu Valley **OFF the UNESCO Danger List**!' ,
        textNe: 'नागरिक र सम्पदाकर्मीको दबाबले सिमेन्ट–कङ्क्रिट पुनर्निर्माण रोकी **रानीपोखरी (`बालगोपालेश्वर`)** लाई प्रामाणिक **मल्लकालीन शिखर (`ग्रन्थकूट`) शैली** मा र **काष्ठमण्डप** लाई **परम्परागत सालको काठ, इँटा र सुर्की–चुन** प्रयोग गरी उपभोक्ता समितिबाटै पुनर्निर्माण गरियो—जसले **विश्वसम्पदाको मौलिकता (`OUV`) जोगाई `UNESCO Danger List` मा पर्नबाट बचायो**',
      },
      {
        key: 'B',
        text: 'UNESCO permanently revoked Kathmandu Valley’s World Heritage status in 2016 because timber buildings were banned',
        textNe: 'सन् २०१६ मा UNESCO ले काठमाडौँ उपत्यकालाई विश्वसम्पदा सूचीबाट सधैँका लागि हटायो',
      },
      {
        key: 'C',
        text: 'Kasthamandap was reconstructed as a 40-story glass-and-steel skyscraper hotel',
        textNe: 'काष्ठमण्डपलाई ४० तले सिसा र स्टिलको आधुनिक होटेलका रूपमा पुनर्निर्माण गरियो',
      },
      {
        key: 'D',
        text: 'Nyatapola Temple in Bhaktapur collapsed totally in 2015 and was relocated to Pokhara',
        textNe: 'भक्तपुरको न्यातपोल मन्दिर २०१५ मा पूर्णतः भत्किएर पोखरा सारिएको हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Architectural icon check: Notice **Nyatapola Temple (`1702 AD` Bhupatindra Malla, 5-tiered pagoda)** remarkably **survived both `1990 BS` and `2072 BS` earthquakes intact** (`only minor top-tier roof damage in 2072!`) thanks to flexible timber bracing and pyramidal brick step-base—proving indigenous Nepali seismic wisdom!',
    explanationNe:
      'स्थापत्य कीर्तिमान: भक्तपुरको पाँचतले **न्यातपोल मन्दिर (`भूपतीन्द्र मल्ल`)** परम्परागत काठे–इँटा प्रविधिकै कारण **१९९० र २०७२ दुवै महाभूकम्पमा अडिग** रह्यो; तर रानीपोखरी **प्रताप मल्लकालको ग्रन्थकूट/शिखर शैली** मा फर्कनुपर्दा आधुनिक राणाकालीन गुम्बज हटाएर मौलिकता जोगाइयो!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Department of Archaeology (DoA) & UNESCO World Heritage Committee Reports',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1488',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Demography, Education & Labor Economics',
    topicId: 'CA-SOC',
    topic: 'Nepal’s **`No Objection Certificate (NOC)` Surge (`110,000+ Students/Yr`)** & Dual **Youth/Brain-Drain Paradox**',
    subtopicId: 'CA-SOC-26',
    subtopic: 'Higher-Ed Attrition, Remittance–FX Cushion vs Domestic Skill/Demographic Shrinkage',
    question:
      'What policy dilemma confronts Nepal as **student `No Objection Certificates (NOCs)` surpass `110,000+` annually** alongside **`700,000+` annual labor permits (`वैदेशिक रोजगारी`)**?',
    questionNe:
      'नेपालमा वार्षिक **`१ लाख १० हजार+` विद्यार्थी विदेश अध्ययन अनुमति (`NOC`)** र **`७ लाख+` श्रम स्वीकृति** लिने क्रमसँगै राज्यसामु कस्तो **दोहोरो आर्थिक–सामाजिक विरोधाभास** देखिएको छ?',
    options: [
      {
        key: 'A',
        text: 'While overseas Nepalis inject vital **remittances (`~NPR 14+ Kharab/yr`, ~25% of GDP)** sustaining **FX reserves & household poverty reduction**, massive **youth and capital outflow (`+12 graduates & STEM/nursing talent`)** empties domestic colleges, leaves **billions in tuition FX drains**, creates **local agricultural/industrial skill shortages**, and risks squandering Nepal’s fleeting **demographic dividend window** before middle-income status!' ,
        textNe: 'एकातिर वैदेशिक आम्दानी (**वार्षिक `१४ खर्ब+` विप्रेषण**, *GDP को ~२५%*) ले **विदेशी विनिमय सञ्चिति र गरिबी न्यूनीकरण** धानेको छ भने अर्कोतिर **उच्च शिक्षा (`+२ पछि ठूलो पलायन` र अध्ययन खर्चमा अर्बौँ डलर बाहिरिनु)** तथा **दक्ष युवा बहिर्गमन** ले स्वदेशी विश्वविद्यालय रित्तिने, आन्तरिक श्रम अभाव हुने र **जनसाङ्ख्यिक लाभांश (`Demographic Dividend`) गुम्ने जोखिम** बढेको छ',
      },
      {
        key: 'B',
        text: 'NOC grants free Nepali university scholarships exclusively to retired senior citizens over 80',
        textNe: 'NOC ८० वर्षमाथिका ज्येष्ठ नागरिकलाई स्वदेशी छात्रवृत्ति दिन मात्र जारी गरिन्छ',
      },
      {
        key: 'C',
        text: 'Outmigration caused domestic universities to run out of classroom buildings due to 300% overcrowding',
        textNe: 'युवा पलायनले नेपालका विश्वविद्यालयमा विद्यार्थी ३०० प्रतिशतले बढेर कक्षाकोठा अभाव भएको छ',
      },
      {
        key: 'D',
        text: 'Remittances constitute less than 0.01% of Nepal’s foreign exchange inflows',
        textNe: 'नेपालको विदेशी मुद्रा आर्जनमा विप्रेषणको हिस्सा ०.०१ प्रतिशतभन्दा कम छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'For **Paper II/III essay synthesis**: Notice **Nepal imports `>NPR 1+ Kharab` in education-travel outflows** (`BoP services deficit`) even as labor remittances drive BoP surplus—demanding **quality/industry-linked higher education reform, predictable academic calendars, and domestic white-collar/tech job creation**!',
    explanationNe:
      'आर्थिक सूचक दृष्टि: एकातिर **विप्रेषण** बाट चालु खाता बचत भए पनि सेवा खातामा **वैदेशिक अध्ययन खर्च (`Education Travel Outflow`)** ले खर्बौँ बाहिरिएकाले **स्वदेशी विश्वविद्यालयको गुणस्तर, समयमै परीक्षाफल र स्वदेशमै रोजगारी सिर्जना** अपरिहार्य बनेको छ!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Education (MoEST) NOC Data & NRB Balance of Payments Statistics',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1489',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Energy Infrastructure & Grid Integration',
    topicId: 'CA-INF',
    topic: 'Nepal’s **400 kV Cross-Border Transmission Corridors** & **Tripartite Power Trade** Bottlenecks',
    subtopicId: 'CA-INF-21',
    subtopic: 'Dhalkebar–Muzaffarpur, New Butwal–Gorakhpur & Inaruwa–Purnia High-Voltage Links',
    question:
      'Why are **high-capacity `400 kV` cross-border transmission lines** (*beyond `Dhalkebar–Muzaffarpur`*) decisive for converting Nepal’s monsoon hydropower surplus into **reliable year-round export revenue**?',
    questionNe:
      '**ढल्केबर–मुजफ्फरपुर** बाहेकका नयाँ **`४०० केभी (400 kV)` अन्तरदेशीय प्रसारण लाइनहरू** नेपालको वर्षायामको अतिरिक्त जलविद्युत् निर्यात राजस्वमा बदल्न किन निर्णायक मानिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Currently **`400 kV` Dhalkebar–Muzaffarpur** carries the bulk of bulk cross-border power trade (*leaving western/eastern projects prone to **spill (`खेर फालिने बिजुली`)** or congestion!*); commissioning **New Butwal–Gorakhpur (`MCC/India JV`)** plus proposed **Inaruwa–Purnia**, **Lamki–Bareli**, and **Kerung/Rasuwa** links unlocks multi-gigawatt **Nepal–India–Bangladesh energy banking & grid redundancy**!' ,
        textNe: 'हाल प्रमुख उच्च–भोल्टेज निकास **ढल्केबर–मुजफ्फरपुर (`४०० केभी`)** मै केन्द्रित हुँदा वर्षायाममा पूर्व र पश्चिमका आयोजनाबाट उत्पादित बिजुली **खेर जाने (`Spill`) र ग्रिड अवरोध** हुने जोखिम छ; **नयाँ बुटवल–गोरखपुर (`४०० केभी`)**, **इनरुवा–पूर्णिया**, **लम्की–बरेली** र उत्तरतर्फ **रसुवागढी–केरुङ** प्रसारण लाइन पूरा भएमा बहु–गिगावाट निर्यात, **ऊर्जा बैंकिङ (`Energy Banking`)** र बङ्गलादेश व्यापार सहज हुन्छ',
      },
      {
        key: 'B',
        text: 'Because 400 kV transmission lines generate electricity magically without dams or rivers',
        textNe: '४०० केभी तारले बाँध वा नदीबिना नै बिजुली उत्पादन गर्ने भएकाले हो',
      },
      {
        key: 'C',
        text: 'Because Nepal uses 12-volt DC car batteries for its entire national electricity grid',
        textNe: 'नेपालको राष्ट्रिय ग्रिड पूरै १२–भोल्टको ब्याट्रीमा मात्र चल्ने भएकाले हो',
      },
      {
        key: 'D',
        text: 'Because India banned Nepal from connecting any transmission line beyond Dhalkebar in 2024',
        textNe: 'सन् २०२४ मा भारतले ढल्केबरबाहेक सबै प्रसारण लाइन सधैँका लागि रोक लगाएकाले हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Power-sector twin bottlenecks: (1) **Domestic East–West `400 kV` Spine (`Hetauda–Dhalkebar–Inaruwa` & `Marsyangdi–Kathmandu`)** + (2) **Cross-Border `400 kV` Corridors (`New Butwal–Gorakhpur`!)**—without matching wires, adding generation only increases NEA’s *Take-or-Pay* monsoon losses!',
    explanationNe:
      'प्रसारण कडी: आन्तरिक **`४०० केभी` हेटौँडा–ढल्केबर–इनरुवा** र **मर्स्याङ्दी करिडोर** सँगै अन्तरदेशीय **नयाँ बुटवल–गोरखपुर (`४०० केभी`)** नबनेसम्म उत्पादित मेगावाट राष्ट्रिय र क्षेत्रीय बजारमा पुर्‍याउन सकिँदैन!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Electricity Authority (NEA) Annual Report & Transmission Master Plan',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1490',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Demography & Social Policy',
    topicId: 'CA-SOC',
    topic: '**Nepal’s Rapid Fertility Decline (`Census 2078` `0.92%` Growth & `~1.9` TFR)** — Closing Demographic Window',
    subtopicId: 'CA-SOC-27',
    subtopic: 'Depopulating Hill Districts (`34` Negative-Growth Districts), Merging Rural Schools & Future Aging Pressure',
    question:
      'Combining **National Census `2078 BS` (`0.92%` annual growth)** with **NDHS fertility findings (`TFR ~1.9–2.1`)**, what major **long-term socio-fiscal shift** is already confronting **`34` hill/mountain districts** in Nepal?',
    questionNe:
      '**राष्ट्रिय जनगणना `२०७८` (`०.९२%` वार्षिक वृद्धिदर)** र **नेपाल जनसाङ्ख्यिक तथा स्वास्थ्य सर्वेक्षण (`TFR ~१.९–२.१`)** को तथ्याङ्कले नेपालका **`३४` पहाडी–हिमाली जिल्ला** मा कस्तो दीर्घकालीन सामाजिक–आर्थिक चुनौती देखाएको छ?',
    options: [
      {
        key: 'A',
        text: 'Falling birth rates **below replacement fertility (`2.1`)** coupled with **hill-to-Terai/city migration** produced **negative population growth across `34` districts** (*steepest in **Ramechhap `-1.67%`, Khotang, Manang, Bhojpur, Terhathum***)—causing **rural school consolidation/closures**, **abandoned farmland (`बाँझो जमिन`)**, and rapidly **rising elderly (`60+` now `10.21%`) social-security/pension costs** before Nepal achieves high income!' ,
        textNe: 'प्रजनन दर प्रतिस्थापन तह (**२.१**) आसपास झर्नुका साथै पहाडबाट तराई–सहर बसाइँसराइले **`३४` जिल्लामा जनसङ्ख्या वृद्धिदर ऋणात्मक** (*रामेछाप `-१.६७%`, खोटाङ, मनाङ आदि*) बनाएको छ—जसले ग्रामीण विद्यालय रित्तिने, **खेतीयोग्य जमिन बाँझिने**, र मध्यम आयमा नपुग्दै **ज्येष्ठ नागरिक (`६०+` = `१०.२१%`) सामाजिक सुरक्षा भार तीव्र बढ्ने** सङ्केत गरेको छ',
      },
      {
        key: 'B',
        text: 'Ramechhap and Khotang doubled in population every two years due to an industrial baby boom',
        textNe: 'रामेछाप र खोटाङमा जनसङ्ख्या हरेक २ वर्षमा दोब्बरले बढिरहेको छ',
      },
      {
        key: 'C',
        text: 'Nepal’s senior citizen population fell to 0.2% while Terai cities lost 90% of residents',
        textNe: 'नेपालमा ज्येष्ठ नागरिक जनसङ्ख्या ०.२ प्रतिशतमा झरेको र तराई खाली भएको छ',
      },
      {
        key: 'D',
        text: 'Census 2078 recorded Nepal’s fastest population growth rate in history at 8.5% per year',
        textNe: 'जनगणना २०७८ ले इतिहासकै सर्वाधिक ८.५% वार्षिक जनसङ्ख्या वृद्धिदर देखाएको छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **two exact Census 2078 statistics** for PSC essays: **Total growth rate = `0.92%/yr`** (`lowest in 80 yrs`); **`34` negative-growth districts** (*steepest decline = **Ramechhap `-1.67%`**, steepest gain = **Bhaktapur `+3.35%`**!); and **`60+` population share climbed from `8.13%` (`2068`) → `10.21%` (`2078`)** (*“getting old before getting rich”* risk!).',
    explanationNe:
      'जनगणना २०७८ का स्वर्ण तथ्य: समग्र वृद्धिदर **`०.९२%`**; **ऋणात्मक जिल्ला = `३४` वटा** (*सर्वाधिक घट्ने = **रामेछाप `-१.६७%`**, सर्वाधिक बढ्ने = **भक्तपुर `+३.३५%`** *); र ६०+ ज्येष्ठ नागरिक = **`१०.२१%`**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Statistics Office (NSO) — Nepal Census 2078 & NDHS 2022',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1491',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Agriculture & Bio-Security Shocks',
    topicId: 'CA-ECO',
    topic: '**Agricultural Bio-Security & Supply Shocks** (`Lumpy Skin Disease`, `Fall Armyworm` & Fertilizer Timing)',
    subtopicId: 'CA-ECO-78',
    subtopic: 'Livestock Losses, Agricultural Insurance Gaps & Import Dependence on Staple Foods/Fertilizers',
    question:
      'In **2080–2081 BS**, which compounding biological and institutional shocks severely disrupted **Nepali farmers’ livestock and crop productivity**, pushing food-price inflation above non-food inflation?',
    questionNe:
      'वि.सं. **२०८०–२०८१** अवधिमा नेपाली किसानको कृषि तथा पशुपालन उत्पादकत्व खस्काउँदै खाद्य मूल्यस्फीति बढाउन कुन जैविक तथा व्यवस्थापकीय सङ्कटहरू प्रमुख कारण बने?',
    options: [
      {
        key: 'A',
        text: 'Nationwide **Lumpy Skin Disease (`LSD` viral cattle/oxen outbreak killing `50,000+` cattle)** hurting rural plowing & dairy supply; **Fall Armyworm (`फौजी किरा`)** damaging maize; **unseasonal monsoon floods/hailstorms**; **chronic chemical fertilizer procurement delays (`~400k+ MT` annual need via Krishi Samagri & Salt Trading)**; and delayed government **crop-insurance subsidy reimbursements**!' ,
        textNe: 'देशव्यापी **लम्पी स्किन (`Lumpy Skin`) महामारी (`५०,०००+` गाईगोरु मृत्यु)** ले दूध र कृषि श्रममा क्षति, मकैमा **फौजी किरा**, बेमौसमी बाढी–असिना, **रासायनिक मलको समयमै आपूर्ति अभाव**, र बाली–पशु बिमाको सरकारी अनुदान भुक्तानीमा ढिलाइले किसान र खाद्य आपूर्ति शृङ्खलालाई नराम्ररी प्रभावित बनायो',
      },
      {
        key: 'B',
        text: 'Nepal’s domestic chemical fertilizer factories exported 10 million tons of urea to Germany',
        textNe: 'नेपालका रासायनिक मल कारखानाले जर्मनीमा १ करोड टन युरिया निर्यात गरेकाले स्वदेशी अभाव भयो',
      },
      {
        key: 'C',
        text: 'Lumpy Skin Disease affected only marine whales off the coast of Mustang',
        textNe: 'लम्पी स्किन रोग केवल मुस्ताङको समुद्री ह्वेल माछामा मात्र देखिएको थियो',
      },
      {
        key: 'D',
        text: 'Nepal halted all food imports in 2080 BS after producing 500% surplus rice across all provinces',
        textNe: 'सबै प्रदेशमा ५००% धान बचत भएपछि नेपालले सबै खाद्य आयात बन्द गरेको थियो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Policy link: Nepal’s agriculture (~`24%` of GDP, employing ~`50–60%` workforce) faces **both supply shocks (`LSD, pests, erratic monsoon`) and structural fiscal bottlenecks** (chronic delayed **G2G/tender urea-DAP arrivals** and delayed **80%→50% tiered agri-insurance subsidy payouts**), fueling **food & vegetable inflation (`7–10%` peaks)**!',
    explanationNe:
      'नीतिगत पाठ: कृषिमा **पशु खोप अभियान (`LSD`)**, **बाली/पशु बिमा अनुदान समयमै फर्स्योट**, र धान/मकै सिजनअघि नै **रासायनिक मल G2G/भण्डारण सुनिश्चितता** नगरी खाद्य मूल्यस्फीति र खाद्य आयात (`~रू ३–४ खर्ब/वर्ष`) घट्न सक्दैन!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Agriculture & Livestock Development (MoALD) & NRB Macro Briefs',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1492',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Economy — Europe',
    topicId: 'CA-INT',
    topic: '**Mario Draghi’s Landmark `EU Competitiveness Report` (`Sept 2024`)** — Innovation & Energy Gap Warning',
    subtopicId: 'CA-INT-67',
    subtopic: 'Why `€750–800B/Year` Investment, Tech Catch-Up & Industrial Energy Costs Dominated Brussels Debate',
    question:
      'Published in **September 2024**, why did former ECB President **Mario Draghi’s 400-page `Future of European Competitiveness` report** send shockwaves across European policymaking?',
    questionNe:
      'सन् **२०२४ सेप्टेम्बर** मा पूर्व युरोपेली केन्द्रीय बैंक प्रमुख **मारियो ड्रागी** द्वारा प्रस्तुत **“युरोपेली प्रतिस्पर्धात्मकताको भविष्य” (`EU Competitiveness Report`)** प्रतिवेदनले युरोपेली नीतिनिर्माणमा किन हलचल मच्चायो?',
    options: [
      {
        key: 'A',
        text: 'It warned Europe faces **“slow agony”** and widening **GDP-per-capita lag behind the US & China** due to **missed digital/AI innovation**, **fragmented EU capital markets & excessive regulation**, and **2–3× higher industrial electricity/gas prices post-Russian gas loss**—urging an unprecedented **`€750–800 billion` (`~4.5–5%` EU GDP) annual public–private investment push** backed by **common EU debt** and streamlined competition rules!' ,
        textNe: 'उनले अमेरिका र चीनको तुलनामा युरोप **“सुस्त पतन (`Slow Agony`)”** तर्फ गइरहेको चेतावनी दिँदै—**AI/डिजिटल नवप्रवर्तनमा पिछडिएको, पुँजी बजार खण्डित भएको र रुसी ग्यास कटौतीपछि औद्योगिक बिजुली/ग्यास `२–३ गुणा महँगो`** भएको औँल्याए; तथा वार्षिक **`€७५०–८०० अर्ब` (`EU GDP को ~४.५–५%`)** लगानी अभियान र साझा युरोपेली ऋणको आवश्यकता देखाए',
      },
      {
        key: 'B',
        text: 'It advised the European Union to ban all renewable energy, smartphones, and semiconductors permanently',
        textNe: 'प्रतिवेदनले युरोपमा नवीकरणीय ऊर्जा, स्मार्टफोन र सेमिकन्डक्टरमा स्थायी प्रतिबन्ध लगाउन सुझाव दियो',
      },
      {
        key: 'C',
        text: 'It celebrated Europe’s complete annexation of Silicon Valley and zero energy inflation',
        textNe: 'युरोपले सिलिकन भ्याली पूर्ण कब्जा गरेको र ऊर्जा मूल्य शून्य रहेको खुसीयाली मनायो',
      },
      {
        key: 'D',
        text: 'It recommended dissolving the Euro currency and returning to medieval barter trade',
        textNe: 'युरो मुद्रा खारेज गरी मध्ययुगीन वस्तु–विनिमय प्रणालीमा फर्कन सिफारिस गर्‍यो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Stark statistic highlighted by Draghi (`Sept 2024`): Not a **single EU company** founded in the past **50 years** holds a market capitalization above **€100 billion**, whereas all **6 `$1T+` US tech titans** emerged in that era—intensifying Brussels’ debate over **joint industrial subsidies vs German fiscal-hawk opposition**!',
    explanationNe:
      'चर्चित तथ्याङ्क: ड्रागी प्रतिवेदनअनुसार विगत **५० वर्षमा जन्मिएको एक पनि युरोपेली कम्पनीको बजार पुँजीकरण `€१०० अर्ब` नाघ्न नसकेको**, तर सोही अवधिमा अमेरिकामा विश्वका विशाल टेक कम्पनीहरू उदाएको यथार्थले EU को औद्योगिक नीति बदल्न बाध्य पार्यो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'European Commission — The Future of European Competitiveness (Mario Draghi Report, Sept 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1493',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Trade Blocs',
    topicId: 'CA-INT',
    topic: '**`EU–Mercosur` Historic Trade Deal (`Dec 2024`, Montevideo)** — Transatlantic FTA Breakthrough After 25 Years',
    subtopicId: 'CA-INT-68',
    subtopic: 'Covering `700M+` Consumers Across Europe & South America Amid French Agricultural Opposition',
    question:
      'Signed in **December 2024 in Montevideo (Uruguay)** after **25 years of negotiations**, what global trade milestone does the **`EU–Mercosur` Partnership Agreement** represent?',
    questionNe:
      '**२५ वर्षको लामो वार्तापछि सन् २०२४ डिसेम्बर** मा उरुग्वेको मोन्टेभिडियोमा सम्पन्न **`EU–Mercosur` व्यापार सम्झौता** ले विश्व व्यापारमा कस्तो ऐतिहासिक महत्त्व राख्दछ?',
    options: [
      {
        key: 'A',
        text: 'Creates one of the **world’s largest free-trade areas (`>700–780 million` consumers)** linking the **27-nation European Union** with South America’s **Mercosur (`Brazil, Argentina, Uruguay, Paraguay`, plus new full member Bolivia context)**—slashing tariffs on **EU machinery, autos & pharmaceuticals** while opening **South American beef/soy/ethanol quotas** despite fierce **French/Polish farmers’ protests** and environmental deforestation debates awaiting EU ratification!' ,
        textNe: '**२७ सदस्यीय युरोपेली सङ्घ (`EU`)** र दक्षिण अमेरिकी व्यापारिक समूह **मर्कोसुर (`ब्राजिल, अर्जेन्टिना, उरुग्वे, पाराग्वे`)** लाई जोड्दै **`७० करोड+` उपभोक्ता समेट्ने विश्वकै ठूला स्वतन्त्र व्यापार क्षेत्रहरूमध्ये एक** को राजनीतिक सहमति बन्यो—जसले युरोपेली सवारी/मेसिनरी र दक्षिण अमेरिकी कृषि वस्तुमा भन्सार घटाउने तर **फ्रान्स लगायतका किसान विरोध र वन फँडानी शर्तले अनुमोदन बहस जारी राखेको छ**',
      },
      {
        key: 'B',
        text: 'It is a military pact integrating Argentina into NATO with nuclear submarines',
        textNe: 'यो अर्जेन्टिनालाई आणविक पनडुब्बीसहित NATO मा गाभ्ने सैन्य सन्धि हो',
      },
      {
        key: 'C',
        text: 'Mercosur consists exclusively of Japan, South Korea, and Australia',
        textNe: 'मर्कोसुर समूह केवल जापान, दक्षिण कोरिया र अष्ट्रेलिया मिलेर बनेको हो',
      },
      {
        key: 'D',
        text: 'The treaty immediately raised all EU–Brazil tariffs to 200%',
        textNe: 'यस सन्धिले EU र ब्राजिलबिचको भन्सार दर तत्काल २०० प्रतिशत पुर्‍यायो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **Mercosur (`Mercado Común del Sur`, founded 1991 Treaty of Asunción)** core members = **Argentina, Brazil, Paraguay, Uruguay** (*with **Bolivia** completing full accession in 2024!*), and note European Commission President **Ursula von der Leyen** pushed to conclude the deal precisely as **Trump tariff risks** loomed over global trade!',
    explanationNe:
      'भू–आर्थिक सन्दर्भ: **`Mercosur` (सन् १९९१ असुनसियोन सन्धि — अर्जेन्टिना, ब्राजिल, पाराग्वे, उरुग्वे; तथा बोलिभिया)** सँगको सम्झौतालाई युरोपले अमेरिकी ट्यारिफ र चिनियाँ प्रभाव सन्तुलन गर्ने रणनीतिक व्यापारिक कदमका रूपमा अघि बढायो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'European Commission & Mercosur Summit Communiqué (Dec 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1494',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Emerging Frontier Science & Tech',
    topicId: 'CA-SCI',
    topic: '**Google `Willow` Quantum Chip (`Dec 2024`)** — Error Correction Below Threshold & Post-Quantum Crypto Alert',
    subtopicId: 'CA-SCI-27',
    subtopic: '105 Superconducting Qubits, Exponential Error Suppression With Larger Grids & `NIST` PQC Readiness',
    question:
      'Unveiled in **December 2024**, why was **Google Quantum AI’s `105`-qubit `Willow` processor** hailed as a watershed scientific breakthrough in **quantum computing**?',
    questionNe:
      '**सन् २०२४ डिसेम्बर** मा सार्वजनिक गरिएको गुगलको **`१०५`-क्युबिट `Willow` क्वान्टम चिप** लाई क्वान्टम कम्प्युटिङको इतिहासमा किन युगान्तकारी वैज्ञानिक सफलता मानियो?',
    options: [
      {
        key: 'A',
        text: 'For the first time since Peter Shor’s 1995 threshold theory, `Willow` proved **quantum error correction “below threshold”**: scaling up from **`3×3` → `5×5` → `7×7` qubit grids CUT error rates exponentially (`in half per step!`)** rather than adding noise—while executing an **`RCS` benchmark computation in `<5 minutes`** that would take classical supercomputers **`~10²⁵` years (`septillion years`)**, accelerating urgency for **NIST Post-Quantum Cryptography (`FIPS 203/204/205`)**!' ,
        textNe: 'प्रायोगिक रूपमा पहिलोपटक **`Willow`** ले **`३×३` → `५×५` → `७×७` क्युबिट ग्रिड** विस्तार गर्दा **त्रुटि दर (`Error Rate`) थपिने होइन घाताङ्कीय रूपमा आधा–आधा घट्ने (“Below Threshold” Error Correction)** प्रमाणित गर्‍यो; साथै सुपरकम्प्युटरलाई **`१०²⁵` वर्ष लाग्ने `RCS` बेन्चमार्क `<५ मिनेट` मा** हल गर्दै **`NIST` पोस्ट–क्वान्टम क्रिप्टोग्राफी (`PQC`)** स्थानान्तरणको महत्त्व झनै बढायो',
      },
      {
        key: 'B',
        text: 'Willow replaced all smartphones globally with room-temperature biological DNA chips',
        textNe: 'Willow ले विश्वका सबै स्मार्टफोनलाई कोठाको तापक्रममा चल्ने जैविक डीएनए चिपले विस्थापित गर्‍यो',
      },
      {
        key: 'C',
        text: 'Willow proved adding more qubits always doubles hardware errors until computers catch fire',
        textNe: 'क्युबिट थप्दा त्रुटि सधैँ दोब्बर हुन्छ भन्ने नकारात्मक नतिजा प्रमाणित गर्‍यो',
      },
      {
        key: 'D',
        text: 'Willow operates solely at +500°C without any cryogenic dilution refrigerator',
        textNe: 'Willow क्रायोजेनिक चिस्यान बिना +५००°C तापक्रममा मात्र चल्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nuance check for Tech/PSC: While `Willow`’s `105` physical qubits CANNOT break **RSA-2048** today (which would require millions of physical qubits!), proving **below-threshold exponential error suppression** removes the chief 30-year physics roadblock—validating why **NIST finalized `ML-KEM / ML-DSA / SLH-DSA` Post-Quantum standards in August 2024** against *"Harvest Now, Decrypt Later"* threats!',
    explanationNe:
      'प्राविधिक स्पष्टता: हालको १०५ क्युबिटले `RSA-2048` नतोडे पनि **त्रुटि सुधारको मुख्य भौतिक अवरोध** तोडिएकाले सरकारी र बैंकिङ प्रणालीमा **`Harvest Now, Decrypt Later`** जोखिम रोक्न **NIST Post-Quantum (`ML-KEM/ML-DSA`)** लागू गर्न अत्यावश्यक भएको छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Nature / Google Quantum AI — Willow Below-Threshold Error Correction (Dec 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1495',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Trade Policy & Supply Chains',
    topicId: 'CA-INT',
    topic: '**Post-2024 US Trade Protectionism (`Broad Tariffs & Reshoring`)** & Developing-Economy Spillovers',
    subtopicId: 'CA-INT-69',
    subtopic: '`China+1` Supply Diversification, Dollar/Yield Tightening Risk & Erosion of Multilateral MFN Norms',
    question:
      'Following the **2024 US election pivot toward aggressive broad and bilateral import tariffs**, how do global trade economists assess the **dual macroeconomic impact on Asian and developing economies**?',
    questionNe:
      '**सन् २०२४ को अमेरिकी निर्वाचनपछि आक्रामक आयात भन्सार शुल्क (`Tariffs`) र संरक्षणवाद** तर्फको झुकावले एसियाली तथा विकासोन्मुख अर्थतन्त्रहरूमा कस्तो **दोहोरो प्रभाव** पार्ने विश्लेषण गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'While **`“China+1”` trade diversion** creates export openings for assembly hubs (**Vietnam, India, Mexico, Malaysia**) and selective **GSP/garment players**, broad tariff escalation threatens **global trade volume contraction**, **higher US inflation keeping Federal Reserve interest rates elevated (`strong USD + capital-outflow pressure`)**, and deep erosion of **WTO Most-Favoured-Nation (`MFN`) predictability**!' ,
        textNe: 'एकातिर **`“चाइना प्लस वान (China+1)”`** आपूर्ति शृङ्खला विविधीकरणले **भियतनाम, भारत, मेक्सिको र मलेसिया** जस्ता देशलाई उत्पादन स्थानान्तरणको अवसर दिन्छ भने अर्कोतिर व्यापक भन्सार युद्धले **विश्व व्यापार खुम्चिने, अमेरिकी मुद्रास्फीति तथा फेड ब्याजदर उच्च रही डलर बलियो हुने (विकासोन्मुख देशमा ऋण/आयात लागत बढ्ने), र `WTO MFN` बहुपक्षीय नियम कमजोर हुने** जोखिम बढाउँछ',
      },
      {
        key: 'B',
        text: 'Universal US tariffs eliminate all import taxes worldwide and guarantee 0% inflation in Washington',
        textNe: 'विश्वव्यापी अमेरिकी ट्यारिफले विश्वभर भन्सार शून्य बनाई मुद्रास्फीति पूर्ण समाप्त गर्छ',
      },
      {
        key: 'C',
        text: 'Raising US import duties automatically forces every Asian central bank to abolish its own currency',
        textNe: 'अमेरिकी ट्यारिफ बढ्नासाथ एसियाका सबै केन्द्रीय बैंकले आफ्नो मुद्रा खारेज गर्नुपर्छ',
      },
      {
        key: 'D',
        text: 'China+1 means doubling tariffs exclusively on Mars rather than terrestrial manufacturing hubs',
        textNe: 'China+1 भन्नाले पृथ्वीमा नभई मङ्गल ग्रहमा मात्र उद्योग सार्ने नीति हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal transmission channel: Because the **NPR is pegged to INR (`1.60`)**, if US tariffs trigger **Federal Reserve caution + INR depreciation against USD**, the **Nepali Rupee weakens vs USD automatically**, pushing up **imported fuel, machinery, foreign-tuition, and external debt-service costs** (`even while raising remittance conversion value in NPR!`).',
    explanationNe:
      'नेपाल प्रभाव कडी: **नेपाली रुपैयाँ भारुसँग स्थिर (`१.६०`)** जोडिएकाले बलियो डलरले भारु कमजोर हुँदा **नेपालमा पेट्रोलियम, मेसिनरी, वैदेशिक अध्ययन र बाह्य ऋण भुक्तानी महँगो** हुन्छ, यद्यपि **विप्रेषणको नेपाली रुपैयाँ मूल्य** बढ्दछ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'IMF World Economic Outlook & WTO Global Trade Outlook (2024–2025)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1496',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Space Policy & Sustainability',
    topicId: 'CA-SCI',
    topic: '**ESA & Multi-Partner `Zero Debris Charter` (`2030` Target)** — Combating Low Earth Orbit (`LEO`) Congestion',
    subtopicId: 'CA-SCI-28',
    subtopic: 'Kessler Syndrome Risks, `5-Year` Post-Mission De-Orbiting Rules & Mega-Constellation Tracking',
    question:
      'With **thousands of commercial broadband satellites crowding Low Earth Orbit (`LEO`)**, what strict space-sustainability commitment does the **European Space Agency (`ESA`)–led `Zero Debris Charter`** pursue by **`2030`**?',
    questionNe:
      '**लो अर्थ अर्बिट (`LEO`)** मा हजारौँ व्यावसायिक भू–उपग्रहको भीड बढ्दै जाँदा **युरोपेली अन्तरिक्ष एजेन्सी (`ESA`)** को अगुवाइमा जारी **`Zero Debris Charter`** ले सन् **२०३०** भित्र कस्तो लक्ष्य राखेको छ?',
    options: [
      {
        key: 'A',
        text: 'Signed by European states, agencies, and global space firms, it commits to **de-orbiting or moving retired satellites to safe disposal orbits within `5 years` (down from 25 years!)**, eliminating **intentional/uncontrolled debris creation by `2030`** to prevent a runaway **`Kessler Syndrome`** collision cascade protecting **weather, disaster-monitoring (`flood/GLOF`), GPS, and telecom constellations**!' ,
        textNe: 'भू–उपग्रहहरूले मिशन पूरा गरेपछि **अन्तरिक्ष कबाडी (`Space Debris`) र `Kessler Syndrome` ठोक्काइ शृङ्खला रोक्न** पुरानो २५ वर्षे सीमाको सट्टा **५ वर्षभित्र सुरक्षित रूपमा कक्षबाट हटाउने (`De-orbit`)** र सन् **२०३० सम्म शून्य कबाडी** सिर्जना गर्ने प्रतिबद्धता गरेको छ—जसले मौसम, विपद् निगरानी र दूरसञ्चार उपग्रह सुरक्षित राख्दछ',
      },
      {
        key: 'B',
        text: 'It requires all countries to explode every satellite in orbit simultaneously by 2026',
        textNe: 'सन् २०२६ भित्र अन्तरिक्षमा रहेका सबै उपग्रह विस्फोट गरी नष्ट गर्ने योजना हो',
      },
      {
        key: 'C',
        text: 'It bans Earth observation satellites from photographing Himalayan glaciers or floods',
        textNe: 'हिमाली हिमनदी र बाढीको तस्बिर खिच्ने भू–उपग्रहमाथि पूर्ण प्रतिबन्ध लगाउने सन्धि हो',
      },
      {
        key: 'D',
        text: 'It mandates abandoning satellites inside busy GPS orbits for 500 years',
        textNe: 'व्यस्त GPS कक्षमै उपग्रहहरूलाई ५०० वर्षसम्म बेवारिसे छोड्न अनिवार्य गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Compare the regulatory shift: **US `FCC` (`2022`) & `ESA Zero Debris` (`2023–2024`)** both slashed the legacy **`25-year` post-mission disposal guideline down to `5 years`** because mega-constellations (*Starlink, OneWeb, Kuiper*) multiplied orbital conjunction alerts exponentially!',
    explanationNe:
      'महत्त्वपूर्ण नीति परिवर्तन: अन्तरिक्षमा कबाडीका टुक्रा (`>३५,०००+ ट्र्याक गरिएका वस्तु`) बढेपछि पहिलेको **२५ वर्षे कक्ष निकासी नियम** घटाएर अब **`५ वर्ष`** भित्र उपग्रह निष्क्रिय गरी हटाउनुपर्ने कडा मापदण्ड अघि बढाइएको छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'European Space Agency (ESA) — Zero Debris Charter & Space Environment Report 2024',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1497',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Public Health & Vaccines',
    topicId: 'CA-SCI',
    topic: '**WHO Pandemic Agreement Deadlock (`PABS` Equity)** vs **`2024` `R21/Matrix-M` Malaria Vaccine Rollout**',
    subtopicId: 'CA-SCI-29',
    subtopic: 'Updated International Health Regulations (`IHR 2024`), Pathogen Benefit Sharing & Childhood Malaria Victory',
    question:
      'In **2024 global health diplomacy**, what split **WHO’s stalled Pandemic Treaty (`INB`) talks** even as countries achieved two concrete public-health breakthroughs (`IHR amendments` & **`R21/Matrix-M`**)?',
    questionNe:
      'सन् **२०२४** को विश्व स्वास्थ्य कूटनीतिमा **`IHR` संशोधन र नयाँ औलो खोप (`R21/Matrix-M`)** वितरणजस्ता सफलताबिच पनि **विश्व स्वास्थ्य सङ्गठन (`WHO`) को महामारी सन्धि (`Pandemic Agreement`)** वार्ता किन मुख्य विवादमा अल्झियो?',
    options: [
      {
        key: 'A',
        text: 'While **77th World Health Assembly (`May–June 2024`)** adopted binding **`IHR` amendments** (`introducing "Pandemic Emergency" alert tier!`) and African nations rolled out affordable **Oxford/Serum `R21/Matrix-M` malaria vaccines (`plus RTS,S`)**, the **Pandemic Agreement** stalled over **`PABS` (`Pathogen Access and Benefit-Sharing`)**—developing countries demanded **guaranteed `~20%` real-time vaccine/drug allocation & IP tech-transfer**, while wealthy pharma-hosting states resisted binding IP waivers!' ,
        textNe: '**७७ औँ विश्व स्वास्थ्य सभा (`२०२४`)** ले बाध्यकारी **`अन्तर्राष्ट्रिय स्वास्थ्य नियमावली (IHR)` संशोधन** पारित गर्दै अफ्रिकामा सस्तो र प्रभावकारी **`R21/Matrix-M` मलेरिया खोप** अभियान सुरु गरे पनि **महामारी सन्धि (`Pandemic Agreement`)** मा **`PABS` (`रोगाणु साझाकरण र लाभ बाँडफाँट`)** अन्तर्गत विकासोन्मुख देशलाई कम्तीमा **`२०%` खोप/औषधि सुनिश्चितता र बौद्धिक सम्पत्ति (`IP`) प्रविधि हस्तान्तरण** गर्ने विषयमा धनी र विकासशील राष्ट्रबिच मतभेद कायम रह्यो',
      },
      {
        key: 'B',
        text: 'Because malaria was completely eradicated worldwide in 1950 and no vaccines exist',
        textNe: 'सन् १९५० मै विश्वबाट औलो उन्मूलन भइसकेको र कुनै खोप नै नबनेको कारणले हो',
      },
      {
        key: 'C',
        text: 'Because WHO voted to ban all medical vaccines and shut down public hospitals globally',
        textNe: 'WHO ले विश्वभर सबै खोप र अस्पताल बन्द गर्ने निर्णय गरेकाले वार्ता भाँडियो',
      },
      {
        key: 'D',
        text: 'Because all countries disagreed solely over banning doctors from wearing surgical masks',
        textNe: 'केवल शल्यक्रियामा मास्क लगाउने कि नलगाउने भन्ने एउटै विवादले सन्धि रोकिएको हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Global health equity takeaway: Developing countries (`Group of Equity`) refused to share **real-time genomic pathogen sequences (`GISAID` speed)** during future outbreaks unless **20% (`10% donated + 10% affordable`) of countermeasures** and IP flexibilities were legally guaranteed upfront rather than repeating COVID-19 vaccine hoarding!',
    explanationNe:
      'कोभिड–१९ खोप असमानताको पाठ: भाइरसको **जीन सिक्वेन्स** तुरुन्त साझा गरेबापत महामारी आउँदा **खोप/औषधिको कम्तीमा २०% हिस्सा** र **प्रविधि हस्तान्तरण** कानुनी रूपमा सुनिश्चित हुनुपर्ने विकासशील देशहरूको साझा अडान रहेको छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'World Health Organization (WHO) — 77th WHA IHR Amendments & Malaria Rollout (2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1498',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Energy Markets',
    topicId: 'CA-ECO',
    topic: '**`OPEC+` Production Cuts** vs **Non-OPEC Supply Surge (`USA, Guyana, Brazil`) & EV Demand Softening** (`2024–2025`)',
    subtopicId: 'CA-ECO-79',
    subtopic: 'Why Middle East Tensions Failed to Sustain $100 Oil & Relief for Importers Like Nepal',
    question:
      'Throughout **2024**, despite severe geopolitical crises across the Middle East and Red Sea, why did **Brent crude oil prices** remain largely contained around **`$70–85/barrel`** rather than spiking past `$120`?',
    questionNe:
      '**सन् २०२४** मा मध्यपूर्व र लाल सागरमा गम्भीर भू–राजनीतिक तनाव हुँदाहुँदै पनि **ब्रेन्ट कच्चा तेलको मूल्य** प्रतिब्यारेल `$१२०` नाघ्नुको सट्टा प्रायः **`$७०–८५`** आसपास नै सीमित रहनुको मुख्य आर्थिक कारण के थियो?',
    options: [
      {
        key: 'A',
        text: 'Because **record non-OPEC+ output**—led by the **United States (`>13 million bpd` world’s #1 producer!), Guyana, Brazil, and Canada**—combined with **China’s sluggish property/industrial growth and rapid Electric Vehicle (`EV`) & LNG-truck adoption** (`peaking Chinese transport oil demand`), offsetting `OPEC+` voluntary supply cuts and easing **Nepal’s diesel/petrol import bill**!' ,
        textNe: 'विश्वकै शीर्ष उत्पादक **अमेरिका (`१.३ करोड+ ब्यारेल/दिन`) सहित गुयाना, ब्राजिल र क्यानडाको कीर्तिमानी गैर–ओपेक उत्पादन**, तथा **चीनको सुस्त औद्योगिक गतिविधि र विद्युतीय सवारी (`EV`) को तीव्र विस्तार** ले माग कमजोर राख्दा **`OPEC+`** को उत्पादन कटौती र युद्ध जोखिम सन्तुलित भई तेल मूल्य नियन्त्रणमा रह्यो—जसले **नेपालको पेट्रोलियम आयात बिल** समेत सहज बनायो',
      },
      {
        key: 'B',
        text: 'Because every airplane and cargo ship worldwide switched 100% to solar sails in 2024',
        textNe: 'सन् २०२४ मा विश्वका सबै हवाईजहाज र मालवाहक जहाज शतप्रतिशत सौर्य ऊर्जामा चल्न थालेकाले हो',
      },
      {
        key: 'C',
        text: 'Because OPEC+ dissolved in 2024 and distributed free gasoline to every country',
        textNe: 'OPEC+ विघटन भएर विश्वभर निःशुल्क पेट्रोल वितरण गरेकाले हो',
      },
      {
        key: 'D',
        text: 'Because Nepal Oil Corporation discovered offshore oil wells producing 20 million barrels daily',
        textNe: 'नेपाल आयल निगमले दैनिक २ करोड ब्यारेल तेल निकाल्ने समुद्री कुवा फेला पारेकाले हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Notice the structural shift in global energy (`IEA Oil 2024`): **OPEC+ (`holding ~5+ million bpd` spare capacity!)** repeatedly delayed unwinding cuts into **2025** because **EVs in China (`>50%` monthly new-car sales peaks in mid-2024!)** plus **Guyana (`ExxonMobil Stabroek boom`) & US Permian Basin** structurally weakened OPEC’s old price monopoly!',
    explanationNe:
      'विश्व ऊर्जा बदलाब (`IEA`): **चीनमा नयाँ गाडी बिक्रीमा `EV/NEV` को हिस्सा ५०% नाघ्नु** र **अमेरिका–गुयाना–ब्राजिलको तीव्र तेल उत्पादन** ले भू–राजनीतिक तनाव हुँदा पनि तेल बजारमा मन्दी/सन्तुलन कायम राख्यो!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'International Energy Agency (IEA) Oil Market Reports 2024',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1499',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Press Freedom, Democracy & Rankings',
    topicId: 'CA-POL',
    topic: '**`2024` World Press Freedom Index (`RSF`)** — Norway `#1`, Nepal Climbs to **`74th` (South Asia’s Top Rank!)**',
    subtopicId: 'CA-POL-72',
    subtopic: 'Comparing South Asian Press Rankings & AI Disinformation Pressure in the 2024 Super-Election Year',
    question:
      'In **Reporters Without Borders’ (`RSF`) `2024` World Press Freedom Index** (*covering 180 countries*), what notable standing did **Nepal** achieve relative to its **2023 rank** and **South Asian neighbors**?',
    questionNe:
      '**रिपोर्टर्स विदाउट बोर्डर्स (`RSF`)** द्वारा जारी **`२०२४` विश्व प्रेस स्वतन्त्रता सूचकाङ्क (`१८०` देश)** मा नेपालले सन् २०२३ को तुलनामा र **दक्षिण एसियाली छिमेकीहरूका तुलनामा** कस्तो स्थान हासिल गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'While **Norway ranked `#1`** (followed by Denmark & Sweden) and **Eritrea ranked last (`180th`)**, **Nepal surged `21` spots from `95th` (`2023`) to `74th` (`2024`)**—standing **highest in South Asia (`SAARC`)**, well ahead of **Maldives (`106th`), Bhutan (`147th`), Sri Lanka (`150th`), Pakistan (`152nd`), India (`159th`), Bangladesh (`165th`), and Afghanistan (`178th`)**!' ,
        textNe: 'विश्वमा **नर्वे `#१`** (अन्तिममा इरिट्रिया `१८०`) रहँदा **नेपाल सन् २०२३ को `९५ औँ` स्थानबाट `२१` स्थान सुधार गर्दै `७४ औँ` स्थानमा** उक्लियो—जुन **माल्दिभ्स (`१०६`), भुटान (`१४७`), श्रीलङ्का (`१५०`), पाकिस्तान (`१५२`), भारत (`१५९`), बङ्गलादेश (`१६५`) र अफगानिस्तान (`१७८`)** भन्दा माथि **दक्षिण एसियामै प्रथम** स्थान हो',
      },
      {
        key: 'B',
        text: 'Nepal dropped to 180th behind North Korea while India ranked #1 globally',
        textNe: 'नेपाल १८० औँ स्थानमा झर्‍यो र भारत विश्वमै प्रथम भयो',
      },
      {
        key: 'C',
        text: 'United States ranked #1 for press freedom while Norway fell to 175th',
        textNe: 'प्रेस स्वतन्त्रतामा अमेरिका प्रथम र नर्वे १७५ औँ स्थानमा झर्‍यो',
      },
      {
        key: 'D',
        text: 'Nepal was excluded from the 2024 RSF index for having no independent newspapers',
        textNe: 'स्वतन्त्र पत्रपत्रिका नभएकाले नेपाललाई २०२४ को सूचकाङ्कमा समावेश नै गरिएन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Check **Constitution Art. 19 (`Right to Communication`)**: Prohibiting prior censorship, closure, or registration cancellation of print/digital outlets gives Nepal a strong **constitutional press guarantee**—though RSF still warns against economic dependence on state ads, online defamation provisions, and **self-censorship**!',
    explanationNe:
      'संवैधानिक बल (**धारा १९ — सञ्चारको हक**): पूर्वप्रतिबन्ध (`Pre-censorship`) निषेध र पत्रपत्रिका/अनलाइन दर्ता खारेजीविरुद्ध संवैधानिक संरक्षणका कारण नेपाल दक्षिण एसियामै शीर्ष **`७४ औँ`** स्थानमा रहन सफल भयो, यद्यपि विज्ञापन निर्भरता र डिजिटल मानहानिका चुनौती कायमै छन्!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Reporters Without Borders (RSF) — 2024 World Press Freedom Index',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1500',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Climate Governance & Finance',
    topicId: 'CA-ENV',
    topic: '**UN `Loss and Damage Fund` Operationalization (`Baku COP29`)** & **Cryosphere Tipping Points**',
    subtopicId: 'CA-ENV-29',
    subtopic: 'World Bank Interim Host, Ibrahima Cheikh Diong First ED & Direct Finance Stakes for Himalayan Nepal',
    question:
      'Moving from historic agreement (`COP27/28`) toward live disbursement following **COP29 Baku (`Nov 2024`)**, what institutional setup now governs the **UN Fund for Responding to Loss and Damage (`FRLD`)**, and why does it matter urgently to **Nepal**?',
    questionNe:
      '**COP27/28** बाट **COP29 बाकु (`नोभेम्बर २०२४`)** सम्म आइपुग्दा **हानि तथा नोक्सानी कोष (`Fund for Responding to Loss and Damage`)** को संस्थागत संरचना के छ र हिमाली राष्ट्र **नेपाल** का लागि यो किन अत्यावश्यक छ?',
    options: [
      {
        key: 'A',
        text: 'Hosted on an **interim 4-year basis by the World Bank** as a Financial Intermediary Fund (`based in Manila / Philippines host country!`), led by first Executive Director **Ibrahima Cheikh Diong**, and reaching **`~$730M+` in pledges by COP29 (`targeting initial disbursements in 2025`)**—vital for climate-vulnerable mountain states like **Nepal**, which suffer non-recoverable **GLOFs (`Thame`), landslides, and heritage/crop destruction despite `~0.025%` global emissions**!' ,
        textNe: 'यस कोषको सचिवालय **फिलिपिन्स (मनिला)** मा रही अस्थायी **४ वर्षका लागि विश्व बैंकको वित्तीय मध्यस्थता** मा सञ्चालन हुँदैछ (*प्रथम कार्यकारी निर्देशक **इब्राहिमा चेख डियोङ***); COP29 सम्म **`~$७३ करोड+` प्रतिबद्धता** भई २०२५ बाट वितरण सुरु गर्ने लक्ष्य छ—जुन विश्व उत्सर्जनमा **`~०.०२५%` मात्र हिस्सा** भएर पनि **थामे हिमताल विस्फोट (`GLOF`), पहिरो र कृषि क्षति** बेहोरिरहेको **नेपाल** का लागि न्यायपूर्ण क्षतिपूर्ति आधार हो',
      },
      {
        key: 'B',
        text: 'Loss and Damage Fund disburses commercial loans at 20% interest strictly to nuclear-armed G7 countries',
        textNe: 'यस कोषले केवल G7 धनी देशहरूलाई २० प्रतिशत ब्याजमा व्यावसायिक ऋण मात्र दिन्छ',
      },
      {
        key: 'C',
        text: 'COP29 abolished the Loss and Damage Fund and transferred its assets to fossil-fuel companies',
        textNe: 'COP29 ले हानि–नोक्सानी कोष खारेज गरी सबै रकम तेल कम्पनीहरूलाई हस्तान्तरण गर्‍यो',
      },
      {
        key: 'D',
        text: 'Nepal is ineligible because Himalayas contain zero glaciers or climate hazards',
        textNe: 'नेपालमा हिमनदी वा जलवायु जोखिम नभएकाले नेपाल यस कोषका लागि अयोग्य छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Keep the **three climate-finance pillars** straight for PSC Paper III: (1) **Mitigation** (*cutting emissions*); (2) **Adaptation** (*resilience against future risk — floodwalls, resilient crops*); (3) **Loss & Damage (`FRLD`)** (*paying for unavoidable destruction AFTER adaptation limits are breached — like Thame village GLOF!*). Notice `$730M` pledged remains tiny beside the estimated **`$100B–$400B/yr`** developing-world L&D need!',
    explanationNe:
      'जलवायु वित्तका ३ स्तम्भ: **न्यूनीकरण (`Mitigation` — उत्सर्जन घटाउने)**, **अनुकूलन (`Adaptation` — जोखिम सहने क्षमता)**, र **हानि–नोक्सानी (`Loss & Damage` — थामे हिमताल विस्फोटजस्ता टार्न नसकिएको क्षतिको भरपाई)**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNFCCC COP29 Baku Decisions & Fund for Responding to Loss and Damage (FRLD)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
];

export const EXTRA_BATCH52_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-971',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Software Engineering & QA',
    topicId: 'NTC-SWE',
    topic: '**Testing Pyramid**, **Boundary Value Analysis (`BVA`)**, & **Mutation Testing (`Mutant Score`)**',
    subtopicId: 'NTC-SWE-21',
    subtopic: 'Why `Unit > Integration > E2E` Prevents Flaky Suites & How Mutation Testing Evaluates Test Quality',
    question:
      'In rigorous software quality assurance, how do **Boundary Value Analysis (`BVA`)** and **Mutation Testing** expose blind spots missed by naive **`100%` line-coverage** metrics?',
    questionNe:
      'सफ्टवेयर गुणस्तर परीक्षण (`QA`) मा साधारण **`१००%` लाइन–कभरेज (`Line Coverage`)** ले समात्न नसक्ने कमजोरीहरू **Boundary Value Analysis (`BVA`)** र **Mutation Testing** ले कसरी पत्ता लगाउँछन्?',
    options: [
      {
        key: 'A',
        text: '**`BVA`** targets off-by-one defects (`<` vs `≤`) by testing values immediately **below, on, and above** valid equivalence boundaries (`e.g., 0, 1, 100, 101` for `[1..100]`); meanwhile **Mutation Testing** injects tiny syntactic faults (**mutants**, like flipping `+` to `-` or `>` to `>=`) into source code—if the test suite still passes (**surviving mutant**), it proves assertions are weak regardless of `100%` line coverage (`Mutant Score = Killed / Total Non-Equivalent`)!' ,
        textNe: '**`BVA`** ले सीमामा हुने गल्ती (`<` बनाम `≤`) समात्न वैध सीमाको **ठीक तल, ठ्याक्कै सीमामा र ठीक माथि** (`जस्तै [१..१००] मा ०, १, १००, १०१`) परीक्षण गर्छ; उता **Mutation Testing** ले कोडमा स–साना कृत्रिम त्रुटि (**Mutants**, जस्तै `+` लाई `-` बदल्नु) हाली जाँच गर्छ—यदि परीक्षण पास भइरह्यो (**Surviving Mutant**) भने `१००%` लाइन कभरेज भए पनि टेस्ट केस कमजोर छ भन्ने प्रमाणित हुन्छ',
      },
      {
        key: 'B',
        text: 'Mutation Testing deploys random production viruses onto live billing databases',
        textNe: 'Mutation Testing ले प्रत्यक्ष बिलिङ डाटाबेसमा वास्तविक भाइरस छोड्दछ',
      },
      {
        key: 'C',
        text: 'The Testing Pyramid puts slow flaky UI End-to-End tests at 90% and eliminates all fast Unit tests',
        textNe: 'टेस्टिङ पिरामिडले ९०% ढिलो UI End-to-End परीक्षण राखी सबै Unit test हटाउन सल्लाह दिन्छ',
      },
      {
        key: 'D',
        text: '100% statement coverage mathematically guarantees zero logic bugs or edge-case failures',
        textNe: '१०० प्रतिशत स्टेटमेन्ट कभरेजले सफ्टवेयरमा कुनै तार्किक त्रुटि नभएको शतप्रतिशत ग्यारेन्टी दिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **Testing Pyramid (`Mike Cohn`)**: Fast, deterministic, isolated **Unit tests** (`base, ~70%`) → **Integration/Contract tests** (`middle, ~20%`) → slow browser/mobile **E2E tests** (`apex, ~10%`)—never invert into the *"Ice-Cream Cone"* anti-pattern! And watch **Equivalent Mutants** (`code changes that preserve semantics, e.g., loop micro-edits`), which must be excluded from the denominator.',
    explanationNe:
      'परीक्षण पिरामिड अनुपात: **आधार (`~७०%`) = तीव्र Unit Tests**, **मध्य (`~२०%`) = Integration/API Tests**, **टुप्पो (`~१०%`) = End-to-End Tests**! कहिल्यै उल्टो *“आइसक्रिम कोन”* बनाउनु हुँदैन!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Sommerville Software Engineering & Ammann/Offutt Testing Textbooks',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-972',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'DevSecOps & Supply-Chain Security',
    topicId: 'NTC-SEC',
    topic: '**`SAST` vs `DAST` vs `SCA` (`SBOM`)** & **`SLSA`** CI/CD Software Supply-Chain Integrity',
    subtopicId: 'NTC-SEC-23',
    subtopic: 'Static Source Analysis, Runtime Black-Box Probing, Open-Source Dependency CVEs & Provenance Attestation',
    question:
      'Inside an enterprise **`DevSecOps`** CI/CD pipeline (`e.g., telecom core billing services`), how do **`SAST`**, **`DAST`**, **`SCA / SBOM`**, and **`SLSA`** work together across build and runtime stages?',
    questionNe:
      'टेलिकम र उद्यम प्रणालीको **`DevSecOps` CI/CD पाइपलाइन** मा **`SAST`**, **`DAST`**, **`SCA / SBOM`**, र **`SLSA`** प्रविधिहरूले बिल्ड र रनटाइम चरणमा कसरी फरक–फरक सुरक्षा तह निर्माण गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**`SAST` (`White-Box Static`)** scans proprietary **source code / AST** pre-build for SQLi/buffer flaws; **`SCA` + `SBOM` (`CycloneDX/SPDX`)** audits **third-party open-source packages (`Log4j`-style CVEs)**; **`DAST` (`Black-Box Dynamic`)** probes a **running staging app** via HTTP/API payloads without source access; and **`SLSA` (`Supply-chain Levels for Software Artifacts`)** signs cryptographic **build provenance** preventing SolarWinds-style artifact tampering!' ,
        textNe: '**`SAST` (`ह्वाइट–बक्स स्थैतिक`)** ले बिल्डअगावै आफ्नै सोर्स कोड/AST मा कमजोरी खोज्छ; **`SCA` + `SBOM`** ले प्रयोग गरिएका **तेस्रो–पक्ष ओपन–सोर्स लाइब्रेरी (`CVE`)** को सूची र जोखिम जाँच्छ; **`DAST` (`ब्ल्याक–बक्स गतिशील`)** ले चलिरहेको एप्लिकेसनमा बाहिरबाट हमला परीक्षण (`SQLi/XSS/Auth`) गर्छ; र **`SLSA`** ले बिल्ड आउटपुटमा क्रिप्टोग्राफिक **प्रोभेनेन्स (`Provenance`)** प्रमाणित गरी आपूर्ति–शृङ्खला छेडछाड रोक्दछ',
      },
      {
        key: 'B',
        text: 'DAST reads uncompiled C++ header files offline while SAST attacks live production firewalls via DNS',
        textNe: 'DAST ले कम्पाइल नभएको कोड अफलाइन पढ्छ र SAST ले लाइभ फायरवालमा हमला गर्छ',
      },
      {
        key: 'C',
        text: 'SBOM deletes all third-party libraries automatically and replaces TLS certificates with plaintext',
        textNe: 'SBOM ले सबै लाइब्रेरी डिलिट गरी TLS प्रमाणपत्र हटाउँछ',
      },
      {
        key: 'D',
        text: 'DevSecOps delays all security scans until 3 years after production launch',
        textNe: 'DevSecOps ले सफ्टवेयर चलेको ३ वर्षपछि मात्र सुरक्षा जाँच सुरु गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Notice the complementary blind spots: **`SAST`** misses runtime misconfigurations (`open S3 buckets, missing CORS/TLS flags, auth-flow chaining`); **`DAST`** catches runtime/auth config errors but misses dead/deep internal branches; **`SCA`** catches vulnerable transitive npm/Maven dependencies (`~80%` of modern codebases!)—and **`SLSA + Sigstore/Cosign`** seals CI artifact integrity!',
    explanationNe:
      'पूरक सुरक्षा रणनीति: **`SAST`** (कोड त्रुटि), **`SCA/SBOM`** (तेस्रो–पक्ष लाइब्रेरी `CVE`), **`DAST`** (चलिरहेको सर्भर/कन्फिग कमजोरी), र **`SLSA`** (बिल्ड पाइपलाइन प्रमाणीकरण) — यी चारै मिलेर *“Shift-Left”* सुरक्षा पूरा हुन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'NIST SSDF / OWASP DevSecOps Guideline & SLSA Framework',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-973',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Specialized Database Engines',
    topicId: 'NTC-DBS',
    topic: '**Graph Databases (`Cypher` / Index-Free Adjacency)** vs **Time-Series Databases (`TSDB` Gorilla Compression)**',
    subtopicId: 'NTC-DBS-25',
    subtopic: 'Why `O(1)` Pointer-Chasing Beats Recursive SQL `JOIN`s & How `Delta-of-Delta` Compresses Telecom Metrics',
    question:
      'Why do large telecom NOCs pick a **Graph DB (`e.g., Neo4j`)** for **root-cause fiber topology tracing** and a **Time-Series DB (`e.g., Timescale / Influx / VictoriaMetrics`)** for **10-second BTS telemetry**, rather than plain relational tables alone?',
    questionNe:
      'ठूला टेलिकम नेटवर्क सञ्चालन केन्द्र (`NOC`) ले फाइबर टोपोलोजी र लिङ्क निर्भरता खोज्न **Graph DB** तथा प्रत्येक १० सेकेन्डको `BTS` टेलिमेट्री सङ्कलन गर्न **Time-Series DB (`TSDB`)** रोज्नुको इन्जिनियरिङ कारण के हो?',
    options: [
      {
        key: 'A',
        text: '**Graph DBs** store edges physically via **Index-Free Adjacency (`direct node-to-node pointers`)**, keeping **6-hop impact traversal (`O(deg)` local)** orders of magnitude faster than exponential SQL **`JOIN` scans**; meanwhile **TSDBs** partition append-only data into **time-bucketed chunks (`avoiding random B-Tree write amplification`)** and achieve **`>10×` compression** using **Delta-of-Delta timestamp coding + Gorilla `XOR` float compression**!' ,
        textNe: '**Graph DB** ले सम्बन्धलाई **Index-Free Adjacency** (*प्रत्यक्ष नोड–पोइन्टर*) बाट भण्डारण गर्ने हुँदा ५–६ तह गहिरो टोपोलोजी खोजीमा महँगो SQL **`JOIN` स्क्यान** लाग्दैन; उता **TSDB** ले समयक्रमका खण्ड (**Time-Chunk Partitioning**) बनाई **Delta-of-Delta टाइमस्ट्याम्प र Gorilla `XOR` फ्लोट कम्प्रेसन** बाट **`१० गुणा+`** ठाउँ बचाउँदै उच्च–दर राइट (`Append`) धान्छ',
      },
      {
        key: 'B',
        text: 'Graph DBs prohibit querying paths longer than 1 edge and TSDBs reject timestamps completely',
        textNe: 'Graph DB ले १ किनाराभन्दा लामो पथ खोज्न दिँदैन र TSDB ले टाइमस्ट्याम्प नै स्वीकार गर्दैन',
      },
      {
        key: 'C',
        text: 'TSDBs force full table locks and bubble-sort every metric row on disk for every incoming sensor packet',
        textNe: 'TSDB ले हरेक सेन्सर प्याकेट आउँदा पूरै टेबल लक गरी डिस्कमा बबल–सर्ट गर्दछ',
      },
      {
        key: 'D',
        text: 'Relational B+ Trees consume 100× less write bandwidth than LSM/time-partitioned append engines under random telemetry inserts',
        textNe: 'अव्यवस्थित टेलिमेट्री लेखनमा B+ Tree ले LSM/टाइम–पार्टिसनभन्दा १०० गुणा कम डिस्क I/O लिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Exact storage math: Facebook’s **Gorilla (`2015 VLDB`)** compresses periodic timestamps (`t_n − t_{n-1} ≈ constant` → **`Delta-of-Delta = 0`**, stored in just **1 bit `0`**!) and smooth floating-point gauges (`XOR` with previous value yields many leading/trailing zeros!)—shrinking `16` bytes (`8B timestamp + 8B double`) down to **`~1.37 bytes/sample` (`~12×` reduction)**!',
    explanationNe:
      'गोरिल्ला (`Gorilla`) कम्प्रेसन चमत्कार: नियमित अन्तरालको टाइमस्ट्याम्पमा **Delta-of-Delta प्रायः `०` (केवल १ बिट)** र क्रमिक तापक्रम/ब्यान्डविथको **`XOR`** मा धेरै शून्य बिट मिल्ने हुँदा `१६ बाइट` नमुना **~`१.३७ बाइट`** मा खुम्चन्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Pelkonen et al. (Facebook Gorilla TSDB, VLDB) & Robinson (Graph Databases)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-974',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Data Engineering & Lakehouse Architecture',
    topicId: 'NTC-DBS',
    topic: '**`OLTP` vs `OLAP`**, **Columnar Storage (`Apache Parquet`)**, & **Open Table Formats (`Apache Iceberg / Delta Lake`)**',
    subtopicId: 'NTC-DBS-26',
    subtopic: 'Predicate Pushdown, Vectorized Column Scanning & Snapshot-Isolated ACID Over Object Storage (`S3`)',
    question:
      'How does a modern **Data Lakehouse (`Apache Parquet` + `Apache Iceberg`)** combine cheap cloud object storage (`S3`) with traditional **Data Warehouse reliability (`ACID` + fast `OLAP` analytics)**?',
    questionNe:
      'आधुनिक **Data Lakehouse (`Apache Parquet` + `Apache Iceberg`)** ले सस्तो क्लाउड अब्जेक्ट स्टोरेज (`S3`) माथि परम्परागत डाटा वेयरहाउसको जस्तै **`ACID` र तीव्र `OLAP` विश्लेषण** कसरी सम्भव बनाउँछ?',
    options: [
      {
        key: 'A',
        text: '**`Parquet`** stores values **by column (`not row-by-row`)**, allowing **`OLAP` aggregations** (`SUM(call_duration)`) to skip irrelevant columns completely (**Column Pruning**), apply **Min/Max Row-Group statistics (`Predicate Pushdown`)**, and achieve extreme **RLE/Dictionary compression**; meanwhile **`Iceberg`** adds an **optimistic metadata manifest layer (`Snapshots`)** providing **ACID transactions, Schema Evolution, Hidden Partitioning, and Time-Travel queries** on immutable Parquet files!' ,
        textNe: '**`Parquet`** ले तथ्याङ्क **पंक्तिगत नभई स्तम्भगत (`Columnar`)** भण्डारण गर्ने हुँदा `OLAP` क्वेरीले नचाहिने स्तम्भ पूरै छोड्न (**Column Pruning**), प्रत्येक खण्डको `Min/Max` मेटाडाटा हेरी अनावश्यक फाइल नपढ्न (**Predicate Pushdown**) र **RLE/Dictionary कम्प्रेसन** गर्न मिल्छ; अनि **`Iceberg`** ले फाइलमाथि **मेटाडाटा स्न्यापसट तह** थपी **`ACID` कारोबार, स्किमा परिवर्तन र Time-Travel** सम्भव बनाउँछ',
      },
      {
        key: 'B',
        text: 'Parquet stores one giant CSV text line per petabyte requiring full-file regex parsing for single-column sums',
        textNe: 'Parquet ले सबै डाटा एउटै विशाल CSV टेक्स्ट लाइनमा राख्ने हुँदा सानो योगफलमा पनि पूरै फाइल पढ्नुपर्छ',
      },
      {
        key: 'C',
        text: 'OLTP row stores are vastly slower than Iceberg/Parquet for 100,000 single-row ATM balance updates per second',
        textNe: 'प्रतिसेकेन्ड १ लाख एक–पंक्ति ATM अपडेट (`OLTP`) का लागि रो–स्टोरभन्दा Parquet धेरै छिटो हुन्छ',
      },
      {
        key: 'D',
        text: 'Iceberg disables concurrent readers whenever any daily ETL batch writes a new snapshot',
        textNe: 'नयाँ स्न्यापसट लेखिँदा Iceberg ले सबै पाठक क्वेरीहरू पूरै अवरुद्ध गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Golden workload boundary: **Row-oriented `OLTP` (`PostgreSQL/MySQL`)** wins at point reads/writes (`SELECT/UPDATE WHERE id = 123`); **Columnar `OLAP` (`Parquet/Iceberg/ClickHouse`)** dominates wide analytical scans (`AGGREGATE 10B rows across 3 of 200 columns`), while **Z-Ordering / Hilbert Space-Filling Curves** co-locate multi-column query ranges inside fewer Parquet row groups!',
    explanationNe:
      'आधारभूत विभाजन: **`OLTP` (`Row-Store`)** = एक वा थोरै रेकर्ड छिटो पढ्ने/बदल्ने बैंकिङ कारोबार; **`OLAP` (`Columnar Lakehouse`)** = अर्बौँ रेकर्डमध्ये थोरै स्तम्भ जोड्ने/विश्लेषण गर्ने डाटा वेयरहाउस!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Kleppmann DDIA (OLTP vs OLAP) & Apache Iceberg / Parquet Specifications',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-975',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Distributed Systems & Streaming',
    topicId: 'NTC-SWE',
    topic: '**`Apache Kafka` Partitioning & `ISR` Durability (`acks=all` + `min.insync.replicas`)** vs **`Flink` Event-Time Watermarks**',
    subtopicId: 'NTC-SWE-22',
    subtopic: 'Zero-Data-Loss Broker Replication & Handling Out-of-Order CDR Events in Sliding Windows',
    question:
      'In a real-time **telecom Call Detail Record (`CDR`) streaming pipeline**, how do **`Kafka` (`acks=all` + `min.insync.replicas`)** and **`Flink` (`Event-Time Watermarks`)** prevent both **silent message loss** and **wrong billing windows under network lag**?',
    questionNe:
      'वास्तविक समयको टेलिकम **`CDR` स्ट्रिमिङ पाइपलाइन** मा सन्देश नहराउन **`Kafka` (`acks=all` + `min.insync.replicas`)** र नेटवर्क ढिलाइले ढिलो आएका घटनालाई सही समय–खण्डमा राख्न **`Flink` (`Event-Time Watermarks`)** ले कसरी काम गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'In **Kafka (`RF=3`)**, setting **`acks=all`** alongside broker/topic **`min.insync.replicas=2`** guarantees a write succeeds ONLY after the leader AND at least one **In-Sync Replica (`ISR`)** persist it—preventing data loss on leader crash (`while rejecting writes rather than dropping records if ISRs < 2!`); in **Flink**, **Event-Time Watermarks (`W(t)`)** track **source event timestamps (`NOT ingestion Processing-Time!`)** so delayed CDRs from offline towers still land in their true billing window!' ,
        textNe: '**`Kafka` (`RF=3`)** मा **`acks=all`** सँग **`min.insync.replicas=2`** राख्दा लिडर र कम्तीमा एक **`In-Sync Replica (ISR)`** मा लेखिएपछि मात्र सफलता पुष्टि हुने हुँदा लिडर क्र्यास हुँदा पनि डाटा हराउँदैन; उता **`Flink`** ले सर्भरमा आइपुगेको **Processing-Time होइन घटित वास्तविक `Event-Time` र `Watermark`** प्रयोग गरी ढिलो आएका CDR लाई पनि सही समय–विन्डोमा गणना गर्दछ',
      },
      {
        key: 'B',
        text: '`acks=0` guarantees zero data loss even if all 3 Kafka brokers catch fire before flushing',
        textNe: '`acks=0` राखेमा तीनै ब्रोकर क्र्यास भए पनि डाटा हराउँदैन',
      },
      {
        key: 'C',
        text: 'One Kafka consumer group partition can be consumed simultaneously by 10 parallel threads within the same consumer group',
        textNe: 'एउटै Consumer Group का १० वटा कन्ज्युमरले एउटै पार्टिसन एकसाथ पढ्न सक्छन्',
      },
      {
        key: 'D',
        text: 'Processing-Time triggers automatically rewrite past historical billing logs backward when cell sites reconnect',
        textNe: 'Processing-Time ले टावर अनलाइन भएपछि अघिल्लो इतिहास स्वतः सच्याउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Two critical Kafka exam rules: (1) **`acks=all` WITHOUT `min.insync.replicas >= 2` is NOT safe!** If `min.insync.replicas=1` and all followers drop out of ISR, the leader alone constitutes the whole ISR (`acknowledges immediately and loses data on crash`!); (2) Inside ONE Consumer Group, **max useful parallel consumers = number of Partitions** (*1 partition maps to at most 1 consumer per group to preserve per-key ordering!*).',
    explanationNe:
      'Kafka का दुई स्वर्ण नियम: (१) सुरक्षित स्थायित्वका लागि **`acks=all` + `min.insync.replicas=2` (जहाँ `RF=3`)** दुवै अनिवार्य चाहिन्छ; (२) एउटै Consumer Group भित्र समानान्तर गति **पार्टिसन सङ्ख्याभन्दा बढी** कन्ज्युमर थप्दा अतिरिक्त कन्ज्युमर **निष्क्रिय (`Idle`)** बस्छन्!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Apache Kafka & Apache Flink Stream Processing Architecture',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-976',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Internet Core Protocols — DNS Security',
    topicId: 'NTC-NET',
    topic: '**`DNS` Deep Internals**: **`Anycast BGP` Root Servers**, **`DNSSEC`**, **`DoH/DoT`**, & **Kaminsky Cache-Poisoning Fix**',
    subtopicId: 'NTC-NET-24',
    subtopic: 'Why Port 53 Randomization Mitigates Spoofing, How `RRSIG/DS` Stops Forgery & Why `DoH` Leaves `DNSSEC` Necessary',
    question:
      'Compare **`DNSSEC`** and **`DNS-over-HTTPS / TLS (DoH / DoT)`**, and explain how **`Source-Port Randomization`** defeated the classic **Kaminsky DNS cache-poisoning attack**:',
    questionNe:
      '**`DNSSEC`** र **`DNS-over-HTTPS / TLS (DoH / DoT)`** बीचको सुरक्षा भिन्नता के हो, तथा **`Source-Port Randomization`** ले प्रसिद्ध **Kaminsky DNS Cache-Poisoning** आक्रमणलाई कसरी निष्क्रिय बनायो?',
    options: [
      {
        key: 'A',
        text: '**`DNSSEC`** provides **cryptographic origin authentication & integrity (`RRSIG / DNSKEY / DS` chain up to Root KSK)** proving answers were NOT forged—even though queries remain plaintext (`does NOT encrypt!`); **`DoH (TCP/443)` / `DoT (TCP/853)`** encrypts the **last-mile client-to-resolver hop** (`privacy against local ISP snooping!`, NOT upstream tampering!); and **Source-Port Randomization** expands transaction entropy from `16-bit` TXID (`65,536` guesses) to **`32-bit` (`TXID + ephemeral UDP port`, `~4 billion`)**, thwarting birthday spoofing!' ,
        textNe: '**`DNSSEC`** ले रुटदेखि डोमेनसम्म **डिजिटल हस्ताक्षर (`RRSIG/DS`)** बाट उत्तर नक्कली नभएको प्रमाणित गर्छ (*तर गोपनीयता/इन्क्रिप्सन दिँदैन*); **`DoH (443)` / `DoT (853)`** ले प्रयोगकर्ता र रिजल्भरबिचको यातायात **इन्क्रिप्ट** गर्छ (*तर आधिकारिक डोमेन प्रमाणिकताका लागि `DNSSEC` नै चाहिन्छ*); अनि **Source-Port Randomization** ले १६–बिट `TXID` सँगै १६–बिट **UDP पोर्ट पनि अनियमित** बनाई **`३२–बिट` इन्ट्रोपी** बाट Kaminsky आक्रमण रोक्यो',
      },
      {
        key: 'B',
        text: 'DoH guarantees that an upstream authoritative server cannot be spoofed even without DNSSEC',
        textNe: 'DoH प्रयोग गरेमा DNSSEC बिना नै अथोरिटेटिभ सर्भरको नक्कली उत्तर शतप्रतिशत रोकिन्छ',
      },
      {
        key: 'C',
        text: 'There are strictly only 13 physical root server computers in the entire world without Anycast',
        textNe: 'संसारभरि Anycast बिना जम्मा १३ वटा मात्र भौतिक रुट सर्भर कम्प्युटर छन्',
      },
      {
        key: 'D',
        text: 'DNSSEC encrypts every DNS query payload with AES-256 so local Wi-Fi routers see zero domain names',
        textNe: 'DNSSEC ले हरेक DNS क्वेरीलाई AES-256 बाट इन्क्रिप्ट गरी Wi-Fi बाट डोमेन नाम लुकाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Two classic NTC/Networking myths busted: (1) **`13` DNS root server IP clusters (`A` through `M`)** do NOT mean 13 physical boxes—**BGP `Anycast`** replicates those 13 logical IPs across **`1,800+` physical instances worldwide** (*including Nepal’s local root-mirror nodes!*); (2) **`DNSSEC` = Authenticity (NOT Confidentiality)**, **`DoH/DoT` = Confidentiality on stub-to-resolver leg (NOT End-to-End Authenticity)**!',
    explanationNe:
      'नेटवर्किङ भ्रम निवारण: `१३` रुट सर्भर भन्नाले १३ IP नाम (`A–M`) हुन् तर **`BGP Anycast`** बाट विश्वभर **`१,८००+`** भौतिक स्थानमा चलाइन्छन्! अनि **`DNSSEC` = प्रमाणिकता**, **`DoH/DoT` = स्थानीय लिंक गोपनीयता**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 4033/4035 (DNSSEC), RFC 8484 (DoH) & RFC 5452 (Port Randomization)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-977',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Telecom Core — IMS & VoLTE',
    topicId: 'NTC-TEL',
    topic: '**`IMS / VoLTE` Architecture (`P-CSCF`, `I-CSCF`, `S-CSCF`, `HSS`)** & **Dual Bearers (`QCI 5` vs `QCI 1`)**',
    subtopicId: 'NTC-TEL-25',
    subtopic: 'SIP Registration Over Default `QCI 5` Bearer vs Dedicated GBR `QCI 1` RTP Voice Flow',
    question:
      'When a subscriber places a **`VoLTE` call over a 4G LTE network**, what roles do **`P-CSCF`**, **`I-CSCF`**, **`S-CSCF`**, **`HSS`**, and **LTE Bearers (`QCI 5` vs `QCI 1`)** play?',
    questionNe:
      '४जी LTE नेटवर्कमा **`VoLTE` कल** गर्दा **`P-CSCF`**, **`I-CSCF`**, **`S-CSCF`**, **`HSS`**, तथा **LTE बेयररहरू (`QCI 5` र `QCI 1`)** ले क्रमशः के कार्य गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**SIP signaling (`INVITE/REGISTER`)** travels over a pre-established **Default Non-GBR Bearer (`QCI 5`)** to the **`P-CSCF`** (*UE’s first IMS proxy/IPsec & compression contact*), forwarded via **`I-CSCF`** (*interrogates **`HSS` over Diameter `Cx`** to locate serving S-CSCF!*) to **`S-CSCF`** (*core session registrar/routing controller*); once `200 OK`/preconditions succeed, **PCRF/P-GW** spins up a **Dedicated GBR Bearer (`QCI 1`, `<100 ms` latency budget)** strictly for real-time **RTP voice media**!' ,
        textNe: '**`SIP` सिग्नलिङ (`INVITE/REGISTER`)** पहिले नै बनेको **Default `QCI 5` बेयरर** मार्फत मोबाइलको पहिलो सम्पर्क बिन्दु **`P-CSCF`** मा पुग्छ; **`I-CSCF`** ले **`HSS` (`Diameter Cx`)** सँग सोधी उपयुक्त **`S-CSCF`** (*मुख्य सेसन/दर्ता नियन्त्रक*) पत्ता लगाउँछ; अनि कल जोडिनुअघि **PCRF** मार्फत वास्तविक **RTP आवाज डाटा** का लागि उच्च–प्राथमिकता **`QCI 1` (`Dedicated GBR`)** बेयरर स्थापना हुन्छ',
      },
      {
        key: 'B',
        text: 'VoLTE sends raw uncompressed analog FM audio over legacy 2G circuit-switched TDMA slots rather than IMS SIP',
        textNe: 'VoLTE ले IMS SIP को सट्टा पुरानो २जी सर्किट–स्विच्ड एनालग FM बाट आवाज पठाउँछ',
      },
      {
        key: 'C',
        text: 'QCI 1 carries low-priority background torrent downloads while QCI 9 handles emergency SIP calls',
        textNe: 'QCI 1 ले पृष्ठभूमि टोरेन्ट र QCI 9 ले VoLTE आवाज बोक्दछ',
      },
      {
        key: 'D',
        text: 'HSS directly encodes MP3 packets inside eNodeB fiber transceivers without CSCF proxies',
        textNe: 'HSS ले CSCF बिना नै सिधै eNodeB मा MP3 प्याकेट बनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'High-yield VoLTE exam checklist: **Three Bearers coexist on an active VoLTE UE**: **`QCI 9/8`** (*Default Best-Effort Internet*), **`QCI 5`** (*Default `IMS` APN for SIP signaling — highest non-GBR priority!*), and **`QCI 1`** (*Dedicated GBR for AMR-WB/EVS voice RTP*), plus **`SRVCC` (`Single Radio Voice Call Continuity`)** hands active calls down to 3G/2G CS when LTE coverage drops!',
    explanationNe:
      'VoLTE बेयरर सूत्र: **`QCI 8/9`** (*इन्टरनेट डाटा*), **`QCI 5`** (*SIP सिग्नलिङ `IMS APN`*), र **`QCI 1`** (*वास्तविक आवाज `GBR`*)! अनि 4G कभरेज बाहिर जाँदा कल नकाटियोस् भनेर **`SRVCC`** मार्फत 3G/2G मा झार्ने गरिन्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 23.228 (IMS) & GSMA IR.92 VoLTE Profile',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-978',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Optical Transport Networks',
    topicId: 'NTC-TEL',
    topic: '**Optical Protection (`1+1 MSP`, `UPSR/BLSR` `<50 ms`)** vs **Control-Plane Restoration (`ASON / GMPLS`)**',
    subtopicId: 'NTC-TEL-26',
    subtopic: 'Pre-Allocated `50%` Redundant Capacity Switching vs Dynamic Mesh Rerouting Against Multi-Fiber Cuts',
    question:
      'In carrier backbone optical transport (`SDH / OTN`), how do **`1+1` Path Protection / `BLSR` (`<50 ms`)** and **`ASON / GMPLS` Dynamic Mesh Restoration** trade off **switching speed, bandwidth efficiency, and resilience against dual fiber cuts**?',
    questionNe:
      'टेलिकम ब्याकबोन अप्टिकल नेटवर्क (`SDH/OTN`) मा **`1+1` / `BLSR` संरक्षण (`<५० ms`)** र **`ASON / GMPLS` गतिशील मेस पुनर्स्थापना (`Restoration`)** बीच गति, ब्यान्डविथ दक्षता र दोहोरो फाइबर कटौती सहनशीलतामा के अन्तर छ?',
    options: [
      {
        key: 'A',
        text: '**Protection (`1+1`, `UPSR`, `BLSR`)** **pre-allocates `100%` dedicated backup bandwidth (`50%` net payload cap!)** and uses hardware **APS (`Automatic Protection Switching`)** to fail over in **`<50 ms`** (`single cut only!`); by contrast, **`ASON / GMPLS` Mesh Restoration** computes **alternative paths dynamically at failure time**, sharing spare mesh wavelengths (`much lower CapEx!`) and surviving **multiple concurrent landslide fiber cuts** at slower **`hundreds of ms to seconds`** convergence (`or Hybrid Protection + Restoration!`)' ,
        textNe: '**संरक्षण (`1+1 / BLSR`)** ले पहिले नै पूर्ण जगेडा ब्यान्डविथ **आरक्षित (`५०%` दक्षता)** राखी एकल फाइबर काटिँदा **`<५० ms`** मै स्विच गर्छ; तर **`ASON / GMPLS` मेस पुनर्स्थापना** ले काटिएका बेला मात्र खाली मेस तरङ्गदैर्घ्य खोज्ने हुँदा ब्यान्डविथ धेरै बचत हुन्छ र पहाडी पहिरोमा **दोहोरो–तेहोरो फाइबर कटौती हुँदा पनि जीवित रहन्छ** (*यद्यपि स्विच समय `सयौँ ms – सेकेन्ड` लाग्छ*)',
      },
      {
        key: 'B',
        text: '1+1 protection survives 5 simultaneous cuts along every ring span while using 0% spare capacity',
        textNe: '1+1 प्रविधिले ०% जगेडा क्षमता खर्चेर एकसाथ ५ स्थानमा फाइबर काटिँदा पनि सेवा दिन्छ',
      },
      {
        key: 'C',
        text: 'APS switching takes 45 minutes by manually splicing connectors in the dark',
        textNe: 'APS स्विचिङले ४५ मिनेटसम्म हातैले फाइबर जोडेर मात्र काम गर्छ',
      },
      {
        key: 'D',
        text: 'BLSR works strictly on unshielded copper Ethernet cables under 10 meters',
        textNe: 'BLSR प्रविधि केवल १० मिटरमुनिको तामाको इथरनेट तारमा मात्र चल्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Subtle **`1+1` vs `1:1`** protection difference: In **`1+1`**, the transmitter **continuously bridges** live traffic onto BOTH Working and Protection fibers simultaneously, and the receiver simply selects the cleaner optical signal (**`no return-channel handshake needed`!**); in **`1:1`**, the protection channel can carry **extra preemptible (`low-priority`) traffic** during normal operation and needs an **APS `K1/K2` signaling handshake** upon fault!',
    explanationNe:
      '**`1+1` vs `1:1` सूक्ष्म भेद**: **`1+1`** मा दुवै मुख्य र जगेडा फाइबरमा सधैँ एकैचोटि ट्राफिक पठाइन्छ (रिसीभरले राम्रो सिग्नल छान्छ); तर **`1:1`** मा सामान्य अवस्थामा जगेडा पथमा न्यून–प्राथमिकताको अतिरिक्त ट्राफिक चलाउन मिल्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-T G.808.1 / G.841 (Optical Protection) & RFC 3945 (GMPLS/ASON)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-979',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Fiber-to-the-Home (FTTH) Access',
    topicId: 'NTC-TEL',
    topic: '**`GPON` (`ITU-T G.984`) → `XGS-PON` (`G.9807.1`) → `25GS-PON`** Wavelength Coexistence & **`DBA` (`T-CONT`)**',
    subtopicId: 'NTC-TEL-27',
    subtopic: 'Non-Overlapping Wavelength Plans (`1490/1310` vs `1577/1270 nm`) & TDMA Upstream Collision Avoidance',
    question:
      'As an operator like **Nepal Telecom upgrades FTTH neighborhoods from `GPON` toward `XGS-PON` (`10G/10G`)**, how do both technologies **share the exact same single passive optical splitter (`ODN`)** without interfering?',
    questionNe:
      '**नेपाल टेलिकमजस्ता सेवाप्रदायकले एउटै `FTTH` निष्क्रिय अप्टिकल स्प्लिटर (`ODN`) बाट पुरानो `GPON` सँगै नयाँ `XGS-PON` (`१०G/१०G`)** एकैसाथ कसरी हस्तक्षेपबिना सञ्चालन गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Because ITU-T assigns **completely disjoint wavelength bands via a `WDM1r` coexistence filter**: **`GPON`** uses **`1490 nm` DS (`2.488G`) / `1310 nm` US (`1.244G`)**, whereas **`XGS-PON`** uses **`1577 nm` DS (`9.953G`) / `1270 nm` US (`9.953G`)**—while the `OLT` schedules each `ONU`’s upstream **TDMA transmission grant (`BWmap` over `T-CONT` `1–5` DBA classes)** to eliminate upstream laser collisions!' ,
        textNe: 'ITU-T मापदण्डले दुवै प्रविधिलाई **फरक–फरक तरङ्गदैर्घ्य (`WDM1r` फिल्टर)** छुट्याएको छ: **`GPON`** ले **`१४९० nm` (`२.५G`) / `१३१० nm` (`१.२५G`)** र **`XGS-PON`** ले **`१५७७ nm` (`१०G`) / `१२७० nm` (`१०G`)** प्रयोग गर्दछन्; साथै `OLT` ले **`DBA (T-CONT १–५)`** बाट प्रत्येक `ONU` लाई अलग **अपस्ट्रिम `TDMA` समय–स्लट (`BWmap`)** दिई लेजर ठोक्काइ रोक्दछ',
      },
      {
        key: 'B',
        text: 'All ONUs transmit upstream simultaneously at 1310 nm using random CSMA/CD collisions across splitters',
        textNe: 'सबै ONU ले एकैचोटि १३१० nm मा अनियमित CSMA/CD टकराव गर्दै पठाउँछन्',
      },
      {
        key: 'C',
        text: 'Splitters contain active diesel-powered Ethernet switches inside street poles',
        textNe: 'अप्टिकल स्प्लिटरभित्र बिजुली र डिजेलबाट चल्ने सक्रिय इथरनेट स्विच जडित हुन्छ',
      },
      {
        key: 'D',
        text: 'GPON uses 850 nm multimode LEDs over 100 km copper coaxial drops',
        textNe: 'GPON ले १०० किमि तामाको कोएक्सियल तारमा ८५० nm को LED प्रयोग गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **all 3 PON wavelength pairs** (and RF video `1550 nm`!): **`GPON`** = `1490 DS / 1310 US`; **`XGS-PON` (`Symmetric 10G`)** = `1577 DS / 1270 US`; **`25GS-PON`** = `1358 DS / 1286–1300 US` (all coexisting via WDM multiplexer on the exact same `1:32 / 1:64` passive splitters!). And **`DBA` (`Dynamic Bandwidth Allocation`)** maps voice/VoLTE to **T-CONT Type 1 (Fixed)** and burst data to **Types 3/4**!',
    explanationNe:
      'तरङ्गदैर्घ्य तालिका याद राख्नुहोस्: **`GPON`** = **`१४९० DS / १३१० US`**; **`XGS-PON`** = **`१५७७ DS / १२७० US`**; **`RF Video`** = **`१५५० nm`**! र **`T-CONT Type 1`** = फिक्स्ड ब्यान्डविथ (*भ्वाइस/VoLTE*)!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-T G.984 (GPON) & G.9807.1 (XGS-PON) Coexistence Specifications',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-980',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Wireless Backhaul & Microwave Engineering',
    topicId: 'NTC-TEL',
    topic: '**Microwave Backhaul Engineering (`E-Band 70/80 GHz`, `XPIC` Polarization Reuse & `ACM` Rain-Fade Control)**',
    subtopicId: 'NTC-TEL-28',
    subtopic: 'Doubling Spectrum Capacity With `V+H` Cross-Polarization & Dropping From `4096-QAM` to `QPSK` in Monsoon Storms',
    question:
      'In rugged Himalayan terrain where fiber cannot immediately reach every tower, how do **`XPIC`**, **Adaptive Coding & Modulation (`ACM`)**, and **`E-Band (70/80 GHz)`** optimize **point-to-point microwave backhaul**?',
    questionNe:
      'नेपालका विकट हिमाली तथा पहाडी भूगोलमा टावर जोड्न प्रयोग हुने **माइक्रोवेभ ब्याकहल लिङ्क** मा **`XPIC`**, **अनुकूली मोडुलेसन (`ACM`)**, र **`E-Band (७०/८० GHz)`** प्रविधिले क्षमता र विश्वसनीयता कसरी सन्तुलन गर्छन्?',
    options: [
      {
        key: 'A',
        text: '**`XPIC` (`Cross-Polarization Interference Cancellation`)** transmits **two independent streams (`Vertical` + `Horizontal`) on the SAME frequency channel (`2× capacity!`)** while digitally canceling cross-polar leakage; **`ACM`** dynamically steps modulation down (`e.g., 4096-QAM → 16-QAM → QPSK`) during **heavy monsoon rain fade** keeping QoS voice alive; and **`E-Band (71–76 / 81–86 GHz)`** delivers **`10–20 Gbps` fiber-like short-hop (`<2–4 km`)** capacity!' ,
        textNe: '**`XPIC`** ले **एउटै फ्रिक्वेन्सी च्यानलमा ठाडो र तेर्सो (`V+H`) दुई अलग सिग्नल पठाई** क्रस–हस्तक्षेप घटाएर क्षमता **दोब्बर** बनाउँछ; **`ACM`** ले मनसुनी वर्षा (`Rain Fade`) बढ्दा स्वतः `4096-QAM` बाट `QPSK` मा झारी जडान टुट्न दिँदैन; र **`E-Band (७०/८० GHz)`** ले छोटो दूरी (`~२–४ किमि`) मा फाइबरसरह **`१०–२० Gbps`** गति दिन्छ',
      },
      {
        key: 'B',
        text: 'E-Band 80 GHz signals easily penetrate 50 km of dense monsoon rain without attenuation',
        textNe: 'E-Band ८० GHz सिग्नल बाक्लो मनसुनी वर्षामा ५० किमिसम्म बिनाक्षय सहजै पुग्दछ',
      },
      {
        key: 'C',
        text: 'XPIC shuts off vertical antennas permanently so links carry half normal bandwidth',
        textNe: 'XPIC ले ठाडो एन्टेना बन्द गरी लिङ्क क्षमता आधा घटाउँछ',
      },
      {
        key: 'D',
        text: 'ACM freezes modulation rigidly at 4096-QAM so the entire link drops completely in light drizzle',
        textNe: 'ACM ले हल्का झरीमा पनि ४०९६-QAM स्थिर राखी लिङ्क पूर्ण विच्छेद गर्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Rain attenuation physics check: Above **`10–15 GHz`**, raindrop absorption skyrockets—so **lower bands (`6–11 GHz`)** bridge **long mountain hops (`30–60+ km`)**, **medium (`15–23 GHz`)** bridge **medium urban hops (`5–15 km`)**, and **`E-Band (70/80 GHz)`** (`multi-GHz wide channels!`) handles **short dense backhaul (`1–3 km`)**—often paired in **Multi-Band (`E-Band + 18 GHz` bonded)** so `18 GHz` rescues high-priority traffic during downpours!',
    explanationNe:
      'वर्षा क्षय (`Rain Fade`) नियम: फ्रिक्वेन्सी जति उच्च, वर्षा क्षय त्यति बढी! त्यसैले **लामो पहाडी दुरी (`३०–६० किमि`)** मा **`६–११ GHz`**, मध्यममा **`१५–२३ GHz`**, र छोटो उच्च–गतिमा **`E-Band (७०/८० GHz)`** प्रयोग हुन्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ETSI EN 302 217 Microwave Backhaul & E-Band Design Guidelines',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-981',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Wireless Information Theory — MIMO',
    topicId: 'NTC-TEL',
    topic: '**MIMO Capacity `C = log₂ det(I + (SNR/nₜ)·H·Hᴴ)`** & **Spatial Multiplexing (`Rank(H)`) vs Spatial Diversity (`STBC`)**',
    subtopicId: 'NTC-TEL-29',
    subtopic: 'Why Multipath Scattering Enables Linear Capacity Scaling `min(nₜ, nᵣ)` Unlike Flat Line-of-Sight',
    question:
      'Under **Telatar / Foschini MIMO information theory**, when does a **`4×4` MIMO (`4` transmit, `4` receive antennas)** channel achieve near-`4×` capacity scaling via **Spatial Multiplexing**, versus falling back to **Diversity (`e.g., Alamouti STBC`)**?',
    questionNe:
      '**MIMO सूचना सिद्धान्त (`C = log₂ det(I + SNR/nₜ·H·Hᴴ)`)** अनुसार **`४×४` MIMO** प्रणालीले कहिले **Spatial Multiplexing** बाट करिब `४ गुणा` क्षमता वृद्धि दिन्छ र कहिले **Spatial Diversity (`STBC`)** उपयुक्त हुन्छ?',
    options: [
      {
        key: 'A',
        text: '**Spatial Multiplexing** scales throughput linearly with **`min(nₜ, nᵣ)`** ONLY when **rich urban multipath scattering** makes the channel matrix **`H` full-rank (`independent spatial subchannels` / high `SNR`)**; conversely, at **cell edges (low `SNR`)** or **correlated Line-of-Sight (`rank ≈ 1`)**, the system shifts antennas to **Spatial Diversity (`Alamouti STBC` / beamforming)** boosting **reliability & SNR gain** rather than parallel layers!' ,
        textNe: 'सहरी **समृद्ध बहुपथ परावर्तन (`Rich Multipath`)** ले च्यानल म्याट्रिक्स **`H` पूर्ण–र्‍याङ्क (`Full-Rank`)** बनाउँदा र उच्च `SNR` हुँदा **Spatial Multiplexing** ले **`min(nₜ, nᵣ)`** अनुपातमा **रैखिक गति वृद्धि** दिन्छ; तर **कमजोर सेल–एज (`Low SNR`)** वा सह–सम्बन्धित **लाइन–अफ–साइट (`Rank=1`)** मा समानान्तर तह चल्न नसक्दा **Spatial Diversity (`Alamouti STBC`)** ले सिग्नल **विश्वसनीयता र SNR** बढाउँछ',
      },
      {
        key: 'B',
        text: 'Rich multipath always destroys MIMO rank while pure vacuum doubles spatial multiplexing layers to infinity',
        textNe: 'बहुपथ परावर्तनले MIMO र्‍याङ्क सधैँ नष्ट गर्छ र खाली अन्तरिक्षले तह असीमित बनाउँछ',
      },
      {
        key: 'C',
        text: 'Spatial Multiplexing requires only 1 receive antenna (`4×1`) to receive 4 simultaneous streams cleanly',
        textNe: '१ मात्र रिसीभ एन्टेना (`4×1`) बाट पनि ४ वटा समानान्तर स्ट्रिम डिकोड गर्न सकिन्छ',
      },
      {
        key: 'D',
        text: 'Alamouti STBC triples transmit power without obeying conservation of energy',
        textNe: 'Alamouti STBC ले ऊर्जा संरक्षण नियम उल्लङ्घन गरी तीन गुणा शक्ति सिर्जना गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Singular Value Decomposition (**SVD**) intuition: Decomposing `H = U·Σ·Vᴴ` yields `r = rank(H) ≤ min(nₜ, nᵣ)` parallel eigen-channels! Notice why a `4×1` MISO receiver (`nᵣ = 1`) has **`min(4, 1) = 1`** max spatial layer (`diversity/beamforming ONLY!`), whereas **`4×4`** in rich scatter gives **`4`** independent pipes (`4×4 MIMO` on 4G/5G smartphones)!',
    explanationNe:
      'SVD सूक्ष्म नियम: समानान्तर तह सधैँ **`rank(H) ≤ min(nₜ, nᵣ)`** मा सीमित हुन्छ—त्यसैले फोनमा **`१` एन्टेना** भए बेस स्टेसनमा १०० एन्टेना भए पनि **१ भन्दा बढी Spatial Layer** खुल्दैन; **`४×४`** मा समृद्ध मल्टीपाथ हुँदा मात्र **४ तह** खुल्छन्!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Tse & Viswanath — Fundamentals of Wireless Communication (MIMO Capacity)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-982',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Theory of Computation & Automata',
    topicId: 'NTC-ALG',
    topic: '**Chomsky Hierarchy (`DFA/NFA`, `CFG/PDA`, `Turing`)**, **Pumping Lemma**, & **Halting Undecidability**',
    subtopicId: 'NTC-ALG-17',
    subtopic: 'Why `aⁿbⁿ` Needs Stack Memory (PDA), Why `DFA ≡ NFA` & Why No Universal `Halt(P, x)` Checker Exists',
    question:
      'In **Theory of Computation (`Automata & Computability`)**, which classification across **Regular Languages, Context-Free Languages (`CFL`), and Turing Undecidability** is **100% mathematically sound**?',
    questionNe:
      '**कम्प्युटेशन सिद्धान्त (`Theory of Computation`)** अन्तर्गत **Regular Languages, Context-Free Languages (`CFG/PDA`) र Turing Undecidability** सम्बन्धी कुन कथन गणितीय रूपमा **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: '**`DFA` and `NFA` recognize the EXACT same class (`Regular Languages`)** (`via exponential 2ⁿ Subset Construction`); **`L₁ = {aⁿbⁿ | n ≥ 0}`** fails the Regular **Pumping Lemma** (*finite memory cannot count unbounded `n`!*) so it requires a **Pushdown Automaton (`PDA` stack → Context-Free)**, while **`L₂ = {aⁿbⁿcⁿ | n ≥ 0}`** is NOT even Context-Free; and **Alan Turing (`1936`)** proved via **diagonalization** that the **Halting Problem (`HALT_TM`)** is **Recursively Enumerable (`recognizable`) yet UNDECIDABLE**!' ,
        textNe: '**`DFA` र `NFA` ले ठीक एउटै भाषा वर्ग (`Regular Languages`)** पहिचान गर्छन् (`Subset Construction`); **`{aⁿbⁿ}`** सीमित स्मृतिका कारण Regular नभएको (**Pumping Lemma** ले खण्डित) हुनाले यसलाई **स्ट्याकयुक्त `PDA` (`Context-Free`)** चाहिन्छ तर **`{aⁿbⁿcⁿ}` Context-Free पनि होइन**; अनि **एलन ट्युरिङ (`१९३६`)** ले विकर्ण तर्क (**Diagonalization**) बाट **Halting Problem निर्णय–अयोग्य (`Undecidable`)** रहेको सिद्ध गरे',
      },
      {
        key: 'B',
        text: 'NFA recognizes strictly more Turing-undecidable languages than DFA because it has epsilon transitions',
        textNe: 'एप्सिलन ट्रान्जिसन भएकाले NFA ले Turing-Undecidable भाषाहरू समेत चिन्दछ',
      },
      {
        key: 'C',
        text: 'A standard regular expression without backreferences easily recognizes balanced nested parentheses of arbitrary depth',
        textNe: 'सामान्य Regular Expression ले असीमित गहिराइका सन्तुलित कोष्ठकहरू सहजै चिन्दछ',
      },
      {
        key: 'D',
        text: 'Every Context-Free Language is trivially decidable only by a single 2-state finite automaton',
        textNe: 'हरेक Context-Free भाषा जम्मा २ अवस्थाको Finite Automaton बाट हल हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Chomsky Hierarchy quick check (`strict inclusions`): **Regular (`DFA/NFA/Regex`) ⊂ Context-Free (`PDA/CFG`) ⊂ Context-Sensitive (`LBA`) ⊂ Recursively Enumerable (`Turing Machine`)**! Watch out: **Deterministic PDA (`DPDA`) ⊂ Non-deterministic PDA (`NPDA`)** IS strict (`palindromes ww^R need NPDA!`), UNLIKE `DFA ≡ NFA`!',
    explanationNe:
      'चोम्स्की श्रेणीक्रम: **Regular (`DFA ≡ NFA`) ⊂ Context-Free (`PDA`, तर `DPDA ⊂ NPDA`!) ⊂ Context-Sensitive (`LBA`) ⊂ Recursively Enumerable (`TM`)**! अनि **`HALT_TM`** चिन्न सकिने (`RE/Turing-Recognizable`) तर **`Decidable` नहुने** (`सह–RE` होइन) उत्कृष्ट उदाहरण हो!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Michael Sipser — Introduction to the Theory of Computation',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-983',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Queuing Theory & Applied Probability',
    topicId: 'NTC-ALG',
    topic: '**`M/M/1` Queuing Theory**, **`Little’s Law` (`L = λ·W`)**, & **`Bayes’ Theorem` IDS Base-Rate Paradox**',
    subtopicId: 'NTC-ALG-18',
    subtopic: 'Why Latency Explodes as Utilization `ρ → 1` (`1/(μ−λ)`) & Why `99%` Accurate IDS Still Emits False Alarms',
    question:
      'In a single-server **`M/M/1` telecom packet router** (`Poisson` arrivals `λ = 90 pkt/s`, exponential service `μ = 100 pkt/s`), what is the **mean waiting+service time `W` (`Little’s Law`)**—and why does a **`99%` accurate Intrusion Detection System (`IDS`)** produce mostly **false alarms** when true attacks occur in only **`0.1%`** of flows?',
    questionNe:
      'एउटा एकल–सर्भर **`M/M/1` राउटर** मा आगमन दर `λ = ९० pkt/s` र सेवा दर `μ = १०० pkt/s` छ भने **औसत कुल प्रणाली समय `W` (`Little’s Law`)** कति हुन्छ, अनि वास्तविक आक्रमण **`०.१%`** मात्र हुँदा **`९९%` शुद्ध `IDS`** ले पनि धेरै **झूटा अलार्म (`False Positive`)** किन दिन्छ?',
    options: [
      {
        key: 'A',
        text: 'In `M/M/1`, average packets in system **`L = ρ/(1−ρ) = 0.9 / 0.1 = 9 packets`**, so by **Little’s Law `W = L / λ = 9 / 90 = 0.10 s (`100 ms`)`** (`10×` single-packet `10 ms` service time because `ρ = 0.9`!); meanwhile by **Bayes’ Theorem**, out of `1,000` flows (`1` attack, `999` benign), `99%` TPR catches **`0.99` true attacks**, while `1%` FPR flags **`9.99` false alarms** → **True-Positive Precision `≈ 0.99 / 10.98 ≈ 9%`** (`Base-Rate Fallacy`!)' ,
        textNe: '`M/M/1` मा प्रणालीमा औसत प्याकेट **`L = ρ/(१−ρ) = ०.९/०.१ = ९`**, तसर्थ **Little’s Law `W = L/λ = ९/९० = ०.१० सेकेन्ड (`१०० ms`)** हुन्छ (`९०%` लोडमै `१०×` ढिलाइ!); उता **Bayes प्रमेय** अनुसार `१,०००` फ्लोमा `१` वास्तविक हमला र `९९९` सामान्य हुँदा `१%` गल्तीले **`~१०` झूटा अलार्म** दिँदा **सही अलार्म अनुपात जम्मा `~९%`** मात्र रहन्छ (`Base-Rate Fallacy`)',
      },
      {
        key: 'B',
        text: 'M/M/1 average delay drops to 0 ms at 99% utilization and Bayes’ theorem gives 99% precision regardless of base rate',
        textNe: '९९% लोडमा ढिलाइ ० ms मा झर्छ र आधार–दर जे भए पनि IDS शुद्धता ९९% नै रहन्छ',
      },
      {
        key: 'C',
        text: 'Little’s Law requires knowing exact packet payload sizes and fails on M/M/1 queues',
        textNe: 'Little’s Law M/M/1 कतार प्रणालीमा लागू हुँदैन',
      },
      {
        key: 'D',
        text: 'At `λ = 90, μ = 100`, average queue length equals 900,000 packets immediately',
        textNe: '`λ = ९०, μ = १००` हुँदा कतारमा तुरुन्तै ९ लाख प्याकेट जम्मा हुन्छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Every step verified cleanly! Notice `M/M/1` formulas: `ρ = λ/μ = 90/100 = 0.9`; `L = ρ / (1 − ρ) = 0.9 / 0.1 = 9`; `W = L / λ = 1 / (μ − λ) = 1 / (100 − 90) = 0.1 s = 100 ms`! And **`Little’s Law` (`L = λ · W`)** holds across **ANY** stable queueing discipline (`FIFO, LIFO, M/G/k`)! That’s why telecom links cap target utilization near `60–75%` (`headroom against non-linear latency blow-up`)!',
    explanationNe:
      'दुई अचूक सूत्र: `M/M/1` औसत समय **`W = १ / (μ − λ)`**, जुन लोड `ρ → १` पुग्दा अनन्ततर्फ दौडिन्छ (त्यसैले कोर लिङ्क **६०–७५% लोड** मा सीमित राखिन्छ!); र **`Little’s Law (L = λW)`** जुनसुकै स्थिर प्रणालीमा लागू हुन्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Kleinrock Queueing Systems & Applied Probability for Computer Science',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-984',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Multicore Architecture & Concurrency',
    topicId: 'NTC-ARC',
    topic: '**`MESI` Cache Coherence Protocol** & **Fixing Multi-Core `False Sharing` (`Cache-Line Ping-Pong`)**',
    subtopicId: 'NTC-ARC-20',
    subtopic: 'Modified/Exclusive/Shared/Invalid Transitions & `64-Byte` Cache-Line Padding (`alignas(64)`)',
    question:
      'Why can two CPU threads incrementing **two completely separate variables (`counters[0]` and `counters[1]`)** run **10× SLOWER on 2 cores than on 1 core**, and how do the **`MESI` protocol** and padding resolve it?',
    questionNe:
      'दुई अलग–अलग CPU कोरमा चल्ने थ्रेडहरूले **फरक–फरक भेरिएबल (`counters[0]` र `counters[1]`)** बढाउँदा पनि **एउटा कोरभन्दा १० गुणा ढिलो** किन चल्न सक्छ, र **`MESI` प्रोटोकल तथा प्याडिङ** ले यसलाई कसरी सुल्झाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Because `counters[0]` and `counters[1]` sit inside the **same `64-byte` L1 cache line**: every write by Core 0 transitions that line to **`Modified (M)`**, **broadcasting an invalidation (`Invalid / I`)** to Core 1’s cache under **`MESI`**, forcing continuous **cache-line ping-pong across interconnect** (**False Sharing**)! Separating thread-local counters via **thread-local accumulation or `64-byte` cache-line padding (`alignas(64)`)** eliminates cross-core invalidations!' ,
        textNe: '`counters[0]` र `counters[1]` **एउटै `६४-बाइट` L1 क्यास लाइन** भित्र पर्नाले कोर ० ले लेख्दा **`MESI`** प्रोटोकलले उक्त लाइन **`Modified (M)`** बनाई कोर १ को पूरै क्यास लाइन **`Invalid (I)`** गरिदिन्छ—यसरी लगातार क्यास लाइन यताउति सरेर गति खस्नु नै **False Sharing** हो! **`६४-बाइट` प्याडिङ (`alignas(64)`)** वा थ्रेड–लोकल योगफलबाट यो समस्या समाधान हुन्छ',
      },
      {
        key: 'B',
        text: 'Because MESI disables L1 cache permanently whenever more than 1 integer array exists in RAM',
        textNe: 'RAM मा १ भन्दा बढी एरे हुँदा MESI ले L1 क्यास सधैँका लागि बन्द गरिदिन्छ',
      },
      {
        key: 'C',
        text: 'Because CPU cache lines are 1 bit wide and never overlap adjacent array elements',
        textNe: 'CPU क्यास लाइन केवल १ बिट चौडाइको हुने हुँदा नजिकका तत्त्व कहिल्यै सँगै पर्दैनन्',
      },
      {
        key: 'D',
        text: 'Increasing lock contention via a single global mutex eliminates False Sharing faster than padding',
        textNe: 'ग्लोबल म्युटेक्स लक राख्दा प्याडिङभन्दा १०० गुणा छिटो False Sharing हल हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Know all **4 `MESI` states**: **`M` (`Modified`)** = dirty & exclusive to this cache; **`E` (`Exclusive`)** = clean & sole copy; **`S` (`Shared`)** = clean & present in ≥2 caches; **`I` (`Invalid`)** = stale/absent! Real high-throughput packet engines (`DPDK` / `Linux per-CPU stats`) allocate per-core arrays spaced by **`64 bytes` (`cache_line_size`)** specifically to banish False Sharing!',
    explanationNe:
      '**`MESI` ४ अवस्था**: **`M` (Modified — परिवर्तित/एकल)**, **`E` (Exclusive — सफा/एकल)**, **`S` (Shared — साझा/सफा)**, **`I` (Invalid — अमान्य)**! उच्च–गति नेटवर्क काउन्टरमा **`per-CPU` वा `alignas(64)`** प्रयोग गरेर False Sharing हटाइन्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Hennessy & Patterson — Computer Architecture: Quantitative Approach (Cache Coherence)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-985',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Computer Architecture — ISA Design',
    topicId: 'NTC-ARC',
    topic: '**`RISC-V / ARM` (`Load–Store`)** vs **`x86-64` (`CISC` μop-Translation)** & **`SIMD` Vectorization (`NEON / AVX`)**',
    subtopicId: 'NTC-ARC-21',
    subtopic: 'Fixed-Length Decoding Efficiency, Register Pressure & Data-Parallel Vector Lanes',
    question:
      'Compare modern **`ARM64 / RISC-V` (`RISC`)** and **`x86-64` (`CISC`)** processor architectures alongside **`SIMD` (`AVX-512 / ARM NEON / SVE`)** acceleration:',
    questionNe:
      'आधुनिक **`ARM64 / RISC-V` (`RISC`)** र **`x86-64` (`CISC`)** प्रोसेसर आर्किटेक्चर तथा **`SIMD` (`AVX / NEON`)** गतिवर्द्धनबीचको मुख्य वास्तुकलागत भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: '**`ARM64 / RISC-V`** employ **Load–Store architecture (`ALU operates strictly on registers`)** with **uniform fixed-width `32-bit` instructions** simplifying wide parallel front-end decoding and energy efficiency; modern **`x86-64`** keeps **variable-length `1–15 byte` memory-operand CISC instructions** externally while translating them internally into **RISC-like micro-ops (`μops`)** inside a power-hungry decode front-end; and **`SIMD` (`Single Instruction, Multiple Data`)** executes one arithmetic opcode across **`4–16` packed vector elements simultaneously**!' ,
        textNe: '**`ARM64 / RISC-V`** ले **Load–Store संरचना** (`केवल रजिस्टरमै ALU गणना`) र **समान `३२-बिट` निर्देशन लम्बाइ** प्रयोग गरी डिकोडिङ सरल र ऊर्जा–मितव्ययी बनाउँछन्; **`x86-64`** ले बाहिरी रूपमा **परिवर्तनशील `१–१५ बाइट` CISC निर्देशन** स्वीकारे पनि भित्र **RISC-जस्तै माइक्रो–अप (`μops`)** मा रूपान्तरण गरी चलाउँछ; अनि **`SIMD` (`AVX/NEON`)** ले **एउटै निर्देशनले एकसाथ धेरै डाटा तत्त्व (`Vector Lanes`)** प्रशोधन गर्दछ',
      },
      {
        key: 'B',
        text: 'RISC-V instructions vary randomly from 1 byte to 4,096 bytes and execute ALU math straight on disk sectors',
        textNe: 'RISC-V निर्देशन १ देखि ४,०९६ बाइटसम्मको हुन्छ र सिधै हार्डडिस्क सेक्टरमा गणित चलाउँछ',
      },
      {
        key: 'C',
        text: 'Modern Intel/AMD x86-64 CPUs refuse to use internal pipelines, caches, or micro-ops',
        textNe: 'आधुनिक x86-64 चिपमा पाइपलाइन, क्यास वा माइक्रो–अप पटक्कै हुँदैनन्',
      },
      {
        key: 'D',
        text: 'SIMD stands for Single Input Multiple Disks and only copies tape backups',
        textNe: 'SIMD भन्नाले टेप ब्याकअप कपी गर्ने Single Input Multiple Disks प्रणाली हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Check **Flynn’s Taxonomy (`4` classes)** cleanly: **`SISD`** (*classic single-core CPU*); **`SIMD`** (*CPU AVX/NEON vector lanes & GPU SIMT execution*); **`MISD`** (*rare lockstep fault-tolerant aerospace voting computers*); **`MIMD`** (*standard multi-core SMP servers & distributed clusters*)!',
    explanationNe:
      'फ्लिन वर्गीकरण (**Flynn’s Taxonomy**): **`SISD`** (एक्लै कोर), **`SIMD`** (भेक्टर/GPU समरूप डाटा गणना), **`MISD`** (दुर्लभ एरोस्पेस फोल्ट–टोलरेन्स), **`MIMD`** (बहु–कोर सर्भर तथा क्लस्टर)!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Patterson & Hennessy — Computer Organization and Design (RISC-V / ARM / x86)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-986',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Cloud Architecture & Reliability Math',
    topicId: 'NTC-CLD',
    topic: '**Cloud Infrastructure-as-Code (`Terraform` State/DAG)** & **Five-Nines `SLA` Availability Math (`Series vs Parallel`)**',
    subtopicId: 'NTC-CLD-18',
    subtopic: '`99.999% = 5.26 min/yr`, State Drift Reconciliation & Dual-Path Redundancy `1 − (1−A)²`',
    question:
      'A mission-critical telecom gateway depends on **two identical load-balanced nodes in PARALLEL** (`active-active`), each having individual availability **`A = 99%` (`0.99`)**. What is the **combined parallel availability**, and roughly how much annual downtime corresponds to **“Five Nines” (`99.999%`)**?',
    questionNe:
      'एउटा अति–संवेदनशील टेलिकम गेटवे **समानान्तर (`Active-Active Parallel`)** मा जडान गरिएका व्यक्तिगत उपलब्धता **`९९%` (`०.९९`)** भएका **दुई समान नोड** मा आधारित छ। यसको **संयुक्त उपलब्धता** कति हुन्छ, र **“पाँच नौ (`99.999%`)”** मा वार्षिक कति मिनेट सेवा अवरुद्ध हुन पाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Combined **Parallel Availability = `1 − (1 − 0.99)² = 1 − (0.01)² = 0.9999` (`99.99%` — “Four Nines”!)** (*whereas **series** chaining drops availability to `0.99 × 0.99 = 98.01%`!*); and **`99.999%` (“Five Nines”)** permits **`525,600 min/yr × 0.00001 ≈ 5.26 minutes`** total downtime per year (`meanwhile Declarative IaC tools like Terraform track real vs desired cloud resources via State graphs to prevent manual Drift`!)' ,
        textNe: '**समानान्तर संयुक्त उपलब्धता = `१ − (१ − ०.९९)² = १ − ०.०००१ = ९९.९९%` (“Four Nines”)** (*तर श्रेणी `Series` मा `०.९९ × ०.९९ = ९८.०१%` मा झर्दछ*); अनि **`99.999%` (“Five Nines”)** ले वर्षमा `५२५,६०० × ०.००००१` ≈ **`५.२६ मिनेट`** मात्र अवरोध अनुमति दिन्छ (*साथै `Terraform` जस्ता **Declarative IaC** ले वास्तविक र अपेक्षित अवस्था मिलाई म्यानुअल **Drift** रोक्दछन्*)',
      },
      {
        key: 'B',
        text: 'Parallel redundancy yields `0.99 × 0.99 = 98.01%` while Five Nines allows 52.6 days of downtime per year',
        textNe: 'समानान्तर जडानले उपलब्धता ९८.०१% मा झार्छ र पाँच नौमा वार्षिक ५२.६ दिन बन्द हुन पाउँछ',
      },
      {
        key: 'C',
        text: 'Five Nines equals 8.76 hours of permissible annual downtime (`99.9%`)',
        textNe: 'पाँच नौ (`99.999%`) भन्नाले वार्षिक ८.७६ घण्टा अवरोध हो',
      },
      {
        key: 'D',
        text: 'Terraform State files cannot construct dependency DAGs and delete production databases on every read',
        textNe: 'Terraform स्टेट फाइलले निर्भरता DAG बनाउन सक्दैन र हरेक रिडमा डाटाबेस डिलिट गर्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Quick **Nines Cheatsheet (`365 days = 525,600 min`)**: **`99%`** = `3.65 days/yr`; **`99.9%` (“Three Nines”)** = `8.76 hours/yr`; **`99.99%` (“Four Nines”)** = `52.56 min/yr`; **`99.999%` (“Five Nines” — carrier-grade telecom!)** = **`5.26 min/yr`**! Note also **IaC Drift**: occurs when ops engineers click changes in Cloud Console outside Terraform GitOps!',
    explanationNe:
      '**Nines तालिका (`३६५ दिन`)**: **`९९%`** = `३.६५ दिन/वर्ष`; **`९९.९%`** = `८.७६ घण्टा`; **`९९.९९%`** = `५२.५६ मिनेट`; **`९९.९९९%` (टेलिकम स्तर)** = **`५.२६ मिनेट/वर्ष`**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Site Reliability Engineering (Google SRE) & Terraform Architecture Docs',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-987',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Identity & Web Security',
    topicId: 'NTC-SEC',
    topic: '**`OAuth 2.1` + `OIDC` (`ID Token`)** & Why **`PKCE` (`S256`)** Replaces Legacy Implicit Grants',
    subtopicId: 'NTC-SEC-24',
    subtopic: 'Authorization (`Access Token`) vs Authentication (`OIDC ID Token JWT`) & Preventing Auth-Code Interception',
    question:
      'In modern enterprise SSO (`e.g., Nagarik App / Telecom Self-Care`), how do **`OAuth 2.1`**, **`OpenID Connect (OIDC)`**, and **`PKCE`** fix security flaws of legacy **`OAuth 2.0 Implicit Flow`**?',
    questionNe:
      'आधुनिक सिङ्गल साइन–अन (`SSO`) मा **`OAuth 2.1`**, **`OpenID Connect (OIDC)`**, र **`PKCE`** ले पुरानो **`OAuth 2.0 Implicit Flow`** का सुरक्षा कमजोरीहरू कसरी समाधान गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**`OAuth 2.0/2.1`** handles **delegated API Authorization (`Access Token`)** whereas **`OIDC`** layers **User Authentication (`signed JWT ID Token` with `sub/iss/aud/exp`)** atop it; **`OAuth 2.1`** **removes the dangerous Implicit Flow** (*which leaked access tokens directly inside browser URL `#fragment` logs/XSS!*) and mandates **Authorization Code Flow + `PKCE`**—where the client creates a secret **`code_verifier`**, sends its SHA-256 **`code_challenge`**, and must prove possession at the back-channel token exchange so **intercepted auth codes are useless**!' ,
        textNe: '**`OAuth`** ले **API अधिकार (`Access Token`)** दिन्छ भने **`OIDC`** ले माथि **प्रयोगकर्ता प्रमाणीकरण (`हस्ताक्षरित JWT ID Token`)** थप्दछ; **`OAuth 2.1`** ले ब्राउजर URL `#fragment` बाट टोकन चुहिने खतरनाक **Implicit Flow हटाई `Authorization Code + PKCE`** अनिवार्य बनाएको छ—जहाँ क्लाइन्टले सुरुमा पठाएको SHA-256 **`code_challenge`** टोकन साट्दा गोप्य **`code_verifier`** सँग मेल खानैपर्ने हुँदा चोरिएको `auth code` काम नलाग्ने हुन्छ',
      },
      {
        key: 'B',
        text: 'OAuth 2.1 embeds plain user passwords directly inside public JavaScript query strings',
        textNe: 'OAuth 2.1 ले प्रयोगकर्ताको पासवर्ड सिधै पब्लिक JavaScript URL मा राख्दछ',
      },
      {
        key: 'C',
        text: 'OIDC forbids HTTPS and prohibits verifying JWT signatures or audience (`aud`) claims',
        textNe: 'OIDC ले HTTPS रोकी JWT हस्ताक्षर र `aud` जाँच गर्न निषेध गर्दछ',
      },
      {
        key: 'D',
        text: 'PKCE turns all confidential backend servers into unencrypted FTP directories',
        textNe: 'PKCE ले गोप्य ब्याकएन्ड सर्भरलाई बिनाइन्क्रिप्सन FTP फोल्डरमा बदल्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Interview-grade security clarity: **NEVER use OAuth `Access Token` alone to prove login identity** (*“Confused Deputy” attack if an app validates an access token issued to another client!*); always validate **`OIDC ID Token`** (`signature + iss + aud + nonce + exp`)! And **`PKCE` (`RFC 7636`)** protects **ALL** clients (`mobile apps, SPAs, and confidential backends alike`) against code-interception & CSRF!',
    explanationNe:
      'मुख्य भेद: **पहिचान प्रमाणीकरण (`Authentication`) = `OIDC ID Token`** (`iss, aud, exp, signature` जाँच्नैपर्ने!); **अनुमति (`Authorization`) = `OAuth Access Token`**! अनि **`PKCE (S256)`** ले मोबाइल वा SPA क्लाइन्टमा `secret` स्टोर नगरी नै `Authorization Code` चोरी रोक्दछ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IETF OAuth 2.1 Draft, RFC 7636 (PKCE) & OpenID Connect Core 1.0',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-988',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Privacy-Enhancing Cryptography',
    topicId: 'NTC-SEC',
    topic: '**Zero-Knowledge Proofs (`ZKP / zk-SNARKs`)** vs **Fully Homomorphic Encryption (`FHE`)**',
    subtopicId: 'NTC-SEC-25',
    subtopic: 'Completeness, Soundness, Zero-Knowledge vs Arbitrary Computation on Encrypted Ciphertexts',
    question:
      'Distinguish **Zero-Knowledge Proofs (`ZKPs`)** from **Fully Homomorphic Encryption (`FHE`)** in modern privacy-preserving systems:',
    questionNe:
      'आधुनिक गोपनीयता–संरक्षण क्रिप्टोग्राफीमा **Zero-Knowledge Proof (`ZKP`)** र **Fully Homomorphic Encryption (`FHE`)** बीचको मुख्य कार्यात्मक भेद के हो?',
    options: [
      {
        key: 'A',
        text: 'A **`ZKP`** enables a Prover to convince a Verifier that a statement is **true** (*e.g., “my age ≥ 18” or “this transaction is valid”*) **without revealing ANY underlying secret witness**—satisfying **Completeness, Soundness, and Zero-Knowledge** (`succinct in zk-SNARKs!`); by contrast, **`FHE` (`Craig Gentry 2009`)** enables an untrusted cloud server to perform **arbitrary additions AND multiplications directly on encrypted ciphertexts** (`Enc(a) ⊕ Enc(b) = Enc(a+b)`) **without ever holding the decryption key**!' ,
        textNe: '**`ZKP`** ले कुनै गोप्य जानकारी (**Witness**) नखुलाई नै प्रमाणकलाई कुनै कथन **सत्य हो** भनी विश्वस्त पार्छ (*जस्तै जन्ममिति नदेखाई उमेर १८+ प्रमाणित गर्नु*)—जसमा **Completeness, Soundness र Zero-Knowledge** तीन गुण हुन्छन्; तर **`FHE`** ले अविश्वसनीय क्लाउड सर्भरलाई गोप्य **Decryption Key बिना नै इन्क्रिप्टेड डाटा (`Ciphertext`) मै सिधै जोड र गुणन गणना** गर्न सक्षम बनाउँछ',
      },
      {
        key: 'B',
        text: 'FHE requires uploading the private decryption key in plaintext to every public cloud GPU before computing',
        textNe: 'FHE मा गणना गर्नुअघि गोप्य डिक्रिप्सन साँचो पब्लिक क्लाउडमा सादा अक्षरमा अपलोड गर्नुपर्छ',
      },
      {
        key: 'C',
        text: 'Zero-Knowledge Proofs transmit the user’s entire citizenship number and password in clear JSON headers',
        textNe: 'ZKP ले प्रयोगकर्ताको पूरा नागरिकता नम्बर र पासवर्ड सादा JSON हेडरमा पठाउँछ',
      },
      {
        key: 'D',
        text: 'Both ZKP and FHE rely strictly on ROT13 Caesar shifts rather than lattice or elliptic-curve math',
        textNe: 'ZKP र FHE दुवै सिजर सिफ्ट (`ROT13`) मा मात्र आधारित छन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Also compare **Partially / Somewhat Homomorphic** vs **Fully (`FHE`)**: Classical **RSA** (`multiplicative`) or **Paillier** (`additive`) handle ONLY one operation cleanly (**PHE**); **`FHE`** handles **unlimited depth of BOTH `+` and `×`** via lattice noise-refreshing **bootstrapping** (`heavy compute overhead, accelerating rapidly via ASICs/GPUs!`).',
    explanationNe:
      'गोपनीयता श्रेणी: **`RSA / Paillier` = आंशिक (`एकल गणितीय कार्य मात्र`)**; **`FHE` = पूर्ण (`असीमित + र ×`, ल्याटिस बुटस्ट्र्यापिङ)**; र **`zk-SNARK` = संक्षिप्त गैर–अन्तर्क्रियात्मक शून्य–ज्ञान प्रमाण**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Goldwasser/Micali/Rackoff (ZKP) & Craig Gentry (FHE) Cryptographic Foundations',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-989',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Data-Center Networking & Load Balancing',
    topicId: 'NTC-NET',
    topic: '**`L4 DSR` (`Direct Server Return` + `Maglev` Consistent Hashing)** vs **`L7` Proxy Balancing (`Envoy / gRPC`)**',
    subtopicId: 'NTC-NET-25',
    subtopic: 'Bypassing LB Egress Bottlenecks With Loopback VIPs vs HTTP/2 Stream-Level Multiplexed Routing',
    question:
      'Why do hyperscale cloud edge architectures pair **`L4` (`Maglev` Consistent Hashing + `DSR`)** in front of **`L7` Reverse Proxies (`Envoy / Nginx`)** rather than running `L7` termination alone at the outer network border?',
    questionNe:
      'ठूला क्लाउड प्रणालीमा बाहिरी किनारामा सीधै `L7` मात्र नराखी पहिले **`L4` (`Maglev` Consistent Hashing + `DSR`)** अनि भित्र **`L7` प्रोक्सी (`Envoy`)** राख्नुको मुख्य इन्जिनियरिङ कारण के हो?',
    options: [
      {
        key: 'A',
        text: '**`L4 DSR` (`Direct Server Return`)** inspects **packets (`5-tuple`) at wire-speed** without terminating TCP/TLS—rewriting only destination **MAC** (`never IP!`) to a backend sharing the same **VIP on loopback**—so **huge egress video/file responses bypass the L4 balancer straight to clients (`>10×` bandwidth scaling!)** while **`Maglev`** minimizes flow resets when backends scale; behind it, **`L7 Envoy`** terminates TLS and load-balances **individual HTTP/2 or `gRPC` RPCs (`not pinned TCP connections!`)**!' ,
        textNe: '**`L4 DSR`** ले TCP/TLS नखोली तार–गतिमा प्याकेट (`५-टपल`) फरवार्ड गर्छ—जहाँ ब्याकएन्डको **लुपब्याकमा उही `VIP`** रहने हुँदा विशाल प्रतिक्रिया ट्राफिक (भिडियो/फाइल) **`L4` लोड ब्यालेन्सर छलेर सिधै क्लाइन्टमा फर्किन्छ (`>१०×` निकास क्षमता!)** र **`Maglev` कन्सिस्टेन्ट ह्यास** ले ब्याकएन्ड थपिँदा/घट्दा जडान टुट्न दिँदैन; त्यसपछि भित्र **`L7 Envoy`** ले **HTTP/2 र `gRPC` का प्रति–अनुरोध स्तरमा** स्मार्ट वितरण गर्दछ',
      },
      {
        key: 'B',
        text: 'DSR doubles L4 egress traffic through the load balancer by forcing every packet through 5 proxy hops twice',
        textNe: 'DSR ले हरेक फर्किने प्याकेटलाई लोड ब्यालेन्सरबाट दोब्बर घुमाएर पठाउँछ',
      },
      {
        key: 'C',
        text: 'L4 load balancers pin individual gRPC streams by inspecting decrypted JSON cookies without TLS keys',
        textNe: 'L4 लोड ब्यालेन्सरले TLS साँचोबिना नै इन्क्रिप्टेड JSON कुकी पढेर राउटिङ गर्छ',
      },
      {
        key: 'D',
        text: 'Maglev consistent hashing reshuffles 100% of active TCP connections whenever 1 node reboots',
        textNe: 'एउटा सर्भर रिबुट हुँदा Maglev ले १०० प्रतिशत सक्रिय TCP जडान भत्काइदिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **why `gRPC` / `HTTP/2` NEEDS `L7` balancing** inside microservices: An `L4` balancer only balances **long-lived TCP connections**—if one HTTP/2 connection carries `10,000` multiplexed RPCs from a busy client, `L4` pins ALL `10,000` RPCs onto ONE unlucky pod! **`L7 Envoy`** sees inside the HTTP/2 frames and sprays individual RPCs evenly across healthy pods!',
    explanationNe:
      'माइक्रोसर्भिस गहिरो तथ्य: **`gRPC / HTTP/2`** मा एउटै दीर्घकालीन TCP जडानभित्र हजारौँ अनुरोध पठाइने हुँदा **`L4` ले लोड बाँड्न सक्दैन** (सबै अनुरोध एउटै पोडमा थुप्रिन्छन्); त्यसैले भित्री तहमा **`L7 Envoy`** आवश्यक पर्छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Google Maglev (NSDI) & Cloud Native Load Balancing Architecture',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-990',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Embedded Systems & Low-Power SoC',
    topicId: 'NTC-ARC',
    topic: '**Nyquist Sampling (`f_s ≥ 2·f_max`)**, **`PWM` Duty Cycle**, & **Dynamic CMOS Power (`P = α·C·V²·f`)**',
    subtopicId: 'NTC-ARC-22',
    subtopic: 'Why Dropping Voltage `V` Cuts Energy Quadratically (`DVFS`) & How Undersampling Causes Aliasing',
    question:
      'In embedded telecom/IoT hardware engineering, what happens if an ADC samples a **`6 kHz` voiceband signal at `8 kHz`**, and why does **Dynamic Voltage & Frequency Scaling (`DVFS`)** slash dynamic CMOS power **`P = α · C · V² · f`** dramatically?',
    questionNe:
      'एम्बेडेड टेलिकम/`IoT` हार्डवेयरमा **`६ kHz`** सिग्नललाई **`८ kHz`** मा स्याम्पल गर्दा के त्रुटि उत्पन्न हुन्छ, र **`DVFS`** ले **`P = α · C · V² · f`** सूत्रअनुसार गतिशील विद्युत् खपत किन नाटकीय रूपमा घटाउँछ?',
    options: [
      {
        key: 'A',
        text: 'Because `f_s = 8 kHz < 2 × 6 kHz = 12 kHz` violates the **Nyquist–Shannon theorem**, the `6 kHz` tone folds back (**Aliasing**) into the baseband as a spurious **`|8 − 6| = 2 kHz` phantom frequency** (unremovable without an analog **anti-aliasing LPF** before the ADC!); meanwhile, dynamic CMOS power scales **linearly with frequency `f` yet QUADRATICALLY with Voltage `V²`**, so halving both `V` and `f` via **`DVFS` slashes dynamic power by `8×` (`(1/2)² × (1/2) = 1/8`)**!' ,
        textNe: '`८ kHz < २ × ६ kHz` भएकाले **Nyquist नियम** उल्लङ्घन भई **`६ kHz`** को सिग्नल बेस–ब्यान्डमा **`|८ − ६| = २ kHz` को नक्कली आवृत्ति (`Aliasing`)** बनेर मिसिन्छ (जसलाई ADC अघि नै **Analog Anti-Aliasing LPF** ले रोक्नुपर्छ); अनि CMOS शक्ति **भोल्टेजको वर्ग (`V²`)** सँग समानुपातिक हुने हुँदा **`DVFS`** द्वारा भोल्टेज र आवृत्ति दुवै आधा घटाउँदा शक्ति खपत **`८ गुणा` (`१/८`)** घट्दछ',
      },
      {
        key: 'B',
        text: 'Aliasing disappears effortlessly after digital quantization using a post-ADC software loop without anti-aliasing filters',
        textNe: 'ADC पछाडि सफ्टवेयर लुप चलाएर एन्टि–एलायसिङ फिल्टरबिनै Aliasing शतप्रतिशत मेटाउन सकिन्छ',
      },
      {
        key: 'C',
        text: 'Dynamic CMOS power increases inversely with voltage (`1 / V⁴`) when frequency rises',
        textNe: 'भोल्टेज बढाउँदा गतिशील CMOS शक्ति `१ / V⁴` दरले घट्दछ',
      },
      {
        key: 'D',
        text: 'A 25% PWM duty cycle outputs 100% DC rail voltage regardless of switching waveform',
        textNe: '२५% ड्युटी साइकलको PWM ले जहिले पनि १००% DC भोल्टेज निकाल्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **two foundational numbers**: (1) **PSTN narrowband voice** filters at `300–3,400 Hz` (`f_max ≈ 4 kHz`) so **`8 kHz` sampling (`8,000 × 8 bits = 64 kbps PCM G.711`)** cleanly satisfies Nyquist (`2 × 4 = 8 kHz` with guard band!); (2) **CMOS power check**: `P_dyn = α · C · V² · f` (`α` = activity factor, `C` = switched capacitance)—halving **`V`** alone cuts dynamic power by **`4×` (`75%` drop!)**, and halving both **`V` and `f`** cuts instantaneous power by **`8×`**!',
    explanationNe:
      'दुई टेलिकम–हार्डवेयर सूत्र: (१) **`PSTN` आवाज (`३००–३,४०० Hz`)** का लागि **`८ kHz`** स्याम्पलिङ → `८,००० × ८ बिट = ६४ kbps PCM (G.711)`; (२) **`P = α · C · V² · f`** मा भोल्टेज आधा = **`४ गुणा कम शक्ति`**, अनि भोल्टेज र फ्रिक्वेन्सी दुवै आधा = **`८ गुणा कम शक्ति`**!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Oppenheim Signals & Systems / Weste & Harris CMOS VLSI Design',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
];
