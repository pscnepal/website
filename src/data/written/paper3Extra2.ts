import type { WrittenQuestion } from './types';

const ECON_SURVEY_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const SIXTEENTH_PLAN_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const NLSS_IV_PDF =
  'https://giwmscdnone.gov.np/media/app/public/36/posts/1719375782_27.pdf';
const NEPAL_BIMONTHLY_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Nepal%20Bimonthly_%20256_Final%20For%20Web_nutxxqx.pdf';

export const PAPER_3_EXTRA_2_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-338',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Cooperative Governance & Financial Stability',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Nepal’s Cooperative Crisis: Root Causes & Regulatory Reform Roadmap',
      question:
        'Savings-and-credit cooperatives in Nepal have experienced widespread liquidity defaults, eroding public trust in the constitutional third pillar. Diagnose the governance and regulatory failures behind the cooperative crisis and propose concrete institutional remedies to protect small depositors.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Over 31,000 cooperatives hold hundreds of billions in household savings, yet weak oversight after 2017 devolution turned many urban savings-and-credit cooperatives into unregulated shadow banks.',
      sections: [
        {
          heading: '1. Structural & Regulatory Failures',
          points: [
            'Regulatory fragmentation & capacity deficit: Supervision was devolved to 753 local and 7 provincial governments lacking forensic auditing skills, allowing connected lending, real-estate speculation, and fake annual general meetings.',
            'Deviation from cooperative principles: Member-owned mutuals drifted into profit-seeking non-member deposit collection with zero deposit insurance or single-obligor ceilings.',
          ],
        },
        {
          heading: '2. Institutional Reform & Depositor Protection',
          points: [
            'Dedicated National Cooperative Regulatory Authority: Enforce statutory prudential norms (CAR, liquidity ratios, single-borrower limits) for large savings cooperatives above Rs. 500 million alongside NRB technical inspection.',
            'Asset recovery & Credit Information Bureau (CIB): Link large cooperative borrowers to the CIB blacklist, fast-track collateral liquidation of problematic cooperatives to refund small savers under Rs. 500,000 first, and mandate cooperative deposit insurance.',
          ],
        },
      ],
      conclusion:
        'Restoring the cooperative sector requires strict prudential supervision, digital COPOMIS reporting, and uncompromising recovery from defaulting promoters.',
    },
    ne: {
      title: 'नेपालको सहकारी सङ्कट: मूल कारण र नियामक सुधारको मार्गचित्र',
      question:
        'बचत तथा ऋण सहकारी संस्थाहरूमा देखिएको तरलता अभाव र बचत अपचलनले अर्थतन्त्रको तेस्रो खम्बामाथि जनविश्वास घटाएको छ । सहकारी सङ्कटका नीतिगत तथा व्यवस्थापकीय कारणहरूको निदान गर्दै साना बचतकर्ताको सुरक्षाका लागि ठोस सुधारका उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'देशभरका ३१ हजारभन्दा बढी सहकारीमा सर्वसाधारणको खर्बौं बचत रहे पनि सङ्घीयतापछि नियमन कमजोर हुँदा कतिपय सहरी सहकारीहरू अनियन्त्रित छाया बैंकिङमा परिणत भए ।',
      sections: [
        {
          heading: '१. संरचनागत तथा नियामकीय कमजोरी',
          points: [
            'खण्डीकृत नियमन र क्षमता अभाव: ७५३ स्थानीय र ७ प्रदेश तहमा वित्तीय लेखापरीक्षण जनशक्ति नहुँदा सञ्चालकबाटै बिनाधितो कर्जा प्रवाह, घरजग्गामा सट्टेबाजी र कृत्रिम साधारणसभा मौलाए ।',
            'सहकारी मूल्य–मान्यताबाट विचलन: सदस्यकेन्द्रित स्वावलम्बनको सट्टा गैरसदस्य निक्षेप सङ्कलन, निक्षेप सुरक्षणको अभाव र कर्जा सीमा उल्लङ्घन देखियो ।',
          ],
        },
        {
          heading: '२. नियामक सुधार र बचतकर्ता सुरक्षाका उपाय',
          points: [
            'अधिकारसम्पन्न राष्ट्रिय सहकारी नियमन प्राधिकरण: ५० करोडभन्दा बढी कारोबार गर्ने बचत सहकारीमा पुँजी पर्याप्तता, तरलता र एकल ग्राहक सीमा अनिवार्य लागू गरी राष्ट्र बैङ्कको प्राविधिक निरीक्षण सुनिश्चित गर्ने ।',
            'सम्पत्ति व्यवस्थापन र कर्जा सूचना: समस्याग्रस्त सहकारीका सञ्चालकको सम्पत्ति लिलाम गरी साना बचतकर्ताको रकम फिर्ता गर्ने, ठूला ऋणीलाई कर्जा सूचना केन्द्रमा जोड्ने र निक्षेप सुरक्षण कोष स्थापना गर्ने ।',
          ],
        },
      ],
      conclusion:
        'कठोर विवेकशील नियमन, कोपोमिस (COPOMIS) डिजिटल प्रतिवेदन र दोषी सञ्चालकमाथिको कारबाहीले मात्र सहकारी क्षेत्रको विश्वास पुनःस्थापित गर्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Identified fragmented local supervision, connected/real-estate lending, and deviation from cooperative principles.',
        ne: 'खण्डीकृत नियमन, स्वार्थ बाझिने/घरजग्गा कर्जा र सहकारी सिद्धान्त विचलन पहिचान गरिएको ।',
      },
      {
        en: 'Proposed dedicated prudential regulator, CIB integration, priority refund of small savers, and deposit insurance.',
        ne: 'स्वायत्त नियामक प्राधिकरण, कर्जा सूचना आबद्धता, साना बचत फिर्ता र निक्षेप सुरक्षण प्रस्ताव गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-339',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Agricultural Supply Chains & Input Subsidies',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Fertilizer Subsidies, Cold-Chain Infrastructure & MSP Enforcement',
      question:
        'Despite heavy annual subsidies for chemical fertilizers and minimum support price (MSP) announcements, Nepali farmers still suffer planting-season shortages and post-harvest distress sales. Critically examine these agricultural bottlenecks and outline market-linked reforms.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Agricultural transformation is hindered not just by low yields, but by erratic input delivery and weak post-harvest storage that transfer profits to middlemen rather than producers.',
      sections: [
        {
          heading: '1. Bottlenecks in Inputs, Storage & MSP',
          points: [
            'Fertilizer procurement delays: Multi-month global tendering bottlenecks and black-market leakages leave farmers short during peak paddy/wheat sowing despite billions in subsidies.',
            'Post-harvest losses & ineffective MSP: Insufficient rural cold storages force perishable produce sales at throwaway prices, while late MSP procurement by Food Management & Trading Company misses smallholders.',
          ],
        },
        {
          heading: '2. Market-Linked Supply-Chain Reforms',
          points: [
            'Multi-year G2G buffer stocks & domestic production: Sign predictable multi-year G2G fertilizer contracts paired with digital farmer-card quota distribution and long-term green-ammonia/urea feasibility.',
            'Provincial cold-chains & warehouse-receipt finance: Build PPP cold storages along highway corridors, enforce pre-harvest MSP procurement through cooperatives, and introduce warehouse-receipt credit so farmers avoid distress selling.',
          ],
        },
      ],
      conclusion:
        'Synchronizing timely digital input delivery with cold-chain storage and timely MSP procurement turns subsistence farming into profitable commercial agriculture.',
    },
    ne: {
      title: 'रासायनिक मल अनुदान, शीतभण्डार र न्यूनतम समर्थन मूल्य (MSP) प्रभावकारिता',
      question:
        'रासायनिक मलमा ठूलो सरकारी अनुदान र न्यूनतम समर्थन मूल्य घोषणाका बाबजुद किसानले रोपाइँको समयमा मल नपाउने र बाली भित्र्याएपछि सस्तोमा बेच्नुपर्ने बाध्यता कायमै छ । यी कृषि अवरोधहरूको समीक्षा गर्दै बजारमैत्री सुधारका उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'नेपालको कृषि रूपान्तरण उत्पादन मात्र नभई समयमै सामग्री आपूर्ति र फसलपछिको भण्डारण शृङ्खलाको कमजोरीका कारण अवरुद्ध हुँदै आएको छ ।',
      sections: [
        {
          heading: '१. कृषि सामग्री, भण्डारण र समर्थन मूल्यका समस्या',
          points: [
            'मल आपूर्ति ढिलासुस्ती: लामो ठेक्का प्रक्रिया, अन्तर्राष्ट्रिय मूल्य उतारचढाव र कालोबजारीले मुख्य बाली सिजनमै मल अभाव सिर्जना गर्दछ ।',
            'फसलपछिको नोक्सानी र कमजोर MSP: शीतभण्डार अभावमा तरकारी तथा फलफूल कुहिने डरले किसानले बिचौलियालाई सस्तोमा बेच्नुपर्छ भने सरकारी खरिद ढिलो हुँदा साना किसानले MSP को लाभ पाउँदैनन् ।',
          ],
        },
        {
          heading: '२. आपूर्ति शृङ्खला सुधारका उपाय',
          points: [
            'दीर्घकालीन G2G बफर स्टक र किसान कार्ड: बहुवर्षीय जीटुजी सम्झौताबाट बफर स्टक राखी डिजिटल किसान परिचयपत्रमार्फत पारदर्शी मल वितरण गर्ने र स्वदेशमै हरित मल कारखानाको सम्भाव्यता अगाडि बढाउने ।',
            'शीतभण्डार र गोदाम रसिद कर्जा: राजमार्ग करिडोरमा पीपीपी मोडलमा शीतभण्डार निर्माण गरी सहकारीमार्फत अग्रिम MSP खरिद र भण्डारण रसिद धितो कर्जा प्रणाली लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'समयबद्ध डिजिटल मल वितरण, शीतभण्डार सञ्जाल र प्रभावकारी समर्थन मूल्य खरिदले किसानको आम्दानी र राष्ट्रिय खाद्य सुरक्षा दुवै सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed procurement delays in fertilizer subsidies, lack of cold storage, and weak MSP timing.',
        ne: 'मल खरिद ढिलासुस्ती, शीतभण्डार अभाव र समर्थन मूल्य कार्यान्वयनको कमजोरी विश्लेषण गरिएको ।',
      },
      {
        en: 'Recommended G2G buffer stocks, digital farmer IDs, PPP cold-chains, and warehouse-receipt credit.',
        ne: 'जीटुजी बफर स्टक, डिजिटल किसान कार्ड, पीपीपी शीतभण्डार र गोदाम रसिद कर्जा सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-340',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Entrepreneurship, Innovation & Startup Ecosystem',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Operationalizing Nepal’s Startup Policy 2080 & Venture Capital',
      question:
        'Analyze why collateral-dependent banking limits youth entrepreneurship in Nepal and explain how the National Startup Enterprise Policy 2080 and venture capital instruments can bridge the early-stage financing gap.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Traditional Nepalese banks rely heavily on land-and-building collateral, locking out asset-light young innovators in technology, agro-processing, and clean energy.',
      sections: [
        {
          heading: '1. The Early-Stage "Missing Middle" Finance Gap',
          points: [
            'Collateral barrier: Over 80% of bank credit requires fixed real-estate pledges, depriving first-generation founders of working or seed capital.',
            'Exit & regulatory friction: Complex company liquidation rules, limited angel tax incentives, and slow intellectual-property protection deter venture funds.',
          ],
        },
        {
          heading: '2. Policy Levers Under Startup Policy 2080',
          points: [
            'Project-based subsidized loans & incubation: Scale concessional 3% startup loans under the Industrial Enterprise Development Institute (IEDI) alongside university-linked incubators across all seven provinces.',
            'Private Equity & Venture Capital (PE/VC) mobilization: Operationalize SEBON-licensed Specialized Investment Funds (SIFs), allow institutional pension/CIT allocations into vetted VC funds, and simplify online business exit.',
          ],
        },
      ],
      conclusion:
        'Shifting credit appraisal from physical real estate to cash-flow viability and intellectual property unlocks youth-led job creation.',
    },
    ne: {
      title: 'राष्ट्रिय स्टार्टअप उद्यम नीति २०८० र भेन्चर क्यापिटल प्रवर्द्धन',
      question:
        'धितोमुखी बैङ्किङ प्रणालीले नेपालमा युवा उद्यमशीलतालाई कसरी खुम्च्याएको छ ? राष्ट्रिय स्टार्टअप उद्यम नीति २०८० र भेन्चर क्यापिटलले प्रारम्भिक पुँजी अभाव (Financing Gap) कसरी पूरा गर्न सक्दछन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'नेपालको बैङ्किङ कर्जा घरजग्गा धितोमा अत्यधिक निर्भर हुँदा नवीन सोच भएका युवा उद्यमीहरू पुँजी पहुँचबाट वञ्चित हुँदै आएका छन् ।',
      sections: [
        {
          heading: '१. प्रारम्भिक पुँजी अभावका कारण',
          points: [
            'भौतिक धितोको बाध्यता: प्रविधि र नवीन उद्यमसँग घरजग्गा धितो नहुँदा परियोजना र बौद्धिक सम्पत्तिमा आधारित कर्जा नपाइनु ।',
            'बहिर्गमन र कर जटिलता: कम्पनी खारेजी झन्झटिलो हुनु र एन्जल इन्भेस्टमेन्ट तथा बौद्धिक सम्पत्ति संरक्षण कमजोर रहनु ।',
          ],
        },
        {
          heading: '२. स्टार्टअप नीति २०८० र भेन्चर पुँजीका उपाय',
          points: [
            'परियोजना धितो र इन्क्युबेसन: औद्योगिक व्यवसाय विकास प्रतिष्ठानमार्फत सहुलियतपूर्ण ३% स्टार्टअप कर्जा र सातै प्रदेशमा विश्वविद्यालयआबद्ध इन्क्युबेसन केन्द्र विस्तार गर्ने ।',
            'PE/VC र विशिष्टीकृत लगानी कोष: धितोपत्र बोर्डअन्तर्गत विशिष्टीकृत लगानी कोषमा कोष/पेन्सन पुँजी परिचालन खुला गरी कर सहुलियत र सहज डिजिटल कम्पनी दर्ता–खारेजी लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'भौतिक धितोबाट परियोजना र नवप्रवर्तनमा आधारित वित्तीय प्रणालीतर्फको रूपान्तरणले मात्र स्वदेशी स्टार्टअप इकोसिस्टम फस्टाउँछ ।',
    },
    rubric: [
      {
        en: 'Explained real-estate collateral bias and early-stage equity/exit bottlenecks.',
        ne: 'घरजग्गा धितो निर्भरता र प्रारम्भिक पुँजी/बहिर्गमन जटिलता स्पष्ट पारिएको ।',
      },
      {
        en: 'Linked Startup Policy 2080 project loans, provincial incubators, and SEBON SIF/VC funds.',
        ne: 'स्टार्टअप नीति २०८०, परियोजना कर्जा, इन्क्युबेसन र विशिष्टीकृत लगानी कोष जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-341',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Climate Finance & Carbon Markets',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal Bimonthly Issue 256 (MoFA / Climate Diplomacy)',
    sourcePath: NEPAL_BIMONTHLY_PDF,
    en: {
      title: 'Article 6 Carbon Markets & Sovereign Green Finance for Nepal',
      question:
        'With 45%+ forest cover and immense clean hydropower potential, Nepal is well positioned to monetize climate mitigation. Analyze opportunities and integrity safeguards for Nepal under Article 6 of the Paris Agreement alongside sovereign green bond financing.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'As external concessional aid tightens post-2026, carbon trading under Paris Agreement Article 6 and green-bond issuances offer non-debt or low-cost financing for Nepal’s Net-Zero 2045 pledge.',
      sections: [
        {
          heading: '1. High-Potential Carbon & Green Finance Assets',
          points: [
            'Cross-border clean energy & e-mobility: Displacing fossil-fuel power in regional grids via hydro exports, electric cooking, and EV transit generates high-integrity Internationally Transferred Mitigation Outcomes (ITMOs).',
            'Forestry & sovereign green bonds: Scaling REDD+ emission reductions across community forests and issuing green/sustainability-linked sovereign bonds to fund resilient grids and watershed restoration.',
          ],
        },
        {
          heading: '2. Safeguards Against Greenwashing & Double Counting',
          points: [
            'National Carbon Registry & Corresponding Adjustments: Establish an authoritative digital carbon registry under MoFE to prevent double counting against Nepal’s own NDC targets.',
            'Equitable benefit-sharing: Guarantee transparent revenue sharing with Community Forest User Groups (CFUGs), indigenous peoples, and local governments alongside third-party MRV (Monitoring, Reporting, Verification).',
          ],
        },
      ],
      conclusion:
        'Rigorous MRV transparency and fair community benefit-sharing can convert Nepal’s ecological stewardship into sustained climate finance.',
    },
    ne: {
      title: 'पेरिस सम्झौताको धारा ६ अन्तर्गत कार्बन व्यापार र हरित वित्त परिचालन',
      question:
        '४५% भन्दा बढी वन क्षेत्र र स्वच्छ जलविद्युत् क्षमता रहेको नेपालले जलवायु न्यूनीकरणबाट वित्तीय लाभ लिन सक्दछ । पेरिस सम्झौताको धारा ६ बमोजिम कार्बन व्यापार तथा हरित बण्ड (Green Bonds) का अवसर र दोहोरो गणना रोक्ने सुरक्षात्मक मापदण्डहरूको विश्लेषण गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'सन् २०२६ पछि सहुलियतपूर्ण वैदेशिक सहायता घट्ने सन्दर्भमा पेरिस सम्झौताको धारा ६ र हरित वित्त नेपालको सन् २०४५ को शून्य–उत्सर्जन लक्ष्यका लागि महत्त्वपूर्ण स्रोत हुन् ।',
      sections: [
        {
          heading: '१. कार्बन व्यापार र हरित वित्तका सम्भावित क्षेत्र',
          points: [
            'स्वच्छ ऊर्जा र विद्युतीय यातायात: भारत/बङ्गलादेशमा जलविद्युत् निर्यात, विद्युतीय चुल्हो र ईभी प्रवर्द्धनबाट अन्तर्राष्ट्रिय स्तरको कार्बन क्रेडिट (ITMO) आर्जन गर्न सकिने ।',
            'सामुदायिक वन र हरित बण्ड: रेडप्लस (REDD+) कार्यक्रम विस्तार तथा जलवायुअनुकूल पूर्वाधारका लागि सार्वभौम हरित बण्ड जारी गर्ने अवसर ।',
          ],
        },
        {
          heading: '२. विश्वसनीयता र दोहोरो गणना रोक्ने सुरक्षात्मक उपाय',
          points: [
            'राष्ट्रिय कार्बन रजिस्ट्री र समायोजन: वन तथा वातावरण मन्त्रालयअन्तर्गत डिजिटल रजिस्ट्री स्थापना गरी नेपालको NDC लक्ष्यसँग दोहोरो गणना नहुने (Corresponding Adjustment) सुनिश्चित गर्ने ।',
            'पारदर्शी MRV र स्थानीय लाभ बाँडफाँट: स्वतन्त्र मापन–प्रमाणीकरण (MRV) लागू गर्दै कार्बन आम्दानीको न्यायोचित हिस्सा सामुदायिक वन उपभोक्ता समूह, आदिवासी जनजाति र स्थानीय तहमा पुऱ्याउने ।',
          ],
        },
      ],
      conclusion:
        'विश्वसनीय प्रमाणीकरण प्रणाली र स्थानीय समुदायको अधिकार सुनिश्चित गर्न सके कार्बन व्यापार नेपालका लागि दिगो हरित आम्दानीको स्रोत बन्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Covered Article 6 ITMOs (hydro exports, clean cooking, REDD+) and sovereign green bonds.',
        ne: 'धारा ६ का क्षेत्र (जलविद्युत् निर्यात, स्वच्छ चुल्हो, रेडप्लस) र हरित बण्ड समेटिएको ।',
      },
      {
        en: 'Detailed National Carbon Registry, double-counting safeguards, MRV, and CFUG benefit-sharing.',
        ne: 'राष्ट्रिय रजिस्ट्री, दोहोरो गणना नियन्त्रण, MRV र सामुदायिक लाभ बाँडफाँट उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-342',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Digital Inclusion & Regional Connectivity',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Bridging the Rural–Urban & Gender Digital Divide in Nepal',
      question:
        'As e-governance, digital banking, and ed-tech expand rapidly in urban centers, remote provinces like Karnali and Sudurpaschim face deepening exclusion. Identify key dimensions of Nepal’s digital divide and propose targeted inclusion measures.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Connectivity is no longer a luxury; uneven broadband affordability, electricity reliability, and digital literacy risk turning digital transformation into a driver of spatial and gender inequality.',
      sections: [
        {
          heading: '1. Multi-Dimensional Digital Divide',
          points: [
            'Spatial & affordability gap: High mountainous fiber/tower backhaul costs leave Karnali and Madhesh rural pockets with weak 4G speeds and unaffordable smartphone/data costs for poor households.',
            'Gender & language literacy gap: Women, senior citizens, and non-Nepali/English speakers struggle with app navigation and remain exposed to online financial scams.',
          ],
        },
        {
          heading: '2. Targeted Bridging Measures',
          points: [
            'Rural Telecommunications Development Fund (RTDF) deployment: Prioritize last-mile optical fiber and solar-powered BTS towers in underserved municipalities using RTDF subsidies.',
            'Ward-level digital facilitation & local language UI: Equip community libraries/schools with free Wi-Fi, deliver Nepali and provincial-language interfaces on Nagarik App, and run women-focused cyber-hygiene literacy.',
          ],
        },
      ],
      conclusion:
        'Pairing RTDF infrastructure equity with vernacular digital literacy ensures no citizen is left offline by geography, income, or gender.',
    },
    ne: {
      title: 'नेपालमा ग्रामीण–सहरी तथा लैङ्गिक डिजिटल विभाजन न्यूनीकरण',
      question:
        'सहरी क्षेत्रमा ई–गभर्नेन्स र डिजिटल बैंकिङ तीव्र विस्तार हुँदा कर्णाली तथा सुदूरपश्चिमजस्ता दुर्गम क्षेत्र पछाडि पर्ने जोखिम बढेको छ । डिजिटल विभाजन (Digital Divide) का आयामहरू पहिचान गर्दै समावेशी पहुँचका उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'इन्टरनेट र प्रविधिको असमान पहुँच, महँगो डेटा र डिजिटल साक्षरताको कमीले भूगोल, आय र लैङ्गिक असमानता अझ फराकिलो बनाउने जोखिम छ ।',
      sections: [
        {
          heading: '१. डिजिटल विभाजनका प्रमुख आयाम',
          points: [
            'भौगोलिक र आर्थिक असमानता: दुर्गम पहाडी–हिमाली क्षेत्रमा अप्टिकल फाइबर र बिजुली कमजोर हुँदा गुणस्तरीय ४जी र सस्तो स्मार्टफोन/डेटामा गरिब परिवारको पहुँच नपुग्नु ।',
            'लैङ्गिक तथा भाषिक अवरोध: महिला, ज्येष्ठ नागरिक र स्थानीय भाषाभाषीलाई अङ्ग्रेजीकेन्द्रित एप चलाउन कठिन हुनु र अनलाइन ठगीको जोखिम बढ्नु ।',
          ],
        },
        {
          heading: '२. डिजिटल समावेशीकरणका उपाय',
          points: [
            'RTDF को प्रभावकारी उपयोग: ग्रामीण दूरसञ्चार विकास कोषमार्फत दुर्गम पालिकामा अप्टिकल फाइबर, सौर्य–ऊर्जा बीटीएस टावर र सामुदायिक विद्यालय/वडामा निःशुल्क वाइफाइ विस्तार गर्ने ।',
            'स्थानीय भाषा र साक्षरता अभियान: नागरिक एपलगायत सरकारी सेवालाई नेपाली र प्रादेशिक भाषामा उपलब्ध गराई महिला तथा ग्रामीण नागरिककेन्द्रित डिजिटल र साइबर सुरक्षा साक्षरता चलाउने ।',
          ],
        },
      ],
      conclusion:
        'कोषको न्यायपूर्ण लगानी र भाषिक–लैङ्गिक साक्षरता अभियानले मात्र डिजिटल नेपालको लाभ सबै नागरिकसम्म पुऱ्याउन सक्दछ ।',
    },
    rubric: [
      {
        en: 'Covered geographic, affordability, gender, and vernacular literacy dimensions of the digital divide.',
        ne: 'भौगोलिक, आर्थिक, लैङ्गिक र भाषिक डिजिटल विभाजनका आयाम समेटिएको ।',
      },
      {
        en: 'Proposed RTDF last-mile broadband, multilingual citizen apps, and women-focused digital literacy.',
        ne: 'RTDF को सदुपयोग, बहुभाषिक सरकारी एप र लक्षित डिजिटल साक्षरता सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-343',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Demographic Transition & Silver Economy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'National Living Standards Survey IV (NLSS-IV / NSO)',
    sourcePath: NLSS_IV_PDF,
    en: {
      title: 'Rapid Population Aging & Geriatric Care Readiness in Nepal',
      question:
        'Census 2078 and NLSS-IV indicate rapid growth in Nepal’s 60+ population alongside nuclear families and youth out-migration. Analyze the socio-economic implications of population aging and outline a sustainable geriatric care and "Silver Economy" framework.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Nepal’s 60+ share crossed 10.2% in Census 2078 and is projected to double rapidly—creating an "aging before getting rich" challenge as traditional joint-family caregiving erodes.',
      sections: [
        {
          heading: '1. Socio-Economic Implications of Aging',
          points: [
            'Fiscal & healthcare strain: Universal non-contributory Old Age Allowance already consumes substantial budget, while rising NCDs (hypertension, diabetes, dementia) demand costly chronic care.',
            'Empty-nest rural isolation: Youth emigration leaves elderly parents alone in hill villages managing farms without social or physical support.',
          ],
        },
        {
          heading: '2. Sustainable Geriatric & Silver Economy Policy',
          points: [
            'Tiered social protection & health wards: Integrate geriatric clinics into municipal primary hospitals alongside contributory pension expansion to ensure long-term fiscal sustainability.',
            'Day-care centers & active aging: Establish community day-care homes (Jyeshtha Nagarik Milan Kendra) under LGOA 2074 and engage healthy retirees as mentors, school volunteers, and local advisors.',
          ],
        },
      ],
      conclusion:
        'Combining contributory pensions, municipal geriatric health, and dignified active-aging spaces prevents old-age poverty and isolation.',
    },
    ne: {
      title: 'तीव्र बुढ्यौली जनसङ्ख्या (Aging) र ज्येष्ठ नागरिक हेरचाह रणनीति',
      question:
        'जनगणना २०७८ र जीवनस्तर सर्वेक्षणले एकल परिवार तथा युवा पलायनसँगै ६० वर्षमाथिको जनसङ्ख्या तीव्र बढेको देखाएको छ । जनसङ्ख्या बुढ्यौलीका सामाजिक–आर्थिक प्रभावहरू विश्लेषण गर्दै दिगो ज्येष्ठ नागरिक स्याहार र "सिल्भर इकोनोमी" को खाका प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'जनगणना २०७८ मा १०.२% नाघेको ज्येष्ठ नागरिक जनसङ्ख्या तीव्र बढिरहँदा परम्परागत संयुक्त परिवार टुट्नाले नेपाल "धनी हुनुअघि नै बुढो हुने" जोखिममा छ ।',
      sections: [
        {
          heading: '१. बुढ्यौली जनसङ्ख्याका सामाजिक–आर्थिक प्रभाव',
          points: [
            'वित्तीय र स्वास्थ्य चाप: गैरयोगदानमूलक वृद्धभत्ताले बजेटको ठूलो हिस्सा ओगट्दै जाँदा नसर्ने दीर्घरोगको उपचार खर्च बढ्दो छ ।',
            'ग्रामीण एक्लोपन: युवा विदेशिँदा पहाडी गाउँमा वृद्धवृद्धा मात्र बाँकी रही शारीरिक हेरचाह र कृषि श्रम सङ्कट गहिरिएको छ ।',
          ],
        },
        {
          heading: '२. दिगो ज्येष्ठ नागरिक सेवा र सिल्भर इकोनोमी',
          points: [
            'योगदानमूलक पेन्सन र ज्येष्ठ नागरिक वार्ड: दीर्घकालीन वित्तीय दिगोपनका लागि योगदानमा आधारित सामाजिक सुरक्षा विस्तार गरी पालिका अस्पतालमा जेरियाट्रिक वार्ड स्थापना गर्ने ।',
            'दिवा सेवा केन्द्र र सक्रिय जीवन: स्थानीय तहमार्फत ज्येष्ठ नागरिक मिलन केन्द्र सञ्चालन गरी स्वस्थ अवकाशप्राप्त नागरिकको अनुभव स्थानीय योजना, शिक्षा र परामर्शमा उपयोग गर्ने ।',
          ],
        },
      ],
      conclusion:
        'योगदानमूलक सुरक्षा, सामुदायिक स्वास्थ्य सेवा र सक्रिय ज्येष्ठ नागरिक संलग्नताले वृद्धावस्थालाई सम्मानित र सुरक्षित बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Highlighted fiscal pension burden, NCD healthcare pressure, and rural elderly isolation.',
        ne: 'भत्ताको वित्तीय भार, दीर्घरोग स्वास्थ्य चाप र ग्रामीण एक्लोपन उल्लेख गरिएको ।',
      },
      {
        en: 'Recommended contributory pensions, municipal geriatric clinics, day-care centers, and active aging.',
        ne: 'योगदानमूलक पेन्सन, जेरियाट्रिक सेवा, दिवा केन्द्र र अनुभव उपयोग सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-344',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Inflation, Supply Cartels & Market Governance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Curbing Food Inflation, Hoarding & Supply-Chain Syndicates',
      question:
        'Seasonal spikes in vegetable, grain, and edible-oil prices disproportionately hurt Nepal’s urban and rural poor. Analyze the structural and cartel drivers of price volatility and outline effective federal–local market governance.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Because poor Nepalese households spend nearly half their income on food, supply-chain inefficiencies and artificial hoarding immediately translate into nutritional and welfare distress.',
      sections: [
        {
          heading: '1. Drivers of Price Volatility & Market Distortion',
          points: [
            'Intermediary syndicates & opaque pricing: Multi-layered wholesale brokers capture large farm-to-retail spreads while hoarding during festivals or border disruptions.',
            'Import reliance & weak inspection: Heavy dependence on imported edible oil, pulses, and onions transmits external shocks, while seasonal token raids lack sustained price tracking.',
          ],
        },
        {
          heading: '2. Multi-Tier Market Monitoring & Buffer Reforms',
          points: [
            'Competition Promotion & Market Protection Act enforcement: Deploy permanent joint federal–municipal price intelligence, mandatory digital billing, and strict penalties for artificial shortages.',
            'Direct farmer-to-consumer markets & buffers: Expand municipal haat-bazaars, cooperative collection centers, and strategic food buffers via Food Management & Trading Company.',
          ],
        },
      ],
      conclusion:
        'Breaking cartel margins through direct farmer-market linkages and continuous digital price monitoring protects both farmers and consumers.',
    },
    ne: {
      title: 'खाद्य मुद्रास्फीति, कृत्रिम अभाव र बजार सिन्डिकेट नियन्त्रण',
      question:
        'तरकारी, खाद्यान्न र खानेतेलमा देखिने मौसमी मूल्यवृद्धिले न्यून आय भएका नागरिकलाई सबैभन्दा बढी मार पार्दछ । बजार मूल्य अस्थिरताका संरचनागत र सिन्डिकेटजन्य कारणहरू विश्लेषण गर्दै सङ्घ–स्थानीय तहको प्रभावकारी बजार नियमनका उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'गरिब परिवारको आम्दानीको करिब आधा हिस्सा खाद्यान्नमा खर्च हुने हुँदा कृत्रिम अभाव र बिचौलियाको तहगत मुनाफाले सोझै जनजीविकामा प्रहार गर्दछ ।',
      sections: [
        {
          heading: '१. मूल्य अस्थिरता र बजार विकृतिका कारण',
          points: [
            'तहगत बिचौलिया र कालोबजारी: किसान र उपभोक्ताबीचको बहु–तह मध्यस्थकर्ताले ठूलो मूल्य अन्तर लिने तथा चाडपर्वमा कृत्रिम अभाव सिर्जना गर्ने प्रवृत्ति ।',
            'आयात निर्भरता र औपचारिक अनुगमन: आधारभूत खाद्यवस्तुमा आयात निर्भरता र चाडपर्वमा मात्र सीमित अनुगमनले स्थायी मूल्य नियन्त्रण हुन नसक्नु ।',
          ],
        },
        {
          heading: '२. तीन तहको बजार अनुगमन र आपूर्ति सुधार',
          points: [
            'निरन्तर डिजिटल अनुगमन र कडा कारबाही: प्रतिस्पर्धा प्रवर्द्धन तथा बजार संरक्षण ऐनबमोजिम सङ्घ र स्थानीय तहले संयुक्त रूपमा डिजिटल बिलिङ, खरिद–बिक्री मूल्य सूची र भण्डारण अभिलेख जाँच गर्ने ।',
            'प्रत्यक्ष किसान बजार र बफर स्टक: पालिकास्तरमा हाटबजार, कृषि सहकारी सङ्कलन केन्द्र र खाद्य व्यवस्था तथा व्यापार कम्पनीमार्फत रणनीतिक खाद्यान्न मौज्दात विस्तार गर्ने ।',
          ],
        },
      ],
      conclusion:
        'प्रत्यक्ष किसान–उपभोक्ता बजार सञ्जाल र निरन्तर डिजिटल अनुगमनले मात्र कालोबजारी अन्त्य गरी मूल्य स्थिरता कायम गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified multi-tier broker syndicates, import vulnerability, and episodic inspection flaws.',
        ne: 'बिचौलिया सिन्डिकेट, आयात निर्भरता र मौसमी अनुगमनको कमजोरी पहिचान गरिएको ।',
      },
      {
        en: 'Proposed digital billing/price tracking, federal-municipal raids, haat-bazaars, and strategic buffers.',
        ne: 'डिजिटल बिलिङ अनुगमन, संयुक्त कारबाही, हाटबजार र रणनीतिक खाद्य मौज्दात सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-345',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Natural Resource Governance & EIA Balance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Sustainable Riverbed Mining, Crusher Regulation & EIA Integrity',
      question:
        'Unregulated extraction of sand, gravel, and boulders (riverbed mining) has damaged bridges, irrigation intakes, and Chure ecosystems, yet construction projects face aggregate shortages. Analyze how Nepal can balance infrastructure demand with environmental protection.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Construction aggregates are vital for roads and hydropower, but politicized crusher industries and copy-paste Environmental Impact Assessments (EIAs) have turned river extraction into an ecological hazard.',
      sections: [
        {
          heading: '1. Ecological & Governance Failures in Extraction',
          points: [
            'Excess excavation & infrastructure risk: Deep mechanical dredging beyond replenished river sediment lowers water tables, exposes bridge piers to scour, and worsens Chure flash floods.',
            'Weak EIA/IEE enforcement: Jurisdictional overlap between local municipalities and District Coordination Committees (DCCs), combined with fake IEE/EIA reports, enables illegal night mining.',
          ],
        },
        {
          heading: '2. Scientific & Transparent Resource Governance',
          points: [
            'Designated Mining Zones & Hard-Rock Quarrying: Shift extraction away from fragile Chure riverbeds toward scientifically zoned hard-rock mountain quarries with geo-fenced haulage tracking.',
            'Independent EIA verification & local revenue balance: Enforce real-time weighbridge/CCTV monitoring, publish EIA compliance audits online, and link municipal royalty sharing strictly to river-training and watershed restoration.',
          ],
        },
      ],
      conclusion:
        'Replacing ad-hoc riverbed dredging with zoned hard-rock quarrying and tamper-proof digital EIA monitoring reconciles construction growth with ecological safety.',
    },
    ne: {
      title: 'दिगो नदीजन्य पदार्थ उत्खनन, क्रसर नियमन र वातावरणीय मूल्याङ्कन सन्तुलन',
      question:
        'अव्यवस्थित ढुङ्गा, गिट्टी, बालुवा उत्खननले पुल, सिँचाइ मुहान र चुरे क्षेत्र जोखिममा पारेको छ भने अर्कोतर्फ विकास आयोजनामा निर्माण सामग्री अभाव देखिन्छ । पूर्वाधार आवश्यकता र वातावरणीय संरक्षणबीच सन्तुलन कायम गर्ने नीतिगत उपायहरू विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'विकास निर्माणका लागि ढुङ्गा–बालुवा अनिवार्य भए पनि मापदण्डविपरीत क्रसर सञ्चालन र औपचारिक IEE/EIA प्रतिवेदनले नदी तथा चुरे प्रणालीमा गम्भीर सङ्कट ल्याएको छ ।',
      sections: [
        {
          heading: '१. उत्खननसम्बन्धी वातावरणीय तथा सुशासन समस्या',
          points: [
            'अत्यधिक दोहन र पूर्वाधार क्षति: नदीको पुनर्भरण क्षमताभन्दा गहिरो मेसिन उत्खननले भूमिगत जलसतह घट्ने, पुलको जग खियाउने र बाढी–कटान बढाउने गरेको छ ।',
            'कमजोर IEE/EIA कार्यान्वयन: स्थानीय तह र जिल्ला समन्वय समितिको अनुगमन कमजोरी तथा नक्कली वातावरणीय प्रतिवेदनका कारण अवैध रात्रिकालीन उत्खनन बढेको छ ।',
          ],
        },
        {
          heading: '२. वैज्ञानिक उत्खनन र पारदर्शी नियमनका उपाय',
          points: [
            'खानी क्षेत्र वर्गीकरण र पहरेदार पहाडी खानी: संवेदनशील चुरे र नदी किनारको सट्टा वैज्ञानिक अध्ययनका आधारमा पहिचान गरिएका पहाडी चट्टान खानी (Hard-Rock Quarries) बाट उत्खनन प्रवर्द्धन गर्ने ।',
            'डिजिटल अनुगमन र जलाधार पुनर्स्थापना: धर्मकाँटा, जीपीएस र सीसीटीभी जडान गरी स्वतन्त्र वातावरणीय लेखापरीक्षण सार्वजनिक गर्ने तथा रोयल्टीको निश्चित हिस्सा तटबन्ध र चुरे संरक्षणमा खर्च गर्ने ।',
          ],
        },
      ],
      conclusion:
        'वैज्ञानिक खानी क्षेत्र पहिचान र प्रविधिमा आधारित पारदर्शी अनुगमनले मात्र पूर्वाधार निर्माण र पर्यावरण संरक्षण सँगसँगै अघि बढाउन सक्दछ ।',
    },
    rubric: [
      {
        en: 'Explained river-scour/Chure risks, bridge damage, copy-paste EIAs, and enforcement gaps.',
        ne: 'नदी कटान/चुरे जोखिम, पुल क्षति र कमजोर IEE/EIA कार्यान्वयन विश्लेषण गरिएको ।',
      },
      {
        en: 'Recommended zoned hard-rock quarries, CCTV/GPS tracking, and mandatory watershed restoration.',
        ne: 'वैज्ञानिक पहाडी खानी, डिजिटल अनुगमन र जलाधार पुनर्स्थापनामा रोयल्टी खर्च प्रस्ताव गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-346',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Cultural Heritage & Disaster Reconstruction',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Parichaya: Culture & Heritage',
    sourcePath: '/materials/nepal-parichaya-culture-heritage.pdf',
    en: {
      title: 'Lessons From Post-2015 Heritage Reconstruction & Cultural Conservation',
      question:
        'Evaluate key lessons learned from Nepal’s post-2015 earthquake heritage reconstruction—comparing traditional craftsmanship versus modern materials—and explain how living heritage can anchor sustainable cultural tourism.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'The 2015 Gorkha Earthquake damaged over 920 monuments across Kathmandu Valley and hill districts, testing Nepal’s balance between rapid reconstruction and authentic archaeological preservation.',
      sections: [
        {
          heading: '1. Key Lessons From Heritage Reconstruction',
          points: [
            'Owner-driven & Guthi/community stewardship: Monuments rebuilt by local user committees and Guthi artisans (such as Kasthamandap and Rani Pokhari) achieved higher authenticity and public ownership than lowest-bid contractor models.',
            'Traditional materials with discreet seismic retrofitting: Combining lime-surkhi mortar, mud plaster, and sal timber joinery with discreet structural strengthening preserved UNESCO Outstanding Universal Value.',
          ],
        },
        {
          heading: '2. Linking Living Heritage to Cultural Tourism',
          points: [
            'Heritage walks, artisan apprenticeships & digital archives: Institutionalize stipend-supported traditional wood/stone-carving apprenticeships, curate evening heritage trails, and maintain 3D LiDAR monument blueprints for future disasters.',
          ],
        },
      ],
      conclusion:
        'Treating communities and traditional artisans as primary custodians transforms heritage conservation into both cultural pride and high-value tourism.',
    },
    ne: {
      title: '२०७२ भूकम्पपछिको सम्पदा पुनर्निर्माणका पाठ र जीवन्त सांस्कृतिक पर्यटन',
      question:
        '२०७२ को भूकम्पपछिको सांस्कृतिक सम्पदा पुनर्निर्माणमा परम्परागत कालिगडी र आधुनिक प्रविधिको प्रयोगबाट सिकिएका मुख्य पाठहरूको मूल्याङ्कन गर्दै जीवन्त सम्पदालाई दिगो पर्यटनसँग जोड्ने उपाय उल्लेख गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        '२०७२ को भूकम्पले क्षति पुऱ्याएका ९२० भन्दा बढी सम्पदाको पुनर्निर्माणले न्यूनतम बोलपत्र प्रणालीभन्दा मौलिकता र सामुदायिक स्वामित्व कति महत्त्वपूर्ण हुन्छ भन्ने प्रमाणित गरेको छ ।',
      sections: [
        {
          heading: '१. सम्पदा पुनर्निर्माणबाट सिकिएका मुख्य पाठ',
          points: [
            'उपभोक्ता समिति र गुठी सहभागिता: काष्ठमण्डप र रानीपोखरीजस्ता सम्पदामा स्थानीय समुदाय र परम्परागत कालिगडको संलग्नताले ठेक्का प्रथाभन्दा उच्च मौलिकता र अपनत्व दियो ।',
            'मौलिक सामग्री र भूकम्प प्रतिरोधी प्रविधि: चुना–सुर्की, माटो र काठका जोर्नीजस्ता परम्परागत प्रविधिमा अदृश्य भूकम्पीय सबलीकरण जोड्दा युनेस्को मापदण्ड सुरक्षित रह्यो ।',
          ],
        },
        {
          heading: '२. जीवन्त सम्पदा र सांस्कृतिक पर्यटन प्रवर्द्धन',
          points: [
            'कालिगडी हस्तान्तरण र डिजिटल अभिलेख: युवा पुस्तामा काष्ठ–प्रस्तर कला हस्तान्तरणका लागि छात्रवृत्ति, रात्रिकालीन सम्पदा पदमार्ग र भविष्यको विपद्‌का लागि ३डी डिजिटल नक्साङ्कन सुरक्षित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'स्थानीय समुदाय र परम्परागत कालिगडलाई केन्द्रमा राख्ने संरक्षण नीतिले सांस्कृतिक पहिचान र उच्च मूल्यको पर्यटन दुवै सुदृढ बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Contrasted community/Guthi authenticity with lowest-bid contracting and noted lime-surkhi seismic retrofitting.',
        ne: 'समुदाय/गुठी मोडल र ठेक्का प्रणालीको तुलना तथा चुना–सुर्की/भूकम्पीय सबलीकरण उल्लेख गरिएको ।',
      },
      {
        en: 'Connected artisan apprenticeships, 3D digital monument archives, and heritage trails to tourism.',
        ne: 'कालिगडी हस्तान्तरण, डिजिटल अभिलेख र सम्पदा पर्यटन मार्ग जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-347',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Youth Policy & Sports Economy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Building Nepal’s Sports Economy & High-Altitude Sports Tourism',
      question:
        'Recent international breakthroughs in Nepali cricket, women’s football, and mountain running have inspired youths nationwide. Analyze how Nepal can transition sports from ad-hoc amateur participation to an institutionalized sports economy and high-altitude tourism hub.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'With over 40% youth population and unmatched Himalayan terrain, sports can simultaneously advance public health, national unity, and global tourism branding.',
      sections: [
        {
          heading: '1. Structural Gaps in Nepali Sports',
          points: [
            'Politicized associations & weak grassroots: Factionalism inside sports bodies, delayed player allowances, and lack of school-level sports calendars hinder athlete pipelines.',
            'Infrastructure deficit: Shortage of floodlit stadiums, sports-science rehabilitation centers, and municipal playgrounds outside Kathmandu Valley.',
          ],
        },
        {
          heading: '2. Institutionalizing the Sports Economy',
          points: [
            'Professional leagues & corporate CSR: Enforce transparent federation elections under the National Sports Development Act 2077, expand franchise leagues (cricket/football/volleyball), and grant tax incentives for private academy sponsorship.',
            'High-altitude training & adventure tourism: Market Pokhara, Mustang, Solukhumbu, and Jumla as global high-altitude endurance training and marathon hubs.',
          ],
        },
      ],
      conclusion:
        'Merit-based federation governance, school sports pipelines, and high-altitude sports tourism can transform athletic passion into economic growth.',
    },
    ne: {
      title: 'नेपालको खेलकुद अर्थतन्त्र विकास र उच्च–पहाडी खेल पर्यटन',
      question:
        'क्रिकेट, महिला फुटबल र पर्वतीय दौडमा नेपाली खेलाडीहरूको अन्तर्राष्ट्रिय सफलताले युवामा उत्साह थपेको छ । खेलकुदलाई सौखबाट व्यावसायिक खेल अर्थतन्त्र र उच्च–पहाडी प्रशिक्षण गन्तव्यमा रूपान्तरण गर्ने आधारहरू विश्लेषण गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'युवा बाहुल्य जनसङ्ख्या र अनुपम हिमाली भूगोल भएको नेपालमा खेलकुद राष्ट्रिय एकता, स्वास्थ्य र पर्यटन प्रवर्द्धनको सशक्त माध्यम बन्न सक्दछ ।',
      sections: [
        {
          heading: '१. नेपाली खेलकुदका संरचनागत कमजोरी',
          points: [
            'खेल सङ्घमा राजनीतीकरण र कमजोर आधारस्तम्भ: सङ्घहरूमा विवाद, खेलाडीको पारिश्रमिक ढिलासुस्ती र विद्यालयस्तरीय नियमित खेल पात्रोको अभाव ।',
            'पूर्वाधार र खेल–विज्ञान अभाव: काठमाडौँ बाहिर अन्तर्राष्ट्रिय स्तरका रङ्गशाला, स्पोर्ट्स मेडिसिन र प्रशिक्षण एकेडेमीको कमी ।',
          ],
        },
        {
          heading: '२. खेलकुद अर्थतन्त्र र खेल पर्यटन प्रवर्द्धन',
          points: [
            'व्यावसायिक लिग र निजी लगानी: खेलकुद विकास ऐन २०७७ अनुसार सङ्घमा सुशासन कायम गरी फ्रेन्चाइज लिग विस्तार र कर्पोरेट प्रायोजनमा कर सहुलियत दिने ।',
            'उच्च–पहाडी खेल पर्यटन: जुम्ला, मुस्ताङ, सोलुखुम्बु र पोखरालाई विश्वस्तरीय हाई–अल्टिच्युड तालिम तथा अल्ट्रा–म्याराथन गन्तव्यका रूपमा ब्रान्डिङ गर्ने ।',
          ],
        },
      ],
      conclusion:
        'खेल सङ्घमा व्यावसायिक सुशासन, विद्यालय खेलकुद र उच्च–पहाडी प्रशिक्षण पूर्वाधारले खेलकुदलाई आर्थिक समृद्धिसँग जोड्दछ ।',
    },
    rubric: [
      {
        en: 'Identified federation politicization, athlete welfare gaps, and outside-valley stadium deficits.',
        ne: 'खेल सङ्घको राजनीतीकरण, खेलाडी सेवा सुविधा र पूर्वाधार अभाव पहिचान गरिएको ।',
      },
      {
        en: 'Proposed transparent league/CSR ecosystems and high-altitude training hubs (Jumla/Mustang/Pokhara).',
        ne: 'व्यावसायिक लिग, निजी कर सहुलियत र उच्च–पहाडी खेल पर्यटन हब प्रस्ताव गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-348',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Regional Cooperation & Geopolitics',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal Bimonthly Issue 256 (MoFA Regional Diplomacy)',
    sourcePath: NEPAL_BIMONTHLY_PDF,
    en: {
      title: 'SAARC Stagnation, BIMSTEC Revitalization & BBIN Sub-Regional Connectivity',
      question:
        'As SAARC summits remain stalled due to bilateral tensions, BIMSTEC and the BBIN (Bangladesh–Bhutan–India–Nepal) sub-regional framework have gained prominence. Critically evaluate Nepal’s stakes across SAARC, BIMSTEC, and BBIN to advance trade, energy, and transit.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'As SAARC’s host and Secretariat seat in Kathmandu, Nepal faces the delicate diplomatic challenge of keeping SAARC principles alive while pursuing pragmatic economic integration through BIMSTEC and BBIN.',
      sections: [
        {
          heading: '1. Comparative Reality of SAARC, BIMSTEC & BBIN',
          points: [
            'SAARC paralysis vs BIMSTEC charter: Indo-Pak stalemate has frozen SAARC summits since 2014, whereas the 2024 BIMSTEC Charter connects South Asia with Southeast Asia (Myanmar, Thailand) across Bay of Bengal energy, blue-economy, and transport corridors.',
            'BBIN Motor Vehicles Agreement (MVA): Even with Bhutan’s temporary opt-out, Bangladesh–India–Nepal seamless cargo and bus transit protocols can slash logistics costs to Chattogram and Mongla seaports.',
          ],
        },
        {
          heading: '2. Nepal’s Strategic Roadmap for Sub-Regional Gains',
          points: [
            'Prioritize BBIN energy & seamless customs: Operationalize trilateral power transmission (building on Nepal–India–Bangladesh 40 MW trade) and digitalize Integrated Check Posts (ICPs) for zero-transshipment BBIN truck movement.',
            'Bridge Himalayan & Bay of Bengal value chains: Leverage BIMSTEC Free Trade negotiations and Nepal’s SAARC chair stewardship to champion mountain-climate resilience and regional food/disaster banks without taking bilateral sides.',
          ],
        },
      ],
      conclusion:
        'Pragmatic sub-regional delivery through BBIN and BIMSTEC—without abandoning SAARC multilateralism—serves Nepal’s core landlocked connectivity interests.',
    },
    ne: {
      title: 'सार्कको निष्क्रियता, बिम्स्टेक र बीबीआईएन (BBIN) उप–क्षेत्रीय आबद्धता',
      question:
        'सदस्य राष्ट्रबीचको तनावले सार्क शिखर सम्मेलन अवरुद्ध हुँदा बिम्स्टेक र बीबीआईएन (बङ्गलादेश–भुटान–भारत–नेपाल) उप–क्षेत्रीय मञ्चहरू सक्रिय बन्दै गएका छन् । व्यापार, ऊर्जा र पारवहन लाभ लिन नेपालले सार्क, बिम्स्टेक र बीबीआईएनबीच कस्तो कूटनीतिक सन्तुलन अपनाउनुपर्दछ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'सार्कको अध्यक्ष तथा सचिवालय आयोजक नेपालले सार्कको मर्म जोगाउँदै बिम्स्टेक र बीबीआईएनमार्फत व्यावहारिक आर्थिक आबद्धता अगाडि बढाउनुपर्ने दोहोरो कूटनीतिक दायित्व बोकेको छ ।',
      sections: [
        {
          heading: '१. सार्क, बिम्स्टेक र बीबीआईएनको तुलनात्मक यथार्थ',
          points: [
            'सार्कको गतिरोध र बिम्स्टेक बडापत्र: सन् २०१४ यता सार्क सम्मेलन रोकिँदा सन् २०२४ मा लागू बिम्स्टेक बडापत्रले दक्षिण एसियालाई दक्षिण–पूर्वी एसियासँग ऊर्जा र व्यापार मार्गमा जोड्ने अवसर खोलेको छ ।',
            'BBIN मोटर यातायात सम्झौता (MVA): भुटान हाल बाहिर रहे पनि नेपाल–भारत–बङ्गलादेशबीच प्रत्यक्ष मालवाहक सवारी सञ्चालनले बङ्गलादेशका बन्दरगाहसम्म सहज पहुँच दिलाउन सक्दछ ।',
          ],
        },
        {
          heading: '२. उप–क्षेत्रीय लाभका लागि नेपालको रणनीति',
          points: [
            'त्रिपक्षीय ऊर्जा र एकीकृत जाँचचौकी: नेपाल–भारत–बङ्गलादेश विद्युत् व्यापार विस्तार गर्दै भन्सार प्रविधि एकीकृत गरी बीबीआईएन मालवाहक ट्रकको बिनाअवरोध आवागमन कार्यान्वयन गर्ने ।',
            'सन्तुलित बहुपक्षीयता: बिम्स्टेक स्वतन्त्र व्यापार वार्ताबाट कृषि तथा प्रविधि बजार खोज्ने र सार्क अध्यक्षका रूपमा हिमाली जलवायु सहकार्य तथा खाद्य बैङ्कजस्ता अराजनीतिक एजेन्डा जीवित राख्ने ।',
          ],
        },
      ],
      conclusion:
        'सार्कको विकल्प होइन पूरकका रूपमा बीबीआईएन र बिम्स्टेकबाट ठोस पारवहन तथा ऊर्जा परिणाम निकाल्नु नै नेपालको यथार्थपरक कूटनीति हो ।',
    },
    rubric: [
      {
        en: 'Assessed SAARC stalemate, 2024 BIMSTEC Charter potential, and BBIN MVA/port access stakes.',
        ne: 'सार्क गतिरोध, बिम्स्टेक बडापत्रको अवसर र BBIN बन्दरगाह/मोटर सम्झौता विश्लेषण गरिएको ।',
      },
      {
        en: 'Outlined BBIN power/customs integration alongside non-aligned stewardship of SAARC.',
        ne: 'त्रिपक्षीय ऊर्जा/भन्सार समन्वय र सार्कको सन्तुलित अगुवाइ रणनीति प्रस्तुत गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-349',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Land Reform & Tenure Security',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal 2072 & Land Act Eighth Amendment',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Scientific Land Reform, Land Fragmentation & Landless (Sukumbasi) Resolution',
      question:
        'Article 51(e) of the Constitution pledges scientific land reform, ending dual ownership, and increasing agricultural productivity, yet land fragmentation and landless-squatter (Bhumihin Dalit / Sukumbasi) grievances persist. Critically analyze policy hurdles and practical solutions.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Over two-thirds of Nepalese farm holdings are under 0.5 hectares while speculative plotting leaves fertile plains fallow—making scientific land management central to both social justice and food security.',
      sections: [
        {
          heading: '1. Structural Hurdles in Land Governance',
          points: [
            'Land fragmentation & fallow arable land: Unchecked inheritance subdivision, real-estate plotting, and youth emigration keep prime Terai and valley farms uncultivated.',
            'Politicized squatter commissions & dual tenure: Repeated dissolution and reconstitution of Land Commissions stall verification of genuine landless Dalits (Art. 40(5)) and unorganized settlers (Avyavasthit Basobasi).',
          ],
        },
        {
          heading: '2. Scientific & Just Land Reform Measures',
          points: [
            'Land consolidation & land banking: Operationalize municipal land banks for long-term cooperative/corporate leasing of fallow private plots alongside strict enforcement of Land Use Act 2076 zoning.',
            'Digital cadastral integration & permanent land registry: Complete GIS/digital parcel mapping to verify genuine landless households once-and-for-all, granting non-speculative joint husband-wife land titles while reclaiming encroached public/forest land.',
          ],
        },
      ],
      conclusion:
        'Depoliticized digital cadastres, joint-ownership equity titles, and municipal land banks reconcile social justice with economies of scale in farming.',
    },
    ne: {
      title: 'वैज्ञानिक भूमिसुधार, खण्डीकरण नियन्त्रण र भूमिहीन सुकुम्बासी समस्या समाधान',
      question:
        'संविधानको धारा ५१(ङ) ले वैज्ञानिक भूमिसुधार र उत्पादकत्व वृद्धिको नीति लिए पनि जग्गा खण्डीकरण, बाँझो जमिन र भूमिहीन दलित/सुकुम्बासी समस्या समाधान हुन सकेको छैन । नीतिगत अवरोधहरूको समीक्षा गर्दै व्यावहारिक समाधानका उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'दुई तिहाइभन्दा बढी किसान परिवारसँग ०.५ हेक्टरभन्दा कम जमिन हुनु र खेतीयोग्य भूमि प्लटिङ तथा बाँझोमा परिणत हुनुले सामाजिक न्याय र खाद्य सुरक्षा दुवैमा चुनौती थपेको छ ।',
      sections: [
        {
          heading: '१. भूमि प्रशासनका संरचनागत अवरोध',
          points: [
            'जग्गा खण्डीकरण र बाँझोपन: अंशबन्डा, अनियन्त्रित जग्गा प्लटिङ र युवा पलायनका कारण उर्वर तराई तथा उपत्यकाका खेत बाँझिँदै गएका छन् ।',
            'अस्थिर भूमि आयोग र अभिलेख त्रुटि: सरकार परिवर्तनसँगै भूमि आयोग विघटन–पुनर्गठन हुँदा वास्तविक भूमिहीन दलित (धारा ४०(५)) र अव्यवस्थित बसोबासीको लगत प्रमाणीकरण अवरुद्ध भएको छ ।',
          ],
        },
        {
          heading: '२. वैज्ञानिक र न्यायपूर्ण भूमिसुधारका उपाय',
          points: [
            'चक्लाबन्दी र भूमि बैङ्क: भू–उपयोग ऐन २०७६ बमोजिम वर्गीकरण कडाइका साथ लागू गरी स्थानीय तहमा भूमि बैङ्कमार्फत बाँझो जग्गा दीर्घकालीन सामूहिक वा व्यावसायिक कृषिमा लिजमा दिने ।',
            'डिजिटल नापी र दिगो लालपुर्जा: जीआईएस (GIS) डिजिटल नक्साङ्कनबाट वास्तविक भूमिहीनको एकिन गरी श्रीमान्–श्रीमतीको संयुक्त नाममा गैरहस्तान्तरणीय आवास–कृषि पुर्जा दिने र अतिक्रमित सरकारी/वन जग्गा फिर्ता ल्याउने ।',
          ],
        },
      ],
      conclusion:
        'राजनीतिक हस्तक्षेपमुक्त डिजिटल भूमि प्रशासन र चक्लाबन्दी आधारित भूमि बैङ्कले मात्र सामाजिक न्याय र कृषि उत्पादकत्व सँगसँगै हासिल गर्दछ ।',
    },
    rubric: [
      {
        en: 'Analyzed parcel fragmentation, fallow-land plotting, and instability of landless commissions.',
        ne: 'जग्गा खण्डीकरण, बाँझोपन र अस्थिर भूमि आयोगको समस्या विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed land banks/consolidation under Land Use Act 2076, GIS cadastre, and joint titles.',
        ne: 'भूमि बैङ्क/चक्लाबन्दी, भू–उपयोग ऐन, डिजिटल नापी र संयुक्त लालपुर्जा सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-350',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Digital Commerce & Consumer Protection',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'E-Commerce Regulation, Consumer Protection Act 2075 & Digital Fraud',
      question:
        'Social-media commerce and online marketplaces have surged in Nepal, bringing widespread counterfeit goods, non-delivery fraud, and opaque return policies. Discuss how e-commerce legislation and the Consumer Protection Act 2075 can protect online buyers without stifling MSMEs.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Informal Instagram/Facebook/TikTok storefronts now account for massive retail volume in Nepal, yet cash-on-delivery disputes and unregistered sellers often leave consumers without legal recourse.',
      sections: [
        {
          heading: '1. Consumer Risks in Unregulated Online Trade',
          points: [
            'Anonymity & quality deception: Unregistered social-media vendors evade VAT/PAN, display misleading photos, refuse refunds, and vanish after mobile payments.',
            'Jurisdictional & grievance gaps: Consumers struggle to pursue low-value claims through formal courts under the Consumer Protection Act 2075.',
          ],
        },
        {
          heading: '2. Balanced Regulatory & Escrow Solutions',
          points: [
            'E-Commerce Bill registration & disclosure: Mandate lightweight digital listing of PAN/business ID, total price, warranty, and 7-day return/refund terms while exempting micro-home-sellers from heavy licensing.',
            'Escrow payments & ODR (Online Dispute Resolution): Promote bank/wallet escrow release upon delivery verification and fast-track online consumer grievance desks under DoCSCP.',
          ],
        },
      ],
      conclusion:
        'Lightweight seller transparency coupled with digital escrow and fast online redress builds trust in Nepal’s digital economy.',
    },
    ne: {
      title: 'विद्युतीय व्यापार (E-Commerce) नियमन र उपभोक्ता संरक्षण',
      question:
        'नेपालमा सामाजिक सञ्जाल र अनलाइन प्लेटफर्ममार्फत कारोबार बढेसँगै नक्कली सामान, अग्रिम भुक्तानी ठगी र फिर्ता नीति अस्पष्ट हुने समस्या देखिएको छ । साना उद्यमीलाई निरुत्साहित नगरी उपभोक्ता संरक्षण ऐन २०७५ र ई–कमर्स कानुनबाट उपभोक्ता हक कसरी सुरक्षित गर्न सकिन्छ ? चर्चा गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'अनौपचारिक सामाजिक सञ्जाल पसल र अनलाइन बजार तीव्र विस्तार भइरहँदा दर्ता नभएका बिक्रेता र अपारदर्शी कारोबारले उपभोक्ता ठगी बढेको छ ।',
      sections: [
        {
          heading: '१. अनलाइन व्यापारमा उपभोक्ता जोखिम',
          points: [
            'बेनामी बिक्रेता र गुणस्तर ठगी: दर्ता/प्यानबिना सामाजिक सञ्जालबाट व्यापार गर्दा गलत सामान पठाउने, रकम लिएर सम्पर्कविहीन हुने र कर छल्ने प्रवृत्ति ।',
            'उजुरी सुनुवाइको जटिलता: सानो रकमको अनलाइन ठगीमा उपभोक्ता संरक्षण ऐन २०७५ अन्तर्गत अदालत धाउन व्यावहारिक नहुनु ।',
          ],
        },
        {
          heading: '२. सन्तुलित नियमन र डिजिटल समाधान',
          points: [
            'सरल डिजिटल दर्ता र खुलासा मापदण्ड: ई–कमर्स कानुनमार्फत प्यान/व्यवसाय पहिचान, स्पष्ट मूल्य र फिर्ता नीति खुलाउन अनिवार्य गर्दै साना घरेलु उद्यमीलाई झन्झटमुक्त राख्ने ।',
            'एस्क्रो (Escrow) भुक्तानी र अनलाइन गुनासो: सामान प्राप्त भई प्रमाणीकरण भएपछि मात्र भुक्तानी फुकुवा हुने एस्क्रो प्रणाली र वाणिज्य विभागअन्तर्गत छरितो अनलाइन विवाद समाधान (ODR) संयन्त्र लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सरल बिक्रेता पहिचान, एस्क्रो सुरक्षा र अनलाइन गुनासो सुनुवाइले साना उद्यमी र उपभोक्ता दुवैको विश्वास बलियो बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Highlighted unregistered social-commerce fraud, tax evasion, and low-value dispute hurdles.',
        ne: 'सामाजिक सञ्जाल ठगी, कर छली र साना उजुरी प्रक्रियाको जटिलता उल्लेख गरिएको ।',
      },
      {
        en: 'Proposed lightweight PAN/refund disclosure, digital escrow, and ODR under DoCSCP.',
        ne: 'सरल दर्ता/फिर्ता नीति खुलाउने, एस्क्रो भुक्तानी र अनलाइन विवाद समाधान सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-351',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Clean Energy Transition & Public Health',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Clean Cooking Transition: Replacing Firewood & Imported LPG With Hydro-Electricity',
      question:
        'Over half of Nepalese households still rely on solid biomass (firewood/dung) for cooking while urban centers spend tens of billions importing LPG. Analyze the health, economic, and environmental benefits of mass electric-cooking transition and the distribution-grid bottlenecks holding it back.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Nepal generates surplus wet-season hydroelectricity yet imports over Rs. 55 billion of LPG annually while rural women suffer severe indoor air pollution from firewood smoke.',
      sections: [
        {
          heading: '1. Multi-Sectoral Gains of Clean Cooking',
          points: [
            'Public health & gender equity: Eliminating indoor PM2.5 smoke sharply cuts respiratory illnesses (COPD/pneumonia) and frees rural women and girls from daily fuelwood collection.',
            'Macroeconomic & climate savings: Substituting imported LPG with domestic induction cooking cuts Nepal’s trade deficit, lowers foreign-exchange drain, and slows forest degradation.',
          ],
        },
        {
          heading: '2. Grid Bottlenecks & Acceleration Strategy',
          points: [
            'Upgrade last-mile transformers & wiring: Simultaneous evening peak loads trip 15-amp meters and rural transformers; NEA must upgrade three-phase distribution feeders and smart meters.',
            'Targeted induction subsidies & off-peak tariffs: Provide subsidized induction stoves/pressure cookers to poor rural households alongside lower off-peak cooking electricity tariffs.',
          ],
        },
      ],
      conclusion:
        'Upgrading rural distribution transformers and offering targeted appliance-tariff incentives turns Nepal’s clean hydro surplus into household health and forex savings.',
    },
    ne: {
      title: 'स्वच्छ खाना पकाउने ऊर्जा रूपान्तरण: दाउरा र आयातित एलपी ग्यासको विद्युतीय प्रतिस्थापन',
      question:
        'नेपालका आधाभन्दा बढी घरपरिवार अझै दाउरा–गुइँठामा निर्भर छन् भने सहरी क्षेत्रमा अर्बौंको एलपी ग्यास आयात भइरहेको छ । विद्युतीय चुल्हो रूपान्तरणका स्वास्थ्य, आर्थिक र वातावरणीय लाभ विश्लेषण गर्दै वितरण प्रणालीका अवरोधहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'बर्खायाममा स्वदेशी जलविद्युत् खेर जाने अवस्था र वार्षिक ५५ अर्बभन्दा बढीको ग्यास आयात तथा ग्रामीण घरभित्रको धुवाँजन्य प्रदूषणबीच गहिरो विरोधाभास छ ।',
      sections: [
        {
          heading: '१. विद्युतीय चुल्हो रूपान्तरणका बहुआयामिक लाभ',
          points: [
            'जनस्वास्थ्य र महिला सशक्तीकरण: घरभित्रको धुवाँ (Indoor Air Pollution) हट्दा श्वासप्रश्वास रोग घट्नुका साथै महिलाको दाउरा सङ्कलनको समय जोगिन्छ ।',
            'व्यापार घाटा र वन संरक्षण: आयातित एलपी ग्यास प्रतिस्थापन हुँदा विदेशी मुद्रा बचत भई व्यापार घाटा घट्छ र वन विनाश रोकिन्छ ।',
          ],
        },
        {
          heading: '२. वितरण अवरोध र प्रवर्द्धन रणनीति',
          points: [
            'ट्रान्सफर्मर र मिटर क्षमता वृद्धि: साँझपख एकैचोटि चुल्हो चल्दा ग्रामीण ट्रान्सफर्मर र ५/१५ एम्पियर मिटर ट्रिप हुने समस्या सुधार्न वितरण लाइन सुदृढीकरण गर्ने ।',
            'लक्षित उपकरण अनुदान र सहुलियत महसुल: विपन्न परिवारलाई इन्डक्सन चुल्होमा अनुदान तथा भान्साको पिक समयका लागि सहुलियत विद्युत् महसुल दर लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'ग्रामीण वितरण प्रणालीको स्तरोन्नति र लक्षित महसुल सहुलियतले स्वदेशी स्वच्छ बिजुलीलाई भान्साको समृद्धि र स्वास्थ्य सुरक्षामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered indoor air pollution/women’s drudgery reduction alongside LPG forex/trade-deficit savings.',
        ne: 'घरभित्रको प्रदूषण/महिला समय बचत र ग्यास आयात/व्यापार घाटा न्यूनीकरण उल्लेख गरिएको ।',
      },
      {
        en: 'Identified last-mile transformer/meter limits and proposed feeder upgrades plus targeted subsidies.',
        ne: 'ट्रान्सफर्मर/मिटर अवरोध पहिचान गरी वितरण सुदृढीकरण र लक्षित अनुदान सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-352',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'AI Workforce Disruption & Green Skills',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Preparing Nepal’s Workforce for AI Disruption & the Green Skills Transition',
      question:
        'Generative AI and automation threaten routine BPO/coding and clerical roles, even as global decarbonization creates massive demand for green technical trades. Analyze how Nepal should reskill its youth for AI-resilient digital and green jobs.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Nepal’s emerging IT export sector and outbound workforce stand at an inflection point: low-end coding and data-entry jobs face AI automation while clean-energy and resilient-construction sectors face acute skill shortages.',
      sections: [
        {
          heading: '1. Twin Exposure: AI Automation & Green Skill Shortfalls',
          points: [
            'Exposure of entry-level tech & clerical work: Basic coding, customer support, and translation tasks are rapidly automated, requiring Nepali IT graduates to move up into AI systems integration, cybersecurity, and domain engineering.',
            'Green skill deficit: Scaling hydropower, solar microgrids, EV maintenance, and eco-tourism stalls due to scarce certified technicians under outdated CTEVT syllabi.',
          ],
        },
        {
          heading: '2. National AI-Ready & Green Reskilling Blueprint',
          points: [
            'Overhaul CTEVT & university curricula: Embed AI literacy, data engineering, EV mechanics, solar-grid installation, and green-building standards with industry-led Recognition of Prior Learning (RPL).',
            'Public–private talent hubs & ethical AI governance: Partner with tech associations (NAS-IT/CAN) and global green funds for modular bootcamps while drafting a National AI Strategy protecting Nepali language datasets and worker transitions.',
          ],
        },
      ],
      conclusion:
        'Moving youths up the cognitive-AI value chain and into certified green trades turns technological disruption into a competitive advantage.',
    },
    ne: {
      title: 'एआई (AI) को श्रम प्रभाव र हरित सीप (Green Skills) रूपान्तरण',
      question:
        'जेनेरेटिभ एआई र स्वचालनले आधारभूत कोडिङ तथा प्रशासनिक रोजगारीमा चुनौती थपेको छ भने विश्वव्यापी हरित रूपान्तरणले नवीकरणीय ऊर्जा र ईभी क्षेत्रको सीप माग बढाएको छ । नेपालको युवा जनशक्तिलाई एआई–सक्षम र हरित रोजगारीका लागि कसरी पुनःप्रशिक्षण (Reskilling) गर्नुपर्दछ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'नेपालको उदीयमान आईटी निर्यात र वैदेशिक श्रम बजार दोहोरो मोडमा छन्—सामान्य डेटा इन्ट्री/कोडिङ एआईबाट विस्थापित हुँदै छ भने स्वच्छ ऊर्जा र हरित पूर्वाधारमा दक्ष प्राविधिक अभाव छ ।',
      sections: [
        {
          heading: '१. एआई चुनौती र हरित सीप अभावका पक्ष',
          points: [
            'आधारभूत डिजिटल रोजगारीमा जोखिम: सामान्य कोडिङ, अनुवाद र ग्राहक सेवा स्वचालित हुँदा नेपाली जनशक्ति साइबर सुरक्षा, डेटा इन्जिनियरिङ र उच्चस्तरीय एआई उपयोगतर्फ उक्लिनु आवश्यक भएको छ ।',
            'हरित प्राविधिक सीपको कमी: जलविद्युत्, सौर्य ऊर्जा, ईभी मर्मत र वातावरणमैत्री निर्माणका लागि सीटीईभीटीका पुराना पाठ्यक्रम अपर्याप्त छन् ।',
          ],
        },
        {
          heading: '२. एआई–मैत्री र हरित सीप विकास रणनीति',
          points: [
            'पाठ्यक्रम परिमार्जन र RPL: विश्वविद्यालय र सीटीईभीटीमा एआई साक्षरता, ईभी प्रविधि, सौर्य ग्रिड र हरित निर्माण तालिम जोड्दै पूर्व–सिकाइ प्रमाणीकरण (RPL) विस्तार गर्ने ।',
            'सार्वजनिक–निजी तालिम हब र राष्ट्रिय एआई नीति: निजी आईटी सङ्गठनहरूसँग सहकार्यमा मोड्युलर बुटक्याम्प चलाउने र नेपाली भाषिक डेटा सुरक्षासहितको राष्ट्रिय एआई रणनीति लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'एआई युगको उच्च डिजिटल दक्षता र प्रमाणित हरित प्राविधिक सीपमा लगानीले मात्र नेपाली युवाको विश्वव्यापी प्रतिस्पर्धात्मक क्षमता जोगाउँछ ।',
    },
    rubric: [
      {
        en: 'Analyzed AI automation risks to routine BPO/coding alongside skill shortages in EV/solar/green trades.',
        ne: 'सामान्य आईटी काममा एआई जोखिम र ईभी/सौर्य/हरित सीप अभाव विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed CTEVT/university green-AI updates, RPL certification, industry bootcamps, and National AI Strategy.',
        ne: 'पाठ्यक्रम परिमार्जन, RPL प्रमाणीकरण, निजी बुटक्याम्प र राष्ट्रिय एआई नीति प्रस्ताव गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-353',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Sovereign Credit Rating & Global Capital',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Nepal’s Sovereign Credit Rating ("BB-") & Borrowing Cost Implications',
      question:
        'Nepal received its first-ever sovereign credit rating ("BB-" with a Stable outlook from Fitch Ratings in late 2024). Explain the strategic significance of this rating for foreign investment and infrastructure finance, and identify policy priorities to upgrade toward investment grade.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Prior to 2024, lack of a sovereign credit benchmark forced global lenders and private investors to price Nepal blindly at excessive risk premiums.',
      sections: [
        {
          heading: '1. Strategic Significance of the "BB-" Benchmark',
          points: [
            'Global capital visibility: Placing Nepal at "BB-"—ahead of several South Asian peers—signals low debt distress, strong forex reserves, and institutional credibility to global pension funds, DFIs, and PPP hydro developers.',
            'Lower blended-finance spreads: Enables Nepali commercial banks, SOEs, and mega-projects to negotiate fairer international interest spreads and prepare for post-2026 LDC graduation when concessional aid declines.',
          ],
        },
        {
          heading: '2. Priorities to Upgrade Toward Investment Grade ("BBB-")',
          points: [
            'Accelerate capital execution, expand non-remittance exports (hydro/IT), resolve FATF/AML compliance risks, and sustain political-policy predictability.',
          ],
        },
      ],
      conclusion:
        'Maintaining macro-fiscal discipline while upgrading infrastructure execution and AML governance will convert the "BB-" debut into cheaper long-term development capital.',
    },
    ne: {
      title: 'नेपालको सार्वभौम साख मूल्याङ्कन (BB-) र लगानी लागतमा प्रभाव',
      question:
        'फिच रेटिङ्सबाट नेपालले पहिलो पटक "BB-" (स्थिर परिदृश्य) सार्वभौम साख मूल्याङ्कन (Sovereign Credit Rating) प्राप्त गरेको छ । वैदेशिक लगानी र पूर्वाधार वित्तीयकरणमा यसको महत्त्व व्याख्या गर्दै "लगानीयोग्य स्तर" (Investment Grade) तर्फ उक्लिन आवश्यक नीतिगत सुधारहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'सार्वभौम साख मूल्याङ्कन नहुँदा विगतमा अन्तर्राष्ट्रिय लगानीकर्ताहरूले नेपालको जोखिम प्रिमियम अनुमानका आधारमा महँगो निर्धारण गर्ने गर्दथे ।',
      sections: [
        {
          heading: '१. "BB-" साख मूल्याङ्कनको रणनीतिक महत्त्व',
          points: [
            'विश्व पुँजी बजारमा पहिचान: दक्षिण एसियाका कैयौँ मुलुकभन्दा सबल "BB-" नतिजाले बलियो विदेशी मुद्रा सञ्चिति र न्यून ऋण जोखिम प्रमाणित गरी पीपीपी जलविद्युत् तथा प्रत्यक्ष वैदेशिक लगानी आकर्षित गर्दछ ।',
            'कम ब्याज र LDC स्तरोन्नति तयारी: सन् २०२६ पछि सहुलियतपूर्ण सहायता घट्दा स्वदेशी बैङ्क र ठूला आयोजनालाई अन्तर्राष्ट्रिय बजारबाट तुलनात्मक सस्तो ब्याजमा पुँजी जुटाउन आधार मिल्दछ ।',
          ],
        },
        {
          heading: '२. लगानीयोग्य स्तर (BBB-) का लागि प्राथमिकता',
          points: [
            'पुँजीगत खर्च क्षमता वृद्धि, जलविद्युत् तथा आईटी निर्यात विस्तार, सम्पत्ति शुद्धीकरण (FATF/AML) सुधार र नीतिगत स्थायित्व कायम गर्नु आवश्यक छ ।',
          ],
        },
      ],
      conclusion:
        'समष्टिगत आर्थिक अनुशासन, पूर्वाधार कार्यान्वयन र सुशासन सुधारले "BB-" मूल्याङ्कनलाई दीर्घकालीन सस्तो विकास पुँजीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      {
        en: 'Explained Fitch "BB-" significance for global risk pricing, FDI/PPP hydro finance, and post-2026 LDC borrowing.',
        ne: '"BB-" मूल्याङ्कनको जोखिम मूल्य, पीपीपी/FDI र सन् २०२६ पछिको पुँजी पहुँच महत्त्व स्पष्ट पारिएको ।',
      },
      {
        en: 'Identified capital execution, hydro/IT exports, AML compliance, and policy stability to upgrade.',
        ne: 'पुँजीगत खर्च, निर्यात विस्तार, AML सुधार र नीतिगत स्थायित्व आवश्यक सुधारका रूपमा सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-354',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Rural–Urban Linkages & Agro-Corridors',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Strengthening Rural–Urban Value Chains & Provincial Agricultural Corridors',
      question:
        'Rapid rural-to-urban migration is hollowing out hill villages while congesting metropolitan cities. Explain how developing provincial agro-industrial corridors and secondary market towns can balance spatial growth and keep value addition within rural regions.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Unbalanced growth concentrates services in Kathmandu, Pokhara, and Terai hubs while hill districts export raw seasonal crops and youthful labor without local processing.',
      sections: [
        {
          heading: '1. Weak Rural–Urban Economic Linkages',
          points: [
            'Raw-commodity trap: Villages ship unprocessed milk, cardamom, apples, and vegetables at low farmgate margins and buy back high-value processed groceries from cities.',
            'Missing secondary growth poles: Poor feeder roads, unreliable rural electricity, and scarce technical services push households directly to megacities.',
          ],
        },
        {
          heading: '2. Agro-Corridor & Secondary-Town Strategy',
          points: [
            'Commodity-specific processing corridors: Develop grading, cold-storage, and agro-processing hubs along North–South corridors (Koshi, Kaligandaki, Karnali) aligned with provincial comparative advantages.',
            'Municipal market hubs & non-farm jobs: Upgrade Mid-Hill Highway towns (Panchthar, Baglung, Dailekh, Patan) with banking, vocational training, and digital logistics to anchor rural–urban trade.',
          ],
        },
      ],
      conclusion:
        'Connecting hill production zones to equipped secondary towns through North–South corridors retains rural youth and builds balanced federal prosperity.',
    },
    ne: {
      title: 'ग्रामीण–सहरी मूल्य शृङ्खला र प्रादेशिक कृषि–औद्योगिक करिडोर विकास',
      question:
        'तीव्र ग्रामीण–सहरी बसाइँसराइले पहाडी गाउँ रित्तिँदै र ठूला सहर अस्तव्यस्त हुँदै गएका छन् । प्रादेशिक कृषि–औद्योगिक करिडोर र मध्यम बजार केन्द्रको विकासले कसरी सन्तुलित क्षेत्रीय विकास र ग्रामीण मूल्य अभिवृद्धि गर्न सक्दछ ? स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'सहरमा मात्र सेवा र उद्योग केन्द्रित हुँदा ग्रामीण क्षेत्रबाट कच्चा उपज र युवा श्रम बाहिरिने तर प्रशोधित वस्तु महँगोमा किन्नुपर्ने असन्तुलन बढेको छ ।',
      sections: [
        {
          heading: '१. कमजोर ग्रामीण–सहरी आर्थिक सम्बन्ध',
          points: [
            'कच्चा उत्पादनमा सीमितता: अलैँची, स्याउ, दूध र तरकारी प्रशोधनबिना सस्तोमा सहर पठाउने तर मूल्य अभिवृद्धिको लाभ गाउँमा नबस्ने अवस्था ।',
            'मध्यम सहर र पूर्वाधारको कमी: सहायक सडक, विद्युत् र प्राविधिक सेवा नहुँदा ग्रामीण जनसङ्ख्या सोझै महानगरतर्फ सर्न बाध्य हुनु ।',
          ],
        },
        {
          heading: '२. कृषि करिडोर र मध्यम सहर विकास रणनीति',
          points: [
            'उत्तर–दक्षिण कृषि प्रशोधन करिडोर: कोशी, कालीगण्डकी र कर्णाली करिडोरमा प्रदेशको तुलनात्मक लाभअनुसार ग्रेडिङ, प्याकेजिङ र कृषि प्रशोधन केन्द्र स्थापना गर्ने ।',
            'मध्यपहाडी बजार केन्द्र सुदृढीकरण: मध्यपहाडी लोकमार्गका सहरहरूमा बैङ्किङ, भण्डारण, सीप तालिम र डिजिटल ढुवानी जोडी गाउँ–सहर व्यापार सन्तुलित बनाउने ।',
          ],
        },
      ],
      conclusion:
        'उत्तर–दक्षिण करिडोर र सुविधायुक्त मध्यम सहरहरूको सञ्जालले ग्रामीण उत्पादनको मूल्य गाउँमै राखी बसाइँसराइ सन्तुलित बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Identified raw-commodity export trap and lack of secondary growth poles driving migration.',
        ne: 'कच्चा उपज निर्यातको कमजोरी र मध्यम सहरको अभाव पहिचान गरिएको ।',
      },
      {
        en: 'Linked North–South agro-processing corridors and Mid-Hill Highway market towns to rural retention.',
        ne: 'उत्तर–दक्षिण प्रशोधन करिडोर र मध्यपहाडी बजार सहर विकास जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-355',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Public Health Surveillance & One-Health Strategy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Dengue, Antimicrobial Resistance & Nepal’s "One-Health" Surveillance Strategy',
      question:
        'Climate warming has pushed vector-borne diseases like dengue into Nepal’s high hills, alongside alarming antimicrobial resistance (AMR) and zoonotic threats. Evaluate Nepal’s public-health surveillance preparedness and design an integrated federal "One-Health" response.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Human health, livestock husbandry, and fragile ecosystems are deeply interconnected; fragmented responses after COVID-19 leave Nepal vulnerable to year-round dengue outbreaks, rabies, avian flu, and AMR.',
      sections: [
        {
          heading: '1. Emerging Epidemiological & Institutional Gaps',
          points: [
            'Climate-driven vector expansion & AMR: Warming temperatures allow Aedes mosquitoes to breed above 1,500 meters, while over-the-counter antibiotic sales and poultry antibiotic overuse accelerate drug resistance.',
            'Siloed surveillance: Human hospitals (MoHP), veterinary labs (MoALD), and wildlife authorities (MoFE) maintain separate data systems, delaying early spillover alerts and municipal vector control.',
          ],
        },
        {
          heading: '2. Operationalizing the Integrated "One-Health" Strategy',
          points: [
            'Unified federal–provincial–local surveillance grid: Link provincial public-health and veterinary laboratories into real-time EWARS (Early Warning and Reporting System) dashboards with rapid municipal Rapid Response Teams.',
            'Prescription enforcement & community vector campaigns: Enforce strict prescription-only antibiotic dispensing, ban growth-promoter antibiotics in livestock, and institutionalize ward-level year-round sanitation and larval source reduction.',
          ],
        },
      ],
      conclusion:
        'Breaking ministerial silos through shared One-Health lab surveillance and strict antimicrobial stewardship safeguards public health and livestock livelihoods alike.',
    },
    ne: {
      title: 'डेङ्गु, एन्टिबायोटिक प्रतिरोध (AMR) र नेपालको "एक स्वास्थ्य" (One-Health) रणनीति',
      question:
        'जलवायु परिवर्तनसँगै डेङ्गुजस्ता किटजन्य रोग उच्च पहाडसम्म फैलिएका छन् भने जथाभावी एन्टिबायोटिक प्रयोग (AMR) र पशुपन्छीजन्य सङ्क्रमण जोखिम बढेको छ । नेपालको जनस्वास्थ्य निगरानी क्षमताको समीक्षा गर्दै सङ्घीय "एक स्वास्थ्य" कार्यढाँचा प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'मानव स्वास्थ्य, पशु स्वास्थ्य र पर्यावरण एकअर्कामा जोडिएकाले कोभिड–१९ पछिको समयमा डेङ्गु, रेबिज, बर्डफ्लु र एन्टिबायोटिक प्रतिरोध नियन्त्रणका लागि एकीकृत दृष्टिकोण अपरिहार्य बनेको छ ।',
      sections: [
        {
          heading: '१. उदीयमान स्वास्थ्य जोखिम र संस्थागत कमजोरी',
          points: [
            'जलवायुजन्य रोग विस्तार र AMR: तापक्रम वृद्धिसँगै पहाडी जिल्लामा लामखुट्टे फैलिनु तथा पसलबाटै बिनाप्रेस्क्रिप्सन एन्टिबायोटिक बिक्री र कुखुरापालनमा अत्यधिक प्रयोगले औषधि प्रतिरोध बढाउनु ।',
            'खण्डीकृत निगरानी प्रणाली: मानव स्वास्थ्य, पशु सेवा र वन्यजन्तु निकायका प्रयोगशाला तथ्याङ्क आपसमा नजोडिँदा प्रकोप पूर्वसूचना र स्थानीय प्रतिकार्य ढिलो हुनु ।',
          ],
        },
        {
          heading: '२. एकीकृत "एक स्वास्थ्य" (One-Health) कार्यान्वयन खाका',
          points: [
            'तहगत साझा प्रयोगशाला र पूर्वसूचना प्रणाली: प्रदेश तथा स्थानीय जनस्वास्थ्य र पशु प्रयोगशालालाई वास्तविक–समय EWARS प्रणालीमा जोडी पालिकास्तरमा द्रुत प्रतिकार्य टोली सक्रिय राख्ने ।',
            'एन्टिबायोटिक नियमन र सामुदायिक सरसफाइ: चिकित्सकको पुर्जीबिना एन्टिबायोटिक बिक्री र पशुपन्छी दानामा मिसावटमा कडाइ गर्दै वडास्तरमा वर्षैभरि लार्भा नष्ट अभियान चलाउने ।',
          ],
        },
      ],
      conclusion:
        'मन्त्रालयगत विभाजन तोडेर साझा एक–स्वास्थ्य निगरानी र एन्टिबायोटिक अनुशासन लागू गर्नाले जनस्वास्थ्य र कृषि–पशुपालन दुवै सुरक्षित बन्दछन् ।',
    },
    rubric: [
      {
        en: 'Analyzed climate-driven highland dengue, OTC/livestock AMR, and human-vet-wildlife data silos.',
        ne: 'पहाडमा डेङ्गु विस्तार, औषधि प्रतिरोध र मानव–पशु–वन्यजन्तु निगरानी विभाजन विश्लेषण गरिएको ।',
      },
      {
        en: 'Outlined linked federal-municipal One-Health labs/EWARS, prescription enforcement, and larval control.',
        ne: 'तहगत एक–स्वास्थ्य प्रयोगशाला/EWARS, प्रेस्क्रिप्सन कडाइ र स्थानीय सरसफाइ कार्यढाँचा सुझाइएको ।',
      },
    ],
  },
];
