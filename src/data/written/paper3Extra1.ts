import type { WrittenQuestion } from './types';

const ECON_SURVEY_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const SIXTEENTH_PLAN_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';

export const PAPER_3_EXTRA_1_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-320',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Demography, Youth & Labor Migration',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Reversing Youth Brain Drain & Converting Migration Into "Brain Gain"',
      question:
        'Nepal faces an unprecedented outflow of both skilled youths (student migration) and semi-skilled workers. Analyze the push-pull drivers behind youth emigration and design a comprehensive strategy to retain domestic talent and attract diaspora "Brain Gain."',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'With over 700,000 labor permits and over 100,000 No Objection Certificates (NOCs) issued annually, Nepal is losing its prime demographic dividend. While remittances sustain macroeconomic reserves, hollowing out rural farms, universities, and mid-level technical cadres poses long-term structural risks.',
      sections: [
        {
          heading: '1. Push & Pull Drivers of Youth Outflow',
          points: [
            'Domestic push factors: Scarcity of dignified non-farm jobs matching university degrees, weak startup credit, bureaucratic hurdles, political instability, and delayed academic calendars.',
            'Global pull factors: Aging OECD workforces offering post-study work visas, higher wage differentials, and aspirational peer migration culture.',
          ],
        },
        {
          heading: '2. Strategy for Talent Retention & Diaspora Brain Gain',
          points: [
            'Domestic opportunity ecosystem: Align university curricula with IT/AI, hydro-engineering, tourism, and agro-value chains; guarantee collateral-free youth innovation seed funds and predictable PSC/private-sector career pathways.',
            'Pre-departure skilling: Shift outbound labor from low-paid unskilled roles to certified vocational trades (caregiving, precision construction, hospitality) via bilateral G2G agreements ensuring social security and zero-cost recruitment.',
            'Brain Gain circulation: Operationalize the Brain Gain Center and NRN citizenship (Art. 14) to attract diaspora researchers, venture investors, and visiting faculty into Nepal’s universities, hospitals, and tech hubs.',
          ],
        },
      ],
      conclusion:
        'Only by coupling domestic job creation and governance meritocracy with structured diaspora knowledge circulation can Nepal convert demographic loss into sustainable national strength.',
    },
    ne: {
      title: 'युवा पलायन (Brain Drain) नियन्त्रण र "ब्रेन गेन" रूपान्तरण रणनीति',
      question:
        'दक्ष विद्यार्थी तथा युवा श्रमिकको तीव्र विदेश पलायनका आन्तरिक र बाह्य कारणहरू विश्लेषण गर्दै स्वदेशमै रोजगारी सिर्जना गर्ने र प्रवासी ज्ञान–पुँजी (Brain Gain) भित्र्याउने बृहत् रणनीति प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'वार्षिक ७ लाखभन्दा बढी श्रम स्वीकृति र १ लाखभन्दा बढी वैदेशिक अध्ययन अनुमति (NOC) जारी हुनुले नेपालको जनसाङ्ख्यिक लाभांश रित्तिँदै गएको सङ्केत गर्दछ । विप्रेषणले अल्पकालीन अर्थतन्त्र धाने पनि दीर्घकालीन उत्पादन र मानव पुँजीमा गम्भीर असर परेको छ ।',
      sections: [
        {
          heading: '१. युवा पलायनका आन्तरिक (Push) र बाह्य (Pull) कारण',
          points: [
            'आन्तरिक कारण: डिग्रीअनुकूल मर्यादित रोजगारीको अभाव, स्टार्टअप कर्जा नपाउनु, विश्वविद्यालयको शैक्षिक क्यालेन्डर अनियमित हुनु, राजनीतिक अस्थिरता र सुशासनको कमी ।',
            'बाह्य कारण: विकसित देशमा बुढ्यौली जनसङ्ख्याका कारण खुलेको श्रम बजार, अध्ययनपछिको भिसा र उच्च पारिश्रमिक ।',
          ],
        },
        {
          heading: '२. स्वदेशमै प्रतिभा टिकाउने र "ब्रेन गेन" रणनीति',
          points: [
            'आन्तरिक उद्यम र रोजगार: आईटी, जलविद्युत्, पर्यटन र कृषि प्रशोधनसँग शिक्षा जोड्दै सहुलियतपूर्ण स्टार्टअप पुँजी र मर्यादित श्रम बजार निर्माण गर्ने ।',
            'सीपयुक्त सुरक्षित आप्रवासन: अदक्षको सट्टा प्रमाणित सीपमूलक श्रमिकलाई शून्य लागत र जीटुजी (G2G) सम्झौतामार्फत सामाजिक सुरक्षासहित पठाउने ।',
            'डायस्पोरा "ब्रेन गेन": गैरआवासीय नेपाली नागरिकता (धारा १४) र ब्रेन गेन सेन्टरलाई सक्रिय पारी प्रवासी विज्ञ, वैज्ञानिक र लगानीकर्तालाई स्वदेशी विश्वविद्यालय तथा उद्योगमा आबद्ध गर्ने ।',
          ],
        },
      ],
      conclusion:
        'स्वदेशभित्र योग्यता र उद्यमशीलताको सम्मान तथा प्रवासी नेपालीको सीप–पुँजी भित्र्याउने नीतिले मात्र युवा पलायनलाई राष्ट्रिय समृद्धिमा बदल्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Analyzed domestic push factors (jobless growth, academic delays, governance frustration) and external pull drivers.',
        ne: 'बेरोजगारी, शैक्षिक ढिलासुस्तीजस्ता आन्तरिक र विकसित देशका बाह्य आकर्षण कारण विश्लेषण गरिएको ।',
      },
      {
        en: 'Combined domestic startup/IT job creation, certified G2G skilling, and Brain Gain/NRN knowledge circulation.',
        ne: 'आन्तरिक रोजगारी/स्टार्टअप, सीपयुक्त G2G आप्रवासन र ब्रेन गेन/NRN उपयोग रणनीति प्रस्तुत गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-321',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Public Debt & Fiscal Sustainability',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Rising Public Debt in Nepal: Fiscal Risks & Productive Debt Management',
      question:
        'Assess the growing trajectory of Nepal’s public debt (crossing ~43–44% of GDP) and analyze how government borrowing can avoid crowding out private investment while financing productive capital assets.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Nepal’s public debt has expanded sharply since federal restructuring and post-COVID stimulus, raising debt-servicing obligations above annual capital allocation in recent budgets.',
      sections: [
        {
          heading: '1. Emerging Debt Vulnerabilities',
          points: [
            'Debt-service squeeze: Rising principal and interest repayments crowd out fiscal space for development capital expenditure; meanwhile, short-maturity domestic borrowing competes with private borrowers for bank liquidity.',
            'Exchange-rate & non-concessional risk: External debt remains vulnerable to USD appreciation, and post-2026 LDC graduation will gradually tighten concessional IDA/ADB loan windows.',
          ],
        },
        {
          heading: '2. Prudent Debt Governance Rules',
          points: [
            'Strictly adhere to the Public Debt Management Act 2079 golden rule: restrict borrowing strictly to high-IRR capital projects screened by the National Project Bank—never for recurrent salaries or populist transfers.',
            'Lengthen domestic bond maturities, deepen citizen savings bonds, and optimize concessional climate/green financing.',
          ],
        },
      ],
      conclusion:
        'Channeling borrowed funds strictly into revenue-generating infrastructure preserves debt sustainability below critical thresholds.',
    },
    ne: {
      title: 'नेपालको बढ्दो सार्वजनिक ऋण: वित्तीय जोखिम र उत्पादनमूलक व्यवस्थापन',
      question:
        'कुल गार्हस्थ्य उत्पादन (GDP) को ४३–४४ प्रतिशत नाघ्दै गएको नेपालको सार्वजनिक ऋणको प्रवृत्ति समीक्षा गर्दै ऋणलाई चालु खर्चमा जान नदिई उत्पादनमूलक पुँजी निर्माणमा केन्द्रित गर्ने उपायहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'संघीयता कार्यान्वयन, भूकम्पपछिको पुनर्निर्माण र कोभिडपछिको विस्तारसँगै नेपालको सार्वजनिक ऋण तीव्र गतिमा बढेर साँवा–ब्याज भुक्तानी दायित्व पुँजीगत बजेटभन्दा माथि पुगेको छ ।',
      sections: [
        {
          heading: '१. सार्वजनिक ऋणका मुख्य जोखिमहरू',
          points: [
            'साँवा–ब्याजको चाप र "Crowding Out": आन्तरिक ऋण उठाउँदा बैङ्कहरूको निजी क्षेत्र लगानी योग्य पुँजी घट्नु तथा ऋण सेवाले विकास बजेट खुम्च्याउनु ।',
            'विनिमय दर र LDC स्तरोन्नति प्रभाव: डलरको मूल्यवृद्धिले वैदेशिक ऋण दायित्व बढाउनु र २०२६ पछि सहुलियतपूर्ण ऋण कम हुँदै जानु ।',
          ],
        },
        {
          heading: '२. विवेकपूर्ण ऋण व्यवस्थापन (ऐन २०७९)',
          points: [
            'सार्वजनिक ऋण व्यवस्थापन ऐन, २०७९ बमोजिम ऋणलाई चालु खर्चमा नभई आयोजना बैंकबाट छानिएका उच्च प्रतिफलयुक्त पुँजीगत परियोजनामा मात्र खर्च गर्ने, ऋणको परिपक्वता अवधि लम्ब्याउने र हरित वित्त परिचालन गर्ने ।',
          ],
        },
      ],
      conclusion:
        'उत्पादनशील पूर्वाधारमा मात्र ऋण लगानी गर्ने वित्तीय अनुशासनले सार्वजनिक ऋणलाई दिगो सीमाभित्र राख्दछ ।',
    },
    rubric: [
      {
        en: 'Analyzed debt-service squeeze vs capital spending, private crowding-out, FX risk, and LDC concessional shift.',
        ne: 'साँवा–ब्याज चाप, निजी लगानी सङ्कुचन, विनिमय जोखिम र LDC प्रभाव विश्लेषण गरिएको ।',
      },
      {
        en: 'Applied Public Debt Management Act 2079 golden rule restricting debt to Project Bank capital assets.',
        ne: 'सार्वजनिक ऋण ऐन २०७९ अनुसार ऋण पुँजीगत र प्रतिफलयुक्त आयोजनामा मात्र सीमित गर्ने सुझाव दिइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-322',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Banking, NRB & Financial Stability',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Banking Asset Quality, Rising NPLs & Microfinance Distress in Nepal',
      question:
        'Examine the structural causes behind rising Non-Performing Loans (NPLs) in Nepal’s banking sector and distress in cooperatives/microfinance institutions, and evaluate Nepal Rastra Bank’s (NRB) regulatory remedies for financial stability.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Nepal’s financial sector remains heavily bank-centric, with credit-to-GDP exceeding 90%—historically funneled disproportionately toward real estate, import trading, and working-capital evergreening rather than productive industry.',
      sections: [
        {
          heading: '1. Drivers of Rising NPLs & Microfinance/Cooperative Stress',
          points: [
            'Collateral-based lending & evergreening: Over-reliance on land/real-estate valuation rather than project cash-flow appraisal left banks exposed when realty prices cooled and construction delayed.',
            'Multiple borrowing & predatory practices: Unchecked overlapping lending across microfinance institutions (MFIs) and unregulated savings-credit cooperatives caused household debt traps and borrower protests.',
          ],
        },
        {
          heading: '2. Regulatory & Structural Stability Measures',
          points: [
            'Cash-flow credit & Working Capital Guidelines: Enforce NRB Working Capital Loan Guidelines to halt evergreening, strengthen Credit Information Bureau (CIB) real-time tracking across banks, MFIs, and cooperatives, and require stress-tested capital adequacy (CAR).',
            'Asset Management Company (AMC) & Recovery: Operationalize an Asset Management Company to resolve stressed corporate assets transparently and simplify blacklisting/auction reforms.',
            'Cooperative & MFI clean-up: Empower the proposed National Cooperative Regulatory Authority, enforce single-borrower ceilings across MFIs, and expand financial literacy for rural women.',
          ],
        },
      ],
      conclusion:
        'Transitioning from collateral speculation to cash-flow lending alongside unified cooperative/MFI credit reporting safeguards depositor trust and macroeconomic stability.',
    },
    ne: {
      title: 'बैङ्किङ निष्क्रिय कर्जा (NPL), लघुवित्त सङ्कट र वित्तीय स्थायित्व',
      question:
        'नेपालको बैङ्किङ प्रणालीमा निष्क्रिय कर्जा (NPL) बढ्नु तथा लघुवित्त र सहकारी क्षेत्रमा सङ्कट देखिनुका संरचनात्मक कारणहरू विश्लेषण गर्दै वित्तीय स्थायित्वका लागि नेपाल राष्ट्र बैङ्क र नियामकका सुधार उपायहरू मूल्याङ्कन गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'नेपालको वित्तीय क्षेत्र बैङ्ककेन्द्रित रहे तापनि विगतमा घरजग्गा धितो र आयात व्यापारमा अत्यधिक कर्जा केन्द्रित हुँदा मन्दीसँगै निष्क्रिय कर्जा (NPL) र लघुवित्त/सहकारी सङ्कट सतहमा आएको छ ।',
      sections: [
        {
          heading: '१. निष्क्रिय कर्जा र लघुवित्त/सहकारी सङ्कटका कारण',
          points: [
            'धितोमुखी कर्जा र "Evergreening": परियोजनाको नगद प्रवाह (Cash-Flow) भन्दा जग्गा धितोमा मात्र ऋण दिँदा तथा पुरानो ब्याज तिर्न नयाँ कर्जा थप्दा आर्थिक शिथिलतासँगै NPL बढ्नु ।',
            'दोहोरो ऋण र नियमन अभाव: लघुवित्त र नियमनविहीन सहकारीबाट एउटै व्यक्तिले बहु–संस्थाबाट कर्जा लिँदा ग्रामीण परिवार ऋणको पासोमा पर्नु ।',
          ],
        },
        {
          heading: '२. वित्तीय स्थायित्व र नियामक सुधारका उपाय',
          points: [
            'चालु पुँजी कर्जा मार्गदर्शन र नगद–प्रवाह मूल्याङ्कन: नेपाल राष्ट्र बैङ्कको चालु पुँजी कर्जा नियम कडाइका साथ लागू गरी कर्जाको गुणस्तर र पुँजी पर्याप्तता (CAR) सुदृढ गर्ने ।',
            'सम्पत्ति व्यवस्थापन कम्पनी (AMC) र कर्जा सूचना: खराब कर्जा व्यवस्थापन गर्न AMC स्थापना गर्ने तथा बैङ्क, लघुवित्त र सहकारी सबैलाई एकीकृत कर्जा सूचना केन्द्र (CIB) मा आबद्ध गर्ने ।',
            'सहकारी नियमन प्राधिकरण र वित्तीय साक्षरता: शक्तिशाली सहकारी नियामक प्राधिकरणमार्फत बचतकर्ताको रकम सुरक्षा र लघुवित्तमा एकल–ग्राहक कर्जा सीमा लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'धितो सट्टाबाजीबाट उत्पादनशील नगद–प्रवाह कर्जातर्फ मोडिनु र सहकारी/लघुवित्तमा कठोर सुपरिवेक्षण लागू गर्नु नै दीर्घकालीन वित्तीय स्थायित्वको आधार हो ।',
    },
    rubric: [
      {
        en: 'Diagnosed collateral-heavy lending, loan evergreening, and multi-MFI/cooperative household over-indebtedness.',
        ne: 'धितोमुखी कर्जा, Evergreening र लघुवित्त/सहकारीको दोहोरो ऋण पासो विश्लेषण गरिएको ।',
      },
      {
        en: 'Evaluated NRB Working Capital guidelines, unified CIB reporting, AMC mechanism, and Cooperative Regulatory Authority.',
        ne: 'चालु पुँजी मार्गदर्शन, एकीकृत CIB, AMC र सहकारी नियामक प्राधिकरणका उपाय समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-323',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Energy Diplomacy & Industrialization',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Bimonthly Issue #256 — DoIB Current Affairs Digest',
    sourcePath: 'https://giwmscdnone.gov.np/media/pdf_upload/Nepal%20Bimonthly_%20256_Final%20For%20Web_nutxxqx.pdf',
    en: {
      title: 'Cross-Border Power Trade (India & Bangladesh) vs. Domestic Consumption',
      question:
        'Assess the significance of Nepal’s 10,000 MW 10-year power trade agreement with India and historic 40 MW export to Bangladesh, while explaining why domestic industrial power consumption and winter storage projects remain equally vital.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Hydropower is Nepal’s cornerstone comparative advantage, transitioning Nepal from chronic load-shedding to wet-season electricity surplus and historic regional energy diplomacy.',
      sections: [
        {
          heading: '1. Regional Power Trade Milestones',
          points: [
            'Long-Term India Agreement (10,000 MW over 10 years) & Trilateral Bangladesh Export (40 MW via Indian grid, Asoj 2081 BS): Establishes Nepal’s first third-country power market and unlocks foreign exchange earnings.',
            'Requires high-voltage cross-border transmission upgrades (400 kV New Butwal–Gorakhpur, Inaruwa–Purnia, Dododhara–Bareilly).',
          ],
        },
        {
          heading: '2. Domestic Value-Addition & Storage Imperative',
          points: [
            'Avoid exporting raw energy alone while importing finished goods: Deploy reliable industrial tariffs, EV charging grids, green hydrogen/fertilizer, and electric cooking to raise domestic per-capita consumption.',
            'Invest in storage/reservoir plants (Budhigandaki, Dudhkoshi) to eliminate dry-winter electricity imports.',
          ],
        },
      ],
      conclusion:
        'Combining trilateral power export with storage hydropower and domestic industrial consumption maximizes Nepal’s clean-energy sovereignty.',
    },
    ne: {
      title: 'अन्तरदेशीय विद्युत् व्यापार (भारत–बङ्गलादेश) र आन्तरिक खपतको सन्तुलन',
      question:
        'भारतसँगको १० हजार मेगावाट दीर्घकालीन विद्युत् व्यापार र बङ्गलादेशतर्फको ऐतिहासिक ४० मेगावाट विद्युत् निर्यातको महत्त्व मूल्याङ्कन गर्दै हिउँदे भण्डारण आयोजना र आन्तरिक औद्योगिक खपत किन उत्तिकै आवश्यक छ ? चर्चा गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'नेपालको तुलनात्मक लाभको मुख्य क्षेत्र जलविद्युत्ले देशलाई लोडसेडिङबाट बर्खे विद्युत् बचत र दक्षिण एसियाली क्षेत्रीय ऊर्जा व्यापारको नयाँ युगमा प्रवेश गराएको छ ।',
      sections: [
        {
          heading: '१. क्षेत्रीय विद्युत् व्यापारका उपलब्धि',
          points: [
            'भारतसँग १० वर्षमा १०,००० मेगावाट निर्यात सम्झौता तथा २०८१ असोज १७ को त्रिपक्षीय सम्झौताबाट भारतको ग्रिड हुँदै बङ्गलादेशमा ४० मेगावाट तेस्रो मुलुक निर्यातको ढोका खुल्नु ।',
            '४०० केभी न्यू बुटवल–गोरखपुरलगायत उच्च क्षमताका अन्तरदेशीय प्रसारण लाइन विस्तार ।',
          ],
        },
        {
          heading: '२. आन्तरिक खपत र जलाशययुक्त आयोजनाको अनिवार्यता',
          points: [
            'केवल कच्चा बिजुली निर्यात नगरी स्वदेशी उद्योग, विद्युतीय सवारी, हरित मल र भान्सा विद्युतीकरणमार्फत मूल्य अभिवृद्धि गर्ने ।',
            'हिउँदे आयात अन्त्य गर्न बुढीगण्डकी, दुधकोशीजस्ता जलाशययुक्त (Storage) आयोजना निर्माण गर्ने ।',
          ],
        },
      ],
      conclusion:
        'त्रिकोणात्मक निर्यातसँगै स्वदेशी औद्योगिक खपत र जलाशययुक्त जलविद्युत्को सन्तुलनले मात्र नेपालको ऊर्जा अर्थतन्त्र सुदृढ बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Cited India 10,000 MW framework, Bangladesh 40 MW third-country export, and 400 kV cross-border corridors.',
        ne: 'भारत १०,००० मेवा सम्झौता, बङ्गलादेश ४० मेवा निर्यात र ४०० केभी प्रसारण लाइन उल्लेख गरिएको ।',
      },
      {
        en: 'Balanced export against domestic industrial/EV consumption and winter storage projects.',
        ne: 'आन्तरिक औद्योगिक/EV खपत र हिउँदे जलाशय आयोजनाको महत्त्व समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-324',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Industrial Policy & Doing Business',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Reviving Nepal’s Manufacturing, SEZs & Ease of Doing Business',
      question:
        'Manufacturing’s share in Nepal’s GDP has stagnated near 5% while service imports swell. Diagnose why Special Economic Zones (SEZs) and domestic industries struggle to scale, and propose concrete regulatory and logistical reforms to improve Ease of Doing Business.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Sustainable middle-income transition requires dynamic industrial value creation rather than trading-house import dependence. Despite Industrial Enterprises Act 2076 and FITTA 2075, Nepal’s manufacturing share has declined below 6% of GDP.',
      sections: [
        {
          heading: '1. Bottlenecks Facing Manufacturing & SEZs',
          points: [
            'High logistics & energy unreliability: Landlocked transit costs, erratic industrial power quality, and high land acquisition prices make Nepali goods uncompetitive against Indian/Chinese imports.',
            'Underutilized SEZs (Bhairahawa, Simara): Unrealistic export-threshold mandates (initially 60–75%), unreliable dedicated power substations, and missing customs single-windows deterred tenants.',
            'Regulatory unpredictability: Frequent mid-year tariff/tax shifts, multi-agency approvals (DoI, Environment EIA, NRB profit repatriation delays), and complex exit/bankruptcy rules.',
          ],
        },
        {
          heading: '2. Ease of Doing Business & Industrial Revival Plan',
          points: [
            'True One-Stop Service Center (OSSC): Digitally integrate Industry registration, IEE/EIA time-bound clearances, tax PAN, and NRB automated repatriation under a single 15-day SLA.',
            'Reform SEZs & industrial corridors: Lower export thresholds further for import-substituting pioneer firms, cut industrial lease rents, and guarantee uninterrupted 33/132 kV substation power.',
            'Targeted comparative niches: Focus on cement/clinker, hydro-intensive green steel, herbal pharmaceuticals, processed orthodox tea/coffee/cardamom, and ICT engineering.',
          ],
        },
      ],
      conclusion:
        'Predictable fiscal policies, automated One-Stop clearances, and competitive logistics are essential to rebuild Nepal’s productive industrial base.',
    },
    ne: {
      title: 'उद्योग क्षेत्रको संकुचन, विशेष आर्थिक क्षेत्र (SEZ) र व्यवसायमैत्री वातावरण',
      question:
        'नेपालको कुल गार्हस्थ्य उत्पादनमा उत्पादनमूलक उद्योगको हिस्सा करिब ५ प्रतिशतमा खुम्चिनु र विशेष आर्थिक क्षेत्र (SEZ) पूर्ण क्षमतामा नचल्नुका कारणहरू विश्लेषण गर्दै व्यवसाय गर्ने सहजता (Ease of Doing Business) सुधारका ठोस उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'व्यापार–आयातमुखी अर्थतन्त्रबाट दिगो रोजगारी र उत्पादनमुखी समृद्धितर्फ जान सबल औद्योगिक आधार अनिवार्य छ । औद्योगिक व्यवसाय ऐन, २०७६ र FITTA २०७५ का बाबजुद नेपालको उत्पादन क्षेत्र ६ प्रतिशतमुनि झरेको छ ।',
      sections: [
        {
          heading: '१. औद्योगिकीकरण र SEZ का अवरोधहरू',
          points: [
            'उच्च पारवहन र जग्गा लागत: भूपरिवेष्टित ढुवानी खर्च, अनियमित औद्योगिक विद्युत् गुणस्तर र जग्गाको उच्च मूल्यले स्वदेशी उत्पादनको प्रतिस्पर्धात्मक क्षमता घट्नु ।',
            'SEZ (भैरहवा, सिमरा) असफलताका कारण: उच्च निर्यात बाध्यता, पर्याप्त विद्युत् सबस्टेसन नहुनु र भन्सार/सुविधा एकीकृत नहुँदा उद्योगी आकर्षित नहुनु ।',
            'नीतिगत अस्थिरता र प्रक्रियागत झन्झट: पटक–पटक कर दर फेरिनु, वातावरणीय मूल्याङ्कन (EIA) मा वर्षौँ लाग्नु र लाभांश फिर्ता लैजान झन्झट हुनु ।',
          ],
        },
        {
          heading: '२. व्यवसाय सहजता र औद्योगिक पुनरुत्थानका उपाय',
          points: [
            'वास्तविक एकल विन्दु सेवा केन्द्र (OSSC): उद्योग दर्ता, EIA, भन्सार र राष्ट्र बैङ्कको स्वीकृति एउटै डिजिटल पोर्टलबाट १५ दिनभित्र टुङ्ग्याउने बाध्यात्मक समयसीमा ।',
            'SEZ र औद्योगिक करिडोर सुधार: जग्गा भाडा सस्तो पार्ने, आन्तरिक बजार र निर्यात दुवैलाई सहुलियत तथा समर्पित विद्युत् आपूर्ति सुनिश्चित गर्ने ।',
            'तुलनात्मक लाभका उद्योग प्रवर्द्धन: सिमेन्ट, जडीबुटी औषधि, कृषि प्रशोधन (चिया, अलैँची, कफी) र सूचना प्रविधिमा लक्षित सहुलियत दिने ।',
          ],
        },
      ],
      conclusion:
        'स्थिर कर नीति, डिजिटल एकल विन्दु सेवा र सस्तो औद्योगिक पूर्वाधारले मात्र स्वदेशी तथा विदेशी औद्योगिक लगानी आकर्षित गर्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed ~5% GDP stagnation, SEZ export-threshold/power hurdles, land costs, and NRB/EIA delays.',
        ne: 'उद्योगको ~५% संकुचन, SEZ का सर्त र विद्युत्/जग्गा लागत तथा EIA/लाभांश झन्झट विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed time-bound digital OSSC, SEZ rent/power reform, and comparative-advantage industrial niches.',
        ne: 'डिजिटल एकल विन्दु सेवा, SEZ सुधार र तुलनात्मक लाभका उद्योग प्रवर्द्धन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-325',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Tourism & Regional Aviation',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Diversifying Nepal’s Tourism & Operationalizing Regional International Airports',
      question:
        'While Nepal hosts world-class Himalayan and heritage assets, tourism revenue lags behind regional peers. Suggest strategies to raise average tourist spending and operationalize Pokhara and Gautam Buddha (Bhairahawa) International Airports sustainably.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Tourism serves as Nepal’s cleanest foreign-exchange earner and rural employment multiplier, yet arrivals remain heavily concentrated in Kathmandu, Pokhara, and Sagarmatha/Annapurna trails with modest daily yield (~$40–45/day).',
      sections: [
        {
          heading: '1. Raising Length of Stay & High-Value Diversification',
          points: [
            'Expand beyond seasonal trekking: Promote Buddhist pilgrimage circuits (Lumbini–Tilaurakot–Ramagrama), Hindu spiritual circuits (Pashupati–Janakpur–Muktinath), MICE conferences, wellness/Ayurveda, and eco-homestays in Sudurpaschim and Karnali.',
            'Address aviation safety & infrastructure: Resolve EU Air Safety List (CAAN unbundling) and expedite highway upgrades (Mugling–Pokhara, Narayangadh–Butwal).',
          ],
        },
        {
          heading: '2. Activating Bhairahawa & Pokhara International Airports',
          points: [
            'Grant targeted landing/fuel fee waivers for international carriers, resolve cross-border ILS air-route negotiations with India, connect Bhairahawa directly to Southeast Asian Buddhist markets, and integrate airport shuttle/hospitality ecosystems.',
          ],
        },
      ],
      conclusion:
        'Solving EU aviation compliance, regional air-corridor diplomacy, and product diversification unlocks high-yield year-round tourism.',
    },
    ne: {
      title: 'पर्यटन विविधीकरण र क्षेत्रीय अन्तर्राष्ट्रिय विमानस्थलहरूको दिगो सञ्चालन',
      question:
        'विश्वस्तरीय हिमाली र सांस्कृतिक सम्पदा हुँदाहुँदै पनि नेपालको पर्यटन आय अपेक्षाकृत न्यून छ । पर्यटकको बसाइ अवधि तथा खर्च बढाउन र पोखरा तथा गौतम बुद्ध अन्तर्राष्ट्रिय विमानस्थल पूर्ण क्षमतामा सञ्चालन गर्न आवश्यक रणनीति सुझाउनुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'पर्यटन नेपालको प्रमुख विदेशी मुद्रा आर्जन र ग्रामीण रोजगारीको स्रोत भए तापनि हाल काठमाडौँ–पोखरा–सगरमाथामा मात्र सीमित हुँदा प्रतिपर्यटक दैनिक खर्च (~४०–४५ डलर) न्यून रहेको छ ।',
      sections: [
        {
          heading: '१. उच्च मूल्यको पर्यटन विविधीकरण',
          points: [
            'धार्मिक र सांस्कृतिक सर्किट: लुम्बिनी बौद्ध सर्किट, पशुपति–जनकपुर–मुक्तिनाथ धार्मिक पर्यटन, कर्णाली/सुदूरपश्चिम इको–पर्यटन, स्वास्थ्य/योग तथा MICE पर्यटन विस्तार गर्ने ।',
            'हवाई सुरक्षा र सडक सुधार: CAAN विभाजनमार्फत युरोपेली युनियन (EU) को हवाई सुरक्षा सूचीबाट बाहिर निस्कने र मुग्लिङ–पोखरा/बुटवल सडक छिटो सक्ने ।',
          ],
        },
        {
          heading: '२. पोखरा र भैरहवा विमानस्थल सञ्चालन उपाय',
          points: [
            'विदेशी वायुसेवालाई ल्यान्डिङ/इन्धन शुल्कमा विशेष छुट, भारतसँग कूटनीतिक पहल गरी भैरहवाको हवाई प्रवेश मार्ग/ILS स्वीकृति लिने तथा दक्षिण–पूर्वी एसियाली बौद्ध मुलुकसँग सिधा उडान जोड्ने ।',
          ],
        },
      ],
      conclusion:
        'हवाई सुरक्षा सुधार, कूटनीतिक हवाई मार्ग सहमति र वर्षैभरि चल्ने विविधीकृत पर्यटन उत्पादनले नेपालको पर्यटन अर्थतन्त्रलाई कायापलट गर्दछ ।',
    },
    rubric: [
      {
        en: 'Addressed high-yield tourism products, EU air-safety exit (CAAN unbundling), and road connectivity.',
        ne: 'धार्मिक/वेलनेस पर्यटन विविधीकरण, EU हवाई सूची निकास र सडक स्तरोन्नति समेटिएको ।',
      },
      {
        en: 'Proposed airline incentives and Indian airspace/ILS diplomacy for Bhairahawa and Pokhara airports.',
        ne: 'विमानस्थल शुल्क छुट र भारतसँग हवाई रुट/ILS कूटनीतिको उपाय सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-326',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Health Policy & Social Protection',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Universal Health Coverage, Social Health Insurance Crisis & Primary Care Reform',
      question:
        'Article 35 guarantees every Nepali citizen free basic healthcare and equal access to health services, yet out-of-pocket expenditure remains above 50%. Evaluate structural challenges in Nepal’s Social Health Insurance Program (HIB) and outline reforms toward Universal Health Coverage (UHC).',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Preventing catastrophic medical impoverishment is central to Article 35 and SDG 3.8 (Universal Health Coverage). Although Nepal’s Health Insurance Act 2074 expanded coverage across all 77 districts, high dropout rates, delayed hospital reimbursements, and under-resourced Basic Health Service Centers threaten financial sustainability.',
      sections: [
        {
          heading: '1. Structural Crisis in Health Insurance & Healthcare Access',
          points: [
            'Adverse selection & dropout (~40% non-renewal): Voluntary enrollment leads mainly chronically ill households to join, while healthy families exit due to long queues, medicine stockouts, and weak referral compliance.',
            'Claim fraud & reimbursement backlog: Weak digital verification strains the Health Insurance Board (HIB), leaving teaching/public hospitals unpaid for months and forcing them to suspend insured services.',
            'Urban-rural specialist divide: Palika-level 5–15 bed hospitals lack doctors, diagnostic labs, and reliable essential drugs, pushing rural patients into costly private urban hospitals.',
          ],
        },
        {
          heading: '2. Pathway Toward Sustainable UHC',
          points: [
            'Mandatory progressive enrollment: Make health insurance compulsory across all formal public/private employees (deducted at payroll) and integrate fragmented vertical medical subsidies (bipanna nagarik, SSF, civil servant funds) into one single risk-pooling HIB fund.',
            'Digital claims & e-pharmacy discipline: Deploy real-time biometric NID verification, DRG/package pricing caps, and automated 30-day claim settlement.',
            'Strengthen Primary Health Care: Operationalize functional palika hospitals with bonded MDGP/specialist rotations, telemedicine, and assured supply chains for free basic medicines.',
          ],
        },
      ],
      conclusion:
        'Consolidating fragmented health funds into a mandatory HIB pool backed by capable municipal primary hospitals is essential to cut out-of-pocket medical poverty.',
    },
    ne: {
      title: 'सर्वव्यापी स्वास्थ्य पहुँच (UHC), स्वास्थ्य बीमा सुधार र आधारभूत स्वास्थ्य सेवा',
      question:
        'संविधानको धारा ३५ ले निःशुल्क आधारभूत स्वास्थ्य सेवाको हक प्रत्याभूत गरे पनि नागरिकको खल्तीबाट हुने खर्च (Out-of-Pocket) ५० प्रतिशतमाथि छ । नेपालको स्वास्थ्य बीमा कार्यक्रमका संरचनात्मक समस्या मूल्याङ्कन गर्दै सर्वव्यापी स्वास्थ्य पहुँच (UHC) हासिल गर्ने सुधारका उपाय प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'औषधोपचारका कारण नागरिक गरिबीको रेखामुनि झर्न नदिन धारा ३५ र दिगो विकास लक्ष्य ३.८ ले सर्वव्यापी स्वास्थ्य पहुँच (UHC) को परिकल्पना गरेका छन् । स्वास्थ्य बीमा ऐन, २०७४ देशभर लागू भए पनि नवीकरण घट्नु र भुक्तानी रोकिनु गम्भीर चुनौती बनेको छ ।',
      sections: [
        {
          heading: '१. स्वास्थ्य बीमा र सेवा पहुँचका संरचनात्मक समस्या',
          points: [
            'प्रतिकूल छनोट र उच्च ड्रपआउट: ऐच्छिक आबद्धताका कारण दीर्घरोगी मात्र आबद्ध हुने तर औषधि अभाव र लामो लाइनले स्वस्थ परिवारले नवीकरण नगर्ने समस्या ।',
            'दाबी भुक्तानी बक्यौता र दुरुपयोग: कमजोर डिजिटल परीक्षणका कारण स्वास्थ्य बीमा बोर्ड (HIB) मा अनावश्यक दाबी बढ्नु र अस्पताललाई समयमै भुक्तानी नहुँदा सेवा बन्द हुने स्थिति ।',
            'ग्रामीण जनशक्ति र पूर्वाधार कमी: स्थानीय ५–१५ शय्याका अस्पतालमा चिकित्सक, प्रयोगशाला र निःशुल्क औषधिको नियमित आपूर्ति नहुँदा निजी अस्पतालमा महँगो खर्च व्यहोर्नुपरेको ।',
          ],
        },
        {
          heading: '२. दिगो UHC निर्माणका सुधार उपाय',
          points: [
            'अनिवार्य आबद्धता र एकीकृत कोष: औपचारिक क्षेत्र, सरकारी कर्मचारी, SSF र विपन्न नागरिक उपचार कोषलाई एउटै जोखिम–साझेदारी स्वास्थ्य बीमा कोषमा गाभेर अनिवार्य बनाउने ।',
            'डिजिटल दाबी र ३० दिने फछ्र्योट: राष्ट्रिय परिचयपत्र र बायोमेट्रिकमा आधारित वास्तविक समय दाबी परीक्षण तथा प्याकेज दर सीमा लागू गर्ने ।',
            'आधारभूत अस्पताल सुदृढीकरण: पालिका अस्पतालमा विशेषज्ञ रोटेसन, टेलिमेडिसिन र गुणस्तरीय निःशुल्क औषधि आपूर्ति सुनिश्चित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'छरिएका स्वास्थ्य सहायता कोषहरूको एकीकरण, अनिवार्य बीमा र सक्षम स्थानीय आधारभूत अस्पतालबाट मात्र नागरिकको उपचार खर्च आधाभन्दा कम झार्न सकिन्छ ।',
    },
    rubric: [
      {
        en: 'Cited Art. 35, >50% OOP spending, adverse selection/dropout in HIB, and claim reimbursement delays.',
        ne: 'धारा ३५, ५०% माथिको खल्ती खर्च, स्वास्थ्य बीमाको प्रतिकूल छनोट र दाबी भुक्तानी ढिलाइ विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed mandatory formal-sector enrollment, single risk-pool consolidation, digital claims, and palika hospital staffing.',
        ne: 'अनिवार्य बीमा, छरिएका कोष एकीकरण, डिजिटल दाबी र पालिका अस्पताल सुदृढीकरण सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-327',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Education & Human Capital',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Public Education Quality, TVET Skills Alignment & Higher-Education Reform',
      question:
        'Why do public community schools and universities struggle with declining enrollment and skill mismatches despite absorbing substantial public budgets? Suggest priority structural reforms.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Human capital quality determines Nepal’s transition toward a productivity-driven economy. Yet a stark two-tier divide persists between underperforming public community schools and costly private academies alongside massive undergraduate migration abroad.',
      sections: [
        {
          heading: '1. Core Educational Bottlenecks',
          points: [
            'School politicization & accountability gap: Teacher absenteeism, partisan union interference, outdated pedagogy, and local-federal confusion over Schedule 8 school management.',
            'Higher-ed & TVET mismatch: Delayed exam/result cycles, theoretical rote curricula disconnected from industry/ICT demand, and weak CTEVT apprenticeship pipelines.',
          ],
        },
        {
          heading: '2. Priority Turnaround Measures',
          points: [
            'Enforce Headmaster performance contracts and Depoliticized Teacher Licensing; introduce STEM/digital smart labs; synchronize university academic calendars strictly; and expand industry-co-designed TVET dual apprenticeships.',
          ],
        },
      ],
      conclusion:
        'Depoliticizing school leadership, honoring university exam calendars, and scaling industry-linked TVET rebuild public trust in Nepal’s classrooms.',
    },
    ne: {
      title: 'सामुदायिक शिक्षाको गुणस्तर, प्राविधिक शिक्षा (TVET) र उच्च शिक्षा सुधार',
      question:
        'ठूलो सरकारी बजेट खर्च हुँदाहुँदै पनि सामुदायिक विद्यालय र स्वदेशी विश्वविद्यालयमा विद्यार्थी घट्नु र सीप असन्तुलन देखिनुका कारणहरू औँल्याउँदै प्राथमिकताका सुधार उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'उत्पादनशील अर्थतन्त्रका लागि गुणस्तरीय मानव पुँजी निर्माण अनिवार्य छ । तर नेपालमा सामुदायिक र निजी शिक्षाबीचको खाडल गहिरिँदो छ भने उच्च शिक्षामा अनियमित शैक्षिक क्यालेन्डरले युवा विदेश पलायन बढाएको छ ।',
      sections: [
        {
          heading: '१. शिक्षा क्षेत्रका प्रमुख समस्या',
          points: [
            'विद्यालय राजनीतीकरण र जवाफदेहिता अभाव: दलीय शिक्षक राजनीति, परम्परागत शिक्षण विधि र अनुसूची ८ अनुसार स्थानीय तहको विद्यालय व्यवस्थापन अस्पष्टता ।',
            'उच्च र प्राविधिक शिक्षामा बेमेल: परीक्षा र नतिजा प्रकाशनमा महिनौँ ढिलाइ, बजारले खोज्ने डिजिटल/औद्योगिक सीप नहुनु र CTEVT को कमजोर प्रशिक्षार्थी (Apprenticeship) अभ्यास ।',
          ],
        },
        {
          heading: '२. प्राथमिकताका सुधार उपाय',
          points: [
            'प्रधानाध्यापकसँग नतिजामूलक कार्यसम्पादन सम्झौता, विद्यालयलाई दलीय राजनीतिमुक्त क्षेत्र घोषणा, STEM/डिजिटल शिक्षण, विश्वविद्यालयको कठोर शैक्षिक क्यालेन्डर र उद्योगसँग सहकार्यमा आधारित TVET विस्तार ।',
          ],
        },
      ],
      conclusion:
        'शिक्षण संस्थाको गैर–राजनीतीकरण, समयबद्ध विश्वविद्यालय परीक्षा र रोजगारमूलक प्राविधिक सीप विस्तारले स्वदेशी शिक्षामा आकर्षण फर्काउँदछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed public school politicization, two-tier divide, delayed university calendars, and TVET mismatch.',
        ne: 'विद्यालय राजनीतीकरण, दुई–तह खाडल, विश्वविद्यालय क्यालेन्डर ढिलाइ र सीप बेमेल औँल्याइएको ।',
      },
      {
        en: 'Recommended principal contracts, depoliticization, strict academic calendars, and dual TVET apprenticeships.',
        ne: 'प्रअ कार्यसम्पादन सम्झौता, राजनीतिमुक्त विद्यालय र उद्योग–आबद्ध TVET सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-328',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Labor Market & Social Security',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal Living Standards Survey IV (NLSS-IV)',
    sourcePath: 'https://giwmscdnone.gov.np/media/app/public/36/posts/1719375782_27.pdf',
    en: {
      title: 'Formalizing Nepal’s Informal Economy & Expanding the Social Security Fund (SSF)',
      question:
        'Over 80% of Nepal’s workforce operates in the informal economy without pensions, workplace injury cover, or legal job security. Analyze barriers to expanding the Contribution-Based Social Security Fund (SSF) across informal, gig, and migrant workers.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Despite progressive Labor Act 2074 and Contribution-Based Social Security Act 2074 reforms, Nepal’s labor market remains overwhelmingly informal (NLFS estimates ~84.6% informal employment), leaving millions vulnerable to old-age poverty and workplace shocks.',
      sections: [
        {
          heading: '1. Barriers to SSF Enrollment & Formalization',
          points: [
            'Employer & employee hesitation: Small enterprises fear the 20% employer + 11% employee (total 31%) payroll contribution raises compliance costs, while workers distrust rigid age-60 pension lock-in compared to immediate Provident Fund withdrawals.',
            'Informal & gig complexity: Daily-wage construction laborers, domestic workers, agricultural hands, and ride-hailing/delivery gig workers lack fixed monthly employers to split contributions.',
            'Migrant & self-employed outreach gaps: Even after launching overseas migrant SSF schemes (2079/80 BS), digital literacy and banking-friction hurdles limit sustained renewals.',
          ],
        },
        {
          heading: '2. Inclusive Formalization & SSF Expansion Strategy',
          points: [
            'Flexible co-contribution & micro-wallets: Replace rigid 31% corporate-only templates with tiered micro-contributions for informal/gig workers matched by palika/federal co-subsidies and seamless mobile-wallet/Nagarik App payments.',
            'Enforce minimum formal registration: Tie municipal business renewals, public construction contracts, and e-GP tenders strictly to verified SSF worker enrollment.',
            'Trust & portability reforms: Preserve partial emergency/housing loan access, merge overlapping retirement funds (EPF/CIT/SSF harmonization), and build bilateral social security portability agreements with GCC/Malaysia/Korea destinations.',
          ],
        },
      ],
      conclusion:
        'Flexible digital micro-contributions, municipal contract enforcement, and migrant portability can transform SSF from a formal-enclave scheme into universal worker dignity.',
    },
    ne: {
      title: 'अनौपचारिक श्रम क्षेत्रको औपचारिकीकरण र योगदानमा आधारित सामाजिक सुरक्षा कोष (SSF)',
      question:
        'नेपालको ८० प्रतिशतभन्दा बढी श्रमशक्ति अनौपचारिक क्षेत्रमा रहेकाले निवृत्तिभरण र कार्यस्थल सुरक्षाबाट वञ्चित छ । अनौपचारिक, गिग (Gig) र वैदेशिक श्रमिकलाई योगदानमा आधारित सामाजिक सुरक्षा कोष (SSF) मा समेट्ने अवरोध र विस्तार रणनीति विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'श्रम ऐन, २०७४ र योगदानमा आधारित सामाजिक सुरक्षा ऐन, २०७४ जारी भए तापनि नेपालको झन्डै ८४ प्रतिशत रोजगारी अनौपचारिक रहँदा लाखौँ श्रमिक सामाजिक सुरक्षाको दायराबाहिर छन् ।',
      sections: [
        {
          heading: '१. SSF विस्तार र औपचारिकीकरणका अवरोध',
          points: [
            '३१ प्रतिशत योगदानको बोझ र विश्वासको कमी: रोजगारदाताको २०% र श्रमिकको ११% योगदान साना उद्यमका लागि महँगो लाग्नु तथा ६० वर्षपछि मात्र पेन्सन पाउने व्यवस्थाप्रति श्रमिकमा हिचकिचाहट ।',
            'अनौपचारिक र गिग श्रमिकको अनियमित आय: दैनिक ज्यालादारी, घरेलु श्रमिक र राइड–सेयरिङ गिग श्रमिकको नियमित मासिक रोजगारदाता नहुनु ।',
            'वैदेशिक श्रमिक आबद्धतामा निरन्तरताको कमी: डिजिटल भुक्तानी र नवीकरण झन्झटले योगदान टुट्नु ।',
          ],
        },
        {
          heading: '२. समावेशी विस्तारका व्यावहारिक उपाय',
          points: [
            'लचकदार सूक्ष्म–योगदान र सरकारी सह–लगानी: अनौपचारिक र गिग श्रमिकका लागि सानो र लचकदार किस्तामा पालिका/संघीय सरकारको समपूरक अनुदान तथा मोबाइल वालेट/नागरिक एप भुक्तानी जोड्ने ।',
            'ठेक्का र नवीकरणमा आबद्धता: सरकारी निर्माण ठेक्का (e-GP) र व्यवसाय दर्ता नवीकरणमा श्रमिकको SSF आबद्धता अनिवार्य गर्ने ।',
            'सुविधा आकर्षण र समन्वय: बीचमा आकस्मिक सापटी सुविधा, EPF/CIT/SSF बीच सामञ्जस्य तथा गन्तव्य मुलुकहरूसँग सामाजिक सुरक्षा हस्तान्तरणीय (Portability) सम्झौता गर्ने ।',
          ],
        },
      ],
      conclusion:
        'लचकदार डिजिटल योगदान, सरकारी ठेक्कामा अनिवार्य आबद्धता र वैदेशिक श्रमिक समेट्ने नीतिले मात्र सामाजिक सुरक्षा कोषलाई सर्वव्यापी बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Cited ~84% informal workforce context, 31% (20+11) SSF friction, lock-in hesitancy, and gig/migrant gaps.',
        ne: '~८४% अनौपचारिक श्रम, ३१% योगदान झन्झट, पेन्सन अविश्वास र गिग/वैदेशिक श्रमिक समस्या विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed tiered micro-contributions with local subsidies, e-GP contract mandates, and migrant portability.',
        ne: 'लचकदार सूक्ष्म–योगदान, सरकारी ठेक्का सर्त र वैदेशिक पोर्टेबिलिटी सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-329',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Himalayan Climate Diplomacy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Bimonthly Issue #256 — DoIB Current Affairs Digest',
    sourcePath: 'https://giwmscdnone.gov.np/media/pdf_upload/Nepal%20Bimonthly_%20256_Final%20For%20Web_nutxxqx.pdf',
    en: {
      title: 'Himalayan Glacial Melt, GLOFs & Mountain Climate Diplomacy (Loss & Damage)',
      question:
        'Despite contributing under 0.1% of global greenhouse emissions, Nepal’s Himalayas warm faster than the global average. Highlight Glacial Lake Outburst Flood (GLOF) threats and explain how Nepal should champion Mountain Diplomacy for Loss and Damage financing.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'As the "Water Tower of Asia" (Hindu Kush Himalaya), Nepal faces severe non-linear climate shocks—from accelerating glacial melt and Thame-style GLOFs to erratic cloudbursts—demanding climate justice in global negotiations.',
      sections: [
        {
          heading: '1. Cryosphere & GLOF Vulnerability',
          points: [
            'Over 20+ critical high-risk glacial lakes (e.g., Imja, Tsho Rolpa, Thulagi) threaten downstream hydropower stations, bridges, and mountain settlements with catastrophic sudden floods and debris flows.',
          ],
        },
        {
          heading: '2. Mountain Climate Diplomacy & Loss and Damage',
          points: [
            'Lead a Mountain Coalition at UNFCCC COP summits (building on COP28–30 Mountain Agenda recognition) to unlock grant-based (not debt-adding loan) allocations from the Loss and Damage Fund and Green Climate Fund.',
            'Combine satellite/sensor early-warning systems and lake-lowering engineering with empirical loss-quantification registries for climate compensation claims.',
          ],
        },
      ],
      conclusion:
        'Evidence-backed damage documentation and unified Himalayan advocacy convert climate vulnerability into grant-based adaptation finance.',
    },
    ne: {
      title: 'हिमाली हिमनदी पग्लने समस्या (GLOF) र पर्वतीय जलवायु कूटनीति',
      question:
        'विश्व हरितगृह ग्यास उत्सर्जनमा ०.१ प्रतिशतभन्दा कम योगदान भए पनि नेपालका हिमाल विश्व औसतभन्दा छिटो तातिरहेका छन् । हिमताल विस्फोट (GLOF) जोखिम औँल्याउँदै हानि तथा नोक्सानी (Loss & Damage) वित्त प्राप्तिका लागि नेपालको पर्वतीय कूटनीति चर्चा गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'हिन्दुकुश–हिमालय क्षेत्रको प्रमुख जलभण्डार नेपाल हाल थामे बाढीजस्ता आकस्मिक हिमताल विस्फोट (GLOF) र अतिवृष्टिको उच्च जोखिममा छ, जसले जलवायु न्यायको कूटनीतिलाई अपरिहार्य बनाएको छ ।',
      sections: [
        {
          heading: '१. हिमताल विस्फोट (GLOF) र तटीय जोखिम',
          points: [
            'इम्जा, च्छो रोल्पा, थुलागीजस्ता २० भन्दा बढी उच्च जोखिमयुक्त हिमतालहरूले तल्लो तटीय बस्ती, जलविद्युत् आयोजना र पुलहरूमा विनाशकारी बाढीको खतरा बढाएका छन् ।',
          ],
        },
        {
          heading: '२. पर्वतीय जलवायु कूटनीति र हानि–नोक्सानी वित्त',
          points: [
            'COP सम्मेलनहरूमा पर्वतीय मुलुकहरूको गठबन्धन नेतृत्व गर्दै ऋणको सट्टा अनुदानमा आधारित Loss & Damage र Green Climate Fund प्राप्त गर्न वैज्ञानिक क्षतिको अभिलेख र पूर्वसूचना प्रविधि सशक्त बनाउने ।',
          ],
        },
      ],
      conclusion:
        'तथ्यपरक जलवायु क्षति अभिलेख र सक्रिय पर्वतीय कूटनीतिबाट अनुदानमुखी जलवायु वित्त र हिमाली सुरक्षा सुनिश्चित गर्न सकिन्छ ।',
    },
    rubric: [
      {
        en: 'Cited GLOF risks (Imja, Tsho Rolpa, Thame-type events) threatening downstream hydro and settlements.',
        ne: 'इम्जा, च्छो रोल्पा, थामेजस्ता GLOF जोखिम र पूर्वाधार क्षति उल्लेख गरिएको ।',
      },
      {
        en: 'Emphasized grant-based (non-loan) Loss & Damage access, Mountain Coalition leadership, and empirical damage data.',
        ne: 'ऋणमुक्त अनुदान Loss & Damage वित्त, पर्वतीय गठबन्धन र क्षति तथ्याङ्क कूटनीति समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-330',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Urban Environment & Mobility',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal Parichaya: Physical Geography & Ecological Belts',
    sourcePath: '/materials/nepal-parichaya-geography.pdf',
    en: {
      title: 'Urban Air Pollution, Solid Waste & Public Transport Reform in Nepal’s Cities',
      question:
        'Kathmandu Valley and emerging Terai cities regularly record hazardous PM2.5 air quality alongside chronic solid-waste crises. Diagnose the systemic sources of urban pollution and propose an integrated clean-mobility and circular-waste framework.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Rapid, unplanned urbanization has turned Nepal’s bowl-shaped Kathmandu Valley and border cities into acute public-health hotspots—driven by aging diesel fleets, brick kilns, road dust, open waste burning, and unscientific landfills.',
      sections: [
        {
          heading: '1. Drivers of Urban Air & Waste Crises',
          points: [
            'Air pollution drivers: Old uninspected diesel trucks/buses (>20-year phaseout gaps), poor road-excavation coordination (KUKL/NEA/Telecom), winter agro-residue/waste burning, and unmonitored industrial/brick emissions.',
            'Solid waste & river degradation: Mixing organic and hazardous hospital/plastic waste at source creates repeated Bancharedanda/Sisdol landfill protests while untreated sewage turns urban rivers (Bagmati, Bishnumati) toxic.',
          ],
        },
        {
          heading: '2. Integrated Clean-Mobility & Circular-Waste Strategy',
          points: [
            'Mass electric public transit: Replace fragmented microbus syndicates with dedicated-lane Electric Bus Rapid Transit (BRT) and unified contactless smart-card ticketing alongside strict Euro-VI/green-sticker tailpipe testing.',
            'Mandatory source segregation & Waste-to-Energy: Enforce household wet/dry waste separation across wards—converting 65%+ organic municipal waste into industrial compost/biogas and recycling plastics under Extended Producer Responsibility (EPR).',
            'Metro coordination & green belts: Operationalize a unified Valley Transport & Waste Authority uniting Kathmandu, Lalitpur, and Bhaktapur municipalities alongside urban parks and roadside dust vacuuming.',
          ],
        },
      ],
      conclusion:
        'Reliable electric mass transit, strict dust/brick regulation, and source-segregated circular waste management are indispensable for livable Nepali cities.',
    },
    ne: {
      title: 'सहरी वायु प्रदूषण, फोहोर व्यवस्थापन र स्वच्छ सार्वजनिक यातायात सुधार',
      question:
        'काठमाडौँ उपत्यका र तराईका सहरहरूमा खतरनाक वायु प्रदूषण (PM2.5) र फोहोरमैला सङ्कट दोहोरिनुका प्रणालीगत कारणहरू विश्लेषण गर्दै स्वच्छ सहरी यातायात र चक्रीय फोहोर व्यवस्थापनको एकीकृत ढाँचा प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'अव्यवस्थित सहरीकरणसँगै कचौरा आकारको काठमाडौँ उपत्यका र तराईका सहरहरू थोत्रा सवारी, धुलो, इँटाभट्टा र खुला फोहोर दहनका कारण गम्भीर जनस्वास्थ्य जोखिममा परेका छन् ।',
      sections: [
        {
          heading: '१. वायु प्रदूषण र फोहोर सङ्कटका कारणहरू',
          points: [
            'प्रदूषणका स्रोत: पुराना डिजेल सवारीको कमजोर प्रदूषण जाँच, सडक खन्ने निकाय (KUKL/विद्युत्/टेलिकम) बीच समन्वय अभावले उड्ने धुलो, इँटाभट्टा र फोहोर/पराल डढाउने प्रवृत्ति ।',
            'फोहोर र नदी प्रदूषण: घरमै कुहिने र नकुहिने फोहोर नछुट्याई बञ्चरेडाँडामा थुपार्दा स्थानीय विरोध हुनु तथा ढल सिधै बागमती/विष्णुमती नदीमा मिसाइनु ।',
          ],
        },
        {
          heading: '२. स्वच्छ यातायात र चक्रीय फोहोर समाधान',
          points: [
            'विद्युतीय सामूहिक यातायात: साना गाडीको सट्टा समर्पित लेनसहित ठूला विद्युतीय बस (BRT), एकीकृत स्मार्ट कार्ड र कडा सवारी प्रदूषण परीक्षण लागू गर्ने ।',
            'स्रोतमा वर्गीकरण र बायोग्यास/कम्पोस्ट: घरबाटै कुहिने (६५%+) र नकुहिने फोहोर अलग गरी मल र बायोग्यास बनाउने तथा उत्पादकको विस्तारित दायित्व (EPR) लागू गर्ने ।',
            'महानगर समन्वय प्राधिकरण: उपत्यकाका सबै पालिका समेट्ने एकीकृत यातायात तथा फोहोर प्राधिकरण र हरित क्षेत्र विस्तार गर्ने ।',
          ],
        },
      ],
      conclusion:
        'विद्युतीय सामूहिक यातायात, धुलो नियन्त्रण र स्रोतमै फोहोर वर्गीकरणको चक्रीय प्रणालीले मात्र नेपाली सहरहरूलाई बस्नयोग्य र स्वस्थ बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed diesel fleet, inter-utility road dust, brick kilns, open burning, and unsegregated landfill conflicts.',
        ne: 'डिजेल सवारी, निकाय समन्वयहीन सडक धुलो, इँटाभट्टा र अवर्गीकृत फोहोर ल्यान्डफिल विवाद विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed electric mass transit (BRT), source segregation/composting/EPR, and metro authority coordination.',
        ne: 'विद्युतीय BRT, स्रोतमै वर्गीकरण/कम्पोस्ट/EPR र एकीकृत महानगर समन्वय सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-331',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Capital Market & Infrastructure Finance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 (Ministry of Finance)',
    sourcePath: ECON_SURVEY_PDF,
    en: {
      title: 'Deepening Nepal’s Capital Market (NEPSE/SEBON) & Infrastructure Bonds',
      question:
        'Why is Nepal’s capital market (NEPSE) overly dominated by banking and hydropower scrips with high retail speculation? Suggest reforms to diversify instruments into green/municipal bonds and institutional investment.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Long-gestation infrastructure cannot rely solely on short-term commercial bank deposits. A deep, well-regulated capital market channels long-term domestic savings and diaspora capital directly into productive real-sector enterprises.',
      sections: [
        {
          heading: '1. Structural Skew & Surveillance Gaps',
          points: [
            'Sector concentration & speculation: Over 60% of NEPSE market capitalization lies in BFIs/insurance/hydro while manufacturing, IT, and tourism companies stay unlisted; weak insider-trading enforcement fuels retail herd volatility.',
          ],
        },
        {
          heading: '2. Market Deepening & Governance Reforms',
          points: [
            'Expand instruments & real-sector listings: Operationalize SME platforms, Green/Municipal Infrastructure Bonds, REITs, and book-building IPO pricing to attract industrial and tech firms.',
            'Strengthen institutional depth & SEBON oversight: Bring EPF/CIT/Insurance funds stably into long-term debt/equity, deploy automated insider-trading surveillance, and allow NRN portfolio investment channels.',
          ],
        },
      ],
      conclusion:
        'Diversified bond instruments, automated SEBON surveillance, and real-sector IPO incentives transform NEPSE into an engine of long-term capital formation.',
    },
    ne: {
      title: 'नेपालको पुँजी बजार सुदृढीकरण, पूर्वाधार बन्ड र नियामक सुधार',
      question:
        'नेपालको सेयर बजार (NEPSE) बैङ्किङ र जलविद्युत् क्षेत्रमा मात्र सीमित हुनु तथा अस्वाभाविक सट्टाबाजी देखिनुका कारण स्पष्ट पार्दै हरित/पूर्वाधार बन्ड, वास्तविक क्षेत्रका कम्पनी र संस्थागत लगानी बढाउने उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'दीर्घकालीन पूर्वाधार विकासका लागि बैङ्कको अल्पकालीन निक्षेप मात्र पर्याप्त हुँदैन; यसका लागि गहिरो र विश्वसनीय पुँजी बजार आवश्यक हुन्छ ।',
      sections: [
        {
          heading: '१. पुँजी बजारका संरचनात्मक कमजोरी',
          points: [
            'क्षेत्रगत असन्तुलन र भित्री कारोबार: NEPSE मा बैङ्क, बीमा र जलविद्युत्को उच्च हिस्सा हुँदा उद्योग, आईटी र पर्यटन क्षेत्र समेटिन नसक्नु तथा कमजोर निगरानीले सट्टाबाजी बढ्नु ।',
          ],
        },
        {
          heading: '२. विविधीकरण र सुधारका उपाय',
          points: [
            'नयाँ उपकरण र वास्तविक क्षेत्र: हरित/पूर्वाधार बन्ड, नगरपालिका ऋणपत्र, SME प्लेटफर्म र बुक–बिल्डिङ प्रणालीमार्फत उत्पादनमूलक तथा आईटी कम्पनी भित्र्याउने ।',
            'संस्थागत लगानी र SEBON कडाइ: नागरिक लगानी कोष, कर्मचारी सञ्चय कोष र NRN लगानी आकर्षित गर्दै स्वचालित Insider-Trading निगरानी प्रणाली लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'वास्तविक क्षेत्रका कम्पनीको सूचीकरण, पूर्वाधार बन्ड र कडा नियामक निगरानीले पुँजी बजारलाई दीर्घकालीन विकासको आधार बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Identified BFI/hydro concentration, missing real/IT firms, and speculative insider-trading gaps.',
        ne: 'बैङ्क/जलविद्युत् प्रभुत्व, वास्तविक क्षेत्र अभाव र भित्री कारोबार जोखिम औँल्याइएको ।',
      },
      {
        en: 'Proposed green/municipal infrastructure bonds, book-building, NRN inflows, and automated surveillance.',
        ne: 'हरित/पूर्वाधार बन्ड, बुक–बिल्डिङ, NRN लगानी र स्वचालित निगरानी सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-332',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Foreign Policy & Geopolitics',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Geopolitical Balancing: Equidistant Diplomacy & Strategic Autonomy',
      question:
        'Situated between rising Asian giants India and China while engaging major Western partners (such as MCC/US and EU), how should Nepal operationalize its constitutional foreign policy principles (Article 51(m)) to protect strategic autonomy and advance economic diplomacy?',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Coined by Prithvi Narayan Shah as "a yam between two boulders," Nepal’s geography requires astute, non-aligned statecraft. Article 51(m) anchors foreign policy in the UN Charter, Non-Alignment, Panchsheel, international law, and sovereign equality.',
      sections: [
        {
          heading: '1. Emerging Geopolitical Pressures',
          points: [
            'Competing strategic initiatives: Navigating China’s Belt and Road Initiative (BRI/GDI) alongside US/Western Indo-Pacific engagements (MCC) and India’s "Neighborhood First" regional security sensitivities without alienating any partner.',
            'Domestic polarization: Partisan inconsistency in foreign agreements erodes diplomatic credibility and delays strategic infrastructure.',
          ],
        },
        {
          heading: '2. Operationalizing Strategic Autonomy & Economic Diplomacy',
          points: [
            'Issue-based national consensus: Build bipartisan foreign-policy continuity around sovereign equality, refusing military alliances while welcoming strictly commercial, non-debt-trap connectivity.',
            'Balanced neighborhood trust: Reassure both India and China that Nepali soil will never be used against either neighbor’s legitimate security, while pursuing diplomatic border resolution (Lipulekh–Kalapani–Limpiyadhura) via dialogue.',
            'Development & transit leverage: Convert "landlocked" vulnerability into "land-linked" advantage by operationalizing cross-border railways, ICPs, dry ports, and transparent grant/concessional financing aligned strictly to Nepal’s 16th Plan priorities.',
          ],
        },
      ],
      conclusion:
        'Consistent bipartisan foreign policy grounded in Panchsheel, non-alignment, and debt-prudent economic diplomacy converts Nepal’s sensitive geography into an asset.',
    },
    ne: {
      title: 'भूराजनीतिक सन्तुलन, असंलग्न कूटनीति र रणनीतिक स्वायत्तता (धारा ५१(ड))',
      question:
        'भारत र चीनजस्ता उदीयमान छिमेकी तथा पश्चिमी साझेदारहरू (MCC/EU आदि) बीच अवस्थित नेपालले संविधानको धारा ५१(ड) का परराष्ट्र नीति सिद्धान्तअनुसार रणनीतिक स्वायत्तता जोगाउँदै आर्थिक कूटनीति कसरी सञ्चालन गर्नुपर्दछ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'पृथ्वीनारायण शाहको "दुई ढुङ्गाबीचको तरुल" सन्दर्भदेखि आजको बहुध्रुवीय विश्वसम्म नेपालको भूराजनीति अत्यन्त संवेदनशील छ । धारा ५१(ड) ले संयुक्त राष्ट्रसंघको बडापत्र, पञ्चशील, असंलग्नता र पारस्परिक लाभलाई परराष्ट्र नीतिको आधार बनाएको छ ।',
      sections: [
        {
          heading: '१. समसामयिक भूराजनीतिक चुनौतीहरू',
          points: [
            'प्रतिस्पर्धी शक्ति पहलहरू: चीनको BRI र अमेरिका/पश्चिमा मुलुकको MCC जस्ता पहल तथा भारतको क्षेत्रीय सुरक्षा संवेदनशीलताबीच सन्तुलन कायम गर्ने जटिलता ।',
            'आन्तरिक राजनीतिक मतभेद: सरकारपिच्छे फेरिने परराष्ट्र व्यवहारले अन्तर्राष्ट्रिय विश्वसनीयता कमजोर पार्नु ।',
          ],
        },
        {
          heading: '२. रणनीतिक स्वायत्तता र आर्थिक कूटनीतिको मार्गचित्र',
          points: [
            'राष्ट्रिय सहमति र असंलग्नता: सैन्य गठबन्धनबाट पूर्ण टाढा रहँदै नेपालको १६औँ योजना अनुकूल ऋण–पासोमुक्त आर्थिक साझेदारी मात्र स्वीकार गर्ने दलीय सहमति ।',
            'छिमेकी विश्वास र सीमा कूटनीति: नेपाली भूमि कुनै छिमेकीविरुद्ध प्रयोग हुन नदिने स्पष्ट प्रतिबद्धता र लिपुलेक–कालापानी–लिम्पियाधुरा जस्ता सीमा विवाद कूटनीतिक वार्ताबाट सुल्झाउने ।',
            'भूपरिवेष्टितबाट भूजडित (Land-Linked): दुवै छिमेकीसँगका सुक्खा बन्दरगाह, रेल, ऊर्जा र पारवहन सञ्जाललाई राष्ट्रहितमा उपयोग गर्ने ।',
          ],
        },
      ],
      conclusion:
        'दलीय सहमति, पञ्चशीलमा आधारित सन्तुलित कूटनीति र राष्ट्रिय प्राथमिकताअनुकूलको आर्थिक साझेदारीले मात्र नेपालको रणनीतिक स्वायत्तता सुरक्षित राख्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Cited Art. 51(m) (Panchsheel, Non-Alignment, UN Charter) and strategic balancing across India, China, and Western partners.',
        ne: 'धारा ५१(ड) का पञ्चशील/असंलग्नता र भारत–चीन–पश्चिमा सन्तुलनको भूराजनीतिक सन्दर्भ उल्लेख गरिएको ।',
      },
      {
        en: 'Emphasized bipartisan foreign-policy consensus, debt-prudent infrastructure screening, diplomatic border resolution, and land-linked transit.',
        ne: 'दलीय सहमति, ऋण–पासोमुक्त परियोजना, कूटनीतिक सीमा समाधान र भूजडित पारवहन रणनीति समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-333',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'IT Services & Digital Economy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'Scaling Nepal’s IT-Service Export Sector & Digital Freelancer Ecosystem',
      question:
        'Unlike physical manufacturing, IT and software exports bypass Nepal’s landlocked geography and have surged into a major foreign-exchange earner. Identify remaining regulatory hurdles facing Nepali IT startups/freelancers and outline policy steps to build a $1B+ digital export hub.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Recent assessments (e.g., IIDS) reveal Nepal’s IT service exports exceeding $500 million annually, driven by tens of thousands of young engineers and freelancers building global software remotely.',
      sections: [
        {
          heading: '1. Regulatory & Ecosystem Constraints',
          points: [
            'Cross-border FX friction: Strict foreign-exchange rules complicate inbound USD invoice settlements, outbound SaaS/cloud-server payments, and international PayPal/Stripe access.',
            'Tax predictability & talent gaps: Uncertainty around 5% remittance vs corporate tax treatment and shortages of senior AI/cloud architects.',
          ],
        },
        {
          heading: '2. Policy Blueprint for IT Export Scaling',
          points: [
            'Simplify outbound SaaS/cloud forex cards, preserve stable 5–10 year export tax incentives, allow Sweat Equity and IP-backed collateral loans for startups, and build fast-fiber Digital IT Parks across provincial capitals.',
          ],
        },
      ],
      conclusion:
        'Enabling seamless global fintech payments and startup IP finance empowers Nepali youths to earn global dollars without leaving home.',
    },
    ne: {
      title: 'सूचना प्रविधि (IT) सेवा निर्यात र डिजिटल फ्रीलान्सर अर्थतन्त्र प्रवर्द्धन',
      question:
        'भूपरिवेष्टित भूगोलको सीमा तोड्दै नेपालको आईटी सेवा निर्यात प्रमुख विदेशी मुद्रा स्रोत बन्दै गएको छ । आईटी स्टार्टअप र फ्रीलान्सरहरूले भोगिरहेका नीतिगत बाधाहरू पहिचान गर्दै नेपाललाई अर्बौँ डलरको डिजिटल हब बनाउने उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'भौतिक ढुवानी खर्च नलाग्ने भएकाले सफ्टवेयर तथा आईटी सेवा निर्यात नेपालका लागि उच्च सम्भावनायुक्त क्षेत्र बनेको छ, जसले वार्षिक ५० करोड डलरभन्दा बढी विदेशी मुद्रा भित्र्याइरहेको अनुमान छ ।',
      sections: [
        {
          heading: '१. नियामक र पूर्वाधारजन्य बाधा',
          points: [
            'विदेशी मुद्रा भुक्तानी कठिनाइ: अन्तर्राष्ट्रिय क्लाउड/SaaS खरिद र PayPal/Stripe जस्ता ग्लोबल पेमेन्ट गेटवे अभावमा फ्रीलान्सर र स्टार्टअपलाई कारोबार गर्न झन्झट ।',
            'कर अनिश्चितता र उच्च दक्ष जनशक्ति अभाव: कर सहुलियतको स्थिरता नहुनु र वरिष्ठ AI/क्लाउड आर्किटेक्ट विदेश पलायन हुनु ।',
          ],
        },
        {
          heading: '२. आईटी निर्यात विस्तारका नीतिगत उपाय',
          points: [
            'विदेशी मुद्रा डलर कार्ड सीमा सहजीकरण, कम्तीमा १० वर्षे स्थिर निर्यात कर सहुलियत, स्टार्टअपका लागि बौद्धिक सम्पत्ति (IP/Sweat Equity) धितो कर्जा र प्रदेशस्तरीय उच्च–गतिको आईटी पार्क निर्माण गर्ने ।',
          ],
        },
      ],
      conclusion:
        'अन्तर्राष्ट्रिय डिजिटल भुक्तानी सहजता र स्टार्टअपमैत्री कर नीतिले नेपाली युवालाई स्वदेशमै बसेर विश्व बजारमा प्रतिस्पर्धा गर्न सक्षम बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed cross-border FX/payment gateway hurdles, SaaS card limits, and tax predictability issues.',
        ne: 'अन्तर्राष्ट्रिय पेमेन्ट गेटवे, डलर कार्ड सीमा र कर अनिश्चितताका बाधा औँल्याइएको ।',
      },
      {
        en: 'Proposed multi-year export tax certainty, Sweat Equity/IP financing, and provincial IT Parks.',
        ne: 'स्थिर कर सहुलियत, IP कर्जा र प्रादेशिक आईटी पार्क सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-334',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Infrastructure & Project Management',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: SIXTEENTH_PLAN_PDF,
    en: {
      title: 'National Pride Projects (राष्ट्रिय गौरवका आयोजना): Cost Overruns & Turnaround Reform',
      question:
        'Many of Nepal’s National Pride Projects (e.g., Melamchi, Sikta, Budhigandaki, Kathmandu–Terai Fast Track) have suffered decades-long delays and massive cost escalations. Diagnose the systemic root causes and design an enforceable turnaround governance model.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Designated as strategic catalysts for national transformation, Nepal’s National Pride Projects (Gaurav ka Aayojana) frequently exceed original schedules by 5–15 years and double or triple initial cost estimates—eroding economic returns and public confidence.',
      sections: [
        {
          heading: '1. Root Causes of Chronic Delays & Cost Escalation',
          points: [
            'Premature launching without readiness: Contracts are awarded before completing Land Acquisition, Forest/Tree-cutting clearances (EIA), utility shifting, and Detailed Project Reports (DPRs).',
            'Weak contractor accountability & political interference: Lowest-bid (L1) awards with poor technical screening allow under-capitalized contractors to divert mobilization advances elsewhere, while frequent project-chief transfers destroy continuity.',
            'Geological & dispute surprises: Fragile Himalayan geology paired with endless contract variation orders and arbitration delays.',
          ],
        },
        {
          heading: '2. Turnaround Project Governance Framework',
          points: [
            'Zero-Ready-No-Tender Rule: Enact a dedicated Strategic Infrastructure Act forbidding tender calls until 100% land acquisition, forest clearance, and verified DPR are secured.',
            'Ring-fenced project leadership & Escrow control: Appoint project directors competitively on 4-year non-transferable performance contracts, lock mobilization advances inside joint escrow accounts, and impose automatic escalating liquidated damages + blacklisting on defaulting firms.',
            'Real-time GIS & Parliamentary monitoring: Track physical vs. financial milestones publicly and prioritize completing high-return existing projects before adding political new ones.',
          ],
        },
      ],
      conclusion:
        'Replacing premature political announcements with pre-tender readiness, escrow discipline, and non-transferable project leadership will cure Nepal’s National Pride bottlenecks.',
    },
    ne: {
      title: 'राष्ट्रिय गौरवका आयोजना: लागत र समय वृद्धि तथा सुधारको कार्यढाँचा',
      question:
        'मेलम्ची, सिक्टा, बुढीगण्डकी, काठमाडौँ–तराई द्रुतमार्गजस्ता राष्ट्रिय गौरवका आयोजनाहरू दशकौँ ढिलाइ र दोब्बर–तेब्बर लागत वृद्धिको चपेटामा पर्नुका प्रणालीगत कारण विश्लेषण गर्दै समयमै सम्पन्न गर्ने कार्यान्वयन ढाँचा प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'राष्ट्रको आर्थिक रूपान्तरणका संवाहक मानिएका राष्ट्रिय गौरवका आयोजनाहरू निर्धारित समयभन्दा ५–१५ वर्ष ढिलो हुनु र लागत दोब्बर–तेब्बर बढ्नु नेपालको विकास प्रशासनको गम्भीर कमजोरी हो ।',
      sections: [
        {
          heading: '१. ढिलाइ र लागत वृद्धिका प्रणालीगत कारणहरू',
          points: [
            'पूर्वतयारीबिनै ठेक्का: जग्गा अधिग्रहण, वन/वातावरणीय स्वीकृति (EIA), युटिलिटी स्थानान्तरण र परिपक्व DPR तयार नहुँदै हतारमा शिलान्यास र ठेक्का लगाउनु ।',
            'कमजोर ठेक्का अनुशासन र सरुवा: न्यूनतम बोलकबोल (L1) का आधारमा क्षमताहीन ठेकेदारले पेस्की रकम अन्यत्र मोड्नु तथा आयोजना प्रमुख छिटो–छिटो सरुवा गरिनु ।',
            'भौगोलिक जटिलता र भेरिएसन: कमजोर हिमाली भूगोलसँगै भेरिएसन अर्डर र मध्यस्थता विवादमा वर्षौँ अल्झिनु ।',
          ],
        },
        {
          heading: '२. समयबद्ध सम्पन्नताको सुधार ढाँचा',
          points: [
            '"पूर्वतयारी बिना ठेक्का निषेध" नियम: १०० प्रतिशत जग्गा प्राप्ति, रुख कटान स्वीकृति र पूर्ण DPR पछि मात्र बोलपत्र आह्वान गर्ने रणनीतिक पूर्वाधार कानुन ।',
            'स्थिर नेतृत्व र एस्क्रो (Escrow) नियन्त्रण: प्रतिस्पर्धाबाट छानिएका आयोजना प्रमुखलाई ४ वर्ष सरुवा नगर्ने कार्यसम्पादन करार, ठेक्का पेस्कीको एस्क्रो निगरानी र ढिलाइ गर्ने ठेकेदारमाथि स्वतः जरिवाना/कालोसूची ।',
            'प्राथमिकता पुनःनिर्धारण र डिजिटल अनुगमन: राजनीतिक आधारमा नयाँ गौरवका आयोजना नथपी चालु आयोजनाको वास्तविक समय (GIS) अनुगमन गरी छिटो टुङ्ग्याउने ।',
          ],
        },
      ],
      conclusion:
        'ठेक्काअघिको पूर्ण पूर्वतयारी, स्थिर आयोजना नेतृत्व र कठोर ठेक्का अनुशासनले मात्र राष्ट्रिय गौरवका आयोजनाहरूलाई वास्तविक गौरवमा बदल्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed pre-readiness gaps (land/forest/DPR), L1 advance diversion, and rapid project-chief turnover.',
        ne: 'जग्गा/वन/DPR पूर्वतयारी अभाव, पेस्की दुरुपयोग र आयोजना प्रमुख सरुवा विश्लेषण गरिएको ।',
      },
      {
        en: 'Designed 100%-ready-before-tender rule, escrow advance controls, and 4-year non-transferable project contracts.',
        ne: 'पूर्वतयारीपछि मात्र ठेक्का, एस्क्रो नियन्त्रण र ४ वर्षे स्थिर कार्यसम्पादन करार सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-335',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'AML/CFT & Financial Integrity',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Prevention of Corruption Act, 2059 & CIAA Mandate',
    sourcePath: '/materials/corruption-prevention-act-2059.pdf',
    en: {
      title: 'Combating Money Laundering, FATF/APG Compliance & Avoiding Gray-Listing',
      question:
        'Explain why compliance with FATF/APG Anti-Money Laundering (AML/CFT) standards is vital for Nepal’s correspondent banking, remittance flows, and FDI, and highlight key enforcement reforms under the Asset (Money) Laundering Prevention Act 2064 (amended 2080 BS).',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Following the Asia/Pacific Group (APG) Mutual Evaluation, strengthening technical and effectiveness compliance against money laundering and terrorist financing became an urgent national economic priority.',
      sections: [
        {
          heading: '1. Macroeconomic Stakes of FATF Gray-List Exposure',
          points: [
            'Gray-listing raises risk premiums on international Letters of Credit (LCs), threatens correspondent banking ties needed for formal remittances, and deters institutional FDI.',
          ],
        },
        {
          heading: '2. Priority Enforcement Reforms (ALPA 2064 & 2080 Omnibus Amendments)',
          points: [
            'Operationalize the Beneficial Ownership (BO) registry across companies, cooperatives, and real estate; enforce strict KYC/STR compliance across high-risk DNFBPs (casinos, realty, bullion dealers, cooperatives); boost FIU-Nepal analytics; and demonstrate actual parallel financial investigations and convictions—not just laws on paper.',
          ],
        },
      ],
      conclusion:
        'Demonstrating concrete Beneficial Ownership transparency, cooperative supervision, and money-laundering convictions protects Nepal’s global financial connectivity.',
    },
    ne: {
      title: 'सम्पत्ति शुद्धीकरण निवारण, FATF/APG अनुपालना र वित्तीय विश्वसनीयता',
      question:
        'नेपालको वैदेशिक व्यापार (LC), विप्रेषण र वैदेशिक लगानी जोगाउन FATF/APG को सम्पत्ति शुद्धीकरण निवारण मापदण्ड किन महत्त्वपूर्ण छ ? सम्पत्ति शुद्धीकरण निवारण ऐन, २०६४ (२०८० संशोधनसहित) का प्रमुख कार्यान्वयन प्राथमिकताहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'एसिया प्रशान्त समूह (APG) को पारस्परिक मूल्याङ्कनपछि नेपाललाई "ग्रे–लिस्ट" जोखिमबाट जोगाई विश्व वित्तीय प्रणालीसँगको विश्वसनीयता कायम राख्नु उच्च प्राथमिकता बनेको छ ।',
      sections: [
        {
          heading: '१. ग्रे–लिस्ट जोखिमको आर्थिक प्रभाव',
          points: [
            'अन्तर्राष्ट्रिय बैङ्किङ सम्बन्ध (Correspondent Banking) महँगो वा अवरुद्ध भई प्रतीतपत्र (LC), औपचारिक विप्रेषण र वैदेशिक लगानी (FDI) मा नकारात्मक असर पर्ने जोखिम ।',
          ],
        },
        {
          heading: '२. कार्यान्वयन प्राथमिकताहरू (२०८० संशोधनपश्चात्)',
          points: [
            'वास्तविक धनी (Beneficial Ownership) दर्ता लागू गर्ने, उच्च जोखिम क्षेत्र (घरजग्गा, क्यासिनो, सुनचाँदी, सहकारी) मा कडा KYC/STR निगरानी, FIU–Nepal को क्षमता विस्तार र कागजी कानुन मात्र नभई समानान्तर वित्तीय अनुसन्धान तथा मुद्दा अभियोजन र सजाय प्रमाणित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'वास्तविक धनीको पारदर्शिता, सहकारी/घरजग्गा नियमन र दोषीमाथि ठोस कारबाही देखाउन सकेमा मात्र नेपालको वित्तीय विश्वसनीयता सुरक्षित रहन्छ ।',
    },
    rubric: [
      {
        en: 'Explained gray-listing risks to correspondent banking, trade LCs, remittances, and FDI.',
        ne: 'ग्रे–लिस्टले वैदेशिक बैङ्किङ, LC, विप्रेषण र FDI मा पार्ने असर स्पष्ट पारिएको ।',
      },
      {
        en: 'Highlighted Beneficial Ownership transparency, DNFBP/cooperative supervision, and effective convictions.',
        ne: 'वास्तविक धनी पारदर्शिता, घरजग्गा/क्यासिनो/सहकारी निगरानी र ठोस अभियोजनमा जोड दिइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-336',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Gender Equality & Care Economy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Nepal Living Standards Survey IV (NLSS-IV)',
    sourcePath: 'https://giwmscdnone.gov.np/media/app/public/36/posts/1719375782_27.pdf',
    en: {
      title: 'Women’s Economic Empowerment, Unpaid Care Work & Closing Labor-Force Gaps',
      question:
        'While Nepal has achieved remarkable constitutional gains in political representation of women, female labor-force participation and equal wage parity lag dramatically behind men. Analyze structural barriers—especially unpaid care work and asset access—and recommend policy solutions.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'True gender equality requires transforming political presence into economic autonomy. Despite >=33% legislative representation, Nepal’s Female Labor Force Participation Rate remains roughly half of men’s in formal paid employment, with women disproportionately bearing unpaid subsistence agriculture and domestic care work.',
      sections: [
        {
          heading: '1. Structural Economic Barriers Facing Women',
          points: [
            'Unrecognized care & drudgery burden: Collecting water/fodder, childcare, and eldercare consume hours daily without wage valuation or pension credit.',
            'Asset & credit exclusion: Despite land-registration tax rebates raising female land titles above ~23–25%, women rarely control collateral independently for commercial bank credit.',
            'Informality, wage gap & safety barriers: Over-concentration in low-paid informal/agricultural jobs, gender pay gaps, and inadequate workplace crèches or safe evening transit.',
          ],
        },
        {
          heading: '2. Policy Roadmap for Economic Empowerment',
          points: [
            'Recognize, Reduce & Redistribute care work ("3R" framework): Invest municipal GRB funds in community Early Childhood Development (ECD) childcare centers, piped household water, clean electric cooking, and formal eldercare.',
            'Credit, skills & STEM transition: Scale collateral-free subsidized women-entrepreneurship loans paired with business mentoring, and shift women into digital/IT, green energy, and export-oriented agri-enterprises.',
            'Workplace equity enforcement: Enforce equal-pay-for-equal-work, paid maternity/paternity leave, mandatory workplace childcare under Labor Act, and strict zero-tolerance against workplace harassment.',
          ],
        },
      ],
      conclusion:
        'Reducing unpaid care drudgery through local infrastructure and backing women entrepreneurs with collateral-free finance unlocks vast untapped GDP growth.',
    },
    ne: {
      title: 'महिला आर्थिक सशक्तीकरण, बेतलबी स्याहार श्रम र श्रम सहभागिता अन्तर',
      question:
        'नेपालले महिलाको राजनीतिक प्रतिनिधित्वमा उल्लेखनीय संवैधानिक फड्को मारे पनि औपचारिक श्रम सहभागिता, सम्पत्ति नियन्त्रण र समान ज्यालामा अझै ठूलो अन्तर छ । बेतलबी स्याहार श्रम र संरचनात्मक अवरोधहरू विश्लेषण गर्दै महिला आर्थिक सशक्तीकरणका नीतिगत उपाय प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'राजनीतिक सहभागितासँगै आर्थिक आत्मनिर्भरता हासिल नभएसम्म वास्तविक लैङ्गिक समानता सम्भव हुँदैन । नेपालमा महिलाहरू अझै पनि बेतलबी घरायसी स्याहार श्रम र निर्वाहमुखी कृषिमा अत्यधिक संलग्न रहँदा औपचारिक रोजगारीमा पुरुषभन्दा धेरै पछाडि छन् ।',
      sections: [
        {
          heading: '१. महिला आर्थिक सशक्तीकरणका मुख्य अवरोध',
          points: [
            'बेतलबी स्याहार श्रमको बोझ (Unpaid Care Work): पानी, घाँसदाउरा, बालबालिका र ज्येष्ठ नागरिकको स्याहारमा दैनिक घण्टौँ समय खर्च हुँदा पनि आर्थिक मूल्य गणना नहुनु ।',
            'पुँजी र कर्जामा सीमित पहुँच: लिखत शुल्क छुटले महिलाका नाममा घरजग्गा स्वामित्व बढे पनि व्यावहारिक व्यावसायिक कर्जा निर्णयमा पहुँच कम हुनु ।',
            'ज्याला विभेद र कार्यस्थल असुरक्षा: अनौपचारिक क्षेत्रमा कम ज्याला, शिशु स्याहार केन्द्र (Crèche) अभाव र रात्रिकालीन/सुरक्षित यातायातको कमी ।',
          ],
        },
        {
          heading: '२. आर्थिक सशक्तीकरणका नीतिगत उपाय (3R ढाँचा)',
          points: [
            'स्याहार श्रमको पहिचान, न्यूनीकरण र पुनर्वितरण (Recognize, Reduce, Redistribute): स्थानीय GRB बजेटबाट सामुदायिक बालविकास केन्द्र, घरघरमा खानेपानी र विद्युतीय चुलो विस्तार गर्ने ।',
            'बिनाधितो सहुलियत कर्जा र डिजिटल सीप: महिला उद्यमशीलता कर्जालाई बजार/तालिमसँग जोडी आईटी, हरित ऊर्जा र कृषि उद्यममा महिला सहभागिता बढाउने ।',
            'समान ज्याला र कार्यस्थल सुरक्षा: समान कामको समान ज्याला, सुत्केरी/पितृत्व बिदा र कार्यस्थल दुर्व्यवहारविरुद्ध कडा कानुनी कारबाही लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'बेतलबी घरायसी बोझ घटाउने पूर्वाधार र धितोरहित उद्यमशीलता लगानीले महिलालाई नेपालको आर्थिक विकासको मुख्य संवाहक बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Analyzed unpaid care burden, collateral/credit barriers despite title gains, wage gap, and informal clustering.',
        ne: 'बेतलबी स्याहार श्रम, धितो/कर्जा अवरोध, ज्याला अन्तर र अनौपचारिक क्षेत्र विश्लेषण गरिएको ।',
      },
      {
        en: 'Applied 3R care framework (childcare/water/clean cooking), collateral-free enterprise credit, and Labor Act enforcement.',
        ne: '3R स्याहार ढाँचा (बालकेन्द्र/पानी/विद्युतीय चुलो), बिनाधितो कर्जा र समान ज्याला कार्यान्वयन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-337',
    paper: 'Paper III: Contemporary Issues & Development',
    subject: 'Water Resources & River Diplomacy',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Parichaya: Physical Geography & Ecological Belts',
    sourcePath: '/materials/nepal-parichaya-geography.pdf',
    en: {
      title: 'Integrated Water Resources Management & Cross-Border River Diplomacy',
      question:
        'Nepal holds ~2.27% of global freshwater resources, yet suffers dry-season urban water scarcity alongside downstream flooding disputes. Explain Integrated Water Resources Management (IWRM) principles and how Nepal should negotiate equitable river-basin benefits.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Nepal’s 6,000+ rivers contribute over 45% of the Ganga basin’s dry-season flow and 70% of annual water volume, making water simultaneously an ecological treasure, domestic livelihood lifeline, and delicate diplomatic issue.',
      sections: [
        {
          heading: '1. Domestic IWRM & Multi-Purpose Storage',
          points: [
            'Prioritize multipurpose storage projects (irrigation + drinking water + dry-season hydro + flood regulation) like Bheri–Babai and Sunkoshi–Marin diversions while protecting Chure recharge watersheds and Terai groundwater tables.',
          ],
        },
        {
          heading: '2. Equitable Transboundary Water Diplomacy',
          points: [
            'Guided by international water law (equitable/reasonable utilization & no-significant-harm), renegotiate or modernize legacy Koshi, Gandak, and Mahakali treaty implementation gaps—ensuring Nepal secures fair value for downstream flood-control and regulated dry-season irrigation benefits alongside joint inundation mitigation along border embankments.',
          ],
        },
      ],
      conclusion:
        'Treating river basins holistically through domestic Chure recharge and principled downstream-benefit diplomacy protects Nepal’s water sovereignty.',
    },
    ne: {
      title: 'एकीकृत जलस्रोत व्यवस्थापन (IWRM) र अन्तरदेशीय नदी कूटनीति',
      question:
        'विश्वको करिब २.२७ प्रतिशत ताजा पानीको स्रोत भएर पनि नेपाल हिउँदमा खानेपानी अभाव र बर्खामा सीमावर्ती डुबानको चपेटामा छ । एकीकृत जलस्रोत व्यवस्थापन (IWRM) र समतामूलक नदी–बेसिन कूटनीतिको रणनीति उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'नेपालका ६,००० भन्दा बढी नदीनालाहरूले गङ्गा बेसिनको सुक्खा यामको ४५ प्रतिशतभन्दा बढी पानी आपूर्ति गर्दछन्, जसले जलस्रोतलाई आन्तरिक समृद्धि र क्षेत्रीय कूटनीतिको संवेदनशील विषय बनाएको छ ।',
      sections: [
        {
          heading: '१. आन्तरिक एकीकृत जलस्रोत व्यवस्थापन (IWRM)',
          points: [
            'भेरी–बबई र सुनकोशी–मरिनजस्ता बहुउद्देश्यीय (सिँचाइ, खानेपानी, विद्युत् र बाढी नियन्त्रण) आयोजनासँगै चुरे जलाधार संरक्षण र तराई भूमिगत जलभण्डार पुनर्भरण लागू गर्ने ।',
          ],
        },
        {
          heading: '२. समतामूलक सीमापार जल कूटनीति',
          points: [
            'अन्तर्राष्ट्रिय जल कानुन (समतामूलक उपयोग र हानि नगर्ने सिद्धान्त) अनुरूप कोशी, गण्डक र महाकाली सन्धिका कार्यान्वयन कमजोरी सुधार्दै तल्लो तटीय बाढी नियन्त्रण र नियन्त्रित सिँचाइ लाभको उचित मूल्याङ्कन तथा सीमावर्ती डुबान समस्याको संयुक्त समाधान खोज्ने ।',
          ],
        },
      ],
      conclusion:
        'आन्तरिक जलाधार संरक्षण, बहुउद्देश्यीय भण्डारण र पारस्परिक लाभमा आधारित नदी कूटनीतिले नेपालको जलस्रोत सम्प्रभुता सुरक्षित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered IWRM multipurpose projects (Bheri-Babai/Sunkoshi-Marin) and Chure/groundwater conservation.',
        ne: 'बहुउद्देश्यीय जल आयोजना र चुरे/भूमिगत जल संरक्षण (IWRM) समेटिएको ।',
      },
      {
        en: 'Addressed equitable basin utilization, downstream flood-control benefit valuation, and border inundation.',
        ne: 'तल्लो तटीय बाढी नियन्त्रण लाभ र सीमावर्ती डुबान समाधानको कूटनीतिक पक्ष उल्लेख गरिएको ।',
      },
    ],
  },
];
