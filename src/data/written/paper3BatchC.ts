import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const ECON_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const PLAN16_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const FISCAL_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const PAPER_3_BATCH_C_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3055',
    subject: 'Agricultural Productivity & Structural Change',
    marks: 10,
    sourceTitle: 'Economic Survey FY 2082/83 & 16th Periodic Plan',
    sourcePath: ECON_PDF,
    en: {
      title: 'Breaking the Agriculture Productivity Trap: 24% GDP Share vs ~57% Workforce Share',
      question:
        'Over half of Nepal’s resident workforce remains tied to agriculture, yet farming contributes barely ~24% of GDP and Nepal imports massive volumes of rice, maize, and vegetables. Diagnose this productivity trap and outline a multi-pronged modernization strategy.',
      introduction:
        'Low per-worker agricultural output keeps millions of farm households poor while draining foreign exchange on imported basic foodstuffs.',
      sections: [
        [
          '1. Structural Roots of Low Agricultural Productivity',
          'Micro-fragmented landholdings (~0.5–0.6 ha average), monsoon-dependent rain-fed cropping on two-thirds of cultivated land, poor soil fertility, scarce farm mechanization, and weak extension support keep cereal yields far below regional peers.',
        ],
        [
          '2. Four-Track Modernization Strategy',
          '1) *Land Consolidation Without Dispossession*: Promote voluntary cooperative/contract land-pooling (*Chaklabandi*) keeping title ownership intact; 2) *Precision Water & Inputs*: Shift to solar drip/sprinkler hill irrigation and soil-card nutrient management; 3) *Scale-Appropriate Mechanization*: Deploy custom-hiring centers for mini-tillers, planters, and threshers; 4) *Direct Agro-Industrial Processing*: Link surplus pockets to domestic rice/maize mills and warehousing receipts.',
        ],
      ],
      conclusion:
        'Voluntary *Chaklabandi* pooling, custom-hiring mechanization, and year-round irrigation raise farm incomes while freeing surplus labor for industry.',
    },
    ne: {
      title: 'कृषि उत्पादकत्वको पासो: ५७% श्रमशक्ति तर २४% मात्र कुल गार्हस्थ्य उत्पादन योगदान',
      question:
        'देशको आधाभन्दा बढी श्रमशक्ति कृषिमा आबद्ध हुँदा पनि कृषिले GDP मा ~२४% मात्र योगदान दिने र चामल–मकै–तरकारीमा परनिर्भर बन्नुपर्ने संरचनात्मक कारण विश्लेषण गर्दै आधुनिकीकरणको चार–सूत्रीय रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रति–श्रमिक अत्यन्त न्यून कृषि उत्पादकत्वले किसानलाई गरिबीमा राखेको छ भने आधारभूत खाद्यान्न आयातले व्यापार घाटा चुल्याएको छ ।',
      sections: [
        [
          '१. न्यून कृषि उत्पादकत्वका संरचनात्मक जड',
          'औसत ०.५–०.६ हेक्टरमा खण्डीकृत जमिन, दुई–तिहाइ खेत आकासे पानीमै निर्भर, रासायनिक–जैविक सन्तुलन अभाव, यान्त्रिकीकरण कमी र कमजोर कृषि प्रसार सेवा ।',
        ],
        [
          '२. चार–आयामिक कृषि आधुनिकीकरण उपाय',
          '१) स्वामित्व नगुम्ने स्वैच्छिक चक्लाबन्दी र करार खेती; २) सौर्य लिफ्ट र थोपा सिँचाइसहित माटो–कार्ड मल व्यवस्थापन; ३) साना ट्र्याक्टर र थ्रेसरको कस्टम–हायरिङ केन्द्र; ४) कृषि–प्रशोधन उद्योग र गोदाम रसिद वित्तसँग सिधा आबद्धता ।',
        ],
      ],
      conclusion:
        'स्वैच्छिक चक्लाबन्दी, कस्टम–हायरिङ यान्त्रिकीकरण र बाह्रै महिना सिँचाइले कृषि आय र उत्पादकत्व दोब्बर बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed 0.5–0.6 ha fragmentation, rain-fed dependence, and low per-worker yields.', 'जमिन खण्डीकरण, आकासे सिँचाइ र न्यून प्रति–श्रमिक उत्पादकत्व पहिचान गरिएको ।'],
      ['Presented Chaklabandi pooling, custom-hiring mechanization, irrigation, and processing links.', 'चक्लाबन्दी, कस्टम–हायरिङ, सिँचाइ र प्रशोधन आबद्धता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3056',
    subject: 'Water Infrastructure & Irrigation',
    marks: 5,
    sourceTitle: 'National Pride Irrigation Projects & 16th Plan Water Targets',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Year-Round Irrigation Delays: Completing Sikta, Bheri-Babai & Scaling Hill Lift Systems',
      question:
        'Multi-billion National Pride irrigation projects like Sikta, Babai, and Rani-Jamara-Kulariya suffer decade-long delays and canal collapses, leaving Terai and hill farmers monsoon-dependent. Propose turnaround fixes and hill micro-irrigation alternatives.',
      introduction:
        'Without water hitting farmers’ fields year-round, fertilizer and improved seeds fail to deliver third-crop rice or winter vegetable surpluses.',
      sections: [
        [
          '1. Causes of Mega-Canal Failures & Command-Area Gaps',
          'Dispersive problematic soils (Sikta West canal breaches), missing secondary/tertiary branch canals delaying water delivery even after headworks finish, and slow river-diversion TBM/powerhouse integration at Bheri-Babai.',
        ],
        [
          '2. Parallel Turnaround: Branch Completion + Hill Solar Lift',
          'Prioritize finishing tertiary distribution channels and Water User Association (WUA) management before opening new mega-canals; simultaneously scale fast-gestation solar-powered river-lift and pond-recharge micro-irrigation across dry mid-hill terraces.',
        ],
      ],
      conclusion:
        'Completing tertiary branch networks alongside rapid hill solar-lift schemes delivers immediate year-round irrigation.',
    },
    ne: {
      title: 'बाह्रै महिना सिँचाइ विस्तार: सिक्टा, भेरी–बबई ढिलाइ सुधार र पहाडी लिफ्ट सिँचाइ',
      question:
        'सिक्टा, बबई र रानी–जमरा–कुलरियाजस्ता राष्ट्रिय गौरवका सिँचाइ आयोजना दशकौँ अल्झिरहने समस्याका कारण खोतल्दै मुख्य नहरसँगै शाखा नहर र पहाडी सौर्य लिफ्ट सिँचाइ विस्तारको कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'मुहान तयार भए पनि किसानको खेतसम्म कुलो नपुग्दा र पहाडी टारमा पानी उकाल्न नसक्दा वर्षमा तीन बाली लगाउने लक्ष्य अधुरो छ ।',
      sections: [
        [
          '१. ठुला सिँचाइ आयोजना अड्किनुका कारण',
          'सिक्टाको घुलनशील माटो भत्कने प्राविधिक त्रुटि, मुख्य नहर बने पनि शाखा–प्रशाखा नहर नबन्नु र भेरी–बबई पावरहाउस–नहर समन्वय ढिलाइ ।',
        ],
        [
          '२. शाखा नहर र पहाडी सौर्य लिफ्ट सिँचाइ समाधान',
          'नयाँ ठुला आयोजना थप्नुअघि निर्माणाधीन आयोजनाका शाखा नहर र जल उपभोक्ता संस्था (WUA) सम्पन्न गर्ने तथा सुक्खा पहाडी टारमा छिटो प्रतिफल दिने नदी–सौर्य लिफ्ट र प्लास्टिक पोखरी सिँचाइ विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'शाखा नहर निर्माणलाई प्राथमिकता र पहाडी सौर्य–लिफ्ट प्रविधिले वर्षैभरि सिँचाइ लक्ष्य छिटो पूरा गर्दछन् ।',
    },
    rubric: [
      ['Identified Sikta dispersive soils, unfinished tertiary canals, and Bheri-Babai delays.', 'सिक्टा माटो समस्या र अपूरा शाखा नहर पहिचान गरिएको ।'],
      ['Prioritized tertiary branch networks with WUAs plus fast hill solar-lift micro-irrigation.', 'शाखा नहर–WUA सम्पन्नता र पहाडी सौर्य–लिफ्ट सिँचाइ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3057',
    subject: 'High-Value Niche Agriculture',
    marks: 5,
    sourceTitle: 'Nepal Trade Integration Strategy (NTIS) & Agri Export Policy',
    sourcePath: ECON_PDF,
    en: {
      title: 'High-Value Niche Crops: Elevating Orthodox Tea, Cardamom, Coffee & Kiwifruit Exports',
      question:
        'Nepal holds natural agro-climatic monopoly niches in Himalayan Orthodox Tea, Large Cardamom (*Alaichi*), Specialty Arabica Coffee, Kiwifruit, and Avocado—yet exports face Indian sanitary barriers and raw bulk discounts. Design a value-chain upgrade.',
      introduction:
        'Competing with automated Indian/Chinese plains on wheat or rice is harder for mountain farmers than capturing premium global margins in specialty hill crops.',
      sections: [
        [
          '1. Value-Chain Bottlenecks for Niche Crops',
          'Farmers sell raw ungraded *Alaichi* and bulk green leaf to middlemen at low prices, lack accredited SPS/pesticide-residue labs in eastern/western corridors, and struggle with irregular quality curing and packaging.',
        ],
        [
          '2. Branding, Accredited Testing & Direct Global B2B Links',
          'Establish internationally accredited (ISO 17025) pesticide/SPS labs in Jhapa, Birgunj, and Nepalgunj recognized mutually by India/EU; enforce standardized clean dryers and cooperative grading; and market origin-certified "Nepal Himalaya Specialty" directly via specialty tea/coffee auctions rather than Indian bulk re-packaging.',
        ],
      ],
      conclusion:
        'Accredited SPS testing, modern curing, and direct origin branding triple farmer prices on mountain specialty crops.',
    },
    ne: {
      title: 'उच्च–मूल्य कृषि विविधीकरण: अर्थोडक्स चिया, अलैँची, कफी र किबीको निर्यात स्तरोन्नति',
      question:
        'अर्थोडक्स चिया, अलैँची, अर्ग्यानिक कफी र किबी–एभोकाडोमा नेपालको विशिष्ट भौगोलिक लाभ भए पनि कच्चा थोक बिक्री र क्वारेन्टिन (SPS) अवरोधले उचित मूल्य पाउन सकेको छैन । मूल्य शृङ्खला सुधारको योजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'धान–गहुँमा समथर बजारसँग मूल्य प्रतिस्पर्धा गर्नुभन्दा हिमाली–पहाडी विशिष्ट उच्च–मूल्य बालीमा ब्रान्डिङ र गुणस्तर थप्दा किसान र देश दुवैलाई उच्च लाभ मिल्दछ ।',
      sections: [
        [
          '१. उच्च–मूल्य बालीका अवरोधहरू',
          'ग्रेडिङ र आधुनिक सुकाउने प्रविधि (Dryer) अभावमा कच्चा थोक बिक्री, पूर्व–पश्चिम नाकामा अन्तर्राष्ट्रिय मान्यताप्राप्त विषादी/SPS प्रयोगशाला नहुनु र भारतीय व्यापारीको भरमा पुनः–प्याकेजिङ हुनु ।',
        ],
        [
          '२. परीक्षण प्रयोगशाला र प्रत्यक्ष विश्व बजार ब्रान्डिङ',
          'झापा, वीरगन्ज र नेपालगन्जमा भारत–युरोपद्वारा पारस्परिक मान्यताप्राप्त ISO 17025 प्रयोगशाला सञ्चालन गर्ने, सहकारीस्तरमै आधुनिक प्रशोधन–प्याकेजिङ गर्ने तथा "नेपाल हिमालय स्पेसियालिटी" ब्रान्डमा सिधा विश्व ई–बजार र लिलामीमा पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मान्यताप्राप्त प्रयोगशाला, आधुनिक प्रशोधन र सिधा उत्पत्ति–ब्रान्डिङले पहाडी विशिष्ट बालीको निर्यात मूल्य कई गुणा बढाउँछ ।',
    },
    rubric: [
      ['Identified bulk middlemen discounts, poor curing, and lacking accredited SPS labs.', 'कच्चा बिक्री, सुकाउने प्रविधि र SPS प्रयोगशाला अभाव पहिचान गरिएको ।'],
      ['Proposed mutually accredited ISO 17025 labs, cooperative grading, and direct specialty branding.', 'मान्यताप्राप्त प्रयोगशाला, ग्रेडिङ र सिधा ब्रान्डिङ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3058',
    subject: 'Agri-R&D & Food Sovereignty',
    marks: 5,
    sourceTitle: 'National Seed Vision 2025 & NARC Reforms',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Seed Sovereignty, Hybrid Vegetable Dependency & Reforming Agricultural Research (NARC)',
      question:
        'Over 85% of commercial vegetable seeds and rising shares of hybrid maize/rice planted in Nepal are imported from multinationals—threatening farmer seed sovereignty while NARC struggles with vacant scientist posts. Propose urgent reforms.',
      introduction:
        'Whoever controls resilient high-yielding seed varieties controls national food security and climate adaptation.',
      sections: [
        [
          '1. Hybrid Dependency & NARC Institutional Decline',
          'Nepal Agricultural Research Council (NARC) suffers chronic underfunding (<0.3% of Agri GDP), rigid civil-service-like delays in recruiting breeders, and slow variety-release trials—forcing commercial farmers toward expensive imported F1 hybrids that cannot be saved.',
        ],
        [
          '2. Revitalizing NARC & Domestic Seed Enterprise Chains',
          'Grant NARC genuine research autonomy and outcome-linked breeder incentives, accelerate drought/flood-tolerant domestic hybrid and open-pollinated seed breeding, license private Nepalese seed companies via *Breeder–Foundation–Certified* royalty partnerships, and build Community Seed Banks preserving indigenous mountain landraces (*Jumli Marshi*, *Anadi*).',
        ],
      ],
      conclusion:
        'Autonomous well-funded NARC breeding paired with domestic private seed multipliers restores seed sovereignty.',
    },
    ne: {
      title: 'बीउ सम्प्रभुता, वर्णशङ्कर (Hybrid) बीउ निर्भरता र कृषि अनुसन्धान परिषद् (NARC) सुधार',
      question:
        'व्यावसायिक तरकारी र मकै–धानका ८५%+ हाइब्रिड बीउ आयातमा निर्भर हुँदा किसानको बीउ सम्प्रभुता जोखिममा परेको र NARC जनशक्ति–बजेट अभावमा सुस्ताएको छ । स्वदेशी बीउ उत्पादन र अनुसन्धान सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'जलवायु–अनुकूल र उच्च उत्पादकत्व दिने स्वदेशी बीउ विकास गर्न नसके खाद्य सम्प्रभुता र किसानको उत्पादन लागत सधैँ विदेशी कम्पनीको हातमा रहन्छ ।',
      sections: [
        [
          '१. हाइब्रिड परनिर्भरता र NARC को कमजोरी',
          'कृषि GDP को ०.३% भन्दा कम शोध बजेट, वैज्ञानिक दरबन्दी रिक्तता र नयाँ जात प्रमाणीकरणमा वर्षौँ लाग्दा किसान दोहोरो प्रयोग नहुने महँगो विदेशी F1 हाइब्रिड बीउ किन्न बाध्य छन् ।',
        ],
        [
          '२. NARC स्वायत्तता र स्वदेशी बीउ गुणन शृङ्खला',
          'NARC लाई वैज्ञानिक भर्ती–अनुसन्धान स्वायत्तता र रोयल्टी प्रोत्साहन दिने, सुक्खा–डुबान सहने स्वदेशी हाइब्रिड जात विकास गर्ने, स्वदेशी निजी बीउ कम्पनीसँग प्रजनन–मूल बीउ साझेदारी गर्ने र जुम्ली मार्सी–अनादीजस्ता रैथाने जात जोगाउन सामुदायिक बीउ बैङ्क विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सक्षम र स्वायत्त NARC अनुसन्धान तथा स्वदेशी निजी बीउ गुणन शृङ्खलाले राष्ट्रिय बीउ आत्मनिर्भरता कायम गर्दछन् ।',
    },
    rubric: [
      ['Linked <0.3% NARC funding/vacancies to 85%+ imported hybrid vegetable seed dependency.', 'NARC शोध कमजोरी र आयातित हाइब्रिड बीउ निर्भरता जोडिएको ।'],
      ['Proposed NARC autonomy, domestic seed-company foundation licensing, and community seed banks.', 'NARC स्वायत्तता, स्वदेशी बीउ साझेदारी र सामुदायिक बीउ बैङ्क सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3059',
    subject: 'Soil Health & Sustainable Farming',
    marks: 5,
    sourceTitle: 'National Soil Policy & Pragmatic Organic Transition',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Soil Acidification, Unbalanced Urea Use & Pragmatic Mountain Organic Transition',
      question:
        'Decades of unbalanced nitrogen-heavy chemical urea application have acidified Terai and mid-hill soils while sudden bans on chemicals without bio-inputs risk yield collapse (Sri Lanka lesson). Chart a pragmatic soil-health and niche-organic roadmap.',
      introduction:
        'Depleted soil organic matter (<1%–2% across Terai belts) reduces fertilizer response efficiency even when subsidized imports rise.',
      sections: [
        [
          '1. Soil Degradation & Pitfalls of Abrupt Chemical Bans',
          'Subsidizing urea disproportionately relative to DAP/potash and micronutrients drives nutrient mining and soil pH acidification; yet abrupt blanket organic decrees (like Karnali symbolic bans without bio-fertilizer supply) risk output drops and smuggling.',
        ],
        [
          '2. Integrated Plant Nutrient Management (IPNM) & Phased Organic Zones',
          'Subsidize agricultural lime (*Krishi Chuna*) and municipal compost/vermicompost alongside balanced NPK fertilizers guided by mobile soil-testing vans; reserve strict certified organic conversion strictly for high-premium hill exports (tea, coffee, herbs, apples) backed by domestic bio-pesticide labs.',
        ],
      ],
      conclusion:
        'Soil-test-based balanced IPNM in Terai grain baskets paired with certified organic mountain niches protects both yields and exports.',
    },
    ne: {
      title: 'माटो अम्लीयपन, असन्तुलित युरिया प्रयोग र व्यावहारिक प्राङ्गारिक रूपान्तरण',
      question:
        'युरियामा आधारित असन्तुलित रासायनिक मलले माटो अम्लीय र रुखो बन्दै गएको छ तर विकल्पबिनै हठात् प्रतिबन्ध लगाउँदा उत्पादन घट्ने (श्रीलङ्का पाठ) जोखिम छ । सन्तुलित माटो स्वास्थ्य र प्राङ्गारिक नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'माटोमा जैविक पदार्थ र सूक्ष्म पोषण घट्दै जाँदा जति रासायनिक मल हाले पनि उत्पादकत्व नबढ्ने अवस्था आइरहेको छ ।',
      sections: [
        [
          '१. माटो ह्रास र हठात् प्रतिबन्धका जोखिम',
          'नाइट्रोजन (युरिया) मा मात्र उच्च अनुदानले पोटास–सूक्ष्म तत्त्व असन्तुलन र अम्लीयपन बढाएको छ; तर जैविक मल–विषादी र तयारीबिनाको एकैचोटि प्राङ्गारिक घोषणाले खाद्यान्न उत्पादन घटाउँछ ।',
        ],
        [
          '२. एकीकृत पोषण (IPNM) र लक्षित पहाडी प्राङ्गारिक क्षेत्र',
          'घुम्ती माटो परीक्षण भ्यानका आधारमा कृषि चुन, कम्पोस्ट र सन्तुलित मल वितरण गर्ने तथा अन्न भण्डार तराईमा IPNM अपनाउँदै निर्यातमुखी पहाडी चिया–कफी–जडीबुटी–स्याउ पकेटमा मात्र चरणबद्ध प्रमाणित प्राङ्गारिक नीति लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तराईमा सन्तुलित एकीकृत पोषण र पहाडका उच्च–मूल्य बालीमा प्रमाणित प्राङ्गारिक खेती नै व्यावहारिक मार्ग हो ।',
    },
    rubric: [
      ['Warned against both unbalanced urea acidification and abrupt unprepared chemical bans.', 'युरिया असन्तुलन र तयारीबिनाको प्रतिबन्ध दुवै जोखिम सन्तुलन गरिएको ।'],
      ['Proposed mobile soil testing, agricultural lime, IPNM, and niche hill organic certification.', 'माटो परीक्षण, कृषि चुन, IPNM र पहाडी विशिष्ट प्राङ्गारिक प्रमाणीकरण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3060',
    subject: 'Livestock & Veterinary Governance',
    marks: 5,
    sourceTitle: 'Economic Survey & MoALD Livestock Health Reports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Dairy & Meat Self-Sufficiency: Tackling Lumpy Skin Disease, FMD & Fodder Deficits',
      question:
        'Livestock contributes over a quarter of Nepal’s agricultural GDP—yet recent Lumpy Skin Disease (LSD) outbreaks killed tens of thousands of cattle while cross-border milk "holidays" and expensive feed hurt dairy farmers. Design resilient livestock policies.',
      introduction:
        'Achieving true dairy, egg, and meat self-sufficiency requires robust veterinary disease surveillance and cheaper domestic balanced fodder.',
      sections: [
        [
          '1. Vulnerabilities Across Nepal’s Livestock Sector',
          'Weak border livestock quarantine allowed Lumpy Skin Disease and Foot-and-Mouth Disease (FMD) to sweep districts before emergency vaccines arrived; high imported maize/soymeal feed costs make Nepali milk uncompetitive against subsidized Indian dairy smuggled across porous borders.',
        ],
        [
          '2. Bio-Security, Fodder Silage & Dairy Value-Addition',
          'Operationalize domestic vaccine production at Veterinary Vaccine Laboratory alongside pre-monsoon mass LSD/FMD vaccination camps; promote year-round fodder crops, silage, and crop-residue enrichment to cut feed costs 30%; and expand UHT/milk-powder/cheese drying plants (DDC + private) eliminating seasonal "milk holidays."',
        ],
      ],
      conclusion:
        'Preventive vaccination biosecurity, silage fodder expansion, and UHT/powder drying stabilize dairy farmers’ incomes year-round.',
    },
    ne: {
      title: 'पशुपालन र दुग्ध आत्मनिर्भरता: लम्पी स्किन, खोरेत नियन्त्रण र दाना–घाँस व्यवस्थापन',
      question:
        'कृषि GDP मा एक–चौथाइभन्दा बढी योगदान दिने पशुपालन क्षेत्र लम्पी स्किन/खोरेत महामारी, महँगो आयातित दाना र "मिल्क होलिडे" बाट थलिएको छ । दिगो पशु–स्वास्थ्य र दुग्ध मूल्य शृङ्खला सुधार लेख्नुहोस् ।',
      introduction:
        'मासु, अण्डा र दूधमा वास्तविक आत्मनिर्भरता टिकाउन खोप सुरक्षा, स्वदेशी पोषणयुक्त घाँस र सिजनल दूध प्रशोधन क्षमता अनिवार्य छन् ।',
      sections: [
        [
          '१. पशुपालन क्षेत्रका मुख्य सङ्कट',
          'नाका क्वारेन्टिन कमजोरीले लम्पी स्किन र खोरेत महामारी फैलिनु, आयातित मकै–भटमास दानाले उत्पादन लागत महँगिनु र प्रशोधन क्षमता अभावमा किसानको दूध नबिक्ने समस्या छ ।',
        ],
        [
          '२. जैविक सुरक्षा, साइलेज घाँस र प्रशोधन समाधान',
          'स्वदेशी खोप प्रयोगशाला सुदृढ गरी मनसुनअघि नै सामूहिक खोप अभियान चलाउने, हरियो घाँस–साइलेज र पराल उपचारबाट दाना लागत घटाउने तथा UHT दूध, धुलो दूध र चिज कारखाना विस्तार गरी मिल्क होलिडे सधैँका लागि अन्त्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्व–खोप जैविक सुरक्षा, स्वदेशी साइलेज दाना र दुग्ध विविधीकरण कारखानाले पशुपालक किसानलाई सुरक्षित बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed quarantine gaps (LSD/FMD), imported feed cost inflation, and milk holidays.', 'क्वारेन्टिन कमजोरी, दाना महँगी र मिल्क होलिडे पहिचान गरिएको ।'],
      ['Proposed domestic vaccine scaling, pre-monsoon camps, silage fodder, and UHT/powder plants.', 'स्वदेशी खोप, साइलेज घाँस र धुलो दूध/UHT प्रशोधन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3061',
    subject: 'Agribusiness & Value Chains',
    marks: 5,
    sourceTitle: 'Contract Farming Model & Agricultural Marketing Policy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Contract Farming & Outgrower Models: Balancing Farmer Protection With Agribusiness Scale',
      question:
        'How can legally enforceable Contract Farming and Outgrower Agreements link small Nepali growers with breweries, dairy processors, and sugar mills—preventing both delayed mill payments (like sugarcane arrears) and farmer side-selling?',
      introduction:
        'Smallholders lack assured buyers while processors struggle with inconsistent raw quality; fair contract farming aligns incentives when backed by escrow protection.',
      sections: [
        [
          '1. Causes of Contract Breakdown in Nepal',
          'Chronic multi-year payment delays by sugar mills wrecked sugarcane farmers’ trust, while fluctuating harvest prices tempt growers to breach informal verbal agreements and sell elsewhere when spot prices spike.',
        ],
        [
          '2. Enforcing Fair Standard Contracts & Escrow Payments',
          'Enact a balanced *Model Contract Farming Framework* overseen by municipal agriculture desks featuring transparent quality grading, input/technical support from buyers, mandatory bank escrow/LC payment guarantees settling farmers within 15 days of delivery, and flexible floor-plus-bonus pricing preventing side-selling.',
        ],
      ],
      conclusion:
        '15-day escrow payment protections and transparent floor-plus-bonus contracts turn contract farming into win-win agribusiness growth.',
    },
    ne: {
      title: 'करार खेती (Contract Farming) र आउटग्रोअर मोडल: किसान संरक्षण र औद्योगिक कच्चा पदार्थ',
      question:
        'उखु किसानको बक्यौताजस्ता तितो अनुभव दोहोरिन नदिई साना किसानलाई कृषि प्रशोधन उद्योगसँग जोड्ने न्यायपूर्ण "करार खेती" का कानुनी र भुक्तानी सुरक्षा सर्तहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'साना किसानलाई सुनिश्चित बजार र उद्योगलाई एकरूप कच्चा पदार्थ उपलब्ध गराउन विश्वासिलो र कानुनी रूपमा बाध्यकारी करार खेती आवश्यक छ ।',
      sections: [
        [
          '१. नेपालमा करार खेती असफल हुनाका कारण',
          'चिनी मिलबाट वर्षौँ भुक्तानी नपाउनु, गुणस्तर मापदण्डमा मनपरी हुनु र बजार भाउ बढ्दा किसानले अन्यत्र बेच्ने (Side-Selling) अनौपचारिक अभ्यास ।',
        ],
        [
          '२. १५–दिने एस्क्रो भुक्तानी र नमुना करार सुधार',
          'पालिका कृषि शाखामा दर्ता हुने *नमुना करार खेती ढाँचा* लागू गरी उद्योगबाट बीउ–प्रविधि सहयोग, फसल बुझाएको १५ दिनभित्र अनिवार्य बैङ्क एस्क्रो भुक्तानी ग्यारेन्टी तथा न्यूनतम आधार मूल्यसँगै बजार बोनस सूत्र तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एस्क्रो भुक्तानी ग्यारेन्टी र पारदर्शी आधार–प्लस–बोनस सूत्रले किसान र उद्योग दुवैलाई करार खेतीमा सुरक्षित राख्दछन् ।',
    },
    rubric: [
      ['Addressed dual breaches: sugar-mill payment arrears and grower side-selling.', 'उखु बक्यौता र किसानबाट हुने करार उल्लङ्घन दुवै समस्या औँल्याइएको ।'],
      ['Recommended municipal-registered model contracts, 15-day bank escrow, and floor+bonus pricing.', 'पालिका दर्ता करार, १५ दिने एस्क्रो भुक्तानी र आधार–बोनस मूल्य सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3062',
    subject: 'Forest Economy & MAPs',
    marks: 5,
    sourceTitle: 'NTIS Non-Timber Forest Products (NTFPs) & Jadibuti Strategy',
    sourcePath: ECON_PDF,
    en: {
      title: 'Medicinal & Aromatic Plants (*Jadibuti*): Moving From Raw Bulk Exports to Value-Added Extracts',
      question:
        'Nepal exports high-demand Himalayan *Jadibuti* (*Yarsagumba*, *Chiraito*, *Timur*, *Jatamansi*, essential oils)—mostly raw in sacks to India and China—capturing under 15% of final global retail value. Design a *Jadibuti* processing and CITES-compliant export strategy.',
      introduction:
        'Raw mountain herbs collected precariously in Karnali and eastern hills enrich foreign essential-oil and pharma blenders unless domestic extraction matures.',
      sections: [
        [
          '1. Leakage Across Raw *Jadibuti* Value Chains',
          'Over-harvesting before seed maturity depletes wild stocks, multi-tier district forest permits (*Chhodpuji*) delay perishable loads, and near-zero GMP extraction labs force raw bulk exports.',
        ],
        [
          '2. Regional Extraction Parks & Sustainable Cultivation',
          'Upgrade Herbs Production and Processing Company (HPPCL) and private GMP/steam-distillation clusters in Nepalgunj, Surkhet, and Biratnagar to export standardized essential oils and herbal APIs; simplify single digital transit permits for cultivated vs wild CITES species; and scale farmer domestication of *Timur/Chiraito/Amala* on marginal community forest land.',
        ],
      ],
      conclusion:
        'GMP extraction hubs, single digital cultivation permits, and domestic herbal distillation triple foreign exchange from Nepal’s biodiversity.',
    },
    ne: {
      title: 'जडीबुटी तथा गैर–काष्ठ वन पैदावार (MAPs): कच्चा निकासीबाट प्रशोधित सारतत्त्व निर्यात',
      question:
        'यार्सागुम्बा, चिराइतो, टिमुर र जटामसीजस्ता बहुमूल्य नेपाली जडीबुटी बोरामा कच्चा निकासी हुँदा अन्तिम मूल्यको १५% मात्र देशमा रहन्छ । दिगो खेती, प्रशोधन उद्योग र सहज व्यापार नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'हिमाली र पहाडी जडीबुटीमा रहेको प्राकृतिक एकाधिकारलाई स्वदेशी प्रशोधन र गुणस्तरीय तेल–अर्क उत्पादनमा बदल्न सके ठुलो हरित निर्यात उद्योग बन्दछ ।',
      sections: [
        [
          '१. कच्चा जडीबुटी व्यापारका कमजोरी',
          'अपरिपक्व सङ्कलनले लोप हुने जोखिम, झन्झटिलो जिल्ला छोडपुर्जी र CITES प्रक्रिया तथा GMP प्रशोधन प्रयोगशाला अभावमा सस्तोमा कच्चा बिक्री ।',
        ],
        [
          '२. प्रशोधन पार्क र व्यावसायिक खेती प्रवर्द्धन',
          'नेपालगन्ज, सुर्खेत र विराटनगरमा निजी–सरकारी (HPPCL) GMP डिस्टिलेसन र अर्क प्रशोधन क्लस्टर चलाउने, खेती गरिएको जडीबुटीमा डिजिटल एकद्वार निकासी सहज बनाउने र सामुदायिक वनको खाली भागमा टिमुर–चिराइतो व्यावसायिक खेती गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वदेशी GMP प्रशोधन, सहज खेती–निकासी प्रणाली र दिगो सङ्कलनले जडीबुटी निर्यात मूल्य कई गुणा बढाउँछ ।',
    },
    rubric: [
      ['Critiqued <15% domestic value capture, unsustainable wild harvesting, and permit hurdles.', 'कच्चा बिक्रीको न्यून मूल्य, अवैध सङ्कलन र छोडपुर्जी अवरोध पहिचान गरिएको ।'],
      ['Proposed regional GMP extraction hubs, digital cultivated permits, and community cultivation.', 'GMP प्रशोधन केन्द्र, डिजिटल अनुमति र व्यावसायिक खेती सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3063',
    subject: 'Forestry & Sustainable Timber',
    marks: 10,
    sourceTitle: 'Forest Act 2076 & Scientific/Sustainable Forest Management',
    sourcePath: ECON_PDF,
    en: {
      title: 'Nepal’s Timber Import Paradox: Importing Foreign Wood Despite ~45% Forest Coverage',
      question:
        'With forests covering ~45% of Nepal’s territory and exemplary Community Forest User Groups (CFUGs), Nepal astonishingly spends billions annually importing timber, plywood, and furniture—while mature Sal trees rot on forest floors. Analyze this paradox and propose sustainable harvesting reforms.',
      introduction:
        'Conservation without scientific sustainable harvesting turns thriving forests into decaying deadwood traps while draining precious foreign exchange on imported wood.',
      sections: [
        [
          '1. Roots of the Timber Import Paradox',
          'Sweeping administrative felling bans and revoking Scientific Forest Management guidelines in 2077—sparked by fears of corruption—halted legal harvesting of mature and fallen trees; onerous multi-step transit permits (*Katan/Chhapan*) delay domestic sawmills, handing Nepal’s construction market to imported Malaysian/Indonesian timber and Chinese aluminum/UPVC substitutes.',
        ],
        [
          '2. Science-Based Sustainable Forest Management (SFM) & Timber Governance',
          'Replace rigid blanket moratoria with auditable *Sustainable Forest Management* led by CFUGs and Provincial Forest Directorates based on annual increment growth ceilings (harvesting strictly mature/fallen timber below regeneration rate); tag every legal log via RFID/QR chain-of-custody tracking from stump to sawmill to crush illegal smuggling; and nurture modern domestic seasoning/kiln-drying and engineered-wood SMEs.',
        ],
      ],
      conclusion:
        'Digital RFID log tracking paired with science-based CFUG sustainable harvesting turns Nepal from a timber importer into an eco-certified wood exporter.',
    },
    ne: {
      title: 'काठ आयात विरोधाभास: ४५% वन क्षेत्र भएर पनि अर्बौँको विदेशी काठ आयातको विडम्बना',
      question:
        'देशको करिब ४५% भूभाग वनले ढाकिँदा र सामुदायिक वन विश्वमै सफल हुँदासमेत जङ्गलमा बुढा सालका रुख कुहिने तर सहरमा मलेसियन–इन्डोनेसियन काठ आयात हुने विरोधाभास विश्लेषण गर्दै दिगो वन व्यवस्थापन सुधार लेख्नुहोस् ।',
      introduction:
        'संरक्षणको अर्थ परिपक्व रुख कुहाउनु होइन; वैज्ञानिक पुनरुत्पादन चक्रभित्र दिगो कटानी गरी स्वदेशी उद्योग र रोजगारी सिर्जना गर्नु हो ।',
      sections: [
        [
          '१. काठ आयात विरोधाभासका कारण',
          'अनियमितता रोक्ने नाममा वैज्ञानिक वन व्यवस्थापन खारेज र कटानी रोक्का गरिनु, ढलेपडेका काठ उठाउनै वर्षौँ लाग्ने झन्झटिलो कटान–छपान प्रक्रियाले स्वदेशी सःमिल मलेसियाली काठ र आल्मुनियम–UPVC तर्फ धकेलिएका छन् ।',
        ],
        [
          '२. दिगो वन व्यवस्थापन (SFM) र डिजिटल काठ ट्र्याकिङ',
          'वार्षिक वृद्धिदरभन्दा कम परिपक्व र ढलेपडेका रुख मात्र काटिने सामुदायिक वन र प्रादेशिक दिगो वन व्यवस्थापन कार्ययोजना लागू गर्ने, ठुट्टादेखि सःमिलसम्म RFID/QR डिजिटल ट्यागिङबाट तस्करी रोक्ने तथा स्वदेशी काठ सिजनिङ र फर्निचर उद्योग प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल RFID ट्र्याकिङ र वैज्ञानिक पुनरुत्पादन–आधारित दिगो कटानीले काठ आयात प्रतिस्थापन गरी हजारौँ हरित रोजगारी सिर्जना गर्दछ ।',
    },
    rubric: [
      ['Explained rotting mature timber alongside 2077 felling moratoria and permit bottlenecks.', 'कटानी रोक्का, जटिल छपान अनुमति र बुढा रुख कुहिने विरोधाभास स्पष्ट गरिएको ।'],
      ['Proposed regeneration-capped Sustainable Forest Management, RFID/QR log tracking, and kilns.', 'पुनरुत्पादन–सीमित SFM, RFID ट्र्याकिङ र स्वदेशी सिजनिङ उद्योग सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3064',
    subject: 'Energy Security & Storage Hydro',
    marks: 10,
    sourceTitle: 'Energy Development Roadmap 2081 & NEA Annual Report',
    sourcePath: ECON_PDF,
    en: {
      title: 'Monsoon Spill vs Winter Deficit: Accelerating Storage Reservoir Hydropower Projects',
      question:
        'Over 85% of Nepal’s operational hydropower consists of Run-of-River (RoR) plants whose generation plunges to ~30% in dry winter months—forcing costly winter electricity imports even as monsoon rivers spill wasted power. Evaluate Nepal’s transition toward storage reservoirs.',
      introduction:
        'Run-of-River projects fueled Nepal’s initial exit from load-shedding, yet seasonal hydrology imbalance now exposes industrial and domestic grids every winter.',
      sections: [
        [
          '1. Structural Seasonal Imbalance & Storage Bottlenecks',
          'Because only Kulekhani (~106 MW) offers true multi-season reservoir storage, NEA faces wet-season spill losses alongside dry-season evening peak deficits; meanwhile, mega-reservoirs (Budhigandaki 1,200 MW, Dudhkoshi 635 MW, Uttar Ganga) stall over multi-billion financing gaps, massive land acquisition, and resettlement costs.',
        ],
        [
          '2. Multi-Purpose Reservoir Economics & Viability Strategy',
          'Reclassify Budhigandaki and Dudhkoshi as *Multi-Purpose Basin Assets* valuing downstream irrigation, flood-control, fisheries, and tourism alongside peak-winter electricity; fund via blended Viability Gap Funding (infrastructure levy + DFI concessional debt + domestic EPF/CIT equity); and ensure fast transparent land compensation with project equity shares for displaced valley families.',
        ],
      ],
      conclusion:
        'Blended multi-purpose financing and fair equity-sharing resettlement unlock strategic storage reservoirs needed for winter energy sovereignty.',
    },
    ne: {
      title: 'बर्खामा बिजुली खेर, हिउँदमा आयात: जलाशययुक्त जलविद्युत् आयोजनाको अपरिहार्यता',
      question:
        'नेपालको ८५%+ जलविद्युत् नदी–प्रवाही (RoR) हुँदा हिउँदमा उत्पादन ३०% मा झरी आयात गर्नुपर्ने तर बर्खामा बिजुली खेर जाने असन्तुलन विश्लेषण गर्दै बुढीगण्डकी–दूधकोशीजस्ता जलाशययुक्त आयोजना अघि बढाउने वित्तीय र पुनर्वास मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'लोडसेडिङ अन्त्य गर्न नदी–प्रवाही आयोजना सफल भए पनि वर्षैभरि ऊर्जा आत्मनिर्भरता र उच्च–मूल्य हिउँदे विद्युत्‌का लागि जलाशययुक्त आयोजनाको विकल्प छैन ।',
      sections: [
        [
          '१. मौसमी असन्तुलन र जलाशय आयोजना अवरोध',
          'कुलेखानीबाहेक ठुलो जलाशय नहुँदा बर्खामा *Spill* र हिउँदमा महँगो भारतीय आयात गर्नुपरेको छ; यता बुढीगण्डकी (१,२०० मेवा) र दूधकोशी (६३५ मेवा) उच्च लागत, जग्गा अधिग्रहण र पुनर्वास जटिलताले अड्किएका छन् ।',
        ],
        [
          '२. बहु–उद्देश्यीय अर्थशास्त्र र मिश्रित लगानी मोडल',
          'जलाशय आयोजनालाई केवल बिजुली मात्र नभई तल्लो तटीय सिँचाइ, बाढी नियन्त्रण र पर्यटनसमेतको बहु–उद्देश्यीय लाभमा मूल्याङ्कन गर्ने; पूर्वाधार कर, विकास साझेदार सहुलियत ऋण र पेन्सन कोषको मिश्रित वित्त (VGF) जुटाउने तथा विस्थापित परिवारलाई पारदर्शी मुआब्जासँगै आयोजना सेयर प्रदान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बहु–उद्देश्यीय लागत–लाभ साझेदारी, मिश्रित वित्त र सेयर–सहितको मर्यादित पुनर्वासले जलाशययुक्त आयोजना निर्माण सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Contrasted 85%+ RoR seasonal ~30% winter drop against Kulekhani-only storage bottleneck.', '८५% RoR को हिउँदे गिरावट र एकल कुलेखानी निर्भरता स्पष्ट गरिएको ।'],
      ['Framed multi-purpose flood/irrigation benefits, blended VGF finance, and displaced equity shares.', 'बहु–उद्देश्यीय लाभ, मिश्रित वित्त र विस्थापितलाई सेयर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3065',
    subject: 'Power Sector Governance & Markets',
    marks: 10,
    sourceTitle: 'Electricity Bill Debate, Electricity Regulatory Commission (ERC) & NEA Reform',
    sourcePath: ECON_PDF,
    en: {
      title: 'Power Sector Reform: NEA Unbundling, Open Grid Access & Private Power Wheeling',
      question:
        'Nepal Electricity Authority (NEA) currently acts simultaneously as dominant generator, sole transmission/grid operator, distribution monopolist, and single Power Purchase Agreement (PPA) buyer. Evaluate the case for functional unbundling, Open Access, and private power trading.',
      introduction:
        'As installed generation heads past 3,500+ MW toward 28,500 MW targets, a single vertically integrated state utility creates acute PPA bottlenecks and conflict-of-interest risks.',
      sections: [
        [
          '1. Bottlenecks of Vertical Single-Buyer Monopoly',
          'Independent Power Producers (IPPs) face years-long PPA queues whenever NEA fears wet-season surplus liabilities, while factories willing to buy direct green power from private producers cannot wheel electricity across national transmission lines.',
        ],
        [
          '2. Functional Unbundling & Regulated Open Access',
          'Separate NEA accounting and operations cleanly into Generation, an independent neutral *National Transmission & System Operator (Rastriya Prasaran Grid)*, and competitive Regional Distribution entities regulated rigorously by the Electricity Regulatory Commission (ERC); enact modern Electricity Act enabling non-discriminatory *Open Access Wheeling Charges* and private cross-border power trading licenses.',
        ],
      ],
      conclusion:
        'Separating neutral grid transmission from generation under ERC oversight unlocks private investment and competitive power markets.',
    },
    ne: {
      title: 'विद्युत् क्षेत्र सुधार: प्राधिकरण पुनर्संरचना (Unbundling), खुला ग्रिड पहुँच र निजी विद्युत् व्यापार',
      question:
        'नेपाल विद्युत् प्राधिकरण एक्लैले उत्पादन, प्रसारण, वितरण र एकल PPA खरिदकर्ताको भूमिका निभाउँदा देखिएका अवरोध विश्लेषण गर्दै कार्यात्मक पृथकीकरण (Unbundling), खुला प्रसारण पहुँच (Open Access) र निजी विद्युत् व्यापारको औचित्य लेख्नुहोस् ।',
      introduction:
        'तीन हजार पाँच सय मेगावाट नाघेको उत्पादनलाई २८,५०० मेगावाटतर्फ लैजान एउटै एकल–खरिदकर्ता एकाधिकार संरचना अब अपर्याप्त र प्रतिस्पर्धा–अमैत्री भइसकेको छ ।',
      sections: [
        [
          '१. एकल एकाधिकार संरचनाका अवरोध',
          'बर्खे बिजुली खेर जाने डरले निजी प्रवर्द्धकका PPA वर्षौँ रोकिनु, स्वदेशी उद्योगले निजी उत्पादकबाट सिधै बिजुली किन्न नपाउनु र प्रसारण लाइन प्रयोगमा स्वार्थ द्वन्द्व देखिनु ।',
        ],
        [
          '२. कार्यात्मक पृथकीकरण र नियामकीय खुला पहुँच',
          'विद्युत् नियमन आयोग (ERC) को कडा निगरानीमा उत्पादन, तटस्थ *राष्ट्रिय प्रसारण ग्रिड* र प्रादेशिक वितरण एकाइ अलग गर्ने तथा नयाँ विद्युत् ऐनमार्फत निश्चित ह्विलिङ शुल्क (Wheeling Charge) तिरी निजी क्षेत्रले सिधा उद्योग र अन्तरदेशीय व्यापार गर्न पाउने खुला पहुँच लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तटस्थ प्रसारण प्रणाली, ERC को सशक्त नियमन र खुला ह्विलिङ पहुँचले ऊर्जा क्षेत्रमा निजी पुँजी र प्रतिस्पर्धा खुला गर्दछ ।',
    },
    rubric: [
      ['Identified conflict of NEA holding generation, grid, distribution, and single-buyer PPA control.', 'NEA को एकल नियन्त्रण र PPA अवरोध पहिचान गरिएको ।'],
      ['Recommended neutral transmission grid separation, ERC oversight, and open-access wheeling.', 'प्रसारण पृथकीकरण, ERC नियमन र खुला ह्विलिङ पहुँच सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3066',
    subject: 'Next-Generation Clean Energy',
    marks: 5,
    sourceTitle: 'Green Hydrogen Policy 2080 & Pumped Storage Feasibility',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Pumped-Storage Hydropower & Green Ammonia/Hydrogen Using Wet-Season Spill Power',
      question:
        'Rather than wasting surplus monsoon electricity or selling peak power cheaply, how can Nepal convert off-peak wet-season spill power into Pumped-Storage Hydropower and Green Hydrogen / Urea Fertilizer production?',
      introduction:
        'Storing surplus monsoon electrons chemically as green ammonia or gravitationally in pumped-storage basins multiplies domestic value.',
      sections: [
        [
          '1. Economics of Wet-Season Spill Utilization',
          'During night hours from June to October, river hydro runs full tilt while domestic demand dips—offering ultra-cheap zero-carbon electricity ideal for water electrolysis or pumping water uphill.',
        ],
        [
          '2. Pragmatic Pumped-Storage & Green Urea Pilot Roadmap',
          'Prioritize dual-basin Pumped Storage (e.g., Kulekhani–Sisneri or Syarpu/Rupa concepts) first for fast grid frequency/evening peaking stability, while piloting modular Green Hydrogen + Green Ammonia fertilizer production (under Nepal’s Green Hydrogen Policy 2080) to partially substitute costly imported chemical urea once electrolyzer capital costs decline.',
        ],
      ],
      conclusion:
        'Pairing near-term pumped-storage peaking with modular green ammonia pilots turns seasonal monsoon spills into energy and fertilizer security.',
    },
    ne: {
      title: 'बर्खाको अतिरिक्त बिजुलीको उपयोग: पम्प्ड–स्टोरेज जलविद्युत् र हरित हाइड्रोजन/मल उत्पादन',
      question:
        'बर्खाको रातमा खेर जाने अतिरिक्त जलविद्युत्‌लाई पम्प्ड–स्टोरेज प्रविधि र हरित हाइड्रोजन/एमोनिया रासायनिक मल उत्पादनमा कसरी रूपान्तरण गर्न सकिन्छ, प्राविधिक–आर्थिक सम्भाव्यता विश्लेषण गर्नुहोस् ।',
      introduction:
        'खेर जाने बर्खे बिजुलीलाई पानी माथि तानेर साँझको पिक भार थाम्न वा पानी टुक्र्याएर हरित रासायनिक मल बनाउन प्रयोग गर्नु रणनीतिक अवसर हो ।',
      sections: [
        [
          '१. बर्खे अतिरिक्त ऊर्जाको आर्थिक उपयोग',
          'असार–असोजको राति सस्तो र शून्य–कार्बन बिजुली प्रचुर हुँदा त्यसलाई रासायनिक ऊर्जा वा गुरुत्वाकर्षण भण्डारणमा रूपान्तरण गर्न सकिन्छ ।',
        ],
        [
          '२. पम्प्ड–स्टोरेज र हरित युरियाको व्यावहारिक मार्गचित्र',
          'तत्काल ग्रिड स्थिरता र साँझको पिक आवरका लागि पम्प्ड–स्टोरेज आयोजना अघि बढाउने तथा हरित हाइड्रोजन नीति २०८० अनुसार आयातित युरिया प्रतिस्थापन गर्न मोड्युलर हरित एमोनिया पाइलट कारखानामा विश्वविद्यालय–निजी साझेदारी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पम्प्ड–स्टोरेज र मोड्युलर हरित एमोनिया पाइलटले खेर जाने बर्खे बिजुलीलाई ऊर्जा र मल सुरक्षामा बदल्दछन् ।',
    },
    rubric: [
      ['Recognized off-peak wet-season zero-carbon surplus opportunity.', 'बर्खाको राति सस्तो शून्य–कार्बन अतिरिक्त ऊर्जा अवसर पहिचान गरिएको ।'],
      ['Balanced near-term pumped-storage peaking with modular Green Hydrogen Policy 2080 pilots.', 'पम्प्ड–स्टोरेज र हरित हाइड्रोजन नीति २०८० पाइलट सन्तुलन गरिएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3067',
    subject: 'Distributed Renewables & Grid Stability',
    marks: 5,
    sourceTitle: 'AEPC Alternative Energy Strategy & Rooftop Solar Policy',
    sourcePath: ECON_PDF,
    en: {
      title: 'Hybrid Solar-Wind Microgrids & Rooftop Net-Metering to Cut Winter Import Peaks',
      question:
        'Because solar irradiance in Nepal peaks precisely during dry sunny winter months when hydropower river flows hit their lowest ebb, explain how utility-scale solar and rooftop net-metering complement Nepal’s hydro grid.',
      introduction:
        'Hydro and solar are natural seasonal twins in the Himalayas—water peaks in cloudy monsoons while sunshine peaks in dry winters.',
      sections: [
        [
          '1. Hydro–Solar Seasonal Complementarity',
          'Integrating grid-connected solar PV (alongside wind corridors in Kagbeni/Jumla) supplies daytime power directly during December–May droughts—reducing expensive daytime Indian power imports and letting reservoir plants save water for evening peak hours.',
        ],
        [
          '2. Removing Net-Metering & Microgrid Barriers',
          'Simplify NEA net-metering approvals for commercial factories, hospitals, and municipal rooftops, mandate transparent competitive solar PPA reverse-auctions on barren public/hillside land, and connect isolated AEPC rural micro-hydro/solar grids synchronously so community coops sell surplus power back to the national grid.',
        ],
      ],
      conclusion:
        'Frictionless rooftop net-metering and daytime utility solar turn dry-winter sunshine into an immediate complement to hydropower.',
    },
    ne: {
      title: 'सौर्य–वायु हाइब्रिड ऊर्जा र नेट–मिटरीङ: हिउँदे विद्युत् आयात घटाउने पूरक रणनीति',
      question:
        'नेपालमा नदीको पानी सुक्ने सुख्खा हिउँदमै घाम प्रचुर लाग्ने भएकाले सौर्य र जलविद्युत्‌को मौसमी पूरकता कसरी उपयोग गर्न सकिन्छ ? रुफटप नेट–मिटरीङ र माइक्रोग्रिड सुधार सुझउनुहोस् ।',
      introduction:
        'बर्खामा पानी र हिउँदमा घामको प्राकृतिक सन्तुलन प्रयोग गरी ऊर्जा मिश्रण (Energy Mix) बनाउँदा हिउँदे ऊर्जा परनिर्भरता निकै घट्दछ ।',
      sections: [
        [
          '१. जल र सौर्य ऊर्जाको प्राकृतिक मौसमी पूरकता',
          'मङ्सिर–जेठको दिउँसो सौर्य विद्युत्‌ले औद्योगिक र घरायसी माग धान्दा महँगो भारतीय आयात घट्छ र जलाशयको पानी साँझको पिक आवरका लागि जोगाउन सकिन्छ ।',
        ],
        [
          '२. नेट–मिटरीङ र ग्रामीण माइक्रोग्रिड एकीकरण',
          'उद्योग, अस्पताल र घरका छतमा नेट–मिटरीङ जडान प्रक्रिया छिटो पार्ने, बाँझो सरकारी पाखामा प्रतिस्पर्धी सौर्य बोलपत्र खुलाउने र AEPC का ग्रामीण लघु–जलविद्युत्/सौर्य माइक्रोग्रिडलाई राष्ट्रिय ग्रिडमा जोडेर अतिरिक्त बिजुली किन्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहज नेट–मिटरीङ र दिउँसोको सौर्य ऊर्जा एकीकरणले हिउँदे आयात भार घटाई ग्रिड स्थायित्व बढाउँछ ।',
    },
    rubric: [
      ['Explained dry-winter sunny solar vs low-river hydro seasonal complementarity.', 'हिउँदे घाम र सुकेको नदीबीचको मौसमी पूरकता स्पष्ट गरिएको ।'],
      ['Proposed frictionless net-metering, barren-land solar auctions, and AEPC grid sync.', 'सहज नेट–मिटरीङ, सौर्य बोलपत्र र माइक्रोग्रिड ग्रिड आबद्धता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3068',
    subject: 'Clean Mobility & Import Substitution',
    marks: 5,
    sourceTitle: 'Economic Survey EV Transition & NEA Charging Strategy',
    sourcePath: ECON_PDF,
    en: {
      title: 'Scaling Electric Vehicle (EV) Ecosystems, Grid Planning & Battery Recycling',
      question:
        'Nepal saw explosive adoption of electric passenger cars and vans thanks to steep tariff differentials—yet patchy fast-charging networks, fluctuating annual budget tax hikes, and zero EV battery disposal rules create new bottlenecks. Outline a mature EV industrial policy.',
      introduction:
        'Replacing imported petroleum with domestically generated hydro electricity saves billions in foreign exchange while cleaning urban air.',
      sections: [
        [
          '1. Current EV Ecosystem Frictions',
          'Erratic annual Finance Act tariff swings shake dealer/consumer confidence, electric *public buses and heavy freight trucks* trail private SUVs, and highway fast-chargers strain weak rural distribution transformers.',
        ],
        [
          '2. Mature Long-Horizon EV & Battery Policy',
          'Commit to a stable 5–10 year predictable EV tax differential favoring electric *public mass transit, school buses, and commercial delivery vans* over luxury private SUVs; incentivize private highway fast-charging plazas paired with dedicated smart transformers and Time-of-Day night charging discounts; and mandate Extended Producer Responsibility (EPR) lithium-battery recycling rules.',
        ],
      ],
      conclusion:
        'Stable 5-year tax certainty prioritizing electric public buses, smart grid charging, and EPR battery recycling sustains Nepal’s clean transport lead.',
    },
    ne: {
      title: 'विद्युतीय सवारी (EV) पारिस्थितिकी प्रणाली, ग्रिड व्यवस्थापन र ब्याट्री पुनःचक्रण नीति',
      question:
        'भन्सार सहुलियतले नेपालमा विद्युतीय सवारी बढे पनि अस्थिर कर नीति, अपर्याप्त फास्ट चार्जिङ, ट्रान्सफर्मर भार र ब्याट्री विसर्जन नीति अभावले नयाँ चुनौती थपेका छन् । दिगो EV नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'आयातित डिजेल–पेट्रोललाई स्वदेशी जलविद्युत्‌ले विस्थापन गर्न विद्युतीय सवारीको दीर्घकालीन नीतिगत स्थिरता र सार्वजनिक यातायात प्राथमिकता अनिवार्य छन् ।',
      sections: [
        [
          '१. विद्यमान EV क्षेत्रका चुनौती',
          'हरेक आर्थिक ऐनमा कर दर फेरबदल हुनु, सार्वजनिक विद्युतीय बसभन्दा निजी विलासी SUV मा सहुलियत केन्द्रित हुनु र राजमार्गमा स्मार्ट ट्रान्सफर्मर–चार्जिङ अभाव रहनु ।',
        ],
        [
          '२. परिपक्व दीर्घकालीन EV र ब्याट्री नीति',
          '५–१० वर्षे स्थिर कर नीति बनाई सार्वजनिक बस, स्कुल बस र ढुवानी भ्यानलाई उच्च प्राथमिकता दिने, रातिको सस्तो समय–अनुसार (Time-of-Day) चार्जिङ दर लागू गर्ने तथा आयातकर्ताको विस्तारित उत्पादक दायित्व (EPR) अन्तर्गत लिथियम ब्याट्री सुरक्षित पुनःचक्रण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्थिर दीर्घकालीन कर, सार्वजनिक विद्युतीय बस प्राथमिकता र ब्याट्री EPR नीतिले स्वच्छ यातायात रूपान्तरणलाई दिगो बनाउँछन् ।',
    },
    rubric: [
      ['Critiqued annual tariff flip-flops, private SUV bias over buses, and missing battery disposal.', 'अस्थिर कर, निजी SUV केन्द्रीकरण र ब्याट्री विसर्जन अभाव औँल्याइएको ।'],
      ['Proposed 5–10 year tax stability, public EV bus priority, TOD night charging, and EPR.', 'स्थिर कर, सार्वजनिक EV बस प्राथमिकता, TOD र EPR पुनःचक्रण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3069',
    subject: 'Industrial Infrastructure & Land Access',
    marks: 5,
    sourceTitle: 'Industrial Enterprises Act 2076 & SEZ/Industrial District Reforms',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Reviving Industrial Districts & Launching Plug-and-Play Multi-Story Factory Parks',
      question:
        'Exorbitant land acquisition costs choke young manufacturing entrepreneurs in Nepal, while existing Industrial Districts (*Audyogik Kshetra*) host stagnant legacy leaseholders subletting sheds informally. Propose industrial-estate land and plug-and-play reforms.',
      introduction:
        'When buying a single industrial plot absorbs 70% of a startup’s startup capital, domestic manufacturing stalls before buying a single machine.',
      sections: [
        [
          '1. Land Bottlenecks & Underutilized Industrial Estates',
          'Outdated *Balaju/Patan/Hetauda* Industrial Estates suffer stagnant low-rent occupants holding idle prime land instead of active factories, while newly announced provincial industrial zones sit years without roads, substations, or effluent plants.',
        ],
        [
          '2. Plug-and-Play Factory Sheds & Performance Lease Audits',
          'Audit all public Industrial District plots on genuine production/employment output and reclaim dormant speculative leases; build multi-story *Plug-and-Play Industrial Sheds* (for garments, electronics assembly, food packaging) on long-term affordable leases with pre-cleared 3-phase power, common effluent treatment, and one-stop customs.',
        ],
      ],
      conclusion:
        'Reclaiming idle estate plots and building multi-story plug-and-play factory sheds slashes startup capital barriers.',
    },
    ne: {
      title: 'औद्योगिक क्षेत्र पुनरुत्थान र प्लग–एण्ड–प्ले (Plug-and-Play) बहुमञ्जिले कारखाना पार्क',
      question:
        'महँगो जग्गा खरिदले नयाँ उद्योग खोल्न कठिन भएको तर पुराना औद्योगिक क्षेत्रमा सस्तो भाडाका जग्गा उपयोगविहीन भई बसेको अवस्था विश्लेषण गर्दै आधुनिक प्लग–एण्ड–प्ले कारखाना पार्क सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'उद्योगको कुल पुँजीको ठुलो हिस्सा जग्गा खरिदमै खर्चिनुपर्ने बाध्यता नहटेसम्म स्वदेशी उत्पादनमूलक उद्यम फस्टाउन सक्दैन ।',
      sections: [
        [
          '१. औद्योगिक क्षेत्रका जग्गा अवरोध',
          'बालाजु, पाटन, हेटौँडालगायत पुराना औद्योगिक क्षेत्रमा उत्पादन बन्द गरी जग्गा ओगटेर राख्ने प्रवृत्ति र नयाँ प्रादेशिक औद्योगिक ग्राममा बिजुली–फोहोर पानी प्रशोधन पूर्वाधार ढिलाइ ।',
        ],
        [
          '२. उत्पादन–परीक्षित लिज र बहुमञ्जिले प्लग–एण्ड–प्ले मोडल',
          'निष्क्रिय लिज जग्गाको उत्पादन र रोजगारी अडिट गरी जग्गा फिर्ता लिने तथा तयारी बिजुली, साझा फोहोर पानी प्रशोधन र भन्सार डेस्कसहितको बहुमञ्जिले *प्लग–एण्ड–प्ले कारखाना भवन* सस्तो लिजमा गार्मेन्ट, फुड प्याकेजिङ र इलेक्ट्रोनिक्स उद्योगलाई उपलब्ध गराउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्क्रिय जग्गा फिर्ता र बहुमञ्जिले तयारी कारखाना भवनले युवा उद्यमीको पुँजी जोगिएर औद्योगिकीकरण तीव्र हुन्छ ।',
    },
    rubric: [
      ['Exposed idle legacy leaseholders inside estates and high upfront land costs.', 'निष्क्रिय लिज ओगटाइ र महँगो जग्गा लागत पहिचान गरिएको ।'],
      ['Proposed lease performance audits and multi-story plug-and-play factory infrastructure.', 'लिज अडिट र बहुमञ्जिले प्लग–एण्ड–प्ले कारखाना सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3070',
    subject: 'Industrial Export Competitiveness',
    marks: 5,
    sourceTitle: 'Economic Survey Industrial Chapter & Energy-Intensive Exports',
    sourcePath: ECON_PDF,
    en: {
      title: 'Export Competitiveness of Nepali Cement, Clinker & Steel Using Clean Hydropower',
      question:
        'Nepal achieved self-sufficiency in cement and began initial cement/clinker exports to India—yet high domestic freight costs, erratic industrial power outages, and Indian BIS certification bottlenecks constrain scale. Assess industrial export competitiveness.',
      introduction:
        'Abundant domestic limestone plus green hydropower gives Nepal a genuine comparative advantage in low-carbon cement and steel—if logistics and quality barriers fall.',
      sections: [
        [
          '1. Competitive Advantages vs Export Friction',
          'Domestic limestone mines and zero-carbon hydropower give Nepalese clinker a green edge over coal-powered Indian plants; however, steep diesel truck costs on mountain roads, unscheduled industrial voltage tripping, and slow Indian Bureau of Indian Standards (BIS) renewals erode border price competitiveness.',
        ],
        [
          '2. Industrial Freight, Power Quality & Green-Certification Reforms',
          'Develop conveyor/ropeway limestone transport and dedicated electric rail spurs near border cement hubs; guarantee uninterrupted quality substation supply at competitive *wet-season industrial tariffs*; and pursue bilateral BIS–NBSM Mutual Recognition Agreements (MRAs) leveraging Nepal’s "Low-Carbon Green Cement" label.',
        ],
      ],
      conclusion:
        'Reliable wet-season industrial power, rail-conveyor logistics, and BIS MRA diplomacy can turn cement and steel into major export anchors.',
    },
    ne: {
      title: 'स्वच्छ जलविद्युत्‌मा आधारित नेपाली सिमेन्ट, क्लिङ्कर र स्टिलको निर्यात प्रतिस्पर्धात्मकता',
      question:
        'सिमेन्टमा आत्मनिर्भर भई भारत निर्यात सुरु गरे पनि महँगो ढुवानी, गुणस्तरहीन औद्योगिक विद्युत् र भारतीय BIS प्रमाणीकरण ढिलाइले निकासी सीमित छ । प्रतिस्पर्धात्मकता बढाउने उपाय लेख्नुहोस् ।',
      introduction:
        'स्वदेशी चुनढुङ्गा र हरित जलविद्युत्‌को संयोजनले नेपाली सिमेन्ट र छड उद्योगलाई क्षेत्रीय "कम–कार्बन" प्रतिस्पर्धात्मक लाभ प्रदान गर्दछ ।',
      sections: [
        [
          '१. तुलनात्मक लाभ र निर्यात अवरोध',
          'कोइलामा आधारित भारतीय उद्योगको तुलनामा नेपालसँग स्वच्छ जलविद्युत् र चुनढुङ्गा भए पनि महँगो टिपर ढुवानी, अनियमित भोल्टेज ट्रिपिङ र भारतीय BIS नवीकरण ढिलाइ बाधक छन् ।',
        ],
        [
          '२. लजिस्टिक, बर्खे सहुलियत विद्युत् र BIS कूटनीति',
          'खानीबाट उद्योगसम्म रोपवे–कन्भेयर र सीमामा रेल आबद्धता, बर्खामा सस्तो गुणस्तरीय औद्योगिक विद्युत् दर तथा भारतीय BIS र नेपाली गुणस्तर चिह्नबीच पारस्परिक मान्यता (MRA) कूटनीति गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कन्भेयर–रेल लजिस्टिक, भरपर्दो औद्योगिक विद्युत् र पारस्परिक गुणस्तर मान्यताले सिमेन्ट–स्टिल निर्यात व्यापक बनाउँछन् ।',
    },
    rubric: [
      ['Balanced domestic limestone/green-hydro advantage against truck freight, tripping, and BIS delays.', 'चुनढुङ्गा–जलविद्युत् लाभ र ढुवानी–BIS अवरोध सन्तुलन गरिएको ।'],
      ['Proposed ropeways/rail spurs, wet-season industrial tariffs, and BIS-NBSM MRA.', 'रोपवे–रेल, बर्खे औद्योगिक दर र पारस्परिक गुणस्तर मान्यता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3071',
    subject: 'Traditional Manufacturing & Global Markets',
    marks: 5,
    sourceTitle: 'Nepal Trade Integration Strategy (NTIS 2080)',
    sourcePath: ECON_PDF,
    en: {
      title: 'Revitalizing Hand-Knotted Carpets, Pashmina & Garments for Global Niche Markets',
      question:
        'Nepal’s heritage exports—hand-knotted Tibetan carpets, *Chyangra* Pashmina, and garments—lost ground to low-cost Asian mass producers and now face LDC preference erosion after 2026. Outline a value-addition and traceability survival plan.',
      introduction:
        'Nepal cannot win a race-to-the-bottom on cheap fast fashion; it wins through authentic craftsmanship, ethical wool traceability, and luxury design.',
      sections: [
        [
          '1. Post-2026 LDC Tariff Cliff & Legacy Weaknesses',
          'Graduation from LDC status in November 2026 will phase out duty-free EBA/GSP access in EU/UK markets unless Nepal qualifies for GSP+; simultaneously, high air-freight costs, scarce skilled weavers, and blended synthetic knockoffs damage *Chyangra* Pashmina credibility.',
        ],
        [
          '2. Upgrading to Ethical Traceability & GSP+ Readiness',
          'Roll out blockchain/QR fiber-traceability tags certifying pure high-altitude Mustang *Chyangra* Pashmina and child-labor-free carpets; pursue EU GSP+ ratification (implementing 27 core labor/environmental conventions); and establish shared design-innovation labs connecting Nepali weavers directly with European luxury houses.',
        ],
      ],
      conclusion:
        'Securing EU GSP+ access paired with QR ethical-origin certification protects Nepal’s artisan exports after 2026.',
    },
    ne: {
      title: 'गलैँचा, पश्मिना र तयारी पोसाकको पुनर्जागरण: २०२६ पछिको LDC चुनौती र उच्च–बजार रणनीति',
      question:
        'नेपालका परम्परागत निर्यात वस्तु गलैँचा, च्याङ्ग्रा पश्मिना र गार्मेन्ट सन् २०२६ को LDC स्तरोन्नतिपछि भन्सार–रहित सुविधा घट्ने जोखिममा छन् । गुणस्तर प्रमाणीकरण, डिजाइन र बजार संरक्षणको रणनीति लेख्नुहोस् ।',
      introduction:
        'सस्तो सामूहिक उत्पादनमा बङ्गलादेश वा भियतनामसँग प्रतिस्पर्धा गर्नुभन्दा शुद्ध मौलिक शिल्प, नैतिक श्रम र लक्जरी ब्रान्डिङ नेपालको सही बाटो हो ।',
      sections: [
        [
          '१. सन् २०२६ पछिको भन्सार जोखिम र पुराना कमजोरी',
          'LDC स्तरोन्नतिपछि युरोपेली EBA/GSP सहुलियत घट्ने, महँगो हवाई ढुवानी, दक्ष बुनकर अभाव र नक्कली मिसावटले पश्मिनाको साख खस्किने चुनौती छ ।',
        ],
        [
          '२. ट्रेसिबिलिटी ब्रान्डिङ र युरोपेली GSP+ तयारी',
          'मुस्ताङी च्याङ्ग्रा पश्मिना र बालश्रम–मुक्त गलैँचामा QR/ब्लकचेन उत्पत्ति प्रमाणपत्र लागू गर्ने, २७ अन्तर्राष्ट्रिय श्रम–वातावरण महासन्धि पालना गरी EU GSP+ सहुलियत प्राप्त गर्ने तथा साझा आधुनिक फेसन डिजाइन केन्द्र सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'युरोपेली GSP+ कूटनीति र प्रमाणित उत्पत्ति–गुणस्तर ट्यागले २०२६ पछि पनि नेपाली हस्तकला निर्यात जोगाउँछन् ।',
    },
    rubric: [
      ['Linked 2026 LDC EBA/GSP phase-out with high air freight and synthetic knockoff risks.', '२०२६ पछिको भन्सार सहुलियत ह्रास र नक्कली मिसावट जोखिम पहिचान गरिएको ।'],
      ['Recommended EU GSP+ accession, QR ethical/origin traceability, and design labs.', 'EU GSP+ प्रयास, QR उत्पत्ति प्रमाण र डिजाइन केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3072',
    subject: 'Tourism Diversification & Culture',
    marks: 5,
    sourceTitle: 'Nepal Tourism Decade (2023–2032) & Provincial Circuits',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Diversifying Beyond Everest & Annapurna: Religious, Wellness & MICE Tourism Circuits',
      question:
        'Foreign tourism in Nepal remains heavily concentrated around two autumn/spring trekking seasons in Khumbu/Annapurna and Kathmandu Valley. Propose infrastructure and marketing strategies for year-round Religious, Medical-Wellness, and MICE tourism.',
      introduction:
        'Expanding off-season cultural circuits spreads tourist dollars beyond Kathmandu and Pokhara into Lumbini, Janakpur, Far-West hills, and Terai sanctuaries.',
      sections: [
        [
          '1. Untapped High-Potential Circuits',
          'The Buddhist Circuit (Lumbini–Tilaurakot–Ramagrama) and Ramayana Circuit (Janakpur–Dhanushadham) attract millions regionally yet suffer tiny stays due to poor signage, dust, and weak hospitality links; meanwhile, Himalayan Ayurveda/yoga retreats and MICE (Meetings, Incentives, Conferences, Exhibitions) remain under-built.',
        ],
        [
          '2. Year-Round Circuit & Quality Packaging',
          'Build clean, interpretive heritage trails and boutique resorts around Lumbini/Janakpur connected smoothly to Bhairahawa/Pokhara airports; certify world-class Himalayan meditation/Ayurveda wellness centers; and construct international-grade MICE convention hubs targeting South Asian corporate and diplomatic conferences during off-peak monsoon/winter.',
        ],
      ],
      conclusion:
        'Clean spiritual heritage circuits, certified wellness retreats, and MICE hubs turn Nepal into a four-season destination.',
    },
    ne: {
      title: 'पदमार्गबाहिर पर्यटन विविधीकरण: धार्मिक, आरोग्य–योग र MICE पर्यटन सर्किट विकास',
      question:
        'नेपालको पर्यटन खम्बु र अन्नपूर्णको दुई याममा मात्र खुम्चिरहँदा वर्षैभरि आम्दानी हुने धार्मिक (लुम्बिनी–जनकपुर), आयुर्वेद–योग आरोग्य र अन्तर्राष्ट्रिय सम्मेलन (MICE) पर्यटन प्रवर्द्धनको कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'धार्मिक–सांस्कृतिक र आरोग्य पर्यटन विस्तारले बाह्रै महिना पर्यटक भित्र्याउँदै देशका सातै प्रदेशमा पर्यटन आय वितरण गर्दछ ।',
      sections: [
        [
          '१. उपयोग हुन नसकेका विशिष्ट पर्यटन सम्भावना',
          'लुम्बिनी–तिलौराकोट बौद्ध सर्किट र जनकपुर रामायण सर्किटमा स्वच्छता, सूचनापाटी र स्तरीय बास अभावले पर्यटकको बसाइ अवधि छोटो छ; हिमाली योग–आयुर्वेद र सम्मेलन पूर्वाधार अधुरो छ ।',
        ],
        [
          '२. बाह्रै महिना चल्ने सर्किट र पूर्वाधार विकास',
          'भैरहवा–पोखरा विमानस्थलसँग लुम्बिनी–जनकपुर–मुक्तिनाथ धार्मिक सर्किट जोड्ने, प्रमाणित हिमाली योग–आयुर्वेद रिट्रिट प्रवर्द्धन गर्ने र बर्खा–हिउँदमा दक्षिण एसियाली सम्मेलन तान्न अन्तर्राष्ट्रिय MICE कन्भेन्सन सेन्टर निर्माण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वच्छ धार्मिक सर्किट, प्रमाणित योग–आयुर्वेद र MICE सम्मेलन पूर्वाधारले नेपाललाई बाह्रै महिना पर्यटन गन्तव्य बनाउँछन् ।',
    },
    rubric: [
      ['Highlighted seasonal trekking concentration vs short Lumbini/Janakpur circuit stays.', 'दुई–यामे पदमार्ग केन्द्रीकरण र लुम्बिनी–जनकपुर छोटो बसाइ पहिचान गरिएको ।'],
      ['Proposed Buddhist/Ramayana circuit upgrades, certified wellness/Ayurveda, and MICE hubs.', 'धार्मिक सर्किट सुधार, आयुर्वेद रिट्रिट र MICE केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3073',
    subject: 'Sustainable Tourism Economics',
    marks: 5,
    sourceTitle: 'Economic Survey Tourism Indicators & Carrying Capacity Studies',
    sourcePath: ECON_PDF,
    en: {
      title: 'From Budget Volume to High-Yield Quality Tourism: Raising Per-Day Spend Safely',
      question:
        'Although tourist arrivals surpassed 1.1 million, average daily tourist expenditure stagnates near USD 40–45/day—far below Bhutan or regional eco-destinations—while plastic waste and trail overcrowding degrade fragile peaks. How can Nepal raise yield per visitor?',
      introduction:
        'Doubling visitor spending per day generates higher national income and local employment with half the ecological footprint of unmanaged mass crowds.',
      sections: [
        [
          '1. Causes of Low Daily Tourist Yield',
          'Cut-throat price wars among unlicensed trekking brokers drive packages below cost, weak heritage/luxury retail offerings leave tourists with few curated ways to spend locally, and unchecked road cutting destroys scenic multi-day classic trekking trails (e.g., Annapurna Circuit).',
        ],
        [
          '2. High-Value Experience & Trail-Preservation Strategy',
          'Enforce licensed guide safety standards and transparent minimum quality benchmarks ending predatory price dumping, create alternative high-altitude protected eco-trails free of motorable roads, develop boutique indigenous homestay/culinary/museum experiences, and deploy congestion-based peak permit pricing funding local alpine waste cleanup.',
        ],
      ],
      conclusion:
        'Protecting car-free heritage trails, curbing price-dumping, and curating rich cultural experiences lifts tourist yield sustainably.',
    },
    ne: {
      title: 'सस्तो सङ्ख्याबाट उच्च–आय गुणस्तरीय पर्यटन: प्रति–पर्यटक दैनिक खर्च बढाउने रणनीति',
      question:
        'पर्यटक आगमन ११ लाख नाघे पनि प्रति–पर्यटक दैनिक खर्च ४०–४५ डलरमै अड्किनु र अनियन्त्रित सडक–फोहोरले पदमार्ग बिग्रिनुको विश्लेषण गर्दै उच्च–मूल्य दिगो पर्यटन प्रवर्द्धनका उपाय लेख्नुहोस् ।',
      introduction:
        'भीडभाड बढाएर वातावरण बिगार्नुभन्दा प्रति–पर्यटक बसाइ अवधि र दैनिक खर्च दोब्बर बनाउँदा स्थानीय अर्थतन्त्र र हिमाली संरक्षण दुवै सुरक्षित हुन्छन् ।',
      sections: [
        [
          '१. न्यून दैनिक खर्च र गुणस्तर ह्रासका कारण',
          'एजेन्सीहरूबीचको अस्वस्थ सस्तो मूल्य प्रतिस्पर्धा, सडकमार्गले अन्नपूर्णजस्ता पदमार्ग छोटिनु तथा गुणस्तरीय सांस्कृतिक–संग्रहालय–हस्तकला खर्च गर्ने अवसर कमी ।',
        ],
        [
          '२. उच्च–मूल्य अनुभव र पदमार्ग संरक्षण उपाय',
          'गुणस्तर र सुरक्षा मापदण्ड कडाइ गरी अस्वस्थ मूल्य कटौती रोक्ने, सवारी–मुक्त वैकल्पिक हिमाली इको–पदमार्ग जोगाउने, मौलिक पाककला–बुटिक होमस्टे प्रवर्द्धन गर्ने र भीड व्यवस्थापन शुल्कबाट हिमाली फोहोर सफाइ गर्ने ।',
        ],
      ],
      conclusion:
        'सवारी–मुक्त पदमार्ग संरक्षण, गुणस्तरीय सेवा मापदण्ड र मौलिक सांस्कृतिक उपभोग विस्तारले प्रति–पर्यटक आय उच्च बनाउँछ ।',
    },
    rubric: [
      ['Contrasted ~1.1M arrivals with low ~$40–45/day spend and road-damaged trekking trails.', 'आगमन वृद्धि, ~$४०–४५ न्यून खर्च र पदमार्ग क्षति पहिचान गरिएको ।'],
      ['Proposed curbing price-dumping, preserving car-free trails, and curating cultural spend.', 'मूल्य कटौती नियन्त्रण, सवारी–मुक्त पदमार्ग र सांस्कृतिक खर्च प्रवर्द्धन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3074',
    subject: 'Aviation Safety & Infrastructure',
    marks: 10,
    sourceTitle: 'EU Aviation Safety List (EASA/ICAO) & CAAN Unbundling Bills',
    sourcePath: ECON_PDF,
    en: {
      title: 'Exiting the EU Aviation Safety Blacklist: Splitting CAAN Into Regulator & Operator',
      question:
        'Since 2013, all Nepali airlines remain banned from European airspace due to recurring domestic STOL crashes and governance conflicts inside the Civil Aviation Authority of Nepal (CAAN). Analyze why unbundling CAAN is essential and outline safety reforms.',
      introduction:
        'An aviation agency cannot objectively ground an unsafe plane or penalize airport shortcomings when the same institution runs airports and sells air navigation services.',
      sections: [
        [
          '1. Conflict of Interest & Safety Deficits in Aviation',
          'CAAN simultaneously acts as safety rule-maker/inspector and commercial airport operator (TIA, Pokhara, Bhairahawa)—failing ICAO audit separation standards; meanwhile, challenging mountain weather, aging STOL fleets, weak Pilot-Crew Resource Management (CRM), and lax maintenance oversight drive recurring fatalities.',
        ],
        [
          '2. Comprehensive Turnaround to Lift the EU Ban',
          'Enact long-stalled parliamentary bills splitting CAAN cleanly into an independent *Civil Aviation Regulator* and a commercial *Airport/Air-Navigation Service Provider*; mandate real-time automated mountain weather cameras/AWOS across STOL strips (Lukla, Jomsom, Simikot); enforce strict fatigue limits and simulator CRM training; and empower an autonomous permanent Accident Investigation Board outside CAAN.',
        ],
      ],
      conclusion:
        'Statutory separation of safety regulation from airport operations alongside real-time STOL weather tech is indispensable to exit the EU blacklist.',
    },
    ne: {
      title: 'युरोपेली हवाई सुरक्षा कालोसूची अन्त्य: नागरिक उड्डयन प्राधिकरण (CAAN) को विभाजन र सुधार',
      question:
        'सन् २०१३ देखि नेपाली वायुसेवा युरोपेली आकाशमा प्रतिबन्धित रहनु र पहाडी STOL उडानमा बारम्बार दुर्घटना हुनुको विश्लेषण गर्दै CAAN लाई नियामक र सेवा–प्रदायकमा अलग गर्नुपर्ने कारण र हवाई सुरक्षा सुधार लेख्नुहोस् ।',
      introduction:
        'विमानस्थल सञ्चालन र नियमन एउटै संस्थामा राख्दा देखिने स्वार्थ–द्वन्द्व नै नेपालको हवाई सुरक्षा विश्वसनीयतामा मुख्य बाधक बनेको छ ।',
      sections: [
        [
          '१. स्वार्थ–द्वन्द्व र उड्डयन सुरक्षा कमजोरी',
          'CAAN ले नै विमानस्थल/एयर ट्राफिक चलाउने र आफैँ सुरक्षा अनुगमन गर्ने संरचना ICAO मापदण्ड विपरीत छ; साथै दुर्गम पहाडी मौसम सूचना अभाव, पाइलट थकान र मर्मत–सम्भार कडाइ नहुँदा दुर्घटना दोहोरिएका छन् ।',
        ],
        [
          '२. कालोसूची हटाउने संस्थागत र प्राविधिक सुधार',
          'विधेयक पारित गरी CAAN लाई स्वतन्त्र *हवाई सुरक्षा नियामक* र व्यावसायिक *विमानस्थल सेवा प्रदायक* मा अलग गर्ने, लुक्ला–जोमसोमजस्ता STOL धावनमार्गमा वास्तविक–समय मौसम क्यामेरा/AWOS राख्ने तथा स्वतन्त्र स्थायी दुर्घटना जाँच आयोग गठन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियामक–सञ्चालक कानुनी पृथकीकरण, स्थायी दुर्घटना आयोग र दुर्गम मौसम प्रविधिले मात्र युरोपेली प्रतिबन्ध हटाई हवाई सुरक्षा स्थापित गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed CAAN’s dual regulator-operator conflict plus STOL weather and maintenance gaps.', 'CAAN को दोहोरो भूमिका स्वार्थ–द्वन्द्व र पहाडी उडान जोखिम पहिचान गरिएको ।'],
      ['Required statutory CAAN split, autonomous Accident Board, and real-time STOL weather AWOS.', 'CAAN विभाजन, स्थायी दुर्घटना आयोग र AWOS प्रविधि सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3075',
    subject: 'Foreign Direct Investment & Policy Certainty',
    marks: 5,
    sourceTitle: 'Foreign Investment and Technology Transfer Act (FITTA 2075) & Investment Summit Reforms',
    sourcePath: FISCAL_PDF,
    en: {
      title: 'Unlocking Quality FDI Under FITTA 2075: Fixing Automatic Approvals, Land & Repatriation',
      question:
        'Despite generous statutory promises under FITTA 2075 and recent 2081 Investment Summit ordinance amendments, actual FDI inflows into Nepal remain barely ~0.2%–0.3% of GDP. Diagnose the bureaucratic bottlenecks deterring global investors.',
      introduction:
        'Global investors evaluate Nepal not by conference speeches, but by how fast an approved firm opens a bank account, secures industrial land, and repatriates legal dividends.',
      sections: [
        [
          '1. Post-Approval Friction & Policy Uncertainty',
          'Even after DOI/IBN approval, investors face multi-agency turf wars across NRB foreign-loan/dividend repatriation approvals, Forest Act tree-cutting clearances, archaic *Hadbandi* land ceilings, and sudden retroactive tax reassessments.',
        ],
        [
          '2. Making One-Stop Service Real & Predictable',
          'Operationalize full *Automatic Route* digital approvals up to statutory thresholds without discretionary committee screening, enforce strict 15-day NRB automatic dividend repatriation SLAs on tax-cleared profits, integrate IBN/DOI/NRB/Forest into a binding single-signature One-Stop Desk, and guarantee multi-year tax stability clauses.',
        ],
      ],
      conclusion:
        'Frictionless NRB repatriation, automatic digital entry, and stable tax rules convert Summit pledges into real job-creating factories.',
    },
    ne: {
      title: 'FITTA २०७५ अन्तर्गत गुणस्तरीय वैदेशिक लगानी (FDI): स्वचालित स्वीकृति, जग्गा र लाभांश फिर्ता',
      question:
        'FITTA २०७५ र लगानी सम्मेलन लक्षित कानुनी संशोधन भए पनि नेपालमा वास्तविक प्रत्यक्ष वैदेशिक लगानी GDP को ~०.२–०.३% मै सीमित हुनुका प्रशासनिक अवरोध विश्लेषण गर्दै सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'वैदेशिक लगानीकर्ताले नीतिगत भाषणभन्दा पनि स्वीकृति, जग्गा हदबन्दी, वन–वातावरण अनुमति र लाभांश फिर्ता प्रक्रिया कति छिटो र पूर्वानुमानयोग्य छ भनी हेर्दछन् ।',
      sections: [
        [
          '१. स्वीकृतिपछिका वास्तविक अवरोध',
          'लगानी बोर्ड/उद्योग विभागबाट स्वीकृत भए पनि राष्ट्र बैङ्कबाट लाभांश–ऋण फिर्ता अनुमति, वन–जग्गा हदबन्दी स्वीकृति र भूतलक्षी कर मूल्याङ्कनले लगानीकर्ता हतोत्साही हुन्छन् ।',
        ],
        [
          '२. वास्तविक एकद्वार सेवा र लाभांश ग्यारेन्टी सुधार',
          'तोकिएको सीमासम्म *स्वचालित डिजिटल प्रवेश मार्ग* (Automatic Route) लागू गर्ने, कर चुक्तापछि १५ दिनभित्र स्वतः लाभांश फिर्ता SLA तोक्ने, एकद्वार केन्द्रलाई सबै निकायको बाध्यकारी हस्ताक्षर अधिकार र कर नीति स्थायित्व प्रदान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित प्रवेश स्वीकृति, बाध्यकारी एकद्वार समन्वय र छिटो लाभांश फिर्ता ग्यारेन्टीले FDI प्रतिबद्धतालाई वास्तविक लगानीमा बदल्दछन् ।',
    },
    rubric: [
      ['Identified NRB repatriation delays, Forest/Hadbandi hurdles, and retroactive tax risk.', 'लाभांश फिर्ता ढिलाइ, जग्गा–वन अवरोध र कर अनिश्चितता पहिचान गरिएको ।'],
      ['Proposed Automatic Route digital entry, 15-day repatriation SLA, and binding one-stop authority.', 'स्वचालित प्रवेश, १५ दिने लाभांश SLA र अधिकारसम्पन्न एकद्वार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3076',
    subject: 'Trade Policy & Post-LDC Compliance',
    marks: 5,
    sourceTitle: 'Trade Policy & WTO SCM Agreement Rules',
    sourcePath: ECON_PDF,
    en: {
      title: 'Cash Export Subsidies vs WTO Compliance After Nepal’s 2026 LDC Graduation',
      question:
        'Nepal relies heavily on direct 4%–8% cash export subsidies to offset high transport costs—a tool sheltered by LDC exemptions under the WTO Subsidies and Countervailing Measures (SCM) Agreement. Analyze why cash subsidies face WTO legal risk post-2026 and propose lawful alternatives.',
      introduction:
        'Direct cash payouts contingent purely on export performance become actionable prohibited subsidies for graduated developing nations unless redesigned intelligently.',
      sections: [
        [
          '1. Post-2026 WTO Legal Vulnerability',
          'Upon graduating from LDC status in late 2026 (unless per-capita GNI stays below Annex VII thresholds), export-contingent cash subsidies risk countervailing duties from trading partners—while fiscally draining MoF without fixing structural logistics costs.',
        ],
        [
          '2. Shifting to WTO-Compatible "Green-Light" Competitiveness',
          'Pivot support away from direct export-percentage cash handouts toward WTO-compliant horizontal investments: subsidizing accredited testing/SPS labs, international branding/trade-fair access, R&D grants, dry-port/rail freight infrastructure cuts, and clean electricity tariffs open to all domestic manufacturers.',
        ],
      ],
      conclusion:
        'Reallocating export cash handouts into testing labs, logistics cuts, and R&D shields Nepal from WTO disputes while raising true competitiveness.',
    },
    ne: {
      title: 'नगद निर्यात अनुदान बनाम सन् २०२६ LDC स्तरोन्नतिपछिको WTO अनुपालना',
      question:
        'ढुवानी लागत घटाउन नेपालले दिँदै आएको ४–८% प्रत्यक्ष नगद निर्यात अनुदान २०२६ को LDC स्तरोन्नतिपछि विश्व व्यापार सङ्गठन (WTO SCM) नियमअनुसार जोखिममा पर्ने हुँदा वैधानिक वैकल्पिक प्रोत्साहन प्रस्तुत गर्नुहोस् ।',
      introduction:
        'निर्यात परिमाणसँग सिधै जोडिएको नगद अनुदान विकासशील राष्ट्रमा उक्लिएपछि प्रतिरोधी भन्सार शुल्क (Countervailing Duty) को जोखिममा पर्दछ ।',
      sections: [
        [
          '१. २०२६ पछिको WTO कानुनी र वित्तीय जोखिम',
          'LDC सहुलियत हटेपछि सिधा निर्यात–सशर्त नगद अनुदान WTO नियमअन्तर्गत चुनौतीमा पर्न सक्छ भने यसले संरचनात्मक ढुवानी र उत्पादन लागत घटाउन सकेको छैन ।',
        ],
        [
          '२. WTO–मैत्री हरित र पूर्वाधार प्रोत्साहनतर्फ रूपान्तरण',
          'प्रत्यक्ष नगद अनुदानलाई मान्यताप्राप्त परीक्षण प्रयोगशाला निर्माण, अनुसन्धान–विकास (R&D), अन्तर्राष्ट्रिय ब्रान्डिङ, सुक्खा बन्दरगाह–रेल लजिस्टिक सस्तो पार्ने र सबै स्वदेशी उद्योगलाई सस्तो ऊर्जा–ऋण दिने WTO–अनुकूल लगानीमा मोड्नु पर्दछ ।',
        ],
      ],
      conclusion:
        'नगद अनुदानलाई परीक्षण प्रयोगशाला, लजिस्टिक कटौती र R&D तर्फ मोड्दा WTO विवादबिना नै निर्यात प्रतिस्पर्धा बढ्दछ ।',
    },
    rubric: [
      ['Flagged WTO SCM Agreement risks to export-contingent cash subsidies post-2026.', '२०२६ पछि नगद निर्यात अनुदानमा WTO SCM जोखिम औँल्याइएको ।'],
      ['Shifted support to WTO-safe labs, R&D, branding, logistics, and broad domestic power cuts.', 'प्रयोगशाला, R&D, ब्रान्डिङ र लजिस्टिक लागत घटाउने वैधानिक उपाय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3077',
    subject: 'Trade Logistics & Connectivity',
    marks: 5,
    sourceTitle: 'Nepal Intermodal Transport Development Board (NITDB) & Trade Logistics',
    sourcePath: ECON_PDF,
    en: {
      title: 'Dry Ports (ICPs), Border Railways & Cutting Nepal’s Landlocked Logistics Penalty',
      question:
        'Shipping a container from Kathmandu to Kolkata/Haldia costs and delays drastically more than maritime peers—eating ~15%–20% of product value. Evaluate how Integrated Check Posts (ICPs), Birgunj/Bhairahawa/Dodhara dry ports, and border rail links cut transit costs.',
      introduction:
        'Being landlocked imposes a natural geographic penalty—only seamless multi-modal rail and automated border clearances prevent it from crippling Nepali trade.',
      sections: [
        [
          '1. Sources of Nepal’s Landlocked Transit Penalty',
          'Congested single-lane border truck queues, repeated physical cargo inspections in Kolkata/Raxaul, empty return-container fees, and sparse inland rail spurs inflate freight bills and perishability losses.',
        ],
        [
          '2. Multi-Modal Rail & Paperless Transit Solutions',
          'Extend direct Indian broad-gauge rail cargo spurs beyond Birgunj Sirsiya ICD into Biratnagar, Bhairahawa, and Nepalgunj; operationalize electronic Cargo Tracking Systems (ECTS) letting sealed transit containers pass Indian ports nonstop without bond delays; and negotiate coastal/inland river waterway access alongside functional northern Kerung/Tatopani dry ports.',
        ],
      ],
      conclusion:
        'ECTS GPS-sealed transit combined with multi-border broad-gauge rail ICDs cuts landlocked freight bills significantly.',
    },
    ne: {
      title: 'सुक्खा बन्दरगाह (ICP/ICD), सीमा रेल र भूपरिवेष्ठित ढुवानी लागत कटौती',
      question:
        'भूपरिवेष्ठित अवस्था र सिमानाको ढिलासुस्तीले नेपाली वस्तुको लागतमा १५–२०% अतिरिक्त ढुवानी भार थपेको छ । एकीकृत जाँच चौकी (ICP), बहु–सीमा रेल सञ्जाल र डिजिटल कार्गो ट्र्याकिङले लागत कसरी घटाउँछन्, लेख्नुहोस् ।',
      introduction:
        'भूपरिवेष्ठित भौगोलिक कठिनाइलाई आधुनिक रेल–सडक अन्तर–आबद्धता र कागजरहित पारवहन प्रणालीबाट मात्र प्रतिस्पर्धी बनाउन सकिन्छ ।',
      sections: [
        [
          '१. उच्च पारवहन लागतका कारण',
          'सीमा नाकामा ट्रकको लामो जाम, कलकत्ता–रक्सौलमा बारम्बार भौतिक जाँच, खाली कन्टेनर फिर्ता शुल्क र सिर्सियाबाहेक रेल सञ्जाल विस्तार नहुनु ।',
        ],
        [
          '२. बहु–माध्यम रेल र डिजिटल पारवहन (ECTS) सुधार',
          'विराटनगर, भैरहवा र नेपालगन्ज नाकासम्म मालवाहक ब्रोड–गेज रेल विस्तार गर्ने, GPS–सिल सहितको इलेक्ट्रोनिक कार्गो ट्र्याकिङ (ECTS) बाट बन्दरगाहबाट सिधा जाँचबिनै कन्टेनर ल्याउने तथा उत्तरी केरुङ–तातोपानी सुक्खा बन्दरगाह पूर्ण सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ECTS प्रविधि र मुख्य नाकाहरूमा रेल–सुक्खा बन्दरगाह आबद्धताले भूपरिवेष्ठित ढुवानी खर्च उल्लेख्य घटाउँछन् ।',
    },
    rubric: [
      ['Identified truck queues, repeated border inspections, and empty-container penalties.', 'सीमा जाम, दोहोरो जाँच र खाली कन्टेनर शुल्क पहिचान गरिएको ।'],
      ['Proposed broad-gauge rail spurs beyond Birgunj, ECTS GPS sealing, and northern ICP readiness.', 'बहु–नाका रेल विस्तार, ECTS ट्र्याकिङ र उत्तरी बन्दरगाह सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3078',
    subject: 'Intellectual Property & Niche Branding',
    marks: 5,
    sourceTitle: 'National Intellectual Property Policy & Patent/Trademark/GI Framework',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Geographical Indications (GI) for Nepali Products: Protecting Tea, Dhaka, Mustang Apple & Juju Dhau',
      question:
        'Without domestic Geographical Indication (GI) legislation, iconic Nepali names like "Ilam Tea," "Mustang Apple," "Palpali Dhaka," and "Bhaktapur Juju Dhau" face counterfeit dilution domestically and foreign registration risks abroad. Explain GI’s economic value.',
      introduction:
        'Geographical Indications tie unique reputation, terroir, and centuries of community craftsmanship to exclusive collective legal ownership.',
      sections: [
        [
          '1. Cost of Missing GI Law in Nepal',
          'Because Nepal’s outdated Patent, Design and Trademark Act 2022 lacks standalone *Geographical Indication* protection, cheap lowland lookalikes imitate "Mustang Apple" or "Ilam Orthodox" locally while overseas importers capture collective brand rents.',
        ],
        [
          '2. Enacting GI Law & Producer-Association Enforcement',
          'Pass a dedicated modern *Intellectual Property & Geographical Indication Act* enabling farmer/weaver associations (not single monopolies) to register collective GIs for Ilam Tea, Jumli Marshi, Mustang Apple, Palpali Dhaka, and Pashmina; enforce strict domestic truth-in-labeling; and file reciprocal GI protection across EU, India, and US markets.',
        ],
      ],
      conclusion:
        'Standalone GI legislation empowers community producers to defend authentic Nepali origin brands globally and earn premium prices.',
    },
    ne: {
      title: 'भौगोलिक सङ्केत (GI) कानुन: इलाम चिया, मुस्ताङ स्याउ, पाल्पाली ढाका र जुजु धौको संरक्षण',
      question:
        'नेपालमा छुट्टै भौगोलिक सङ्केत (GI) कानुन नहुँदा इलाम चिया, मुस्ताङ स्याउ, जुम्ली मार्सी र पाल्पाली ढाकाजस्ता विशिष्ट पहिचान नक्कली उत्पादनबाट मिचिएका छन् । GI संरक्षणको आर्थिक महत्त्व र कानुनी उपाय लेख्नुहोस् ।',
      introduction:
        'कुनै विशेष भूगोल, हावापानी र परम्परागत सिपसँग जोडिएको सामुदायिक ब्रान्ड जोगाई उच्च मूल्य पाउने कानुनी हतियार नै भौगोलिक सङ्केत (GI) हो ।',
      sections: [
        [
          '१. GI कानुन अभावको आर्थिक नोक्सानी',
          'पुरानो २०२२ को पेटेन्ट–डिजाइन–ट्रेडमार्क ऐनमा सामूहिक GI व्यवस्था नहुँदा सस्ता नक्कली वस्तुले सक्कली इलाम चिया वा मुस्ताङ स्याउको नाम प्रयोग गरी किसानको मूल्य बिगारेका छन् ।',
        ],
        [
          '२. आधुनिक GI ऐन र सामुदायिक ब्रान्ड दर्ता',
          'छुट्टै *बौद्धिक सम्पत्ति तथा GI ऐन* ल्याई उत्पादक सहकारी/सङ्घलाई सामूहिक GI दर्ता अधिकार दिने, स्वदेशी बजारमा नक्कली लेबल दण्डनीय बनाउने र युरोप–भारत–अमेरिकामा पारस्परिक GI दर्ता सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'छुट्टै GI ऐन र सामुदायिक उत्पत्ति संरक्षणले नेपाली मौलिक कृषि–हस्तकला ब्रान्डलाई विश्व बजारमा उच्च मूल्य दिलाउँछ ।',
    },
    rubric: [
      ['Noted absence of standalone GI law under 2022 Act exposing origin brands to counterfeits.', '२०२२ ऐनमा GI अभाव र नक्कली लेबल क्षति औँल्याइएको ।'],
      ['Proposed dedicated GI Act, producer-association collective rights, and foreign GI filing.', 'छुट्टै GI ऐन, सामूहिक दर्ता र अन्तर्राष्ट्रिय सुरक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3079',
    subject: 'MSME Finance & Supply Chains',
    marks: 5,
    sourceTitle: 'NRB Fintech Guidelines & MSME Working Capital Studies',
    sourcePath: ECON_PDF,
    en: {
      title: 'MSME Supply-Chain Finance, Invoice Factoring & Digital B2B Credit Access',
      question:
        'Small Nepali suppliers wait 60–120 days for big supermarkets, contractors, and corporate buyers to pay invoices—starving them of working capital. Explain how digital Trade Receivables / Invoice Factoring (TReDS-style platforms) unlocks liquidity.',
      introduction:
        'Even profitable small manufacturers collapse when delayed buyer payments force them into expensive informal borrowing just to buy raw materials.',
      sections: [
        [
          '1. Working-Capital Crunch Facing Small Suppliers',
          'Big retailers and prime contractors use small MSMEs as free credit lines, delaying invoice settlements for months while commercial banks reject MSME loans lacking fixed land collateral.',
        ],
        [
          '2. Digital Invoice Discounting & Prompt-Payment Rules',
          'Launch an NRB-regulated digital *Trade Receivables Discounting Platform (Nepal TReDS)* letting verified MSMEs upload invoices accepted by AA-rated corporates/supermarkets or public agencies for instant competitive bank auction cash within 48 hours—paired with statutory 45-day maximum payment deadlines for large buyers.',
        ],
      ],
      conclusion:
        'Digital invoice factoring paired with statutory 45-day buyer payment limits turns unpaid bills into instant MSME working capital.',
    },
    ne: {
      title: 'साना उद्यम (MSME) आपूर्ति शृङ्खला वित्त र डिजिटल बिल डिस्काउन्टिङ (Invoice Factoring)',
      question:
        'साना नेपाली आपूर्तिकर्ताले ठुला मार्ट, उद्योग वा ठेकेदारबाट भुक्तानी पाउन ६०–१२० दिन कुर्नुपर्दा कार्यशील पुँजी अभाव झेलिरहेका छन् । डिजिटल इनभ्वाइस फ्याक्टरिङ (TReDS मोडल) ले कसरी तत्काल तरलता दिन्छ, लेख्नुहोस् ।',
      introduction:
        'नाफामा रहे पनि उधारो बिल समयमा नउठ्दा साना उद्योग कच्चा पदार्थ किन्न नसकेर महँगो अनौपचारिक ऋणको पासोमा पर्दछन् ।',
      sections: [
        [
          '१. साना आपूर्तिकर्ताको कार्यशील पुँजी सङ्कट',
          'ठुला खरिदकर्ताले महिनाैँ उधारो भुक्तानी अड्काउने र बैङ्कले जग्गा धितोबिना साना उद्योगको उधारो बिल स्वीकार नगर्ने समस्या छ ।',
        ],
        [
          '२. डिजिटल बिल डिस्काउन्टिङ र ४५–दिने भुक्तानी नियम',
          'राष्ट्र बैङ्क नियमनमा *डिजिटल ट्रेड रिसिभेबल्स प्लेटफर्म* बनाई प्रमाणित ठुला कम्पनी/सरकारी निकायले स्वीकृत गरेको बिलमा बैङ्कबीच प्रतिस्पर्धी ब्याजमा ४८ घण्टाभित्रै नगद पाउने व्यवस्था तथा ठुला खरिदकर्तालाई ४५ दिनभित्र अनिवार्य भुक्तानी कानुनी सीमा तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल इनभ्वाइस फ्याक्टरिङ र ४५–दिने भुक्तानी कानुनले उधारो बिललाई तत्काल कार्यशील पुँजीमा रूपान्तरण गर्दछन् ।',
    },
    rubric: [
      ['Diagnosed 60–120 day buyer invoice delays starving asset-light MSME suppliers.', 'लामो उधारो भुक्तानीले कार्यशील पुँजी रोकेको पहिचान गरिएको ।'],
      ['Proposed regulated digital invoice factoring (TReDS) and statutory 45-day buyer limits.', 'डिजिटल इनभ्वाइस फ्याक्टरिङ र ४५ दिने भुक्तानी सीमा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3080',
    subject: 'Healthcare Industry & Import Substitution',
    marks: 5,
    sourceTitle: 'National Drug Policy & Domestic Pharmaceutical Manufacturing',
    sourcePath: ECON_PDF,
    en: {
      title: 'Strengthening Nepal’s Domestic Pharmaceutical Self-Reliance & WHO-GMP Standards',
      question:
        'Domestic factories supply roughly ~45%–50% of Nepal’s essential medicines, yet Nepal imports 100% of Active Pharmaceutical Ingredients (APIs), vaccines, and high-tech biologics while facing DDA inspection backlogs. Outline industrial policy fixes.',
      introduction:
        'Pandemic border shutdowns taught Nepal that reliable access to essential antibiotics, IV fluids, and chronic-care drugs is a matter of national security.',
      sections: [
        [
          '1. Structural Hurdles in Nepal’s Pharma Sector',
          'Tax structures sometimes tax imported raw packaging/excipients higher than finished imported medicines (inverted tariff), Department of Drug Administration (DDA) lacks bio-equivalence testing capacity, and domestic firms struggle to achieve export-grade WHO-GMP accreditation.',
        ],
        [
          '2. Correcting Inverted Tariffs & Scaling WHO-GMP Quality',
          'Eliminate inverted customs duties penalizing domestic packaging and API inputs, upgrade National Medicines Laboratory + DDA inspectorate capacity to enforce strict WHO-GMP and bio-equivalence parity (never compromising patient safety for local favoritism), and offer R&D tax credits for Himalayan botanical/herbal extracts and critical IV/generic lines.',
        ],
      ],
      conclusion:
        'Removing inverted input tariffs and enforcing export-grade WHO-GMP standards protects patient safety while cutting drug import dependence.',
    },
    ne: {
      title: 'स्वदेशी औषधि उद्योग आत्मनिर्भरता, उल्टो भन्सार दर सुधार र WHO-GMP गुणस्तर मापदण्ड',
      question:
        'नेपालमा ~४५–५०% आवश्यक औषधि स्वदेशमै बने पनि कच्चा पदार्थ (API), खोप र उच्च प्रविधि औषधि पूर्णतः आयात निर्भर छन् । उल्टो भन्सार शुल्क, DDA क्षमता अभाव र WHO-GMP गुणस्तर सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'महामारी र नाकाबन्दीको अनुभवले अत्यावश्यक औषधि र जीवनरक्षक स्लाइनमा गुणस्तरीय स्वदेशी उत्पादन राष्ट्रिय सुरक्षाकै विषय भएको पुष्टि गरिसकेको छ ।',
      sections: [
        [
          '१. स्वदेशी औषधि उद्योगका नीतिगत अवरोध',
          'तयारी औषधिभन्दा कच्चा पदार्थ र प्याकेजिङ सामग्रीमा भन्सार महँगो पर्ने "उल्टो भन्सार दर", औषधि व्यवस्था विभाग (DDA) मा जैविक–समानता (Bio-Equivalence) परीक्षण कमी र WHO-GMP स्तरोन्नति चुनौती ।',
        ],
        [
          '२. गुणस्तर कडाइ र भन्सार सुधार उपाय',
          'कच्चा पदार्थ–प्याकेजिङको उल्टो भन्सार तत्काल हटाउने, बिरामीको सुरक्षामा कत्ति पनि सम्झौता नगरी DDA परीक्षण प्रयोगशाला सुदृढ पारी कडा WHO-GMP लागू गर्ने तथा हिमाली जडीबुटी आधारित औषधि र अत्यावश्यक जेनेरिक उत्पादनमा R&D प्रोत्साहन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कच्चा पदार्थमा भन्सार सन्तुलन र अन्तर्राष्ट्रिय स्तरको WHO-GMP कडाइले सुरक्षित र आत्मनिर्भर औषधि उद्योग निर्माण गर्दछ ।',
    },
    rubric: [
      ['Identified inverted tariffs on raw inputs, 100% API import reliance, and DDA lab limits.', 'उल्टो भन्सार दर, API निर्भरता र DDA परीक्षण कमजोरी औँल्याइएको ।'],
      ['Balanced tariff correction with strict non-negotiable WHO-GMP/bio-equivalence safety.', 'कच्चा पदार्थ भन्सार सुधारसँगै कडा WHO-GMP सुरक्षा मापदण्ड राखिएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3081',
    subject: 'Creative Economy & Digital Trade',
    marks: 5,
    sourceTitle: 'Copyright Act 2059 & Creative/Craft Economy Exports',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Scaling Nepal’s Creative & Craft Economy: Copyrights, Design Hubs & Cross-Border E-Commerce',
      question:
        'From Mithila painting, Thangka art, and Nepali indie films/music to custom felt crafts, Nepal’s creative economy creates inclusive female and youth employment—yet fails to monetize globally due to cross-border shipping hurdles and weak copyright enforcement. Propose growth policies.',
      introduction:
        'Cultural creativity turns ancestral stories and women’s artisanal skills into zero-smokestack high-margin global exports.',
      sections: [
        [
          '1. Monetization & Export Friction in Creative Sectors',
          'Individual artisans lack international payment gateway integration (PayPal/Stripe alternatives), pay steep DHL/FedEx air parcel rates on small crafts, and see Nepali films, music, and Mithila motifs pirated locally and abroad.',
        ],
        [
          '2. Enabling Digital Payments, Postal Logistics & Copyright Protection',
          'Operationalize seamless inward global e-commerce settlement channels through NRB-licensed fintech gateways, negotiate subsidized Nepal Post international tracked micro-parcel rates for registered women/youth craft sellers, and strengthen Copyright Registrar + digital takedown enforcement.',
        ],
      ],
      conclusion:
        'Affordable tracked international micro-parcels, inward fintech gateways, and active copyright enforcement unlock global markets for Nepali creators.',
    },
    ne: {
      title: 'सिर्जनात्मक तथा शिल्प अर्थतन्त्र: प्रतिलिपि अधिकार, विश्व ई–कमर्स र सस्तो पार्सल लजिस्टिक',
      question:
        'मिथिला चित्रकला, थाङ्का, नेपाली चलचित्र–सङ्गीत र फेल्ट हस्तकलाले महिला र युवालाई उच्च रोजगारी दिए पनि अन्तर्राष्ट्रिय भुक्तानी, महँगो कुरियर र कमजोर प्रतिलिपि अधिकारले विश्व बजारमा खुम्चिएका छन् । प्रवर्द्धन उपाय लेख्नुहोस् ।',
      introduction:
        'प्रदूषणरहित सिर्जनात्मक अर्थतन्त्रले नेपाली कला, संस्कृति र महिला शिल्पलाई उच्च–मार्जिनको विश्वव्यापी निर्यातमा बदल्न सक्दछ ।',
      sections: [
        [
          '१. सिर्जनात्मक क्षेत्रका निर्यात अवरोध',
          'साना कलाकारसँग अन्तर्राष्ट्रिय अनलाइन भुक्तानी प्राप्त गर्ने सहज गेटवे नहुनु, सानो पार्सल पठाउन महँगो कुरियर शुल्क लाग्नु र डिजिटल पाइरेसी/नक्कल नियन्त्रण कमजोर हुनु ।',
        ],
        [
          '२. फिनटेक गेटवे, हुलाक पार्सल र प्रतिलिपि सुरक्षा सुधार',
          'राष्ट्र बैङ्क स्वीकृत फिनटेकबाट सहज अन्तर्राष्ट्रिय भुक्तानी भित्राउने, हुलाक सेवासँग साझेदारीमा साना शिल्प निर्यातका लागि सस्तो ट्र्याक–युक्त ई–कमर्स पार्सल दर मिलाउने तथा प्रतिलिपि अधिकार रजिस्ट्रार र डिजिटल पाइरेसी कारबाही कडा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहज अन्तर्राष्ट्रिय भुक्तानी, सस्तो ट्र्याक–युक्त पार्सल र कडा प्रतिलिपि सुरक्षाले नेपाली कलाकार–शिल्पीलाई विश्व बजारमा जोड्दछन् ।',
    },
    rubric: [
      ['Identified inward e-commerce payment limits, steep parcel shipping, and piracy losses.', 'भुक्तानी गेटवे, महँगो पार्सल र पाइरेसी समस्या पहिचान गरिएको ।'],
      ['Proposed NRB fintech collection, subsidized Nepal Post tracked parcels, and copyright checks.', 'फिनटेक गेटवे, सस्तो हुलाक पार्सल र प्रतिलिपि सुरक्षा सुझाइएको ।'],
    ],
  }),
];
