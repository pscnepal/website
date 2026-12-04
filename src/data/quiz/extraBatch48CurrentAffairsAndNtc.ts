import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH48_CURRENT_AFFAIRS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-CA-1408',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'National Development Planning',
    topicId: 'CA-ECO',
    topic: 'Nepal’s 16th Periodic Plan (FY 2081/82–2085/86 BS) — Vision & Quantitative Targets',
    subtopicId: 'CA-ECO-60',
    subtopic: 'Good Governance, Social Justice, Prosperity Motto & Macroeconomic Indicators',
    question:
      'Approved by the National Development Council for **FY 2081/82–2085/86 BS**, what are the official vision motto and core end-of-plan quantitative targets of **Nepal’s 16th Periodic Plan**?',
    questionNe:
      'राष्ट्रिय विकास परिषद्‌बाट स्वीकृत नेपालको **सोह्रौँ योजना (आ.व. २०८१/८२–२०८५/८६)** को मूल सोच (आदर्श वाक्य) र मुख्य परिमाणात्मक लक्ष्यहरूबारे कुन विकल्प **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Motto of immediate privatization of all public schools; targeting 18% annual GDP growth and USD 9,000 per capita income by 2086 BS',
        textNe: 'सबै सामुदायिक विद्यालय निजीकरण गर्ने र १८% आर्थिक वृद्धि तथा ९,००० डलर प्रतिव्यक्ति आय पुर्‍याउने लक्ष्य',
      },
      {
        key: 'B',
        text: 'Anchored on the vision **“Good Governance, Social Justice, and Prosperity”** (*सुशासन, सामाजिक न्याय र समृद्धि*), targeting **7.3% GDP growth** in the final year, **USD 2,413 per capita GNI**, reduction of absolute poverty from **20.27% to 12%**, life expectancy **73 years**, and **85% literacy rate**',
        textNe: '**“सुशासन, सामाजिक न्याय र समृद्धि”** को सोचसहित योजनाको अन्तिम वर्ष **७.३% आर्थिक वृद्धि**, प्रतिव्यक्ति कुल राष्ट्रिय आय **२,४१३ अमेरिकी डलर**, निरपेक्ष गरिबी **२०.२७% बाट १२% मा झार्ने**, औसत आयु **७३ वर्ष** र साक्षरता दर **८५%** पुर्‍याउने लक्ष्य',
      },
      {
        key: 'C',
        text: 'Covering only 3 fiscal years (`2081–2084 BS`) with a goal of raising poverty to 30%',
        textNe: 'केवल ३ वर्षे अवधिको योजना भई गरिबी ३०% पुर्‍याउने लक्ष्य',
      },
      {
        key: 'D',
        text: 'Replacing the National Planning Commission completely with municipal planning committees',
        textNe: 'राष्ट्रिय योजना आयोग खारेज गरी नगरपालिका समिति मात्र राख्ने व्यवस्था',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Contrast the 15th vs **16th Plan (`2081/82–2085/86 BS`)**: the 15th Plan carried *"Prosperous Nepal, Happy Nepali"*, whereas the **16th Plan** focuses on **structural transformation (`संरचनात्मक रूपान्तरण`)** across **12 transformation strategies** under **Good Governance, Social Justice, and Prosperity**, targeting **12% poverty** and **2,413 USD per capita GNI** by `2085/86 BS`.',
    explanationNe:
      'पन्ध्रौँ योजनाको *“समृद्ध नेपाल, सुखी नेपाली”* पछि **सोह्रौँ योजना (२०८१/८२–२०८५/८६)** ले **“सुशासन, सामाजिक न्याय र समृद्धि”** को सोचसहित **१२ रूपान्तरणकारी रणनीति**, **७.३% आर्थिक वृद्धि**, **२,४१३ डलर प्रतिव्यक्ति आय** र **१२% गरिबी** को लक्ष्य राखेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Planning Commission (NPC) — 16th Plan Document (2081/82–2085/86)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1409',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'E-Governance & Digital Policy',
    topicId: 'CA-TEC',
    topic: 'Nepal’s E-Governance Blueprint & Electronic Governance Commission Initiatives',
    subtopicId: 'CA-TEC-41',
    subtopic: 'Data Exchange Layer (`X-Road` Style Interoperability), National Data Center & Digital Public Infrastructure',
    question:
      'To end siloed government databases and eliminate repeated physical document submissions by citizens, what core architectural pillar does Nepal’s **E-Governance Commission (`विद्युतीय सुशासन आयोग`)** prioritize in its **E-Governance Blueprint**?',
    questionNe:
      'सरकारी निकायहरूबीच छरिएका तथ्याङ्क प्रणालीलाई एकीकृत गरी नागरिकले एउटै कागजात पटक–पटक बुझाउनुपर्ने बाध्यता अन्त्य गर्न **विद्युतीय सुशासन आयोग** ले प्राथमिकता दिएको मुख्य प्राविधिक आधारस्तम्भ कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Mandating that every district office maintain purely paper-only ledgers disconnected from the internet',
        textNe: 'प्रत्येक जिल्ला कार्यालयमा इन्टरनेटबिना केवल कागजी रजिस्टर मात्र अनिवार्य गर्ने नीति',
      },
      {
        key: 'B',
        text: 'Replacing the National ID (`राष्ट्रिय परिचयपत्र`) with handwritten municipal passbooks',
        textNe: 'राष्ट्रिय परिचयपत्र खारेज गरी हस्तलिखित पासबुक लागू गर्ने योजना',
      },
      {
        key: 'C',
        text: 'Establishing a secure **National Data Exchange Platform (`Interoperability Layer`)** connecting **National ID (`NID`), Nagarik App, Land/Tax/Civil Registration APIs** under the **“Once-Only” data principle** alongside **Nepal Cyber Security Center (`नेपाल साइबर सुरक्षा केन्द्र`)**',
        textNe: '**“एक पटक मात्र विवरण दिने (`Once-Only`)”** सिद्धान्तअन्तर्गत **राष्ट्रिय परिचयपत्र (`NID`), नागरिक एप, मालपोत/कर/पञ्जीकरण प्रणालीहरू** लाई सुरक्षित रूपमा जोड्ने **राष्ट्रिय डेटा एक्सचेन्ज प्लेटफर्म (`अन्तरआबद्धता तह`)** र **नेपाल साइबर सुरक्षा केन्द्र** को सुदृढीकरण',
      },
      {
        key: 'D',
        text: 'Storing all federal civil registry records solely on private foreign social media servers',
        textNe: 'सबै सङ्घीय पञ्जीकरण अभिलेख विदेशी सामाजिक सञ्जाल सर्भरमा राख्ने व्यवस्था',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Think of Estonia’s `X-Road` model: Nepal’s **E-Governance Blueprint** promotes **API-based Data Exchange** across Ministries/DOs (*NID, Passport, Driving License, PAN, Civil Registry*), **Cloud-first GIDC**, and institutional cyber defense via the **National Cyber Security Center** established in `2080/81 BS`.',
    explanationNe:
      'एस्टोनियाको *X-Road* मोडलजस्तै सरकारी प्रणालीहरूबीच **अन्तरआबद्धता (`Interoperability`)** कायम गरी **Once-Only** सेवा दिन **राष्ट्रिय डेटा एक्सचेन्ज प्लेटफर्म** र **नेपाल साइबर सुरक्षा केन्द्र** मुख्य आधारस्तम्भ हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'E-Governance Commission Nepal — E-Governance Blueprint & MoCIT Updates',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1410',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Science, Technology & Innovation',
    topicId: 'CA-TEC',
    topic: 'Nepal’s National AI Concept Paper & Policy Draft (MoCIT, 2081 BS)',
    subtopicId: 'CA-TEC-42',
    subtopic: 'Sovereign Nepali Language Datasets, Ethical AI Governance & Talent Readiness',
    question:
      'In **2081 BS**, Nepal’s **Ministry of Communication and Information Technology (`MoCIT`)** unveiled the country’s first **Artificial Intelligence (AI) Concept Paper** (*and subsequent draft National AI Policy*). What are its primary strategic emphases?',
    questionNe:
      'वि.सं. **२०८१** मा नेपालको **सञ्चार तथा सूचना प्रविधि मन्त्रालय** ले सार्वजनिक गरेको पहिलो **कृत्रिम बौद्धिकता (AI) सम्बन्धी अवधारणापत्र (तथा राष्ट्रिय AI नीति मस्यौदा)** का प्रमुख रणनीतिक जोडहरू कुन विकल्पमा छन्?',
    options: [
      {
        key: 'A',
        text: 'Building **AI readiness, sovereign Nepali & local-language digital corpora, ethical/responsible AI regulatory guardrails, R&D hubs** in universities, and deploying AI across **agriculture, health, education, disaster warning, and public service delivery**',
        textNe: '**AI पूर्वाधार तथा दक्ष जनशक्ति विकास, नेपाली तथा स्थानीय भाषाका डिजिटल भाषिक कोष (`Corpora`) निर्माण**, **नैतिक तथा जिम्मेवार AI नियमन**, विश्वविद्यालयमा अनुसन्धान केन्द्र र **कृषि, स्वास्थ्य, शिक्षा, विपद् पूर्वसूचना तथा सार्वजनिक सेवा** मा AI उपयोग',
      },
      {
        key: 'B',
        text: 'Total criminal ban on machine learning algorithms across all Nepali banks and universities',
        textNe: 'नेपाली बैंक र विश्वविद्यालयहरूमा मसिन लर्निङ प्रयोगमा पूर्ण फौजदारी प्रतिबन्ध',
      },
      {
        key: 'C',
        text: 'Mandating that Nepal manufacture 5-nanometer EUV lithography fabs within six months',
        textNe: 'छ महिनाभित्र ५–नानोमिटर सेमिकन्डक्टर कारखाना स्थापना गर्ने बाध्यकारी लक्ष्य',
      },
      {
        key: 'D',
        text: 'Replacing the Supreme Court judiciary entirely with autonomous Generative AI judges by 2082 BS',
        textNe: '२०८२ भित्र सर्वोच्च अदालतका सबै न्यायाधीश हटाएर AI न्यायाधीश राख्ने नीति',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'The **AI Concept Paper (Shrawan 2081 BS)** bridges Nepal’s digital divide by focusing on **data governance**, **low-resource Nepali/ethnic language NLP**, **cyber-ethics/privacy safeguards**, and **sectoral AI adoption** alongside the **IT Decade (`2081–2091 BS`)** goal.',
    explanationNe:
      '२०८१ साउनको **AI अवधारणापत्र** ले **नेपाली भाषामा आधारित डेटा कोष**, **नैतिक र सुरक्षित नियमन**, तथा **कृषि, स्वास्थ्य, शिक्षा र विपद् व्यवस्थापन** मा AI प्रविधि प्रवर्द्धनमा जोड दिएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Communication & IT Nepal — AI Concept Paper (2081 BS)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1411',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Infrastructure & Foreign Aid',
    topicId: 'CA-INF',
    topic: 'MCC Nepal Compact — Entry Into Force, 400 kV Transmission & Road Components',
    subtopicId: 'CA-INF-43',
    subtopic: '5-Year Implementation Clock (`EIF` Bhadra 2080) & Ratmate–Butwal–Gorakhpur Link',
    question:
      'Following **Entry Into Force (`EIF`)** in **Bhadra 2080 BS (August 30, 2023)**, which infrastructure scope and financial terms govern the **Millennium Challenge Corporation (MCC) – Nepal Compact** implemented by **MCA-Nepal**?',
    questionNe:
      '**२०८० भदौ १३ (३० अगस्ट २०२३)** मा कार्यान्वयनमा प्रवेश (**Entry Into Force**) गरेको **MCC–नेपाल कम्प्याक्ट (`MCA-Nepal`)** अन्तर्गतका मुख्य पूर्वाधार र वित्तीय सर्तबारे कुन तथ्य सही छ?',
    options: [
      {
        key: 'A',
        text: 'A 40-year commercial loan at 9% interest exclusively for purchasing metro trains in Pokhara',
        textNe: 'पोखरामा मेट्रो रेल खरिदका लागि ९% ब्याजदरमा ४० वर्षे वाणिज्य ऋण सम्झौता',
      },
      {
        key: 'B',
        text: 'Construction of 1,500 km of high-speed rail across Mustang with zero electricity projects',
        textNe: 'विद्युत् परियोजनाबिना मुस्ताङमा १,५०० किमि द्रुत रेलमार्ग निर्माण मात्र',
      },
      {
        key: 'C',
        text: 'Grant funding cancelled in 2023 and converted into military base leasing',
        textNe: 'सन् २०२३ मा अनुदान रद्द भई सैन्य आधार शिविर लिजमा रूपान्तरण भएको',
      },
      {
        key: 'D',
        text: 'A **grant** (*USD 500M US MCC grant + USD 197M Nepal contribution, recently supplemented by additional US funding*) with a strict **5-year completion window**, building **~315 km of 400 kV transmission lines** (*Lapsiphedi–Ratmate–New Hetauda–New Damauli–New Butwal to India border*) and upgrading **strategic road stretches** (*East–West Highway `Dhankhola–Lamahi` & Mugling–Narayangadh/road maintenance tech*)',
        textNe: '**५ वर्षे समयसीमा** भित्र पूरा गर्नुपर्ने **अनुदान** (*अमेरिकी MCC को ५०० मिलियन डलर + नेपालको १९७ मिलियन डलर तथा थप अमेरिकी अनुदान*) परियोजनाअन्तर्गत **करिब ३१५ किमि ४०० केभी प्रसारण लाइन** (*लप्सीफेदी–रातमाटे–नयाँ हेटौँडा–नयाँ दमौली–नयाँ बुटवल हुँदै भारतीय सीमासम्म*) र **सडक मर्मत/स्तरोन्नति** (*धानखोला–लमही खण्ड*) समावेश छन्',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Key PSC distinctions: MCC is a **non-repayable Grant** (*not a loan*), ratified with a **12-point Interpretative Declaration** by Parliament (`Falgun 2078 BS`), featuring a **5-year clock** from `EIF` (**August 30, 2023 → August 2028**), with key **400 kV substations** at **Ratmate, New Damauli, and New Butwal**.',
    explanationNe:
      'MCC ऋण नभई **अनुदान** हो (२०७८ फागुन १५ मा **१२ बुँदे व्याख्यात्मक घोषणा** सहित संसद्‌बाट अनुमोदित); **३० अगस्ट २०२३** बाट **५ वर्षे समयसीमा** लागू भएको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'MCA-Nepal / Ministry of Finance — MCC Compact Implementation Brief',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1412',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Hydropower & Energy Financing',
    topicId: 'CA-INF',
    topic: 'Upper Arun (1,063 MW) & Dudhkoshi (635 MW) Storage/Peaking Hydropower Pipelines',
    subtopicId: 'CA-INF-44',
    subtopic: 'Blended Multilateral Financing (`World Bank / ADB`) & Nepal’s Winter Storage Imperative',
    question:
      'Why do **Upper Arun (`1,063 MW`, Sankhuwasabha)** and **Dudhkoshi (`635 MW`, Khotang/Okhaldhunga)** stand out in Nepal’s current energy financing pipeline compared to small private run-of-river plants?',
    questionNe:
      'निजी क्षेत्रका साना नदी प्रवाही (RoR) आयोजनाको तुलनामा **माथिल्लो अरुण (`१,०६३ मेगावाट`)** र **दूधकोसी (`६३५ मेगावाट`)** जलविद्युत् आयोजना नेपालको वर्तमान ऊर्जा विकास प्राथमिकतामा किन विशिष्ट मानिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Both projects are coal-fired thermal power stations built inside Kathmandu Valley',
        textNe: 'दुवै आयोजना काठमाडौँ उपत्यकाभित्र निर्माण हुने कोइलामा आधारित तापीय विद्युत् गृह हुन्',
      },
      {
        key: 'B',
        text: 'They are **transformational peaking/storage-type flagship projects** structured under **blended domestic-and-multilateral financing** (*World Bank-led consortium for Upper Arun; ADB-led consortium for Dudhkoshi*) specifically designed to supply **high-value winter dry-season & peaking power**',
        textNe: 'यी **हिउँदको सुख्खायाम र पिक आवरमा विद्युत् आपूर्ति सुनिश्चित गर्ने** ठूला **अर्ध–जलाशय/जलाशययुक्त रूपान्तरणकारी आयोजना** हुन् जसमा क्रमशः **विश्व बैंक नेतृत्वको सहलगानी (माथिल्लो अरुण)** र **एसियाली विकास बैंक नेतृत्वको सहलगानी (दूधकोसी)** मोडेल अघि बढाइएको छ',
      },
      {
        key: 'C',
        text: 'Both are 10 MW wind farms jointly funded solely by local cooperatives',
        textNe: 'दुवै स्थानीय सहकारीले मात्र बनाएका १० मेगावाटका वायु ऊर्जा आयोजना हुन्',
      },
      {
        key: 'D',
        text: 'Electricity generated from Upper Arun is strictly unusable inside Nepal’s national grid',
        textNe: 'माथिल्लो अरुणबाट उत्पादित विद्युत् नेपालको राष्ट्रिय प्रसारण ग्रिडमा जोड्न मिल्दैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Nepal faces a seasonal **monsoon surplus vs winter deficit**. **Upper Arun (`1,063 MW`, peaking RoR)** led by NEA subsidiary with **World Bank** support and **Dudhkoshi (`635 MW`, storage)** with **ADB/AIIB/EIB** financing bridge this winter supply gap alongside **Budhigandaki (`1,200 MW`)**.',
    explanationNe:
      'नेपालको बर्खायाममा बिजुली बढी र हिउँदमा अपुग हुने असन्तुलन हटाउन **माथिल्लो अरुण (१,०६३ MW — विश्व बैंक)** र **दूधकोसी जलाशय (६३५ MW — ADB)** रणनीतिक महत्त्वका आयोजना हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Electricity Authority (NEA) — Annual Report & Hydropower Pipeline',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1413',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Demography & Social Indicators',
    topicId: 'CA-SOC',
    topic: 'Nepal Demographic & Health Survey (NDHS 2022) & Maternal Mortality Study (2078 Census)',
    subtopicId: 'CA-SOC-35',
    subtopic: 'Replacement Fertility (`TFR 2.1`), Maternal Mortality (`151/100k`) & Under-5 Mortality (`33`)',
    question:
      'What landmark **human-capital and public-health milestones** did Nepal record in the **National Demographic and Health Survey (NDHS 2022)** and the **2078 Census Maternal Mortality Study**?',
    questionNe:
      '**नेपाल जनसाङ्ख्यिक तथा स्वास्थ्य सर्वेक्षण (NDHS 2022)** र **जनगणना २०७८ को मातृ मृत्युदर अध्ययन** अनुसार नेपालले हासिल गरेका प्रमुख जनस्वास्थ्य सूचकाङ्क कुन विकल्पमा **सही** छन्?',
    options: [
      {
        key: 'A',
        text: 'Total Fertility Rate climbed above 5.8 children per woman while under-5 mortality doubled to 190',
        textNe: 'कुल प्रजनन दर ५.८ नाघेको र पाँच वर्षमुनिको बाल मृत्युदर १९० पुगेको छ',
      },
      {
        key: 'B',
        text: 'Institutional births fell below 12% across all seven provinces',
        textNe: 'स्वास्थ्य संस्थामा सुत्केरी हुने दर सातै प्रदेशमा १२% भन्दा तल झरेको छ',
      },
      {
        key: 'C',
        text: '**Total Fertility Rate (TFR) reached the replacement level of `2.1` children per woman**; **Under-5 Mortality fell to `33` per 1,000 live births** (*IMR = `28`*); **Stunting declined to `25%`**; **Institutional delivery jumped to `79%`**; and the Census Maternal Mortality Study reported **MMR at `151` per 100,000 live births** (*still above SDG 2030 target `70`*)',
        textNe: '**कुल प्रजनन दर (TFR) प्रतिस्थापन तह (`२.१` सन्तान प्रतिमहिला)** मा झरेको; **पाँच वर्षमुनिको मृत्युदर प्रतिहजार जीवित जन्ममा `३३`** (*शिशु मृत्युदर `२८`*); **पुड्कोपना (`Stunting`) `२५%`**, **स्वास्थ्य संस्थामा प्रसूति `७९%`** र मातृ मृत्युदर (**MMR**) प्रतिलाख जीवित जन्ममा **`१५१`** (*SDG २०३० लक्ष्य `७०`*) रहेको छ',
      },
      {
        key: 'D',
        text: 'Nepal already achieved a zero maternal mortality ratio of 0 per 100,000 across every district',
        textNe: 'नेपालका सबै जिल्लामा मातृ मृत्युदर शून्य (०) पुगिसकेको छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield PSC health statistics: **TFR = `2.1`** (*1.9 urban, 2.4 rural*), **Under-5 MR = `33`**, **IMR = `28`**, **Neonatal MR = `21`**, **Stunting = `25%`**, **Institutional delivery = `79%`**, and **MMR = `151`** (highest in Lumbini `207`, lowest in Bagmati `98`).',
    explanationNe:
      'स्मरणयोग्य स्वास्थ्य सूचक: **प्रजनन दर (TFR) = २.१**, **५ वर्षमुनि मृत्युदर = ३३**, **शिशु मृत्युदर = २८**, **नवजात = २१**, **पुड्कोपना = २५%**, र **मातृ मृत्युदर = १५१** (लक्ष्य: सन् २०३० सम्म `७०`)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ministry of Health & Population — NDHS 2022 & NSO Maternal Mortality Report',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1414',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Foreign Policy & Bilateral Relations',
    topicId: 'CA-INT',
    topic: 'Nepal–China Belt and Road Initiative (BRI) Cooperation Framework (Dec 2024)',
    subtopicId: 'CA-INT-52',
    subtopic: 'Beijing Framework Agreement, 10 Priority Connectivity Projects & Grant/Aid Modality',
    question:
      'During Prime Minister KP Sharma Oli’s official visit to Beijing in **Mangsir 2081 BS (December 2024)**, Nepal and China signed the **Framework for Belt and Road Cooperation**. Which key feature characterizes this framework?',
    questionNe:
      '**२०८१ मङ्सिर (डिसेम्बर २०२४)** मा प्रधानमन्त्री केपी शर्मा ओलीको चीन भ्रमणका क्रममा हस्ताक्षरित **नेपाल–चीन बेल्ट एण्ड रोड (BRI) सहकार्य फ्रेमवर्क** को मुख्य विशेषता कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Replaced Nepal’s 2017 BRI MoU with a bilateral framework listing **priority cross-border connectivity projects** (*such as Tokha–Chhahare tunnel, Kerung–Kathmandu rail feasibility, Kimathanka–Khandbari road, Hilsa–Simikot road, Madan Bhandari University & Amargadhi City Hall*) while replacing earlier "financing" wording with **aid/grant-aligned technical and financial cooperation principles**',
        textNe: 'सन् २०१७ को BRI समझदारीलाई कार्यान्वयन तहमा लैजाँदै **सीमापार कनेक्टिभिटी र पूर्वाधारका प्राथमिकतायुक्त परियोजना** (*टोखा–छहरे सुरुङ, केरुङ–काठमाडौँ रेल सम्भाव्यता, किमाथाङ्का–खाँदबारी, हिल्सा–सिमकोट आदि*) समावेश गरी व्यावसायिक ऋणको सट्टा **अनुदान/सहायतामुखी (Aid/Grant) सहकार्य सिद्धान्त** मा जोड दिइएको छ',
      },
      {
        key: 'B',
        text: 'Forced Nepal to withdraw from SAARC, BIMSTEC, and the United Nations immediately',
        textNe: 'नेपाललाई सार्क, बिमस्टेक र संयुक्त राष्ट्रसङ्घबाट तत्काल बाहिरिन बाध्य पारियो',
      },
      {
        key: 'C',
        text: 'Handed over Tribhuvan International Airport ownership unconditionally for 200 years',
        textNe: 'त्रिभुवन अन्तर्राष्ट्रिय विमानस्थलको स्वामित्व २०० वर्षका लागि हस्तान्तरण गरियो',
      },
      {
        key: 'D',
        text: 'Suspended all diplomatic relations between Kathmandu and Beijing until 2035',
        textNe: 'सन् २०३५ सम्म काठमाडौँ र बेइजिङबीच सम्पूर्ण कूटनीतिक सम्बन्ध स्थगित गरियो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Nepal originally joined BRI via the **May 2017 MoU**. Because Nepal’s public debt surged post-2015/COVID, domestic consensus favored **grants and concessional/aid financing** over expensive commercial debt—leading to the **December 4, 2024 BRI Cooperation Framework** naming 10 flagship projects.',
    explanationNe:
      'नेपालले **सन् २०१७ मे** मा BRI समझदारी गरेको थियो; सार्वजनिक ऋण चापका कारण **२०२४ डिसेम्बर ४** को फ्रेमवर्कमा अनुदान तथा सहायतामुखी सहकार्यमार्फत **१० प्रमुख परियोजना** अघि बढाउने सहमति भयो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Ministry of Foreign Affairs (MoFA) Nepal — Joint Statement & BRI Framework (Dec 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1415',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Financial Integrity & AML/CFT',
    topicId: 'CA-ECO',
    topic: 'FATF / APG Mutual Evaluation & Nepal’s AML/CFT Compliance Action Plan',
    subtopicId: 'CA-ECO-61',
    subtopic: 'Beneficial Ownership Transparency, FIU-Nepal `goAML`, Cooperative & Real Estate Risks',
    question:
      'Following the **Asia/Pacific Group on Money Laundering (APG) Mutual Evaluation Report (2023)** and **FATF ICRG** scrutiny, which weaknesses and compliance obligations remain most critical to protect Nepal from the **FATF Grey List**?',
    questionNe:
      '**एसिया/प्रशान्त समूह (APG) को पारस्परिक मूल्याङ्कन (२०२३)** र **FATF** को निगरानीपछि नेपाललाई **खैरो सूची (Grey List)** बाट जोगाउन कुन क्षेत्रहरूको प्रभावकारी कार्यान्वयन सबैभन्दा निर्णायक मानिन्छ?',
    options: [
      {
        key: 'A',
        text: 'Abolishing the Financial Information Unit (`FIU-Nepal`) and banning all commercial banking',
        textNe: 'वित्तीय जानकारी एकाइ (`FIU-Nepal`) खारेज गरी सबै वाणिज्य बैंक बन्द गर्नु',
      },
      {
        key: 'B',
        text: 'Printing higher-denomination bearer cash notes with zero identity checks',
        textNe: 'पहिचानबिना नै ठूला दरका वाहक नोट छपाइ गर्नु',
      },
      {
        key: 'C',
        text: 'Exempting casinos, cooperatives, and cross-border hundi channels from all reporting laws',
        textNe: 'क्यासिनो, सहकारी र हुण्डी कारोबारलाई सबै कानुनी प्रतिवेदनबाट छुट दिनु',
      },
      {
        key: 'D',
        text: 'Moving beyond paper legislation to **effective investigation, prosecution & asset confiscation** of money laundering/corruption, **beneficial ownership verification**, and strict AML/CFT supervision across **large cooperatives, real estate, precious metals/gems, casinos, and cross-border hundi networks**',
        textNe: 'कानुन निर्माणमा मात्र सीमित नरही सम्पत्ति शुद्धीकरण/भ्रष्टाचारको **प्रभावकारी अनुसन्धान, अभियोजन र कसुरजन्य सम्पत्ति जफत**, **वास्तविक धनी (`Beneficial Ownership`) अभिलेखीकरण**, तथा **सहकारी, घरजग्गा, बहुमूल्य धातु, क्यासिनो र हुण्डी** क्षेत्रमा कडा सुपरिवेक्षण कार्यान्वयन गर्नु',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Nepal amended **19 AML/CFT-related Acts** (*passed Chaitra 2080 BS*) to fix **Technical Compliance**, but FATF ICRG evaluates **Effectiveness (`Immediate Outcomes`)**—especially actual ML convictions, asset recovery, and supervision of non-bank DNFBPs and cooperatives.',
    explanationNe:
      'नेपालले **१९ ऐन संशोधन (२०८० चैत)** मार्फत प्राविधिक सुधार गरे पनि FATF ले **प्रभावकारिता (`Effectiveness`)**—विशेषतः अभियोजन, सम्पत्ति जफत र सहकारी/DNFBP नियमन—मा कडाइका साथ मूल्याङ्कन गर्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'FIU-Nepal / APG Mutual Evaluation Report & FATF ICRG Updates',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1416',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Sports & Youth',
    topicId: 'CA-SPT',
    topic: 'Inaugural Nepal Premier League (NPL) 2024 — Champion, Runner-Up & Format',
    subtopicId: 'CA-SPT-21',
    subtopic: 'CAN Flagship 8-Team T20 Franchise League at TU Cricket Ground (Mangsir–Poush 2081 BS)',
    question:
      'Organized by the **Cricket Association of Nepal (CAN)** at the **Tribhuvan University International Cricket Ground, Kirtipur** in **Mangsir–Poush 2081 BS**, which teams contested the final and won the inaugural **Nepal Premier League (NPL 2024)**?',
    questionNe:
      'नेपाल क्रिकेट सङ्घ (**CAN**) द्वारा **२०८१ मङ्सिर–पुस** मा कीर्तिपुरस्थित त्रिवि क्रिकेट मैदानमा आयोजित प्रथम **नेपाल प्रिमियर लिग (NPL 2024)** को फाइनल तथा विजेतासम्बन्धी कुन तथ्य सही छ?',
    options: [
      {
        key: 'A',
        text: 'Biratnagar Kings defeated Lumbini Lions in a 5-day Test match held in Janakpur',
        textNe: 'जनकपुरमा भएको ५ दिने टेस्ट खेलमा विराटनगर किंग्सले लुम्बिनी लायन्सलाई हरायो',
      },
      {
        key: 'B',
        text: '**Janakpur Bolts** (*captained by Aasif Sheikh/Anil Sah leadership squad*) defeated **Sudurpaschim Royals** (*captained by Dipendra Singh Airee*) by **5 wickets** in the final among **8 city-based franchises**, claiming the **NPR 1.10 crore** winner’s purse',
        textNe: '**८ फ्रेन्चाइज टोली** सहभागी प्रतियोगिताको फाइनलमा **जनकपुर बोल्ट्स** ले **सुदूरपश्चिम रोयल्स** लाई **५ विकेटले** पराजित गरी **रु. १ करोड १० लाख** पुरस्कारसहित प्रथम NPL उपाधि जित्यो',
      },
      {
        key: 'C',
        text: 'Kathmandu Gurkhas lifted the trophy after beating Pokhara Avengers on super-over boundary count',
        textNe: 'काठमाडौँ गोर्खाजले सुपर ओभरमा पोखरा एभेन्जर्सलाई हराउँदै उपाधि जित्यो',
      },
      {
        key: 'D',
        text: 'Only 4 teams participated and no overseas players were permitted in the league',
        textNe: 'केवल ४ टोली मात्र सहभागी थिए र विदेशी खेलाडीलाई अनुमति थिएन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'The **8 NPL franchises** (*2024 inaugural edition, Nov 30 – Dec 21, 2024*): **Janakpur Bolts** (Champion), **Sudurpaschim Royals** (Runner-up — Dipendra Singh Airee *Player of the Tournament*), **Karnali Yaks**, **Chitwan Rhinos**, **Kathmandu Gurkhas**, **Biratnagar Kings**, **Pokhara Avengers**, and **Lumbini Lions**.',
    explanationNe:
      'प्रथम **NPL 2024** मा **जनकपुर बोल्ट्स** विजेता, **सुदूरपश्चिम रोयल्स** उपविजेता (*दीपेन्द्रसिंह ऐरी सर्वोत्कृष्ट खेलाडी*) र **ललित राजवंशी** सर्वाधिक विकेट लिने बलर बनेका थिए।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Cricket Association of Nepal (CAN) — NPL 2024 Official Tournament Summary',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1417',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Sports & Regional Championships',
    topicId: 'CA-SPT',
    topic: 'SAFF Women’s Championship 2024 (Kathmandu) & Nepal’s International Football Record',
    subtopicId: 'CA-SPT-22',
    subtopic: 'Dasharath Stadium Final (`2–1` Bangladesh over Nepal) & Sabitra Bhandari Milestone',
    question:
      'Held at **Dasharath Stadium, Kathmandu** in **Kartik 2081 BS (October 2024)**, what was the outcome of the **7th SAFF Women’s Championship** final and Nepal’s campaign?',
    questionNe:
      '**२०८१ कात्तिक (अक्टोबर २०२४)** मा काठमाडौँको दशरथ रङ्गशालामा सम्पन्न **सातौँ साफ महिला च्याम्पियनसिप फुटबल** को नतिजा र नेपालको प्रदर्शनबारे कुन विवरण सही छ?',
    options: [
      {
        key: 'A',
        text: 'India defeated Pakistan 5–0 in the final while Nepal failed to clear the group stage',
        textNe: 'फाइनलमा भारतले पाकिस्तानलाई ५–० ले हरायो र नेपाल समूह चरणबाटै बाहिरियो',
      },
      {
        key: 'B',
        text: 'Nepal won its first-ever SAFF Women’s trophy by defeating Maldives 4–0 in the final',
        textNe: 'नेपालले फाइनलमा माल्दिभ्सलाई ४–० ले हराउँदै पहिलो पटक उपाधि जित्यो',
      },
      {
        key: 'C',
        text: '**Bangladesh retained the SAFF Women’s title** defeating host **Nepal `2–1`** in front of a sold-out crowd (*Nepal had famously knocked out five-time champion India in a dramatic penalty shootout semifinal*, ending Nepal as **6-time runner-up**)',
        textNe: 'नेपालले सेमिफाइनलमा पाँचपटकको विजेता भारतलाई पेनाल्टी सुटआउटमा हराए पनि **फाइनलमा बङ्गलादेशसँग `२–१` ले पराजित** भई **छैटौँ पटक उपविजेता** बन्यो र **बङ्गलादेशले उपाधि रक्षा** गर्‍यो',
      },
      {
        key: 'D',
        text: 'The tournament was cancelled halfway due to snow at Dasharath Stadium',
        textNe: 'दशरथ रङ्गशालामा हिउँ परेका कारण प्रतियोगिता बीचमै रद्द गरियो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Nepal remains the perennial **6-time runner-up** across the 7 editions (*2010, 2012, 2014, 2019, 2022, 2024*), while **Bangladesh** won back-to-back titles in `2022` and `2024` (both finals against Nepal in Kathmandu). **Amisha Karki** scored Nepal’s equalizer before Rituporna Chakma’s late winner.',
    explanationNe:
      '७ संस्करणमध्ये भारतले ५ र **बङ्गलादेशले २ (२०२२ र २०२४)** पटक उपाधि जितेका छन् भने नेपाल **६ पटक उपविजेता** भएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'SAFF / ANFA — 7th SAFF Women’s Championship 2024 Records',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1418',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Space Science & Innovation',
    topicId: 'CA-TEC',
    topic: 'Nepal’s Small Satellite & CubeSat Milestones — NepaliSat-1, SanoSat-1 & Munal',
    subtopicId: 'CA-TEC-43',
    subtopic: 'NAST BIRDS-3, Orion Space PocketQube & Antarikchya Pratisthan Nepal Student CubeSat',
    question:
      'Which sequence accurately traces **Nepal’s national nanosatellite / CubeSat development milestones** from its orbital debut onward?',
    questionNe:
      'नेपालको अन्तरिक्ष प्रविधि र **नानो–स्याटेलाइट / क्युबस्याट विकास यात्रा** का प्रमुख कोसेढुङ्गाहरू कुन विकल्पमा सही क्रममा दिइएका छन्?',
    options: [
      {
        key: 'A',
        text: 'Nepal launched a crewed lunar landing spacecraft from Pokhara in 2015 BS',
        textNe: 'नेपालले वि.सं. २०१५ मा पोखराबाट मानवसहितको चन्द्रयान प्रक्षेपण गरेको थियो',
      },
      {
        key: 'B',
        text: 'SanoSat-1 was a 5-ton geostationary weather satellite launched before 1990',
        textNe: 'सानोस्याट–१ सन् १९९० अघि नै प्रक्षेपित ५ टनको भू–स्थिर उपग्रह थियो',
      },
      {
        key: 'C',
        text: 'Nepal operates zero registered satellites and is barred by ITU from space exploration',
        textNe: 'नेपालले हालसम्म कुनै उपग्रह बनाएको छैन र ITU ले प्रतिबन्ध लगाएको छ',
      },
      {
        key: 'D',
        text: '**`NepaliSat-1`** (*2076 BS / April 2019, NAST–Kyutech BIRDS-3 1U CubeSat*) became **Nepal’s first satellite in space**; followed by **`SanoSat-1`** (*2078 BS / Jan 2022, private Orion Space PocketQube*), and **`Munal`** (*Nepal’s first domestically student-assembled CubeSat led by Antarikchya Pratisthan Nepal & NAST with NSIL/ISRO launch partnership*)',
        textNe: 'नास्ट–क्युटेक सहकार्यको **`नेपालीस्याट–१` (२०७६ वैशाख / अप्रिल २०१९)** नेपालको **पहिलो उपग्रह** बन्यो; त्यसपछि ओरायन स्पेसको **`सानोस्याट–१` (२०७८ पुस / २०२२)** पकेट–क्युब प्रक्षेपण भयो र अन्तरिक्ष प्रतिष्ठान नेपाल/नास्टको पहलमा विद्यार्थी–निर्मित **`मुनाल` क्युबस्याट** अघि बढाइयो',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'High-yield factual precision: **`NepaliSat-1`** (built by Abhas Maskey & Hariram Shrestha under Kyutech BIRDS-3) launched **Baisakh 5, 2076 BS (April 18, 2019)** aboard Cygnus NG-11 and deployed from ISS on **Asar 2, 2076 BS**; **`SanoSat-1`** (`5p PocketQube`, led by Rakesh Chandra Prajapati) launched on SpaceX Falcon 9 (`Jan 2022`).',
    explanationNe:
      '**नेपालीस्याट–१** (`२०७६ वैशाख ५` प्रक्षेपण, `असार २` मा कक्षमा प्रवेश) प्रथम नेपाली उपग्रह हो; **सानोस्याट–१** पहिलो निजी/पकेट–क्युब र **मुनाल** स्वदेशमै माध्यमिक विद्यार्थी संलग्न क्युबस्याट हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Academy of Science and Technology (NAST) — Space Technology Milestones',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1419',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Banking & Digital Payments',
    topicId: 'CA-ECO',
    topic: 'National Payment Switch (NPS) & Retail Payment Interoperability in Nepal',
    subtopicId: 'CA-ECO-62',
    subtopic: 'NCHL `NEPALPAY QR`, Retail Payment Switch (`RPS`) & Real-Time Gross Settlement (`RTGS`)',
    question:
      'Led by **Nepal Rastra Bank (NRB)** and operated by **Nepal Clearing House Ltd. (NCHL)**, how does Nepal’s **National Payment Switch (`NPS`)** transform retail digital payments?',
    questionNe:
      '**नेपाल राष्ट्र बैंक** को नीतिगत निर्देशन र **नेपाल क्लियरिङ हाउस लिमिटेड (NCHL)** द्वारा सञ्चालित **राष्ट्रिय भुक्तानी स्विच (`NPS`)** ले नेपालको खुद्रा डिजिटल भुक्तानीमा के परिवर्तन ल्याएको छ?',
    options: [
      {
        key: 'A',
        text: 'It provides a **centralized interoperable infrastructure** (*Retail Payment Switch & `NEPALPAY QR`*) enabling **bank-to-bank, wallet-to-bank, and cross-border QR (`UPI`/`Alipay+`) payments** seamlessly regardless of which bank or PSP issued the merchant’s QR code, complementing **`RTGS`** for high-value wholesale settlements',
        textNe: 'यसले **खुद्रा भुक्तानी स्विच (`RPS`)** र **`NEPALPAY QR`** मार्फत कुनै पनि बैंक वा वालेटबाट अन्य कुनै पनि बैंक/वालेट वा व्यापारीको QR मा **अन्तरआबद्ध (`Interoperable`) र सीमापार (`UPI/Alipay+`) भुक्तानी** सहज बनाउँछ भने ठूला रकमका लागि **`RTGS`** प्रणाली पूरक रूपमा सञ्चालन हुन्छ',
      },
      {
        key: 'B',
        text: 'It disconnects mobile wallets from commercial bank accounts and forbids QR scanning',
        textNe: 'यसले मोबाइल वालेटलाई बैंक खाताबाट अलग गरी QR भुक्तानी निषेध गर्दछ',
      },
      {
        key: 'C',
        text: 'It forces every citizen to settle small grocery purchases via physical paper cheques',
        textNe: 'सानो खुद्रा खरिदका लागि समेत अनिवार्य कागजी चेक प्रयोग गर्नुपर्ने बनाउँछ',
      },
      {
        key: 'D',
        text: 'It replaces the Nepali Rupee with unregulated private stablecoins as legal tender',
        textNe: 'नेपाली रुपैयाँ खारेज गरी निजी क्रिप्टोकरेन्सीलाई कानुनी मुद्रा बनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'NRB’s **Payment Systems Oversight** tracks **RTGS** (launched Bhadra 2076 for large transfers), **connectIPS**, **ECC** (cheques), **NPS / NEPALPAY QR** (interoperability), and **Domestic Card Scheme (`NEPALPAY Card`)** rollout.',
    explanationNe:
      'राष्ट्र बैंकको आधुनिक भुक्तानी प्रणालीमा ठूला राफसाफका लागि **`RTGS`** र खुद्रा अन्तरआबद्धताका लागि **`NPS` (`NEPALPAY QR` / `NEPALPAY Card`)** प्रमुख पूर्वाधार हुन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Payment Systems Oversight Report 2080/81',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1420',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Public Health & Immunization',
    topicId: 'CA-SOC',
    topic: 'Nepal’s Nationwide HPV Vaccination Campaign (Magh 2081 BS) & Disease Elimination',
    subtopicId: 'CA-SOC-36',
    subtopic: 'Cervical Cancer Prevention for Girls Aged 10–14 & NTD Milestones (Trachoma)',
    question:
      'In **Magh 2081 BS (February 2025)**, Nepal’s **Ministry of Health and Population** (*with Gavi, WHO & UNICEF*) launched a historic **nationwide immunization drive**. What target group and disease does this campaign address?',
    questionNe:
      '**२०८१ माघ** मा नेपाल सरकारको **स्वास्थ्य तथा जनसङ्ख्या मन्त्रालय** ले राष्ट्रव्यापी रूपमा सुरु गरेको ऐतिहासिक **HPV खोप अभियान** कुन उमेर समूह र कुन रोग रोकथामसँग सम्बन्धित छ?',
    options: [
      {
        key: 'A',
        text: 'Adult males over age 65 to eradicate smallpox',
        textNe: 'बिफर उन्मूलनका लागि ६५ वर्षमाथिका पुरुषहरूमा लगाइने खोप',
      },
      {
        key: 'B',
        text: 'Providing free single-dose **Human Papillomavirus (`HPV`) vaccines** to roughly **1.6–1.7 million adolescent girls** (*grades 6–10 in schools & out-of-school girls aged 10–14*) across all 77 districts to prevent **cervical cancer (*पाठ्यघरको मुखको क्यान्सर*)**, before integrating HPV into Nepal’s **routine NIP schedule**',
        textNe: 'देशका ७७ वटै जिल्लामा कक्षा ६–१० मा अध्ययनरत तथा विद्यालयबाहिर रहेका **१० देखि १४ वर्ष उमेर समूहका करिब १७ लाख किशोरीहरू** लाई **पाठेघरको मुखको क्यान्सर (`Cervical Cancer`)** बाट जोगाउन निःशुल्क **HPV खोप** प्रदान गरी नियमित खोप तालिकामा समाहित गर्ने अभियान',
      },
      {
        key: 'C',
        text: 'Infants under 1 month against yellow fever strictly in Kathmandu Metropolitan City',
        textNe: 'काठमाडौँ महानगरभित्रका १ महिनामुनिका शिशुलाई पहेँलो ज्वरोविरुद्धको खोप',
      },
      {
        key: 'D',
        text: 'Livestock immunization against foot-and-mouth disease only',
        textNe: 'पशुपन्छीमा खोरेत रोगविरुद्धको खोप अभियान मात्र',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember both **Public Health PSC milestones**: Nepal became the **first South-East Asia country validated by WHO for eliminating Trachoma (`2018`)**, and launched the **nationwide school-based HPV campaign (`Magh 22–Falgun 6, 2081 BS`)** targeting cervical cancer—the #1 cancer killer of Nepali women.',
    explanationNe:
      'नेपाल दक्षिण–पूर्वी एसियामा **ट्राकोमा (अन्धोपन)** निवारण गर्ने पहिलो देश (सन् २०१८) बनेको थियो भने **२०८१ माघ २२** बाट **पाठेघरको मुखको क्यान्सर** विरुद्ध राष्ट्रव्यापी **HPV खोप अभियान** सञ्चालन गरियो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Ministry of Health & Population Nepal / WHO Nepal — HPV Vaccination Campaign 2081',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1421',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'World Geopolitics',
    topicId: 'CA-INT',
    topic: 'Collapse of the Assad Regime in Syria (December 2024) — Regional Shift',
    subtopicId: 'CA-INT-53',
    subtopic: 'End of 53-Year Ba’athist Rule in Damascus & Transitional Authority Formation',
    question:
      'In **December 2024**, a rapid rebel offensive transformed Middle Eastern geopolitics by toppling **President Bashar al-Assad**. Which factual summary of this event is accurate?',
    questionNe:
      '**सन् २०२४ डिसेम्बर** मा मध्यपूर्वको भू–राजनीतिमा निर्णायक मोड ल्याउँदै **सिरियाका राष्ट्रपति बसर अल–असदको शासन पतन** सम्बन्धी कुन तथ्य सही छ?',
    options: [
      {
        key: 'A',
        text: 'Bashar al-Assad won a unanimous peace referendum and annexed Lebanon into Syria',
        textNe: 'बसर अल–असदले जनमत सङ्ग्रह जिती लेबनानलाई सिरियामा गाभे',
      },
      {
        key: 'B',
        text: 'Syria permanently relocated its capital city from Damascus to Riyadh',
        textNe: 'सिरियाले राजधानी दमास्कसबाट रियादमा सार्‍यो',
      },
      {
        key: 'C',
        text: 'Led by **Hay’at Tahrir al-Sham (HTS)** and allied factions capturing Aleppo, Hama, Homs, and **Damascus on December 8, 2024**, **Bashar al-Assad fled to Moscow**, ending **53+ years of Assad family Ba’athist rule** (*since Hafez al-Assad took power in 1971*) and triggering a transitional administration in Syria',
        textNe: '**हयात तहरिर अल–साम (HTS)** र सहयोगी विपक्षी शक्तिले अलेप्पो, हमा, होम्स हुँदै **८ डिसेम्बर २०२४ मा दमास्कस** कब्जा गरेपछि **बसर अल–असद रुस (मस्को) पलायन** भए, जससँगै सन् १९७१ देखि चलेको **असद परिवारको ५३ वर्षभन्दा लामो बाथवादी शासन अन्त्य** भई सङ्क्रमणकालीन प्रशासन सुरु भयो',
      },
      {
        key: 'D',
        text: 'The offensive was led directly by Nepal’s UN peacekeeping contingent seizing Damascus',
        textNe: 'दमास्कस कब्जा गर्ने आक्रमणको नेतृत्व संयुक्त राष्ट्रसङ्घीय नेपाली शान्ति सेनाले गरेको थियो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'After nearly **14 years of civil war (`2011–2024`)**, the swift 11-day advance toppled **Bashar al-Assad** as Russia, Iran, and Hezbollah were militarily strained—dramatically shifting Levantine influence and prompting talks on refugee returns and sanctions relief.',
    explanationNe:
      'सन् **२०११** देखि जारी करिब १४ वर्षे सिरियाली गृहयुद्धपछि **८ डिसेम्बर २०२४** मा ५३ वर्षे असद शासन समाप्त भई **अहमद अल–सारा** को नेतृत्वमा सङ्क्रमणकालीन चरण सुरु भयो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'UN Security Council & International Affairs Summaries — Syria Transition (Dec 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1422',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Macroeconomics',
    topicId: 'CA-ECO',
    topic: 'Global Disinflation Pivot & 2024 Monetary Easing Cycle (Fed, ECB & IMF WEO)',
    subtopicId: 'CA-ECO-63',
    subtopic: 'Central Bank Rate Cuts After Peak Tightening & Persistent Public Debt Concerns',
    question:
      'In **2024**, following the sharpest global monetary tightening cycle in four decades (`2022–2023`), how did major advanced-economy central banks and the **IMF World Economic Outlook** characterize the global economic landscape?',
    questionNe:
      'सन् २०२२–२३ को कडा मौद्रिक नीतिपछि **सन् २०२४** मा प्रमुख विश्व केन्द्रीय बैंकहरू (Fed, ECB) र **अन्तर्राष्ट्रिय मुद्रा कोष (IMF WEO)** ले विश्व अर्थतन्त्रको मुख्य प्रवृत्तिलाई कसरी चित्रित गरे?',
    options: [
      {
        key: 'A',
        text: 'The US Federal Reserve raised policy interest rates above 25% to combat hyperinflation in 2024',
        textNe: 'अमेरिकी फेडरल रिजर्भले सन् २०२४ मा ब्याजदर २५% भन्दा माथि पुर्‍यायो',
      },
      {
        key: 'B',
        text: 'Global public debt dropped to zero while China and Europe recorded 15% GDP growth',
        textNe: 'विश्वव्यापी सार्वजनिक ऋण शून्यमा झर्‍यो र युरोपको आर्थिक वृद्धि १५% पुग्यो',
      },
      {
        key: 'C',
        text: 'The IMF abolished Special Drawing Rights (`SDRs`) and returned to the 19th-century silver standard',
        textNe: 'IMF ले SDR प्रणाली खारेज गरी १९औँ शताब्दीको चाँदीमान लागू गर्‍यो',
      },
      {
        key: 'D',
        text: 'Global inflation eased toward targets without a global recession (*a **"soft landing"** around **~3.2% global growth** led by India/ASEAN*), prompting the **ECB (`June 2024`) and US Federal Reserve (`Sept 2024`) to begin policy rate cuts**, though IMF warned of **elevated public debt (`~93%–100%` of global GDP path) and geoeconomic fragmentation**',
        textNe: 'विश्वव्यापी मन्दीबिना नै मुद्रास्फीति घट्दै जाने **“सफ्ट ल्यान्डिङ”** (*करिब ३.२% विश्व आर्थिक वृद्धि, भारत/आसियान अग्रणी*) देखिएकोले **युरोपेली केन्द्रीय बैंक (`जुन २०२४`) र अमेरिकी फेड (`सेप्टेम्बर २०२४`) ले नीतिगत ब्याजदर घटाउन सुरु गरे**; तर IMF ले **उच्च सार्वजनिक ऋण र भू–आर्थिक खण्डीकरण** को जोखिम औँल्यायो',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Key global macro takeaway: **Switzerland (SNB)** and **ECB** cut first (`early/mid-2024`), followed by the **US Fed’s 50 bps pivot in September 2024**, while **Bank of Japan (BoJ)** moved in the opposite direction—exiting negative interest rates (`March 2024`) for the first time since `2007`!',
    explanationNe:
      '**ECB र अमेरिकी Fed** ले २०२४ मा ब्याजदर घटाउन थाले भने **जापानको केन्द्रीय बैंक (BoJ)** ले भने सन् २००७ पछि पहिलो पटक नकारात्मक ब्याजदर अन्त्य गरी ब्याजदर बढायो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'IMF World Economic Outlook (October 2024) & Central Bank Policy Statements',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1423',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Global Space Exploration',
    topicId: 'CA-TEC',
    topic: '2024 Global Space Milestones — Chang’e-6, SpaceX Starship Flight 5 & Europa Clipper',
    subtopicId: 'CA-TEC-44',
    subtopic: 'Lunar Far-Side Sample Return, Mechazilla Booster Catch & Jovian Ice-Moon Mission',
    question:
      'Which combination accurately matches the **three landmark global space achievements of 2024**?',
    questionNe:
      '**सन् २०२४** का विश्वव्यापी अन्तरिक्ष अन्वेषणसम्बन्धी **तीन ऐतिहासिक उपलब्धिहरू** कुन विकल्पमा सही रूपमा मिलाइएका छन्?',
    options: [
      {
        key: 'A',
        text: '**China’s `Chang’e-6` (`June 2024`)** achieved humanity’s **first-ever sample return from the Moon’s far side** (*South Pole–Aitken Basin, `1,935.3 g`*); **SpaceX `Starship Flight 5` (`Oct 2024`)** caught its **Super Heavy booster** mid-air using launch-tower **"chopsticks" (`Mechazilla`)**; and **NASA’s `Europa Clipper` (`Oct 2024`)** launched to study **Jupiter’s icy ocean moon Europa**',
        textNe: '**चीनको `चाङ’अ–६` (`जुन २०२४`)** ले **चन्द्रमाको सुदूर भाग (`Far Side`)** बाट मानव इतिहासकै **पहिलो माटो/चट्टान नमूना** पृथ्वीमा ल्यायो; **स्पेसएक्सको `स्टारसिप फ्लाइट–५` (`अक्टोबर २०२४`)** ले टावरको यान्त्रिक पाखुरा (**Mechazilla**) बाट रकेट बूस्टर हावामै समात्यो; र **नासाको `युरोपा क्लिपर`** बृहस्पतिको बरफिलो उपग्रह **युरोपा** अध्ययन गर्न प्रक्षेपण गरियो',
      },
      {
        key: 'B',
        text: 'Chang’e-6 landed astronauts on Mars while Voyager 1 returned to Earth in October 2024',
        textNe: 'चाङ’अ–६ ले मङ्गल ग्रहमा मानव उतार्यो र भोयाजर–१ पृथ्वी फर्कियो',
      },
      {
        key: 'C',
        text: 'Europa Clipper targeted the Sun’s core while Boeing Starliner successfully brought its crew back inside 8 days as planned',
        textNe: 'युरोपा क्लिपर सूर्यको केन्द्रतर्फ पठाइयो र स्टारलाइनर ८ दिनमै पूर्वयोजनाअनुसार फर्कियो',
      },
      {
        key: 'D',
        text: 'ESA’s James Webb Space Telescope crashed into Saturn’s rings in May 2024',
        textNe: 'जेम्स वेब टेलिस्कोप मे २०२४ मा शनिको चक्कामा ठोक्किएर नष्ट भयो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Also note **Polaris Dawn (`Sept 2024`)** conducted the first commercial spacewalk, and **Sunita Williams & Butch Wilmore’s** Boeing Starliner stay extended onto SpaceX Crew-9 (`returning March 2025`). Notice **`Chang’e-6`** (`1,935.3 g` from Apollo Crater, South Pole–Aitken Basin) is a favorite GK question!',
    explanationNe:
      '**चाङ’अ–६** (चन्द्रमाको पछाडिको भागबाट नमूना — १,९३५.३ ग्राम), **स्टारसिप मेकाजिला बूस्टर क्याच**, र **युरोपा क्लिपर** सन् २०२४ का तीन शीर्ष अन्तरिक्ष कीर्तिमान हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'CNSA, NASA & SpaceX Mission Archives (2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1424',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Environment & Biodiversity Diplomacy',
    topicId: 'CA-ENV',
    topic: 'UN Biodiversity COP16 in Cali, Colombia (`Oct–Nov 2024`) — Cali Fund & Indigenous Role',
    subtopicId: 'CA-ENV-31',
    subtopic: 'Digital Sequence Information (`DSI`) Benefit-Sharing & Article 8(j) Subsidiary Body',
    question:
      'Held under the theme **“Peace with Nature”** in **Cali, Colombia (`Oct–Nov 2024`)**, what two historic mechanisms did the **16th UN Biodiversity Conference (`CBD COP16`)** adopt?',
    questionNe:
      '**“प्रकृतिसँग शान्ति (`Peace with Nature`)”** नाराका साथ **सन् २०२४ अक्टोबर–नोभेम्बर** मा कोलम्बियाको **काली (Cali)** मा सम्पन्न **१६औँ संयुक्त राष्ट्रसङ्घीय जैविक विविधता सम्मेलन (`CBD COP16`)** ले पारित गरेका दुई ऐतिहासिक व्यवस्था कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'Dissolved the Kunming–Montreal `30x30` target and legalized commercial whaling worldwide',
        textNe: 'कुनमिङ–मोन्ट्रियल `३०x३०` लक्ष्य खारेज गरी ह्वेल सिकारलाई वैध बनाइयो',
      },
      {
        key: 'B',
        text: 'Launched the **“Cali Fund”** asking large commercial users (*pharma/biotech/cosmetics*) of **Digital Sequence Information (`DSI`)** on genetic resources to share profits (*aiming half toward Indigenous Peoples & Local Communities*), and created a **permanent Subsidiary Body under Article 8(j)** giving **Indigenous Peoples & Afro-descendant communities** a formal voice in CBD governance',
        textNe: 'आनुवंशिक स्रोतको **डिजिटल अनुक्रम सूचना (`DSI`)** प्रयोग गर्ने ठूला व्यावसायिक क्षेत्र (*औषधि/बायोटेक/कस्मेटिक*) बाट लाभ बाँडफाँट गर्न **“काली कोष (`Cali Fund`)”** स्थापना तथा **आदिवासी जनजाति र स्थानीय समुदाय** को औपचारिक सहभागिताका लागि **धारा ८(ज) अन्तर्गत स्थायी सहायक निकाय (`Subsidiary Body`)** गठन',
      },
      {
        key: 'C',
        text: 'Authorized clearing 50% of the Amazon rainforest for unregulated mining',
        textNe: 'अमेजन जङ्गलको ५०% भाग खानीका लागि फँडानी गर्ने अनुमति दियो',
      },
      {
        key: 'D',
        text: 'Transferred all national parks globally into private cryptocurrency corporations',
        textNe: 'विश्वका सबै राष्ट्रिय निकुञ्जहरू निजी क्रिप्टो कम्पनीलाई हस्तान्तरण गर्‍यो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'While `COP16` suspended in Cali over the main USD 200B/year finance target (*later resolved at COP16 resumed session in Rome, Feb 2025*), Cali delivered landmark breakthroughs on **DSI Benefit-Sharing (`Cali Fund`)** and the **Article 8(j) Indigenous Subsidiary Body**.',
    explanationNe:
      '**काली (`COP16`)** ले आनुवंशिक डेटा (**DSI**) लाभ बाँडफाँटका लागि **काली कोष** र **आदिवासी ज्ञान/समुदाय** का लागि **धारा ८(ज) स्थायी निकाय** स्थापना गर्‍यो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UN Convention on Biological Diversity (CBD) — COP16 Cali Outcomes (2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1425',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'Multilateral Summits 2024',
    topicId: 'CA-INT',
    topic: '2024 Commonwealth Summit (`CHOGM` Samoa) & ASEAN Summit (`Vientiane`, Laos)',
    subtopicId: 'CA-INT-54',
    subtopic: 'First Pacific Island CHOGM (`Apia Ocean Declaration`) & ASEAN East Asia Summits',
    question:
      'Which geographic and policy milestones marked the **2024 Commonwealth Heads of Government Meeting (`CHOGM 2024`)** and the **44th/45th ASEAN Summits (`2024`)**?',
    questionNe:
      '**सन् २०२४** मा सम्पन्न **राष्ट्रमण्डल सरकार प्रमुखहरूको सम्मेलन (`CHOGM 2024`)** र **४४औँ–४५औँ आसियान (`ASEAN`) शिखर सम्मेलन** का प्रमुख स्थल र निर्णयहरूबारे कुन विवरण सही छ?',
    options: [
      {
        key: 'A',
        text: 'Both summits were hosted jointly in Geneva and merged the Commonwealth into NATO',
        textNe: 'दुवै सम्मेलन जेनेभामा सम्पन्न भई राष्ट्रमण्डललाई नाटोमा गाभियो',
      },
      {
        key: 'B',
        text: 'Timor-Leste expelled all 10 founding ASEAN members in October 2024',
        textNe: 'तिमोर–लेस्तेले सन् २०२४ अक्टोबरमा आसियानका संस्थापक १० सदस्यलाई निष्कासन गर्‍यो',
      },
      {
        key: 'C',
        text: '**CHOGM 2024 (`Oct 2024`)** took place in **Apia, Samoa**—the **first time ever hosted by a Pacific Small Island Developing State (`SIDS`)**—adopting the **Apia Commonwealth Ocean Declaration** (*and electing Ghana’s **Shirley Botchwey** as Secretary-General*); while **Vientiane, Laos (`Oct 2024`)** hosted the **ASEAN / East Asia Summits** under *"Enhancing Connectivity and Resilience"*',
        textNe: '**CHOGM 2024 (`अक्टोबर २०२४`)** प्रशान्त महासागरीय सानो टापु विकासशील राष्ट्र (**SIDS**) **सामोआको अपिया** मा इतिहासकै पहिलो पटक सम्पन्न भई **अपिया महासागर घोषणापत्र** जारी गर्‍यो (*र घानाकी **शर्ली बोच्वे** महासचिव निर्वाचित भइन्*); उता **लाओसको भिएन्टियान (`अक्टोबर २०२४`)** मा *“कनेक्टिभिटी र उत्थानशीलता सुदृढीकरण”* नारासहित **आसियान शिखर सम्मेलन** सम्पन्न भयो',
      },
      {
        key: 'D',
        text: 'King Charles III dissolved the 56-member Commonwealth at Samoa',
        textNe: 'राजा चार्ल्स तृतीयले सामोआबाट ५६ सदस्यीय राष्ट्रमण्डल भङ्ग गरे',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Additional summit facts: **Samoa (`Apia`)** spotlights sea-level rise and ocean finance; **ASEAN 2024 chair** was **Laos** (*passing chairmanship to **Malaysia for 2025***); and **Nepal’s status** with ASEAN: ASEAN Regional Forum (`ARF`) dialogue partner since `2007` (Bangladesh/Sri Lanka/Nepal engage under ARF/dialogue platforms).',
    explanationNe:
      '**सामोआ** मा **CHOGM 2024** (*महासागर घोषणापत्र र शर्ली बोच्वे नयाँ महासचिव*), र **लाओस** मा **ASEAN 2024** (*सन् २०२५ को अध्यक्षता मलेसियालाई*) सम्पन्न भयो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Commonwealth Secretariat & ASEAN Chairmanship Releases (Oct 2024)',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
  {
    id: 'PSC-CA-1426',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: General Knowledge & Current Affairs',
    subject: 'World Sports & Culture',
    topicId: 'CA-SPT',
    topic: 'Paris 2024 Summer Olympics — Medal Table, Gender Parity & Historic Firsts',
    subtopicId: 'CA-SPT-23',
    subtopic: 'USA & China 40-Gold Tie, Breaking Debut, Seine Opening & Nepal’s Contingent',
    question:
      'Concluding on **August 11, 2024**, which set of historic facts accurately summarizes the **XXXIII Summer Olympic Games (`Paris 2024`)**?',
    questionNe:
      '**११ अगस्ट २०२४** मा सम्पन्न **३३औँ ग्रीष्मकालीन ओलम्पिक (`पेरिस २०२४`)** सँग सम्बन्धित ऐतिहासिक तथ्यहरूको सही समूह कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Japan topped the gold table with 85 golds while men outnumbered women athletes 4:1',
        textNe: 'जापान ८५ स्वर्णसहित शीर्ष स्थानमा रह्यो र पुरुष खेलाडी महिलाभन्दा ४ गुणा बढी थिए',
      },
      {
        key: 'B',
        text: 'Breaking (breakdancing) was banned before the opening ceremony and Russia topped the overall count',
        textNe: 'ब्रेकडान्सिङ खेलमाथि प्रतिबन्ध लगाइयो र रुस समग्र पदक तालिकामा पहिलो भयो',
      },
      {
        key: 'C',
        text: 'Paris 2024 became the first Olympics without any African or South Asian participating countries',
        textNe: 'पेरिस २०२४ अफ्रिकी र दक्षिण एसियाली देशहरूको सहभागिताबिनाको पहिलो ओलम्पिक थियो',
      },
      {
        key: 'D',
        text: 'First Olympics in history to achieve **exact `50:50` numerical gender parity** among athletes (`10,500` quota) and host its **Opening Ceremony outside a stadium along the River Seine**; **Breaking** made its Olympic debut; **USA and China tied at `40` gold medals each** (*USA finished #1 with `126` total medals vs China `91`*); and **Nepal sent 7 athletes across 6 sports** (*flag bearers: Shrestha & Maharjan*)',
        textNe: 'इतिहासकै पहिलो पटक खेलाडी सङ्ख्यामा **ठ्याक्कै ५०:५० लैङ्गिक समानता** र रङ्गशालाबाहिर **सेन नदीमा उद्घाटन समारोह** आयोजित; **ब्रेकिङ (ब्रेकडान्सिङ)** को ओलम्पिक डेब्यु; **अमेरिका र चीन समान ४०–४० स्वर्ण** (*कुल पदक अमेरिका १२६ सहित शीर्ष*); र **नेपालबाट ६ खेलमा ७ खेलाडी** (*झन्डावाहक: सान्तु श्रेष्ठ र मनिता श्रेष्ठ प्रधान*) सहभागी',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Quick Olympic facts: **Paris** joined **London** as the only city to host **3 Summer Olympics** (`1900, 1924, 2024`). **Los Angeles (`2028`)** and **Brisbane (`2032`)** host next (*Cricket T20 returns in LA 2028!*). Nepal’s 7 athletes competed in Table Tennis (`Shrestha`), Judo (`Pradhan`), Shooting, Badminton, Athletics, and Swimming.',
    explanationNe:
      '**पेरिस** लन्डनपछि ३ पटक ग्रीष्मकालीन ओलम्पिक (`१९००, १९२४, २०२४`) आयोजना गर्ने दोस्रो सहर बन्यो; अमेरिका र चीन दुवैले **४०–४० स्वर्ण** जित्दा **कुल १२६ पदकसहित अमेरिका प्रथम** भयो। आगामी ओलम्पिक **२०२८ लस एन्जलस** (क्रिकेट पुनरागमन!) मा हुनेछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'International Olympic Committee (IOC) & Nepal Olympic Committee — Paris 2024',
    sourcePath: '/materials/current-affairs-digest.pdf',
  },
];

export const EXTRA_BATCH48_NTC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'NTC-L7-891',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Internet Routing & Security',
    topicId: 'NTC-NET',
    topic: 'BGP Security & Traffic Engineering — RPKI (`ROA`/`ROV`), BGPsec & Communities',
    subtopicId: 'NTC-NET-95',
    subtopic: 'Preventing IP Prefix Hijacking vs Route Leaks & ISP Policy Tagging With Communities',
    question:
      'Because classical **BGP-4** operates purely on trust without cryptographic path verification, how do **RPKI (`Route Origin Validation`)**, **BGPsec**, and **BGP Communities** complement each other inside an ISP core?',
    questionNe:
      'परम्परागत **BGP-4** विश्वासमा आधारित प्रोटोकल भएकाले ISP कोर नेटवर्कमा **RPKI (`ROA/ROV`)**, **BGPsec** र **BGP Communities** ले एक–अर्कालाई कसरी पूरक बनाउँछन्?',
    options: [
      {
        key: 'A',
        text: '**RPKI (`ROA` + `ROV`)** cryptographically verifies **Route Origin** (*confirming which origin ASN is authorized by the IP holder to originate a prefix*, stopping accidental/malicious sub-prefix hijacks); **BGPsec** signs the **entire `AS_PATH`** hop-by-hop to stop path forgery; and **BGP Communities** (*32-bit `ASN:Value` or 96-bit **Large Communities** *) attach **transitive/local policy tags** (*e.g., `NO_EXPORT`, RTBH blackholing, local-pref signaling*)',
        textNe: '**RPKI (`ROA` + `ROV`)** ले कुन Origin ASN लाई उक्त IP प्रिफिक्स घोषणा गर्ने अधिकार छ भनी **उद्गम (`Origin`) प्रमाणित** गरी प्रिफिक्स हाइज्याकिङ रोक्छ; **BGPsec** ले सम्पूर्ण **`AS_PATH`** मा क्रिप्टोग्राफिक हस्ताक्षर गरी पथ कीर्ते रोक्छ; र **BGP Communities** ले `NO_EXPORT` वा ब्ल्याकहोलिङ (`RTBH`) जस्ता **नीतिगत ट्याग** बोक्दछन्',
      },
      {
        key: 'B',
        text: 'RPKI encrypts every HTTP payload inside Ethernet Layer 2 frames without ASN registries',
        textNe: 'RPKI ले लेयर–२ इथरनेट फ्रेमभित्रको सबै HTTP पेलोड इन्क्रिप्ट गर्दछ',
      },
      {
        key: 'C',
        text: 'BGP Communities replace IP addresses so routers forward traffic solely by MAC address',
        textNe: 'BGP Communities ले IP ठेगाना हटाई MAC ठेगानाबाट मात्र राउटिङ गराउँछन्',
      },
      {
        key: 'D',
        text: 'BGPsec prevents TCP three-way handshakes from requiring SYN/ACK packets',
        textNe: 'BGPsec ले TCP थ्री–वे ह्यान्डसेकमा SYN/ACK प्याकेट आवश्यक नपर्ने बनाउँछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'High-yield NTC ISP exam distinction: **RPKI ROV** only checks **Origin AS + Prefix maxLength** (*does NOT stop forged middle hops in `AS_PATH`*); **BGPsec** (`RFC 8205`) signs the path but sees slow CPU/deployment adoption; **IRR + RPKI + BGP Large Communities (`RFC 8092`)** form today’s MANRS best practice!',
    explanationNe:
      '**RPKI** ले **Origin ASN** मात्र प्रमाणित गर्छ (मध्यवर्ती `AS_PATH` कीर्ते रोक्न **BGPsec** चाहिन्छ); तर व्यवहारमा **RPKI + Large Communities (`RFC 8092`) + IRR** नै मानक MANRS अभ्यास हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 6811 (RPKI ROV), RFC 8205 (BGPsec) & RFC 8092 (BGP Large Communities)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-892',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Transport Layer Protocols',
    topicId: 'NTC-NET',
    topic: 'TCP Congestion Control & ECN — Slow Start, AIMD, Fast Recovery & `CE`/`ECE`',
    subtopicId: 'NTC-NET-96',
    subtopic: 'Exponential vs Linear `cwnd` Growth, 3 Duplicate ACKs vs RTO & Explicit Congestion Notification',
    question:
      'In classical **TCP congestion control (`RFC 5681`)** paired with **Explicit Congestion Notification (`ECN`, RFC 3168)**, how does `cwnd` respond differently to an **RTO timeout**, **3 Duplicate ACKs**, and an **ECN `ECE` signal**?',
    questionNe:
      'परम्परागत **TCP कन्जेसन कन्ट्रोल (`RFC 5681`)** र **ECN (`RFC 3168`)** मा **`RTO` टाइमआउट**, **३ डुप्लिकेट ACK** र **ECN `ECE` सङ्केत** प्राप्त हुँदा **`cwnd`** ले कस्तो फरक प्रतिक्रिया जनाउँछ?',
    options: [
      {
        key: 'A',
        text: 'All three events permanently reset cwnd to 1000 MSS and double transmission rate',
        textNe: 'तीनवटै अवस्थामा `cwnd` १००० MSS भई पठाउने गति दोब्बर हुन्छ',
      },
      {
        key: 'B',
        text: 'RTO triggers Fast Recovery keeping cwnd intact while 3 Dup ACKs reset cwnd to 1 MSS',
        textNe: 'RTO मा `cwnd` घट्दैन तर ३ डुप्लिकेट ACK मा `cwnd = १ MSS` मा झर्छ',
      },
      {
        key: 'C',
        text: 'ECN requires dropping 50% of buffered packets silently inside intermediate switches',
        textNe: 'ECN ले मध्यवर्ती स्विचमा ५०% प्याकेट चुपचाप ड्रप गर्न अनिवार्य गर्दछ',
      },
      {
        key: 'D',
        text: 'During **Slow Start** (`cwnd < ssthresh`), `cwnd` grows **exponentially (`+1 MSS` per ACK)**; on **RTO timeout**, severe loss resets **`ssthresh = cwnd/2`** and **`cwnd = 1 MSS`** (*re-entering Slow Start*); on **3 Duplicate ACKs**, **Fast Retransmit/Fast Recovery** sets **`ssthresh = cwnd/2`** and **`cwnd = ssthresh + 3`** (*avoiding drop to `1`*); and with **ECN**, a congested router marks IP **`CE`** instead of dropping, triggering the receiver’s **`ECE`** bit and a single **`cwnd` halving without retransmission**',
        textNe: '**Slow Start** मा `cwnd` **घातीय रूपले** बढ्छ; **`RTO` टाइमआउट** मा `ssthresh = cwnd/2` भई **`cwnd = १ MSS`** मा झर्छ; **३ डुप्लिकेट ACK** मा **Fast Recovery** ले `cwnd` लाई `ssthresh` आसपास राखेर १ मा झर्न दिँदैन; र **ECN** मा राउटरले प्याकेट नखसाली IP हेडरमा **`CE`** मार्क गर्दा रिसीभरले **`ECE`** पठाई **पुनः प्रसारणबिना नै** `cwnd` आधा घटाउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Key exam trap: Slow Start grows **exponentially (`×2` per RTT)**, NOT linearly! **Congestion Avoidance (`AIMD`)** grows **linearly (`+1 MSS` per RTT)** once `cwnd >= ssthresh`. ECN eliminates **packet drop + retransmission delay** entirely on AQM-enabled queues (*CoDel/PIE*).',
    explanationNe:
      'सावधानी: नाम *Slow Start* भए पनि वृद्धि **घातीय (`Exponential`)** हुन्छ र *Congestion Avoidance* मा मात्र **रैखिक (`Linear`, `+१ MSS/RTT`)** हुन्छ। ECN ले प्याकेट ड्रप नगरी कन्जेसन सङ्केत दिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'RFC 5681 (TCP Congestion Control) & RFC 3168 (ECN)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-893',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Core IP/MPLS Networks',
    topicId: 'NTC-NET',
    topic: 'MPLS `RSVP-TE` vs Segment Routing Traffic Engineering (`SR-TE` + `PCEP`)',
    subtopicId: 'NTC-NET-97',
    subtopic: 'Eliminating Per-Tunnel Midpoint State (`O(N²)` Signaling) via Source-Encoded Label Stacks',
    question:
      'Why are large telecom operators migrating core traffic engineering from legacy **MPLS `RSVP-TE`** toward **Segment Routing Traffic Engineering (`SR-TE`)** backed by a **PCE (`PCEP`)** controller?',
    questionNe:
      'ठूला टेलिकम सेवाप्रदायकहरूले कोर नेटवर्कको ट्राफिक इन्जिनियरिङ पुरानो **MPLS `RSVP-TE`** बाट **PCE (`PCEP`)** सहितको **Segment Routing (`SR-TE`)** मा किन रूपान्तरण गरिरहेका छन्?',
    options: [
      {
        key: 'A',
        text: '`RSVP-TE` encrypts traffic with AES-256 whereas `SR-TE` removes all optical fiber links',
        textNe: '`RSVP-TE` ले AES-256 इन्क्रिप्सन गर्छ तर `SR-TE` ले अप्टिकल फाइबर हटाउँछ',
      },
      {
        key: 'B',
        text: '`SR-TE` limits networks strictly to 16 routers and bans any redundant backup paths',
        textNe: '`SR-TE` केवल १६ राउटरमा सीमित छ र ब्याकअप पथ सपोर्ट गर्दैन',
      },
      {
        key: 'C',
        text: '`RSVP-TE` forces every **transit/midpoint P-router** to store and periodically refresh **per-LSP soft state** (*scaling `O(N²)` in full-mesh cores*), whereas **`SR-TE` encodes the explicit path as an ordered SID/label stack solely at the ingress headend**—eliminating midpoint per-flow state, removing LDP/RSVP signaling, and letting a central **`PCE`** compute multi-domain disjoint paths via **`PCEP`**',
        textNe: '`RSVP-TE` मा प्रत्येक **मध्यवर्ती कोर (P) राउटर** ले **हरेक LSP टनेलको स्टेट** भण्डारण र रिफ्रेस गर्नुपर्दा फुल–मेसमा जटिलता **`O(N²)`** पुग्छ; तर **`SR-TE`** मा **इनग्रेस हेडएन्ड राउटरमै** पूरै पथ **SID लेबल स्ट्याक** का रूपमा राखिँदा **मध्यवर्ती राउटर स्टेटलेस** बन्छन् र केन्द्रीय **`PCE`** ले **`PCEP`** मार्फत इन्ड–टु–इन्ड पथ गणना गर्न सक्छ',
      },
      {
        key: 'D',
        text: '`SR-TE` runs exclusively over half-duplex CSMA/CD coaxial Ethernet hubs',
        textNe: '`SR-TE` केवल हाफ–डुप्लेक्स कोएक्सियल हबमा मात्र चल्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under **SR-TE**: Core `P` routers only run IGP (`IS-IS` / `OSPF` with Segment Routing extensions)—no `LDP`, no `RSVP-TE` soft-state refresh floods! Furthermore, **`TI-LFA`** gives topology-independent sub-50ms protection for any post-convergence path.',
    explanationNe:
      '**SR-TE** ले कोरमा `LDP`/`RSVP-TE` हटाई IGP एक्सटेन्सनबाटै काम गर्छ, मध्यवर्ती राउटरमा टनेल स्टेट राख्दैन, र **`TI-LFA`** बाट `<50 ms` प्रोटेक्सन दिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'RFC 8402 (Segment Routing Architecture) & RFC 8664 (PCEP for SR)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-894',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: '5G Mobile Networks',
    topicId: 'NTC-TEL',
    topic: 'End-to-End 5G Network Slicing — `NSSF`, `S-NSSAI` (`SST + SD`) & `5QI` QoS',
    subtopicId: 'NTC-TEL-86',
    subtopic: 'Multi-Domain Isolation Across RAN, Transport (`FlexE`/`SRv6`) & 5GC User/Control Planes',
    question:
      'In a **5G Standalone (`5G SA`)** deployment supporting simultaneous **eMBB**, **URLLC** (*industrial automation*), and **mMTC** (*smart metering*), how is **end-to-end Network Slicing** identified and enforced across RAN, Transport, and Core?',
    questionNe:
      'एउटै भौतिक नेटवर्कमा **eMBB, URLLC र mMTC** सेवा एकसाथ चलाउन **5G Standalone (`5G SA`)** मा **End-to-End Network Slicing** को पहिचान र कार्यान्वयन RAN, Transport र Core मा कसरी गरिन्छ?',
    options: [
      {
        key: 'A',
        text: 'By physically burying separate optical fiber cables for each individual mobile subscriber',
        textNe: 'प्रत्येक मोबाइल ग्राहकका लागि जमिनमुनि छुट्टाछुट्टै अप्टिकल फाइबर बिछ्याएर',
      },
      {
        key: 'B',
        text: 'Each slice is uniquely identified by an **`S-NSSAI`** (*comprising an 8-bit **SST** [`1=eMBB, 2=URLLC, 3=mMTC`] plus optional 24-bit **Slice Differentiator `SD`** *); the **`NSSF`** selects the target AMF/slice instance in `5GC`, mapped to **RAN `DRB`/PRB scheduler & `5QI` QoS flows** and **Transport `VPN`/`FlexE`/`SRv6` slices**',
        textNe: 'प्रत्येक स्लाइस **`S-NSSAI`** (*८–बिट **`SST`**: `1=eMBB, 2=URLLC, 3=mMTC` र २४–बिट **`SD`** *) बाट पहिचान हुन्छ; ५जी कोरको **`NSSF`** ले उपयुक्त स्लाइस/AMF छान्दछ भने RAN मा **`5QI` QoS र PRB स्केडुलिङ** तथा ट्रान्सपोर्टमा **`FlexE / SRv6 / VPN`** मार्फत स्रोत पृथकीकरण गरिन्छ',
      },
      {
        key: 'C',
        text: 'By downgrading URLLC sessions to 2G GPRS time slots inside the Base Station Controller',
        textNe: 'URLLC ट्राफिकलाई 2G GPRS टाइम–स्लटमा झारेर पठाई स्लाइसिङ गरिन्छ',
      },
      {
        key: 'D',
        text: 'Through static ARP table entries manually entered on every smartphone by subscribers',
        textNe: 'प्रत्येक ग्राहकले फोनमा म्यानुअल ARP टेबल प्रविष्टि गरेर स्लाइसिङ गरिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Memorize **3GPP Standard `SST` (`Slice/Service Type`)** values: **`1` = eMBB**, **`2` = URLLC**, **`3` = mMTC**, **`4` = V2X**, **`5` = HMTC**, **`6` = HDLLC**. Note **`NSSF` (*Network Slice Selection Function*)** is the dedicated 5GC NF for slice selection!',
    explanationNe:
      '3GPP मानक **`SST`** मान: **`1 = eMBB`**, **`2 = URLLC`**, **`3 = mMTC`**, **`4 = V2X`**; अनि स्लाइस छान्ने ५जी कोर फंक्सन **`NSSF`** हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: '3GPP TS 23.501 — 5G System Architecture & Network Slicing',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-895',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Radio Access & Mobility',
    topicId: 'NTC-TEL',
    topic: '5G NR Mobility — `Xn` vs `N2` Handover, `RRC_INACTIVE` & Conditional Handover (`CHO`)',
    subtopicId: 'NTC-TEL-87',
    subtopic: 'Reducing Signaling Latency (`RRC_INACTIVE`) & Avoiding mmWave Handover Failure (`CHO`)',
    question:
      'What architectural roles do **`RRC_INACTIVE` state** and **Conditional Handover (`CHO`, Release 16)** serve in **5G NR** compared to traditional 4G LTE mobility?',
    questionNe:
      'परम्परागत 4G LTE मोबिलिटीको तुलनामा **5G NR** मा थपिएका **`RRC_INACTIVE` अवस्था** र **Conditional Handover (`CHO`)** को मुख्य उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: '**`RRC_INACTIVE`** keeps the UE’s **AS context and `NG-RAN`/`5GC` connection intact** (*only RAN-level paging inside RNA*), allowing **rapid data resumption (`ms` latency) with minimal CN signaling**; meanwhile **`CHO`** pre-configures target cells and lets the UE **execute handover autonomously when a configured RF condition triggers**, slashing failure rates during rapid **mmWave / high-speed fading**',
        textNe: '**`RRC_INACTIVE`** अवस्थाले UE को सुरक्षा/सेसन सन्दर्भ र **RAN–Core जडान कायम** राख्दै केवल RAN–स्तरीय पेजिङबाट **न्यूनतम सिग्नलिङ र छिटो डेटा पुनःसञ्चालन** सम्भव बनाउँछ; उता **`CHO`** ले लक्ष्य सेल पहिल्यै तयार राखी तोकिएको रेडियो सर्त पूरा हुनासाथ **UE लाई स्वतः ह्यान्डओभर पूरा गर्न** दिई द्रुत गतिको वा mmWave फेडिङमा कल ड्रप घटाउँछ',
      },
      {
        key: 'B',
        text: '`RRC_INACTIVE` powers off the UE SIM card permanently until manual reboot',
        textNe: '`RRC_INACTIVE` ले फोन रिबुट नगरेसम्म सिम कार्ड सधैँका लागि बन्द गरिदिन्छ',
      },
      {
        key: 'C',
        text: 'Conditional Handover forbids a mobile phone from moving outside a single gNodeB sector',
        textNe: 'Conditional Handover ले मोबाइललाई एउटै gNodeB बाट बाहिर जान प्रतिबन्ध लगाउँछ',
      },
      {
        key: 'D',
        text: '5G NR `Xn` handover routes every voice frame through the international PSTN before switching cells',
        textNe: '5G NR `Xn` ह्यान्डओभरमा प्रत्येक भ्वाइस फ्रेम अन्तर्राष्ट्रिय PSTN हुँदै घुम्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'LTE had only **two RRC states** (`RRC_IDLE`, `RRC_CONNECTED`), causing heavy signaling bursts for IoT/chat packets. **5G NR added `RRC_INACTIVE`** (`3rd state`), storing context at the **Last Serving gNB** while keeping **`N2`/`N3`** up toward AMF/UPF!',
    explanationNe:
      '4G LTE मा केवल २ RRC अवस्था (`IDLE`, `CONNECTED`) थिए; **5G NR** मा तेस्रो अवस्था **`RRC_INACTIVE`** थपिएकाले IoT तथा छिटपुट ट्राफिकमा कोर सिग्नलिङ भार निकै घट्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: '3GPP TS 38.300 — NR Radio Access & Mobility (`RRC_INACTIVE` & `CHO`)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-896',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Optical Fiber Transmission',
    topicId: 'NTC-TEL',
    topic: 'Optical Transport Network (`OTN / G.709`) & Coherent `DP-QAM` DSP Compensation',
    subtopicId: 'NTC-TEL-88',
    subtopic: 'ODUk Hierarchy, Soft-Decision `FEC` (`SD-FEC`) & Electronic CD/PMD Equalization',
    question:
      'Why can modern **100G / 400G Coherent Optical Transponders** over **OTN (`ITU-T G.709`)** span **1,000+ km** of legacy **G.652 SMF** without legacy inline **Dispersion Compensating Fiber (`DCF`)** coils?',
    questionNe:
      'आधुनिक **१००G / ४००G कोहेरेन्ट अप्टिकल ट्रान्सपोन्डर** ले **OTN (`G.709`)** मार्फत पुराना फाइबर म्यापमा **Dispersion Compensating Fiber (`DCF`)** क्वाइल नराखीकनै कसरी **१,०००+ किमि** सम्म उच्च गतिको प्रसारण सम्भव बनाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'Because 400G optical lasers automatically convert single-mode glass fiber into copper waveguides',
        textNe: '४००G लेजरले सिङ्गल–मोड ग्लास फाइबरलाई तामाको वेभगुइडमा बदलिदिन्छ',
      },
      {
        key: 'B',
        text: 'Because DCF causes zero attenuation whereas coherent receivers use amplitude-only OOK at 10 Gbps',
        textNe: 'DCF मा शून्य क्षति हुन्छ र कोहेरेन्ट रिसीभरले केवल १० Gbps OOK प्रयोग गर्छ',
      },
      {
        key: 'C',
        text: 'Because OTN converts all long-haul optical waves into 2.4 GHz unlicensed Wi-Fi links',
        textNe: 'OTN ले सबै लामो दूरीका अप्टिकल तरङ्गलाई २.४ GHz वाइफाइमा बदलिदिन्छ',
      },
      {
        key: 'D',
        text: 'Coherent detection captures full **electric-field amplitude, phase, and dual polarizations (`DP-QPSK / DP-16QAM`)** via high-speed ADCs, allowing **digital signal processing (`DSP`)** to cancel **Chromatic Dispersion (`CD`) and `PMD` electronically**, paired with **Soft-Decision LDPC `FEC` (`SD-FEC`)** providing ~11 dB net coding gain inside **OTN `ODUk`/`OTUk`** framing',
        textNe: 'कोहेरेन्ट डिटेक्सनले उच्च गतिको ADC मार्फत प्रकाशको **आयाम, फेज र दोहोरो ध्रुवीकरण (`DP-QPSK/16QAM`)** सबै कैद गरी **DSP मार्फत विद्युतीय रूपमै क्रोम्याटिक डिस्पर्सन (`CD`) र `PMD` हटाउँछ**, र OTN फ्रेमिङभित्रको **Soft-Decision LDPC `FEC`** ले उच्च कोडिङ गेन प्रदान गर्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'In fact, keeping **chromatic dispersion (`~17 ps/nm·km` on G.652)** uncompensated inline *actually improves* Coherent performance by suppressing **Four-Wave Mixing (`FWM`)** and nonlinear Kerr interference between neighboring DWDM channels!',
    explanationNe:
      'कोहेरेन्ट प्रणालीमा बीचमा DCF नराखी फाइबरमा थोरै डिस्पर्सन रहन दिँदा छिमेकी DWDM च्यानलबीचको **Four-Wave Mixing (`FWM`)** जस्ता गैर–रैखिक अवरोध झनै घट्दछन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'ITU-T G.709 (OTN) & Coherent Optical Transmission DSP Architecture',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-897',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'FTTH & Access Networks',
    topicId: 'NTC-TEL',
    topic: 'FTTH Optical Power Budget (`Class B+` vs `Class C+`), Splitter Loss & `ODN` Engineering',
    subtopicId: 'NTC-TEL-89',
    subtopic: 'Calculating End-to-End Link Attenuation Across Splitters, Splices, Connectors & Aging Margin',
    question:
      'In a standard **GPON / XGS-PON FTTH Outside Plant (`ODN`)** operating under **`Class B+` (`28 dB` max loss budget)** with a **cascaded 1:64 split** (*e.g., `1:8` + `1:8`*), roughly how much optical loss comes strictly from the splitters before accounting for fiber attenuation, splices, and connectors?',
    questionNe:
      '**GPON / XGS-PON FTTH (`Class B+`, अधिकतम २८ dB बजेट)** नेटवर्कमा **१:६४ स्प्लिट** (`१:८` + `१:८` क्यास्केड) प्रयोग गर्दा फाइबर, स्प्लाइस र कनेक्टर क्षतिबाहेक केवल **स्प्लिटरबाट मात्र** करिब कति अप्टिकल लस हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Only `0.5 dB` total, leaving 27.5 dB exclusively for fusion splices',
        textNe: 'केवल `०.५ dB` मात्र क्षति हुन्छ',
      },
      {
        key: 'B',
        text: 'Approximately **`19.5–21.0 dB`** (*each `1:2` ideal stage adds `3.01 dB`, so `1:64 = 6 × 3.01 ≈ 18.06 dB` theoretical + `~1.5–2.5 dB` excess/insertion loss across the two `1:8` stages*), leaving ~`7–8 dB` for fiber distance (`0.35 dB/km`), fusion splices (`~0.1 dB`), connectors (`~0.3–0.5 dB`), and aging margin',
        textNe: 'करिब **`१९.५–२१.० dB`** (*सैद्धान्तिक `१० log₁₀(६४) ≈ १८.०६ dB` + दुई चरणका स्प्लिटरको अतिरिक्त/इन्सर्सन लस करिब `१.५–२.५ dB`*); बाँकी करिब `७–८ dB` फाइबर दूरी, स्प्लाइस, कनेक्टर र मर्मत मार्जिनका लागि रहन्छ',
      },
      {
        key: 'C',
        text: 'Exactly `64.0 dB` regardless of optical wavelength or splitter cascade',
        textNe: 'ठ्याक्कै `६४.० dB` क्षति हुन्छ',
      },
      {
        key: 'D',
        text: 'Optical splitters amplify signal power by `+18 dB` passively without electrical supply',
        textNe: 'प्यासिभ अप्टिकल स्प्लिटरले बिजुलीबिनै सिग्नल पावर `+१८ dB` ले बढाउँछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Essential NTC FTTH engineering math: Ideal splitting loss = **`10 log₁₀(N)`** (`1:2 = 3 dB`, `1:4 = 6 dB`, `1:8 = 9 dB`, `1:16 = 12 dB`, `1:32 = 15 dB`, `1:64 = 18 dB`) plus ~`0.5–1.5 dB` excess loss per splitter. If reach or split (`1:128`) pushes beyond `28 dB`, upgrade optics to **`Class C+` (`32 dB`)**!',
    explanationNe:
      'FTTH सूत्र: आदर्श स्प्लिट लस = **`10 log₁₀(N)`** (`१:८ ≈ ९.५–१०.५ dB`, `१:६४ ≈ २० dB`); बजेट २८ dB भन्दा बढी चाहिए **`Class C+` (`३२ dB`)** SFP प्रयोग गरिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'ITU-T G.984.2 / G.9807.1 — GPON & XGS-PON ODN Optical Power Budgets',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-898',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'VoIP & Multimedia Signaling',
    topicId: 'NTC-TEL',
    topic: 'SIP Call Flow, SDP Media Negotiation, `SRTP` & `ICE`/`STUN`/`TURN` NAT Traversal',
    subtopicId: 'NTC-TEL-90',
    subtopic: 'Why Signaling (`SIP/5060-5061`) Separates From Media (`RTP`) & Handling Carrier NATs',
    question:
      'During a **SIP/RTP VoIP call** where callers sit behind restrictive enterprise or carrier **NAT firewalls**, how do **SIP**, **SDP**, **ICE/STUN/TURN**, and **SRTP** collaborate?',
    questionNe:
      'दुवै प्रयोगकर्ता कडा **NAT फायरवाल** भित्र रहेको अवस्थामा **SIP/RTP VoIP कल** जडान र सुरक्षित मिडिया आदानप्रदानका लागि **SIP, SDP, ICE/STUN/TURN र SRTP** ले कसरी समन्वय गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'SIP uses ICMP ping frames to carry raw voice audio directly without UDP or RTP ports',
        textNe: 'SIP ले UDP वा RTP पोर्ट प्रयोग नगरी ICMP पिङ फ्रेमबाटै अडियो पठाउँछ',
      },
      {
        key: 'B',
        text: 'STUN replaces DNS completely while SDP compresses video using MP3 hardware switches',
        textNe: 'STUN ले DNS लाई पूर्णतः प्रतिस्थापन गर्छ र SDP ले भिडियो कम्प्रेस गर्छ',
      },
      {
        key: 'C',
        text: '**SIP (`INVITE → 180 Ringing → 200 OK → ACK`)** sets up/tears down the session carrying an **SDP offer/answer** (*IP, UDP ports, codecs*); **ICE** gathers candidate addresses via **STUN** (*discovering public NAT-mapped IP:port for peer-to-peer hole-punching*) falling back to a **TURN relay** under symmetric NATs; and **SRTP** encrypts/authenticates the actual voice/video **`RTP`** packets',
        textNe: '**SIP (`INVITE → 180 → 200 OK → ACK`)** ले सेसन स्थापना र अन्त्य गर्दै **SDP अफर/उत्तर** (*IP, पोर्ट, कोडेक*) बोक्दछ; **ICE** ले **STUN** बाट NAT–पब्लिक ठेगाना पत्ता लगाई पियर–टु–पियर पञ्चिङ प्रयास गर्छ र सिमेट्रिक NAT मा **TURN रिले** प्रयोग गर्छ; अनि **SRTP** ले वास्तविक **`RTP`** अडियो/भिडियो प्याकेट इन्क्रिप्ट गर्दछ',
      },
      {
        key: 'D',
        text: 'TURN servers must decode and re-record every conversation onto magnetic tape before delivery',
        textNe: 'TURN सर्भरले प्रत्येक कल चुम्बकीय टेपमा रेकर्ड गरेर मात्र अगाडि पठाउँछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield VoIP trap: **`STUN`** (`RFC 8489`) fails behind **Symmetric NAT** (*because external IP:port changes per destination*), which is why **`TURN`** (`RFC 8656`) relays media at higher server cost! Standard SIP ports: **`5060` (UDP/TCP)** and **`5061` (SIP over TLS — SIPS)**.',
    explanationNe:
      '**Symmetric NAT** को पछाडि **STUN** पञ्चिङ असफल हुने भएकाले **TURN** रिले चाहिन्छ; मानक SIP पोर्ट **`५०६०`** र **`५०६१` (TLS)** हुन्।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'RFC 3261 (SIP), RFC 8445 (ICE), RFC 3711 (SRTP)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-899',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Operating Systems — Memory Management',
    topicId: 'NTC-OS',
    topic: 'Page Replacement (`FIFO` Belady Anomaly vs Stack `LRU`/`OPT`), Clock & Thrashing',
    subtopicId: 'NTC-OS-41',
    subtopic: 'Why `FIFO` Suffers Belady’s Anomaly While `LRU`/`OPT` Do Not & Working-Set Thrashing Control',
    question:
      'In virtual memory paging systems, why is **FIFO** susceptible to **Belady’s Anomaly** while **LRU** and **Belady’s Optimal (`OPT`)** are immune, and how does the OS diagnose/stop **Thrashing**?',
    questionNe:
      'भर्चुअल मेमोरी पेजिङमा **FIFO** एल्गोरिदम **बेलाडीको असङ्गति (`Belady’s Anomaly`)** बाट किन प्रभावित हुन्छ जबकि **LRU र Optimal (`OPT`)** हुँदैनन्, र OS ले **थ्र्यासिङ (`Thrashing`)** कसरी रोक्दछ?',
    options: [
      {
        key: 'A',
        text: '**LRU and OPT are Stack Algorithms** (*pages kept with `k` frames are always a subset of those kept with `k+1` frames — Inclusion Property*), guaranteeing page faults **never increase** with more frames, whereas **FIFO violates inclusion**; **Thrashing** occurs when **`∑ WSSᵢ > available physical frames`** (*CPU utilization plunges as processes spend most time paging*), fixed by **Working-Set / Page-Fault Frequency (`PFF`) local replacement & suspending processes**',
        textNe: '**LRU र OPT “स्ट्याक एल्गोरिदम”** हुन् जसले **Inclusion Property** (*`k` फ्रेममा रहेका पेज `k+1` फ्रेमको उपसमूह हुने*) पालना गर्ने भएकाले फ्रेम बढाउँदा पेज फल्ट कहिल्यै बढ्दैन, तर **FIFO** ले यो नियम पालना गर्दैन; सक्रिय प्रक्रियाहरूको **Working Set योगफल उपलब्ध फ्रेमभन्दा बढी** हुँदा **थ्र्यासिङ** हुन्छ, जसलाई **PFF / Working-Set र केही प्रक्रिया स्व्याप–आउट** गरी रोकिन्छ',
      },
      {
        key: 'B',
        text: 'FIFO runs in O(1) disk seeks while LRU permanently corrupts the TLB on every context switch',
        textNe: 'FIFO ले डिस्क सीक शून्य बनाउँछ तर LRU ले प्रत्येक कन्टेक्स्ट स्विचमा TLB बिगार्छ',
      },
      {
        key: 'C',
        text: 'Thrashing happens when CPU utilization hits 100% because zero page faults occur',
        textNe: 'पेज फल्ट शून्य भएर CPU उपयोग १००% पुग्दा थ्र्यासिङ हुन्छ',
      },
      {
        key: 'D',
        text: 'Adding more programs into RAM always cures thrashing under global FIFO replacement',
        textNe: 'RAM मा थप प्रक्रिया लोड गर्नाले थ्र्यासिङ स्वतः समाधान हुन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Classic OS curve: as Degree of Multiprogramming rises, CPU utilization peaks and then **collapses sharply into Thrashing**. Note OSes approximate `LRU` cheaply via the **Second-Chance / Clock algorithm** (`reference R bit` + `dirty M bit` in **Enhanced Clock**).',
    explanationNe:
      'सक्रिय प्रक्रिया धेरै थप्दा CPU उपयोग अचानक शून्यतिर झर्ने अवस्थालाई **थ्र्यासिङ** भनिन्छ; वास्तविक OS ले महँगो शुद्ध LRU को सट्टा **Clock (`Second-Chance`)** एल्गोरिदम प्रयोग गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Silberschatz — Operating System Concepts (Virtual Memory & Thrashing)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-900',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Operating Systems — Process Lifecycle',
    topicId: 'NTC-OS',
    topic: 'UNIX/Linux `fork()`, `execve()`, Zombie (`Z`) vs Orphan Processes & `wait()` Reaping',
    subtopicId: 'NTC-OS-42',
    subtopic: 'Why Zombies Persist Until `waitpid()`, Copy-on-Write (`CoW`) & `PID 1` Reparenting',
    question:
      'On a Linux server, how do **Zombie (`Z`) processes** differ fundamentally from **Orphan processes**, and why can thousands of un-reaped zombies eventually block new `fork()` calls?',
    questionNe:
      'लिनक्स सर्भरमा **जोम्बी (`Zombie / Z`) प्रक्रिया** र **अर्फन (`Orphan`) प्रक्रिया** बीच के आधारभूत भिन्नता छ, र धेरै जोम्बी जम्मा हुँदा नयाँ `fork()` किन असफल हुन सक्छ?',
    options: [
      {
        key: 'A',
        text: 'Zombies consume 100% of CPU cores executing infinite loops while orphans are killed immediately by hardware',
        textNe: 'जोम्बीले १००% CPU खपत गरी अनन्त लुप चलाउँछ र अर्फन तुरुन्त हार्डवेयरबाट मारिन्छ',
      },
      {
        key: 'B',
        text: 'Calling `kill -9` on a Zombie process immediately deletes its PID entry without touching the parent',
        textNe: 'जोम्बीमाथि `kill -9` चलाउनासाथ प्यारेन्टबिनै तुरुन्त डिलिट हुन्छ',
      },
      {
        key: 'C',
        text: 'Orphan processes always lock every file descriptor across all active root shells',
        textNe: 'अर्फन प्रक्रियाले सबै रुट शेलका फाइल डिस्क्रिप्टर लक गरिदिन्छन्',
      },
      {
        key: 'D',
        text: 'An **Orphan** is a still-running child whose parent exited first—automatically **reparented to `PID 1` (`systemd`/`init`/subreaper)** which reaps it cleanly; a **Zombie** has **already terminated** (*memory/FDs freed*), **cannot be killed by `SIGKILL`**, and retains a **kernel PCB/PID slot (`exit status`)** until its **still-alive parent calls `wait()`/`waitpid()`**—exhausting the system **`PID` table** if left un-reaped',
        textNe: '**अर्फन** भनेको प्यारेन्ट पहिले नै बन्द भएकाले **`PID 1` (`systemd`/`init`)** को जिम्मामा सरेको **जीवित चाइल्ड प्रक्रिया** हो; तर **जोम्बी** पहिले नै **समाप्त भइसकेको** प्रक्रिया हो जसको मेमोरी खाली भए पनि **जीवित प्यारेन्टले `wait()`/`waitpid()` नगरेसम्म कर्नेलमा `PID` र `Exit Status` अड्किइरहन्छ**—र यसलाई `SIGKILL` ले समेत हटाउन नसक्ने हुँदा धेरै जम्मा भए **`PID` तालिका भरिन्छ**',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Exam favorite detail: **`SIGKILL` (`kill -9`)** has **zero effect on a Zombie** because it is *already dead*! To clear zombies without rebooting, fix/signal (`SIGCHLD`) or terminate the **parent process** so `PID 1` adopts and reaps them.',
    explanationNe:
      'महत्त्वपूर्ण बुँदा: जोम्बी पहिले नै मरेको हुँदा **`kill -9` ले जोम्बी हट्दैन**; कि त प्यारेन्टले **`waitpid()`** गर्नुपर्छ वा **प्यारेन्टलाई बन्द** गरेपछि `PID 1` ले रिप गर्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Kerrisk — The Linux Programming Interface (`fork`, `waitpid`, Zombies)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-901',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Computer Architecture',
    topicId: 'NTC-ARC',
    topic: 'Out-of-Order Execution (`ROB` + Register Renaming) & Speculative Side Channels (`Spectre`)',
    subtopicId: 'NTC-ARC-35',
    subtopic: 'Eliminating `WAR`/`WAW` Hazards via Renaming, In-Order Commit & Transient Cache Footprints',
    question:
      'In modern superscalar **Out-of-Order (`OoO`) CPUs** using **Tomasulo’s algorithm + Reorder Buffer (`ROB`)**, how do **register renaming** and **speculative execution** interact to cause **Spectre-class transient vulnerabilities**?',
    questionNe:
      '**टोमासुलो एल्गोरिदम र Reorder Buffer (`ROB`)** प्रयोग गर्ने आधुनिक **Out-of-Order (`OoO`) CPU** मा **रजिस्टर रिनेमिङ** र **स्पेकुलेटिभ एक्जिक्युसन** ले कसरी कार्यसम्पादन बढाउँछन् र **स्पेक्टर (`Spectre`)** जस्ता साइड–च्यानल कमजोरी निम्त्याउँछन्?',
    options: [
      {
        key: 'A',
        text: 'Register renaming slows the clock to 1 MHz while ROB flushes L1 cache to disk on every branch',
        textNe: 'रजिस्टर रिनेमिङले क्लक १ MHz मा झार्छ र हरेक ब्रान्चमा L1 क्यास डिस्कमा सार्छ',
      },
      {
        key: 'B',
        text: '**Register renaming** eliminates false **`WAR` and `WAW` dependencies**, allowing independent instructions to execute out-of-order across branches speculatively while the **`ROB` ensures precise exceptions & in-order architectural commit**; however, **squashed mispredicted instructions leave behind persistent microarchitectural side effects in CPU L1 caches/TLBs** measurable via timing attacks (**Flush+Reload**)',
        textNe: '**रजिस्टर रिनेमिङ** ले कृत्रिम **`WAR` र `WAW` निर्भरता** हटाएर स्वतन्त्र निर्देशनहरू क्रमबाहिर चलाउँछ र **`ROB`** ले सही क्रममा आर्किटेक्चरल कमिट सुनिश्चित गर्दछ; तर **गलत अनुमान भई रद्द (`Squash`) गरिएका स्पेकुलेटिभ निर्देशनले L1 क्यास/TLB मा छोड्ने समय–आधारित छाप (`Flush+Reload`)** बाट **Spectre** जस्ता आक्रमण सम्भव हुन्छन्',
      },
      {
        key: 'C',
        text: 'ROB executes instructions strictly one per 100 cycles with zero branch prediction',
        textNe: 'ROB ले ब्रान्च प्रेडिक्सनबिना प्रति १०० साइकल एक निर्देशन मात्र चलाउँछ',
      },
      {
        key: 'D',
        text: 'True RAW data dependencies are completely eliminated by disabling virtual memory',
        textNe: 'भर्चुअल मेमोरी बन्द गर्नाले वास्तविक RAW डेटा निर्भरता पूर्णतः हट्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember the 3 Data Hazards: **RAW** (*true dependency — cannot be renamed away!*), **WAR** (*anti-dependency*) and **WAW** (*output dependency*) — both false name dependencies eliminated by **register renaming** into physical/ROB registers! **Meltdown** exploits out-of-order exception deferral; **Spectre** exploits branch/bounds misprediction.',
    explanationNe:
      '**WAR** र **WAW** कृत्रिम नाम–निर्भरता हुन् जसलाई **रजिस्टर रिनेमिङ** ले हटाउँछ, तर **RAW** वास्तविक डेटा निर्भरता हो; अनि रद्द गरिएका स्पेकुलेटिभ अपरेसनले **CPU क्यासमा छोड्ने छाप** नै Spectre को आधार हो।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Hennessy & Patterson — Computer Architecture: Quantitative Approach',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-902',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Database Systems — Query Processing',
    topicId: 'NTC-DB',
    topic: 'Physical Join Algorithms (`Nested-Loop`, `Sort-Merge`, `Hash Join`) & Covering Indexes',
    subtopicId: 'NTC-DB-41',
    subtopic: 'Equi-Join Cost Complexity, Memory Partitioning (`Grace Hash Join`) & Index-Only Scans',
    question:
      'When joining two large unsorted tables `R` (`M` pages) and `S` (`N` pages) on an **equi-join (`R.a = S.b`)** with **no usable indexes** and `B` memory buffers (`B < M, N`), why does a query optimizer favor **Grace Hash Join** over **Block Nested-Loop Join**?',
    questionNe:
      'इन्डेक्स नभएका दुई ठूला अनसोर्टेड तालिका `R` (`M` पेज) र `S` (`N` पेज) बीच **`R.a = S.b` (Equi-Join)** गर्दा र मुख्य मेमोरी `B` सानो हुँदा क्वेरी अप्टिमाइजरले **Block Nested-Loop** भन्दा **Grace Hash Join** किन छान्दछ?',
    options: [
      {
        key: 'A',
        text: 'Grace Hash Join requires sorting both tables into alphabetical ASCII order before hashing',
        textNe: 'Grace Hash Join ले दुवै तालिकालाई पहिले ASCII वर्णानुक्रममा सर्ट गर्नैपर्दछ',
      },
      {
        key: 'B',
        text: 'Block Nested-Loop scans both tables in `O(1)` disk transfers regardless of table size',
        textNe: 'Block Nested-Loop ले तालिका जत्रो भए पनि `O(१)` डिस्क ट्रान्सफर मात्र गर्छ',
      },
      {
        key: 'C',
        text: '**Block Nested-Loop** requires **`O(M + (M·N)/B)` I/Os** (*quadratic growth*), whereas **Grace Hash Join** uses two hash functions to **partition `R` and `S` into bucket pairs on disk** and probes matching buckets in RAM in **`3(M + N)` linear I/Os** (*provided `B > √(min(M,N))`*); additionally, a **Covering (`Index-Only`) Index** satisfies queries from the B+ Tree leaf without touching heap pages',
        textNe: '**Block Nested-Loop** मा I/O लागत **`O(M + (M·N)/B)`** (*वर्गीय वृद्धि*) हुन्छ, तर **Grace Hash Join** ले ह्यास फंसनमार्फत दुवै तालिकालाई डिस्क बकेटमा विभाजन गरी **`३(M + N)` रैखिक I/O** मै मिलान पूरा गर्छ; साथै **Covering Index** भएमा हिप टेबल नछोई B+ ट्री पातबाटै **Index-Only Scan** सम्भव हुन्छ',
      },
      {
        key: 'D',
        text: 'Hash Joins can evaluate non-equi inequality predicates (`R.a < S.b`) faster than Sort-Merge Join',
        textNe: 'Hash Join ले असमानता सर्त (`R.a < S.b`) Sort-Merge भन्दा छिटो मूल्याङ्कन गर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Important SQL optimizer rule: **Hash Join** works **ONLY for equality (`=`) joins**; for **range/inequality (`<, >, BETWEEN`)** or already-sorted outputs (`ORDER BY`), **Sort-Merge Join** wins; for **tiny outer + indexed inner**, **Index Nested-Loop Join** is optimal!',
    explanationNe:
      '**Hash Join** केवल **बराबर (`=`)** जोइनमा मात्र काम गर्छ; **रेंज (`<, >`)** वा पहिले नै क्रमबद्ध डेटामा **Sort-Merge Join** र सानो बाहिरी + इन्डेक्स्ड भित्री तालिकामा **Index Nested-Loop** उत्कृष्ट हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ramakrishnan & Gehrke — Database Management Systems (Query Evaluation)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-903',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Distributed Systems & Storage',
    topicId: 'NTC-SYS',
    topic: 'Dynamo-Style Leaderless Replication — Quorums (`R + W > N`), Sloppy Quorums & Anti-Entropy',
    subtopicId: 'NTC-SYS-46',
    subtopic: 'Why `R + W > N` Guarantees Overlap, Merkle Trees & Concurrent Sibling Resolution',
    question:
      'In a **leaderless replicated key-value store** (`N = 5` replicas, like Amazon Dynamo / Apache Cassandra) configured with `W = 3` and `R = 3`, what guarantees and edge hazards arise?',
    questionNe:
      '`N = 5` रेप्लिका भएको **लिडरविहीन वितरित डेटाबेस** (*जस्तै Dynamo / Cassandra*) मा `W = 3` र `R = 3` सेट गर्दा कस्तो ग्यारेन्टी प्राप्त हुन्छ र अझै कुन सूक्ष्म जोखिम बाँकी रहन्छ?',
    options: [
      {
        key: 'A',
        text: 'Since **`W + R = 6 > 5`**, every read quorum **overlaps at least one node (`W + R − N ≥ 1`)** holding the latest write, aided by **Read Repair** and **Merkle Tree anti-entropy**; however, **concurrent writes without total ordering (`LWW` clock skew) or Sloppy Quorums (`hinted handoff` during partitions)** can still cause **stale reads or sibling conflicts** requiring **Version Vectors / Dotted Version Vectors**',
        textNe: '**`W + R = 6 > 5`** भएकाले हरेक रिड क्वोरममा पछिल्लो राइट भएको **कम्तीमा एक नोड पर्दछ (`W + R − N ≥ १`)** जसलाई **Read Repair** र **Merkle Tree** ले सिङ्क गर्छन्; तर **समकालिक राइट (Clock Skew / LWW)** वा नेटवर्क विभाजनमा **Sloppy Quorum (`Hinted Handoff`)** प्रयोग हुँदा अझै **असङ्गति/पुर्खा द्वन्द्व** आउन सक्ने भएकाले **Version Vectors** चाहिन्छ',
      },
      {
        key: 'B',
        text: '`W + R > N` makes the system 100% immune to network partitions while remaining Linearizable at zero latency',
        textNe: '`W + R > N` ले शून्य विलम्बतामै पूर्ण लिनियराइजेबिलिटी र पार्टिसन सहनशीलता दुवै दिन्छ',
      },
      {
        key: 'C',
        text: 'Merkle Trees require transferring the entire terabyte database over the network on every read',
        textNe: 'Merkle Tree ले प्रत्येक रिडमा पूरै टेराबाइट डेटाबेस नेटवर्कमा पठाउन बाध्य पार्छ',
      },
      {
        key: 'D',
        text: 'Sloppy Quorums block all writes whenever even 1 of the 5 nodes goes offline',
        textNe: '५ मध्ये १ नोड अफलाइन हुनासाथ Sloppy Quorum ले सबै राइट पूर्णतः रोक्दछ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Kleppmann DDIA classic trap: Even when **`W + R > N`**, **Dynamo-style quorums are NOT strictly Linearizable** by default (due to sloppy quorums, concurrent write races, and read-repair absence when reads fail to return latest version to all nodes)! **Merkle trees** compare **hash ranges** to detect divergent keys in **`O(log N)`**.',
    explanationNe:
      'महत्त्वपूर्ण: **`W + R > N`** हुँदाहुँदै पनि *Sloppy Quorum* वा *Concurrent Write* का कारण लिडरविहीन प्रणाली सधैँ **Linearizable** नहुन सक्छ; **Merkle Tree** ले पूरा डेटा नपठाई ह्यास तुलनाबाट फरक कीहरू छिटो पत्ता लगाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Kleppmann — Designing Data-Intensive Applications (Leaderless Replication)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-904',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Data Structures & Algorithms',
    topicId: 'NTC-ALG',
    topic: 'Shortest Path & MST Algorithms — Dijkstra, Bellman–Ford, Floyd–Warshall & Kruskal',
    subtopicId: 'NTC-ALG-31',
    subtopic: 'Handling Negative Edge Weights, Negative-Weight Cycles & Sparse vs Dense Graph Complexity',
    question:
      'Which statement accurately distinguishes the applicability and worst-case asymptotic runtime (`V` vertices, `E` edges) of classic **graph shortest-path and MST algorithms**?',
    questionNe:
      'ग्राफमा **न्यूनतम पथ (`Shortest Path`)** र **Minimum Spanning Tree (`MST`)** पत्ता लगाउने प्रमुख एल्गोरिदमहरूको प्रयोग र समय जटिलता (**`V` नोड, `E` एज**) बारे कुन भनाइ **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Dijkstra’s algorithm correctly finds shortest paths even when edges carry negative weights and negative cycles',
        textNe: 'ऋणात्मक तौल र ऋणात्मक चक्र भएका ग्राफमा समेत डाइक्स्ट्रा एल्गोरिदमले सधैँ सही उत्तर दिन्छ',
      },
      {
        key: 'B',
        text: 'Floyd–Warshall runs in `O(V + E)` using a single BFS queue on weighted directed graphs',
        textNe: 'फ्लोइड–वार्सल एल्गोरिदम तौलसहितको ग्राफमा एकल BFS बाट `O(V + E)` समयमै चल्दछ',
      },
      {
        key: 'C',
        text: 'Kruskal’s MST algorithm works exclusively on directed acyclic graphs and ignores edge sorting',
        textNe: 'क्रुस्कल एल्गोरिदम एज सर्ट नगरी डिरेक्टेड एसाइक्लिक ग्राफमा मात्र चल्दछ',
      },
      {
        key: 'D',
        text: '**Dijkstra** (*binary heap*) runs in **`O((V + E) log V)`** but **requires non-negative edge weights**; **Bellman–Ford** handles **negative weights and detects negative cycles** in **`O(V·E)`**; **Floyd–Warshall** computes **all-pairs shortest paths** in **`O(V³)`**; and **Kruskal’s MST** sorts edges + uses **Disjoint-Set (`Union-Find` with path compression)** in **`O(E log E)`**',
        textNe: '**डाइक्स्ट्रा** (*बाइनरी हिप*) **`O((V + E) log V)`** मा चल्छ तर **अ–ऋणात्मक एज** अनिवार्य चाहिन्छ; **बेलम्यान–फोर्ड** ले **`O(V·E)`** मा **ऋणात्मक एज र ऋणात्मक चक्र पत्ता लगाउँछ**; **फ्लोइड–वार्सल** ले **`O(V³)`** मा **सबै जोडीको न्यूनतम पथ** निकाल्छ; र **क्रुस्कल MST** ले **`O(E log E)`** मा **Union–Find** प्रयोग गर्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **DAG Shortest Path**: topological sort + single-pass relaxation runs in **`O(V + E)`** (*even with negative weights*!). And in **Union-Find** with both **Union by Rank/Size + Path Compression**, amortized cost per operation is **`O(α(V))`**, the inverse Ackermann function.',
    explanationNe:
      'थप बुँदा: **DAG** मा ऋणात्मक तौल भए पनि टोपोलोजिकल सर्टबाट **`O(V + E)`** मै न्यूनतम पथ निस्कन्छ; र **Union–Find** को अमोर्टाइज्ड लागत **`O(α(V))`** हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'CLRS — Introduction to Algorithms (Shortest Paths & Minimum Spanning Trees)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-905',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Algorithms & Complexity Theory',
    topicId: 'NTC-ALG',
    topic: '`P`, `NP`, `NP-Complete`, Pseudo-Polynomial `0/1 Knapsack` vs Greedy Fractional Knapsack',
    subtopicId: 'NTC-ALG-32',
    subtopic: 'Why `O(nW)` DP Is Not True Polynomial Time in Input Bit-Length & Cook–Levin `SAT`',
    question:
      'Why does **0/1 Knapsack** qualify as **weakly `NP-hard`** with an **`O(n·W)` Dynamic Programming** algorithm, whereas **Fractional Knapsack** admits an exact **`O(n log n)` Greedy** solution?',
    questionNe:
      '**०/१ न्यापस्याक (`0/1 Knapsack`)** समस्या **`O(n·W)` डाइनामिक प्रोग्रामिङ** समाधान हुँदाहुँदै पनि किन **Weakly `NP-hard`** मानिन्छ, जबकि **Fractional Knapsack** को ठ्याक्कै उत्तर **`O(n log n)` ग्रिडी** विधिबाट आउँछ?',
    options: [
      {
        key: 'A',
        text: 'Because `O(n·W)` is genuinely faster than `O(n log n)` for 1024-bit integer capacities `W`',
        textNe: 'किनकि `१०२४–बिट` क्षमता `W` हुँदा `O(n·W)` लागत `O(n log n)` भन्दा छिटो हुन्छ',
      },
      {
        key: 'B',
        text: 'In **Fractional Knapsack**, items are infinitely divisible so greedy sorting by **value-to-weight ratio (`vᵢ/wᵢ`)** guarantees optimality (`O(n log n)`); in **0/1 Knapsack**, items cannot be split (*greedy fails!*), and its DP runtime **`O(n·W)` is *pseudo-polynomial*** because capacity **`W`** takes only **`log₂ W` bits** to encode—making `O(n·2ᵇ)` **exponential in input bit-length**',
        textNe: '**Fractional Knapsack** मा वस्तु टुक्र्याउन मिल्ने भएकाले **`vᵢ/wᵢ` अनुपात** का आधारमा सर्ट गर्ने ग्रिडी विधि सधैँ सटीक (`O(n log n)`) हुन्छ; तर **०/१ न्यापस्याक** मा वस्तु टुक्र्याउन नमिल्ने हुँदा ग्रिडी असफल हुन्छ र यसको **`O(n·W)`** समय क्षमता **`W` को बिट–लम्बाइ (`log₂ W`)** को तुलनामा घातीय (**Pseudo-polynomial**) भएकाले यो *Weakly NP-hard* हो',
      },
      {
        key: 'C',
        text: 'Cook–Levin theorem proved that `P = NP` using 0/1 Knapsack reductions in 1971',
        textNe: 'कुक–लेभिन प्रमेयले ०/१ न्यापस्याक प्रयोग गरी सन् १९७१ मा `P = NP` प्रमाणित गर्‍यो',
      },
      {
        key: 'D',
        text: 'NP-Complete problems cannot even have their candidate solutions verified in polynomial time',
        textNe: 'NP-Complete समस्याको दिइएको समाधान पोलिनोमियल समयमा जाँच गर्न समेत सकिँदैन',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Crisp complexity definitions: **`NP`** = verifiable in poly-time (`P ⊆ NP`); **`NP-Hard`** = at least as hard as every problem in `NP` (*may not even be in NP!*); **`NP-Complete`** = **`NP ∩ NP-Hard`** (`SAT`, `3-SAT`, `TSP Decision`, `Vertex Cover`, `0/1 Knapsack Decision`).',
    explanationNe:
      'सटीक वर्गीकरण: **`NP`** = समाधान पोलिनोमियल समयमा जाँच्न सकिने; **`NP-Complete`** = **`NP`** भित्रै पर्ने र अरू सबै NP लाई रिड्युस गर्न सकिने (`SAT`, `3-SAT`, `Vertex Cover`)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'CLRS / Sipser — Theory of Computation (`P`, `NP`, `NP-Completeness`)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-906',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Compiler Design',
    topicId: 'NTC-SW',
    topic: 'Parsing Power (`LL(1)` vs `LALR(1)` vs `LR(1)`), `SSA` Form (`Φ` Nodes) & Register Allocation',
    subtopicId: 'NTC-SW-35',
    subtopic: 'Why Left Recursion Breaks `LL(1)`, Static Single Assignment & Chaitin Graph Coloring',
    question:
      'Across compiler front-end and back-end design, which pair of facts accurately characterizes **top-down vs bottom-up parsing** and **Static Single Assignment (`SSA`) + register allocation**?',
    questionNe:
      'कम्पाइलरको फ्रन्ट–एन्ड (**Parsing**) र ब्याक–एन्ड (**Code Optimization & Register Allocation**) सम्बन्धी कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: '`LL(1)` parsers handle ambiguous left-recursive grammars natively while `LR(1)` parsers reject all arithmetic',
        textNe: '`LL(1)` पार्सरले लेफ्ट–रिकर्सन स्वतः चलाउँछ तर `LR(1)` ले अङ्कगणित अस्वीकार गर्छ',
      },
      {
        key: 'B',
        text: 'SSA allows each variable to be reassigned unlimited times inside the same basic block without Φ functions',
        textNe: 'SSA रूपले एउटै भेरिएबललाई Φ फंसनबिनै असीमित पटक पुनः असाइन गर्न दिन्छ',
      },
      {
        key: 'C',
        text: 'Top-down **`LL(1)`** predictive parsers **cannot handle left-recursive grammars** (*unlike bottom-up **`LALR(1)` / `LR(1)`** shift-reduce parsers, which recognize strictly larger deterministic context-free sets*); in the optimizer back-end, **`SSA` guarantees every variable has exactly one definition** (*merging control-flow paths via **`Φ` (Phi) nodes***, simplifying dead-code/constant propagation), and **register allocation maps the interference graph via `k`-coloring** (*spilling when `degree ≥ k`*)',
        textNe: 'टप–डाउन **`LL(1)`** पार्सरले **लेफ्ट–रिकर्सन** चलाउन सक्दैन तर बटम–अप **`LALR(1)/LR(1)`** शिफ्ट–रिड्युस पार्सरले चलाउँछ; ब्याक–एन्डमा **`SSA`** रूपले प्रत्येक भेरिएबल केवल **एकपटक परिभाषित** हुने नियम (*ब्रान्च जोड्न **`Φ` नोड***) राखी अप्टिमाइजेसन सरल बनाउँछ र **रजिस्टर अलोकेसन** मा **इन्टरफिरेन्स ग्राफ `k`-कलरिङ** (*अपर्याप्त हुँदा स्पिलिङ*) प्रयोग गरिन्छ',
      },
      {
        key: 'D',
        text: 'Lexical analysis parses nested HTML/parenthesis matching using a finite automaton without a stack',
        textNe: 'लेक्सिकल एनालाइजरले स्ट्याकबिना नै अनन्त नेस्टेड कोष्ठक जाँच्न सक्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Classic Automata & Compiler hierarchy: **`LL(1)` ⊂ `LR(0)` ⊂ `SLR(1)` ⊂ `LALR(1)` ⊂ `LR(1)`** (*strictly greater deterministic CFG coverage in bottom-up LR!*). Modern IRs (**LLVM IR**, **GCC GIMPLE**) all rely on **SSA**!',
    explanationNe:
      'पार्सिङ क्षमताको बढ्दो क्रम: **`LL(1) < SLR(1) < LALR(1) < LR(1)`**; र आधुनिक कम्पाइलर (**LLVM/GCC**) ले मध्यवर्ती अप्टिमाइजेसनका लागि **`SSA`** र **`k`-कलरिङ** प्रयोग गर्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Aho, Lam, Sethi & Ullman — Compilers (Dragon Book)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-907',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Cybersecurity & PKI',
    topicId: 'NTC-SEC',
    topic: 'PKI Revocation (`CRL` vs `OCSP Stapling`), Certificate Transparency (`CT`) & `HSTS`',
    subtopicId: 'NTC-SEC-35',
    subtopic: 'Why `OCSP Stapling` Beats Classic `CRL`/`OCSP` Polling & Public `SCT` Audit Logs',
    question:
      'In modern enterprise **TLS/PKI deployments**, why has **`OCSP Stapling`** (*paired with **Certificate Transparency `CT`** and **`HSTS`** *) largely superseded client-side **`CRL` downloads** and direct **`OCSP` queries**?',
    questionNe:
      'आधुनिक **TLS/PKI** सुरक्षामा क्लाइन्टले सिधै **`CRL` डाउनलोड** वा **`OCSP` क्वेरी** गर्नुको सट्टा **`OCSP Stapling`** (*र **Certificate Transparency `CT`** तथा **`HSTS`** *) किन मानक बनाइएको छ?',
    options: [
      {
        key: 'A',
        text: '**`OCSP Stapling`** lets the **web server periodically fetch and attach (`staple`) its own CA-signed timestamped revocation proof** inside the TLS handshake—eliminating extra client round-trips, **CA tracking privacy leaks**, and soft-fail revocation gaps; **`CT`** forces CAs to log every issued certificate in **public append-only Merkle logs (`SCT`)** to spot rogue certs; and **`HSTS`** prevents **SSL-stripping downgrade** attacks',
        textNe: '**`OCSP Stapling`** मा वेब सर्भर आफैँले CA बाट हस्ताक्षरित ताजा **रद्द नभएको प्रमाणपत्र स्थिति (`Staple`)** TLS ह्यान्डसेकमै पठाउँदा क्लाइन्टको **अतिरिक्त ल्याटेन्सी, गोपनीयता चुहावट र Soft-fail कमजोरी** हट्दछन्; **`CT`** ले अनधिकृत प्रमाणपत्र रोक्न सार्वजनिक **Merkle लग (`SCT`)** अनिवार्य गर्छ; र **`HSTS`** ले **SSL-stripping डाउनग्रेड** रोक्दछ',
      },
      {
        key: 'B',
        text: 'OCSP Stapling disables asymmetric X.509 certificates so browsers accept self-signed HTTP traffic',
        textNe: 'OCSP Stapling ले X.५०९ प्रमाणपत्र हटाई सादा HTTP लाई स्वतः विश्वासयोग्य बनाउँछ',
      },
      {
        key: 'C',
        text: 'Certificate Transparency publishes every server’s private RSA/ECDSA signing key on GitHub',
        textNe: 'Certificate Transparency ले प्रत्येक सर्भरको प्राइभेट की सार्वजनिक गरिदिन्छ',
      },
      {
        key: 'D',
        text: 'HSTS forces browsers to downgrade HTTPS URLs down to plaintext Telnet on port 23',
        textNe: 'HSTS ले ब्राउजरलाई HTTPS बाट पोर्ट २३ को टेल्नेटमा झार्न बाध्य पार्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Recall the **privacy & DoS flaw of classic OCSP**: every time a browser visits `example.com`, it phones the CA’s OCSP server—revealing user browsing history and failing open (`soft-fail`) if an attacker blocks the CA! **OCSP Stapling (`TLS CertificateStatus` extension)** + **`Must-Staple`** solves both.',
    explanationNe:
      'परम्परागत **OCSP** मा ब्राउजरले प्रत्येक पटक CA सर्भर सोध्नुपर्दा प्रयोगकर्ताको भ्रमण इतिहास चुहिने र ब्लक हुँदा `Soft-fail` हुने समस्या **OCSP Stapling** ले समाधान गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'RFC 6066 (OCSP Stapling), RFC 6962 (CT) & RFC 6797 (HSTS)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-908',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Application Security',
    topicId: 'NTC-SEC',
    topic: 'OWASP Web Defenses — SQLi, XSS (`CSP`), CSRF (`SameSite`) & Cloud `SSRF` (`IMDSv2`)',
    subtopicId: 'NTC-SEC-36',
    subtopic: 'Distinguishing Structural Data/Code Separation, Origin Tokens & Cloud Metadata Protection',
    question:
      'Which matching of **OWASP Top-10 web vulnerability** to its **primary architectural defense** is **100% accurate**?',
    questionNe:
      '**OWASP Top-10 वेब सुरक्षा कमजोरी** र तिनलाई रोक्ने **प्रमुख रक्षात्मक उपाय** बीचको कुन जोडा **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'SQL Injection is best prevented solely by stripping hyphens on the browser client with JavaScript',
        textNe: 'SQL इन्जेक्सन केवल क्लाइन्ट साइडमा जाभास्क्रिप्टले ड्यास हटाएर रोकिन्छ',
      },
      {
        key: 'B',
        text: '**SQLi** → **Parameterized Queries / Prepared Statements** (*separating SQL syntax from bound parameters*); **XSS** → **Context-Aware Output Encoding + strict `Content-Security-Policy (CSP)`** (*nonces/hashes*); **CSRF** → **`SameSite=Lax/Strict` cookies + synchronizer CSRF tokens**; and **Cloud `SSRF`** → **Egress allowlists + `IMDSv2` session tokens** blocking unauthenticated access to **`169.254.169.254`**',
        textNe: '**SQLi** → **Parameterized Queries / Prepared Statements** (*कोड र डेटा अलग*); **XSS** → **Context-Aware आउटपुट एन्कोडिङ + कडा `CSP`**; **CSRF** → **`SameSite` कुकी + Anti-CSRF टोकन**; र **क्लाउड `SSRF`** → **एग्रेस ह्वाइटलिस्ट + `IMDSv2`** जसले **`१६९.२५४.१६९.२५४`** मेटाडेटा पहुँच रोक्छ',
      },
      {
        key: 'C',
        text: 'Setting `HttpOnly` on a cookie permanently prevents CSRF attacks without SameSite or tokens',
        textNe: 'कुकीमा `HttpOnly` राख्नासाथ टोकन र SameSite बिना नै CSRF पूर्णतः रोकिन्छ',
      },
      {
        key: 'D',
        text: 'Encrypting the database with Base64 encoding prevents XSS script execution inside HTML DOM',
        textNe: 'डेटाबेसमा Base64 राख्नाले HTML DOM भित्र XSS चल्न असम्भव हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Classic security trap in **Option C**: **`HttpOnly`** blocks **JavaScript (`document.cookie`)** from reading cookies (*mitigating **XSS** session theft*), NOT **CSRF** (*because the browser still sends `HttpOnly` cookies automatically on cross-site requests unless **`SameSite` + CSRF tokens** are enforced*!).',
    explanationNe:
      'सावधानी: **`HttpOnly`** ले **XSS** बाट जाभास्क्रिप्टलाई कुकी पढ्न मात्र रोक्छ, **CSRF** रोक्दैन! CSRF रोक्न **`SameSite` कुकी** र **CSRF टोकन** अनिवार्य चाहिन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'OWASP Top 10 & Cheat Sheet Series (SQLi, XSS, CSRF, SSRF)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-909',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Cloud-Native & SRE Engineering',
    topicId: 'NTC-SYS',
    topic: 'Service Mesh (`Sidecar` vs `eBPF` Ambient), OpenTelemetry Tracing & `SLI`/`SLO`/`SLA`',
    subtopicId: 'NTC-SYS-47',
    subtopic: 'W3C `traceparent` Propagation, Envoy Overhead vs Kernel Dataplane & Error Budgets',
    question:
      'In **Site Reliability Engineering (SRE)** and **Kubernetes microservice observability**, how do **`SLI`/`SLO`/`SLA`** Error Budgets and **OpenTelemetry Distributed Tracing** guide production operations?',
    questionNe:
      '**Site Reliability Engineering (SRE)** र **कुबरनेटिज माइक्रोसर्भिस अब्जर्भेबिलिटी** मा **`SLI`/`SLO`/`SLA` इरर बजेट** र **OpenTelemetry वितरित ट्रेसिङ** ले सञ्चालन निर्णयलाई कसरी मार्गदर्शन गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'An SLA is an internal developer metric while an SLI is a financial penalty contract signed with customers',
        textNe: 'SLA आन्तरिक डेभलपर मापन हो भने SLI ग्राहकसँगको आर्थिक जरिवाना सम्झौता हो',
      },
      {
        key: 'B',
        text: 'Distributed tracing eliminates the need for metrics or logs by deleting HTTP headers across calls',
        textNe: 'वितरित ट्रेसिङले HTTP हेडर मेटाएर मेट्रिक्स र लगको आवश्यकता हटाउँछ',
      },
      {
        key: 'C',
        text: '**`SLI`** measures live service health (*e.g., `p99` latency < 200ms*), **`SLO`** sets the stricter internal target (*e.g., `99.95%` -> **`0.05%` Error Budget** governing feature velocity vs stability freezes*), and **`SLA`** is the binding customer contract (`99.9%`); meanwhile **OpenTelemetry** propagates **W3C `traceparent` (`TraceID` + `ParentSpanID`)** across microservices to reconstruct end-to-end request waterfall latencies',
        textNe: '**`SLI`** ले प्रत्यक्ष सेवा अवस्था (*जस्तै `p99` ल्याटेन्सी*) नाप्छ, **`SLO`** ले कडा आन्तरिक लक्ष्य (*जस्तै `९९.९५%` -> **`०.०५%` इरर बजेट***) तोकी नयाँ फिचर र स्थिरताबीच सन्तुलन राख्छ, र **`SLA`** ग्राहकसँगको बाध्यकारी सम्झौता हो; अनि **OpenTelemetry** ले **W3C `traceparent` (`TraceID/SpanID`)** मार्फत पूरै अनुरोध पथ र ढिलाइ पहिचान गर्दछ',
      },
      {
        key: 'D',
        text: 'Sidecar proxies run exclusively inside user web browsers rather than inside Kubernetes pods',
        textNe: 'साइडकार प्रोक्सी कुबरनेटिज पोडभित्र होइन केवल प्रयोगकर्ताको ब्राउजरमा चल्दछन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Rule of thumb: **SLO is ALWAYS tighter than SLA** (*e.g., `SLO = 99.95%`, `SLA = 99.90%`*) so engineering triggers freeze/remediation *before* violating customer SLA penalties! Also note **Cilium `eBPF` / Istio Ambient Mesh** reduce per-pod sidecar CPU/memory overhead.',
    explanationNe:
      'आधारभूत SRE नियम: ग्राहक **SLA** उल्लङ्घन हुनुअगावै सचेत हुन आन्तरिक **SLO सधैँ SLA भन्दा कडा** राखिन्छ; र `eBPF` ले साइडकार प्रोक्सीको भार घटाउँछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Google SRE Book & OpenTelemetry / CNCF Cloud Native Architecture',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
  {
    id: 'NTC-L7-910',
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: 'Wireless & RF Engineering',
    topicId: 'NTC-TEL',
    topic: 'Multipath Fading (`Rayleigh` vs `Rician`), Diversity & `MIMO` Spatial Multiplexing vs `STBC`',
    subtopicId: 'NTC-TEL-91',
    subtopic: 'NLOS vs LOS `K`-Factor, Coherence Bandwidth & Multiplexing Rank vs Diversity Gain',
    question:
      'In wireless multipath channels, how do **Rayleigh** vs **Rician fading** differ, and how do **Alamouti Space-Time Block Coding (`STBC`)** vs **Spatial Multiplexing `MIMO`** exploit multiple antennas differently?',
    questionNe:
      'ताररहित मल्टीपाथ च्यानलमा **रेली (`Rayleigh`)** र **राइसियन (`Rician`) फेडिङ** बीच के फरक छ, र बहु–एन्टेना प्रणालीमा **Alamouti `STBC`** र **Spatial Multiplexing `MIMO`** ले कसरी फरक लाभ प्रदान गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Rayleigh fading requires an unobstructed Line-of-Sight (`LoS`) microwave dish while Rician requires underground tunnels',
        textNe: 'रेली फेडिङमा सिधा LoS अनिवार्य हुन्छ भने राइसियन भूमिगत सुरुङमा मात्र हुन्छ',
      },
      {
        key: 'B',
        text: 'A `2×2` MIMO system doubles peak data throughput ONLY in a pure Line-of-Sight desert with zero reflections',
        textNe: '`२×२` MIMO ले प्रतिबिम्ब शून्य भएको खुला मरुभूमिमा मात्र थ्रुपुट दोब्बर बनाउँछ',
      },
      {
        key: 'C',
        text: 'Coherence bandwidth shrinks to 0 Hz when delay spread equals zero',
        textNe: 'डिले स्प्रेड शून्य हुँदा कोहेरेन्स ब्यान्डविड्थ ० Hz मा झर्दछ',
      },
      {
        key: 'D',
        text: '**Rayleigh fading** models **pure Non-Line-of-Sight (`NLOS`)** multipath envelopes (`K = 0`), whereas **Rician fading** includes a **dominant Line-of-Sight (`LoS`) component** (`Rician K-factor > 0`); **`STBC` (`2×1` Alamouti)** transmits redundant orthogonal copies to maximize **diversity gain (SNR/reliability)**, whereas **Spatial Multiplexing `MIMO`** transmits **independent data streams** across rich scattering paths (`rank ≤ min(Nₜ, Nᵣ)`) to multiply **peak capacity**',
        textNe: '**रेली फेडिङ** ले **LoS नभएको (`NLOS`, `K = ०`)** घना मल्टीपाथ अवस्था र **राइसियन फेडिङ** ले **बलियो LoS किरणसहित (`K > ०`)** को अवस्था जनाउँछ; **`STBC` (आलामाउटी)** ले विश्वसनीयता (**Diversity Gain**) बढाउन दोहोरो कोडेड सिग्नल पठाउँछ भने **Spatial Multiplexing `MIMO`** ले समृद्ध मल्टीपाथ च्यानल (`Rank ≤ min(Nₜ, Nᵣ)`) प्रयोग गरी समानान्तर स्वतन्त्र डेटा स्ट्रिमबाट **क्षमता (Throughput)** गुणात्मक रूपमा बढाउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Key RF relationships: **Delay Spread (`τ_rms`) ↔ Coherence Bandwidth (`B_c ≈ 1 / 5τ_rms`)** (*if signal BW > `B_c` → **Frequency-Selective Fading**, cured by OFDM!*) and **Doppler Spread (`f_d`) ↔ Coherence Time (`T_c`)** (*if symbol time > `T_c` → **Fast Fading**!*). Rich scattering actually *helps* MIMO Spatial Multiplexing achieve full channel rank!',
    explanationNe:
      'RF सूत्र: सिग्नल ब्यान्डविड्थ **`B_c` (`≈ १/५τ_rms`)** भन्दा ठूलो भए **Frequency-Selective Fading** हुन्छ (जसलाई **OFDM** ले समाधान गर्छ); र समृद्ध मल्टीपाथले नै MIMO को च्यानल रयाङ्क बढाउँछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Tse & Viswanath / Goldsmith — Wireless Communications (Fading & MIMO)',
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  },
];
