import type { WrittenQuestion } from './types';

export const PAPER_4_EXTRA_1_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-420',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Procurement & e-GP Governance',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Public Procurement Act 2063 & Fiscal Procedures Act 2076',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'e-GP Bid Evaluation, Technical Responsiveness & Disqualification Standards',
      question:
        'Disputes over bid disqualification frequently land public procurement contracts in the Public Procurement Review Committee (PPRC) or courts, stalling projects for years. Explain the sequential stages of e-GP bid evaluation under the Public Procurement Act 2063 and detail objective standards for determining substantial responsiveness without arbitrary exclusion.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Transparent electronic Government Procurement (e-GP) ensures value for money only when Bid Evaluation Committees distinguish minor remediable clerical omissions from material non-responsiveness.',
      sections: [
        {
          heading: '1. Sequential Stages of e-GP Bid Evaluation',
          points: [
            'Preliminary completeness & eligibility check: Verify bid validity period, authorized signature/PoA, valid tax clearance, firm registration, and unconditional bid security before examining technical or price metrics.',
            'Technical & qualification verification: Evaluate average annual turnover, specific experience certificates, key personnel, and equipment commitments strictly against published Bidding Document criteria (Single-Stage Two-Envelope opens financial bids only of technically qualified bidders).',
            'Financial comparison & arithmetic correction: Correct arithmetical errors transparently, apply domestic preference where stipulated, verify abnormally low bids (requiring realistic rate analysis), and recommend the lowest evaluated substantially responsive bidder.',
          ],
        },
        {
          heading: '2. Distinguishing Material Deviation vs Minor Informality',
          points: [
            'Substantial responsiveness test: Reject bids only for material deviations affecting scope, quality, performance, or legal liability (e.g., missing/insufficient bid bond, uncertified altered BoQ, or missing mandatory eligibility docs).',
            'Procedural fairness & standstill period: Seek written clarification under Rule 61 without altering bid price or substance, record objective scores in the evaluation report, and honor the 7-day standstill window before LoI award.',
          ],
        },
      ],
      conclusion:
        'Disciplined adherence to published criteria and reasoned written evaluation protects accounting officers from CIAA scrutiny and prevents needless PPRC delays.',
    },
    ne: {
      title: 'विद्युतीय बोलपत्र (e-GP) मूल्याङ्कन, प्राविधिक सारभूतरूपमा प्रभावग्राही परीक्षण र अयोग्यताका मापदण्ड',
      question:
        'बोलपत्र अयोग्य ठहरसम्बन्धी विवादले सार्वजनिक खरिद पुनरावलोकन समिति र अदालतमा मुद्दा परी आयोजना वर्षौं रोकिने गरेका छन् । सार्वजनिक खरिद ऐन २०६३ बमोजिम बोलपत्र मूल्याङ्कनका चरणहरू उल्लेख गर्दै मनोगत बहिष्करण नगरी "सारभूत रूपमा प्रभावग्राही" (Substantially Responsive) परीक्षण गर्ने वस्तुनिष्ठ आधारहरू स्पष्ट पार्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'विद्युतीय खरिद प्रणाली (e-GP) बाट मितव्ययिता र प्रतिस्पर्धा हासिल गर्न मूल्याङ्कन समितिले सामान्य लिपिकीय त्रुटि र सारभूत विचलनबीच स्पष्ट कानुनी भेद छुट्याउनुपर्दछ ।',
      sections: [
        {
          heading: '१. बोलपत्र मूल्याङ्कनका क्रमिक चरणहरू',
          points: [
            'प्रारम्भिक रीत र योग्यता जाँच: बोलपत्र मान्य अवधि, अख्तियारनामा, कर चुक्ता प्रमाणपत्र, इजाजतपत्र र सर्तरहित बोलपत्र जमानत (Bid Security) परीक्षण गर्ने ।',
            'प्राविधिक तथा अनुभव मूल्याङ्कन: बोलपत्र कागजातमा पूर्वनिर्धारित वार्षिक कारोबार, समान प्रकृतिको अनुभव, जनशक्ति र उपकरण मापदण्डका आधारमा परीक्षण गर्ने (दुई खाम प्रणालीमा प्राविधिक सफलको मात्र आर्थिक प्रस्ताव खोल्ने) ।',
            'आर्थिक तुलना र अङ्कगणितीय सुधार: परिमाण सूचीको अङ्कगणितीय त्रुटि सच्याई अस्वाभाविक न्यून दर (Abnormally Low Bid) मा दर विश्लेषण माग गरी न्यूनतम मूल्याङ्कित सारभूत प्रभावग्राही बोलपत्र छनोट गर्ने ।',
          ],
        },
        {
          heading: '२. सारभूत विचलन र सामान्य त्रुटिबीचको मापदण्ड',
          points: [
            'अस्वीकार गरिने सारभूत विचलन: कार्यक्षेत्र, गुणस्तर, जमानत रकम वा कानुनी दायित्वमा असर पार्ने त्रुटि (जस्तै अपर्याप्त जमानत, सर्त राखिएको बोलपत्र) मा मात्र बोलपत्र अस्वीकार गर्ने ।',
            'स्पष्टीकरण र ७ दिने आशय सूचना: नियमावलीबमोजिम मूल्य वा सारभूत तत्त्व नबदलिने गरी लिखित स्पष्टीकरण सोध्ने र आशय सूचना जारी गरी ७ दिने उजुरी अवधि पालना गर्ने ।',
          ],
        },
      ],
      conclusion:
        'बोलपत्र कागजातको पूर्वप्रकाशित मापदण्ड र तर्कसङ्गत लिखित निर्णयले सार्वजनिक खरिदलाई विवादरहित र समयबद्ध बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Sequenced preliminary eligibility, technical qualification, arithmetic check, and low-bid rate analysis.',
        ne: 'प्रारम्भिक योग्यता, प्राविधिक परीक्षण, अङ्कगणितीय सुधार र न्यून दर विश्लेषण क्रमबद्ध राखिएको ।',
      },
      {
        en: 'Distinguished material deviation from minor informality with clarification rules and 7-day LoI standstill.',
        ne: 'सारभूत विचलन र सामान्य त्रुटिको भेद, स्पष्टीकरण र ७ दिने आशय सूचना प्रक्रिया स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-421',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Contract Management & Remedies',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Public Procurement Act 2063 & Rules 2064',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Performance Guarantees, Liquidated Damages & Blacklisting Safeguards',
      question:
        'Chronic contractor delays and abandoned sites plague public infrastructure in Nepal. Explain how public entities should enforce performance guarantees, liquidated damages (LD), contract termination, and blacklisting recommendations under the Public Procurement Act 2063.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Weak post-award contract administration lets defaulting contractors exploit endless time extensions while public projects suffer massive cost and social-opportunity losses.',
      sections: [
        {
          heading: '1. Financial Deterrents & Guarantee Enforcement',
          points: [
            'Tracking validity & LD deduction: Continuously monitor Performance Security (5%+) and Advance Payment Guarantee expiries; impose statutory Liquidated Damages (typically 0.05% per day up to 10% of contract value) immediately when unexcused delays occur.',
            'Forfeiture upon default: Encash the unconditional bank guarantee promptly if the contractor abandons work or fails to remedy breach within formal cure notices.',
          ],
        },
        {
          heading: '2. Lawful Termination & Blacklisting Protocol',
          points: [
            'Due-process notice & joint measurement: Serve formal warning/show-cause notices, record joint physical measurement of completed works, recover unadjusted advances, and charge extra completion cost to the defaulter before writing to PPMO for blacklisting (1–3 years).',
          ],
        },
      ],
      conclusion:
        'Timely bank-guarantee tracking, strict LD imposition, and airtight termination records deter habitual contract defaults.',
    },
    ne: {
      title: 'कार्यसम्पादन जमानत, पूर्वनिर्धारित क्षतिपूर्ति (LD) र कालोसूची प्रक्रिया',
      question:
        'निर्माण व्यवसायीको ढिलासुस्ती र अलपत्र आयोजनाले सार्वजनिक पूर्वाधार प्रभावित छन् । सार्वजनिक खरिद ऐन २०६३ बमोजिम कार्यसम्पादन जमानत जफत, पूर्वनिर्धारित क्षतिपूर्ति (LD) असुली, ठेक्का तोड्ने र कालोसूची सिफारिस गर्ने कानुनी विधि स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'सम्झौतापछि कमजोर अनुगमन र पटक–पटक म्याद थप गर्ने प्रवृत्तिले ढिलासुस्ती गर्ने ठेकेदारलाई प्रोत्साहन र राज्यलाई ठूलो क्षति पुऱ्याएको छ ।',
      sections: [
        {
          heading: '१. जमानत संरक्षण र पूर्वनिर्धारित क्षतिपूर्ति असुली',
          points: [
            'जमानत म्याद र LD कट्टा: कार्यसम्पादन र पेस्की जमानतको म्याद निरन्तर अनुगमन गर्दै बिनाउचित कारण ढिलाइ भएमा प्रतिदिन ०.०५% का दरले अधिकतम १०% सम्म पूर्वनिर्धारित क्षतिपूर्ति कट्टा गर्ने ।',
            'बैङ्क जमानत जफत: सुधारको सूचना दिँदा पनि काम सुचारु नगरे म्यादभित्रै बैङ्क जमानत जफत (Encash) गर्ने ।',
          ],
        },
        {
          heading: '२. विधिवत् ठेक्का अन्त्य र कालोसूची सिफारिस',
          points: [
            'संयुक्त नापजाँच र कालोसूची: कानुनी सुनुवाइको मौका सहितको सूचना दिई सम्पन्न कामको संयुक्त नापजाँच गर्ने, बाँकी काम गराउँदा लाग्ने अतिरिक्त खर्च निजबाट असुल गरी १–३ वर्ष कालोसूचीका लागि PPMO मा सिफारिस गर्ने ।',
          ],
        },
      ],
      conclusion:
        'समयमै जमानत अद्यावधिक, नियमित क्षतिपूर्ति असुली र प्रमाणसहितको ठेक्का तोडाइले निर्माण अनुशासन कायम गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered guarantee expiry tracking, 0.05%/day (max 10%) LD calculation, and timely encashment.',
        ne: 'जमानत म्याद ट्र्याकिङ, दैनिक ०.०५% (अधिकतम १०%) क्षतिपूर्ति र जफत प्रक्रिया उल्लेख गरिएको ।',
      },
      {
        en: 'Detailed cure notice, joint measurement, cost-recovery charge, and PPMO blacklisting steps.',
        ne: 'सुधार सूचना, संयुक्त नापजाँच, अतिरिक्त खर्च असुली र PPMO कालोसूची सिफारिस खुलाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-422',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Financial Management & Accounting',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures & Financial Accountability Act 2076',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Treasury Single Account (TSA), SuTRA & Internal Control Checklists',
      question:
        'Assess how the Treasury Single Account (TSA), CGAS, and local SuTRA systems transformed cash management in Nepal’s federal PFM, and outline essential internal-control checkpoints an Administrative/Accounts Officer must verify before approving payment.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Before TSA and SuTRA reforms, thousands of scattered spending-unit bank accounts hid idle government cash while the federal treasury borrowed expensively to cover short-term deficits.',
      sections: [
        {
          heading: '1. PFM Transformation via TSA, CGAS & SuTRA',
          points: [
            'Real-time consolidated cash visibility: TSA consolidates all spending cash balances daily at Nepal Rastra Bank via DTCO payment orders, while CGAS and municipal SuTRA enforce line-item budget ceilings before voucher generation.',
            'Audit trail & e-payment: Eliminates manual check-writing delays and creates tamper-evident electronic records matching LMBIS/PLMBIS appropriations.',
          ],
        },
        {
          heading: '2. Pre-Payment Internal Control Checkpoints',
          points: [
            'Verify legal appropriation & procurement compliance (approved budget head, valid LoA/contract, BoQ/measurement book certified by technical staff, stock entry Dakhila, PAN/VAT invoice, and applicable TDS withholding) prior to electronic authorization.',
          ],
        },
      ],
      conclusion:
        'Digital treasury systems prevent unauthorized spending automatically, but diligent voucher-level verification remains the officer’s frontline defense against irregular expenditure (Beruju).',
    },
    ne: {
      title: 'एकल कोष खाता (TSA), सूत्र (SuTRA) र भुक्तानीपूर्व आन्तरिक नियन्त्रण परीक्षण',
      question:
        'एकल कोष खाता (TSA), CGAS र स्थानीय तहको सूत्र (SuTRA) प्रणालीले नेपालको सार्वजनिक वित्तीय व्यवस्थापनमा ल्याएको सुधार विश्लेषण गर्दै भुक्तानी स्वीकृत गर्नुअघि प्रशासकीय/लेखा अधिकृतले जाँच्नुपर्ने आन्तरिक नियन्त्रण बुँदाहरू उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'एकल कोष खाता र डिजिटल लेखा प्रणाली लागू हुनुअघि विभिन्न कार्यालयका हजारौँ खातामा सरकारी नगद निष्क्रिय बस्दा राज्यले अनावश्यक ऋण लिनुपर्दथ्यो ।',
      sections: [
        {
          heading: '१. TSA, CGAS र SuTRA बाट आएको वित्तीय सुधार',
          points: [
            'एकीकृत नगद व्यवस्थापन: TSA ले सरकारी नगद राष्ट्र बैङ्कमा केन्द्रीकृत गरी वास्तविक–समय स्थिति देखाउँछ भने CGAS र SuTRA ले स्वीकृत बजेट सीमाबाहिर खर्च हुन दिँदैनन् ।',
            'पारदर्शी विद्युतीय भुक्तानी: चेक काट्ने झन्झट हटाई सोझै बैङ्क खातामा भुक्तानी र डिजिटल लेखापरीक्षण मार्ग (Audit Trail) सुनिश्चित गर्दछ ।',
          ],
        },
        {
          heading: '२. भुक्तानीपूर्व जाँच्नुपर्ने आन्तरिक नियन्त्रण बुँदा',
          points: [
            'विनियोजित बजेट र अख्तियारी, खरिद सम्झौता र म्याद, प्राविधिकबाट प्रमाणित नापी किताब/कार्यसम्पन्न प्रतिवेदन, जिन्सी दाखिला प्रतिवेदन, प्यान/भ्याट बिल र अग्रिम कर कट्टी (TDS) यकिन गरेर मात्र भुक्तानी स्वीकृत गर्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'डिजिटल प्रणालीसँगै खर्चपूर्वको कडा कागजी र भौतिक प्रमाणीकरणले बेरुजु न्यूनीकरण र वित्तीय अनुशासन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Explained TSA cash consolidation and CGAS/SuTRA budget-ceiling enforcement.',
        ne: 'TSA नगद एकीकरण र CGAS/SuTRA बजेट सीमा नियन्त्रण व्याख्या गरिएको ।',
      },
      {
        en: 'Listed concrete voucher checkpoints (budget, contract, MB/completion, Dakhila, VAT invoice, TDS).',
        ne: 'भुक्तानीपूर्वको जाँचसूची (बजेट, सम्झौता, नापी, दाखिला, भ्याट बिल, TDS) स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-423',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Revenue Administration & Customs Modernization',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Economic Survey FY 2082/83 & Customs Governance Framework',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Customs Valuation, ASYCUDA World & Controlling Illicit Cross-Border Trade',
      question:
        'Customs duties and import VAT form the backbone of Nepal’s federal revenue, yet under-invoicing, misdeclaration, and porous-border smuggling erode collections and penalize honest traders. Analyze customs modernization via ASYCUDA World and outline measures to curb illicit trade.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Because Nepal shares a long open border and relies heavily on imports, customs offices must balance rapid trade facilitation for compliant firms against strict anti-smuggling enforcement.',
      sections: [
        {
          heading: '1. Trade Facilitation & Risk Management via ASYCUDA World',
          points: [
            'Automated selectivity lanes: ASYCUDA World routes low-risk compliant consignments through Green Lane release while flagging high-risk HS codes and suspicious importers for Yellow (document) or Red (physical) inspection.',
            'Nepal National Single Window (NNSW) & Post-Clearance Audit (PCA): Links quarantine, Commerce, and NRB electronic permits onto one portal while shifting deeper invoice/ledger scrutiny to PCA without choking border gates.',
          ],
        },
        {
          heading: '2. Curbing Under-Invoicing & Open-Border Smuggling',
          points: [
            'WTO transaction-value verification: Cross-check declared import values against global reference databases, LC/TT bank trails via NRB, and retail MRP disclosures rather than arbitrary reference lists.',
            'Joint border intelligence & e-lock transit: Deploy container X-ray scanners, GPS e-locks from Indian/dry ports, and coordinated APF–Customs–Inland Revenue joint patrols targeting organized border smuggling.',
          ],
        },
      ],
      conclusion:
        'Risk-based ASYCUDA automation paired with Post-Clearance Audit and LC-linked valuation protects legitimate commerce while closing smuggling leakages.',
    },
    ne: {
      title: 'भन्सार मूल्याङ्कन, आसिकुडा वर्ल्ड (ASYCUDA World) र अवैध सीमा व्यापार नियन्त्रण',
      question:
        'सङ्घीय राजस्वको प्रमुख आधार भन्सार बिन्दुमा न्यून बिजकीकरण, गलत वर्गीकरण र खुला सीमा तस्करीले राजस्व चुहावट गराइरहेको छ । आसिकुडा वर्ल्ड प्रणालीमार्फत भन्सार आधुनिकीकरणको मूल्याङ्कन गर्दै अवैध व्यापार नियन्त्रणका उपायहरू विश्लेषण गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'खुला सिमाना र आयातमुखी अर्थतन्त्रका कारण भन्सार प्रशासनले वैध व्यापार सहजीकरण र अवैध तस्करी नियन्त्रणबीच सन्तुलित प्रविधिमैत्री सक्षमता देखाउनुपर्दछ ।',
      sections: [
        {
          heading: '१. ASYCUDA World र जोखिममा आधारित भन्सार जाँचपास',
          points: [
            'जोखिम चयन (Selectivity Lanes): आसिकुडा वर्ल्डले इमानदार आयातकर्तालाई हरियो लेनबाट छिटो जाँचपास दिँदै जोखिमयुक्त वस्तुलाई पहेंलो (कागजात) र रातो (भौतिक) जाँचमा पठाउँछ ।',
            'राष्ट्रिय एकद्वार र जाँचपासपछिको परीक्षण (PCA): क्वारेन्टाइन, वाणिज्य र राष्ट्र बैङ्कका अनुमति एकै पोर्टल (NNSW) बाट लिई सीमामा भिड नगरी जाँचपासपछिको लेखापरीक्षण (PCA) बाट गहन छानबिन गर्ने ।',
          ],
        },
        {
          heading: '२. न्यून बिजकीकरण र तस्करी नियन्त्रणका उपाय',
          points: [
            'कारोबार मूल्य र बैङ्किङ प्रमाण मिलान: विश्व व्यापार सङ्गठन (WTO) को कारोबार मूल्य सिद्धान्तअनुसार प्रतितपत्र (LC/TT) भुक्तानी, अन्तर्राष्ट्रिय मूल्य डेटाबेस र बजार मूल्यसँग मिलान गर्ने ।',
            'सीमा निगरानी र जीपीएस ई–लक: प्रमुख भन्सारमा एक्स–रे स्क्यानर, कन्टेनरमा जीपीएस ई–लक तथा सशस्त्र प्रहरी, भन्सार र राजस्व अनुसन्धानबीच संयुक्त सूचना परिचालन सुदृढ बनाउने ।',
          ],
        },
      ],
      conclusion:
        'जोखिममा आधारित डिजिटल जाँचपास, जाँचपासपछिको परीक्षण र सीमा प्रविधि सुदृढीकरणले मात्र वैध व्यापार र राजस्व सुरक्षा दुवै सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Explained ASYCUDA World selectivity lanes (Green/Yellow/Red), Single Window (NNSW), and Post-Clearance Audit.',
        ne: 'आसिकुडा वर्ल्ड लेन प्रणाली, राष्ट्रिय एकद्वार र जाँचपासपछिको परीक्षण (PCA) व्याख्या गरिएको ।',
      },
      {
        en: 'Combined WTO transaction-value/LC verification, X-ray/GPS e-locks, and joint border enforcement.',
        ne: 'WTO मूल्य/LC मिलान, एक्स–रे/ई–लक र संयुक्त सीमा गस्ती सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-424',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Tax Administration & Compliance',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures & Inland Revenue Administration',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Preventing Fake VAT Invoice Fraud & Enforcing Electronic Billing',
      question:
        'Fake VAT invoices and fictitious input-tax credit claims severely undermine Nepal’s indirect-tax base. Analyze how electronic billing (CBMS), real-time QR verification, and cross-matching mechanisms detect and deter VAT fraud.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Value Added Tax (VAT) relies on self-policing invoice trails; when shell firms sell fake VAT bills without moving physical goods, the state loses both VAT credits and corporate income tax.',
      sections: [
        {
          heading: '1. Mechanics of Fake VAT Invoice Fraud',
          points: [
            'Paper-mill shell companies: Fraudsters register temporary firms, issue bogus tax invoices to legitimate or colluding contractors to inflate deductible expenses and input-tax credits, then vanish as "non-filers."',
          ],
        },
        {
          heading: '2. Digital Deterrence & Verification Mechanisms',
          points: [
            'Central Billing Monitoring System (CBMS): Expand mandatory IRD-certified e-billing with real-time QR invoice transmission and VCTS (Vehicle and Consignment Tracking System) cross-checks linking physical freight movement to tax bills.',
            'Automated buyer–seller cross-matching & biometric PAN: Flag mismatching Annex-13/VAT returns automatically, freeze suspicious refund credits, require biometric/bank-verified promoter KYC, and prosecute shell-bill syndicates.',
          ],
        },
      ],
      conclusion:
        'Linking real-time e-billing and VCTS freight tracking directly with automated VAT return cross-matching closes the space for fake billing.',
    },
    ne: {
      title: 'नक्कली भ्याट बिल नियन्त्रण र विद्युतीय बिलिङ (e-Billing) प्रणालीको सुदृढीकरण',
      question:
        'नक्कली मूल्य अभिवृद्धि कर (VAT) बिल र झुटो खरिद कर कट्टी दाबीले नेपालको राजस्व प्रणालीलाई गम्भीर क्षति पुऱ्याएको छ । केन्द्रीय बिल अनुगमन प्रणाली (CBMS) र डिजिटल मिलानले भ्याट छली कसरी रोक्न सक्दछ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'भ्याट प्रणाली बिलिङ शृङ्खलामा आधारित हुने हुँदा वस्तु कारोबारबिना नक्कली बिल बेच्ने झोले कम्पनीले भ्याट र आयकर दुवैमा दोहोरो चुहावट गर्दछन् ।',
      sections: [
        {
          heading: '१. नक्कली भ्याट बिलको प्रवृत्ति',
          points: [
            'झोले फर्म र कृत्रिम खरिद खर्च: वास्तविक मालसामान ढुवानी नगरी काल्पनिक बिल जारी गरी खरिद कर कट्टी (Input Tax Credit) दाबी गर्ने र पछि कर नतिरी सम्पर्कविहीन (Non-Filer) हुने प्रवृत्ति ।',
          ],
        },
        {
          heading: '२. विद्युतीय बिलिङ र स्वचालित नियन्त्रण उपाय',
          points: [
            'CBMS र VCTS आबद्धता: आन्तरिक राजस्व विभागको केन्द्रीय बिल अनुगमन प्रणालीमा वास्तविक–समय ई–बिलिङ तथा मालसामान ढुवानी अनुगमन प्रणाली (VCTS) लाई भ्याट विवरणसँग जोड्ने ।',
            'स्वचालित खरिद–बिक्री मिलान र बायोमेट्रिक KYC: करदाताको खरिद–बिक्री विवरण स्वचालित मिलान गरी असमान दाबी रोक्का गर्ने र दर्तामै बायोमेट्रिक/बैङ्क प्रमाणीकरण अनिवार्य गर्ने ।',
          ],
        },
      ],
      conclusion:
        'विद्युतीय बिलिङ, ढुवानी ट्र्याकिङ (VCTS) र स्वचालित कर विवरण मिलानले नक्कली बिलको सञ्जाललाई प्रभावकारी रूपमा निस्तेज पार्दछ ।',
    },
    rubric: [
      {
        en: 'Explained shell-firm fake VAT input-credit and corporate expense inflation.',
        ne: 'झोले कम्पनीबाट झुटो कर कट्टी र खर्च बढाउने नक्कली बिलको तरिका स्पष्ट पारिएको ।',
      },
      {
        en: 'Linked CBMS e-billing, VCTS freight tracking, automated Annex cross-matching, and KYC.',
        ne: 'CBMS ई–बिलिङ, VCTS, स्वचालित मिलान र बायोमेट्रिक KYC जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-425',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Local Fiscal Autonomy & Revenue',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Local Government Operation Act 2074 & Fiscal Framework',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Expanding Municipal Own-Source Revenue (OSR) Without Hurting Small Taxpayers',
      question:
        'Most rural municipalities and municipalities remain over 80–90% dependent on federal/provincial grants, weakening local fiscal accountability. Identify barriers to Own-Source Revenue (OSR) mobilization under LGOA 2074 and propose fair property, rental, and business-tax reforms.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'True constitutional autonomy for Nepal’s 753 local governments requires moving beyond federal grant dependency toward predictable, fair local taxation.',
      sections: [
        {
          heading: '1. Barriers to Local Own-Source Revenue',
          points: [
            'Outdated tax rolls & populist reluctance: Lack of GIS-mapped property registries, widespread under-reporting of house rent, and elected leaders’ reluctance to enforce taxes ahead of elections.',
            'Arbitrary nuisance levies: Over-reliance on fragmented scrap/road barriers rather than broad-based property and business registration.',
          ],
        },
        {
          heading: '2. Fair & Modern Municipal OSR Reforms',
          points: [
            'GIS-linked integrated property & rental tax: Map urban parcels digitally, cross-link Malpot/ward building permits to capture commercial house rentals, and adopt progressive valuation bands exempting subsistence homes.',
            'Single-window digital business tax & tax-to-service visibility: Replace paper receipts with QR payment tied to automated municipal permits and visibly tie tax yields to local street-lighting, waste, and road upgrades.',
          ],
        },
      ],
      conclusion:
        'Progressive property/rental mapping and visible municipal services turn tax compliance from coercion into local civic ownership.',
    },
    ne: {
      title: 'स्थानीय तहको आन्तरिक आय (OSR) अभिवृद्धि र न्यायोचित कर प्रणाली',
      question:
        'अधिकांश स्थानीय तहहरू ८०–९०% सम्म सङ्घीय तथा प्रदेश अनुदानमा निर्भर रहँदा स्थानीय वित्तीय उत्तरदायित्व कमजोर देखिएको छ । स्थानीय सरकार सञ्चालन ऐन २०७४ बमोजिम आन्तरिक राजस्व परिचालनका अवरोध पहिचान गर्दै सम्पत्ति, बहाल र व्यवसाय कर सुधारका उपाय सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        '७५३ स्थानीय तहको संवैधानिक स्वायत्तता सुदृढ गर्न अनुदान निर्भरता घटाई न्यायोचित र वैज्ञानिक आन्तरिक राजस्व आधार निर्माण गर्नु आवश्यक छ ।',
      sections: [
        {
          heading: '१. स्थानीय आन्तरिक राजस्व परिचालनका अवरोध',
          points: [
            'अद्यावधिक लगत अभाव र सस्तो लोकप्रियता: वैज्ञानिक डिजिटल सम्पत्ति अभिलेख नहुनु, घरबहाल कर लुकाउनु र मतदाता रिझाउन कर उठाउन हिचकिचाउनु ।',
            'अव्यवस्थित पटके कर: दिगो सम्पत्ति/व्यवसाय करको सट्टा कबाडी वा ढाट करमा भर पर्दा व्यापारिक असन्तुष्टि बढ्नु ।',
          ],
        },
        {
          heading: '२. आधुनिक र न्यायोचित स्थानीय कर सुधार',
          points: [
            'जीआईएस आधारित प्रगतिशील सम्पत्ति र बहाल कर: मालपोत र नक्सापास प्रणालीसँग जोडी घरजग्गा तथा व्यावसायिक बहाल कर दायरामा ल्याउने तर विपन्न आवासमा न्यूनतम छुट दिने ।',
            'डिजिटल व्यवसाय कर र सेवा प्रतिफल: क्यूआरमार्फत सहज अनलाइन कर भुक्तानी र उठेको कर स्थानीय सरसफाइ, सडकबत्ती र खानेपानीमा खर्च गरी करदाताको विश्वास जित्ने ।',
          ],
        },
      ],
      conclusion:
        'डिजिटल करदाता अभिलेख, प्रगतिशील दर र करको प्रत्यक्ष स्थानीय प्रतिफलले आन्तरिक राजस्व दिगो बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Identified missing GIS property rolls, house-rent evasion, and electoral reluctance to tax.',
        ne: 'डिजिटल लगत अभाव, बहाल कर छली र राजनीतिक हिचकिचाहट पहिचान गरिएको ।',
      },
      {
        en: 'Proposed GIS-Malpot linkage, progressive property exemptions, QR e-payments, and visible service links.',
        ne: 'जीआईएस–मालपोत आबद्धता, प्रगतिशील दर, डिजिटल भुक्तानी र सेवा प्रतिफल सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-426',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Administrative Procedures & Accountability',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Good Governance Act 2064 & Office Procedure',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Tippani Decision-Making, Institutional Memory & Ministerial–Secretarial Accountability',
      question:
        'In Nepal’s administrative system, official decisions move through hierarchical Tippani notes, yet officials increasingly hesitate to take decisions ("decision paralysis") for fear of post-facto probes. Analyze legal standards for responsible Tippani drafting and decision accountability under the Good Governance Act 2064.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'The Tippani is the legal backbone of Nepal’s civil service—recording facts, applicable law, options, and accountable reasoning—protecting honest officers while preventing arbitrary orders.',
      sections: [
        {
          heading: '1. Essentials of Sound Tippani & Record Integrity',
          points: [
            'Fact-Law-Analysis structure: Every Tippani must cite verified file facts, exact statutory sections/rules, clear fiscal implications, and unambiguous administrative options without vague verbal hedging.',
            'Preserving institutional memory: Numbered folio indexing, signed minutes, and e-Office digitization prevent missing pages or retrospective tampering.',
          ],
        },
        {
          heading: '2. Breaking Decision Paralysis Under Good Governance Act 2064',
          points: [
            'Clear role demarcation (Secs. 10–15): Secretaries provide candid written legal/policy advice; if a Minister issues a written direction contrary to staff advice, clear written recording fixes legal accountability while safeguarding bonafide officers acting within statutory timelines (Sec. 18).',
          ],
        },
      ],
      conclusion:
        'Fearless, law-cited Tippani notes paired with e-Office timestamps protect honest bureaucrats and cure administrative paralysis.',
    },
    ne: {
      title: 'टिप्पणी निर्णय प्रक्रिया, संस्थागत स्मृति र प्रशासनिक–राजनीतिक जवाफदेहिता',
      question:
        'नेपालको प्रशासनमा निर्णयको मुख्य आधार "टिप्पणी" भए पनि छानबिनको डरले कर्मचारीमा "निर्णयहीनता" (Decision Paralysis) बढेको देखिन्छ । सुशासन ऐन २०६४ को आलोकमा गुणस्तरीय टिप्पणी लेखनका मापदण्ड र सचिव–मन्त्रीबीचको निर्णय जवाफदेहिता विश्लेषण गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'टिप्पणी निजामती प्रशासनको कानुनी मेरुदण्ड हो, जसले तथ्य, कानुन र तर्कसङ्गत विकल्प अभिलेख राखी इमानदार कर्मचारीको रक्षा र स्वेच्छाचारिताको नियन्त्रण गर्दछ ।',
      sections: [
        {
          heading: '१. गुणस्तरीय टिप्पणी लेखन र अभिलेख सुरक्षा',
          points: [
            'तथ्य–कानुन–विश्लेषण ढाँचा: टिप्पणीमा प्रमाणित तथ्य, सम्बन्धित ऐन/नियमको दफा, वित्तीय दायित्व र स्पष्ट प्रस्तावित राय उल्लेख हुनुपर्दछ ।',
            'संस्थागत स्मृति र ई–अफिस: पृष्ठ सङ्ख्या र डिजिटल ई–अफिस प्रणालीले कागजात हराउने वा पछि सच्याउने जोखिम समाप्त गर्दछ ।',
          ],
        },
        {
          heading: '२. निर्णयहीनता अन्त्य र सुशासन ऐन २०६४ को उत्तरदायित्व',
          points: [
            'स्पष्ट कार्यविभाजन (दफा १०–१५): सचिवले कानुनसम्मत स्पष्ट राय लेख्नुपर्दछ; मन्त्रीले फरक निर्णय गरेमा लिखित आधार खुलाई आदेश दिनुपर्ने र असल नियतले तोकिएको समय (दफा १८) भित्र गरिएको काममा कर्मचारीको संरक्षण सुनिश्चित गर्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'कानुन उद्धृत स्पष्ट टिप्पणी र डिजिटल ई–अफिसले इमानदार प्रशासकको मनोबल बढाउँदै निर्णयहीनता अन्त्य गर्दछ ।',
    },
    rubric: [
      {
        en: 'Outlined fact-law-options Tippani structure and e-Office/folio institutional memory safeguards.',
        ne: 'तथ्य–कानुन–राययुक्त टिप्पणी ढाँचा र ई–अफिस अभिलेख सुरक्षा उल्लेख गरिएको ।',
      },
      {
        en: 'Cited Good Governance Act 2064 ministerial-secretary role clarity and timeline/bonafide protection.',
        ne: 'सुशासन ऐन २०६४ बमोजिम मन्त्री–सचिव उत्तरदायित्व र असल नियत निर्णयको संरक्षण खुलाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-427',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Participatory Governance & Social Audits',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Local Government Operation Act 2074 & Good Governance Act 2064',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Making Public Hearings & Social Audits Genuine Accountability Tools',
      question:
        'Although mandatory under the Good Governance Act 2064 and LGOA 2074, Public Hearings (Sarbajanik Sunuwai) and Social Audits (Samajik Parikshan) are frequently reduced to staged formalities. Diagnose why they fail and design practical guidelines for authentic civic facilitation.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Public hearings and social audits are meant to bring budget books and service records directly before citizens, closing the gap between official paper completion and lived community outcomes.',
      sections: [
        {
          heading: '1. Why Existing Hearings Become Staged Rituals',
          points: [
            'Capture & late notice: Organizers invite friendly cadres on short notice, hire biased facilitators, withhold line-item expenditure bills beforehand, and ignore follow-up action plans.',
          ],
        },
        {
          heading: '2. Guidelines for Authentic Civic Accountability',
          points: [
            'Pre-disclosure & independent facilitation: Publish ward-level contractor/user-committee payments, beneficiary lists, and Citizens’ Report Cards 7 days prior; mandate independent civil-society/media co-moderation.',
            'Action-Taken Tracker (ATR): Convert public complaints into time-bound written commitments reviewed publicly at the next quarterly hearing and linked to municipal performance grants.',
          ],
        },
      ],
      conclusion:
        'Advance expenditure disclosure, neutral facilitation, and tracked follow-up transform social audits from lip service into real local oversight.',
    },
    ne: {
      title: 'सार्वजनिक सुनुवाइ र सामाजिक परीक्षणलाई वास्तविक जवाफदेहिताको माध्यम बनाउने उपाय',
      question:
        'सुशासन ऐन २०६४ र स्थानीय सरकार सञ्चालन ऐन २०७४ मा अनिवार्य गरिएका सार्वजनिक सुनुवाइ र सामाजिक परीक्षण प्रायः औपचारिकतामा सीमित भएका छन् । यिनको प्रभावकारिता घट्नुका कारण विश्लेषण गर्दै सार्थक नागरिक सहभागिताका व्यावहारिक मापदण्ड सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'सार्वजनिक सुनुवाइ र सामाजिक परीक्षण सरकारी खर्चको कागजी विवरण र नागरिकले भोगेको वास्तविक सेवा अनुभूतिबीचको खाडल पुर्ने प्रत्यक्ष लोकतान्त्रिक उपकरण हुन् ।',
      sections: [
        {
          heading: '१. औपचारिकतामा सीमित हुनुका कारण',
          points: [
            'प्रचारप्रसार अभाव र नियन्त्रित सहभागिता: पूर्वसूचना नदिई निकटका व्यक्ति मात्र बोलाउने, पक्षपाती सहजकर्ता राख्ने, खर्च विवरण लुकाउने र उठेका प्रश्नको कार्यान्वयन नखोजिने समस्या ।',
          ],
        },
        {
          heading: '२. प्रभावकारी कार्यान्वयनका व्यावहारिक मापदण्ड',
          points: [
            '७ दिनअगावै विवरण सार्वजनिक र स्वतन्त्र सहजीकरण: वडातहका योजना खर्च, उपभोक्ता समिति बिल र लाभग्राही सूची ७ दिनअघि नै सार्वजनिक गरी स्वतन्त्र नागरिक समाज वा पत्रकारको सहजीकरणमा सुनुवाइ गर्ने ।',
            'प्रतिबद्धता ट्र्याकिङ (Action Tracker): सुनुवाइमा गरिएका लिखित प्रतिबद्धता अर्को त्रैमासिक समीक्षामा अनिवार्य प्रस्तुत गरी कार्यसम्पादन अनुदानसँग आबद्ध गर्ने ।',
          ],
        },
      ],
      conclusion:
        'पूर्व–सूचना पारदर्शिता, तटस्थ सहजीकरण र प्रतिबद्धता कार्यान्वयनले मात्र सामाजिक परीक्षणलाई वास्तविक जननिगरानीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed invitee capture, withheld expenditure bills, and lack of post-hearing follow-up.',
        ne: 'पक्षपाती सहभागिता, खर्च विवरण नखुलाउने र अनुगमन अभावको कमजोरी पहिचान गरिएको ।',
      },
      {
        en: 'Proposed 7-day pre-disclosure, independent facilitation, and quarterly Action-Taken tracking.',
        ne: '७ दिनअगावै विवरण खुलासा, स्वतन्त्र सहजीकरण र त्रैमासिक प्रतिबद्धता ट्र्याकिङ सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-428',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Local Procurement & Governance Safeguards',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Public Procurement Act 2063 & LGOA 2074',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'User Committees (Upabhokta Samiti) vs Competitive Bidding: Managing Sub-Contracting Leakages',
      question:
        'Intended to foster community ownership in small rural works, User Committees (Upabhokta Samitis) have repeatedly been flagged by the Auditor General for unauthorized sub-contracting, heavy machinery abuse, and political capture. Compare User Committees against competitive bidding and propose binding procurement safeguards.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Section 44 of the Public Procurement Act 2063 permits direct entrustment to beneficiary User Committees for labor-intensive local works, yet weak enforcement turned many committees into disguised middlemen.',
      sections: [
        {
          heading: '1. Comparative Trade-Offs: User Committees vs Open Bidding',
          points: [
            'Intended community strengths: When genuine beneficiaries execute simple rural trails, irrigation canals, or school repairs, local labor income stays in the village and maintenance ownership rises.',
            'Observed systemic leakages: Breaking large roads into sub-threshold slices, renting excavators illegally while billing manual labor, sub-contracting to private contractors ("setting"), and omitting mandatory public contribution.',
          ],
        },
        {
          heading: '2. Strict Safeguards & Structural Reform',
          points: [
            'Enforce hard statutory ceilings & non-subcontracting: Strictly prohibit splitting multi-year projects, limit User Committees strictly to low-tech labor works (banning heavy-equipment works above statutory limits), and blacklist middlemen sub-contractors.',
            'Digital beneficiary payroll & technical audit: Require bank-account wage transfers to verified local laborers, display project cost-boards at sites, and mandate geo-tagged photo verification before final MB sign-off.',
          ],
        },
      ],
      conclusion:
        'Confining User Committees strictly to genuine labor-based community works—while routing machine-intensive infrastructure to transparent e-bidding—eliminates middleman leakages.',
    },
    ne: {
      title: 'उपभोक्ता समिति र प्रतिस्पर्धात्मक बोलपत्र: उप–ठेक्का तथा चुहावट नियन्त्रणका उपाय',
      question:
        'साना ग्रामीण विकासमा जनसहभागिता र अपनत्व बढाउन परिकल्पना गरिएको उपभोक्ता समिति मोडल अवैध उप–ठेक्का, डोजर प्रयोग र दलीय भागबन्डाका कारण महालेखाको बेरुजुको प्रमुख स्रोत बनेको छ । उपभोक्ता समिति र खुला बोलपत्रको तुलना गर्दै कडा नियमन उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'सार्वजनिक खरिद ऐन २०६३ को दफा ४४ ले श्रममूलक स्थानीय कामका लागि उपभोक्ता समितिलाई अनुमति दिए पनि कार्यान्वयन विकृतिले यसलाई बिचौलियाको आवरण बनाएको छ ।',
      sections: [
        {
          heading: '१. उपभोक्ता समिति र खुला बोलपत्रको तुलनात्मक विश्लेषण',
          points: [
            'उपभोक्ता समितिको मर्म: वास्तविक लाभग्राहीले कुलो, गोरेटो वा सामुदायिक भवन बनाउँदा गाउँमै रोजगारी रहने र दिगो मर्मतसम्भारमा अपनत्व बढ्ने ।',
            'बोलपत्रको तुलनामा देखिएका विकृति: ठूला आयोजना टुक्र्याएर सीमाभित्र पार्ने, श्रमको बिल बनाई डोजर लगाउने, ठेकेदारलाई कमिसनमा पेटी–ठेक्का दिने र जनश्रमदान कागजमा सीमित राख्ने ।',
          ],
        },
        {
          heading: '२. चुहावट रोक्ने कठोर खरिद सुधार',
          points: [
            'यन्त्र र आयोजना टुक्र्याउनेमाथि प्रतिबन्ध: हेभी मेसिन चाहिने प्राविधिक काम अनिवार्य विद्युतीय बोलपत्रबाटै गर्ने, टुक्रे विभाजन रोक्ने र उप–ठेक्का दिने समितिलाई असुलउपर सहित कालोसूचीमा राख्ने ।',
            'डिजिटल ज्याला भुक्तानी र जियो–ट्यागिङ: स्थानीय कामदारको बैङ्क खातामा ज्याला पठाउने, कार्यस्थलमा लागत होर्डिङ बोर्ड राख्ने र कामको जिओ–ट्याग तस्बिरसहित प्राविधिक मूल्याङ्कन गरेर मात्र भुक्तानी गर्ने ।',
          ],
        },
      ],
      conclusion:
        'वास्तविक श्रममूलक सामुदायिक काममा मात्र उपभोक्ता समिति सीमित गरी प्रविधि र मेसिनयुक्त काम पारदर्शी बोलपत्रमा लैजानु नै समाधान हो ।',
    },
    rubric: [
      {
        en: 'Contrasted authentic local ownership against splitting, illegal machinery use, and contractor sub-letting.',
        ne: 'सामुदायिक अपनत्व र टुक्र्याउने/डोजर/पेटी–ठेक्का विकृतिबीच तुलनात्मक विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed restricting complex/machine works to e-bidding, bank wage trails, and geo-tagged MB checks.',
        ne: 'मेसिनयुक्त काम ई–बोलपत्रमा राख्ने, बैङ्क ज्याला भुक्तानी र जियो–ट्याग नापजाँच सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-429',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Civil Service Ethics & Disciplinary Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Civil Service Act 2049 & Rules 2050',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Case Study: Handling Fake Medical Certificates & Attendance Manipulation by Senior Staff',
      question:
        'Case: As the Administrative Section Chief of a busy Land Revenue Office, you notice a senior Naib Subba working inside a sensitive land-transfer desk frequently takes unapproved leave during peak audit weeks, yet submits retroactive private-clinic medical certificates while still signing backdated attendance registers—and hints at political union backing when questioned. Analyze the legal violations and outline your step-by-step administrative and disciplinary response.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Tolerance of attendance falsification and fake medical leaves breeds office impunity, undermines biometric discipline, and exposes sensitive public records to unauthorized manipulation.',
      sections: [
        {
          heading: '1. Legal Violations & Institutional Risks Identified',
          points: [
            'Breach of Civil Service Act 2049 conduct rules: Signing backdated attendance registers constitutes document falsification and breach of office discipline (Secs. 41–55), while retroactive unverified private certificates violate Civil Service Rules 2050 leave verification rules.',
            'Integrity risk on sensitive desk: Unexplained absence during audits paired with political union intimidation signals potential document tampering and undermines subordinate morale.',
          ],
        },
        {
          heading: '2. Lawful, Impartial Step-by-Step Administrative Action',
          points: [
            'Secure records & switch to biometric lock: Immediately freeze physical attendance sheets after 10:15 AM, enforce daily e-attendance logs, and submit suspected medical certificates for official Medical Board/government hospital verification.',
            'Natural-justice show-cause & desk rotation: Serve a written 7-day clarification notice citing exact attendance discrepancies (*audi alteram partem*), transfer the employee off the sensitive transfer desk temporarily to protect land records, and initiate formal disciplinary penalty under Sec. 59 if falsification is confirmed—ignoring union pressure politely through documented statutory compliance.',
          ],
        },
      ],
      conclusion:
        'Calm, evidence-backed procedural adherence neutralizes political intimidation while restoring fairness and office integrity.',
    },
    ne: {
      title: 'केस स्टडी: नक्कली स्वास्थ्य प्रमाणपत्र र हाजिरी हेरफेरसम्बन्धी अनुशासनात्मक कारबाही',
      question:
        'समस्या: एक व्यस्त मालपोत कार्यालयको प्रशासन शाखा प्रमुखका रूपमा तपाईंले संवेदनशील मोठ/रजिस्ट्रेसन फाँटमा कार्यरत एक वरिष्ठ नायब सुब्बाले लेखापरीक्षणका बेला स्वीकृतिबिना अनुपस्थित भई पछि मिति सच्याएर हाजिरी गर्ने र निजी क्लिनिकको पुरानो मितिको बिरामी पुर्जा पेस गर्ने गरेको पाउनुभयो; सोधपुछ गर्दा ट्रेड युनियन र राजनीतिक पहुँचको धम्की दिन्छन् । कानुनी उल्लङ्घन पहिचान गरी चरणबद्ध प्रशासनिक र विभागीय कदम प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'हाजिरी किर्ते र नक्कली बिरामी बिदामा आँखा चिम्लनुले कार्यालयमा दण्डहीनता बढाउँछ र संवेदनशील जग्गा अभिलेखमा समेत जोखिम निम्त्याउँछ ।',
      sections: [
        {
          heading: '१. कानुनी उल्लङ्घन र संस्थागत जोखिम',
          points: [
            'निजामती सेवा ऐन २०४९ को आचरण र अनुशासन भङ्ग: पछाडिको मितिमा हाजिरी गर्नु किर्ते तथा समयपालना र अनुशासन उल्लङ्घन (दफा ४१–५५) हो भने नियमावली २०५० विपरीत अपुष्ट निजी प्रमाणपत्र पेस गर्नु बिदा दुरुपयोग हो ।',
            'अभिलेख सुरक्षा र युनियन दबाब जोखिम: लेखापरीक्षण अवधिमा अनुपस्थिति र धम्कीले अभिलेख हेरफेरको शङ्का तथा अन्य इमानदार कर्मचारीको मनोबल खस्किने जोखिम देखाउँछ ।',
          ],
        },
        {
          heading: '२. चरणबद्ध निष्पक्ष प्रशासनिक तथा विभागीय कदम',
          points: [
            'अभिलेख संरक्षण र मेडिकल बोर्ड परीक्षण: दैनिक १०:१५ पछि हाजिरी खाता बन्द गरी विद्युतीय हाजिरी अनिवार्य गर्ने र शङ्कास्पद बिरामी पुर्जा सरकारी अस्पताल वा मेडिकल बोर्डबाट प्रमाणीकरण गराउने ।',
            'स्पष्टीकरण, फाँट हेरफेर र विभागीय कारबाही: प्राकृतिक न्यायको सिद्धान्तअनुसार लिखित स्पष्टीकरण (७ दिन) सोध्ने, अभिलेख सुरक्षाका लागि तत्काल संवेदनशील फाँटबाट सरुवा/जिम्मेवारी हेरफेर गर्ने र प्रमाणित भएमा दफा ५९ बमोजिम विभागीय सजाय प्रक्रिया अघि बढाई राजनीतिक दबाबलाई कानुनी अभिलेखबाट निस्तेज पार्ने ।',
          ],
        },
      ],
      conclusion:
        'प्रमाणमा आधारित शान्त कानुनी प्रक्रियाले राजनीतिक धम्कीलाई परास्त गरी कार्यालयीय अनुशासन पुनःस्थापित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified Civil Service Act/Rules violations (backdated attendance, unverified leave) and integrity risks.',
        ne: 'निजामती ऐन/नियमको आचरण उल्लङ्घन, हाजिरी किर्ते र अभिलेख जोखिम पहिचान गरिएको ।',
      },
      {
        en: 'Outlined biometric lock, Medical Board verification, written show-cause, desk rotation, and Sec. 59 action.',
        ne: 'ई–हाजिरी, मेडिकल बोर्ड जाँच, लिखित स्पष्टीकरण, फाँट हेरफेर र विभागीय कारबाही क्रमबद्ध सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-430',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Emergency Procurement & Contract Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Public Procurement Act 2063 (Sec. 66) & DRRM Act 2074',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Case Study: Urgent Flood-Damaged Highway Bridge Repair vs Contractor Default',
      question:
        'Case: Monsoon floods wash out the approach slab of a strategic highway bridge cutting off food and medical supplies to three hill districts. A separate regular maintenance contractor (L1) already under contract for that road section demands an illegal 40% variation before mobilizing, while local traders urge emergency direct procurement without tender. As the Division Chief, how do you restore connectivity swiftly while maintaining full legal compliance under the Public Procurement Act 2063?',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Disaster restoration tests an administrator’s ability to act rapidly for life-saving connectivity without surrendering to contractor extortion or falling into post-audit procurement irregularity.',
      sections: [
        {
          heading: '1. Handling the Exploitative Contractor & Legal Boundaries',
          points: [
            'Reject unlawful 40% variation: Under PPA 2063, variation orders cannot be extorted above statutory ceilings (15%/25% rules) for unrelated emergency mobilization; issue an immediate mobilization notice under original contractual emergency-repair clauses or terminate/forfeit security if default persists.',
            'Verify Sec. 66 "Special Circumstances" criteria: Direct emergency procurement is strictly lawful only when life, health, or public property faces imminent danger and standard bidding timelines are impossible—requiring documented District Disaster Management Committee (DDMC) certification.',
          ],
        },
        {
          heading: '2. Lawful Rapid-Restoration Execution Plan',
          points: [
            'Authorize Sec. 66 emergency direct procurement strictly for temporary Bailey/gabion restoration: Obtain Departmental Head/Secretary written approval recording special circumstances, invite sealed short-term rate quotes from at least three pre-qualified local bridge firms within 24–48 hours to preserve price sanity, and publish procurement details publicly within 15 days (Rule 145).',
            'Separate permanent reconstruction tender: Route long-term RCC bridge reconstruction through standard competitive e-GP while charging default damages against the maintenance contractor if contractually liable.',
          ],
        },
      ],
      conclusion:
        'Targeted Sec. 66 emergency sourcing paired with short-notice competitive quotes restores vital supplies legally while quarantining permanent works under regular e-bidding.',
    },
    ne: {
      title: 'केस स्टडी: बाढीले भत्काएको पुलको आपत्कालीन मर्मत र ठेकेदारको अनुचित दबाब व्यवस्थापन',
      question:
        'समस्या: मनसुनी बाढीले तीन पहाडी जिल्लाको खाद्यान्न र औषधि आपूर्ति जोड्ने राजमार्ग पुलको पहुँचमार्ग बगाएको छ । सो खण्डको नियमित मर्मत ठेक्का पाएको ठेकेदारले काम थाल्न गैरकानुनी ४०% भेरिएसन माग्छ भने स्थानीयले टेन्डरबिना सोझै काम गर्न दबाब दिन्छन् । डिभिजन प्रमुखका रूपमा सार्वजनिक खरिद ऐन २०६३ को पूर्ण पालना गर्दै तत्काल यातायात कसरी सुचारु गर्नुहुन्छ ?',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'विपद्‌को अवस्थामा मानवीय आपूर्ति सुचारु गर्ने हतारो र ठेकेदारको अनुचित सौदाबाजीबीच सन्तुलन राख्दै कानुनी परिधिभित्र छिटो निर्णय लिनु प्रशासकको मुख्य परीक्षा हो ।',
      sections: [
        {
          heading: '१. अनुचित भेरिएसन अस्वीकार र कानुनी सीमा',
          points: [
            'गैरकानुनी ४०% भेरिएसन अस्वीकार: खरिद ऐनको सीमाबाहिर दबाबमा भेरिएसन दिनुहुँदैन; नियमित ठेकेदारलाई सम्झौताबमोजिम तत्काल काममा खट्न पत्राचार गर्ने र अटेरी गरे कारबाही अघि बढाउने ।',
            'दफा ६६ "विशेष परिस्थिति" को प्रमाणीकरण: जनधन र अत्यावश्यक आपूर्तिमा तत्काल गम्भीर खतरा परेको प्रमाणित जिल्ला विपद् व्यवस्थापन समितिको निर्णय र प्राविधिक प्रतिवेदन अभिलेख राख्नुपर्दछ ।',
          ],
        },
        {
          heading: '२. वैधानिक द्रुत मर्मत तथा स्थायी पुनर्निर्माण कार्ययोजना',
          points: [
            'दफा ६६ अन्तर्गत अस्थायी सुचारु खरिद: विभागीय प्रमुख/सचिवको लिखित स्वीकृतिमा केवल अस्थायी बेलिब्रिज/ग्याबियनबाट यातायात खोल्न कम्तीमा तीन योग्य फर्मबाट २४–४८ घण्टे सिलबन्दी दरभाउ लिई पारदर्शी काम गर्ने र १५ दिनभित्र सार्वजनिक सूचना (नियम १४५) प्रकाशन गर्ने ।',
            'स्थायी काम नियमित बोलपत्रबाट: दीर्घकालीन पक्की पुल पुनर्निर्माण भने नियमित विद्युतीय बोलपत्र (e-GP) बाटै अलग्याएर ठेक्का लगाउने ।',
          ],
        },
      ],
      conclusion:
        'विशेष परिस्थितिको स्पष्ट अभिलेख, अल्पकालीन दरभाउ प्रतिस्पर्धा र स्थायी कामको नियमित बोलपत्रले आपत्कालीन उद्धार र खरिद सुशासन दुवै जोगाउँछ ।',
    },
    rubric: [
      {
        en: 'Rejected unlawful 40% variation extortion and separated temporary emergency relief from permanent works.',
        ne: 'गैरकानुनी ४०% भेरिएसन अस्वीकार गरी अस्थायी र स्थायी काम अलग गरिएको ।',
      },
      {
        en: 'Applied PPA Sec. 66/Rule 145 properly (DDMC record, senior approval, rapid 3-firm quotes, 15-day public notice).',
        ne: 'खरिद ऐन दफा ६६ र नियम १४५ (स्वीकृति, ३ फर्म दरभाउ, १५ दिने सूचना) विधिवत् प्रयोग गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-431',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Administrative Law & Constitutional Writs',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 133 & 144)',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Extraordinary Writ Jurisdiction (Arts. 133 & 144) in Public Administration Disputes',
      question:
        'Citizens and civil servants frequently invoke the extraordinary writ jurisdiction of the Supreme Court (Art. 133) and High Courts (Art. 144) against administrative decisions. Differentiate the five constitutional writs with public-administration examples and explain how officials can draft legally defensible orders that survive judicial review.',
      marksAllocation: '6 + 4 = 10 Marks',
      introduction:
        'Judicial review under Articles 133 and 144 serves as the constitutional check against administrative excess, arbitrary transfers, and denial of statutory duties.',
      sections: [
        {
          heading: '1. Five Constitutional Writs in Administrative Context',
          points: [
            'Habeas Corpus (Bandipratyakshikaran): Commands production of an unlawfully detained person (e.g., preventive detention by a CDO beyond statutory grounds/timelines).',
            'Mandamus (Paramadesh): Compels a public authority to perform a non-discretionary statutory duty (e.g., ordering a municipality or passport office to issue citizenship/registration once criteria are met).',
            'Certiorari (Utpreshan) & Prohibition (Pratishedh): Certiorari quashes completed illegal quasi-judicial/administrative orders violating natural justice (e.g., flawed tender cancellation or dismissal without hearing), while Prohibition halts ongoing excess of jurisdiction before final order.',
            'Quo Warranto (Adhikar Prichha): Challenges an officeholder’s legal qualification to occupy a public post (e.g., unqualified appointment to a statutory board).',
          ],
        },
        {
          heading: '2. Making Administrative Decisions Judicially Defensible',
          points: [
            'Respect jurisdiction, natural justice & proportionality: Act strictly within statutory delegation, serve proper *audi alteram partem* hearings, record reasoned written findings (*speaking orders*), and avoid malafide timing (e.g., retaliatory transfers).',
          ],
        },
      ],
      conclusion:
        'When administrators ground every order in statutory authority, fair hearing, and written reasons, court writs decline and public trust rises.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा असाधारण रिट क्षेत्राधिकार (धारा १३३ र १४४) को प्रयोग र बचाउ',
      question:
        'प्रशासनिक निर्णयविरुद्ध नागरिक र कर्मचारीहरूले सर्वोच्च अदालत (धारा १३३) र उच्च अदालत (धारा १४४) मा रिट निवेदन दिने क्रम व्यापक छ । पाँचवटै संवैधानिक रिटको प्रशासनिक उदाहरणसहित भिन्नता देखाउँदै न्यायिक पुनरावलोकनमा टिक्ने कानुनसम्मत निर्णय कसरी गर्ने, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '६ + ४ = १० अङ्क',
      introduction:
        'संविधानको धारा १३३ र १४४ अन्तर्गतको असाधारण अधिकार क्षेत्र प्रशासनिक स्वेच्छाचारिता र मौलिक हक हनन नियन्त्रण गर्ने प्रमुख संवैधानिक कडी हो ।',
      sections: [
        {
          heading: '१. प्रशासनिक सन्दर्भमा पाँच संवैधानिक रिट',
          points: [
            'बन्दीप्रत्यक्षीकरण (Habeas Corpus): प्रजिअ वा प्रहरीद्वारा गैरकानुनी थुनामा राखिएको व्यक्तिलाई अदालतमा उपस्थित गराई थुनामुक्त गर्ने ।',
            'परमादेश (Mandamus): कानुनी सर्त पूरा हुँदा पनि नागरिकता, राहदानी वा दर्ता रोक्ने अधिकारीलाई कानुनी कर्तव्य पूरा गर्न आदेश दिने ।',
            'उत्प्रेषण (Certiorari) र प्रतिषेध (Prohibition): प्राकृतिक न्यायविपरीत भइसकेको गैरकानुनी निर्णय (जस्तै सुनुवाइबिनाको बर्खास्ती/ठेक्का रद्द) बदर गर्न उत्प्रेषण र क्षेत्राधिकार नाघेर हुँदै गरेको कारबाही बीचमै रोक्न प्रतिषेध जारी हुन्छ ।',
            'अधिकारपृच्छा (Quo Warranto): योग्यता नपुगेको व्यक्तिले सार्वजनिक पद धारण गरेकोमा कुन अधिकारले पदमा बसेको भनी प्रश्न उठाउने ।',
          ],
        },
        {
          heading: '२. न्यायिक पुनरावलोकनमा टिक्ने प्रशासनिक निर्णयका आधार',
          points: [
            'अधिकारक्षेत्र, प्राकृतिक न्याय र कारणयुक्त आदेश: कानुनले दिएको अधिकारक्षेत्रभित्र रही सुनुवाइको मौका (Audi Alteram Partem) दिएर तथ्य र कानुन खुल्ने लिखित निर्णय (Speaking Order) गर्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'प्रत्येक निर्णयमा अधिकारक्षेत्र, सुनुवाइको मौका र कारणयुक्त लिखित आधार राख्नाले प्रशासनिक निर्णय न्यायिक कसीमा खरो उत्रन्छ ।',
    },
    rubric: [
      {
        en: 'Accurately defined all 5 writs with concrete Nepalese public-administration examples.',
        ne: 'पाँचवटै रिटको सटीक अर्थ र नेपालको प्रशासनिक उदाहरण प्रस्तुत गरिएको ।',
      },
      {
        en: 'Linked judicial defensibility to intra-vires jurisdiction, audi alteram partem, and speaking orders.',
        ne: 'अधिकारक्षेत्र, सुनुवाइको मौका र कारणयुक्त लिखित आदेशलाई निर्णय बचाउको आधार देखाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-432',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Justice Administration & Execution',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'National Civil Procedure Code 2074 & Judicial Administration',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Addressing Court Case Backlogs & Faisala Karyanwayan (Judgment Execution) Delays',
      question:
        'Winning a court verdict in Nepal often takes years, and executing the final judgment (Faisala Karyanwayan) takes years more. Analyze major bottlenecks in civil/criminal case disposal and decree execution, and suggest administrative reforms.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Justice delayed or unexecuted erodes citizens’ faith in the rule of law; tens of thousands of finalized court decrees involving land partition, compensation, and imprisonment remain unenforced.',
      sections: [
        {
          heading: '1. Bottlenecks in Trial & Judgment Execution',
          points: [
            'Process-serving & adjournment abuse: Slow summons delivery (Myad Tameli), frequent counsel adjournments, and late forensic/land-survey reports stall trials for years.',
            'Inter-agency execution disconnect: Court Judgment Execution Directorates struggle because municipal police, Malpot, and bank freezing orders lack automated real-time coordination.',
          ],
        },
        {
          heading: '2. Differentiated Case Management & Digital Execution',
          points: [
            'Strict Differentiated Case Management (DCM) & e-Myad: Enforce electronic summons (SMS/email/ward portal), cap adjournments, and digitize court archives.',
            'Automated administrative linkage for execution: Tie unexecuted criminal fines and civil decrees directly to NID, passport, Land Revenue, and NRB banking blocks alongside dedicated local police execution support.',
          ],
        },
      ],
      conclusion:
        'Integrating court execution records with civil, land, and banking registries turns paper verdicts into timely justice.',
    },
    ne: {
      title: 'अदालती मुद्दा चाप र फैसला कार्यान्वयन (Faisala Karyanwayan) ढिलासुस्ती सुधार',
      question:
        'अदालतबाट मुद्दा जित्न वर्षौं लाग्ने र अन्तिम फैसला भएपछि पनि कार्यान्वयन नहुने समस्या गम्भीर छ । मुद्दा फर्छ्यौट र फैसला कार्यान्वयनका मुख्य अवरोधहरू विश्लेषण गर्दै सुधारका उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'दण्ड–जरिवाना र अंश–बिगोसम्बन्धी हजारौँ अन्तिम फैसला वर्षौंसम्म कागजमै सीमित रहँदा विधिको शासनमाथि जनविश्वास कमजोर बन्दछ ।',
      sections: [
        {
          heading: '१. मुद्दा फर्छ्यौट र फैसला कार्यान्वयनका अवरोध',
          points: [
            'म्याद तामेली र पेसी सार्ने प्रवृत्ति: परम्परागत म्याद तामेलीमा ढिलाइ, बारम्बार पेसी स्थगन र मालपोत/नापी वा विधिविज्ञान प्रतिवेदन समयमा नआउनु ।',
            'अन्तर–निकाय समन्वय अभाव: अदालतको फैसला कार्यान्वयन एकाइ र स्थानीय प्रहरी, मालपोत, राहदानी र बैङ्कबीच स्वचालित आबद्धता नहुनु ।',
          ],
        },
        {
          heading: '२. फरक मुद्दा व्यवस्थापन (DCM) र डिजिटल कार्यान्वयन',
          points: [
            'ई–तामेली र समयबद्ध कार्यतालिका: फरक मुद्दा व्यवस्थापन प्रणाली कडाइका साथ लागू गरी डिजिटल म्याद तामेली र अनावश्यक पेसी स्थगन नियन्त्रण गर्ने ।',
            'एकीकृत सरकारी सेवा रोक्का प्रणाली: फैसला कार्यान्वयन निर्देशनालयलाई राष्ट्रिय परिचयपत्र, राहदानी, मालपोत र बैङ्क प्रणालीसँग जोडी फरार प्रतिवादी र दण्ड–बिगो असुली प्रभावकारी बनाउने ।',
          ],
        },
      ],
      conclusion:
        'डिजिटल मुद्दा व्यवस्थापन र फैसला कार्यान्वयनलाई नागरिक सेवा प्रणालीसँग आबद्ध गर्नाले न्यायलाई वास्तविक अनुभूतिमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified slow Myad Tameli, adjournment abuse, and court-Malpot-police execution silos.',
        ne: 'म्याद तामेली ढिलाइ, पेसी स्थगन र अन्तर–निकाय कार्यान्वयन समन्वय अभाव पहिचान गरिएको ।',
      },
      {
        en: 'Proposed DCM/e-summons and linking court decrees to NID, passport, land, and banking blocks.',
        ne: 'DCM/ई–तामेली र राष्ट्रिय परिचयपत्र/मालपोत/राहदानी प्रणालीसँग आबद्धता सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-433',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Consular Services & Migrant Protection',
    postTarget: 'Section Officer / Foreign & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Bimonthly Issue 256 & Foreign Employment Framework',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Consular Protection & Legal Aid for Distressed Nepali Migrant Workers',
      question:
        'Millions of Nepalis work across the Gulf, Malaysia, Europe, and beyond, often facing contract substitution, unpaid wages, detention, or workplace fatalities. Outline the operational duties of Nepal’s embassies and the Department of Consular Services in protecting distressed migrants.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Because migrant remittances sustain nearly a quarter of Nepal’s GDP, responsive consular protection is both a constitutional duty (Art. 51(i)) and a moral obligation of the state.',
      sections: [
        {
          heading: '1. Frontline Consular & Embassy Responsibilities',
          points: [
            'Legal defense, rescue & safe houses: Provide 24/7 bilingual helplines, deploy labor attachés to inspect abusive worksites, fund host-country defense lawyers via the Foreign Employment Welfare Fund, and run temporary shelter homes.',
            'Documentation & repatriation: Issue emergency travel documents (one-way passports), fast-track DNA/corpse repatriation, and secure unpaid wages/blood money (Diyya) through host labor courts.',
          ],
        },
        {
          heading: '2. Inter-Agency Digital & Consular Reforms',
          points: [
            'Integrate FEIMS (Foreign Employment Information Management System) with consular portals for real-time tracking of detained or hospitalized workers, expand mobile consular camps in remote Gulf provinces, and simplify online police-clearance attestation.',
          ],
        },
      ],
      conclusion:
        'Proactive labor-attaché outreach, Welfare-Fund legal defense, and digital consular tracking uphold the dignity of every Nepali worker abroad.',
    },
    ne: {
      title: 'विदेशमा सङ्कटमा परेका नेपाली श्रमिकको कन्सुलर संरक्षण र कानुनी सहायता',
      question:
        'खाडी, मलेसिया तथा अन्य मुलुकमा कार्यरत नेपाली श्रमिकहरूले करार उल्लङ्घन, तलब नपाउने, थुना र कार्यस्थल दुर्घटनाजस्ता समस्या झेलिरहेका छन् । सङ्कटग्रस्त श्रमिकको उद्धार र सुरक्षामा नेपाली नियोग तथा कन्सुलर सेवा विभागको कार्यात्मक भूमिका उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'विप्रेषणले अर्थतन्त्र धानेका लाखौँ नेपाली श्रमिकको सुरक्षा राज्यको संवैधानिक दायित्व (धारा ५१(झ)) र कूटनीतिक प्राथमिकता हो ।',
      sections: [
        {
          heading: '१. नियोग र कन्सुलर सेवाका अग्रपङ्क्ति दायित्व',
          points: [
            'कानुनी प्रतिरक्षा, उद्धार र सुरक्षित आवास: २४ घण्टे हेल्पलाइन, श्रम सहचारीमार्फत कार्यस्थल अनुगमन, वैदेशिक रोजगार कल्याणकारी कोषबाट कानुनी वकिल नियुक्ति र अस्थायी आश्रयस्थल (Safe House) सञ्चालन ।',
            'कागजात र स्वदेश फिर्ती: एकतर्फी यात्रा अनुमतिपत्र जारी गर्ने, शव तथा घाइतेको शीघ्र स्वदेश फिर्ती, बेतलबी ज्याला र क्षतिपूर्ति/ब्लड मनी असुलीमा कानुनी पहल ।',
          ],
        },
        {
          heading: '२. डिजिटल कन्सुलर तथा अन्तर–निकाय सुधार',
          points: [
            'FEIMS र कन्सुलर पोर्टल एकीकृत गरी थुनामा रहेका वा घाइते श्रमिकको वास्तविक–समय अभिलेख राख्ने, टाढाका सहरमा घुम्ती कन्सुलर शिविर चलाउने र अनलाइन प्रमाणीकरण छरितो बनाउने ।',
          ],
        },
      ],
      conclusion:
        'सक्रिय श्रम सहचारी परिचालन, कल्याणकारी कोषको सहज कानुनी सहायता र डिजिटल कन्सुलर ट्र्याकिङले प्रवासी श्रमिकको सम्मान र सुरक्षा गर्दछ ।',
    },
    rubric: [
      {
        en: 'Covered 24/7 helplines, labor attachés, Welfare Fund legal defense, safe houses, and corpse/wage repatriation.',
        ne: 'हेल्पलाइन, श्रम सहचारी, कल्याणकारी कोष वकिल, सुरक्षित आवास र शव/क्षतिपूर्ति फिर्ती समेटिएको ।',
      },
      {
        en: 'Included FEIMS-consular digital integration and mobile consular camps.',
        ne: 'FEIMS–कन्सुलर डिजिटल एकीकरण र घुम्ती शिविर सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-434',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Diplomatic Protocol & Multilateral Conduct',
    postTarget: 'Section Officer / Foreign & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'PSC Section Officer / Foreign Service Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Diplomatic Protocol, Presentation of Credentials & Multilateral Summit Readiness',
      question:
        'Precision in diplomatic protocol reflects sovereign dignity and smooth statecraft. Explain the protocol sequence for an incoming ambassador’s Presentation of Credentials alongside key administrative duties of a Section Officer preparing Nepal’s delegation for a UN/multilateral summit.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Under the Vienna Convention on Diplomatic Relations 1961, standardized diplomatic etiquette prevents protocol slights and allows substantive diplomacy to flourish smoothly.',
      sections: [
        {
          heading: '1. Protocol Sequence for Presentation of Credentials',
          points: [
            'Copies of Letters of Credence to MoFA Chief of Protocol: Upon arrival, the Ambassador-designate submits open copies of the Letter of Credence and Letter of Recall of predecessor to the Foreign Secretary/Chief of Protocol—enabling working meetings prior to formal ceremony.',
            'Ceremonial presentation to Head of State: Escorted to Sheetal Niwas (President’s Office) with guard of honor, formal presentation of sealed original Letters to the President, brief courtesy audience, and placement on the official Diplomatic Precedence List.',
          ],
        },
        {
          heading: '2. Multilateral Summit Delegation Preparation',
          points: [
            'Prepare the Credentials dossier, concise country talking points (climate, LDC graduation, peacekeeping), bilateral pull-aside briefs with vetted red-lines, flag/seating protocol checks, and post-summit action matrix.',
          ],
        },
      ],
      conclusion:
        'Flawless ceremonial protocol paired with sharp, well-researched country briefs maximizes Nepal’s diplomatic voice at global summits.',
    },
    ne: {
      title: 'कूटनीतिक शिष्टाचार, ओहोदाको प्रमाणपत्र प्रस्तुति र बहुपक्षीय शिखर सम्मेलन तयारी',
      question:
        'कूटनीतिक शिष्टाचारको सटीक पालनाले राष्ट्रको सार्वभौम मर्यादा र कूटनीतिक प्रभावकारिता झल्काउँछ । नवनियुक्त राजदूतले ओहोदाको प्रमाणपत्र पेस गर्ने शिष्टाचार क्रम र संयुक्त राष्ट्रसङ्घीय/बहुपक्षीय शिखर सम्मेलनमा नेपाली प्रतिनिधिमण्डल तयारीका लागि शाखा अधिकृतका मुख्य कार्यहरू स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'भियना महासन्धि १९६१ बमोजिमका कूटनीतिक मर्यादा र शिष्टाचारले द्विपक्षीय तथा बहुपक्षीय संवादलाई सहज र मर्यादित बनाउँछन् ।',
      sections: [
        {
          heading: '१. ओहोदाको प्रमाणपत्र (Credentials) प्रस्तुतिको शिष्टाचार क्रम',
          points: [
            'परराष्ट्र मन्त्रालयमा प्रतिलिपि हस्तान्तरण: काठमाडौँ आइपुगेपछि राजदूतले परराष्ट्र सचिव वा शिष्टाचार महापालसमक्ष ओहोदाको प्रमाणपत्रको खुला प्रतिलिपि र पूर्ववर्तीको फिर्ता पत्र बुझाई कार्यगत भेटघाट सुरु गर्ने अनुमति पाउँछन् ।',
            'राष्ट्रप्रमुखसमक्ष औपचारिक प्रस्तुति: शीतल निवासमा सम्मान गारतसहित राष्ट्रपतिसमक्ष सिलबन्दी सक्कल प्रमाणपत्र पेस गरी शिष्टाचार भेटपश्चात् कूटनीतिक वरीयता सूचीमा दर्ता हुन्छ ।',
          ],
        },
        {
          heading: '२. बहुपक्षीय शिखर सम्मेलन तयारीका मुख्य कार्य',
          points: [
            'प्रतिनिधिमण्डलको प्रमाणपत्र (Credentials), जलवायु/LDC/शान्ति सेनासम्बन्धी संक्षिप्त देशगत वक्तव्य, द्विपक्षीय साइडलाइन भेटको तयारी नोट (Talking Points), झन्डा–आसन शिष्टाचार जाँच र सम्मेलनपछिको कार्यान्वयन प्रतिवेदन तयार पार्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'त्रुटिरहित शिष्टाचार व्यवस्थापन र तथ्यपरक कूटनीतिक ब्रिफिङले अन्तर्राष्ट्रिय मञ्चमा नेपालको उपस्थिति सशक्त बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Sequenced open copies to MoFA Protocol/Foreign Secretary before ceremonial presentation to President.',
        ne: 'शिष्टाचार महापाल/सचिवमा प्रतिलिपि र राष्ट्रपतिसमक्ष सक्कल प्रमाणपत्र प्रस्तुति क्रम सही राखिएको ।',
      },
      {
        en: 'Covered summit talking points, bilateral pull-aside briefs, seating/flag checks, and follow-up.',
        ne: 'देशगत वक्तव्य, द्विपक्षीय ब्रिफ, झन्डा–आसन शिष्टाचार र अनुगमन कार्य उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-435',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Audit & Beruju Reduction',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Fiscal Procedures & Financial Accountability Act 2076',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Internal Audit vs Final OAG Audit Coordination & Tackling Accumulated Beruju',
      question:
        'Cumulative audit arrears (Beruju) across Nepal’s federal, provincial, and local tiers exceed hundreds of billions of rupees. Differentiate the mandates of Internal Audit (FCGO) and Final Audit (Office of the Auditor General), and design an institutional action plan to clear and prevent Beruju.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Persistent Beruju reflects weak compliance at the point of spending and sluggish post-audit follow-up by Responsible Officers (Jimmewar Adhikari).',
      sections: [
        {
          heading: '1. Internal Audit (FCGO/Local) vs Final Audit (OAG)',
          points: [
            'Internal Audit (Executive preventive check): Conducted by DTCO/FCGO internal auditors (and municipal internal audit units) during the fiscal year to catch missing vouchers, tax errors, and unadjusted advances early before final books close.',
            'Final Audit (Constitutional Art. 241): Conducted independently by the Office of the Auditor General checking regularity, economy, efficiency, effectiveness, and propriety—reporting directly to the President and Legislature (PAC).',
          ],
        },
        {
          heading: '2. Strategy to Prevent & Settle Accumulated Beruju',
          points: [
            'Root-out advances & irregular variations at source: Halt year-end advances without adjustment timelines, link unsettled Beruju clearance percentage directly to civil-servant performance appraisals and local fiscal-equalization scores.',
            'Digitized NAMS clearance & PAC tracking: Use the Nepal Audit Management System (NAMS) for real-time evidence submission within 35-day statutory notices, classify recoverable vs documentary Beruju, and recover cash arrears strictly under Fiscal Procedures Act Sec. 40.',
          ],
        },
      ],
      conclusion:
        'Stronger quarterly internal audits, automated NAMS evidence clearance, and linking Beruju reduction to officer appraisals turn audit reports into real fiscal discipline.',
    },
    ne: {
      title: 'आन्तरिक र अन्तिम लेखापरीक्षण (OAG) समन्वय तथा सञ्चित बेरुजु फर्स्योट रणनीति',
      question:
        'तीनै तहको सरकारमा सञ्चित बेरुजु खर्बौं रुपैयाँ नाघिसकेको छ । महालेखा नियन्त्रक कार्यालयको आन्तरिक लेखापरीक्षण र महालेखापरीक्षकको अन्तिम लेखापरीक्षणबीचको भिन्नता स्पष्ट पार्दै बेरुजु न्यूनीकरण तथा फर्स्योटको संस्थागत कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'खर्च गर्ने समयमा हुने वित्तीय लापरबाही र लेखापरीक्षणपछिको सुस्त कारबाहीका कारण बेरुजु देशको वित्तीय सुशासनमा गम्भीर चुनौती बनेको छ ।',
      sections: [
        {
          heading: '१. आन्तरिक र अन्तिम लेखापरीक्षणबीचको भिन्नता',
          points: [
            'आन्तरिक लेखापरीक्षण (प्रशासनिक पूर्व–सुधार): महालेखा नियन्त्रक (कोलेनिका) वा स्थानीय एकाइले आर्थिक वर्षभित्रै त्रैमासिक/आन्तरिक जाँच गरी बिल–भर्पाई र पेस्की त्रुटि तत्काल सच्याउने ।',
            'अन्तिम लेखापरीक्षण (संवैधानिक धारा २४१): स्वतन्त्र महालेखापरीक्षकले नियमितता, मितव्ययिता, कार्यदक्षता, प्रभावकारिता र औचित्यका आधारमा परीक्षण गरी राष्ट्रपति र संसद् (सार्वजनिक लेखा समिति) समक्ष प्रतिवेदन पेस गर्ने ।',
          ],
        },
        {
          heading: '२. बेरुजु रोकथाम र फर्स्योटको कार्ययोजना',
          points: [
            'स्रोतैमा पेस्की र असान्दर्भिक खर्च नियन्त्रण: म्यादभित्र फर्स्योट नहुने पेस्की रोक्ने र बेरुजु फर्स्योट प्रतिशतलाई कर्मचारीको कार्यसम्पादन मूल्याङ्कन र स्थानीय अनुदान अङ्कसँग जोड्ने ।',
            'NAMS डिजिटल प्रणाली र असुलउपर कडाइ: ३५ दिने सूचनाभित्र NAMS प्रणालीमा प्रमाण अपलोड गरी नियमित गर्ने बेरुजु फर्स्योट गर्ने र असुलउपर गर्नुपर्ने बेरुजु ऐनको दफा ४० बमोजिम कडाइका साथ असुल गर्ने ।',
          ],
        },
      ],
      conclusion:
        'प्रभावकारी आन्तरिक लेखापरीक्षण, डिजिटल NAMS फर्स्योट र कार्यसम्पादन मूल्याङ्कन आबद्धताले मात्र बेरुजु सङ्स्कृति अन्त्य गर्दछ ।',
    },
    rubric: [
      {
        en: 'Contrasted preventive executive Internal Audit (FCGO/DTCO) vs constitutional OAG 5-criteria Final Audit.',
        ne: 'रोकथाममूलक आन्तरिक लेखापरीक्षण र संवैधानिक OAG को ५ आधारयुक्त अन्तिम लेखापरीक्षण तुलना गरिएको ।',
      },
      {
        en: 'Proposed NAMS 35-day clearance, performance-appraisal linkage, and Sec. 40 recovery of cash arrears.',
        ne: 'NAMS डिजिटल फर्स्योट, कार्यसम्पादन मूल्याङ्कन आबद्धता र असुलउपर कडाइ सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-436',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Investment Management',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures Act 2076 & National Project Bank',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'National Project Bank Appraisal, Cost–Benefit Metrics (NPV/BCR/IRR) & Viability Screening',
      question:
        'Pork-barrel "pocket projects" inserted during budget night undermine development efficiency. Explain how the National Project Bank (NPB) and economic appraisal metrics (NPV, BCR, IRR) screen projects before LMBIS budget entry.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Under the Fiscal Procedures and Financial Accountability Act 2076, projects lacking feasibility studies, land acquisition plans, and environmental clearances cannot enter the budget cycle.',
      sections: [
        {
          heading: '1. Project Appraisal Gatekeeping in the NPB',
          points: [
            'Readiness & statutory clearance filters: Proposals enter NPC’s National Project Bank only after DPR/feasibility approval, RoW land readiness, IEE/EIA verification, and multi-year resource mapping.',
            'Economic viability metrics: Screen projects using Net Present Value (NPV > 0), Benefit–Cost Ratio (BCR > 1), and Economic Internal Rate of Return (EIRR exceeding the social discount rate) alongside equity weighting for lagging regions.',
          ],
        },
        {
          heading: '2. Stopping Budget-Night Pocket Insertions',
          points: [
            'Enforce hard LMBIS validation locking out unappraised projects lacking NPB IDs, merge scattered sub-threshold municipal grants into block allocations, and publish project appraisal scores openly.',
          ],
        },
      ],
      conclusion:
        'Hard LMBIS gating tied to positive NPV/IRR and site readiness transforms budgeting from political wish-lists into deliverable assets.',
    },
    ne: {
      title: 'राष्ट्रिय आयोजना बैङ्क, लागत–लाभ सूचक (NPV/BCR/IRR) र आयोजना छनोट अनुशासन',
      question:
        'बजेट निर्माणका बेला घुसपैठ हुने "खल्तीका आयोजना" ले विकास खर्चको प्रभावकारिता घटाएका छन् । LMBIS मा बजेट प्रविष्टि गर्नुअघि राष्ट्रिय आयोजना बैङ्क र आर्थिक मूल्याङ्कन सूचक (NPV, BCR, IRR) ले आयोजना कसरी छनोट गर्दछन् ? व्याख्या गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ ले पूर्वतयारी, वातावरणीय स्वीकृति र सम्भाव्यता अध्ययनबिना बजेटमा आयोजना समावेश गर्न निषेध गरेको छ ।',
      sections: [
        {
          heading: '१. राष्ट्रिय आयोजना बैङ्क र मूल्याङ्कन मापदण्ड',
          points: [
            'पूर्वतयारी प्रमाणीकरण: विस्तृत परियोजना प्रतिवेदन (DPR), जग्गा प्राप्ति र IEE/EIA यकिन भएका आयोजना मात्र राष्ट्रिय योजना आयोगको आयोजना बैङ्कमा प्रविष्ट हुन्छन् ।',
            'आर्थिक प्रतिफल सूचक: शुद्ध वर्तमान मूल्य (NPV > ०), लाभ–लागत अनुपात (BCR > १) र आर्थिक आन्तरिक प्रतिफल दर (EIRR) परीक्षणसँगै पिछडिएको क्षेत्रको सामाजिक सन्तुलन हेरिन्छ ।',
          ],
        },
        {
          heading: '२. खल्तीका आयोजना रोक्ने प्रविधिगत उपाय',
          points: [
            'आयोजना बैङ्क ID नभएका आयोजना LMBIS मा प्रविष्ट हुनै नसक्ने प्राविधिक लक लगाउने, ससाना टुक्रे योजना एकमुस्ट समपूरक अनुदानमा पठाउने र मूल्याङ्कन अङ्क सार्वजनिक गर्ने ।',
          ],
        },
      ],
      conclusion:
        'पूर्वतयारी र आर्थिक प्रतिफल मापदण्डसहितको LMBIS नियन्त्रणले बजेटलाई राजनीतिक भागबन्डाबाट परिणाममुखी विकासतर्फ मोड्छ ।',
    },
    rubric: [
      {
        en: 'Explained NPB readiness gates (DPR, land, EIA) and NPV>0, BCR>1, IRR viability checks.',
        ne: 'आयोजना बैङ्कको पूर्वतयारी जाँच र NPV, BCR, IRR मूल्याङ्कन मापदण्ड स्पष्ट पारिएको ।',
      },
      {
        en: 'Proposed hard LMBIS ID lockouts and transparent scoring to block pocket projects.',
        ne: 'LMBIS प्राविधिक लक र पारदर्शी अङ्क प्रकाशनबाट खल्तीका आयोजना रोक्ने उपाय सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-437',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Crisis Leadership & Law-and-Order Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Local Administration Act 2028 & Constitution Art. 17',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Case Study: Managing Communal Tension, Viral Rumors & Curfew Proportionality as CDO',
      question:
        'Case: As Chief District Officer (CDO) of a diverse Terai district, a minor traffic altercation turns into viral social-media misinformation alleging desecration of a religious shrine. Armed crowds begin gathering near sensitive market squares, while local politicians push opposite demands—one faction seeking immediate indefinite shoot-at-sight curfew, another demanding zero police presence. Analyze the legal authority and proportionate, de-escalatory action plan you execute.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Communally sensitive rumors escalate within hours through smartphones; a CDO under the Local Administration Act 2028 must combine rapid preventive restraint with credible civic peace-building.',
      sections: [
        {
          heading: '1. Legal Mandate & Proportionality Principles',
          points: [
            'Statutory authority under Local Administration Act 2028: Sections 6 and 6A empower the CDO to designate restricted zones or issue temporary curfews/prohibitory orders strictly upon objective security assessment—never bowing to partisan pressure for disproportionate lethal force or reckless inaction.',
            'Proportionality & necessity: Restrictions on Art. 17 assembly and movement must be time-bound, geographically targeted, and paired with clear graduated force protocols (warning → non-lethal dispersal → targeted arrests of instigators).',
          ],
        },
        {
          heading: '2. Multi-Track Operational & De-Escalation Plan',
          points: [
            'Immediate fact-verification & counter-rumor broadcast: Deploy joint Nepal Police–APF buffer lines around the shrine and markets while issuing an instant verified video/press statement with community elders confirming the shrine is unharmed and arresting rumor-fabricators.',
            'Emergency Peace Committee & calibrated curfew: Convene municipal mayors, interfaith leaders, Chamber of Commerce, and human-rights observers into a District Peace Dialogue; apply a strictly localized, 12-hour cooling-off curfew only in flashpoint wards with humanitarian medical passes, lifting it smoothly as calm returns.',
          ],
        },
      ],
      conclusion:
        'Verified rapid communication, interfaith civic engagement, and strictly proportionate, non-partisan policing preserve both human lives and social harmony.',
    },
    ne: {
      title: 'केस स्टडी: साम्प्रदायिक तनाव, सामाजिक सञ्जाल अफवाह र कर्फ्यु सन्तुलन व्यवस्थापन',
      question:
        'समस्या: एक विविधतायुक्त तराई जिल्लाको प्रमुख जिल्ला अधिकारी (CDO) का रूपमा सामान्य सवारी दुर्घटनापछि धार्मिक स्थल तोडफोड भएको झुटो अफवाह सामाजिक सञ्जालमा भाइरल भई बजार चोकमा हतियारसहित भिड जम्मा हुन थाल्यो । एक पक्ष तत्काल अनिश्चितकालीन कर्फ्यु र गोली चलाउने आदेश माग्छ भने अर्को पक्ष प्रहरी हटाउन दबाब दिन्छ । स्थानीय प्रशासन ऐन २०२८ बमोजिम कानुनी अधिकार र सन्तुलित शान्ति व्यवस्थापन कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'डिजिटल अफवाहले क्षणभरमै साम्प्रदायिक सद्भाव भड्काउन सक्ने अवस्थामा प्रजिअले दलीय दबाबभन्दा माथि उठेर कानुनी समानुपातिकता र सामुदायिक संवाद एकसाथ परिचालन गर्नुपर्दछ ।',
      sections: [
        {
          heading: '१. कानुनी अधिकार र समानुपातिकताको सिद्धान्त',
          points: [
            'स्थानीय प्रशासन ऐन २०२८ (दफा ६ र ६क): सुरक्षा समितिको वस्तुनिष्ठ मूल्याङ्कनका आधारमा मात्र निषेधाज्ञा वा कर्फ्यु जारी गर्ने अधिकार प्रजिअमा निहित छ; अतिरञ्जित बल प्रयोग वा निष्क्रियता दुवै अवैधानिक हुन्छन् ।',
            'आवश्यकता र सीमितता: धारा १७ को स्वतन्त्रतामाथिको प्रतिबन्ध निश्चित समय र संवेदनशील क्षेत्रमा मात्र सीमित भई क्रमिक बल प्रयोग (चेतावनी → अश्रुग्यास/तितरबितर → मुख्य उक्साहटकर्ता पक्राउ) मा आधारित हुनुपर्दछ ।',
          ],
        },
        {
          heading: '२. बहु–आयामिक शान्ति तथा तनाव न्यूनीकरण कार्ययोजना',
          points: [
            'तत्काल तथ्य प्रमाणीकरण र अफवाह खण्डन: धार्मिक स्थल सुरक्षित रहेको प्रमाणित भिडियो/विज्ञप्ति समुदायका अगुवासहित तत्काल प्रसारण गर्ने र झुटो अफवाह फैलाउनेमाथि साइबर कानुनबमोजिम कारबाही गर्ने ।',
            'सर्वपक्षीय सद्भाव बैठक र लक्षित कर्फ्यु: मेयर, विभिन्न धर्मगुरु, उद्योग वाणिज्य सङ्घ र नागरिक समाजसहितको शान्ति समिति बैठक राखी अति–संवेदनशील क्षेत्रमा मात्र १२ घण्टे कर्फ्यु (एम्बुलेन्स/औषधि पाससहित) लगाई स्थिति सामान्य हुँदै खुकुलो बनाउने ।',
          ],
        },
      ],
      conclusion:
        'तथ्यपरक द्रुत सञ्चार, अन्तर–सामुदायिक संवाद र निष्पक्ष समानुपातिक सुरक्षा परिचालनले जनधन र सामाजिक सद्भाव दुवै जोगाउँछ ।',
    },
    rubric: [
      {
        en: 'Invoked Local Administration Act 2028 (Secs. 6/6A) and graduated proportionality rejecting partisan pressure.',
        ne: 'स्थानीय प्रशासन ऐन २०२८ (दफा ६/६क), क्रमिक बल प्रयोग र दलीय दबाब अस्वीकार गरिएको ।',
      },
      {
        en: 'Combined rapid verified counter-rumor comms, interfaith peace dialogue, and targeted time-bound curfew.',
        ne: 'तत्काल तथ्य खण्डन, सर्वपक्षीय सद्भाव संवाद र लक्षित/समयबद्ध कर्फ्यु कार्ययोजना प्रस्तुत गरिएको ।',
      },
    ],
  },
];
