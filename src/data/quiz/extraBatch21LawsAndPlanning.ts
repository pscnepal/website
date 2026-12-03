import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH21_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-583',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Correctional Governance',
    post: 'Section Officer / Prison Administration target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COR',
    topic: 'Modern Correctional Reform — Prisons Act, 2079 BS',
    subtopicId: 'LAW-COR-01',
    subtopic: 'Open Prisons, Parole/Probation, Segregated Detention & Rehabilitation',
    question:
      'Replacing the legacy 2019 BS statute, which transformative correctional reforms does Nepal’s **Prisons Act, 2079 BS (कारागार ऐन, २०७९)** introduce in line with constitutional human rights?',
    questionNe:
      'विसं २०१९ को पुरानो ऐन प्रतिस्थापन गरी जारी गरिएको **कारागार ऐन, २०७९** ले मानव अधिकारमैत्री सुधारका लागि कुन प्रमुख नयाँ व्यवस्थाहरू गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Abolishing separate facilities for female and juvenile detainees across all districts',
        textNe: 'महिला र बालबन्दीलाई एउटै कोठामा राख्ने तथा पुनस्र्थापना कार्यक्रम हटाउने',
      },
      {
        key: 'B',
        text: 'Permitting indefinite solitary confinement in chains without medical review',
        textNe: 'चिकित्सीय जाँचबिना नै नेल–हत्कडीसहित अनिश्चितकालीन एकान्तवासमा राख्न पाउने',
      },
      {
        key: 'C',
        text: 'Establishing Open Prisons (खुला कारागार), Parole & Probation mechanisms, strict segregation by sex/age/conviction status, skill/vocational rehabilitation, and prisoner health & educational rights',
        textNe: 'खुला कारागार (Open Prison), प्यारोल तथा प्रोबेसन व्यवस्था, लिङ्ग/उमेर/थुनुवा र कैदीको अलग वर्गीकरण, सीपमूलक पुनस्र्थापना तथा बन्दीको स्वास्थ्य र शिक्षासम्बन्धी अधिकार',
      },
      {
        key: 'D',
        text: 'Transferring prison management completely to private commercial banks',
        textNe: 'कारागार व्यवस्थापन निजी वाणिज्य बैंकहरूलाई पूर्णतः हस्तान्तरण गर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Enacted in Bhadra 2079 BS, the Prisons Act, 2079 institutionalizes rehabilitative justice: Open Prisons for low-risk/reforming inmates, a Parole Board, segregation of undertrials from convicts and minors/women from adult males, vocational wages, and healthcare standards.',
    explanationNe:
      'कारागार ऐन, २०७९ ले खुला कारागार, प्यारोल/प्रोबेसन बोर्ड, थुनुवा र कैदी तथा महिला/पुरुषको पृथक बसोबास, सीपमूलक रोजगारी र मानवोचित स्वास्थ्य/शिक्षाको व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Prisons Act, 2079 BS',
    sourcePath: '/materials/prisons-act-2079.pdf',
  },
  {
    id: 'PSC-LAW-584',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / District Administration',
    post: 'Section Officer / Assistant CDO target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-ADM',
    topic: 'District Law & Order — Local Administration Act, 2028 BS',
    subtopicId: 'LAW-ADM-01',
    subtopic: 'Chief District Officer (CDO) Powers: Curfew (Sec. 6A), Riot Dispersal & District Security',
    question:
      'Under the **Local Administration Act, 2028 BS (स्थानीय प्रशासन ऐन, २०२८)**, which statutory authority does the **Chief District Officer (CDO)** exercise to preserve public peace and district security?',
    questionNe:
      '**स्थानीय प्रशासन ऐन, २०२८** बमोजिम जिल्लामा शान्ति, सुरक्षा र अमनचैन कायम गर्न **प्रमुख जिल्ला अधिकारी (CDO)** ले प्रयोग गर्ने मुख्य कानुनी अधिकार कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Amending provincial tax budgets and dismissing elected Municipal Mayors unilaterally',
        textNe: 'प्रदेश कर बजेट संशोधन गर्ने र निर्वाचित नगरप्रमुखलाई एकपक्षीय बर्खास्त गर्ने',
      },
      {
        key: 'B',
        text: 'Appointing High Court judges and commanding international UN peacekeeping missions',
        textNe: 'उच्च अदालतका न्यायाधीश नियुक्त गर्ने र संयुक्त राष्ट्रसङ्घीय शान्ति मिसन परिचालन गर्ने',
      },
      {
        key: 'C',
        text: 'Granting sovereign diplomatic immunity to foreign embassies inside the district',
        textNe: 'विदेशी राजदूतावासहरूलाई कूटनीतिक उन्मुक्ति प्रदान गर्ने',
      },
      {
        key: 'D',
        text: 'Chairing the District Security Committee, imposing prohibitory orders (निषेधाज्ञा, Sec. 6) or Curfew (कर्फ्यु, Sec. 6A) during grave disturbances, dispersing unlawful violent assemblies, and overseeing disaster response & vital essential supply regulation',
        textNe: 'जिल्ला सुरक्षा समितिको अध्यक्षता गर्ने, गम्भीर अशान्ति वा दङ्गाको अवस्थामा निषेधाज्ञा (दफा ६) वा कर्फ्यु (दफा ६क) आदेश जारी गर्ने, उच्छृङ्खल भीड तितरबितर पार्ने तथा विपद् व्यवस्थापन र अत्यावश्यक वस्तुको नियमन गर्ने',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'The Local Administration Act, 2028 establishes the CDO as chief representative of the Federal Government in the district for law and order, chairing the District Security Committee and wielding emergency powers under Section 6 (prohibitory orders/assembly control) and Section 6A (curfew orders).',
    explanationNe:
      'स्थानीय प्रशासन ऐन, २०२८ अनुसार प्रमुख जिल्ला अधिकारीले जिल्ला सुरक्षा समितिको अध्यक्षता गर्दै दफा ६ (निषेधाज्ञा) र दफा ६क (कर्फ्यु) को अधिकारसहित जिल्लाको शान्तिसुरक्षा र प्रशासनिक समन्वय गर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Local Administration Act, 2028 BS',
    sourcePath: '/materials/local-administration-act-2028.pdf',
  },
  {
    id: 'PSC-LAW-585',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Service',
    post: 'Section Officer / Judicial Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CRM',
    topic: 'Substantive Criminal Jurisprudence — National Criminal Code, 2074 BS',
    subtopicId: 'LAW-CRM-01',
    subtopic: 'Life Imprisonment (25 Years Standard vs Whole-Life Aggravated Offences under Sec. 41)',
    question:
      'Under **Section 41 and Section 43 of the National Criminal Code, 2074 BS (मुलुकी अपराध संहिता, २०७४)**, how are standard **Life Imprisonment (जन्मकैद)** and **Aggravated Whole-Life Imprisonment** differentiated?',
    questionNe:
      '**मुलुकी अपराध संहिता, २०७४** (दफा ४१ र ४३) बमोजिम सामान्य **जन्मकैद** र **जीवनभर कैद (आजीवन कैद)** बीचको कानुनी भिन्नता के हो?',
    options: [
      {
        key: 'A',
        text: 'Standard life imprisonment is strictly 10 years, while aggravated life is 14 years',
        textNe: 'सामान्य जन्मकैद १० वर्ष र गम्भीर जन्मकैद १४ वर्ष हुने',
      },
      {
        key: 'B',
        text: 'Standard Life Imprisonment equals 25 years imprisonment (raised from the earlier 20 years), whereas under Section 41 six heinous aggravated crimes (e.g., torture-murder, aircraft hijacking/explosive mass murder, rape-murder, genocide, poisoning water/food killing) carry imprisonment for the convict’s natural entire life ("जीवित रहेसम्म कैद")',
        textNe: 'सामान्य जन्मकैद भन्नाले २५ वर्ष कैद गणना हुन्छ (साविक २० वर्षबाट बढाइएको), जबकि दफा ४१ बमोजिमका छ प्रकारका जघन्य कसुर (क्रूर यातना दिई हत्या, अपहरण/विस्फोट गरी हत्या, जबर्जस्ती करणी गरी हत्या, जातिहत्या आदि) मा कसुरदार जीवित रहेसम्म (आजीवन) कैद हुने व्यवस्था छ',
      },
      {
        key: 'C',
        text: 'Capital punishment (death penalty) is authorized for repeated property theft under Section 41',
        textNe: 'दफा ४१ अनुसार पटक–पटकको चोरीमा मृत्युदण्ड दिने व्यवस्था छ',
      },
      {
        key: 'D',
        text: 'Any life sentence automatically converts into a small fine after 3 years',
        textNe: 'जुनसुकै जन्मकैद ३ वर्षपछि स्वतः सानो जरिवानामा परिणत हुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Constitution Article 16 bars the death penalty completely. Replacing the old 20-year calculation, Section 43 sets standard *Janmakaid* at 25 years, while Section 41 mandates imprisonment for the remainder of natural life for six extreme offences (cruel/torture murder, hijacking murder, rape followed by murder, lethal poisoning of public food/water, kidnapping/hostage murder, and genocide).',
    explanationNe:
      'संविधानले मृत्युदण्ड निषेध गरेको सन्दर्भमा मुलुकी अपराध संहिता, २०७४ को दफा ४३ ले सामान्य जन्मकैद २५ वर्ष तोकेको छ भने दफा ४१ ले ६ प्रकारका अत्यन्त क्रूर/जघन्य कसुरमा कसुरदार जीवित रहेसम्म कैद (आजीवन कैद) हुने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Criminal Code, 2074 BS — Sections 41 & 43',
    sourcePath: '/materials/national-criminal-code-2074.pdf',
  },
  {
    id: 'PSC-LAW-586',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional & Judicial',
    post: 'Section Officer / Judicial Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Judicial Dignity — Contempt of Court',
    subtopicId: 'LAW-JUD-04',
    subtopic: 'Articles 128(4)/139(4) & Administration of Justice Act, 2073 Sec. 17 Penalties',
    question:
      'Under **Articles 128(4) and 139(4) of the Constitution** read with **Section 17 of the Administration of Justice Act, 2073 BS (न्याय प्रशासन ऐन, २०७३)**, what constitutes **Contempt of Court (अदालतको अवहेलना)** and what penalty cap applies?',
    questionNe:
      'संविधानको **धारा १२८(४)/१३९(४)** र **न्याय प्रशासन ऐन, २०७३ को दफा १७** बमोजिम **अदालतको अवहेलना** कहिले मानिन्छ र त्यसमा अधिकतम कति सजाय हुने व्यवस्था छ?',
    options: [
      {
        key: 'A',
        text: 'Any academic criticism of a legal doctrine automatically attracts 10 years rigorous imprisonment',
        textNe: 'कुनै कानुनी सिद्धान्तको प्राज्ञिक आलोचना गर्दासमेत स्वतः १० वर्ष कैद हुने',
      },
      {
        key: 'B',
        text: 'District Bar Associations alone try contempt cases and impose unlimited land confiscation',
        textNe: 'जिल्ला बार एसोसिएसनले मात्र सुनुवाइ गरी सम्पूर्ण सम्पत्ति जफत गर्ने',
      },
      {
        key: 'C',
        text: 'Obstructing judicial administration or willfully disobeying judicial orders/judgments constitutes contempt; the Supreme Court or High Court may punish with up to 1 year imprisonment and/or up to NPR 10,000 fine (or dismiss/mitigate upon sincere court-accepted apology before decision)',
        textNe: 'न्याय सम्पादनमा अवरोध गरेमा वा अदालतको आदेश/फैसलाको अवज्ञा गरेमा अदालतको अवहेलना मानिन्छ; सर्वोच्च वा उच्च अदालतले १ वर्षसम्म कैद र/वा रु. १०,००० सम्म जरिवाना गर्न सक्छ (निर्णयअघि क्षमायाचना अदालतलाई चित्त बुझेमा कारबाही तामेली/माफी हुन सक्ने)',
      },
      {
        key: 'D',
        text: 'Only uniformed police officers can commit contempt of court, never private individuals',
        textNe: 'प्रहरी कर्मचारीले मात्र अदालतको अवहेलना गर्न सक्छन्, सर्वसाधारणले सक्दैनन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Articles 128(4) and 139(4) vest contempt jurisdiction in the Supreme Court and High Courts (as courts of record). Section 17 of the Administration of Justice Act, 2073 caps punishment at 1 year imprisonment, NPR 10,000 fine, or both, while recognizing that bona fide apologies or fair public comment do not undermine judicial integrity.',
    explanationNe:
      'न्याय प्रशासन ऐन, २०७३ को दफा १७ अनुसार न्याय सम्पादनमा अवरोध वा फैसलाको अवज्ञा गरेमा सर्वोच्च वा उच्च अदालतले १ वर्षसम्म कैद वा १० हजार रुपैयाँसम्म जरिवाना वा दुवै सजाय गर्न सक्ने तथा क्षमायाचना चित्त बुझेमा माफी दिन सक्ने व्यवस्था छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 128/139 & Administration of Justice Act, 2073',
    sourcePath: '/materials/admin-of-justice-act-2073.pdf',
  },
  {
    id: 'PSC-LAW-587',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Constitutional Law',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CONST',
    topic: 'Part 27 Other Constitutional Commissions (Articles 252–264)',
    subtopicId: 'LAW-CONST-252',
    subtopic: 'Matching Inclusion Commissions & Articles (Women 252, Dalit 255, Inclusion 258, Janajati 261, Madhesi 262, Tharu 263, Muslim 264)',
    question:
      'Under **Part 27 of the Constitution of Nepal (Other Commissions)**, which option accurately matches the **Constitutional Commissions** with their exact Article numbers and uniform term of office?',
    questionNe:
      'नेपालको संविधानको **भाग २७ (अन्य आयोगहरू)** अन्तर्गतका संवैधानिक आयोगहरू, तिनको धारा र पदावधिसम्बन्धी सही जोडी कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Women Commission: Art. 258; Dalit Commission: Art. 262; 4-year non-renewable term',
        textNe: 'महिला आयोग: धारा २५८; दलित आयोग: धारा २६२; पदावधि ४ वर्ष',
      },
      {
        key: 'B',
        text: 'Tharu Commission: Art. 252; Muslim Commission: Art. 255; members elected directly by ward committees',
        textNe: 'थारू आयोग: धारा २५२; मुस्लिम आयोग: धारा २५५; वडा समितिबाट प्रत्यक्ष निर्वाचित',
      },
      {
        key: 'C',
        text: 'All seven Part 27 commissions operate under Article 242 for a 5-year tenure',
        textNe: 'भाग २७ का सातै आयोग धारा २४२ अन्तर्गत ५ वर्षे कार्यकालसहित रहन्छन्',
      },
      {
        key: 'D',
        text: 'National Women (Art. 252), National Dalit (Art. 255), National Inclusion (Art. 258), Indigenous Nationalities (Art. 261), Madhesi (Art. 262), Tharu (Art. 263), and Muslim Commission (Art. 264) — each comprising a Chairperson and 4 Members appointed for a 6-year term (Art. 265 review after 10 years)',
        textNe: 'राष्ट्रिय महिला (धारा २५२), दलित (धारा २५५), समावेशी (धारा २५८), आदिवासी जनजाति (धारा २६१), मधेसी (धारा २६२), थारू (धारा २६३) र मुस्लिम आयोग (धारा २६४) — प्रत्येकमा अध्यक्ष र ४ सदस्य तथा ६ वर्षे पदावधि (र धारा २६५ मा १० वर्षपछि पुनरावलोकन)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Part 27 establishes seven commissions evenly spaced at 3-article intervals (Women 252, Dalit 255, Inclusion 258) plus four identity commissions (Janajati 261, Madhesi 262, Tharu 263, Muslim 264). Each consists of a Chairperson + 4 Members serving a 6-year term, subject to parliamentary review after 10 years under Article 265.',
    explanationNe:
      'संविधानको भाग २७ मा महिला (२५२), दलित (२५५), समावेशी (२५८), आदिवासी जनजाति (२६१), मधेसी (२६२), थारू (२६३) र मुस्लिम आयोग (२६४) को व्यवस्था छ; प्रत्येकमा अध्यक्ष र ४ सदस्य तथा ६ वर्षे कार्यकाल रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal — Part 27 (Articles 252–265)',
    sourcePath: '/materials/constitution-part27.pdf',
  },
  {
    id: 'PSC-LAW-588',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Transport Regulation',
    post: 'Section Officer / Transport Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-TRN',
    topic: 'Road Safety & Licensing — Vehicle and Transport Management Act, 2049 BS',
    subtopicId: 'LAW-TRN-01',
    subtopic: 'Minimum Driving License Age Tiers (16 / 18 / 21 Years) & Mandatory Third-Party Insurance',
    question:
      'Under Section 47 of Nepal’s **Vehicle and Transport Management Act, 2049 BS (सवारी तथा यातायात व्यवस्था ऐन, २०४९)**, what are the statutory **minimum age thresholds** for obtaining a driving license across vehicle categories?',
    questionNe:
      '**सवारी तथा यातायात व्यवस्था ऐन, २०४९** (दफा ४७) बमोजिम विभिन्न वर्गका सवारी चालक अनुमतिपत्र (License) प्राप्त गर्न आवश्यक **न्यूनतम उमेर** हद कति तोकिएको छ?',
    options: [
      {
        key: 'A',
        text: '14 years for motorcycles and 16 years for heavy passenger buses',
        textNe: 'मोटरसाइकलका लागि १४ वर्ष र ठूला यात्रुबाहक बसका लागि १६ वर्ष',
      },
      {
        key: 'B',
        text: '21 years for heavy vehicles; 18 years for medium and light four-wheel vehicles (cars/jeeps) as well as standard motorcycles/scooters (16 years for small two-wheelers up to 50cc / moped class under statutory rules)',
        textNe: 'ठूला सवारीका लागि २१ वर्ष; मझौला तथा साना चारपाङ्ग्रे (कार/जिप) र सामान्य मोटरसाइकल/स्कुटरका लागि १८ वर्ष (र ५० सिसीसम्मका सानो दुईपाङ्ग्रे/मोपेडका लागि १६ वर्ष)',
      },
      {
        key: 'C',
        text: '25 years uniformly for every category including mopeds',
        textNe: 'मोपेडसहित सबै प्रकारका सवारीका लागि समान रूपमा २५ वर्ष',
      },
      {
        key: 'D',
        text: 'No minimum age limit exists once a citizenship card is presented',
        textNe: 'नागरिकता पेस गरेपछि कुनै न्यूनतम उमेर सीमा लागू नहुने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Section 47 prescribes age 21 for heavy vehicles (buses/trucks), age 18 for light/medium vehicles and motorcycles/scooters above 50cc (originally 16 for mopeds/≤50cc two-wheelers, while subsequent federal guidelines also apply 18+ across standard motorcycles), alongside mandatory third-party accident insurance under Section 152.',
    explanationNe:
      'सवारी तथा यातायात व्यवस्था ऐन, २०४९ को दफा ४७ अनुसार ठूला सवारी चलाउन २१ वर्ष, मझौला/साना चारपाङ्ग्रे र सामान्य मोटरसाइकलका लागि १८ वर्ष (तथा ५० सिसीसम्मको सानो दुईपाङ्ग्रे/स्कुटरमा १६ वर्ष) न्यूनतम उमेर पूरा भएको हुनुपर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Vehicle and Transport Management Act, 2049 BS — Section 47',
    sourcePath: '/materials/vehicle-transport-act-2049.pdf',
  },
  {
    id: 'PSC-LAW-589',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Infrastructure Governance',
    post: 'Section Officer / Engineering target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INF',
    topic: 'Dedicated Road Maintenance Financing — Roads Board Act, 2058 BS',
    subtopicId: 'LAW-INF-01',
    subtopic: 'Roads Board Nepal (RBN) & Dedicated Fuel-Levy/Toll Road Maintenance Fund',
    question:
      'Why was **Roads Board Nepal (सडक बोर्ड नेपाल)** established under the **Roads Board Act, 2058 BS (सडक बोर्ड ऐन, २०५८)** as an autonomous public-private fund manager?',
    questionNe:
      '**सडक बोर्ड ऐन, २०५८** अन्तर्गत **सडक बोर्ड नेपाल (RBN)** स्थापना गर्नुको मुख्य कानुनी र संस्थागत उद्देश्य के हो?',
    options: [
      {
        key: 'A',
        text: 'To replace Nepal Airlines in domestic aviation ticketing',
        textNe: 'आन्तरिक हवाई टिकट व्यवस्थापनमा नेपाल वायुसेवा निगमलाई प्रतिस्थापन गर्न',
      },
      {
        key: 'B',
        text: 'To issue personal driver’s licenses and collect customs tariffs on electronics',
        textNe: 'सवारी चालक अनुमतिपत्र जारी गर्न र विद्युतीय सामग्रीमा भन्सार असुल गर्न',
      },
      {
        key: 'C',
        text: 'To mobilize and manage a sustainable, dedicated Road Fund (sourced from fuel levies, highway tolls, and vehicle registration charges) exclusively to finance timely repair and maintenance of Nepal’s Strategic and Local Road Networks',
        textNe: 'इन्धन दस्तुर, सडक उपयोग दस्तुर (Toll) र सवारी दर्ता शुल्कबाट दिगो सडक कोष परिचालन गरी नेपालका रणनीतिक तथा स्थानीय सडकहरूको समयबद्ध मर्मत–सम्भारमा वित्तीय व्यवस्था गर्न',
      },
      {
        key: 'D',
        text: 'To nationalize all private automobile workshops across municipalities',
        textNe: 'नगरपालिकाभित्रका सबै निजी अटो वर्कसप राष्ट्रियकरण गर्न',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Constructed on the "user-pays / fee-for-service" principle, the Roads Board Act, 2058 prevents new highway investments from deteriorating due to maintenance neglect by earmarking road-user charges into a dedicated maintenance fund distributed to DoR and local bodies.',
    explanationNe:
      'सडक बोर्ड ऐन, २०५८ ले "प्रयोगकर्ताले तिर्ने" (User-Pays) सिद्धान्तमा आधारित भई सडक उपयोग दस्तुर तथा इन्धन शुल्क सङ्कलन गरी रणनीतिक र स्थानीय सडकहरूको नियमित मर्मत–सम्भार सुनिश्चित गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Roads Board Act, 2058 BS',
    sourcePath: '/materials/roads-board-act-2058.pdf',
  },
  {
    id: 'PSC-LAW-590',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Urban Governance',
    post: 'Section Officer / Urban Planner target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-URB',
    topic: 'Urban Planning & Land Pooling — Town Development Act, 2045 BS',
    subtopicId: 'LAW-URB-01',
    subtopic: 'Land Pooling (जग्गा एकीकरण), Guided Land Development & Physical Plans',
    question:
      'Under the **Town Development Act, 2045 BS (नगर विकास ऐन, २०४५)**, which urban-planning mechanism pools fragmented private plots, carves out roads and open parks proportionally, and returns serviced higher-value plots to original owners without cash acquisition?',
    questionNe:
      '**नगर विकास ऐन, २०४५** बमोजिम छरिएका निजी जग्गाहरूलाई एकीकृत गरी अनुपातका आधारमा सडक, खुला क्षेत्र र पूर्वाधार विकास गरेर पूर्वधनीलाई नै विकसित घडेरी फिर्ता गर्ने सहरी विकास विधिलाई के भनिन्छ?',
    options: [
      { key: 'A', text: 'Summary confiscation without return (अधिग्रहण बिना मुआब्जा)', textNe: 'बिना मुआब्जा जफत' },
      { key: 'B', text: 'Arbitral foreclosure (लिलाम बढाबढ)', textNe: 'लिलाम बढाबढ' },
      { key: 'C', text: 'Guthi endowment freeze (गुठी रोक्का)', textNe: 'गुठी रोक्का' },
      { key: 'D', text: 'Land Pooling / Land Consolidation (जग्गा एकीकरण)', textNe: 'जग्गा एकीकरण (Land Pooling)' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Section 12 of the Town Development Act, 2045 authorizes Town Development Committees (and municipalities) to execute Guided Land Development (GLD) and **Land Pooling (*Jagga Ekikaran*)**, notably used across Kathmandu Valley (e.g., Gongabu, Sainbu, Sinamangal, Bagmati corridors).',
    explanationNe:
      'नगर विकास ऐन, २०४५ को दफा १२ बमोजिम मुआब्जा वितरणको आर्थिक भार बिना नै स्थानीय जग्गाधनीको सहभागितामा पूर्वाधारसहितका व्यवस्थित घडेरी विकास गर्न "जग्गा एकीकरण" (Land Pooling) विधि प्रयोग गरिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Town Development Act, 2045 BS — Section 12',
    sourcePath: '/materials/town-development-act-2045.pdf',
  },
  {
    id: 'PSC-LAW-591',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Audit & Accounts',
    post: 'Section Officer / Audit Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'Constitutional External Audit — Audit Act, 2075 BS',
    subtopicId: 'LAW-FIN-01',
    subtopic: '5-E & Propriety Principles (Regularity, Economy, Efficiency, Effectiveness, Propriety) under OAG',
    question:
      'Under **Article 241 of the Constitution** and **Section 3 of the Audit Act, 2075 BS (लेखापरीक्षण ऐन, २०७५)**, which FIVE core principles guide the **Auditor General (महालेखापरीक्षक)** when auditing public entities?',
    questionNe:
      'संविधानको **धारा २४१** र **लेखापरीक्षण ऐन, २०७५** (दफा ३) बमोजिम **महालेखापरीक्षक** ले सरकारी तथा सार्वजनिक निकायको लेखापरीक्षण गर्दा कुन पाँच आधारभूत पक्षलाई ध्यानमा राखी परीक्षण गर्नुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'Secrecy, partisanship, profitability, tax evasion, and political lobbying',
        textNe: 'गोप्यता, दलगत समर्थन, मुनाफाखोरी, कर छली र राजनीतिक लबिङ',
      },
      {
        key: 'B',
        text: 'Regularity (नियमितता), Economy (मितव्ययिता), Efficiency (कार्यदक्षता), Effectiveness (प्रभावकारिता), and Propriety (औचित्य)',
        textNe: 'नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्य (Propriety)',
      },
      {
        key: 'C',
        text: 'Only arithmetic voucher summation without examining statutory legality or value-for-money',
        textNe: 'कानुन र मितव्ययिता नहेरी केवल भौचरको जोड–घटाउ मात्र जाँच्ने',
      },
      {
        key: 'D',
        text: 'Auditing solely local rural municipalities while exempting federal ministries and >50% state-owned corporations',
        textNe: 'सङ्घीय मन्त्रालय र सरकारी स्वामित्वका संस्थान छोडी केवल गाउँपालिकामात्र जाँच्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Constitutional Art. 241(1) and Audit Act, 2075 mandate auditing with due regard to Regularity, Economy, Efficiency, Effectiveness, and Propriety across all three tiers of government, constitutional bodies, security forces, and corporate bodies with >50% GoN shares.',
    explanationNe:
      'संविधानको धारा २४१ र लेखापरीक्षण ऐन, २०७५ अनुसार महालेखापरीक्षकले नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्य (५ पक्ष) को आधारमा लेखापरीक्षण गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Audit Act, 2075 BS & Constitution Art. 241',
    sourcePath: '/materials/audit-act-2075.pdf',
  },
  {
    id: 'PSC-LAW-592',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Public Finance',
    post: 'Section Officer / Accounts Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-FIN',
    topic: 'Treasury & Beruju Accountability — Financial Procedure & Fiscal Accountability Act, 2076 BS',
    subtopicId: 'LAW-FIN-02',
    subtopic: 'Accounting Officer Duties, Beruju (Irregularities) Clearance & 35-Day Audit Response',
    question:
      'How does the **Financial Procedure and Fiscal Accountability Act, 2076 BS (आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन, २०७६)** define **Beruju (बेरुजु)** and structure post-audit irregularity clearance?',
    questionNe:
      '**आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन, २०७६** ले **बेरुजु (Beruju)** लाई कसरी परिभाषित गरेको छ र महालेखापरीक्षकबाट औँल्याइएको बेरुजु फर्स्योट प्रक्रिया कस्तो छ?',
    options: [
      {
        key: 'A',
        text: 'Beruju refers strictly to surplus foreign-aid grants written off automatically at fiscal year-end',
        textNe: 'बेरुजु भन्नाले आर्थिक वर्षको अन्त्यमा स्वतः मिनाहा हुने बचत अनुदान रकम बुझिन्छ',
      },
      {
        key: 'B',
        text: 'Only the Prime Minister personally settles all district-level cash irregularities within 24 hours',
        textNe: 'सबै जिल्लास्तरको बेरुजु २४ घण्टाभित्र प्रधानमन्त्री स्वयंले मात्र फर्स्योट गर्ने',
      },
      {
        key: 'C',
        text: 'Beruju is any financial transaction conducted contrary to prevailing law, without proper supporting documents, or irregularly; the Responsible Officer must verify/settle preliminary audit observations within 35 days (extensible), maintain Beruju ledgers, and Accountable Officers face Public Accounts Committee (PAC) scrutiny on unsettled arrears',
        textNe: 'प्रचलित कानुनबमोजिम पुर्‍याउनुपर्ने रीत नपुर्‍याई कारोबार गरेको, राख्नुनपर्ने लेखा नराखेको वा अनियमित/बेमनासिब तवरले गरेको आर्थिक कारोबार नै बेरुजु हो; प्रारम्भिक प्रतिवेदन पाएको ३५ दिनभित्र फर्स्योट/जवाफ पेस गर्नुपर्ने र लगत राखी सार्वजनिक लेखा समितिमा जवाफदेही हुनुपर्ने',
      },
      {
        key: 'D',
        text: 'Unsettled advances (पेश्की बेरुजु) convert into personal non-taxable salary bonuses after 1 year',
        textNe: 'फर्स्योट नभएको पेश्की बेरुजु १ वर्षपछि कर्मचारीको करमुक्त तलब बोनसमा परिणत हुने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Replacing the 2055 Financial Procedures Act, the 2076 Act elevates personal fiscal accountability of Ministers, Secretaries (Accounting Officers), and Office Chiefs, strengthens the Treasury Single Account (TSA) & internal audit, classifies Beruju (Recoverable/असुल उपर गर्नुपर्ने, Regularizable/नियमित गर्नुपर्ने, Advance/पेश्की), and mandates strict 35-day preliminary audit clearance timelines.',
    explanationNe:
      'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन, २०७६ ले बेरुजुलाई असुलउपर, नियमित र पेश्की बेरुजुका रूपमा वर्गीकरण गरी प्रारम्भिक प्रतिवेदन पाएको ३५ दिनभित्र फर्स्योट वा प्रमाण पेस गर्नुपर्ने र लेखा उत्तरदायी अधिकृतलाई जिम्मेवार बनाउने व्यवस्था गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Financial Procedure & Fiscal Accountability Act, 2076 BS',
    sourcePath: '/materials/fpfa-act-2076.pdf',
  },
  {
    id: 'PSC-LAW-593',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Commerce Regulation',
    post: 'Section Officer / Commerce Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-COM',
    topic: 'Antitrust Law — Competition Promotion and Market Protection Act, 2063 BS',
    subtopicId: 'LAW-COM-02',
    subtopic: 'Prohibition of Cartels, Bid-Rigging, Predatory Pricing & Dominant Abuse',
    question:
      'Which anti-competitive market practices are expressly prohibited as statutory offences under Nepal’s **Competition Promotion and Market Protection Act, 2063 BS (प्रतिस्पर्धा प्रवर्द्धन तथा बजार संरक्षण ऐन, २०६३)**?',
    questionNe:
      '**प्रतिस्पर्धा प्रवर्द्धन तथा बजार संरक्षण ऐन, २०६३** ले बजारमा स्वच्छ प्रतिस्पर्धा कायम गर्न कुन व्यापारिक अभ्यासहरूलाई गैरकानुनी घोषित गरेको छ?',
    options: [
      {
        key: 'A',
        text: 'Transparent product labeling and competitive lowering of prices through genuine cost efficiency',
        textNe: 'पारदर्शी मूल्य सूची राख्नु र लागत दक्षताबाट स्वाभाविक रूपमा मूल्य घटाउनु',
      },
      {
        key: 'B',
        text: 'Registering multiple small retail shops under the Companies Act',
        textNe: 'कम्पनी ऐनअन्तर्गत धेरै साना खुद्रा पसल दर्ता गर्नु',
      },
      {
        key: 'C',
        text: 'Exporting locally manufactured tea and carpets at international market prices',
        textNe: 'अन्तर्राष्ट्रिय बजार मूल्यमा स्थानीय चिया र गलैँचा निर्यात गर्नु',
      },
      {
        key: 'D',
        text: 'Anti-competitive agreements/cartels (price fixing, market sharing, artificial supply restriction), abuse of dominant position, bid-rigging/collusive tendering (मिलेमतोमा बोलपत्र), tied selling, and deceptive misleading advertising',
        textNe: 'प्रभावशाली हैसियतको दुरुपयोग, सिन्डिकेट/कार्टेल (मूल्य तोक्ने, बजार बाँडफाँट, कृत्रिम अभाव), मिलेमतोमा बोलपत्र पेस गर्ने (Bid-rigging), बाध्यात्मक वस्तु बिक्री (Tied selling) तथा भ्रामक विज्ञापन',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Sections 3–10 of the Competition Promotion and Market Protection Act, 2063 outlaw horizontal/vertical cartels, syndicates, abuse of market dominance, mergers/acquisitions exceeding fair thresholds without check, collusive bidding in public tenders, and tied sales.',
    explanationNe:
      'प्रतिस्पर्धा प्रवर्द्धन तथा बजार संरक्षण ऐन, २०६३ (दफा ३–१०) ले सिन्डिकेट/कार्टेल, प्रभुत्वशाली हैसियतको दुरुपयोग, मिलेमतोमा बोलपत्र, बाध्यात्मक बिक्री र भ्रामक विज्ञापनलाई दण्डनीय कसुर मानेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Competition Promotion & Market Protection Act, 2063 BS',
    sourcePath: '/materials/competition-act-2063.pdf',
  },
  {
    id: 'PSC-LAW-594',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Investment & Infrastructure',
    post: 'Section Officer / IBN & Planning target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INV',
    topic: 'Mega-Project Governance — PPP & Investment Act, 2075 BS',
    subtopicId: 'LAW-INV-01',
    subtopic: 'Investment Board Nepal (IBN) Thresholds (≥ NPR 6 Billion or ≥ 200 MW Power) & PM Chair',
    question:
      'Under the **Public-Private Partnership and Investment Act, 2075 BS (सार्वजनिक–निजी साझेदारी तथा लगानी ऐन, २०७५)**, who chairs the **Investment Board Nepal (IBN)** and what project size falls within IBN’s statutory mandate?',
    questionNe:
      '**सार्वजनिक–निजी साझेदारी तथा लगानी ऐन, २०७५** बमोजिम **लगानी बोर्ड (Investment Board Nepal - IBN)** को अध्यक्षता कसले गर्दछन् र कति लागत वा क्षमताका आयोजना लगानी बोर्डको क्षेत्राधिकारभित्र पर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Chaired by the Minister of Foreign Affairs; handles projects below NPR 10 million only',
        textNe: 'परराष्ट्र मन्त्रीको अध्यक्षतामा रहने र १ करोड रुपैयाँभन्दा साना आयोजना हेर्ने',
      },
      {
        key: 'B',
        text: 'Chaired by the Governor of Nepal Rastra Bank; handles strictly commercial banks',
        textNe: 'राष्ट्र बैंक गभर्नरको अध्यक्षतामा रहने र वाणिज्य बैंक मात्र हेर्ने',
      },
      {
        key: 'C',
        text: 'Chaired by the Prime Minister; exercises fast-track authority over PPP/private investment projects with estimated cost ≥ NPR 6 billion (6 arba) OR hydropower/energy projects with installed capacity ≥ 200 MW',
        textNe: 'प्रधानमन्त्रीको अध्यक्षतामा रहने; अनुमानित लागत रु. ६ अर्ब वा सोभन्दा बढी भएका पूर्वाधार/लगानी परियोजना वा २०० मेगावाट वा सोभन्दा बढी क्षमताका ऊर्जा/जलविद्युत् परियोजनाहरू',
      },
      {
        key: 'D',
        text: 'Chaired by the Chief Justice; supervises local rural municipality ward roads',
        textNe: 'प्रधानन्यायाधीशको अध्यक्षतामा रहने र वडास्तरीय ग्रामीण सडक हेर्ने',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Replacing the IBN Act 2068, the PPP and Investment Act, 2075 keeps the Prime Minister as Chair of IBN and assigns mega-projects (cost ≥ NPR 6 billion or energy ≥ 200 MW) to IBN while projects below those thresholds go to the relevant sectoral ministry, provincial, or local PPP units.',
    explanationNe:
      'सार्वजनिक–निजी साझेदारी तथा लगानी ऐन, २०७५ अनुसार प्रधानमन्त्रीको अध्यक्षतामा रहने लगानी बोर्डले रु. ६ अर्ब वा सोभन्दा माथिका परियोजना तथा २०० मे.वा. वा सोभन्दा माथिका ऊर्जा आयोजनाहरूको स्वीकृति र सहजीकरण गर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PPP and Investment Act, 2075 BS',
    sourcePath: '/materials/ppp-investment-act-2075.pdf',
  },
  {
    id: 'PSC-LAW-595',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Cooperation',
    post: 'Section Officer / Law Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-INT',
    topic: 'Transnational Evidence — Mutual Legal Assistance Act, 2070 BS',
    subtopicId: 'LAW-INT-02',
    subtopic: 'Central Authority (MoLJPA) & Cross-Border Evidence/Witness/Asset Tracing',
    question:
      'Under Nepal’s **Mutual Legal Assistance Act, 2070 BS (पारस्परिक कानुनी सहायता ऐन, २०७०)**, what assistance can Nepal exchange with foreign jurisdictions in criminal matters, and which body acts as the **Central Authority (केन्द्रीय अधिकारी)**?',
    questionNe:
      '**पारस्परिक कानुनी सहायता ऐन, २०७०** बमोजिम फौजदारी मामिलामा विदेशी राज्यसँग कस्तो कानुनी सहायता आदानप्रदान गर्न सकिन्छ र नेपालको **केन्द्रीय अधिकारी (Central Authority)** को रूपमा कुन निकाय तोकिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Exclusively civil divorce decrees via the Ministry of Tourism',
        textNe: 'पर्यटन मन्त्रालयमार्फत केवल देवानी सम्बन्धविच्छेदका फैसला मात्र',
      },
      {
        key: 'B',
        text: 'Serving judicial documents, gathering physical/digital evidence, examining witnesses, locating suspects, and freezing/confiscating crime proceeds across borders; transmitted via the Ministry of Law, Justice and Parliamentary Affairs (MoLJPA) designated as Central Authority (on treaty or reciprocity basis)',
        textNe: 'न्यायिक लिखत तामेली, प्रमाण/दस्तावेज सङ्कलन, साक्षी बकपत्र, कसुरजन्य सम्पत्ति रोक्का वा जफत गर्ने कार्यमा सहयोग; र कानुन, न्याय तथा संसदीय मामिला मन्त्रालय केन्द्रीय अधिकारी (Central Authority) का रूपमा रहने (सन्धि वा पारस्परिकताका आधारमा)',
      },
      {
        key: 'C',
        text: 'Physical surrender of accused persons for trial (the Act substitutes completely for Extradition Act)',
        textNe: 'अभियुक्त व्यक्तिलाई नै सुपुर्दगी गर्ने (सुपुर्दगी ऐनको सट्टा यही ऐन प्रयोग हुने)',
      },
      {
        key: 'D',
        text: 'Local Ward Chairs directly issuing search warrants to foreign police',
        textNe: 'स्थानीय वडाध्यक्षले सिधै विदेशी प्रहरीलाई खानतलासी पुर्जी जारी गर्ने',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Unlike extradition (which surrenders individuals), the Mutual Legal Assistance Act, 2070 BS facilitates cross-border evidentiary & asset-recovery cooperation (summons, bank records, witness testimony, restraint/confiscation of criminal proceeds) through the Ministry of Law, Justice & Parliamentary Affairs as Central Authority.',
    explanationNe:
      'पारस्परिक कानुनी सहायता ऐन, २०७० व्यक्ति सुपुर्दगी नभई फौजदारी मुद्दामा सीमापार प्रमाण सङ्कलन, म्याद तामेली, साक्षी बकपत्र र कसुरजन्य सम्पत्ति रोक्का/जफतसम्बन्धी सहयोगका लागि हो; यसको केन्द्रीय अधिकारी कानुन, न्याय तथा संसदीय मामिला मन्त्रालय रहन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Mutual Legal Assistance Act, 2070 BS',
    sourcePath: '/materials/mla-act-2070.pdf',
  },
  {
    id: 'PSC-LAW-596',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Procedure',
    post: 'Section Officer / Law Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CRM',
    topic: 'Criminal Procedure Safeguards — Criminal Procedure Code, 2074 BS',
    subtopicId: 'LAW-CRM-02',
    subtopic: '24-Hour Production Limit, Standard 25-Day Remand Ceiling & Bail/Thunchek Hearing',
    question:
      'Under **Article 20(3) of the Constitution** and the **National Criminal Procedure Code, 2074 BS (मुलुकी फौजदारी कार्यविधि संहिता, २०७४)**, within how many hours must an arrested suspect be produced before the judicial authority, and what is the standard police custody remand limit for ordinary offences?',
    questionNe:
      'संविधानको **धारा २०(३)** र **मुलुकी फौजदारी कार्यविधि संहिता, २०७४** बमोजिम पक्राउ परेको व्यक्तिलाई कति घण्टाभित्र मुद्दा हेर्ने अधिकारीसमक्ष उपस्थित गराउनुपर्छ र सामान्य फौजदारी कसुरमा अनुसन्धानका लागि हिरासत म्याद अधिकतम कति दिनसम्म थप्न सकिन्छ?',
    options: [
      {
        key: 'A',
        text: '72 hours production; 180 days police remand for all ordinary offences',
        textNe: '७२ घण्टाभित्र उपस्थित; १८० दिनसम्म सामान्य म्याद थप',
      },
      {
        key: 'B',
        text: '7 days production; unlimited remand without judicial order',
        textNe: '७ दिनभित्र उपस्थित; अदालतको आदेशबिनै असीमित थुना',
      },
      {
        key: 'C',
        text: '48 hours production; maximum 10 days remand with no exception for serious offences',
        textNe: '४८ घण्टाभित्र उपस्थित; जस्तोसुकै गम्भीर अपराधमा पनि १० दिनमात्र म्याद',
      },
      {
        key: 'D',
        text: 'Within 24 hours of arrest (excluding travel time); judicial remand for standard offences may not exceed 25 days in total (unless extended thresholds apply under special statutes like narcotic drugs/organized crime)',
        textNe: 'पक्राउ परेको समयदेखि बाटाका म्याद बाहेक २४ घण्टाभित्र मुद्दा हेर्ने अधिकारीसमक्ष उपस्थित गराउनुपर्ने; र सामान्य फौजदारी कसुरमा अनुसन्धानका लागि कुल २५ दिनभन्दा बढी थुनामा राख्न नपाइने (लागुऔषध वा सङ्गठित अपराधजस्ता विशेष ऐनमा फरक अवधि तोकिएकोमा बाहेक)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Article 20(3) enforces the strict 24-hour production rule (excluding journey time). Under Section 14/32 of the Criminal Procedure Code, 2074, total custody during investigation for general offences cannot exceed 25 days before filing a charge sheet (अभियोगपत्र) and conducting *Thunchek* (bail/pre-trial detention) hearing.',
    explanationNe:
      'संविधान र मुलुकी फौजदारी कार्यविधि संहिता, २०७४ अनुसार बाटाको म्याद बाहेक २४ घण्टाभित्र अदालतमा पेस गर्नुपर्छ र सामान्य कसुरमा २५ दिनभित्र अनुसन्धान पूरा गरी अभियोगपत्र दायर गर्नुपर्ने व्यवस्था छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'National Criminal Procedure Code, 2074 BS',
    sourcePath: '/materials/criminal-procedure-code-2074.pdf',
  },
  {
    id: 'PSC-LAW-597',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Procedure',
    post: 'Section Officer / Law Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-CIV',
    topic: 'Civil Litigation Workflow — Civil Procedure Code, 2074 BS',
    subtopicId: 'LAW-CIV-02',
    subtopic: 'Plaint (फिरादपत्र), Summons Service, Written Statement (प्रतिउत्तरपत्र) & Milapatra',
    question:
      'In civil litigation under the **National Civil Procedure Code, 2074 BS (मुलुकी देवानी कार्यविधि संहिता, २०७४)**, what is the standard statutory timeframe for a defendant to file a **Written Response (*Pratiuttarpatra*)** after service of summons (excluding travel/extension), and what is **Milapatra**?',
    questionNe:
      '**मुलुकी देवानी कार्यविधि संहिता, २०७४** बमोजिम म्याद तामेल भएपछि प्रतिवादीले **प्रतिउत्तरपत्र** पेस गर्न पाउने सामान्य म्याद (बाटाको म्याद/थप म्याद बाहेक) कति दिनको हुन्छ र **मिलापत्र** ले के जनाउँछ?',
    options: [
      {
        key: 'A',
        text: '7 days to file Pratiuttarpatra; Milapatra means mandatory criminal incarceration',
        textNe: '७ दिनभित्र प्रतिउत्तरपत्र; मिलापत्र भन्नाले अनिवार्य जेल सजाय',
      },
      {
        key: 'B',
        text: '90 days initial response; Milapatra prohibits parties from settling disputes out of court',
        textNe: '९० दिन सुरु म्याद; मिलापत्रले पक्षहरूबीच सहमति हुन रोक्छ',
      },
      {
        key: 'C',
        text: '21 days (excluding journey time, plus up to 15 days extendable for due cause) to file Pratiuttarpatra; Milapatra is a mutually consented court-recorded compromise/settlement closing the civil dispute at any stage prior to final decision',
        textNe: 'बाटाको म्याद बाहेक २१ दिन (र मनासिब कारण भएमा थप १५ दिनसम्म थमाउन मिल्ने) भित्र प्रतिउत्तरपत्र पेस गर्नुपर्ने; तथा मिलापत्र भन्नाले मुद्दाको अन्तिम निर्णय हुनुअघि जुनसुकै तहमा दुवै पक्षको राजीखुसीमा अदालतबाट अभिलेख हुने आपसी समझदारी हो',
      },
      {
        key: 'D',
        text: '35 days non-extendable; Milapatra denotes automatic ex-parte dismissal for plaintiff absence',
        textNe: 'थप नहुने ३५ दिन; मिलापत्र भन्नाले वादी अनुपस्थित भएर खारेज हुनु हो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Under Section 120–121 of the Civil Procedure Code, 2074, a defendant gets 21 days from valid summons service (excluding journey time, extendable up to 15 days once for reasonable cause) to file a written statement. Section 193–194 facilitates voluntary *Milapatra* (court compromise) at any stage before judgment.',
    explanationNe:
      'मुलुकी देवानी कार्यविधि संहिता, २०७४ अनुसार प्रतिवादीले म्याद तामेल भएको २१ दिनभित्र (बाटाको म्याद बाहेक, मनासिब कारणमा १५ दिन थमाउन सक्ने) प्रतिउत्तरपत्र दिनुपर्छ भने मिलापत्र भन्नाले पक्षहरूको आपसी मञ्जुरीमा अदालतबाट हुने विवाद समाधान हो।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Civil Procedure Code, 2074 BS',
    sourcePath: '/materials/civil-procedure-code-2074.pdf',
  },
  {
    id: 'PSC-LAW-598',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Administration / Judicial Governance',
    post: 'Section Officer / Judicial Officer target',
    paper: 'Paper II: Constitution & Governance',
    subject: 'Public Laws & Acts',
    topicId: 'LAW-JUD',
    topic: 'Judicial Appointments & Service — Articles 153 & 154',
    subtopicId: 'LAW-JUD-05',
    subtopic: 'Composition and Distinct Mandates of Judicial Council (Art. 153) & Judicial Service Commission (Art. 154)',
    question:
      'Regarding Nepal’s **Judicial Council (न्याय परिषद्, Article 153)** and **Judicial Service Commission (न्याय सेवा आयोग, Article 154)**, which statements are **CORRECT**? *(Select all that apply)*',
    questionNe:
      'नेपालको संविधानको **धारा १५३ (न्याय परिषद्)** र **धारा १५४ (न्याय सेवा आयोग)** का सम्बन्धमा कुन कथनहरू **सही** छन्? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      {
        key: 'A',
        text: 'Both the Judicial Council (5 members) and the Judicial Service Commission (5 members) are chaired ex officio by the Chief Justice of Nepal',
        textNe: '५ सदस्यीय न्याय परिषद् र ५ सदस्यीय न्याय सेवा आयोग दुवैको अध्यक्षता पदेन रूपमा नेपालका प्रधानन्यायाधीशले गर्दछन्',
      },
      {
        key: 'B',
        text: 'The Judicial Council recommends the appointment, transfer, and disciplinary action/dismissal of Supreme Court, High Court, and District Court Judges',
        textNe: 'न्याय परिषद्ले सर्वोच्च, उच्च र जिल्ला अदालतका न्यायाधीशहरूको नियुक्ति, सरुवा र अनुशासनात्मक कारबाही वा बर्खास्तगीको सिफारिस गर्दछ',
      },
      {
        key: 'C',
        text: 'The Speaker of the House of Representatives and Finance Minister sit on both the Judicial Council and the Judicial Service Commission',
        textNe: 'प्रतिनिधिसभाका सभामुख र अर्थमन्त्री न्याय परिषद् र न्याय सेवा आयोग दुवैका सदस्य रहन्छन्',
      },
      {
        key: 'D',
        text: 'The Judicial Service Commission (comprising Chief Justice, Law Minister, senior-most SC Judge, PSC Chairperson, and Attorney General) recommends appointments, transfers, and promotions of gazetted officers of the Federal Judicial Service',
        textNe: 'न्याय सेवा आयोग (प्रधानन्यायाधीश, कानुन मन्त्री, सर्वोच्चका वरिष्ठतम न्यायाधीश, लोक सेवा आयोगका अध्यक्ष र महान्यायाधिवक्ता) ले सङ्घीय न्याय सेवाका राजपत्रांकित कर्मचारीको नियुक्ति, सरुवा र बढुवाको सिफारिस गर्दछ',
      },
    ],
    correct_options: ['A', 'B', 'D'],
    is_multi_select: true,
    explanation:
      'Statements A, B, and D accurately state Articles 153 and 154. Statement C is false: neither the Speaker nor the Finance Minister sits on either judicial body (Judicial Council = CJ, Law Minister, senior-most SC judge, plus 2 jurists recommended by PM and Nepal Bar Association; JSC = CJ, Law Minister, senior-most SC judge, PSC Chair, Attorney General).',
    explanationNe:
      'कथन A, B र D सही छन्। कथन C गलत छ किनकि सभामुख र अर्थमन्त्री न्याय परिषद् वा न्याय सेवा आयोग दुवैमा सदस्य हुँदैनन्।',
    difficulty: 'Hard',
    marks: 2,
    sourceTitle: 'Constitution of Nepal — Articles 153 & 154',
    sourcePath: '/materials/constitution-judiciary.pdf',
  },
];

export const EXTRA_BATCH21_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-665',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-GRW',
    topic: 'Classical Capital-Accumulation Growth Planning',
    subtopicId: 'PLN-GRW-03',
    subtopic: 'Harrod–Domar Growth Equation (g = s / ICOR)',
    question:
      'Under the **Harrod–Domar Growth Model** widely applied in early Five-Year Plans, if a country’s net national savings rate (`s`) is `20%` (`0.20`) and its Incremental Capital–Output Ratio (`ICOR`, `v`) is `4`, what is the warranted GDP growth rate (`g`), and what savings rate would be needed to target `8%` growth at `ICOR = 4`?',
    questionNe:
      'विकास योजना तर्जुमामा प्रयोग हुने **ह्यारोड–डोमार वृद्धि मोडेल (Harrod–Domar Model)** अनुसार यदि राष्ट्रिय बचत दर (`s`) `२०%` र सीमान्त पुँजी–उत्पादन अनुपात (`ICOR`, `v`) `४` छ भने आर्थिक वृद्धिदर (`g`) कति हुन्छ, र `ICOR = ४` मै `८%` वृद्धिदर हासिल गर्न कति प्रतिशत बचत दर चाहिन्छ?',
    options: [
      { key: 'A', text: '80% growth; requires 2% savings', textNe: '८०% वृद्धिदर; २% बचत आवश्यक' },
      { key: 'B', text: '4% growth; requires 20% savings', textNe: '४% वृद्धिदर; २०% बचत आवश्यक' },
      { key: 'C', text: '5% growth (g = 0.20 / 4 = 0.05); targeting 8% growth requires 32% savings rate (s = g × ICOR = 0.08 × 4)', textNe: '५% वृद्धिदर (g = ०.२० / ४ = ५%); र ८% वृद्धिदरका लागि ३२% बचत दर (s = ०.०८ × ४) आवश्यक', },
      { key: 'D', text: '16% growth; requires 40% savings', textNe: '१६% वृद्धिदर; ४०% बचत आवश्यक' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'The fundamental Harrod–Domar identity is g = s / v (growth = savings ratio divided by ICOR). With s = 20% and v = 4, g = 20%/4 = 5%. Raising g to 8% with unchanged capital productivity (v = 4) requires s = 8% × 4 = 32% (bridged via domestic saving or foreign aid/FDI).',
    explanationNe:
      'ह्यारोड–डोमार सूत्र g = s / ICOR अनुसार २०% / ४ = ५% आर्थिक वृद्धिदर हुन्छ। सोही ICOR = ४ मा ८% वृद्धिदर लक्ष्य हासिल गर्न s = ८% × ४ = ३२% बचत/लगानी आवश्यक पर्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Development Economics — Harrod–Domar Model',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-666',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'Structural Change & Labor Surplus Theory',
    subtopicId: 'PLN-DEV-33',
    subtopic: 'W. Arthur Lewis Dual-Sector Model (Unlimited Labor Supply & Turning Point)',
    question:
      'In **W. Arthur Lewis’s Dual-Sector Model (1954)** of economic development, what drives structural transformation from the traditional subsistence sector to the modern capitalist/industrial sector?',
    questionNe:
      'डब्लू. आर्थर लुइसको **द्वैध-क्षेत्र आर्थिक विकास मोडेल (Lewis Dual-Sector Model, १९५४)** अनुसार परम्परागत कृषि क्षेत्रबाट आधुनिक औद्योगिक क्षेत्रतर्फ संरचनात्मक रूपान्तरण कसरी हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Capitalists immediately pay urban factory workers double the marginal product of skilled European engineers',
        textNe: 'उद्योगपतिहरूले सुरुमै युरोपेली इन्जिनियरसरह दोब्बर ज्याला दिन्छन्',
      },
      {
        key: 'B',
        text: 'Agricultural productivity drops to zero once factories open in coastal cities',
        textNe: 'सहरमा कारखाना खुलेलगत्तै कृषि उत्पादकत्व शून्यमा झर्छ',
      },
      {
        key: 'C',
        text: 'Rural surplus labor refuses to migrate unless paid exclusively in gold bullion',
        textNe: 'ग्रामीण अतिरिक्त श्रम सुनमा भुक्तानी नपाएसम्म सहर जाँदैन',
      },
      {
        key: 'D',
        text: 'Surplus rural agricultural labor (with near-zero marginal productivity / disguised unemployment) flows elastically into the modern industrial sector at a fixed slightly higher institutional wage, letting capitalists reinvest profits to expand capital stock until surplus labor exhausts at the "Lewis Turning Point"',
        textNe: 'न्यून वा शून्य सीमान्त उत्पादकत्व (अदृश्य बेरोजगारी) भएको ग्रामीण कृषि क्षेत्रको असीमित अतिरिक्त श्रम थोरै उच्च स्थिर ज्यालामा आधुनिक औद्योगिक क्षेत्रमा सर्छ र पुँजीपतिले नाफा पुनःलगानी गर्दै जाँदा अतिरिक्त श्रम सकिएर ज्याला बढ्न थाल्ने बिन्दु (Lewis Turning Point) आउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Nobel laureate W. Arthur Lewis modeled developing economies with a vast subsistence rural sector ("unlimited supply of labor" at fixed institutional wage) feeding profits and capital formation in a modern industrial core until surplus labor is absorbed (the Lewis Turning Point), after which real wages rise.',
    explanationNe:
      'लुइस मोडेलअनुसार परम्परागत कृषि क्षेत्रमा रहेको अतिरिक्त श्रम (अदृश्य बेरोजगारी) स्थिर ज्यालामा आधुनिक उद्योगमा सरेर पुँजी निर्माणमा मद्दत गर्छ र अतिरिक्त श्रम समाप्त भएपछि (Lewis Turning Point) वास्तविक ज्याला दर बढ्न थाल्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Todaro & Smith — Economic Development (Lewis Model)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-667',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'Global Core–Periphery & Terms-of-Trade Critique',
    subtopicId: 'PLN-DEV-34',
    subtopic: 'Structuralism & Dependency Theory (Prebisch–Singer Terms-of-Trade Hypothesis)',
    question:
      'What core empirical claim unites **Latin American Structuralism** and **Dependency Theory**, encapsulated in the **Prebisch–Singer Hypothesis**?',
    questionNe:
      'विकास अर्थशास्त्रको **संरचनावाद (Structuralism)** र **परनिर्भरता सिद्धान्त (Dependency Theory)** को आधार मानिने **प्रेबिस–सिंगर परिकल्पना (Prebisch–Singer Hypothesis)** ले कुन मुख्य निष्कर्ष प्रस्तुत गर्दछ?',
    options: [
      {
        key: 'A',
        text: 'Free trade automatically equalizes real per capita income between agricultural exporters and industrial leaders within five years',
        textNe: 'स्वच्छन्द व्यापारले ५ वर्षभित्रै कृषि निर्यातकर्ता र औद्योगिक देशको प्रतिव्यक्ति आय बराबर बनाउँछ',
      },
      {
        key: 'B',
        text: 'Over the long run, the net barter Terms of Trade tend to deteriorate secularly against primary-commodity exporting developing "periphery" nations relative to manufactured-goods exporting "core" nations (due to low income elasticity of food/raw-material demand and oligopolistic industrial pricing)',
        textNe: 'दीर्घकालमा प्राथमिक कृषि/कच्चा पदार्थ निर्यात गर्ने विकासोन्मुख "परिधि" (Periphery) देशहरूको व्यापार सर्त (Terms of Trade) औद्योगिक/निर्मित वस्तु निर्यात गर्ने विकसित "केन्द्र" (Core) देशहरूको तुलनामा निरन्तर खस्किँदै जान्छ',
      },
      {
        key: 'C',
        text: 'Primary agricultural commodities always have higher income elasticity of demand than electronics and machinery',
        textNe: 'प्राथमिक कृषि उपजको आय माग लोच सधैँ मेसिनरी र प्रविधि वस्तुभन्दा उच्च हुन्छ',
      },
      {
        key: 'D',
        text: 'Foreign direct investment is prohibited by dependency theorists in favor of central-bank hyperinflation',
        textNe: 'परनिर्भरता सिद्धान्तले प्रत्यक्ष वैदेशिक लगानी रोकेर अति-मुद्रास्फीति बढाउन सुझाव दिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Raúl Prebisch and Hans Singer independently observed in 1950 that because primary commodities face Engel’s law (low income elasticity) and competitive pricing while manufactured goods enjoy high income elasticity and market power, periphery exporters experience worsening terms of trade—motivating Structuralist Import-Substitution Industrialization (ISI) and Dependency critiques.',
    explanationNe:
      'प्रेबिस–सिंगर परिकल्पनाअनुसार प्राथमिक वस्तुको माग आय लोच कम हुने तर औद्योगिक वस्तुको माग आय लोच उच्च हुने भएकाले कच्चा पदार्थ निर्यातकर्ता गरिब देशहरूले दीर्घकालीन व्यापार घाटा र असमान विनिमय बेहोर्नुपर्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Development Economics — Prebisch–Singer & Dependency School',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-668',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MAC',
    topic: 'Business Cycle Amplification — Accelerator & Multiplier',
    subtopicId: 'PLN-MAC-20',
    subtopic: 'Investment Accelerator Principle (Induced Investment Proportional to ΔY)',
    question:
      'According to the **Investment Accelerator Principle** (J.M. Clark / Paul Samuelson’s multiplier–accelerator interaction), what drives net induced physical investment (`I_net`) in an economy?',
    questionNe:
      'समष्टिगत अर्थशास्त्रको **लगानी त्वरक सिद्धान्त (Investment Accelerator Principle)** अनुसार अर्थतन्त्रमा प्रेरित खुद लगानी (`I_net`) मुख्यतः केबाट निर्धारित हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Strictly the absolute level of household income, remaining positive even when aggregate output stops growing',
        textNe: 'केवल कुल आयको स्तरमा, उत्पादन वृद्धि रोकिँदा पनि सकारात्मक रहिरहने',
      },
      {
        key: 'B',
        text: 'Exclusively government customs revenue divided by the consumer price index',
        textNe: 'केवल सरकारी भन्सार राजस्वलाई उपभोक्ता मूल्य सूचकाङ्कले भाग गरेर',
      },
      {
        key: 'C',
        text: 'The RATE OF CHANGE of aggregate output/demand (`I_t = v · (Y_t − Y_{t−1})`), meaning even a slowdown in GDP growth rate—not necessarily an outright recession—can cause net investment spending to drop sharply',
        textNe: 'कुल उत्पादन वा मागको परिवर्तन दर (`I_t = v · (Y_t − Y_{t−1})`), जसको अर्थ आर्थिक मन्दी नै नआई वृद्धिदर सुस्त मात्र हुँदा पनि खुद लगानीमा ठूलो गिरावट आउन सक्छ',
      },
      {
        key: 'D',
        text: 'The inverse of the capital–output ratio squared minus nominal money velocity',
        textNe: 'पुँजी–उत्पादन अनुपातको वर्गको व्युत्क्रम मानबाट मुद्राको गति घटाएर',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'If desired capital stock K* = v·Y, then net investment I_t = K*_t − K*_{t−1} = v·(Y_t − Y_{t−1}). Because firms need extra capacity only when demand GROWS, merely slowing growth causes ΔY to shrink and net investment to fall—producing cyclical instability when combined with the Keynesian multiplier.',
    explanationNe:
      'त्वरक सिद्धान्तअनुसार आवश्यक पुँजी अनुपात K* = v·Y हुँदा खुद लगानी I_t = v·(Y_t − Y_{t−1}) हुन्छ। तसर्थ मागको वृद्धिदर मात्र कम हुँदा पनि खुद लगानी घट्छ र गुणक (Multiplier) सँग मिलेर व्यापार चक्र उत्पन्न गर्दछ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Macroeconomics — Samuelson Multiplier–Accelerator Model',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-669',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Central Bank & Finance target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MON',
    topic: 'Monetary Supply Mechanics',
    subtopicId: 'PLN-MON-07',
    subtopic: 'Monetary Base / High-Powered Money (H = C + R) & Money Multiplier Calculation',
    question:
      'In central-bank monetary control, **High-Powered Money** (the Monetary Base, `H` or `M₀`) consists of Currency held by the public (`C`) plus Bank Reserves (`R`). If the currency-to-deposit ratio `c = 0.25` and the bank reserve-to-deposit ratio `r = 0.15`, what is the resulting **Money Multiplier (`m`)** relating broad money `M = m · H`?',
    questionNe:
      'केन्द्रीय बैंकको मौद्रिक नियन्त्रणमा **उच्च-शक्तियुक्त मुद्रा (High-Powered Money / Monetary Base, `H = C + R`)** अन्तर्गत यदि जनतामाझ रहेको नगद–निक्षेप अनुपात `c = ०.२५` र बैंक मौज्दात–निक्षेप अनुपात `r = ०.१५` छ भने **मुद्रा गुणक (`Money Multiplier, m`)** कति हुन्छ?',
    options: [
      { key: 'A', text: '2.50', textNe: '२.५०' },
      { key: 'B', text: '4.00', textNe: '४.००' },
      { key: 'C', text: '6.67', textNe: '६.६७' },
      { key: 'D', text: '3.125 (m = (1 + c) / (c + r) = 1.25 / 0.40)', textNe: '३.१२५ [m = (1 + c) / (c + r) = १.२५ / ०.४०]' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Since M = C + D = (c + 1)D and H = C + R = (c + r)D, the Money Multiplier is m = (1 + c)/(c + r). Substituting c = 0.25 and r = 0.15 gives 1.25 / 0.40 = 3.125 (lower than the naive deposit-only 1/r = 6.67 due to public cash leakage c).',
    explanationNe:
      'मुद्रा गुणक सूत्र m = (1 + c)/(c + r) मा c = ०.२५ र r = ०.१५ राख्दा m = १.२५ / ०.४० = ३.१२५ प्राप्त हुन्छ। जनताले नगद होल्ड गर्दा (c > ०) मुद्रा गुणक घट्दछ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Monetary Economics — Money Multiplier & High-Powered Money',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-670',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist & Foreign Trade target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-INT',
    topic: 'Currency Unions & Exchange-Rate Regimes',
    subtopicId: 'PLN-INT-07',
    subtopic: 'Robert Mundell’s Optimal Currency Area (OCA) Criteria',
    question:
      'Under Nobel laureate Robert Mundell’s **Optimal Currency Area (OCA)** theory (used to evaluate monetary unions such as the Eurozone), which structural conditions allow member regions to share a single currency at minimal macroeconomic cost?',
    questionNe:
      'रोबर्ट मुन्डेलको **इष्टतम मुद्रा क्षेत्र (Optimal Currency Area - OCA)** सिद्धान्तअनुसार भिन्न क्षेत्र वा राष्ट्रहरूले साझा मुद्रा अपनाउँदा न्यून आर्थिक लागतका लागि कुन सर्तहरू आवश्यक मानिन्छन्?',
    options: [
      {
        key: 'A',
        text: 'Total prohibition on labor migration and rigid downward nominal wages across regions',
        textNe: 'क्षेत्रहरूबीच श्रमिक आवागमनमा प्रतिबन्ध र कडा स्थिर ज्यालादर',
      },
      {
        key: 'B',
        text: 'High cross-border factor mobility (especially labor), wage and price flexibility, synchronized business cycles/asymmetric-shock symmetry, and cross-regional fiscal transfer mechanisms',
        textNe: 'उच्च श्रम तथा पुँजी गतिशीलता, ज्याला तथा मूल्य लचकता, समानुपातिक व्यापार चक्र (असममित आघात नहुनु) र सङ्कटको बेला अन्तर–क्षेत्रीय वित्तीय हस्तान्तरण (Fiscal Transfer) संयन्त्र',
      },
      {
        key: 'C',
        text: 'Unrelated asymmetric industrial shocks paired with zero fiscal integration',
        textNe: 'कुनै वित्तीय समन्वय बिनाका पूर्णतः असमान आर्थिक आघातहरू',
      },
      {
        key: 'D',
        text: 'Closing all domestic commercial banks and banning cross-border merchandise trade',
        textNe: 'सबै वाणिज्य बैंक बन्द गरी सीमापार व्यापार रोक्नु',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Giving up independent monetary policy and exchange-rate adjustment hurts when one member suffers an asymmetric downturn. Mundell (1961), McKinnon (1963), and Kenen (1969) showed labor mobility, wage flexibility, trade openness/diversification, and fiscal risk-sharing substitute for floating currencies.',
    explanationNe:
      'साझा मुद्रा अपनाउँदा स्वतन्त्र मौद्रिक र विनिमय नीति गुम्ने भएकाले श्रमिक गतिशीलता, ज्याला लचकता, समान व्यापार चक्र र संकटमा वित्तीय हस्तान्तरण व्यवस्था भएमा मात्र मुद्रा क्षेत्र इष्टतम बन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'International Finance — Mundell (1961) Optimal Currency Areas',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-671',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Agricultural Economist target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-MIC',
    topic: 'Dynamic Market Adjustment — Cobweb Theorem',
    subtopicId: 'PLN-MIC-09',
    subtopic: 'Lagged Agricultural Supply (Q_s,t = f(P_{t-1})) & Damped Convergence Condition',
    question:
      'In the dynamic **Cobweb Theorem** explaining cyclical price fluctuations in agriculture (where planting decisions depend on last season’s price, `Q_s,t = f(P_{t−1})`, while demand responds to current price `P_t`), under what geometric slope condition do prices **converge** toward equilibrium (*damped cobweb*)?',
    questionNe:
      'कृषि उपजमा अघिल्लो वर्षको मूल्यका आधारमा वर्तमान आपूर्ति तय हुने (`Q_s,t = f(P_{t−1})`) **कोबवेब प्रमेय (Cobweb Theorem)** अनुसार बजार मूल्य सन्तुलनतर्फ **अभिसरित (Converge / Damped)** हुन माग र आपूर्ति वक्रको ढाल (Slope) बीच कस्तो सम्बन्ध हुनुपर्छ?',
    options: [
      {
        key: 'A',
        text: 'The demand curve is strictly steeper than the supply curve (divergent explosion)',
        textNe: 'माग वक्र आपूर्ति वक्रभन्दा ठाडो (Steeper) हुँदा',
      },
      {
        key: 'B',
        text: 'Demand elasticity is zero while supply is infinitely elastic',
        textNe: 'माग लोच शून्य र आपूर्ति लोच अनन्त हुँदा',
      },
      {
        key: 'C',
        text: 'In standard price-on-vertical-axis graphs, the SUPPLY curve is steeper (less elastic) than the DEMAND curve (|slope of S| > |slope of D|), meaning supply responds less sharply to price shocks than demand',
        textNe: 'मूल्य ठाडो अक्षमा राख्दा आपूर्ति वक्रको ढालको निरपेक्ष मान माग वक्रभन्दा बढी (अर्थात् आपूर्ति वक्र बढी ठाडो र कम लोचदार) हुँदा, जसले मूल्य उतारचढाव क्रमशः घट्दै सन्तुलनमा आउँछ',
      },
      {
        key: 'D',
        text: 'Supply and demand slopes are identical in magnitude (continuous perpetual cycle)',
        textNe: 'माग र आपूर्ति वक्रको ढालको परिमाण बराबर हुँदा (निरन्तर स्थायी चक्र)',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'With P on the vertical axis and Q on the horizontal axis: damped convergence happens when |dP/dQ|_S > |dP/dQ|_D (equivalently |dQ_D/dP| > |dQ_S/dP|—demand reacts more than lagged supply). Equal slopes create perpetual cobweb loops, and steeper demand causes explosive divergence.',
    explanationNe:
      'कोबवेब प्रमेयअनुसार आपूर्ति वक्र माग वक्रभन्दा कम लोचदार (ठाडो) हुँदा (|Slope_S| > |Slope_D|) प्रत्येक चक्रमा मूल्य उतारचढाव साँघुरिँदै सन्तुलनमा फर्कन्छ; बराबर भए निरन्तर घुमिरहन्छ र विपरीत भए अस्थिर बन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Microeconomic Dynamics — Ezekiel’s Cobweb Model',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-672',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Economist / Planning Officer target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-DEV',
    topic: 'Consumption Structure & Foreign-Aid Gap Planning',
    subtopicId: 'PLN-DEV-35',
    subtopic: 'Engel’s Law (Declining Food Budget Share) & Chenery–Strout Dual-Gap Model',
    question:
      'Which combination accurately defines Ernst Engel’s empirical **Engel’s Law** and Hollis Chenery & Alan Strout’s **Dual-Gap (Two-Gap) Model** of developing-country growth?',
    questionNe:
      'अर्थशास्त्रमा **एन्जेलको नियम (Engel’s Law)** र चेनेरी–स्ट्राउटको **दोहोरो अन्तराल मोडेल (Dual-Gap Model)** को सही व्याख्या कुन हो?',
    options: [
      {
        key: 'A',
        text: 'Engel’s Law claims rich households spend a larger share of income on basic grain; Dual-Gap refers to inflation and unemployment only',
        textNe: 'एन्जेल नियमअनुसार धनी परिवारले आयको ठूलो अंश आधारभूत खाद्यान्नमा खर्च गर्छन् र दोहोरो अन्तरालले मुद्रास्फीति–बेरोजगारी मात्र जनाउँछ',
      },
      {
        key: 'B',
        text: 'Both theories prove foreign remittance eliminates all fiscal deficits automatically',
        textNe: 'दुवै सिद्धान्तले विप्रेषणले स्वतः सबै बजेट घाटा समाप्त गर्ने प्रमाणित गर्छन्',
      },
      {
        key: 'C',
        text: 'Engel’s Law forbids agricultural taxation; Dual-Gap restricts planning to urban municipalities',
        textNe: 'एन्जेल नियमले कृषि कर निषेध गर्छ र दोहोरो अन्तराल सहरमा मात्र लागू हुन्छ',
      },
      {
        key: 'D',
        text: 'Engel’s Law states that as household income rises, the PROPORTION (budget share) spent on food falls even if absolute food spending rises (food income elasticity < 1); the Dual-Gap Model identifies two distinct constraints on target growth in developing nations—the domestic Savings–Investment Gap and the Foreign-Exchange (Import–Export) Gap—bridged by foreign capital/aid',
        textNe: 'एन्जेल नियमअनुसार घरपरिवारको आय बढ्दै जाँदा कुल खाद्यान्न खर्च रकम बढे पनि आयमा खाद्यान्न खर्चको अनुपात/अंश घट्दै जान्छ (आय लोच < १); र दोहोरो अन्तराल मोडेलले विकासोन्मुख राष्ट्रमा लक्ष्यित आर्थिक वृद्धिका लागि स्वदेशी बचत–लगानी अन्तराल र विदेशी मुद्रा (आयात–निर्यात) अन्तराल गरी दुई बाधक देखाउँछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Engel’s Law (1857) explains structural shifts away from agriculture toward services/manufacturing as economies grow rich. Meanwhile, Chenery–Strout (1966) showed why external financing often relaxes a binding foreign-exchange bottleneck (capital-goods imports) even when domestic savings appear available (or vice versa).',
    explanationNe:
      'एन्जेल नियमले आय बढेसँगै उपभोगमा खाद्यान्नको हिस्सा घट्ने (र सेवा/औद्योगिक वस्तुको हिस्सा बढ्ने) तथ्य दर्शाउँछ भने चेनेरी–स्ट्राउटको दोहोरो अन्तराल मोडेलले बचत अन्तराल र वैदेशिक विनिमय अन्तराल पूरा गर्न बाह्य पुँजी/सहायताको भूमिका स्पष्ट पार्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Development Planning — Engel (1857) & Chenery–Strout (1966)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-673',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Economics, Planning & Quantitative Aptitude',
    post: 'Section Officer / Planning & Operations Research target',
    paper: 'Paper I & III: Development Economics & Governance',
    subject: 'Development Planning & Economics',
    topicId: 'PLN-OR',
    topic: 'Optimization & Resource Valuation',
    subtopicId: 'PLN-OR-01',
    subtopic: 'Linear Programming (Simplex Vertex Search) & Dual Shadow Prices',
    question:
      'In public-sector optimization using **Linear Programming (LP)** and the **Simplex Method**, what guarantee governs the optimal solution and what economic meaning does a **Dual Variable (Shadow Price)** carry?',
    questionNe:
      'सार्वजनिक योजना तर्जुमामा **लिनियर प्रोग्रामिङ (Linear Programming)** र **सिम्प्लेक्स विधि (Simplex Method)** प्रयोग गर्दा इष्टतम समाधान र **डुअल चल (Shadow Price)** को आर्थिक अर्थ के हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Optimal LP solutions lie strictly in the interior of the feasible region, and Slack constraints always have positive shadow prices',
        textNe: 'इष्टतम समाधान सधैँ सम्भाव्य क्षेत्रको भित्री भागमा पर्छ र प्रयोग नभएको स्रोत (Slack) को सधैँ सकारात्मक Shadow Price हुन्छ',
      },
      {
        key: 'B',
        text: 'For a bounded non-empty convex feasible polytope, the optimum is ALWAYS attained at an Extreme Point (Vertex), which the Simplex Method traverses monotonically along edges; at optimality, each Dual variable represents the resource’s Shadow Price (marginal increase in objective value from 1 extra unit of that constraint—zero for non-binding/slack constraints by Complementary Slackness)',
        textNe: 'गैर–खाली परिबद्ध सम्भाव्य बहुभुज (Polytope) मा इष्टतम मान सधैँ एक कुना बिन्दु (Extreme Vertex) मा प्राप्त हुन्छ; र डुअल चलले सम्बन्धित स्रोतको छाया मूल्य (Shadow Price — स्रोत १ एकाइ थप्दा उद्देश्य फलनमा आउने सीमान्त वृद्धि, तथा पूर्ण प्रयोग नभएको स्रोतमा शून्य) जनाउँछ',
      },
      {
        key: 'C',
        text: 'Simplex Method works only for quadratic non-linear utility maximization without linear constraints',
        textNe: 'सिम्प्लेक्स विधि केवल गैर–रेखीय द्विघात समस्यामा मात्र चल्दछ',
      },
      {
        key: 'D',
        text: 'Shadow price equals the market retail VAT rate regardless of whether a constraint is binding',
        textNe: 'स्रोत पूर्ण प्रयोग भए वा नभए पनि Shadow Price सधैँ खुद्रा मु.अ.कर दर बराबर हुन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'By the Fundamental Theorem of Linear Programming, if an optimal solution exists, at least one extreme vertex achieves it. Duality and Complementary Slackness imply slack resources have zero shadow price (extra units add zero value), while binding bottlenecks carry positive scarcity rents (shadow prices).',
    explanationNe:
      'लिनियर प्रोग्रामिङमा इष्टतम बिन्दु सम्भाव्य क्षेत्रको शीर्ष बिन्दु (Vertex) मा भेटिन्छ जसलाई सिम्प्लेक्सले क्रमशः सुधार गर्दै खोज्छ। पूर्ण खपत भएको बाधक स्रोतमा मात्र सकारात्मक Shadow Price हुन्छ र बचत (Slack) स्रोतमा शून्य हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Operations Research & Public Project Planning (Dantzig Simplex)',
    sourcePath: '/materials/development-planning-16th-plan.pdf',
  },
  {
    id: 'PSC-PLN-674',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-TW',
    topic: 'Work Efficiency Ratio',
    subtopicId: 'IQ-TW-02',
    subtopic: 'Finding Solo Completion Time When A Is 50% More Efficient Than B',
    question:
      'Officer `A` is `50%` more efficient than Officer `B`. Working together, `A` and `B` complete a field survey report in `12 days`. In how many days can **Officer `B` alone** finish the entire report?',
    questionNe:
      'अधिकृत `A` को कार्यक्षमता अधिकृत `B` को भन्दा `५०%` बढी छ। दुवै मिली काम गर्दा एक सर्वेक्षण प्रतिवेदन `१२ दिन` मा तयार गर्दछन् भने **अधिकृत `B` एक्लैले** उक्त काम कति दिनमा सम्पन्न गर्न सक्लान्?',
    options: [
      { key: 'A', text: '20 days', textNe: '२० दिन' },
      { key: 'B', text: '24 days', textNe: '२४ दिन' },
      { key: 'C', text: '30 days', textNe: '३० दिन' },
      { key: 'D', text: '36 days', textNe: '३६ दिन' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Let B’s daily rate = 2 units/day. Then A’s rate (50% more) = 3 units/day. Combined rate = 5 units/day, so total work = 5 × 12 = 60 units. Thus B alone requires 60 / 2 = 30 days (while A alone takes 60/3 = 20 days).',
    explanationNe:
      'B को दैनिक कार्यक्षमता २ एकाइ मान्दा ५०% बढी क्षमता भएको A को दैनिक काम ३ एकाइ हुन्छ। दुवैको संयुक्त गति = ५ एकाइ/दिन हुँदा कुल काम = ५ × १२ = ६० एकाइ। तसर्थ B एक्लैलाई ६० / २ = ३० दिन लाग्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-675',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Banking target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-FIN',
    topic: 'Compound vs Simple Interest',
    subtopicId: 'IQ-FIN-02',
    subtopic: '3-Year CI − SI Difference on NPR 20,000 at 10% p.a.',
    question:
      'What is the difference between **Compound Interest** (compounded annually) and **Simple Interest** on a principal of **NPR 20,000** at **10% per annum** for **3 years**?',
    questionNe:
      '**रु. २०,०००** साँवाको वार्षिक **१०%** ब्याजदरले **३ वर्ष** मा हुने **वार्षिक चक्रवृद्धि ब्याज** र **साधारण ब्याज** बीचको अन्तर कति हुन्छ?',
    options: [
      { key: 'A', text: 'NPR 200', textNe: 'रु. २००' },
      { key: 'B', text: 'NPR 420', textNe: 'रु. ४२०' },
      { key: 'C', text: 'NPR 600', textNe: 'रु. ६००' },
      { key: 'D', text: 'NPR 620', textNe: 'रु. ६२०' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'SI = 20,000 × 0.10 × 3 = NPR 6,000. CI = 20,000 × (1.10³ − 1) = 20,000 × 0.331 = NPR 6,620. Difference CI − SI = 6,620 − 6,000 = NPR 620 (shortcut: P·r²·(3 + r) = 20,000 × 0.01 × 3.1 = 620).',
    explanationNe:
      'साधारण ब्याज = २०,००० × १०% × ३ = रु. ६,०००; चक्रवृद्धि ब्याज = २०,००० × [(१.१)³ − १] = २०,००० × ०.३३१ = रु. ६,६२०। अन्तर = ६,६२० − ६,००० = रु. ६२०।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-676',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-PRF',
    topic: 'Markup & Discount Percentage',
    subtopicId: 'IQ-PRF-02',
    subtopic: '40% Markup Followed by 25% Discount — Net Profit/Loss Percentage',
    question:
      'A retailer sets the Marked Price of a book `40%` above its Cost Price and then offers a `25%` discount to customers on the Marked Price. What is the retailer’s **net profit or loss percentage**?',
    questionNe:
      'एउटा पुस्तक पसलेले क्रय मूल्यभन्दा `४०%` बढी अङ्कित मूल्य (Marked Price) तोकेर ग्राहकलाई अङ्कित मूल्यमा `२५%` छुट दिई बिक्री गर्दछ भने उसलाई खुद कति प्रतिशत नाफा वा नोक्सान हुन्छ?',
    options: [
      { key: 'A', text: '15% profit', textNe: '१५% नाफा' },
      { key: 'B', text: '5% profit', textNe: '५% नाफा' },
      { key: 'C', text: '5% loss', textNe: '५% नोक्सान' },
      { key: 'D', text: 'No profit, no loss (0%)', textNe: 'न नाफा न नोक्सान (०%)' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Assume Cost Price CP = 100. Marked Price MP = 100 + 40 = 140. Selling Price SP = 140 × (1 − 0.25) = 140 × 0.75 = 105. Net gain = 105 − 100 = 5% profit.',
    explanationNe:
      'क्रय मूल्य १०० मान्दा अङ्कित मूल्य = १४० हुन्छ। २५% छुट दिँदा विक्रय मूल्य = १४० × ७५% = १०५ हुन्छ। तसर्थ खुद १०५ − १०० = ५% नाफा हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-677',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-AGE',
    topic: 'Linear Equations — Ages',
    subtopicId: 'IQ-AGE-01',
    subtopic: 'Father and Daughter Age Ratio Shifting Over 5 Years',
    question:
      'The ratio of the present ages of a father and his daughter is `7 : 2`. **Five years from now**, the ratio of their ages will become `8 : 3`. What is the **father’s present age**?',
    questionNe:
      'बाबु र छोरीको हालको उमेरको अनुपात `७ : २` छ। **५ वर्षपछि** उनीहरूको उमेरको अनुपात `८ : ३` हुनेछ भने **बाबुको हालको उमेर** कति वर्ष होला?',
    options: [
      { key: 'A', text: '28 years', textNe: '२८ वर्ष' },
      { key: 'B', text: '42 years', textNe: '४२ वर्ष' },
      { key: 'C', text: '35 years', textNe: '३५ वर्ष' },
      { key: 'D', text: '49 years', textNe: '४९ वर्ष' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Let present ages be 7x and 2x. In 5 years: (7x + 5)/(2x + 5) = 8/3 ⇒ 21x + 15 = 16x + 40 ⇒ 5x = 25 ⇒ x = 5. Father’s present age = 7 × 5 = 35 years (daughter = 10; in 5 years, 40 : 15 = 8 : 3).',
    explanationNe:
      'हालको उमेर ७x र २x मान्दा (७x + ५)/(२x + ५) = ८/३ ⇒ २१x + १५ = १६x + ४० ⇒ ५x = २५ ⇒ x = ५। तसर्थ बाबुको हालको उमेर = ७ × ५ = ३५ वर्ष।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC IQ & Quantitative Reasoning Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-678',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-MAT',
    topic: 'Alphanumeric Matrix Reasoning',
    subtopicId: 'IQ-MAT-01',
    subtopic: 'Row Product of Alphabetical Positions (A=1..Z=26)',
    question:
      'Using standard alphabetical positions (`A = 1, B = 2, ..., Z = 26`), identify the missing number (`?`) in the following `3 × 3` matrix:\n\nRow 1: `C | F | 18`\nRow 2: `E | H | 40`\nRow 3: `G | K | ?`',
    questionNe:
      'अंग्रेजी वर्णमालाको क्रममान (`A = १, B = २, ..., Z = २६`) प्रयोग गरी तलको `३ × ३` म्याट्रिक्समा प्रश्नवाचक चिन्ह (`?`) को स्थानमा आउने सङ्ख्या पत्ता लगाउनुहोस्:\n\nपहिलो पङ्क्ति: `C | F | १८`\nदोस्रो पङ्क्ति: `E | H | ४०`\nतेस्रो पङ्क्ति: `G | K | ?`',
    options: [
      { key: 'A', text: '63', textNe: '६३' },
      { key: 'B', text: '70', textNe: '७०' },
      { key: 'C', text: '84', textNe: '८४' },
      { key: 'D', text: '77', textNe: '७७' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'In each row, the numerical value in column 3 equals the product of the alphabetical ranks of columns 1 and 2: Row 1: C(3) × F(6) = 18; Row 2: E(5) × H(8) = 40; Row 3: G(7) × K(11) = 77.',
    explanationNe:
      'प्रत्येक पङ्क्तिको तेस्रो कोठाको सङ्ख्या पहिलो र दोस्रो अक्षरको वर्णमाला स्थानको गुणनफल हो: C(३)×F(६)=१८; E(५)×H(८)=४०; तसर्थ G(७)×K(११) = ७७।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Alphanumeric Matrix IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-679',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-BLD',
    topic: 'Blood Relations Deduction',
    subtopicId: 'IQ-BLD-01',
    subtopic: 'Single-Lineage Relationship Identification ("Only Daughter of My Mother")',
    question:
      'Pointing to a photograph of a young man, **Ramesh** (a male civil servant) remarks: *"His mother is the **only daughter** of my mother."* How is the young man in the photograph related to **Ramesh**?',
    questionNe:
      'एउटा युवकको तस्बिर देखाउँदै **रमेश** (पुरुष कर्मचारी) ले भन्छन्: *"यी युवककी आमा मेरी आमाकी **एकमात्र छोरी** हुन्।"* तस्बिरमा रहेका ती युवक रमेशको के नाता पर्दछन्?',
    options: [
      { key: 'A', text: 'Son (छोरा)', textNe: 'छोरा' },
      { key: 'B', text: 'Nephew / Sister’s son (भाञ्जा)', textNe: 'भाञ्जा' },
      { key: 'C', text: 'Brother (दाजु/भाइ)', textNe: 'दाजु/भाइ' },
      { key: 'D', text: 'Cousin (काका/मामाको छोरा)', textNe: 'काका/मामाको छोरा' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Since Ramesh is male, the "only daughter of Ramesh’s mother" is Ramesh’s sister. The man in the photograph has Ramesh’s sister as his mother, making him Ramesh’s Nephew (sister’s son / भाञ्जा).',
    explanationNe:
      'रमेश पुरुष भएकाले "रमेशकी आमाकी एकमात्र छोरी" भन्नाले रमेशकी दिदी/बहिनी बुझिन्छ। ती युवककी आमा रमेशकी दिदी/बहिनी भएकाले ती युवक रमेशका भाञ्जा पर्दछन्।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Verbal & Blood-Relation IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-680',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Kharidar / Technical target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-DIR',
    topic: 'Spatial Direction Sense',
    subtopicId: 'IQ-DIR-01',
    subtopic: 'Net Displacement After Sequential 90° Right and Left Turns',
    question:
      'Starting from headquarters, an inspector walks `12 km North`, turns **right** and walks `9 km`, turns **right** again and walks `12 km`, and finally turns **left** and walks `6 km`. How far and in which direction is the inspector now from the starting point?',
    questionNe:
      'कार्यालयबाट सुरु गरी एक निरीक्षक `१२ कि.मि. उत्तर` हिँड्दछन्, त्यसपछि **दायाँ** मोडिएर `९ कि.मि.` हिँड्दछन्, पुनः **दायाँ** मोडिएर `१२ कि.मि.` हिँड्दछन् र अन्त्यमा **बायाँ** मोडिएर `६ कि.मि.` हिँड्दछन्। अब उनी सुरुको स्थानबाट कति दूरी र कुन दिशामा छन्?',
    options: [
      { key: 'A', text: '3 km East', textNe: '३ कि.मि. पूर्व' },
      { key: 'B', text: '15 km West', textNe: '१५ कि.मि. पश्चिम' },
      { key: 'C', text: '15 km East', textNe: '१५ कि.मि. पूर्व' },
      { key: 'D', text: '12 km South-East', textNe: '१२ कि.मि. दक्षिण–पूर्व' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Track coordinates from (0, 0): 12 km N → (0, 12) facing N; turn right (East) 9 km → (9, 12) facing E; turn right (South) 12 km → (9, 0) facing S; when facing South, a LEFT turn points East, walking 6 km → (15, 0). Net displacement = 15 km East.',
    explanationNe:
      '(०, ०) बाट १२ कि.मि. उत्तर (०, १२), दायाँ ९ कि.मि. पूर्व (९, १२), पुनः दायाँ १२ कि.मि. दक्षिण (९, ०)। दक्षिण फर्केको अवस्थामा बायाँ मोडिँदा पूर्व दिशा पर्दछ; ६ कि.मि. पूर्व जाँदा (१५, ०) अर्थात् सुरुको स्थानबाट १५ कि.मि. पूर्वमा पुगिन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Spatial Direction IQ Set',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
  {
    id: 'PSC-PLN-681',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'General Mental Ability & Quantitative Aptitude',
    post: 'Section Officer / Technical IQ target',
    paper: 'Paper I: General Mental Ability (IQ)',
    subject: 'IQ & Numerical Reasoning',
    topicId: 'IQ-SYL',
    topic: 'Categorical Syllogism Deduction',
    subtopicId: 'IQ-SYL-01',
    subtopic: 'Valid Set-Inclusion & Universal Exclusion Conclusions',
    question:
      '**Statements:**\n1. All tigers are mammals.\n2. All mammals are vertebrates.\n3. No insect is a vertebrate.\n\nWhich of the following conclusions **NECESSARILY FOLLOW** from the statements above? *(Select all that apply)*',
    questionNe:
      '**कथनहरू:**\n१. सबै बाघ स्तनधारी हुन्।\n२. सबै स्तनधारी मेरुदण्डीय (Vertebrates) हुन्।\n३. कुनै पनि कीरा मेरुदण्डीय होइनन्।\n\nमाथिका कथनहरूबाट कुन निष्कर्षहरू **निश्चित रूपमा निस्कन्छन्**? *(मिल्ने सबै छान्नुहोस्)*',
    options: [
      { key: 'A', text: 'All tigers are vertebrates', textNe: 'सबै बाघ मेरुदण्डीय हुन्' },
      { key: 'B', text: 'No tiger is an insect', textNe: 'कुनै पनि बाघ कीरा होइन' },
      { key: 'C', text: 'Some vertebrates are tigers', textNe: 'केही मेरुदण्डीय बाघ हुन्' },
      { key: 'D', text: 'All vertebrates are mammals', textNe: 'सबै मेरुदण्डीय स्तनधारी हुन्' },
    ],
    correct_options: ['A', 'B', 'C'],
    is_multi_select: true,
    explanation:
      'Set logic: Tigers ⊆ Mammals ⊆ Vertebrates, and Insects ∩ Vertebrates = ∅. Hence Tigers ⊆ Vertebrates (A follows); since Tigers cannot intersect Vertebrates’ complement Insects, No tiger is an insect (B follows); converting "All tigers are vertebrates" yields "Some vertebrates are tigers" (C follows). Converse "All vertebrates are mammals" (D) is invalid.',
    explanationNe:
      'बाघ ⊆ स्तनधारी ⊆ मेरुदण्डीय, तथा कीरा ∩ मेरुदण्डीय = ∅। तसर्थ सबै बाघ मेरुदण्डीय हुन् (A), कुनै बाघ कीरा होइन (B), र केही मेरुदण्डीय बाघ हुन् (C) सही निष्कर्ष हुन्। तर उल्टो कथन "सबै मेरुदण्डीय स्तनधारी हुन्" (D) निश्चित हुँदैन।',
    difficulty: 'Medium',
    marks: 2,
    sourceTitle: 'PSC Categorical Logic & Syllogisms',
    sourcePath: '/materials/psc-iq-quantitative.pdf',
  },
];
