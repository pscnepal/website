import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';

export const PAPER_3_BATCH_J_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3256',
    subject: 'Agriculture & Agro-Ecology',
    marks: 10,
    sourceTitle: 'Agriculture Development Strategy (ADS) & Agro-Climatic Zoning',
    sourcePath: GEO_PDF,
    en: {
      title: 'Agro-Climatic Zoning & High-Altitude Greenhouse Modernization in Nepal',
      question:
        'Nepal spans tropical Tarai plains to alpine trans-Himalayan valleys within 150 km, yet crop planning ignores micro-climates. Analyze how strict agro-climatic zoning and climate-controlled greenhouses can transform farm incomes.',
      introduction:
        'Treating Mustang, Ilam, and Siraha with identical crop subsidies wastes public resources and ignores Nepal’s extraordinary vertical biodiversity.',
      sections: [
        [
          '1. Failures of Blanket Crop Subsidies',
          '**Ecological Mismatch**: Promoting water-intensive paddy on dry Tarai uplands or subsidizing chemical-heavy plains vegetables in fragile hill terraces degrades topsoil.',
          '**Seasonal Price Crashes**: Without altitude-staggered harvesting calendars, farmers across adjacent belts flood local markets simultaneously during peak weeks.',
        ],
        [
          '2. Zoning & Precision Greenhouse Policy',
          'Map every *Palika* into **Commodity Pocket Zones** (alpine apples/seabuckthorn, mid-hill kiwi/avocado/seed vegetables, Tarai super-grains/oilseeds) backed by zone-conditional grants.',
          'Deploy passive-solar UV-polyhouses, automated drip sensors, and thermal curtains in Mustang, Jumla, and Manang to extend vegetable growing seasons from 4 months to 10 months.',
          'Link zoning registries directly to municipal Krishi Branches so fertilizers, extension visits, and insurance match local soil suitability.',
        ],
      ],
      conclusion:
        'Aligning subsidies with altitude-specific comparative advantage and solar-assisted greenhouses turns geographical ruggedness into premium farm margin.',
    },
    ne: {
      title: 'नेपालमा कृषि–जलवायु क्षेत्रीकरण (Agro-Climatic Zoning) र उच्च पहाडी हरितगृह आधुनिकीकरण',
      question:
        '१५० किमी चौडाइमा तराईदेखि हिमालसम्मको विविध हावापानी हुँदाहुँदै कृषि अनुदान र बाली योजना भूगोलसुहाउँदो हुन सकेको छैन । कृषि–जलवायु क्षेत्रीकरण र आधुनिक हरितगृहले किसानको आय कसरी रूपान्तरण गर्न सक्छ ? विश्लेषण गर्नुहोस् ।',
      introduction:
        'मुस्ताङ, इलाम र सिरहालाई एउटै ढाँचाको अनुदान र बीउ–मल वितरण गर्दा तुलनात्मक लाभ गुम्ने र माटो बिग्रने समस्या देखिएको छ ।',
      sections: [
        [
          '१. एकनासे कृषि नीतिका कमजोरी',
          '**भौगोलिक बेमेल**: सुक्खा टारमा अत्यधिक पानी चाहिने बाली र भिरालो पाखामा रासायनिक मलकेन्द्रित खेतीले उत्पादकत्व घटाइरहेको छ ।',
          '**मौसमी मूल्य गिरावट**: उचाइअनुसार बाली पाक्ने समय नमिलाउँदा एउटै हप्तामा बजारमा तरकारी थुप्रिएर किसानले भाउ नपाउने अवस्था आउँछ ।',
        ],
        [
          '२. क्षेत्रीकरण र हरितगृह रणनीति',
          'सबै पालिकालाई **बाली पकेट क्षेत्र** (उच्च हिमाली स्याउ/ओखर, मध्यपहाडी किवी/तरकारी बीउ, तराई धान/तेलहन) मा वर्गीकरण गरी पकेट–केन्द्रित अनुदान मात्र दिने व्यवस्था गर्नुपर्छ ।',
          'जुम्ला, मुस्ताङ र मनाङमा सौर्य–तापीय युभी पोलीहाउस र थोपा सिँचाइ जडान गरी ४ महिनामात्र हुने तरकारी खेतीलाई १० महिनासम्म विस्तार गर्न सकिन्छ ।',
          'कृषि ज्ञान केन्द्र र पालिका कृषि शाखाले माटो सुहाउँदो बाली बीमा र मल कोटा क्षेत्रीकरण नक्सासँग आबद्ध गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भूगोल र उचाइअनुसारको बाली क्षेत्रीकरण तथा प्रविधियुक्त हरितगृह विस्तारले नेपालको भौगोलिक विविधतालाई उच्च कृषि आम्दानीमा बदल्न सक्छ ।',
    },
    rubric: [
      ['Critiques uniform subsidy mismatch across ecological belts', 'भौगोलिक विविधताविपरीत एकनासे अनुदानको समस्या औँल्याएको'],
      ['Proposes Palika commodity pocket zoning', 'पालिकास्तरको बाली पकेट क्षेत्रीकरण प्रस्ताव गरेको'],
      ['Details high-altitude solar greenhouse extension', 'उच्च पहाडी सौर्य हरितगृह र बेमौसमी उत्पादन उल्लेख गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3257',
    subject: 'Water & Irrigation',
    marks: 5,
    sourceTitle: 'Renewable Rural Energy & Micro-Irrigation Economics',
    sourcePath: FIN_PDF,
    en: {
      title: 'Solar Drip Micro-Irrigation vs Subsidized Diesel Pumps in Tarai & Hills',
      question:
        'Why should Nepal shift fiscal subsidies from imported diesel irrigation pumps to solar-powered drip and sprinkler micro-irrigation systems?',
      introduction:
        'Rural irrigation costs currently bleed foreign currency on diesel imports while depleting shallow Tarai aquifers.',
      sections: [
        [
          '1. Drawbacks of Diesel & Flood Irrigation',
          '**Import & Carbon Drain**: Farmers pay volatile imported diesel prices, raising vegetable production costs above Indian border competitors.',
          '**Aquifer & Nutrient Loss**: Flood irrigation wastes over 50% water via evaporation and leaches nitrogen below root zones.',
        ],
        [
          '2. Gains from Solar Micro-Irrigation',
          'Solar DC pumps coupled with **Drip/Sprinkler Kits** deliver near-zero daytime operating cost, saving 40–60% water and boosting yields by 25–35%.',
          'Pay-as-you-go municipal co-financing with net-metered surplus feeding local rural grids eliminates fuel dependency permanently.',
        ],
      ],
      conclusion:
        'Solar drip irrigation simultaneously cuts fuel imports, protects groundwater tables, and makes year-round horticulture profitable.',
    },
    ne: {
      title: 'डिजेल पम्पको सट्टा सौर्य थोपा सिँचाइ (Solar Drip Irrigation): आर्थिक र वातावरणीय लाभ',
      question:
        'नेपालले आयातित डिजेल सिँचाइ पम्पको सट्टा सौर्य–संचालित थोपा र फोहोरा सिँचाइमा अनुदान केन्द्रित गर्नु किन आवश्यक छ ? तर्क दिनुहोस् ।',
      introduction:
        'तराई र भित्री मधेशमा डिजेल पम्पमाथिको निर्भरताले किसानको लागत बढाउनुका साथै विदेशी मुद्रा र भूमिगत पानी दुवै खेर गइरहेको छ ।',
      sections: [
        [
          '१. डिजेल र बगाउने सिँचाइका बेफाइदा',
          '**आयात र लागत बोझ**: महँगो डिजेल खर्चले नेपाली तरकारी भारतीय उत्पादनसँग प्रतिस्पर्धा गर्न नसक्ने बनाएको छ ।',
          '**पानी र मल खेर**: परम्परागत सतही सिँचाइबाट ५०% भन्दा बढी पानी वाष्पीकरण भई नष्ट हुन्छ र माटोको पोषण बगेर जान्छ ।',
        ],
        [
          '२. सौर्य सूक्ष्म सिँचाइका फाइदा',
          '**थोपा र फोहोरा प्रविधि** सँग सौर्य पम्प जोड्दा दैनिक इन्धन खर्च शून्य हुन्छ, ४०–६०% पानी बचत भई उत्पादन २५–३५% सम्म बढ्छ ।',
          'सिँचाइ नहुँदाको अतिरिक्त सौर्य विद्युत् स्थानीय ग्रामीण ग्रिडमा बिक्री गर्न सके किसानलाई दोहोरो आम्दानी मिल्छ ।',
        ],
      ],
      conclusion:
        'सौर्य थोपा सिँचाइले इन्धन आयात घटाउने, भूमिगत जलस्रोत जोगाउने र बाह्रै महिना व्यावसायिक खेती सम्भव बनाउने काम एकैसाथ गर्छ ।',
    },
    rubric: [
      ['Contrasts diesel import drain vs zero marginal solar cost', 'डिजेल आयात बोझ र सौर्य ऊर्जाको शून्य दैनिक लागत तुलना गरेको'],
      ['Quantifies water conservation and yield efficiency of drip kits', 'थोपा सिँचाइबाट हुने पानी बचत र उत्पादकत्व वृद्धि स्पष्ट पारेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3258',
    subject: 'Food Safety & Post-Harvest',
    marks: 5,
    sourceTitle: 'Department of Food Technology and Quality Control (DFTQC) Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Post-Harvest Mycotoxin & Aflatoxin Control in Nepal’s Maize and Peanut Chains',
      question:
        'Humid monsoon harvesting causes dangerous aflatoxin contamination in Nepali maize, millet, and peanuts. Propose practical farm-to-silo containment measures.',
      introduction:
        'Invisible fungal mycotoxins silently drive liver damage, child stunting, and export rejections across Nepal’s grain belts.',
      sections: [
        [
          '1. Contamination Chokepoints',
          '**Wet Floor Drying**: Drying cobs directly on damp mud yards during August–September rains breeds *Aspergillus* fungi rapidly.',
          '**Unventilated Sacks**: Packing grain above 14% moisture inside sealed plastic sacks creates warm incubation chambers.',
        ],
        [
          '2. Farm-to-Silo Controls',
          'Subsidize low-cost **Solar Bubble Dryers, Raised Wire Cribs & Hermetic SuperGrain Bags** at cooperative collection centers.',
          'Deploy rapid moisture meters and ELISA mycotoxin strip testing at feed mills and DFTQC regional labs with strict rejection premiums for clean grain.',
        ],
      ],
      conclusion:
        'Moisture-controlled drying and hermetic storage safeguard public nutrition while opening premium livestock feed and export markets.',
    },
    ne: {
      title: 'मकै र बदाम शृङ्खलामा अफ्लाटोक्सिन (Aflatoxin) नियन्त्रण र सुरक्षित भण्डारण',
      question:
        'वर्षायाममा काँचो मकै र बदाम राम्ररी नसुक्दा हुने अफ्लाटोक्सिन विषाक्तताले जनस्वास्थ्य र निर्यातमा कस्तो असर पारिरहेको छ ? नियन्त्रणका व्यावहारिक उपाय सुझाउनुहोस् ।',
      introduction:
        'ओसिलो वातावरणमा ढुसी (Aspergillus) बाट बन्ने अफ्लाटोक्सिनले कलेजो रोग, बाल पुड्कोपन र दाना तथा खाद्य निर्यात अस्वीकृति निम्त्याउँछ ।',
      sections: [
        [
          '१. संक्रमण बढ्ने मुख्य चरणहरू',
          '**चिसो भुइँमा सुकाउनु**: साउन–भदौको झरीमा हिलो वा चिसो आँगनमा मकै र बदाम फिँजाउँदा तीव्र रूपमा ढुसी फैलन्छ ।',
          '**असुरक्षित भण्डारण**: १४% भन्दा बढी चिस्यान छँदै प्लास्टिकको बोरामा बाँधेर राख्दा भित्रै विषालु तत्व बढ्छ ।',
        ],
        [
          '२. खेतदेखि गोदामसम्मका उपाय',
          'सहकारी संकलन केन्द्रमा **सौर्य ड्रायर, जालीदार मकै थाङ्ग्रो र हावा नछिर्ने हर्मेटिक बोरा** को प्रयोग विस्तार गर्नुपर्छ ।',
          'दाना उद्योग र खाद्य प्रविधि तथा गुण नियन्त्रण विभागमा द्रुत चिस्यान र टोक्सिन परीक्षण गरी स्वच्छ अन्नलाई बढी मूल्य दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सही सुकाइ र हावारहित भण्डारण प्रणालीले विषाक्त अन्नबाट हुने स्वास्थ्य जोखिम घटाई गुणस्तरीय कृषि बजार सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Links monsoon wet drying/storage to Aspergillus aflatoxin', 'वर्षाको चिस्यान र ढुसीजन्य विषाक्तताको सम्बन्ध देखाएको'],
      ['Suggests solar dryers, hermetic bags, and feed-mill testing', 'सौर्य ड्रायर, हर्मेटिक बोरा र गुणस्तर परीक्षण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3259',
    subject: 'Agro-Biodiversity',
    marks: 5,
    sourceTitle: 'National Agrobiodiversity Policy & Community Seed Banks',
    sourcePath: NS_PDF,
    en: {
      title: 'Community Seed Banks & Indigenous Landrace Conservation vs Hybrid Monoculture',
      question:
        'Aggressive adoption of imported hybrid seeds threatens Nepal’s indigenous rice, millet, and vegetable landraces. Evaluate the role of Community Seed Banks in climate resilience.',
      introduction:
        'Over 90% of urban vegetable seeds are imported hybrids, leaving food security vulnerable to border disruptions and pest outbreaks.',
      sections: [
        [
          '1. Genetic Erosion Risks',
          '**Single-Trait Vulnerability**: Uniform imported F1 hybrids collapse simultaneously under new blasts, droughts, or heat spikes, whereas local landraces like *Jumli Marshi* or *Pokhreli Jethobudho* carry drought/cold genes.',
          '**Seed Sovereignty Loss**: Farmers cannot save hybrid seed across seasons, trapping households in perpetual annual cash outlays.',
        ],
        [
          '2. Scaling Community Seed Banks',
          'Empower municipal **Community Seed Banks** (building on LI-BIRD/NARC models) with cold-vault lockers, participatory plant breeding, and Geographical Indication (GI) branding.',
          'Mandate local school meal programs (*Diwa Khaja*) and seed subsidies to purchase certified improved local landraces.',
        ],
      ],
      conclusion:
        'Community seed vaults paired with participatory breeding protect sovereign climate-resilient genetics while reviving specialty heirloom markets.',
    },
    ne: {
      title: 'सामुदायिक बीउ बैंक र रैथाने जात संरक्षण: हाइब्रिड एकाधिकारविरुद्ध खाद्य सार्वभौमसत्ता',
      question:
        'आयातित हाइब्रिड बीउको बढ्दो प्रयोगले नेपालका रैथाने अन्न र तरकारीका जात लोप हुने जोखिम बढेको छ । जलवायु अनुकूलनमा सामुदायिक बीउ बैंकको भूमिका मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'नेपालको तरकारी बीउको ठूलो हिस्सा आयातमा निर्भर हुँदा सीमा अवरोध र रोग–कीराको प्रकोपमा खाद्य सुरक्षा नै जोखिममा पर्ने गरेको छ ।',
      sections: [
        [
          '१. आनुवंशिक क्षयीकरणको जोखिम',
          '**एकरूपताको खतरा**: आयातित वर्णसङ्कर (F1) बीउमा खडेरी वा नयाँ रोग सहने शक्ति कम हुन्छ, तर जुम्ली मार्सी वा जेठोबुढो जस्ता रैथाने जातमा स्थानीय जलवायु पचाउने गुण हुन्छ ।',
          '**किसानको परनिर्भरता**: हाइब्रिड बीउ अर्को वर्ष राखेर रोप्न नमिल्ने हुँदा किसान हरेक वर्ष नगद खर्चको पासोमा पर्छन् ।',
        ],
        [
          '२. सामुदायिक बीउ बैंक सुदृढीकरण',
          'नार्क (NARC) र स्थानीय तहको सहकार्यमा प्रत्येक पालिकामा **सामुदायिक बीउ बैंक**, बीउ सुधार प्रजनन र भौगोलिक सङ्केत (GI) दर्ता विस्तार गर्नुपर्छ ।',
          'विद्यालय दिवा खाजा र पालिका अनुदानमा रैथाने बाली खरिद गर्ने अनिवार्य व्यवस्था मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'सामुदायिक बीउ बैंकले रैथाने आनुवंशिक सम्पदा जोगाउँदै जलवायु लचिलोपन र किसानको बीउ आत्मनिर्भरता बलियो बनाउँछ ।',
    },
    rubric: [
      ['Explains vulnerability of uniform imported F1 hybrids', 'आयातित हाइब्रिडको रोग/जलवायु जोखिम र परनिर्भरता व्याख्या गरेको'],
      ['Highlights municipal seed vaults, GI tags, and local procurement', 'सामुदायिक बीउ बैंक, जीआई ट्याग र दिवा खाजा खरिद उल्लेख गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3260',
    subject: 'Livestock & Rural Livelihoods',
    marks: 10,
    sourceTitle: 'Nepal Livestock Sector Innovation Project & Value Chains',
    sourcePath: SO_PDF,
    en: {
      title: 'Small-Ruminant Goat Genetics & Backyard Poultry Upgrading for Hill Poverty Reduction',
      question:
        'While Nepal spends billions importing live goats and day-old chicks, hill smallholders earn marginal returns from slow-growing native breeds. Design an upgrading strategy for goat and backyard poultry.',
      introduction:
        'Livestock contributes roughly a quarter of agricultural GDP, offering the fastest cash asset for Dalit, Janajati, and women-headed hill households.',
      sections: [
        [
          '1. Productivity Constraints',
          '**Inbreeding Depression**: Keeping unselected local bucks in villages for years causes stunted weaning weights and high kid mortality.',
          '**Disease & Fodder Gaps**: *PPR* and Ranikhet outbreaks wipe out village flocks every winter, while overgrazing degrades common pastures.',
        ],
        [
          '2. Genetic & Value-Chain Strategy',
          'Scale **Artificial Insemination & Buck-Rotation Hubs** crossing resilient *Khari* and *Sinchal* dams with Boer/Jamunapari genetics to double slaughter weights within 10 months.',
          'Upgrade backyard native chicken strains (*Sakini/Giriraja* cross) supported by cold-chain solar thermostable Ranikhet vaccines delivered by community animal health workers.',
          'Replace grazing-only herding with high-protein **Fodder Tree & Napier Grass Agroforestry** alongside hygienic municipal meat collection markets.',
        ],
      ],
      conclusion:
        'Disciplined breed rotation, village vaccination coverage, and cultivated fodder can turn hill goat and poultry rearing into an import-substituting engine.',
    },
    ne: {
      title: 'बाख्राको नश्ल सुधार र ग्रामीण कुखुरापालन: पहाडी गरिबी निवारणको आधार',
      question:
        'खसी–बोका र चल्ला आयातमा अर्बौँ खर्च भइरहँदा पहाडी साना किसानले परम्परागत पालनबाट उचित प्रतिफल पाउन सकेका छैनन् । बाख्रा र स्थानीय कुखुराको उत्पादकत्व बढाउने रणनीति तयार पार्नुहोस् ।',
      introduction:
        'नेपालको कृषि गार्हस्थ्य उत्पादनमा पशुपन्छीको योगदान करिब एक चौथाइ छ, र पहाडी विपन्न तथा महिला परिवारका लागि यो सबैभन्दा छिटो नगद आउने स्रोत हो ।',
      sections: [
        [
          '१. वर्तमान उत्पादकत्व अवरोध',
          '**हाडनाता प्रजनन (Inbreeding)**: एउटै गाउँमा वर्षौँसम्म उही बोका राख्दा बाख्राको तौल नबढ्ने र पाठापाठी मर्ने समस्या देखिन्छ ।',
          '**रोग र आहारको कमी**: पीपीआर (PPR) र रानीखेत जस्ता महामारीले बथान नै सखाप पार्ने र चरन क्षेत्र मासिँदै जाने समस्या छ ।',
        ],
        [
          '२. नश्ल सुधार र बजार रणनीति',
          'रोगप्रतिरोधी खरी बाख्रासँग बोयर/जमुनापारीको **कृत्रिम गर्भाधान र बोका साटासाट केन्द्र** विस्तार गरी १० महिनामै तौल दोब्बर बनाउने लक्ष्य राख्नुपर्छ ।',
          'स्थानीय सकिनी/गिरिराज कुखुरामा ग्रामीण पशु स्वास्थ्य कार्यकर्तामार्फत सौर्य खोप शृङ्खला (रानीखेत खोप) नियमित पुर्‍याउनुपर्छ ।',
          'खुला चरिचरनको सट्टा डालेघाँस र नेपियर खेती तथा पालिकास्तरमा स्वच्छ मासु संकलन केन्द्र निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'योजनाबद्ध नश्ल सुधार, खोप सुरक्षा र पौष्टिक घाँसखेतीले पहाडी पशुपालनलाई आयात प्रतिस्थापनको भरपर्दो आधार बनाउँछ ।',
    },
    rubric: [
      ['Identifies inbreeding depression, PPR/Ranikhet, and fodder deficit', 'हाडनाता प्रजनन, महामारी रोग र घाँसको कमी पहिचान गरेको'],
      ['Proposes Khari-Boer breeding rotation and solar-cold vaccines', 'नश्ल सुधार र ग्रामीण खोप प्रणालीको ठोस खाका दिएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3261',
    subject: 'Agroforestry',
    marks: 5,
    sourceTitle: 'National Agroforestry Policy 2076',
    sourcePath: GEO_PDF,
    en: {
      title: 'Shade-Tree Agroforestry: Cardamom–Alnus & Coffee–Banana Intercropping',
      question:
        'How does multi-tier agroforestry—such as large cardamom under Uttis (*Alnus nepalensis*) or mid-hill Arabica coffee under shade canopies—boost resilience and export value?',
      introduction:
        'Nepal’s National Agroforestry Policy 2076 promotes integrating perennial trees with high-value understory crops on sloping private lands.',
      sections: [
        [
          '1. Ecological Synergy',
          '**Nitrogen & Microclimate**: Nitrogen-fixing *Uttis* enriches soil fertility naturally while filtering harsh sunlight and retaining morning dew for cardamom and coffee.',
          '**Slope Stabilization**: Deep tree roots prevent shallow landslides on 30-degree mid-hill farms where maize tillage triggers erosion.',
        ],
        [
          '2. Multi-Stream Farm Economics',
          'Farmers harvest annual **Spice/Beverage Cash Crops** alongside medium-term timber, fuelwood, and fodder—smoothing income across price cycles.',
          'Intercropping reduces pest outbreaks compared to monocultures, simplifying organic and Rainforest Alliance export certification.',
        ],
      ],
      conclusion:
        'Multi-tier agroforestry converts vulnerable hill slopes into carbon-sequestering, export-grade ecological estates.',
    },
    ne: {
      title: 'बहुस्तरीय कृषि–वन प्रणाली: अलैँची–उत्तिस र कफी–केरा अन्तरबालीको महत्त्व',
      question:
        'उत्तिस मुनि अलैँची वा छहारी रुखमुनि कफी जस्ता बहुस्तरीय कृषि–वन प्रणालीले पहाडी किसानको आय, माटो संरक्षण र निर्यातमा कसरी योगदान पुर्‍याउँछ ?',
      introduction:
        'राष्ट्रिय कृषि–वन नीति २०७६ ले भिरालो निजी जग्गामा रुख र उच्च मूल्यका बाली सँगै लगाउने दिगो खेती प्रणालीलाई प्राथमिकता दिएको छ ।',
      sections: [
        [
          '१. पारिस्थितिक सहकार्य',
          '**नाइट्रोजन स्थिरीकरण र सूक्ष्म हावापानी**: उत्तिस जस्ता रुखले हावाबाट माटोमा नाइट्रोजन थप्ने र अलैँची–कफीलाई चाहिने ओसिलो छहारी प्रदान गर्ने काम गर्छन् ।',
          '**भूक्षय नियन्त्रण**: भिरालो जमिनमा कोदालो खनेर मकै लगाउँदा हुने पहिरो गहिरो जरा भएका रुखबालीले रोक्छन् ।',
        ],
        [
          '२. बहुआयामिक आर्थिक लाभ',
          'किसानले एउटै जग्गाबाट मसला/कफीको वार्षिक नगद, काठ, दाउरा र घाँस प्राप्त गरी बजार मूल्य उतारचढावको जोखिम घटाउँछन् ।',
          'रोग–कीरा कम लाग्ने हुँदा अर्ग्यानिक प्रमाणीकरण र युरोप–अमेरिका निर्यात सजिलो हुन्छ ।',
        ],
      ],
      conclusion:
        'कृषि–वन अन्तरबालीले संवेदनशील पहाडी पाखालाई हरित कार्बन भण्डार र दिगो निर्यात केन्द्रमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Explains nitrogen-fixing Uttis microclimate and slope stability', 'उत्तिसको नाइट्रोजन स्थिरीकरण, छहारी र पहिरो रोकथाम स्पष्ट पारेको'],
      ['Links diversified income streams to organic export certification', 'बहु–आम्दानी र अर्ग्यानिक निर्यात प्रमाणीकरण जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3262',
    subject: 'Forestry & Green Industry',
    marks: 10,
    sourceTitle: 'Forestry Sector Strategy & Engineered Bamboo Economy',
    sourcePath: SO_PDF,
    en: {
      title: 'From Village Basketry to Engineered Bamboo: Scaling Nepal’s Green Construction Industry',
      question:
        'Nepal grows over 50 bamboo species across hills and plains, yet treats bamboo mainly as cheap scaffolding and baskets. How can Nepal industrialize engineered bamboo for domestic housing and exports?',
      introduction:
        'Maturing in just 3–5 years without replanting, bamboo is Asia’s fastest renewable structural fiber—vastly underutilized in Nepal’s timber-importing economy.',
      sections: [
        [
          '1. Bottlenecks in Traditional Bamboo Use',
          '**Short Lifespan Stigma**: Untreated bamboo suffers beetle and rot damage within 3 years, keeping middle-class homebuilders reliant on imported steel and brick.',
          '**Transport Permit Hassles**: Ambiguous forestry transit rules treat cultivated private *Bans* like protected wild timber at district checkpoints.',
        ],
        [
          '2. Industrialization & Structural Roadmap',
          'Exempt farmer-grown bamboo completely from forest transit permits and certify **Boron/Vacuum-Pressure Treatment Plants** in eastern and western clusters.',
          'Adopt **National Building Code Standards** for glued-laminated (*Glulam*) bamboo beams, bamboo-composite flooring tiles, and earthquake-resilient prefabricated school trusses.',
          'Incentivize domestic manufacturers producing eco-cutlery, activated charcoal, and textile pulp to substitute plastic packaging.',
        ],
      ],
      conclusion:
        'Deregulating farm-bamboo transit, scaling chemical preservation, and standardizing structural *Glulam* can turn Nepal’s bamboo groves into a multi-billion rupee green industry.',
    },
    ne: {
      title: 'डोको–डालोबाट इन्जिनियर्ड बाँस (Engineered Bamboo) तर्फ: हरित निर्माण र निर्यात सम्भावना',
      question:
        'नेपालमा ५० भन्दा बढी प्रजातिका बाँस भए पनि अझै खट र डोकोमै सीमित छ । इन्जिनियर्ड बाँस उद्योग विस्तार गरी आवास निर्माण र निर्यातमा कसरी उपयोग गर्न सकिन्छ ? चर्चा गर्नुहोस् ।',
      introduction:
        '३–५ वर्षमै तयार हुने बाँस तीव्र नवीकरणीय हरित निर्माण सामग्री भए पनि प्रविधि र नीतिगत झन्झटले काठ तथा फलाम आयातको विकल्प बन्न सकेको छैन ।',
      sections: [
        [
          '१. परम्परागत उपयोगका सीमितता',
          '**टिकाउपन र हेलाँ**: उपचार नगरिएको बाँस चाँडै मक्किने र घुन लाग्ने हुँदा आधुनिक घर निर्माणमा यसको विश्वास कम छ ।',
          '**ढुवानी झन्झट**: निजी खेतबारीको बाँस ओसारपसारमा समेत वन पैदावारसरह छुटपुर्जी र नाका अवरोध हुने गरेको छ ।',
        ],
        [
          '२. औद्योगिक र नीतिगत रूपान्तरण',
          'निजी जग्गाको बाँस ढुवानी पूर्ण रूपमा कर र पुर्जीमुक्त गरी पूर्व र पश्चिममा **बोरिक एसिड/भ्याकुम ट्रिटमेन्ट प्लान्ट** स्थापना गर्नुपर्छ ।',
          'भवन संहितामा **ल्यामिनेटेड बाँस बिम (Glulam)**, फ्लोरिङ टायल र भूकम्पप्रतिरोधी विद्यालय संरचनालाई मान्यता दिनुपर्छ ।',
          'प्लास्टिक प्रतिस्थापन गर्ने बाँसका चम्चा–प्लेट, सक्रिय कोइला र धागो उद्योगलाई हरित कर्जा र कर सहुलियत दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'ढुवानी सहजीकरण, टिकाउ उपचार प्रविधि र भवन संहितामा समावेशी मापदण्डले नेपालको बाँसलाई हरित औद्योगिक क्रान्तिको मेरुदण्ड बनाउन सक्छ ।',
    },
    rubric: [
      ['Identifies preservation gap and forestry transit permit hurdles', 'उपचार अभाव र वन छुटपुर्जीको अवरोध पहिचान गरेको'],
      ['Proposes boron treatment, building code recognition, and glulam products', 'बोरोन उपचार, भवन संहिता मान्यता र आधुनिक उद्योग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3263',
    subject: 'Aquaculture & Commons',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Tarai Pond Commons',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Reforming Tarai Community Fish-Pond (*Pokhari*) Leases for Equity & Yield',
      question:
        'Public *Pokharis* across Madhesh and Lumbini are often leased out to political middlemen at depressed rents while actual fisherfolk remain landless wage workers. Suggest reforms for inclusive aquaculture.',
      introduction:
        'Thousands of hectares of municipal and temple ponds across the Tarai represent immense protein and income potential locked behind opaque lease auctions.',
      sections: [
        [
          '1. Elite Capture & Productivity Loss',
          '**Short Leases & Sub-Leasing**: Three-year political tenders discourage embankment repair or aerator investment, while contractors sub-let ponds at triple rates.',
          '**Mallah Exclusion**: Traditional *Mallah/Sahani* fisher communities lack collateral to bid in upfront municipal auctions.',
        ],
        [
          '2. Cooperative Lease & Tech Reforms',
          'Grant **10-Year Performance-Linked Leases** preferentially to registered landless fisherfolk cooperatives with staggered seasonal rent schedules.',
          'Tie leases to scientific polyculture (carp + pangasius + lotus/makhana), solar aerators, and pond-bund vegetable farming monitored digitally by the Ward.',
        ],
      ],
      conclusion:
        'Direct multi-year cooperative leases convert captured municipal ponds into equitable aquaculture hubs for marginalized Tarai communities.',
    },
    ne: {
      title: 'तराईका सार्वजनिक पोखरी ठेक्का सुधार: मल्लाह समुदायको पहुँच र मत्स्य उत्पादकत्व',
      question:
        'मधेश र लुम्बिनीका सार्वजनिक पोखरीहरू राजनीतिक बिचौलियाले सस्तोमा ठेक्का लिई वास्तविक माझी–मल्लाह समुदायलाई वञ्चित गरिरहेका छन् । समावेशी मत्स्यपालनका लागि सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'तराईका हजारौँ हेक्टर सार्वजनिक तथा मठ–मन्दिरका पोखरी अपारदर्शी ठेक्का प्रणालीका कारण न्यून उत्पादकत्व र सामाजिक अन्यायको सिकार भएका छन् ।',
      sections: [
        [
          '१. वर्तमान समस्या र विचौलिया कब्जा',
          '**छोटो ठेक्का र उप–ठेक्का**: ३ वर्षे ठेक्कामा ठेकेदारले डिल मर्मत वा प्रविधिमा लगानी नगरी वास्तविक किसानलाई तेब्बर भाडामा उप–ठेक्का लगाउने प्रवृत्ति छ ।',
          '**धरौटी अवरोध**: एकमुष्ट नगद धरौटी राख्न नसक्दा परम्परागत मल्लाह–सहनी समुदाय प्रतिस्पर्धाबाटै बाहिरिन्छन् ।',
        ],
        [
          '२. समावेशी सुधार उपाय',
          'पञ्जीकृत विपन्न माझी/मल्लाह सहकारीलाई किस्ताबन्दी शुल्कमा **१० वर्षे कार्यसम्पादन–आधारित लिज** प्राथमिकता दिनुपर्छ ।',
          'लिज सर्तमा वैज्ञानिक बहु–माछा पालन, मखाना–कमल खेती, सौर्य एरेटर र डिलमा तरकारी खेतीको डिजिटल अनुगमन जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दीर्घकालीन सहकारी लिज नीतिले सार्वजनिक पोखरीलाई बिचौलियामुक्त बनाई सीमान्तकृत समुदायको समृद्धि र माछामा आत्मनिर्भरता बढाउँछ ।',
    },
    rubric: [
      ['Diagnoses sub-leasing capture and upfront collateral exclusion', 'उप–ठेक्का शोषण र धरौटीका कारण माझी वञ्चित भएको तथ्य खुलाएको'],
      ['Recommends 10-year cooperative leases with scientific aquaculture', 'सहकारीलाई दीर्घकालीन लिज र वैज्ञानिक मत्स्यपालन जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3264',
    subject: 'Horticulture & Market Timing',
    marks: 5,
    sourceTitle: 'Kalimati Wholesale Data & Seasonal Gluts',
    sourcePath: NS_PDF,
    en: {
      title: 'Managing Off-Season Tomato & Floriculture Gluts Through Processing & Staggered Planting',
      question:
        'Nepali farmers periodically dump tomatoes on highways during glut weeks while supermarkets import tomato puree and cut flowers weeks later. How can Nepal stabilize horticultural cycles?',
      introduction:
        'Synchronized planting across Lalitpur, Kavre, and Dhading creates recurring boom-and-bust price collapses.',
      sections: [
        [
          '1. Anatomy of the Glut–Import Paradox',
          '**Herd Planting**: Farmers plant identical varieties in the same week without market-intelligence forecasts.',
          '**Zero Secondary Processing**: Lack of industrial pulping/paste lines or dry-flower dehydration forces fresh produce spoilage within 72 hours.',
        ],
        [
          '2. Stabilization Playbook',
          'Publish **Real-Time Regional Acreage Alerts** via municipal SMS/radio so farmers stagger transplanting dates across valleys.',
          'Co-finance cooperative **Pulp, Puree, Sun-Dried Tomato & Cold-Storage Flower Conditioning Units** to absorb surplus harvests at floor prices.',
        ],
      ],
      conclusion:
        'Staggered planting calendars plus cooperative pulping lines bridge fresh gluts into year-round domestic import substitution.',
    },
    ne: {
      title: 'गोलभेँडा र पुष्प खेतीमा हुने मौसमी अति–उत्पादन (Glut) व्यवस्थापन र प्रशोधन',
      question:
        'नेपाली किसानले सडकमै गोलभेँडा फ्याँक्न बाध्य भएको केही हप्तामै बजारमा टमाटर प्युरी र फूल आयात भइरहन्छ । यो चक्र तोडी मूल्य स्थिर राख्ने उपायहरू सुझाउनुहोस् ।',
      introduction:
        'एउटै समयमा एउटै क्षेत्रबाट एकमुष्ट उत्पादन निस्कने तर प्रशोधन र भण्डारण नहुने समस्याले नेपाली बागवानी क्षेत्र आक्रान्त छ ।',
      sections: [
        [
          '१. अति–उत्पादन र आयातको विरोधाभास',
          '**ह्वैमा खेती (Herd Planting)**: बजार सूचनाबिना काभ्रे, ललितपुर र धादिङमा एकैपटक रोपाइँ गर्दा बजार भाउ शून्यमा झर्छ ।',
          '**प्रशोधन शून्यता**: सस, प्युरी, सुकाउने (Dehydration) र कोल्ड चेन नहुँदा ७२ घण्टामै उत्पादन कुहिएर खेर जान्छ ।',
        ],
        [
          '२. मूल्य स्थिरीकरणका उपाय',
          'स्थानीय तहबाट **रोपाइँ क्षेत्रफल र बजार पूर्वानुमान सूचना** प्रसारण गरी फरक समयमा खेती गर्ने तालिका लागू गर्नुपर्छ ।',
          'सहकारी र निजी साझेदारीमा टमाटर प्युरी/पेस्ट प्लान्ट र फूलका लागि कोल्ड–चेन कन्डिसनिङ केन्द्र खोली अतिरिक्त उत्पादन खपत गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तालिकाबद्ध रोपाइँ र माध्यमिक प्रशोधन उद्योगको विकासले किसानको सडकमै उत्पादन फाल्नुपर्ने पीडा अन्त्य गर्छ ।',
    },
    rubric: [
      ['Explains synchronized herd planting and zero processing capacity', 'एकैपटक रोपाइँ र प्रशोधन अभावको विरोधाभास औँल्याएको'],
      ['Proposes acreage forecasting alerts and cooperative pulping units', 'क्षेत्रफल पूर्वानुमान सूचना र प्युरी/चिस्यान प्रशोधन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3265',
    subject: 'Export Value Chains',
    marks: 10,
    sourceTitle: 'Nepal Trade Integration Strategy (NTIS) — Orthodox Tea & Ginger',
    sourcePath: SO_PDF,
    en: {
      title: 'Establishing a Domestic Tea Auction in Birtamod/Ilam & Washing/Drying Ginger Hubs',
      question:
        'Over 80% of Nepali orthodox tea and raw ginger is trucked cheaply to Indian brokers who re-brand and re-export it at triple margins. Outline an institutional plan for domestic tea auctions and value-added ginger processing.',
      introduction:
        'Exporting ungraded fresh ginger rhizomes and loose bulk tea surrenders Nepal’s geographical premium to Siliguri and Kolkata intermediaries.',
      sections: [
        [
          '1. Structural Causes of Broker Dependence',
          '**Absence of Auction Infrastructure**: Without an accredited tea tasting, grading, and e-auction hub inside Nepal, small estates lack direct access to European or Gulf buyers.',
          '**MRL & Drying Failures**: Wet mud-coated ginger faces frequent Indian border holds, while lack of slicing/oleoresin plants traps farmers in low-grade bulk pricing.',
        ],
        [
          '2. Domestic Value-Capture Architecture',
          'Operationalize the **Birtamod/Ilam Electronic Tea Auction Center** with ISO-certified tasting labs, single-origin *Nepal Tea* trademark enforcement, and export logistics.',
          'Upgrade provincial **Ginger Washing, Solar-Dehydration & Essential-Oil/Oleoresin Clusters** in Palpa, Salyan, and Ilam targeting EU organic spice standards.',
          'Provide seasonal **Export Credit Packing Loans** against warehouse receipts so estates need not distress-sell leaves right after plucking.',
        ],
      ],
      conclusion:
        'Domestic e-auctions and ginger oil/dry-flake factories will capture branding rents inside Nepal rather than across Siliguri borders.',
    },
    ne: {
      title: 'बिर्तामोड/इलाम चिया लिलामी केन्द्र र अदुवा प्रशोधन हब: बिचौलिया निर्भरताको अन्त्य',
      question:
        'नेपालको ८०% भन्दा बढी अर्थोडक्स चिया र काँचो अदुवा सस्तोमा भारतीय दलालकहाँ पुगी तेब्बर मूल्यमा पुनर्निर्यात हुने गरेको छ । घरेलु चिया अक्सन र अदुवा मूल्य अभिवृद्धिका लागि संस्थागत कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'आफ्नै लिलामी बजार र प्रशोधन कारखाना नहुँदा इलामको चिया र सल्यान–पाल्पाको अदुवाले पाउनुपर्ने प्रिमियम मूल्य सीमापारि गुमिरहेको छ ।',
      sections: [
        [
          '१. भारतीय बजारमाथिको निर्भरताका कारण',
          '**अक्सन प्रणालीको अभाव**: मान्यताप्राप्त टेस्टिङ, ग्रेडिङ र ई–अक्सन नहुँदा साना बगानले सिधै युरोपेली खरिदकर्ता भेट्न सक्दैनन् ।',
          '**माटोसहित काँचो निर्यात**: माटो टाँसिएको काँचो अदुवा नाकामा रोकिने र सुकाउने/ओलियोरेसिन उद्योग नहुँदा सस्तोमा बेच्नुपर्ने बाध्यता छ ।',
        ],
        [
          '२. घरेलु मूल्य अभिवृद्धि कार्ययोजना',
          'बिर्तामोड वा इलाममा **अन्तर्राष्ट्रिय चिया ई–अक्सन केन्द्र**, मान्यताप्राप्त प्रयोगशाला र ‘नेपाल टी’ ट्रेडमार्क कडाइका साथ सञ्चालन गर्नुपर्छ ।',
          'सल्यान, पाल्पा र इलाममा अदुवा पखाल्ने, स्लाइस बनाउने र सुठो/तेल (Oleoresin) निकाल्ने प्रशोधन क्लस्टर स्थापना गर्नुपर्छ ।',
          'गोदाम रसिदका आधारमा निर्यात कर्जा उपलब्ध गराई टिपाइलगत्तै सस्तोमा बेच्नुपर्ने बाध्यता हटाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'आफ्नै ई–अक्सन बजार र अदुवा प्रशोधन उद्योगले नेपाली कृषि ब्रान्डको वास्तविक मुनाफा देशभित्रै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Identifies missing domestic auction hub and raw MRL/wash failures', 'अक्सन अभाव र काँचो अदुवाको गुणस्तर/प्रशोधन कमजोरी देखाएको'],
      ['Outlines Birtamod/Ilam e-auction, oleoresin clusters, and inventory credit', 'ई–अक्सन, अदुवा तेल प्रशोधन र गोदाम कर्जाको कार्ययोजना प्रस्तुत गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3266',
    subject: 'Cold Chain Logistics',
    marks: 5,
    sourceTitle: 'Mid-Hill Highway Commercial Corridor & Cold Logistics',
    sourcePath: FIN_PDF,
    en: {
      title: 'Cold-Chain Reefer Corridors Along the Mid-Hill & Hulaki Highways',
      question:
        'Building highways without temperature-controlled logistics simply speeds up bruised produce reaching Kathmandu. How should Nepal build reefer-truck and modular cold-room networks?',
      introduction:
        'Post-harvest losses in Nepali fruits and vegetables exceed 25–30% due to open burlap-sack stacking atop dusty roof racks.',
      sections: [
        [
          '1. Infrastructure vs Logistics Gap',
          '**Uninsulated Haulage**: Fresh apples, mandarins, and greens bake under tarpaulins along the Mid-Hill and Hulaki corridors, forcing distress markdowns.',
          '**Wrong-Sized Storages**: Oversized 5,000-MT potato warehouses sit empty in hills while small 20-MT solar precooling rooms are missing at roadheads.',
        ],
        [
          '2. Modular Reefer Strategy',
          'Install **20–50 MT Solar Pre-Cooling & Ripening Chambers** at Mid-Hill Highway junction markets (Dailekh, Baglung, Khotang, Dhankuta).',
          'Cut customs duties on **Refrigerated Reefer Vans & Plastic Stackable Crates** paired with digital back-haul freight matching to prevent empty return trips.',
        ],
      ],
      conclusion:
        'Modular roadside pre-coolers plus crate-based reefer back-hauls convert asphalt roads into genuine income arteries.',
    },
    ne: {
      title: 'मध्यपहाडी र हुलाकी राजमार्गमा कोल्ड–चेन र रेफ्रिजरेटेड ढुवानी (Reefer Corridors)',
      question:
        'चिस्यान ढुवानीबिना राजमार्ग मात्र खन्दा फलफूल र तरकारी छिटो कुहिएर सहर आइपुग्ने मात्र भइरहेको छ । पहाडी र हुलाकी करिडोरमा कोल्ड–चेन सञ्जाल कसरी विकास गर्ने ?',
      introduction:
        'बोरामा खाँदेर बसको छतमा तरकारी ओसार्ने परम्परागत ढुवानीका कारण नेपालमा २५–३०% ताजा कृषि उपज बाटोमै नष्ट हुन्छ ।',
      sections: [
        [
          '१. सडक र लजिस्टिक्स बीचको खाडल',
          '**तातो ढुवानी**: स्याउ, सुन्तला र सागपात त्रिपालले छोपेर घाममा ओसार्दा गुणस्तर खस्किई किसानले कम मूल्य पाउँछन् ।',
          '**भण्डार आकारको असन्तुलन**: चाहिने ठाउँमा साना प्री–कुलिङ कोठा नहुने तर अव्यावहारिक ठूला कोल्डस्टोर खाली बस्ने समस्या छ ।',
        ],
        [
          '२. मोड्युलर कोल्ड–चेन रणनीति',
          'मध्यपहाडी र हुलाकी राजमार्गका मुख्य संकलन बिन्दुमा **२०–५० मेट्रिक टन क्षमताका सौर्य प्री–कुलिङ र ग्रेडिङ च्याम्बर** जडान गर्नुपर्छ ।',
          '**प्लास्टिक क्रेट र रिफर भ्यान** मा भन्सार सहुलियत दिई फर्कँदा अन्य सामान बोक्ने डिजिटल ब्याक–हल प्रणाली मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'सडकछेउका साना चिस्यान केन्द्र र क्रेटयुक्त रिफर ढुवानीले मात्र राजमार्ग लगानीलाई किसानको नाफामा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Critiques open sack haulage and oversized empty cold stores', 'बोरामा ढुवानी र असंगत कोल्डस्टोर डिजाइनको आलोचना गरेको'],
      ['Proposes roadside modular pre-coolers and digital reefer back-hauls', 'सडकछेउका प्री–कुलिङ कक्ष र रिफर भ्यान सञ्जाल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3267',
    subject: 'Rural Markets',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 — Haat Bazaar Management',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Modernizing Rural *Haat Bazaars* Without Displacing Women Smallholders',
      question:
        'Weekly *Haat Bazaars* serve as the primary cash market for millions of rural women vendors, yet suffer muddy sheds, zero sanitation, and contractor extortion. How can *Palikas* modernize them equitably?',
      introduction:
        'Traditional *Haat Bazaars* preserve direct farmer-to-consumer margins without middlemen, yet local governance often reduces them to tax-farming contracts.',
      sections: [
        [
          '1. Infrastructure & Governance Flaws',
          '**Contractual *Bato/Baithaki* Fees**: Private tax-collection contractors often collect arbitrary daily levies from small basket-sellers without issuing receipts.',
          '**Zero Facilities**: Unpaved muddy lanes, lack of drinking water, toilets, and shaded display platforms expose fresh greens to contamination.',
        ],
        [
          '2. Inclusive Municipal Upgrade',
          'Build low-cost **Raised Concrete Stalls, Rain Shelters, Women-Friendly Restrooms & Digital QR Stall Passes** managed directly by municipal vendor committees.',
          'Reserve dedicated zero-fee periphery strips for elderly and indigenous women selling seasonal forest foods and homestead produce.',
        ],
      ],
      conclusion:
        'Dignified *Haat* infrastructure paired with transparent digital fee passes empowers rural women farmers directly.',
    },
    ne: {
      title: 'ग्रामीण हाटबजारको आधुनिकीकरण: महिला साना किसानमैत्री व्यवस्थापन',
      question:
        'साप्ताहिक हाटबजार लाखौँ ग्रामीण महिला किसानको प्रत्यक्ष नगद आयको मुख्य थलो भए पनि हिलो, असुविधा र ठेकेदारको मनपरी शुल्कले ग्रस्त छ । पालिकाले कसरी समतामूलक सुधार गर्न सक्छन् ?',
      introduction:
        'बिचौलियाबिना उत्पादक र उपभोक्ता जोड्ने हाटबजारलाई कतिपय स्थानीय तहले केवल बैठकी कर उठाउने ठेक्का मात्र बनाउँदा साना किसान मर्कामा परेका छन् ।',
      sections: [
        [
          '१. भौतिक र शासकीय कमजोरी',
          '**ठेकेदारको मनपरी कर**: रसिदबिना डोको–नाङ्लो राखेर बेच्ने महिलासँग जथाभावी बैठकी शुल्क असुल्ने गरिन्छ ।',
          '**आधारभूत सुविधा अभाव**: टहरा, पिउने पानी, शौचालय र उठेको पक्की बेन्च नहुँदा घाम–पानी र धूलोमै तरकारी बेच्नुपर्ने बाध्यता छ ।',
        ],
        [
          '२. न्यायपूर्ण आधुनिकीकरण उपाय',
          'पालिका र विक्रेता समितिको प्रत्यक्ष व्यवस्थापनमा **पक्की टहरा, महिलामैत्री शौचालय, पानी र क्यूआर (QR) मार्फत पारदर्शी शुल्क** लागू गर्नुपर्छ ।',
          'थोरै घरेलु उपज र जङ्गलको सागसब्जी बेच्ने ज्येष्ठ तथा विपन्न महिलाका लागि निःशुल्क स्टल क्षेत्र आरक्षित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'व्यवस्थित र ठेकेदारको शोषणमुक्त हाटबजारले ग्रामीण महिलाको आर्थिक सशक्तीकरण र स्वच्छ स्थानीय आपूर्ति एकैसाथ सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Identifies contractor extortion and sanitation/shed deficits', 'बैठकी ठेक्का शोषण र भौतिक पूर्वाधार अभाव औँल्याएको'],
      ['Proposes raised stalls, QR passes, and fee-exempt women zones', 'टहरा, क्यूआर शुल्क र विपन्न महिलाका लागि निःशुल्क क्षेत्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3268',
    subject: 'Extension & Inputs',
    marks: 10,
    sourceTitle: 'Fertilizer Subsidy Reform & Farmer Field Schools',
    sourcePath: FIN_PDF,
    en: {
      title: 'Beyond Chemical Urea Queues: Farmer Field Schools & Balanced Soil Nutrition',
      question:
        'Every paddy planting season brings acute urea queues and cross-border smuggling, yet reckless urea overuse has acidified Nepali soils. How can Nepal pair input reform with Farmer Field Schools (FFS)?',
      introduction:
        'Spending over NPR 25 billion yearly solely on subsidizing chemical urea and DAP crowds out agricultural research and degrades long-term soil organic carbon.',
      sections: [
        [
          '1. Twin Crisis of Distribution & Soil Health',
          '**Leakage & Timing Failure**: Blanket subsidies trigger smuggling across open borders while AICL/STC tenders delay monsoon arrivals.',
          '**Nutrient Imbalance**: Over-applying subsidized urea without organic matter or micronutrients hardens soil texture and shrinks marginal yield gains.',
        ],
        [
          '2. Integrated Soil & Extension Reform',
          'Deliver **Direct Farmer Digital Vouchers** tied to national soil-health cards (*Soil Digital Map*), conditioning fertilizer quotas on crop acreage.',
          'Scale municipal **Farmer Field Schools (FFS)** led by ward *Krishi JTA* technicians teaching *in-situ* green manuring (*Dhaincha*), bio-fertilizers, and Integrated Pest Management.',
          'Redirect 20% of the chemical subsidy budget into domestic **Organic Compost, Vermicompost & Bio-Slurry Plants** linked with dairy pockets.',
        ],
      ],
      conclusion:
        'Pairing targeted digital input vouchers with experiential Farmer Field Schools resolves monsoon shortages while restoring Nepal’s living soils.',
    },
    ne: {
      title: 'रासायनिक मलको लाइनबाट माटो स्वास्थ्यतर्फ: कृषक पाठशाला र सन्तुलित पोषण नीति',
      question:
        'हरेक रोपाइँमा युरिया मलको हाहाकार र सीमा तस्करी दोहोरिन्छ, तर अर्कोतर्फ अनियन्त्रित रासायनिक मलले नेपाली माटो अम्लीय बनाइरहेको छ । मल नीति सुधारलाई कृषक पाठशाला (FFS) सँग कसरी जोड्ने ?',
      introduction:
        'वार्षिक २५ अर्बभन्दा बढी बजेट केवल रासायनिक मल अनुदानमा खर्च हुँदा कृषि अनुसन्धान र प्राङ्गारिक माटो सुधार ओझेलमा परेको छ ।',
      sections: [
        [
          '१. वितरण र माटो स्वास्थ्यको दोहोरो सङ्कट',
          '**चुहावट र ढिलासुस्ती**: खुला सिमानाका कारण अनुदानको मल तस्करी हुने र खरिद ठेक्का ढिलो भई रोपाइँको समयमा मल नपाइने रोग पुरानै छ ।',
          '**असन्तुलित प्रयोग**: गोबरमल र सूक्ष्म पोषक तत्वबिना युरिया मात्र हाल्दा माटो कडा भई उत्पादनशीलता घट्दो छ ।',
        ],
        [
          '२. सन्तुलित पोषण र विस्तार सुधार',
          'डिजिटल माटो नक्सा र जग्गाको क्षेत्रफलका आधारमा **किसानलाई सिधै डिजिटल मल भौचर** प्रदान गरी तस्करी रोक्नुपर्छ ।',
          'वडाका कृषि प्राविधिकमार्फत **कृषक पाठशाला (FFS)** सञ्चालन गरी हरियो मल (ढैँचा), जैविक मल र एकीकृत शत्रुजीव व्यवस्थापन सिकाउनुपर्छ ।',
          'रासायनिक मल अनुदानको २०% रकम स्वदेशी प्राङ्गारिक र भर्मिकम्पोस्ट कारखानामा लगानी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल किसान भौचर र प्रयोगात्मक कृषक पाठशालाले मल अभाव अन्त्य गर्दै भावी पुस्ताका लागि माटोको उर्वराशक्ति जोगाउँछ ।',
    },
    rubric: [
      ['Links blanket fertilizer subsidy to border leakage and soil acidification', 'मल अनुदानको तस्करी र माटो अम्लीय हुने समस्या जोडेको'],
      ['Proposes digital soil-card vouchers and ward Farmer Field Schools', 'डिजिटल भौचर, माटो नक्सा र कृषक पाठशाला प्रस्ताव गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3269',
    subject: 'Agri-Mechanization',
    marks: 5,
    sourceTitle: 'National Agricultural Mechanization Policy 2071',
    sourcePath: SO_PDF,
    en: {
      title: 'Custom Hiring Centers (CHCs): Solving Smallholder Capital Barriers in Mechanization',
      question:
        'With youth out-migration leaving acute rural labor shortages, why are Custom Hiring Centers (*Krishi Yantra Sewa Kendra*) superior to giving individual tractor grants?',
      introduction:
        'Fragmented 0.5-hectare holdings make individual ownership of combine harvesters or power tillers financially unviable.',
      sections: [
        [
          '1. Pitfalls of Individual Machinery Grants',
          '**Dead Capital & Elite Capture**: Well-connected wealthy farmers capture 50% subsidies for tractors used mostly for non-farm gravel haulage.',
          '**Debt Trap**: Smallholders buying machinery privately face high idle-machine depreciation over 300 days a year.',
        ],
        [
          '2. The Custom Hiring Center Model',
          'Fund cooperative or private-entrepreneur **Custom Hiring Centers (CHCs)** stocking mini-tillers (for hill terraces), laser land-levelers, seed drills, and harvesters rented hourly via transparent rate cards.',
          'Train local women and youth mechanics alongside spare-part hubs to cut seasonal breakdown downtime.',
        ],
      ],
      conclusion:
        'Pay-per-hour Custom Hiring Centers democratize modern mechanization across tiny terraced plots without burying farmers in machinery debt.',
    },
    ne: {
      title: 'कस्टम हायरिङ सेन्टर (Custom Hiring Centers): साना किसानका लागि यान्त्रिकीकरण सेवा',
      question:
        'युवा पलायनले ग्रामीण श्रम अभाव चर्केका बेला व्यक्तिगत ट्र्याक्टर अनुदानको सट्टा ‘कस्टम हायरिङ सेन्टर’ (कृषि यन्त्र भाडा केन्द्र) किन बढी प्रभावकारी हुन्छ ?',
      introduction:
        'साना र खण्डित जग्गामा प्रत्येक किसानले महँगा कृषि यन्त्र किन्नु आर्थिक रूपमा असम्भव र अनुत्पादक हुन्छ ।',
      sections: [
        [
          '१. व्यक्तिगत यन्त्र अनुदानका विकृति',
          '**पुँजीको दुरुपयोग**: पहुँचवालाले ५०% अनुदानमा ट्र्याक्टर लिई गिट्टी–बालुवा ढुवानीमा प्रयोग गर्ने प्रवृत्ति छ ।',
          '**ऋणको पासो**: साना किसानले किनेका मेसिन वर्षमा ३०० दिन थन्किँदा किस्ता तिर्नै धौधौ पर्छ ।',
        ],
        [
          '२. कस्टम हायरिङ सेन्टरको लाभ',
          'सहकारी वा कृषि उद्यमीमार्फत **मिनी टिलर, धान रोप्ने मेसिन, लेजर लेभलर र हार्भेस्टर** सहितको भाडा केन्द्र चलाउँदा किसानले घण्टाका दरले सस्तो सेवा पाउँछन् ।',
          'स्थानीय युवा र महिलालाई मेसिन मर्मत तथा स्पेयर पार्ट्स तालिम दिँदा सिजनमा काम रोकिँदैन ।',
        ],
      ],
      conclusion:
        'यन्त्रको स्वामित्वभन्दा सेवा पहुँचमा आधारित कस्टम हायरिङ प्रणालीले पहाडी र तराईका साना किसानलाई सुलभ यान्त्रिकीकरण उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Critiques non-farm diversion and idle capacity of private tractor grants', 'व्यक्तिगत अनुदानको दुरुपयोग र थन्किने पुँजीको आलोचना गरेको'],
      ['Highlights hourly pay-per-use sharing and local mechanic repair hubs', 'घण्टागत भाडा सेवा र स्थानीय मर्मत केन्द्रको फाइदा देखाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3270',
    subject: 'Soil Science & Nutrition',
    marks: 5,
    sourceTitle: 'NARC Digital Soil Map & Micronutrient Interventions',
    sourcePath: NS_PDF,
    en: {
      title: 'Addressing Hidden Micronutrient Deficiencies (Zinc & Boron) in Nepali Soils',
      question:
        'Nepal’s Digital Soil Map reveals widespread Zinc and Boron deficiencies limiting crop yields and human nutrition. Outline soil-to-diet biofortification strategies.',
      introduction:
        'Applying NPK alone fails to push paddy and wheat past yield ceilings when critical trace minerals like Zinc and Boron are depleted.',
      sections: [
        [
          '1. Agronomic & Human Health Link',
          '**Yield & Blossom Failure**: Boron deficiency causes sterile wheat heads and cracked hill citrus/cauliflower curds, while Zinc shortage stunts Tarai rice tillering.',
          '**Hidden Hunger**: Zinc-poor grains worsen childhood diarrhea, impaired immunity, and maternal health indicators.',
        ],
        [
          '2. Corrective Interventions',
          'Mandate **Zincated Urea and Boron-Enriched Blended Fertilizers** tailored to NARC’s district-level Digital Soil Map anomalies.',
          'Promote **Agronomic Biofortification** alongside released zinc-rich rice varieties (*Bahuguni Dhan-1/2*) and iron-dense lentils through municipal seed distribution.',
        ],
      ],
      conclusion:
        'Replenishing soil Zinc and Boron tackles both farm yield plateaus and Nepal’s silent micronutrient malnutrition simultaneously.',
    },
    ne: {
      title: 'नेपाली माटोमा जिङ्क र बोरोनको कमी: उत्पादन वृद्धि र सूक्ष्म पोषण सुरक्षा',
      question:
        'डिजिटल माटो नक्साले नेपाली माटोमा जिङ्क र बोरोन जस्ता सूक्ष्म तत्वको तीव्र अभाव देखाएको छ । माटोदेखि मानव पोषणसम्म जोड्ने बायोफोर्टिफिकेसन रणनीति लेख्नुहोस् ।',
      introduction:
        'नाइट्रोजन, फस्फोरस र पोटास (NPK) मात्र हालेर माटोका सूक्ष्म तत्व बिर्सिँदा बाली उत्पादन र मानव स्वास्थ्य दुवै प्रभावित भएका छन् ।',
      sections: [
        [
          '१. कृषि र स्वास्थ्य बीचको सम्बन्ध',
          '**बाली विफलता**: बोरोन नपुग्दा गहुँको बाला खाली हुने, काउली/सुन्तला फुट्ने र जिङ्कको कमीले धानको गाँज नबढ्ने समस्या हुन्छ ।',
          '**लुकेको भोकमरी**: जिङ्कविहीन अन्न खाँदा बालबालिकामा रोगप्रतिरोधी क्षमता घट्ने र कुपोषण बढ्ने गर्छ ।',
        ],
        [
          '२. सुधार रणनीति',
          'नार्कको **डिजिटल माटो नक्सा** अनुसार प्रभावित जिल्लामा जिङ्क–मिश्रित युरिया र बोरोनयुक्त मल अनिवार्य उपलब्ध गराउनुपर्छ ।',
          'जिङ्कयुक्त धान (बहुगुणी धान–१/२) र आइरनयुक्त मसुरो जस्ता **जैविक सुदृढीकृत (Biofortified) जात** को बीउ वितरण बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'माटोमा जिङ्क र बोरोनको सन्तुलन मिलाउँदा खेतको उत्पादन र नेपाली भान्साको पोषण एकैपटक सुध्रिन्छ ।',
    },
    rubric: [
      ['Connects Zinc/Boron depletion to crop sterility and human hidden hunger', 'बाली बाँझोपन र मानव सूक्ष्म कुपोषणबीच सम्बन्ध देखाएको'],
      ['Recommends zincated blends guided by NARC Digital Soil Map', 'डिजिटल माटो नक्सामा आधारित जिङ्क–बोरोन मल र बायोफोर्टिफिकेसन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3271',
    subject: 'Urban Agriculture',
    marks: 5,
    sourceTitle: 'Urban Food Systems & Municipal Planning',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Urban Rooftop Farming & Peri-Urban Hydroponics for City Food Resilience',
      question:
        'With concrete swallowing fertile Kathmandu, Pokhara, and Rupandehi farmland, evaluate the potential and limits of urban rooftop gardening and peri-urban hydroponics.',
      introduction:
        'Metropolitan centers depend almost entirely on distant highway deliveries, creating acute food price spikes during landslides or fuel blockades.',
      sections: [
        [
          '1. Strategic Potential',
          '**Household Nutrition & Waste Loop**: Rooftop beds recycle kitchen compost directly into pesticide-free leafy greens, herbs, and tomatoes while cooling building slabs.',
          '**Peri-Urban Hydroponics**: Vertical soilless greenhouses near ring roads use 90% less water and command premium prices from hotels and supermarkets.',
        ],
        [
          '2. Realistic Structural Limits',
          'Rooftops cannot produce staple calories (rice, wheat, oilseeds) and require structural load checks plus municipal subsidies for waterproof raised beds and rainwater harvesting.',
          'Therefore, municipalities must pair rooftop incentives with **Strict Agricultural Land Preservation** across peri-urban river basins.',
        ],
      ],
      conclusion:
        'Urban rooftop farming and hydroponics supply fresh perishables and urban cooling, but must complement—not excuse—unchecked loss of fertile valley farmland.',
    },
    ne: {
      title: 'सहरी कौसी खेती र हाइड्रोपोनिक्स: सम्भावना र सीमा',
      question:
        'काठमाडौँ, पोखरा र रूपन्देहीका उर्वर खेतबारी कङ्क्रिटले पुरिँदै जाँदा कौसी खेती र अर्ध–सहरी हाइड्रोपोनिक्सको सम्भावना तथा व्यावहारिक सीमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'पहिरो वा नाकाबन्दीमा सहरको तरकारी आपूर्ति तत्काल प्रभावित हुने हुँदा स्थानीय हरियो तरकारी उत्पादनको चर्चा बढेको छ ।',
      sections: [
        [
          '१. सकारात्मक सम्भावना',
          '**भान्साको फोहोर पुनःप्रयोग**: कौसी खेतीले जैविक फोहोरलाई कम्पोस्ट बनाई विषादीमुक्त सागसब्जी उत्पादन गर्छ र घरलाई चिसो राख्छ ।',
          '**व्यावसायिक हाइड्रोपोनिक्स**: माटोरहित प्रविधिमा ९०% कम पानी खर्चेर सहरछेउ उच्च मूल्यका सलाद र तरकारी फलाउन सकिन्छ ।',
        ],
        [
          '२. व्यावहारिक सीमा',
          'कौसी खेतीले चामल–गहुँ जस्ता मुख्य अन्न धान्न सक्दैन र घरको भारवहन क्षमता, वाटरप्रुफिङ तथा सुरुवाती लागत महँगो हुन्छ ।',
          'तसर्थ यससँगै अर्ध–सहरी क्षेत्रका बाँकी कृषि भूमि जोगाउने कडा भू–उपयोग नीति अनिवार्य छ ।',
        ],
      ],
      conclusion:
        'कौसी खेती र हाइड्रोपोनिक्स ताजा तरकारी र हरियालीका लागि उपयोगी छन्, तर उर्वर उपत्यकाको कृषि भूमि संरक्षणको विकल्प बन्न सक्दैनन् ।',
    },
    rubric: [
      ['Highlights kitchen waste composting, cooling, and 90% water savings', 'फोहोर व्यवस्थापन, हरियो तरकारी र पानी बचतको लाभ देखाएको'],
      ['Notes structural load/calorie limits and peri-urban land protection', 'मुख्य अन्नको सीमा र कृषि भूमि संरक्षणको आवश्यकता औँल्याएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3272',
    subject: 'Natural Fibers & Rural Industry',
    marks: 5,
    sourceTitle: 'Small Enterprise & Rural Natural Fiber Value Chains',
    sourcePath: NS_PDF,
    en: {
      title: 'Turning Tarai Banana Pseudo-Stems & Mid-Hill Mulberry Silk into Textile Value',
      question:
        'Millions of banana stems rot on Tarai farms after harvest while rural sericulture (*Resham Kheti*) stagnates. How can Nepal scale natural agro-fiber textiles?',
      introduction:
        'Global sustainable fashion buyers seek biodegradable plant and silk fibers—an untapped niche across Nepal’s banana and mulberry corridors.',
      sections: [
        [
          '1. Missed By-Product Opportunities',
          '**Banana Pseudo-Stem Waste**: Farmers pay labor to clear cut banana trunks in Tikapur, Chitwan, and Jhapa instead of extracting textile-grade cellulose fibers.',
          '**Fragmented Sericulture**: Raw silk cocoons from Kavre, Ilam, and Syangja face erratic reeling quality and competition from cheap synthetic imports.',
        ],
        [
          '2. Cluster Upgrading Actions',
          'Deploy portable **Fiber-Extraction Decorticators** at banana cooperatives to produce yarn, biodegradable sanitary pads, and handmade paper pulp.',
          'Upgrade provincial **Automatic Silk-Reeling Units** and blend Nepali banana, *Allo*, and mulberry silk into high-margin boutique fabrics for export.',
        ],
      ],
      conclusion:
        'Converting discarded banana trunks and smallholder silk cocoons into blended eco-textiles creates non-farm rural women’s employment.',
    },
    ne: {
      title: 'केराको थाम र रेशम खेती (Sericulture) बाट प्राकृतिक कपडा तथा रेशा उद्योग',
      question:
        'तराईमा लाखौँ केराका थाम काटेर खेर फालिन्छन् भने पहाडमा रेशम खेती सुस्ताएको छ । यी कृषि–रेशालाई दिगो कपडा उद्योगमा कसरी रूपान्तरण गर्न सकिन्छ ?',
      introduction:
        'विश्व बजारमा जैविक र प्राकृतिक रेशाको माग बढिरहँदा नेपालका केरा पकेट क्षेत्र र पहाडी रेशम बगान खेर गइरहेका छन् ।',
      sections: [
        [
          '१. खेर गइरहेका अवसरहरू',
          '**केराको थाम अपव्यय**: टीकापुर, चितवन र झापामा फल काटेपछि थाम सफा गर्न उल्टै मजदुर खर्च गर्नुपर्छ, जबकि त्यसबाट उत्कृष्ट कपडाको रेशा निस्कन्छ ।',
          '**रेशम धागो कमजोरी**: काभ्रे, इलाम र स्याङ्जाका कोकुनमा आधुनिक रिलिङ प्रविधि नहुँदा गुणस्तरीय धागो बन्न सकेको छैन ।',
        ],
        [
          '२. क्लस्टर विकास उपाय',
          'केरा सहकारीमा **रेशा निकाल्ने डिकोर्टिकेटर मेसिन** राखी कपडा, प्याड र क्राफ्ट पेपर बनाउने उद्योग जोड्नुपर्छ ।',
          'प्रदेशस्तरमा स्वचालित रेशम रिलिङ केन्द्र खोली केराको रेशा, अल्लो र रेशम मिसाएर बुटिक निर्यात कपडा उत्पादन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'खेर जाने केराको थाम र पहाडी रेशमलाई आधुनिक कपडा उद्योगमा जोड्दा ग्रामीण महिलाका लागि हरित रोजगारी सिर्जना हुन्छ ।',
    },
    rubric: [
      ['Identifies discarded Tarai banana stems and weak silk reeling', 'केराको थाम खेर गएको र रेशम रिलिङ कमजोरी औँल्याएको'],
      ['Suggests cooperative decorticators and blended eco-textile exports', 'डिकोर्टिकेटर मेसिन र मिश्रित प्राकृतिक कपडा निर्यात सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3273',
    subject: 'Forestry & Disaster Prevention',
    marks: 10,
    sourceTitle: 'Forest Fire Management Strategy & Community Forest Users',
    sourcePath: GEO_PDF,
    en: {
      title: 'Winter Prescribed Burns & Telemetry: Stopping Nepal’s Spring Forest Fire Crisis',
      question:
        'Each dry spring (Chaitra–Baisakh), thousands of hectares of Chure and mid-hill pine forests burn, blanketing cities in toxic haze. Design a proactive fire-telemetry and prescribed-burning regime.',
      introduction:
        'Nepal treats forest fires largely reactively with leafy branches in April rather than managing winter fuel loads beforehand.',
      sections: [
        [
          '1. Fuel Accumulation & Response Gaps',
          '**Chir-Pine Needle Carpet**: Unmanaged *Chir Pine* forests accumulate highly flammable dry needles every winter while rural out-migration leaves fewer villagers to clear leaf litter.',
          '**Late Detection**: Steep terrain prevents rapid firefighter arrival once crown fires escalate under April afternoon winds.',
        ],
        [
          '2. Proactive Prevention & Telemetry Plan',
          'Empower **Community Forest User Groups (CFUGs)** to conduct controlled **Winter Prescribed Burns**, establish cleared 10-meter *Fire-Lines*, and harvest pine needles for briquettes/bedding before March.',
          'Integrate **VIIRS/MODIS Satellite Fire-Alerts** pushed instantly via SMS to Division Forest Offices and ward rapid-response teams equipped with leaf-blowers and water-bladders.',
          'Enforce strict penalties against deliberate arson for new grass shoots while replacing monoculture pine plantations with fire-resilient broadleaf species.',
        ],
      ],
      conclusion:
        'Winter fuel-load clearing, pine-needle briquetting, and satellite rapid alerts can break Nepal’s deadly annual spring wildfire cycle.',
    },
    ne: {
      title: 'हिउँदे नियन्त्रित डढेलो र उपग्रह प्रविधि: वसन्त ऋतुको वन डढेलो सङ्कट समाधान',
      question:
        'प्रत्येक चैत–वैशाखमा चुरे र मध्यपहाडका सल्ला वनमा डढेलो सल्किएर देशभर वायु प्रदूषण फैलिन्छ । हिउँदे नियन्त्रित व्यवस्थापन र पूर्वसूचना प्रविधिमा आधारित समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'डढेलो सल्किएपछि स्याउला लिएर निभाउन दौडिने प्रतिक्रियात्मक शैलीले नेपालको वार्षिक वन विनाश र धुवाँ सङ्कट रोक्न सकेको छैन ।',
      sections: [
        [
          '१. डढेलो तीव्र हुनुका कारण',
          '**सुक्खा सल्लाको पिरल (Fuel Load)**: वनमा सल्लाका सुकेका पात थुप्रिने र युवा बसाइँसराइले सोत्तर सोहोर्ने जनशक्ति घट्दा आगोको इन्धन जम्मा भइरहन्छ ।',
          '**ढिलो सूचना र भूगोल**: भिरालो भूगोलमा समयमै सूचना र उपकरण नपुग्दा आगो नियन्त्रणबाहिर जान्छ ।',
        ],
        [
          '२. पूर्वतयारी र प्रविधि कार्ययोजना',
          'सामुदायिक वन उपभोक्ता समूह (CFUG) मार्फत माघ–फागुनमै **नियन्त्रित हिउँदे सरसफाइ (Prescribed Burn)**, १० मिटर चौडा अग्निरेखा निर्माण र पिरलबाट बायो–ब्रिकेट बनाउने काम थाल्नुपर्छ ।',
          '**VIIRS/MODIS स्याटेलाइट अलर्ट** लाई सिधै डिभिजन वन र वडाका अग्नि नियन्त्रक टोलीको मोबाइलमा एसएमएसमार्फत जोडी लिफ–ब्लोअर र पानी झोला उपलब्ध गराउनुपर्छ ।',
          'नयाँ घाँस पलाउने नाममा आगो लगाउनेलाई कडा कारबाही गर्दै क्रमशः चौडापाते प्रजातिको वन विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'हिउँदमै पातपतिङ्गर व्यवस्थापन, ब्रिकेट उपयोग र स्याटेलाइट द्रुत सूचना प्रणालीले वसन्तको वन डढेलो विपद् रोक्न सक्छ ।',
    },
    rubric: [
      ['Explains chir-pine fuel buildup and reactive April response failures', 'सल्लाको सुकेको पात र प्रतिक्रियात्मक डढेलो नियन्त्रणको कमजोरी देखाएको'],
      ['Proposes CFUG winter prescribed burns, firelines, briquettes, and satellite alerts', 'सामुदायिक वनको हिउँदे व्यवस्थापन, अग्निरेखा र स्याटेलाइट अलर्ट उल्लेख गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3274',
    subject: 'Forest Products & Craft',
    marks: 5,
    sourceTitle: 'NTFP & Lokta Paper Value Chain',
    sourcePath: NS_PDF,
    en: {
      title: 'Scaling Sustainable Lokta Paper & Chir-Pine Resin Beyond Raw Exports',
      question:
        'Nepal holds unique craft heritage in *Lokta* handmade paper and Himalayan pine resin (*Khoto*), yet exports mostly raw resin and unbranded sheets. How can value stay inside forest communities?',
      introduction:
        'Non-timber forest products (NTFPs) offer crucial cash livelihoods to high-hill collectors if harvested sustainably and processed locally.',
      sections: [
        [
          '1. Extraction & Branding Bottlenecks',
          '**Raw Resin Export**: Unprocessed pine *Khoto* exported in drums earns minimal returns while returning to Nepal as costly imported turpentine and rosin paints.',
          '**Over-Harvesting Risk**: Unregulated *Daphne (Lokta)* bark stripping without rotational pruning stunts regeneration.',
        ],
        [
          '2. Value-Addition & Certification',
          'Enforce **FSC Sustainable Harvesting Rotations** for Lokta bark and link mountain paper cooperatives to luxury stationary, archival official papers, and eco-packaging buyers.',
          'Upgrade regional **Rosin & Turpentine Refineries** inside Nepal alongside community resin-tapping training to capture downstream industrial margins.',
        ],
      ],
      conclusion:
        'FSC-certified harvesting and domestic rosin/stationary manufacturing multiply rural forest incomes without felling trees.',
    },
    ne: {
      title: 'दिगो लोक्ता कागज र खोटो (Resin) प्रशोधन: वन समुदायभित्रै मूल्य अभिवृद्धि',
      question:
        'नेपालको विशिष्ट लोक्ता हातेकागज र सल्लाको खोटो अझै काँचो रूपमै बाहिरिँदा वन समुदायले उचित लाभ पाउन सकेका छैनन् । स्वदेशमै मूल्य अभिवृद्धि कसरी बढाउने ?',
      introduction:
        'गैरकाष्ठ वन पैदावार (NTFPs) ले रुख नकाटी उच्च पहाडी समुदायलाई नगद आम्दानी दिने भए पनि काँचो निर्यातले नाफा गुमिरहेको छ ।',
      sections: [
        [
          '१. दोहन र कच्चा निर्यातको समस्या',
          '**काँचो खोटो निर्यात**: ड्रममा काँचो खोटो सस्तोमा निर्यात गरी पछि महँगो मूल्यमा टर्पेन्टाइन र रोजिन रङ आयात गर्नुपर्ने विडम्बना छ ।',
          '**अव्यावस्थित संकलन**: लोक्ताको बोक्रा जथाभावी ताछ्दा बोट मर्ने र पुनःउत्पादन घट्ने जोखिम छ ।',
        ],
        [
          '२. दिगो प्रशोधन र ब्रान्डिङ उपाय',
          'लोक्ता संकलनमा **FSC दिगो चक्र प्रणाली** लागू गरी सरकारी तमसुक, विलासी स्टेसनरी र इको–प्याकेजिङ बजारसँग जोड्नुपर्छ ।',
          'स्वदेशमै आधुनिक **रोजिन तथा टर्पेन्टाइन प्रशोधन उद्योग** प्रवर्द्धन गरी खोटो संकलनकर्ता समुदायको हिस्सा सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक संकलन चक्र र स्वदेशी प्रशोधन कारखानाले वन संरक्षणसँगै पहाडी रोजगारी गुणात्मक रूपमा बढाउँछ ।',
    },
    rubric: [
      ['Highlights raw Khoto export vs imported rosin/turpentine paradox', 'काँचो खोटो निर्यात गरी महँगो रोजिन आयात गर्ने विडम्बना देखाएको'],
      ['Proposes FSC harvest rotation, domestic refineries, and branded Lokta stationery', 'दिगो संकलन, स्वदेशी प्रशोधन र लोक्ता ब्रान्डिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3275',
    subject: 'Forest Ecology & Bio-Energy',
    marks: 5,
    sourceTitle: 'Invasive Alien Plant Species Management in Nepal',
    sourcePath: GEO_PDF,
    en: {
      title: 'Eradicating *Banmara*, *Mikania* & *Lantana* via Biochar & Briquette Enterprises',
      question:
        'Invasive weeds (*Banmara*, *Mikania micrantha*, *Lantana camara*) are choking Chitwan’s rhino grasslands and mid-hill community forests. How can Nepal turn weed eradication into bio-briquette livelihoods?',
      introduction:
        'Left unchecked, aggressive alien weeds suppress native grass regeneration, pushing wildlife out onto village croplands and worsening human–wildlife conflict.',
      sections: [
        [
          '1. Ecological Threat',
          '**Grassland Choking**: *Mikania* blankets riverine grasslands in Chitwan National Park, starving rhinos and deer of edible forage.',
          '**Soil & Regeneration Loss**: *Banmara* outcompetes native forest seedlings on fallow terraces.',
        ],
        [
          '2. Circular Bio-Energy Solution',
          'Pay forest-fringe women’s cooperatives per ton to manually uproot invasive weeds before seed-set and process them inside **Pyrolysis Biochar Kilns & Briquette Presses**.',
          'Supply the resulting smokeless **Bio-Briquettes** to brick kilns, poultry brooders, and urban restaurants while blending biochar into acidic soils.',
        ],
      ],
      conclusion:
        'Paying communities to harvest *Banmara* for biochar and briquettes restores wildlife grasslands while substituting imported coal.',
    },
    ne: {
      title: 'वनमारा, मिकानिया र लान्टाना उन्मूलन: बायो–ब्रिकेट र बायोचार उद्यमको दोहोरो लाभ',
      question:
        'वनमारा र मिकानिया जस्ता मिचाहा झारले चितवनका घाँसेमैदान र सामुदायिक वन ढाक्दै जाँदा वन्यजन्तु र वन पैदावार संकटमा परेका छन् । यिनलाई बायो–ब्रिकेट उद्यममा कसरी रूपान्तरण गर्ने ?',
      introduction:
        'मिचाहा झारले रैथाने घाँस र बिरुवा मास्दा गैंडा–मृग जस्ता वन्यजन्तु आहार खोज्दै किसानका बालीमा पस्ने द्वन्द्व बढेको छ ।',
      sections: [
        [
          '१. पारिस्थितिक सङ्कट',
          '**घाँसेमैदान नाश**: मिकानिया लहरा र वनमाराले निकुञ्जको घाँसेमैदान र सामुदायिक वनका नयाँ बिरुवा निसास्सिने गरी ढाकेका छन् ।',
        ],
        [
          '२. चक्रीय जैविक ऊर्जा समाधान',
          'बीउ लाग्नुअघि नै वनछेउका महिला समूहलाई प्रतिकिलो ज्याला दिएर मिचाहा झार उखेलिन लगाएर **बायोचार भट्टी र ब्रिकेट मेसिन** मा प्रशोधन गर्नुपर्छ ।',
          'त्यस्तो धुवाँरहित ब्रिकेट कुखुरा फार्म, इँटाभट्टा र होटेलमा इन्धनको रूपमा तथा बायोचारलाई अम्लीय माटो सुधार्न प्रयोग गर्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'मिचाहा झारबाट बायो–ब्रिकेट बनाउने मोडेलले वन्यजन्तुको वासस्थान पुनर्जीवित गर्दै ग्रामीण महिलालाई हरित आय दिलाउँछ ।',
    },
    rubric: [
      ['Links Mikania/Banmara invasion to wildlife habitat loss and crop raids', 'मिचाहा झारले घाँसेमैदान नाश र मानव–वन्यजन्तु द्वन्द्व बढाएको देखाएको'],
      ['Proposes paid community weeding into pyrolysis biochar and briquettes', 'सामुदायिक झार संकलनबाट बायोचार र ब्रिकेट उद्योग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3276',
    subject: 'Pro-Poor Forestry',
    marks: 5,
    sourceTitle: 'Leasehold Forestry (*Kabuliyati Ban*) Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Revitalizing Leasehold Forestry (*Kabuliyati Ban*) for Landless Hill Dalit & Janajati Households',
      question:
        'While Nepal’s Community Forestry won global acclaim, ultra-poor landless households often lost access to forest grazing. Assess how revitalizing Leasehold Forestry (*Kabuliyati Ban*) bridges equity and slope restoration.',
      introduction:
        'Leasehold Forestry hands degraded public forest patches exclusively to 5–15 ultra-poor families on 40-year renewable leases.',
      sections: [
        [
          '1. Why Leasehold Forestry Matters',
          '**Targeted Poverty Equity**: Unlike broad community forests often dominated by village elites, leasehold blocks reserve grass, broom-grass (*Amriso*), and fruit income strictly for asset-poor Dalit, Chepang, and Tamang families.',
          '**Degraded Slope Recovery**: Stall-feeding goats with planted *Stylo* and fodder trees heals barren gullies rapidly.',
        ],
        [
          '2. Institutional Revival Measures',
          'Simplify provincial **40-Year Lease Renewals**, inject startup goat/forage grants, and protect leases against arbitrary municipal road cutting or quarry encroachments.',
        ],
      ],
      conclusion:
        'Exclusive pro-poor forest leases prove that ecological slope restoration succeeds fastest when the poorest households own the harvest.',
    },
    ne: {
      title: 'गरिबमुखी कबुलियती वन (Leasehold Forestry) को पुनर्जीवन: भूमिहीन सशक्तीकरण र पाखा संरक्षण',
      question:
        'सामुदायिक वनले व्यापक सफलता पाए पनि अति विपन्न र भूमिहीन परिवार घाँस–दाउराबाट वञ्चित हुने गरेका छन् । कबुलियती वनको पुनर्जीवनले समता र भू–संरक्षणमा कस्तो भूमिका खेल्छ ?',
      introduction:
        'अतिक्रमित वा नाङ्गा सरकारी वनक्षेत्र ४० वर्षका लागि अति विपन्न ५–१५ परिवारको समूहलाई विशेष रूपमा हस्तान्तरण गर्ने नीति नै कबुलियती वन हो ।',
      sections: [
        [
          '१. कबुलियती वनको विशिष्ट महत्त्व',
          '**लक्षित गरिबी निवारण**: टाठाबाठाको वर्चस्व हुन सक्ने ठूला सामुदायिक वनको तुलनामा यसमा अम्रिसो, घाँस र फलफूलको पूर्ण लाभ दलित, चेपाङ र विपन्न परिवारले मात्र पाउँछन् ।',
          '**नाङ्गा पाखा हरियाली**: स्टाइलो र डालेघाँस रोपी खोरमा बाख्रा पाल्दा उजाड डाँडा चाँडै हरिया बन्छन् ।',
        ],
        [
          '२. सुदृढीकरणका उपाय',
          'प्रदेश तहबाट ४० वर्षे लिज नवीकरण सरलीकृत गरी सुरुवाती बाख्रा/घाँस पुँजी दिनुपर्छ र खानी वा डोजर अतिक्रमणबाट जोगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'अति विपन्नलाई विशेष स्वामित्व दिने कबुलियती वन प्रणाली सामाजिक न्याय र उजाड भूमि पुनरुत्थानको अनुपम नमुना हो ।',
    },
    rubric: [
      ['Contrasts elite capture risk vs targeted pro-poor 40-year leases', 'लक्षित विपन्नमैत्री ४० वर्षे लिजको विशिष्टता खुलाएको'],
      ['Highlights Amriso/fodder stall-feeding and gully restoration', 'अम्रिसो, डालेघाँस र उजाड पाखा संरक्षण जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3277',
    subject: 'Urban Ecology',
    marks: 5,
    sourceTitle: 'Urban Forestry & Heat Island Mitigation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Urban Tree-Canopy & Heat-Island Mitigation Across Fast-Warming Tarai Cities',
      question:
        'Cities like Nepalgunj, Birgunj, Dhangadhi, and Janakpur routinely cross 43°C in May–June, yet street widenings wipe out mature roadside shade trees. Propose an urban canopy and heat-mitigation mandate.',
      introduction:
        'Paving over permeable soil and felling century-old *Pipal* and *Sissoo* avenues transforms bustling Tarai cities into lethal concrete heat traps.',
      sections: [
        [
          '1. Health & Economic Fallout',
          '**Heatstroke & Productivity Collapse**: Outdoor rickshaw pullers, market vendors, and schoolchildren face severe heat stress while grid demand spikes from air conditioners.',
        ],
        [
          '2. Urban Canopy & Cooling Design',
          'Mandate a **30% Urban Tree Canopy Target** in municipal building codes using native deep-shade species (*Neem, Peepal, Jamun, Gulmohar*) inside wide tree-pits rather than invasive ornamentals.',
          'Install **Miyawaki Pocket Forests** on public schoolyards, shaded misting bus stops, and white high-albedo cool-roof coatings on public hospitals.',
        ],
      ],
      conclusion:
        'Shaded native avenues and neighborhood pocket forests cut street temperatures by 3–5°C far more cheaply than power-hungry cooling alone.',
    },
    ne: {
      title: 'तराईका सहरमा सहरी वन र तापीय टापु (Urban Heat Island) न्यूनीकरण',
      question:
        'नेपालगञ्ज, वीरगञ्ज, धनगढी र जनकपुर जस्ता सहरमा गर्मी ४३ डिग्री सेल्सियस नाघिरहँदा सडक विस्तारका नाममा पुराना रुख काटिँदै छन् । सहरी हरियाली र तापक्रम घटाउने योजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कङ्क्रिट र कालोपत्रेको विस्तार तथा छायादार रुख कटानले तराईका सहरहरू प्राणघातक तापीय टापुमा बदलिँदै छन् ।',
      sections: [
        [
          '१. स्वास्थ्य र आर्थिक असर',
          '**लु (Heatstroke) र श्रम क्षति**: रिक्साचालक, श्रमिक र विद्यार्थी चरम गर्मीको चपेटामा पर्ने तथा एसीको प्रयोगले विद्युत् लोड एक्कासि बढ्ने गर्छ ।',
        ],
        [
          '२. हरित शीतलन रणनीति',
          'नगर भवन संहितामा **३०% सहरी वृक्ष आवरण लक्ष्य** राखी सडकछेउ सजावटी बिरुवाको सट्टा निम, पीपल, जामुन जस्ता बाक्लो छाया दिने रैथाने रुख रोप्नुपर्छ ।',
          'विद्यालय र खाली जग्गामा **मियावाकी सघन वन**, छायादार बस बिसौनी र अस्पतालमा ताप परावर्तक सेतो छत (Cool Roof) लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'रैथाने छायादार सडक रुख र टोलस्तरीय सघन वनले सहरको सडक तापक्रम ३–५ डिग्रीसम्म घटाई जनस्वास्थ्य रक्षा गर्छन् ।',
    },
    rubric: [
      ['Links road widening tree felling to concrete urban heat island stress', 'सडक विस्तारको रुख कटान र तापीय टापुको जोखिम देखाएको'],
      ['Proposes 30% native canopy rule, Miyawaki pockets, and cool roofs', '३०% हरियाली लक्ष्य, मियावाकी वन र कुल रुफ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3278',
    subject: 'River Bio-Engineering',
    marks: 5,
    sourceTitle: 'People’s Embankment Program & Nature-Based Solutions',
    sourcePath: GEO_PDF,
    en: {
      title: 'Riverbank Bamboo Bio-Shields vs Expensive Concrete Gabion Walls in Tarai Rivers',
      question:
        'Concrete embankments along flashy Tarai rivers frequently wash out or shift floods onto opposite banks. Evaluate bio-engineered bamboo-and-vetiver *Spurs* as durable flood defense.',
      introduction:
        'Costing a fraction of imported stone-filled wire gabions, living biological revetments bend with monsoon currents and trap fertile silt naturally.',
      sections: [
        [
          '1. Limits of Rigid Concrete Structures',
          '**Scouring & Breaches**: Shallow-founded stone gabions are easily undercut by shifting Ratu, Kamala, and Babai riverbeds, requiring endless annual re-tendering.',
        ],
        [
          '2. Living Bio-Engineering Advantage',
          'Plant multi-row **Bamboo Piles (*Bans Spur*), *Vetiver* Grass & *Khair/Sissoo* Belts** along inner meanders, slowing velocity and building natural river levees within 3 monsoons.',
          'Integrate local communities via green-belt harvests (bamboo poles + fodder) so villagers actively guard embankments instead of waiting on contractors.',
        ],
      ],
      conclusion:
        'Hybridizing minimal rock spurs with living bamboo–vetiver buffers saves billions in annual flood reconstruction while restoring river ecosystems.',
    },
    ne: {
      title: 'नदी कटान नियन्त्रणमा महँगो ग्याबियन पर्खालको सट्टा हरित बाँस र भेटिभर जैविक तटबन्ध',
      question:
        'तराईका खहरे र नदीमा बर्सेनि बन्ने ग्याबियन र कङ्क्रिट तटबन्ध बाढीले भत्काउने र अर्को किनार डुबाउने गरेको छ । दिगो विकल्पका रूपमा बाँस र भेटिभर जैविक तटबन्धको मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'निरन्तर धार बदल्ने तराईका नदीमा कडा भौतिक संरचनाभन्दा पानीको वेग कम गर्ने जीवित वनस्पति तटबन्ध सस्तो र दिगो साबित भएका छन् ।',
      sections: [
        [
          '१. कङ्क्रिट र तारजालीको सीमा',
          '**कटान र भत्कने समस्या**: कमला, रातु र बबई जस्ता नदीले बालुवा खनेर तारजाली मुनिबाटै पल्टाउने हुँदा बर्सेनि अर्बौँको ठेक्का दोहोरिन्छ ।',
        ],
        [
          '२. जैविक इन्जिनियरिङको प्रभावकारिता',
          'नदी किनारमा बहुस्तरीय **बाँसको स्पर, भेटिभर घाँस र खयर–सिसौको हरित पेटी** लगाउँदा तीन वर्षाभित्रै प्राकृतिक बलियो डिल बन्छ ।',
          'तटबन्धबाट निस्कने बाँस र घाँस स्थानीय समुदायले प्रयोग गर्न पाउने गरी स्वामित्व दिए संरक्षण दिगो हुन्छ ।',
        ],
      ],
      conclusion:
        'अत्यावश्यक ठाउँमा ढुङ्गासहित व्यापक बाँस–भेटिभर जैविक तटबन्ध अपनाउँदा बाढी खर्च घट्नुका साथै नदी पारिस्थितिकी जोगिन्छ ।',
    },
    rubric: [
      ['Identifies gabion undercutting along shifting Tarai riverbeds', 'तारजाली मुनिबाट नदीले काटेर भत्काउने समस्या देखाएको'],
      ['Explains bamboo spurs, vetiver grass, and community green-belt stewardship', 'बाँस, भेटिभर र सामुदायिक स्वामित्वको हरित तटबन्ध सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3279',
    subject: 'Seed Self-Reliance',
    marks: 5,
    sourceTitle: 'National Potato Research Program & Tissue Culture',
    sourcePath: NS_PDF,
    en: {
      title: 'District Pre-Basic Potato Seed Labs: Ending Nepal’s Massive Seed-Potato Imports',
      question:
        'Potato is Nepal’s fourth staple crop, yet farmers lose up to 40% yields to virus-infected tubers or pay heavily for imported seed potatoes. How can tissue-culture screenhouses close this gap?',
      introduction:
        'Replanting degenerated ware potatoes season after season spreads *Potato Virus Y* and late blight across both plains and high hills.',
      sections: [
        [
          '1. Seed Degeneration Cycle',
          '**Viral Accumulation**: Without virus-free pre-basic minitubers (*PBS*), farm yields collapse even under heavy irrigation and fertilizer.',
          '**Import Vulnerability**: Dependency on neighboring cold-stored seed tubers drains foreign exchange and introduces soil-borne cyst nematodes.',
        ],
        [
          '2. Tissue-Culture & Screenhouse Scaling',
          'Establish regional **Public–Private Tissue-Culture Labs & Aeroponic Screenhouses** across Mustang, Dadeldhura, Solukhumbu, and Kavre producing millions of certified PBS minitubers.',
          'Partner high-altitude hill cooperatives (naturally aphid-free above 2,200 m) to multiply Foundation Seed for winter Tarai planting.',
        ],
      ],
      conclusion:
        'Linking tissue-culture minitubers with high-hill multiplication cooperatives turns Nepal’s mountains into a clean seed-potato factory.',
    },
    ne: {
      title: 'टिस्यु कल्चर र आलुको पूर्व–मूल बीउ (PBS) प्रयोगशाला: बीउ आलु आयातको अन्त्य',
      question:
        'आलु नेपालको चौथो प्रमुख बाली भए पनि भाइरसग्रस्त बीउ प्रयोग गर्दा उत्पादन ४०% सम्म घट्छ वा महँगोमा बीउ आलु आयात गर्नुपर्छ । टिस्यु कल्चर र स्क्रिनहाउस प्रविधिले यो अभाव कसरी पुर्न सक्छ ?',
      introduction:
        'एउटै आलु बारम्बार रोप्दा भाइरस र डढुवा रोग सरेर उत्पादन घट्ने समस्या समाधान गर्न स्वस्थ पूर्व–मूल बीउ (PBS) अनिवार्य छ ।',
      sections: [
        [
          '१. बीउ बिग्रिने (Degeneration) समस्या',
          '**भाइरस थुप्रिनु**: रोगमुक्त मिनी–ट्युबर प्रयोग नगर्दा जति मल–पानी हाले पनि आलुको दाना सानो हुन्छ ।',
          '**आयात जोखिम**: बाहिरबाट आउने बीउ आलुले विदेशी मुद्रासँगै माटोमा खतरनाक कीरा र रोग भित्र्याउँछ ।',
        ],
        [
          '२. टिस्यु कल्चर र पहाडी गुणन रणनीति',
          'सोलुखुम्बु, मुस्ताङ, काभ्रे र डडेल्धुरामा सरकारी–निजी साझेदारीमा **टिस्यु कल्चर र एरोपोनिक्स स्क्रिनहाउस** स्थापना गरी लाखौँ PBS दाना उत्पादन गर्नुपर्छ ।',
          'लाही कीरा कम हुने २,२०० मिटरमाथिका उच्च पहाडी सहकारीमा बीउ गुणन गरी हिउँदे तराईका किसानलाई आपूर्ति गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'टिस्यु कल्चर प्रविधि र उच्च पहाडी बीउ गुणन सञ्जालले नेपाललाई स्वस्थ बीउ आलुमा पूर्ण आत्मनिर्भर बनाउँछ ।',
    },
    rubric: [
      ['Explains viral degeneration and high-altitude aphid-free advantage', 'भाइरस समस्या र उच्च पहाडको लाहीमुक्त फाइदा स्पष्ट पारेको'],
      ['Proposes aeroponic PBS labs paired with mountain seed cooperatives', 'एरोपोनिक्स/टिस्यु कल्चर र पहाडी सहकारी गुणन शृङ्खला सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3280',
    subject: 'Land Economics',
    marks: 10,
    sourceTitle: 'Land Use Act 2076 & Land Consolidation (*Chaklabandi*)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing Voluntary *Chaklabandi* (Land Consolidation) Without Dispossessing Smallholders',
      question:
        'With average Nepali farms split into tiny scattered parcels (*Kitta*), mechanical farming and irrigation remain uneconomic. Design a voluntary, tenure-secure *Chaklabandi* model suited to Nepal’s plains and valleys.',
      introduction:
        'Decades of inheritance subdivision and unchecked plotting (*Ploting*) have turned commercial farming into fragmented micro-gardening across Nepal.',
      sections: [
        [
          '1. Why Past Consolidation Efforts Stalled',
          '**Emotional & Speculative Attachment**: Farmers fear swapping prime road-touching soil for inferior plots or losing future residential conversion gains.',
          '**Strict Zoning Gaps**: Without municipal implementation of the **Land Use Act 2076**, farmland continues trading at urban real-estate expectations.',
        ],
        [
          '2. Voluntary Pooling & Cooperative *Chaklabandi*',
          'Promote **Contractual Operational Pooling** (*Bhau-Chaklabandi*) where boundaries merge temporarily for machine tilling, drip pipelines, and unified planting while land titles remain individually safe.',
          'Reward permanent **Title-Exchange Consolidation** with zero land-registration tax, free laser leveling, deep tube-wells, and strict green-zone shields against speculative plotting.',
          'Enforce digital *Napi* valuation parity adjustments so farmers trading fertile plots receive equitable square-meter compensation.',
        ],
      ],
      conclusion:
        'Separating operational farm pooling from forced title seizure overcomes peasant distrust and unlocks economies of scale across Tarai and valley plains.',
    },
    ne: {
      title: 'स्वैच्छिक चक्लाबन्दी (Chaklabandi) को व्यावहारिक मोडल: स्वामित्व सुरक्षासहित कृषि एकीकरण',
      question:
        'अंशबन्डा र प्लटिङले नेपाली खेतीयोग्य जग्गा स–साना कित्तामा टुक्रिँदा यान्त्रिकीकरण र सिँचाइ महँगो भएको छ । साना किसानको स्वामित्व सुरक्षित राख्दै स्वैच्छिक चक्लाबन्दी लागू गर्ने ढाँचा तयार पार्नुहोस् ।',
      introduction:
        'पुस्तान्तरणसँगै जमिन टुक्रिने क्रम नरोकिएसम्म व्यावसायिक र प्रतिस्पर्धी कृषि अर्थतन्त्र निर्माण असम्भव जस्तै देखिएको छ ।',
      sections: [
        [
          '१. विगतमा चक्लाबन्दी सफल नहुनुका कारण',
          '**सम्पत्ति गुम्ने र सट्टेबाजी डर**: किसानले सडकछेउको वा उर्वर कित्ता साट्दा मूल्य घट्ने वा पछि घडेरी बिक्रीको लाभ गुम्ने डर मान्छन् ।',
          '**भू–उपयोग ऐनको कमजोर कार्यान्वयन**: कृषि क्षेत्रको वर्गीकरण नटुङ्गिँदा जग्गा अझै घरजग्गा सट्टेबाजीकै मूल्यमा किनबेच हुन्छ ।',
        ],
        [
          '२. व्यावहारिक स्वैच्छिक चक्लाबन्दी मोडल',
          'लालपुर्जा व्यक्तिगत नै रहने तर आलि भत्काएर सँगै जोत्ने, सिँचाइ गर्ने र बाली लगाउने **‘करारयुक्त साझा सञ्चालन चक्लाबन्दी’** लाई प्रोत्साहन गर्नुपर्छ ।',
          'स्थायी कित्ता साटफेर गरी चक्ला बनाउनेलाई **लिखत पास दस्तुर शून्य**, निःशुल्क जमिन सम्याउने र डिप ट्युबवेल अनुदान दिनुपर्छ ।',
          'भू–उपयोग ऐन २०७६ अनुसार कृषि क्षेत्र सुरक्षित गरी गुणस्तरका आधारमा न्यायोचित क्षेत्रफल मिलान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वामित्व नखोसी उत्पादन क्षेत्र एकीकृत गर्ने करार र कर–प्रोत्साहनमा आधारित चक्लाबन्दी नै नेपालका लागि सबैभन्दा स्वीकार्य मार्ग हो ।',
    },
    rubric: [
      ['Diagnoses title fear and real-estate speculation blocking consolidation', 'स्वामित्वको डर र घरजग्गा सट्टेबाजीको अवरोध पहिचान गरेको'],
      ['Proposes operational pooling (preserving titles) plus tax/irrigation incentives', 'लालपुर्जा सुरक्षित रहने सञ्चालन एकीकरण र कर/सिँचाइ प्रोत्साहन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3281',
    subject: 'Agri-Finance & Risk',
    marks: 5,
    sourceTitle: 'Index-Based Weather Insurance & Crop Loss Relief',
    sourcePath: FIN_PDF,
    en: {
      title: 'Satellite Weather-Index Crop Insurance vs Slow Field Loss Assessments',
      question:
        'Despite an 80% government premium subsidy, crop insurance uptake remains low because field loss verification takes months and invites disputes. How can Weather-Index Insurance fix this?',
      introduction:
        'Smallholders facing erratic droughts or unseasonal October paddy rains abandon formal insurance when claim adjusters never arrive on time.',
      sections: [
        [
          '1. Flaws of Indemnity Field Inspections',
          '**High Transaction Costs**: Visiting remote terraces across 77 districts for minor hail claims costs insurers more than the payout itself.',
          '**Moral Hazard & Delays**: Manual inspection delays starve farmers of cash needed immediately for next-season sowing.',
        ],
        [
          '2. Automated Weather-Index Payouts',
          'Use **DHM Automatic Weather Stations & Satellite Rainfall/NDVI Triggers** so payouts fire automatically to farmer e-wallets within 10 days whenever rainfall falls outside threshold windows.',
          'Bundle Weather-Index cover automatically with cooperative seasonal crop loans.',
        ],
      ],
      conclusion:
        'Parametric weather triggers eliminate corrupt field adjustments and deliver fast survival cash right after climate shocks.',
    },
    ne: {
      title: 'मौसमी सूचकाङ्क बाली बीमा (Weather-Index Insurance): ढिलासुस्ती र विवादको समाधान',
      question:
        'सरकारले ८०% प्रिमियम अनुदान दिँदा पनि बाली क्षति मूल्याङ्कनमा महिनौँ लाग्ने र विवाद हुने कारण किसान बाली बीमाप्रति आकर्षित छैनन् । मौसमी सूचकाङ्क बीमा कसरी समाधान बन्न सक्छ ?',
      introduction:
        'असोज–कात्तिकको बेमौसमी वर्षा वा खडेरीले बाली सखाप हुँदा पनि बीमक खेतमा नपुग्दा किसानले क्षतिपूर्ति पाउन सकेका छैनन् ।',
      sections: [
        [
          '१. परम्परागत स्थलगत बीमाका समस्या',
          '**उच्च प्रशासनिक खर्च र ढिलाइ**: विकट पहाडी खेतमा गएर क्षति नाप्न महिनौँ लाग्छ, जसले अर्को बाली लगाउने पैसा समयमै आउँदैन ।',
        ],
        [
          '२. स्वचालित सूचकाङ्क बीमाको फाइदा',
          'जल तथा मौसम विज्ञान विभागका **स्वचालित मौसम केन्द्र र स्याटेलाइट वर्षा/सुक्खा सूचकाङ्क** मा आधारित भई तोकिएको सीमा नाघ्नासाथ १० दिनभित्र किसानको खातामा सिधै क्षतिपूर्ति पठाउन सकिन्छ ।',
          'यसलाई सहकारी कृषि कर्जासँग अनिवार्य जोड्दा प्रिमियम र पहुँच दुवै बढ्छ ।',
        ],
      ],
      conclusion:
        'मानवीय मूल्याङ्कनको झन्झट हटाउने मौसमी सूचकाङ्क बीमाले जलवायु विपद्पछि किसानलाई तत्काल आर्थिक राहत सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Critiques slow manual indemnity verification across remote farms', 'स्थलगत क्षति जाँचको ढिलासुस्ती र उच्च लागत स्पष्ट पारेको'],
      ['Explains automatic DHM/satellite trigger payouts to farmer accounts', 'स्वचालित मौसम/स्याटेलाइट सूचकाङ्कबाट सिधै भुक्तानी हुने प्रणाली सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3282',
    subject: 'High-Value Crops',
    marks: 5,
    sourceTitle: 'High-Altitude Jumla/Mustang Value Chain & GI Protection',
    sourcePath: GEO_PDF,
    en: {
      title: 'Geographical Indication (GI) Protection for Jumla Beans, Mustang Apples & Ilam Tea',
      question:
        'Fake traders routinely pass cheap Chinese apples as "Mustang Apples" and mix lowland beans into "Jumli Simi" packets inside Kathmandu. Explain how Geographical Indication (GI) law protects hill farmers.',
      introduction:
        'Without legal origin enforcement, Himalayan agro-brands suffer severe counterfeiting that depresses real farmer prices.',
      sections: [
        [
          '1. Economic Damage from Brand Counterfeiting',
          '**Eroded Price Premium**: Urban consumers distrust origin labels when adulterated plains stock fills festive shelves under hill district names.',
        ],
        [
          '2. Building a Credible GI Ecosystem',
          'Enact standalone **Geographical Indication Legislation**, register farmer producer associations as collective GI owners (*Jumli Marshi*, *Mustang Marpha Apple*, *Ilam Orthodox Tea*, *Gulmi Coffee*), and deploy **QR-Coded Tamper-Proof Packaging** linked to batch origin.',
          'Empower municipal consumer courts and DFTQC inspectors to fine mislabeled wholesale consignments heavily.',
        ],
      ],
      conclusion:
        'Legal GI tags backed by QR batch traceability defend genuine Himalayan terroir rents for remote producers.',
    },
    ne: {
      title: 'जुम्ली सिमी, मुस्ताङे स्याउ र इलामे चियाको भौगोलिक सङ्केत (GI) संरक्षण',
      question:
        'सहरमा आयातित स्याउलाई ‘मुस्ताङे’ र तराईको सिमीलाई ‘जुम्ली’ भनेर बेच्ने नक्कली व्यापारले हिमाली किसानको ब्रान्ड र मूल्य बिगारेको छ । भौगोलिक सङ्केत (GI) कानुनले किसानलाई कसरी जोगाउँछ ?',
      introduction:
        'विशिष्ट भूगोल र हावापानीमा फल्ने नेपाली कृषि उपजको नाममा हुने मिसावट रोक्न कानुनी भौगोलिक सङ्केत संरक्षण अपरिहार्य भइसकेको छ ।',
      sections: [
        [
          '१. नक्कली ब्रान्डिङको आर्थिक क्षति',
          '**उपभोक्ता विश्वास ह्रास**: मिसावटयुक्त माल सहरमा बिकिरहँदा वास्तविक जुम्ला वा मुस्ताङका किसानले पाउनुपर्ने प्रिमियम मूल्य घट्छ ।',
        ],
        [
          '२. GI संरक्षण र ट्रेसिबिलिटी प्रणाली',
          'छुट्टै **भौगोलिक सङ्केत (GI) ऐन** ल्याई जुम्ली मार्सी, मुस्ताङे स्याउ, इलामे चिया र गुल्मी कफीको सामूहिक स्वामित्व किसान संघमा दर्ता गर्नुपर्छ ।',
          '**क्यूआर (QR) कोडसहितको सिलबन्दी प्याकेजिङ** र बजारमा नक्कली लेबल लगाउने व्यापारीलाई भारी जरिवाना तोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कानुनी जीआई दर्ता र क्यूआर प्रमाणीकरणले हिमाली मौलिक उत्पादनको वास्तविक लाभ दुर्गम किसानकै हातमा सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Identifies market counterfeiting eroding mountain crop premiums', 'नक्कली लेबल र मिसावटले किसानको प्रिमियम मूल्य घटाएको औँल्याएको'],
      ['Proposes dedicated GI law, farmer collective registration, and QR traceability', 'जीआई ऐन, किसान सामूहिक दर्ता र क्यूआर ट्रेसिबिलिटी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3283',
    subject: 'Apiculture & Pollination',
    marks: 5,
    sourceTitle: 'Himalayan Beekeeping & Ecosystem Pollination Value',
    sourcePath: SO_PDF,
    en: {
      title: 'Protecting Native *Apis cerana* Bees & Cliff Honey Against Pesticides & Habitat Loss',
      question:
        'Beyond honey sales, wild and hive bees provide billions in hidden crop pollination services across mustard, apple, and cardamom belts. Assess threats to Nepal’s native *Apis cerana* and remedial policies.',
      introduction:
        'Indiscriminate spraying of broad-spectrum insecticides on flowering orchards silently wipes out pollinator colonies across Nepal’s mid-hills.',
      sections: [
        [
          '1. Threats to Native Pollinators',
          '**Blossom Spraying**: Farmers spray toxic pyrethroids and organophosphates during peak bloom without notifying nearby beekeepers.',
          '**Forage Fragmentation**: Replacing diverse wild flowering shrubs with monocultures starves native *Apis cerana* and cliff-nesting *Apis laboriosa* during dearth months.',
        ],
        [
          '2. Pollinator-Safe Agricultural Policy',
          'Ban **Flowering-Stage Toxic Sprays** via municipal bylaws, train orchards in evening bio-pesticide spraying, and subsidize bee-forage hedgerows (*Chiuri*, buckwheat, mustard corridors).',
          'Scale DFTQC heavy-metal and moisture testing for *Mad Honey* (*Bhir Maha*) and *Chiuri* honey exports.',
        ],
      ],
      conclusion:
        'Safeguarding native pollinators protects both wild *Bhir Maha* livelihoods and cross-pollinated orchard yields.',
    },
    ne: {
      title: 'नेपाली सेरेना मौरी र भीरमह संरक्षण: विषादी जोखिम र परागसेचन सुरक्षा',
      question:
        'मह बिक्री मात्र नभई तोरी, स्याउ र अलैँचीको परागसेचनमा मौरीको योगदान अमूल्य छ । रैथाने सेरेना र भीरमौरीमाथि विषादी तथा वासस्थानको जोखिम विश्लेषण गरी संरक्षण उपाय लेख्नुहोस् ।',
      introduction:
        'बाली फुल्ने बेलामा अनियन्त्रित रासायनिक विषादी छर्कने प्रवृत्तिले नेपालका मौरी र प्राकृतिक परागसेचन प्रणालीलाई गम्भीर सङ्कटमा पारेको छ ।',
      sections: [
        [
          '१. रैथाने मौरीमाथिका मुख्य खतरा',
          '**फूल फुल्दाको विषादी**: मौरीपालकलाई खबर नगरी फूल फुल्ने बेलामा कडा विषादी छर्कंदा मौरीको घार नै सखाप हुने गरेको छ ।',
          '**चरन अभाव**: चिउरी, फापर र जङ्गली फूल मासिँदै जाँदा मौरीलाई सुक्खायाममा आहारा नपुग्ने अवस्था छ ।',
        ],
        [
          '२. मौरीमैत्री संरक्षण नीति',
          'स्थानीय कानुनमार्फत **बाली फुल्ने समयमा रासायनिक विषादी निषेध** गरी साँझपख जैविक विषादी छर्कने अभ्यास लागू गर्नुपर्छ ।',
          'चिउरी र मौरी चरन कोरिडोर जोगाउँदै भीरमह तथा चिउरी महको गुणस्तर परीक्षण र निर्यात प्रवर्द्धन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'रैथाने मौरी जोगाउनु भनेको मह व्यवसाय मात्र होइन, समग्र फलफूल र तेलहन उत्पादकत्व सुरक्षित गर्नु हो ।',
    },
    rubric: [
      ['Links blossom insecticide sprays to pollination collapse', 'फूल फुल्ने बेलाको विषादीले परागसेचन र मौरी नष्ट गरेको उल्लेख गरेको'],
      ['Proposes flowering-spray bans and Chiuri/buckwheat forage corridors', 'फुल्ने बेला विषादी निषेध र चिउरी–फापर चरन कोरिडोर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3284',
    subject: 'Seed & Grain Storage',
    marks: 5,
    sourceTitle: 'National Food Reserve & Municipal Grain Banks',
    sourcePath: FIN_PDF,
    en: {
      title: 'Decentralized *Palika* Grain & Seed Banks for Climate & Supply Shocks',
      question:
        'Nepal’s Food Management and Trading Company holds reserves mainly in Kathmandu and big depots while Karnali faces winter hunger and floods cut off rural wards. Make the case for decentralized *Palika* grain banks.',
      introduction:
        'Centralized food stockpiles fail rural families when monsoon landslides sever highway links for weeks.',
      sections: [
        [
          '1. Flaws of Hyper-Centralized Reserves',
          '**High Helicopter & Haulage Bills**: Airlifting rice from Nepalgunj to Humla costs taxpayers multiples of the grain value while depressing local buckwheat and millet production.',
        ],
        [
          '2. Municipal Buffer Architecture',
          'Mandate **Palika Grain & Seed Banks** procuring local surplus *Kodo*, *Phapar*, *Jau*, and beans at minimum support prices right inside mountain and flood-prone municipalities.',
          'Equip ward bunkers with metal silos above flood levels to provide immediate 30-day emergency relief and next-season planting seeds.',
        ],
      ],
      conclusion:
        'Ward-level reserves stocked with locally procured mountain grains cut airlift dependency and build genuine local food sovereignty.',
    },
    ne: {
      title: 'विकेन्द्रीकृत पालिका अन्न तथा बीउ बैंक: विपद् र खाद्य सङ्कटको स्थानीय कवच',
      question:
        'केन्द्रीकृत खाद्य संस्थानको भण्डार सहरकेन्द्रित हुँदा बर्खा र बाढीमा दुर्गम वडामा खाद्य सङ्कट र महँगो हवाई ढुवानी बाध्यता बनेको छ । पालिकास्तरका अन्न र बीउ बैंकको आवश्यकता पुष्टि गर्नुहोस् ।',
      introduction:
        'पहिरोले राजमार्ग अवरुद्ध हुँदा काठमाडौँ वा नेपालगञ्जको गोदामले दुर्गम गाउँको तत्काल भोकमरी रोक्न सक्दैन ।',
      sections: [
        [
          '१. केन्द्रीकृत भण्डारणका कमजोरी',
          '**हवाई ढुवानीको बोझ**: हुम्ला र डोल्पामा चामल उडाउँदा ढुवानीमै दोब्बर–तेब्बर खर्च हुन्छ र स्थानीय कोदो–फापर खेती निरुत्साहित हुन्छ ।',
        ],
        [
          '२. पालिका भण्डारण ढाँचा',
          'दुर्गम र बाढीप्रभावित पालिकाले स्थानीय किसानबाट **न्यूनतम समर्थन मूल्यमा कोदो, फापर, जौ र सिमी खरिद गरी पालिका अन्न बैंक** मा भण्डारण गर्नुपर्छ ।',
          'डुबान नहुने उचाइमा धातुका साइलोज (Metal Silos) राखी विपद्पछिको ३० दिनको खाद्यान्न र आगामी बालीको बीउ सुरक्षित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय अन्न खरिदमा आधारित पालिका गोदामले महँगो हवाई चामलको निर्भरता हटाई स्थानीय खाद्य सुरक्षा सुदृढ गर्छ ।',
    },
    rubric: [
      ['Critiques costly airlifts crowding out local hill grains', 'महँगो हवाई ढुवानीले स्थानीय बाली निरुत्साहित गरेको औँल्याएको'],
      ['Proposes local MSP procurement into flood-safe municipal metal silos', 'स्थानीय अन्न खरिद र सुरक्षित पालिका अन्न बैंक सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3285',
    subject: 'Herbals & Bio-Prospecting',
    marks: 10,
    sourceTitle: 'National Herbals Policy & ABS (Access and Benefit Sharing)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Curbing *Yarsagumba* & Medicinal Herb Bio-Piracy Through Processing & Nagoya Protocol ABS',
      question:
        'Wild alpine medicinal herbs (*Yarsagumba*, *Kutki*, *Jatamansi*) face over-harvesting and zero domestic extraction, while foreign labs patent derivatives without benefit sharing. Outline a sustainable conservation and domestic bio-processing strategy.',
      introduction:
        'Exporting dried Himalayan roots in burlap sacks sacrifices 90% of final pharmaceutical and cosmetic value while threatening alpine meadows.',
      sections: [
        [
          '1. Ecological & Commercial Drain',
          '**Meadow Degradation**: Unregulated *Yarsagumba* camps leave alpine pastures littered with plastics and depleted soil mycelium.',
          '**Bio-Piracy Gap**: Weak implementation of the **Nagoya Protocol on Access and Benefit Sharing (ABS)** lets external firms commercialize indigenous knowledge without royalties returning to Dolpa or Darchula communities.',
        ],
        [
          '2. Value-Capture & Conservation Roadmap',
          'Enforce municipal **Rotational Harvest Permits, Waste-Deposit Bonds & Domestication Nurseries** (*Kutki*, *Chiraito*, *Sugandhawal* cultivation on private hills).',
          'Upgrade **Herbs Production and Processing Company Limited (HPPCL)** and private joint ventures to extract standardized essential oils, active phytomedicines, and cosmetic isolates domestically.',
          'Operationalize mandatory **Prior Informed Consent (PIC) & ABS Royalty Contracts** depositing research/patent fees into local community conservation funds.',
        ],
      ],
      conclusion:
        'Combining private-land herb cultivation, domestic oil extraction, and enforceable ABS royalties turns Himalayan flora into high-tech sovereign wealth.',
    },
    ne: {
      title: 'यार्सागुम्बा र हिमाली जडीबुटीको जैविक चोरी (Bio-piracy) नियन्त्रण र स्वदेशी प्रशोधन',
      question:
        'यार्सागुम्बा, कुट्की र जटामसी जस्ता बहुमूल्य जडीबुटी अनियन्त्रित संकलन भई काँचै निर्यात हुँदा एकातर्फ हिमाली पाटन मासिँदै छन् भने अर्कोतर्फ विदेशीले लाभ लिइरहेका छन् । दिगो संरक्षण र स्वदेशी प्रशोधन नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'बोरामा काँचो जरा–बुटी निर्यात गर्दा औषधि र सौन्दर्य उद्योगको ९०% मूल्य विदेश जाने र स्थानीय समुदायले नगण्य हिस्सा पाउने अवस्था छ ।',
      sections: [
        [
          '१. पारिस्थितिक र आर्थिक क्षय',
          '**पाटन प्रदूषण र लोप**: अव्यवस्थित यार्सा संकलनले उच्च हिमाली चरनमा फोहोर थुप्रिएको छ र जडीबुटीको पुनर्उत्पादन घटेको छ ।',
          '**जैविक चोरी (Bio-piracy)**: नागोया अभिसन्धि (ABS) को कमजोर कार्यान्वयनले स्थानीय ज्ञानमा आधारित पेटेन्ट र मुनाफाको रोयल्टी डोल्पा–दार्चुलामा फर्कंदैन ।',
        ],
        [
          '२. संरक्षण र प्रशोधन कार्ययोजना',
          'संकलन क्षेत्रको **चक्रीय अनुज्ञापत्र, फोहोर धरौटी प्रणाली** र निजी जग्गामा कुट्की, चिराइतो तथा सुगन्धवालको व्यावसायिक खेती विस्तार गर्नुपर्छ ।',
          'जडीबुटी उत्पादन तथा प्रशोधन कम्पनी र निजी क्षेत्रमार्फत स्वदेशमै सुगन्धित तेल र औषधीय तत्त्व (Active Ingredients) निकाल्ने उद्योग बढाउनुपर्छ ।',
          '**पूर्व सुसूचित मञ्जुरी (PIC) र लाभ बाँडफाँड (ABS) सम्झौता** कडाइका साथ लागू गरी रोयल्टी स्थानीय संरक्षण कोषमा जम्मा गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'निजी खेती, स्वदेशी रासायनिक प्रशोधन र नागोया प्रोटोकलअनुसारको रोयल्टी व्यवस्थाले हिमाली जडीबुटीलाई दिगो उच्च–प्रविधि सम्पदामा बदल्छ ।',
    },
    rubric: [
      ['Links raw export to pasture littering and Nagoya ABS bio-piracy', 'पाटन विनाश, काँचो निर्यात र नागोया प्रोटोकल रोयल्टी अभाव औँल्याएको'],
      ['Proposes private herb farming, domestic active extraction, and PIC contracts', 'व्यावसायिक खेती, स्वदेशी तेल प्रशोधन र लाभ बाँडफाँड सम्झौता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3286',
    subject: 'Dairy & Animal Nutrition',
    marks: 5,
    sourceTitle: 'National Dairy Development Board & Fodder Economics',
    sourcePath: NS_PDF,
    en: {
      title: 'Silage Banking & Mineral Blocks: Cutting Dry-Season Dairy Feed Costs in Nepal',
      question:
        'Nepali dairy farmers pay 70% of milk revenues on imported commercial grain concentrates while winter milk yields plummet. How can maize silage banking and Urea-Molasses Mineral Blocks cut farm costs?',
      introduction:
        'Feeding pricey imported corn-soy concentrates to cows without preserved green forage erodes Nepali farmers’ competitiveness against Indian milk.',
      sections: [
        [
          '1. Seasonal Fodder Squeeze',
          '**Green-to-Dry Swing**: Cows overeat lush grass in monsoon (*flush*) and starve on nutrient-poor dry paddy straw (*Paral*) from December to May, crashing winter milk yields.',
        ],
        [
          '2. Silage & Supplement Solutions',
          'Support dairy cooperatives to produce vacuum-packed **Maize & Napier Silage Bales**, preserving monsoon green surplus for dry winter months at half the cost of grain concentrates.',
          'Distribute **Urea-Molasses Mineral Blocks (UMMB)** with sugar mills’ waste molasses to make dry straw digestible and prevent mineral infertility.',
        ],
      ],
      conclusion:
        'Year-round preserved silage and molasses mineral licks cut production costs by 25–30% and smooth winter milk deficits.',
    },
    ne: {
      title: 'साइलेज बैंक (Silage Banking) र खनिज ढिका: हिउँदे दुग्ध उत्पादन लागत घटाउने उपाय',
      question:
        'नेपाली दुग्ध किसानको आम्दानीको ७०% आयातित दानामा खर्च हुने र हिउँदमा हरियो घाँस नहुँदा दूध घट्ने समस्या छ । मकैको साइलेज र खनिज ढिका (UMMB) ले उत्पादन लागत कसरी घटाउन सक्छ ?',
      introduction:
        'बर्खाको अतिरिक्त हरियो घाँस संरक्षण नगरी हिउँदमा सुक्खा पराल र महँगो दाना खुवाउँदा नेपाली दूधको मूल्य प्रतिस्पर्धात्मक हुन सकेको छैन ।',
      sections: [
        [
          '१. मौसमी आहार सङ्कट',
          '**सुक्खा पराल निर्भरता**: बर्खामा प्रशस्त घाँस हुने तर मङ्सिरदेखि जेठसम्म पोषणहीन पराल मात्र खुवाउनुपर्दा गाईभैँसीको दूध ह्वात्तै घट्छ ।',
        ],
        [
          '२. साइलेज र खनिज समाधान',
          'दुग्ध सहकारीमार्फत **भ्याकुम–प्याक मकै र नेपियरको साइलेज (अचार घाँस)** बनाई हिउँदमा सस्तोमा वितरण गर्दा महँगो दाना खपत आधाले घट्छ ।',
          'चिनी मिलको खुदो प्रयोग गरी बनाइने **युरिया–मोलासिस खनिज ढिका (UMMB)** ले पराल पचाउन र पशुको बाँझोपन घटाउन मद्दत गर्छ ।',
        ],
      ],
      conclusion:
        'साइलेज भण्डारण र खनिज ढिकाको प्रयोगले दूध उत्पादन लागत २५–३०% घटाई बाह्रै महिना स्थिर आपूर्ति सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Identifies dry-season paddy straw nutrition gap and expensive imported feed', 'हिउँदे परालको कम पोषण र महँगो दानाको समस्या देखाएको'],
      ['Proposes cooperative maize silage bales and sugar-mill molasses UMMB', 'मकैको साइलेज र खुदोमा आधारित खनिज ढिका सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3287',
    subject: 'Agrarian Tenure',
    marks: 5,
    sourceTitle: 'National Land Policy 2075 & Tenancy Protection',
    sourcePath: CONST_PDF,
    en: {
      title: 'Informal Sharecropping (*Adhiya/Bataiya*) Reform: Granting Tenants Access to Subsidies & Credit',
      question:
        'A huge share of Tarai and inner-valley farmland is tilled by landless sharecroppers (*Adhiya/Bataiya*) who lack land titles (*Lalpurja*) needed for bank loans, insurance, and grants. Propose legal contract reforms.',
      introduction:
        'Requiring a landlord’s *Lalpurja* for subsidized fertilizer or cheap agricultural loans shuts out the actual tillers sweating in the fields.',
      sections: [
        [
          '1. Deadlock of Informal Tenancy',
          '**Absentee Landlords vs Invisible Tillers**: Landowners fear legal tenancy claims if written leases exist, forcing verbal 50:50 crop-sharing with zero soil investment by either side.',
          '**Subsidy Diversion**: Absentee owners pocket state grants while sharecroppers borrow at 36% from village moneylenders.',
        ],
        [
          '2. Fixed-Term Contract Farming Registry',
          'Empower *Ward Offices* to register **Non-Permanent Fixed-Term Lease Contracts (1–5 Years)** explicitly guaranteeing owners zero permanent tenancy acquisition under land ceiling laws.',
          'Issue **Registered Cultivator Cards (*Krishak Parichaya Patra*)** giving tenant tillers direct access to concessional credit, weather insurance, and fertilizer quotas.',
        ],
      ],
      conclusion:
        'Ward-registered temporary leases unlock formal credit for landless tillers while reassuring landowners their underlying ownership stays untouched.',
    },
    ne: {
      title: 'अधियाँ/बटैया प्रणाली सुधार: वास्तविक मोही किसानलाई कर्जा र अनुदान पहुँच',
      question:
        'तराई र भित्री उपत्यकाको ठूलो खेती भूमिहीन अधियाँ–बटैया किसानले जोत्छन्, तर लालपुर्जा नहुँदा सहुलियत कर्जा, बीमा र अनुदानबाट वञ्चित छन् । कानुनी करार सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'सरकारी अनुदान र सस्तो ब्याजको कृषि कर्जा लालपुर्जासँग मात्र जोडिँदा खेतमा पसिना बगाउने वास्तविक किसान साहु–महाजनको चर्को ब्याजमा फसेका छन् ।',
      sections: [
        [
          '१. अनौपचारिक जोताहा प्रणालीको गाँठो',
          '**मोहियानी हकको त्रास**: जग्गाधनीले लिखित सम्झौता गर्दा मोहियानी हक लाग्ने डरले मौखिक अधियाँ मात्र गराउँछन्, जसले किसानलाई दीर्घकालीन सुधारबाट रोक्छ ।',
          '**लाभको विचलन**: सरकारी सहुलियत अनुपस्थित जग्गाधनीले लिने तर वास्तविक जोताहा ३६% ब्याजको कर्जामा थिचिने अवस्था छ ।',
        ],
        [
          '२. वडास्तरीय करार दर्ता समाधान',
          'जग्गाधनीको स्वामित्वमा कुनै आँच नआउने कानुनी ग्यारेन्टीसहित वडा कार्यालयमा **१–५ वर्षे अस्थायी खेती करार दर्ता** गर्ने व्यवस्था गर्नुपर्छ ।',
          'त्यस्तो करार दर्ता भएका जोताहालाई **किसान परिचयपत्र** दिई सहुलियत कर्जा, बाली बीमा र मल कोटा सिधै उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वामित्व सुरक्षित रहने आवधिक करार दर्ताले भूमिहीन अधियाँ किसानलाई औपचारिक बैंकिङ र सरकारी सुरक्षाको दायरामा ल्याउँछ ।',
    },
    rubric: [
      ['Diagnoses landlord tenancy fear keeping sharecroppers out of formal credit', 'जग्गाधनीको मोहियानी डरले जोताहा औपचारिक कर्जाबाट वञ्चित भएको देखाएको'],
      ['Proposes Ward-registered fixed leases preserving owner title plus tenant IDs', 'स्वामित्व नगुम्ने वडा करार दर्ता र जोताहा किसान कार्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3288',
    subject: 'Watershed & Landslide',
    marks: 5,
    sourceTitle: 'National Landslide & Watershed Management Policy',
    sourcePath: GEO_PDF,
    en: {
      title: 'Payment for Ecosystem Services (PES) Between Upstream Forests & Downstream Towns',
      question:
        'Downstream cities like Pokhara, Dharan, and Kathmandu rely on upstream rural watersheds for clean drinking water and hydro silt control, yet upstream farmers bear grazing and logging restrictions alone. Design a PES mechanism.',
      introduction:
        'Command-and-control conservation breeds resentment unless downstream urban beneficiaries compensate upstream watershed stewards directly.',
      sections: [
        [
          '1. Upstream–Downstream Imbalance',
          'Upstream villagers absorb conservation costs (restrictions on road building, timber, or chemical pesticide farming) while urban water utilities and hydropower plants capture clean water for free.',
        ],
        [
          '2. Operationalizing PES in Nepal',
          'Channel a **2%–5% Ecological Surcharge** from urban *Khanepani* bills, boating royalties (Phewa/Begnas), and hydro royalties directly into upstream **Municipal Watershed Trust Funds**.',
          'Reward upstream villages tying annual PES cash transfers to verified forest cover, organic farming, and silt-trap check-dam maintenance.',
        ],
      ],
      conclusion:
        'Transparent municipal PES water-shed fees align upstream farmer livelihoods with downstream water security.',
    },
    ne: {
      title: 'माथिल्लो जलाधार र तल्लो सहरबीच पारिस्थितिक सेवा भुक्तानी (PES) संयन्त्र',
      question:
        'पोखरा, धरान र काठमाडौँ जस्ता सहरले माथिल्लो ग्रामीण जलाधारको सफा पानी उपयोग गरे पनि संरक्षणको भार स्थानीय ग्रामीण किसानले मात्र भोग्नुपरेको छ । न्यायपूर्ण PES संयन्त्रको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'संरक्षणको लागत गाउँले बेहोर्ने तर लाभ सहर र जलविद्युत्ले सित्तैमा लिने असन्तुलन हटाउन पारिस्थितिक सेवा भुक्तानी (PES) आवश्यक छ ।',
      sections: [
        [
          '१. लाभ र लागतको असमानता',
          'माथिल्लो क्षेत्रका बासिन्दाले रूख कटान, खानी र विषादी खेती रोकेर पानी मुहान जोगाइदिनुपर्ने तर त्यसबापत कुनै आर्थिक प्रोत्साहन नपाउने स्थिति छ ।',
        ],
        [
          '२. स्थानीय PES कार्यान्वयन मोडल',
          'सहरी **खानेपानी महसुल, ताल डुङ्गा रोयल्टी र जलविद्युत् आम्दानीको २–५% रकम** सिधै माथिल्लो पालिकाको जलाधार संरक्षण कोषमा पठाउने कानुनी प्रबन्ध गर्नुपर्छ ।',
          'माथिल्लो समुदायले मुहान वरिपरि जैविक खेती, वन संरक्षण र गल्छी रोकथाम गरेको प्रमाणीकरणका आधारमा सो कोषबाट नतिजा–आधारित अनुदान दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खानेपानी र विद्युत् शुल्कबाट जुट्ने पारदर्शी PES कोषले ग्रामीण मुहान संरक्षण र सहरी जल सुरक्षा दुवैलाई दिगो बनाउँछ ।',
    },
    rubric: [
      ['Identifies conservation-cost burden on upstream farmers vs free urban benefit', 'संरक्षण लागत गाउँमा र लाभ सहरमा केन्द्रित हुने असन्तुलन देखाएको'],
      ['Proposes 2-5% water/hydro surcharge wired to performance watershed trusts', 'खानेपानी/रोयल्टी शुल्कबाट नतिजामा आधारित जलाधार कोष सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3289',
    subject: 'Agri-Tourism',
    marks: 5,
    sourceTitle: 'Sixteenth Plan Tourism Diversification',
    sourcePath: SO_PDF,
    en: {
      title: 'Farm-Stay & Highland Agri-Tourism: Tea Estates, Orange Orchards & Cheese Circuits',
      question:
        'How can integrating boutique farm-stays across Ilam tea gardens, Syangja citrus orchards, and Rasuwa yak-cheese trails retain higher tourist spending inside rural Nepal?',
      introduction:
        'Conventional trekking routes concentrate spending in lodges selling imported noodles, bypassing surrounding rural agricultural producers.',
      sections: [
        [
          '1. Untapped Experiential Demand',
          '**Seasonal Agri-Festivals**: Spring tea-plucking, winter mandarin-picking, and apple-harvest festivals in Mustang and Jumla draw high-spending domestic and regional weekend travelers.',
        ],
        [
          '2. Farm-to-Tourism Integration',
          'Simplify **Agri-Homestay Registration**, enforce organic culinary hygiene standards, and train orchard owners in curated farm-to-table tasting trails (cheese, *Sukuti*, buckwheat pancakes, herbal infusions).',
          'Market weekend agritourism circuits digitally alongside municipal waste-free trail pledges.',
        ],
      ],
      conclusion:
        'Experiential farm-stays diversify farmer cashflow beyond raw crop prices while pulling urban Nepali youth spending back into villages.',
    },
    ne: {
      title: 'कृषि–पर्यटन (Agri-Tourism) प्रवर्द्धन: चिया बगान, सुन्तला बगैँचा र याक चिज मार्ग',
      question:
        'इलामको चिया बगान, स्याङ्जाको सुन्तला र रसुवाको याक चिज मार्गमा कृषि–पर्यटन र फार्म–स्टे जोडेर ग्रामीण अर्थतन्त्रमा पर्यटकीय खर्च कसरी अड्याउन सकिन्छ ?',
      introduction:
        'परम्परागत पदयात्रामा आयातित चाउचाउ र पेय पदार्थमा खर्च हुने पर्यटकीय पैसा स्थानीय कृषि अनुभवमा जोड्नु आवश्यक छ ।',
      sections: [
        [
          '१. अनुभवजन्य पर्यटनको अवसर',
          '**मौसमी कृषि उत्सव**: चिया टिपाइ, सुन्तला र स्याउ टिपाइ मौसममा आन्तरिक र बाह्य पर्यटकलाई खेतबारीमै आकर्षित गर्न सकिन्छ ।',
        ],
        [
          '२. प्रवर्द्धन उपाय',
          '**कृषि–होमस्टे दर्ता सरलीकरण**, स्वच्छ स्थानीय परिकार (ढिँडो, फापर, अर्ग्यानिक चिया–कफी, याक चिज) स्वाद कक्ष र डिजिटल मार्ग नक्सा विस्तार गर्नुपर्छ ।',
          'स्थानीय युवालाई कृषि–गाइड तालिम दिई उत्पादन बिक्रीसँगै सेवा शुल्कबाट दोहोरो आम्दानी सिर्जना गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'फार्म–स्टे र मौसमी कृषि उत्सवले किसानलाई कच्चा बाली बिक्रीभन्दा कैयौँ गुणा बढी सेवा आम्दानी दिलाउँछ ।',
    },
    rubric: [
      ['Notes conventional trekking bypasses local agricultural produce', 'परम्परागत पदयात्राले स्थानीय कृषि उपज नछुने समस्या औँल्याएको'],
      ['Proposes simplified agri-homestay rules and seasonal harvest tasting trails', 'कृषि होमस्टे सरलीकरण र मौसमी बाली स्वाद मार्ग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3290',
    subject: 'Livestock & Dairy Export',
    marks: 10,
    sourceTitle: 'Nepal Veterinary Standards & Livestock Quarantine Protocol',
    sourcePath: GG_PDF,
    en: {
      title: 'Foot-and-Mouth Disease (FMD) Free Zones & Modern Slaughterhouse Gaps',
      question:
        'Nepal possesses surplus buffalo and dairy derivatives like *Chhurpi*, yet remains barred from global beef/buffalo meat and dairy markets due to endemic Foot-and-Mouth Disease (FMD) and unhygienic municipal slaughter slabs. Propose a disease-free export roadmap.',
      introduction:
        'Without SPS (Sanitary and Phytosanitary) compliance and zoned disease eradication, Nepal cannot tap lucrative West Asian and East Asian meat-protein markets.',
      sections: [
        [
          '1. Trade & Public Health Barriers',
          '**Endemic FMD & Open Border**: Unchecked cross-border animal movement prevents Nepal from securing WOAH (World Organisation for Animal Health) FMD-free compartment recognition.',
          '**Primitive Slaughterhouses**: Riverbank open slaughtering spreads tapeworm cysts, contaminates water, and violates halal/hygienic export traceability.',
        ],
        [
          '2. SPS Export & Slaughterhouse Plan',
          'Carve out fenced **FMD-Free Livestock Export Compartments** in specific Tarai/hill corridors enforced by digital ear-tagging, biannual vaccination, and strict border quarantine.',
          'Replace unregulated riverbank slabs with PPP **Modular Cold-Chain Abattoirs** handling hygienic carcass chilling, leather preservation, and bone-meal by-products.',
          'Upgrade *Chhurpi* pet-treat and ghee factories to EU/US FDA microbiological traceability standards.',
        ],
      ],
      conclusion:
        'Digital ear-tagging, FMD-free export compartments, and certified abattoirs unlock billion-dollar regional protein markets for Nepali buffalo farmers.',
    },
    ne: {
      title: 'खोरेत (FMD) मुक्त क्षेत्र र आधुनिक बधशाला: पशुपन्छी निर्यातको मापदण्ड सुधार',
      question:
        'नेपालमा राँगा–भैँसी र छुर्पी जस्ता उत्पादनको सम्भावना हुँदाहुँदै खोरेत रोग (FMD) र अव्यवस्थित बधशालाका कारण अन्तर्राष्ट्रिय मासु तथा दुग्ध निर्यात रोकिएको छ । रोगमुक्त निर्यात कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'सेनिटरी र फाइटोसेनिटरी (SPS) मापदण्ड पूरा नगरी नेपालले खाडी वा पूर्वी एसियाका आकर्षक मासु र दुग्ध बजारमा प्रवेश पाउन सक्दैन ।',
      sections: [
        [
          '१. व्यापार र जनस्वास्थ्यका अवरोध',
          '**खोरेत र खुला सीमा**: अनियन्त्रित सीमापार पशु ओसारपसारले नेपाललाई विश्व पशु स्वास्थ्य संगठनबाट ‘खोरेत–मुक्त क्षेत्र’ को मान्यता मिल्न दिएको छैन ।',
          '**अस्वस्थ बधशाला**: खोला किनारमा खुला बध गर्दा परजीवी फैलने, नदी प्रदूषित हुने र निर्यातयोग्य ट्रेसिबिलिटी नहुने समस्या छ ।',
        ],
        [
          '२. रोगमुक्त क्षेत्र र बधशाला रणनीति',
          'तोकिएका करिडोरमा **डिजिटल इयर–ट्यागिङ, नियमित खोप र कडा क्वारेन्टाइन** सहितका ‘खोरेत–मुक्त निर्यात कम्पार्टमेन्ट’ घोषणा गर्नुपर्छ ।',
          'सार्वजनिक–निजी साझेदारीमा चिस्यानयुक्त आधुनिक **बधशाला (Abattoir)** बनाई छाला र हाडको समेत सदुपयोग गर्नुपर्छ ।',
          'छुर्पी र घिउ कारखानालाई अन्तर्राष्ट्रिय सूक्ष्मजैविक परीक्षण प्रणालीमा आबद्ध गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पशु पहिचान ट्यागिङ, खोरेत–मुक्त क्षेत्र र आधुनिक बधशालाले नेपाली पशुपालनलाई घरेलु उपभोगबाट उच्च मूल्यको निर्यातमा उकाल्छ ।',
    },
    rubric: [
      ['Connects endemic FMD and primitive riverbank slabs to SPS export bans', 'खोरेत रोग र खुला बधशालाले SPS निर्यात रोकेको स्पष्ट पारेको'],
      ['Proposes ear-tagged FMD-free compartments and PPP cold-chain abattoirs', 'इयर–ट्यागिङ, रोगमुक्त क्षेत्र र आधुनिक बधशालाको कार्ययोजना दिएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3291',
    subject: 'Forest Carbon & Finance',
    marks: 5,
    sourceTitle: 'Nepal LEAF Coalition Carbon Deal & Community Forestry',
    sourcePath: CONST_PDF,
    en: {
      title: 'Equitable Distribution of Carbon Revenues to Community Forest User Groups (CFUGs)',
      question:
        'As Nepal enters international sovereign carbon deals (such as LEAF/FCPF), what governance safeguards ensure carbon revenues actually reach local Community Forest User Groups rather than getting stuck in federal treasuries?',
      introduction:
        'Nepal’s forests recovered dramatically thanks to unpaid patrolling and protection by 22,000+ CFUGs—who now demand fair carbon shares.',
      sections: [
        [
          '1. Revenue Bottleneck Risks',
          '**Centralized Treasury Delays**: Routing REDD+ payments through multi-tier federal-to-provincial ministries risks massive administrative overhead and years of disbursement paralysis.',
        ],
        [
          '2. Direct Benefit-Sharing Safeguards',
          'Mandate legally ring-fenced **Benefit-Sharing Plans (BSPs)** transferring at least 75%–80% of net carbon proceeds straight into audited CFUG bank accounts via formula (forest area + pro-poor Dalit/Indigenous weighting).',
          'Publish live public dashboards tracking every rupee from international escrow down to village enterprise and forest-fire grants.',
        ],
      ],
      conclusion:
        'Formula-driven direct transfers to CFUGs preserve grass-roots trust—without which forest carbon sinks themselves would erode.',
    },
    ne: {
      title: 'कार्बन व्यापारको आम्दानी सामुदायिक वन उपभोक्ता समूह (CFUG) सम्म पुर्‍याउने सुशासन',
      question:
        'नेपाल अन्तर्राष्ट्रिय कार्बन व्यापार (LEAF/FCPF) मा प्रवेश गरिरहँदा यसको आम्दानी सङ्घीय ढुकुटीमै नअड्किई वास्तविक संरक्षक सामुदायिक वन समूहसम्म पुग्ने के–कस्ता सुरक्षा प्रबन्ध आवश्यक छन् ?',
      introduction:
        'नेपालको वन हरियाली २२,००० भन्दा बढी सामुदायिक वन उपभोक्ता समूहको श्रम र त्यागले फर्किएको हुँदा कार्बन लाभांशमा तिनको पहिलो हक रहन्छ ।',
      sections: [
        [
          '१. केन्द्रीकृत वितरणका जोखिम',
          '**प्रशासनिक ढिलासुस्ती**: सङ्घ–प्रदेश हुँदै पैसा पठाउँदा प्रशासनिक खर्च बढ्ने र समुदायले वर्षौँसम्म भुक्तानी नपाउने खतरा रहन्छ ।',
        ],
        [
          '२. न्यायपूर्ण लाभ बाँडफाँड उपाय',
          'कानुनी **लाभ बाँडफाँड योजना (BSP)** मार्फत खुद कार्बन रकमको कम्तीमा ७५–८०% हिस्सा वन क्षेत्रफल र विपन्न/जनजाति भारका आधारमा सिधै CFUG खातामा पठाउनुपर्छ ।',
          'अन्तर्राष्ट्रिय कोषदेखि गाउँको वन उद्यम र डढेलो रोकथाम खर्चसम्मको विवरण सार्वजनिक ड्यासबोर्डमा पारदर्शी राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सूत्रमा आधारित प्रत्यक्ष भुक्तानीले सामुदायिक वनको संरक्षण उत्साह कायम राख्दै नेपालको कार्बन विश्वसनीयता जोगाउँछ ।',
    },
    rubric: [
      ['Warns against treasury leakage delaying CFUG incentives', 'सरकारी ढुकुटीमा रकम अड्किँदा संरक्षण उत्साह घट्ने जोखिम औँल्याएको'],
      ['Proposes 75-80% formula transfers directly to audited CFUG accounts', '७५–८०% रकम सूत्रका आधारमा सिधै सामुदायिक वनमा पठाउने सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3292',
    subject: 'Digital Agri-Markets',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework — e-Krishi Marketplace',
    sourcePath: SO_PDF,
    en: {
      title: 'Why Private Agri-Tech E-Commerce Apps Struggle in Nepal & How Municipal Aggregation Helps',
      question:
        'Several promising Nepali agri-tech startups linking farmers directly to urban kitchens burned cash and folded. Analyze the structural unit-economics barriers and suggest a sustainable hybrid model.',
      introduction:
        'Replacing traditional vegetable middlemen sounds effortless on pitch decks until startups confront fragmented hill lots and cash-on-delivery friction.',
      sections: [
        [
          '1. Unit-Economics Failure Drivers',
          '**Micro-Lot Pickup Costs**: Collecting 30 kg of cauliflower across dispersed unpaved farm tracks costs more fuel than the produce margin.',
          '**Zero Grading & Working Capital**: Startups lack cash reserves to settle farmers immediately while hotels pay on 30-day credit.',
        ],
        [
          '2. Cooperative–Tech Hybrid Solution',
          'Partner digital platforms strictly with **Municipal Cooperative Collection Centers** (handling aggregation, washing, and standardized grading) instead of individual farm-gate pickups.',
          'Enable B2B supply contracts with hospitals, hostels, and supermarkets alongside instant QR warehouse settlements.',
        ],
      ],
      conclusion:
        'Letting rural cooperatives aggregate and grade while private platforms optimize urban B2B logistics solves Nepal’s agri-tech unit-economics trap.',
    },
    ne: {
      title: 'नेपालमा कृषि इ–कमर्स (Agri-Tech) एपहरू असफल हुनुका कारण र सहकारी–प्रविधि मोडल',
      question:
        'किसान र उपभोक्ता सिधै जोड्ने थुप्रै नेपाली कृषि–टेक स्टार्टअपहरू घाटा बेहोरेर बन्द भएका छन् । यसको इकोनोमिक्स समस्या विश्लेषण गरी दिगो हाइब्रिड मोडल सुझाउनुहोस् ।',
      introduction:
        'डिजिटल एपबाट बिचौलिया हटाउने विचार आकर्षक देखिए पनि खण्डित उत्पादन संकलन र ग्रेडिङको खर्चले स्टार्टअपहरू थलिएका छन् ।',
      sections: [
        [
          '१. असफलताका व्यावहारिक कारण',
          '**सानो परिमाणको ढुवानी खर्च**: कच्ची बाटोमा ३०–४० किलो तरकारी बटुल्न गाडी पठाउँदा नाफाभन्दा इन्धन खर्च बढी हुन्छ ।',
          '**नगद भुक्तानी र ग्रेडिङ समस्या**: किसानलाई तत्काल नगद दिनुपर्ने तर सहरी होटेलले ३० दिनपछि तिर्ने हुँदा चालु पुँजीको अभाव हुन्छ ।',
        ],
        [
          '२. दिगो सहकारी–प्रविधि मोडल',
          'स्टार्टअपले प्रत्येक खेतमा नपुगी **पालिका र सहकारी संकलन केन्द्र** (जहाँ धुलाइ, ग्रेडिङ र तौल हुन्छ) बाट मात्र थोक खरिद गर्नुपर्छ ।',
          'छिटो क्यूआर भुक्तानी र छात्रावास, अस्पताल तथा सुपरमार्केटसँग दीर्घकालीन B2B आपूर्ति सम्झौतामा केन्द्रित हुनुपर्छ ।',
        ],
      ],
      conclusion:
        'ग्रामीण संकलन सहकारी र सहरी डिजिटल बी–टु–बी लजिस्टिक्सको सहकार्यले कृषि इ–कमर्सलाई नाफामूलक र दिगो बनाउँछ ।',
    },
    rubric: [
      ['Diagnoses high dispersed-pickup cost and cash-cycle mismatch', 'सानो परिमाण संकलन लागत र नगद भुक्तानी अन्तर पहिचान गरेको'],
      ['Recommends cooperative aggregation centers + urban B2B contracts', 'सहकारी संकलन केन्द्र र सहरी B2B आपूर्ति मोडल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3293',
    subject: 'Post-Harvest Bio-Waste',
    marks: 5,
    sourceTitle: 'Circular Agriculture & Crop Residue Management',
    sourcePath: NS_PDF,
    en: {
      title: 'Stopping Tarai Paddy-Straw Burning via Happy-Seeder Drills & Pulp/Pellet Markets',
      question:
        'Winter wheat rushes in Kapilvastu, Rupandehi, and Morang increasingly prompt farmers to burn paddy straw (*Paral*) in open fields, worsening winter smog. Propose viable alternatives to burning.',
      introduction:
        'Combine harvesters leave dense standing stubble that stalls traditional plowing during the narrow 15-day window before wheat sowing.',
      sections: [
        [
          '1. Why Farmers Resort to Burning',
          '**Short Turnaround & Labor Cost**: Clearing tangled harvester stubble manually costs more than rural households can afford inside tight planting windows.',
        ],
        [
          '2. Mechanized & Circular Alternatives',
          'Subsidize **Happy-Seeder & Super-Seeder Tractor Attachments** via Custom Hiring Centers so farmers sow wheat directly through chopped straw mulch without burning.',
          'Create industrial off-take contracts converting baled paddy straw into **Biomass Pellets (for cement/brick kilns), Mushroom Substrates, and Molded Pulp Plates**.',
        ],
      ],
      conclusion:
        'Happy-Seeder mulching and industrial straw-baling markets keep nutrients inside soil while eliminating Tarai stubble smoke.',
    },
    ne: {
      title: 'तराईमा पराल जलाउने प्रवृत्ति रोकथाम: ह्याप्पी–सिडर र औद्योगिक पुनःप्रयोग',
      question:
        'रुपन्देही, कपिलवस्तु र मोरङमा गहुँ छर्ने हतारले खेतमै पराल डढाउँदा हिउँदे वायु प्रदूषण बढिरहेको छ । आगो नलगाई पराल व्यवस्थापन गर्ने व्यावहारिक विकल्पहरू सुझाउनुहोस् ।',
      introduction:
        'कम्बाइन हार्भेस्टरले छोडेको ठुटा सफा नगरी छिटो गहुँ छर्न खोज्दा किसानले सस्तो तर हानिकारक बाटो रोजिरहेका छन् ।',
      sections: [
        [
          '१. पराल जलाउनुको बाध्यता',
          '**कम समय र महँगो श्रम**: धान काटेको १५ दिनभित्र गहुँ छर्नुपर्ने हतार र मजदुर अभावले किसान आगो लगाउन बाध्य छन् ।',
        ],
        [
          '२. प्रविधि र चक्रीय समाधान',
          'भाडा केन्द्रमार्फत **ह्याप्पी–सिडर (Happy-Seeder)** उपलब्ध गराई पराल नहटाई वा मलच बनाएर सिधै गहुँ छर्ने व्यवस्था गर्नुपर्छ ।',
          'बचेको पराल गाँठो पारी च्याउ खेती, सिमेन्ट/इँटाभट्टाको **बायोमास पेलेट इन्धन र पल्प प्लेट** उद्योगमा बिक्री गर्ने बजार जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ह्याप्पी–सिडर यान्त्रिकीकरण र पराल पेलेट उद्योगले माटोको प्राङ्गारिक तत्त्व जोगाउँदै तराईको हिउँदे धुवाँ घटाउँछ ।',
    },
    rubric: [
      ['Links combine-harvester stubble and tight wheat windows to burning', 'कम्बाइनको ठुटा र गहुँ छर्ने छोटो समयको बाध्यता देखाएको'],
      ['Proposes Happy-Seeder no-till drills and biomass pellet/mushroom off-take', 'ह्याप्पी–सिडर प्रविधि र बायोमास पेलेट/च्याउ बजार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3294',
    subject: 'Forest Governance',
    marks: 10,
    sourceTitle: 'Nepal Timber Supply & Scientific Forest Management Transition',
    sourcePath: FED_PDF,
    en: {
      title: 'After Scrapping *Scientific Forest Management*: Breaking Nepal’s Timber Import Paradox',
      question:
        'Despite covering ~45% of its territory in forests, Nepal imports timber and wooden furniture worth billions from Malaysia and Indonesia after halting *Scientific Forest Management* over corruption disputes. Outline a clean, sustainable domestic timber-harvesting regime.',
      introduction:
        'Banning active tree harvesting out of fear of illegal logging leaves mature *Sal* trees rotting in community forests while foreign currency pays for imported wood.',
      sections: [
        [
          '1. Causes of the Timber Import Paradox',
          '**Policy Paralysis**: Following past abuse in shelterwood felling, rigid moratoria and slow provincial timber auctions blocked legal supply of over-mature windfall and thinning timber.',
          '**Cartelized Auctions**: Complex depot permits favor timber cartels over local carpenters and furniture cooperatives.',
        ],
        [
          '2. Clean Sustainable Silviculture Reform',
          'Adopt transparent **Sustainable Silviculture Guidelines** under independent provincial forestry audits—harvesting strictly mature/over-mature trees with mandatory 1:10 native regeneration.',
          'Deploy **QR-Barcoded Log Tracking & Digital Timber e-Auctions** from stump to sawmill to eradicate hidden smuggling and ghost permits.',
          'Establish fast-track seasonal supply quotas for domestic seasoning kilns and wood-craft SMEs.',
        ],
      ],
      conclusion:
        'Digital log-tracking and independently audited silviculture let Nepal protect forest cover while substituting billions in imported tropical timber.',
    },
    ne: {
      title: '‘वैज्ञानिक वन व्यवस्थापन’ खारेजीपछिको नीतिगत शून्यता र काठ आयातको विरोधाभास समाधान',
      question:
        'करिब ४५% भूभाग वनले ढाकेको नेपालले अनियमितताको विवादपछि वैज्ञानिक वन व्यवस्थापन रोक्दा मलेसिया र इन्डोनेसियाबाट अर्बौँको काठ आयात गरिरहेको छ । स्वच्छ र दिगो स्वदेशी काठ आपूर्ति प्रणालीको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'चोरी निकासीको डरले बुढा र ढलापडा रूख समेत काट्न नदिँदा वनभित्रै काठ कुहिने तर सहरमा विदेशी काठ र आल्मुनियम प्रयोग हुने विडम्बना देखिएको छ ।',
      sections: [
        [
          '१. काठ आयात विरोधाभासका कारण',
          '**नीतिगत अन्योल**: विगतको कटान विवादपछि नयाँ दिगो वन संवर्द्धन मापदण्ड समयमै नबन्दा वैध काठ आपूर्ति ठप्प जस्तै छ ।',
          '**अपारदर्शी लिलामी**: झन्झटिलो छुटपुर्जी र सिन्डिकेटका कारण स्वदेशी फर्निचर व्यवसायीले सहजै काठ पाउँदैनन् ।',
        ],
        [
          '२. स्वच्छ दिगो वन संवर्द्धन खाका',
          'स्वतन्त्र प्रादेशिक वन परीक्षणको निगरानीमा **१:१० वृक्षारोपण र पुनरुत्पादन ग्यारेन्टीसहितको दिगो संवर्द्धन प्रणाली** लागू गरी परिपक्व र ढलापडा काठ मात्र निकाल्नुपर्छ ।',
          'रूख काटेदेखि चिरान मिलसम्म **क्यूआर बारकोड ट्र्याकिङ र अनलाइन ई–लिलामी** लागू गरी नक्कली टाँचा र तस्करी अन्त्य गर्नुपर्छ ।',
          'स्वदेशी काठ सिजनिङ प्लान्ट र फर्निचर उद्यमलाई प्राथमिकता कोटा दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल काठ ट्र्याकिङ र पारदर्शी दिगो संवर्द्धन नीतिले वन जोगाउँदै स्वदेशी काठमार्फत अर्बौँको व्यापार घाटा घटाउँछ ।',
    },
    rubric: [
      ['Explains moratorium timber rot alongside billions in Malaysian wood imports', 'बुढा रूख कुहिने तर विदेशी काठ आयात हुने विरोधाभास स्पष्ट पारेको'],
      ['Proposes audited sustainable silviculture, QR log tracking, and e-auctions', 'लेखापरीक्षित वन संवर्द्धन, क्यूआर ट्र्याकिङ र ई–लिलामी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3295',
    subject: 'Rural Youth & Agri-Enterprise',
    marks: 10,
    sourceTitle: 'Sixteenth Plan Youth Agri-Entrepreneurship & Incubators',
    sourcePath: SO_PDF,
    en: {
      title: 'Turning Returnee Migrants into Commercial Agri-Entrepreneurs: Beyond One-Off Grants',
      question:
        'Many youths returning from Israel, Korea, or Gulf farms launch vegetable or livestock farms in Nepal only to shut down within two years due to market volatility and grant capture. Design an integrated agro-incubator policy.',
      introduction:
        'Handing out random subsidized checks without technical backup, market off-take, or working capital turns hopeful returnees back toward foreign airports.',
      sections: [
        [
          '1. Why Returnee Ventures Fail Early',
          '**Grant Capture vs Real Mentorship**: Paper cooperatives capture provincial grants while genuine returnee growers struggle with sudden feed hikes, disease outbreaks, and middleman credit defaults.',
          '**Missing Aggregation Scale**: Solo 5-ropani greenhouses lack bargaining power with Kathmandu supermarkets.',
        ],
        [
          '2. Integrated Agro-Incubation Architecture',
          'Replace upfront cash grants with **Results-Based Interest Subventions, Credit Guarantees & First-Loss Insurance** tied to verified commercial sales.',
          'Establish provincial **Agri-Business Incubators** providing land-lease matching (from fallow absentee fields), drip-tech troubleshooting, and guaranteed B2B off-take with institutional kitchens and exporters.',
          'Recognize overseas agricultural skills (Korea EPS/Israel *Learn & Earn*) formally as master-trainer assets inside municipal Krishi centers.',
        ],
      ],
      conclusion:
        'Linking fallow land leasing, guaranteed B2B off-take, and outcome-linked credit keeps skilled returnee farmers thriving in Nepal.',
    },
    ne: {
      title: 'विदेशबाट फर्किएका युवालाई व्यावसायिक कृषि उद्यमी बनाउने नीति: एकमुष्ट अनुदानबाट इन्क्युबेसनतर्फ',
      question:
        'इजरायल, कोरिया वा खाडीबाट फर्किएका धेरै युवाले नेपालमा आधुनिक खेती र पशुपालन सुरु गरे पनि दुई वर्षमै घाटा खाई पुनः विदेशिने गरेका छन् । दिगो कृषि इन्क्युबेसन नीति तयार पार्नुहोस् ।',
      introduction:
        'बजार ग्यारेन्टी, प्राविधिक सहायता र कार्यशील पुँजीबिना बाँडिने पटके अनुदानले फर्किएका युवाको उद्यम जोगाउन सकेको छैन ।',
      sections: [
        [
          '१. सुरुवाती असफलताका कारण',
          '**कागजी अनुदान र बजार अस्थिरता**: झोले समूहले अनुदान पाउने तर वास्तविक युवाले दाना महँगी, रोग र उधारो नउठ्ने समस्याले व्यवसाय बन्द गर्नुपर्ने अवस्था छ ।',
          '**स्केलको अभाव**: सानो क्षेत्रफलको उत्पादनले ठूला सहरिया खरिदकर्तासँग मोलमोलाइ गर्न सक्दैन ।',
        ],
        [
          '२. एकीकृत कृषि इन्क्युबेसन प्रणाली',
          'अगाडि नगद अनुदान दिनुको सट्टा **बिक्री प्रमाणित भएपछि ब्याज अनुदान, कर्जा सुरक्षण र जोखिम बीमा** उपलब्ध गराउनुपर्छ ।',
          'प्रदेशस्तरीय **कृषि–बिजनेस इन्क्युबेटर** मार्फत बाँझो जग्गा लिज मिलान, प्रविधि सल्लाह र होटेल/निर्यातकर्तासँग पक्का खरिद सम्झौता (Off-take) जोडिदिनुपर्छ ।',
          'कोरिया वा इजरायलबाट सिकेको सीपलाई पालिकास्तरमा ‘मास्टर ट्रेनर’ का रूपमा उपयोग गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बाँझो जग्गा उपलब्धता, बजार सम्झौता र नतिजामुखी कर्जा नीतिले फर्किएका दक्ष युवालाई स्वदेशमै सफल कृषि उद्यमी बनाउँछ ।',
    },
    rubric: [
      ['Critiques grant capture, disease risk, and missing B2B off-take', 'कागजी अनुदान, रोग/लागत जोखिम र बजार सम्झौताको अभाव औँल्याएको'],
      ['Proposes sales-linked credit guarantees, fallow-land leases, and incubators', 'बिक्री–आधारित कर्जा सहुलियत, बाँझो जग्गा लिज र इन्क्युबेटर सुझाएको'],
    ],
  }),
];
