import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const ECON_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const PLAN16_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';

export const PAPER_3_BATCH_A_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3001',
    subject: 'Macroeconomic Structure & Growth',
    marks: 10,
    sourceTitle: 'Economic Survey FY 2082/83 & 16th Periodic Plan',
    sourcePath: ECON_PDF,
    en: {
      title: 'Structural Shift in Nepal’s GDP: Premature Deindustrialization & Low-Productivity Services',
      question:
        'Nepal’s GDP composition has shifted rapidly from agriculture (~24%) straight toward services (~62%) while manufacturing stagnates near ~5%–6%. Analyze the economic risks of "premature deindustrialization" and outline a policy mix to raise productive industrial output.',
      introduction:
        'Unlike East Asian economies that grew rich through export manufacturing before expanding high-value services, Nepal bypassed industrialization into remittance-fed retail trade.',
      sections: [
        [
          '1. Causes & Risks of Premature Deindustrialization',
          'High domestic logistics costs, costly unreliable industrial power distribution, labor militancy/skill mismatches, and real-exchange appreciation flooded domestic shelves with imports—leaving services dominated by low-wage wholesale trade, transport, and informal retail rather than scalable tech or engineering.',
        ],
        [
          '2. Industrial Policy Mix Under the 16th Plan',
          'Lower factor costs via dedicated industrial hydropower feeders at competitive tariffs, operationalize dry ports and border rail links, shift bank credit toward agro-processing, cement, pharma, and IT hardware assembly, and match TVET curricula to factory demand.',
        ],
      ],
      conclusion:
        'Rebuilding competitive domestic manufacturing alongside high-value IT services is essential for sustainable non-remittance job growth.',
    },
    ne: {
      title: 'कुल गार्हस्थ्य उत्पादन (GDP) को संरचनात्मक रूपान्तरण र समयपूर्व गैर–औद्योगिकीकरणको जोखिम',
      question:
        'नेपालको अर्थतन्त्र कृषि (~२४%) बाट उत्पादनमूलक उद्योग (~५–६%) बलियो नबन्दै सिधै सेवा क्षेत्र (~६२%) तर्फ ढल्कनु ("समयपूर्व गैर–औद्योगिकीकरण") का जोखिम विश्लेषण गर्दै उत्पादनशील उद्योग विस्तारको नीतिगत उपाय लेख्नुहोस् ।',
      introduction:
        'पूर्वी एसियाली मुलुकजस्तो बलियो औद्योगिक आधार निर्माण नगरी रेमिट्यान्स–आधारित खुद्रा व्यापारमुखी सेवा क्षेत्रमा अर्थतन्त्र सीमित हुँदा दिगो रोजगारी सिर्जना हुन सकेको छैन ।',
      sections: [
        [
          '१. समयपूर्व गैर–औद्योगिकीकरणका कारण र असर',
          'महँगो ढुवानी लागत, गुणस्तरीय औद्योगिक विद्युत् आपूर्ति अभाव, श्रम उत्पादकत्व कमी र खुला आयात प्रतिस्पर्धाले उत्पादनमूलक उद्योग खुम्चिएर अर्थतन्त्र आयात व्यापारमा निर्भर भएको छ ।',
        ],
        [
          '२. सोह्रौँ योजनाअनुरूप औद्योगिक पुनर्जागरणका उपाय',
          'उद्योगलाई सस्तो र अविच्छिन्न डेडिकेटेड विद्युत् फिडर, सुक्खा बन्दरगाह–रेल आबद्धता, कृषि–प्रशोधन, सिमेन्ट र औषधि उद्योगमा सहुलियतपूर्ण कर्जा तथा उद्योग–अनुकूल TVET सीप विकास लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उत्पादन लागत घटाई स्वदेशी औद्योगिक आधार र उच्च–मूल्य सेवा सँगै बढाए मात्र अर्थतन्त्र दिगो बन्छ ।',
    },
    rubric: [
      ['Diagnosed Nepal’s ~24% agri / ~5–6% manufacturing / ~62% import-retail service imbalance.', 'कृषि/उद्योग संकुचन र आयात–आधारित सेवा क्षेत्रको संरचनात्मक जोखिम विश्लेषण गरिएको ।'],
      ['Recommended industrial power pricing, border logistics, and value-added agro/IT manufacturing.', 'औद्योगिक विद्युत् दर, ढुवानी र मूल्य–अभिवृद्धि उद्योग नीति सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3002',
    subject: 'Monetary Policy & Central Banking',
    marks: 10,
    sourceTitle: 'Nepal Rastra Bank Act 2058 & Monetary Policy Framework',
    sourcePath: ECON_PDF,
    en: {
      title: 'Nepal Rastra Bank’s Interest Rate Corridor (IRC) & Monetary Policy Transmission Lags',
      question:
        'Explain how Nepal Rastra Bank uses the Interest Rate Corridor (Policy Rate, Bank Rate ceiling, and Standing Deposit Facility floor) to anchor inflation and liquidity—and evaluate why commercial bank lending rates adjust sluggishly.',
      introduction:
        'Effective monetary policy relies on central-bank policy signals transmitting rapidly through interbank markets to household and enterprise borrowing rates.',
      sections: [
        [
          '1. Mechanics of NRB’s Interest Rate Corridor (IRC)',
          'NRB bounds overnight interbank rates between the Standing Deposit Facility (SDF floor) and Bank Rate/SLF (ceiling) around the benchmark Policy Rate, supplemented by CRR, SLR, and Open Market Operations (Repo/Reverse Repo) to absorb excess liquidity or inject reserves.',
        ],
        [
          '2. Friction in Monetary Transmission Across Banks',
          'Sticky fixed-deposit maturities (~1–2 years), legacy Credit-to-Deposit (CD) ratio squeezes, base-rate rigidities, and large informal cash/remittance channels blunt transmission speed—requiring more responsive floating deposit benchmarks, active secondary bond markets, and streamlined CD-ratio liquidity smoothing.',
        ],
      ],
      conclusion:
        'Deepening interbank and secondary treasury markets accelerates how NRB’s Interest Rate Corridor shapes real-economy credit.',
    },
    ne: {
      title: 'नेपाल राष्ट्र बैङ्कको ब्याजदर करिडोर (IRC) र मौद्रिक नीति प्रसारणको विलम्बता',
      question:
        'नेपाल राष्ट्र बैङ्कले ब्याजदर करिडोर (नीतिगत दर, बैङ्क दर र निक्षेप सङ्कलन दर) मार्फत तरलता र मूल्यवृद्धि कसरी नियन्त्रण गर्दछ ? वाणिज्य बैङ्कको कर्जा ब्याजदर छिटो समायोजन नहुनुका कारण र सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'केन्द्रीय बैङ्कको नीतिगत दर परिवर्तनको असर अन्तरबैङ्क हुँदै वास्तविक कर्जा र निक्षेप ब्याजदरमा छिटो पुग्नु मौद्रिक नीति सफलताको मुख्य कडी हो ।',
      sections: [
        [
          '१. ब्याजदर करिडोर (IRC) को कार्यप्रणाली',
          'तल्लो सीमा (स्थायी निक्षेप सुविधा–SDF) र माथिल्लो सीमा (बैङ्क दर) बीच नीतिगत दर राखी CRR, SLR र खुला बजार कारोबार (रिपो/रिभर्स रिपो) बाट अन्तरबैङ्क दर स्थिर राखिन्छ ।',
        ],
        [
          '२. मौद्रिक प्रसारणमा अवरोध र सुधारका उपाय',
          'दीर्घकालीन स्थिर मुद्दती निक्षेप, CD अनुपातको चाप, आधार दर (Base Rate) को कडाइ र अनौपचारिक नगद कारोबारले प्रसारण ढिलो बनाउँछ; चल ब्याजदर निक्षेप र सक्रिय दोस्रो ऋणपत्र बजार विकास गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सक्रिय अन्तरबैङ्क र दोस्रो सरकारी ऋणपत्र बजार विस्तारले ब्याजदर करिडोरको प्रभावकारिता तीव्र बनाउँछ ।',
    },
    rubric: [
      ['Explained Policy Rate, SDF floor, Bank Rate ceiling, CRR/SLR, and OMO mechanics.', 'नीतिगत दर, SDF, बैङ्क दर र खुला बजार कारोबार सही व्याख्या गरिएको ।'],
      ['Diagnosed fixed-deposit maturity lag/CD rigidity and proposed secondary bond markets.', 'मुद्दती निक्षेप ढिलाइ पहिचान गरी दोस्रो ऋणपत्र बजार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3003',
    subject: 'Exchange Rate & External Sector',
    marks: 10,
    sourceTitle: 'Economic Survey & NRB External Sector Stability Analysis',
    sourcePath: ECON_PDF,
    en: {
      title: 'Evaluating the NPR–INR Exchange Rate Peg (1.60:1) Amid Shifting Trade & Inflation',
      question:
        'Nepal has maintained the NPR 1.60 = INR 1.00 fixed peg since 1993. Critically evaluate the macroeconomic benefits (price stability, investor certainty) and growing structural costs (lost export competitiveness, imported inflation) of retaining this peg unchanged.',
      introduction:
        'Over 63% of Nepal’s merchandise trade flows with India, making the exchange-rate regime Nepal’s single most consequential nominal anchor.',
      sections: [
        [
          '1. Macro Anchor Benefits of the 1.60 Peg',
          'Eliminates bilateral currency risk along an open border, anchors inflation expectations when domestic fiscal deficits spike, and lowers transaction costs for Indian tourists, remittances, and power-trade settlements.',
        ],
        [
          '2. Structural Costs & Policy Preparedness Alternatives',
          'Because Nepal experiences chronic higher domestic inflation and slower productivity growth than India, a rigid peg steadily appreciates Nepal’s *Real Effective Exchange Rate (REER)*—making Indian farm produce and factory goods artificially cheaper inside Nepal while penalizing Nepali exporters. Any future shift toward a wider band or basket peg requires boosting export productivity, deep forex buffers, and productivity-led fiscal discipline first to avoid destructive devaluation panic.',
        ],
      ],
      conclusion:
        'Maintaining peg credibility today demands narrowing Nepal–India productivity and inflation gaps rather than abrupt destabilizing currency shocks.',
    },
    ne: {
      title: 'भारुसँगको स्थिर विनिमय दर (१.६०:१) को समीक्षा: स्थिरता बनाम निर्यात प्रतिस्पर्धात्मकता',
      question:
        'सन् १९९३ देखि कायम नेरु १.६० = भारु १.०० को स्थिर विनिमय प्रणालीले मूल्य स्थिरतामा पुर्‍याएको योगदान र वास्तविक विनिमय दर अधिमूल्यनबाट निर्यात उद्योगमा परेको नकारात्मक असर सन्तुलित रूपमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'नेपालको ६३% भन्दा बढी वैदेशिक व्यापार भारतसँग हुने हुँदा भारुसँगको स्थिर विनिमय दर नेपालको समष्टिगत आर्थिक नीतिको प्रमुख आधार स्तम्भ हो ।',
      sections: [
        [
          '१. स्थिर विनिमय दरका प्रमुख लाभ',
          'खुला सिमानाको व्यापारमा विनिमय जोखिम शून्य राख्नु, अनियन्त्रित मुद्रास्फीति रोक्ने नोमिनल एङ्कर बन्नु र द्विपक्षीय लगानी–पर्यटन–विद्युत् कारोबार सहज बनाउनु ।',
        ],
        [
          '२. बढ्दो लागत र भविष्यको तयारी',
          'भारतको तुलनामा नेपालको उच्च मुद्रास्फीति र कम उत्पादकत्वले वास्तविक विनिमय दर (REER) महँगो भई नेपाली वस्तुले प्रतिस्पर्धा गुमाउँदै गएका छन्; हठात् अवमूल्यन गर्नुको साटो पहिले उत्पादकत्व वृद्धि र निर्यात आधार बलियो बनाएर मात्र लचिलो ब्यान्डबारे सोच्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'अहिले स्थिर विनिमयको विश्वसनीयता जोगाउँदै भारतसँगको मुद्रास्फीति र उत्पादकत्व अन्तर घटाउनु नै सुरक्षित आर्थिक नीति हो ।',
    },
    rubric: [
      ['Weighed inflation-anchor/trade benefits against REER overvaluation hurting domestic production.', 'मूल्य स्थिरता लाभ र REER अधिमूल्यनको निर्यात–उत्पादन हानि तौलिएको ।'],
      ['Cautioned against abrupt devaluation without prior productivity and fiscal buffers.', 'उत्पादकत्व र विदेशी मुद्रा सञ्चिति बिनै हठात् परिवर्तन नगर्न सचेत गरिएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3004',
    subject: 'External Balance & Reserves',
    marks: 5,
    sourceTitle: 'Economic Survey FY 2082/83 & NRB Macro Reports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Balance of Payments (BoP) Fragility & Managing Foreign Exchange Reserve Adequacy',
      question:
        'Explain why Nepal’s Balance of Payments periodically flips between surplus and crisis despite stable remittances, and assess how NRB manages import-cover reserve adequacy without choking productive capital goods.',
      introduction:
        'Relying on remittance inflows to offset a massive merchandise trade deficit leaves Nepal’s BoP perpetually sensitive to import booms and external shocks.',
      sections: [
        [
          '1. Structural Drivers of BoP Swings',
          'When domestic bank credit booms fuel luxury vehicles, gold, and fuel imports faster than remittance growth, the Current Account flips sharply negative; simultaneously, tourism/student outflows and foreign debt servicing drain reserves.',
        ],
        [
          '2. Targeted Reserve Management Beyond Blunt Import Bans',
          'Maintain >= 7 months of prospective goods-and-services import cover; rather than erratic blanket import bans that breed smuggling and slash customs revenue, deploy counter-cyclical higher cash-margin requirements on non-essential consumer imports while protecting hydropower, factory machinery, and export-earning tourism/power/IT.',
        ],
      ],
      conclusion:
        'Sustainable BoP stability comes from expanding electricity, IT, and tourism foreign-exchange earnings—not panic import freezes.',
    },
    ne: {
      title: 'शोधनान्तर स्थिति (BoP) को अस्थिरता र विदेशी विनिमय सञ्चिति व्यवस्थापन',
      question:
        'रेमिट्यान्स भित्रिँदा पनि नेपालको शोधनान्तर स्थिति समय–समयमा दबाबमा पर्नुका कारण व्याख्या गर्दै उत्पादनशील मेसिनरी आयात नरोकी विदेशी मुद्रा सञ्चिति पर्याप्त राख्ने नीतिगत उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'विशाल व्यापार घाटालाई केवल विप्रेषणले धान्ने संरचनाका कारण उपभोगमुखी कर्जा बढ्नासाथ बाह्य क्षेत्र सन्तुलन डगमगाउने गर्दछ ।',
      sections: [
        [
          '१. शोधनान्तर उतारचढावका कारण',
          'विलासिताका सामान, सवारी र पेट्रोलियम आयात तीव्र हुँदा चालु खाता घाटा चुलिनु, वैदेशिक अध्ययन–भ्रमण खर्च बढ्नु र वैदेशिक ऋण सावाँ–ब्याज भुक्तानी थपिनु ।',
        ],
        [
          '२. परिपक्व सञ्चिति व्यवस्थापन (प्रतिबन्धभन्दा सूक्ष्म नियमन)',
          'कम्तीमा ७ महिनाको वस्तु तथा सेवा आयात धान्न पर्याप्त सञ्चिति राख्दै आकस्मिक आयात प्रतिबन्धको सट्टा विलासी वस्तुको एलसी (LC) मा नगद मार्जिन कडाइ गर्ने तथा विद्युत्, आईटी र पर्यटन निर्यात बढाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'आकस्मिक प्रतिबन्धभन्दा विद्युत्–आईटी–पर्यटन आम्दानी विस्तार र लक्षित एलसी मार्जिनले बाह्य क्षेत्र दिगो राख्दछ ।',
    },
    rubric: [
      ['Connected consumer-credit import booms and capital/education outflows to BoP stress.', 'उपभोग्य आयात वृद्धि र शिक्षा–सेवा बहिर्गमनसँग BoP दबाब जोडिएको ।'],
      ['Advocated >=7 months cover, LC cash margins over blunt bans, and export diversification.', '७+ महिना सञ्चिति, नगद मार्जिन र निर्यात विविधीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3005',
    subject: 'Fiscal Policy & Taxation Reform',
    marks: 10,
    sourceTitle: 'Revenue Advisory Committee & MoF Budget Structure',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Reforming Nepal’s Tax-to-GDP Mix: Reducing Import-Duty Dependence via Direct Taxation',
      question:
        'Nepal raises ~45%–50% of its tax revenue at customs points (customs duty, import VAT, excise), making public finances vulnerable whenever imports dip. Analyze how Nepal can transition toward a fairer, resilient direct income, property, and domestic production tax base.',
      introduction:
        'High tax-to-GDP (~18%–21%) hides a regressive distortion: heavy reliance on border import taxes inflates consumer prices while vast domestic wealth escapes taxation.',
      sections: [
        [
          '1. Vulnerability & Regressivity of Border-Centric Taxation',
          'Whenever NRB tightens import credit to protect forex reserves, federal revenue plunges immediately, squeezing development spending; meanwhile, customs-heavy indirect taxes fall disproportionately on low-income households relative to capital gains and urban land rents.',
        ],
        [
          '2. Expanding Direct Progressive Domestic Tax Bases',
          'Digitize PAN–Land–Bank linkage to enforce progressive urban land/capital-gains and inheritance/wealth taxation without driving capital underground; close indiscriminate corporate tax holidays via sunset rules; rationalize excise/VAT compliance across domestic wholesalers and high-margin service professionals.',
        ],
      ],
      conclusion:
        'Broadening progressive direct income and urban property taxes insulates budgets from import shocks while reducing inequality.',
    },
    ne: {
      title: 'नेपालको कर संरचना सुधार: आयात–निर्भर भन्सार राजस्वबाट प्रत्यक्ष आय–सम्पत्ति करतर्फ रूपान्तरण',
      question:
        'नेपालको कुल राजस्वको करिब ४५–५०% आयात विन्दुमै निर्भर हुँदा आयात घट्नासाथ सरकारी वित्त सङ्कटमा पर्दछ । प्रत्यक्ष आय, पुँजीगत लाभ र आन्तरिक उत्पादनमा आधारित दिगो कर प्रणालीतर्फ जाने सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'आयातमुखी अप्रत्यक्ष कर प्रणालीले एकातिर गरिब उपभोक्तामाथि करको बोझ थुपारेको छ भने अर्कोतिर बाह्य नियन्त्रण हुनासाथ बजेट स्रोत सुक्ने जोखिम निम्त्याएको छ ।',
      sections: [
        [
          '१. भन्सार–केन्द्रित कर प्रणालीको जोखिम',
          'विदेशी मुद्रा जोगाउन आयात कडाइ गर्नासाथ राजस्व लक्ष्य नपुग्ने समस्या दोहोरिन्छ भने उच्च घरजग्गा लाभ र अनौपचारिक सम्पत्ति करको दायराबाहिरै छन् ।',
        ],
        [
          '२. आन्तरिक प्रत्यक्ष कर आधार विस्तारका उपाय',
          'PAN, मालपोत र बैङ्क प्रणाली जोडी सहरी घरजग्गा–पुँजीगत लाभ र उच्च आय कर कडाइ गर्ने, समय–सीमाहीन औद्योगिक कर छुट पुनरावलोकन गर्ने तथा स्वदेशी उत्पादन र उच्च–आय सेवा पेशालाई कर दायरामा ल्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रगतिशील प्रत्यक्ष आय र सम्पत्ति कर विस्तारले राजस्वलाई आयातको उतारचढावबाट मुक्त र समतामूलक बनाउँछ ।',
    },
    rubric: [
      ['Exposed import-tax fiscal vulnerability and regressive burden on low-income consumers.', 'आयात–निर्भर राजस्व जोखिम र अप्रत्यक्ष करको असमान भार विश्लेषण गरिएको ।'],
      ['Proposed PAN-land-bank linkage, sunsetting exemptions, and domestic service/wealth taxes.', 'PAN–मालपोत–बैङ्क आबद्धता, कर छुट कटौती र प्रत्यक्ष कर विस्तार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3006',
    subject: 'Tax Administration & Digital Compliance',
    marks: 5,
    sourceTitle: 'Value Added Tax Act 2052 & Inland Revenue Department (IRD)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Curbing VAT Evasion, Non-Filers & Fake Invoices via Central E-Billing',
      question:
        'Despite a broad 13% VAT rate, widespread cash transactions without bills, high non-filer rates, and fake VAT invoice rings erode IRD revenue. Explain how Central Billing Monitoring System (CBMS) and consumer incentives fix VAT compliance.',
      introduction:
        'VAT works cleanly only when the buyer demands a verifiable electronic invoice creating an unbroken B2B and B2C audit trail.',
      sections: [
        [
          '1. Channels of Domestic VAT Leakage',
          'Retailers issue informal hand-written *Kachha* bills, shell firms trade fake VAT invoices solely to claim illegitimate input tax credits (*Input Credit Fraud*), and ~30%+ registered taxpayers submit nil/non-filer returns.',
        ],
        [
          '2. CBMS Enforcement & Digital Buyer Incentives',
          'Mandate real-time API integration with IRD’s Central Billing Monitoring System (CBMS) across supermarkets, hospitals, hotels, and wholesalers; offer instant 10% VAT cashback on QR/card payments directly to consumers’ wallets alongside automated input-credit cross-matching flagging shell invoices instantly.',
        ],
      ],
      conclusion:
        'Universal CBMS real-time invoicing and consumer QR VAT cashback convert every shopper into a silent tax auditor.',
    },
    ne: {
      title: 'मूल्य अभिवृद्धि कर (VAT) चुहावट नियन्त्रण, नक्कली बिल र केन्द्रीय ई–बिलिङ (CBMS)',
      question:
        '१३% VAT दर भए पनि कच्चा बिल प्रयोग, विवरण नबुझाउने (Non-Filer) र नक्कली VAT बिल प्रकरणले राजस्व गुमिरहेको छ । केन्द्रीय बिलिङ अनुगमन प्रणाली (CBMS) र उपभोक्ता प्रोत्साहनले कर अनुपालना कसरी सुधार्दछन्, स्पष्ट पार्नुहोस् ।',
      introduction:
        'अन्तिम उपभोक्ताले वास्तविक बिल लिने बानी र खरिद–बिक्रीको डिजिटल मिलान नहुँदासम्म VAT प्रणालीको मूल्य शृङ्खला पूर्ण हुँदैन ।',
      sections: [
        [
          '१. VAT चुहावटका प्रमुख छिद्रहरू',
          'खुद्रा व्यापारमा कच्चा बिल, नक्कली बिल बेचेर इनपुट ट्याक्स क्रेडिट दाबी गर्ने गिरोह र दर्ता भएका करिब ३०%+ करदाता नन–फाइलर वा शून्य विवरणमा बस्ने प्रवृत्ति ।',
        ],
        [
          '२. CBMS र डिजिटल उपभोक्ता प्रोत्साहन उपाय',
          'ठुला पसल, होटल, अस्पताल र थोक बिक्रेतामा आन्तरिक राजस्व विभागको CBMS सँग वास्तविक–समय बिलिङ जोड्ने, QR भुक्तानीमा उपभोक्तालाई १०% VAT फिर्ता (Cashback) दिने तथा स्वचालित खरिद–बिक्री मिलान कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वास्तविक–समय CBMS बिलिङ र डिजिटल भुक्तानीमा VAT फिर्ता प्रोत्साहनले नक्कली बिल र कर छली एकसाथ निस्तेज पार्दछन् ।',
    },
    rubric: [
      ['Identified Kachha bills, fake input-credit rings, and high non-filer rates.', 'कच्चा बिल, नक्कली इनपुट क्रेडिट र नन–फाइलर समस्या पहिचान गरिएको ।'],
      ['Recommended mandatory CBMS integration, automated B2B cross-matching, and QR VAT cashback.', 'CBMS अनिवार्य एकीकरण, स्वचालित मिलान र QR VAT क्यासब्याक सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3007',
    subject: 'Digital Economy & Modern Taxation',
    marks: 5,
    sourceTitle: 'Finance Act (Digital Service Tax) & IRD Guidelines',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Taxing the Digital Economy: Cross-Border Big Tech Platforms & Freelancer Compliance',
      question:
        'Nepal introduced a 2% Digital Service Tax (DST) and 13% VAT on foreign tech platforms (advertising, cloud, streaming) alongside a 5% final withholding on IT freelance remittances. Assess enforcement gaps and global OECD Pillar-One alignment.',
      introduction:
        'Modern economic value flows increasingly through borderless software, ads, and remote gigs—requiring smart tax rules that collect fair revenue without stifling Nepal’s IT export boom.',
      sections: [
        [
          '1. Compliance Challenges in Digital Taxation',
          'Foreign platforms lacking physical Permanent Establishments (PE) resist registration, domestic advertisers pay via informal offshore cards bypassing DST/VAT, while young remote software freelancers face inconsistent commercial bank withholding classifications.',
        ],
        [
          '2. Balanced Enforcement & Simplified Freelancer Regime',
          'Simplify remote registration portals for global tech giants backed by NRB payment-gateway reverse-charge withholding on un-registered B2B ad/cloud payments, preserve the competitive low 5% final tax rate on bona fide IT-export inflows to encourage formal banking, and monitor OECD Two-Pillar profit-allocation standards.',
        ],
      ],
      conclusion:
        'Combining payment-gateway enforcement on foreign digital giants with simple low-rate formalization for domestic IT freelancers maximizes long-term revenue.',
    },
    ne: {
      title: 'डिजिटल अर्थतन्त्रको कराधान: विदेशी टेक प्लेटफर्म (DST) र फ्रीलान्सर कर सहजीकरण',
      question:
        'नेपालले विदेशी डिजिटल सेवा प्रदायकमा २% डिजिटल सेवा कर (DST) र १३% VAT तथा आईटी फ्रीलान्सरको विदेशी आयमा ५% अन्तिम कर व्यवस्था गरे पनि कार्यान्वयनमा देखिने चुनौती र सन्तुलित सुधार विश्लेषण गर्नुहोस् ।',
      introduction:
        'भौतिक कार्यालयबिना नै नेपालबाट अर्बौँको डिजिटल विज्ञापन र सफ्टवेयर सेवा बेच्ने विदेशी प्लेटफर्म र स्वदेशी आईटी निर्यातकर्ताबीच फरक कर रणनीति आवश्यक छ ।',
      sections: [
        [
          '१. डिजिटल कर कार्यान्वयनका चुनौती',
          'स्थायी संस्थापन (PE) नभएका विदेशी प्लेटफर्म दर्तामा उदासीन रहनु, अनौपचारिक विदेशी कार्ड भुक्तानीबाट कर छली हुनु तथा युवा फ्रीलान्सरको बैङ्क रेमिट्यान्समा कर कट्टी प्रक्रियामा अन्योल देखिनु ।',
        ],
        [
          '२. व्यावहारिक सङ्कलन र निर्यात प्रोत्साहन नीति',
          'दर्ता नभएका विदेशी विज्ञापन/क्लाउड भुक्तानीमा बैङ्क/भुक्तानी गेटवेमै रिभर्स–चार्ज कट्टी गर्ने, स्वदेशी आईटी निर्यातकर्ता र फ्रीलान्सरका लागि सरल र स्थिर ५% सहुलियत कर निरन्तर राखी बैङ्किङ च्यानल प्रोत्साहन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'विदेशी प्लेटफर्ममा भुक्तानी–विन्दु नियमन र स्वदेशी आईटी फ्रीलान्सरलाई सरल सहुलियत कर नीतिले डिजिटल राजस्व बढाउँछ ।',
    },
    rubric: [
      ['Distinguished DST/VAT on foreign platforms from 5% IT freelance remittance compliance.', 'विदेशी प्लेटफर्म DST/VAT र स्वदेशी आईटी फ्रीलान्सर कर नीति छुट्याइएको ।'],
      ['Suggested payment-gateway reverse-charge enforcement alongside stable export-friendly rates.', 'भुक्तानी गेटवे रिभर्स–चार्ज र निर्यात–मैत्री स्थिर कर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3008',
    subject: 'Subnational Public Finance',
    marks: 5,
    sourceTitle: 'LGOA 2074 & NNRFC Fiscal Capacity Reports',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Boosting Municipal Own-Source Revenue (OSR): Overreliance on Federal Grants',
      question:
        'Over 80% of most municipalities’ budgets still come from Federal/Provincial grants while lucrative Schedule 8 property, rental, and business taxes sit uncollected. Why do local mayors avoid taxing property, and how can fiscal autonomy improve?',
      introduction:
        'Without meaningful own-source taxation linking local taxes to local public services, municipal fiscal accountability remains weak.',
      sections: [
        [
          '1. Political & Technical Barriers to Local Tax Collection',
          'Mayors fear voter backlash from taxing residential property and rental flats (*Bahal Kar*), outdated cadastral valuation rolls underprice urban land drastically, and municipalities lack automated GIS-linked billing portals.',
        ],
        [
          '2. Incentives & GIS Tax Modernization',
          'Roll out integrated GIS parcel-based property tax registries inside SuTRA, link NNRFC equalization performance grants directly to *OSR growth over fiscal potential*, enforce strict rental-tax linkage with bank loan/ward utility clearances, and offer taxpayer-friendly digital QR e-billing.',
        ],
      ],
      conclusion:
        'GIS property valuation and NNRFC OSR-effort rewards help municipalities move from central grant dependency toward fiscal self-reliance.',
    },
    ne: {
      title: 'स्थानीय तहको आन्तरिक राजस्व (OSR) अभिवृद्धि: सङ्घीय अनुदान निर्भरता घटाउने उपाय',
      question:
        'अधिकांश पालिकाको बजेट ८०% भन्दा बढी सङ्घ/प्रदेशको अनुदानमा निर्भर रहँदा संविधानको अनुसूची ८ का घरजग्गा, बहाल र व्यवसाय कर नउठ्नुका राजनीतिक–प्राविधिक कारण र सुधार सुझउनुहोस् ।',
      introduction:
        'स्थानीय कर र स्थानीय सेवाबीच प्रत्यक्ष सम्बन्ध नबन्दासम्म पालिकाहरूको वित्तीय स्वायत्तता र नागरिक जवाफदेहिता बलियो हुँदैन ।',
      sections: [
        [
          '१. स्थानीय कर सङ्कलन न्यून हुनाका कारण',
          'मतदाता रिसाउने डरले मेयर–अध्यक्षले सम्पत्ति र घरबहाल कर नउठाउनु, पुरानो जग्गा मूल्याङ्कन अद्यावधिक नहुनु र डिजिटल बिलिङ प्रणाली अभाव रहनु ।',
        ],
        [
          '२. GIS कर रजिस्ट्री र अनुदान प्रोत्साहन सुधार',
          'SuTRA सँग जोडिएको GIS जग्गा–घर नक्साङ्कन लागू गर्ने, NNRFC को समानीकरण कार्यसम्पादन अनुदानमा आन्तरिक राजस्व वृद्धिको भार बढाउने तथा बैङ्क–वडा सिफारिसमा बहाल कर चुक्ता र सहज QR भुक्तानी जोड्ने ।',
        ],
      ],
      conclusion:
        'GIS आधारित सम्पत्ति मूल्याङ्कन र कार्यसम्पादन अनुदान प्रोत्साहनले पालिकाको आन्तरिक कर आधार सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Identified political reluctance on property/rental tax and outdated valuation rolls.', 'मतदाता डर, बहाल कर र पुरानो मूल्याङ्कन कारण पहिचान गरिएको ।'],
      ['Recommended GIS parcel mapping in SuTRA and NNRFC OSR-effort performance grant weights.', 'SuTRA मा GIS कर नक्साङ्कन र NNRFC प्रोत्साहन अङ्क सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3009',
    subject: 'Customs & Trade Facilitation',
    marks: 5,
    sourceTitle: 'Customs Act 2064 & Nepal National Single Window (NNSW)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Customs Valuation Reform, Under-Invoicing & Curbing Open-Border Smuggling',
      question:
        'Reference valuation books at Nepalese customs points frequently spark disputes—encouraging under-invoicing, informal *Hundi* settlement of price gaps, and porous-border smuggling. Explain how GATT transaction valuation and digital risk engines modernize customs.',
      introduction:
        'Arbitrary customs reference pricing distorts honest trade into smuggling while hurting Nepal’s WTO compliance.',
      sections: [
        [
          '1. Distortion From Reference Pricing & Porous Borders',
          'Because importers under-invoice goods to evade high customs/excise duties—settling the hidden balance via illegal *Hundi*—officers impose arbitrary reference prices, which incentivizes informal open-border headload/motorbike smuggling (*Tasakari*).',
        ],
        [
          '2. Digital Risk-Based GATT Transaction Valuation',
          'Fully operationalize Nepal National Single Window (NNSW) linking customs ASYCUDA World directly with NRB LC/TT payment trails and Indian ICEGATE pre-arrival data, rely on *Risk-Based Post-Clearance Audits* rather than slowing green-channel legitimate cargo, and rationalize excessive tariff gaps on high-smuggle consumer items.',
        ],
      ],
      conclusion:
        'Connecting NNSW-ASYCUDA with banking/Indian customs data and rationalizing extreme tariffs curbs smuggling while speeding genuine trade.',
    },
    ne: {
      title: 'भन्सार मूल्याङ्कन सुधार, न्यून–बिजकीकरण र खुला सिमाना तस्करी नियन्त्रण',
      question:
        'नेपाली भन्सारमा सन्दर्भ मूल्यसूची विवाद, न्यून–बिजकीकरण (Under-Invoicing), हुण्डी भुक्तानी र खुला सिमानाबाट हुने तस्करीबीचको सम्बन्ध स्पष्ट पार्दै डिजिटल जोखिम व्यवस्थापन र NNSW सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'उच्च भन्सार दर र तजबिजी मूल्याङ्कन विवादले वैध व्यापारलाई महँगो बनाई अनौपचारिक हुण्डी र तस्करीलाई प्रोत्साहन गर्दछ ।',
      sections: [
        [
          '१. न्यून–बिजकीकरण र तस्करीको दुश्चक्र',
          'भन्सार छल्न कम मूल्यको बिल बनाउने र बाँकी रकम हुण्डीबाट तिर्ने प्रवृत्ति, अनि भन्सारको सन्दर्भ मूल्य र उच्च दरका कारण खुला नाकाबाट अवैध तस्करी बढ्दछ ।',
        ],
        [
          '२. WTO कारोबार मूल्य र डिजिटल जोखिम इञ्जिन सुधार',
          'नेपाल राष्ट्रिय एकद्वार प्रणाली (NNSW) र ASYCUDA World लाई राष्ट्र बैङ्कको LC/TT र भारतीय भन्सार डेटासँग जोड्ने, हरियो च्यानलमा छिटो जाँचपास गरी पछि जोखिम–आधारित Post-Clearance Audit गर्ने तथा अत्यधिक तस्करी हुने वस्तुको दर तर्कसङ्गत बनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'NNSW–बैङ्किङ–अन्तरदेशीय भन्सार डेटा आबद्धता र जोखिम–आधारित जाँचले वैध व्यापार सहज बनाई तस्करी घटाउँछ ।',
    },
    rubric: [
      ['Linked under-invoicing, Hundi balance settlement, reference-price disputes, and smuggling.', 'न्यून–बिजकीकरण, हुण्डी र सन्दर्भ मूल्य विवादको दुश्चक्र व्याख्या गरिएको ।'],
      ['Proposed NNSW-ASYCUDA-NRB linkage, Post-Clearance Audits, and tariff rationalization.', 'NNSW डेटा आबद्धता, जाँचपासपछिको अडिट र दर मिलान सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3010',
    subject: 'Fiscal Policy & Macro Stabilization',
    marks: 5,
    sourceTitle: 'Economic Survey & Macroeconomic Stabilization Principles',
    sourcePath: ECON_PDF,
    en: {
      title: 'Counter-Cyclical Fiscal Policy vs Pro-Cyclical Spending in Nepal’s Business Cycles',
      question:
        'When private investment slows and recessionary sluggishness hits Nepal’s economy, revenue shortfalls often force MoF to slash capital budgets mid-year—worsening the downturn ("pro-cyclical austerity"). How can Nepal practice counter-cyclical fiscal stabilization?',
      introduction:
        'Sound fiscal policy saves revenue cushions during boom years so government capital spending can stimulate demand during economic slowdowns.',
      sections: [
        [
          '1. Nepal’s Pro-Cyclical Fiscal Trap',
          'Because rigid recurrent payrolls, pensions, and debt servicing consume ~65%+ of budgets, mid-year revenue dips trigger blunt freezes on productive capital projects—accelerating contraction across cement, steel, and construction jobs.',
        ],
        [
          '2. Building Counter-Cyclical Fiscal Buffers',
          'Set structural medium-term revenue-stabilization rules parking windfall boom-year surpluses rather than launching unfunded permanent allowances, maintain a shelf of shovel-ready multi-year infrastructure tenders ready for fast release in downturns, and prioritize high-multiplier capital outlays over low-impact recurrent handouts.',
        ],
      ],
      conclusion:
        'Restraining boom-time recurrent bloat creates fiscal space to sustain high-multiplier capital spending during slowdowns.',
    },
    ne: {
      title: 'प्रति–चक्रीय (Counter-Cyclical) वित्त नीति बनाम मन्दीमा खर्च कटौतीको पासो',
      question:
        'अर्थतन्त्र सुस्त भई राजस्व घट्दा सरकारले पुँजीगत खर्च कटौती गर्दा मन्दी झन् गहिरिने (Pro-Cyclical Austerity) समस्या विश्लेषण गर्दै नेपालले प्रति–चक्रीय वित्तीय स्थिरीकरण कसरी अपनाउन सक्दछ, लेख्नुहोस् ।',
      introduction:
        'अर्थतन्त्रमा मन्दी आउँदा सरकारी पुँजीगत लगानी बढाएर माग जगाउनुपर्नेमा उल्टै विकास बजेट रोक्दा निजी क्षेत्र झन् थलिन्छ ।',
      sections: [
        [
          '१. नेपालको सम–चक्रीय (Pro-Cyclical) कमजोरी',
          'चालु खर्च र सामाजिक सुरक्षा दायित्व स्थिर भएकाले राजस्व घट्नासाथ पुँजीगत खर्च काटिन्छ, जसले निर्माण, सिमेन्ट र रोजगारीमा झन् संकुचन ल्याउँछ ।',
        ],
        [
          '२. प्रति–चक्रीय वित्तीय बफर निर्माणका उपाय',
          'तेजीका वर्षमा अनुत्पादक स्थायी भत्ता नथपी राजस्व स्थिरीकरण कोष राख्ने, मन्दीमा तुरुन्त ठेक्का खुलाउन तयारी अवस्थाका (Shovel-Ready) आयोजना बैंक राख्ने र उच्च गुणक प्रभाव भएका पुँजीगत खर्च जोगाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तेजीमा चालु खर्च नियन्त्रण र तयारी आयोजनाको पुँजीगत सुरक्षा ले मन्दीमा अर्थतन्त्र उकास्ने प्रति–चक्रीय क्षमता दिन्छ ।',
    },
    rubric: [
      ['Explained why cutting capital budgets during revenue dips deepens construction/GDP slumps.', 'राजस्व घट्दा विकास बजेट काट्दा मन्दी झन् बढ्ने तर्क स्पष्ट गरिएको ।'],
      ['Recommended boom-year stabilization buffers, shovel-ready pipeline, and protecting high-multiplier capex.', 'स्थिरीकरण कोष, तयारी आयोजना बैंक र पुँजीगत खर्च सुरक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3011',
    subject: 'Remittances & Trade Competitiveness',
    marks: 10,
    sourceTitle: 'NLSS-IV & Economic Survey Remittance Impact Analysis',
    sourcePath: ECON_PDF,
    en: {
      title: 'Remittance-Induced "Dutch Disease" & Eroding Domestic Export Competitiveness',
      question:
        'Remittances exceeding 25% of GDP have sharply reduced extreme poverty—yet simultaneously inflated urban land prices, triggered rural farm labor scarcity, and fueled an import surge ("Dutch Disease"). Diagnose these dynamics and design corrective macro-structural policies.',
      introduction:
        'Massive sustained foreign inflows lift household consumption instantly, but without productive absorption they hollow out tradable farming and manufacturing.',
      sections: [
        [
          '1. Mechanics of Nepal’s Remittance Dutch Disease',
          'Windfall foreign exchange keeps the rupee’s real purchasing power high relative to domestic productivity, shifts rural youth labor abroad leaving mid-hill farms fallow, bids up non-tradable urban real estate and retail trade, and crowds out export-oriented domestic goods via cheaper imports.',
        ],
        [
          '2. Neutralizing Dutch Disease & Raising Tradable Productivity',
          'Channel diaspora savings into productive *Remittance Infrastructure Bonds* and SME equity funds rather than speculative *ghaderi* plots; subsidize labor-saving farm mechanization (mini-tillers, drip irrigation) and cold-storage logistics to overcome rural labor shortages; and invest remittance-fueled fiscal revenues aggressively in clean hydro energy, digital skills, and export roads.',
        ],
      ],
      conclusion:
        'Directing diaspora capital into infrastructure bonds and labor-saving mechanization cures Dutch Disease without hurting migrant families.',
    },
    ne: {
      title: 'रेमिट्यान्स–जनित "डच डिजिज" (Dutch Disease) र घट्दो स्वदेशी निर्यात प्रतिस्पर्धात्मकता',
      question:
        'कुल गार्हस्थ्य उत्पादनको २५% नाघेको विप्रेषणले गरिबी घटाए पनि पहाडी खेत बाँझो हुनु, घरजग्गा मूल्य अस्वाभाविक बढ्नु र आयातमुखी उपभोग बढ्ने "डच डिजिज" प्रवृत्ति विश्लेषण गर्दै सुधारात्मक नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'दीर्घकालीन विप्रेषण प्रवाहलाई उत्पादनशील लगानीमा नजोड्दा उपभोग र जग्गा मूल्य बढ्छ तर स्वदेशी कृषि र उद्योग प्रतिस्पर्धाहीन बन्छन् ।',
      sections: [
        [
          '१. नेपालमा रेमिट्यान्स डच डिजिजको असर',
          'विदेशी मुद्राको निरन्तर प्रवाहले विनिमय दर बलियो राखी आयात सस्तो बनाउने, युवा पलायनले कृषि श्रम अभाव हुने तथा अनुत्पादक घडेरी र व्यापारमा पुँजी थुप्रिने समस्या देखिएको छ ।',
        ],
        [
          '२. उत्पादनशील रूपान्तरणका नीतिगत उपाय',
          'प्रवासी बचतलाई घडेरीको सट्टा *रेमिट्यान्स पूर्वाधार बन्ड* र साना उद्यम कोषमा मोड्ने, श्रम अभाव पूर्ति गर्न कृषि यान्त्रिकीकरण र शीतभण्डार विस्तार गर्ने तथा सस्तो जलविद्युत् र करिडोर सडकमा लगानी बढाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'रेमिट्यान्सलाई पूर्वाधार बन्ड र श्रम–बचत गर्ने आधुनिक कृषि–उद्योगमा मोड्दा डच डिजिजको असर निस्तेज हुन्छ ।',
    },
    rubric: [
      ['Mapped remittance links to real appreciation, fallow rural farms, and urban land speculation.', 'रेमिट्यान्स, बाँझो खेत, घडेरी मूल्यवृद्धि र आयात वृद्धिको सम्बन्ध देखाइएको ।'],
      ['Proposed remittance infrastructure bonds, farm mechanization, and energy/logistics upgrades.', 'रेमिट्यान्स पूर्वाधार बन्ड, कृषि यान्त्रिकीकरण र ऊर्जा लगानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3012',
    subject: 'Financial Inclusion & Social Protection',
    marks: 5,
    sourceTitle: 'Criminal Code Amendment on Anuchit Len-Den (Meterbyaj) 2080',
    sourcePath: CONST_PDF,
    en: {
      title: 'Addressing the Informal Usury Crisis (*Meterbyaj*) Through Law & Credit Inclusion',
      question:
        'Thousands of vulnerable Terai and rural families lost ancestral land to predatory informal moneylenders (*Meterbyaj*) charging triple-digit interest via forged IOUs (*Tamasuk*). Evaluate Nepal’s 2080 anti-usury legal reforms and address the underlying formal credit gap.',
      introduction:
        'Criminalizing predatory usury rescues trapped victims, yet predatory lenders resurface whenever poor families lack timely emergency bank credit.',
      sections: [
        [
          '1. Statutory Reform & Inquiry Commission Actions',
          'The 2080 amendment to the Muluki Criminal Code criminalized *Anuchit Len-Den* (predatory lending), invalidated coercive forged *Tamasuks*, and established district reconciliation committees voiding unlawful land transfers.',
        ],
        [
          '2. Closing the Formal Emergency Credit Vacuum',
          'Police enforcement alone stalls unless banks/MFIs offer fast, collateral-light emergency household loans (for medical bills, weddings, migration fees) without multi-week paperwork, alongside strict local registration of genuine *Tamasuks* at Ward offices and targeted financial literacy campaigns.',
        ],
      ],
      conclusion:
        'Combining criminal prosecution of *Meterbyaj* rings with fast Ward-registered contracts and accessible bank emergency credit breaks the usury cycle.',
    },
    ne: {
      title: 'अनुचित लेनदेन (मिटरब्याज) सङ्कट: कानुनी कारबाही र औपचारिक ग्रामीण कर्जा पहुँच',
      question:
        'नक्कली तमसुक र चक्रवर्ती ब्याजका कारण गरिब परिवार भूमिहीन बन्ने मिटरब्याज समस्यामा २०८० को कानुनी सुधारको समीक्षा गर्दै औपचारिक बैङ्किङ कर्जा अभाव पूर्ति गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'मिटरब्याज पीडितलाई कानुनी न्याय दिनुसँगै विपन्न परिवारले आकस्मिक आवश्यकता पर्दा छिटो सस्तो बैङ्क ऋण नपाएसम्म अनौपचारिक साहुकार प्रथा पूर्णतः रोकिँदैन ।',
      sections: [
        [
          '१. २०८० को कानुनी सुधार र छानबिन संयन्त्र',
          'मुलुकी अपराध संहिता संशोधनले अनुचित लेनदेनलाई फौजदारी कसुर बनाई जाली तमसुक र अनधिकृत जग्गा हस्तान्तरण बदर गर्ने जिलास्तरीय संयन्त्र गठन गरेको छ ।',
        ],
        [
          '२. औपचारिक आकस्मिक कर्जा खाडल पुर्ने उपाय',
          'औषधोपचार र वैदेशिक रोजगारका लागि बैङ्क/लघुवित्तबाट छिटो बिनाधितो सहुलियत कर्जा, स्थानीय वडामा अनिवार्य तमसुक प्रमाणीकरण र व्यापक वित्तीय साक्षरता अभियान सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कडा कानुनी कारबाही, वडा–प्रमाणित लेनदेन र सहज आकस्मिक बैङ्क कर्जाको संयोजनले मिटरब्याज प्रथा जरैदेखि उखेल्छ ।',
    },
    rubric: [
      ['Cited 2080 Criminal Code Anuchit Len-Den criminalization and Tamasuk invalidation.', '२०८० अनुचित लेनदेन कानुनी कारबाही र जाली तमसुक बदर व्यवस्था उल्लेख गरिएको ।'],
      ['Identified formal emergency-loan gap and proposed Ward registration + collateral-light credit.', 'औपचारिक कर्जा अभाव पहिचान गरी वडा दर्ता र सरल आकस्मिक ऋण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3013',
    subject: 'Enterprise Finance & MSMEs',
    marks: 5,
    sourceTitle: 'NRB Directed Lending & Deposit and Credit Guarantee Fund (DCGF)',
    sourcePath: ECON_PDF,
    en: {
      title: 'SME Credit Guarantee Schemes & Overcoming Real-Estate Collateral Bias in Banking',
      question:
        'Over 85% of Nepalese commercial bank loans rely rigidly on real-estate land collateral rather than business cashflows—locking out youth startups and MSMEs. Evaluate how Deposit and Credit Guarantee Fund (DCGF) and cashflow lending unlock enterprise growth.',
      introduction:
        'When banks act purely as land-mortgage pawnbrokers, capital flows to landowners rather than innovative job-creating entrepreneurs.',
      sections: [
        [
          '1. Causes of Collateral-Obsessed Banking',
          'Weak contract-enforcement courts, unreliable MSME audited accounts, and zero credit-scoring history push risk-averse bank loan officers to demand 150%+ Kathmandu/urban land backing.',
        ],
        [
          '2. Expanding DCGF Risk-Sharing & Cashflow Lending',
          'Streamline fast automated claims settlement at the Deposit and Credit Guarantee Fund (DCGF) covering 70%–80% of first-loss risk on vetted SME/startup loans; scale NRB-regulated Credit Information Bureau (CIB) behavioral credit scoring and Movable Asset Collateral Registries (machinery, receivables, inventory) so enterprises borrow on cashflows.',
        ],
      ],
      conclusion:
        'Credible DCGF guarantees, CIB credit scores, and movable-asset registries shift Nepali banking from land collateral to productive enterprise finance.',
    },
    ne: {
      title: 'साना तथा मझौला उद्यम (MSME) कर्जा सुरक्षण र घरजग्गा धितो–निर्भरता अन्त्य',
      question:
        'नेपालका बैङ्क कर्जाको ८५%+ हिस्सा अचल घरजग्गा धितोमै सीमित रहँदा युवा उद्यमी र MSME पुँजीबाट वञ्चित छन् । निक्षेप तथा कर्जा सुरक्षण कोष (DCGF) र नगद–प्रवाह आधारित कर्जा प्रणालीले उद्यमशीलता कसरी खोल्छ, लेख्नुहोस् ।',
      introduction:
        'उद्यमको परियोजना क्षमताभन्दा जग्गा धितो हेर्ने बैङ्किङ संस्कारले पुँजीलाई नवप्रवर्तनशील युवाबाट टाढा राखेको छ ।',
      sections: [
        [
          '१. घरजग्गा धितो–निर्भरताका कारण',
          'कमजोर वित्तीय लेखांकन, कर्जा असुलीमा कानुनी ढिलासुस्ती र क्रेडिट स्कोरिङ अभावले बैङ्कहरू शतप्रतिशत अचल सम्पत्ति धितो खोज्न बाध्य छन् ।',
        ],
        [
          '२. DCGF सुरक्षण र चल–सम्पत्ति धितो सुधार',
          'DCGF बाट ७०–८०% जोखिम सुरक्षण र छिटो दाबी भुक्तानी, कर्जा सूचना केन्द्र (CIB) को क्रेडिट स्कोरिङ, मेसिनरी/उधारो बिल (Receivables) जस्ता चल–सम्पत्ति धितो दर्ता प्रणाली र परियोजना नगद–प्रवाह मूल्याङ्कन क्षमता विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विश्वसनीय DCGF सुरक्षण, क्रेडिट स्कोर र चल–सम्पत्ति धितोले नेपाली बैङ्किङलाई जग्गा–बन्धकीबाट उद्यम–लगानीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Diagnosed 85%+ land-collateral bias locking out youth/asset-light startups.', 'घरजग्गा धितो–निर्भरता र युवा उद्यमी वञ्चितीकरण पहिचान गरिएको ।'],
      ['Recommended faster DCGF guarantee payouts, CIB credit scores, and movable collateral registries.', 'छिटो DCGF दाबी, CIB स्कोर र चल–सम्पत्ति धितो सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3014',
    subject: 'Development Planning & Budgeting',
    marks: 5,
    sourceTitle: 'National Planning Commission MTEF Guidelines & Red Book Discipline',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Medium-Term Expenditure Framework (MTEF) Discipline vs Annual Political Pork-Barrel Projects',
      question:
        'Although Nepal legally mandates a rolling 3-year Medium-Term Expenditure Framework (MTEF) under Fiscal Procedures Act 2076, budgets still insert thousands of unstudied Rs. 5–10 lakh political "pocket projects." Explain how to restore MTEF integrity.',
      introduction:
        'Disconnected annual wishlists starve multi-year national projects of assured funding while scattering scarce tax rupees on unviable micro-grants.',
      sections: [
        [
          '1. Breakdown of MTEF Discipline in Red Book Drafting',
          'Coalition MPs and ministers inject unappraised micro-projects into LMBIS in late Jestha bypassing NPC’s National Project Bank—splitting allocations too thinly to finish priority roads or canals on schedule.',
        ],
        [
          '2. Enforcing National Project Bank Gatekeeping',
          'Ban inserting any capital project into the Federal/Provincial Red Book unless pre-appraised with feasibility, land clearance, and IEE inside the National Project Bank; impose minimum federal project thresholds (e.g., >= Rs. 3–5 crore) leaving local micro-works strictly to municipal budgets.',
        ],
      ],
      conclusion:
        'Enforcing strict Project Bank admission gates and minimum federal ticket sizes turns MTEF from paperwork into genuine multi-year discipline.',
    },
    ne: {
      title: 'मध्यकालीन खर्च संरचना (MTEF) को अनुशासन बनाम वार्षिक टुक्रे राजनीतिक योजना प्रवेश',
      question:
        'आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ ले ३ वर्षे MTEF अनिवार्य गरे पनि हरेक बजेटमा हजारौँ ५–१० लाखका खुद्रा योजना थपिने विकृति विश्लेषण गर्दै MTEF अनुशासन कायम गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'अध्ययनबिना राजनीतिक दबाबमा छरिएका खुद्रा योजनाले बजेटको ठुलो हिस्सा खाएर बहुवर्षीय प्राथमिकताका आयोजना अलपत्र पारिदिएका छन् ।',
      sections: [
        [
          '१. बजेट निर्माणमा MTEF भत्किनुका कारण',
          'अन्तिम समयमा LMBIS मा राष्ट्रिय आयोजना बैंकबाहिरका खुद्रे योजना थपिँदा बहुवर्षीय सिँचाइ–सडक आयोजनामा पर्याप्त रकम नपुगी लागत र समय दुवै बढ्दछ ।',
        ],
        [
          '२. आयोजना बैंक र न्यूनतम सीमा कडाइ',
          'सम्भाव्यता अध्ययन र जग्गा–EIA तयारी पूरा गरी आयोजना बैंकमा प्रविष्ट नभएका योजना बजेटमा राख्न नपाइने, सङ्घीय बजेटको न्यूनतम आयोजना सीमा (जस्तै ३–५ करोड+) तोक्ने र साना योजना पालिकामै छोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'आयोजना बैंकको कडा प्रवेशद्वार र सङ्घीय बजेट सीमा तोक्दा MTEF वास्तविक वित्तीय अनुशासन बन्छ ।',
    },
    rubric: [
      ['Critiqued late Jestha LMBIS insertion of unappraised micro-projects starving multi-year works.', 'अन्तिम समयका खुद्रे योजनाले बहुवर्षीय आयोजना अलपत्र पारेको औँल्याइएको ।'],
      ['Proposed National Project Bank gatekeeping and minimum federal capital project thresholds.', 'आयोजना बैंक अनिवार्यता र सङ्घीय न्यूनतम परियोजना सीमा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3015',
    subject: 'Infrastructure Finance & Reserve Strategy',
    marks: 5,
    sourceTitle: '16th Periodic Plan & Sovereign Infrastructure Financing',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Sovereign Infrastructure Funds & Blended Finance: Bridging Nepal’s Capital Deficit Safely',
      question:
        'With concessional foreign grants shrinking after Nepal’s 2026 LDC graduation, how can Nepal structure a well-governed National Infrastructure Fund (blending DFI capital, diaspora bonds, and institutional pension pools) without raiding NRB monetary reserves recklessly?',
      introduction:
        'Mobilizing long-term patient domestic capital from Citizen Investment Trust, EPF, and SSF is essential as concessional aid narrows post-2026.',
      sections: [
        [
          '1. Distinguishing Monetary Forex Reserves From Fiscal Infrastructure Funds',
          'Raiding NRB’s monetary foreign-exchange reserves directly for domestic political spending threatens peg stability and inflation; instead, Nepal needs ring-fenced long-term *Blended Finance* pooling Employee Provident Fund (EPF), CIT, Social Security Fund (SSF), green bonds, and ADB/IFC risk guarantees.',
        ],
        [
          '2. Governance Safeguards for a National Infrastructure Bank/Fund (NIFRA Model)',
          'Ring-fence NIFRA/Infrastructure Fund lending solely to commercially bankable toll-roads, pumped-hydro, and grid projects passing independent feasibility audits—insulated from political bailouts via professional credit committees and transparent public disclosures.',
        ],
      ],
      conclusion:
        'Pooling domestic pension funds with DFI guarantees under strict independent appraisal finances big infrastructure safely.',
    },
    ne: {
      title: 'राष्ट्रिय पूर्वाधार कोष र मिश्रित वित्त (Blended Finance): सुरक्षित पुँजी परिचालन',
      question:
        'सन् २०२६ को LDC स्तरोन्नतिपछि सहुलियत अनुदान घट्दै जाने अवस्थामा राष्ट्र बैङ्कको मौद्रिक विदेशी सञ्चितिमा जोखिम नपारी आन्तरिक पेन्सन कोष र मिश्रित वित्तबाट पूर्वाधार कोष कसरी परिचालन गर्ने, लेख्नुहोस् ।',
      introduction:
        'दीर्घकालीन प्रतिफल दिने जलविद्युत् र प्रसारण लाइन बनाउन कर्मचारी सञ्चय कोष, नागरिक लगानी कोष र विकास साझेदारको जमानी समेट्ने व्यावसायिक पूर्वाधार वित्त आवश्यक छ ।',
      sections: [
        [
          '१. मौद्रिक सञ्चिति र पूर्वाधार कोषबीचको भिन्नता',
          'राष्ट्र बैङ्कको विनिमय सञ्चिति सिधै सरकारी खर्चमा चलाउँदा मुद्रास्फीति र भारु पेग सङ्कटमा पर्छ; बरु EPF, CIT, SSF, प्रवासी बन्ड र ADB/IFC जमानीको मिश्रित वित्त (Blended Finance) परिचालन गर्नुपर्दछ ।',
        ],
        [
          '२. निफ्रा (NIFRA)/पूर्वाधार कोष सुशासन मापदण्ड',
          'राजनीतिक दबाबमा घाटाका योजना छान्न नदिन स्वतन्त्र प्राविधिक–वित्तीय मूल्याङ्कन पास भएका नाफामूलक ऊर्जा, प्रसारण लाइन र स्मार्ट लजिस्टिकमा मात्र ऋण दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यावसायिक मूल्याङ्कनभित्र आन्तरिक पेन्सन कोष र अन्तर्राष्ट्रिय जमानी जोड्दा दिगो पूर्वाधार वित्त सुरक्षित हुन्छ ।',
    },
    rubric: [
      ['Warned against raiding NRB monetary reserves and identified EPF/CIT/SSF + DFI blending.', 'मौद्रिक सञ्चिति नचलाई पेन्सन कोष र DFI मिश्रित वित्त परिचालन सुझाइएको ।'],
      ['Required independent commercial feasibility screening insulating lending from politics.', 'स्वतन्त्र व्यावसायिक सम्भाव्यता परीक्षण र राजनीतिक हस्तक्षेप मुक्त सुशासन राखिएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3016',
    subject: 'Insurance & Risk Resilience',
    marks: 5,
    sourceTitle: 'Insurance Act 2079 & Nepal Insurance Authority (NIA) Reports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Deepening Insurance Penetration: Micro-Insurance, Parametric Crop Covers & Reinsurance',
      question:
        'Despite recent growth in life policies, non-life property, health, and agricultural insurance covers remain tiny across rural Nepal. Explain how Nepal Insurance Authority (NIA) can expand inclusive micro-insurance and weather-index crop insurance.',
      introduction:
        'Without accessible property and crop insurance, a single hailstorm or hospital emergency plunges millions of near-poor families back below the poverty line.',
      sections: [
        [
          '1. Barriers to Inclusive Non-Life & Rural Insurance',
          'Cumbersome paper claim inspections in remote valleys, delayed government 80% agricultural premium-subsidy reimbursements to insurers, and weak public trust due to slow claim payouts limit rural uptake.',
        ],
        [
          '2. Parametric Index Covers & Digital Micro-Insurance Solutions',
          'Scale *Weather-Index (Parametric) Crop Insurance* triggering automatic payouts via satellite rainfall/temperature thresholds without costly field loss-adjusters; license dedicated digital micro-insurers bundled with mobile wallets/MFIs; and automate NIA claim-delay penalties plus timely MoALD subsidy settlement via Nepal Re.',
        ],
      ],
      conclusion:
        'Automated weather-index payouts and mobile micro-insurance turn risk protection into a reliable safety net for rural households.',
    },
    ne: {
      title: 'बिमा पहुँच विस्तार: लघु–बिमा, मौसम–सूचकाङ्क (Parametric) कृषि बिमा र पुनर्बिमा',
      question:
        'नेपालमा निर्जीवन, स्वास्थ्य र कृषि बिमा अझै सहरकेन्द्रित र न्यून रहनुका कारण औँल्याउँदै नेपाल बिमा प्राधिकरणले लघु–बिमा र मौसम–सूचकाङ्क आधारित कृषि बिमा कसरी विस्तार गर्न सक्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'बिमा सुरक्षा नहुँदा एक पटकको असिना, बाढी वा गम्भीर रोगले नै गरिबी रेखामाथिको परिवारलाई पुनः गरिबीमा धकेल्दछ ।',
      sections: [
        [
          '१. ग्रामीण बिमा विस्तारका अवरोध',
          'दुर्गममा क्षति मूल्याङ्कन झन्झटिलो हुनु, सरकारको ८०% कृषि बिमा प्रिमियम अनुदान समयमा भुक्तानी नहुनु र दाबी फर्स्योटमा ढिलाइले अविश्वास रहनु ।',
        ],
        [
          '२. डिजिटल लघु–बिमा र पारामेट्रिक कृषि बिमा सुधार',
          'स्याटेलाइट वर्षा/तापक्रम नापका आधारमा फिल्ड जाँचबिनै स्वतः भुक्तानी हुने *मौसम–सूचकाङ्क बिमा*, मोबाइल वालेटमार्फत सस्तो लघु–बिमा, दाबी ढिलाइमा जरिवाना र समयबद्ध अनुदान भुक्तानी लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित मौसम–सूचकाङ्क भुक्तानी र डिजिटल लघु–बिमाले ग्रामीण परिवारलाई आर्थिक आघातबाट जोगाउँछन् ।',
    },
    rubric: [
      ['Identified slow claim settlements and delayed 80% agri subsidy reimbursements.', 'दाबी ढिलाइ र ८०% कृषि अनुदान भुक्तानी अवरोध पहिचान गरिएको ।'],
      ['Proposed weather-index parametric covers, wallet micro-insurance, and timely settlements.', 'मौसम–सूचकाङ्क बिमा, मोबाइल लघु–बिमा र छिटो दाबी भुक्तानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3017',
    subject: 'Digital Payments & Financial Literacy',
    marks: 5,
    sourceTitle: 'NRB Financial Inclusion Strategy & Digital Payment Reports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Beyond QR Codes in Cities: Advancing Rural Digital Payments & Financial Literacy',
      question:
        'While QR payments surged across Kathmandu and Pokhara, rural districts still handle cash due to low trust, cyber-scam fears, and predatory loan confusion. Design a dual strategy pairing rural fintech expansion with practical financial literacy.',
      introduction:
        'Opening a dormant zero-balance bank account is not real financial inclusion; inclusion requires safe, affordable, everyday usage and fraud literacy.',
      sections: [
        [
          '1. Limits of Urban-Centric Digital Finance Growth',
          'Many rural citizens withdraw remittances or social-security allowances in cash immediately on payday because local *haat* vendors lack QR/agent networks and elderly users fear OTP phishing scams.',
        ],
        [
          '2. Rural Merchant Onboarding & Fraud-Resilient Literacy',
          'Waive merchant MDR fees on micro-transactions for rural agro-vendors, convert municipal ward hubs and post offices into interoperable cash-in/cash-out hubs, integrate practical compounding-interest and anti-OTP-scam modules into secondary schools, and mandate simple Nepali-language consumer alerts before digital loans.',
        ],
      ],
      conclusion:
        'Zero-fee rural merchant ecosystems paired with anti-scam literacy transform bank accounts into trusted everyday livelihoods tools.',
    },
    ne: {
      title: 'सहरी QR बाट ग्रामीण डिजिटल भुक्तानी र व्यावहारिक वित्तीय साक्षरतातर्फ',
      question:
        'सहरमा QR र डिजिटल भुक्तानी बढे पनि ग्रामीण भेगमा अझै नगद कारोबार र साइबर ठगीको त्रास कायमै छ । दुर्गममा डिजिटल वित्तीय पहुँचसँगै व्यावहारिक वित्तीय साक्षरता विस्तार गर्ने रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'शून्य मौज्दातको बैङ्क खाता खोल्नु मात्र वित्तीय समावेशिता होइन; सुरक्षित दैनिक डिजिटल प्रयोग र ब्याज–ठगी सचेतना नै वास्तविक समावेशिता हो ।',
      sections: [
        [
          '१. ग्रामीण डिजिटल वित्त विस्तारका अवरोध',
          'भत्ता र रेमिट्यान्स भित्रेलगत्तै पूरै नगद झिकेर चलाउने बानी, स्थानीय हाटबजारमा डिजिटल पूर्वाधार कमी र OTP ठगीको डर ।',
        ],
        [
          '२. ग्रामीण व्यापारी सहजीकरण र ठगी–प्रतिरोधी साक्षरता',
          'ग्रामीण साना व्यापारीका सूक्ष्म QR कारोबारमा शुल्क मिनाहा, हुलाक/वडामा क्यास–इन/आउट एजेन्ट सञ्जाल, विद्यालय पाठ्यक्रममा ब्याज गणना–OTP सुरक्षा शिक्षा र सरल नेपालीमा डिजिटल कर्जा चेतावनी अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निःशुल्क ग्रामीण मर्चेन्ट सञ्जाल र साइबर–ठगी सचेतनाले डिजिटल भुक्तानीलाई गाउँ–गाउँसम्म सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Highlighted cash-out-on-payday habits and OTP scam fears outside big cities.', 'भत्ता–रेमिट्यान्स तुरुन्त नगद झिक्ने बानी र OTP ठगी डर औँल्याइएको ।'],
      ['Proposed zero-fee micro-merchant QR, local agent points, and school/Nepali scam literacy.', 'निःशुल्क ग्रामीण QR, एजेन्ट सञ्जाल र ठगी सचेतना सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3018',
    subject: 'Sustainable Finance & Central Banking',
    marks: 5,
    sourceTitle: 'NRB Green Finance Taxonomy & 16th Plan Green Transition',
    sourcePath: ECON_PDF,
    en: {
      title: 'Green Monetary Policy & Taxonomy: Directing Bank Credit Toward Clean Energy & EVs',
      question:
        'Explain how Nepal Rastra Bank’s Green Finance Taxonomy and preferential credit rules can accelerate Nepal’s clean-energy, electric-mobility, and climate-resilient transition without inflating bad loans.',
      introduction:
        'Realigning commercial bank balance sheets away from fossil-fuel imports toward clean domestic assets turns monetary regulation into a climate tool.',
      sections: [
        [
          '1. Role of NRB’s Green Finance Taxonomy',
          'Establishes standardized verification definitions distinguishing genuinely green investments (run-of-river/storage hydro, commercial EV charging fleets, green hydrogen, energy-efficient kilns) from superficial corporate "greenwashing."',
        ],
        [
          '2. Calibrated Green Credit Incentives Without Credit Bubbles',
          'Pair lower risk-weights or refinance windows on taxonomy-verified green projects and household EV/induction loans with strict engineering-cashflow vetting—avoiding erratic sudden LTV hikes/cuts that hurt EV supply chains—and incentivize banks issuing audited Sovereign/Corporate Green Bonds.',
        ],
      ],
      conclusion:
        'Taxonomy-verified green credit incentives and predictable EV financing rules mobilize private banking capital reliably for Net-Zero 2045.',
    },
    ne: {
      title: 'हरित मौद्रिक नीति र ट्याक्सोनोमी: स्वच्छ ऊर्जा र विद्युतीय सवारीतर्फ बैङ्क कर्जा प्रवर्द्धन',
      question:
        'नेपाल राष्ट्र बैङ्कको हरित वित्त ट्याक्सोनोमी र सहुलियतपूर्ण कर्जा नीतिले खराब कर्जा नबढाई स्वच्छ ऊर्जा, विद्युतीय सवारी (EV) र जलवायु–अनुकूलन लगानी कसरी तीव्र बनाउन सक्छन्, स्पष्ट पार्नुहोस् ।',
      introduction:
        'बैङ्किङ क्षेत्रको खर्बौँ पुँजीलाई आयातित इन्धनको सट्टा स्वदेशी जलविद्युत् र हरित पूर्वाधारतर्फ मोड्नु दिगो विकासको वित्तीय आधार हो ।',
      sections: [
        [
          '१. हरित वित्त ट्याक्सोनोमीको भूमिका',
          'केवल "ग्रिनवासिङ" प्रचार रोकी जलविद्युत्, EV चार्जिङ स्टेसन, विद्युतीय चुलो र कम–उत्सर्जन उद्योगलाई प्रमाणित हरित लगानीमा वर्गीकरण गर्न साझा मापदण्ड दिन्छ ।',
        ],
        [
          '२. सन्तुलित हरित कर्जा र बन्ड प्रोत्साहन',
          'ट्याक्सोनोमी प्रमाणित हरित परियोजना र EV कर्जामा स्थिर LTV अनुपात तथा पुनरकर्जा सुविधा दिँदै कडा प्राविधिक–नगद प्रवाह जाँच कायम राख्ने र हरित बन्ड (Green Bonds) जारी गर्न प्रोत्साहन दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाणित हरित ट्याक्सोनोमी र स्थिर EV/स्वच्छ ऊर्जा कर्जा नीतिले सन् २०४५ को शून्य–उत्सर्जन लक्ष्यमा निजी पुँजी जोड्दछ ।',
    },
    rubric: [
      ['Defined NRB Green Finance Taxonomy role against greenwashing.', 'ग्रिनवासिङ रोक्ने हरित वित्त ट्याक्सोनोमी भूमिका स्पष्ट गरिएको ।'],
      ['Recommended predictable EV/green refinance rules paired with strict cashflow underwriting.', 'स्थिर हरित कर्जा नियम, पुनरकर्जा र कडा नगद प्रवाह मूल्याङ्कन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3019',
    subject: 'Illicit Financial Flows & Capital Flight',
    marks: 5,
    sourceTitle: 'Foreign Exchange Regulation Act 2019 & FATF/FIU Reports',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Trade Misinvoicing, Crypto/Hundi Channels & Curbing Capital Flight From Nepal',
      question:
        'How do import over-invoicing, export under-invoicing, and parallel *Hundi*/unregulated crypto settlement drain scarce capital out of Nepal? Propose realistic economic and enforcement countermeasures.',
      introduction:
        'Capital flight weakens domestic investment pools and foreign-exchange stability far more quietly than visible budget deficits.',
      sections: [
        [
          '1. Channels of Trade Misinvoicing & Parallel Settlement',
          'While import *under-invoicing* evades customs, import *over-invoicing* and inflated overseas consultancy bills sneak scarce dollars abroad legally through bank LCs; simultaneously, peer-to-peer crypto/USDT swaps paired with *Hundi* bypass formal banking rails entirely.',
        ],
        [
          '2. Addressing Both Enforcement & Root Economic Push Factors',
          'Deploy automated customs price-variance alerts comparing global commodity benchmarks with LC remittances via FIU-NRB-Customs joint desks; equally vital, fix root push factors by simplifying legal FDI dividend repatriation and improving domestic investment predictability so capital wants to stay home.',
        ],
      ],
      conclusion:
        'Trade-price data intelligence paired with investor-friendly domestic stability curbs capital flight more durably than policing alone.',
    },
    ne: {
      title: 'व्यापार गलत–बिजकीकरण, हुण्डी–क्रिप्टो र नेपालबाट पुँजी पलायन नियन्त्रण',
      question:
        'आयातमा अधिक–बिजकीकरण (Over-Invoicing), निर्यातमा न्यून–बिजकीकरण र हुण्डी/अनियन्त्रित क्रिप्टो माध्यमबाट हुने पुँजी पलायन (Capital Flight) कसरी हुन्छ ? प्रभावकारी नियन्त्रण र नीतिगत उपाय सुझउनुहोस् ।',
      introduction:
        'अवैध वित्तीय बहिर्गमनले देशभित्र उत्पादनशील पुँजीको अभाव सिर्जना गर्नुका साथै विदेशी विनिमय सञ्चितिमा निरन्तर दबाब दिन्छ ।',
      sections: [
        [
          '१. पुँजी पलायनका मुख्य माध्यमहरू',
          'औपचारिक LC मार्फत वस्तु वा परामर्श सेवाको मूल्य बढाएर डलर बाहिर पठाउने (Over-Invoicing) र अनौपचारिक हुण्डी तथा P2P क्रिप्टो साटासाटबाट बैङ्किङ प्रणाली छल्ने प्रवृत्ति ।',
        ],
        [
          '२. डेटा निगरानी र आन्तरिक लगानी विश्वास सुधार',
          'अन्तर्राष्ट्रिय बजार मूल्यसँग भन्सार/LC मूल्य दाँज्ने FIU–राष्ट्र बैङ्क–भन्सार संयुक्त सफ्टवेयर चलाउने र सँगै लाभांश फिर्ता प्रक्रिया सहज तथा आन्तरिक नीतिगत स्थायित्व कायम गरी पुँजी पलायनको आर्थिक कारण घटाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भन्सार–बैङ्किङ मूल्य अनुगमन र भरोसायोग्य आन्तरिक लगानी वातावरणले पुँजी पलायनलाई दिगो रूपमा रोक्दछन् ।',
    },
    rubric: [
      ['Distinguished import over-invoicing and P2P crypto/Hundi flight mechanisms.', 'अधिक–बिजकीकरण र हुण्डी/क्रिप्टो पुँजी पलायन माध्यम स्पष्ट गरिएको ।'],
      ['Balanced price-variance intelligence with fixing domestic policy/repatriation push factors.', 'मूल्य–भिन्नता निगरानीसँगै आन्तरिक लगानी–स्थायित्व सुधार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3020',
    subject: 'Public Enterprises & Fiscal Risk',
    marks: 5,
    sourceTitle: 'MoF Annual Status Review of Public Enterprises (Yellow Book)',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Public Enterprise (SOE) Fiscal Drain: Restructuring Loss-Making State Corporations',
      question:
        'MoF’s annual "Yellow Book" shows dozens of Nepalese Public Enterprises (SOEs)—such as NAC, NOC debt pressures, and defunct industrial corporations—imposing massive bailouts and contingent liabilities on the Treasury. Present a realistic turnaround vs privatization roadmap.',
      introduction:
        'Taxpayers repeatedly recapitalize politically staffed, chronically loss-making SOEs whose services private competitors deliver more efficiently.',
      sections: [
        [
          '1. Root Causes of SOE Dysfunction',
          'Surplus political union staffing, non-commercial Cabinet pricing orders (without explicit budget compensation), weak board accountability, and un-audited arrears trap strategic SOEs like Nepal Airlines Corporation (NAC) and legacy mills in debt.',
        ],
        [
          '2. Differentiated Four-Track SOE Reform Strategy',
          '1) *Strategic Natural Monopolies* (NEA, CAAN, NOC): unbundle regulator vs operator, set transparent automatic pricing, and sign public KPI compacts; 2) *Commercial Competitive SOEs* (NAC, telecom/banks): invite strategic minority equity partners and professional CEOs; 3) *Non-viable Dormant Shells* (closed jute/sugar factories): liquidate or lease assets transparently to cut dead salary overheads.',
        ],
      ],
      conclusion:
        'Segregating natural monopolies, strategic partnerships, and asset liquidation converts SOE fiscal drains into accountable public assets.',
    },
    ne: {
      title: 'सार्वजनिक संस्थान (SOEs) को वित्तीय भार: सुधार, रणनीतिक साझेदारी र खारेजी मार्गचित्र',
      question:
        'अर्थ मन्त्रालयको वार्षिक "पहेँलो किताब" अनुसार धेरै सार्वजनिक संस्थान घाटामा गई राज्यकोषमाथि बोझ थपिरहेका छन् । रुग्ण र प्रतिस्पर्धी संस्थानको पुनर्संरचना, रणनीतिक साझेदारी वा विघटनको व्यावहारिक कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'राजनीतिक भर्ती केन्द्र र अपारदर्शी मूल्य हस्तक्षेपका कारण सार्वजनिक संस्थानहरू राज्यको आयस्रोतको सट्टा नियमित अनुदान–बोझ बनेका छन् ।',
      sections: [
        [
          '१. संस्थान घाटामा जानुका मूल कारण',
          'अनावश्यक राजनीतिक कर्मचारी भार, लागतभन्दा कममा बेच्न लगाइने सरकारी दबाब (क्षतिपूर्ति अनुदानबिनै), कमजोर बोर्ड र समयमै लेखापरीक्षण नहुने समस्या ।',
        ],
        [
          '२. वर्गीकृत सुधार मार्गचित्र',
          '१) रणनीतिक एकाधिकार संस्थान (विद्युत्, आयल निगम): नियामक–सञ्चालक अलग गरी स्वचालित मूल्य र कार्यसम्पादन करार; २) प्रतिस्पर्धी व्यापारिक संस्थान (वायुसेवा, बैङ्क): रणनीतिक साझेदार भित्र्याउने; ३) बन्द/निष्क्रिय कारखाना: जग्गा–सम्पत्ति पारदर्शी लिज वा खारेजी गरी फजुल तलब रोक्ने ।',
        ],
      ],
      conclusion:
        'संस्थानको प्रकृतिअनुसार व्यावसायिक स्वायत्तता, रणनीतिक साझेदारी र रुग्ण खारेजी अपनाए मात्र पहेँलो किताबको घाटा रोकिन्छ ।',
    },
    rubric: [
      ['Referenced MoF Yellow Book losses, political overstaffing, and pricing interference.', 'पहेँलो किताब, राजनीतिक कर्मचारी भार र मूल्य हस्तक्षेप औँल्याइएको ।'],
      ['Segmented natural monopolies, commercial SOE strategic partners, and asset liquidation.', 'एकाधिकार, प्रतिस्पर्धी साझेदारी र बन्द संस्थान खारेजी तीन बाटो सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3021',
    subject: 'Fiscal Sustainability & Social Pensions',
    marks: 5,
    sourceTitle: 'Social Security Act 2075 & Aging Fiscal Projections',
    sourcePath: ECON_PDF,
    en: {
      title: 'The Fiscal Cliff of Unfunded Non-Contributory Allowances & Aging Demographics',
      question:
        'Universal non-contributory allowances (senior citizen, single women, disability) now consume ~10%+ of federal budgets—and populist lowering of eligibility ages (70 → 68) coincides with rapid aging. How can Nepal protect vulnerable elders without bankrupting capital budgets?',
      introduction:
        'Well-meaning electoral bidding on universal cash handouts risks crowding out schools, hospitals, and pensions for genuinely destitute elders within two decades.',
      sections: [
        [
          '1. Compounding Fiscal Pressure',
          'With life expectancy rising past 71+ and fertility dropping below replacement (1.94), the old-age dependency ratio is climbing steeply while civil-service pensions and universal cash transfers already rival total capital outlays.',
        ],
        [
          '2. Sustainable Reform Without Hurting Poor Elders',
          'Stop competitive political age-lowering and return steadily to demographic-linked age indexing (70+), introduce gentle *affluence testing* excluding affluent civil/corporate pensioners from overlapping universal stipends, shift younger workers urgently into contributory Social Security Fund (SSF) / Nagarik Pension accounts, and link cash transfers to NID biometrics eliminating ghost payments.',
        ],
      ],
      conclusion:
        'Stopping age-reduction populism, preventing pension double-dipping, and scaling contributory SSF keeps social protection solvent.',
    },
    ne: {
      title: 'गैर–योगदानमूलक सामाजिक सुरक्षा भत्ता र बढ्दो बुढ्यौलीको दीर्घकालीन वित्तीय जोखिम',
      question:
        'वृद्धभत्तालगायत गैर–योगदानमूलक सामाजिक सुरक्षाले बजेटको ठुलो हिस्सा ओगट्दै जाँदा चुनावी प्रतिस्पर्धामा उमेर घटाउने (७० बाट ६८) र तीव्र बुढ्यौलीले निम्त्याउने वित्तीय सङ्कट तथा दिगो सुधार उपाय विश्लेषण गर्नुहोस् ।',
      introduction:
        'भविष्यको जनसाङ्ख्यिक परिवर्तन र योगदान क्षमता नहेरी वितरणमुखी भत्ता विस्तार गर्दा विकास बजेट र दिगो सुरक्षा दुवै धरापमा पर्दछन् ।',
      sections: [
        [
          '१. दोहोरो जनसाङ्ख्यिक र वित्तीय चाप',
          'प्रजनन दर १.९४ मा झर्नु र औसत आयु ७१+ पुग्नुले वृद्ध आश्रित अनुपात तीव्र बढ्दै छ भने चालु भत्ता र सरकारी पेन्सन खर्च पुँजीगत बजेट हाराहारी पुगेको छ ।',
        ],
        [
          '२. विपन्न नछुट्ने र कोष जोगिने सुधार',
          'उमेर घटाउने राजनीतिक होड रोकी ७०+ र आयु–सूचकमा स्थिर राख्ने, दोहोरो सरकारी/संस्थान पेन्सन पाउने सम्पन्न वर्गलाई स्वैच्छिक/छनोट बाहिर राख्ने, युवालाई योगदानमूलक SSF/नागरिक पेन्सनमा जोड्ने र NID बाट दोहोरो भुक्तानी रोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'योगदानमूलक कोष विस्तार, दोहोरो पेन्सन नियन्त्रण र सस्तो लोकप्रिय उमेर–कटौती रोकले सामाजिक सुरक्षा दिगो बनाउँछ ।',
    },
    rubric: [
      ['Linked falling TFR (1.94), rising longevity, and political age cuts to long-term fiscal strain.', 'घट्दो प्रजनन दर, बढ्दो आयु र उमेर कटौतीको वित्तीय चाप जोडिएको ।'],
      ['Proposed halting age cuts, stopping double-dipping pensions, and expanding contributory SSF.', 'उमेर कटौती रोक, दोहोरो पेन्सन कटौती र योगदानमूलक SSF विस्तार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3022',
    subject: 'Banking Liquidity & Credit Cycles',
    marks: 5,
    sourceTitle: 'NRB Monetary Operations & Banking Liquidity Dynamics',
    sourcePath: ECON_PDF,
    en: {
      title: 'Severe Banking Liquidity Swings: From Excess Cash Traps to Sudden Credit Crunches',
      question:
        'Nepalese commercial banks routinely swing sharply between drowning in idle liquidity (earning 3% SDF) and freezing all lending amid acute credit crunches. Diagnose the fiscal-calendar and real-estate roots of these swings.',
      introduction:
        'Violent swings in bankable liquidity destabilize interest rates, wreck business loan planning, and amplify speculative boom-bust cycles.',
      sections: [
        [
          '1. Causes of Recurring Liquidity Whiplash',
          'Bunched federal capital expenditure in Ashadh dumps massive cash into banks every July, while quarterly income-tax drains (Poush/Chaitra/Ashadh) into MoF TSA accounts plus remittance seasonality and real-estate credit booms pull liquidity out abruptly.',
        ],
        [
          '2. Smoothing Liquidity Through Fiscal & Monetary Coordination',
          'Align quarterly MoF TSA treasury-bill auctions and steady monthly capital spending across the year to stop Ashadh cash floods; modernize NRB automated liquidity forecasting and shift bank deposits gradually from volatile short-term call funds toward long-term debentures and contractual savings.',
        ],
      ],
      conclusion:
        'Smoothing monthly government capital spending alongside coordinated TSA–NRB liquidity management stabilizes interest rates year-round.',
    },
    ne: {
      title: 'बैङ्किङ प्रणालीमा तीव्र तरलता उतारचढाव: अधिक तरलता र आकस्मिक कर्जा सङ्कट',
      question:
        'नेपालका बैङ्कहरू कहिले अधिक तरलतामा डुब्ने र कहिले अचानक कर्जा रोकिने (Credit Crunch) तीव्र चक्रमा घुमिरहनुका सरकारी खर्च–पात्रो र मौद्रिक कारण खोतल्दै स्थायित्वका उपाय लेख्नुहोस् ।',
      introduction:
        'तरलता र ब्याजदरमा आउने तीव्र उतारचढावले उद्योग–व्यवसायको दीर्घकालीन लगानी योजना अस्थिर बनाइदिन्छ ।',
      sections: [
        [
          '१. तरलता उतारचढावका मुख्य कारण',
          'असारमा एकै पटक थुप्रिने सरकारी विकास खर्च, पुस–चैत–असारमा करमार्फत एकल कोष खाता (TSA) मा पैसा तानिनु, रेमिट्यान्सको मौसमी गति र घरजग्गा कर्जाको उछाल ।',
        ],
        [
          '२. वित्तीय–मौद्रिक समन्वयबाट स्थायित्व उपाय',
          'वर्षैभरि समानुपातिक मासिक पुँजीगत खर्च सुनिश्चित गर्ने, अर्थ मन्त्रालय र राष्ट्र बैङ्कबीच दैनिक TSA नगद प्रवाह पूर्वानुमान समन्वय गर्ने तथा बैङ्कमा दीर्घकालीन ऋणपत्र स्रोत बढाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मासिक समानुपातिक सरकारी खर्च र TSA–राष्ट्र बैङ्क तरलता समन्वयले ब्याजदर अस्थिरता अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Linked Ashadh spending spikes and Poush/Chaitra tax drains into TSA to liquidity swings.', 'असार खर्च र त्रैमासिक कर निकासीसँग तरलता उतारचढाव जोडिएको ।'],
      ['Proposed even monthly capex execution, TSA-NRB cash forecasting, and bank debentures.', 'मासिक सन्तुलित खर्च, TSA–NRB समन्वय र दीर्घकालीन ऋणपत्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3023',
    subject: 'Alternative Capital Markets',
    marks: 5,
    sourceTitle: 'Specialized Investment Fund Rules 2075 & Diaspora Financing',
    sourcePath: ECON_PDF,
    en: {
      title: 'Private Equity, Venture Capital & Diaspora Bonds for Patient Productive Finance',
      question:
        'Commercial banks provide short-term working capital poorly suited to risky tech startups or 15-year hydro-tourism assets. Explain how Private Equity/Venture Capital (PE/VC) and Diaspora Foreign Employment Bonds broaden Nepal’s financial ecosystem.',
      introduction:
        'Relying almost exclusively on short-term bank deposits forces long-gestation enterprises into dangerous maturity mismatches.',
      sections: [
        [
          '1. Role of PE/VC & Specialized Investment Funds (SIFs)',
          'Under SEBON’s Specialized Investment Fund Rules 2075, regulated PE/VC funds supply patient equity alongside mentorship to scalable agritech, SaaS, and hydropower projects—bridging startups unable to offer bank land collateral.',
        ],
        [
          '2. Fixing Diaspora Bond & Exit-Market Bottlenecks',
          'Foreign Employment Saving Bonds historically suffered poor uptake due to low interest and clunky NRB paper forms; relaunch mobile-app *Diaspora Infrastructure Bonds* paying competitive market yields via Nagarik App/ConnectIPS while letting pension funds (EPF/SSF) allocate ~5% into licensed SEBON PE/VC funds.',
        ],
      ],
      conclusion:
        'Digitizing diaspora bonds and unlocking institutional EPF/SSF capital into regulated PE/VC builds deep patient equity.',
    },
    ne: {
      title: 'प्राइभेट इक्विटी (PE/VC) र वैदेशिक रोजगार बन्डमार्फत दीर्घकालीन उत्पादक पुँजी',
      question:
        'वाणिज्य बैङ्कको अल्पकालीन कर्जा जोखिमपूर्ण स्टार्टअप र दीर्घकालीन परियोजनाका लागि अपर्याप्त हुने सन्दर्भमा विशिष्टीकृत लगानी कोष (PE/VC) र वैदेशिक रोजगार बन्डलाई कसरी प्रभावकारी बनाउन सकिन्छ, लेख्नुहोस् ।',
      introduction:
        'बैङ्किङ निक्षेपमाथिको एकल निर्भरता घटाउन जोखिम र दीर्घकालीन प्रतिफल सहन सक्ने इक्विटी र बन्ड बजारको विस्तार अपरिहार्य छ ।',
      sections: [
        [
          '१. विशिष्टीकृत लगानी कोष नियमावली २०७५ र PE/VC',
          'धितोपत्र बोर्ड (SEBON) द्वारा इजाजतप्राप्त PE/VC कोषले जग्गा धितोबिना नै उच्च–सम्भावना भएका आईटी, कृषि–प्रशोधन र ऊर्जा उद्योगमा इक्विटी पुँजी र व्यावसायिक मार्गदर्शन दिन्छन् ।',
        ],
        [
          '२. वैदेशिक रोजगार बन्ड र संस्थागत पुँजी सुधार',
          'कम ब्याज र कागजी झन्झटले नबिकेको वैदेशिक रोजगार बन्डलाई मोबाइल एपबाटै किनबेच मिल्ने र प्रतिस्पर्धी ब्याज दिने *डायस्पोरा पूर्वाधार बन्ड* का रूपमा ल्याउने तथा सञ्चय कोष/SSF को सानो अंश इजाजतप्राप्त PE/VC मा खुला गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल प्रवासी बन्ड र पेन्सन कोषको नियन्त्रित PE/VC लगानीले दिगो उद्यम पुँजी निर्माण गर्दछन् ।',
    },
    rubric: [
      ['Referenced SEBON SIF Rules 2075 and why short-term bank loans fail high-growth/long projects.', 'SEBON SIF नियमावली २०७५ र अल्पकालीन बैङ्क ऋणको सीमा स्पष्ट गरिएको ।'],
      ['Proposed mobile-app Diaspora Infrastructure Bonds and allowing EPF/SSF PE/VC allocations.', 'मोबाइल प्रवासी बन्ड र पेन्सन कोषको PE/VC लगानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3024',
    subject: 'Informal Economy & Formalization',
    marks: 5,
    sourceTitle: 'Economic Census, NLFS & Informal Sector Studies',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Formalizing Nepal’s Shadow Economy Through Simple Digital Taxation & Positive Incentives',
      question:
        'Roughly 35%–40% of Nepal’s economic output and ~60%+ of non-farm enterprises operate informally outside tax, labor, and credit systems. Explain why punitive raids fail and design an incentive-driven formalization package.',
      introduction:
        'Informal traders stay hidden not purely out of tax evasion, but because registration fees, multi-desk renewals, and intimidating tax audits outweigh perceived benefits.',
      sections: [
        [
          '1. Why Punitive Enforcement Alone Fails',
          'Sudden tax raids drive cash micro-traders deeper underground or invite petty inspector bribes—while leaving millions of street vendors and micro-artisans barred from formal bank credit and social security.',
        ],
        [
          '2. Positive Incentive-Led Formalization ("Carrot Before Stick")',
          'Replace multi-office municipal/OCR/IRD registration with single mobile e-registration (PAN + Ward Certificate in 15 minutes), introduce ultra-simple flat presumptive digital micro-taxes for small turnover bands, and bundle formal PAN/QR registration directly with concessional micro-credit and SSF health/accident coverage.',
        ],
      ],
      conclusion:
        'Single-window digital registration tied to instant micro-credit and SSF access makes formalization profitable for small entrepreneurs.',
    },
    ne: {
      title: 'छाया अर्थतन्त्र (Shadow Economy) को औपचारिकीकरण: दण्डभन्दा प्रोत्साहन र सरल कर',
      question:
        'नेपालको करिब ३५–४०% आर्थिक कारोबार र ६०%+ साना व्यवसाय अनौपचारिक रहनुमा जटिल दर्ता–कर प्रक्रिया कारक छ । छापा मार्ने नीतिभन्दा प्रोत्साहन–मुखी औपचारिकीकरण प्याकेज प्रस्तुत गर्नुहोस् ।',
      introduction:
        'साना व्यवसायी कर तिर्न नचाहेर मात्र होइन, झन्झटिलो दर्ता, नवीकरण र कर लेखापरीक्षणको त्रासले अनौपचारिक क्षेत्रमै बस्न रुचाउँछन् ।',
      sections: [
        [
          '१. दण्डात्मक कारबाही मात्र असफल हुनाका कारण',
          'आकस्मिक छापा र जरिवानाले साना व्यवसायीलाई झन् नगद कारोबारमा लुकाउँछ र कर्मचारी बार्गेनिङ बढाउँछ, तर बैङ्क कर्जा वा सामाजिक सुरक्षाको लाभ दिँदैन ।',
        ],
        [
          '२. प्रोत्साहन–आधारित औपचारिकीकरण मोडल',
          '१५ मिनेटमा मोबाइलबाटै एकीकृत वडा–PAN दर्ता, साना कारोबारका लागि झन्झटमुक्त न्यूनतम एकमुष्ट डिजिटल कर तथा औपचारिक दर्ता हुनासाथ सहुलियत लघु–कर्जा र SSF स्वास्थ्य–दुर्घटना सुरक्षा मिल्ने प्याकेज ल्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकद्वार डिजिटल दर्तालाई सस्तो कर्जा र सामाजिक सुरक्षासँग जोड्दा साना उद्यमी स्वेच्छाले औपचारिक प्रणालीमा आउँछन् ।',
    },
    rubric: [
      ['Explained high compliance/renewal friction pushing ~35–40% GDP underground.', 'दर्ता–नवीकरण झन्झटले ~३५–४०% कारोबार अनौपचारिक रहेको विश्लेषण गरिएको ।'],
      ['Designed 15-min e-registration, simple presumptive micro-tax, and credit/SSF bundles.', 'सरल डिजिटल दर्ता, एकमुष्ट सूक्ष्म कर र कर्जा–SSF प्याकेज सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3025',
    subject: 'Price Stability & Supply Shocks',
    marks: 5,
    sourceTitle: 'Economic Survey & NRB CPI Inflation Reports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Impact of Global Commodity & Fuel Price Shocks on Nepal’s Imported Inflation',
      question:
        'As a net importer of petroleum, cooking oil inputs, fertilizers, and machinery, why can NRB interest-rate hikes alone fail to tame "imported cost-push inflation"? Outline supply-side buffers to cushion vulnerable Nepalese consumers.',
      introduction:
        'Monetary tightening slows excess demand, yet it cannot grow domestic diesel or neutralize global shipping spikes overnight.',
      sections: [
        [
          '1. Limits of Monetary Policy Against Cost-Push Imported Inflation',
          'When global crude oil, edible oil, or Indian export restrictions drive food and transport prices up (fuel cascades straight into Kathmandu vegetable trucks), aggressive NRB interest hikes choke domestic factories without cutting global freight costs.',
        ],
        [
          '2. Structural Supply-Side Shock Absorbers',
          'Buffer global price volatility by expanding domestic strategic food/fuel reserves, accelerating electric public buses and household induction cooking to replace imported diesel/LPG, boosting domestic edible-oilseed/grain yields, and enforcing Competition Act action against opportunistic domestic price-gouging when global prices fall.',
        ],
      ],
      conclusion:
        'Electrifying transport/cooking and maintaining strategic buffer stocks insulates Nepalese households far better than blunt interest hikes.',
    },
    ne: {
      title: 'विश्वव्यापी वस्तु तथा इन्धन मूल्य आघात र नेपालमा आयातित मुद्रास्फीति नियन्त्रण',
      question:
        'पेट्रोलियम, मल र औद्योगिक कच्चा पदार्थमा आयात–निर्भर नेपालमा बाह्य कारणले हुने "आयातित लागत–जनित मुद्रास्फीति" रोक्न राष्ट्र बैङ्कको ब्याजदर वृद्धि मात्र किन अपर्याप्त हुन्छ ? आपूर्ति–पक्षीय सुरक्षा उपाय लेख्नुहोस् ।',
      introduction:
        'बाह्य युद्ध वा निर्यात प्रतिबन्धका कारण इन्धन र खाद्यान्न महँगिँदा आन्तरिक कर्जा महँगो बनाएर मात्र मूल्यवृद्धि रोकिँदैन ।',
      sections: [
        [
          '१. लागत–जनित मूल्यवृद्धिमा मौद्रिक नीतिको सीमा',
          'डिजेल र कच्चा पदार्थ महँगिएर ढुवानी तथा तरकारीको भाउ बढ्दा ब्याजदर बढाएमा आन्तरिक उत्पादन झन् महँगिन्छ तर अन्तर्राष्ट्रिय भाउ घट्दैन ।',
        ],
        [
          '२. आपूर्ति–पक्षीय संरचनात्मक बफर उपाय',
          'रणनीतिक इन्धन र खाद्य भण्डारण क्षमता विस्तार, आयातित डिजेल–एलपी ग्यासको सट्टा विद्युतीय यातायात र इन्डक्सन चुलो प्रवर्द्धन, स्वदेशी तेलहन–खाद्यान्न उत्पादन वृद्धि तथा अन्तर्राष्ट्रिय भाउ घट्दा नघटाउने कार्टेलमाथि कडा कारबाही गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ऊर्जा विद्युतीकरण, रणनीतिक भण्डार र स्वदेशी कृषि उत्पादन वृद्धि नै आयातित मूल्यवृद्धिको दिगो कवच हुन् ।',
    },
    rubric: [
      ['Distinguished global cost-push imported inflation from excess domestic credit demand.', 'बाह्य लागत–जनित मुद्रास्फीति र आन्तरिक माग मुद्रास्फीति छुट्याइएको ।'],
      ['Recommended EV/induction energy shift, strategic food/fuel buffers, and anti-cartel enforcement.', 'विद्युतीकरण, रणनीतिक भण्डार र बजार अनुगमन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3026',
    subject: 'Evidence-Based Fiscal Governance',
    marks: 5,
    sourceTitle: 'Fiscal Procedures and Financial Accountability Act 2076',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Overly Optimistic Revenue Forecasts & Independent Fiscal Risk Reporting at MoF/NPC',
      question:
        'Every fiscal year, MoF’s annual budget announces ambitious 25%–30% revenue growth targets that collapse mid-year, forcing chaotic mini-budget cuts. Explain how an independent Parliamentary/Fiscal Council forecast fixes chronic budget over-optimism.',
      introduction:
        'Inflated revenue projections allow Finance Ministers to satisfy coalition demands on Budget Day—at the cost of broken vendor payments and frozen development works by winter.',
      sections: [
        [
          '1. Dysfunction of Politically Inflated Budget Ceilings',
          'Overestimating revenues on Jestha 15 masks true deficits inside legal borrowing caps, delays contractor bills during Q3–Q4 cash shortages, and erodes private-sector confidence when mid-year reviews slash budgets by 15%–20%.',
        ],
        [
          '2. Institutionalizing Credible Macroeconomic Forecasting',
          'Establish an independent statutory Parliamentary Budget Office (PBO) / Fiscal Council publishing transparent baseline GDP and tax-elasticity models before Jestha 15, require sensitivity/fiscal-risk disclosures (SOE guarantees, pension growth) in the Budget Speech, and impose real accountability when actual revenue falls >10% below forecast.',
        ],
      ],
      conclusion:
        'Independent baseline forecasting and mandatory Fiscal Risk Statements turn the Red Book into a reliable economic anchor.',
    },
    ne: {
      title: 'अति–आशावादी राजस्व अनुमान र स्वतन्त्र वित्तीय जोखिम प्रतिवेदन सुधार',
      question:
        'हरेक वर्ष जेठ १५ मा २५–३०% उच्च राजस्व वृद्धिको अनुमान राखेर बजेट बनाउने तर मध्यावधि समीक्षामा कटौती गर्नुपर्ने प्रवृत्तिले पार्ने असर विश्लेषण गर्दै स्वतन्त्र बजेट पूर्वानुमान संयन्त्रको आवश्यकता स्पष्ट पार्नुहोस् ।',
      introduction:
        'बजेटको आकार ठुलो देखाउन अवास्तविक राजस्व प्रक्षेपण गर्दा ठेकेदारको भुक्तानी रोकिने र विकास योजना अलपत्र पर्ने समस्या दोहोरिएको छ ।',
      sections: [
        [
          '१. राजनीतिक रूपमा बढाइएको बजेट सिलिङको असर',
          'अवास्तविक अनुमानले वैदेशिक–आन्तरिक ऋण सीमा ढाकछोप गर्दछ, पुस–माघपछि नगद अभावले बिल भुक्तानी अड्किन्छ र मध्यावधि कटौतीले बजार विश्वास घटाउँछ ।',
        ],
        [
          '२. विश्वसनीय समष्टिगत पूर्वानुमान सुधार',
          'जेठ १५ अघि कर–लोच (Tax Elasticity) मा आधारित स्वतन्त्र संसदीय बजेट कार्यालय (PBO) वा वित्तीय परिषद्को आधारभूत प्रक्षेपण प्रकाशित गर्ने, बजेटसँगै वित्तीय जोखिम प्रतिवेदन राख्ने र १०% भन्दा बढी अनुमान फेल भए समीक्षा बाध्यकारी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र आधारभूत पूर्वानुमान र पारदर्शी वित्तीय जोखिम प्रतिवेदनले वार्षिक बजेटलाई यथार्थपरक र विश्वसनीय बनाउँछन् ।',
    },
    rubric: [
      ['Exposed Jestha 15 revenue inflation causing Q3/Q4 contractor arrears and mid-year cuts.', 'अति–आशावादी अनुमानले भुक्तानी अड्किने र मध्यावधि कटौती हुने औँल्याइएको ।'],
      ['Proposed independent PBO/Fiscal Council forecasts and mandatory Fiscal Risk statements.', 'स्वतन्त्र PBO पूर्वानुमान र वित्तीय जोखिम प्रतिवेदन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3027',
    subject: 'Financial Sector Regulation',
    marks: 5,
    sourceTitle: 'NRB Directed Lending Guidelines & Banking Reform',
    sourcePath: ECON_PDF,
    en: {
      title: 'Transitioning From Rigid Directed-Lending Quotas to Risk-Based Productive Credit',
      question:
        'NRB mandates strict sectoral quotas requiring commercial banks to allocate ~15% to agriculture, ~10% to energy, and ~15% to MSMEs. Evaluate whether administrative quotas genuinely boost rural farms or encourage superficial "quota-padding," and chart a transition.',
      introduction:
        'Directed lending mandates steered bank capital away from pure import trade—yet rigid numerical quotas carry unintended misreporting and misallocation risks.',
      sections: [
        [
          '1. Achievements & Gaming of Directed Quotas',
          'Quotas helped finance domestic hydropower plants; however, banks lacking agricultural appraisal staff often relabel large urban cold-storage traders or agro-imports as "agriculture" (*quota-padding*) to dodge NRB fines while small hill farmers remain unserved.',
        ],
        [
          '2. Smart Risk-Based Transition & Sectoral Infrastructure',
          'Audit sectoral classifications strictly to stop urban trader relabeling, replace rigid bank-by-bank quotas gradually with *tradable priority-sector certificates* (letting rural cooperatives/specialized Agri-Dev Banks originate farm loans funded by urban banks), and match credit with cold chains and crop insurance.',
        ],
      ],
      conclusion:
        'Strict audit of quota-padding plus tradable priority-lending certificates direct money to real farmers more efficiently than blunt fines.',
    },
    ne: {
      title: 'तोकिएको क्षेत्रगत कर्जा कोटा (Directed Lending) बाट जोखिम–आधारित उत्पादनशील कर्जातर्फ',
      question:
        'राष्ट्र बैङ्कले कृषि (~१५%), ऊर्जा (~१०%) र साना उद्यम (~१५%) मा अनिवार्य कर्जा कोटा तोक्दा जलविद्युत्मा सकारात्मक प्रभाव परे पनि कागजी वर्गीकरण ("Quota Padding") को विकृति देखिएको छ । यसलाई व्यावहारिक रूपान्तरण कसरी गर्ने, लेख्नुहोस् ।',
      introduction:
        'आयात व्यापारबाट उत्पादनशील क्षेत्रमा कर्जा मोड्ने कोटा नीतिलाई अब सूक्ष्म लेखापरीक्षण र विशिष्टीकृत साझेदारीमार्फत परिष्कृत गर्न आवश्यक छ ।',
      sections: [
        [
          '१. निर्देशित कर्जा कोटाको उपलब्धि र दुरुपयोग',
          'ऊर्जामा पुँजी पुगे पनि कृषि मूल्याङ्कन दक्षता नभएका सहरकेन्द्रित बैङ्कहरूले जरिवाना छल्न ठुला खाद्य–व्यापारी वा आयातकर्तालाई समेत "कृषि कर्जा" मा देखाउने प्रवृत्ति छ ।',
        ],
        [
          '२. स्मार्ट संक्रमण र साझेदारी मोडल',
          'सहरी व्यापारीलाई कृषिमा गन्ने गलत वर्गीकरण रोक्न कडा अडिट गर्ने, सबै बैङ्कलाई एउटै कोटा थोपर्नुको सट्टा कृषि विकास बैङ्क र ग्रामीण संस्थामार्फत थोक–लघु कर्जा प्रवाह गरी *विनिमययोग्य प्राथमिकता क्षेत्र प्रमाणपत्र* प्रणाली अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कागजी कोटा दुरुपयोग रोक र थोक–विशेषज्ञ कर्जा साझेदारीले वास्तविक किसान र उत्पादकसम्म बैङ्क पुँजी पुर्‍याउँछ ।',
    },
    rubric: [
      ['Weighed hydro funding gains against trader relabeling/quota-padding in agriculture.', 'जलविद्युत् लाभ र कृषि कर्जा कागजी वर्गीकरण दुरुपयोग तौलिएको ।'],
      ['Proposed strict classification audits and tradable priority-sector certificates via agri specialists.', 'कडा वर्गीकरण अडिट र विनिमययोग्य प्रमाणपत्र प्रणाली सुझाइएको ।'],
    ],
  }),
];
