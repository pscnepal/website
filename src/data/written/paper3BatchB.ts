import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const PLAN16_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const NLSS4_PDF =
  'https://giwmscdnone.gov.np/media/app/public/36/posts/1719375782_27.pdf';
const ECON_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';

export const PAPER_3_BATCH_B_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3028',
    subject: 'National Planning & 16th Plan',
    marks: 10,
    sourceTitle: '16th Periodic Plan (2081/82–2085/86) Strategy & Targets',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Operationalizing the 16th Plan’s Core Targets: Bridging Plan Ambition & Fiscal Execution',
      question:
        'The 16th Periodic Plan targets 7.3% average GDP growth, reducing absolute poverty to 12%, and raising per-capita income past USD 2,351 by 2085/86—yet Nepal’s 15th Plan missed most quantitative benchmarks. Diagnose why periodic plans underperform and design execution guardrails.',
      introduction:
        'Ambitious 5-year planning documents become symbolic manuals unless backed by realistic private-investment mobilization, project readiness, and binding accountability.',
      sections: [
        [
          '1. Causes of Plan–Budget Disconnects (15th Plan Lessons)',
          'Over-optimistic assumptions of private and FDI inflows (~70%+ investment share expected), unaligned annual Red Book pork-barrel insertions, delayed environmental/land clearances, and fragile three-tier data monitoring crippled 15th Plan delivery.',
        ],
        [
          '2. Execution Guardrails for 16th Plan Structural Transformation',
          'Enforce rigid MTEF & National Project Bank alignment so only 16th Plan priority-matrix projects receive funding, unlock private-sector confidence via predictable tax/FDI rules and reliable energy grids, establish quarterly Prime Minister–Chief Minister results dashboards tracking sector KPIs, and prioritize high-yield agriculture, tourism, hydro, and IT pillars.',
        ],
      ],
      conclusion:
        'Binding Red Book allocations to Project Bank readiness and quarterly federal–provincial KPI reviews turns 16th Plan ambitions into lived outcomes.',
    },
    ne: {
      title: 'सोह्रौँ योजना (२०८१/८२–२०८५/८६) का लक्ष्य कार्यान्वयन: योजना र बजेटबीचको खाडल पूर्ति',
      question:
        'सोह्रौँ योजनाले औसत ७.३% आर्थिक वृद्धि, गरिबी १२% मा झार्ने र प्रतिव्यक्ति आय २,३५१ डलर पुर्‍याउने लक्ष्य राखे पनि पन्ध्रौँ योजनाका अधिकांश लक्ष्य अधुरा रहे । योजना र वास्तविक कार्यान्वयनबीचको खाडल पुर्ने उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'महत्त्वाकाङ्क्षी पञ्चवर्षीय लक्ष्यहरू निजी लगानीको वास्तविक विश्वास, आयोजना तयारी र वार्षिक बजेट अनुशासनबिना कागजमै सीमित हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. पन्ध्रौँ योजनाको अनुभव र योजना–बजेट विच्छेद',
          'अवास्तविक निजी–वैदेशिक लगानी अपेक्षा, आयोजना बैंकबाहिरका खुद्रे योजनामा बजेट छरिनु, जग्गा–वन स्वीकृति ढिलाइ र तीन तहबीच अनुगमन कमजोरीले लक्ष्य पछाडि पर्‍यो ।',
        ],
        [
          '२. सोह्रौँ योजनाको नतिजामुखी कार्यान्वयन ढाँचा',
          'आयोजना बैंक र MTEF सँग रेडबुकलाई पूर्ण आबद्ध गर्ने, कर–लगानी नीतिगत स्थिरता र विद्युत्–पूर्वाधारबाट निजी पुँजी आकर्षित गर्ने तथा प्रधानमन्त्री–मुख्यमन्त्री त्रैमासिक नतिजा ड्यासबोर्डबाट प्रगति समीक्षा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वार्षिक बजेटलाई आयोजना बैंकसँग कडाइले जोड्दा र त्रैमासिक नतिजा निगरानी गर्दा मात्र सोह्रौँ योजनाका रूपान्तरण लक्ष्य पूरा हुन्छन् ।',
    },
    rubric: [
      ['Cited 16th Plan quantitative targets (7.3% growth, 12% poverty, $2,351 income) vs 15th Plan shortfalls.', 'सोह्रौँ योजनाका लक्ष्य र पन्ध्रौँ योजनाका अवरोध तुलना गरिएको ।'],
      ['Proposed Project Bank/MTEF budget lock, FDI policy predictability, and PM-CM KPI dashboards.', 'आयोजना बैंक आबद्धता, लगानी स्थिरता र त्रैमासिक ड्यासबोर्ड सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3029',
    subject: 'Poverty Dynamics & NLSS-IV',
    marks: 10,
    sourceTitle: 'Nepal Living Standards Survey IV (NLSS-IV 2022/23)',
    sourcePath: NLSS4_PDF,
    en: {
      title: 'NLSS-IV Findings: Declining National Poverty (20.27%) vs Stark Regional Disparities',
      question:
        'According to NLSS-IV (2022/23), national absolute poverty stands at 20.27% under the updated ~NPR 72,908 consumption threshold—yet Sudurpashchim (~34.2%) and rural regions lag drastically behind urban Bagmati (~12.6%). Analyze the drivers of spatial poverty and targeted convergence.',
      introduction:
        'National averages conceal deep geographic dualism: remittance-driven urban corridors advance rapidly while remote rural belts remain trapped in precarious subsistence.',
      sections: [
        [
          '1. Spatial & Social Drivers Highlighted by NLSS-IV',
          'Poverty concentrates heavily in rural areas (~24.66% vs ~18.34% urban), Sudurpashchim, Karnali, and parts of Madhesh—driven by rain-fed tiny landholdings, lower-quality basic schools, seasonal low-wage Indian migration, and recurring climate/flood shocks alongside vulnerability of households clustered just above the poverty line.',
        ],
        [
          '2. Spatial Convergence & Resilience Strategy',
          'Weight NNRFC equalization and conditional grants heavily toward lagging Human Development/MPI wards; invest in year-round climate-smart irrigation, high-value mountain agro-corridors, and rural road maintenance; and pair cash safety nets with productive graduation packages (*skills + asset grants*) so near-poor households resist shocks.',
        ],
      ],
      conclusion:
        'Channelling equalization capital and productive graduation programs into Sudurpashchim, Karnali, and rural Madhesh bridges Nepal’s spatial divide.',
    },
    ne: {
      title: 'चौथो जीवनस्तर सर्वेक्षण (NLSS-IV): राष्ट्रिय गरिबी (२०.२७%) र गहिरो प्रादेशिक असमानता',
      question:
        'चौथो नेपाल जीवनस्तर सर्वेक्षण (NLSS-IV) ले अद्यावधिक ~रु. ७२,९०८ मापदण्डमा राष्ट्रिय गरिबी २०.२७% देखाए पनि सुदूरपश्चिम (~३४.२%) र ग्रामीण क्षेत्र तथा बागमती (~१२.६%) बीच ठुलो खाडल देखाएको छ । क्षेत्रीय गरिबीका कारण र समतामूलक अभिसरण उपाय लेख्नुहोस् ।',
      introduction:
        'राष्ट्रिय औसत अङ्कले सहर र सुगम करिडोरको सुधार देखाए पनि दुर्गम ग्रामीण क्षेत्र र सीमान्तकृत समुदाय अझै बहुआयामिक अभावमा छन् ।',
      sections: [
        [
          '१. NLSS-IV ले देखाएको भौगोलिक–सामाजिक असमानताका कारण',
          'ग्रामीण गरिबी (~२४.६६%) सहरी (~१८.३४%) भन्दा उच्च रहनु, सिँचाइबिनाको सानो खेत, कमजोर सामुदायिक शिक्षा, मौसमी भारतीय श्रम पलायन र जलवायु–बाढी जोखिमले सुदूरपश्चिम, कर्णाली र मधेस पछाडि परेका छन् ।',
        ],
        [
          '२. प्रादेशिक अभिसरण र गरिबी–उन्मुक्ति रणनीति',
          'NNRFC अनुदानमा मानव विकास–MPI पिछडिएका वडालाई उच्च भार दिने, दिगो सिँचाइ र उच्च–मूल्य कृषि करिडोर निर्माण गर्ने तथा जोखिममा रहेका परिवारलाई सीप र पुँजीसहितको *गरिबी स्तरोन्नति (Graduation)* प्याकेज लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पछाडि परेका प्रदेशमा लक्षित अनुदान भार, सिँचाइ–बजार पूर्वाधार र उत्पादनशील स्तरोन्नति कार्यक्रमले क्षेत्रीय खाडल पुर्दछन् ।',
    },
    rubric: [
      ['Cited NLSS-IV 20.27% national, ~24.66% rural vs ~18.34% urban, and Sudurpashchim/Bagmati gap.', 'NLSS-IV का २०.२७%, ग्रामीण/सहरी र सुदूरपश्चिम/बागमती तथ्याङ्क विश्लेषण गरिएको ।'],
      ['Recommended NNRFC spatial weighting, irrigation corridors, and productive graduation programs.', 'NNRFC क्षेत्रीय भार, सिँचाइ र गरिबी स्तरोन्नति कार्यक्रम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3030',
    subject: 'Multidimensional Poverty & Inclusion',
    marks: 10,
    sourceTitle: 'Nepal Multidimensional Poverty Index (MPI) Report & NPC',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Multidimensional Poverty Index (MPI) Across Provinces: Tackling Karnali & Madhesh Deprivations',
      question:
        'While income poverty reflects cash consumption, Nepal’s Multidimensional Poverty Index (MPI ~17.4%) captures overlapping deprivations in nutrition, schooling, clean cooking fuel, sanitation, and housing. Contrast Karnali and Madhesh MPI drivers and tailor provincial interventions.',
      introduction:
        'Cash income alone cannot buy safe piped water, clean indoor air, or quality local schools if public infrastructure in a ward is missing.',
      sections: [
        [
          '1. Distinct MPI Profiles: Karnali vs Madhesh',
          'Karnali suffers acute physical isolation—deprivations in years of schooling, clean cooking/electricity access, maternal health reach, and child nutrition (stunting >35%); conversely, densely populated Madhesh suffers severe deprivations in female schooling attendance, child nutrition, sanitation/open-defecation relapse, and flood-vulnerable mud housing despite flat terrain.',
        ],
        [
          '2. Differentiated Provincial Policy Packages',
          'In Karnali: bundle micro-hydro/grid induction cooking, residential secondary hostels for scattered hill wards, and mobile nutrition clinics. In Madhesh: enforce conditional girls-education retention stipends (*Beti Padhau* upgraded with learning audits), arsenic-safe piped drinking water, and flood-resilient housing grants.',
        ],
      ],
      conclusion:
        'Tailoring public investments to each province’s specific MPI deprivation weights accelerates convergence far faster than one-size-fits-all grants.',
    },
    ne: {
      title: 'प्रादेशिक बहुआयामिक गरिबी सूचकाङ्क (MPI): कर्णाली र मधेसका फरक वञ्चितीकरण र सम्बोधन',
      question:
        'आय गरिबीभन्दा व्यापक बहुआयामिक गरिबी (MPI ~१७.४%) ले पोषण, शिक्षा, स्वच्छ इन्धन, खानेपानी र आवास अभाव नाप्दछ । कर्णाली र मधेस प्रदेशका फरक MPI कारण तुलना गर्दै प्रादेशिक विशिष्ट नीति प्रस्ताव गर्नुहोस् ।',
      introduction:
        'खल्तीमा केही नगद हुँदैमा गाउँमा स्वच्छ खानेपानी, सुरक्षित विद्यालय र स्वास्थ्य चौकी नभए नागरिक बहुआयामिक गरिबीबाट मुक्त हुन सक्दैनन् ।',
      sections: [
        [
          '१. कर्णाली र मधेसका फरक MPI प्रवृत्ति',
          'कर्णालीमा भौगोलिक विकटताका कारण विद्यालय पहुँच, स्वच्छ इन्धन–बिजुली र बाल पुड्कोपन (>३५%) प्रमुख समस्या हुन् भने समथर र घना जनसङ्ख्या भएको मधेसमा बालिका विद्यालय निरन्तरता, पोषण, सरसफाइ र बाढी–असुरक्षित कच्ची आवास मुख्य कारक छन् ।',
        ],
        [
          '२. प्रदेश–विशिष्ट लक्षित हस्तक्षेप',
          'कर्णालीमा आवासीय माध्यमिक विद्यालय, स्थानीय विद्युतीय चुलो र घुम्ती पोषण क्लिनिक; मधेसमा सिकाइ–परीक्षित बालिका शिक्षा छात्रवृत्ति, सुरक्षित पाइप खानेपानी र विपद्–सुरक्षित आवास अनुदान प्राथमिकता दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एउटै ढाँचाको अनुदानभन्दा प्रत्येक प्रदेशको MPI वञ्चितीकरण भारअनुसार लक्षित कार्यक्रम चलाउँदा बहुआयामिक गरिबी छिटो घट्छ ।',
    },
    rubric: [
      ['Contrasted Karnali geographic/energy/stunting drivers against Madhesh girls-schooling/sanitation/housing.', 'कर्णाली र मधेसका फरक MPI कारण तुलना गरिएको ।'],
      ['Tailored specific provincial fixes rather than uniform national prescriptions.', 'प्रदेश–विशिष्ट लक्षित कार्यक्रम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3031',
    subject: 'Inequality & Distributive Justice',
    marks: 5,
    sourceTitle: 'NLSS-IV Inequality Analysis & Constitution Art. 51(d)',
    sourcePath: NLSS4_PDF,
    en: {
      title: 'Consumption Inequality, Urban Real-Estate Rents & Wealth Concentration',
      question:
        'Although extreme poverty fell, unequal access to Kathmandu-valley land appreciation, quality private English schooling, and capital gains widens Nepal’s socio-economic divide. Analyze policy levers to curb asset-driven inequality.',
      introduction:
        'When unearned urban land rents compound far faster than factory or farm wages, social mobility freezes across generations.',
      sections: [
        [
          '1. Structural Drivers of Wealth & Opportunity Gaps',
          'Near-zero inheritance/wealth taxation, under-assessed property taxes, low-tax capital gains on land speculation, and a sharply tiered two-track education/health system (elite private vs struggling public) lock in class divides.',
        ],
        [
          '2. Equalizing Opportunity & Progressive Wealth Policy',
          'Invest aggressively in public school labs/teachers and municipal health centers to raise baseline human capital; apply progressive urban vacant-land taxes and market-aligned real-estate capital-gains enforcement so capital shifts from land hoarding into job-creating firms.',
        ],
      ],
      conclusion:
        'Taxing unearned urban land rents while upgrading public schools and clinics promotes inclusive growth without discouraging productive enterprise.',
    },
    ne: {
      title: 'बढ्दो उपभोग असमानता, सहरी घरजग्गा भाडा (Rent) र सम्पत्ति केन्द्रीकरण',
      question:
        'निरपेक्ष गरिबी घटे पनि सहरिया घरजग्गा मूल्य वृद्धि र निजी–सामुदायिक शिक्षा–स्वास्थ्यको दुई धारले आर्थिक असमानता फराकिलो बनाएको छ । सम्पत्ति र अवसर असमानता घटाउने नीतिगत औजार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'उत्पादनशील श्रमभन्दा अनुत्पादक जग्गा सट्टेबाजीबाट हुने कमाइमा कर न्यून हुँदा समाजमा वर्ग–विभाजन गहिरिँदै जान्छ ।',
      sections: [
        [
          '१. असमानता बढाउने संरचनात्मक कारण',
          'सहरी जग्गाको न्यून कर मूल्याङ्कन, उत्तराधिकार–सम्पत्ति कर अभाव, पुँजीगत लाभ कर छली र सामुदायिक विद्यालय–अस्पतालको गुणस्तर खस्किनु ।',
        ],
        [
          '२. अवसर समता र प्रगतिशील सम्पत्ति कर नीति',
          'बाँझो सहरी घडेरीमा प्रगतिशील कर र बजार मूल्यअनुसार पुँजीगत लाभ कर लागू गर्ने तथा त्यसबाट सङ्कलित स्रोत सामुदायिक विद्यालय र आधारभूत अस्पताल स्तरोन्नतिमा लगानी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनर्जित जग्गा–सम्पत्ति लाभमा प्रगतिशील कर र गुणस्तरीय सार्वजनिक शिक्षा–स्वास्थ्यले समावेशी अवसर निर्माण गर्दछन् ।',
    },
    rubric: [
      ['Linked unearned land-value gains and public-private school gap to rising inequality.', 'घरजग्गा सट्टेबाजी र निजी–सामुदायिक शिक्षा अन्तर औँल्याइएको ।'],
      ['Proposed vacant-land/real-estate taxation alongside public school/clinic investment.', 'बाँझो जग्गा/पुँजीगत लाभ कर र सार्वजनिक शिक्षा–स्वास्थ्य लगानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3032',
    subject: 'Demography & Census 2078',
    marks: 10,
    sourceTitle: 'National Population and Housing Census 2078 (NSO)',
    sourcePath: ECON_PDF,
    en: {
      title: 'Census 2078 Alerts: Sub-Replacement Fertility (1.94 TFR) & Depopulating Hill Districts',
      question:
        'Nepal’s 2078 Census revealed its slowest annual population growth in 80 years (0.92%), a drop below replacement fertility (TFR ~1.94), and negative population growth across 34 hill/mountain districts (e.g., Ramechhap, Khotang, Manang). Analyze the socio-economic consequences.',
      introduction:
        'For the first time in modern history, Nepal faces rapid demographic aging and shrinking rural townships decades before reaching high-income status.',
      sections: [
        [
          '1. Causes & Consequences of Hill/Mountain Depopulation',
          'Out-migration of youth to Terai highways, Kathmandu, and abroad shrank school enrollments across 34 hill districts—triggering abandoned terraced farmland, wildlife crop raids (*Bandar Atanka*), half-empty rural schools, and frail elders stranded without family caregivers.',
        ],
        [
          '2. Adapting Governance to Demographic Shifts',
          'Stop wasting infrastructure budgets duplicating tiny 5-student schools and instead consolidate quality regional boarding schools with school buses; support mid-hill high-value mechanized cash crops (coffee, kiwi, cardamom, herbs) matching smaller workforces; expand Terai/mid-hill growth towns sustainably while preparing elderly community care centers.',
        ],
      ],
      conclusion:
        'Consolidating hill services intelligently and supporting labor-light high-value agriculture adapts Nepal gracefully to Census 2078 realities.',
    },
    ne: {
      title: 'जनगणना २०७८ का सङ्केत: १.९४ प्रजनन दर र पहाडी–हिमाली ३४ जिल्लाको जनसङ्ख्या ह्रास',
      question:
        'जनगणना २०७८ ले ८० वर्षकै न्यून जनसङ्ख्या वृद्धि (०.९२%), प्रतिस्थापन स्तरभन्दा कम प्रजनन दर (१.९४) र ३४ पहाडी–हिमाली जिल्लामा ऋणात्मक वृद्धि देखाएको छ । इसके आर्थिक–सामाजिक असर र नीतिगत समायोजन विश्लेषण गर्नुहोस् ।',
      introduction:
        'उच्च–आय स्तरमा पुग्नुअघि नै प्रजनन दर घट्नु र पहाड रित्तिनु नेपालको भविष्यको श्रमशक्ति, कृषि र सेवा वितरणका लागि गम्भीर चुनौती हो ।',
      sections: [
        [
          '१. पहाडी जनसङ्ख्या ह्रासका कारण र असर',
          'रोजगारी र शिक्षाका लागि तराई, सहर र विदेश बसाइँसराइले ३४ जिल्लामा जनसङ्ख्या घट्दा खेतबारी बाँझो, बाँदर–वन्यजन्तु आतङ्क, विद्यार्थीविहीन विद्यालय र गाउँमा ज्येष्ठ नागरिक मात्र रहने अवस्था आयो ।',
        ],
        [
          '२. जनसाङ्ख्यिक परिवर्तनअनुकूल नीतिगत समायोजन',
          'कम विद्यार्थी भएका स–साना विद्यालय गाभेर बस र गुणस्तरीय क्षेत्रीय विद्यालय चलाउने, कम श्रम चाहिने कफी–किबी–जडीबुटी र यान्त्रिकीकरण प्रवर्द्धन गर्ने तथा ग्रामीण ज्येष्ठ नागरिक स्याहार केन्द्र विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पहाडी सेवा एकीकरण र कम–श्रम उच्च–मूल्य कृषि नीतिले जनगणना २०७८ को जनसाङ्ख्यिक चुनौतीलाई व्यवस्थित गर्दछ ।',
    },
    rubric: [
      ['Cited 0.92% growth, ~1.94 TFR, and 34 shrinking districts from Census 2078 accurately.', '०.९२% वृद्धि, १.९४ प्रजनन दर र ३४ जिल्ला ह्रास तथ्य सही समेटिएको ।'],
      ['Proposed school consolidation, labor-light high-value hill crops, and elder care centers.', 'विद्यालय एकीकरण, कम–श्रम उच्च–मूल्य कृषि र ज्येष्ठ स्याहार केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3033',
    subject: 'Urbanization & Spatial Planning',
    marks: 5,
    sourceTitle: 'National Census 2078 & National Urban Development Strategy',
    sourcePath: PLAN16_PDF,
    en: {
      title: '"Paper Urbanization" in Census 2078 (~66.2% Urban): Creating Real Urban Jobs & Infrastructure',
      question:
        'Census 2078 classified 66.17% of Nepalis as "urban" overnight simply because rural villages were administratively declared Municipalities (*Nagarpalikas*). Critique this "paper urbanization" and outline genuine urban economic development priorities.',
      introduction:
        'Changing a village’s signboard from VDC to Municipality does not generate piped water, industrial jobs, sewage networks, or urban transit.',
      sections: [
        [
          '1. Limits of Administrative "Paper Urbanization"',
          'Vast territories inside rural-style *Nagarpalikas* retain agrarian livelihoods, unpaved mud tracks, and zero stormwater drains—masking real rural infrastructure gaps in global statistics while overburdening municipal governments with urban expectations.',
        ],
        [
          '2. Building Functional Growth Corridors & Secondary Cities',
          'Reclassify functional urban cores accurately for realistic planning (*small towns vs dense metros*), channel strategic public-private investments into 10–15 regional secondary growth nodes (e.g., Itahari, Janakpur, Bharatpur, Butwal, Kohalpur, Dhangadhi) equipped with industrial parks, BRT transit, and waste plants.',
        ],
      ],
      conclusion:
        'Distinguishing functional urban cores from rural-character municipalities enables realistic growth-hub investment across secondary cities.',
    },
    ne: {
      title: 'जनगणना २०७८ को "कागजी सहरीकरण" (~६६.१७%): वास्तविक सहरी रोजगार र पूर्वाधार निर्माण',
      question:
        'प्रशासनिक रूपमा गाउँहरूलाई नगरपालिका घोषणा गरिएकै आधारमा ६६.१७% जनसङ्ख्या "सहरी" देखिएको तर वास्तविक सहरी सेवा र उद्योग अभाव रहेको अवस्थामा दिगो सहरी विकासका प्राथमिकताहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'साइनबोर्ड फेरेर नगरपालिका बनाउँदैमा ढल, सार्वजनिक यातायात, स्वच्छ खानेपानी र गैर–कृषि रोजगारी स्वतः निर्माण हुँदैनन् ।',
      sections: [
        [
          '१. प्रशासनिक कागजी सहरीकरणका विकृति',
          'अधिकांश नगरपालिकामा अझै कृषि जीविका, कच्ची बाटो र ढल–फोहोर प्रणाली शून्य हुँदा तथ्याङ्क भ्रामक बन्ने र ग्रामीण लगानी प्राथमिकता ओझेलमा पर्ने समस्या छ ।',
        ],
        [
          '२. कार्यात्मक सहर वर्गीकरण र दोस्रो तहका सहर विकास',
          'वास्तविक सघन सहरी केन्द्र र ग्रामीण चरित्रका नगरपालिका अलग–अलग वर्गीकरण गर्ने तथा इटहरी, जनकपुर, भरतपुर, बुटवल, कोहलपुर, धनगढीजस्ता क्षेत्रीय सहरमा औद्योगिक क्षेत्र, फोहोर प्रशोधन र आधुनिक सार्वजनिक यातायात विकास गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कार्यात्मक वर्गीकरण र क्षेत्रीय द्वितीय सहरहरूमा लक्षित पूर्वाधार–रोजगार लगानीले वास्तविक सहरी रूपान्तरण ल्याउँछ ।',
    },
    rubric: [
      ['Critiqued administrative municipal reclassification masking agrarian rural conditions.', 'प्रशासनिक नगरपालिका घोषणाले ग्रामीण अभाव छोपेको आलोचना गरिएको ।'],
      ['Proposed functional urban classification and secondary regional city hubs.', 'कार्यात्मक वर्गीकरण र क्षेत्रीय द्वितीय सहर विकास सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3034',
    subject: 'Youth Employment & Labor Market',
    marks: 5,
    sourceTitle: 'Nepal Labor Force Survey & 16th Plan Employment Strategy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Tackling Youth Underemployment & Re-engaging NEET Youth',
      question:
        'Beyond headline ~11%–12% unemployment, vast numbers of Nepalese youth are trapped in disguised underemployment or belong to the "NEET" group (Not in Education, Employment, or Training)—especially young women. Propose targeted municipal re-engagement programs.',
      introduction:
        'Long-term NEET disengagement erodes youth confidence, drives substance abuse or irregular migration, and wastes Nepal’s temporary demographic window.',
      sections: [
        [
          '1. Hidden Crisis of Disguised Underemployment & Female NEET',
          'Young graduates work sporadic seasonal hours on family farms or wait passively for foreign visas, while young married women drop out of training completely due to early marriage and childcare duties.',
        ],
        [
          '2. Transforming Municipal Employment Service Centers (ESCs)',
          'Upgrade *Prime Minister Employment Program (PMEP)* beyond 100-day shovel manual labor into skills-linked apprenticeship vouchers at local garages, agri-clinics, and IT hubs; deploy municipal Employment Service Centers tracking NEET youth proactively with childcare-supported female entrepreneurship.',
        ],
      ],
      conclusion:
        'Reorienting PMEP into private-sector apprenticeships and childcare-backed training pulls NEET youth into lasting careers.',
    },
    ne: {
      title: 'युवा अर्ध–बेरोजगारी र NEET (शिक्षा, रोजगार र तालिमबाहिरका) युवाको पुनःसंलग्नता',
      question:
        'खुला बेरोजगारीभन्दा व्यापक रहेको अदृश्य अर्ध–बेरोजगारी र शिक्षा–तालिम–रोजगार सबैबाट बाहिर रहेका NEET युवा (विशेषतः युवती) लाई उत्पादनशील श्रममा जोड्ने स्थानीय तहका उपाय लेख्नुहोस् ।',
      introduction:
        'लामो समय श्रम बजार र सीपबाट टाढा रहने NEET युवाले एकातिर जनसाङ्ख्यिक लाभ खेर फाल्दछन् भने अर्कोतिर सामाजिक निराशा बढाउँछन् ।',
      sections: [
        [
          '१. अदृश्य अर्ध–बेरोजगारी र महिला NEET को समस्या',
          'घरायसी कृषिमा थोरै घण्टा अल्झिरहने, भिसाको पर्खाइमा समय खेर फाल्ने र विवाह–बालबच्चा स्याहारका कारण युवती तालिम र रोजगारीबाट बाहिरिने प्रवृत्ति तीव्र छ ।',
        ],
        [
          '२. स्थानीय रोजगार सेवा केन्द्र (ESC) र प्रशिक्षुता सुधार',
          'प्रधानमन्त्री रोजगार कार्यक्रम (PMEP) लाई १०० दिने झार उखेल्ने कामबाट निजी ग्यारेज, कृषि क्लिनिक र आईटी फर्मसँग जोडिने *सशुल्क प्रशिक्षुता भौचर* मा रूपान्तरण गर्ने र महिलाका लागि शिशु–स्याहार सहितको तालिम चलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रशिक्षुता भौचर र शिशु–स्याहार युक्त सीप तालिमले NEET युवालाई दिगो आयआर्जनमा जोड्दछ ।',
    },
    rubric: [
      ['Identified disguised underemployment and childcare barriers pushing young women into NEET.', 'अर्ध–बेरोजगारी र महिला NEET को स्याहार अवरोध पहिचान गरिएको ।'],
      ['Reformed PMEP from manual day-labor into private apprenticeships and ESC NEET outreach.', 'PMEP लाई निजी प्रशिक्षुता भौचर र ESC लक्षित पहलमा बदल्न सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3035',
    subject: 'Labor Rights & Gig Economy',
    marks: 5,
    sourceTitle: 'Labor Act 2074 & Contribution-Based Social Security Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Regulating Nepal’s Platform & Gig Economy (Ride-Sharing & Delivery Riders)',
      question:
        'Tens of thousands of Nepalese youth earn livelihoods via ride-hailing (Pathao/InDrive) and food-delivery apps—yet algorithmic fare cuts, arbitrary deactivations, and zero road-accident insurance leave riders exposed. Design balanced gig-worker protections.',
      introduction:
        'App-based platforms unlocked rapid urban mobility and flexible income, but misclassifying full-time riders as "independent partners" shifts every injury and algorithmic risk onto workers.',
      sections: [
        [
          '1. Protection Gaps in Platform Work',
          'Neither the Labor Act 2074 nor existing transport regulations explicitly cover app-based gig riders—denying them medical/accident compensation after traffic crashes, transparent surge/commission caps, or appeals against automated account bans.',
        ],
        [
          '2. Portable Social Security & Algorithmic Fairness Rules',
          'Recognize a distinct legal category of *Platform/Gig Workers* enabling portable micro-contributions into Social Security Fund (SSF) accident and medical schemes (co-funded via tiny per-ride platform levies), enforce third-party rider/passenger traffic insurance, and mandate transparent commission and due-process deactivation hearings.',
        ],
      ],
      conclusion:
        'Portable per-ride SSF accident coverage and fair algorithmic appeals protect riders without killing flexible digital jobs.',
    },
    ne: {
      title: 'नेपालमा गिग तथा प्लेटफर्म अर्थतन्त्र (राइड–सेयरिङ र डेलिभरी राइडर) को श्रम नियमन',
      question:
        'पठाओ, इनड्राइभ र डेलिभरी एपमा आबद्ध हजारौँ युवा राइडरहरू दुर्घटना बिमा अभाव, मनपरी कमिसन र एल्गोरिदमबाट खाता बन्द हुने जोखिममा छन् । लचिलो रोजगारी नरोकिने गरी गिग श्रमिक सुरक्षा ढाँचा प्रस्ताव गर्नुहोस् ।',
      introduction:
        'डिजिटल प्लेटफर्मले तत्काल सहरी रोजगारी दिए पनि राइडरलाई "स्वतन्त्र साझेदार" मानेर श्रम र दुर्घटना सुरक्षाबाट वञ्चित गरिनु न्यायसङ्गत होइन ।',
      sections: [
        [
          '१. प्लेटफर्म श्रमका कानुनी र सुरक्षा खाडल',
          'श्रम ऐन २०७४ र यातायात कानुनमा गिग श्रमिकको स्पष्ट परिभाषा नहुँदा सडक दुर्घटनामा उपचार–क्षतिपूर्ति, कमिसन सीमा र बिनासुनुवाइ आईडी ब्लकविरुद्ध उजुरी गर्ने ठाउँ छैन ।',
        ],
        [
          '२. पोर्टेबल सामाजिक सुरक्षा र एल्गोरिदम पारदर्शिता',
          'राइडरलाई "प्लेटफर्म श्रमिक" मान्यता दिई प्रत्येक ट्रिपको सानो शुल्कबाट SSF को दुर्घटना–औषधोपचार कोषमा आबद्ध गर्ने, अनिवार्य यात्रु–राइडर बिमा तथा खाता बन्द गर्नुअघि सुनुवाइ र पारदर्शी भाडा–कमिसन मापदण्ड लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रति–ट्रिप योगदानमा आधारित SSF सुरक्षा र पारदर्शी प्लेटफर्म नियमले डिजिटल रोजगारीलाई सुरक्षित र मर्यादित बनाउँछन् ।',
    },
    rubric: [
      ['Identified crash/medical risk, commission opacity, and arbitrary account bans for gig riders.', 'दुर्घटना बिमा अभाव, कमिसन र आईडी ब्लक जोखिम पहिचान गरिएको ।'],
      ['Proposed statutory gig-worker status, per-ride SSF accident pools, and deactivation appeals.', 'प्लेटफर्म श्रमिक मान्यता, प्रति–ट्रिप SSF सुरक्षा र सुनुवाइ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3036',
    subject: 'Gender Equality & Labor Markets',
    marks: 5,
    sourceTitle: 'Constitution Art. 18(4), Labor Act Sec. 7 & NLFS Wage Data',
    sourcePath: CONST_PDF,
    en: {
      title: 'Closing Nepal’s Gender Wage Gap & Occupational Segregation Beyond Equal-Pay Laws',
      question:
        'Despite Article 18(4) and the Labor Act 2074 mandating equal remuneration for work of equal value, Nepalese women earn roughly ~25%–30% less than men across comparable work. Diagnose non-legal drivers and workplace solutions.',
      introduction:
        'Statutory equal-pay clauses fail when women remain crowded into informal agricultural and garment pieces while leadership and technical trades stay male-dominated.',
      sections: [
        [
          '1. Non-Statutory Drivers of the Wage Gap',
          'Informal brick-kiln and farm piecework ignores statutory minimum wages completely; meanwhile, unpaid childcare burdens interrupt women’s career ladders ("motherhood penalty"), and social norms steer girls away from high-paying engineering, driving, and coding roles.',
        ],
        [
          '2. Practical Policy & Employer Interventions',
          'Mandate annual gender-pay-gap audits for firms >50 staff, subsidize municipal and industrial-zone workplace crèches (*childcare centers*) plus shared paternity leave to curb hiring bias, and reserve STEM/TVET apprenticeships and safe night-transport infrastructure for women.',
        ],
      ],
      conclusion:
        'Affordable childcare, STEM/TVET entry, and formal wage-audit transparency close the gender pay gap where statutes alone stall.',
    },
    ne: {
      title: 'समान कामका लागि समान ज्याला कानुनपछिको लैङ्गिक ज्याला अन्तर र पेशागत विभेद अन्त्य',
      question:
        'धारा १८(४) र श्रम ऐन २०७४ ले समान ज्यालाको ग्यारेन्टी गरे पनि व्यवहारमा नेपाली महिलाले पुरुषभन्दा करिब २५–३०% कम ज्याला पाउनुका सामाजिक–आर्थिक कारण र कार्यस्थल सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'अनौपचारिक कृषि, निर्माण र कम–आय क्षेत्रमै महिलाको केन्द्रीकरण तथा स्याहार जिम्मेवारीको असमान भारले कानुनी समानतालाई व्यवहारमा उत्रिन दिएको छैन ।',
      sections: [
        [
          '१. ज्याला अन्तरका गैर–कानुनी कारण',
          'अनौपचारिक कृषि र इँटाभट्टामा न्यूनतम ज्याला लागू नहुनु, सुत्केरी–शिशु स्याहारका कारण वृत्ति विकास अवरुद्ध हुनु ("Motherhood Penalty") र प्राविधिक–ड्राइभिङ–आईटी पेशामा महिला पहुँच न्यून रहनु ।',
        ],
        [
          '२. व्यावहारिक कार्यस्थल र नीतिगत सुधार',
          '५०+ कर्मचारी भएका संस्थामा वार्षिक लैङ्गिक तलब लेखापरीक्षण, औद्योगिक क्षेत्र र पालिकामा सस्तो शिशु स्याहार केन्द्र (Crèche), पितृत्व बिदाको अभ्यास र महिलालाई STEM/TVET प्रशिक्षुता प्रोत्साहन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शिशु स्याहार पूर्वाधार, तलब पारदर्शिता र उच्च–आय प्राविधिक सीपमा महिला प्रवेशले ज्याला असमानता अन्त्य गर्दछन् ।',
    },
    rubric: [
      ['Linked informal wage non-enforcement, motherhood penalty, and STEM segregation to pay gaps.', 'अनौपचारिक ज्याला, मातृत्व असर र पेशागत विभाजन जोडिएको ।'],
      ['Proposed firm pay audits, workplace crèches, paternity leave, and STEM/TVET quotas.', 'तलब अडिट, कार्यस्थल शिशु केन्द्र र प्राविधिक प्रशिक्षुता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3037',
    subject: 'Returnee Migration & Reintegration',
    marks: 5,
    sourceTitle: 'Foreign Employment Act 2064 & Returnee Reintegration Guidelines',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Economic Reintegration of Returnee Migrant Workers: RPL Certification & Seed Capital',
      question:
        'Hundreds of thousands of Nepali construction, hospitality, and manufacturing workers return from Malaysia and the Gulf with rich practical skills—yet drift unemployed or re-migrate in debt. Design a municipal returnee reintegration ecosystem.',
      introduction:
        'Treating migrant returnees solely as spent remittance senders squanders billions in hard-earned international technical experience.',
      sections: [
        [
          '1. Missing Bridge Between Returnees and Domestic Markets',
          'Returning welders, electricians, chefs, and greenhouse farmers lack formal Nepalese certificates recognized by banks/contractors, face predatory middlemen on subsidized loan desks, and find zero localized market linkage.',
        ],
        [
          '2. Three-Pillar Municipal Reintegration Ecosystem',
          '1) *Fast-Track Skill Certification*: Free CTEVT Recognition of Prior Learning (RPL) testing within 30 days of return at Ward/Provincial hubs; 2) *Blended Seed Capital*: DCGF-guaranteed collateral-light equipment loans tied to realistic business plans rather than paper political quotas; 3) *Enterprise Mentorship*: Match returnees with municipal agri-cold-stores, tourism homestays, and building-code contractors.',
        ],
      ],
      conclusion:
        'CTEVT RPL skill certification paired with collateral-light equipment finance keeps returnee expertise building Nepal’s domestic economy.',
    },
    ne: {
      title: 'विदेशबाट फर्किएका श्रमिकको आर्थिक पुनःएकीकरण: सीप प्रमाणीकरण (RPL) र बीउ पुँजी',
      question:
        'खाडी र मलेसियाबाट निर्माण, हस्पिटालिटी र प्राविधिक सीप सिकेर फर्किएका लाखौँ युवा स्वदेशमा प्रमाणपत्र र पुँजी अभावले पुनः ऋण काढेर विदेशिन बाध्य छन् । स्थानीय तह–केन्द्रित पुनःएकीकरण प्रणाली प्रस्तुत गर्नुहोस् ।',
      introduction:
        'वैदेशिक रोजगारीबाट प्राप्त प्राविधिक अनुभव र अनुशासनलाई स्वदेशी उद्यममा जोड्दा ठुलो मानव पुँजी निर्माण हुन्छ ।',
      sections: [
        [
          '१. फर्किएका श्रमिक र स्वदेशी बजारबीचको खाडल',
          'विदेशमा सिकेको वेल्डिङ, इलेक्ट्रिसियन वा आधुनिक खेती सीपको नेपालमा प्रमाणपत्र नहुनु, सहुलियत कर्जामा कागजी झन्झट र बजार–परामर्श अभाव रहनु ।',
        ],
        [
          '२. तीन–स्तम्भीय स्थानीय पुनःएकीकरण मोडल',
          '१) CTEVT मार्फत पूर्व–सिकाइ मान्यता (RPL) निःशुल्क सीप परीक्षण; २) DCGF सुरक्षणसहित जग्गा धितोबिना मेसिनरी–औजार कर्जा र ब्याज अनुदान; ३) पालिकाको कोल्डस्टोर, होमस्टे र निर्माण व्यवसायसँग सिधा बजार सहजीकरण ।',
        ],
      ],
      conclusion:
        'RPL सीप प्रमाणपत्र र औजारमा आधारित सहुलियत कर्जाले फर्किएका श्रमिकलाई स्वदेशमै दिगो उद्यमी बनाउँछ ।',
    },
    rubric: [
      ['Identified lack of formal skill certificates and bank collateral hurdles upon return.', 'सीप प्रमाणपत्र अभाव र बैङ्क धितो अवरोध पहिचान गरिएको ।'],
      ['Proposed CTEVT RPL testing, DCGF-backed equipment loans, and municipal market links.', 'CTEVT RPL परीक्षण, औजार कर्जा र स्थानीय बजार सहजीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3038',
    subject: 'Labor Migration Diplomacy & Safety',
    marks: 10,
    sourceTitle: 'Foreign Employment Policy 2068 & G2G Migration Agreements',
    sourcePath: ECON_PDF,
    en: {
      title: 'Upgrading Labor Migration Corridors: High-Skill G2G Pathways vs Exploitative GCC Contracts',
      question:
        'Over 80% of Nepali labor migrants still depart as low-skilled manual workers under abusive "visa-trading" debt to GCC countries and Malaysia. Evaluate Nepal’s shift toward transparent G2G corridors (Korea EPS, Japan SSW, Israel, Europe) and safer recruitment reforms.',
      introduction:
        'Since out-migration will remain an economic reality in the medium term, policy must pivot decisively from exporting cheap debt-trapped labor to protecting rights and multiplying skill earnings.',
      sections: [
        [
          '1. Exploitation in Private Agency & Unskilled Corridors',
          'Despite Nepal’s "Free Visa, Free Ticket" policy, private manpower agents charge NPR 1.5–4 lakh illegally through unreceipted middlemen (*Dalals*), leaving workers trapped in contract substitution, heat stress, and ~1,000+ annual deaths abroad.',
        ],
        [
          '2. Expanding G2G Skill Corridors & Enforceable Zero-Cost Recruitment',
          'Scale transparent Government-to-Government (G2G) and employer-pays models like Korea EPS, Japan Specified Skilled Worker (SSW), and European healthcare/hospitality corridors backed by pre-departure language + technical certification; digitize escrow recruitment fee ceilings eliminating *Dalals*; and bolster embassy labor attachés with legal defense funds in destination hubs.',
        ],
      ],
      conclusion:
        'Scaling G2G high-skill corridors alongside zero-Dalal digital recruitment multiplies remittances per worker while cutting human tragedy.',
    },
    ne: {
      title: 'वैदेशिक रोजगार करिडोर स्तरोन्नति: दक्ष G2G गन्तव्य बनाम शोषणयुक्त अदक्ष श्रम',
      question:
        'नेपालका ८०%+ श्रमिक अझै भारी ऋण बोकेर खाडी र मलेसियामा अदक्ष श्रम गर्न जाँदा ठगी र मृत्युदर उच्च छ । कोरिया EPS, जापान SSW र युरोपजस्ता पारदर्शी G2G उच्च–सीप करिडोर विस्तार तथा सुरक्षित भर्ना सुधारको विश्लेषण गर्नुहोस् ।',
      introduction:
        'मध्यमकालसम्म वैदेशिक रोजगार निरन्तर रहने यथार्थमा सस्तो अदक्ष श्रमको सट्टा सुरक्षित, शून्य–लागत र उच्च आय दिने दक्ष गन्तव्यतर्फ सर्नु अनिवार्य छ ।',
      sections: [
        [
          '१. निजी म्यानपावर र अदक्ष करिडोरका शोषण',
          '"फ्री भिसा, फ्री टिकट" कागजमै सीमित भई एजेन्ट र म्यानपावरले रु. १.५–४ लाखसम्म असुल्ने, दोहोरो करारपत्र र चर्को गर्मीमा वर्षेनी १,०००+ श्रमिकको मृत्यु हुने पीडादायी स्थिति छ ।',
        ],
        [
          '२. उच्च–सीप G2G करिडोर र डिजिटल भर्ना सुधार',
          'कोरिया EPS, जापान SSW र युरोपेली केयरगिभर–हस्पिटालिटीका लागि भाषा तथा प्राविधिक तालिमसहित G2G सम्झौता विस्तार गर्ने, दलाल हटाउन डिजिटल एस्क्रो भर्ना प्रणाली लागू गर्ने र दूतावासमा श्रम सहचारी तथा कानुनी प्रतिरक्षा कोष बलियो बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दक्ष G2G गन्तव्य विस्तार र दलाल–रहित डिजिटल भर्नाले प्रति–श्रमिक आय बढाउँदै मानवीय क्षति घटाउँछ ।',
    },
    rubric: [
      ['Critiqued illegal recruitment fees under Free-Visa policy and high unskilled mortality.', 'अवैध असुली र अदक्ष श्रमको मानवीय क्षति आलोचना गरिएको ।'],
      ['Advocated EPS/SSW/Europe G2G skilled pathways, digital anti-Dalal escrow, and embassy legal aid.', 'EPS/SSW G2G विस्तार, डिजिटल भर्ना र दूतावास कानुनी सुरक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3039',
    subject: 'Disability Inclusion & Rights',
    marks: 5,
    sourceTitle: 'Rights of Persons With Disabilities Act 2074 & UNCRPD',
    sourcePath: CONST_PDF,
    en: {
      title: 'Economic & Spatial Inclusion of Persons With Disabilities Beyond Cash Allowances',
      question:
        'Nepal enacted progressive UNCRPD-aligned legislation (Act 2074), yet steep public buildings, inaccessible digital portals, and poor private-sector hiring exclude disabled citizens from productive work. Design holistic accessibility reforms.',
      introduction:
        'True dignity requires removing physical, digital, and workplace barriers so persons with disabilities participate as equal creators—not merely passive welfare recipients.',
      sections: [
        [
          '1. Implementation Gaps Under the 2074 Act',
          'Municipal *Naksha* permits ignore ramps/tactile paving despite National Building Code mandates, government websites violate screen-reader WCAG standards, and the 5% civil-service sub-quota plus private tax incentives see weak compliance.',
        ],
        [
          '2. Enforcing Universal Design & Assistive Productivity',
          'Refuse municipal completion certificates (*Nirman Sampanna*) to any public school, hospital, or bus terminal lacking ramps/accessible toilets; subsidize domestic assistive tech (hearing aids, screen readers, prosthetics); and partner with FNCCI/CNI offering payroll tax credits for accessible remote/tech jobs.',
        ],
      ],
      conclusion:
        'Strict Universal Design enforcement, WCAG digital portals, and assistive-tech access convert Act 2074 into economic empowerment.',
    },
    ne: {
      title: 'अपाङ्गता भएका व्यक्तिको आर्थिक र भौतिक समावेशिता: भत्ताभन्दा परको सशक्तीकरण',
      question:
        'अपाङ्गता भएका व्यक्तिको अधिकारसम्बन्धी ऐन २०७४ प्रगतीशील भए पनि र्‍याम्प–मैत्री भवन, पहुँचयोग्य वेबसाइट र रोजगारी अभावले अपाङ्गता भएका नागरिक उत्पादनशील कामबाट वञ्चित छन् । समग्र पहुँचयोग्य सुधार लेख्नुहोस् ।',
      introduction:
        'अपाङ्गता भएका नागरिकलाई केवल मासिक भत्तामा सीमित नराखी भौतिक, डिजिटल र कार्यस्थल अवरोध हटाएर आत्मनिर्भर बनाउनु राज्यको दायित्व हो ।',
      sections: [
        [
          '१. ऐन २०७४ कार्यान्वयनका खाडल',
          'भवन संहितामा र्‍याम्प अनिवार्य भए पनि सरकारी–सार्वजनिक भवन अपाङ्गमैत्री नहुनु, सरकारी पोर्टल स्क्रिन–रिडरमैत्री नहुनु र निजी क्षेत्रमा रोजगारी प्रोत्साहन कमजोर रहनु ।',
        ],
        [
          '२. विश्वव्यापी पहुँच ढाँचा (Universal Design) र सहायक सामग्री सुधार',
          'र्‍याम्प र पहुँचयोग्य शौचालयबिना सार्वजनिक भवनको निर्माण सम्पन्न प्रमाणपत्र रोक्ने, वेब प्रणालीमा WCAG अनिवार्य गर्ने, सहायक उपकरणमा भन्सार छुट–अनुदान दिने र निजी क्षेत्रलाई कर छुटमार्फत समावेशी रोजगारीमा प्रोत्साहन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भौतिक निर्माण सम्पन्नता कडाइ, पहुँचयोग्य डिजिटल प्रणाली र सहायक प्रविधिले अपाङ्गता भएका नागरिकको आर्थिक सहभागिता सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Exposed building-code ramp violations, WCAG gaps, and private-employment exclusion.', 'भवन संहिता, डिजिटल पहुँच र रोजगारी खाडल पहिचान गरिएको ।'],
      ['Proposed blocking completion certs without accessibility, WCAG rules, and assistive subsidies.', 'निर्माण सम्पन्न कडाइ, WCAG र सहायक उपकरण अनुदान सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3040',
    subject: 'Social Exclusion & Structural Equity',
    marks: 5,
    sourceTitle: 'Constitution Arts. 24/40 & NLSS-IV Disaggregated Poverty Data',
    sourcePath: NLSS4_PDF,
    en: {
      title: 'Breaking Intergenerational Caste & Ethnic Poverty Traps in Dalit & Marginalized Communities',
      question:
        'Poverty rates among Dalits (especially Madheshi Dalits like Musahar and Dom) and landless *Haliya/Kamaiya/Haruwa-Charuwa* households remain nearly double the national average despite anti-untouchability laws. Design multi-generational exit strategies.',
      introduction:
        'Historical denial of land ownership, education, and formal credit created self-reinforcing poverty traps that legal prohibition of untouchability alone cannot break.',
      sections: [
        [
          '1. Compounding Structural Barriers',
          'Landlessness forces Dalit families into bonded agricultural wage labor (*Haruwa-Charuwa*) and micro-debt traps, while early school dropout due to poverty/discrimination bars entry into technical or PSC jobs.',
        ],
        [
          '2. Asset-Plus-Education Intergenerational Exit Package',
          'Expedite secure joint-husband-wife homestead land titles for freed *Haruwa-Charuwa/Haliya* families via Land Commission fast tracks; deliver guaranteed secondary-through-TVET residential scholarships (*zero-dropout mentoring*); and upgrade traditional artisan skills (leather, metalwork, masonry) into mechanized modern SMEs with zero-collateral bank credit.',
        ],
      ],
      conclusion:
        'Combining secure homestead titles, secondary-to-TVET retention, and artisan SME modernization breaks generational caste poverty.',
    },
    ne: {
      title: 'दलित तथा सीमान्तकृत समुदायको अन्तरपुस्तेनी गरिबी चक्र तोड्ने बहु–आयामिक रणनीति',
      question:
        'छुवाछूत निषेध कानुन भए पनि दलित (विशेषतः मधेसी दलित र हरुवा–चरुवा) समुदायको गरिबी दर राष्ट्रिय औसतभन्दा झन्डै दोब्बर छ । भूमि, शिक्षा र आधुनिक पेसा रूपान्तरण जोड्ने अन्तरपुस्तेनी निकास मोडल लेख्नुहोस् ।',
      introduction:
        'ऐतिहासिक भूमिहीनता, शिक्षाबाट वञ्चितीकरण र अनौपचारिक ऋणको पासोले जकडिएको गरिबी कानुनी घोषणा मात्रैले हट्दैन; लक्षित पुँजी र शिक्षा हस्तान्तरण चाहिन्छ ।',
      sections: [
        [
          '१. बहु–आयामिक संरचनात्मक अवरोध',
          'आवास जग्गा स्वामित्व अभावले अर्ध–दास कृषि श्रम (हरुवा–चरुवा) र मिटरब्याजमा फसाउनुका साथै आर्थिक कारणले माध्यमिक तहमै विद्यालय छोड्नुपर्दा उच्च र प्राविधिक रोजगारीमा पहुँच पुग्दैन ।',
        ],
        [
          '२. भूमि, शिक्षा र पेसा आधुनिकीकरण प्याकेज',
          'मुक्त हरुवा–चरुवा र भूमिहीन दलितलाई संयुक्त लालपुर्जासहित सुरक्षित आवास जग्गा, माध्यमिकदेखि TVET सम्म आवासीय छात्रवृत्ति र परम्परागत शिल्प (धातु, छाला, निर्माण) लाई आधुनिक यान्त्रिकीकरण र बिनाधितो कर्जामा रूपान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संयुक्त जग्गा स्वामित्व, प्राविधिक शिक्षा निरन्तरता र परम्परागत सीपको औद्योगिकीकरणले पुस्तेनी दलित गरिबी अन्त्य गर्दछन् ।',
    },
    rubric: [
      ['Linked landlessness (Haruwa-Charuwa), dropout, and bonded labor to double Dalit poverty.', 'भूमिहीनता, हरुवा–चरुवा र विद्यालय छोड्ने दरसँग उच्च दलित गरिबी जोडिएको ।'],
      ['Combined joint homestead land titles, TVET scholarships, and modernizing artisan SMEs.', 'संयुक्त लालपुर्जा, प्राविधिक छात्रवृत्ति र शिल्प आधुनिकीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3041',
    subject: 'Nutrition & Human Capital',
    marks: 10,
    sourceTitle: 'NDHS 2022 & Multi-Sectoral Nutrition Plan (MSNP III)',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Childhood Stunting (~25%), Wasting & Anemia: Executing Multi-Sectoral Nutrition (MSNP III)',
      question:
        'Despite gains since 2001, ~25% of Nepali children under five remain stunted—reaching >35% in Karnali—alongside high maternal/child anemia and rising urban junk-food obesity ("double burden"). Analyze MSNP III governance across health, WASH, and agriculture.',
      introduction:
        'Undernutrition in the first 1,000 days (pregnancy to age 2) causes irreversible cognitive impairment, shrinking Nepal’s future workforce productivity.',
      sections: [
        [
          '1. Multi-Causal Roots & the "Double Burden"',
          'Stunting stems not only from low calories but from open-drain diarrheal infections (WASH), teenage pregnancies, lack of protein/iron diversity, and aggressive ultra-processed packaged snacks (*Chauchau*/chips) replacing traditional *Jaulo/Satu* even in remote hills.',
        ],
        [
          '2. Coordinated MSNP III Delivery Across Local Wards',
          'Synchronize health posts (iron-folic supplements + FCHV 1,000-day counseling), nutrition-sensitive agriculture (kitchen gardens, eggs, fortified *Kodo/Phapar* school meals), safe chlorinated drinking water, and strict front-of-pack warning labels + municipal school-zone bans on ultra-processed junk food.',
        ],
      ],
      conclusion:
        'Converging WASH, local nutrient-dense school meals, and FCHV 1,000-day care eliminates stunting while curbing ultra-processed obesity.',
    },
    ne: {
      title: 'बाल पुड्कोपन (~२५%), ख्याउटेपन र रक्तअल्पता: बहु–क्षेत्रीय पोषण योजना (MSNP III) कार्यान्वयन',
      question:
        'पाँच वर्षमुनिका करिब २५% नेपाली बालबालिकामा पुड्कोपन (कर्णालीमा >३५%) र सहरमा जङ्क फुडका कारण मोटोपनको दोहोरो बोझ देखिएको छ । स्वास्थ्य, खानेपानी–सरसफाइ र कृषि जोड्ने MSNP III रणनीति विश्लेषण गर्नुहोस् ।',
      introduction:
        'गर्भधारणदेखि २ वर्षसम्मको सुनौलो १,००० दिनमा हुने कुपोषणले मस्तिष्क विकासमा अपूरणीय क्षति पुर्‍याई भविष्यको राष्ट्रिय उत्पादकत्व घटाउँछ ।',
      sections: [
        [
          '१. बहु–कारण र कुपोषणको "दोहोरो बोझ"',
          'केवल खाना नपुगेर मात्र होइन, दूषित पानी र झाडापखाला, किशोरी गर्भावस्था, विविध प्रोटिन अभाव तथा गाउँ–सहरमा जौलो–सातुको सट्टा प्याकेटबन्द जङ्क फुड उपभोगले पुड्कोपन र मोटोपन सँगै बढाएको छ ।',
        ],
        [
          '२. वडास्तरमा एकीकृत MSNP III हस्तक्षेप',
          'महिला स्वास्थ्य स्वयंसेविकामार्फत १,००० दिन परामर्श र आइरन चक्की, स्थानीय कोदो–फापर–अण्डामा आधारित दिवा खाजा, सुरक्षित खानेपानी–सरसफाइ तथा विद्यालय क्षेत्रमा जङ्क फुड निषेध र चेतावनी लेबल लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खानेपानी–सरसफाइ, स्थानीय पौष्टिक दिवा खाजा र १,००० दिनको हेरचाहको समन्वयले कुपोषणको दोहोरो बोझ समाप्त गर्दछ ।',
    },
    rubric: [
      ['Linked NDHS ~25% stunting (>35% Karnali) to WASH, teen pregnancy, and junk-food double burden.', '२५% पुड्कोपन, खानेपानी–सरसफाइ, किशोरी गर्भ र जङ्क फुड दोहोरो बोझ जोडिएको ।'],
      ['Integrated health, local fortified school meals, WASH, and school-zone junk-food bans.', 'स्वास्थ्य, स्थानीय दिवा खाजा, सरसफाइ र जङ्क फुड नियन्त्रण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3042',
    subject: 'Urban Housing & Slums',
    marks: 5,
    sourceTitle: 'Constitution Art. 37 (Right to Housing) & National Urban Policy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Urban Housing Affordability Crisis & Humane Upgrading of Informal Riverside Settlements',
      question:
        'Skyrocketing Kathmandu and regional city land prices lock ordinary salaried workers out of home ownership while thousands of informal settlers (*Sukumbasi*) camp on flood-prone Bagmati/riverbanks. Balance Article 37 housing rights with river-corridor safety.',
      introduction:
        'Bulldozing riverbank huts without humane resettlement alternatives violates constitutional dignity—yet leaving families on floodplains risks lethal disasters.',
      sections: [
        [
          '1. Twin Crisis: Speculative Housing & Riverbank Settlements',
          'Unregulated land plotting prices middle- and working-class families out of formal housing; meanwhile, genuine landless laborers alongside speculative encroachers occupy public river corridors obstructing flood drainage.',
        ],
        [
          '2. Cooperative Rental Housing & Verified Humane Relocation',
          'Conduct biometric verification separating genuinely landless households from land-owning encroachers; build safe multi-story rental/cooperative social housing near municipal transit corridors via Town Development Fund (TDF) + PPP incentives, while restoring green riverbanks after humane pre-notified relocation.',
        ],
      ],
      conclusion:
        'Biometric screening paired with transit-linked social rental housing reconciles Article 37 housing dignity with flood-safe urban rivers.',
    },
    ne: {
      title: 'सहरी आवास महँगी सङ्कट र नदीकिनारका अव्यवस्थित बस्तीको मानवीय व्यवस्थापन',
      question:
        'अत्यधिक घरजग्गा मूल्यले मध्यम र श्रमिक वर्ग सहरमा घर–पहुँचबाहिर पुगेका छन् भने बाढी जोखिमका नदीकिनारमा अव्यवस्थित बस्ती बढेका छन् । धारा ३७ को आवासको हक र नदी सुरक्षाबीच सन्तुलित समाधान लेख्नुहोस् ।',
      introduction:
        'वैकल्पिक आवासबिना डोजर चलाउनु संवैधानिक मानव अधिकार विपरीत हुन्छ भने बाढी जोखिमको नदी किनारमा बस्ती छोड्नु मानवीय प्रकोप निम्त्याउनु हो ।',
      sections: [
        [
          '१. सट्टेबाजी आवास महँगी र नदी अतिक्रमणको दोहोरो समस्या',
          'जग्गा प्लटिङले श्रमजीवीका लागि सहरिया आवास असम्भव बनाएको छ भने वास्तविक भूमिहीनसँगै कतिपय छद्म अतिक्रमणकारीले नदी करिडोर थुनेका छन् ।',
        ],
        [
          '२. सामाजिक भाडा आवास र प्रमाणित मानवीय स्थानान्तरण',
          'वास्तविक भूमिहीन र अन्यत्र जग्गा भएका अतिक्रमणकारीको बायोमेट्रिक छानबिन गरी TDF/PPP मार्फत सार्वजनिक यातायात नजिक बहुमञ्जिले सामाजिक भाडा आवास निर्माण गरी मर्यादित स्थानान्तरणपछि नदीकिनार हरित करिडोर जोगाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष वास्तविक भूमिहीन पहिचान र सस्तो सामाजिक आवासले धारा ३७ को हक र सहरी नदी सुरक्षा सँगै पूरा गर्दछन् ।',
    },
    rubric: [
      ['Separated genuine landless riverbank dwellers from speculative land grabbers.', 'वास्तविक भूमिहीन र अन्यत्र जग्गा भएका अतिक्रमणकारी छुट्याइएको ।'],
      ['Proposed biometric verification, transit-linked social rental housing, and flood safety.', 'बायोमेट्रिक छानबिन, सामाजिक भाडा आवास र नदी हरित क्षेत्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3043',
    subject: 'Social Protection Architecture',
    marks: 5,
    sourceTitle: 'Integrated National Social Protection Framework (INSPF 2080)',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Integrated National Social Registry: Eliminating Fragmented Schemes & Targeting Errors',
      question:
        'Nepal operates over 80 fragmented social protection allowances, scholarships, and subsidies across different ministries with zero shared database—producing both double-dipping waste and destitute exclusions. Explain how an Integrated Social Registry fixes this.',
      introduction:
        'Without a unified household registry, ministries work blind—missing ultra-poor families while issuing overlapping stipends to well-connected recipients.',
      sections: [
        [
          '1. Fragmentation & Inclusion/Exclusion Errors',
          'MoHA cash allowances, MoEST scholarships, MoALD subsidies, and Health Insurance Board poverty cards run separate paper rosters—missing remote stateless/informal poor (*exclusion error*) while letting duplicate beneficiaries collect across wards (*inclusion/ghost error*).',
        ],
        [
          '2. Dynamic NID-Linked Integrated Social Registry',
          'Implement the Integrated National Social Protection Framework (INSPF 2080) linking a single dynamic household socio-economic registry to National ID (NID) and SuTRA—enabling instant shock-responsive emergency cash triggers during floods/earthquakes and seamless portability when migrants move cities.',
        ],
      ],
      conclusion:
        'One dynamic NID-linked Social Registry ends ghost overlap while turning welfare delivery into an agile shock-response network.',
    },
    ne: {
      title: 'एकीकृत राष्ट्रिय सामाजिक पञ्जीकरण (Social Registry): छरिएका कार्यक्रम र दोहोरोपन अन्त्य',
      question:
        'विभिन्न मन्त्रालयमा छरिएका ८०+ सामाजिक सुरक्षा भत्ता, छात्रवृत्ति र अनुदानबीच साझा डेटाबेस नहुँदा दोहोरोपन र विपन्न छुट्ने समस्या छ । एकीकृत सामाजिक पञ्जीकरण प्रणालीले यो समस्या कसरी हल गर्दछ, लेख्नुहोस् ।',
      introduction:
        'एउटै गतिशील गरिब तथा लाभग्राही अभिलेख नहुँदा राज्यको ठुलो स्रोत खेर गइरहेको छ र विपद्को बेला तत्काल राहत पठाउन सकिँदैन ।',
      sections: [
        [
          '१. छरिएका योजना र समावेशी/बहिष्करण त्रुटि',
          'गृहको भत्ता, शिक्षाको छात्रवृत्ति, कृषि अनुदान र स्वास्थ्य बिमा गरिब परिचयपत्र अलग–अलग चल्दा पहुँचवालाले दोहोरो लाभ लिने र वास्तविक असहाय छुट्ने त्रुटि भइरहेका छन् ।',
        ],
        [
          '२. NID–आबद्ध एकीकृत गतिशील सामाजिक रजिस्ट्री',
          'एकीकृत राष्ट्रिय सामाजिक सुरक्षा ढाँचा २०८० अनुसार राष्ट्रिय परिचयपत्र (NID) र SuTRA सँग जोडिएको एउटै गतिशील परिवार डेटाबेस बनाउँदा दोहोरो भुक्तानी रोकिने, सहर बसाइँ सर्दा सुविधा सँगै जाने र बाढी–भूकम्पमा तुरुन्त नगद राहत पठाउन सकिन्छ ।',
        ],
      ],
      conclusion:
        'NID–आबद्ध एउटै सामाजिक रजिस्ट्रीले दोहोरोपन हटाई सामाजिक सुरक्षालाई विपद्–प्रतिक्रियाशील बनाउँछ ।',
    },
    rubric: [
      ['Exposed 80+ siloed ministry schemes causing duplicate inclusion and poor-household exclusion.', '८०+ छरिएका कार्यक्रमबाट दोहोरोपन र विपन्न छुट्ने त्रुटि औँल्याइएको ।'],
      ['Linked INSPF 2080 dynamic household registry with NID, SuTRA, and shock-response cash.', 'INSPF २०८०, NID–SuTRA आबद्धता र विपद् नगद प्रतिक्रिया सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3044',
    subject: 'Disaster Displacement & Resettlement',
    marks: 5,
    sourceTitle: 'DRRM Act 2074 & Planned Resettlement Standards',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Climate- & Landslide-Induced Internal Displacement: Dignified Planned Resettlement',
      question:
        'Recurring Sindhupalchok/Melamchi floods, Mustang/Kagbeni debris flows, and Terai inundations displace thousands of families permanently from uninhabitable slopes. Outline principles for dignified, livelihood-centered planned resettlement.',
      introduction:
        'Leaving displaced villagers in tin shacks along risky roadsides for years—or dumping concrete boxes on barren hilltops without jobs—turns disaster relief into chronic misery.',
      sections: [
        [
          '1. Failures of Past Ad-Hoc Resettlement Camps',
          'Post-2015 and monsoon relocations frequently ignored agricultural land access, water supply, and traditional kinship ties—causing families to abandon distant sterile resettlement colonies and move back onto hazardous slopes.',
        ],
        [
          '2. Livelihood-First Integrated Resettlement Framework',
          'Integrate geological multi-hazard red-zoning with community co-designed relocation near existing market/school roads, issue secure joint spouse land deeds, fund climate-resilient cultural architecture, and pair house grants with irrigation, livestock, or non-farm livelihoods.',
        ],
      ],
      conclusion:
        'Co-designed resettlement anchored in livelihoods, water, and joint land titles prevents displaced communities from returning to danger zones.',
    },
    ne: {
      title: 'जलवायु र पहिरोजन्य आन्तरिक विस्थापन: मर्यादित र जीविकामुखी एकीकृत बस्ती स्थानान्तरण',
      question:
        'बाढी, पहिरो र हिमपहिरोबाट बस्ती नै बस्न अयोग्य भई विस्थापित हजारौँ परिवार वर्षाैँ टहरामा बस्न बाध्य छन् । जीवनयापन नटुक्रिने गरी मर्यादित एकीकृत बस्ती स्थानान्तरणका सिद्धान्त लेख्नुहोस् ।',
      introduction:
        'रोजगारी, पानी र खेतबारीबिनै टाढाका सुक्खा पाखामा घर मात्र बनाइदिँदा विस्थापित परिवार पुनः जोखिमपूर्ण पुरानै थलो फर्किने गरेका छन् ।',
      sections: [
        [
          '१. विगतका तदर्थ स्थानान्तरणका कमजोरी',
          'समुदायको परामर्शबिना बनाइएका बस्तीमा खेतीपाती, खानेपानी, विद्यालय र सामाजिक–सांस्कृतिक सञ्जाल नहुँदा कतिपय एकीकृत बस्ती खाली भएका छन् ।',
        ],
        [
          '२. जीविकोपार्जन–केन्द्रित एकीकृत स्थानान्तरण मोडल',
          'भूगर्भीय रातो क्षेत्र (Red Zone) घोषणासँगै बजार र विद्यालय नजिक सुरक्षित स्थान छान्ने, पति–पत्नी संयुक्त जग्गाधनी पुर्जा दिने, स्थानीय संस्कृति सुहाउँदो भूकम्प–प्रतिरोधी घर र सँगै सिँचाइ–पशुपालन वा सीप रोजगारी प्याकेज जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सामुदायिक सह–निर्माण, संयुक्त पुर्जा र जीविकोपार्जन आबद्धताले विस्थापित परिवारको दिगो पुनर्स्थापना सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed why disconnected resettlement colonies were abandoned back to hazard slopes.', 'जीविका र पानी अभावले एकीकृत बस्ती छोडेर जोखिम क्षेत्र फर्किने कारण औँल्याइएको ।'],
      ['Proposed community co-design, market/school proximity, joint titles, and livelihood grants.', 'सामुदायिक सह–डिजाइन, संयुक्त पुर्जा र जीविकोपार्जन प्याकेज सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3045',
    subject: 'Child Protection & Human Capital',
    marks: 5,
    sourceTitle: 'National Child Rights Policy & Muluki Civil Code (Age 20)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ending Child Marriage & Adolescent Dropout as Major Human-Capital Losses',
      question:
        'Despite setting 20 as the legal minimum marriage age, roughly ~33% of Nepalese women marry before 18—driving maternal mortality, low-birth-weight babies, and secondary school dropout. Analyze why criminal bans alone fail and propose socio-economic deterrents.',
      introduction:
        'Child marriage reflects poverty, dowry escalation with age, safety anxieties, and weak female employment prospects—making enforcement alone insufficient.',
      sections: [
        [
          '1. Economic & Social Root Causes',
          'Poor families view daughters’ marriage as reducing household food/dowry costs (*Tilak* rises as girls age/educate in Madhesh), while rising adolescent self-elopement without sex/life-skills education also fuels early unions.',
        ],
        [
          '2. Multi-Pronged Prevention Beyond Policing',
          'Provide secondary-completion conditional cash savings bonds maturing at age 20 for unmarried girls, run comprehensive reproductive/life-skills curricula in Grades 6–12, mobilize local mothers’ groups and Ward Child Protection Committees for community mediation, and build safe girls’ hostels/bicycle schemes for remote secondary schools.',
        ],
      ],
      conclusion:
        'Pairing age-20 conditional education bonds and girls’ hostels with community awareness tackles the root economic drivers of child marriage.',
    },
    ne: {
      title: 'बालविवाह र किशोरावस्थाको विद्यालय परित्याग: मानव पुँजी क्षति रोक्ने सामाजिक–आर्थिक उपाय',
      question:
        'विवाहको कानुनी उमेर २० वर्ष तोकिए पनि नेपालमा अझै करिब ३३% महिलाको १८ वर्षअघि नै विवाह हुँदा मातृ मृत्यु र विद्यालय परित्याग बढेको छ । कानुनी प्रतिबन्ध मात्र किन अपर्याप्त छ र आर्थिक–सामाजिक समाधान के हुन्, लेख्नुहोस् ।',
      introduction:
        'बालविवाह दाइजो प्रथा, आर्थिक विपन्नता र किशोरी असुरक्षासँग गाँसिएकाले प्रहरी कारबाही मात्रैले यो सामाजिक कुरीति अन्त्य हुँदैन ।',
      sections: [
        [
          '१. बालविवाहका सामाजिक–आर्थिक जड',
          'उमेर र शिक्षा बढेसँगै दाइजो/तिलक बढ्ने डर, गरिब परिवारको आर्थिक बोझ तथा जीवनोपयोगी प्रजनन शिक्षा अभावले हुने कम उमेरको भागी विवाह मुख्य कारण हुन् ।',
        ],
        [
          '२. कानुनसँगै आर्थिक–शैक्षिक प्रोत्साहन उपाय',
          '२० वर्षसम्म अविवाहित रही कक्षा १२ पास गर्ने किशोरीका लागि परिपक्व हुने सशर्त शिक्षा–बचत बन्ड, दुर्गम विद्यालयमा छात्रावास र साइकल सुविधा, कक्षा ६–१२ मा जीवनोपयोगी शिक्षा र वडा बाल संरक्षण समितिको सामुदायिक परिचालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '२० वर्षे सशर्त शिक्षा बचत बन्ड, सुरक्षित छात्रावास र सामुदायिक सचेतनाले बालविवाहको आर्थिक जड भत्काउँछन् ।',
    },
    rubric: [
      ['Identified ~33% under-18 marriage, dowry-age economics, and adolescent elopement factors.', 'दाइजो अर्थशास्त्र र किशोरावस्थाका कारण बालविवाह जारी रहेको पहिचान गरिएको ।'],
      ['Proposed age-20 maturity education bonds, girls’ hostels/bicycles, and life-skills classes.', '२० वर्षे सशर्त बचत बन्ड, छात्रावास र जीवनोपयोगी शिक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3046',
    subject: 'Early Childhood & Social Transfers',
    marks: 5,
    sourceTitle: 'Social Security Act 2075 & Universal Child Grant Analysis',
    sourcePath: NLSS4_PDF,
    en: {
      title: 'Evaluating Nepal’s Child Grant (*Bal Poshan*) & Investing in Early Childhood Development',
      question:
        'Nepal’s Child Nutrition Grant (*Bal Poshan*) initially targeted Karnali and Dalit children under five before selective district expansions. Assess its nutrition and equity impact, and weigh universal expansion vs inflation-adjusted targeting.',
      introduction:
        'Investing small monthly stipends during peak brain development (ages 0–5) yields among the highest lifelong human-capital returns in development economics.',
      sections: [
        [
          '1. Impact & Erosion of Current *Bal Poshan* Grants',
          'Evaluations show *Bal Poshan* helped mothers buy eggs/milk and encouraged birth registration; however, the modest NPR 532/month stipend has eroded sharply in real purchasing power due to inflation while middle-high income expansion strains budgets.',
        ],
        [
          '2. Strengthening Value-for-Money in Child Investment',
          'Index Child Grants periodically to food inflation rather than freezing nominal amounts, pair every monthly transfer automatically with Growth-Monitoring/immunization checkups (*soft conditionality*) and FCHV nutrition coaching, and gradually achieve nationwide coverage prioritizing poorer MPI wards first.',
        ],
      ],
      conclusion:
        'Inflation-indexing *Bal Poshan* and linking it softly to immunization/growth tracking multiplies early childhood nutrition gains.',
    },
    ne: {
      title: 'बाल पोषण अनुदान (Bal Poshan) को मूल्याङ्कन र प्रारम्भिक बाल विकास लगानी',
      question:
        'कर्णाली र दलित बालबालिकाबाट सुरु भई विस्तारित बाल पोषण अनुदानको पोषण र समतामूलक प्रभाव समीक्षा गर्दै मूल्यवृद्धि समायोजन, स्वास्थ्य–जाँच आबद्धता र सर्वव्यापी विस्तारबारे विश्लेषण गर्नुहोस् ।',
      introduction:
        'जन्मदेखि ५ वर्षभित्रको पोषण र स्याहारमा गरिने सानो राज्य लगानीले आजीवन सिकाइ क्षमता र भावी उत्पादकत्वमा उच्च प्रतिफल दिन्छ ।',
      sections: [
        [
          '१. विद्यमान बाल पोषण अनुदानको उपलब्धि र सीमा',
          'अनुदानले जन्मदर्ता बढाउन र अण्डा–दूध किन्न सघाए पनि मासिक रु. ५३२ को वास्तविक क्रयशक्ति मुद्रास्फीतिले घटाएको र व्यवहार–परिवर्तन परामर्शसँग पर्याप्त नजोडिएको कमजोरी छ ।',
        ],
        [
          '२. प्रभावकारिता र दिगो विस्तारका उपाय',
          'खाद्य मूल्यवृद्धिसँगै अनुदान रकम समायोजन गर्ने, नियमित खोप तथा तौल–वृद्धि अनुगमनसँग नरम रूपमा जोड्ने र पहिले उच्च बहुआयामिक गरिबी भएका वडा समेट्दै क्रमशः देशभर विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मुद्रास्फीति–समायोजित अनुदान र स्वास्थ्य–खोप आबद्धताले बाल पोषण भत्तालाई उच्चतम मानव पुँजी लगानीमा बदल्दछन् ।',
    },
    rubric: [
      ['Noted birth-registration/food-diversity benefits alongside inflation erosion of NPR 532.', 'जन्मदर्ता–पोषण लाभ र रु. ५३२ को क्रयशक्ति ह्रास औँल्याइएको ।'],
      ['Proposed food-inflation indexing, immunization/growth-check linkage, and phased MPI rollout.', 'मूल्यवृद्धि समायोजन, खोप–वृद्धि अनुगमन आबद्धता र चरणबद्ध विस्तार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3047',
    subject: 'Higher Education & Skill Mismatch',
    marks: 5,
    sourceTitle: 'National Education Policy 2076 & NLFS Youth Skills Data',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'The Education–Employment Paradox: Why Degree-Holders Face Higher Unemployment Than Unskilled Youth',
      question:
        'In Nepal, youth holding bachelor’s and master’s degrees show higher unemployment rates than basic-literacy workers—driving student visa flight abroad. Diagnose this credential–skill mismatch and propose university–industry structural fixes.',
      introduction:
        'When colleges produce rote degree-holders detached from lab work, accounting software, or engineering practice, degrees lose labor-market value.',
      sections: [
        [
          '1. Causes of Nepal’s Credential–Skill Paradox',
          'Over-politicized affiliated campuses award outdated theoretical humanities/management degrees without mandatory internships, while middle-class graduates refuse manual trades despite lacking market-ready coding, analytics, or project skills.',
        ],
        [
          '2. Re-Wiring Universities for Employability',
          'Mandate 6-month credit-bearing industry/municipal internships inside all Bachelor programs, audit university grants on *graduate placement & research output* rather than raw enrollment headcount, introduce modular short-term micro-credentials (cloud, agritech, fintech) inside TU/KU/PU, and depoliticize campus calendars.',
        ],
      ],
      conclusion:
        'Embedding mandatory credit internships, modular tech micro-credentials, and outcome-linked funding transforms degrees into employable skills.',
    },
    ne: {
      title: 'शिक्षा–रोजगार विरोधाभास: उच्च डिग्रीधारीमा झन् बढी बेरोजगारीको कारण र विश्वविद्यालय सुधार',
      question:
        'नेपालमा आधारभूत साक्षरभन्दा स्नातक–स्नातकोत्तर उत्तीर्ण युवामा बेरोजगारी दर उच्च भई विद्यार्थी भिसा पलायन तीव्र हुनुका कारण खोतल्दै विश्वविद्यालय–उद्योग जोड्ने सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'घोकाइ र पुराना पाठ्यक्रममा आधारित प्रमाणपत्र मात्र बाँड्ने उच्च शिक्षा प्रणालीले श्रम बजारको वास्तविक सीप माग पूरा गर्न नसक्दा शिक्षित बेरोजगारी चुलिएको छ ।',
      sections: [
        [
          '१. प्रमाणपत्र–सीप खाडलका कारण',
          'अव्यवस्थित सम्बन्धन प्राप्त क्याम्पसको सैद्धान्तिक पठनपाठन, अनिवार्य इन्टर्नसिप अभाव, राजनीतिक क्यालेन्डर अवरोध र आधुनिक आईटी–लेखा–इन्जिनियरिङ अभ्यासको कमी ।',
        ],
        [
          '२. रोजगारी–मुखी उच्च शिक्षा रूपान्तरण',
          'सबै स्नातक तहमा कम्तीमा ६ महिने क्रेडिट–सहितको इन्टर्नसिप अनिवार्य गर्ने, विश्वविद्यालय अनुदानलाई विद्यार्थी सङ्ख्याभन्दा *स्नातक रोजगारी र शोध नतिजा* सँग जोड्ने तथा क्लाउड–एग्रिटेक जस्ता छोटो माइक्रो–क्रेडेन्सियल पाठ्यक्रम सुरु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्रेडिट–युक्त इन्टर्नसिप र नतिजा–आधारित विश्वविद्यालय अनुदानले उच्च शिक्षालाई पलायनको सट्टा स्वदेशी उत्पादनशीलताको इञ्जिन बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed theoretical rote degrees, absent internships, and campus politicization.', 'सैद्धान्तिक घोकाइ, इन्टर्नसिप अभाव र राजनीतिक अवरोध पहिचान गरिएको ।'],
      ['Proposed 6-month credit internships, placement-linked UGC grants, and micro-credentials.', '६ महिने इन्टर्नसिप, रोजगारी–आबद्ध अनुदान र माइक्रो–क्रेडेन्सियल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3048',
    subject: 'Gender Justice & Survivor Empowerment',
    marks: 5,
    sourceTitle: 'Domestic Violence (Offence and Punishment) Act 2066 & OCMC Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Domestic Violence Survivors: Safe Shelters, OCMC Integration & Economic Independence',
      question:
        'Why do many Nepalese domestic-violence survivors withdraw complaints at police desks and return to abusive homes? Analyze how municipal safe-houses, hospital One-Stop Crisis Management Centers (OCMCs), and economic autonomy fix survivor justice.',
      introduction:
        'Criminal laws fail survivors if reporting abuse leaves mothers and children homeless, destitute, and pressured into unsafe "reconciliation."',
      sections: [
        [
          '1. Economic Trap & Reconciliation Pressure',
          'Lack of independent income or property titles forces economically dependent women back to violent spouses—compounded by police/local pressure for informal *Milapatra* (reconciliation) without safety follow-up.',
        ],
        [
          '2. Integrated Survivor-Centric Rescue & Livelihood Bridge',
          'Expand 24/7 Safe Houses across all 77 districts linked directly with hospital OCMCs (medical, psychological, legal aid under one roof); prohibit coercive *Milapatra* in repeat/severe abuse; and provide priority municipal micro-enterprise grants, childcare, and fast-track maintenance orders.',
        ],
      ],
      conclusion:
        'Linking OCMCs with municipal safe-houses, legal aid, and livelihood grants gives survivors genuine freedom from violence.',
    },
    ne: {
      title: 'घरेलु हिंसा पीडितको न्याय: सुरक्षित आवास (Safe House), OCMC र आर्थिक आत्मनिर्भरता',
      question:
        'घरेलु हिंसा (कसुर र सजाय) ऐन २०६६ हुँदाहुँदै पीडित महिलाले प्रहरीमै उजुरी फिर्ता लिएर हिंस्रक घर फर्किनुपर्नाका आर्थिक–सामाजिक कारण विश्लेषण गर्दै OCMC, सेफ हाउस र जीविकोपार्जन सुधार सुझउनुहोस् ।',
      introduction:
        'अपराध पीडित महिलाले घर छोड्दा तत्काल बास, बालबच्चाको खानपिन र आयआर्जन नपाए कानुनी अधिकार कागजमै सीमित हुन्छ ।',
      sections: [
        [
          '१. आर्थिक निर्भरता र जबर्जस्ती मिलापत्रको पासो',
          'सम्पत्ति र रोजगारी नहुँदा बेघर हुने त्रास तथा प्रहरी र स्थानीय तहमा दबाबपूर्ण अनौपचारिक "मिलापत्र" ले पीडितलाई पुनः हिंसामै धकेल्दछ ।',
        ],
        [
          '२. एकद्वार संकट व्यवस्थापन (OCMC) र आर्थिक पुनर्संस्थापना',
          '७७ वटै जिल्लामा अस्पतालको OCMC (स्वास्थ्य, परामर्श, निःशुल्क वकिल) सँग जोडिएका २४ घण्टे सुरक्षित आवास बनाउने, गम्भीर हिंसामा जबर्जस्ती मिलापत्र रोक्ने तथा पालिकाबाट सीप–बीउ पुँजी र छिटो मानाचामल आदेश कार्यान्वयन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'OCMC, सुरक्षित आवास र स्वावलम्बी जीविकोपार्जनको संयोजनले मात्र पीडितलाई हिंसामुक्त मर्यादित जीवन दिन्छ ।',
    },
    rubric: [
      ['Linked economic dependency and coerced Milapatra pressures to complaint withdrawals.', 'आर्थिक परनिर्भरता र दबाबपूर्ण मिलापत्रले उजुरी फिर्ता हुने औँल्याइएको ।'],
      ['Connected 77-district Safe Houses, OCMC services, and priority livelihood/maintenance.', 'सेफ हाउस, OCMC र जीविकोपार्जन–मानाचामल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3049',
    subject: 'Rural Economy & Non-Farm Jobs',
    marks: 5,
    sourceTitle: '16th Plan Rural Transformation & NLSS-IV Livelihoods',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Rural Non-Farm Livelihood Diversification to Reduce Distress Seasonal Migration',
      question:
        'Hundreds of thousands of families in Far-West and Mid-West Nepal still undertake precarious post-harvest seasonal migration to India as daily laborers. Explain how expanding rural non-farm jobs breaks distress migration cycles.',
      introduction:
        'Small fragmented hillside plots cannot sustain year-round income alone; non-farm rural processing, crafts, and repair services anchor household stability.',
      sections: [
        [
          '1. Causes of Distress Seasonal Migration',
          'Lack of dry-season irrigation leaves 6–8 months of agricultural slack time with almost zero local wage opportunities, pushing entire families across Indian borders without formal contracts or safety.',
        ],
        [
          '2. Developing Rural Non-Farm Value Clusters',
          'Establish municipal *One-Ward, Non-Farm Enterprise* clusters around primary agro-processing (spices, honey, millet packaging), bamboo/alligator-weed crafts, rural solar/EV-bike maintenance, and eco-homestays backed by off-grid reliable 3-phase electricity and digital wholesale market links.',
        ],
      ],
      conclusion:
        'Pairing rural 3-phase power with agro-processing and trade services creates year-round village jobs beyond subsistence farming.',
    },
    ne: {
      title: 'ग्रामीण गैर–कृषि रोजगारी विविधीकरण: बाध्यकारी मौसमी पलायन घटाउने रणनीति',
      question:
        'सुदूरपश्चिम र कर्णालीका लाखौँ परिवार खेतीपाती थन्क्याएलगत्तै हिउँदमा ज्याला मजदुरीका लागि भारत पलायन हुने बाध्यता छ । ग्रामीण गैर–कृषि मूल्य शृङ्खला विस्तार गरी वर्षैभरि स्थानीय रोजगारी कसरी सिर्जना गर्ने, लेख्नुहोस् ।',
      introduction:
        'टुक्रिएको पाखो बारीले वर्षभरि खान नपुग्ने तर गाउँमा गैर–कृषि उद्यम नहुने अवस्थाले बाध्यकारी मौसमी पलायनलाई निरन्तरता दिएको छ ।',
      sections: [
        [
          '१. बाध्यकारी मौसमी पलायनका कारण',
          'हिउँदे सिँचाइ अभावमा ६–८ महिना कृषि बेरोजगारी हुनु र गाउँमा प्रशोधन, मर्मत वा निर्माण सेवाका रोजगारी शून्य रहनु ।',
        ],
        [
          '२. ग्रामीण गैर–कृषि उद्यम क्लस्टर विकास',
          'स्थानीय जडीबुटी–मसला–कोदो प्रशोधन तथा प्याकेजिङ, अल्लो–बाँस हस्तकला, ग्रामीण सौर्य–इलेक्ट्रिक सवारी मर्मत र होमस्टे पर्यटनलाई भरपर्दो थ्री–फेज विद्युत् र सहरिया थोक बजारसँग जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'थ्री–फेज ग्रामीण विद्युत्, प्राथमिक प्रशोधन र स्थानीय सेवा उद्यमले बाध्यकारी मौसमी प्रवासनलाई स्वैच्छिक रोजगारीमा बदल्दछन् ।',
    },
    rubric: [
      ['Linked 6–8 month dry-season slack and small plots to seasonal India distress migration.', 'हिउँदे बेरोजगारी र सानो खेतसँग बाध्यकारी भारत पलायन जोडिएको ।'],
      ['Proposed agro-processing, crafts, solar/repair trades, and reliable rural 3-phase power.', 'प्रशोधन, हस्तकला, मर्मत सेवा र ग्रामीण थ्री–फेज विद्युत् सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3050',
    subject: 'Human Security & Anti-Trafficking',
    marks: 5,
    sourceTitle: 'Human Trafficking and Transportation (Control) Act 2064',
    sourcePath: CONST_PDF,
    en: {
      title: 'Combating Modern Human Trafficking, Visit-Visa Fraud & Cyber-Scam Syndicates',
      question:
        'Human trafficking in Nepal has evolved beyond traditional cross-border brothels into deceptive "visit-visa" domestic servitude in the Gulf and forced online cyber-scam compounds in Southeast Asia. Modernize Nepal’s anti-trafficking response.',
      introduction:
        'Blanket travel bans on young women often backfire by pushing desperate migrants into undocumented illegal channels; intelligence-led border policing and victim rescue work far better.',
      sections: [
        [
          '1. Shifting Typologies of Modern Trafficking',
          'Syndicates use social media job ads, forged airport/visit-visa clearances, and fake educational consultancies to trap Nepali youth in Myanmar/Cambodia cyber-scam compounds or unmonitored Gulf households.',
        ],
        [
          '2. Intelligence Policing & Safe Mobility Alternatives',
          'Replace discriminatory blanket female travel bans with bilateral domestic-worker protection treaties, prosecute corrupt immigration/recruitment accomplices via Anti-Human Trafficking Bureau (AHTB) financial asset tracing, expand cyber-literacy warnings on TikTok/Facebook, and strengthen rescue/trauma reintegration.',
        ],
      ],
      conclusion:
        'Proportional financial-trail enforcement against syndicates plus safe legal migration pathways protects vulnerable youth far better than blanket bans.',
    },
    ne: {
      title: 'आधुनिक मानव बेचबिखन, भिजिट–भिसा ठगी र साइबर–स्क्याम गिरोह नियन्त्रण',
      question:
        'नेपालमा मानव बेचबिखन परम्परागत स्वरूपबाट बदलिएर सामाजिक सञ्जालको झुटो रोजगारी, खाडी भिजिट–भिसा शोषण र दक्षिण–पूर्वी एसियाली साइबर–स्क्याम शिविरसम्म फैलिएको छ । प्रभावकारी आधुनिक नियन्त्रण रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'महिलाको यात्रामाथि प्रतिबन्ध लगाउने नीतिले बेचबिखन रोक्नुको साटो पीडितलाई झन् जोखिमपूर्ण अवैध मार्गमा धकेल्ने हुँदा आधुनिक गुप्तचर र सुरक्षित गन्तव्य नीति आवश्यक छ ।',
      sections: [
        [
          '१. आधुनिक मानव बेचबिखनका बदलिँदा स्वरूप',
          'टिकटक/फेसबुक विज्ञापन, नक्कली कन्सल्टेन्सी र भिजिट भिसा सेटिङमार्फत युवालाई कम्बोडिया–म्यान्मारका साइबर ठगी शिविर वा असुरक्षित घरेलु श्रममा फसाउने प्रवृत्ति ।',
        ],
        [
          '२. वित्तीय–अनुसन्धान र सुरक्षित आवागमन सुधार',
          'विभेदकारी यात्रा प्रतिबन्ध हटाई द्विपक्षीय घरेलु श्रमिक सुरक्षा सम्झौता गर्ने, मानव बेचबिखन ब्युरो (AHTB) बाट गिरोहको वित्तीय सञ्जाल जफत गर्ने, डिजिटल सचेतना र कूटनीतिक उद्धार–पुनर्स्थापना सुदृढ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तस्कर गिरोहको वित्तीय सञ्जाल ध्वस्त पार्दै सुरक्षित वैधानिक रोजगारी विकल्प खोल्दा आधुनिक बेचबिखन रोकिन्छ ।',
    },
    rubric: [
      ['Identified visit-visa domestic servitude and Southeast Asian cyber-scam trafficking.', 'भिजिट भिसा शोषण र साइबर–स्क्याम बेचबिखनका नयाँ रूप औँल्याइएको ।'],
      ['Critiqued counterproductive travel bans; urged AHTB asset tracing and safe treaties.', 'यात्रा प्रतिबन्ध आलोचना गरी वित्तीय अनुसन्धान र सुरक्षित सम्झौता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3051',
    subject: 'Community Finance & Social Capital',
    marks: 5,
    sourceTitle: 'Cooperative Act 2074 & Community-Led Savings Models',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Rebuilding Grassroots Social Capital: Separating Genuine Producer Cooperatives From Financial Sharks',
      question:
        'While massive Kathmandu-based urban savings cooperatives collapsed in scandal, thousands of genuine rural dairy, coffee, and women’s savings cooperatives sustain community livelihoods. How should policy protect authentic social-capital cooperatives?',
      introduction:
        'Tarred by urban multi-billion fraudsters, genuine rural member-owned cooperatives deserve targeted support rather than indiscriminate regulatory suffocation.',
      sections: [
        [
          '1. Structural Difference Between Fraudulent & Authentic Cooperatives',
          'Urban crisis cooperatives violated the geographic bond of association—collecting deposits nationwide for promoter real-estate speculation; conversely, small single-ward women’s savings groups and dairy/tea cooperatives operate transparently among neighbors.',
        ],
        [
          '2. Tiered Regulation & Supporting Value-Chain Cooperatives',
          'Apply strict NRB-grade prudential audits exclusively to large financial cooperatives (>NPR 25–50 crore turnover), while simplifying compliance and offering subsidized cold-chain, packaging, and organic certification grants to genuine primary producer cooperatives (*Krishi/Dugdha Sahakari*).',
        ],
      ],
      conclusion:
        'Tiered supervision rescues grassroots rural producer cooperatives from urban financial scandals while restoring trust in cooperative social capital.',
    },
    ne: {
      title: 'तल्लो तहको सामाजिक पुँजी पुनर्निर्माण: वास्तविक उत्पादक सहकारी र वित्तीय ठग अलग गर्ने नीति',
      question:
        'सहरिया ठुला बचत सहकारीमा सङ्कट आउँदा ग्रामीण महिला, दुग्ध र कृषि उत्पादक सहकारीसमेत एउटै डालोमा मुछिने जोखिम छ । वास्तविक सामुदायिक सहकारी जोगाउने वर्गीकृत नियमन नीति लेख्नुहोस् ।',
      introduction:
        'सदस्य–केन्द्रित ग्रामीण उत्पादक सहकारी र निक्षेप दुरुपयोग गर्ने सहरिया वित्तीय सहकारीलाई एउटै नीतिले कस्दा ग्रामीण अर्थतन्त्र कमजोर हुन्छ ।',
      sections: [
        [
          '१. वास्तविक र विकृत सहकारीबीचको आधारभूत अन्तर',
          'सहरका सङ्कटग्रस्त सहकारीले कार्यक्षेत्र मिचेर सञ्चालकको जग्गा सट्टेबाजीमा पैसा लगाए भने गाउँका दुग्ध, कफी र आमा समूह सहकारीले समुदायभित्रै पारदर्शी उत्पादन र बचत परिचालन गर्दछन् ।',
        ],
        [
          '२. वर्गीकृत नियमन र उत्पादक सहकारी प्रोत्साहन',
          'ठुला बचत–ऋण सहकारी (>रु. २५–५० करोड) माथि राष्ट्र बैङ्कसरहको कडा विवेकशील नियमन लागू गर्दै साना ग्रामीण कृषि–दुग्ध सहकारीलाई सरल प्रक्रिया, शीतभण्डार र बजार–ब्याज अनुदानबाट संरक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कारोबार आकारअनुसारको वर्गीकृत नियमनले सहरिया ठगी रोक्दै ग्रामीण सहकारीको सामाजिक पुँजी जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished rural member-bonded producer coops from speculative urban savings coops.', 'ग्रामीण उत्पादक सहकारी र सट्टेबाजी सहरिया सहकारी अलग गरिएको ।'],
      ['Advocated tiered strict prudential rules for large coops and support for primary agri coops.', 'ठुला सहकारीमा कडा नियमन र साना उत्पादक सहकारीमा प्रोत्साहन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3052',
    subject: 'Social Welfare & Urban Marginalization',
    marks: 5,
    sourceTitle: 'Constitution Art. 43 & Child Rights / Mental Health Welfare',
    sourcePath: CONST_PDF,
    en: {
      title: 'Urban Homelessness, Street Children & Community Mental-Illness Rehabilitation',
      question:
        'Rapid urbanization has heightened visible homelessness, abandoned elderly citizens, and untreated mentally ill individuals on Nepalese city streets. Evaluate the partnership between municipalities and humanitarian NGOs (e.g., *Manavsewa Ashram* model) for sustainable rehabilitation.',
      introduction:
        'A compassionate welfare state cannot ignore destitute citizens dying untreated on temple steps and highway pavements.',
      sections: [
        [
          '1. Gaps in State Institutional Care',
          'Public psychiatric beds remain heavily concentrated in Patan Mental Hospital with minimal community outreach, while municipal budgets rarely fund long-term elderly dementia care or street-child family reunification.',
        ],
        [
          '2. Standardized Municipal–CSO Co-Financing & Reintegration',
          'Scale transparent performance-audited municipal grants to vetted humanitarian shelters (*Manavsewa Ashram* and child homes), integrate district hospital psychiatry outreach + free essential psychotropic drugs, enforce strict minimum care/safeguarding standards against abuse, and prioritize family tracing over permanent institutionalization.',
        ],
      ],
      conclusion:
        'Audited municipal–humanitarian shelter partnerships paired with community psychiatric clinics restore dignity to Nepal’s most vulnerable citizens.',
    },
    ne: {
      title: 'सहरी बेघरबार, सडक बालबालिका र असहाय मानसिक रोगीको सामुदायिक पुनर्स्थापना',
      question:
        'सहरीकरणसँगै सडकपेटीमा बेघरबार, परित्यक्त वृद्ध र उपचारविहीन मानसिक रोगी बढिरहेका छन् । मानवसेवा आश्रमलगायत परोपकारी संस्था र पालिकाबीचको साझेदारीमा दिगो पुनर्स्थापना मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सडकमा बेवारिसे र मानसिक स्वास्थ्य समस्यामा परेका नागरिकको उद्धार, उपचार र पारिवारिक पुनर्मिलन लोककल्याणकारी राज्यको संवैधानिक कर्तव्य हो ।',
      sections: [
        [
          '१. सरकारी संस्थागत हेरचाहका कमजोरी',
          'मानसिक स्वास्थ्य सेवा पाटन अस्पतालकेन्द्रित हुनु, स्थानीय तहमा निःशुल्क मनोचिकित्सा औषधि र दीर्घकालीन स्याहार केन्द्र अभाव रहनु ।',
        ],
        [
          '२. मापदण्डयुक्त पालिका–परोपकारी सह–लगानी मोडल',
          'मानवसेवा आश्रमजस्ता प्रमाणित संस्थालाई पालिकाले नतिजा–परीक्षित अनुदान दिने, जिल्ला अस्पतालमै मानसिक रोग ओपीडी र निःशुल्क औषधि जोड्ने, आश्रममा बाल–मानव अधिकार मापदण्ड अनुगमन गर्ने तथा सम्भव भएसम्म पारिवारिक पुनर्मिलनलाई प्राथमिकता दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मापदण्डयुक्त पालिका–आश्रम साझेदारी र सामुदायिक मानसिक स्वास्थ्य सेवाले बेवारिसे नागरिकको मर्यादित जीवन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Highlighted Patan-centric psychiatric bottleneck and missing municipal street-care budgets.', 'मानसिक स्वास्थ्य केन्द्रीकरण र स्थानीय हेरचाह बजेट अभाव औँल्याइएको ।'],
      ['Proposed audited municipal-NGO shelter co-funding, district psych clinics, and family tracing.', 'अडिटेड पालिका–आश्रम सह–लगानी, जिल्ला मनोचिकित्सा र पुनर्मिलन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3053',
    subject: 'Foundational Learning & Early Education',
    marks: 5,
    sourceTitle: 'School Education Sector Plan (SESP 2022–2030) & ECED Standards',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Foundational Literacy, Pre-Primary (ECED) Quality & Closing Public–Private Learning Gaps',
      question:
        'Early Grade Reading Assessments show large shares of Grade 3 students in Nepali public schools struggling to read basic sentences—fueling mass flight to expensive private boarding schools. Propose reforms focusing on Early Childhood Education (ECED) and Grades 1–3.',
      introduction:
        'Children who fail to master reading and basic numeracy by Grade 3 fall permanently behind across every subsequent subject through SEE.',
      sections: [
        [
          '1. Root Causes of "Learning Poverty" in Early Grades',
          'Underpaid municipal ECED facilitators (*Bal Bikas*) lack play-based pedagogical training, Grade 1–3 classrooms suffer multi-grade crowding and Nepali-only instruction ignoring mother-tongue learners, and school supervision inspects attendance registers rather than reading fluency.',
        ],
        [
          '2. Investing Early in ECED & Mother-Tongue Foundational Mastery',
          'Upgrade ECED facilitators’ pay and accreditation, adopt structured *Mother-Tongue-Based Multilingual Education (MTB-MLE)* in Grades 1–3 across Maithili/Tharu/Tamang/Newar wards, deploy dedicated early-grade reading coaches, and publish municipal Grade 3 learning-outcome audits.',
        ],
      ],
      conclusion:
        'Professionalized ECED teachers, mother-tongue Grades 1–3 instruction, and reading-fluency audits rebuild trust in public schools.',
    },
    ne: {
      title: 'प्रारम्भिक बाल शिक्षा (ECED) गुणस्तर र आधारभूत साक्षरताबाट सार्वजनिक–निजी खाडल न्यूनीकरण',
      question:
        'सामुदायिक विद्यालयका कक्षा ३ का धेरै विद्यार्थीले सरल वाक्य पढ्न र आधारभूत हिसाब गर्न नसक्दा महँगो निजी विद्यालयतर्फ पलायन बढेको छ । बाल विकास केन्द्र र कक्षा १–३ सुदृढीकरणका ठोस उपाय लेख्नुहोस् ।',
      introduction:
        'कक्षा ३ सम्ममा पढाइ र आधारभूत गणितमा दक्षता हासिल नगरेका बालबालिका माथिल्ला कक्षामा सिकाइबाट पछि पर्दै अन्ततः विद्यालय छोड्न पुग्दछन् ।',
      sections: [
        [
          '१. प्रारम्भिक सिकाइ गरिबी (Learning Poverty) का कारण',
          'न्यून पारिश्रमिकमा काम गर्ने बाल विकास सहजकर्तामा तालिम अभाव, बहु–कक्षा भिड, मातृभाषी बालबालिकाका लागि सुरुमै एकल भाषाको दबाब र नतिजाभन्दा हाजिरी मात्र जाँच्ने निरीक्षण प्रणाली ।',
        ],
        [
          '२. आधारभूत सिकाइ र मातृभाषा सुधार प्याकेज',
          'बाल विकास शिक्षकको तलब र तालिम स्तरोन्नति गर्ने, कक्षा १–३ मा मातृभाषामा आधारित बहुभाषिक शिक्षण (MTB-MLE) र खेल–केन्द्रित पठन सामग्री लागू गर्ने तथा पालिकाले वार्षिक कक्षा ३ पठन–दक्षता परीक्षण प्रकाशित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रशिक्षित बाल विकास शिक्षक, मातृभाषा सहजता र कक्षा ३ सिकाइ मूल्याङ्कनले सामुदायिक विद्यालयको जग बलियो बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed underpaid ECED staff, mother-tongue barriers, and Grade 3 reading poverty.', 'बाल विकास पारिश्रमिक कमी, मातृभाषा अवरोध र कक्षा ३ सिकाइ समस्या पहिचान गरिएको ।'],
      ['Proposed ECED pay/training upgrades, MTB-MLE in Grades 1–3, and reading-fluency audits.', 'ECED स्तरोन्नति, बहुभाषिक शिक्षण र पठन परीक्षण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3054',
    subject: 'Occupational Safety & Labor Welfare',
    marks: 5,
    sourceTitle: 'Labor Act 2074 (Chapter 12 OSH) & Construction/Brick Kiln Risks',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing Occupational Safety & Health (OSH) in Construction, Hydropower Tunnels & Brick Kilns',
      question:
        'Each year, dozens of Nepalese workers die in preventable trench collapses, hydropower tunnel blasts, scaffold falls, and brick-kiln heat/dust hazards—rarely triggering prosecution or full compensation. How should Nepal enforce Chapter 12 OSH standards?',
      introduction:
        'Economic development built on preventable worker deaths and silicosis lungs violates constitutional labor dignity under Article 34.',
      sections: [
        [
          '1. Weak Enforcement of Labor Act Chapter 12',
          'Nepal maintains fewer than two dozen active Labor Inspectors nationwide—leaving municipal building contractors, road tunnels, and seasonal Terai brick kilns operating without helmets, harnesses, ventilation, or OSH committees.',
        ],
        [
          '2. Municipal Safety Inspections & Mandatory Project Insurance',
          'Empower municipal engineers during building/road site inspections to halt unsafe un-harnessed scaffolding immediately, make third-party worker accident + SSF enrollment a non-negotiable condition before releasing contractor progress bills, and enforce heavy tort compensation against negligent project owners.',
        ],
      ],
      conclusion:
        'Tying contractor bill payments to verified site safety gear and SSF accident coverage protects workers where tiny inspectorates cannot reach.',
    },
    ne: {
      title: 'निर्माण, जलविद्युत् सुरुङ र इँटाभट्टामा पेशागत सुरक्षा तथा स्वास्थ्य (OSH) कार्यान्वयन',
      question:
        'सडक खन्ने, भवन बनाउने, सुरुङ र इँटाभट्टामा सुरक्षित उपकरण अभावले वर्षेनी दर्जनौँ नेपाली श्रमिकको ज्यान जाने तर दोषीलाई कारबाही नहुने अवस्था छ । श्रम ऐन २०७४ परिच्छेद १२ अनुसार OSH कडाइ गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सस्तो निर्माण लागतका नाममा हेलमेट, हार्नेस र धुलो–नियन्त्रणबिनै श्रमिकलाई जोखिममा पारेर हुने विकास धारा ३४ को मर्यादित श्रमको हक विपरीत छ ।',
      sections: [
        [
          '१. श्रम ऐन परिच्छेद १२ कार्यान्वयनका कमजोरी',
          'देशभर अत्यन्त न्यून श्रम निरीक्षक रहनु, साना–ठुला ठेक्कामा सुरक्षा कमिटी र मास्क–हेल्मेट नहुनु तथा इँटाभट्टाका मौसमी श्रमिक बिमाबाहिर रहनु ।',
        ],
        [
          '२. ठेक्का भुक्तानी–आबद्ध सुरक्षा कडाइ र स्थानीय निरीक्षण',
          'पालिका इन्जिनियरलाई असुरक्षित निर्माण कार्य तत्काल रोक्ने अधिकार दिने, ठेकेदारको रनिङ बिल भुक्तानीअघि श्रमिकको सुरक्षा सामग्री र SSF दुर्घटना बिमा प्रमाण अनिवार्य गर्ने तथा लापरबाहीमा ठेकेदारमाथि कडा क्षतिपूर्ति असुल गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बिल भुक्तानीसँग श्रमिक सुरक्षा उपकरण र दुर्घटना बिमा जोड्दा सीमित श्रम निरीक्षकबिना नै कार्यस्थल सुरक्षित बन्दछन् ।',
    },
    rubric: [
      ['Noted tiny Labor Inspectorate capacity and omitted PPE/ventilation in tunnels/kilns.', 'श्रम निरीक्षक अभाव र निर्माण/सुरुङ/भट्टा सुरक्षा शून्यता औँल्याइएको ।'],
      ['Linked municipal site checks and contractor bill releases to verified PPE and SSF cover.', 'पालिका निरीक्षण र ठेक्का बिल भुक्तानीमा सुरक्षा–SSF बिमा अनिवार्य सुझाइएको ।'],
    ],
  }),
];
