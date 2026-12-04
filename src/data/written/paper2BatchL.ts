import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';

export const PAPER_2_BATCH_L_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2356',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Nepal Rastra Bank Act 2058 — Monetary Autonomy & Prudential Supervision',
    sourcePath: FIN_PDF,
    en: {
      title: 'Preserving Central Bank Independence & Tackling Microfinance/Evergreening Risks',
      question:
        'Political pressure for cheap credit collides with Nepal Rastra Bank’s (NRB) inflation and financial-stability mandate, while loan evergreening and aggressive microfinance recoveries spark public unrest. Assess regulatory governance reforms for NRB.',
      introduction:
        'A credible central bank relies on statutory autonomy, conflict-free supervisory boards, and fearless enforcement of asset-quality rules.',
      sections: [
        [
          '1. Supervisory Vulnerabilities',
          'Relaxing loan-loss provisioning and restructuring rules during downturns masks hidden non-performing loans (*Evergreening*) inside BFIs.',
          'Microfinance institutions (MFIs) stacked multiple overlapping loans onto indebted rural borrowers without unified credit-bureau triggers.',
        ],
        [
          '2. Prudential Governance Strengthening',
          'Shield NRB Governor and Deputy Governors through **fixed non-arbitrary tenure** and transparent **Monetary Policy Committee (MPC)** minutes published within 14 days.',
          'Mandate **Independent On-Site Asset Quality Reviews (AQR)** using automated SupTech feeds and strict **single-household debt-service caps** across banks, MFIs, and large cooperatives via CIB.',
        ],
      ],
      conclusion:
        'Transparent MPC governance and strict asset-quality supervision protect depositors while guarding against systemic banking contagion.',
    },
    ne: {
      title: 'नेपाल राष्ट्र बैंकको स्वायत्तता र लघुवित्त/बैंकिङ सुपरिवेक्षण सुधार',
      question:
        'सस्तो ब्याजदरका लागि राजनीतिक दबाब, कर्जा एभरग्रिनिङ र लघुवित्तको दोहोरो ऋण सङ्कटका सन्दर्भमा नेपाल राष्ट्र बैंकको नियामकीय स्वायत्तता र सुपरिवेक्षण सुधार्ने उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'वित्तीय स्थायित्व र मुद्रास्फीति नियन्त्रणका लागि केन्द्रीय बैंकको नीतिगत स्वायत्तता र कडा सुपरिवेक्षण अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. सुपरिवेक्षणका जोखिम',
          'भाखा नाघेको कर्जालाई पुनःसंरचनाको आवरणमा असल देखाउने (*Evergreening*) र लघुवित्तले एउटै घरधुरीमा बहु–ऋण थुपार्ने प्रवृत्तिले प्रणालीगत जोखिम बढाएको छ ।',
        ],
        [
          '२. नियामकीय सुदृढीकरण',
          'मौद्रिक नीति समितिको बैठकको निर्णय विवरण १४ दिनभित्र सार्वजनिक गर्ने, **SupTech आधारित वास्तविक समयको सम्पत्ति गुणस्तर परीक्षण (AQR)** गर्ने र कर्जा सूचना केन्द्रमा बैंक–लघुवित्त–सहकारीको एकीकृत ऋण सीमा लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पारदर्शी मौद्रिक निर्णय र कडा सम्पत्ति गुणस्तर अनुगमनले निक्षेपकर्ताको विश्वास र वित्तीय प्रणाली सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Diagnosed loan evergreening and overlapping MFI household debt.', 'कर्जा एभरग्रिनिङ र लघुवित्त दोहोरो ऋण सङ्कट विश्लेषण गरिएको ।'],
      ['Recommended MPC transparency, automated AQR SupTech, and unified CIB caps.', 'MPC पारदर्शिता, SupTech परीक्षण र एकीकृत कर्जा सीमा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2357',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Securities Act 2063 — SEBON Market Integrity & Book-Building Governance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Safeguarding SEBON Independence, IPO Pricing & Anti-Insider Enforcement',
      question:
        'Nepal’s Securities Board (SEBON) faces frequent criticism over leadership delays, questionable premium-IPO approvals, and unprosecuted circular trading. Recommend structural governance fixes.',
      introduction:
        'Capital market trust depends on a market regulator visibly insulated from broker lobbies and corporate issuers.',
      sections: [
        [
          '1. Governance Bottlenecks',
          'Prolonged Chair vacancies halt capital formation, while weak surveillance algorithms fail to prosecute pump-and-dump insider syndicates.',
        ],
        [
          '2. Institutional Market Safeguards',
          'Mandate **3-month advance Chair succession**, deploy **automated real-time T+0 anomaly surveillance** linked directly to NEPSE order books, enforce strict cooling-off periods prohibiting SEBON/NEPSE officials’ family stock trading, and establish a **Fast-Track Securities Bench**.',
        ],
      ],
      conclusion:
        'Timely leadership appointments, real-time order-book surveillance, and strict insider sanctions protect retail investors.',
    },
    ne: {
      title: 'नेपाल धितोपत्र बोर्ड (SEBON) को नियामकीय स्वतन्त्रता र भित्री कारोबार नियन्त्रण',
      question:
        'नेतृत्व रिक्तता, प्रिमियम IPO विवाद र भित्री कारोबार (Insider Trading) मा कमजोर कारबाहीका कारण पुँजी बजार प्रभावित हुने गरेको छ । धितोपत्र बोर्ड सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'पुँजी बजारको दिगो विकास नियामक निकायको निष्पक्षता, द्रुत प्रविधि निगरानी र पारदर्शी मूल्य निर्धारणमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. नियामकीय कमजोरी',
          'लामो समय अध्यक्ष पद रिक्त रहँदा पुँजी परिचालन रोकिनु र नेप्सेको कारोबार तथ्याङ्कमा सर्कुलर ट्रेडिङ प्रमाणित गर्न नसक्नु मुख्य समस्या हुन् ।',
        ],
        [
          '२. बजार सुरक्षा सुधार',
          'अवकाशको ३ महिनाअगावै नेतृत्व छनोट प्रक्रिया, नेप्सेसँग जोडिएको **स्वचालित रियल–टाइम बजार निगरानी सफ्टवेयर**, नियामक परिवारको सेयर कारोबार बन्देज र **द्रुत धितोपत्र इजलास** गठन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र नेतृत्व र स्वचालित कारोबार निगरानीले साना लगानीकर्ताको बचत सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Flagged leadership vacuums, premium-IPO opacity, and weak insider prosecution.', 'नेतृत्व रिक्तता, प्रिमियम IPO र भित्री कारोबार कमजोरी देखाइएको ।'],
      ['Proposed advance succession, T+0 surveillance, and staff trading cooling-off rules.', 'अग्रिम छनोट, रियल–टाइम निगरानी र कारोबार बन्देज सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2358',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Insurance Act 2079 — Nepal Insurance Authority & Policyholder Protection',
    sourcePath: GG_PDF,
    en: {
      title: 'Enforcing Timely Insurance Claim Settlements & Solvency Under the Insurance Act 2079',
      question:
        'Insurers aggressively collect premiums yet delay health, motor, and crop insurance claims for months, eroding coverage uptake. How should the Nepal Insurance Authority (NIA) enforce policyholder protection?',
      introduction:
        'The Insurance Act 2079 upgraded the regulatory board into an empowered authority to safeguard over 40% covered citizens.',
      sections: [
        [
          '1. Claims Friction & Solvency Risks',
          'Opaque surveyor reports, delayed COVID/agro subsidies, and cut-throat rebate wars weaken insurer balance sheets.',
        ],
        [
          '2. Claims-SLA & Risk-Based Capital Enforcement',
          'Enforce **21-day statutory claim settlement SLAs** with automatic **12% penal interest** on overdue payouts, publish company-wise **Claim Settlement Ratio League Tables**, and migrate insurers strictly onto **Risk-Based Capital (RBC)** solvency monitoring.',
        ],
      ],
      conclusion:
        'Penal interest on delayed claims and transparent settlement scorecards make insurance credible to farmers and families.',
    },
    ne: {
      title: 'बीमा ऐन २०७९ अनुसार दाबी भुक्तानी ढिलासुस्ती र बीमा प्राधिकरणको नियमन',
      question:
        'बीमा कम्पनीले प्रिमियम असुल्न हतार गर्ने तर दाबी भुक्तानीमा महिनौँ अल्झाउने प्रवृत्ति रोक्न नेपाल बीमा प्राधिकरणले कस्ता नियामकीय उपाय लागू गर्नुपर्छ ? लेख्नुहोस् ।',
      introduction:
        'बीमा ऐन २०७९ ले नेपाल बीमा प्राधिकरणलाई बीमितको हित रक्षा र वित्तीय सुशासनका लागि व्यापक अधिकार प्रदान गरेको छ ।',
      sections: [
        [
          '१. दाबी र तरलता समस्या',
          'सर्भेयर प्रतिवेदनमा अपारदर्शी ढिलाइ, कृषि बीमा अनुदान बक्यौता र अस्वस्थ कमिसन प्रतिस्पर्धाले बीमितको विश्वास घटाएको छ ।',
        ],
        [
          '२. समयसीमा र जोखिम–आधारित पुँजी',
          'दाबी पेस भएको **२१ दिनभित्र भुक्तानी नगरे स्वचालित १२% ब्याज जरिवाना**, कम्पनीगत **दाबी फर्स्योट अनुपात सार्वजनिक** र अनिवार्य **जोखिम–आधारित पुँजी (RBC)** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'भुक्तानी ढिलाइमा जरिवाना र पारदर्शी दाबी सूचकाङ्कले बीमालाई कागजी दायित्वबाट वास्तविक सुरक्षा कवच बनाउँछ ।',
    },
    rubric: [
      ['Identified opaque surveyor delays and rebate competition undermining trust.', 'सर्भेयर ढिलाइ र कमिसन प्रतिस्पर्धा देखाइएको ।'],
      ['Proposed 21-day SLAs with penal interest, claim league tables, and RBC solvency.', '२१ दिने सीमा, जरिवाना ब्याज, दाबी तालिका र RBC सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2359',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Civil Aviation Authority of Nepal — EU Safety Ban & Regulator-Operator Split',
    sourcePath: GG_PDF,
    en: {
      title: 'Splitting CAAN into Independent Safety Regulator & Airport Service Provider',
      question:
        'Since 2013, Nepali carriers remain blacklisted from European airspace largely because the Civil Aviation Authority of Nepal (CAAN) both operates airports/ATC and regulates safety. Analyze the institutional conflict and separation roadmap.',
      introduction:
        'International Civil Aviation Organization (ICAO) Annex standards strictly forbid an aviation agency from policing its own commercial airports and air-traffic control.',
      sections: [
        [
          '1. Core Conflict of Interest',
          'CAAN collects airport landing/parking revenues and runs Tribhuvan/Pokhara/Gautam Buddha terminals while simultaneously certifying runway readiness and licensing operators.',
          'When accidents occur in Nepal’s unforgiving mountain terrain, lack of structural distance clouds independent safety oversight and pilot-duty enforcement.',
        ],
        [
          '2. Two-Bill Separation & Safety Culture Reform',
          'Fast-track Parliament’s twin aviation bills establishing: (a) a lean **Civil Aviation Authority** strictly for licensing, airworthiness, and ATC audits; and (b) a commercial **Airports & Air Navigation Corporation**.',
          'Pair institutional separation with a **Permanent Independent Air Accident Investigation Bureau** (replacing temporary ad-hoc commissions) and strict mandatory **Flight Data Monitoring (FDM)** audits across STOL mountain operators.',
        ],
      ],
      conclusion:
        'Separating referee from player alongside permanent crash forensics is the decisive gateway off the EU Aviation Safety List.',
    },
    ne: {
      title: 'नागरिक उड्डयन प्राधिकरण (CAAN) को नियामक र सेवाप्रदायक विभाजन र युरोपेली सुरक्षा सूची',
      question:
        'विमानस्थल सञ्चालन र उड्डयन नियमन एउटै निकाय CAAN मा रहँदा सन् २०१३ देखि नेपाली वायुसेवा युरोपेली आकाशमा प्रतिबन्धित छन् । संस्थागत द्वन्द्व विश्लेषण गर्दै विभाजनको मार्गचित्र प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय नागरिक उड्डयन सङ्गठन (ICAO) को मापदण्डले विमानस्थल चलाउने सेवाप्रदायक र सुरक्षा जाँच गर्ने नियामक एउटै हुन नहुने स्पष्ट मान्यता राख्दछ ।',
      sections: [
        [
          '१. स्वार्थको द्वन्द्व र सुरक्षा असर',
          'CAAN आफैँले विमानस्थलबाट शुल्क उठाउने र एयर ट्राफिक सेवा चलाउने अनि आफ्नै सुरक्षा प्रमाणित गर्ने दोहोरो भूमिकाले स्वतन्त्र अडिट कमजोर बनाएको छ ।',
        ],
        [
          '२. दुई–निकाय विभाजन र स्थायी सुरक्षा ब्युरो',
          'संसद्बाट **नियामक प्राधिकरण** र व्यावसायिक **विमानस्थल तथा एयर नेभिगेसन सेवा निगम** अलग गर्ने ऐन तत्काल पारित गर्नुपर्छ ।',
          'अस्थायी जाँचबुझ आयोगको सट्टा **स्थायी स्वतन्त्र वायुयान दुर्घटना जाँच ब्युरो** र दुर्गम पहाडी उडानमा अनिवार्य फ्लाइट डाटा अनुगमन लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खेलाडी र रेफ्री अलग गर्ने कानुनी विभाजन र स्थायी दुर्घटना अनुसन्धानले मात्र नेपाली आकाशलाई अन्तर्राष्ट्रिय विश्वास दिलाउँछ ।',
    },
    rubric: [
      ['Explained ICAO conflict of CAAN regulating its own airport/ATC operations.', 'CAAN को दोहोरो नियामक–सञ्चालक स्वार्थ द्वन्द्व स्पष्ट पारिएको ।'],
      ['Proposed dual regulator/operator split plus permanent accident investigation bureau.', 'विभाजन ऐन र स्थायी दुर्घटना जाँच ब्युरो सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2360',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Electricity Regulatory Commission Act 2074 — Grid & PPA Transparency',
    sourcePath: FIN_PDF,
    en: {
      title: 'Strengthening Electricity Regulatory Commission (ERC) Authority Over NEA Monopsony',
      question:
        'As independent power producers (IPPs) supply over half of grid capacity, the Electricity Regulatory Commission (ERC) still struggles to balance Nepal Electricity Authority’s (NEA) single-buyer power with consumer tariffs. Suggest reforms.',
      introduction:
        'ERC was created in 2074 to replace opaque state monopoly bargaining with transparent tariff, grid-access, and PPA standards.',
      sections: [
        [
          '1. Asymmetric Regulatory Leverage',
          'NEA holds dominant grid transmission control while ERC lacks deep in-house power-system engineers to audit curtailment losses or wheeling charges.',
        ],
        [
          '2. Open Grid & Competitive PPA Governance',
          'Enforce **unbundled transmission accounting** inside NEA, standardize **Open-Access Wheeling Tariffs** for captive industrial power sales, and shift new utility PPAs from fixed posted tariffs onto **competitive reverse auctions** adjudicated publicly by ERC.',
        ],
      ],
      conclusion:
        'Transparent grid wheeling rules and competitive PPA auctions protect electricity consumers while accelerating clean-energy investment.',
    },
    ne: {
      title: 'विद्युत् नियमन आयोग (ERC) को क्षमता र प्रसारण–PPA पारदर्शिता',
      question:
        'विद्युत् प्राधिकरणको एकल क्रेता र प्रसारण एकाधिकारबीच विद्युत् नियमन आयोगले उपभोक्ता महसुल र निजी प्रवर्द्धकबीच सन्तुलन कायम गर्न कस्ता सुधार आवश्यक छन् ? लेख्नुहोस् ।',
      introduction:
        'निजी क्षेत्रको विद्युत् उत्पादन हिस्सा आधा नाघिसकेको अवस्थामा निष्पक्ष प्रसारण पहुँच र वैज्ञानिक महसुल निर्धारण नियामकको मुख्य दायित्व हो ।',
      sections: [
        [
          '१. नियामकीय असन्तुलन',
          'प्रसारण लाइनमा प्राधिकरणको एकाधिकार र आयोगमा प्राविधिक ऊर्जा इन्जिनियरको कमीले ह्विलिङ चार्ज र ग्रिड कटौती अनुगमन कमजोर छ ।',
        ],
        [
          '२. खुला ग्रिड र प्रतिस्पर्धात्मक PPA',
          'प्राधिकरणको **प्रसारण लेखा अलग्याउने (Unbundling)**, उद्योगलाई सिधै बिजुली बेच्न **खुला पहुँच ह्विलिङ शुल्क** तोक्ने र नयाँ ठूला PPA हरू **प्रतिस्पर्धात्मक बोलकबोल** बाट गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र ग्रिड पहुँच र प्रतिस्पर्धात्मक खरिद दरले उपभोक्तालाई सस्तो बिजुली र लगानीकर्तालाई सुनिश्चित बजार दिन्छ ।',
    },
    rubric: [
      ['Noted NEA single-buyer/grid leverage and ERC technical capacity deficit.', 'NEA एकाधिकार र आयोगको प्राविधिक कमी देखाइएको ।'],
      ['Proposed transmission unbundling, wheeling tariffs, and reverse-auction PPAs.', 'प्रसारण लेखा पृथकीकरण, ह्विलिङ शुल्क र प्रतिस्पर्धी PPA सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2361',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Telecommunications Act 2053 — NTA Governance & RTDF Accountability',
    sourcePath: CORR_PDF,
    en: {
      title: 'Reforming Nepal Telecommunications Authority (NTA) Licensing & RTDF Utilization',
      question:
        'Multi-billion-rupee Rural Telecommunications Development Fund (RTDF) projects and spectrum renewals have repeatedly triggered procurement scandals and duopoly stagnation. Propose clean telecom regulatory reforms.',
      introduction:
        'Digital Nepal requires an agile, scandal-free telecom regulator overseeing universal broadband rather than litigating stalled RTDF contracts.',
      sections: [
        [
          '1. Regulatory Dysfunctions',
          'Unspent billions parked in RTDF, disputed 25-year license renewals, and weak ISP quality-of-service penalties stifle rural 4G/fiber upgrades.',
        ],
        [
          '2. Spectrum Auctions & Output-Based RTDF',
          'Auction 5G/4G spectrum via transparent **multi-round e-auctions**, transition RTDF strictly to **verified active-tower & fiber-uptime disbursements**, and publish quarterly independent **bandwidth-speed & call-drop scorecards**.',
        ],
      ],
      conclusion:
        'Transparent spectrum auctions and uptime-linked RTDF grants convert dormant telecom levies into fast rural connectivity.',
    },
    ne: {
      title: 'नेपाल दूरसञ्चार प्राधिकरण (NTA) र ग्रामीण दूरसञ्चार विकास कोष (RTDF) सुशासन',
      question:
        'अर्बौँको RTDF कोष परिचालन विवाद, २५ वर्षे लाइसेन्स नवीकरण अस्पष्टता र कमजोर सेवा गुणस्तरका सन्दर्भमा दूरसञ्चार नियमन सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'डिजिटल नेपालको मेरुदण्ड मानिने दूरसञ्चार क्षेत्र स्वच्छ स्पेक्ट्रम वितरण र परिणाममुखी ग्रामीण कोष व्यवस्थापनमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. नियामकीय विकृति',
          'RTDF ठेक्कामा ढिलासुस्ती र अनियमितता, फ्रिक्वेन्सी मूल्याङ्कन विवाद तथा इन्टरनेट स्पिड अनुगमन कमजोर हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. पारदर्शी लिलामी र अपटाइम भुक्तानी',
          '४G/५G स्पेक्ट्रम **खुला ई–लिलामी** बाट वितरण गरी RTDF भुक्तानी पूर्वाधार जडानमा मात्र होइन **सक्रिय टावर अपटाइम र डाटा प्रवाह** मा आधारित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'ई–लिलामी र गुणस्तर स्कोरकार्डले दूरसञ्चार सेवालाई भरपर्दो र प्रतिस्पर्धी बनाउँछ ।',
    },
    rubric: [
      ['Identified RTDF contract disputes, license uncertainty, and QoS laxity.', 'RTDF विवाद, लाइसेन्स अस्पष्टता र सेवा गुणस्तर कमजोरी देखाइएको ।'],
      ['Proposed e-spectrum auctions, uptime-linked RTDF payouts, and QoS scorecards.', 'स्पेक्ट्रम ई–लिलामी, अपटाइम भुक्तानी र QoS स्कोरकार्ड सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2362',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'National Police Commission & Depoliticizing Nepal Police Transfers/Promotions',
    sourcePath: CS_PDF,
    en: {
      title: 'Insulating Nepal Police & APF Promotions from Partisan Interference',
      question:
        'Rapid turnover of district police chiefs and lobbying over AIG/IGP promotions undermine operational morale and investigative neutrality. Analyze how to institutionalize meritocratic security governance.',
      introduction:
        'Policing loses public legitimacy the moment officers chase political patrons for lucrative border postings rather than solving crimes.',
      sections: [
        [
          '1. Consequences of Politicized Transfers',
          'Premature transfers punish investigators probing high-profile smuggling or corruption cases.',
          'Lowering the 30-year service threshold unpredictably or altering batch rules mid-career sparks Supreme Court petitions that freeze command morale.',
        ],
        [
          '2. Statutory Security Reform Package',
          'Pass the **Federal Police & Provincial Police Coordination Act** fixing a **non-discretionary 2-year minimum command tenure** for District SPs/DIGs unless convicted of misconduct.',
          'Create an **Independent Police Promotion Board** including PSC representation that scores officers strictly on crime-clearance metrics, hardship-postings, and training grades.',
          'Legally lock **30-year vs age-based retirement reform** with a transparent 5-year phase-in rather than ad-hoc ordinance changes.',
        ],
      ],
      conclusion:
        'Protected 2-year command tenures and PSC-vetted promotion boards liberate police leadership to enforce law without political fear or favor.',
    },
    ne: {
      title: 'नेपाल प्रहरी र सशस्त्र प्रहरीमा सरुवा–बढुवाको राजनीतीकरण अन्त्य र वृत्ति स्थिरता',
      question:
        'प्रहरी प्रमुख (IGP/AIG) र जिल्ला इन्चार्जको सरुवा–बढुवामा राजनीतिक हस्तक्षेप हुँदा अनुसन्धान निष्पक्षता र सङ्गठनको मनोबल खस्कने गरेको छ । मेरिटमा आधारित सुरक्षा प्रशासन सुधारका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सीमा नाका र आकर्षक जिल्लामा जान शक्तिकेन्द्र धाउनुपर्ने बाध्यता रहेसम्म निष्पक्ष कानुन कार्यान्वयन सम्भव हुँदैन ।',
      sections: [
        [
          '१. अस्थिरता र हस्तक्षेपका असर',
          'संवेदनशील तस्करी वा भ्रष्टाचार छानबिन गर्ने अधिकृतको अचानक सरुवा र ३० वर्षे सेवा अवधिमा अकस्मात् हेरफेरले सङ्गठनमा गुटबन्दी र अदालतमा मुद्दाको चाप बढाउँछ ।',
        ],
        [
          '२. कानुनी र संस्थागत सुधार',
          'सङ्घीय प्रहरी ऐनमार्फत जिल्ला प्रहरी प्रमुख र प्रदेश प्रमुखको **न्यूनतम २ वर्षे स्थिर कार्यकाल** ग्यारेन्टी गरिनुपर्छ ।',
          'लोकसेवा आयोगको प्रतिनिधित्वसहितको **स्वतन्त्र बढुवा बोर्ड** ले अपराध अनुसन्धान नतिजा र दुर्गम सेवाका आधारमा मूल्याङ्कन गर्नुपर्छ तथा अवकाश नियम ५ वर्षे पूर्वसूचनासहित स्थिर गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'दुई वर्षे कार्यकाल संरक्षण र वस्तुनिष्ठ बढुवा प्रणालीले प्रहरी प्रशासनलाई व्यावसायिक र निर्भीक बनाउँछ ।',
    },
    rubric: [
      ['Exposed premature investigative transfers and ad-hoc 30-year tenure uncertainty.', 'अनुसन्धान सरुवा हस्तक्षेप र ३० वर्षे अनिश्चितता देखाइएको ।'],
      ['Proposed 2-year protected tenures, PSC-backed promotion boards, and phased retirement rules.', '२ वर्षे कार्यकाल ग्यारेन्टी, बढुवा बोर्ड र स्थिर अवकाश नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2363',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Department of Drug Administration (DDA) & Anti-Microbial Resistance Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Strengthening DDA Pharmacovigilance & Curbing Over-the-Counter Antibiotic Sales',
      question:
        'Unprescribed pharmacy sales of broad-spectrum antibiotics and unchecked substandard generics fuel deadly antimicrobial resistance (AMR) across Nepal. Outline regulatory enforcement fixes for the Department of Drug Administration.',
      introduction:
        'DDA regulates thousands of pharmacies and domestic factories with severely understaffed regional drug-inspector offices.',
      sections: [
        [
          '1. Enforcement Gaps',
          'Absence of digital e-prescriptions lets unregistered assistants dispense Schedule-H antibiotics freely, while recall speeds for failed batches lag months behind market consumption.',
        ],
        [
          '2. Digital Traceability & Pharmacy Crackdown',
          'Mandate **QR-serialized drug batch tracking**, deploy rapid **mobile NIR spectrometers** at border customs, strictly seal pharmacies operating without physically present **Nepal Pharmacy Council–registered pharmacists**, and audit municipal hospitals’ prescription patterns.',
        ],
      ],
      conclusion:
        'Serialized supply chains and strict registered-pharmacist presence turn AMR rhetoric into enforceable clinical safety.',
    },
    ne: {
      title: 'औषधि व्यवस्था विभाग (DDA) को फार्माकोभिजिलेन्स र एन्टिबायोटिक जथाभाबी बिक्री नियन्त्रण',
      question:
        'चिकित्सकको प्रेस्क्रिप्सनबिना एन्टिबायोटिकको खुलेआम बिक्री र कमसल औषधिको जोखिमले एन्टिमाइक्रोबियल प्रतिरोध (AMR) बढेको छ । औषधि व्यवस्था विभागको नियमन सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'कम जनशक्ति र पुराना परीक्षण प्रविधिबीच औषधि व्यवस्था विभागले देशभरका हजारौँ फार्मेसी नियमन गर्नुपरेको छ ।',
      sections: [
        [
          '१. नियमन कमजोरी',
          'दर्तावाल फार्मासिस्टबिनाका पसल, डिजिटल प्रेस्क्रिप्सन अभाव र गुणस्तर फेल भएका ब्याच बजारबाट फिर्ता लिन लाग्ने ढिलाइ मुख्य समस्या हुन् ।',
        ],
        [
          '२. डिजिटल ब्याच ट्र्याकिङ र कडाइ',
          'औषधि प्याकेटमा **QR ब्याच ट्र्याकिङ**, नाकामा **द्रुत परीक्षण स्पेक्ट्रोमिटर** र फार्मेसी परिषद् दर्तावाल फार्मासिस्टको भौतिक उपस्थितिबिना सञ्चालित पसल तत्काल सिल गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'QR ब्याच अनुगमन र फार्मासिस्ट उपस्थिति कडाइले जनस्वास्थ्य र औषधि गुणस्तर दुवै सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Linked OTC unprescribed antibiotics and absent pharmacists to AMR escalation.', 'बिनाप्रेस्क्रिप्सन बिक्री र फार्मासिस्ट अभावले AMR बढेको देखाइएको ।'],
      ['Proposed QR serialization, mobile customs testing, and pharmacist-presence audits.', 'QR ट्र्याकिङ, नाका परीक्षण र फार्मासिस्ट उपस्थिति कडाइ सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2364',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'FATF / APG Mutual Evaluation — Anti-Money Laundering & Grey-List Prevention',
    sourcePath: CORR_PDF,
    en: {
      title: 'Institutional Readiness Against FATF Grey-Listing: Strengthening FIU & DNFBP Audits',
      question:
        'Nepal faces recurring risk of FATF grey-listing due to weak beneficial-ownership registries and low money-laundering convictions in real estate, casinos, and *Hundi* channels. Propose a robust AML/CFT governance roadmap.',
      introduction:
        'A FATF grey-list designation immediately raises cross-border wire costs, shrinks correspondent banking, and chills foreign remittances.',
      sections: [
        [
          '1. Structural AML Gaps',
          'High suspicious-transaction reports (STRs) filed by banks stagnate inside Nepal’s Financial Information Unit (FIU) and Department of Money Laundering Investigation (DMLI) with low final asset confiscations.',
        ],
        [
          '2. High-Risk Sector Compliance',
          'Enforce a central **Beneficial Ownership Registry** at OCR/Cooperatives, place **Casinos, Real Estate Brokers, and Precious-Metal Dealers (DNFBPs)** under digitized transaction reporting, and ring-fence DMLI with dedicated **financial-forensics prosecutors**.',
        ],
      ],
      conclusion:
        'Moving from paper compliance laws to high-value asset confiscations protects Nepal’s global financial connectivity.',
    },
    ne: {
      title: 'सम्पत्ति शुद्धीकरण निवारण र FATF ग्रे–लिस्ट जोखिमबाट बच्ने संस्थागत रणनीति',
      question:
        'घरजग्गा, क्यासिनो, सहकारी र हुण्डी क्षेत्रमा कमजोर निगरानी तथा न्यून अभियोजनका कारण नेपालमा FATF ग्रे–लिस्टको जोखिम देखिने गरेको छ । AML/CFT शासन सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'FATF को खैरो सूचीमा पर्दा अन्तर्राष्ट्रिय रेमिट्यान्स, प्रतीतपत्र (LC) र वैदेशिक लगानीमा गम्भीर आर्थिक लागत बेहोर्नुपर्दछ ।',
      sections: [
        [
          '१. संरचनात्मक कमजोरी',
          'बैंकबाट आउने शङ्कास्पद कारोबार सूचना (STR) को तुलनामा सम्पत्ति शुद्धीकरण अनुसन्धान विभागबाट हुने मुद्दा दायर र सम्पत्ति जफत दर अत्यन्त न्यून छ ।',
        ],
        [
          '२. उच्च–जोखिम क्षेत्र नियमन',
          'कम्पनी र सहकारीमा **वास्तविक धनी (Beneficial Ownership) अभिलेख** अनिवार्य गरी क्यासिनो, घरजग्गा र सुन व्यवसायी (DNFBPs) लाई डिजिटल रिपोर्टिङ र विशेष वित्तीय अभियोजकको निगरानीमा ल्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'कागजी ऐनभन्दा वास्तविक जफत र उच्च–जोखिम क्षेत्रको डिजिटल निगरानीले नेपालको वित्तीय विश्वसनीयता जोगाउँछ ।',
    },
    rubric: [
      ['Identified low STR-to-conviction rates and blind spots in real estate/casinos/Hundi.', 'न्यून अभियोजन र घरजग्गा/क्यासिनो/हुण्डीको कमजोरी देखाइएको ।'],
      ['Proposed Beneficial Ownership registry, DNFBP digitization, and forensic prosecution.', 'वास्तविक धनी अभिलेख, DNFBP डिजिटल रिपोर्टिङ र फोरेन्सिक अभियोजन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2365',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Foreign Affairs Administration — Consular Modernization & Labor Attaché KPIs',
    sourcePath: SO_PDF,
    en: {
      title: 'Reforming Foreign Ministry Consular Services & Results-Based Labor Attaché Governance',
      question:
        'Over four million Nepali migrant workers power the domestic economy yet face costly embassy queues, uncollected insurance compensation, and unresponsive labor attachés in GCC and Malaysia missions. Design a modern diaspora-protection reform.',
      introduction:
        'Nepali missions abroad must shift from ceremonial diplomatic protocols toward tech-enabled worker defense and economic trade promotion.',
      sections: [
        [
          '1. Diplomatic Service Deficits',
          'Passport renewals, legal-aid desks, and body repatriation depend on overloaded clerks using manual logs.',
          'Embassies appoint generalist officials or political nominees with zero Arabic/Malay legal fluency or measurable migrant-welfare targets.',
        ],
        [
          '2. E-Consular Automation & Mission KPIs',
          'Launch **100% Online E-Consular & Mobile Van Outreach** for remote worker camps across Qatar, Saudi Arabia, UAE, and Malaysia, eliminating physical embassy queues.',
          'Appoint bilingual **Retainer Host-Country Labor Lawyers** funded directly via the Foreign Employment Welfare Fund to recover unpaid wages and blood money (*Diya*).',
          'Evaluate Ambassadors and Labor Attachés annually on **40% quantifiable KPIs**: contract-violation rescues, settled death/injury claims, and export/investment leads.',
        ],
      ],
      conclusion:
        'Mobile e-consular vans, bilingual legal retainers, and binding KPIs turn foreign missions into genuine shields for Nepali workers.',
    },
    ne: {
      title: 'परराष्ट्र प्रशासनमा ई–कन्सुलर सुधार र श्रम सहचारीको नतिजामूलक कार्यसम्पादन',
      question:
        'विदेशी श्रम गन्तव्यमा रहेका लाखौँ नेपाली कामदारले राहदानी, कानुनी सहायता र क्षतिपूर्ति असुलीमा सास्ती भोग्दै आएका छन् । नेपाली नियोग र श्रम सहचारीको सेवा सुधार्ने कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'रेमिट्यान्सले अर्थतन्त्र धानेका प्रवासी श्रमिकको सुरक्षा र व्यापार प्रवर्द्धन नै आधुनिक नेपाली कूटनीतिको प्रथम प्राथमिकता हुनुपर्दछ ।',
      sections: [
        [
          '१. कूटनीतिक सेवाका कमजोरी',
          'दूतावासमा कागजी लाइन, स्थानीय अरबी/मलय कानुनी भाषा नजान्ने कर्मचारी र श्रमिक उद्धारमा मापनयोग्य उत्तरदायित्व नहुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. ई–कन्सुलर र कूटनीतिक KPI',
          'खाडी र मलेसियाका श्रमिक क्याम्पमै पुग्ने **पूर्ण ई–कन्सुलर तथा घुम्ती भ्यान सेवा**, वैदेशिक रोजगार कल्याणकारी कोषबाट **स्थानीय भाषी कानुनी वकिल नियुक्ति** गरिनुपर्छ ।',
          'राजदूत र श्रम सहचारीको मूल्याङ्कनमा ४०% भार **श्रमिक मुद्दा फर्स्योट, क्षतिपूर्ति असुली र निर्यात/लगानी प्रवर्द्धन** सूचकमा राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'घुम्ती ई–सेवा र बाध्यकारी कार्यसम्पादन सूचकले नेपाली नियोगहरूलाई श्रमिकको भरपर्दो अभिभावक बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed queue bottlenecks, language barriers, and unmeasured embassy mandates.', 'दूतावास लाइन, भाषिक समस्या र मापनरहित कार्यसम्पादन देखाइएको ।'],
      ['Recommended mobile e-consular camps, host-country lawyers, and weighted 40% KPIs.', 'घुम्ती ई–कन्सुलर, स्थानीय वकिल र ४०% कूटनीतिक KPI सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2366',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Constitution Article 279 — Treaty Ratification & Secret Executive MoUs',
    sourcePath: CONST_PDF,
    en: {
      title: 'Article 279 Parliamentary Treaty Scrutiny vs Informal Executive MoUs',
      question:
        'Successive governments frequently label sensitive cross-border infrastructure, security, or hydro pacts as "non-treaty MoUs" to evade Article 279 parliamentary ratification. Assess the constitutional risks and reforms.',
      introduction:
        'Article 279 protects national sovereignty by requiring two-thirds or simple parliamentary approval for major bilateral treaties.',
      sections: [
        [
          '1. Evasion via Labeling',
          'By rebranding binding financial or strategic commitments as "Minutes" or "Framework MoUs", executives bypass democratic debate and fuel geopolitical suspicion.',
        ],
        [
          '2. Mandatory Treaty-Register & Committee Review',
          'Enact an updated **Nepal Treaty Act** setting objective financial/strategic thresholds triggering Article 279, plus requiring ALL international MoUs to be tabled before Parliament’s **International Relations Committee** within 30 days of signing.',
        ],
      ],
      conclusion:
        'Transparent parliamentary registration of international MoUs builds durable national consensus around foreign infrastructure and security commitments.',
    },
    ne: {
      title: 'सन्धि अनुमोदन (धारा २७९) छल्न गरिने अनौपचारिक समझदारीपत्र (MoU) र संसदीय निगरानी',
      question:
        'सरकारहरूले रणनीतिक तथा दीर्घकालीन दायित्व भएका सम्झौतालाई ‘सन्धि’ नमानी सामान्य ‘MoU’ का नाममा संसदीय अनुमोदन छल्ने प्रवृत्तिमाथि धारा २७९ को आलोकमा समीक्षा र सुधार लेख्नुहोस् ।',
      introduction:
        'धारा २७९ ले राष्ट्रिय हित र सार्वभौमिकता जोडिएका विषयमा जनप्रतिनिधिमूलक संसद्को अपरिहार्य सहमति सुनिश्चित गरेको छ ।',
      sections: [
        [
          '१. नाम बदलेर संसद् छल्ने जोखिम',
          'बाध्यकारी वित्तीय र सुरक्षा प्रभाव पार्ने दस्तावेजलाई ‘माइन्युट’ वा ‘MoU’ नाम दिँदा गोपनीयता र भूराजनीतिक अविश्वास बढ्दछ ।',
        ],
        [
          '२. बाध्यकारी संसदीय अभिलेख नियम',
          'सन्धि ऐन परिमार्जन गरी निश्चित वित्तीय/सामरिक सीमा नाघ्ने सबै सम्झौतामा धारा २७९ आकर्षित हुने र हरेक अन्तर्राष्ट्रिय MoU हस्ताक्षर भएको **३० दिनभित्र संसदीय समितिमा पेस** गर्नुपर्ने नियम बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'पारदर्शी संसदीय अभिलेखनले वैदेशिक सम्झौतामा दीर्घकालीन राष्ट्रिय स्वामित्व र स्थिरता सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed executive rebranding of binding deals as MoUs to dodge Article 279.', 'बाध्यकारी सम्झौतालाई MoU भनेर धारा २७९ छल्ने प्रवृत्ति देखाइएको ।'],
      ['Proposed objective Treaty Act thresholds and 30-day committee tabling.', 'स्पष्ट सन्धि ऐन सीमा र ३० दिने संसदीय समिति पेस नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2367',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'National Cybersecurity Policy 2080 & National Cyber Security Center (NCSC)',
    sourcePath: GG_PDF,
    en: {
      title: 'Operationalizing Nepal’s National Cybersecurity Center Against Critical Infrastructure Attacks',
      question:
        'Following recurring breaches of Loksewa, Immigration, NITC, and banking gateways, Nepal adopted the National Cybersecurity Policy 2080. What institutional powers does the National Cyber Security Center need to deter attacks?',
      introduction:
        'Ad-hoc server restarts after ransomware incidents cannot protect Nepal’s rapidly digitizing tax, passport, and payment grids.',
      sections: [
        [
          '1. Fragmented Cyber Defense',
          'Government portals lack mandatory third-party penetration testing, 24/7 SOC log monitoring, and encrypted off-site backups.',
        ],
        [
          '2. Binding NCSC Readiness Pillars',
          'Grant **NCSC statutory audit powers** to delist uncertified ministry portals, enforce **Critical Information Infrastructure (CII) 72-hour breach disclosure**, mandate air-gapped daily backups, and run **NIC-grade Bug Bounty & Red-Team exercises** quarterly.',
        ],
      ],
      conclusion:
        'Empowering NCSC with mandatory security certifications and 24/7 SOC visibility shifts e-governance from reactive patching to cyber resilience.',
    },
    ne: {
      title: 'राष्ट्रिय साइबर सुरक्षा नीति २०८० र साइबर सुरक्षा केन्द्र (NCSC) को कार्यान्वयन',
      question:
        'अध्यागमन, लोकसेवा र सरकारी डाटा सेन्टरमा पटक–पटक साइबर आक्रमण भइरहँदा राष्ट्रिय साइबर सुरक्षा केन्द्रलाई प्रभावकारी बनाउन कस्ता कानुनी र प्राविधिक अधिकार आवश्यक छन् ? लेख्नुहोस् ।',
      introduction:
        'डिजिटल सार्वजनिक सेवा विस्तारसँगै सरकारी तथा वित्तीय प्रणालीको साइबर प्रतिरक्षा राष्ट्रिय सुरक्षाको अभिन्न अङ्ग बनेको छ ।',
      sections: [
        [
          '१. वर्तमान साइबर कमजोरी',
          'सरकारी वेबसाइटमा नियमित सुरक्षा अडिट (VAPT) नहुनु, २४ घण्टे SOC अनुगमन र अफलाइन ब्याकअप अभाव मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. NCSC लाई बाध्यकारी अधिकार',
          'सुरक्षा प्रमाणीकरण पास नगरेका सरकारी पोर्टल रोक्ने अधिकार, **अत्यावश्यक पूर्वाधारमा ७२ घण्टे आक्रमण सूचना बाध्यता**, अफ–साइट एअर–ग्याप ब्याकअप र त्रैमासिक **बग बाउन्टी/रेड–टिम परीक्षण** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणीकरणबिना पोर्टल रोक र निरन्तर रेड–टिम परीक्षणले डिजिटल नेपाललाई साइबर आक्रमणबाट सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Identified missing VAPT audits, 24/7 SOC logs, and air-gapped backups.', 'सुरक्षा अडिट, SOC अनुगमन र अफलाइन ब्याकअपको अभाव देखाइएको ।'],
      ['Recommended NCSC portal-vetting powers, 72-hr disclosure, and bug bounties.', 'पोर्टल प्रमाणीकरण अधिकार, ७२ घण्टे सूचना र बग बाउन्टी सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2368',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Constitutional Council (Art. 284) & Parliamentary Hearing (Art. 292) Reforms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming the Constitutional Council & Parliamentary Hearings to End *Bhagbanda* Appointments',
      question:
        'Quota-sharing (*Bhagbanda*) inside the Constitutional Council (Art. 284) and ceremonial confirmations by the Parliamentary Hearing Committee (Art. 292) weaken confidence in CIAA, PSC, EC, and Supreme Court leadership. Propose credible appointment reforms.',
      introduction:
        'Independent constitutional watchdogs lose moral authority the instant appointees are seen as loyal party nominees rather than eminent non-partisan experts.',
      sections: [
        [
          '1. Dysfunctions in Art. 284 & Art. 292',
          'Executive dominance and quorum-lowering ordinances bypass Opposition Leader/Chief Justice consensus inside the six-member Constitutional Council.',
          'Parliamentary Hearings lack rigorous conflict-of-interest research and almost never reject politically brokered nominees despite credible public complaints.',
        ],
        [
          '2. Merit-First Appointment Architecture',
          'Mandate **Open Public Call & Shortlisting Panels** before Constitutional Council voting so candidates pass verifiable integrity, cooling-off (≥ 3 years out of party politics), and domain-competency thresholds.',
          'Require **Consensus or 5-of-6 Supermajority** in the Council with zero ordinance quorum shortcuts.',
          'Transform Art. 292 Parliamentary Hearings by granting an **independent committee vetting cell** subpoena power over tax/property records and requiring **written merit-rejection votes** by simple majority rather than the high two-thirds bar.',
        ],
      ],
      conclusion:
        'Open shortlists, non-partisan cooling-off periods, and credible hearing vetoes restore constitutional commissions as fearless checks on power.',
    },
    ne: {
      title: 'संवैधानिक परिषद् (धारा २८४) र संसदीय सुनुवाइ (धारा २९२) मा भागबण्डा अन्त्य गर्ने सुधार',
      question:
        'संवैधानिक परिषद्को दलीय भागबण्डा र संसदीय सुनुवाइ समितिको औपचारिकताले संवैधानिक निकायको निष्पक्षता कमजोर बनाएको छ । नियुक्ति प्रणाली सुधार्ने ठोस प्रस्ताव प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अख्तियार, निर्वाचन र लोकसेवा जस्ता संवैधानिक निकायको गरिमा नियुक्ति प्रक्रियाको पारदर्शिता र गैर–दलीय योग्यतामा अडिएको हुन्छ ।',
      sections: [
        [
          '१. वर्तमान प्रक्रियाका कमजोरी',
          'अध्यादेशबाट गणपूरक सङ्ख्या घटाएर एकपक्षीय सिफारिस गर्नु र सुनुवाइ समितिले दुई–तिहाइको जटिल सर्तका कारण विवादास्पद नाम समेत अनुमोदन गर्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. मेरिट र पारदर्शी सुनुवाइ सुधार',
          'संवैधानिक परिषद्को छनोटअघि **खुला आवेदन, ३ वर्ष दलीय राजनीतिबाट अलग (Cooling-Off)** र विशेषज्ञ छनोट सूची अनिवार्य गरिनुपर्छ ।',
          'सुनुवाइ समितिमा सम्पत्ति/कर छानबिन इकाई खडा गरी अस्वीकृतिका लागि **सामान्य बहुमतको लिखित कारण** सहितको व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला प्रतिस्पर्धा र सार्थक सुनुवाइ भिटोले संवैधानिक आयोगहरूलाई सत्ताको छायाबाट मुक्त गरी जनविश्वास फर्काउँछ ।',
    },
    rubric: [
      ['Critiqued quorum ordinances, party Bhagbanda, and high 2/3 rejection hurdles.', 'अध्यादेश छली, दलीय भागबण्डा र २/३ अस्वीकृति जटिलता देखाइएको ।'],
      ['Proposed open shortlists, 3-yr political cooling-off, and reasoned simple-majority hearings.', 'खुला सूची, ३ वर्षे कुलिंग–अफ र सामान्य बहुमत सुनुवाइ सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2369',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'National Planning Commission (NPC) — Federal Reset & Project Bank Discipline',
    sourcePath: FED_PDF,
    en: {
      title: 'Redefining the National Planning Commission (NPC) in a Three-Tier Federal State',
      question:
        'With provinces operating their own Planning Commissions and ministries drafting budgets directly, critics argue the federal NPC has shrunk into a token think tank or pork-project gatekeeper. Redefine NPC’s federal niche.',
      introduction:
        'Centralized Five-Year Plans of the unitary era cannot dictate local roads in a federal democracy, yet strategic national foresight remains vital.',
      sections: [
        [
          '1. Role Confusion Under Federalism',
          'NPC still gets pressured to enter minor Rs. 2–5 million constituency schemes into the National Project Bank while neglecting long-term macro productivity.',
        ],
        [
          '2. High-Value Strategic Niche',
          'Reposition NPC strictly as Nepal’s **Macro-Policy Foresight, Cross-Provincial Megaproject Gatekeeper (≥ Rs. 1 billion)**, and **SDG/Climate-Finance Impact Auditor**, leaving micro-schemes exclusively to provinces and palikas.',
        ],
      ],
      conclusion:
        'Focusing NPC on rigorous megaproject cost-benefit gates and SDG tracking restores strategic policy leadership.',
    },
    ne: {
      title: 'सङ्घीय संरचनामा राष्ट्रिय योजना आयोग (NPC) को भूमिका र प्रोजेक्ट बैंक अनुशासन',
      question:
        'प्रदेश योजना आयोग बनिसकेको अवस्थामा सङ्घीय योजना आयोग साना टुक्रे योजनाको थैली कि रणनीतिक थिङ्क–ट्याङ्क ? सङ्घीयताअनुकूल NPC को भूमिका पुनःपरिभाषित गर्नुहोस् ।',
      introduction:
        'एकात्मक कालको केन्द्रीकृत योजना ढाँचा सङ्घीयतामा चल्दैन; योजना आयोगले साना योजना होइन राष्ट्रिय रणनीतिक दिशा दिनुपर्दछ ।',
      sections: [
        [
          '१. भूमिकाको अन्योल',
          'रू. २०–५० लाखका साना योजना प्रोजेक्ट बैंकमा छिराउने दबाब र प्रदेश आयोगसँगको समन्वय अभावले आयोगको प्राविधिक गरिमा घटाएको छ ।',
        ],
        [
          '२. रणनीतिक पुनःस्थापना',
          'आयोगलाई **रू. १ अर्बमाथिका राष्ट्रिय गौरव र अन्तर–प्रदेश मेगाप्रोजेक्ट मूल्याङ्कन**, दीर्घकालीन **समष्टिगत आर्थिक–जलवायु वित्त विश्लेषण** र SDG अनुगमनमा मात्र केन्द्रित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'साना योजनाबाट हात झिकी कठोर लागत–लाभ परीक्षण र रणनीतिक दूरदृष्टिमा केन्द्रित हुँदा योजना आयोग सार्थक बन्दछ ।',
    },
    rubric: [
      ['Critiqued micro-project Project Bank intrusion under federalism.', 'साना योजना प्रवेशले आयोगको गरिमा घटाएको देखाइएको ।'],
      ['Repositioned NPC toward >=1B megaproject vetting, macro foresight, and SDG audits.', 'मेगाप्रोजेक्ट मूल्याङ्कन, समष्टिगत नीति र SDG अडिट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2370',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Statistics Act 2079 — Independent National Statistics Office (NSO) Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Protecting Statistical Credibility Under the Statistics Act 2079',
      question:
        'Accurate GDP, inflation, unemployment, and poverty data underpin honest elections and NNRFC transfers. Explain how the Statistics Act 2079 modernizes the National Statistics Office (NSO) and what safeguards prevent data manipulation.',
      introduction:
        'Upgrading the former Central Bureau of Statistics into the National Statistics Office aimed to elevate official data integrity.',
      sections: [
        [
          '1. Risks of Political Data Pressure',
          'Subordinating statisticians under ministerial cabinets risks delaying inconvenient inflation or poverty spikes before elections.',
        ],
        [
          '2. Scientific Release & Municipal Data Standards',
          'Enforce **pre-announced immutable release calendars**, open micro-data APIs for university verification, and statutory **Chief Statistician independence** paired with standardized municipal administrative registries.',
        ],
      ],
      conclusion:
        'Fixed publication dates and open micro-datasets insulate Nepal’s national statistics from political spin.',
    },
    ne: {
      title: 'तथ्याङ्क ऐन २०७९ र राष्ट्रिय तथ्याङ्क कार्यालय (NSO) को व्यावसायिक स्वतन्त्रता',
      question:
        'निष्पक्ष अर्थतन्त्र र वित्त आयोगको अनुदान बाँडफाँड विश्वसनीय तथ्याङ्कमा निर्भर गर्दछ । तथ्याङ्क ऐन २०७९ अनुसार राष्ट्रिय तथ्याङ्क कार्यालयको स्वायत्तता जोगाउने उपाय लेख्नुहोस् ।',
      introduction:
        'साविकको केन्द्रीय तथ्याङ्क विभागलाई राष्ट्रिय तथ्याङ्क कार्यालयमा स्तरोन्नति गरिएसँगै तथ्याङ्कको राजनीतिक हस्तक्षेपमुक्त प्रकाशन अझ महत्त्वपूर्ण बनेको छ ।',
      sections: [
        [
          '१. तथ्याङ्कमा राजनीतिक दबाबको जोखिम',
          'निर्वाचनअगाडि मूल्यवृद्धि वा बेरोजगारीको अप्रिय आँकडा रोक्ने वा हेरफेर गर्ने दबाब सधैँ जोखिमका रूपमा रहन्छ ।',
        ],
        [
          '२. वैज्ञानिक स्वतन्त्रताका कवच',
          '**अपरिवर्तनीय पूर्व–घोषित प्रकाशन पात्रो**, विश्वविद्यालय र शोधकर्ताका लागि **खुला माइक्रो–डाटा (Open Microdata)** र प्रमुख तथ्याङ्क अधिकारीको कानुनी कार्यकाल सुरक्षा सुनिश्चित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थिर प्रकाशन तालिका र खुला माइक्रो–डाटाले नेपालको आधिकारिक तथ्याङ्कलाई विश्वसनीय र नीतिनिर्माणयोग्य बनाउँछ ।',
    },
    rubric: [
      ['Highlighted political risk to inflation/poverty reporting.', 'मूल्यवृद्धि/गरिबी तथ्याङ्कमा राजनीतिक दबाबको जोखिम देखाइएको ।'],
      ['Recommended fixed release calendars, open micro-data, and Chief Statistician protection.', 'स्थिर प्रकाशन पात्रो, खुला माइक्रो–डाटा र कार्यकाल सुरक्षा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2371',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Prison Management Act 2079 — Overcrowding, Mental Health & Rehabilitation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Humanizing Nepal’s Overcrowded Prisons Under the Prison Management Act 2079',
      question:
        'Nepal’s 74 prisons house nearly double their rated capacity, with over 40% pre-trial detainees (*Pukpachha*) lacking mental healthcare, legal aid, or vocational reintegration. Propose an administrative reform plan.',
      introduction:
        'Article 20/22 constitutional dignity does not stop at prison gates; overcrowded dungeons incubate recidivism rather than rehabilitation.',
      sections: [
        [
          '1. Causes of Chronic Prison Congestion',
          'Judges deny bail routinely even in petty non-violent offenses, keeping pre-trial *Pukpachha* inmates locked behind bars longer than statutory sentences.',
          'Old Rana-era barracks mix hardened offenders with first-time youth, mentally ill detainees, and mothers with infants.',
        ],
        [
          '2. Decongestion & Rehabilitative Governance',
          'Operationalize **Open Prisons, Community Service Sentencing, and Electronic Ankle Monitoring** permitted under criminal reform laws for non-violent petty offenses.',
          'Deploy full-time **District Legal Aid & Bail-Review Clerks** inside jails to audit stalled pre-trial cases every 90 days.',
          'Construct modern regional correctional campuses featuring **tele-psychiatry, CTEVT carpentry/tailoring workshops**, and post-release micro-credit.',
        ],
      ],
      conclusion:
        'Pre-trial bail audits, open prisons, and CTEVT skills transform custodial warehousing into lawful correctional rehabilitation.',
    },
    ne: {
      title: 'कारागार व्यवस्थापन ऐन २०७९ अनुसार भीडभाड नियन्त्रण र सुधारगृह रूपान्तरण',
      question:
        'नेपालका कारागारमा क्षमताभन्दा झण्डै दोब्बर कैदीबन्दी छन् जसमा ४०% भन्दा बढी पुर्पक्षका थुनुवा र मानसिक स्वास्थ्य समस्याग्रस्त छन् । कारागार प्रशासन सुधार्ने कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'कारागार अपराधको विद्यालय होइन, सुधारात्मक न्याय र समाजमा पुनःस्थापनाको केन्द्र बन्नुपर्दछ ।',
      sections: [
        [
          '१. कारागार भीडभाडका कारण',
          'सामान्य गैर–हिंस्रक मुद्दामा समेत धरौटी अस्वीकार भई पुर्पक्ष थुना लम्बिनु र पुराना जीर्ण भवनमा मानसिक रोगी तथा साना अपराधी सँगै राखिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. सुधारात्मक कारागार सुधार',
          'साना कसुरमा **खुला कारागार, सामुदायिक श्रम सजाय र डिजिटल ट्र्याकिङ** तत्काल कार्यान्वयन गरिनुपर्छ ।',
          'कारागारभित्रै **९० दिने पुर्पक्ष–पुनरावलोकन कानुनी सहायता डेस्क**, टेलि–मनोचिकित्सा र **CTEVT सीपमूलक कार्यशाला** सञ्चालन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला कारागार र नियमित थुना पुनरावलोकनले कारागारको मानवीय गरिमा र सुरक्षा दुवै कायम गर्दछ ।',
    },
    rubric: [
      ['Linked excess pre-trial Pukpachha detention and dated barracks to overcrowding.', 'पुर्पक्ष थुना र जीर्ण पूर्वाधारको समस्या विश्लेषण गरिएको ।'],
      ['Proposed open prisons, community service, 90-day bail audits, and CTEVT rehab.', 'खुला कारागार, ९० दिने पुनरावलोकन र CTEVT तालिम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2372',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Election Campaign Finance Regulation & ECN Digital Oversight',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing Election Campaign Spending Ceilings & Curbing Black-Money Politics',
      question:
        'Candidates openly admit spending multiples of Election Commission of Nepal (ECN) campaign caps using untracked cash, sowing post-election cronyism and *Thekka-Patta* kickbacks. Recommend enforceable transparency mechanisms.',
      introduction:
        'When elections demand millions in unaccounted cash, honest administrators cannot resist post-election procurement pressure from winning patrons.',
      sections: [
        [
          '1. Paper-Ceiling Illusion',
          'Candidates submit sanitized zero-violation expense receipts while hiding cash rallies, fuel, and social-media ad spends.',
        ],
        [
          '2. Real-Time Bank & Digital Ad Audits',
          'Require a **single dedicated QR-linked Election Bank Account** monitored live by NRB/ECN, criminalize cash donations > Rs. 25,000, audit **Meta/TikTok campaign ad spends**, and tie party-list state funding to verified **clean audited books**.',
        ],
      ],
      conclusion:
        'Single bank-account routing and digital ad tracking expose hidden election cash before it buys post-election state contracts.',
    },
    ne: {
      title: 'निर्वाचन खर्च सीमाको पालना र कालो धनको राजनीति नियन्त्रण',
      question:
        'निर्वाचन आयोगले तोकेको खर्च सीमा कागजमै सीमित भई अवैध नगद खर्चले चुनावपछि ठेक्कापट्टा भ्रष्टाचार निम्त्याउने गरेको छ । निर्वाचन खर्च पारदर्शी बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'चुनावमा बग्ने अपारदर्शी नगद नै निर्वाचित भएपछि नीतिगत भ्रष्टाचार र कमिसनतन्त्रको प्रथम बीउ बन्दछ ।',
      sections: [
        [
          '१. कागजी सीमाको विडम्बना',
          'उम्मेदवारले नक्कली न्यून खर्च विवरण बुझाउने तर प्रचार, गाडी र डिजिटल विज्ञापनमा करोडौँ नगद खर्चने प्रवृत्ति छ ।',
        ],
        [
          '२. बैंकिङ र डिजिटल विज्ञापन अडिट',
          'राष्ट्र बैंक र आयोगको निगरानीमा **एउटै मात्र समर्पित निर्वाचन बैंक खाता**, रू. २५ हजारमाथिको नगद चन्दा निषेध, सामाजिक सञ्जाल विज्ञापन खर्च परीक्षण र **नतिजामुखी पारदर्शी राज्य अनुदान** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'एकल निर्वाचन बैंक खाता र डिजिटल अडिटले स्वच्छ राजनीति र भ्रष्टाचारमुक्त ठेक्का प्रणालीको आधार तयार पार्दछ ।',
    },
    rubric: [
      ['Connected unaccounted election cash directly to post-election procurement corruption.', 'अपारदर्शी चुनाव खर्चलाई ठेक्का भ्रष्टाचारसँग जोडिएको ।'],
      ['Proposed single monitored bank account, cash caps, and social-media ad audits.', 'एकल बैंक खाता, नगद सीमा र डिजिटल विज्ञापन अडिट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2373',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'National Investigation Department (NID) Oversight & Civil Liberties',
    sourcePath: GG_PDF,
    en: {
      title: 'Balancing National Intelligence Effectiveness (NID) with Privacy & Parliamentary Oversight',
      question:
        'Moving Nepal’s National Investigation Department (NID) under OPMCM sparked concerns over warrantless surveillance of political rivals and journalists. How should democratic intelligence oversight operate?',
      introduction:
        'Effective counter-espionage and border intelligence require secrecy, yet unchecked surveillance threatens Article 28 privacy rights.',
      sections: [
        [
          '1. Democratic Oversight Deficit',
          'Lacking an independent legislative security committee or judicial interception warrant standard breeds partisan misuse fears.',
        ],
        [
          '2. Dual Judicial–Parliamentary Guardrails',
          'Require **High Court Judge prior warrants** for non-emergency wiretaps (Article 28 compliance), establish a **Cleared All-Party Parliamentary Intelligence Committee** auditing NID budgets, and ban domestic surveillance of peaceful civic dissent.',
        ],
      ],
      conclusion:
        'Judicial wiretap warrants and confidential legislative audits sharpen external threat intelligence while shielding citizens’ democratic rights.',
    },
    ne: {
      title: 'राष्ट्रिय अनुसन्धान विभाग (NID) को प्रभावकारिता र संसदीय–न्यायिक निगरानी',
      question:
        'गोप्य गुप्तचरी र राष्ट्रिय सुरक्षा संवेदनशीलताबीच नागरिकको गोपनीयता हक (धारा २८) जोगाउन राष्ट्रिय अनुसन्धान विभागमाथि लोकतान्त्रिक निगरानी कसरी सुनिश्चित गर्न सकिन्छ ? लेख्नुहोस् ।',
      introduction:
        'बलियो गुप्तचर संयन्त्र राष्ट्रिय सुरक्षाका लागि अपरिहार्य भए पनि कानुनी लगामबिनाको निगरानीले राजनीतिक दुरुपयोगको जोखिम निम्त्याउँछ ।',
      sections: [
        [
          '१. लोकतान्त्रिक नियन्त्रणको अभाव',
          'अदालती पूर्व–अनुमति र सर्वदलीय संसदीय गुप्तचर निगरानी समिति नहुँदा विपक्षी र पत्रकारमाथि ट्यापिङको आशङ्का बढ्दछ ।',
        ],
        [
          '२. न्यायिक र संसदीय कवच',
          'आकस्मिक अवस्थाबाहेक फोन/डिजिटल निगरानीमा **उच्च अदालतको पूर्व–आदेश** अनिवार्य गरी गोप्य सर्वदलीय **संसदीय गुप्तचर अनुगमन समिति** मार्फत वार्षिक बजेट र आचारसंहिता जाँच गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अदालती वारेन्ट र गोप्य संसदीय निगरानीले गुप्तचर क्षमतालाई कमजोर नपारी नागरिक स्वतन्त्रता सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Balanced intelligence secrecy against Article 28 surveillance abuse risks.', 'राष्ट्रिय सुरक्षा र धारा २८ गोपनीयताबीच सन्तुलन देखाइएको ।'],
      ['Proposed High Court interception warrants and cleared all-party oversight committee.', 'उच्च अदालतको आदेश र सर्वदलीय संसदीय समिति सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2374',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Armed Police Force (APF) — Border Security, Industrial Guard & Disaster Rescue',
    sourcePath: SO_PDF,
    en: {
      title: 'Modernizing Armed Police Force (APF) Border Outposts (BOPs) & Anti-Smuggling Coordination',
      question:
        'Operating along an open 1,880-km southern border and harsh northern Himalayan passes, Armed Police Force (APF) BOPs struggle with smuggling pressure, manpower gaps, and overlapping checkpoints with Customs and Nepal Police. Propose operational modernization.',
      introduction:
        'Nepal’s open-border architecture demands disciplined paramilitary deterrence without harassing legitimate cross-border families and traders.',
      sections: [
        [
          '1. Border Policing Challenges',
          'Under-equipped BOPs lack night-vision drones, automated license-plate cameras, and weather-insulated Himalayan quarters.',
          'Multiple sequential checkpoints (*APF, Nepal Police, Customs*) encourage informal bribes and delay legal freight.',
        ],
        [
          '2. Smart Border & Single-Corridor Enforcement',
          'Deploy **Integrated Border Surveillance Grids** (thermal drones, ANPR smart gates, shared Customs–APF risk dashboards) along key revenue leakage corridors.',
          'Eliminate redundant interior highway inspection barriers in favor of **Joint Customs–APF Mobile Intercept Teams** backed by body-cameras.',
          'Upgrade APF’s **Disaster Management Training Institute (Kurintar)** into a national swift-water, alpine, and urban collapse rapid-response force.',
        ],
      ],
      conclusion:
        'Tech-enabled smart borders and unified joint checkpoints curb revenue leakage while treating lawful travelers with respect.',
    },
    ne: {
      title: 'सशस्त्र प्रहरी बल (APF) को सीमा सुरक्षा (BOP) आधुनिकीकरण र तस्करी नियन्त्रण समन्वय',
      question:
        'खुला दक्षिणी सीमा र विकट हिमाली नाकामा सशस्त्र प्रहरीको सीमा सुरक्षा पोष्ट (BOP) ले तस्करी नियन्त्रण र नेपाल प्रहरी/भन्सारसँग दोहोरो चेकजाँचको चुनौती भोगिरहेको छ । आधुनिकीकरणका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'खुला सीमाको संवेदनशीलतामा अवैध तस्करी रोक्दै वैध व्यापार र नागरिक आवागमन सहज बनाउनु आधुनिक सीमा प्रशासनको प्रमुख कार्यभार हो ।',
      sections: [
        [
          '१. सीमा सुरक्षाका चुनौती',
          'प्रविधिको अभाव, कठोर हिमाली आवास समस्या र राजमार्गमा भन्सार, नेपाल प्रहरी र सशस्त्रको अलग–अलग दोहोरो चेकजाँचले अवैध असुली र ढिलाइ बढाएको छ ।',
        ],
        [
          '२. स्मार्ट बोर्डर र संयुक्त समन्वय',
          'चोरी–निकासीका मुख्य नाकामा **थर्मल ड्रोन, ANPR स्मार्ट क्यामरा र भन्सार–APF साझा जोखिम ड्यासबोर्ड** जडान गरिनुपर्छ ।',
          'भित्री सडकका दोहोरो ढाट हटाई बडी–क्यामरा सहितको **संयुक्त भन्सार–सुरक्षा गस्ती** तथा कुरिनटार विपद् उद्धार क्षमता अझ विस्तार गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्मार्ट सीमा प्रविधि र संयुक्त गस्तीले राजस्व चुहावट रोक्दै सीमा क्षेत्रलाई सुरक्षित र यात्रुमैत्री बनाउँछ ।',
    },
    rubric: [
      ['Identified open-border smuggling, tech gaps, and redundant interior checkpoints.', 'खुला सीमा तस्करी, प्रविधि अभाव र दोहोरो चेकजाँच देखाइएको ।'],
      ['Proposed thermal drones, joint Customs-APF patrols, and Kurintar disaster scaling.', 'थर्मल ड्रोन, संयुक्त गस्ती र कुरिनटार विपद् क्षमता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2375',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Department of Food Technology and Quality Control (DFTQC) — Federal Lab Network',
    sourcePath: GG_PDF,
    en: {
      title: 'Decentralizing Food Safety Testing & Border Pesticide Screening Under DFTQC',
      question:
        'Pesticide-laden imported vegetables and contaminated street snacks reach consumers before dated central lab tests return results. How should DFTQC decentralize accredited rapid testing?',
      introduction:
        'Food safety enforcement collapses when border customs release perishable trucks before Kathmandu labs complete pesticide chromatography.',
      sections: [
        [
          '1. Lab-Bottleneck Failure',
          'Limited ISO-17025 accredited provincial labs and weak municipal follow-up leave high-residue imports unstopped.',
        ],
        [
          '2. Border Rapid-Screening & Hub Labs',
          'Install **24-hour Rapid Pesticide & Heavy-Metal Screening Units** directly inside major Integrated Check Posts (Birgunj, Bhairahawa, Kakadvitta) empowered to hold non-compliant consignments, and accredit regional university labs to co-certify domestic dairy and spice processors.',
        ],
      ],
      conclusion:
        'Real-time border screening coupled with regional accredited labs intercepts unsafe produce at the entry gate rather than after consumption.',
    },
    ne: {
      title: 'खाद्य प्रविधि तथा गुण नियन्त्रण (DFTQC) र नाकामै द्रुत विषादी परीक्षण प्रणाली',
      question:
        'तरकारीको विषादी र खाद्य मिसावट परीक्षणका लागि केन्द्रीय प्रयोगशाला कुर्नुपर्दा अखाद्य वस्तु उपभोक्ताको भान्सामा पुगिसक्छ । खाद्य गुणस्तर नियमन विकेन्द्रीकरण गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'चाँडै बिग्रने कृषि उपजको गुणस्तर जाँच काठमाडौँ केन्द्रित हुँदा न त किसानले न्याय पाउँछन् न उपभोक्ता नै सुरक्षित हुन्छन् ।',
      sections: [
        [
          '१. प्रयोगशाला केन्द्रीकरणको समस्या',
          'प्रमुख नाकामा द्रुत परीक्षण र प्रादेशिक प्रयोगशालामा अन्तर्राष्ट्रिय मान्यता (ISO-17025) नहुँदा दूषित खाद्यवस्तु बजार छिर्ने गरेका छन् ।',
        ],
        [
          '२. नाकामै २४ घण्टे परीक्षण र प्रदेश मान्यता',
          'वीरगञ्ज, भैरहवा र काँकडभिट्टा जस्ता एकीकृत जाँच चौकीमै **स्वचालित द्रुत विषादी/अवशेष परीक्षण एकाइ** राखी मापदण्डविपरीतका ट्रक तत्काल रोक्नुपर्छ र प्रदेश प्रयोगशालालाई पूर्ण मान्यता दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'नाकामै तुरुन्त परीक्षण र प्रादेशिक मान्यताप्राप्त प्रयोगशालाले नेपाली भान्सालाई विषरहित र सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Linked central lab turnaround lag to consumption of perishable contaminated goods.', 'केन्द्रीय परीक्षण ढिलाइले अखाद्य वस्तु बजार पुग्ने देखाइएको ।'],
      ['Proposed ICP rapid border units and ISO-accredited provincial/university labs.', 'एकीकृत नाका परीक्षण एकाइ र प्रादेशिक मान्यता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2376',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Revenue Tribunal & Administrative Court Backlog Reduction',
    sourcePath: CONST_PDF,
    en: {
      title: 'Clearing Multi-Year Tax & Civil-Service Appeals in Revenue Tribunals & Administrative Courts',
      question:
        'Billions in contested VAT/customs revenue and hundreds of civil-service promotion disputes sit frozen for years inside Revenue Tribunals and the Administrative Court. Recommend case-clearing reforms.',
      introduction:
        'Delayed administrative justice freezes both public treasury cash and civil servants’ legitimate career progression.',
      sections: [
        [
          '1. Causes of Tribunal Congestion',
          'Part-time judicial benches, missing technical tax accountants, and mandatory 50%–100% upfront cash deposit rules clog dockets.',
        ],
        [
          '2. Fast-Track E-Bench & Pre-Tribunal Mediation',
          'Establish **full-time specialized benches** across provinces, enforce a **180-day statutory judgment cap**, allow **bank guarantees** instead of crippling cash freezes during bona fide appeals, and introduce **IRD–Taxpayer Settlement Mediation Panels** for clerical valuation disputes.',
        ],
      ],
      conclusion:
        'Full-time benches and pre-tribunal mediation unlock frozen fiscal revenue while delivering timely service justice.',
    },
    ne: {
      title: 'राजस्व न्यायाधिकरण र प्रशासकीय अदालतको मुद्दा चाप र फैसला ढिलाइ समाधान',
      question:
        'अर्बौँको कर विवाद राजस्व न्यायाधिकरणमा र कर्मचारी बढुवा–कारबाही मुद्दा प्रशासकीय अदालतमा वर्षौँ अड्किरहने समस्या समाधान गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'अर्धन्यायिक निकायमा मुद्दा थुप्रिँदा राज्यको कर राजस्व फ्रिज हुने र निजामती कर्मचारीको वृत्ति अवरुद्ध हुने दोहोरो क्षति भइरहेको छ ।',
      sections: [
        [
          '१. ढिलाइका मुख्य कारण',
          'पूर्णकालीन इजलासको अभाव, कर विज्ञ सदस्यको कमी र अपिल गर्दा शतप्रतिशत नगद धरौटी राख्ने झन्झटिलो व्यवस्थाले विवाद लम्बिएको छ ।',
        ],
        [
          '२. छिटो सुनुवाइ र मध्यस्थता',
          'प्रदेशस्तरमा **पूर्णकालीन विशेष इजलास**, **१८० दिनभित्र फैसलाको समयसीमा**, सद्भावपूर्ण पुनरावेदनमा नगदको साटो **बैंक ग्यारेन्टी** र साना कर विवादमा **पूर्व–न्यायाधिकरण मध्यस्थता** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पूर्णकालीन इजलास र १८० दिने समयसीमाले राजस्व असुली र प्रशासनिक न्याय दुवैलाई तीव्र बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed part-time benches, specialist gaps, and crippling deposit requirements.', 'पूर्णकालीन इजलास अभाव र धरौटी जटिलता देखाइएको ।'],
      ['Proposed 180-day caps, bank-guarantee appeals, and tax mediation panels.', '१८० दिने सीमा, बैंक ग्यारेन्टी र कर मध्यस्थता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2377',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Department of Transport Management (DoTM) — Smart License & Syndicate Dismantling',
    sourcePath: GG_PDF,
    en: {
      title: 'Breaking Transport Syndicates & Fixing Nepal’s Two-Year Smart Driving License Backlog',
      question:
        'Despite declaring transport syndicates illegal in 2075, route monopolies persist de facto while citizens wait over 18 months for printed smart driving licenses. Propose a comprehensive transport-governance fix.',
      introduction:
        'Citizen frustration at Transport Management Offices reflects classic failure to separate route regulation, card printing monopolies, and cartel enforcement.',
      sections: [
        [
          '1. Why Dysfunctions Persist',
          'Former route *Samitis* re-registered as private transport companies yet still block outside electric buses from profitable urban routes.',
          'Centralized smart-card printing under one federal server creates massive backlog bottlenecks despite devolution of transport offices to provinces.',
        ],
        [
          '2. Digital License & Competitive Route Franchising',
          'Recognize **Nagarik App Digital Driving Licenses** legally at all traffic police checkpoints immediately, restricting physical cards strictly to citizens traveling abroad.',
          'Replace cartel route permits with **Municipal/Provincial Competitive Quality Contracts (Gross-Cost Franchises)** requiring GPS schedules, cashless cards, and disability ramps.',
          'Audit driving-trial centers via **automated sensor-based evaluation tracks** to eliminate *Bichauliya* pass-rigging.',
        ],
      ],
      conclusion:
        'Legally validating Nagarik App digital licenses and bidding competitive route franchises overnight ends card queues and commuter mistreatment.',
    },
    ne: {
      title: 'यातायात सिन्डिकेट र स्मार्ट लाइसेन्स छपाइको वर्षौँको ढिलाइ अन्त्य गर्ने उपाय',
      question:
        'यातायात सिन्डिकेट कागजमा अन्त्य भए पनि रुट एकाधिकार कायमै छ र नागरिकले स्मार्ट लाइसेन्स पाउन डेढ वर्ष कुर्नुपर्दछ । यातायात प्रशासन सुधार्ने एकीकृत समाधान लेख्नुहोस् ।',
      introduction:
        'यातायात कार्यालयको भीड र लाइसेन्स अभाव प्रविधि असफलताभन्दा पनि केन्द्रीकृत छपाइ एकाधिकार र रुट कार्टेलिङको उपज हो ।',
      sections: [
        [
          '१. दोहोरो विफलता',
          'समितिहरू कम्पनीमा रूपान्तरण भए पनि नयाँ विद्युतीय बसलाई रुट छिर्न नदिनु र प्रदेशमा कार्यालय सरे पनि लाइसेन्स छपाइ काठमाडौँमै थुप्रिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. डिजिटल लाइसेन्स र प्रतिस्पर्धी रुट करार',
          'ट्राफिक जाँचमा **नागरिक एपको डिजिटल लाइसेन्स** लाई तत्काल पूर्ण कानुनी मान्यता दिई भौतिक कार्ड विदेश जानेलाई मात्र सीमित गर्नुपर्छ ।',
          'रुट अनुमति **GPS समय–तालिका र नगदरहित भुक्तानी सर्तसहितको प्रतिस्पर्धात्मक फ्रेन्चाइज** बाट दिई ट्रायल सेन्टरमा **स्वचालित सेन्सर मूल्याङ्कन** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नागरिक एप लाइसेन्स र सेन्सर ट्रायलले बिचौलिया तथा कार्ड अभाव समाप्त पार्दै सुरक्षित सार्वजनिक यातायात सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed company-disguised route cartels and centralized printing bottlenecks.', 'कम्पनी आवरणको रुट सिन्डिकेट र केन्द्रीकृत छपाइ देखाइएको ।'],
      ['Recommended legal Nagarik App e-licenses, franchise bidding, and sensor trials.', 'नागरिक एप लाइसेन्स, प्रतिस्पर्धी रुट र सेन्सर ट्रायल सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2378',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Competition Promotion & Market Protection Act 2063 — Anti-Cartel Enforcement',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reviving the Competition Promotion Board Against Cement, Steel & Telecom Oligopolies',
      question:
        'Simultaneous price hikes in cement, rebar steel, and cold-storage vegetables point to entrenched cartel behavior, yet Nepal’s Competition Board rarely prosecutes price-fixing. How can antitrust enforcement be given teeth?',
      introduction:
        'Free-market liberalization without vigorous antitrust enforcement simply trades public monopolies for private consumer-gouging cartels.',
      sections: [
        [
          '1. Why Antitrust Stagnates',
          'Housed as an underfunded desk inside the Ministry of Industry without independent investigators or whistle-blower leniency powers, the Board stays dormant.',
        ],
        [
          '2. Empowered Fair-Trade Commission Model',
          'Convert the passive board into an **autonomous Competition Authority** equipped with **Leniency Programs** (first cartel whistleblower gets penalty immunity), dawn-raid subpoena powers, and **turnover-linked fines (up to 10%)**.',
        ],
      ],
      conclusion:
        'Whistleblower leniency plus turnover-based penalties fracture price-fixing cartels far more effectively than ministerial appeals.',
    },
    ne: {
      title: 'सिमेन्ट–डण्डी कार्टेलिङ र निष्क्रिय प्रतिस्पर्धा प्रवर्द्धन बोर्डलाई सशक्त बनाउने उपाय',
      question:
        'सिमेन्ट, छड र दैनिक उपभोग्य वस्तुमा एकैपटक मूल्यवृद्धि हुने कार्टेल प्रवृत्तिमाथि प्रतिस्पर्धा प्रवर्द्धन तथा बजार संरक्षण ऐन २०६३ को प्रभावकारी प्रयोग हुन सकेको छैन । नियामक सुधार सुझाउनुहोस् ।',
      introduction:
        'उदारीकरणपछि राज्यको एकाधिकार हटे पनि बलियो एन्टि–ट्रस्ट नियमन नहुँदा निजी कार्टेलले उपभोक्ता र निर्माण लागत दुवैमा भार थपेको छ ।',
      sections: [
        [
          '१. निष्क्रियताका कारण',
          'मन्त्रालयको एक शाखामा सीमित संरचना, स्वतन्त्र अनुसन्धान अधिकृतको अभाव र साना जरिवानाका कारण कार्टेल डराउँदैनन् ।',
        ],
        [
          '२. स्वायत्त प्रतिस्पर्धा प्राधिकरण',
          'स्वतन्त्र **प्रतिस्पर्धा प्राधिकरण** स्थापना गरी पहिलो सूचना दिने कार्टेल सदस्यलाई माफी दिने **लिनेन्सी (Leniency) नीति** र वार्षिक कारोबारको **१०% सम्म जरिवाना** व्यवस्था गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुराकी माफी कार्यक्रम र कारोबार–आधारित कडा जरिवानाले बजारको कृत्रिम मूल्य मिलोमतो तोड्दछ ।',
    },
    rubric: [
      ['Diagnosed ministerial subordination and trivial penalties under existing board.', 'मन्त्रालय अधीनस्थ कमजोर संरचना र न्यून जरिवाना देखाइएको ।'],
      ['Proposed autonomous Authority, cartel whistleblower leniency, and turnover fines.', 'स्वायत्त प्राधिकरण, लिनेन्सी नीति र कारोबार जरिवाना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2379',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Media Regulation — Press Freedom (Art. 19) vs Misinformation & Self-Regulation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming the Press Council Without Enabling Executive Censorship',
      question:
        'Successive drafts of Media Council Bills sparked journalist protests over heavy government fines and bureaucratic appointment control, yet unchecked clickbait blackmail hurts citizens’ reputations. Design a balanced regulatory framework.',
      introduction:
        'Press freedom under Article 19 forbids prior censorship while requiring ethical accountability against defamation and paid extortion.',
      sections: [
        [
          '1. Twin Dangers',
          'Ministry-appointed regulators risk silencing investigative journalism, whereas unregulated YouTube/portal extortion undermines civic dignity.',
        ],
        [
          '2. Co-Regulatory Ombudsman Safeguard',
          'Appoint Media Council members through an **Independent Judicial–Academic–Federation Panel**, limit penalties to **mandatory front-page corrections, temporary ad-subsidy suspension, and civil mediation**, and route criminal defamation strictly through courts—never executive bureaus.',
        ],
      ],
      conclusion:
        'Independent peer co-regulation combats yellow-journalism extortion while shielding investigative reporters from state intimidation.',
    },
    ne: {
      title: 'प्रेस स्वतन्त्रता (धारा १९) र मर्यादित पत्रकारिताबीच मिडिया काउन्सिलको सन्तुलित नियमन',
      question:
        'सरकारी नियन्त्रणमुखी मिडिया काउन्सिल विधेयकको विरोध एकातिर छ भने अर्कोतिर अनलाइन र युट्युबमार्फत चरित्रहत्या र बार्गेनिङ बढेको छ । प्रेस स्वतन्त्रता नखोसिने सन्तुलित नियामक ढाँचा लेख्नुहोस् ।',
      introduction:
        'लोकतन्त्रमा राज्यले पत्रकारलाई तर्साउने सेन्सरसिप र पीत पत्रकारिताको अराजकता दुवै समान रूपले अस्वीकार्य हुन्छन् ।',
      sections: [
        [
          '१. दुई अतिवादको जोखिम',
          'मन्त्रालयबाट नियुक्त परिषद् र भारी नगद दण्डले खोज पत्रकारिता दबिने तथा नियमन शून्य हुँदा डिजिटल ब्ल्याकमेल बढ्ने खतरा रहन्छ ।',
        ],
        [
          '२. स्वतन्त्र सह–नियमन मोडल',
          'न्यायिक, प्राज्ञिक र पत्रकार महासङ्घ सम्मिलित **स्वतन्त्र छनोट समिति** बाट काउन्सिल गठन गरी दण्डको सट्टा **अनिवार्य खण्डन प्रकाशन, लोककल्याणकारी विज्ञापन रोक्का र नागरिक मध्यस्थता** मा सीमित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र पेसागत सह–नियमनले खोज पत्रकारितालाई जोगाउँदै अनलाइन चरित्रहत्या र बार्गेनिङ नियन्त्रण गर्दछ ।',
    },
    rubric: [
      ['Balanced Article 19 anti-censorship protection against clickbait extortion.', 'धारा १९ प्रेस स्वतन्त्रता र पीत पत्रकारिताबीच सन्तुलन देखाइएको ।'],
      ['Proposed independent appointment panel, mandatory corrections, and court-only remedies.', 'स्वतन्त्र नियुक्ति, खण्डन प्रकाशन र अदालती प्रक्रिया सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2380',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Public Procurement Review Committee (PPRC) & Bid-Rigging Safeguards',
    sourcePath: FIN_PDF,
    en: {
      title: 'Strengthening Independent Procurement Review & Ending Collusive *Milemato* Bidding',
      question:
        'Contractors routinely form bid cartels (*Milemato*) using identical tail-end bids, blackmail honest engineers via tailored technical specs, or paralyze infrastructure via endless review petitions. Propose procurement regulatory reforms.',
      introduction:
        'When 30%+ of national capital development passes through tainted tenders, procurement governance becomes Nepal’s sharpest anti-corruption frontier.',
      sections: [
        [
          '1. Cartel & Review Bottlenecks',
          'Pre-bid specs tailored around one importer’s machinery eliminate genuine price competition silently.',
          'The Public Procurement Review Committee (PPRC) handles appeals after contracts stall, lacking proactive algorithms to flag identical IP addresses or shared bank-guarantees in e-GP.',
        ],
        [
          '2. Algorithmic Red-Flagging & Fast-Track PPRC',
          'Upgrade **PPMO’s Bolpatra e-GP system** with automated **Collusion Forensics** flagging shared MAC/IP uploads, sequential bid-bond numbers, and suspiciously clustered rates.',
          'Require **Independent Engineer Pre-Publication Audits** on specs for contracts > Rs. 200M to ban brand-tailored clauses.',
          'Empower full-time PPRC benches with **30-day binding review limits** and 5-year automatic blacklisting of front-company directors—not merely shell company names.',
        ],
      ],
      conclusion:
        'Automated Bolpatra collusion detection and director-level blacklisting break *Milemato* bid cartels while accelerating honest highway awards.',
    },
    ne: {
      title: 'सार्वजनिक खरिदमा मिलेमतो (Cartel) अन्त्य र खरिद पुनरावलोकन समितिको सुदृढीकरण',
      question:
        'बोलपत्रमा मिलेमतो, एउटै ब्रान्ड मिल्ने प्राविधिक स्पेसिफिकेसन र उजुरीले आयोजना रोकिने समस्या सार्वजनिक खरिदमा गम्भीर छन् । खरिद नियमन सुधार्ने संरचनागत उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'पुँजीगत बजेटको ठूलो हिस्सा सार्वजनिक खरिदबाट खर्च हुने हुँदा बोलपत्रको स्वच्छता नै विकासको गुणस्तर र गति तय गर्ने प्रमुख कडी हो ।',
      sections: [
        [
          '१. मिलेमतो र पुनरावलोकनका समस्या',
          'निश्चित आयातकर्ताको मेसिनसँग मिल्ने स्पेसिफिकेसन बनाउनु र ई–बिडिङमा उही समूहले विभिन्न फर्मबाट दर हाल्नु प्रमुख विकृति हुन् ।',
        ],
        [
          '२. डिजिटल फोरेन्सिक र निर्देशक कालोसूची',
          'सार्वजनिक खरिद अनुगमन कार्यालयको **बोलपत्र प्रणाली (e-GP)** मा साझा IP ठेगाना र क्रमिक बैंक ग्यारेन्टी चिन्ने **स्वचालित मिलेमतो पहिचान सफ्टवेयर** राखिनुपर्छ ।',
          'रू. २० करोडमाथिका स्पेसिफिकेसनको स्वतन्त्र पूर्व–अडिट, ३० दिनभित्र पुनरावलोकन फैसला र कालोसूचीमा कम्पनी मात्र होइन **सञ्चालक व्यक्ति नै ५ वर्ष प्रतिबन्ध** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित डिजिटल फोरेन्सिक र सञ्चालक तहको कालोसूचीले मिलेमतो ठेक्का तोडेर स्वच्छ प्रतिस्पर्धा स्थापित गर्दछ ।',
    },
    rubric: [
      ['Exposed tailored specs, bid clustering, and shell-company blacklisting loopholes.', 'लक्षित स्पेसिफिकेसन र कागजी कम्पनी कालोसूचीको छिद्र देखाइएको ।'],
      ['Proposed e-GP IP/bond forensics, >200M spec audits, and director blacklisting.', 'ई–जीपी फोरेन्सिक, पूर्व–अडिट र सञ्चालक कालोसूची सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2381',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Professional Councils Integrity — NMC, NEC & Nepal Bar Council',
    sourcePath: GG_PDF,
    en: {
      title: 'Reforming Professional Licensing Councils (NMC, NEC & Bar Council) Against Ethics Breaches',
      question:
        'Medical malpractice complaints, fake engineering sign-offs, and attorney fee misconduct rarely trigger license revocations from the Nepal Medical, Engineering, and Bar Councils. Suggest accountability reforms.',
      introduction:
        'Self-governing statutory councils protect public safety only when peer loyalty yields to impartial professional discipline.',
      sections: [
        [
          '1. Guild Protectionism Flaw',
          'Elected executive peers hesitate to suspend fellow doctors, engineers, or lawyers, dragging disciplinary dockets for years.',
        ],
        [
          '2. Lay Public Members & Fast Disciplinary Tribunals',
          'Add **30% non-professional consumer/retired-judge members** onto disciplinary panels, mandate public online registers showing active license suspensions, and enforce strict **Continuing Professional Development (CPD)** credit renewals.',
        ],
      ],
      conclusion:
        'Adding independent public members and open suspension registries restores teeth to Nepal’s statutory professional councils.',
    },
    ne: {
      title: 'नेपाल मेडिकल, इन्जिनियरिङ र बार काउन्सिलको व्यावसायिक अनुशासन सुदृढीकरण',
      question:
        'चिकित्सीय लापरबाही, नक्कली इन्जिनियरिङ नक्सा र कानुनी आचारसंहिता उल्लङ्घनमा पेसागत काउन्सिलहरूबाट प्रभावकारी कारबाही हुन सकेको छैन । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'स्वायत्त पेसागत परिषद्हरूले सहकर्मी बचाउ (Guild Protectionism) भन्दा आम नागरिकको सुरक्षा र पेसागत मर्यादालाई सर्वोपरि राख्नुपर्दछ ।',
      sections: [
        [
          '१. आन्तरिक बचाउको कमजोरी',
          'निर्वाचित पदाधिकारीले सहकर्मीको लाइसेन्स निलम्बन गर्न अनिच्छा देखाउँदा पीडितले न्याय पाउँदैनन् ।',
        ],
        [
          '२. गैर–पेसागत सदस्य र खुला अभिलेख',
          'अनुशासन समितिमा **३०% स्वतन्त्र नागरिक/अवकाशप्राप्त न्यायाधीश सदस्य** समावेश गरी निलम्बित लाइसेन्सको विवरण अनलाइन सार्वजनिक र नियमित **निरन्तर पेसागत विकास (CPD)** नवीकरण अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र अनुशासन प्यानल र खुला लाइसेन्स अभिलेखले पेसागत परिषद्हरूलाई जनविश्वासको वास्तविक रक्षक बनाउँछ ।',
    },
    rubric: [
      ['Identified peer-guild protectionism stalling disciplinary action.', 'सहकर्मी बचाउ प्रवृत्तिको कमजोरी स्पष्ट पारिएको ।'],
      ['Proposed 30% lay/judicial panel members, public suspension lists, and CPD renewals.', '३०% स्वतन्त्र सदस्य, खुला सूची र CPD नवीकरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2382',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Economic Diplomacy & LDC Graduation Governance Readiness (2026)',
    sourcePath: SO_PDF,
    en: {
      title: 'Upgrading Nepal’s Economic Diplomacy Apparatus for Post-LDC Graduation Trade',
      question:
        'As Nepal graduates from Least Developed Country (LDC) status in November 2026, preferential tariff exemptions expire across key export markets. How must the Foreign and Commerce ministries retool economic diplomacy?',
      introduction:
        'Post-2026 tariff cliffs in the EU, UK, and Canada threaten Nepal’s garment, carpet, pashmina, and agro-export margins unless diplomats secure new market access.',
      sections: [
        [
          '1. Readiness Gaps',
          'MoFA missions lack commercial attachés trained in Rules-of-Origin negotiations, GSP+ human-rights/labor compliance, and sanitary-phytosanitary (SPS) mutual recognition.',
        ],
        [
          '2. Coordinated Trade–Diplomacy Architecture',
          'Deploy **Commerce–MoFA Joint Commercial Attachés** in top 10 export/FDI hubs, fast-track EU **GSP+ convention ratification audits**, and tie bilateral transit diplomacy directly to **quarantine-lab certification and dry-port cold chains**.',
        ],
      ],
      conclusion:
        'Proactive GSP+ negotiations and SPS mutual-recognition pacts turn post-LDC graduation from a tariff shock into competitive export upgrading.',
    },
    ne: {
      title: 'सन् २०२६ को LDC स्तरोन्नति र नेपालको आर्थिक कूटनीति पुनर्संरचना',
      question:
        'सन् २०२६ मा अतिकम विकसित मुलुक (LDC) बाट स्तरोन्नति भएपछि भन्सार सहुलियत घट्ने सन्दर्भमा परराष्ट्र र वाणिज्य मन्त्रालयले आर्थिक कूटनीति कसरी सुदृढ गर्नुपर्छ ? लेख्नुहोस् ।',
      introduction:
        'स्तरोन्नतिपछि गुम्ने भन्सार सहुलियतको क्षतिपूर्ति समयमै व्यापार सम्झौता, GSP+ सुविधा र गुणस्तर प्रमाणीकरण कूटनीतिबाट मात्र सम्भव छ ।',
      sections: [
        [
          '१. तयारीको खाडल',
          'नियोगहरूमा व्यापार तथा उत्पत्ति नियम विज्ञको कमी र क्वारेन्टाइन तथा मापदण्ड (SPS) मान्यता सम्झौतामा ढिलाइ मुख्य चुनौती हुन् ।',
        ],
        [
          '२. वाणिज्य–परराष्ट्र संयुक्त कूटनीति',
          'प्रमुख १० व्यापारिक साझेदार देशमा **वाणिज्य र परराष्ट्रको संयुक्त व्यापार सहचारी** खटाई EU को **GSP+ सहुलियत वार्ता** र नाकामा **अन्तर्राष्ट्रिय मान्यताप्राप्त क्वारेन्टाइन ल्याब** सम्झौता टुङ्ग्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'लक्षित व्यापार सहचारी र GSP+ तयारीले LDC स्तरोन्नतिलाई निर्यात झट्काबाट गुणस्तरीय बजार विस्तारमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Flagged 2026 preference erosion across EU/UK/Canada export lines.', '२०२६ स्तरोन्नतिपछिको भन्सार सहुलियत ह्रास स्पष्ट पारिएको ।'],
      ['Recommended joint trade attachés, GSP+ ratification steps, and SPS lab recognition.', 'संयुक्त व्यापार सहचारी, GSP+ र SPS मान्यता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2383',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'NHRC & Constitutional Commissions — Compliance Gap in Executive Implementation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Closing the Compliance Gap on NHRC & Constitutional Commission Recommendations',
      question:
        'Under the Constitution, the National Human Rights Commission (NHRC), Dalit, Women, and Inclusion Commissions investigate abuses and submit annual reports—yet executive implementation hovers below 15%. Propose binding compliance mechanisms.',
      introduction:
        'Paper recommendations that gather cabinet dust erode faith in constitutional human-rights guarantees and breed international reputational harm.',
      sections: [
        [
          '1. Structural Reasons for Low Enforcement',
          'Ministries treat NHRC compensation/prosecution directives as non-binding moral opinions while Parliamentary Committees rarely hold follow-up hearings on annual reports.',
          'Inclusion commissions lack regional investigation branches and statutory authority to summon reluctant district police or CDO files.',
        ],
        [
          '2. Enforceable Statutory Compliance Loop',
          'Mandate a **90-Day Reasoned Ministerial Action-Taken Report (ATR)** tabled publicly in Parliament whenever NHRC recommends prosecution or compensation—forcing the Attorney General to state written legal grounds if declining.',
          'Establish a **Central Human-Rights Compensation Fund** funded automatically for verified torture/custodial claims, clawed back from guilty agencies’ operational budgets.',
          'Create a **Joint Constitutional Commissions Parliamentary Committee** tracking annual compliance percentages publicly.',
        ],
      ],
      conclusion:
        'Mandatory 90-day Attorney General justifications and automatic victim-compensation escrows convert constitutional reports into real human-rights remedies.',
    },
    ne: {
      title: 'राष्ट्रिय मानवअधिकार आयोग र संवैधानिक आयोगका सिफारिस कार्यान्वयनको खाडल पुर्ने उपाय',
      question:
        'संवैधानिक आयोगहरूले दिएका मानवअधिकार र समावेशीकरणसम्बन्धी सिफारिसहरूको कार्यान्वयन १५% भन्दा कम रहँदा दण्डहीनता बढेको छ । बाध्यकारी कार्यान्वयन संयन्त्रको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'आयोगका प्रतिवेदन राष्ट्रपति र संसद्मा थन्किने तर पीडितले क्षतिपूर्ति तथा दोषीले सजाय नपाउने अवस्थाले संवैधानिक न्यायको उपहास गर्दछ ।',
      sections: [
        [
          '१. कार्यान्वयन कमजोर हुनुका कारण',
          'मन्त्रालयले सिफारिसलाई बाध्यकारी नमान्नु, महान्यायाधिवक्ताले मुद्दा नचलाउनु र संसद्मा वार्षिक प्रतिवेदनमाथि छलफल नहुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. बाध्यकारी पालना चक्र',
          'सिफारिस प्राप्त भएको **९० दिनभित्र लिखित कार्यान्वयन प्रतिवेदन (ATR)** र मुद्दा नचलाउने भए महान्यायाधिवक्ताको लिखित कारण संसद्मा पेस गरिनुपर्छ ।',
          'क्षतिपूर्ति सिफारिस स्वतः भुक्तानी हुने **केन्द्रीय पीडित क्षतिपूर्ति कोष** (दोषी निकायको बजेटबाट कट्टा हुने) र **संयुक्त संसदीय आयोग अनुगमन समिति** बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        '९० दिने बाध्यकारी जवाफ र स्वतः क्षतिपूर्ति कोषले संवैधानिक आयोगका सिफारिसलाई कागजबाट पीडितको न्यायमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed advisory dismissal by ministries and absent Parliamentary ATR follow-up.', 'मन्त्रालयको बेवास्ता र संसदीय अनुगमन अभाव देखाइएको ।'],
      ['Proposed 90-day reasoned AG justifications, compensation escrow, and Joint Committee.', '९० दिने ATR, क्षतिपूर्ति कोष र संयुक्त संसदीय समिति सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2384',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Immigration Act 2049 & Biometric Border / Visa-Overstay Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Modernizing Tribhuvan Airport & Land-Border Immigration Against Visa Abuse & Trafficking',
      question:
        'Manual stamping, fake tourist-visa labor departures (*Visit Visa racket*), and unmonitored visa overstayers strain Nepal’s border integrity. Outline an e-Immigration modernization plan.',
      introduction:
        'Immigration desks must balance seamless welcome for legitimate tourists against sharp detection of human traffickers and document fraud.',
      sections: [
        [
          '1. Legacy Vulnerability Points',
          'Subjective counter profiling at TIA sparks harassment of genuine youth travelers while bribery lets trafficked victims fly without verified host sponsorships.',
        ],
        [
          '2. Pre-Travel E-Visa & Biometric E-Gates',
          'Replace discretionary airport questioning with **Advance Passenger Information (API)** risk engines, deploy automated **Biometric E-Gates** linked to NID/Interpol watchlists, and inspect overseas recruiting sponsorships digitally 72 hours pre-flight.',
        ],
      ],
      conclusion:
        'Algorithmic pre-travel vetting and biometric e-gates replace humiliating counter profiling with fast, corrupt-free border security.',
    },
    ne: {
      title: 'अध्यागमन प्रशासनको आधुनिकीकरण: भिजिट भिसा विकृति र बायोमेट्रिक ई–गेट',
      question:
        'त्रिभुवन विमानस्थलमा भिजिट भिसाका नाममा मानव तस्करी र यात्रुमाथि हुने तजबिजी सोधपुछको विवाद हटाउन ई–अध्यागमन आधुनिकीकरणको योजना लेख्नुहोस् ।',
      introduction:
        'अध्यागमन प्रशासनले वास्तविक पर्यटक र श्रमिकलाई सम्मानजनक सुविधा दिँदै मानव तस्करी तथा नक्कली कागजात कडाइका साथ रोक्नुपर्दछ ।',
      sections: [
        [
          '१. विद्यमान कमजोरी',
          'काउन्टरमा हुने व्यक्तिनिष्ठ केरकारले इमानदार यात्रुलाई सास्ती दिने तर सेटिङमा तस्करी नरोकिने विरोधाभास देखिन्छ ।',
        ],
        [
          '२. प्रविधि–आधारित सीमा सुरक्षा',
          'यात्राको ७२ घण्टाअगावै **अग्रिम यात्रु सूचना (API) र डिजिटल प्रायोजन जाँच**, राष्ट्रिय परिचयपत्र र इन्टरपोलसँग जोडिएको **बायोमेट्रिक ई–गेट** जडान गरी काउन्टर तजबिजी हटाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल पूर्व–जाँच र बायोमेट्रिक ई–गेटले विमानस्थलको सेटिङ र यात्रु झन्झट दुवै अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Critiqued subjective counter profiling failing to curb organized visit-visa smuggling.', 'तजबिजी केरकार र भिजिट भिसा सेटिङको विरोधाभास देखाइएको ।'],
      ['Proposed API pre-screening, biometric e-gates, and digital sponsorship audits.', 'API पूर्व–जाँच, बायोमेट्रिक ई–गेट र डिजिटल प्रायोजन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2385',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Extradition & Mutual Legal Assistance Act 2070 — Transnational Crime',
    sourcePath: CORR_PDF,
    en: {
      title: 'Operationalizing Mutual Legal Assistance (MLA) Against Transnational Cyber & Financial Crime',
      question:
        'Crypto scams, call-center frauds, and fugitives parking embezzled funds abroad exploit outdated bilateral extradition gaps. How should Nepal activate its MLA 2070 framework?',
      introduction:
        'Physical borders no longer contain money launderers and cyber fraudsters, requiring fast cross-border evidence and asset-freeze diplomacy.',
      sections: [
        [
          '1. Transnational Bottlenecks',
          'Slow diplomatic-pouch Letters Rogatory allow suspects to liquidate foreign accounts months before courts obtain bank records.',
        ],
        [
          '2. Fast-Track MLA & Treaty Expansion',
          'Designate a **24/7 MoHA–OAG Central MLA Electronic Desk**, sign **bilateral MLA & Extradition treaties** with top remittance/destination corridors (UAE, India, Malaysia, Australia), and join regional **Egmont/Interpol rapid asset-freeze networks**.',
        ],
      ],
      conclusion:
        'Electronic MLA central authorities and targeted bilateral pacts deny offshore safe havens to Nepali financial fugitives.',
    },
    ne: {
      title: 'अन्तरदेशीय साइबर र आर्थिक अपराध विरुद्ध पारस्परिक कानुनी सहायता (MLA) सक्रियता',
      question:
        'क्रिप्टो, अनलाइन ठगी र भ्रष्टाचारको रकम विदेश लुकाउने अपराधीलाई कानुनी दायरामा ल्याउन पारस्परिक कानुनी सहायता ऐन २०७० लाई कसरी सक्रिय बनाउने ? लेख्नुहोस् ।',
      introduction:
        'सीमापार फैलिएका आर्थिक र साइबर अपराध नियन्त्रणका लागि कूटनीतिक र न्यायिक सहकार्यको गति अपराधीभन्दा छिटो हुनुपर्दछ ।',
      sections: [
        [
          '१. कानुनी ढिलाइको फाइदा',
          'परम्परागत कूटनीतिक च्यानलबाट प्रमाण माग्दा महिनौँ लाग्ने हुँदा अभियुक्तले विदेशी खाताको रकम सारिसक्ने जोखिम रहन्छ ।',
        ],
        [
          '२. द्रुत MLA र द्विपक्षीय सन्धि विस्तार',
          'गृह र महान्यायाधिवक्ता कार्यालयमा **२४ घण्टे ई–MLA केन्द्रीय डेस्क** स्थापना गरी प्रमुख गन्तव्य मुलुकसँग सुपुर्दगी तथा **एग्मोन्ट/इन्टरपोल द्रुत सम्पत्ति रोक्का सञ्जाल** सक्रिय पारिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल MLA डेस्क र लक्षित द्विपक्षीय सन्धिले विदेशी भूमिमा लुकाइएको अवैध सम्पत्ति फिर्ता ल्याउन मार्ग प्रशस्त गर्दछ ।',
    },
    rubric: [
      ['Noted slow diplomatic Letters Rogatory enabling offshore asset flight.', 'ढिलो कूटनीतिक पत्रव्यवहारले रकम पलायन हुने देखाइएको ।'],
      ['Proposed e-MLA central desk, key-corridor treaties, and rapid asset-freeze links.', 'ई–MLA डेस्क, प्रमुख देशसँग सन्धि र द्रुत सम्पत्ति रोक्का सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2386',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Transitional Justice (TRC & CIEDP) — Victim-Centric Impartiality',
    sourcePath: CONST_PDF,
    en: {
      title: 'Delivering Credible Transitional Justice Through Victim-Centric TRC & CIEDP Administration',
      question:
        'Nearly two decades after the Comprehensive Peace Accord, conflict victims still await truth, reparations, and closure due to stalled appointments and amnesty disputes. Outline administrative principles for credible TRC/CIEDP execution.',
      introduction:
        'Unresolved conflict-era grievances erode long-term institutional trust in the state’s rule of law across rural Nepal.',
      sections: [
        [
          '1. Why Past Commissions Stalled',
          'Top-down partisan commissioner picks alienated victim groups, while sweeping amnesty drafts violated Supreme Court benchmarks (*Suman Adhikari*) barring pardons for grave crimes.',
        ],
        [
          '2. Victim-Centered Operational Pillars',
          'Ensure **independent public-consultation commission selection** protected from party quotas and insulated with multi-year administrative budgets.',
          'Separate **non-amnestiable serious violations** (enforced disappearance, murder, torture, sexual violence) routed to special courts from reconcilable cases handled via dignified **community truth-telling**.',
          'Automate **Guaranteed Reparations** (free education, trauma healthcare, pension IDs, psychosocial hubs) directly via municipal social registries without forcing elderly families back to Kathmandu.',
        ],
      ],
      conclusion:
        'Combining non-partisan commissioners, Supreme Court-compliant accountability, and localized victim reparations closes Nepal’s peace chapter honorably.',
    },
    ne: {
      title: 'सङ्क्रमणकालीन न्याय (TRC र बेपत्ता आयोग) मा पीडित–केन्द्रित निष्पक्ष प्रशासन',
      question:
        'विस्तृत शान्ति सम्झौताको झण्डै दुई दशकपछि पनि द्वन्द्वपीडितले सत्य, न्याय र परिपूरण नपाउनुका कारण विश्लेषण गर्दै विश्वसनीय सङ्क्रमणकालीन न्याय प्रशासनका आधारहरू लेख्नुहोस् ।',
      introduction:
        'पीडितको आत्मसम्मान र सर्वोच्च अदालतको नजिरअनुरूपको न्यायबिना दिगो शान्ति र कानुनी राज्य सुदृढ हुन सक्दैन ।',
      sections: [
        [
          '१. विगतका आयोग असफल हुनुका कारण',
          'आयोगमा दलीय नियुक्ति, गम्भीर मानवअधिकार उल्लङ्घनमा आममाफीको प्रयास र पीडितसँग अर्थपूर्ण परामर्शको अभाव मुख्य कारण हुन् ।',
        ],
        [
          '२. पीडित–केन्द्रित कार्यान्वयन आधार',
          '**गैर–दलीय खुला छनोट** बाट निष्पक्ष आयुक्त चयन गरी गम्भीर अपराध (हत्या, बेपत्ता, यातना, यौन हिंसा) लाई विशेष अदालत र अन्यमा पीडितको सहमतिमा मेलमिलाप गरिनुपर्छ ।',
          'परिपूरण सेवा (निःशुल्क स्वास्थ्य, मनोसामाजिक परामर्श, शिक्षा र परिचयपत्र) का लागि काठमाडौँ धाउन नपर्ने गरी **स्थानीय तहमै डिजिटल सेवा** पुर्याइनुपर्छ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष आयोग, गम्भीर अपराधमा जबाफदेहिता र स्थानीय तहमै परिपूरणले शान्ति प्रक्रियालाई सम्मानजनक निष्कर्षमा पुर्याउँछ ।',
    },
    rubric: [
      ['Linked past failure to partisan picks and Supreme Court non-amnesty conflicts.', 'दलीय चयन र आममाफी विवादले आयोग अड्किएको देखाइएको ।'],
      ['Outlined independent selection, grave-crime separation, and localized reparations.', 'स्वतन्त्र चयन, गम्भीर अपराध पृथकीकरण र स्थानीय परिपूरण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2387',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Patent, Design & Trademark Act 2022 — Intellectual Property Governance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Upgrading Intellectual Property (IP) & Geographical Indication (GI) Governance',
      question:
        'Under the dated 1965 Patent, Design and Trademark Act, foreign brands get pirated locally while Nepal’s unique Orthodox tea, Himalayan honey, and Jumla Marsi rice lack enforceable GI protection. Recommend IP reforms.',
      introduction:
        'Modern innovation and niche agricultural exports fail when counterfeit trademarks win domestic registration faster than authentic creators.',
      sections: [
        [
          '1. Outdated Statute & Counterfeit Risk',
          'Minimal fines and manual DoI registry searches allow brand-squatting, deterring global franchises and tech startups.',
        ],
        [
          '2. Unified IP Office & Agricultural GI',
          'Enact the comprehensive **Industrial Property Code**, elevate Department of Industry’s IP desk into a digitized **National IP Office** using AI prior-art search, and fast-track **Geographical Indication (GI)** seals for Ilam Tea, Palpa Dhaka, and Mustang Apples.',
        ],
      ],
      conclusion:
        'Modern IP laws and GI certification turn Nepal’s unique cultural and highland goods into protected global premium brands.',
    },
    ne: {
      title: 'बौद्धिक सम्पत्ति (IP) र भौगोलिक सङ्केत (GI) संरक्षणको कानुनी तथा संस्थागत सुधार',
      question:
        'विसं २०२२ को पुरानो पेटेन्ट, डिजाइन र ट्रेडमार्क ऐनले आधुनिक प्रविधि, विदेशी ब्रान्ड चोरी र इलाम चिया वा जुम्ली मार्सी जस्ता वस्तुको भौगोलिक सङ्केत (GI) जोगाउन सकेको छैन । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'नवप्रवर्तन र नेपाली विशिष्ट कृषि–हस्तकला उत्पादनको विश्व बजार मूल्य जोगाउन आधुनिक बौद्धिक सम्पत्ति प्रशासन अपरिहार्य छ ।',
      sections: [
        [
          '१. पुरानो कानुनका कमजोरी',
          'न्यून दण्ड जरिवाना र म्यानुअल अभिलेख प्रणालीका कारण प्रसिद्ध ब्रान्ड नक्कल गर्ने र स्टार्टअपको सिर्जना चोरी हुने जोखिम उच्च छ ।',
        ],
        [
          '२. एकीकृत IP कार्यालय र GI ब्रान्डिङ',
          'आधुनिक **एकीकृत बौद्धिक सम्पत्ति ऐन** लागू गरी डिजिटल सर्चसहितको **राष्ट्रिय IP कार्यालय** खडा गर्नुपर्छ र इलाम चिया, पाल्पाली ढाका तथा हिमाली महमा **भौगोलिक सङ्केत (GI)** दर्ता तीव्र पारिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सशक्त IP नियमन र GI प्रमाणपत्रले नेपाली मौलिक उत्पादनलाई अन्तर्राष्ट्रिय उच्च–मूल्य बजारमा सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Exposed 1965 Act inadequacy against brand squatting and absent GI protection.', '२०२२ को ऐनको अपर्याप्तता र GI अभाव स्पष्ट पारिएको ।'],
      ['Proposed Industrial Property Code, digitized IP Office, and GI sealing for local goods.', 'आधुनिक IP ऐन, डिजिटल कार्यालय र स्थानीय वस्तुको GI दर्ता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2388',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'UN Peacekeeping Selection & Armed Forces Veteran Reintegration Governance',
    sourcePath: SO_PDF,
    en: {
      title: 'Sustaining Meritocracy in UN Peacekeeping Deployments & Veteran Transition',
      question:
        'Nepali Army, Police, and APF personnel rank among top global UN Blue Helmets, yet periodic rumors of selection favoritism or welfare fund opacity risk tarnishing reputation. Suggest governance safeguards.',
      introduction:
        'Peacekeeping builds Nepal’s global diplomatic equity and foreign-exchange reserves, demanding zero tolerance for internal selection bias.',
      sections: [
        [
          '1. Integrity Pressures',
          'High financial stakes of UN allowances generate fierce competition inside ranks, alongside challenges adapting retired peacekeepers into civilian tech/security leadership.',
        ],
        [
          '2. Transparent Selection & Civilian Transition',
          'Publish **computerized seniority–fitness–conduct scorecards** for UN mission rosters, apply **zero-tolerance human-rights vetting**, audit Soldier Welfare Funds transparently, and partner with NASC/private sectors for **Veteran Cybersecurity & Logistics Fellowships**.',
        ],
      ],
      conclusion:
        'Transparent mission rosters and structured veteran civilian fellowships uphold Nepal’s gold-standard peacekeeping prestige.',
    },
    ne: {
      title: 'संयुक्त राष्ट्रसंघीय शान्ति सेना छनोटमा पारदर्शिता र भूतपूर्व सैनिक पुनःएकीकरण',
      question:
        'शान्ति सेना (UN Peacekeeping) मा नेपालको विश्वव्यापी प्रतिष्ठा जोगाउन छनोट प्रक्रियामा निष्पक्षता, कल्याणकारी कोषको पारदर्शिता र अवकाशपछिको उपयोगबारे सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'नेपालको कूटनीतिक पहिचान र व्यावसायिक दक्षताको प्रतीक शान्ति मिसनलाई आन्तरिक गुनासो र मानवअधिकार प्रश्नबाट मुक्त राख्नु जरुरी छ ।',
      sections: [
        [
          '१. पारदर्शिता र पुनःस्थापना चुनौती',
          'आकर्षक भत्ताका कारण छनोटमा प्रतिस्पर्धा र अवकाशपछि युवा उमेरमै निवृत्त जनशक्तिको उत्पादक उपयोग नहुनु मुख्य सवाल हुन् ।',
        ],
        [
          '२. डिजिटल रोस्टर र नागरिक रूपान्तरण',
          'ज्येष्ठता, शारीरिक र आचरण अङ्क देखिने **कम्प्युटरकृत छनोट रोस्टर**, कडा मानवअधिकार परीक्षण, कल्याणकारी कोषको खुला लेखापरीक्षण र अवकाशप्राप्तका लागि **विपद्–साइबर–लजिस्टिक फेलोसिप** चलाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'मेरिटमा आधारित डिजिटल छनोट र नागरिक सीप रूपान्तरणले नेपालको शान्ति मिसन प्रतिष्ठालाई अझ उचाइमा पुर्याउँछ ।',
    },
    rubric: [
      ['Noted selection integrity pressures and underutilized early-retired veterans.', 'छनोट प्रतिस्पर्धा र अवकाशप्राप्त जनशक्ति उपयोगको सवाल उठाइएको ।'],
      ['Proposed computerized rosters, human-rights vetting, and civilian skill fellowships.', 'कम्प्युटरकृत रोस्टर, मानवअधिकार परीक्षण र सीप फेलोसिप सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2389',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Consular Crisis Evacuation SOP — Warzones & Global Pandemics',
    sourcePath: SO_PDF,
    en: {
      title: 'Designing a Standing Foreign-Crisis Evacuation SOP for Nepalis in Warzones & Disasters',
      question:
        'From the Russia–Ukraine conflict and Israel–Gaza to Libya and sudden Gulf escalations, Nepali workers repeatedly find themselves stranded without embassy contact or evacuation charters. Build a standing whole-of-government Crisis Evacuation SOP.',
      introduction:
        'Waiting until missiles fly to trace undocumented Nepalis abroad wastes precious golden hours during diplomatic airlifts.',
      sections: [
        [
          '1. Why Ad-Hoc Rescues Falter',
          'Many Nepalis arrive via irregular third-country *Visit Visa* channels missing from DoFE registries, while inter-ministry disputes between MoFA, Tourism, and Finance delay charter flights.',
        ],
        [
          '2. Four-Stage Standing Evacuation Protocol',
          'Launch a voluntary **Real-Time Geo-Tagged Diaspora App ("Surakshit Pravasi")** pre-registering embassy alerts regardless of visa legality.',
          'Pre-negotiate **Standing Bilateral Evacuation Agreements** with friendly neighbors (India/regional hubs) and **Nepal Airlines wet-lease standby slots** triggered automatically at Red-Alert Tier 3.',
          'Create an instantly accessible **Consular Emergency Revolving Fund** freeing ambassadors from slow Finance Ministry file approvals during active evacuations.',
        ],
      ],
      conclusion:
        'Pre-registered diaspora registries, regional airlift pacts, and standing emergency funds save Nepali lives within hours rather than weeks.',
    },
    ne: {
      title: 'युद्ध र विदेशी विपद्मा फसेका नेपालीको उद्धारका लागि स्थायी कूटनीतिक कार्यविधि (SOP)',
      question:
        'रूस–युक्रेन, इजरायल वा अन्य द्वन्द्व र विपद्मा नेपालीहरू फस्दा तथ्याङ्क अभाव र सरकारी ढिलासुस्तीले उद्धारमा समस्या देखिने गरेको छ । स्थायी आकस्मिक उद्धार कार्यविधि प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सङ्कट सुरु भएपछि मात्र कुन देशमा कति नेपाली छन् भनी खोज्न थाल्नुले अमूल्य समय र जीवन जोखिममा पार्दछ ।',
      sections: [
        [
          '१. आकस्मिक उद्धारका अवरोध',
          'अनौपचारिक र तेस्रो देश हुँदै गएका नेपालीको अभिलेख नहुनु तथा परराष्ट्र, अर्थ र पर्यटन मन्त्रालयबीच चार्टर खर्च स्वीकृतिमा ढिलाइ हुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. चार–चरणीय स्थायी उद्धार प्रोटोकल',
          'भिसा अवस्था जस्तोसुकै भए पनि **स्वैच्छिक जियो–ट्याग ‘सुरक्षित प्रवासी’ एप** बाट पूर्व–दर्ता गरी नजिकका मित्र राष्ट्रसँग **अग्रिम संयुक्त उद्धार सम्झौता** गरिनुपर्छ ।',
          'नेपाल वायुसेवासँग आकस्मिक स्ट्यान्डबाई सम्झौता र राजदूतले तुरुन्त खर्च गर्न पाउने **स्थायी आकस्मिक कन्सुलर घुम्ती कोष** स्थापना गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम दर्ता, क्षेत्रीय उद्धार साझेदारी र तत्काल चल्ने आकस्मिक कोषले सङ्कटमा परेका नेपालीको छिटो र सुरक्षित घरफिर्ती सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Diagnosed missing irregular-migrant registries and charter budget-clearance delays.', 'अनौपचारिक श्रमिक अभिलेख अभाव र चार्टर स्वीकृति ढिलाइ देखाइएको ।'],
      ['Proposed diaspora alert app, bilateral airlift pacts, and standing embassy fund.', 'प्रवासी एप, मित्र राष्ट्र उद्धार सम्झौता र आकस्मिक कोष सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2390',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Nuclear, Radiation & Cable-Car / Ropeway Technical Safety Regulation',
    sourcePath: GG_PDF,
    en: {
      title: 'Closing Safety Regulatory Gaps in Radiation Clinics, Cable Cars & Adventure Sports',
      question:
        'Proliferating CT-scan/oncology radiation labs, mountain cable cars, and bungee/paragliding operators often operate without unified technical safety inspectors. Propose a modern safety-engineering governance regime.',
      introduction:
        'Rapid tourism and medical-tech growth outpaces fragmented nineteenth-century mechanical inspection mandates.',
      sections: [
        [
          '1. Fragmented Inspection Blind Spots',
          'Under the Radioactive Materials Act 2077 and Civil Aviation/Tourism rules, periodic stress-testing of ropes, radiation shielding, and pilot tandem logs remains weak.',
        ],
        [
          '2. Independent Safety Certifications',
          'Enforce **annual ISO-accredited Third-Party Mechanical & Radiation Audits** uploaded publicly before municipal business-tax renewal, backed by **instant QR-scannable Safety Clearance Tags** on every cable-car cabin and X-ray clinic.',
        ],
      ],
      conclusion:
        'Mandatory third-party engineering audits tied to QR safety tags safeguard medical patients and adventure tourists alike.',
    },
    ne: {
      title: 'विकिरण प्रयोगशाला, केबलकार र साहसिक पर्यटनमा प्राविधिक सुरक्षा नियमन',
      question:
        'अस्पतालका एक्स–रे/रेडियोथेरापी, पहाडी केबलकार र प्याराग्लाइडिङ–बञ्जी जस्ता साहसिक सेवामा नियमित प्राविधिक सुरक्षा परीक्षण कमजोर छ । आधुनिक सुरक्षा नियमन उपाय लेख्नुहोस् ।',
      introduction:
        'चिकित्सा प्रविधि र साहसिक पर्यटनको विस्तारसँगै सानो प्राविधिक त्रुटि ठुलो मानवीय दुर्घटनामा बदलिने जोखिम उच्च रहन्छ ।',
      sections: [
        [
          '१. खण्डित निरीक्षणको जोखिम',
          'रेडियोधर्मी पदार्थ ऐन २०७७ र पर्यटन नियमावली भए पनि नियमित लट्ठा तन्काइ, विकिरण चुहावट र सुरक्षा लग परीक्षण कागजी छ ।',
        ],
        [
          '२. तेस्रो–पक्ष अडिट र QR सुरक्षा ट्याग',
          'वार्षिक नवीकरणअघि **मान्यताप्राप्त तेस्रो–पक्ष इन्जिनियरिङ र विकिरण परीक्षण** अनिवार्य गरी हरेक केबलकार र ल्याबमा यात्रुले स्क्यान गर्न मिल्ने **सार्वजनिक QR सुरक्षा प्रमाणपत्र** टाँसिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र प्राविधिक अडिट र देखिने QR सुरक्षा ट्यागले बिरामी र पर्यटकको जीवन सुरक्षा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Identified inspection gaps across medical radiation and adventure/ropeway infrastructure.', 'चिकित्सा विकिरण र केबलकार/साहसिक सेवाको सुरक्षा कमी देखाइएको ।'],
      ['Recommended annual third-party engineering audits and visible QR safety certificates.', 'तेस्रो–पक्ष अडिट र सार्वजनिक QR सुरक्षा ट्याग सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2391',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Private Security Companies & Cash-in-Transit Regulation',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulating Nepal’s Booming Private Security Guard & Cash-in-Transit Industry',
      question:
        'Hundreds of private security firms guard banks, malls, and armored cash vans with minimal wage compliance, inconsistent vetting, and patchy weapon/CCTV training. Propose a licensing framework.',
      introduction:
        'Private guards now outnumber uniformed police in commercial hubs, yet operate under thin company registration rules.',
      sections: [
        [
          '1. Governance Risks',
          'Unvetted night guards, sub-minimum-wage shifts causing fatigue, and unarmored cash-van transport create robbery and labor-abuse risks.',
        ],
        [
          '2. Ministry of Home Licensing & Standards',
          'Enact a **Private Security Regulation Act** requiring Nepal Police **criminal-background clearance**, mandatory **80-hour crowd/fire/first-aid training**, GPS-tracked armored cash-vans, and Labor Act compliance before bank contracts.',
        ],
      ],
      conclusion:
        'Police vetting, certified training, and minimum-wage compliance turn private guards into reliable partners for urban crime prevention.',
    },
    ne: {
      title: 'निजी सुरक्षा कम्पनी र नगद ढुवानी (Cash-in-Transit) सेवाको नियमन',
      question:
        'बैंक, सपिङ मल र नगद भ्यान सुरक्षामा खटिने निजी सुरक्षा कम्पनीहरूमा न्यूनतम पारिश्रमिक, पृष्ठभूमि जाँच र तालिमको स्पष्ट मापदण्ड अभाव छ । नियमन ढाँचा लेख्नुहोस् ।',
      introduction:
        'व्यावसायिक क्षेत्रमा निजी सुरक्षा गार्डको सङ्ख्या व्यापक बढ्दै जाँदा तिनको व्यावसायिक दक्षता र श्रम सुरक्षा नियमन गर्नु जरुरी छ ।',
      sections: [
        [
          '१. नियमन अभावका जोखिम',
          'प्रहरी चारित्रिक परीक्षण नहुनु, श्रम ऐनभन्दा कम तलबमा १२ घण्टे ड्युटी र असुरक्षित गाडीमा नगद ओसारपसार प्रमुख जोखिम हुन् ।',
        ],
        [
          '२. गृह इजाजत र तालिम मापदण्ड',
          'निजी सुरक्षा नियमन ऐनमार्फत **प्रहरी चारित्रिक प्रमाणपत्र, ८० घण्टे अग्नि–प्राथमिक उपचार तालिम**, GPS जडित बख्तरबन्द नगद भ्यान र बैंक ठेक्कामा **न्यूनतम श्रम भुक्तानी सर्त** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रहरी जाँच, अनिवार्य तालिम र उचित पारिश्रमिकले निजी सुरक्षा क्षेत्रलाई भरपर्दो सहरी सुरक्षा साझेदार बनाउँछ ।',
    },
    rubric: [
      ['Flagged unvetted hiring, labor violations, and unarmored cash transit.', 'चारित्रिक जाँच अभाव, श्रम शोषण र असुरक्षित नगद ढुवानी देखाइएको ।'],
      ['Proposed police clearance, 80-hr training, GPS vans, and Labor Act bank conditions.', 'प्रहरी जाँच, तालिम, GPS भ्यान र श्रम सर्त सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2392',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'National Security Council (Art. 266) — Whole-of-Government Non-Traditional Security',
    sourcePath: CONST_PDF,
    en: {
      title: 'Expanding the National Security Council (Art. 266) Beyond Military Crises to Climate, Energy & Cyber Threats',
      question:
        'Twenty-first-century threats to Nepal come primarily from glacial lake outbursts (GLOFs), cross-border pandemic shocks, cyber blackouts, and energy/supply-chain blockades rather than conventional armies. How should the National Security Council (NSC) modernize its doctrine?',
      introduction:
        'Article 266 tasks the Prime Minister-led National Security Council with formulating Nepal’s overarching defense and security policy.',
      sections: [
        [
          '1. Legacy Military-Only Tunnel Vision',
          'Historically, NSC deliberations centered narrowly on troop deployments and conventional borders while climate, cyber, food, and economic supply shocks stayed siloed in weak line ministries.',
        ],
        [
          '2. Comprehensive Security Doctrine Modernization',
          'Equip the **NSC Secretariat** with civilian **Climate-Security, Supply-Chain, and Cyber Intelligence Analysts** alongside security chiefs.',
          'Maintain **90-day Strategic Reserve Buffers** for petroleum, grain, and essential medicines plus diversified northern/southern transit corridors.',
          'Coordinate an annual **National Resilience Stress Test** across NEA power grids, airport ATC, and telecom backbones against GLOF floods and ransomware.',
        ],
      ],
      conclusion:
        'Embedding climate, cyber, and supply-chain resilience inside Article 266 governance turns defense doctrine into holistic national survival.',
    },
    ne: {
      title: 'राष्ट्रिय सुरक्षा परिषद् (धारा २६६) को आधुनिक दृष्टि: जलवायु, साइबर र आपूर्ति सुरक्षा',
      question:
        'नेपालको सुरक्षा चुनौती परम्परागत सैन्य आक्रमणभन्दा हिमताल विस्फोट (GLOF), महामारी, साइबर हमला र इन्धन–खाद्यान्न आपूर्ति अवरोधमा केन्द्रित हुँदै छ । राष्ट्रिय सुरक्षा परिषद्को रणनीति कसरी आधुनिक बनाउने ?',
      introduction:
        'धारा २६६ अन्तर्गतको राष्ट्रिय सुरक्षा परिषद्ले समग्र राष्ट्रिय हित, मानवीय र गैर–परम्परागत सुरक्षा संकटलाई एउटै छातामा समेट्नुपर्दछ ।',
      sections: [
        [
          '१. परम्परागत सोचको सीमा',
          'सुरक्षा परिषद्को दायरा सेना र सीमा गस्तीमा मात्र सीमित रहँदा जलवायु विपद्, साइबर आक्रमण र आपूर्ति शृङ्खला झट्का अलग–अलग मन्त्रालयमा छरिएका छन् ।',
        ],
        [
          '२. समग्र सुरक्षा सिद्धान्त आधुनिकीकरण',
          'सुरक्षा परिषद् सचिवालयमा **जलवायु–सुरक्षा, साइबर र रणनीतिक आपूर्ति विश्लेषक** समावेश गरिनुपर्छ ।',
          'इन्धन, खाद्यान्न र औषधिको **९० दिने रणनीतिक भण्डार**, उत्तर–दक्षिण वैकल्पिक व्यापार करिडोर र विद्युत्–दूरसञ्चार ग्रिडको वार्षिक **सङ्कट सहनशीलता परीक्षण (Stress Test)** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'नागरिक विशेषज्ञता र ९० दिने रणनीतिक भण्डार रणनीतिले धारा २६६ लाई एक्काइसौँ शताब्दीको व्यापक सुरक्षा कवच बनाउँछ ।',
    },
    rubric: [
      ['Shifted focus from narrow military security to GLOF, cyber, and supply shocks.', 'सैन्य सोचबाट जलवायु, साइबर र आपूर्ति सुरक्षातर्फ विस्तार गरिएको ।'],
      ['Proposed civilian NSC analysts, 90-day strategic reserves, and annual grid stress-tests.', 'नागरिक विश्लेषक, ९० दिने भण्डार र वार्षिक स्ट्रेस टेस्ट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2393',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Parliamentary Security & Foreign Relations — Whistleblower & Subpoena Powers',
    sourcePath: CONST_PDF,
    en: {
      title: 'Strengthening Parliamentary Committees to Audit Mega-Defense & Aircraft Acquisitions',
      question:
        'High-value defense, wide-body aircraft, and security equipment procurements frequently escape timely scrutiny under vague "national security confidentiality" pretexts. How can Parliament enforce financial honesty without leaking tactical secrets?',
      introduction:
        'Secrecy must shield operational military vulnerabilities—never corrupt broker commissions on boots, helicopters, or airbuses.',
      sections: [
        [
          '1. Confidentiality Abuse',
          'Broad G2G exemptions under the Public Procurement Act bypass competitive bidding while withholding unit-price benchmarks from taxpayers.',
        ],
        [
          '2. Cleared Closed-Door Audit Protocol',
          'Require **OAG Confidential Value-for-Money Audits** within 60 days of every G2G defense/aviation contract and allow Parliament’s **Security-Cleared Public Accounts Sub-Committee** to inspect unredacted pricing invoices in camera.',
        ],
      ],
      conclusion:
        'In-camera cleared legislative inspection paired with OAG price benchmarking prevents billion-rupee security procurement kickbacks.',
    },
    ne: {
      title: 'सैनिक र वायुयान खरिदमा ‘गोपनीयता’ को आवरण हटाउन गोप्य संसदीय लेखापरीक्षण',
      question:
        'ठूला रक्षा उपकरण र वायुयान (G2G) खरिदमा ‘राष्ट्रिय सुरक्षा गोपनीयता’ को नाममा मूल्य पारदर्शिता र खरिद प्रतिस्पर्धा छल्ने गरिन्छ । सुरक्षा नखुलाई वित्तीय जवाफदेहिता कसरी कायम गर्ने ?',
      introduction:
        'गोपनीयताले सैन्य रणनीति र प्रविधिको कमजोरी जोगाउनुपर्छ, खरिद मूल्य र कमिसनको अनियमितता छोप्नु हुँदैन ।',
      sections: [
        [
          '१. गोपनीयताको दुरुपयोग',
          'सार्वजनिक खरिद ऐनको G2G छुट प्रयोग गरी मूल्य तुलना र प्रतिस्पर्धा छल्ने प्रवृत्तिले ठूला काण्ड निम्त्याएको छ ।',
        ],
        [
          '२. बन्द–कोठा (In-Camera) अडिट र मूल्य परीक्षण',
          'हरेक G2G खरिदको ६० दिनभित्र **महालेखा परीक्षकको गोप्य मूल्य–तुलना अडिट** गरी संसद्को लेखा उपसमितिले **बन्द–कोठा सत्रमा** पूर्ण बिल र मध्यस्थता सम्झौता जाँच्ने नियम बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'महालेखाको गोप्य मूल्य परीक्षण र बन्द–कोठा संसदीय जाँचले राष्ट्रिय सुरक्षा र करदाताको धन दुवै सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Distinguished valid operational secrecy from corrupt G2G price opacity.', 'रणनीतिक गोपनीयता र खरिद मूल्य अपारदर्शिता छुट्याइएको ।'],
      ['Proposed 60-day OAG price audits and cleared in-camera PAC inspection.', '६० दिने महालेखा मूल्य अडिट र बन्द–कोठा संसदीय जाँच सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2394',
    subject: 'Regulatory Governance & Security Administration',
    marks: 5,
    sourceTitle: 'Drug & Narcotics Control — Border Rehabilitation vs Criminalization',
    sourcePath: GG_PDF,
    en: {
      title: 'Balancing Narcotics Border Interdiction with Public-Health Harm Reduction',
      question:
        'Youth substance abuse along transit towns like Dharan, Pokhara, and Biratnagar rises sharply even as overcrowded jails fill with minor users under strict Narcotic Drugs Act penalties. Propose a balanced interdiction–rehab policy.',
      introduction:
        'Treating addicted youth purely as hardened traffickers destroys young lives while leaving cross-border wholesale cartels untouched.',
      sections: [
        [
          '1. Policy Imbalance',
          'Mandatory incarceration of petty personal-use youth clogs courts and exposes adolescents to jail syndicates.',
        ],
        [
          '2. Two-Track Enforcement & Municipal Rehab',
          'Concentrate **Nepal Police Narcotics Bureau** raids and asset seizures ruthlessly on **wholesale border syndicates**, while diverting first-time minor users toward **licensed municipal counseling, OST clinics, and family rehabilitation**.',
        ],
      ],
      conclusion:
        'Targeting cartel profits aggressively while treating young users through public-health diversion cuts both supply and relapse.',
    },
    ne: {
      title: 'लागुऔषध नियन्त्रण: थोक तस्करमाथि कडा कारबाही र प्रयोगकर्ता युवाको उपचार–पुनःस्थापना',
      question:
        'सहरी तथा सीमा सहरमा लागुऔषध दुर्व्यसन बढ्दै जाँदा साना प्रयोगकर्ता युवाले जेल भरिने तर मुख्य तस्कर उम्किने अवस्था छ । दण्ड र जनस्वास्थ्यबीच सन्तुलित नीति लेख्नुहोस् ।',
      introduction:
        'कुलतमा फसेका युवालाई थोक अपराधीसरह कारागार हाल्दा समाजमा पुनःस्थापना कठिन भई अपराध चक्र अझ बलियो बन्दछ ।',
      sections: [
        [
          '१. दण्ड–केन्द्रित नीतिको असफलता',
          'पहिलो पटक प्रयोग गर्ने विद्यार्थी र युवालाई जेल पठाउँदा कारागारभित्रै गम्भीर अपराध सञ्जालसँग सम्पर्क बढ्ने जोखिम रहन्छ ।',
        ],
        [
          '२. दोहोरो ट्र्याक (Interdiction + Rehab) नीति',
          'लागुऔषध नियन्त्रण ब्युरोको शक्ति **सीमापार थोक गिरोहको सम्पत्ति जफत** मा केन्द्रित गरी प्रथम प्रयोगकर्तालाई जेलको सट्टा **मान्यताप्राप्त स्थानीय पुनःस्थापना र परामर्श केन्द्र** मा पठाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'थोक गिरोहको सम्पत्ति जफत र प्रयोगकर्ताको स्वास्थ्य उपचारले लागुऔषधको आपूर्ति र माग दुवै घटाउँछ ।',
    },
    rubric: [
      ['Critiqued criminalizing minor addicted youth alongside wholesale cartels.', 'साना प्रयोगकर्ता जेल हाल्ने नीतिको कमजोरी देखाइएको ।'],
      ['Advocated syndicate asset-seizure focus plus public-health diversion for youth.', 'गिरोहको सम्पत्ति जफत र युवा पुनःस्थापना मार्ग सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2395',
    subject: 'Regulatory Governance & Security Administration',
    marks: 10,
    sourceTitle: 'Regulatory Impact Assessment (RIA) — Ending Knee-Jerk Regulatory Flip-Flops',
    sourcePath: GG_PDF,
    en: {
      title: 'Institutionalizing Mandatory Regulatory Impact Assessment (RIA) Before Issuing Directives',
      question:
        'Sudden overnight bans on electric-vehicle tariffs, import quotas, cryptocurrency bans, or street-vendor notices destroy investor confidence and overwhelm courts with stay orders. Explain how Regulatory Impact Assessment (RIA) stabilizes economic governance.',
      introduction:
        'Policy unpredictability costs Nepal more foreign and domestic investment than high corporate tax rates.',
      sections: [
        [
          '1. Cost of Knee-Jerk Administrative Directives',
          'Ministries and regulators issue midnight circulars (*Paripatra*) without costing compliance burdens on MSMEs, triggering immediate shortages and Supreme Court writ injunctions.',
        ],
        [
          '2. Four-Step Compulsory RIA Protocol',
          'Mandate a published **Regulatory Impact Assessment (RIA)** for every major new tax, customs tariff, NRB directive, or licensing rule—measuring **MSME compliance cost, fiscal trade-off, and substitution risk**.',
          'Enforce a **21-day Public & Industry Comment Window** except during genuine banking-run or epidemic emergencies.',
          'Attach **2-Year Stability Clauses** on industrial customs incentives paired with mandatory **ex-post 24-month efficacy reviews** by an OPMCM Regulatory Quality Unit.',
        ],
      ],
      conclusion:
        'Pre-testing regulations through open RIA costings and predictable notice periods replaces midnight surprises with credible rule-of-law governance.',
    },
    ne: {
      title: 'नीतिगत अस्थिरता र मध्यराति आउने परिपत्र रोक्न अनिवार्य नियामकीय प्रभाव मूल्याङ्कन (RIA)',
      question:
        'अचानक भन्सार दर हेरफेर, आयात प्रतिबन्ध वा अनपेक्षित निर्देशनले लगानी वातावरण बिगार्नुका साथै अदालतमा रिटको चाप बढाएको छ । अनिवार्य नियामकीय प्रभाव मूल्याङ्कन (RIA) को आवश्यकता र ढाँचा लेख्नुहोस् ।',
      introduction:
        'उच्च करभन्दा पनि रातारात फेरिने सरकारी नियम र अप्रत्याशित परिपत्रले निजी क्षेत्र र वैदेशिक लगानीकर्तामा गम्भीर अविश्वास पैदा गर्दछ ।',
      sections: [
        [
          '१. हचुवा नियमका क्षति',
          'साना उद्योगमा पर्ने लागत र बजार आपूर्ति असर नजाँची जारी गरिने निर्देशनले तत्काल अभाव सिर्जना भई सर्वोच्च अदालतबाट अन्तरिम आदेश आउने गरेको छ ।',
        ],
        [
          '२. चार–चरणीय अनिवार्य RIA ढाँचा',
          'प्रत्येक ठूला कर, भन्सार वा नियामक निर्देशनअघि **साना उद्यम लागत, राजस्व असर र वैकल्पिक विकल्प** मापन गर्ने RIA प्रतिवेदन सार्वजनिक गरिनुपर्छ ।',
          'सङ्कटबाहेक सामान्य नियममा **२१ दिने सरोकारवाला परामर्श**, औद्योगिक सहुलियतमा **२ वर्षे नीति स्थिरता** र प्रधानमन्त्री कार्यालयमा गुणस्तर एकाइमार्फत २४ महिने पुनरावलोकन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खुला RIA परीक्षण र स्थिर नीति अवधिले प्रशासनिक स्वेच्छाचारितालाई विश्वासिलो र अनुमानयोग्य आर्थिक शासनमा बदल्दछ ।',
    },
    rubric: [
      ['Linked overnight regulatory flip-flops to investment chill and Supreme Court stays.', 'आकस्मिक नियम परिवर्तनले लगानी र अदालतमा पार्ने असर देखाइएको ।'],
      ['Detailed RIA costing, 21-day consultation, stability clauses, and ex-post reviews.', 'RIA लागत जाँच, २१ दिने परामर्श, स्थिरता सर्त र पुनरावलोकन दिइएको ।'],
    ],
  }),
];
