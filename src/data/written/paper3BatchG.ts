import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const PAPER_3_BATCH_G_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3163',
    subject: 'Demography & Spatial Policy',
    marks: 10,
    sourceTitle: 'Census 2078 Regional Depopulation & Rural Revitalization Policy',
    sourcePath: GEO_PDF,
    en: {
      title: 'Reviving Depopulating Hill Villages (*Ritto Gaun*): Eco-Retreats, Remote Work Hubs & Land-Reclamation Policy',
      question:
        'Census 2078 revealed negative population growth across 34 hill and mountain districts (e.g., Ramechhap, Khotang, Gulmi, Parbat), leaving abandoned stone houses, shrub-overgrown terraces (*Ritto Gaun*), and wildlife encroachment. Design a creative hill-revival strategy.',
      introduction:
        'Unchecked hollowing of Nepal’s mid-hills threatens cultural landscapes, worsens wildfire fuel loads, and overloads urban valley water and housing.',
      sections: [
        [
          '1. Structural Drivers of Hill Abandonment (*Ritto Gaun*)',
          'Substandard public high schools, missing emergency hospitals, monkey/boar crop destruction, and lack of year-round cash incomes push aspirational families down to Kathmandu or Terai highway towns—leaving elderly parents behind in half-empty wards.',
        ],
        [
          '2. Turning Emptying Ridges Into High-Value Agri-Tourism & Remote Work Villages',
          'Upgrade selective cluster settlements with reliable **FTTH fiber internet** and clean electric transport to attract domestic remote IT workers, wellness/writer retreats, and seasonal urban-retiree homestays; consolidate abandoned slopes via Municipal Land Banks into low-labor high-value perennials (walnuts, avocado, Timur, timber-agroforestry) immune to wild-boar raids; and prioritize residential model boarding schools inside mountain clusters.',
        ],
      ],
      conclusion:
        'Broadband infrastructure, model cluster schools, and perennial agroforestry turn emptying hill ridges into serene living landscapes.',
    },
    ne: {
      title: 'खाली हुँदै गएका पहाडी गाउँ (रित्तो गाउँ) पुनर्जीवन: इको–रिट्रिट, रिमोट–वर्क र बहुवर्षीय भूमि उपयोग नीति',
      question:
        'जनगणना २०७८ ले ३४ पहाडी–हिमाली जिल्लामा ऋणात्मक जनसङ्ख्या वृद्धि देखाएसँगै घर भत्किने, खेतबारी झाडी बन्ने र जङ्गली जनावरको आतङ्क बढेको छ । पहाडी गाउँ पुनर्जीवित पार्ने सिर्जनशील विकास रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'मध्यपहाड रित्तिँदै जाँदा सहरमा अनियन्त्रित चाप थुप्रिने मात्र होइन, पहाडको सांस्कृतिक भूगोल र डढेलो जोखिमसमेत भयावह बन्दै जान्छ ।',
      sections: [
        [
          '१. पहाडी बस्ती रित्तिनुका मुख्य धकेल्ने तत्व (Push Factors)',
          'गुणस्तरीय माध्यमिक विद्यालय र अस्पताल अभाव, बाँदर–बँदेलको बाली विनाश र नगद आम्दानीको कमीले युवा परिवार तराई र काठमाडौँ बसाइँ सर्दा गाउँमा वृद्धवृद्धा मात्र बाँकी छन् ।',
        ],
        [
          '२. फाइबर इन्टरनेट, इको–रिट्रिट र कम–श्रम बहुवर्षीय खेती',
          'छानिएका एकीकृत बस्तीमा उच्चगतिको फाइबर इन्टरनेट र सहज यातायात जोडी आन्तरिक रिमोट–वर्कर्स, लेखक/वेलनेस रिट्रिट र निवृत्त ज्येष्ठ नागरिकमैत्री आवासीय गाउँ बनाउने; बाँझो जमिनमा बाँदरले नखाने टिमुर, ओखर, एभोकाडो र काष्ठ वन लगाउने तथा आवासीय नमुना विद्यालय विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल पूर्वाधार, नमुना विद्यालय र बहुवर्षीय उच्च मूल्यको कृषि–वनले रित्तिँदै गएका पहाडमा नयाँ आकर्षण फर्काउँछ ।',
    },
    rubric: [
      ['Linked Census 2078 negative hill growth to poor schools/clinics and wildlife crop loss.', 'जनगणना २०७८ को ऋणात्मक वृद्धि र शिक्षा/स्वास्थ्य/वन्यजन्तु कारण औँल्याइएको ।'],
      ['Proposed FTTH remote-work retreats, perennial agroforestry, and residential model schools.', 'फाइबर रिमोट–वर्क, बहुवर्षीय कृषि र आवासीय नमुना विद्यालय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3164',
    subject: 'Regional Equity & Social Justice',
    marks: 10,
    sourceTitle: 'Nepal Human Development Reports & Madhesh Socio-Economic Indicators',
    sourcePath: FED_PDF,
    en: {
      title: 'Madhesh Province Human Development Catch-Up: Landlessness, Literacy, Maternal Nutrition & Agrarian Modernization',
      question:
        'Despite fertile alluvial soils and key industrial corridors, Madhesh Province lags behind national averages on female literacy, child malnutrition, Dalit (*Musahar/Chamar/Dom*) landlessness, and institutional sanitation. Propose an accelerated HDI catch-up mission.',
      introduction:
        'Nepal cannot realize inclusive prosperity while its most densely populated flatland granary remains trapped in feudal agrarian inequality and deep gender-literacy gaps.',
      sections: [
        [
          '1. Paradox of Fertile Plains Alongside Acute Human Deprivation',
          'Skewed land concentration, entrenched caste hierarchy leaving *Musahar* and landless laborers reliant on informal debt, child marriage dampening female secondary completion, and shrinking groundwater aquifers hold Madhesh’s Multidimensional Poverty near ~24% despite abundant highway access.',
        ],
        [
          '2. Four-Pillar *Madhesh HDI Acceleration Compact*',
          'First, complete cadastral *Chhath/Dalit land-title regularization* alongside skill-grants shifting youth off predatory agricultural bondage; second, expand *Beti Padhao* bicycle/scholarship stipends seamlessly through Grade 12 linked to delaying marriage past 20; third, deploy bilingual Maithili/Bhojpuri female community nutrition workers targeting adolescent anemia and maternal care; and fourth, invest in **Chure recharge ponds & solar micro-irrigation** securing year-round double-cropping.',
        ],
      ],
      conclusion:
        'Combining land-title justice, bilingual girls’ secondary schooling, and solar Chure water recharge unlocks Madhesh’s immense human and farm potential.',
    },
    ne: {
      title: 'मधेश प्रदेशको मानव विकास सूचकाङ्क (HDI) सुधार अभियान: भूमिहीनता, साक्षरता, मातृ पोषण र कृषि आधुनिकीकरण',
      question:
        'उर्वर समथर भूमि र प्रमुख औद्योगिक करिडोर हुँदाहुँदै पनि मधेश प्रदेश महिला साक्षरता, बाल कुपोषण, दलित भूमिहीनता र बहुआयामिक गरिबीमा पछाडि छ । मधेशको मानव विकास तीव्र गतिमा उकास्ने एकीकृत कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'सबैभन्दा उच्च जनघनत्व र कृषि क्षमता भएको मधेश प्रदेशको मानव विकास पछाडि रहुन्जेल समग्र नेपालको समृद्धि अधुरो रहन्छ ।',
      sections: [
        [
          '१. उर्वर भूमि र उच्च गरिबीबीचको विरोधाभास',
          'असमान भू–स्वामित्व, मुसहर–चमार लगायत दलित समुदायको भूमिहीनता र ऋण–पासो, बालविवाहका कारण किशोरीहरूको विद्यालय निरन्तरता टुट्नु तथा भूमिगत पानी घट्दै जानुले मानवीय विकासमा अवरोध पुर्‍याएको छ ।',
        ],
        [
          '२. चार–स्तम्भीय मधेश मानव विकास प्रवर्द्धन प्याकेज',
          'प्रथम, वास्तविक भूमिहीन दलितलाई सुरक्षित आवास–लालपुर्जा र गैर–कृषि सीप अनुदान दिने; द्वितीय, २० वर्षपछि विवाह र कक्षा १२ सम्म निरन्तरतासँग जोडिएको सशक्त छात्रवृत्ति अभियान चलाउने; तृतीय, मैथिली–भोजपुरी भाषी समुदाय स्वास्थ्यकर्मीमार्फत मातृ–किशोरी पोषण सुधार गर्ने; चतुर्थ, चुरे पुनर्भरण र सौर्य भूमिगत सिँचाइ विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भूमि न्याय, मातृभाषी पोषण अभियान, कक्षा १२ सम्म किशोरी छात्रवृत्ति र चुरे जल पुनर्भरणले मधेशको मुहार फेर्दछ ।',
    },
    rubric: [
      ['Diagnosed land skew, Dalit deprivation, early marriage, and female literacy gaps in fertile Madhesh.', 'भूमि असमानता, दलित वञ्चितीकरण र बालविवाह/साक्षरता खाडल औँल्याइएको ।'],
      ['Formulated land titles, Grade-12 girl stipends, bilingual nutrition outreach, and Chure recharge.', 'आवास पुर्जा, कक्षा १२ छात्रवृत्ति, मातृभाषी पोषण र चुरे जल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3165',
    subject: 'Remote Regional Development',
    marks: 10,
    sourceTitle: 'Karnali & Sudurpashchim Strategic Development & Connectivity Plans',
    sourcePath: GEO_PDF,
    en: {
      title: 'Karnali & Sudurpashchim Poverty Trap Escape: High-Altitude Connectivity, *Jadibuti* Hubs & Food Resilience',
      question:
        'Karnali and Sudurpashchim experience nearly double the national poverty incidence and severe stunting despite rich hydro, alpine pastures, and medicinal flora. Design an asset-based economic strategy escaping dependency on trucked white rice.',
      introduction:
        'Reducing Karnali to subsidized imported grain convoys ignores its unmatched ecological comparative advantage in organic high-altitude foods, herbal extracts, and adventure tourism.',
      sections: [
        [
          '1. Why Traditional Relief Entrenches Karnali’s Vulnerability',
          'Unfinished Karnali Corridor blacktopping and treacherous mountain airstrips make consumer goods prohibitively costly—while importing cheap low-nutrition white rice displaced resilient native *Kaguno, Chino, Marshe*, and *Uwa* farming, worsening child stunting.',
        ],
        [
          '2. Connectivity, Local Crop Revival & Processed *Jadibuti* Clusters',
          'Accelerate all-weather two-lane blacktopping of Karnali and Seti Highways plus reliable STOL runway lighting/weather radar; create **Organic Mountain Nutrition Procurement Programs** buying farmers’ *Marshe*, buckwheat, apples, and beans at guaranteed MSPs for schools and security forces; and shift raw *Yarsagumba, Jatamansi,* and *Kutki* smugglers toward local primary extraction/distillation hubs in Jumla and Dadeldhura.',
        ],
      ],
      conclusion:
        'All-weather highway links, MSP procurement of native grains, and domestic *Jadibuti* processing transform Western Nepal from aid dependence to green prosperity.',
    },
    ne: {
      title: 'कर्णाली र सुदूरपश्चिमको गरिबी चक्र अन्त्य: उच्च–पहाडी सञ्जाल, जडीबुटी प्रशोधन र खाद्य आत्मनिर्भरता',
      question:
        'अथाह जलस्रोत, पाटन र बहुमूल्य जडीबुटी हुँदाहुँदै पनि कर्णाली र सुदूरपश्चिममा गरिबी र पुड्कोपन दर दोब्बर छ । अनुदानको सेतो चामलमाथिको निर्भरता घटाई स्थानीय क्षमतामा आधारित समृद्धि योजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कर्णालीलाई राहतको चामल पठाउने थलो होइन, अर्गानिक हिमाली खाद्यान्न, जडीबुटी प्रशोधन र साहसिक पर्यटनको राजधानीका रूपमा विकास गरिनुपर्दछ ।',
      sections: [
        [
          '१. परम्परागत राहतले गहिराएको परनिर्भरता',
          'कर्णाली र सेती करिडोर कालोपत्रे ढिलाइले ढुवानी महँगो हुनु तथा अनुदानको सेतो चामलले रैथाने कागुनो, चिनो, मार्सी र फापर विस्थापित गर्दा कुपोषण र परनिर्भरता दुवै बढेको छ ।',
        ],
        [
          '२. बाह्रमासे सडक, रैथाने बाली खरिद र जडीबुटी प्रशोधन केन्द्र',
          'कर्णाली–सेती करिडोर बाह्रै महिना कालोपत्रे र दुर्गम विमानस्थलमा आधुनिक मौसम प्रविधि जडान गर्ने; राज्यले सेतो चामलको सट्टा स्थानीय मार्सी, कोदो, फापर र सिमी न्यूनतम समर्थन मूल्यमा किनेर विद्यालय र सुरक्षा निकायमा आपूर्ति गर्ने; तथा जुम्ला र डडेल्धुरामा यार्सागुम्बा–जटामसी प्रशोधन केन्द्र खोल्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'बाह्रमासे सडक सञ्जाल, रैथाने बालीको सरकारी खरिद र जडीबुटी प्रशोधनले कर्णाली–सुदूरपश्चिमलाई स्वावलम्बी बनाउँछ ।',
    },
    rubric: [
      ['Critiqued subsidized white-rice displacement of nutritious local grains alongside road delays.', 'अनुदान चामलले रैथाने पोषण विस्थापन र सडक ढिलाइ औँल्याइएको ।'],
      ['Proposed corridor paving, state procurement of native crops, and Jumla/Dadeldhura Jadibuti hubs.', 'करिडोर कालोपत्रे, रैथाने खरिद र जडीबुटी प्रशोधन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3166',
    subject: 'Social Protection Reform',
    marks: 5,
    sourceTitle: 'Social Security Act 2075 & Graduation From Poverty Models',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming Nepal’s Social Security Allowances Toward Targeted Poverty-Graduation Ladders',
      question:
        'With cash allowances absorbing over 11% of Nepal’s federal budget and parties bidding up populist age-threshold cuts without means-testing, how can Nepal shift ultra-poor families from passive subsistence doles onto self-reliant graduation ladders?',
      introduction:
        'Cash protection guards vulnerable elderly and disabled citizens from starvation—yet working-age poverty requires pairing basic transfers with skills, assets, and market mentoring.',
      sections: [
        [
          '1. Sustainability Trap of Universal Unconditional Cash Escalations',
          'Blanket age-threshold cuts gift monthly Treasury cash equally to wealthy urban retirees and destitute widows while crowding out education and health budgets—and isolated small stipends fail to break generational poverty.',
        ],
        [
          '2. Designing a BRAC-Style *Poverty-Graduation* Social Floor',
          'Lock categorical elderly pension eligibility rationally at 70 (60 for ultra-vulnerable Dalits/Karnali/disabled) while permitting voluntary opt-out pledges by affluent pensioners; for working-age ultra-poor families, deploy 24-month **Graduation Bundles** combining consumption cash, productive livestock/micro-enterprise asset transfers, weekly financial coaching, and SSF informal insurance.',
        ],
      ],
      conclusion:
        'Pairing rationalized elderly age floors with 24-month productive Graduation bundles sustains fiscal health while lifting families permanently out of destitution.',
    },
    ne: {
      title: 'सामाजिक सुरक्षा भत्ता सुधार: निष्क्रिय नगद वितरणबाट गरिबी–उत्तीर्ण (Graduation) भर्‍याङतर्फ',
      question:
        'सङ्घीय बजेटको ११% भन्दा बढी हिस्सा सामाजिक सुरक्षा भत्तामा खर्च भइरहँदा लोकप्रियतावादका लागि उमेर घटाउने होड चलेको छ । भत्तालाई वित्तीय रूपमा दिगो बनाउँदै अतिविपन्न परिवारलाई आत्मनिर्भर बनाउने "गरिबी–उत्तीर्ण" मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'असहाय ज्येष्ठ नागरिक र अपाङ्गता भएकालाई भत्ता अपरिहार्य सुरक्षा हो तर काम गर्न सक्ने गरिब परिवारलाई नगदसँगै सीप र पुँजी दिएर गरिबीबाट माथि उकाल्नुपर्दछ ।',
      sections: [
        [
          '१. सर्वव्यापी उमेर घटाउने होडको वित्तीय जोखिम',
          'सम्पन्न सहरी निवृत्त र अतिविपन्नलाई एउटै कोटामा राखेर भत्ता उमेर घटाउँदा विकास बजेट सुक्दै जाने तथा केवल थोरै नगद बाँड्दा गरिबीको दुश्चक्र नटुट्ने समस्या छ ।',
        ],
        [
          '२. लक्षित उमेर सीमा र २४ महिने "गरिबी–उत्तीर्ण" प्याकेज',
          'वृद्धभत्ताको उमेर तार्किक रूपमा ७० (अति–जोखिम दलित/कर्णाली ६०) मा स्थिर राख्दै सम्पन्न नागरिकलाई स्वैच्छिक त्याग अभियान चलाउने; काम गर्ने उमेरका अतिविपन्नलाई २४ महिने "गरिबी–उत्तीर्ण" प्याकेज (जीविका भत्ता + पशुपालन/साना उद्यम पुँजी + साप्ताहिक वित्तीय परामर्श) बाट आत्मनिर्भर बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तार्किक उमेर मापदण्ड र उत्पादक सीप–पुँजीसहितको गरिबी–उत्तीर्ण कार्यक्रमले राज्यकोष जोगाउँदै गरिबी घटाउँछ ।',
    },
    rubric: [
      ['Critiqued populist blanket age cuts and inability of bare cash to break generational poverty.', 'लोकप्रिय उमेर कटौती र नगदमात्रैबाट गरिबी नटुट्ने कमजोरी औँल्याइएको ।'],
      ['Proposed stabilizing elderly thresholds plus 24-month asset-coaching Graduation bundles.', 'उमेर स्थिरीकरण र २४ महिने सम्पत्ति–परामर्श उत्तीर्ण प्याकेज सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3167',
    subject: 'Indigenous Rights & Development',
    marks: 5,
    sourceTitle: 'ILO Convention 169, Constitution Art. 51(j)(8) & Infrastructure Equity',
    sourcePath: CONST_PDF,
    en: {
      title: 'Indigenous *Janajati* Free, Prior and Informed Consent (FPIC / ILO 169) & Benefit-Sharing in Hydropower & Highways',
      question:
        'Nepal ratified ILO Convention 169, yet hydropower tunnels, high-voltage lines, and highways routinely trigger local *Adibasi Janajati* resistance after perfunctory city-hotel public hearings. How does genuine Free, Prior and Informed Consent (FPIC) turn conflict into partnership?',
      introduction:
        'Respecting indigenous land and cultural consent early builds durable community partners instead of years of costly project blockades.',
      sections: [
        [
          '1. Why Token Consultations Trigger Infrastructure Halts',
          'Holding English-jargon EIA hearings in Kathmandu or district centers without translating river-diversion and grave/sacred-site impacts into local Tamang, Magar, Gurung, Limbu, or Chepang tongues violates ILO 169 spirit—sparking compensation strikes years after construction starts.',
        ],
        [
          '2. Operationalizing Structured FPIC & Equity Benefit-Sharing',
          'Mandate early **Bilingual FPIC Negotiations** at village settlement level *before* license issuance; guarantee affected indigenous families transparent **10%–15% Local Equity Shares**, guaranteed local skilled-job quotas, cultural-heritage offsets, and continuous watershed royalty reinvestment via joint community monitoring boards.',
        ],
      ],
      conclusion:
        'Early native-language FPIC backed by equity shares and watershed protection turns infrastructure sites into shared regional prosperity.',
    },
    ne: {
      title: 'जलविद्युत् र राजमार्गमा आदिवासी जनजातिको पूर्व–सुसूचित मञ्जुरी (FPIC / ILO 169) र लाभ बाँडफाँट',
      question:
        'नेपालले ILO महासन्धि १६९ अनुमोदन गरे पनि सहरका होटेलमा औपचारिक सार्वजनिक सुनुवाइ गरेर जलविद्युत् र प्रसारण लाइन बनाउँदा स्थानीय आदिवासी–जनजाति प्रतिरोध हुने गरेको छ । वास्तविक FPIC र साझेदारी मोडल लेख्नुहोस् ।',
      introduction:
        'स्थानीय आदिवासी समुदायको भाषा, संस्कृति र जीविकोपार्जनमाथि पर्ने असरबारे सुरुमै इमानदार सहमति लिँदा आयोजना अवरोध होइन, स्थानीय अपनत्व बढ्दछ ।',
      sections: [
        [
          '१. औपचारिक सुनुवाइले निम्त्याउने आयोजना अवरोध',
          'प्राविधिक अङ्ग्रेजी शब्दावलीमा सदरमुकाममा मात्र EIA सुनुवाइ गर्दा प्रभावित तामाङ, लिम्बु, मगर वा चेपाङ समुदायका पवित्र स्थल र पानी–मूलको चिन्ता नसमेटिई पछि अवरोध र बन्द–हडताल निम्तिन्छ ।',
        ],
        [
          '२. स्थानीय भाषामा FPIC, सेयर स्वामित्व र लाभ साझेदारी',
          'लाइसेन्स दिनुअघि नै प्रभावित बस्तीमै मातृभाषामा तथ्य स्पष्ट पारी स्वतन्त्र, पूर्व र सुसूचित मञ्जुरी (FPIC) प्रक्रिया पूरा गर्ने; प्रभावित परिवारलाई सहुलियत स्थानीय सेयर, रोजगारी कोटा र रोयल्टीबाट जलाधार संरक्षण कोष अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मातृभाषामा इमानदार FPIC संवाद र स्थानीय सेयर स्वामित्वले आयोजना विवादलाई दिगो साझेदारीमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Critiqued city-hotel jargon hearings ignoring native tongues and cultural sites under ILO 169.', 'औपचारिक सुनुवाइले ILO १६९ र स्थानीय संस्कृति मिचेको औँल्याइएको ।'],
      ['Proposed settlement-level bilingual FPIC, equity shares, jobs, and watershed reinvestment.', 'बस्तीस्तरमा मातृभाषी FPIC र स्थानीय सेयर/रोयल्टी लाभ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3168',
    subject: 'Primary Healthcare Infrastructure',
    marks: 5,
    sourceTitle: 'Palika Basic Hospital Guidelines (5/10/15-Bed Standards)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Basic Palika Hospitals (5/10/15-Bed Rollout): Solving Empty Concrete Buildings Without Doctors or Diagnostics',
      question:
        'Under the One-Palika-One-Hospital drive, hundreds of shiny 5-, 10-, and 15-bed municipal hospital buildings stand near completion—yet many lack MBBS doctors, X-ray/lab technicians, and housing quarters. Suggest practical operationalization fixes.',
      introduction:
        'Concrete hospital blocks save zero maternal or trauma lives if empty wards wait years for central doctor postings and functional X-ray power.',
      sections: [
        [
          '1. "Hardware-First, Software-Later" Hospital Construction Flaw',
          'Contractors rush multi-crore civil walls in remote wards lacking three-phase electricity, medical waste pits, residential doctor quarters, or guaranteed operating budgets from municipal assemblies.',
        ],
        [
          '2. Turnkey Staffing Packages, Tele-Radiology & Hub-Spoke Mentorship',
          'Bundle multi-year civil contracts with **residential staff quarters and solar/backup oxygen** upfront; pool palika scholarships sponsoring local youths’ MDGP/MBBS/Nursing degrees bonded to 5-year service in home municipalities; pair basic hospitals via **Tele-Medicine & Tele-Radiology** directly to Provincial Tertiary Referral Hospitals; and contract NGO/private diagnostic lab partnerships where technicians are scarce.',
        ],
      ],
      conclusion:
        'Local bonded medical scholarships, residential quarters, and Provincial hub tele-mentorship transform silent buildings into life-saving local clinics.',
    },
    ne: {
      title: 'पालिका आधारभूत अस्पताल (५/१०/१५ शय्या): चिकित्सक र उपकरणविहीन खाली भवन सञ्चालन गर्ने उपाय',
      question:
        'एक पालिका–एक आधारभूत अस्पताल अभियानअन्तर्गत सैकडौँ पक्की भवन तयार हुँदै गए पनि एमबीबीएस डाक्टर, ल्याब प्राविधिक, आवासीय सुविधा र सञ्चालन बजेट अभावले सेवा सुरु हुन सकेको छैन । व्यावहारिक सञ्चालन उपाय लेख्नुहोस् ।',
      introduction:
        'डाक्टर, नर्स, ल्याब र बिजुलीबिनाका ठुला कंक्रीट भवनले ग्रामीण नागरिकको ज्यान बचाउन र सहर जाने बाध्यता रोक्न सक्दैनन् ।',
      sections: [
        [
          '१. भवन–केन्द्रित निर्माण र जनशक्ति खाडल',
          'तीन–फेज बिजुली, फोहोर व्यवस्थापन, डाक्टर आवास र वार्षिक सञ्चालन बजेट योजना नबनाई ठेकेदारबाट भवन मात्र ठड्याइँदा उपकरण र चिकित्सक अभाव देखिएको छ ।',
        ],
        [
          '२. स्थानीय बन्ड छात्रवृत्ति, आवास र प्रादेशिक टेलि–मेडिसिन सेतु',
          'अस्पतालसँगै डाक्टर/स्वास्थ्यकर्मी आवास र सौर्य/अक्सिजन प्रणाली अनिवार्य बनाउने, पालिकाले स्थानीय विद्यार्थीलाई ५ वर्षे सेवा बन्डसहित चिकित्सा–नर्सिङ छात्रवृत्ति दिने र आधारभूत अस्पताललाई प्रादेशिक विशेषज्ञ अस्पतालसँग टेलि–रेडियोलोजी र परामर्श नेटवर्कमा जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्थानीय बन्ड छात्रवृत्ति, चिकित्सक आवास र प्रादेशिक टेलि–मेडिसिन आबद्धताले आधारभूत अस्पताललाई जीवन्त सेवा केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Exposed building-only contracts missing 3-phase power, quarters, and recurring staff plans.', 'भवनमात्र बन्ने तर आवास, बिजुली र जनशक्ति योजना छुटेको औँल्याइएको ।'],
      ['Proposed palika-bonded local medical scholarships, staff quarters, and provincial tele-mentorship.', 'स्थानीय सेवा बन्ड छात्रवृत्ति, आवास र टेलि–मेडिसिन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3169',
    subject: 'Health Financing & Insurance',
    marks: 10,
    sourceTitle: 'Health Insurance Act 2074 & Universal Health Coverage (UHC) Sustainability',
    sourcePath: PF_PDF,
    en: {
      title: 'National Health Insurance Board (NHIB) Actuarial Solvency, Claim-Delay Backlogs & Mandatory Formal Enrollment',
      question:
        'Although Nepal’s Social Health Insurance program enrolled millions, private and public hospitals routinely drop out complaining of billion-rupee claim reimbursement delays, while healthy youth skip renewal causing *Adverse Selection*. Rescue NHIB’s financial sustainability.',
      introduction:
        'Universal Health Coverage collapses into frustrated out-of-pocket bankruptcy unless Health Insurance achieves rapid claims trust and healthy-risk pooling.',
      sections: [
        [
          '1. Actuarial Crisis: Adverse Selection & Manual Claims Backlog',
          'Because Rs. 3,500 family enrollment remains effectively *voluntary* in practice, primarily chronically ill households renew (*adverse selection*), exhausting claim pools; meanwhile, manual paper-bill auditing at NHIB delays hospital payouts by 6–12 months—fueling ghost-billing fraud and hospital boycotts.',
        ],
        [
          '2. Universal Payroll Integration, Digital AI Claim Audits & Co-Pay Discipline',
          'Enforce Section 3 of the Health Insurance Act 2074 making enrollment **mandatory with payroll deduction** for all civil servants, teachers, corporate SSF staff, and remittance passports—creating massive healthy risk pools; consolidate fragmented disease-relief verticals (Bipanna) straight into NHIB; deploy **automated DRG/AI digital claims verification** paying clean claims within 30 days; and institute small tiered co-payments (except poor/exempt groups) curbing unnecessary walk-in tertiary visits.',
        ],
      ],
      conclusion:
        'Mandatory formal-sector risk pooling paired with 30-day automated digital claim payouts restores hospital trust and UHC solvency.',
    },
    ne: {
      title: 'राष्ट्रिय स्वास्थ्य बिमा बोर्डको वित्तीय दिगोपन, दाबी भुक्तानी ढिलाइ र अनिवार्य आबद्धता सुधार',
      question:
        'स्वास्थ्य बिमामा लाखौँ परिवार जोडिए पनि ठुला अस्पतालले अर्बौँ भुक्तानी नपाएर सेवा रोक्ने र निरोगी नागरिकले नवीकरण नगर्दा "एडभर्स सेलेक्सन" (Adverse Selection) ले कोष रित्तिने सङ्कट देखिएको छ । बिमा प्रणाली जोगाउने उपाय लेख्नुहोस् ।',
      introduction:
        'निरोगी र बिरामी सबैको जोखिम साझेदारी (Risk Pooling) र अस्पताललाई छिटो डिजिटल भुक्तानीबिना स्वास्थ्य बिमा टिकाउन असम्भव हुन्छ ।',
      sections: [
        [
          '१. बिमा कोषको आर्थिक र व्यवस्थापकीय सङ्कट',
          'ऐच्छिक नवीकरणका कारण दीर्घरोगी मात्र बिमामा टिक्दा (Adverse Selection) प्रिमियमभन्दा दाबी खर्च धेरै छ भने अर्कोतर्फ कागजी बिल जाँच सुस्त हुँदा ६–१२ महिना भुक्तानी अड्किएर अस्पताल बाहिरिने र नक्कली बिलिङको जोखिम बढेको छ ।',
        ],
        [
          '२. अनिवार्य औपचारिक आबद्धता, डिजिटल दाबी जाँच र कोष एकीकरण',
          'स्वास्थ्य बिमा ऐन २०७४ दफा ३ लागू गरी निजामती, शिक्षक, SSF श्रमिक र वैदेशिक रोजगारमा जाने सबैलाई तलब–आधारित अनिवार्य बिमामा जोड्ने; विपन्न उपचारलगायत छरिएका कोष एउटै बिमा छातामा गाभ्ने; स्वचालित डिजिटल/AI बिल जाँचबाट ३० दिनभित्र भुक्तानी दिने र सामान्य सह–भुक्तानी (Co-Pay) अनुशासन लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'औपचारिक क्षेत्रको अनिवार्य आबद्धता र ३० दिने डिजिटल दाबी फर्स्योटले स्वास्थ्य बिमालाई दिगो र जनविश्वासिलो बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed adverse selection from voluntary renewals alongside slow paper claims causing hospital exits.', 'निरोगी नजोडिने प्रतिकूल छनोट र कागजी दाबी ढिलाइ पहिचान गरिएको ।'],
      ['Recommended mandatory payroll enrollment, Bipanna fund merger, 30-day digital claims, and co-pays.', 'अनिवार्य औपचारिक आबद्धता, कोष एकीकरण र ३० दिने डिजिटल भुक्तानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3170',
    subject: 'Healthcare Quality & Regulation',
    marks: 5,
    sourceTitle: 'Public Health Service Act 2075 & Medical Waste Governance',
    sourcePath: GG_PDF,
    en: {
      title: 'Combating Hospital-Acquired Infections, Biomedical Waste Incineration Gaps & Unlicensed Private Clinics',
      question:
        'Needle-filled infectious hospital waste routinely mixes into municipal garbage trucks while hundreds of unregistered private polyclinics and labs operate unchecked in districts. Propose stringent healthcare safety regulation.',
      introduction:
        'Facilities meant to heal citizens must not poison sanitation workers through bloody sharps or endanger patients inside unregulated backroom clinics.',
      sections: [
        [
          '1. Clinical Hygiene & Regulatory Blind Spots',
          'Small nursing homes omit expensive non-burn autoclave sterilization, dumping hazardous plastics and expired reagents illegally; simultaneously, weak provincial licensing inspections leave diagnostic labs running with rented doctor-signatures (*Ghost Specialists*).',
        ],
        [
          '2. Cluster Autoclaves, Live Licensure Registries & Infection Audits',
          'Establish shared municipal **Non-Burn Autoclave/Shredder Biomedical Waste Treatment Clusters** paid via mandatory hospital tipping fees; launch a QR-verifiable public Health Facility & Lab Registry exposing valid doctor/pathologist attendance; and tie NHIB insurance empanelment strictly to annual infection-control and waste-disposal certification.',
        ],
      ],
      conclusion:
        'Shared cluster autoclaves and QR-verified specialist attendance shut down unsafe clinics and hazardous biomedical dumping.',
    },
    ne: {
      title: 'अस्पतालजन्य सङ्क्रमण नियन्त्रण, जैविक फोहोर व्यवस्थापन र अवैध निजी क्लिनिक नियमन',
      question:
        'सुई र रगतसहितको जोखिमपूर्ण अस्पतालजन्य फोहोर सामान्य नगर फोहोरमा मिसाइने तथा दर्ता र विज्ञ डाक्टरबिनाका निजी क्लिनिक–ल्याबहरू निर्बाध चल्ने समस्या समाधानका लागि कडा स्वास्थ्य सुरक्षा नियमन उपाय लेख्नुहोस् ।',
      introduction:
        'बिरामी निको पार्ने संस्थाले नै असुरक्षित फोहोरबाट सफाइकर्मीलाई सङ्क्रमित पार्नु र फर्जी क्लिनिकबाट जनस्वास्थ्यमा खेलबाड गर्नु दण्डनीय विफलता हो ।',
      sections: [
        [
          '१. जैविक फोहोर र क्लिनिक दर्ताका विकृति',
          'साना नर्सिङ होममा अटोक्लेभ निर्मलीकरण नहुँदा रगत–सिरिन्ज सामान्य फोहोरमा फालिने तथा भाडाको डाक्टरको नाम टाँसेर बिनादर्ता ल्याब र क्लिनिक चलाउने प्रवृत्ति छ ।',
        ],
        [
          '२. साझा अटोक्लेभ क्लस्टर, QR दर्ता र बिमा आबद्धता सर्त',
          'नगरपालिकाले शुल्कमा आधारित साझा "नन–बर्न अटोक्लेभ जैविक फोहोर प्रशोधन केन्द्र" चलाउने, सेवाग्राहीले स्क्यान गरी डाक्टर र दर्ता वैधता देख्ने QR प्रणाली राख्ने र स्वास्थ्य बिमा आबद्धता फोहोर तथा सङ्क्रमण नियन्त्रण प्रमाणपत्रबिना नदिइने नियम बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा अटोक्लेभ केन्द्र र QR प्रमाणित क्लिनिक निगरानीले अवैध उपचार र खतरनाक अस्पतालजन्य फोहोर नियन्त्रण गर्दछ ।',
    },
    rubric: [
      ['Exposed mixing of infectious sharps into city waste and ghost-specialist private clinics.', 'सङ्क्रमित फोहोर मिसावट र भाडाका डाक्टरयुक्त अवैध क्लिनिक औँल्याइएको ।'],
      ['Proposed municipal non-burn autoclave hubs, public QR registries, and NHIB safety gating.', 'साझा अटोक्लेभ केन्द्र, QR दर्ता जाँच र बिमा सर्त सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3171',
    subject: 'Higher Education & Innovation',
    marks: 5,
    sourceTitle: 'National Science, Technology & Innovation Policy & University Reform',
    sourcePath: CONST_PDF,
    en: {
      title: 'STEM-Humanities Skills Mismatch in Higher Education & University Technology Transfer Incubators',
      question:
        'While Nepali universities graduate tens of thousands in outdated rote-memorized bachelor tracks who struggle for jobs, domestic agribusiness, hydropower, and tech firms complain of acute applied-engineering shortages. Bridge academia and industry via Technology Transfer Incubators.',
      introduction:
        'Universities thrive not by selling obsolete paper diplomas but by inventing localized engineering, agro-biotech, and digital solutions alongside industry.',
      sections: [
        [
          '1. Causes of Nepal’s University–Industry Chasm',
          'Syllabi take a decade to revise amid politicized university senates; zero intellectual-property royalty incentives discourage professors from patenting agricultural dryers or hydro-turbines; and arts/management courses omit data-analytics and workplace internships.',
        ],
        [
          '2. Campus *Technology Transfer Offices (TTOs)* & Co-Designed Curricula',
          'Grant autonomous academic boards fast-track annual curriculum updates incorporating mandatory 1-semester industry internships across TU, KU, PU, and provincial universities; establish **University Technology Transfer & Incubation Hubs** sharing patent licensing royalties 50:30:20 among researchers, departments, and universities; and offer state R&D matching vouchers when Nepali factories commission campus lab solutions.',
        ],
      ],
      conclusion:
        'Patent royalty sharing and R&D matching vouchers convert dormant campus labs into engines of domestic industrial innovation.',
    },
    ne: {
      title: 'उच्च शिक्षामा सीप असन्तुलन समाधान र विश्वविद्यालय प्रविधि हस्तान्तरण इन्क्युबेटर विकास',
      question:
        'विश्वविद्यालयबाट घोकन्ते डिग्री लिएका हजारौँ युवा बेरोजगार बस्ने तर स्वदेशी कृषि–प्रशोधन, हाइड्रो र आइटी उद्योगले व्यावहारिक दक्ष जनशक्ति नपाउने विरोधाभास अन्त्य गर्न विश्वविद्यालय–उद्योग प्रविधि इन्क्युबेटर कसरी विकास गर्ने ?',
      introduction:
        'उच्च शिक्षाको सार्थकता पुराना पाठ्यपुस्तक रटाएर प्रमाणपत्र बाँड्नुमा होइन, उद्योग र समाजका वास्तविक समस्या हल गर्ने अनुसन्धान र सीपमा निहित हुन्छ ।',
      sections: [
        [
          '१. विश्वविद्यालय र उद्योगबीचको खाडलका कारण',
          'राजनीतिक सिनेट विवादले पाठ्यक्रम १० वर्षसम्म नफेरिनु, प्राध्यापकलाई पेटेन्ट/अनुसन्धानबाट रोयल्टी नपाउने हुँदा आविष्कार प्रोत्साहन नहुनु र अनिवार्य उद्योग इन्टर्नसिप नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. प्रविधि हस्तान्तरण कार्यालय (TTO) र उद्योग सह–डिजाइन पाठ्यक्रम',
          'प्रत्येक विश्वविद्यालयमा १ सेमेस्टर उद्योग इन्टर्नसिप अनिवार्य गर्ने, आविष्कारको पेटेन्ट लाभ शोधकर्ता र विभागले बाँड्ने "प्रविधि हस्तान्तरण तथा इन्क्युबेसन केन्द्र" खोल्ने र स्वदेशी उद्योगले विश्वविद्यालय ल्याबमा शोध गराए सरकारबाट म्याचिङ भौचर अनुदान दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उद्योग इन्टर्नसिप, पेटेन्ट लाभ साझेदारी र म्याचिङ R&D भौचरले विश्वविद्यालयलाई स्वदेशी नवप्रवर्तनको इन्जिन बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed decadal curriculum stagnation, missing internships, and zero researcher IP incentives.', 'पुरानो पाठ्यक्रम, इन्टर्नसिप अभाव र पेटेन्ट प्रोत्साहन कमी औँल्याइएको ।'],
      ['Proposed mandatory internships, campus TTO patent-royalty splits, and industry R&D vouchers.', 'इन्टर्नसिप, TTO रोयल्टी र उद्योग R&D भौचर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3172',
    subject: 'Educational Technology Equity',
    marks: 5,
    sourceTitle: 'School Education Sector Plan (SESP) & Digital Learning',
    sourcePath: LGOA_PDF,
    en: {
      title: 'EdTech & Broadband Equity in Public Mountain Schools: Avoiding Gadget Dumping Without Teacher Training',
      question:
        'Municipalities and NGOs frequently celebrate distributing smart-boards and laptops to rural public schools—only for dust-covered hardware to sit locked in headmasters’ rooms within months. Design sustainable EdTech for mountain schools.',
      introduction:
        'Dropping smart TVs into classrooms without reliable power, Nepali/bilingual offline content, or confident teachers wastes scarce school funds.',
      sections: [
        [
          '1. Failures of Hardware-First "Smart Class" Procurement',
          'Schools in Rolpa or Taplejung lack 40 Mbps fiber, IT repair technicians, or battery backups—turning expensive touchboards into status trophies locked away from students out of theft/breakage fear.',
        ],
        [
          '2. Offline-First Micro-Servers, Teacher Mastery & Zero-Rated Learning',
          'Mandate a 30:40:30 municipal EdTech rule: max 30% on rugged solar-powered devices/offline **Raspberry-Pi local content servers** (hosting Nepali/English interactive STEM labs even without live internet), 40% on continuous peer **Teacher Pedagogical Coaching**, and 30% on 5-year repair maintenance; secure NTA zero-rated free mobile bandwidth for approved national learning portals.',
        ],
      ],
      conclusion:
        'Offline-capable solar school servers paired with continuous teacher coaching transform EdTech from locked hardware into joyous rural learning.',
    },
    ne: {
      title: 'ग्रामीण–पहाडी सामुदायिक विद्यालयमा शैक्षिक प्रविधि (EdTech) समता: उपकरण थुपार्ने होइन, शिक्षण रूपान्तरण',
      question:
        'पालिका र दाताले सामुदायिक विद्यालयमा स्मार्ट–बोर्ड र ल्यापटप बाँडे पनि बिजुली, इन्टरनेट र शिक्षक तालिम अभावमा उपकरण प्रधानाध्यापकको कोठामा थन्किने गरेका छन् । पहाडी विद्यालयका लागि दिगो EdTech मोडल लेख्नुहोस् ।',
      introduction:
        'शिक्षकको सीप र स्थानीय पाठ्यक्रमबिनाको महँगो स्मार्ट–स्क्रिन वितरणले सिकाइ स्तर उकास्दैन, केबल खरिद खर्च मात्र बढाउँछ ।',
      sections: [
        [
          '१. उपकरण–केन्द्रित स्मार्ट कक्षाको असफलता',
          'सजिलो मर्मत, इन्टरनेट र ब्याट्री ब्याकअप नहुनु तथा शिक्षकलाई डिजिटल शिक्षण विधि नसिकाई उपकरण मात्र थमाइँदा बिग्रिने डरले दराजमा ताल्चा लगाइने प्रवृत्ति छ ।',
        ],
        [
          '२. अफलाइन स्थानीय सर्भर, शिक्षक प्रशिक्षण र मर्मत बजेट नियम',
          'EdTech बजेटमा ३०% टिकाउ सौर्य–चार्जयुक्त उपकरण तथा इन्टरनेटबिनै चल्ने **अफलाइन स्थानीय सामग्री सर्भर**, ४०% निरन्तर शिक्षक तालिम–मेन्टरिङ र ३०% पाँचवर्षे मर्मत कोषमा छुट्याउने तथा राष्ट्रिय सिकाइ पोर्टलमा निःशुल्क मोबाइल डाटा (Zero-Rated) दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अफलाइन सामग्री सर्भर र शिक्षक शिक्षण सीपलाई प्राथमिकता दिने EdTech नीतिले दुर्गम विद्यार्थीको सिकाइ खाडल पुर्दछ ।',
    },
    rubric: [
      ['Exposed locked smartboards failing from absent maintenance, power, and teacher training.', 'तालिम, बिजुली र मर्मतबिना थन्किएका स्मार्ट–बोर्ड समस्या औँल्याइएको ।'],
      ['Formulated offline solar content servers, teacher coaching weights, and 5-yr repair budgets.', 'अफलाइन सर्भर, शिक्षक तालिम भार र मर्मत कोष नियम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3173',
    subject: 'Creative Economy & Heritage Skills',
    marks: 5,
    sourceTitle: 'Traditional Craft Industries & Cultural Enterprise Policy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Safeguarding Nepal’s Dying Traditional Artisans (*Lohakar*, *Patan Wood/Brass*, *Mithila*, *Thangka*) via Youth Apprenticeships',
      question:
        'Master artisans crafting Patan bronze-casting, Bhaktapur wood-carving, Terai *Mithila* painting, Tibetan *Thangka*, and Dalit *Lohakar/Sarki* ironwork are aging without youth apprentices due to caste stigma and low margins. Outline heritage-craft preservation policy.',
      introduction:
        'Once an unbroken 800-year generational master artisan retires without an apprentice, irreplaceable Nepalese artistic DNA vanishes forever.',
      sections: [
        [
          '1. Economic & Social Threats to Living Crafts',
          'Youth shun centuries-old blacksmithing, pottery, woodcarving, and lost-wax bronze casting due to historical caste stigma, respiratory kiln/foundry hazards, and middlemen capturing 70% of tourist export markups.',
        ],
        [
          '2. Master-Apprentice Stipends, Dignity Rebranding & Direct Export Design',
          'Launch national **Living Heritage Guild Fellowships** paying tax-free monthly stipends to youth apprentices training under certified *Ustad* master artisans alongside TEVT vocational degree equivalence; modernize workshops with fume-hoods and ergonomic tools; and link artisans directly to global museums and interior architects via GI branding.',
        ],
      ],
      conclusion:
        'Paid TEVT-accredited master apprenticeships and safe ergonomic studios dignify traditional crafts into lucrative youth careers.',
    },
    ne: {
      title: 'लोपोन्मुख परम्परागत शिल्पकार (लोहकार, पाटन धातु–काष्ठकला, मिथिला, थाङ्का) संरक्षण र युवा प्रशिक्षुता',
      question:
        'पाटनको धातु–मूर्ति, भक्तपुरको काष्ठकला, मिथिला चित्रकला, थाङ्का र परम्परागत लोहकार/सार्की शिल्प ज्ञान जातीय हेला र न्यून प्रतिफलले गर्दा नयाँ पुस्तामा नसरी लोप हुने खतरामा छ । शिल्प–संस्कृति जोगाउने नीतिगत उपाय लेख्नुहोस् ।',
      introduction:
        'पुस्तौँपुस्ता हस्तान्तरण हुँदै आएको अनुपम नेपाली शिल्पज्ञान मर्नु भनेको देशको मौलिक सांस्कृतिक पहिचान र उच्च मूल्यको निर्यात आधार गुम्नु हो ।',
      sections: [
        [
          '१. परम्परागत कला–शिल्पमाथिको सङ्कट',
          'ऐतिहासिक जातीय भेदभावको पीडा, स्वास्थ्यकर कार्यशाला अभाव र बिचौलियाले ७०% मुनाफा खाँदा युवा पुस्ताले पुर्ख्यौली आरन, माटो र मूर्ति कला त्याग्दै गएका छन् ।',
        ],
        [
          '२. गुरु–शिष्य छात्रवृत्ति, कार्यशाला आधुनिकीकरण र सोझो निर्यात',
          'प्रमाणित गुरु शिल्पकारसँग सिक्ने युवालाई मासिक निर्वाह भत्ता र TEVT समकक्षी प्रमाणपत्र दिने "जीवित सम्पदा प्रशिक्षुता कार्यक्रम" चलाउने, कार्यशालामा सुरक्षित औजार र धुवाँ–निकास जडान गर्ने तथा GI ब्रान्डिङमार्फत अन्तर्राष्ट्रिय डिजाइन बजारसँग सोझै जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ससम्मान गुरु–शिष्य भत्ता, आधुनिक सुरक्षित कार्यशाला र सिधा विश्व बजार पहुँचले परम्परागत शिल्पलाई सम्मानित युवा पेसा बनाउँछ ।',
    },
    rubric: [
      ['Linked aging artisans, caste stigma, unsafe workshops, and middleman capture to craft loss.', 'जातीय लाञ्छना, असुरक्षित कार्यशाला र बिचौलिया मार पहिचान गरिएको ।'],
      ['Proposed paid master-apprentice TEVT fellowships, ergonomic tools, and GI direct markets.', 'गुरु–शिष्य भत्ता, TEVT मान्यता र GI निर्यात सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3174',
    subject: 'Watershed & River Engineering',
    marks: 5,
    sourceTitle: 'Water-Induced Disaster Management & River Basin Planning',
    sourcePath: GEO_PDF,
    en: {
      title: 'River Training & Floodplain Encroachment Governance on Tinau, Koshi, Babai & Bagmati Corridors',
      question:
        'Each monsoon, violent river shifts and breached embankments along Koshi, Tinau, Babai, Rapti, and urban rivers submerge settlements built right inside active floodplains. Critique hard concrete-wall river training versus "Room for the River" spatial governance.',
      introduction:
        'Pinching roaring Himalayan rivers between narrow concrete walls invites catastrophic dike breaches once intense cloudbursts arrive.',
      sections: [
        [
          '1. Failure of Narrow Concrete-Wall Pinching & Sand Mining',
          'Encroached settlements, squatters, and lucrative riverfront subdivisions squeeze rivers into narrow artificial channels, raising monsoon water velocity while riverbed sand over-excavation undermines bridge piers and embankments simultaneously.',
        ],
        [
          '2. Enforcing "Room for the River" Zoning & Bio-Spur Integration',
          'Gazette mandatory non-negotiable **100-Year Floodplain Red-Zones** barring permanent municipal building permits (*Naksha Pass*) and utilities along riverbanks; replace fragile vertical concrete walls with flexible *gabion/vetiver-bamboo bio-engineered spurs* preserving natural setback flood corridors; and link basin upstream silt traps to strict riverbed-mining depth limits.',
        ],
      ],
      conclusion:
        'Strict floodplain red-zoning and bio-engineered setback corridors give Himalayan rivers space to pass safely without swallowing towns.',
    },
    ne: {
      title: 'तिनाउ, कोशी, बबई र बागमती नदी करिडोरमा तटबन्ध व्यवस्थापन र बाढी क्षेत्र अतिक्रमण नियन्त्रण',
      question:
        'प्रत्येक बर्खामा नदीको प्राकृतिक बाढी–मैदान (Floodplain) मिचेर बस्ती र प्लटिङ बसाउँदा तथा नदीलाई साँघुरो पक्की पर्खालमा थुन्दा तटबन्ध भत्किएर ठुलो धनजन क्षति हुने गरेको छ । "नदीलाई आफ्नै बाटो" (Room for the River) सिद्धान्तसहित समाधान लेख्नुहोस् ।',
      introduction:
        'नदीको प्राकृतिक फैलावट क्षेत्र मिचेर साँघुरो पर्खालमा कैद गर्दा जलवायुजन्य भीषण वर्षातमा विनाशकारी बाढी बस्तीमै पस्नु स्वाभाविक हुन्छ ।',
      sections: [
        [
          '१. साँघुरो पक्की पर्खाल र अवैध नदी दोहनको जोखिम',
          'खोलाकिनारको अतिक्रमण, नक्सापास खुला छोडिनु र पुलमुनि अनियन्त्रित गिट्टी–बालुवा उत्खननले नदीको गहिराइ र वेग असन्तुलित बनाई तटबन्ध र पुल भत्काउने गरेको छ ।',
        ],
        [
          '२. १००–वर्षे बाढी रेड–जोन र जैविक तटबन्ध (Bio-Engineering)',
          'सबै मुख्य नदीमा १००–वर्षे बाढी क्षेत्र नक्साङ्कन गरी किनारमा नक्सापास पूर्ण निषेध गर्ने, ठाडो कंक्रिट पर्खालको सट्टा फराकिलो सेटब्याक हरित करिडोर र बाँस–बेत/जालीको जैविक तटबन्ध बनाउने तथा गहिराइ नापेर मात्र वैज्ञानिक नदीजन्य उत्खनन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बाढी–मैदान रेड–जोन कडाइ र जैविक सेटब्याक हरित करिडोरले हिमाली नदीको बाढीबाट सहर र बस्ती सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Critiqued narrow concrete river pinching, bank encroachments, and bridge-pier undermining.', 'नदी साँघुरो पर्खाल, किनार अतिक्रमण र दोहन क्षति औँल्याइएको ।'],
      ['Proposed 100-year floodplain Naksha bans and Room-for-the-River bio-engineered setbacks.', '१००–वर्षे बाढी रेड–जोन र जैविक हरित सेटब्याक सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3175',
    subject: 'Forests & Climate Hazards',
    marks: 10,
    sourceTitle: 'National Wildfire Crisis Reviews & Community Forestry Adaptation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Escalating Spring Wildfire Crisis in Mid-Hill Pines: Community Firelines & Municipal Rapid Response',
      question:
        'Every dry Chaitra–Baisakh season, thousands of hectares of mid-hill chir-pine forests ignite across Nepal—shrouding Kathmandu and valleys in hazardous haze, destroying wildlife, and burning rural homes. Analyze human-ecological drivers and design community-firefighter governance.',
      introduction:
        'As hill out-migration ends traditional leaf-litter livestock bedding collection, drying pine-needle carpets have turned Nepal’s celebrated green hills into spring tinderboxes.',
      sections: [
        [
          '1. Changing Ecology & Institutional Blind Spots in Forest Fires',
          'Over 90% of Nepal’s wildfires start human-caused (careless agricultural *Jhum* brush burning, discarded cigarettes, deliberate poaching drives), accelerated by warming dry winters and thick flammable *Salla* (chir-pine) needle buildup that villagers no longer sweep for cattle bedding (*Sottar*); meanwhile, palikas lack fire-hydrant water tanks, protective fire gear, and rapid aerial buckets.',
        ],
        [
          '2. Turning Fuel Loads Into Pellets, Paid CFUG Fire Brigades & Early Alerts',
          'Incentivize Community Forest User Groups (CFUGs) to harvest dry pine needles commercially into **Briquettes, Pellets & Pine-Resin Biochar** ahead of Falgun; fund mandatory seasonal fireline cutting and controlled winter fuel-reduction burns via municipal disaster budgets; equip trained village youth with protective fire-suits, leaf-blowers, and ridge-top rainwater ponds linked to NASA/ICIMOD real-time thermal satellite SMS alerts.',
        ],
      ],
      conclusion:
        'Paying communities to convert flammable pine needles into briquettes and maintaining ridge-top fire-ponds breaks Nepal’s annual smoke emergency.',
    },
    ne: {
      title: 'मध्यपहाडी सल्ला वनमा डढेलो सङ्कट: सामुदायिक अग्निरेखा, खोटो/ब्रिकेट उपयोग र द्रुत प्रतिकार्य',
      question:
        'चैत–वैशाखमा देशभरका पहाडी वनमा लाग्ने डढेलोले उपत्यकालाई धुवाँको चपेटामा पार्दै बस्ती र जैविक विविधता नष्ट गरिरहेको छ । बसाइँसराइले सोत्तर नसोहोरिने परिस्थितिमा डढेलो नियन्त्रणको सामुदायिक तथा प्राविधिक रणनीति लेख्नुहोस् ।',
      introduction:
        'पहाडमा गाईवस्तु घटेपछि सल्लाका सुकेका पात (सोत्तर) जङ्गलमै थुप्रिनु र सुख्खा हिउँद लम्बिनुले सामान्य मानवीय लापरबाहीलाई महा–डढेलोमा बदलिदिएको छ ।',
      sections: [
        [
          '१. डढेलो बढ्नुका मानवीय र पारिस्थितिक कारण',
          '९०% भन्दा बढी आगलागी खेतीपातीको झाडी पोल्ने लापरबाही र चुरोटबाट सुरु हुन्छ; पशुपालन घटेपछि सोत्तर जम्मा भई इन्धन थुप्रिनु तथा सामुदायिक वन र पालिकासँग आगो निभाउने उपकरण र पानी–पोखरी नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. सोत्तरबाट ब्रिकेट/कोइला, सामुदायिक अग्नि–दस्ता र भू–उपग्रह अलर्ट',
          'फागुनअघि नै सामुदायिक वन उपभोक्ता समूहलाई सुकेका सल्लाका पात संकलन गरी **बायो–ब्रिकेट र बायोचार** बनाउने सहुलियत उद्योगमा जोड्ने; डाँडामा रिचार्ज–अग्नि पोखरी खन्ने र अग्निरेखा काट्न पालिकाबाट ज्याला–बजेट दिने; तथा ICIMOD उपग्रह तापीय सूचना पाउनेबित्तिकै सुरक्षित पोसाकयुक्त युवा अग्नि–दस्ता परिचालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सल्लाको सोत्तरलाई ब्रिकेट ऊर्जामा बदल्ने आर्थिक प्रोत्साहन र डाँडाको पानी–पोखरीसहितको युवा अग्नि–दस्ताले वसन्तकालीन डढेलो रोक्दछ ।',
    },
    rubric: [
      ['Linked abandoned pine-needle Sottar buildup and dry winters to 90% human-sparked fires.', 'पशुपालन कमीले थुप्रिएको सल्लाको सोत्तर र मानवीय लापरबाही पहिचान गरिएको ।'],
      ['Proposed briquette/biochar harvesting of needles, ridge fire-ponds, firelines, and CFUG gear.', 'सोत्तर ब्रिकेट उद्यम, अग्नि–पोखरी, अग्निरेखा र युवा दस्ता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3176',
    subject: 'Biodiversity & Rural Livelihoods',
    marks: 5,
    sourceTitle: 'Wildlife Damage Relief Directives & Mid-Hill Agrarian Challenges',
    sourcePath: GEO_PDF,
    en: {
      title: 'Wild Boar, Monkey (*Bandar*) & Nilgai Farm Raids: Compensating Mid-Hill Farmers Alongside Biodiversity Conservation',
      question:
        'While Nepal proudly doubled tiger numbers in national parks, uncompensated mid-hill crop devastation by exploding monkey (*Bandar*), wild boar, and Terai *Nilgai* populations drives thousands of farmers to abandon cultivation entirely. Propose humane coexistence and relief fixes.',
      introduction:
        'Conservation collapses morally if rural smallholders bear 100% of wildlife feeding costs on their family maize plots without swift, accessible compensation.',
      sections: [
        [
          '1. Why Current Wildlife Relief Leaves Hill Farmers Bitter',
          'Existing Wildlife Damage Relief Directives cover deadly elephant/tiger/leopard attacks slowly via complex forest-office paperwork—yet ignore chronic daily monkey and wild-boar destruction of maize, potatoes, and orchards, turning villagers hostile toward forest conservation.',
        ],
        [
          '2. Bio-Fencing, Non-Lethal Deterrents & Parametric Crop Relief',
          'Include verified chronic wild-boar/monkey/nilgai losses under simplified **Municipal Ward-Verified Fast Relief** paid within 30 days; subsidize low-maintenance **unpalatable border barrier crops** (*Timur*, prickly pear, *Sisal*, citronella, ginger-turmeric strips) around forest rims; deploy ultrasonic/solar-electric fencing safely; and permit scientific culling or sterilization of invasive pest-level wild boars/rhesus macaques under strict Division Forest permits.',
        ],
      ],
      conclusion:
        'Combining non-palatable bio-fences, fast ward-level crop relief, and scientific population management restores farmer coexistence with Nepal’s forests.',
    },
    ne: {
      title: 'बाँदर, जङ्गली बँदेल र नीलगाईबाट हुने बाली क्षति: किसान राहत र मानव–वन्यजन्तु सहअस्तित्व उपाय',
      question:
        'बाघ–गैँडा संरक्षणमा नेपाल सफल भए पनि मध्यपहाडमा बाँदर र बँदेल तथा तराईमा नीलगाईको आतङ्कले किसानहरू खेती नै छोड्न बाध्य भएका छन् । संरक्षण र किसान बाली बचाउबीचको मानवीय तथा व्यावहारिक समाधान लेख्नुहोस् ।',
      introduction:
        'वन्यजन्तु जोगाउने सम्पूर्ण लागत गरिब किसानको मकै र आलु बारीमा थोपरिएमा समुदायमा वन संरक्षणप्रतिको अपनत्व समाप्त हुन्छ ।',
      sections: [
        [
          '१. किसान आक्रोश र राहत निर्देशिकाको कमजोरी',
          'वन्यजन्तु क्षति राहत निर्देशिकाले बाघ–हात्तीको आक्रमणमा कागजी प्रक्रियापछि ढिलो राहत दिए पनि पहाडमा दैनिक रूपमा बाली सखाप पार्ने बाँदर र बँदेल क्षति नसमेट्दा किसानहरू निरुत्साहित छन् ।',
        ],
        [
          '२. जैविक बार, द्रुत वडा राहत र वैज्ञानिक जनसङ्ख्या व्यवस्थापन',
          'जङ्गल किनारमा बाँदर–बँदेलले नखाने **टिमुर, सिस्नो, अम्रिसो, अदुवा–बेसार र सिट्रोनेलाको जैविक बार** तथा सुरक्षित सौर्य तारबार अनुदान दिने; वडामार्फत प्रमाणित बाली क्षतिको ३० दिने सरल राहत कोष बनाउने र अति–बढेका नासक बँदेल/बाँदरमा वैज्ञानिक बन्ध्याकरण वा वन कार्यालयको कडा अनुमतिमा नियन्त्रण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अरुचिकर बालीको जैविक बार, छिटो वडा राहत र वैज्ञानिक सङ्ख्या नियमनले किसान र वन्यजन्तुबीच सन्तुलित सहअस्तित्व कायम गर्दछ ।',
    },
    rubric: [
      ['Exposed omission of monkey/boar/nilgai chronic crop destruction from complex relief rules.', 'बाँदर–बँदेल बाली क्षति राहतबाहिर रहेको र किसान पलायन पहिचान गरिएको ।'],
      ['Proposed unpalatable border crops, solar fencing, 30-day ward relief, and scientific control.', 'अरुचिकर जैविक बार, ३० दिने वडा राहत र वैज्ञानिक नियन्त्रण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3177',
    subject: 'Urban Construction & Pollution',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Construction Waste Rules',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Construction Demolition Debris, Riverbed Dumping & Acoustic Barriers Along Rapid Urban Highway Expansions',
      question:
        'Multi-year road expansions and urban high-rise demolitions leave mountains of uncovered cement dust, mud runoff, and broken rubble dumped into urban streams—suffocating cities. Outline strict Construction & Demolition (C&D) waste governance.',
      introduction:
        'Urban infrastructure upgrades lose citizen goodwill when builders cut costs by turning public roads into dust storms and riverbanks into concrete rubble pits.',
      sections: [
        [
          '1. Regulatory Blindness Around C&D Debris & Dust',
          'Municipal *Naksha Pass* building permits ignore demolition debris disposal plans entirely, contractors haul uncovered tipper trucks showering wet mud onto highways, and crushed concrete fills urban *Kholas* shrinking flood channels.',
        ],
        [
          '2. Mandatory C&D Recycling & Contractor Dust-Suppression Bonds',
          'Require a refundable **Demolition & Dust Escrow Bond** before municipal building demolition permits; establish private-municipal **C&D Crushing & Aggregate Recycling Yards** turning broken concrete cleanly into road sub-base and sidewalk pavers; and mandate green mesh tarpaulin shrouds, wheel-wash bays at highway sites, and continuous water misting enforced by steep automatic spot penalties.',
        ],
      ],
      conclusion:
        'Transforming concrete rubble into recycled road sub-base via escrowed builder compliance cleans both urban air and city rivers.',
    },
    ne: {
      title: 'सहरी निर्माण तथा भत्काइ फोहोर (C&D Waste), नदी अतिक्रमण र राजमार्ग विस्तार धुलो नियन्त्रण',
      question:
        'सहरका राजमार्ग विस्तार र पुराना भवन भत्काउँदा निस्कने ढुङ्गा–माटो र सिमेन्टको धुलो तथा भग्नावशेष खोला किनारमा फालिँदा सहरी प्रदूषण र बाढी जोखिम बढेको छ । कडा निर्माण–भग्नावशेष फोहोर (C&D Waste) सुशासन उपाय लेख्नुहोस् ।',
      introduction:
        'विकास निर्माणको नाममा नागरिकलाई वर्षौँ धुलो खुवाउने र खोलामा कंक्रिट थुपारेर साँघुरो बनाउने लापरबाही कडा ठेक्का सर्तबाटै रोकिनुपर्दछ ।',
      sections: [
        [
          '१. निर्माण फोहोर र धुलोमा नियामकीय कमजोरी',
          'भवन भत्काउने अनुमति दिँदा भग्नावशेष व्यवस्थापन योजना नमागिनु, खुला टिपरबाट हिलो–धुलो झार्दै हिँड्नु र खोला किनारमा कंक्रिट पुरेर बाढी क्षेत्र साँघुरो पारिनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. भग्नावशेष पुनःप्रशोधन केन्द्र र धुलो नियन्त्रण धरौटी नियम',
          'ठुला भवन निर्माण र भत्काइअघि फिर्ता हुने **धुलो तथा भग्नावशेष धरौटी** अनिवार्य राख्ने; पालिका–निजी साझेदारीमा कंक्रिट टुक्रा पेलेर सडकको सब–बेस र पेटी टायल बनाउने C&D रिसाइकल केन्द्र खोल्ने तथा निर्माण स्थलमा हरियो जाली, पाङ्ग्रा धुने बे र नियमित पानी छर्काइ अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भग्नावशेष रिसाइकल केन्द्र र निर्माण धरौटी कडाइले सहरको धुलो र खोलामा फालिने कंक्रिट फोहोर एकैसाथ रोक्दछ ।',
    },
    rubric: [
      ['Critiqued missing C&D disposal conditions in permits and concrete dumping into urban streams.', 'भग्नावशेष योजना अभाव र खोलामा कंक्रिट फालिने समस्या औँल्याइएको ।'],
      ['Proposed refundable dust/debris bonds, aggregate recycling yards, and shrouded wheel-wash rules.', 'धरौटी नियम, भग्नावशेष रिसाइकल केन्द्र र पाङ्ग्रा धुने बे सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3178',
    subject: 'Circular Waste Economy',
    marks: 5,
    sourceTitle: 'Circular Economy Plastics & Green Rural Enterprise',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Plastic Bottle Deposit-Return Machines & Biodegradable Leaf-Plate (*Tapari*) Micro-Enterprises',
      question:
        'Announced 40-micron plastic bag bans repeatedly collapse in Nepalese markets while PET drink bottles litter Himalayan trekking trails and urban drains. Contrast unenforceable bans with *Deposit-Return Systems (DRS)* and indigenous *Sal*-leaf *Tapari* enterprises.',
      introduction:
        'Policies beat plastic pollution when consumers and local women earn direct cash rewards from returning clean PET bottles and producing biodegradable *Tapari* ware.',
      sections: [
        [
          '1. Why Unaccompanied Plastic Bans Repeatedly Backfire',
          'Banning thin plastic bags without affordable, plentiful substitutes or producer collection incentives forces wet-market vendors back onto smuggled cheap polythene within months, while tourist beverage bottles pile inside river gorges.',
        ],
        [
          '2. Implementing PET Deposit-Return & *Sal*-Leaf *Tapari* Procurement',
          'Introduce a statutory **Rs. 2–5 PET Bottle & Aluminum Can Deposit-Return System (DRS)** refunded instantly at retail shops and trekking checkpoints (linking informal waste pickers formally); finance women’s community-forest cooperatives equipped with electric hydraulic presses making hygienic heat-sealed *Sal/Bhorla* leaf *Taparis* and bamboo straws; and mandate biodegradable plates across all government cafeterias and festivals.',
        ],
      ],
      conclusion:
        'Cash-backed PET bottle deposits and subsidized *Sal*-leaf *Tapari* machinery make circular zero-waste choices profitable for communities.',
    },
    ne: {
      title: 'प्लास्टिक बोतल डिपोजिट–रिटर्न (DRS) र परम्परागत सालको पातको टपरी उद्यम प्रवर्द्धन',
      question:
        '४० माइक्रोन प्लास्टिक झोला प्रतिबन्ध बारम्बार असफल हुने र पदमार्ग तथा नाली प्लास्टिक बोतलले भरिने समस्या छ । निष्क्रिय प्रतिबन्धको साटो "डिपोजिट–रिटर्न प्रणाली" र सालको पातको टपरी उद्यमले चक्रीय अर्थतन्त्र कसरी निर्माण गर्दछ ?',
      introduction:
        'सस्तो र व्यावहारिक विकल्प तथा आर्थिक प्रोत्साहनबिनाको कागजी प्लास्टिक प्रतिबन्ध बजारमा टिक्दैन ।',
      sections: [
        [
          '१. एकतर्फी प्लास्टिक प्रतिबन्ध असफल हुनुको कारण',
          'सस्तो जैविक विकल्प र उत्पादकको संकलन दायित्व नतोकिँदा बजार छिट्टै अवैध पातलो प्लास्टिकमै फर्किन्छ र पर्यटकीय पदमार्गमा पेय बोतल थुप्रिन्छन् ।',
        ],
        [
          '२. बोतल डिपोजिट–फिर्ता (DRS) र आधुनिक टपरी उद्यम',
          'प्रत्येक प्लास्टिक बोतल र क्यानमा **रु. २–५ फिर्ता हुने डिपोजिट–रिटर्न (DRS)** लागू गरी पसल वा पदमार्ग बिन्दुमै पैसा फिर्ता वा सफाइकर्मी आय सुनिश्चित गर्ने; सामुदायिक वनका महिला समूहलाई विद्युतीय हाइड्रोलिक मेसिनबाट सफा सालको टपरी बनाउने उद्यम अनुदान दिई सरकारी भोज र मेलामा अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बोतल डिपोजिट रकम र आधुनिक साल–टपरी उद्यम प्रवर्द्धनले फोहोर घटाउँदै ग्रामीण महिलालाई स्वच्छ रोजगारी दिन्छ ।',
    },
    rubric: [
      ['Explained why isolated 40-micron plastic bans collapse without viable substitutes or DRS.', 'विकल्पबिनाको प्लास्टिक प्रतिबन्ध असफलता कारण औँल्याइएको ।'],
      ['Proposed Rs. 2-5 PET Deposit-Return schemes and hydraulic Sal-leaf Tapari women cooperatives.', 'बोतल DRS प्रणाली र साल टपरी महिला सहकारी उद्यम सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3179',
    subject: 'Climate Finance & Diplomacy',
    marks: 5,
    sourceTitle: 'Green Climate Fund (GCF) Readiness & National Direct-Access Entities',
    sourcePath: PF_PDF,
    en: {
      title: 'Green Climate Fund (GCF) Direct-Access Entity Readiness & Avoiding Donor Project-Preparation Bottlenecks',
      question:
        'Despite acute climate vulnerability, Nepal struggles to tap billions in concessional Green Climate Fund (GCF) grants directly—instead paying hefty intermediary fees to UN/MDB agencies and waiting years on technical feasibility flaws. Strengthen Nepal’s direct climate-finance readiness.',
      introduction:
        'Climate justice requires Nepalese national agencies—not expensive foreign intermediary consultancies—to design, govern, and deliver adaptation projects.',
      sections: [
        [
          '1. Intermediary Reliance & Concept-Note Rejection Loops',
          'Having too few active accredited **Direct Access Entities (DAEs)** beyond AEPC/NTNC forces MoF to route proposals through slow international multilaterals taking 8%–10% overhead fees, while domestic proposals often stumble on weak climate-rationale hydrology data and fiduciary/safeguard documentation.',
        ],
        [
          '2. Fast-Tracking National Bank DAEs & Pre-Feasibility Pipeline Pools',
          'Fast-track GCF accreditation for commercially capable Nepali institutions (e.g., *Hydroelectricity Investment & Development Company [HIDCL]*, Agricultural Development Bank, and Town Development Fund) covering clean transit, climate-smart water, and resilient cities; fund a dedicated OPMCM/MoF **Climate Project Preparation Facility** pooling hydrologists and safeguard experts to deliver bankable GCF funding proposals rapidly.',
        ],
      ],
      conclusion:
        'Accrediting Nepali development banks as Direct Access Entities alongside a dedicated national project-prep team keeps climate funds agile and home-led.',
    },
    ne: {
      title: 'हरित जलवायु कोष (GCF) मा प्रत्यक्ष पहुँच निकाय (DAE) तयारी र आयोजना तर्जुमा अवरोध सुधार',
      question:
        'उच्च जलवायु जोखिमका बाबजुद नेपालले हरित जलवायु कोष (GCF) बाट सिधै ठुलो अनुदान ल्याउन नसकी विदेशी मध्यस्थकर्ता संस्थालाई ८%–१०% शुल्क तिर्नुपरेको र प्रस्ताव वर्षौँ अड्किने गरेको छ । प्रत्यक्ष जलवायु वित्त क्षमता सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'विदेशी निकायमार्फत होइन, स्वदेशी संस्थाहरूकै प्रत्यक्ष नेतृत्वमा हरित जलवायु कोष परिचालन गर्न सके मात्र अनुदानको अधिकतम हिस्सा समुदायमा पुग्दछ ।',
      sections: [
        [
          '१. विदेशी मध्यस्थता निर्भरता र प्रस्ताव अस्वीकृति चक्र',
          'AEPC/NTNC बाहेक पर्याप्त स्वदेशी प्रत्यक्ष पहुँच निकाय (DAE) नहुँदा UN/बहुपक्षीय बैङ्कको महँगो शुल्क तिर्नुपरेको तथा कमजोर जलवायु–वैज्ञानिक तथ्याङ्क र सामाजिक सुरक्षा दस्तावेजले प्रस्ताव ढिलो हुने गरेको छ ।',
        ],
        [
          '२. स्वदेशी बैङ्क/कोषको DAE मान्यता र राष्ट्रिय प्रस्ताव तयारी इकाइ',
          'कृषि विकास बैङ्क, नगर विकास कोष (TDF) र HIDCL जस्ता संस्थालाई GCF को प्रत्यक्ष पहुँच मान्यता दिलाउन तीव्र प्रक्रिया थाल्ने र अर्थ मन्त्रालयमा जलवायु विज्ञसहितको स्थायी "जलवायु आयोजना तयारी कोष" स्थापना गरी स्थानीय अनुकूलन र हरित यातायात प्रस्ताव तयार पारिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वदेशी विकास बैङ्कहरूलाई DAE मान्यता र समर्पित प्रस्ताव तयारी संयन्त्रले नेपालको जलवायु वित्त पहुँच र स्वामित्व दुवै बढाउँछ ।',
    },
    rubric: [
      ['Diagnosed 8-10% foreign intermediary overhead and scientific-rationale gaps in GCF bids.', 'विदेशी मध्यस्थ शुल्क र कमजोर जलवायु–तथ्य प्रस्ताव समस्या औँल्याइएको ।'],
      ['Proposed accrediting domestic TDF/ADBL/HIDCL as DAEs plus a Climate Project Prep unit.', 'स्वदेशी संस्थाको DAE मान्यता र प्रस्ताव तयारी इकाइ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3180',
    subject: 'Gender Health & Social Reform',
    marks: 5,
    sourceTitle: 'National Penal Code Sec. 168(3) & Menstrual Hygiene Dignity',
    sourcePath: CONST_PDF,
    en: {
      title: 'Menstrual Hygiene Dignity, Ending *Chhaupadi* Sheds & Safe School Washrooms Across Western Nepal',
      question:
        'Although the National Penal Code 2074 criminalized *Chhaupadi* (menstrual banishment), secret mud huts still claim lives to smoke asphyxiation and snakebites across Sudurpashchim and Karnali, while unsafe school toilets push girls to miss 20% of class days. Design holistic social-infrastructure solutions.',
      introduction:
        'Bulldozing sheds under police cameras fails if patriarchal village taboos survive—and girls drop out unless clean, private school sanitation exists.',
      sections: [
        [
          '1. Why Police Shed-Demolition Drives Alone Backfire',
          'After superficial *Chhaugoth-free* declarations, elders rebuild secret livestock sheds out of religious fear when priests (*Dhami-Jhankri*) and mothers-in-law remain unengaged; meanwhile, uncleaned pad-lacking school WASH facilities keep adolescent attendance depressed nationwide.',
        ],
        [
          '2. Engaging Cultural Leaders, Conditional Grants & Eco-Pad WASH Equity',
          'Partner *Dhami-Jhankri*, mothers-in-law (*Sasu*), and respected female elders as "Dignity Champions" separating sacred purity from natural biological menstruation; link municipal *Ward Social-Equity Grants* to verified zero-Chhaupadi household audits rather than one-off demolitions; and guarantee lockable water-supplied school toilets stocked with locally produced **reusable cotton/biodegradable pads** and incinerators.',
        ],
      ],
      conclusion:
        'Behavioral partnership with traditional community elders alongside private water-stocked school washrooms ends *Chhaupadi* sustainably.',
    },
    ne: {
      title: 'महिनावारी मर्यादा, छाउपडी गोठ अन्त्य र विद्यालयमा सुरक्षित शौचालय तथा स्वच्छता सुधार',
      question:
        'मुलुकी अपराध संहिता २०७४ ले छाउपडीलाई अपराध घोषित गरे पनि सुदूरपश्चिम र कर्णालीमा गोप्य गोठमा सर्पदंश र निसासिएर ज्यान जाने घटना तथा विद्यालयमा स्वच्छ शौचालय अभावले छात्राको पढाइ छुट्ने समस्या कायमै छ । समग्र सामाजिक–पूर्वाधार समाधान लेख्नुहोस् ।',
      introduction:
        'प्रहरी लगाएर गोठ भत्काउँदैमा मनभित्रको अन्धविश्वास हट्दैन; सांस्कृतिक अगुवासँग संवाद र विद्यालयमा मर्यादित शौचालय पूर्वाधार सँगै आवश्यक हुन्छ ।',
      sections: [
        [
          '१. केवल गोठ भत्काउने अभियानको सीमितता',
          'धामी–झाँक्री र सासू–पुस्तासँग संवाद नगरी गोठ भत्काउँदा डरले जङ्गल वा अँध्यारो कुनामा बस्ने जोखिम झन् बढेको छ भने पानी र प्याड निपटानबिनाका विद्यालय शौचालयले छात्राको हाजिरी घटाएको छ ।',
        ],
        [
          '२. सांस्कृतिक अगुवा संवाद, पालिका शर्त अनुदान र विद्यालय WASH',
          'धामी–झाँक्री, पुरोहित र सासू आमाहरूलाई मर्यादित महिनावारी अभियानको सारथि बनाउने, छाउपडीमुक्त वडाको निरन्तर सत्यापनसँग पालिका सामाजिक अनुदान जोड्ने तथा सबै विद्यालयमा पानी, चुकुल, स्थानीय पुनःप्रयोगयोग्य सेनेटरी प्याड र सुरक्षित निपटान कक्ष अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सांस्कृतिक नेतृत्वको रूपान्तरण र विद्यालयमा पानी–प्याडयुक्त सुरक्षित शौचालयले महिनावारी मर्यादा र छात्रा शिक्षा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued police-only shed demolition triggering secret huts alongside poor school WASH.', 'गोठमात्र भत्काउँदा गोप्य बसाइ र विद्यालय शौचालय अभाव पहिचान गरिएको ।'],
      ['Proposed Dhami/elder dialogue, conditional ward audits, and stocked private school WASH.', 'धामी–सासू संवाद, निरन्तर सत्यापन र विद्यालय स्वच्छता सुविधा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3181',
    subject: 'Alpine Ecology & Pastoralism',
    marks: 5,
    sourceTitle: 'High-Altitude Transhumance, Yak/Chauri Conservation & Himalayan Livelihoods',
    sourcePath: GEO_PDF,
    en: {
      title: 'Protecting Mountain Pastoralists (*Bhotia/Chauri* Herders) & Climate-Resilient Transhumance Corridors',
      question:
        'Traditional transhumance (*Goth* migration) of *Yak, Chauri,* and *Chyangra* goats sustains Nepal’s high-altitude cheese, *Chhurpi*, and Pashmina supply—yet shrinking pastures, invasive weeds, and protected-area restrictions are wiping out herding families. Propose mountain pastoralist protection.',
      introduction:
        'Losing Nepal’s transhumant mountain herders sacrifices both unique alpine biodiversity stewardship and priceless high-altitude dairy heritage.',
      sections: [
        [
          '1. Pressures Squeezing Himalayan Herding Communities',
          'Shrub encroachment from warming snowlines and *Cordyceps* harvest trampling degrade alpine *Kharkas* (meadows); strict conservation-area fines restrict winter grazing corridors; snow-leopard predation goes under-compensated; and harsh shepherd tents lack solar warmth or mobile vet support.',
        ],
        [
          '2. Co-Managed *Kharka* Permits, Solar *Goth* Kits & Premium *Chhurpi/Pashmina* Branding',
          'Formalize customary seasonal **Rotational Grazing Corridors** inside Conservation Areas and Buffer Zones via participatory *Bhotia/Sherpa/Mustangi* herding user committees; deploy high-altitude mobile solar shelters, vet deworming/FMD vaccination camps, and fast snow-leopard livestock insurance; and upgrade mountain *Chhurpi* (global dog-chew export boom) and *Chyangra Pashmina* cold-storage cooperatives.',
        ],
      ],
      conclusion:
        'Recognizing customary grazing permits alongside veterinary camps and *Chhurpi/Pashmina* value capture keeps alpine *Goths* vibrant.',
    },
    ne: {
      title: 'हिमाली पशुपालक (याक/चौरी र च्याङ्ग्रा गोठाला) संरक्षण र जलवायु–सहनशील खर्क करिडोर व्यवस्थापन',
      question:
        'हिमाली क्षेत्रको याक, चौरी, च्याङ्ग्रा र परम्परागत घुम्ती गोठ प्रणालीले छुर्पी, चीज र पश्मिना अर्थतन्त्र धाने पनि खर्क विनाश, निकुञ्ज प्रतिबन्ध र हिउँचितुवा क्षतिले गोठाला पेसा लोप हुँदै गएको छ । हिमाली पशुपालक जोगाउने उपाय लेख्नुहोस् ।',
      introduction:
        'हिमाली घुम्ती गोठाला संरक्षण नगरी उच्च हिमाली पाटनको पारिस्थितिकी सन्तुलन र निर्यातयोग्य छुर्पी–पश्मिना उद्योग टिक्न सक्दैन ।',
      sections: [
        [
          '१. हिमाली घुम्ती गोठालामाथिका दबाब',
          'जलवायु परिवर्तनले खर्कमा झार–बुटा फैलिनु, यार्सा सङ्कलनको चाप, संरक्षण क्षेत्रका कडा चरिचरन निषेध, हिउँचितुवाको आक्रमणमा ढिलो क्षतिपूर्ति र गोठमा स्वास्थ्य–पशु सेवा नहुनुले नयाँ पुस्ता पलायन भइरहेका छन् ।',
        ],
        [
          '२. सह–व्यवस्थापित चक्रीय खर्क अनुमति र छुर्पी–पश्मिना प्रवर्द्धन',
          'निकुञ्ज र संरक्षण क्षेत्रमा स्थानीय समितिको सहभागितामा परम्परागत चक्रीय खर्क मार्गलाई कानुनी मान्यता दिने; घुम्ती सौर्य गोठ–किट, खोप शिविर र छिटो हिउँचितुवा पशुधन बिमा लागू गर्ने तथा छुर्पी र च्याङ्ग्रा पश्मिनाको सहकारी प्रशोधन–बजार सुदृढ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'चक्रीय खर्क अनुमति, घुम्ती पशु–स्वास्थ्य सेवा र छुर्पी–पश्मिना मूल्य अभिवृद्धिले हिमाली गोठाला संस्कृति र अर्थतन्त्र बचाउँछ ।',
    },
    rubric: [
      ['Identified Kharka degradation, park grazing bans, snow-leopard losses, and harsh Goth conditions.', 'खर्क ह्रास, निकुञ्ज निषेध र हिउँचितुवा पशु क्षतिको समस्या औँल्याइएको ।'],
      ['Proposed rotational Kharka co-management, solar kits, fast predator insurance, and Chhurpi/Pashmina hubs.', 'चक्रीय खर्क अनुमति, पशु बिमा र छुर्पी–पश्मिना मूल्य शृङ्खला सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3182',
    subject: 'Emergency Medical Governance',
    marks: 5,
    sourceTitle: 'National Ambulance Guidelines 2078 & Pre-Hospital Trauma Care',
    sourcePath: GG_PDF,
    en: {
      title: 'Strengthening *Nepal Ambulance 102* & Pre-Hospital Highway Trauma Emergency Response Networks',
      question:
        'Hundreds of highway crash victims and obstetric emergency mothers die yearly because Nepal’s "ambulances" operate mostly as unequipped horizontal transport taxis without oxygen, paramedics, or GPS dispatch. Propose overhauling *102* pre-hospital emergency response.',
      introduction:
        'Surviving the critical "Golden Hour" after a Prithvi Highway crash or rural hemorrhage depends on trained paramedic care inside a GPS-dispatched ambulance—not random unequipped jeeps.',
      sections: [
        [
          '1. Fragmented Un-Equipped Ambulance Fleet',
          'Thousands of club-, palika-, and NGO-donated Category-C ambulances lack stretchers, suction, oxygen cylinders, defibrillators, or EMT paramedics—while absent unified *102* GPS dispatch forces families to dial disconnected personal phone numbers.',
        ],
        [
          '2. Unified Provincial *102* GPS Dispatch & Highway Trauma Hubs',
          'Enforce the National Ambulance Guidelines 2078 mandating every registered ambulance integrate into **Provincial 102 GPS Dispatch Command Centers**; phase out unequipped passenger vans by mandating Category-A/B retrofits staffed by trained Emergency Medical Technicians (EMTs); and establish stabilized **Highway Trauma Stabilization Units** every 50 km along East–West, Prithvi, Mugling–Narayanghat, and Mid-Hill corridors.',
        ],
      ],
      conclusion:
        'Mandatory EMT-staffed upgrades, 50-km highway trauma hubs, and unified *102* GPS dispatch save hundreds of "Golden Hour" lives annually.',
    },
    ne: {
      title: 'नेपाल एम्बुलेन्स "१०२" सेवा सुदृढीकरण र राजमार्ग ट्रमा आकस्मिक स्वास्थ्य सञ्जाल',
      question:
        'राजमार्ग दुर्घटना र प्रसूति आकस्मिकताका घाइतेहरू अक्सिजन, स्वास्थ्यकर्मी (EMT) र एकीकृत डिस्प्याच प्रणाली नभएको "सुतेको ट्याक्सी" सरह एम्बुलेन्सका कारण बाटोमै ज्यान गुमाउँछन् । १०२ पूर्व–अस्पताल आकस्मिक सेवा सुधार लेख्नुहोस् ।',
      introduction:
        'दुर्घटनापछिको निर्णायक "गोल्डेन आवर" (Golden Hour) मा ज्यान बचाउन साधारण गाडी होइन, तालिमप्राप्त पारामेडिक र GPS आबद्ध १०२ सञ्जाल आवश्यक हुन्छ ।',
      sections: [
        [
          '१. उपकरणविहीन र विखण्डित एम्बुलेन्स समस्या',
          'स्थानीय तह र क्लबले चलाएका अधिकांश श्रेणी–ग एम्बुलेन्समा अक्सिजन, सक्सन र दक्ष पारामेडिक नहुनु तथा एकीकृत १०२ कल सेन्टर नचल्दा चालकको निजी नम्बर खोज्दै समय खेर जाने अवस्था छ ।',
        ],
        [
          '२. प्रादेशिक १०२ GPS कमान्ड र ५०–किमी राजमार्ग ट्रमा केन्द्र',
          'सबै एम्बुलेन्सलाई अनिवार्य **प्रादेशिक १०२ GPS डिस्प्याच केन्द्र** मा जोड्ने, न्यूनतम उपकरण र EMT स्वास्थ्यकर्मीबिनाको एम्बुलेन्स नवीकरण रोक्ने तथा पूर्व–पश्चिम, पृथ्वी र मध्यपहाडी राजमार्गमा प्रत्येक ५० किमीमा प्राथमिक ट्रमा स्थिरीकरण केन्द्र सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकीकृत १०२ GPS डिस्प्याच, EMT जनशक्ति र राजमार्ग ट्रमा केन्द्र सञ्जालले आकस्मिक दुर्घटना मृत्युदर नाटकीय रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Critiqued horizontal taxi ambulances lacking EMTs, oxygen, and unified 102 GPS dispatch.', 'उपकरण–EMT विहीन एम्बुलेन्स र असम्बद्ध कल प्रणाली औँल्याइएको ।'],
      ['Recommended mandatory Provincial 102 GPS centers, Class A/B upgrades, and 50-km trauma hubs.', 'प्रादेशिक १०२ GPS डिस्प्याच र ५०–किमी ट्रमा केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3183',
    subject: 'Public Health & Youth Nutrition',
    marks: 5,
    sourceTitle: 'NCD Prevention Strategy & School Nutrition Regulation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Nutrition Transition & Rising Urban Ultra-Processed Junk Food Consumption Among Nepali Schoolchildren',
      question:
        'Nepal faces a growing "Double Burden of Malnutrition": rural stunting coexists with surging childhood obesity, childhood hypertension, and diabetes fueled by cheap ultra-processed instant noodles, sugary drinks, and salty chips outside school gates. Recommend public-health interventions.',
      introduction:
        'Allowing unregulated predatory junk-food billboards and sodium-loaded snacks at school gates creates an irreversible future Non-Communicable Disease (NCD) time bomb.',
      sections: [
        [
          '1. Corporate Snack Flood & Double Malnutrition Burden',
          'Aggressive TV/influencer ads displace nutrient-dense *Satu*, *Chiura*, eggs, and beans with cheap trans-fat/high-sodium packet snacks—simultaneously stunting micronutrient immunity and driving early metabolic syndrome across Nepali towns.',
        ],
        [
          '2. Front-of-Pack Warning Labels, Sugar Taxes & Junk-Free School Zones',
          'Mandate clear **Red/Black Front-of-Pack Warning Labels** ("High Sugar / High Salt / High Trans-Fat") on packaged foods under DFTQC rules; impose progressive excise **Health Taxes** on sugar-sweetened sodas and high-sodium instant snacks earmarked directly for school meals; and enforce municipal **200-Meter Junk-Food-Free School Perimeter Zones** banning school-canteen ultra-processed sales.',
        ],
      ],
      conclusion:
        'Front-of-pack warning labels, sugary-drink health taxes, and junk-free school canteens protect Nepal’s next generation from preventable lifelong disease.',
    },
    ne: {
      title: 'पोषण सङ्क्रमण र नेपाली स्कुले बालबालिकामा बढ्दो प्रशोधित जङ्क–फुड उपभोग नियन्त्रण',
      question:
        'ग्रामीण पुड्कोपनसँगै सहरी विद्यालय गेटमा सस्तो चाउचाउ, चिप्स् र गुलियो पेयको प्रयोगले बाल मोटोपन र मधुमेहको "दोहोरो कुपोषण भार" बढ्दो छ । बालपोषण जोगाउन प्रभावकारी जनस्वास्थ्य नियमहरू लेख्नुहोस् ।',
      introduction:
        'विद्यालय वरिपरि अनियन्त्रित जङ्क–फुड विज्ञापन र बिक्री रोक्न नसके भविष्यमा नसर्ने रोग (NCD) को स्वास्थ्य खर्चले राज्यकोष थाम्न सक्नेछैन ।',
      sections: [
        [
          '१. प्रशोधित खाजाको बाढी र दोहोरो पोषण भार',
          'आक्रामक विज्ञापनले सातु, चिउरा, अण्डा र गेडागुडी विस्थापित गरी अत्यधिक नुन, चिनी र ट्रान्स–फ्याटयुक्त प्याकेट खाजा बढाउँदा सूक्ष्म पोषक तत्व कमी र बाल मोटोपन एकैसाथ देखिएको छ ।',
        ],
        [
          '२. प्याकेट चेतावनी लेबल, चिनी कर र जङ्क–फुडमुक्त विद्यालय क्षेत्र',
          'खाद्य प्रविधि विभागमार्फत प्याकेटको अगाडि नै स्पष्ट "उच्च नुन/चिनी/फ्याट" चेतावनी लेबल अनिवार्य गर्ने, गुलियो पेय र नुनिलो स्न्याक्समा "स्वास्थ्य कर" लगाई विद्यालय पोषणमा खर्च गर्ने र विद्यालयको २०० मिटर वरिपरि जङ्क–फुड बिक्री पूर्ण निषेध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'चेतावनी लेबल, गुलियो पेयमा स्वास्थ्य कर र जङ्क–फुडमुक्त विद्यालय क्षेत्रले भावी पुस्तालाई नसर्ने रोगको महामारीबाट जोगाउँछ ।',
    },
    rubric: [
      ['Linked aggressive junk-food marketing to Nepal’s double burden of micronutrient gaps and obesity.', 'कुपोषण र बाल मोटोपनको दोहोरो पोषण भार पहिचान गरिएको ।'],
      ['Proposed front-of-pack warning labels, SSB health taxes, and 200m junk-free school zones.', 'अग्रभाग चेतावनी लेबल, चिनी कर र २०० मिटर निषेध सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3184',
    subject: 'Community Health Workforce',
    marks: 5,
    sourceTitle: 'Female Community Health Volunteers (FCHV) Strategy & Primary Care',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Protecting Female Community Health Volunteers (FCHVs): Moving From Token Allowances to Professional Career Ladders',
      question:
        'Over 50,000 Female Community Health Volunteers (*Mahila Swasthya Swayamsewika - FCHVs*) powered Nepal’s historic drops in child and maternal mortality—yet today overburdened aging volunteers receive meager dress/transport stipends without pensions or career advancement. Propose fair reforms.',
      introduction:
        'Celebrated globally on stage while paid a pittance locally, Nepal’s grassroots health backbone deserves dignified compensation, medical insurance, and professional pathways.',
      sections: [
        [
          '1. Exploitation Risk Under "Voluntary" Reliance',
          'Ministries and INGOs continually pile new NCD blood-pressure screening, dengue surveys, and nutrition duties onto FCHVs for tiny daily meeting allowances—while elderly retiring FCHVs leave decades of community service empty-handed.',
        ],
        [
          '2. Paid Monthly Retainers, Retirement Gratuity & ANM Upskilling Quotas',
          'Transition beyond token "volunteerism" by anchoring fixed municipal **Monthly Service Retainers**, free family enrollment in National Health Insurance + SSF pension schemes, and dignified **Lump-Sum Retirement Gratuities** at age 60; simultaneously open dedicated sponsored **ANM/CMA nursing upskilling seats** enabling young literate FCHVs to enter formal salaried health service.',
        ],
      ],
      conclusion:
        'Monthly retainers, health-insurance protection, retirement gratuities, and ANM career bridges honor FCHVs with real economic justice.',
    },
    ne: {
      title: 'महिला स्वास्थ्य स्वयंसेविका (FCHV) संरक्षण: नाममात्र भत्ताबाट मर्यादित पारिश्रमिक र वृत्ति मार्ग',
      question:
        'मातृ तथा बाल मृत्युदर घटाउन ऐतिहासिक भूमिका खेलेका ५०,००० भन्दा बढी महिला स्वास्थ्य स्वयंसेविकालाई पोसाक–यातायातका नाममा न्यून भत्ता दिएर अत्यधिक काम लगाउने तर अवकाशमा रित्तो हात पठाउने अवस्था छ । न्यायपूर्ण सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'नेपालको आधारभूत स्वास्थ्य प्रणालीको मेरुदण्ड बनेका महिला स्वयंसेविकाको श्रमलाई "स्वयंसेवा" को नाममा सस्तो शोषण गरिनुहुँदैन ।',
      sections: [
        [
          '१. "स्वयंसेवा" को नाममा बढेको कार्यबोझ र असुरक्षा',
          'खोप, भिटामिन र मातृ स्वास्थ्यसँगै रक्तचाप जाँच र डेंगु सर्वेक्षणसमेत थपिँदा पनि न्यून बैठक भत्ता मात्र पाउनु र ६० वर्षपछि रित्तो हात बिदा हुनुपर्ने अवस्था अन्यायपूर्ण छ ।',
        ],
        [
          '२. मासिक सेवा भत्ता, अवकाश उपदान र अनमी (ANM) वृत्ति सिँढी',
          'पालिकाले नियमित मासिक निर्वाह पारिश्रमिक (Retainer), निःशुल्क पारिवारिक स्वास्थ्य बिमा तथा योगदानमा आधारित निवृत्त उपदान सुनिश्चित गर्ने; साथै शिक्षित युवा स्वयंसेविकालाई कोटासहित छात्रवृत्तिमा अनमी/स्वास्थ्य सहायक पढी स्थायी सेवामा प्रवेश गर्ने मार्ग खुला गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियमित मासिक पारिश्रमिक, स्वास्थ्य बिमा, अवकाश उपदान र अनमी वृत्ति मार्गले स्वास्थ्य स्वयंसेविकाको योगदानको यथोचित सम्मान गर्दछ ।',
    },
    rubric: [
      ['Critiqued piling clinical tasks onto FCHVs under low stipends with zero retirement security.', 'थपिएको कार्यबोझ, न्यून भत्ता र रित्तो अवकाश अन्याय औँल्याइएको ।'],
      ['Proposed municipal monthly retainers, NHIB/SSF coverage, exit gratuities, and ANM upskilling.', 'मासिक पारिश्रमिक, बिमा, उपदान र अनमी वृत्ति कोटा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3185',
    subject: 'Meteorology & Early Warning',
    marks: 5,
    sourceTitle: 'Department of Hydrology and Meteorology (DHM) & Early Warnings for All',
    sourcePath: GEO_PDF,
    en: {
      title: 'Flood Forecasting, Doppler Weather Radar Coverage & Last-Mile SMS Alerts in Nepal’s Terai Basins',
      question:
        'Sudden localized cloudbursts triggered deadly floods across Roshi, Melamchi, and Terai rivers even as Nepal’s radar stations suffered maintenance blackouts. Explain how completing full national Doppler radar coverage and cell-broadcast SMS alerts transforms flood safety.',
      introduction:
        'Three extra hours of accurate hyper-local flood lead time saves entire riverside families, livestock, and grain stores before muddy crests strike.',
      sections: [
        [
          '1. Radar Blind Spots & Last-Mile Warning Bottlenecks',
          'While DHM operates Doppler radars in Surkhet, Palpa, and Udayapur, erratic spare-parts budgets cause downtime across critical Himalayan river catchments; meanwhile, warning bulletins posted on web PDFs fail sleeping rural households without loud sirens or localized cell alerts.',
        ],
        [
          '2. Uninterrupted Radar Telemetry, Impact-Based Forecasts & Cell-Broadcast Sirens',
          'Ensure non-lapsing dedicated technical O&M funding keeping all three Doppler radars and dense automated river-gauge sensors online 24/7 paired with upstream transboundary Tibetan/Indian river-level data sharing; upgrade from generic rain figures to **Impact-Based Color Forecasts**; and activate NTA **Cell-Broadcast (CB) Emergency SMS/Siren Alerts** geo-fenced straight to mobile towers inside flood-prone downstream wards.',
        ],
      ],
      conclusion:
        'Uninterrupted Doppler telemetry feeding geo-fenced *Cell-Broadcast* mobile sirens makes zero-casualty flood evacuation achievable.',
    },
    ne: {
      title: 'बाढी पूर्वानुमान, डपलर मौसम राडार सञ्जाल र तराई–नदी तटमा अन्तिम–माइल SMS चेतावनी प्रणाली',
      question:
        'रोशी, मेलम्ची र तराईका नदीमा आकस्मिक भीषण वर्षातले ठुलो क्षति पुर्‍याइरहँदा मौसम राडारको मर्मत अवरोध र वेबसाइटमा मात्र सीमित बुलेटिनले नागरिक समयमै सचेत हुन सक्दैनन् । पूर्ण डपलर राडार र सेल–ब्रोडकास्ट चेतावनी सुधार लेख्नुहोस् ।',
      introduction:
        'बाढी आउनु ३–४ घण्टाअघि नै सही स्थानीय चेतावनी मोबाइल र साइरनमा बज्दा मानवीय तथा पशुधन क्षति शून्यमा झार्न सकिन्छ ।',
      sections: [
        [
          '१. मौसम राडार अवरोध र अन्तिम–माइल चेतावनी खाडल',
          'सुर्खेत, पाल्पा र उदयपुरका डपलर राडार मर्मत बजेट र दक्ष जनशक्ति अभावमा बेलाबखत बन्द हुनु तथा मौसम बुलेटिन वेबसाइटमा मात्र थन्किएर रातमा सुतेका ग्रामीण तटीय बासिन्दासम्म नपुग्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. २४सै घण्टा राडार सञ्चालन, प्रभाव–आधारित पूर्वानुमान र सेल–ब्रोडकास्ट अलर्ट',
          'राडार र स्वचालित नदी गेज मर्मतका लागि अलग्गै नरोकिने प्राविधिक कोष राख्ने, सीमापार माथिल्लो तटीय जल–तथ्याङ्क साझेदारी बढाउने तथा जोखिम क्षेत्रका मोबाइल टावरमा एकैसाथ बज्ने **सेल–ब्रोडकास्ट (Cell-Broadcast) आपत्कालीन SMS र साइरन** अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अविच्छिन्न राडार प्रविधि र भौगोलिक सीमाभित्र बज्ने सेल–ब्रोडकास्ट मोबाइल साइरनले बाढीबाट हुने अकाल मृत्यु रोक्दछ ।',
    },
    rubric: [
      ['Identified Surkhet/Palpa/Udayapur radar O&M gaps and passive web-bulletin warning delays.', 'राडार मर्मत अवरोध र वेबसाइट बुलेटिनको सीमितता औँल्याइएको ।'],
      ['Recommended continuous radar O&M funding, impact-based warnings, and geo-fenced Cell-Broadcast.', 'अविच्छिन्न राडार कोष र टावर–लक्षित सेल–ब्रोडकास्ट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3186',
    subject: 'Urban Commons & Heritage',
    marks: 5,
    sourceTitle: 'Public Land Protection, Urban Open Spaces & Community Stewardship',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Preserving Sacred Groves (*Deurali/Religious Forests*), Urban *Tundikhel* Commons & Public Playgrounds',
      question:
        'Every growing town in Nepal witnesses quiet concrete encroachment over public *Parti* commons, ancient *Pokhari* ponds, temple groves (*Deurali Ban*), and open earthquake evacuation grounds like *Tundikhel*. Propose enforceable commons protection.',
      introduction:
        'Public commons are a city’s emergency lungs, groundwater recharge sponges, and earthquake survival sanctuaries—once concreted into shopping plazas, they are lost forever.',
      sections: [
        [
          '1. Slow Erosion of Sacred & Civic Commons',
          'Municipal councils themselves sometimes convert historic open meadows into commercial "view-towers" or rental stalls, while powerful land syndicates forge *Guthi/Parti* cadastral plots along riverbanks and temple forests.',
        ],
        [
          '2. Public Commons Digital Cadastre & *Right to Open Space* Rules',
          'Enact strict statutory prohibition barring any federal, army, or municipal agency from commercializing gazetted **Emergency Open Evacuation Parks, Sacred Groves, and Historic *Pokharis***; publish a geo-fenced public digital cadastre empowering ordinary citizens to audit municipal boundary changes online; and enforce mandatory 15% contiguous open green-park ratios inside all new land-plotting subdivisions.',
        ],
      ],
      conclusion:
        'Statutory bans on commercializing civic greens and transparent digital land cadastres guard cities’ lungs and quake evacuation havens.',
    },
    ne: {
      title: 'धार्मिक वन (देउराली), टुँडिखेलजस्ता सार्वजनिक खुला क्षेत्र र खेलमैदान संरक्षण',
      question:
        'तीव्र सहरीकरणसँगै सरकारी पर्ती जग्गा, पुराना पोखरी, देउराली धार्मिक वन र भूकम्पमा शरण लिने खुला मैदानसमेत व्यापारिक कम्प्लेक्स वा अतिक्रमणले साँघुरिँदै गएका छन् । सार्वजनिक साझा स्थान जोगाउने कडा नीतिगत उपाय लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक चौर र पोखरी सहरका फोक्सो, भूमिगत पानी पुनर्भरण क्षेत्र र विपद्‌मा नागरिकको ज्यान जोगाउने अन्तिम आश्रयस्थल हुन् ।',
      sections: [
        [
          '१. सार्वजनिक जग्गा र सांस्कृतिक वनमाथिको दोहोरो अतिक्रमण',
          'भू–माफियाले नक्कली कागजबाट सरकारी पर्ती र खोला किनार मिच्नुका साथै कतिपय पालिका स्वयंले खुला चौरमा भ्यु–टावर र व्यापारिक सटर बनाउने अदूरदर्शी प्रवृत्ति देखिएको छ ।',
        ],
        [
          '२. डिजिटल खुला स्थान नक्सा र व्यावसायिक निर्माण निषेध ऐन',
          'विपद् आश्रय खुला मैदान, ऐतिहासिक पोखरी र धार्मिक वनमा कुनै पनि निकायले व्यावसायिक भवन वा सटर बनाउन नपाउने कडा कानुनी निषेध गर्ने; सबै सरकारी/सार्वजनिक जग्गाको जिओ–फ्रेम्ड डिजिटल नक्सा नागरिकले हेर्न मिल्ने गरी सार्वजनिक गर्ने र नयाँ प्लटिङमा कम्तीमा १५% खुला हरित पार्क अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला स्थानको डिजिटल नक्सा पारदर्शिता र व्यावसायिक कंक्रीट निर्माण निषेधले सहरका हरिया फोक्सो र विपद् आश्रय जोगाउँछ ।',
    },
    rubric: [
      ['Exposed both private land-mafia grabbing and municipal commercial construction over parks.', 'भू–माफिया अतिक्रमण र पालिकाको व्यापारिक निर्माण दुवै आलोचना गरिएको ।'],
      ['Proposed statutory bans on commercializing evacuation/sacred greens and public GIS cadastres.', 'व्यापारिक निर्माण निषेध, डिजिटल नक्सा र १५% खुला क्षेत्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3187',
    subject: 'Social Cohesion & Mental Health',
    marks: 5,
    sourceTitle: 'Social Transformation Under Migration & Community Mental Well-Being',
    sourcePath: CONST_PDF,
    en: {
      title: 'Addressing Men’s & Boys’ Mental Health, Substance Abuse & Loneliness Amid Split Migrant Households',
      question:
        'While migration studies rightly spotlight left-behind wives and elders, rising depression, alcohol/substance dependence, loneliness, and male suicide rates among returnee men, border youths, and separated fathers also strain Nepali families. Recommend inclusive mental-health outreach.',
      introduction:
        'Patriarchal silence expecting Nepali men to endure debt, foreign isolation, and family strain "stoically" fuels tragic substance abuse and silent suicides.',
      sections: [
        [
          '1. Hidden Psychosocial Toll Across Split Families',
          'Migrant men returning injured or indebted after failed Gulf/European trips suffer acute shame and domestic tension without reintegration counseling, while lonely adolescents lacking parental mentoring drift into synthetic drug/alcohol dependency along border districts.',
        ],
        [
          '2. Destigmatized Community Counseling & Returnee Peer Networks',
          'Train ward health workers and FCHVs to screen alcohol dependence and male/youth depression sensitively without moral lecturing; integrate confidential **Psychosocial Reintegration Counseling** alongside economic loans at *Migrant Resource Centers (MRCs)*; and fund active sports/recreation youth hubs across Terai border and hill municipalities.',
        ],
      ],
      conclusion:
        'Breaking silent stigma through community psychosocial counseling and returnee peer support saves lives and heals fragmented households.',
    },
    ne: {
      title: 'विखण्डित आप्रवासी परिवारमा पुरुष तथा किशोर मानसिक स्वास्थ्य, दुर्व्यसन र एक्लोपन सम्बोधन',
      question:
        'वैदेशिक रोजगारीको सामाजिक असरमा महिला र वृद्धको पीडासँगै विदेशबाट रित्तो हात वा घाइते भई फर्केका पुरुष, सीमावर्ती किशोर र एक्लोपनमा परेका युवामा बढ्दो मदिरा/लागूऔषध दुर्व्यसन र आत्महत्या दर गम्भीर बन्दै छ । समावेशी मनोसामाजिक उपाय लेख्नुहोस् ।',
      introduction:
        '"पुरुषले रुनु हुँदैन र पीडा लुकाउनुपर्छ" भन्ने सामाजिक मान्यताले ऋण र असफलताको तनावलाई चुपचाप दुर्व्यसन र आत्महत्यामा धकेलिरहेको छ ।',
      sections: [
        [
          '१. आप्रवासी परिवार र युवामा देखिएको अदृश्य मनोवैज्ञानिक सङ्कट',
          'असफल वैदेशिक यात्राबाट ऋणसहित फर्किएका युवामा सामाजिक लज्जा र पारिवारिक तनाव बढ्नु तथा अभिभावकविहीन किशोरहरू सीमानाका क्षेत्रमा लागूपदार्थ र मदिराको कुलतमा फस्नु चिन्ताजनक विषय हो ।',
        ],
        [
          '२. लाञ्छनामुक्त सामुदायिक परामर्श र खेलकुद–पुनर्एकीकरण सञ्जाल',
          'वडा स्वास्थ्य चौकी र आप्रवासी स्रोत केन्द्र (MRC) मा सीप कर्जासँगै गोप्य मनोसामाजिक परामर्श र सहकर्मी सहायता समूह जोड्ने; सीमावर्ती तथा सहरी पालिकामा युवा खेलकुद र रचनात्मक क्लब विस्तार गरी दुर्व्यसन र डिप्रेसनको प्रारम्भिक उपचार सहज बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मनोसामाजिक परामर्श, सहकर्मी सञ्जाल र रचनात्मक युवा गतिविधिले आप्रवासी परिवार र युवाको मानसिक स्वास्थ्य सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Identified silent stigma, returnee debt shame, and border youth substance abuse gaps.', 'पुरुष लाञ्छना, ऋण तनाव र सीमा किशोर दुर्व्यसन पहिचान गरिएको ।'],
      ['Recommended MRC psychosocial integration, non-judgmental health screening, and youth hubs.', 'MRC मनोसामाजिक परामर्श, गोप्य जाँच र युवा खेलकुद केन्द्र सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3188',
    subject: 'School Nutrition & Local Economy',
    marks: 5,
    sourceTitle: 'National School Meals Program & Local Farm Procurement',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Strengthening Public-School Midday Meal (*Diwa Khaja*) Governance Using Local Grains & Mother-Group Audits',
      question:
        'Nepal’s federal *Diwa Khaja* (Midday Meal) program boosts basic-school attendance—yet Rs. 15–20 per-child stipends fail under inflation and occasionally fund instant packaged junk food. Propose farm-to-school nutrition and transparency upgrades.',
      introduction:
        'Every rupee spent on school lunches works twice when warm freshly cooked local millet, eggs, and greens simultaneously nourish children and pay neighboring women farmers.',
      sections: [
        [
          '1. Weaknesses Inside Current *Diwa Khaja* Delivery',
          'Fixed low Rs. 15/student cash caps (slightly higher in Karnali) erode under food inflation; handing loose cash directly to guardians or lazy kitchens invites store-bought biscuits/noodles; and poor storage spoils dry grains.',
        ],
        [
          '2. Home-Grown School Feeding & Mothers’ Committee Oversight',
          'Index per-child midday meal grants transparently to food CPI inflation while co-topping from municipal budgets; legally ban pre-packaged ultra-processed snacks and require weekly menus featuring local **eggs, seasonal greens, *Halwa/Jaulo*, and millet/buckwheat** contracted directly from local Women Farmer Cooperatives; and mandate daily smartphone photo logs verified by School **Mothers’ Nutrition Committees**.',
        ],
      ],
      conclusion:
        'Inflation-indexed *Home-Grown School Feeding* audited by Mothers’ Committees elevates classroom alertness and rural farm incomes together.',
    },
    ne: {
      title: 'सामुदायिक विद्यालय दिवा खाजा (Diwa Khaja) सुशासन: स्थानीय रैथाने अन्न र आमा समूह अनुगमन',
      question:
        'सरकारको विद्यालय दिवा खाजा कार्यक्रमले भर्ना र हाजिरी बढाए पनि प्रति–विद्यार्थी रु. १५–२० को न्यून रकम र बजारिया प्याकेट खाजाको दुरुपयोगले अपेक्षित पोषण सुधार हुन सकेको छैन । स्थानीय कृषिमा आधारित दिवा खाजा सुधार लेख्नुहोस् ।',
      introduction:
        'ताजा र स्थानीय खेतबारीबाट सिधै विद्यालय भान्सामा आउने दिवा खाजाले विद्यार्थीको पोषण र स्थानीय किसान महिलाको आम्दानी एकसाथ उकास्दछ ।',
      sections: [
        [
          '१. विद्यमान दिवा खाजा कार्यक्रमका कमजोरी',
          'महँगीअनुसार रु. १५–२० दर समयसापेक्ष नबढ्नु, नगद वा सुक्खा बिस्कुट–चाउचाउ बाँडिदिने लापरबाही र स्वच्छ भान्सा–भण्डारण पूर्वाधार नहुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. स्थानीय कृषि खरिद (Home-Grown Feeding) र आमा समूह निगरानी',
          'महँगी सूचकाङ्कअनुसार दर समायोजनमा पालिका सह–लगानी थप्ने, प्याकेट जङ्क–फुड पूर्ण निषेध गरी स्थानीय महिला सहकारीबाट अण्डा, हरियो साग, कोदो–फापर, जाउलो खरिद अनिवार्य गर्ने र विद्यालय "आमा पोषण अनुगमन समिति" बाट दैनिक गुणस्तर जाँच गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्थानीय किसान–केन्द्रित ताजा खाजा खरिद र आमा समूहको दैनिक निगरानीले दिवा खाजालाई प्रभावकारी पोषण र स्थानीय अर्थतन्त्रको इन्जिन बनाउँछ ।',
    },
    rubric: [
      ['Critiqued inflation-eroded Rs. 15-20 allowances and junk-snack substitution leaks.', 'न्यून दरको महँगी क्षय र प्याकेट जङ्क–फुड वितरण कमजोरी औँल्याइएको ।'],
      ['Recommended CPI indexing, women-co-op local menus, and Mothers’ Committee daily audits.', 'दर समायोजन, स्थानीय महिला सहकारी मेनु र आमा समूह अनुगमन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3189',
    subject: 'Accessible & Inclusive Tourism',
    marks: 5,
    sourceTitle: 'Accessible Tourism Standards & Inclusive Infrastructure',
    sourcePath: CONST_PDF,
    en: {
      title: 'Inclusive Eco-Accessibility in National Parks & Himalayan Trails for Senior Citizens and Wheelchair Visitors',
      question:
        'Nepal markets itself as the world’s premier nature destination, yet steep unrailed temple stairs, zero wheelchair viewing decks in Pokhara/Chitwan, and missing accessible rest-stops lock out senior travelers and visitors with disabilities. Outline *Accessible Tourism* reforms.',
      introduction:
        'Welcoming silver-hair retirees and travelers with disabilities opens one of the world’s fastest-growing, high-spending tourism niches while uplifting accessibility for Nepalis alike.',
      sections: [
        [
          '1. Untapped Silver-Economy & Disability Exclusion in Tourism',
          'Chitwan jungle safari jeeps, Pokhara lakeside trails, Lumbini heritage walkways, and popular hill viewpoints lack gentle-gradient boardwalks, wheelchair-accessible washrooms, or tactile audio guides—excluding affluent global senior tourists and Nepali wheelchair users alike.',
        ],
        [
          '2. Building Barrier-Free Heritage Loops & Trail Accessibility Grades',
          'Certify premier **Accessible Golden Loops** across Kathmandu Valley squares, Lumbini Peace Garden, Phewa Lakeside boardwalks, and Sauraha barrier-free jeep towers using gentle ramp grades (<1:12 slope) and universal restrooms; introduce clear trail-difficulty & step-count accessibility ratings (e.g., *Easy Wheelchair-Friendly* like Dhampus/Poon Hill base views vs *Alpine Strenuous*); and offer tax credits to eco-resorts adding ground-floor accessible suites.',
        ],
      ],
      conclusion:
        'Accessible boardwalks, gentle slopes, and transparent trail ratings make Nepal’s majesty welcoming for every body and age.',
    },
    ne: {
      title: 'राष्ट्रिय निकुञ्ज र हिमाली पदमार्गमा ज्येष्ठ नागरिक तथा अपाङ्गतामैत्री समावेशी इको–पर्यटन',
      question:
        'नेपाल प्रकृतिको अनुपम गन्तव्य भए पनि सिँढीमात्र भएका सम्पदा स्थल, ह्वीलचेयर–अमैत्री निकुञ्ज भ्यु–टावर र पहुँचयुक्त शौचालय अभावले ज्येष्ठ पर्यटक र अपाङ्गता भएका व्यक्ति वञ्चित छन् । समावेशी पहुँचयुक्त पर्यटन सुधार लेख्नुहोस् ।',
      introduction:
        'विश्वको तीव्र गतिमा बढिरहेको "सिल्भर इकोनोमी" (ज्येष्ठ पर्यटक) र अपाङ्गतामैत्री पर्यटन बजार भित्र्याउन अवरोधरहित संरचना अपरिहार्य छ ।',
      sections: [
        [
          '१. नेपाली पर्यटन पूर्वाधारमा पहुँचको अवरोध',
          'लुम्बिनी, पोखरा, चितवन र दरबार स्क्वायरमासमेत सुगम र्‍याम्प, ब्रेल–अडियो जानकारी र अपाङ्गमैत्री शौचालय नहुँदा उच्च खर्च गर्ने ज्येष्ठ पर्यटक तथा स्वदेशी अपाङ्गता भएका नागरिक घुमफिरबाट वञ्चित छन् ।',
        ],
        [
          '२. अवरोधरहित स्वर्ण–चक्र र पदमार्ग पहुँच ग्रेडिङ',
          'लुम्बिनी, फेवाताल र सौराहामा १:१२ ढलानको ह्वीलचेयर बर्डवाक र पहुँचयुक्त सफारी–टावर निर्माण गर्ने; पदमार्गमा ह्वीलचेयर–सहजदेखि कठिनसम्म स्पष्ट पहुँच स्तर नक्सा सार्वजनिक गर्ने तथा भुइँतलामा पहुँचयुक्त कोठा बनाउने रिसोर्टलाई कर प्रोत्साहन दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अवरोधरहित सम्पदा पथ र स्पष्ट पहुँच ग्रेडिङले नेपालको प्राकृतिक सौन्दर्यलाई हरेक उमेर र क्षमताका यात्रीका लागि खुला बनाउँछ ।',
    },
    rubric: [
      ['Highlighted barrier-heavy Lumbini/Pokhara/Chitwan sites missing out on high-value senior tourism.', 'सम्पदा–निकुञ्ज अवरोधले ज्येष्ठ र अपाङ्गता पर्यटक गुमेको औँल्याइएको ।'],
      ['Proposed accessible Golden Loops (<1:12 ramps), trail ratings, and resort retrofit tax incentives.', '१:१२ र्‍याम्प स्वर्ण–चक्र, पहुँच ग्रेडिङ र रिसोर्ट कर छुट सुझाइएको ।'],
    ],
  }),
];
