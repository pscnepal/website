import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';

export const PAPER_3_BATCH_K_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3296',
    subject: 'Energy Economics',
    marks: 10,
    sourceTitle: 'Electricity Regulatory Commission (ERC) Tariff Reforms',
    sourcePath: FIN_PDF,
    en: {
      title: 'Time-of-Day (ToD) Industrial Tariffs & Wet-Season Surplus Pricing Reform',
      question:
        'Nepal spills hundreds of megawatts of clean hydro during monsoon nights while factories suffer winter voltage dips and high peak charges. How can dynamic Time-of-Day (ToD) and seasonal industrial tariffs balance load and spur manufacturing?',
      introduction:
        'Flat electricity pricing wastes monsoon off-peak generation while subsidizing evening peak consumption that strains import contracts.',
      sections: [
        [
          '1. Flaws of Static Electricity Tariffs',
          '**Monsoon Spill vs Winter Deficit**: Run-of-river hydropower generates surplus electricity from June to October that goes unconsumed at night without discounted off-peak rates.',
          '**Rigid Demand Charges**: Fixed monthly kVA penalties punish seasonal agro-mills and cold storages even when running part-load.',
        ],
        [
          '2. Dynamic ToD & Industrial Tariff Design',
          'Introduce deep **Monsoon Off-Peak Night Rebates (40–50% off)** for energy-intensive induction furnaces, cement clinker grinding, cold stores, and EV fleet charging.',
          'Shift commercial cooling and irrigation pumping away from 6 PM–10 PM household peaks using automated **Smart ToD Meters** with real-time tariff signals.',
          'Guarantee long-term predictable **Industrial Green Power PPAs** for export-oriented SEZ factories.',
        ],
      ],
      conclusion:
        'Smart seasonal and Time-of-Day tariffs monetize otherwise spilled monsoon hydro while cutting unit manufacturing costs.',
    },
    ne: {
      title: 'विद्युत् समय–आधारित महसुल (ToD Tariff) र बर्खाको अतिरिक्त ऊर्जा औद्योगिक उपयोग',
      question:
        'बर्खामा रातिको समयमा सयौँ मेगावाट जलविद्युत् खेर गइरहँदा उद्योगहरूले हिउँदमा भोल्टेज र महँगो पिक शुल्क भोगिरहेका छन् । गतिशील समय–आधारित महसुल (ToD) ले औद्योगिक प्रतिस्पर्धात्मकता कसरी बढाउँछ ?',
      introduction:
        'एउटै स्थिर विद्युत् महसुल दरले बर्खाको सस्तो रात्रि ऊर्जालाई उपयोग गर्न र साँझको पिक लोड व्यवस्थापन गर्न सकेको छैन ।',
      sections: [
        [
          '१. स्थिर महसुल प्रणालीका कमजोरी',
          '**बर्खाको ऊर्जा खेर**: असारदेखि कात्तिकसम्म राति खेर जाने बिजुलीमा विशेष छुट नहुँदा उद्योगहरूले अतिरिक्त सिफ्ट चलाउन उत्साहित हुँदैनन् ।',
          '**स्थिर डिमान्ड शुल्क**: मौसमी कृषि मिल र कोल्डस्टोरले कम चल्दा पनि भारी स्थिर शुल्क तिर्नुपर्दा उत्पादन लागत बढेको छ ।',
        ],
        [
          '२. गतिशील ToD र औद्योगिक महसुल सुधार',
          'फलाम गलाउने भट्टी, सिमेन्ट ग्राइन्डिङ, कोल्डस्टोर र ईभी चार्जिङका लागि **बर्खे रात्रि शुल्कमा ४०–५०% सहुलियत** घोषणा गर्नुपर्छ ।',
          'स्मार्ट मिटरमार्फत साँझ ६–१० बजेको उच्च भार समयमा सिँचाइ र वाणिज्य चिस्यानलाई अफ–पिकमा सार्ने प्रोत्साहन दिनुपर्छ ।',
          'विशेष आर्थिक क्षेत्र (SEZ) का निर्यात उद्योगलाई दीर्घकालीन हरित ऊर्जा सम्झौता उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मौसमी र समय–आधारित लचिलो महसुल नीतिले खेर जाने बर्खे बिजुलीलाई स्वदेशी औद्योगिक मूल्यमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Links flat tariffs to wasted monsoon night spill and rigid demand charges', 'स्थिर महसुलले बर्खाको रात्रि विद्युत् खेर गएको र डिमान्ड शुल्क बोझ औँल्याएको'],
      ['Proposes 40-50% monsoon off-peak rebates and smart ToD load shifting', 'बर्खे रात्रि छुट र स्मार्ट मिटरबाट पिक लोड सार्ने प्रस्ताव गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3297',
    subject: 'Power Grid Reliability',
    marks: 5,
    sourceTitle: 'NEA Distribution Master Plan & Voltage Quality',
    sourcePath: SO_PDF,
    en: {
      title: 'Solving Rural Voltage Fluctuations, Distribution Transformer Burnouts & Tripping',
      question:
        'Although Nepal claims near-universal grid access, rural agro-industries face chronic low voltage, frequent tripping, and transformer burnouts. Diagnose the technical causes and modernization priorities.',
      introduction:
        'Connectivity on paper means little when single-phase 140V brownouts burn out flour mills, chillers, and irrigation motors.',
      sections: [
        [
          '1. Causes of Poor Distribution Quality',
          '**Over-Extended 11kV Feeders**: Long radial wooden-pole feeders without voltage regulators suffer massive line drops and phase imbalances.',
          '**Overloaded Transformers**: Unmonitored household induction-stove and AC growth burns out legacy 25–100 kVA pole transformers every summer.',
        ],
        [
          '2. Grid Modernization Priorities',
          'Upgrade bare overhead wires to **Aerial Bundled Conductors (ABC)**, install automatic capacitor banks and ring-main feeds, and deploy smart transformer thermal sensors.',
          'Expand **132/33 kV Substation Density** along Tarai agricultural belts so cold storages receive dedicated three-phase industrial feeders.',
        ],
      ],
      conclusion:
        'Shifting NEA spending from mere pole extensions to ABC cabling, smart substations, and feeder looping delivers true industrial power reliability.',
    },
    ne: {
      title: 'ग्रामीण भोल्टेज उतारचढाव, ट्रान्सफर्मर पड्किने र ट्रिपिङ समस्याको समाधान',
      question:
        'नेपालमा विद्युत् पहुँच करिब पूर्ण भए पनि ग्रामीण उद्योग र किसानले न्यून भोल्टेज, बारम्बार बत्ती जाने र ट्रान्सफर्मर जल्ने समस्या भोगिरहेका छन् । प्राविधिक कारण र सुधार प्राथमिकता लेख्नुहोस् ।',
      introduction:
        'तार तान्नु मात्र विद्युतीकरण होइन; अस्थिर भोल्टेजले ग्रामीण मिल, दुग्ध चिस्यान केन्द्र र सिँचाइ मोटरहरू चल्न नसक्ने अवस्था छ ।',
      sections: [
        [
          '१. गुणस्तरहीन वितरणका प्राविधिक कारण',
          '**लामो ११ केभी फिडर**: एकतर्फी लामो फिडर र भोल्टेज रेगुलेटर अभावले अन्तिम बिन्दुमा भोल्टेज १४० भोल्टसम्म झर्छ ।',
          '**अतिभारित ट्रान्सफर्मर**: इन्डक्सन चुल्हो र एसीको लोड बढेअनुसार क्षमता नथप्दा गर्मीमा पुराना ट्रान्सफर्मर जल्ने गर्छन् ।',
        ],
        [
          '२. वितरण प्रणाली सुदृढीकरण',
          'नाङ्गो तारको सट्टा **कभरयुक्त एबीसी केबल (ABC)**, स्वचालित क्यापासिटर बैंक र ट्रान्सफर्मरमा स्मार्ट लोड सेन्सर जडान गर्नुपर्छ ।',
          'तराई र पहाडी कृषि पकेटमा १३२/३३ केभी सब–स्टेसन थपी उद्योगका लागि छुट्टै डेडिकेटेड थ्रि–फेज फिडर दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'खम्बा गाड्ने मात्र होइन, एबीसी केबल, रिङ–मेन फिडर र पर्याप्त सब–स्टेसन निर्माणले मात्र भरपर्दो औद्योगिक विद्युत् गुणस्तर सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Identifies over-extended radial 11kV lines and overloaded pole transformers', 'लामो फिडर र अतिभारित ट्रान्सफर्मरको प्राविधिक कारण देखाएको'],
      ['Recommends ABC cables, capacitor banks, smart sensors, and 33kV feeders', 'एबीसी केबल, क्यापासिटर बैंक र डेडिकेटेड फिडर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3298',
    subject: 'Clean Industrialization',
    marks: 10,
    sourceTitle: 'Green Industrial Policy & Hydro-Powered Metallurgy',
    sourcePath: FIN_PDF,
    en: {
      title: 'Hydro-Powered Green Steel & Aluminum Extrusion: Leveraging Monsoon Power for Export',
      question:
        'Rather than exporting raw kilowatt-hours cheaply during monsoon months, how can Nepal attract Energy-Intensive Green Metallurgy (Electric Arc Furnace steel & recycled aluminum) targeting India’s CBAM-affected export market?',
      introduction:
        'As carbon border tariffs like the EU’s CBAM penalize coal-smelted metals, zero-carbon Nepali hydro gives domestic smelters a rare structural moat.',
      sections: [
        [
          '1. Strategic Rationale for Value-Added Power',
          '**Power Embedded in Goods**: Converting 1 kWh into steel billets, aluminum profiles, or ferrosilicon multiplies GDP, jobs, and tax revenue compared to exporting raw electricity.',
          '**CBAM Advantage**: Nearby coal-grid smelters face rising carbon taxes in Western markets, whereas Nepal’s 100% hydro smelters qualify as certified Green Metals.',
        ],
        [
          '2. Policy & Infrastructure Enablers',
          'Create **High-Voltage Direct-Fed Green Metallurgy Parks** adjacent to 400kV substations in Nawalparasi, Makwanpur, and Sunsari offering discounted wet-season power bundles.',
          'Streamline scrap-metal and alumina import-re-export customs under bonded warehouse rules while enforcing strict baghouse dust-filter environmental standards.',
          'Issue sovereign **Green Metal Origin Certificates** verifiable by European and Asian buyers.',
        ],
      ],
      conclusion:
        'Channeling hydro into certified Green Electric-Arc Steel and Aluminum turns seasonal surplus electrons into high-value industrial exports.',
    },
    ne: {
      title: 'जलविद्युत्–आधारित हरित स्टिल र आल्मुनियम उद्योग: कच्चा बिजुलीको सट्टा हरित धातु निर्यात',
      question:
        'बर्खाको सस्तो बिजुली सिधै निर्यात गर्नुको सट्टा विद्युतीय आर्क भट्टी (EAF) मार्फत हरित स्टिल र आल्मुनियम प्रशोधन उद्योग नेपालमा कसरी आकर्षित गर्न सकिन्छ ?',
      introduction:
        'युरोपेली कार्बन सीमा कर (CBAM) ले कोइलाबाट बनेका धातुलाई महँगो बनाउँदै गर्दा नेपालको शतप्रतिशत जलविद्युत्ले दुर्लभ प्रतिस्पर्धात्मक लाभ दिन्छ ।',
      sections: [
        [
          '१. ऊर्जाबाट औद्योगिक मूल्य अभिवृद्धिको तर्क',
          '**वस्तुमा ऊर्जा रूपान्तरण**: कच्चा युनिट बेच्नुभन्दा त्यही बिजुलीबाट स्टिल बिलेट वा आल्मुनियम पाता बनाउँदा रोजगारी र राजस्व कैयौँ गुणा बढ्छ ।',
          '**CBAM लाभ**: कोइलाबाट चल्ने छिमेकी कारखानाभन्दा नेपाली हरित धातु युरोप–अमेरिकामा करमुक्त र आकर्षक हुन्छन् ।',
        ],
        [
          '२. नीतिगत र पूर्वाधार प्रबन्ध',
          'नवलपरासी, मकवानपुर र सुनसरीका ४०० केभी सब–स्टेसन नजिक **उच्च–भोल्टेज हरित धातु पार्क** बनाई सस्तो बर्खे बिजुली प्याकेज दिनुपर्छ ।',
          'बन्डेड वेयरहाउस प्रणालीअन्तर्गत स्क्र्याप धातु र आल्मुना आयात–निर्यात सहज बनाउँदै कडा प्रदूषण नियन्त्रण फिल्टर र हरित उत्पत्ति प्रमाणपत्र दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सस्तो जलविद्युत्लाई प्रमाणित हरित स्टिल र आल्मुनियम उत्पादनमा जोड्दा नेपालले व्यापार घाटा कम गर्ने नयाँ औद्योगिक आधार पाउँछ ।',
    },
    rubric: [
      ['Explains carbon border tariff (CBAM) moat of 100% hydro metallurgy', 'कार्बन सीमा करको सन्दर्भमा शतप्रतिशत जलविद्युत्को लाभ देखाएको'],
      ['Proposes 400kV metallurgy parks, bonded scrap rules, and green origin certs', '४०० केभी पार्क, बन्डेड सुविधा र हरित प्रमाणपत्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3299',
    subject: 'Cross-Border Energy Trade',
    marks: 5,
    sourceTitle: 'Nepal–India–Bangladesh Trilateral Power Trade',
    sourcePath: FED_PDF,
    en: {
      title: 'Cross-Border Energy Banking (Summer Export → Winter Import Swaps) with India & Bangladesh',
      question:
        'Nepal exports summer hydro at modest prices while buying expensive peak winter power from India. Explain how formal Energy Banking contracts and trilateral wheeling reduce cash drain.',
      introduction:
        'Hydrology mismatches between Nepal’s snowmelt-monsoon surplus and India’s April–June cooling peak create natural seasonal complementarity.',
      sections: [
        [
          '1. Asymmetry of Spot Trading',
          '**Price Mismatch**: Selling wet-season surplus on the Indian Energy Exchange (IEX) spot market earns lower tariffs than buying dry-season evening blocks back months later.',
        ],
        [
          '2. Energy Banking & Trilateral Swaps',
          'Institutionalize **Bilateral Energy Banking**—supplying India’s summer agricultural/cooling peak in exchange for equivalent winter kilowatt-hours returned without net cash outflow.',
          'Scale dedicated **400kV Cross-Border Lines** (New Butwal–Gorakhpur, Inaruwa–Purnea) and standardized Indian grid wheeling fees for direct sales to Bangladesh.',
        ],
      ],
      conclusion:
        'Seasonal Energy Banking turns seasonal river hydrology into balanced year-round electricity trade without draining foreign reserves.',
    },
    ne: {
      title: 'अन्तरदेशीय ऊर्जा बैंकिङ (Energy Banking): बर्खामा निर्यात र हिउँदमा सट्टापट्टा आयात',
      question:
        'नेपालले बर्खामा सस्तोमा बिजुली बेच्ने तर हिउँदमा महँगोमा किन्ने बाध्यता छ । भारत र बङ्गलादेशसँग औपचारिक ‘ऊर्जा बैंकिङ’ र त्रिदेशीय प्रसारणले यो घाटा कसरी घटाउँछ ?',
      introduction:
        'बर्खामा नेपालमा अत्यधिक विद्युत् र भारतमा उच्च गर्मीको माग हुने तर हिउँदमा ठीक उल्टो हुने प्राकृतिक चक्रले ऊर्जा साटासाटलाई लाभदायक बनाउँछ ।',
      sections: [
        [
          '१. स्पट बजारको असन्तुलन',
          '**मूल्य खाडल**: बर्खामा IEX स्पट बजारमा सस्तो दरमा बेचेर हिउँदमा महँगो पिक पावर किन्दा विदेशी मुद्राको खुद भार पर्छ ।',
        ],
        [
          '२. ऊर्जा बैंकिङ र त्रिदेशीय व्यापार',
          '**ऊर्जा बैंकिङ सम्झौता** अन्तर्गत बर्खामा भारतलाई पठाएको अतिरिक्त युनिट बराबर हिउँदमा नगद भुक्तानीबिनै बिजुली फिर्ता लिने व्यवस्था विस्तार गर्नुपर्छ ।',
          'नयाँ बुटवल–गोरखपुर ४०० केभी लाइन निर्माण र बङ्गलादेशसँग स्थिर ह्विलिङ शुल्कमा त्रिदेशीय दीर्घकालीन व्यापार बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मौसमी ऊर्जा बैंकिङले बाह्रै महिनाको विद्युत् सन्तुलन कायम गर्दै नेपालको विदेशी मुद्रा सञ्चिति जोगाउँछ ।',
    },
    rubric: [
      ['Highlights wet-sale vs dry-buy spot price asymmetry', 'बर्खे सस्तो बिक्री र हिउँदे महँगो खरिदको मूल्य असमानता देखाएको'],
      ['Explains physical kWh seasonal swaps and 400kV trilateral wheeling', 'युनिट साटासाट बैंकिङ र ४०० केभी त्रिदेशीय प्रसारण उल्लेख गरेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3300',
    subject: 'Decentralized Energy',
    marks: 5,
    sourceTitle: 'AEPC Rural Micro-Hydro & Grid Synchronization Policy',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Rescuing Stranded Rural Micro-Hydro Plants via Grid Synchronization & Net Wheeling',
      question:
        'As the national NEA grid reaches hill villages, hundreds of community-built micro-hydro plants fall abandoned into rust. How can grid synchronization turn stranded mini-grids into resilient rural assets?',
      introduction:
        'Over 30 MW of community micro-hydro infrastructure built with local sweat faces abandonment the moment NEA poles reach the village.',
      sections: [
        [
          '1. Why Micro-Hydros Shut Down',
          '**Unfair Competition & No PPA**: Once grid wires arrive, households disconnect from costlier cooperative mini-grids while NEA refuses to buy local micro-hydro power back.',
        ],
        [
          '2. Synchronization & Local Resilience',
          'Standardize low-cost **Grid-Tie Inverters & Protection Relays** so viable 20–100 kW micro-hydros feed surplus electricity straight into NEA 11kV feeders under simplified feed-in tariffs.',
          'Allow synchronized mini-grids to island automatically during monsoon transmission outages, keeping rural health posts and cold rooms lit.',
        ],
      ],
      conclusion:
        'Grid-synchronizing village micro-hydros saves public sunk capital and provides crucial islanding backup during mountain storms.',
    },
    ne: {
      title: 'राष्ट्रिय ग्रिड पुगेपछि अलपत्र ग्रामीण लघु जलविद्युत् (Micro-Hydro) जोड्ने नीति',
      question:
        'पहाडी गाउँमा राष्ट्रिय प्रसारण लाइन पुगेपछि स्थानीय समुदायले बनाएको सयौँ लघु जलविद्युत् आयोजना बन्द भई खिया लाग्न थालेका छन् । ग्रिड सिङ्क्रोनाइजेसनबाट तिनलाई कसरी जोगाउने ?',
      introduction:
        'स्थानीय श्रम र अनुदानमा बनेका ३० मेगावाटभन्दा बढीका सामुदायिक लघु जलविद्युत् आयोजना राष्ट्रिय लाइन आएलगत्तै बेवारिसे बनिरहेका छन् ।',
      sections: [
        [
          '१. आयोजना बन्द हुनुका कारण',
          '**विद्युत् खरिद सम्झौता (PPA) अभाव**: राष्ट्रिय ग्रिडको बिजुली सस्तो र भरपर्दो हुँदा उपभोक्ता उता सर्छन् तर प्राधिकरणले लघु जलविद्युत्को बिजुली नकिन्दा आयोजना डुब्छन् ।',
        ],
        [
          '२. ग्रिड सिङ्क्रोनाइजेसन र ह्विलिङ उपाय',
          'सस्तो **ग्रिड–टाइ सिङ्क्रोनाइजेसन प्रविधि** जडान गरी २०–१०० किलोवाटका सफल लघु जलविद्युत्लाई सिधै ११ केभी लाइनमा नेट–मिटरिङमार्फत जोड्नुपर्छ ।',
          'पहिरोले केन्द्रीय लाइन टुट्दा ती आयोजनालाई ‘आइल्यान्ड मोड’ मा चलाएर ग्रामीण स्वास्थ्य चौकी र मिलमा निरन्तर बत्ती दिन सकिन्छ ।',
        ],
      ],
      conclusion:
        'लघु जलविद्युत्लाई केन्द्रीय ग्रिडमा सिङ्क्रोनाइज गर्दा पुराना सामुदायिक लगानी जोगिनुका साथै विपद्कालीन वैकल्पिक ऊर्जा सुरक्षित हुन्छ ।',
    },
    rubric: [
      ['Identifies abandonment of community micro-hydros upon NEA arrival', 'राष्ट्रिय लाइन आएपछि लघु जलविद्युत् बन्द हुने समस्या औँल्याएको'],
      ['Proposes grid-tie synchronization, simplified feed-in PPA, and islanding backup', 'ग्रिड–टाइ सिङ्क्रोनाइजेसन, सरल पीपीए र विपद्कालीन आइल्यान्डिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3301',
    subject: 'Bio-Energy & Waste',
    marks: 5,
    sourceTitle: 'AEPC Waste-to-Energy & Bio-CNG Framework',
    sourcePath: NS_PDF,
    en: {
      title: 'Compressed Bio-CNG From Urban Organic & Dairy Waste: Substituting Imported LPG',
      question:
        'Nepal spends tens of billions importing LPG cylinders while urban organic waste rots in landfills and commercial cattle farms pollute rivers. Assess Compressed Biomethane (Bio-CNG) viability.',
      introduction:
        'Upgrading biogas into high-pressure compressed methane matches fossil LPG and diesel performance using domestic organic waste.',
      sections: [
        [
          '1. Feedstock & Import Opportunity',
          '**Abundant Concentrated Waste**: Poultry litter in Chitwan, dairy estates in Kavre/Rupandehi, sugar-mill pressmud, and segregated municipal wet kitchen waste offer steady anaerobic feedstock.',
        ],
        [
          '2. Commercial Scaling Hurdles & Policy',
          'Enforce **Strict Source Segregation** in metropolitan cities, guarantee public bus-fleet Bio-CNG off-take contracts, and bundle tipping fees per ton of organic waste diverted from landfills.',
          'Provide fast-track **PESO/NBSM Cylinder Safety Certification** and digestate bio-fertilizer commercialization.',
        ],
      ],
      conclusion:
        'Commercial Bio-CNG hubs cut LPG import bills, clean up rivers around livestock clusters, and produce rich organic manure simultaneously.',
    },
    ne: {
      title: 'सहरी जैविक र डेरी फोहोरबाट कम्प्रेस्ड बायो–सीएनजी (Bio-CNG): एलपीजी प्रतिस्थापन',
      question:
        'नेपालले अर्बौँको एलपी ग्यास आयात गरिरहँदा सहरको जैविक फोहोर र व्यावसायिक गाई–कुखुरा फार्मको मल नदीमा बगिरहेको छ । बायो–सीएनजी उत्पादनको सम्भावना मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'जैविक फोहोर र गोबरबाट बन्ने बायोग्यासलाई शुद्धीकरण र कम्प्रेस गरी सवारीसाधन तथा भान्सामा एलपीजीको सट्टा प्रयोग गर्न सकिन्छ ।',
      sections: [
        [
          '१. कच्चा पदार्थ र आयात प्रतिस्थापन आधार',
          '**केन्द्रित जैविक स्रोत**: चितवनका कुखुरा फार्म, काभ्रे–रुपन्देहीका डेरी, चिनी मिलको प्रेसमड र सहरको कुहिने फोहोर पर्याप्त कच्चा पदार्थ हुन् ।',
        ],
        [
          '२. व्यावसायिक विस्तारका उपाय',
          'महानगरमा **स्रोतबाटै कुहिने र नकुहिने फोहोर वर्गीकरण** अनिवार्य गरी बायो–सीएनजी प्लान्टलाई फोहोर व्यवस्थापन शुल्क (Tipping Fee) दिनुपर्छ ।',
          'सार्वजनिक बस र उद्योगमा बायो–सीएनजी खपत ग्यारेन्टी तथा गुणस्तरीय सिलिन्डर प्रमाणीकरण र प्राङ्गारिक मल बिक्री जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बायो–सीएनजी उद्योगले फोहोर समस्या र नदी प्रदूषण हटाउँदै भान्सा र यातायातमा आयातित ग्यासको निर्भरता घटाउँछ ।',
    },
    rubric: [
      ['Links poultry/dairy/wet municipal waste to LPG substitution', 'फोहोर र पशु मललाई एलपीजी प्रतिस्थापनसँग जोडेको'],
      ['Proposes source segregation, tipping fees, and fleet CNG off-take', 'फोहोर वर्गीकरण, टिपिङ शुल्क र यातायात खपत ग्यारेन्टी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3302',
    subject: 'Clean Urban Mobility',
    marks: 5,
    sourceTitle: 'Green Urban Transport & Two-Wheeler Electrification',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Electric Two-Wheelers & *Safa Tempo* / E-Rickshaw Battery-Swapping Ecosystems',
      question:
        'Much policy attention focuses on luxury electric SUVs, yet two-wheelers and three-wheelers account for over 75% of urban petrol consumption and air pollution. Design a battery-swapping policy for small EVs.',
      introduction:
        'Delivery riders and e-rickshaw drivers cannot wait 4 hours to recharge batteries mid-shift, nor afford upfront lithium pack replacement costs.',
      sections: [
        [
          '1. Why Two-Wheeler EVs Lag Behind Cars',
          '**Upfront Cost & Charging Downtime**: Commercial riders need 3-minute energy refills and worry about premature battery degradation on rough urban roads.',
        ],
        [
          '2. Battery-as-a-Service (BaaS) Ecosystem',
          'Separate vehicle purchase from the battery via **Standardized Swappable Battery Cabinets** hosted at petrol pumps, supermarkets, and *Palika* parking bays.',
          'Grant **Battery-Swapping Operators** concessional off-peak electricity tariffs and convert polluting 2-stroke/old *Tempos* with scrappage rebates.',
        ],
      ],
      conclusion:
        'Open-standard battery swapping cuts rider upfront costs by 35% and electrifies Nepal’s highest-mileage urban two- and three-wheeler fleets.',
    },
    ne: {
      title: 'विद्युतीय दुईपाङ्ग्रे र तीनपाङ्ग्रे (इ–रिक्सा/टेम्पो) का लागि ब्याट्री–स्वापिङ इकोसिस्टम',
      question:
        'विद्युतीय कारमा नीति केन्द्रित हुँदा सहरी पेट्रोल र प्रदूषणको ७५% भन्दा बढी हिस्सा ओगट्ने मोटरसाइकल तथा तीनपाङ्ग्रे अझै विद्युतीकरण हुन सकेका छैनन् । ब्याट्री–स्वापिङ नीति तयार पार्नुहोस् ।',
      introduction:
        'डेलिभरी राइडर र अटो–रिक्सा चालकले बीचैमा ४ घण्टा चार्ज कुर्न र महँगो लिथियम ब्याट्री एकमुष्ट किन्न नसक्ने हुँदा स्वापिङ प्रविधि आवश्यक छ ।',
      sections: [
        [
          '१. दुईपाङ्ग्रे विद्युतीकरणका अवरोध',
          '**सुरुवाती मूल्य र चार्ज समय**: व्यावसायिक चालकलाई ३ मिनेटमै चार्ज फेरिने सुविधा चाहिन्छ र ब्याट्री बिग्रने डरले लगानी गर्न हिचकिचाउँछन् ।',
        ],
        [
          '२. ब्याट्री–एज–अ–सर्भिस (BaaS) रणनीति',
          'पेट्रोल पम्प, डिपार्टमेन्ट स्टोर र नगर पार्किङमा **मानकीकृत ब्याट्री स्वापिङ क्याबिनेट** राखी सवारी र ब्याट्रीको स्वामित्व अलग गर्नुपर्छ ।',
          'स्वापिङ अपरेटरलाई सस्तो रात्रि विद्युत् दर र पुराना प्रदूषणकारी सवारी विस्थापन सहुलियत दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मानकीकृत ब्याट्री स्वापिङले सवारीको मूल्य ३५% घटाई सहरी पेट्रोल आयात र धुवाँमा तीव्र कटौती गर्छ ।',
    },
    rubric: [
      ['Notes two- and three-wheelers drive bulk urban fuel burn and downtime pain', 'दुई/तीनपाङ्ग्रेको इन्धन भार र चार्ज समयको अवरोध औँल्याएको'],
      ['Recommends standardized BaaS swapping cabinets and scrappage rebates', 'मानकीकृत स्वापिङ क्याबिनेट र स्क्र्यापेज सहुलियत सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3303',
    subject: 'Industrial Zones',
    marks: 10,
    sourceTitle: 'Special Economic Zone Act 2073 & Industrial Bottlenecks',
    sourcePath: FIN_PDF,
    en: {
      title: 'Why Bhairahawa & Simara SEZs Sit Half-Empty: Fixing Nepal’s Export Zone Design',
      question:
        'Billions spent building the Bhairahawa and Simara Special Economic Zones (SEZs) yielded stubbornly low factory occupancy. Diagnose the legal, cost, and logistical flaws and outline a turnaround plan.',
      introduction:
        'Concrete boundary walls and paved plots fail to attract factories when lease rents, export-quota rules, and substation delays penalize investors inside the gate.',
      sections: [
        [
          '1. Root Causes of SEZ Stagnation',
          '**Unrealistic Export Thresholds**: Initially mandating 75%–60% immediate exports from Day 1 deterred medium firms needing domestic cash-flow cushions while scaling export buyers.',
          '**Rent & Substation Gaps**: High per-square-meter lease rates compared to surrounding highway plots, combined with years-long delays in 33kV feeder power and customs one-stop desks.',
        ],
        [
          '2. Turnaround & Plug-and-Play Reforms',
          'Drop mandatory export quotas during Years 1–3 to **30%–40% Graduated Thresholds**, halve land lease rents in favor of **Revenue/Export-Linked Ground Rents**, and offer ready-built multi-tenant factory shells.',
          'Operationalize genuine **One-Stop Customs, Visa & Labor Approvals** inside the SEZ gate plus subsidized bonded logistics links to Birgunj/Bhairahawa ICDs.',
        ],
      ],
      conclusion:
        'Lowering upfront plot rents, phasing export thresholds, and delivering plug-and-play substations can quickly fill Nepal’s idle SEZ estates.',
    },
    ne: {
      title: 'भैरहवा र सिमरा विशेष आर्थिक क्षेत्र (SEZ) खाली रहनुका कारण र पुनरुत्थान योजना',
      question:
        'अर्बौँ खर्चेर बनाइएका भैरहवा र सिमरा सेजमा उद्योगहरू आउन नसक्नुका कानुनी, लागत र लजिस्टिक्स कमजोरी पहिचान गरी प्रभावकारी सञ्चालन कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'पर्खाल र बाटो बनाउँदैमा उद्योग भित्रिँदैनन्; महँगो भाडा, कठोर निर्यात सर्त र विद्युत् सब–स्टेसन ढिलाइले सेजलाई आकर्षक बन्न दिएन ।',
      sections: [
        [
          '१. सेज असफल हुनुका मुख्य कारण',
          '**अव्यावहारिक निर्यात सर्त**: पहिलो वर्षदेखि नै ६०–७५% निर्यात अनिवार्य गर्दा आन्तरिक बजारको आधारबिना साना–मझौला उद्योग जान डराए ।',
          '**महँगो भाडा र पूर्वाधार ढिलाइ**: बाहिरको जग्गाभन्दा सेजको भाडा महँगो हुनुका साथै ३३ केभी प्रसारण र एकद्वार भन्सार सेवा वर्षौँसम्म अपुरो रह्यो ।',
        ],
        [
          '२. प्लग–एन्ड–प्ले पुनरुत्थान योजना',
          'सुरुवाती ३ वर्ष निर्यात सीमा क्रमशः **३०–४०% मा झारी** जग्गा भाडा आधा घटाएर तयारी कारखाना भवन (Plug-and-Play Sheds) उपलब्ध गराउनुपर्छ ।',
          'सेज गेटभित्रै **वास्तविक एकद्वार भन्सार, श्रम र भिसा सेवा** सञ्चालन गरी सुक्खा बन्दरगाहसँग सस्तो ढुवानी करिडोर जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लचिलो निर्यात सर्त, सस्तो भाडा र तयारी पूर्वाधारले भैरहवा–सिमरा सेजलाई वास्तविक निर्यात केन्द्रमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Diagnoses excessive Day-1 export quota, costly rents, and slow substation/customs', 'कठोर निर्यात सीमा, महँगो भाडा र पूर्वाधार ढिलाइ पहिचान गरेको'],
      ['Proposes graduated 30-40% export ramp, cut rents, and plug-and-play sheds', 'क्रमिक निर्यात सीमा, भाडा कटौती र तयारी सेड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3304',
    subject: 'Manufacturing & Trade',
    marks: 5,
    sourceTitle: 'Nepal Garment Industry & Tariff Structure',
    sourcePath: SO_PDF,
    en: {
      title: 'Reviving Nepal’s Apparel & Garment Clusters: Fixing Fabric Duty Inversions',
      question:
        'Once a star export earner, Nepal’s readymade garment industry shrank sharply after MFA quota expiration. How do fabric import-duty inversions and weak vertical mills hold Nepali apparel back?',
      introduction:
        'Garment stitching factories cannot compete in global fast-fashion when duties on imported yarn, buttons, and zippers exceed finished-shirt import loopholes.',
      sections: [
        [
          '1. Tariff Inversion & Vertical Gaps',
          '**Inverted Tariff Penalty**: Domestic tailors pay customs, VAT, and delays importing specialty fabrics and trims while informal border imports undercut finished garments.',
          '**Zero Domestic Dyeing/Weaving**: Lack of local circular-knit and denim fabric mills forces multi-week import lead times.',
        ],
        [
          '2. Cluster Revival Strategy',
          'Eliminate all duties on industrial **Fabrics, Dyes & Trims** via automated duty-drawback e-ledgers within 15 days of export.',
          'Co-invest in an eco-compliant **Common Effluent Treatment Plant (CETP)** textile park in Simara/Biratnagar to attract weaving and dyeing anchors.',
        ],
      ],
      conclusion:
        'Zero-friction input access and shared effluent-treated textile parks can restore Nepal’s high-employment apparel exports.',
    },
    ne: {
      title: 'तयारी पोसाक (Garment) उद्योगको पुनरुत्थान: कपडा भन्सार असन्तुलन सुधार',
      question:
        'कुनै समय प्रमुख निर्यात रहेको नेपाली तयारी पोसाक उद्योग खुम्चिनुमा कच्चा कपडाको उल्टो भन्सार दर (Duty Inversion) र घरेलु रङ्गाइ–बुनाइ मिल अभावको भूमिका विश्लेषण गर्नुहोस् ।',
      introduction:
        'धागो, कपडा र जिपर आयातमा महँगो भन्सार र समय लाग्ने तर तयारी कपडा सस्तोमा भित्रिने विरोधाभासले स्वदेशी गार्मेन्ट उद्योग थलिएको छ ।',
      sections: [
        [
          '१. भन्सार विसङ्गति र पूर्वाधार खाडल',
          '**उल्टो भन्सार दर**: स्वदेशी उद्योगले कच्चा कपडा र एसेसरिजमा कर र ढिलाइ झेल्नुपर्छ भने तयारी कपडा अवैध र सस्तो बाटोबाट आउँछ ।',
          '**कपडा र डाइङ मिल अभाव**: स्वदेशमै बुनाइ र रङ्गाइ नहुँदा विदेशी अर्डर पूरा गर्न हप्तौँ लाग्छ ।',
        ],
        [
          '२. क्लस्टर पुनरुत्थान उपाय',
          'औद्योगिक कपडा र कच्चा सामग्रीमा भन्सार शून्य वा **१५ दिनभित्र स्वचालित ड्युटी–ड्रब्याक** सुनिश्चित गर्नुपर्छ ।',
          'सिमरा वा विराटनगरमा **साझा फोहोर पानी प्रशोधन प्लान्ट (CETP)** सहितको टेक्सटाइल पार्क बनाई कपडा बुनाइ उद्योग आकर्षित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'करमुक्त कच्चा कपडा पहुँच र साझा प्रशोधनयुक्त टेक्सटाइल पार्कले श्रम–सघन गार्मेन्ट निर्यात पुनः जागृत गर्छ ।',
    },
    rubric: [
      ['Explains inverted duty on trims/fabrics and lack of dyeing/weaving mills', 'उल्टो भन्सार दर र बुनाइ–रङ्गाइ मिलको अभाव देखाएको'],
      ['Proposes 15-day automated duty drawback and CETP textile parks', 'स्वचालित कर फिर्ता र CETP सहितको टेक्सटाइल पार्क सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3305',
    subject: 'Pharmaceuticals & Health Industry',
    marks: 5,
    sourceTitle: 'National Drug Policy & Domestic Pharma Self-Reliance',
    sourcePath: GG_PDF,
    en: {
      title: 'From Tablet Pressing to APIs: Upgrading Nepal’s Pharmaceutical Manufacturing',
      question:
        'Over 80 domestic pharma firms produce nearly half of Nepal’s essential medicines, yet import 95% of Active Pharmaceutical Ingredients (APIs) and excipients. Assess how Nepal can move up the pharmaceutical value chain.',
      introduction:
        'Relying purely on imported Indian and Chinese API powders exposes Nepal’s health security to sudden export bans like during COVID-19.',
      sections: [
        [
          '1. Fragility of Pure Formulation Assembly',
          '**Supply Chain Chokepoints**: Without domestic chemical synthesis, bio-fermentation, or gelatin-capsule factories, Nepali plants remain glorified packaging lines.',
          '**DDA & Procurement Lag**: Slow bio-equivalence lab approvals and imported tenders squeeze compliant WHO-GMP domestic makers.',
        ],
        [
          '2. Moving Up to API & Quality Exports',
          'Establish a shared **Bio-Equivalence & Stability Testing Hub** under the Department of Drug Administration (DDA) to clear WHO-prequalification exports.',
          'Grant tax holidays and captive solar-thermal power to pioneer firms producing targeted **Bulk Excipients, Botanical APIs & Paracetamol/Antibiotic Intermediates**.',
        ],
      ],
      conclusion:
        'Building shared bio-equivalence labs and botanical/chemical API clusters secures medicine sovereignty and regional export credentials.',
    },
    ne: {
      title: 'ट्याब्लेट प्याकिङबाट एपीआई (API) उत्पादनतर्फ: नेपाली औषधि उद्योगको स्तरोन्नति',
      question:
        '८० भन्दा बढी नेपाली औषधि उद्योगले आधा माग धाने पनि ९५% कच्चा रासायनिक तत्त्व (API) आयात गर्छन् । औषधि आत्मनिर्भरता र निर्यातका लागि मूल्य शृङ्खलामा कसरी उक्लने ?',
      introduction:
        'बाहिरी देशबाट आउने कच्चा पाउडर रोकिएमा नेपाली औषधि कारखानाहरू तत्काल ठप्प हुने जोखिम महामारीका बेला प्रस्ट देखिएको थियो ।',
      sections: [
        [
          '१. फर्मुलेसन मात्रमा निर्भरताको जोखिम',
          '**कच्चा पदार्थ र जाँच अभाव**: देशभित्र एपीआई संश्लेषण, क्याप्सुल खोल र बायो–इक्विभ्यालेन्स प्रयोगशाला नहुँदा नेपाली उद्योग निर्यातयोग्य बन्न सकेका छैनन् ।',
        ],
        [
          '२. एपीआई र गुणस्तर स्तरोन्नति उपाय',
          'औषधि व्यवस्था विभाग (DDA) अन्तर्गत **साझा बायो–इक्विभ्यालेन्स र स्थिरता परीक्षण केन्द्र** बनाई विश्व स्वास्थ्य संगठन (WHO) निर्यात मान्यता सहज बनाउनुपर्छ ।',
          'जडीबुटीमा आधारित वनस्पति एपीआई, स्टार्च एक्स्पिएन्ट र आधारभूत रसायन उत्पादन गर्ने उद्योगलाई कर छुट र प्राथमिकता खरिद दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'आफ्नै बायो–इक्विभ्यालेन्स ल्याब र लक्षित कच्चा एपीआई क्लस्टरले नेपालको औषधि सुरक्षालाई निर्यातमुखी बनाउँछ ।',
    },
    rubric: [
      ['Notes 95% API import fragility and missing bio-equivalence labs', '९५% एपीआई आयात निर्भरता र परीक्षण ल्याब अभाव औँल्याएको'],
      ['Suggests shared DDA bio-equivalence hub and botanical/excipient APIs', 'साझा परीक्षण केन्द्र र वनस्पति/आधारभूत एपीआई उत्पादन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3306',
    subject: 'Engineering Localization',
    marks: 5,
    sourceTitle: 'Hydropower Localization & Technical Skills',
    sourcePath: SO_PDF,
    en: {
      title: 'Localizing Hydropower Turbine Repair, Penstock Fabrication & Electro-Mechanical Workshops',
      question:
        'Despite over 3,000 MW of installed hydropower, Nepali developers fly damaged turbine runners and governor panels abroad for monsoon silt-erosion repairs. How can Nepal build domestic hydro-mechanical workshops?',
      introduction:
        'Sediment-rich Himalayan rivers chew through Pelton and Francis runners every monsoon, triggering costly foreign repair downtime.',
      sections: [
        [
          '1. Missed Industrial Spillover',
          '**Import Dependency in O&M**: Hundreds of megawatts lose generation weeks waiting for customs clearance on repaired steel blades shipped back from Europe or India.',
        ],
        [
          '2. Domestic Workshop Ecosystem',
          'Mandate **Technology-Transfer & Domestic Subcontracting Clauses** in hydro EPC tenders for penstocks, trash-racks, and HVOF ceramic turbine-blade hard-coating inside Butwal, Hetaunda, and Biratnagar heavy workshops.',
          'Launch specialized **Hydro-Mechanical Engineering Tracks** at Pulchowk/Pokhara engineering campuses partnering with IPPAN producers.',
        ],
      ],
      conclusion:
        'Domestic HVOF runner-coating and heavy fabrication keep hydro O&M dollars circulating inside Nepali engineering firms.',
    },
    ne: {
      title: 'जलविद्युत् टर्बाइन मर्मत र हाइड्रो–मेकानिकल कार्यशालाको स्वदेशीकरण',
      question:
        '३,००० मेगावाटभन्दा बढी जलविद्युत् जडान भइसक्दा पनि बर्खाको बालुवाले खियाएका टर्बाइन रनर मर्मत गर्न विदेश पठाउनुपर्ने बाध्यता छ । स्वदेशी कार्यशाला इकोसिस्टम कसरी निर्माण गर्ने ?',
      introduction:
        'हिमाली नदीको कडा बालुवा (Quartz Silt) ले प्रत्येक बर्खामा टर्बाइन ब्लेड काट्ने हुँदा मर्मत र स्पेयर पार्ट्समा बर्सेनि करोडौँ विदेशिन्छ ।',
      sections: [
        [
          '१. मर्मतमा परनिर्भरताको क्षति',
          '**उत्पादन र समयको नोक्सानी**: भन्सार र विदेशी वर्कसप कुर्दा हप्तौँसम्म विद्युत् उत्पादन रोकिई ठूलो राजस्व घाटा हुन्छ ।',
        ],
        [
          '२. स्वदेशी इन्जिनियरिङ विकास उपाय',
          'ईपीसी (EPC) ठेक्कामा पेनस्टक पाइप, गेट र **टर्बाइन ब्लेडमा सिरामिक कोटिङ (HVOF)** गर्ने प्रविधि बुटवल–हेटौँडाका भारी वर्कसपमा हस्तान्तरण गर्नुपर्ने सर्त राख्नुपर्छ ।',
          'इन्जिनियरिङ कलेज र इप्पान (IPPAN) बीच सहकार्य गरी हाइड्रो–मेकानिकल मर्मत जनशक्ति उत्पादन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वदेशमै टर्बाइन मर्मत र कोटिङ प्रविधि विकास हुँदा जलविद्युत् सञ्चालन खर्च घट्नुका साथै उच्च प्राविधिक रोजगारी सिर्जना हुन्छ ।',
    },
    rubric: [
      ['Links Himalayan quartz silt erosion to costly overseas runner repairs', 'नदीको बालुवाले टर्बाइन काट्दा विदेशमा मर्मत पठाउनुपर्ने क्षति देखाएको'],
      ['Proposes EPC tech-transfer clauses and HVOF coating hubs in Butwal/Hetaunda', 'ईपीसी प्रविधि हस्तान्तरण र स्वदेशी सिरामिक कोटिङ कार्यशाला सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3307',
    subject: 'Minerals & Mining',
    marks: 10,
    sourceTitle: 'Mines and Minerals Policy & Sustainable Quarrying',
    sourcePath: GEO_PDF,
    en: {
      title: 'Value-Added Dolomite, Magnesite, Copper & Slate vs Unregulated Gravel Mining',
      question:
        'Public debate over Nepali mining centers exclusively on destructive *Chure* sand-gravel excavation while rich dolomite, magnesite, talc, slate, and copper deposits remain idle or exported unrefined. Design a responsible mineral value-addition policy.',
      introduction:
        'Responsible underground and hard-rock mineral processing differs fundamentally from environmentally destructive riverbed boulder stripping.',
      sections: [
        [
          '1. Dual Failure in Mineral Governance',
          '**Wildcat Crusher Predation**: Unchecked riverbed excavation triggers Chure groundwater depletion and bridge collapse without environmental reclamation bonds.',
          '**Stalled Industrial Minerals**: Kharidhunga magnesite, Udaipur/Dhading dolomite, and Bandipur/Bajhang slate languish over forest-clearance gridlocks or export raw crushed stone.',
        ],
        [
          '2. Sustainable Mineral Value-Addition Framework',
          'Enforce strict **Zero-Riverbed-Mining Zones** across Chure while permitting scientifically engineered hard-rock mountain quarries with mandatory **Escrow Rehabilitation Bonds**.',
          'Ban raw export of industrial dolomite, talc, and quartzite; require domestic **Micronized Powder, Refractory Brick, Slate-Tile & Copper Smelting** before export.',
          'Implement **Digital Weighbridges, GPS-Tracked Haulage & Automated Local Royalty Sharing** directly to host *Palikas*.',
        ],
      ],
      conclusion:
        'Separating destructive riverbed extraction from regulated hard-rock processing unlocks clean mineral revenue without sacrificing Chure ecosystems.',
    },
    ne: {
      title: 'डोलोमाइट, म्याग्नेसाइट, तामा र स्लेट प्रशोधन बनाम अनियन्त्रित गिट्टी–बालुवा दोहन',
      question:
        'नेपालमा खानी बहस चुरेको नदीजन्य गिट्टी–बालुवा दोहनमा मात्र अल्झिँदा बहुमूल्य डोलोमाइट, म्याग्नेसाइट, टाल्क र स्लेट जस्ता खनिज कि त अलपत्र छन् कि कच्चा निकासी हुन्छन् । दिगो खनिज नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'नदीको बगर कोतर्ने विनाशकारी क्रसर व्यवसाय र वैज्ञानिक भूगर्भीय खानी प्रशोधन उद्योगबीच स्पष्ट नीतिगत फरक छुट्याउनु जरुरी छ ।',
      sections: [
        [
          '१. खनिज प्रशासनको दोहोरो कमजोरी',
          '**अवैध नदी दोहन**: चुरे र नदी किनारमा मापदण्डविपरीत उत्खनन हुँदा पुल भासिने र तराईको पानी सुक्ने समस्या बढेको छ ।',
          '**औद्योगिक खनिज अवरोध**: खरीढुङ्गा म्याग्नेसाइट, स्लेट र डोलोमाइट खानी वन स्वीकृति र प्रविधि अभावले थन्किएका छन् ।',
        ],
        [
          '२. दिगो खनिज मूल्य–अभिवृद्धि खाका',
          'चुरे क्षेत्रमा नदीजन्य उत्खनन पूर्ण निषेध गरी पहाडी कडा चट्टानमा **पुनर्स्थापना धरौटी (Rehabilitation Bond)** सहित मात्र वैज्ञानिक खानी अनुमति दिनुपर्छ ।',
          'कच्चा खनिज ढुङ्गा निर्यात रोकी स्वदेशमै **माइक्रोनाइज्ड पाउडर, रिफ्याक्ट्री इँटा, स्लेट टायल र तामा प्रशोधन** अनिवार्य गर्नुपर्छ ।',
          'डिजिटल तौलकाँटा र जीपीएस ट्र्याकिङमार्फत स्थानीय पालिकालाई पारदर्शी रोयल्टी सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक कडा–चट्टान खानी, स्वदेशी प्रशोधन र डिजिटल रोयल्टी अनुगमनले वातावरण जोगाउँदै खनिज अर्थतन्त्र निर्माण गर्छ ।',
    },
    rubric: [
      ['Distinguishes destructive Chure riverbed quarrying from industrial minerals', 'नदीजन्य दोहन र औद्योगिक खनिज प्रशोधनबीच स्पष्ट भिन्नता देखाएको'],
      ['Proposes rehab bonds, raw-mineral export ban, and GPS royalty tracking', 'पुनर्स्थापना धरौटी, स्वदेशी प्रशोधन अनिवार्यता र जीपीएस अनुगमन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3308',
    subject: 'Mountain EV Engineering',
    marks: 5,
    sourceTitle: 'Green Public Transport & Mountain EV Standards',
    sourcePath: NS_PDF,
    en: {
      title: 'Engineering Electric Buses for Nepal’s Steep Mountain Highways & Cold Climates',
      question:
        'Most electric buses tested in Nepal come tuned for flat coastal Chinese or Indian cities, underperforming on steep climbs like Mugling–Pokhara or cold high-altitude routes. What technical procurement specs are essential?',
      introduction:
        'Buying flat-city e-buses without gradient torque, battery heating, and regenerative-braking specs causes costly stalled fleets on hill passes.',
      sections: [
        [
          '1. Mountain Gradient Challenges',
          '**Thermal & Grade Stress**: Climbing continuous 8%–12% slopes overheats undersized motors, while sub-zero Mustang mornings slash unheated LFP battery range by 35%.',
        ],
        [
          '2. Mountain-Grade EV Standards',
          'Specify **Dual-Motor High-Torque Axles, Liquid Thermal Battery Management & Multi-Stage Regenerative Braking** (recharging 15–20% battery descending from Nagdhunga/Palung) in public Sajha/municipal tenders.',
          'Install dedicated **DC Fast-Charging Plazas** at highway breakpoints (Kurintar, Dumre, Malekhu) utilizing abundant hydro power.',
        ],
      ],
      conclusion:
        'Gradient-tailored regenerative electric buses turn Nepal’s steep topography from an energy penalty into free downhill energy recovery.',
    },
    ne: {
      title: 'पहाडी उकालो र चिसो हावापानी सुहाउँदो विद्युतीय बस प्रविधि र खरिद मापदण्ड',
      question:
        'समतल सहरका लागि बनेका विद्युतीय बसहरू नागढुङ्गा, मुग्लिङ वा चिसो हिमाली मार्गमा अपेक्षाकृत कमजोर देखिएका छन् । पहाडमैत्री विद्युतीय बस खरिदमा के–कस्ता प्राविधिक मापदण्ड चाहिन्छन् ?',
      introduction:
        'नेपालको ८–१२% भिरालो उकालो र हिमाली चिसोको हिसाब नगरी किनिएका समतल सहरका ई–बसहरू छिट्टै तात्ने र रेन्ज घट्ने समस्या देखिन्छ ।',
      sections: [
        [
          '१. पहाडी भूगोलका प्राविधिक चुनौती',
          '**उकालो भार र चिसो**: निरन्तर उकालो चढ्दा सामान्य मोटर तात्ने र शून्य डिग्री तलको चिसोमा ब्याट्री क्षमता ३५% सम्म घट्ने हुन्छ ।',
        ],
        [
          '२. पहाडमैत्री खरिद मापदण्ड',
          'सार्वजनिक ई–बस टेन्डरमा **उच्च टर्क मोटर, लिक्विड थर्मल ब्याट्री व्यवस्थापन र उन्नत रिजेनेरेटिभ ब्रेकिङ** (ओरालो झर्दा १५–२०% चार्ज फर्किने) अनिवार्य गर्नुपर्छ ।',
          'कुरिनटार, मलेखु र डुम्रे जस्ता राजमार्ग बिन्दुमा उच्च गतिको डीसी फास्ट चार्जिङ प्लाजा स्थापना गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'रिजेनेरेटिभ ब्रेकिङ र थर्मल व्यवस्थापनयुक्त पहाडमैत्री ई–बसले नेपालको ओरालो बाटोलाई नै निःशुल्क ऊर्जा संकलनमा बदल्छ ।',
    },
    rubric: [
      ['Notes steep gradient motor overheating and cold-weather LFP range drop', 'उकालोमा मोटर तात्ने र चिसोमा ब्याट्री रेन्ज घट्ने समस्या औँल्याएको'],
      ['Specifies liquid thermal BMS, high-torque axles, and downhill regen braking', 'थर्मल बीएमएस, उच्च टर्क र ओरालो रिजेनेरेटिभ ब्रेकिङ मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3309',
    subject: 'Rail & Freight Logistics',
    marks: 5,
    sourceTitle: 'Nepal Railway & Cross-Border Freight Interoperability',
    sourcePath: FIN_PDF,
    en: {
      title: 'Standardizing Cross-Border Broad-Gauge Freight Rakes & ICD Turnaround Times',
      question:
        'Nepal’s railway corridors struggle with mixed broad-gauge Indian interfaces, stalled Janakpur passenger subsidies, and slow container turnaround at Birgunj ICD. How should Nepal prioritize freight-first rail connectivity?',
      introduction:
        'Heavy bulk commodities—clinker, coal, steel, fertilizer, grain—belong on high-capacity freight trains rather than crumbling two-lane hill trucks.',
      sections: [
        [
          '1. Operational Bottlenecks',
          '**Passenger Losses vs Bulk Freight**: Operating short passenger spurs drains state subsidies while Birgunj ICD suffers crane shortages and multi-day rake dwell penalties.',
        ],
        [
          '2. Freight-First Rail Strategy',
          'Standardize **Broad-Gauge Bulk Rail Sidings** at Biratnagar, Bhairahawa, and Nepalgunj borders alongside double-stack container handling cranes.',
          'Allow **Private Nepali Container Train Operators (CTOs)** to run scheduled block rakes straight from Indian ports under automated customs seals.',
        ],
      ],
      conclusion:
        'Prioritizing freight rail sidings and private container train operators slashes border logistics costs far faster than loss-making short passenger spurs.',
    },
    ne: {
      title: 'अन्तरदेशीय मालवाहक रेल र सुक्खा बन्दरगाह (ICD) कन्टेनर टर्नअराउन्ड सुधार',
      question:
        'नेपालको रेल नीति छोटो यात्रु सेवाको घाटामा अल्झिरहँदा वीरगञ्ज र विराटनगरमा मालवाहक कन्टेनर र र्‍याक टर्नअराउन्ड सुस्त छ । मालवाहक–प्रथम रेल रणनीति कसरी अघि बढाउने ?',
      introduction:
        'कोइला, क्लिङ्कर, फलाम, मल र खाद्यान्न जस्ता भारी सामान सडक ट्रकको सट्टा रेलबाट ल्याउँदा मात्र ढुवानी लागत र सडक भत्किने समस्या घट्छ ।',
      sections: [
        [
          '१. सञ्चालन अवरोध',
          '**यात्रु घाटा र र्‍याक ढिलाइ**: क्रेन अभाव र भन्सार जाँचपास ढिलाइले वीरगञ्ज सुक्खा बन्दरगाहमा भारतीय रेल र्‍याक अड्किई भारी विलम्ब शुल्क तिर्नुपर्छ ।',
        ],
        [
          '२. मालवाहक–प्रथम सुधार उपाय',
          'विराटनगर, भैरहवा र नेपालगञ्ज नाकामा **ब्रोडगेज मालवाहक साइडिङ** र आधुनिक कन्टेनर ह्यान्डलिङ क्रेन थप्नुपर्छ ।',
          'स्वचालित भन्सार सिलसहित निजी कन्टेनर रेल सञ्चालक (CTO) लाई भारतीय बन्दरगाहबाट सिधै ढुवानी गर्न अनुमति दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'मालवाहक रेल साइडिङ र निजी कन्टेनर अपरेटरको प्रवेशले नेपालको आयात–निर्यात ढुवानी लागत र विलम्ब शुल्क उल्लेखनीय रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Contrasts passenger-spur subsidies against high-impact bulk rail freight', 'घाटाको यात्रु रेलभन्दा भारी मालवाहक रेलको आर्थिक महत्त्व देखाएको'],
      ['Proposes border broad-gauge sidings, modern cranes, and private CTOs', 'मालवाहक साइडिङ, आधुनिक क्रेन र निजी कन्टेनर अपरेटर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3310',
    subject: 'Civil & Tunnel Engineering',
    marks: 10,
    sourceTitle: 'National Tunnel Strategy — Bheri-Babai & Nagdhunga Lessons',
    sourcePath: SO_PDF,
    en: {
      title: 'Tunnel Boring Machine (TBM) Lessons from Bheri-Babai & Nagdhunga for Nepal’s Tunnel Era',
      question:
        'Nepal is entering an era of road and hydro tunnels (Siddhababa, Kathmandu–Terai Fast Track, Sunkoshi–Marin). Synthesize the geological, contractual, and resettlement lessons learned from Bheri–Babai (TBM) and Nagdhunga tunnels.',
      introduction:
        'Tunnels cut hours off treacherous landslide-prone river gorges, yet weak Siwalik geology and contractor disputes can double project budgets overnight.',
      sections: [
        [
          '1. Hard Lessons from Pioneer Tunnels',
          '**TBM vs NATM Choice**: Bheri–Babai’s Tunnel Boring Machine finished ahead of schedule in uniform rock, whereas Nagdhunga’s Drill-and-Blast (NATM) suffered slower advances through fractured fault zones and local water-spring drying protests.',
          '**Hydrogeological & Portal Risks**: Unmapped underground water aquifers and landslide-prone portal slopes inflate variation orders if pre-bid geotechnical surveys are skimped.',
        ],
        [
          '2. Institutionalizing Safe Tunnel Delivery',
          'Mandate **3D Seismic & Deep Borehole Pre-Feasibility Investigations** before bidding any tunnel, using risk-sharing **FIDIC Emerald Book** underground contracts.',
          'Build domestic **Tunnel Operation, Ventilation & Fire-Safety Authorities** and settle community spring-water compensation packages *before* excavation begins.',
        ],
      ],
      conclusion:
        'Thorough geological investigations, appropriate TBM vs NATM selection, and proactive water-source mitigation make Nepal’s tunnel era fiscally sustainable.',
    },
    ne: {
      title: 'सुरुङ युगमा नेपाल: भेरी–बबई (TBM) र नागढुङ्गा सुरुङमार्गबाट सिकिएका पाठ',
      question:
        'सिद्दबाबा, फास्ट–ट्र्याक र सुनकोसी–मरिन जस्ता ठूला सुरुङ परियोजना बढिरहँदा भेरी–बबई र नागढुङ्गा सुरुङबाट सिकिएका भौगर्भिक, ठेक्का र सामाजिक पाठहरूको संश्लेषण गर्नुहोस् ।',
      introduction:
        'सुरुङमार्गले पहिरो र घुमाउरो पहाडी बाटोको समय आधा घटाए पनि कमजोर चुरे–महाभारत भूबनोटमा पूर्वतयारी नपुगे लागत दोब्बर हुने जोखिम रहन्छ ।',
      sections: [
        [
          '१. अघिल्ला सुरुङका मुख्य अनुभव',
          '**TBM बनाम ड्रिल–एन्ड–ब्लास्ट**: भेरी–बबईमा TBM मेसिनले निर्धारित समयअगावै सुरुङ छेड्यो, तर नागढुङ्गामा कमजोर फल्ट–जोन र स्थानीय पानीका मुहान सुक्ने विवादले ढिलाइ भयो ।',
          '**भौगर्भिक अध्ययनको कमी**: ठेक्काअघि पर्याप्त बोरहोल र भूमिगत जल अध्ययन नहुँदा निर्माणका बेला ठूला भेरिएसन अर्डर आउने गर्छन् ।',
        ],
        [
          '२. सुरक्षित सुरुङ निर्माण रणनीति',
          'ठेक्काअघि अनिवार्य **गहिरो भौगर्भिक अध्ययन** र भूमिगत जोखिम बाँडफाँड गर्ने **FIDIC Emerald Book** ढाँचा लागू गर्नुपर्छ ।',
          'खनन सुरु हुनुअघि नै स्थानीय पानी मुहान पुनर्स्थापना प्याकेज र सुरुङभित्रको भेन्टिलेसन/अग्नि सुरक्षा प्राधिकरण तयारी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गहन पूर्व–भौगर्भिक अध्ययन, उपयुक्त प्रविधि छनोट र स्थानीय मुहान संरक्षणले नेपालको सुरुङ पूर्वाधारलाई सुरक्षित र समयबद्ध बनाउँछ ।',
    },
    rubric: [
      ['Compares Bheri-Babai TBM speed vs Nagdhunga fractured rock & spring disputes', 'भेरी–बबई TBM र नागढुङ्गाको भौगर्भिक तथा मुहान विवाद तुलना गरेको'],
      ['Recommends pre-bid deep boreholes, FIDIC Emerald contracts, and fire/ventilation authority', 'पूर्व–बोरहोल अध्ययन, FIDIC ठेक्का र सुरक्षा सञ्चालन प्राधिकरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3311',
    subject: 'Mountain Aviation',
    marks: 5,
    sourceTitle: 'CAAN STOL Airfield Safety & Fleet Modernization',
    sourcePath: GEO_PDF,
    en: {
      title: 'Replacing Aging Twin Otters: Modernizing Nepal’s Mountain STOL Aviation Fleet',
      question:
        'Remote districts like Humla, Dolpa, Lukla, and Jumla rely on 40-year-old Twin Otter and Dornier STOL aircraft facing high crash risks and soaring maintenance costs. How can Nepal modernize mountain air connectivity?',
      introduction:
        'Short-Takeoff-and-Landing (STOL) strips carved along steep mountain ridges remain lifelines for food, health, and trekking tourism.',
      sections: [
        [
          '1. Fleet & Infrastructure Crises',
          '**Obsolescence & Part Scarcity**: Outdated DHC-6-300 frames lack modern terrain-awareness avionics while commercial airlines avoid remote social flights over thin yields.',
        ],
        [
          '2. Fleet Leasing & Runway Upgrades',
          'Utilize sovereign **Viability Gap Funding & Green-Leasing Pools** to induct modern **Viking Series-400 / Dornier 228NG** aircraft equipped with synthetic-vision cockpit avionics.',
          'Install **Automated Runway Weather Cameras & Micro-Radar** at Lukla, Jomsom, and Simikot while paving and extending high-priority STOL aprons.',
        ],
      ],
      conclusion:
        'Synthetic-vision STOL fleet renewal paired with live ridge weather telemetry cuts mountain aviation fatalities while preserving remote district lifelines.',
    },
    ne: {
      title: '४० वर्ष पुराना ट्विनअटरको विस्थापन र दुर्गम पहाडी STOL उड्डयनको आधुनिकीकरण',
      question:
        'हुम्ला, डोल्पा, लुक्ला र जुम्लाको जीवनरेखा बनेका ४० वर्ष पुराना ट्विनअटर र डोर्नियर विमानमा बढ्दो दुर्घटना जोखिम र मर्मत खर्च छ । हिमाली हवाई सेवा कसरी सुरक्षित र आधुनिक बनाउने ?',
      introduction:
        'छोटो धावनमार्ग (STOL) भएका दुर्गम पहाडी विमानस्थलमा पुराना जहाज र अचानक बदलिने मौसमले हवाई सुरक्षामा गम्भीर चुनौती थपेको छ ।',
      sections: [
        [
          '१. पुरानो बेडा र पूर्वाधार सङ्कट',
          '**प्रविधि र पार्ट्स अभाव**: पुराना जहाजमा आधुनिक भू–बनोट चेतावनी प्रणाली (TAWS) नहुनु र मर्मत महँगो हुँदा निजी वायुसेवा दुर्गम उडानबाट पछि हट्दै छन् ।',
        ],
        [
          '२. बेडा नवीकरण र सुरक्षा उपाय',
          'नागरिक उड्डयन र वायुसेवा निगममार्फत **सिन्थेटिक–भिजन एभियोनिक्सयुक्त आधुनिक STOL जहाज** लिजमा ल्याई दुर्गम उडानमा भायबिलिटी ग्याप अनुदान दिनुपर्छ ।',
          'लुक्ला, जोमसोम र सिमिकोटका भञ्ज्याङमा **स्वचालित मौसम क्यामेरा र माइक्रो–राडार** जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'आधुनिक एभियोनिक्सयुक्त नयाँ STOL जहाज र वास्तविक–समय मौसम क्यामेराले नेपालको हिमाली हवाई यात्रालाई सुरक्षित र भरपर्दो बनाउँछ ।',
    },
    rubric: [
      ['Notes aging DHC-6 avionics gaps and commercial retreat from remote routes', 'पुराना जहाजको एभियोनिक्स कमी र दुर्गम उडान उपेक्षा औँल्याएको'],
      ['Proposes VGF-backed Series-400 leasing and automated ridge weather telemetry', 'अनुदानित आधुनिक STOL लिज र स्वचालित भञ्ज्याङ मौसम प्रविधि सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3312',
    subject: 'Regional Airports',
    marks: 10,
    sourceTitle: 'Pokhara & Gautam Buddha International Airports Utilization Plan',
    sourcePath: FIN_PDF,
    en: {
      title: 'Filling Gautam Buddha (Bhairahawa) & Pokhara Airports: Cargo Cold-Chains & Fifth-Freedom Routes',
      question:
        'Built with massive external loans, Bhairahawa (GBIA) and Pokhara international airports operate far below debt-servicing capacity. Present a concrete commercial, air-route, and cargo turnaround strategy.',
      introduction:
        'Treating new international airports merely as duplicate passenger terminals for Kathmandu airlines ignores religious tourism, labor hubs, and agro-airfreight niches.',
      sections: [
        [
          '1. Reasons Behind Low Utilization',
          '**Missing Cross-Border Instrument Approaches**: Delays securing Indian ILS/RNP airspace clearance at Bhairahawa combined with high aviation turbine fuel (ATF) markups deter foreign carriers.',
          '**Zero Ground Ecosystem**: Migrant labor pre-departure medicals, embassies, and visa biometric centers remain locked inside Kathmandu, forcing western Nepalis to fly out of TIA anyway.',
        ],
        [
          '2. Commercial & Cargo Turnaround Plan',
          'Decentralize **Foreign Employment Medicals, Manpower Licensing & Labor Desks** directly to Bhairahawa and Pokhara so western migrant workers depart closer to home.',
          'Grant **3-Year Zero Landing/Parking Fees, Discounted Jet Fuel & Fifth-Freedom Buddhist Circuit Charters** connecting Lumbini directly with Sri Lanka, Thailand, Myanmar, and Vietnam.',
          'Install **Perishable Air-Cargo Cold Terminals** at both airports to export high-value Palpa ginger, Mustang apples, Ilam/Kaski floriculture, and fresh vegetables straight to Gulf supermarkets.',
        ],
      ],
      conclusion:
        'De-concentrating migrant worker services, securing cross-border ILS clearance, and bundling Buddhist-circuit + perishable air cargo can turn white-elephant runways profitable.',
    },
    ne: {
      title: 'भैरहवा र पोखरा अन्तर्राष्ट्रिय विमानस्थल पूर्ण सञ्चालन: श्रम सेवा विकेन्द्रीकरण र कार्गो रणनीति',
      question:
        'ठूलो वैदेशिक ऋणमा बनेका भैरहवा (GBIA) र पोखरा अन्तर्राष्ट्रिय विमानस्थल खालीप्रायः भई ऋण तिर्ने क्षमता कमजोर बनेको छ । यात्रु, उडान मार्ग र कार्गो वृद्धिको ठोस कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'केवल काठमाडौँकै उडान सार्ने सोचभन्दा बाहिर निस्केर श्रम प्रस्थान, बौद्ध पर्यटन र कृषि हवाई कार्गो नजोडेसम्म यी विमानस्थल नाफामा जान सक्दैनन् ।',
      sections: [
        [
          '१. विमानस्थल खाली हुनुका कारण',
          '**हवाई प्रवेश मार्ग र इन्धन महँगी**: भैरहवामा सीमापार इन्स्ट्रुमेन्ट अप्रोच (ILS) को सहमति ढिलाइ र महँगो हवाई इन्धनले विदेशी वायुसेवा हच्किएका छन् ।',
          '**काठमाडौँकेन्द्रित श्रम प्रणाली**: वैदेशिक रोजगारीका मेडिकल, श्रम स्वीकृति र म्यानपावर काठमाडौँमै हुँदा पश्चिमका श्रमिक पनि त्रिभुवन विमानस्थल नै धाउन बाध्य छन् ।',
        ],
        [
          '२. व्यावसायिक र कार्गो पुनरुत्थान योजना',
          'वैदेशिक रोजगारको **मेडिकल, श्रम डेस्क र अभिमुखीकरण सेवा भैरहवा र पोखरामै** स्थापना गरी श्रमिक उडान विकेन्द्रित गर्नुपर्छ ।',
          'तीन वर्षसम्म **ल्यान्डिङ/पार्किङ शुल्क छुट, सस्तो इन्धन र पाँचौँ स्वतन्त्रता (Fifth-Freedom) उडान** दिएर लुम्बिनी–थाइल्यान्ड–श्रीलङ्का बौद्ध सर्किट चार्टर तान्नुपर्छ ।',
          'दुवै विमानस्थलमा **चिस्यान कार्गो टर्मिनल** राखी खाडी बजारमा ताजा तरकारी, फूल, अदुवा र स्याउ सिधै निर्यात गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'श्रम सेवाको विकेन्द्रीकरण, बौद्ध सर्किट चार्टर सहुलियत र कृषि कार्गो हबले भैरहवा र पोखरालाई आर्थिक रूपमा आत्मनिर्भर बनाउँछ ।',
    },
    rubric: [
      ['Identifies Kathmandu-locked migrant desks, ATF cost, and ILS airspace gaps', 'काठमाडौँकेन्द्रित श्रम सेवा, महँगो इन्धन र हवाई मार्ग अवरोध पहिचान गरेको'],
      ['Proposes regional labor desks, 5th-freedom Buddhist routes, and cold air-cargo', 'क्षेत्रीय श्रम डेस्क, बौद्ध चार्टर सहुलियत र चिस्यान कार्गो टर्मिनल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3313',
    subject: 'Hill Commuter Transit',
    marks: 5,
    sourceTitle: 'Ropeway & Cable-Car Urban Integration',
    sourcePath: GEO_PDF,
    en: {
      title: 'Urban Cable-Cars & Agricultural Ropeways: Low-Landslide Transit in Hilly Municipalities',
      question:
        'Nepal spent decades blasting fragile steep hillsides for twisting dirt roads, whereas gravity-assisted ropeways and urban commuter cable-cars offer low-landslide, hydro-powered transport. Assess their commuter and cargo viability.',
      introduction:
        'In mountain topography, aerial ropeways fly straight over river gorges at a fraction of switchback highway maintenance costs.',
      sections: [
        [
          '1. Over-Reliance on Scenic Tourist Gondolas',
          '**Wrong Niche**: Nepal builds expensive cable cars strictly to temple hilltops while neglecting daily commuter gondolas and village-to-highway agricultural cargo ropeways.',
        ],
        [
          '2. Commuter & Cargo Ropeway Integration',
          'Deploy subsidized **Commuter Aerial Gondolas** linking high-ridge settlements to valley towns (e.g., Gorkha, Dhulikhel–Kavre ridges, Pokhara–Sarangkot–Pumdibhumdi) integrated with municipal bus cards.',
          'Install modular **Agro-Cargo Gravity Ropeways** hauling off-season cabbages and milk from roadless terraced farms straight down to highway cold-hubs.',
        ],
      ],
      conclusion:
        'Hydro-powered commuter gondolas and farm-to-highway cargo ropeways slash landslide scars while accelerating rural market speed.',
    },
    ne: {
      title: 'पहाडी सहरी केबलकार र कृषि रोपवे: पहिरोमुक्त र विद्युतीय यातायात विकल्प',
      question:
        'कमजोर पहाडी पाखामा जथाभावी डोजर सडक खन्नुको सट्टा जलविद्युत्बाट चल्ने यात्रु केबलकार र कृषि ढुवानी रोपवेको सम्भावना र औचित्य मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'नेपालले केबलकारलाई मन्दिर दर्शनको पर्यटनमा मात्र सीमित राख्दा दैनिक यात्रु र पहाडी कृषि ढुवानीको सस्तो हवाई विकल्प ओझेलमा परेको छ ।',
      sections: [
        [
          '१. वर्तमान नीतिगत कमी',
          '**पर्यटन–सीमित सोच**: पहाडी बस्ती र सहर जोड्ने दैनिक कम्युटर केबलकार तथा पाखाबाट राजमार्गमा तरकारी झार्ने रोपवेमा लगानी भएको छैन ।',
        ],
        [
          '२. दैनिक र कृषि रोपवे विस्तार',
          'पहाडी नगरपालिकाले अग्ला बस्ती र बेँसी सहर जोड्ने **कम्युटर केबलकार** लाई बस पाससँग एकीकृत गरी सार्वजनिक यातायातका रूपमा चलाउनुपर्छ ।',
          'मोटरबाटो नपुगेका भिराला गाउँमा साना **गुरुत्वाकर्षण र विद्युतीय कृषि रोपवे** राखी दूध र ताजा तरकारी सिधै राजमार्गको चिस्यान केन्द्रमा झार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कम्युटर केबलकार र कृषि रोपवेले पहाडी पहिरो घटाउनुका साथै स्वदेशी जलविद्युत् खपत र ग्रामीण बाजार गति बढाउँछन् ।',
    },
    rubric: [
      ['Critiques confining cable cars to temple tourism over commuter/agro freight', 'मन्दिर पर्यटनमा सीमित सोच र डोजर सडकको विकल्प देखाएको'],
      ['Proposes municipal commuter gondolas and gravity agro-cargo ropeways', 'कम्युटर केबलकार र गुरुत्वाकर्षण कृषि रोपवे सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3314',
    subject: 'Active Urban Mobility',
    marks: 5,
    sourceTitle: 'National Urban Development Strategy & Non-Motorized Transport',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Protected Cycling Lanes & Pedestrian First-Mile Infrastructure in Nepali Cities',
      question:
        'Road widening in Kathmandu, Lalitpur, Pokhara, and Bharatpur repeatedly erases sidewalks and bike paths in favor of private cars. How can protected cycling and walkable networks transform urban liveability?',
      introduction:
        'Over 60% of urban trips in Kathmandu and Tarai towns are under 5 km—ideal for walking and e-bicycles if streets were physically safe.',
      sections: [
        [
          '1. Hostile Car-Centric Streets',
          '**Unprotected Paint-Only Lanes**: Narrow painted bike stripes quickly become motorcycle parking and drainage trenches, pushing cyclists into deadly mixed traffic.',
          '**Broken Sidewalks**: Utility poles, transformers, and stepped shop ramps force pedestrians—especially wheelchair users and children—onto asphalt lanes.',
        ],
        [
          '2. Complete-Streets Engineering',
          'Mandate **Curb-Separated Protected Bike Lanes** along major ring-road and Tarai grid avenues paired with safe intersection traffic signals.',
          'Enforce **Continuous Level Footpaths (Min 2.5 m)** with underground utility ducts and secure covered bicycle parking at bus terminals and colleges.',
        ],
      ],
      conclusion:
        'Physically separated bike corridors and unobstructed sidewalks serve Nepal’s car-free majority safely while easing city traffic jams.',
    },
    ne: {
      title: 'नेपाली सहरमा सुरक्षित साइकल लेन र पैदलयात्रुमैत्री (Walkable) पूर्वाधार',
      question:
        'काठमाडौँ, पोखरा, ललितपुर र भरतपुरमा सडक चौडा पार्दा फुटपाथ र साइकल लेन मासेर निजी गाडीलाई प्राथमिकता दिइँदै छ । सुरक्षित साइकल र पैदल सञ्जालले सहरको जीवनस्तर कसरी बदल्न सक्छ ?',
      introduction:
        'नेपाली सहरका ६०% भन्दा बढी यात्रा ५ किलोमिटरभित्रै हुने भएकाले सुरक्षित पूर्वाधार भए साइकल र पैदलयात्रा सबैभन्दा प्रभावकारी माध्यम बन्छ ।',
      sections: [
        [
          '१. सवारी–केन्द्रित असुरक्षित सडक',
          '**रङ मात्र पोतिएका लेन**: भौतिक अवरोध नभएको साइकल लेनमा मोटरसाइकल पार्किङ हुने र दुर्घटनाको जोखिम बढ्ने गरेको छ ।',
          '**अवरुद्ध फुटपाथ**: बिजुलीका खम्बा, ट्रान्सफर्मर र पसलका भर्याङले पैदलयात्रु र अपाङ्गता भएका व्यक्तिलाई मुख्य सडकमै हिँड्न बाध्य पार्छन् ।',
        ],
        [
          '२. पूर्ण–सडक (Complete Streets) डिजाइन',
          'मुख्य सहर र तराईका चौडा सडकमा **भौतिक डिभाइडरसहितको सुरक्षित साइकल लेन** र जेब्राक्रस सिग्नल अनिवार्य गर्नुपर्छ ।',
          'कम्तीमा २.५ मिटरको निरन्तर समथर फुटपाथ, भूमिगत तार र कलेज तथा बसपार्कमा सुरक्षित साइकल पार्किङ निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिभाइडरयुक्त साइकल लेन र अवरोधरहित फुटपाथले बहुसंख्यक गैर–गाडीधनी नागरिकको सुरक्षा र सहरको ट्राफिक सुधार गर्छ ।',
    },
    rubric: [
      ['Critiques paint-only bike lanes and obstacle-blocked sidewalks', 'रङ मात्रको साइकल लेन र अवरुद्ध फुटपाथको समस्या औँल्याएको'],
      ['Recommends curb-separated bike corridors, 2.5m level walkways, and terminal racks', 'भौतिक डिभाइडर साइकल लेन र समथर फुटपाथ मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3315',
    subject: 'Logistics & Supply Chains',
    marks: 5,
    sourceTitle: 'National Logistics Policy 2079 & Hub Warehousing',
    sourcePath: FIN_PDF,
    en: {
      title: 'National Fulfillment & Cross-Docking Logistics Hubs at Pathlaiya, Mugling & Kohalpur',
      question:
        'Trucks haul half-empty loads along winding highways because Nepal lacks organized cross-docking freight parks at strategic highway junctions. Explain how inland logistics hubs cut retail prices.',
      introduction:
        'Transport costs add 15%–25% to consumer goods inside landlocked hilly districts due to fragmented small-truck dispatches and empty back-hauls.',
      sections: [
        [
          '1. Fragmented Trucking Inefficiencies',
          '**Empty Return Trips**: Heavy multi-axle trucks unload imports in Kathmandu and crawl empty back to Birgunj while hill pickups haul scattered cartons redundantly.',
        ],
        [
          '2. Hub-and-Spoke Cross-Docking Parks',
          'Develop PPP **Multi-Modal Logistics Parks (MMLPs)** at **Pathlaiya, Butwal, Kohalpur, Itahari & Mugling** equipped with automated cross-docking bays, cold storage, and digital freight exchanges.',
          'Break bulk from 30-ton highway trailers onto agile hill electric/light trucks at hubs—cutting urban congestion and lowering transport inflation.',
        ],
      ],
      conclusion:
        'Strategic hub-and-spoke logistics parks eliminate empty truck miles and reduce final shelf prices across Nepal’s hills.',
    },
    ne: {
      title: 'पथलैया, मुग्लिङ र कोहलपुरमा राष्ट्रिय लजिस्टिक्स र क्रस–डकिङ हब (Freight Parks)',
      question:
        'रणनीतिक राजमार्ग दोभानमा व्यवस्थित गोदाम र क्रस–डकिङ लजिस्टिक्स पार्क नहुँदा आधा खाली ट्रक गुड्ने र ढुवानी महँगिने समस्या छ । लजिस्टिक्स हबले बजार मूल्य कसरी घटाउँछ ?',
      introduction:
        'भूपरिवेष्टित र पहाडी भूगोलमा असंगठित ट्रक ढुवानी र खाली फर्कनुपर्ने बाध्यताले उपभोक्ता वस्तुको मूल्यमा १५–२५% अतिरिक्त भार थोपरेको छ ।',
      sections: [
        [
          '१. असंगठित ढुवानीका कमजोरी',
          '**खाली फर्काइ**: ठूला ट्रकहरू काठमाडौँमा सामान झारेर रित्तै वीरगञ्ज फर्कन्छन् भने साना गाडी सहरभित्र छिरेर जाम बढाउँछन् ।',
        ],
        [
          '२. हब–एन्ड–स्पोक लजिस्टिक्स मोडल',
          'पथलैया, बुटवल, कोहलपुर, इटहरी र मुग्लिङमा **बहु–माध्यम लजिस्टिक्स पार्क (MMLP)** बनाई क्रस–डकिङ र डिजिटल फ्रेट एक्सचेन्ज चलाउनुपर्छ ।',
          'ठूला ट्रेलरको सामान हबमा उतारी साना पहाडी तथा विद्युतीय सवारीबाट सहर–गाउँ पठाउँदा खर्च र सवारी चाप दुवै घट्छ ।',
        ],
      ],
      conclusion:
        'मुख्य जङ्क्सनमा बन्ने क्रस–डकिङ हबले खाली ढुवानी घटाई देशभरको खुद्रा बजार मूल्य सस्तो बनाउँछ ।',
    },
    rubric: [
      ['Links empty return trips and heavy trucks entering hill cities to inflation', 'खाली फर्काइ र ठूला ट्रकको असंगत ढुवानीले मूल्य बढाएको देखाएको'],
      ['Proposes cross-docking MMLPs at junction hubs with digital freight matching', 'रणनीतिक जङ्क्सनमा क्रस–डकिङ हब र डिजिटल फ्रेट म्याचिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3316',
    subject: 'Dry Port Governance',
    marks: 5,
    sourceTitle: 'Nepal Intermodal Transport Development Board (NITDB)',
    sourcePath: GG_PDF,
    en: {
      title: 'Reforming Inland Clearance Depots (ICDs): Private Terminal Concessions & SLA Penalties',
      question:
        'High container dwell times and opaque operator cartels at Nepal’s Inland Clearance Depots (Birgunj, Kakarbhitta, Tatopani) inflate import costs. How should NITDB reform ICD operator concessions?',
      introduction:
        'State-built dry ports lose efficiency when operator leases lack strict turnaround Service Level Agreements (SLAs) and automated gate controls.',
      sections: [
        [
          '1. ICD Operational Friction',
          '**Weak Performance Accountability**: Terminal operators collect guaranteed storage demurrage rather than racing to clear trucks and containers quickly.',
        ],
        [
          '2. Landlord-Port Concession Reforms',
          'Restructure NITDB leases around **Key Performance Indicators (KPIs)**—penalizing crane downtime, gate queues exceeding 4 hours, and manual paper billing.',
          'Deploy **RFID Container Gate Automation**, drive-through X-ray cargo scanners, and pre-arrival customs clearance before trucks reach the ICD.',
        ],
      ],
      conclusion:
        'Enforcing strict KPI concession contracts and drive-through customs scanning slashes border dwell times and import costs.',
    },
    ne: {
      title: 'सुक्खा बन्दरगाह (ICD) सञ्चालन सुधार: निजी कन्सेसन र SLA जरिवाना प्रणाली',
      question:
        'वीरगञ्ज, काँकडभिट्टा र तातोपानी जस्ता सुक्खा बन्दरगाहमा कन्टेनर अड्किने र ढिलासुस्तीले आयात लागत बढिरहेको छ । इन्टरमोडल बोर्ड (NITDB) ले ठेक्का र सञ्चालन कसरी सुधार गर्नुपर्छ ?',
      introduction:
        'अर्बौँ खर्चेर बनेका सुक्खा बन्दरगाहहरू अपरेटरसँग कडा कार्यसम्पादन सर्त (SLA) नहुँदा विलम्ब शुल्क असुल्ने थलो मात्र बन्न थालेका छन् ।',
      sections: [
        [
          '१. सञ्चालन कमजोरी',
          '**जवाफदेहिताको अभाव**: कन्टेनर जति ढिलो छुट्यो गोदाम भाडा (Demurrage) त्यति नै उठ्ने हुँदा छिटो जाँचपास गर्ने प्रोत्साहन नै छैन ।',
        ],
        [
          '२. ल्यान्डलर्ड–पोर्ट सुधार उपाय',
          'अपरेटर सम्झौतामा **कन्टेनर टर्नअराउन्ड समय र क्रेन उपलब्धता (KPI)** तोकी ४ घण्टाभन्दा बढी लाइन लागेमा उल्टै अपरेटरलाई जरिवाना लगाउनुपर्छ ।',
          'आरएफआईडी (RFID) गेट, ड्राइभ–थ्रु एक्स–रे स्क्यानर र आगमनपूर्व भन्सार घोषणा लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यसम्पादन सूचकाङ्कमा आधारित कन्सेसन ठेक्का र स्वचालित स्क्यानरले सुक्खा बन्दरगाहको ढिलाइ आधा घटाउँछ ।',
    },
    rubric: [
      ['Notes perverse demurrage incentives and lack of turnaround SLAs', 'गोदाम विलम्ब शुल्कको विकृति र कार्यसम्पादन सर्त अभाव औँल्याएको'],
      ['Proposes KPI-based operator penalties, RFID gates, and X-ray scanners', 'केपीआई जरिवाना, आरएफआईडी गेट र एक्स–रे स्क्यानर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3317',
    subject: 'Sustainable Construction',
    marks: 5,
    sourceTitle: 'Green Building Codes & Passive Solar Architecture',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Incentivizing EDGE/LEED Green Buildings & Passive Solar Housing in Nepali Cities',
      question:
        'Concrete box houses in Kathmandu and Pokhara bake in summer and freeze below 10°C indoors in winter, driving huge space-heating spikes. How can municipalities promote green passive-solar buildings?',
      introduction:
        'Building orientation, wall insulation, and rainwater harvesting baked into design cost under 3% extra upfront while slashing lifetime energy bills by 40%.',
      sections: [
        [
          '1. Energy-Blind Concrete Boom',
          '**Zero Thermal Standards**: Municipal *Naksha Pass* approvals check setbacks and seismic columns but ignore double-glazed windows, roof insulation, or south-facing solar orientation.',
        ],
        [
          '2. Green Building Incentives',
          'Reward certified **EDGE / Passive-Solar Homes & Commercial Towers** with **15%–25% Property Tax Rebates**, fast-track building permits, and green mortgage rate discounts.',
          'Mandate thermal roof insulation, rainwater recharge pits, and solar water heaters in all new public schools, hospitals, and municipal offices.',
        ],
      ],
      conclusion:
        'Property tax rebates for certified insulated and passive-solar designs curb winter electric-heater grid surges permanently.',
    },
    ne: {
      title: 'नेपाली सहरमा हरित भवन (EDGE/LEED) र निष्क्रिय सौर्य वास्तुकला (Passive Solar) प्रवर्द्धन',
      question:
        'नेपाली सहरमा बन्ने कङ्क्रिटका घरहरू जाडोमा अत्यधिक चिसो र गर्मीमा तातो भई हिटर तथा एसीमा बिजुली खपत चुलिएको छ । नगरपालिकाले हरित र ऊर्जामैत्री भवन कसरी प्रोत्साहन गर्न सक्छन् ?',
      introduction:
        'निर्माणकै बेला भित्ता इन्सुलेसन, दोहोरो सिसा र घाम लाग्ने दिशा मिलाउँदा मात्र आजीवन ऊर्जा खर्च ४०% सम्म बचत हुन्छ ।',
      sections: [
        [
          '१. ऊर्जा–उपेक्षित भवन निर्माण',
          '**नक्सा पासमा तापीय मापदण्ड नहुनु**: भूकम्प र सेटब्याक जाँचिए पनि छतको इन्सुलेसन, वर्षात् पानी सङ्कलन र प्राकृतिक घाम–हावामा ध्यान दिइएको छैन ।',
        ],
        [
          '२. हरित भवन प्रोत्साहन उपाय',
          'प्रमाणित **EDGE/हरित र प्यासिभ–सोलार घर** बनाउनेलाई १५–२५% सम्पत्ति कर छुट, छिटो नक्सा पास र सस्तो हरित घरकर्जा दिनुपर्छ ।',
          'सबै नयाँ सरकारी भवन, विद्यालय र अस्पतालमा अनिवार्य छत इन्सुलेसन र पानी रिचार्ज पिट लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कर सहुलियतसहित हरित भवन संहिता लागू गर्दा हिउँदको हिटर र गर्मीको एसी लोड घटेर सहरको जीवनस्तर सुध्रिन्छ ।',
    },
    rubric: [
      ['Critiques Naksha Pass ignoring thermal insulation and solar orientation', 'नक्सा पासमा तापीय इन्सुलेसन र प्राकृतिक उज्यालो उपेक्षा गरिएको देखाएको'],
      ['Proposes property-tax rebates for EDGE buildings and public mandates', 'हरित भवनमा सम्पत्ति कर छुट र सरकारी भवनमा अनिवार्यता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3318',
    subject: 'Circular Infrastructure',
    marks: 5,
    sourceTitle: 'Department of Roads — Pavement Recycling & Plastic Roads',
    sourcePath: SO_PDF,
    en: {
      title: 'Recycled Asphalt Pavement (RAP) & Shredded Plastic Bitumen for Durable Roads',
      question:
        'Every five years, Nepal digs up aging asphalt highways and dumps waste pavement into rivers while importing expensive bitumen. Assess Recycled Asphalt Pavement (RAP) and shredded-plastic bitumen mixes.',
      introduction:
        'Circular road engineering reduces virgin bitumen imports, prevents municipal plastic waste dumps, and strengthens monsoon rut-resistance.',
      sections: [
        [
          '1. Linear Wastage in Road Maintenance',
          '**Bitumen & Quarry Drain**: Stripping and dumping old blacktop instead of milling and remixing wastes millions in imported bitumen and river boulders.',
        ],
        [
          '2. Circular Pavement Standards',
          'Mandate **20%–30% Recycled Asphalt Pavement (RAP)** blending inside Department of Roads periodic resurfacing contracts.',
          'Pilot standardized **Dry-Process Shredded Waste-Plastic (6%–8% by bitumen weight)** on urban and feeder roads, improving moisture stripping resistance during monsoons.',
        ],
      ],
      conclusion:
        'Incorporating RAP and non-recyclable thin plastic wastes lowers highway resurfacing imports while extending monsoon blacktop lifespans.',
    },
    ne: {
      title: 'सडक कालोपत्रे पुनःप्रयोग (RAP) र प्लास्टिक–बिटुमिन प्रविधि: टिकाउ र कम आयातमुखी सडक',
      question:
        'हरेक ५ वर्षमा पुरानो कालोपत्रे उखेलेर खोलामा फ्याँक्ने र महँगो बिटुमिन आयात गर्ने चलन छ । रिसाइकल अलकत्रा (RAP) र टुक्र्याइएको प्लास्टिक मिसाइएको सडक प्रविधिको मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'चक्रीय सडक निर्माण प्रविधिले बिटुमिन आयात घटाउने, नसड्ने प्लास्टिक फोहोर खपत गर्ने र बर्खे पानीले पिच उप्किने समस्या कम गर्छ ।',
      sections: [
        [
          '१. परम्परागत मर्मतको अपव्यय',
          '**दोहोरो खर्च**: पुरानो पिच पुनःप्रयोग नगरी फ्याँक्दा महँगो बिटुमिन र ढुङ्गा–गिट्टी दोहोर्‍याएर किन्नुपरेको छ ।',
        ],
        [
          '२. चक्रीय सडक मापदण्ड',
          'सडक विभागका आवधिक मर्मत ठेक्कामा कम्तीमा **२०–३०% पुरानो कालोपत्रे पुनःप्रयोग (RAP)** अनिवार्य गर्नुपर्छ ।',
          'कम मूल्यका पातला प्लास्टिक धूलो पारी **बिटुमिनमा ६–८% मिसाएर** सहरी सडक कालोपत्रे गर्दा वर्षामा खाल्डा कम पर्छन् ।',
        ],
      ],
      conclusion:
        'RAP र प्लास्टिक–बिटुमिन प्रविधिले सडक मर्मत लागत र प्लास्टिक प्रदूषण दुवै घटाउँदै बर्खे सडकलाई टिकाउ बनाउँछ ।',
    },
    rubric: [
      ['Notes imported bitumen drain from dumping stripped blacktop', 'पुरानो पिच फ्याँकेर महँगो बिटुमिन आयात दोहोरिने अपव्यय देखाएको'],
      ['Recommends mandatory 20-30% RAP and 6-8% shredded plastic-bitumen standards', '२०–३०% RAP र ६–८% प्लास्टिक–बिटुमिन मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3319',
    subject: 'Trade Facilitation',
    marks: 5,
    sourceTitle: 'Nepal Trade Information Portal & Digital Freight',
    sourcePath: FIN_PDF,
    en: {
      title: 'Digital Freight Manifests, e-CMR & Capping Foreign Container Detention Fees',
      question:
        'Nepali importers regularly lose millions in USD container detention penalties at Kolkata/Haldia and border roads due to paper waybills and transit delays. How do paperless e-manifests and detention caps help?',
      introduction:
        'Hidden detention charges paid to foreign shipping lines silently raise prices of every medicine, raw cotton bale, and machine reaching Kathmandu.',
      sections: [
        [
          '1. Causes of Heavy Container Detention',
          '**14-Day Free-Time Trap**: Foreign liners grant barely 14 free days from Kolkata discharge—an impossible window when border paper permits and return empty congestion take 25 days.',
        ],
        [
          '2. Digitalization & Bilateral Caps',
          'Adopt **Electronic Cargo Tracking Systems (ECTS) + Digital e-Manifests** eliminating manual transit bonds at Indian ports and border checkpoints.',
          'Negotiate through bilateral transit treaties a **Minimum 30-Day Detention-Free Window** for landlocked Nepal alongside standard container deposit pools inside ICDs.',
        ],
      ],
      conclusion:
        'Paperless e-manifests and treaty-backed 30-day detention-free windows stop foreign shipping lines from draining Nepal’s trade balance.',
    },
    ne: {
      title: 'डिजिटल माल ढुवानी मेनिफेस्ट र विदेशी कन्टेनर विलम्ब शुल्क (Detention) नियन्त्रण',
      question:
        'कागजी प्रक्रिया र पारवहन ढिलाइले नेपाली आयातकर्ताले कोलकाता र नाकामा कन्टेनर विलम्ब शुल्कबापत करोडौँ डलर तिर्नुपरेको छ । डिजिटल इ–मेनिफेस्ट र शुल्क सीमाले कसरी राहत दिन्छ ?',
      introduction:
        'विदेशी सिपिङ कम्पनीलाई तिर्नुपर्ने अनावश्यक कन्टेनर डिटेन्सन शुल्कले देशभित्र हरेक आयातित सामग्रीको मूल्य महँगो बनाएको छ ।',
      sections: [
        [
          '१. डिटेन्सन शुल्कको पासो',
          '**अव्यावहारिक १४ दिने सीमा**: बन्दरगाहबाट काठमाडौँ आई खाली कन्टेनर फर्कन २५ दिन लाग्ने हुँदा १४ दिनको निःशुल्क समय नाघेर भारी जरिवाना तिर्नुपर्छ ।',
        ],
        [
          '२. डिजिटलाइजेसन र पारवहन सुधार',
          'कागजी पारवहन बन्ड हटाई **विद्युतीय कार्गो ट्र्याकिङ (ECTS) र डिजिटल इ–मेनिफेस्ट** पूर्ण लागू गर्नुपर्छ ।',
          'भूपरिवेष्टित देशको हैसियतमा द्विपक्षीय सन्धिमार्फत कम्तीमा **३० दिनको निःशुल्क कन्टेनर अवधि** र सुक्खा बन्दरगाहमा कन्टेनर पुलिङ सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कागजरहित डिजिटल पारवहन र ३० दिने कन्टेनर निःशुल्क सीमाले नेपालको बाह्य व्यापार लागत उल्लेखनीय रूपमा घटाउँछ ।',
    },
    rubric: [
      ['Explains 14-day shipping detention trap for landlocked transit', 'भूपरिवेष्टित पारवहनमा १४ दिने कन्टेनर शुल्कको मर्का देखाएको'],
      ['Proposes paperless ECTS/e-manifests and 30-day treaty-backed free windows', 'विद्युतीय ट्र्याकिङ र ३० दिने निःशुल्क अवधि वार्ता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3320',
    subject: 'Industrial Energy',
    marks: 5,
    sourceTitle: 'ERC Open Access & Captive Industrial Solar Rules',
    sourcePath: SO_PDF,
    en: {
      title: 'Factory Rooftop Solar + Battery Storage: Replacing Polluting Diesel Captive Generators',
      question:
        'Hundreds of Nepali factories still burn noisy, costly imported diesel in captive generators whenever NEA distribution trips. How can industrial rooftop solar-plus-storage and wheeling rules end diesel backup?',
      introduction:
        'Industrial parks along Birgunj–Pathlaiya and Bhairahawa–Butwal spend huge margins running diesel backup sets during frequent millisecond voltage sags.',
      sections: [
        [
          '1. The Diesel Captive Burden',
          '**Triple Cost & Carbon Hit**: Captive diesel electricity costs NPR 40+ per unit, erodes factory margins, and leaves industrial corridors smoggy.',
        ],
        [
          '2. Rooftop Solar + Net-Billing Solutions',
          'Enforce **ERC Open-Access Wheeling & Net-Billing Rules** letting factories mount megawatt-scale rooftop solar and sell weekend/holiday generation back into NEA feeders.',
          'Provide customs-free **Industrial BESS (Battery Energy Storage) + Hybrid Inverters** giving sensitive weaving and plastic looms seamless uninterrupted transition without diesel.',
        ],
      ],
      conclusion:
        'Net-billed factory rooftop solar paired with industrial battery storage phases out polluting diesel gensets cleanly.',
    },
    ne: {
      title: 'कारखानाको छतमा सौर्य ऊर्जा र ब्याट्री भण्डारण: डिजेल जेनेरेटरको विस्थापन',
      question:
        'विद्युत् ट्रिपिङका कारण नेपालका औद्योगिक करिडोरमा अझै महँगो र प्रदूषणकारी डिजेल जेनेरेटर चलाउने बाध्यता छ । औद्योगिक रुफटप सोलार र ब्याट्री भण्डारणले यसलाई कसरी प्रतिस्थापन गर्न सक्छ ?',
      introduction:
        'वीरगञ्ज–पथलैया र बुटवल–भैरहवाका कारखानाले छिनछिनमा लाइन जाने समस्याका कारण प्रतियुनिट ४० रुपैयाँभन्दा महँगो डिजेल बिजुली बालिरहेका छन् ।',
      sections: [
        [
          '१. डिजेल जेनेरेटरको आर्थिक र वातावरणीय मार',
          'बारम्बार भोल्टेज झर्दा कपडा र प्लास्टिक मेसिन रोकिने हुँदा उद्योगले नाफाको ठूलो हिस्सा डिजेलमा खन्याउनुपरेको छ ।',
        ],
        [
          '२. औद्योगिक सोलार र नेट–बिलिङ समाधान',
          'कारखानाका विशाल छतमा मेगावटस्तरको सोलार राखी बिदाको दिनको बिजुली ग्रिडमा बेच्न पाउने **ओपन–एक्सेस र नेट–बिलिङ नियमावली** लागू गर्नुपर्छ ।',
          'औद्योगिक ब्याट्री भण्डारण (BESS) र हाइब्रिड इन्भर्टरमा भन्सार छुट दिई डिजेल जेनेरेटर चरणबद्ध हटाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'नेट–बिलिङसहितको औद्योगिक सोलार र ब्याट्री ब्याकअपले कारखानाको डिजेल खर्च र धुवाँ दुवै अन्त्य गर्छ ।',
    },
    rubric: [
      ['Quantifies NPR 40+/unit diesel backup penalty on tripping feeders', 'लाइन ट्रिपिङले उद्योगमा महँगो डिजेल जेनेरेटरको बोझ देखाएको'],
      ['Recommends industrial net-billing, open-access wheeling, and BESS tax breaks', 'नेट–बिलिङ, ओपन–एक्सेस र औद्योगिक ब्याट्री भण्डारण छुट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3321',
    subject: 'Feeder Road Logistics',
    marks: 5,
    sourceTitle: 'Rural Connectivity & Cooperative Feeder Logistics',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Last-Mile Rural Milk & Vegetable Feeder Logistics: All-Weather Blacktop Priorities',
      question:
        'Nepal spent billions paving dead-end ward tracks to empty hilltops while high-output milk and vegetable pocket roads turn into impassable mud traps every monsoon. How should rural road prioritization shift?',
      introduction:
        'Unplanned rural road building disconnected from economic production leaves high-output farms marooned from June to September.',
      sections: [
        [
          '1. Misallocated Local Road Budgets',
          '**Political Dirt Tracks**: Spreading *Palika* budgets thinly over dozens of seasonal earth tracks forces daily *Doko* portering of milk and vegetables through monsoon mud.',
        ],
        [
          '2. Production-Corridor Road Prioritization',
          'Tie provincial and municipal paving grants to an **Economic Density Score**—blacktopping/graveling roads linking registered dairy chilling vats, vegetable collection centers, and *Haat Bazaars* first.',
          'Install routine **Road-Length Maintenance Workers (*Heralu*)** clearing monsoon side-drains to triple rural road lifespans.',
        ],
      ],
      conclusion:
        'Prioritizing all-weather feeder drainage along active agro-pockets over scattered dirt spurs connects farms reliably to markets all year.',
    },
    ne: {
      title: 'ग्रामीण दूध र तरकारी पकेट जोड्ने बाह्रैमासे फिडर सडक प्राथमिकता',
      question:
        'पालिकाहरूले उत्पादनहीन डाँडापाखामा कच्ची ट्र्याक खन्न बजेट छर्दा वास्तविक दूध र तरकारी पकेट क्षेत्रका सडक बर्खामा हिलाम्मे भएर बन्द हुन्छन् । ग्रामीण सडक प्राथमिकता कसरी सुधार्ने ?',
      introduction:
        'उत्पादन क्षेत्रसँग नजोडिएको जथाभावी सडक विस्तारले असारदेखि भदौसम्म किसानको दूध र तरकारी बजारसम्म पुग्न नसकी सड्ने गरेको छ ।',
      sections: [
        [
          '१. बजेट छर्ने राजनीतिक प्रवृत्ति',
          '**कच्ची ट्र्याकको मोह**: प्रत्येक टोलमा डोजर पुर्‍याउने होडमा अत्यावश्यक कृषि करिडोर ग्राभेल र नालीबिना अलपत्र पर्छन् ।',
        ],
        [
          '२. उत्पादन–केन्द्रित सडक नीति',
          'स्थानीय र प्रादेशिक सडक बजेटलाई **कृषि तथा दुग्ध उत्पादन घनत्व** सँग जोडी दुग्ध चिस्यान र तरकारी संकलन केन्द्र पुग्ने सडकलाई पहिले बाह्रैमासे कालोपत्रे/ढलान गर्नुपर्छ ।',
          'सडक नाली सफा राख्न नियमित स्थानीय मर्मत हेरालु (Length Worker) राख्दा सडकको आयु तीन गुणा बढ्छ ।',
        ],
      ],
      conclusion:
        'उत्पादन पकेट जोड्ने नालीसहितका बाह्रैमासे कृषि फिडर सडकले मात्र ग्रामीण यातायात लगानीलाई सार्थक बनाउँछ ।',
    },
    rubric: [
      ['Critiques political earth-track sprawl leaving agro-pockets mudbound', 'भोटमुखी कच्ची ट्र्याकले उत्पादन पकेट बाह्रैमासे बन्न नसकेको देखाएको'],
      ['Recommends production-density paving criteria and drain-clearing workers', 'उत्पादन घनत्व मापदण्ड र मर्मत हेरालु व्यवस्था सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3322',
    subject: 'Smart Power Grids',
    marks: 5,
    sourceTitle: 'NEA Smart Grid & Loss Reduction Plan',
    sourcePath: SO_PDF,
    en: {
      title: 'SCADA Grid Automation & AMI Smart Meters: Cutting Nepal’s 13%+ System Losses',
      question:
        'Every 1% reduction in Nepal Electricity Authority’s technical and non-technical system losses saves over a billion rupees annually. Explain how SCADA substation automation and AMI smart meters drive down losses.',
      introduction:
        'Outdated manual meter reading and unmonitored distribution feeders still hemorrhage electricity across dense urban and border belts.',
      sections: [
        [
          '1. Anatomy of System Losses',
          '**Technical + Hook-Theft Losses**: Undersized distribution cables overheat while undocumented border hooking and meter-tampering go undetected for months.',
        ],
        [
          '2. Smart Grid Deployment',
          'Roll out **Automated Metering Infrastructure (AMI)** across high-consumption and high-loss feeders to flag sudden theft or reverse-wiring anomalies instantly via software.',
          'Connect substations onto central **SCADA Control Rooms** capable of remote fault isolation, shrinking city blackout restoration from hours to minutes.',
        ],
      ],
      conclusion:
        'AMI anomaly analytics and SCADA automated switching plug multi-billion revenue leaks while modernizing grid stability.',
    },
    ne: {
      title: 'SCADA र स्मार्ट मिटर (AMI): विद्युत् प्रणालीको १३% भन्दा बढी चुहावट नियन्त्रण',
      question:
        'नेपाल विद्युत् प्राधिकरणको प्राविधिक र अप्राविधिक चुहावट १% मात्र घटाउँदा वार्षिक एक अर्बभन्दा बढी जोगिन्छ । SCADA र स्मार्ट मिटर (AMI) ले चुहावट र बत्ती जाने समय कसरी घटाउँछ ?',
      introduction:
        'पुरानो म्यानुअल मिटर रिडिङ र अनुगमनहीन वितरण फिडरले गर्दा विद्युत् चोरी तथा प्राविधिक नोक्सानी अझै उच्च छ ।',
      sections: [
        [
          '१. चुहावटको स्वरूप',
          '**प्राविधिक र हुकिङ चुहावट**: कमजोर तारमा ऊर्जा तातेर खेर जाने तथा सीमा क्षेत्र र सहरी बस्तीमा मिटर छलेर हुने चोरी समयमै पत्ता लाग्दैन ।',
        ],
        [
          '२. स्मार्ट ग्रिड प्रविधिको भूमिका',
          'उच्च चुहावट भएका क्षेत्रमा **AMI स्मार्ट मिटर** जडान गर्दा ट्रान्सफर्मर लोड र ग्राहक मिटरबीचको फरक सफ्टवेयरबाट तुरुन्त पत्ता लाग्छ ।',
          'सब–स्टेसनलाई केन्द्रीय **SCADA नियन्त्रण कक्ष** मा जोड्दा फल्ट भएको ठाउँ टाढैबाट छुट्याई केही मिनेटमै बत्ती बाल्न सकिन्छ ।',
        ],
      ],
      conclusion:
        'AMI डेटा विश्लेषण र SCADA स्वचालनले अर्बौँको चुहावट रोक्दै आधुनिक भरपर्दो विद्युत् सेवा सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Separates technical cable losses from meter-tampering/hooking theft', 'प्राविधिक नोक्सानी र हुकिङ/मिटर छली छुट्याएको'],
      ['Explains AMI feeder-balance analytics and SCADA remote fault isolation', 'AMI सन्तुलन जाँच र SCADA स्वचालित फल्ट व्यवस्थापन स्पष्ट पारेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3323',
    subject: 'Green Hydrogen & Fertilizer',
    marks: 10,
    sourceTitle: 'National Green Hydrogen Policy 2080 & Domestic Urea',
    sourcePath: FIN_PDF,
    en: {
      title: 'Green Hydrogen from Spilled Wet-Season Hydro: Viability of Domestic Green Urea Production',
      question:
        'Nepal enacted the Green Hydrogen Policy 2080 amid hopes of ending chronic urea fertilizer shortages using surplus monsoon hydropower. Critically evaluate the capital costs, electrolyzer economics, and niche pathways for green ammonia in Nepal.',
      introduction:
        'Turning free-flowing water and air into nitrogenous fertilizer sounds alluring, yet global electrolyzer economics demand sober engineering math.',
      sections: [
        [
          '1. Economic Realities & Challenges',
          '**Load-Factor Trap**: Electrolysis plants require 85%+ year-round power operation to amortize expensive PEM/alkaline electrolyzers—running only 4 monsoon months ruins unit cost.',
          '**Capex vs Scale**: A commercial 200,000-MT green ammonia plant needs massive cheap base-load electricity (~300 MW) and multi-billion dollar upfront capital.',
        ],
        [
          '2. Pragmatic Phased Roadmap',
          'Avoid premature megaproject debt; launch **Pilot Green Ammonia & Hydrogen Fuel-Cell Buses** coupled with industrial steel/glass decarbonization niches backed by concessional climate finance.',
          'Reserve dedicated **Storage-Hydro Baseload Tariffs** (around NPR 2–3/kWh) to achieve globally competitive green ammonia parity over imported fossil urea.',
          'Prioritize blending domestic bio-organic fertilizers alongside modular pilot electrolyzers until global electrolyzer capex drops 50%.',
        ],
      ],
      conclusion:
        'Green hydrogen urea is strategically sound only when powered by low-tariff year-round storage hydro and concessional green climate bonds rather than 4-month monsoon spill alone.',
    },
    ne: {
      title: 'हरित हाइड्रोजन नीति २०८० र स्वदेशी रासायनिक मल (Green Urea) कारखानाको यथार्थपरक विश्लेषण',
      question:
        'बर्खाको अतिरिक्त जलविद्युत् प्रयोग गरी स्वदेशमै युरिया मल बनाउने लक्ष्यसहित हरित हाइड्रोजन नीति २०८० आएको छ । पुँजीगत लागत, इलेक्ट्रोलाइजर इकोनोमिक्स र व्यावहारिक मार्गचित्रको समालोचनात्मक विश्लेषण गर्नुहोस् ।',
      introduction:
        'पानी र हावाबाट स्वदेशी मल निकाल्ने सपना रणनीतिक भए पनि महँगो इलेक्ट्रोलाइजर प्रविधिमा वर्षैभरि चल्ने सस्तो बिजुलीको गणित अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. आर्थिक र प्राविधिक चुनौती',
          '**लोड–फ्याक्टर पासो**: अर्बौँको इलेक्ट्रोलाइजर कारखाना केवल बर्खाको ४ महिना मात्र चलाउँदा प्रतिटन मलको लागत आयातित मलभन्दा कैयौँ गुणा महँगो पर्छ ।',
          '**ठूलो पुँजी र निरन्तर ऊर्जा**: व्यावसायिक युरिया प्लान्टलाई वर्षभरि करिब ३०० मेगावाट सस्तो आधार–भार बिजुली र विशाल लगानी चाहिन्छ ।',
        ],
        [
          '२. चरणबद्ध व्यावहारिक रणनीति',
          'हचुवामा ठूलो ऋण लिनुको सट्टा सहुलियत हरित जलवायु कोषबाट **पाइलट हरित एमोनिया र हाइड्रोजन बस/उद्योग** बाट सिकाइ सुरु गर्नुपर्छ ।',
          'प्रतितिन २–३ रुपैयाँमा बाह्रै महिना बिजुली दिन सक्ने **जलाशययुक्त आयोजना** सँग जोडेर मात्र व्यावसायिक हरित युरिया प्लान्ट अगाडि बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'चार महिने बर्खे बिजुली होइन, बाह्रै महिना चल्ने जलाशय विद्युत् र सस्तो हरित जलवायु वित्त मिले मात्र नेपालको हरित युरिया परियोजना व्यावसायिक बन्छ ।',
    },
    rubric: [
      ['Critiques 4-month monsoon capacity factor against 85% baseload economics', '४ महिने बर्खे बिजुलीमा महँगो इलेक्ट्रोलाइजर नचल्ने आर्थिक यथार्थ देखाएको'],
      ['Proposes pilot climate-financed plants + storage-hydro baseload tariffs', 'पाइलट हरित परियोजना र जलाशययुक्त सस्तो आधार–भार बिजुली सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3324',
    subject: 'Electrical Manufacturing',
    marks: 5,
    sourceTitle: 'Domestic Electrical Cable & Transformer Standards',
    sourcePath: NS_PDF,
    en: {
      title: 'Upgrading Domestic Cable, Switchgear & Transformer Manufacturing Standards',
      question:
        'Even as Nepal expands its power grid by billions yearly, shoddy uncertified electrical wires spark deadly urban fires while NEA imports high-capacity transformers. How can domestic electrical manufacturing upgrade?',
      introduction:
        'Grid expansion creates natural domestic demand for copper/aluminum conductors, poles, meters, and distribution transformers.',
      sections: [
        [
          '1. Quality & Scale Deficits',
          '**Substandard Household Wires**: Thin undersized copper gauges sold illegally trigger most Kathmandu shop electrical fires, eroding consumer trust in local brands.',
        ],
        [
          '2. Procurement & NS Standards Reform',
          'Enforce **Mandatory NBSM (Nepal Standard) Batch Testing** on all household cables and circuit breakers with criminal penalties for counterfeit copper marks.',
          'Give domestic manufacturers **Multi-Year Rate Contracts & Quality-Linked Preferences** for star-rated amorphous-core low-loss distribution transformers and smart meter assembly.',
        ],
      ],
      conclusion:
        'Strict quality enforcement and multi-year NEA off-take contracts build globally competitive domestic electrical equipment makers.',
    },
    ne: {
      title: 'स्वदेशी विद्युतीय तार, स्विचगियर र ट्रान्सफर्मर उद्योगको गुणस्तर स्तरोन्नति',
      question:
        'नेपालमा विद्युत् प्रसारण विस्तारसँगै कमसल तारका कारण सहरी आगलागी बढ्ने र ठूला ट्रान्सफर्मर आयात गर्नुपर्ने अवस्था छ । स्वदेशी विद्युतीय सामग्री उद्योगको स्तरोन्नति कसरी गर्ने ?',
      introduction:
        'ऊर्जा विकासको अर्बौँ पुँजीगत खर्चले स्वदेशी केबल, पोल, मिटर र ट्रान्सफर्मर कारखानालाई ठूलो आन्तरिक बजार प्रदान गर्छ ।',
      sections: [
        [
          '१. गुणस्तर र स्केलको कमजोरी',
          '**कमसल केबलको जोखिम**: मापदण्डविपरीतका पातलो तामाको तारले सर्ट–सर्किट आगलागी बढाउनुका साथै स्वदेशी उद्योगप्रतिको विश्वास घटाएको छ ।',
        ],
        [
          '२. मानक र खरिद सुधार उपाय',
          'सबै घरायसी तार र ब्रेकरमा **अनिवार्य नेपाल गुणस्तर (NS) ब्याच परीक्षण** र नक्कली चिह्न लगाउनेलाई कडा कारबाही गर्नुपर्छ ।',
          'प्राधिकरणले स्वदेशी उद्योगलाई **बहुवर्षीय खरिद सम्झौता** दिई कम–चुहावट (Amorphous-Core) ट्रान्सफर्मर र स्मार्ट मिटर एसेम्बलीमा सघाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'कडा गुणस्तर अनुगमन र बहुवर्षीय सरकारी खरिद ग्यारेन्टीले नेपाली विद्युतीय उपकरण उद्योगलाई आत्मनिर्भर र निर्यातमुखी बनाउँछ ।',
    },
    rubric: [
      ['Connects substandard copper wiring to urban electrical fires', 'कमसल तारलाई सहरी आगलागी र विश्वास ह्राससँग जोडेको'],
      ['Recommends mandatory NS batch audits and multi-year NEA off-take', 'अनिवार्य एनएस परीक्षण र प्राधिकरणको बहुवर्षीय खरिद सम्झौता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3325',
    subject: 'Import Substitution Industry',
    marks: 5,
    sourceTitle: 'Non-Metallic Mineral & Ceramic Import Substitution',
    sourcePath: FIN_PDF,
    en: {
      title: 'Ceramic Tiles, Float Glass & Sanitaryware: Substituting Housing Construction Imports',
      question:
        'Nepal achieved self-sufficiency in cement and steel rod rolling, yet continues importing almost all ceramic tiles, porcelain sanitaryware, and architectural glass despite abundant clay, silica, and feldspar deposits. Assess how to unlock this cluster.',
      introduction:
        'Recent pioneering tile plants in Bara and Rupandehi demonstrate commercial viability once affordable thermal energy and raw clay quarries align.',
      sections: [
        [
          '1. Barriers Facing Ceramic & Glass Plants',
          '**Clean Thermal Energy & Silica Gaps**: Glass melting and ceramic kilns require continuous clean gas/biomass heat alongside consistent local feldspar and silica sand beneficiation.',
        ],
        [
          '2. Cluster Promotion Policy',
          'Establish **Non-Metallic Clay & Silica Beneficiation Hubs** in Makwanpur/Sindhuli/Dang while guaranteeing stable off-peak electric/bio-pellet kiln tariffs.',
          'Maintain reasonable tariff differential between raw unpolished frit/silica and finished decorative tiles, enforcing **Standardized Durability Labeling** against dumped low-grade imports.',
        ],
      ],
      conclusion:
        'Combining domestic silica-feldspar beneficiation with clean kiln energy unlocks multi-billion rupee construction-material import substitution.',
    },
    ne: {
      title: 'सिरामिक टायल, सेनिटरीवेयर र सिसा उद्योग: निर्माण सामग्री आयात प्रतिस्थापन',
      question:
        'सिमेन्ट र छडमा आत्मनिर्भर भए पनि नेपालले स्वदेशमै माटो, सिलिका र फेल्डस्पार हुँदाहुँदै अर्बौँको टायल, सेनिटरीवेयर र सिसा आयात गरिरहेको छ । यो उद्योग कसरी विस्तार गर्ने ?',
      introduction:
        'बारा र रूपन्देहीमा खुलेका सुरुवाती टायल कारखानाले कच्चा खनिज प्रशोधन र निरन्तर तापीय ऊर्जा पाए स्वदेशी उत्पादन सफल हुने पुष्टि गरिसकेका छन् ।',
      sections: [
        [
          '१. टायल र सिसा उद्योगका अवरोध',
          '**तापीय ऊर्जा र खनिज प्रशोधन कमी**: सिसा पगाल्न र टायल पोल्न निरन्तर स्वच्छ ऊर्जा तथा एकरूपता भएको सिलिका बालुवा र माटो प्रशोधन केन्द्रको अभाव छ ।',
        ],
        [
          '२. प्रवर्द्धन नीति',
          'मकवानपुर, सिन्धुली र दाङमा **सिलिका तथा क्ले बेनिफिसिएसन (शुद्धीकरण) केन्द्र** खोली उद्योगलाई सस्तो ऊर्जा प्याकेज दिनुपर्छ ।',
          'कच्चा रसायन र तयारी टायलबीच उचित भन्सार अन्तर राख्दै कमसल डम्पिङ रोक्ने गुणस्तर मापदण्ड लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वदेशी खनिज शुद्धीकरण र स्वच्छ भट्टी ऊर्जाले निर्माण क्षेत्रको अर्बौँ टायल र सिसा आयात देशभित्रै रोक्छ ।',
    },
    rubric: [
      ['Notes cement/rebar self-sufficiency vs 90%+ tile/glass import gap', 'सिमेन्ट–छड आत्मनिर्भरता तर टायल–सिसा आयातको खाडल देखाएको'],
      ['Suggests silica/clay beneficiation hubs and anti-dumping quality norms', 'सिलिका शुद्धीकरण केन्द्र र गुणस्तर मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3326',
    subject: 'Disaster-Ready Bridges',
    marks: 5,
    sourceTitle: 'National Bridge & Trail Suspension Engineering',
    sourcePath: GEO_PDF,
    en: {
      title: 'Strategic Bailey Bridge Stockpiling & Trail-Bridge Expertise Across Monsoon Nepal',
      question:
        'Every monsoon, landslides and glacial/cloudburst floods sweep away vital highway bridges, severing entire districts for weeks. How should Nepal organize pre-positioned Bailey bridge stockpiles and modular engineering?',
      introduction:
        'Nepal leads the world in rural suspension trail-bridge engineering (*Helvetas/DoLI* legacy), yet lags badly in rapid post-disaster vehicular bridging.',
      sections: [
        [
          '1. Slow Emergency Reconnection',
          '**Post-Flood Procurement Delays**: Calling emergency tenders for Bailey bridges *after* a highway bridge collapses in July leaves districts isolated through Dashain.',
        ],
        [
          '2. Pre-Positioned Modular Bridging',
          'Maintain **Provincial Bailey & Modular Steel Bridge Depots** at Itahari, Hetaunda, Pokhara, Surkhet, and Attariya pre-stocked with standardized spans and launching cranes.',
          'Train **Nepali Army & Department of Roads Rapid-Bridging Battalions** for 72-hour emergency installation while scaling domestic high-tensile steel truss fabrication.',
        ],
      ],
      conclusion:
        'Pre-stocked provincial Bailey bridge depots turn weeks of monsoon highway isolation into 72-hour tactical reconnections.',
    },
    ne: {
      title: 'बर्खे बाढीपछिको द्रुत जडानका लागि बेलीब्रिज भण्डारण र मोड्युलर पुल रणनीति',
      question:
        'प्रत्येक बर्खामा बाढीले राजमार्गका पुल बगाउँदा महिनौँसम्म जिल्लाहरू सम्पर्कविहीन हुन्छन् । आपत्कालीन यातायात सुचारु गर्न प्रादेशिक बेलीब्रिज भण्डारण र प्रविधि कसरी व्यवस्थित गर्ने ?',
      introduction:
        'नेपाल झोलुङ्गे पुल प्रविधिमा विश्वमै अग्रणी भए पनि विपद्पछि गाडी गुड्ने अस्थायी मोटरेबल पुल छिटो जोड्न अझै चुकिरहेको छ ।',
      sections: [
        [
          '१. विपद्पछिको ढिलासुस्ती',
          '**घटनापछि खरिद प्रक्रिया**: पुल बगेपछि मात्र बेलीब्रिज किन्ने र ठेक्का लगाउने प्रचलनले दसैँसम्म राजमार्ग बन्द हुने अवस्था आउँछ ।',
        ],
        [
          '२. पूर्व–भण्डारण र द्रुत जडान योजना',
          'इटहरी, हेटौँडा, पोखरा, सुर्खेत र अत्तरियामा मानकीकृत **प्रादेशिक बेलीब्रिज तथा मोड्युलर स्टिल ट्रस डिपो** तयारी हालतमा राख्नुपर्छ ।',
          'नेपाली सेना र सडक विभागको संयुक्त **७२ घण्टे द्रुत पुल जडान इकाइ** परिचालन गरी स्वदेशमै पुल ट्रस निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रदेशमै पूर्व–भण्डारित बेलीब्रिज र प्रशिक्षित द्रुत जडान टोलीले बाढीले बगाएका राजमार्ग ७२ घण्टाभित्रै जोड्न सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Critiques reactive post-flood Bailey procurement causing months of isolation', 'बाढीपछि मात्र खरिद सुरु गर्दा महिनौँ नाका थुनिने कमजोरी देखाएको'],
      ['Proposes 5 provincial Bailey depots and 72-hour Army-DoR installation units', 'प्रादेशिक डिपो र ७२ घण्टे द्रुत जडान संयन्त्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3327',
    subject: 'Highway Maintenance',
    marks: 5,
    sourceTitle: 'Road Asset Management & Axle-Load Enforcement',
    sourcePath: SO_PDF,
    en: {
      title: 'Ending Premature Highway Failure: Weigh-in-Motion Axle Controls & Highway Rest Stops',
      question:
        'Brand-new blacktop highways in Nepal crumble into ruts within two years because overloaded tippers haul double legal axle weights. Propose enforceable axle-load governance and trucker welfare amenities.',
      introduction:
        'According to pavement engineering (the Fourth Power Law), doubling a truck’s axle load inflicts **16 times** the structural road damage.',
      sections: [
        [
          '1. Why Overloading Destroys Public Assets',
          '**Manual Checkpost Bribery**: Static roadside police checks are easily bypassed via tip-offs or bribes, allowing 30-ton gravel tippers onto 12-ton feeder highways.',
        ],
        [
          '2. Automated Enforcement & Driver Amenities',
          'Install **Automated High-Speed Weigh-in-Motion (WIM) Sensors** embedded inside highway asphalt coupled with automatic e-challan fines against quarry owners and fleet consignors—not just poor drivers.',
          'Construct PPP **Highway Rest Plazas** every 100 km offering clean toilets, secure truck parking, sleeper bays, and mandatory fatigue-break enforcement.',
        ],
      ],
      conclusion:
        'Automated WIM sensors penalizing overloaded freight owners stop early asphalt collapse while dignified rest stops curb deadly driver fatigue.',
    },
    ne: {
      title: 'अतिभारित (Overloaded) टिप्परबाट राजमार्ग जोगाउने उपाय: स्वचालित तौलकाँटा र चालक विश्रामस्थल',
      question:
        'नयाँ कालोपत्रे सडक दुई वर्षमै भत्किनुको मुख्य कारण क्षमताभन्दा दोब्बर लोड बोक्ने टिप्पर र ट्रक हुन् । भारवहन नियमन र राजमार्ग विश्रामस्थल कसरी लागू गर्ने ?',
      introduction:
        'इन्जिनियरिङको ‘फोर्थ पावर ल’ अनुसार सवारीको एक्सल भार दोब्बर हुँदा सडकमा हुने क्षति १६ गुणा बढ्छ, जसले अर्बौँको कालोपत्रे नष्ट गरिरहेको छ ।',
      sections: [
        [
          '१. म्यानुअल जाँचको विफलता',
          '**मिलेमतो र छली**: प्रहरी चौकीको म्यानुअल तौल जाँच छलेर खानी र भन्सारबाट दोब्बर भारी बोक्ने गाडी निर्बाध गुडिरहेका छन् ।',
        ],
        [
          '२. स्वचालित प्रविधि र विश्राम सुधार',
          'सडकभित्रै **स्वचालित वे–इन–मोसन (WIM) सेन्सर** राखी ओभरलोड पाइएमा चालकमात्र होइन, खानी र ढुवानी मालिकलाई सिधै ई–जरिवाना र अनलोड अनिवार्य गर्नुपर्छ ।',
          'प्रत्येक १०० किमीमा स्वच्छ शौचालय, सुरक्षित पार्किङ र चालक आराम कक्षसहितको **राजमार्ग रेस्ट–स्टप** निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित भार मापनले सडकको आयु जोगाउँछ भने व्यवस्थित विश्रामस्थलले चालकको थकानजन्य सवारी दुर्घटना घटाउँछ ।',
    },
    rubric: [
      ['Applies Fourth-Power axle damage logic and critiques manual checkpost bribes', 'एक्सल भारको १६ गुणा क्षति र म्यानुअल जाँचको मिलेमतो देखाएको'],
      ['Proposes automated WIM e-challans on owners plus 100km rest plazas', 'स्वचालित तौल सेन्सर र राजमार्ग विश्रामस्थल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3328',
    subject: 'Mega-Project Governance',
    marks: 10,
    sourceTitle: 'Hydropower Development Policy & Technology Transfer',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing Local-Content & Genuine Technology Transfer in Mega-Hydropower EPC Contracts',
      question:
        'Foreign contractors build Nepal’s largest hydropower and tunnel megaprojects using imported engineers, imported rebar/cement tolerances, and imported O&M crews—leaving zero domestic institutional capability behind. How can EPC procurement enforce genuine technology transfer?',
      introduction:
        'Without deliberate localization rules, Nepal builds 5,000 MW of projects while remaining perpetually dependent on foreign designers and tunnel specialists.',
      sections: [
        [
          '1. Causes of Hollow EPC Delivery',
          '**Turnkey Enclaves**: Foreign EPC winners treat Nepali engineers strictly as translation clerks and liaison officers while key structural design, geological modeling, and electromechanical commissioning stay overseas.',
        ],
        [
          '2. Binding Localization & Knowledge Transfer Clauses',
          'Mandate **Joint-Venture Design & Shadow-Engineering Quotas** requiring at least 30% of engineering, CAD modeling, and senior site supervision roles be staffed by licensed Nepali engineers.',
          'Tie foreign contractor performance-bond release to **Documented As-Built CAD Handover, Nepali O&M Certification & Local Fabricator Subcontracts** for penstocks and steel trusses.',
          'Require **Domestic Material Preference** wherever Nepali cement, cable, and steel pass accredited third-party lab testing.',
        ],
      ],
      conclusion:
        'Embedding verifiable Nepali engineering mentorship and local supply quotas inside EPC contracts turns every megaproject into a national capability academy.',
    },
    ne: {
      title: 'ठूला जलविद्युत् र सुरुङ ईपीसी (EPC) ठेक्कामा स्वदेशी सहभागिता र वास्तविक प्रविधि हस्तान्तरण',
      question:
        'ठूला आयोजना विदेशी ठेकेदारले बनाउँदा मुख्य इन्जिनियरिङ डिजाइन र सञ्चालन सीपसमेत बाहिरै रहने र स्वदेशी क्षमता नबढ्ने समस्या छ । ईपीसी खरिदमा प्रविधि हस्तान्तरण कसरी बाध्यकारी बनाउने ?',
      introduction:
        'नेपाली इन्जिनियरलाई केवल दोभासे वा समन्वयकर्तामा सीमित राख्ने ठेक्का प्रणालीले मेगावाट थपे पनि देशभित्र प्राविधिक आत्मनिर्भरता जन्माउन सकेको छैन ।',
      sections: [
        [
          '१. एकतर्फी ईपीसी प्रणालीका कमजोरी',
          '**बन्द प्रविधि**: डिजाइन, टनेलिङ र इलेक्ट्रो–मेकानिकल कमिसनिङ विदेशी टोलीले मात्र गरेर हिँड्दा मर्मतका लागि फेरि विदेशी नै गुहार्नुपर्ने अवस्था छ ।',
        ],
        [
          '२. बाध्यकारी प्रविधि हस्तान्तरण प्रावधान',
          'ठेक्कामै कम्तीमा **३०% डिजाइन र वरिष्ठ साइट सुपरीवेक्षणमा नेपाली इन्जिनियरको सह–संलग्नता (Shadow Engineering)** अनिवार्य गर्नुपर्छ ।',
          'अन्तिम धरौटी फुकुवा गर्नुअघि पूर्ण **डिजिटल As-Built डिजाइन हस्तान्तरण र नेपाली सञ्चालन टोली प्रमाणीकरण** अनिवार्य सर्त बनाउनुपर्छ ।',
          'मानक प्रयोगशालाबाट पास भएका स्वदेशी सिमेन्ट, डन्डी, केबल र फलाम वर्कसपको निश्चित उप–ठेक्का हिस्सा सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बाध्यकारी सह–डिजाइन कोटा र स्वदेशी सामग्री प्रयोग सर्तले हरेक ठूला आयोजनालाई नेपाली इन्जिनियरिङ क्षमता विकासको पाठशाला बनाउँछ ।',
    },
    rubric: [
      ['Critiques turnkey foreign enclaves sidelining Nepali design engineers', 'विदेशी ठेक्काले नेपाली इन्जिनियरलाई डिजाइनबाट बाहिर राख्ने कमजोरी देखाएको'],
      ['Proposes 30% shadow-engineering quotas and bond-linked CAD/O&M transfer', '३०% सह–इन्जिनियरिङ कोटा र धरौटीसम्बद्ध प्रविधि हस्तान्तरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3329',
    subject: 'Zero-Emission Logistics',
    marks: 5,
    sourceTitle: 'Green Freight & Urban Courier Electrification',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Electrifying Urban Last-Mile Delivery Vans, Garbage Trucks & E-Commerce Fleets',
      question:
        'Booming urban e-commerce, wholesale distribution, and municipal garbage fleets rely heavily on smoky old diesel pickups inside residential lanes. Propose a clean urban delivery transition.',
      introduction:
        'Short predictable daily routes under 120 km with overnight depot parking make commercial delivery vans and garbage trucks ideal early candidates for electrification.',
      sections: [
        [
          '1. High-Pollution Exposure in Narrow Lanes',
          '**Low-Speed Diesel Soots**: Idling municipal refuse trucks and morning delivery vans emit concentrated carcinogenic diesel particulates right at nose height inside dense *Toles*.',
        ],
        [
          '2. Fleet Electrification Playbook',
          'Mandate **100% Electric Light Commercial Vehicles (e-LCVs)** in new municipal waste tenders alongside concessional green financing for corporate beverage, dairy, and e-commerce vans.',
          'Restrict daytime delivery hours in heritage cores exclusively to silent zero-emission electric vans and cargo e-trikes.',
        ],
      ],
      conclusion:
        'Electrifying predictable stop-and-go city delivery and waste fleets cuts street-level diesel soot immediately.',
    },
    ne: {
      title: 'सहरी डेलिभरी भ्यान, फोहोर बोक्ने गाडी र इ–कमर्स बेडाको विद्युतीकरण',
      question:
        'सहरका साँघुरा गल्लीमा बिहानै फोहोर उठाउने र सामान पुर्‍याउने पुराना डिजेल पिकअपले अत्यधिक धुवाँ र ध्वनि प्रदूषण गरिरहेका छन् । अन्तिम–माइल ढुवानीको विद्युतीकरण रणनीति लेख्नुहोस् ।',
      introduction:
        'दैनिक निश्चित १२० किमीभित्रै चल्ने र राति डिपोमा पार्क हुने डेलिभरी भ्यान तथा फोहोरका गाडीहरू विद्युतीकरणका लागि सबैभन्दा उपयुक्त क्षेत्र हुन् ।',
      sections: [
        [
          '१. टोल–गल्लीमा डिजेल धुवाँको असर',
          '**कम गति र उच्च कालो धुवाँ**: घरआँगनमै रोकिएर चल्ने फोहोर ट्रक र दूध–तरकारी भ्यानको डिजेल धुवाँले बालबालिका र ज्येष्ठ नागरिकमा श्वासप्रश्वास रोग बढाएको छ ।',
        ],
        [
          '२. स्वच्छ ढुवानी रूपान्तरण उपाय',
          'सबै नगरपालिकाको नयाँ फोहोर संकलन ठेक्कामा **शतप्रतिशत विद्युतीय सवारी** अनिवार्य गरी इ–कमर्स र डेरी भ्यानलाई सस्तो हरित कर्जा दिनुपर्छ ।',
          'सम्पदा क्षेत्र र भित्री सहरमा दिउँसोको समयमा शून्य–उत्सर्जन विद्युतीय भ्यान र कार्गो इ–ट्राइकलाई मात्र प्रवेश दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'निश्चित रुटमा गुड्ने डेलिभरी र फोहोर गाडीलाई विद्युतीय बनाउँदा भित्री सहरको वायु गुणस्तर र ध्वनि शान्ति तुरुन्त सुध्रिन्छ ।',
    },
    rubric: [
      ['Notes short 120km depot-based routes make delivery/waste vans ideal for EVs', 'निश्चित रुट र रात्रि पार्किङले डेलिभरी भ्यान ईभीका लागि उपयुक्त हुने देखाएको'],
      ['Proposes EV municipal waste tenders and heritage-core zero-emission zones', 'नगर फोहोर ठेक्कामा ईभी अनिवार्यता र सम्पदा क्षेत्रमा शून्य–उत्सर्जन क्षेत्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3330',
    subject: 'Geo-Energy & Critical Minerals',
    marks: 5,
    sourceTitle: 'Department of Mines & Geology Geothermal & Critical Mineral Mapping',
    sourcePath: GEO_PDF,
    en: {
      title: 'Exploring Geothermal Hot Springs & Critical Minerals (Lithium/REE) in the Nepal Himalayas',
      question:
        'Over 30 natural geothermal hot springs (*Tatopani*) bubble along Nepal’s Himalayan thrusts while global demand surges for lithium and rare-earth elements (REEs). Evaluate the scientific potential and environmental caution needed.',
      introduction:
        'Young active Himalayan tectonics harbor untapped thermal reservoirs and pegmatite mineral veins alongside ultra-fragile mountain ecosystems.',
      sections: [
        [
          '1. Scientific Potential',
          '**Direct Geothermal Heat**: Springs at Jumla, Myagdi, Sindhupalchok, and Mustang can power greenhouse heating, fruit/herb drying, aquaculture, and boutique wellness tourism immediately without risky mega-drilling.',
          '**Critical Mineral Mapping**: Airborne geophysical surveys can verify whether Himalayan pegmatites hold commercial lithium, graphite, or cobalt.',
        ],
        [
          '2. Precautionary Governance',
          'Enforce strict **Seismic-Impact & Sacred-Spring Protections** before any deep geothermal borehole or high-altitude extraction, avoiding irreversible damage to fragile mountain watersheds.',
        ],
      ],
      conclusion:
        'Low-impact direct geothermal heating for alpine greenhouses and rigorous geophysical mapping balance clean innovation with Himalayan fragility.',
    },
    ne: {
      title: 'हिमाली भू–तापीय (Geothermal) तातोपानी र क्रिटिकल खनिज (लिथियम/REE) को सम्भावना र सतर्कता',
      question:
        'नेपालको हिमाली फल्ट क्षेत्रमा ३० भन्दा बढी प्राकृतिक तातोपानीका मुहान छन् भने विश्वमा लिथियम जस्ता खनिजको माग बढ्दो छ । वैज्ञानिक सम्भावना र वातावरणीय सतर्कता मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'सक्रिय हिमाली भू–बनोटमा भू–तापीय ऊर्जा र पेग्माटाइट खनिजको सम्भावनासँगै अत्यन्तै संवेदनशील पारिस्थितिक जोखिम पनि गाँसिएको छ ।',
      sections: [
        [
          '१. वैज्ञानिक र आर्थिक सम्भावना',
          '**प्रत्यक्ष तापीय उपयोग**: म्याग्दी, जुम्ला, सिन्धुपाल्चोक र मुस्ताङका तातोपानी ऊर्जाबाट हरितगृह तताउने, जडीबुटी सुकाउने र स्वास्थ्य पर्यटन चलाउन सकिन्छ ।',
          '**भू–भौतिक सर्वेक्षण**: आधुनिक हवाई र भू–सर्वेक्षणबाट हिमाली चट्टानमा लिथियम, ग्रेफाइट र दुर्लभ खनिजको वैज्ञानिक तथ्याङ्क संकलन गर्न सकिन्छ ।',
        ],
        [
          '२. वातावरणीय पूर्वसतर्कता',
          'अत्यन्त संवेदनशील हिमाली जलाधार र भूकम्पीय जोखिम क्षेत्रमा गहिरो ड्रिलिङ वा खानी खोल्नुअघि **कडा वातावरणीय र सांस्कृतिक सुरक्षा मूल्याङ्कन** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष तापीय कृषि उपयोग र वैज्ञानिक खनिज नक्साङ्कनले संवेदनशील हिमाली वातावरण नबिगारी नयाँ हरित अवसर खोल्छ ।',
    },
    rubric: [
      ['Highlights direct geothermal greenhouse/drying uses at Tatopani belts', 'तातोपानीबाट हरितगृह तताउने र जडीबुटी सुकाउने प्रत्यक्ष लाभ देखाएको'],
      ['Emphasizes geophysical REE surveys alongside seismic/watershed safeguards', 'वैज्ञानिक सर्वेक्षणसँगै भूकम्पीय र जलाधार सुरक्षाको सतर्कता औँल्याएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3331',
    subject: 'SME Clusters',
    marks: 5,
    sourceTitle: 'Nepal Footwear Manufacturers Association & SME Clusters',
    sourcePath: NS_PDF,
    en: {
      title: 'Protecting Domestic Footwear & Leather SMEs Against Under-Invoiced Dumping',
      question:
        'Nepal’s domestic footwear cluster employs tens of thousands and meets ~60% of local demand, yet faces severe pressure from under-invoiced imported shoes and raw-sole duty penalties. How can policy boost domestic scale?',
      introduction:
        'Labor-intensive footwear manufacturing is one of Nepal’s rare industrial bright spots capable of competing regionally with fair customs treatment.',
      sections: [
        [
          '1. Pressures on Local Shoe Makers',
          '**Customs Under-Invoicing**: Imported synthetic shoes declared at unrealistically tiny reference values evade true VAT/duties while drowning domestic factories.',
          '**Input Duty Friction**: High duties on polyurethane granules, adhesives, and automated injection molds raise Nepali factory unit costs.',
        ],
        [
          '2. Cluster Defense & Export Scaling',
          'Enforce **Strict WTO-Compliant Reference Valuation & QR Excise Stamps** on imported footwear to crush border under-invoicing.',
          'Grant **Zero-Duty Mold Imports**, establish a shared **Footwear Design & Last-Making Institute**, and pair leather tanneries with Birgunj/Bhairahawa effluent treatment.',
        ],
      ],
      conclusion:
        'Crushing customs under-invoicing and lowering input mold costs helps Nepali footwear expand from domestic shelves into regional exports.',
    },
    ne: {
      title: 'स्वदेशी जुत्ता–चप्पल र छाला उद्योग संरक्षण: न्यून बीजकीकरण नियन्त्रण र प्रविधि सुधार',
      question:
        'हजारौँलाई रोजगारी दिने नेपाली जुत्ता–चप्पल उद्योगले ६०% आन्तरिक माग धाने पनि भन्सारको न्यून बीजकीकरण (Under-invoicing) र कच्चा पदार्थको करले मार खाएको छ । उद्योग विस्तारका उपाय लेख्नुहोस् ।',
      introduction:
        'श्रम–सघन जुत्ता–चप्पल उद्योग उचित भन्सार सुरक्षा र डिजाइन प्रविधि पाएमा निर्यातयोग्य स्तरमा उक्लन सक्ने प्रमुख स्वदेशी क्षेत्र हो ।',
      sections: [
        [
          '१. स्वदेशी उद्योगका मुख्य समस्या',
          '**न्यून बीजकीकरण**: विदेशबाट आउने सस्ता जुत्ता भन्सारमा अत्यन्त कम मूल्य घोषणा गरी कर छली हुँदा स्वदेशी उद्योग प्रतिस्पर्धामा टिक्न गाह्रो भएको छ ।',
          '**कच्चा सामग्री र मोल्ड कर**: सोल दाना, गम र स्वचालित मोल्ड आयातमा लाग्ने करले स्वदेशी उत्पादन महँगिएको छ ।',
        ],
        [
          '२. संरक्षण र निर्यात प्रवर्द्धन उपाय',
          'आयातित जुत्तामा **वास्तविक सन्दर्भ मूल्य र डिजिटल ट्र्याकिङ** कडा पारी न्यून बीजकीकरण नियन्त्रण गर्नुपर्छ ।',
          'आधुनिक **मोल्ड आयातमा भन्सार छुट**, साझा जुत्ता डिजाइन केन्द्र स्थापना र छाला प्रशोधनमा फोहोर प्रशोधन प्लान्ट जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भन्सार चुहावट नियन्त्रण र मोल्ड प्रविधिमा सहुलियतले स्वदेशी जुत्ता उद्योगलाई आन्तरिक बजारबाट क्षेत्रीय निर्यातमा पुर्‍याउँछ ।',
    },
    rubric: [
      ['Diagnoses customs under-invoicing and high mold/sole-granule duties', 'भन्सार न्यून बीजकीकरण र कच्चा पदार्थ/मोल्ड करको समस्या देखाएको'],
      ['Proposes strict reference valuation, duty-free molds, and design institute', 'सन्दर्भ मूल्य कडाइ, मोल्ड छुट र साझा डिजाइन केन्द्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3332',
    subject: 'Packaging & Recycling',
    marks: 5,
    sourceTitle: 'Circular Packaging & Domestic Paper Recycling',
    sourcePath: NS_PDF,
    en: {
      title: 'Domestic Kraft Paper & Corrugated Packaging Mills: Ending Waste-Paper Export Irony',
      question:
        'Nepali *Kabadi* collectors bale tons of waste cardboard and export it to India, only for Nepali biscuit, noodle, and e-commerce firms to import finished corrugated cartons back. How can Nepal close this recycling loop?',
      introduction:
        'Exporting scrap wastepaper and re-importing finished cardboard cartons forfeits industrial jobs, value-added taxes, and freight costs twice.',
      sections: [
        [
          '1. Causes of the Broken Loop',
          '**Power & Scale Hurdles**: Old domestic paper mills shut down over past load-shedding while small *Kabadi* yards lack balers and clean wastewater-treated kraft clusters.',
        ],
        [
          '2. Circular Paper-Mill Revival',
          'Restrict raw scrap-cardboard export parity via modest export duties while granting **Wet-Season Hydro Discounts & Effluent Treatment Co-Financing** to modern closed-loop kraft paper mills.',
          'Upgrade informal urban *Kabadi* waste-pickers into registered **Municipal Sorting Cooperatives** supplying clean sorted fiber directly to domestic mills.',
        ],
      ],
      conclusion:
        'Modern closed-loop recycling mills fueled by sorted urban paper and cheap hydro turn waste cartons into self-reliant export packaging.',
    },
    ne: {
      title: 'स्वदेशी क्राफ्ट पेपर र प्याकेजिङ उद्योग: रद्दी कागज निर्यात गरी कार्टुन आयात गर्ने विडम्बनाको अन्त्य',
      question:
        'नेपालका कवाडी संकलकले पुराना कार्टुन भारत पठाउँछन् अनि स्वदेशी चाउचाउ र बिस्कुट उद्योगले महँगोमा तयारी कार्टुन आयात गर्छन् । कागज पुनःचक्रणको यो शृङ्खला देशभित्रै कसरी पूरा गर्ने ?',
      introduction:
        'कच्चा रद्दी कागज सस्तोमा बाहिर पठाएर तयारी प्याकेजिङ कार्टुन किन्नु दोहोरो ढुवानी र औद्योगिक रोजगारीको क्षति हो ।',
      sections: [
        [
          '१. शृङ्खला टुट्नुका कारण',
          '**ऊर्जा र प्रविधि अभाव**: विगतको लोडसेडिङले पुराना कागज मिल बन्द भए र हाल बन्द–लुप पानी प्रशोधनसहितका आधुनिक रिसाइक्लिङ प्लान्ट कम छन् ।',
        ],
        [
          '२. चक्रीय कागज मिल पुनरुत्थान',
          'रद्दी कागज निकासीमा नियन्त्रण र स्वदेशमा **बन्द–लुप पानी प्रशोधनसहितका क्राफ्ट पेपर मिल** लाई बर्खे सस्तो विद्युत् र प्रविधि छुट दिनुपर्छ ।',
          'अनौपचारिक कवाडी श्रमिकलाई **नगर पुनःप्रयोग सहकारी** मा आबद्ध गरी सफा र वर्गीकृत कागज सिधै स्वदेशी मिलमा पठाउने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सहरको रद्दी कागजलाई सस्तो जलविद्युत्बाट स्वदेशमै कार्टुनमा बदल्दा प्याकेजिङ उद्योग आत्मनिर्भर भई सफाइ श्रमिकको आय समेत बढ्छ ।',
    },
    rubric: [
      ['Highlights irony of exporting waste cartons and re-importing finished boxes', 'रद्दी कागज निर्यात र तयारी कार्टुन आयातको विरोधाभास देखाएको'],
      ['Proposes closed-loop kraft mills, hydro discounts, and Kabadi cooperatives', 'बन्द–लुप पेपर मिल, विद्युत् छुट र कवाडी सहकारी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3333',
    subject: 'Dry Port Network',
    marks: 5,
    sourceTitle: 'Chobhar & Regional Dry Ports Strategic Assessment',
    sourcePath: FIN_PDF,
    en: {
      title: 'Turning Underutilized Chobhar Dry Port & Dodhara-Chandani ICD into Functional Trade Hubs',
      question:
        'Built at huge cost inside Kathmandu Valley, the Chobhar Dry Port operates mostly as a parking lot while the far-west Dodhara-Chandani ICD awaits completion. How can Nepal integrate Chobhar into active supply chains?',
      introduction:
        'A dry port sitting hours away from border highways without fast customs bonding or export consolidation zones struggles to justify double truck unloading.',
      sections: [
        [
          '1. Why Chobhar Struggles',
          '**Double-Handling Penalty**: Trucks cleared already at Birgunj refuse to stop again at Chobhar, while unfinished Kathmandu–Terai Fast Track leaves heavy trailers crawling narrow curves.',
        ],
        [
          '2. Functional Repositioning',
          'Reposition Chobhar immediately as a **Bonded E-Commerce, Courier, Air-Cargo Consolidation & Export Exhibition Hub** serving carpets, pashmina, handicrafts, and electronics.',
          'Allow **Through-Sealed Bonded Transit** from Birgunj/Tatopani straight to Chobhar customs without double border inspection until the Fast Track opens.',
        ],
      ],
      conclusion:
        'Repositioning Chobhar as an export consolidation and bonded inland hub unlocks idle public infrastructure prior to Fast-Track completion.',
    },
    ne: {
      title: 'चोभार सुक्खा बन्दरगाह र दोधारा–चाँदनी ICD को प्रभावकारी उपयोग र रणनीतिक पुनःसंयोजन',
      question:
        'ठूलो लागतमा बनेको चोभार सुक्खा बन्दरगाह पार्किङ जस्तै बन्नुका कारण विश्लेषण गरी फास्ट–ट्र्याक नबन्दासम्म र त्यसपछि यसलाई सक्रिय व्यापार हबमा कसरी रूपान्तरण गर्ने ?',
      introduction:
        'सीमानाकामै जाँचपास भइसकेका ट्रक चोभारमा फेरि नरोकिने र बन्डेड सुविधा सक्रिय नहुँदा काठमाडौँको सुक्खा बन्दरगाह उपयोगविहीन जस्तै बनेको छ ।',
      sections: [
        [
          '१. चोभार नचल्नुका कारण',
          '**दोहोरो लोड–अनलोड र बाटो**: वीरगञ्जमै जाँचपास सकिएपछि व्यवसायीले चोभारमा फेरि उतार्न नचाहनु र फास्ट–ट्र्याक नबन्दा ठूला गाडी आउन कठिन हुनु मुख्य कारण हुन् ।',
        ],
        [
          '२. रणनीतिक पुनःसञ्चालन उपाय',
          'चोभारलाई तत्काल **निर्यात एकीकरण, कार्पेट–पस्मिना–हस्तकला कन्सोलिडेसन, इ–कमर्स र बन्डेड कुरियर हब** का रूपमा प्रयोग गर्नुपर्छ ।',
          'वीरगञ्ज र तातोपानीबाट आउने कन्टेनरलाई नाकामा नखोली **सिलबन्दी बन्डेड पारवहन** मार्फत सिधै चोभारमा भन्सार जाँचपास गर्ने व्यवस्था लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सिलबन्दी बन्डेड पारवहन र निर्यात कन्सोलिडेसन हबका रूपमा विकास गर्दा चोभार बन्दरगाह तत्काल उत्पादनशील बन्छ ।',
    },
    rubric: [
      ['Identifies double-handling deterrent and pending Fast Track link', 'नाकामै जाँचपासपछिको दोहोरो खर्च र फास्ट–ट्र्याक ढिलाइ औँल्याएको'],
      ['Proposes direct Birgunj-to-Chobhar bonded transit and export consolidation hub', 'सीधै बन्डेड पारवहन र निर्यात एकीकरण हब सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3334',
    subject: 'Maritime Access',
    marks: 5,
    sourceTitle: 'Nepal Ship Office & Sea-Access Trade Economics',
    sourcePath: FED_PDF,
    en: {
      title: 'Landlocked Sea-Access: Pragmatic Container Leasing vs Symbolic National Shipping Dreams',
      question:
        'Following revival of the Nepal Ship Office, debate centers on whether landlocked Nepal should buy ocean vessels or focus on coastal terminal slots and inland river barges. Offer an economically grounded assessment.',
      introduction:
        'Global ocean freight is dominated by massive mega-alliance container lines where single-ship sovereign ventures bleed subsidies.',
      sections: [
        [
          '1. Economic Case Against Buying Ocean Liners',
          '**Scale & Port Fees**: Owning 1–2 ocean ships cannot compete with 20,000-TEU Maersk/MSC schedules and exposes taxpayers to cyclical maritime bankruptcies.',
        ],
        [
          '2. High-Return Sea-Access Priorities',
          'Lease **Dedicated Berth/Warehouse Slots** for Nepali cargo at Haldia, Paradip, and Dhamra ports plus **Inland National Waterway-1 (Ganga) Barge Links** connecting Kalughat/Sahibganj closer to Nepal’s border.',
          'Build domestic **Freight-Forwarder Insurance & Sovereign-Owned Container Pools** reducing demurrage dependency on foreign liners.',
        ],
      ],
      conclusion:
        'Dedicated coastal port yards, river-barge links, and Nepali-owned containers deliver real maritime savings without risky ocean-liner debt.',
    },
    ne: {
      title: 'भूपरिवेष्टित नेपालको समुद्री पहुँच: प्रतीकात्मक पानीजहाज कि समर्पित पोर्ट–स्लट र कन्टेनर पूल ?',
      question:
        'नेपाल पानीजहाज कार्यालयको चर्चाबीच भूपरिवेष्टित नेपालले आफ्नै समुद्री जहाज किन्नु उपयुक्त हुन्छ कि तटीय बन्दरगाहमा समर्पित स्लट, नदी बार्ज र कन्टेनर स्वामित्वमा जोड दिनुपर्छ ? आर्थिक विश्लेषण गर्नुहोस् ।',
      introduction:
        'विश्व समुद्री ढुवानीमा विशाल बहुराष्ट्रिय कम्पनीको वर्चस्व रहेको बेला व्यावहारिक पारवहन बचत केमा छ भनी तौल्नु आवश्यक छ ।',
      sections: [
        [
          '१. समुद्री जहाज खरिदको अव्यावहारिकता',
          '**स्केल र घाटाको जोखिम**: एक–दुईवटा जहाज किनेर विश्वव्यापी नेटवर्कसँग प्रतिस्पर्धा गर्न सकिँदैन र सञ्चालन घाटा करदाताको टाउकोमा पर्न सक्छ ।',
        ],
        [
          '२. उच्च प्रतिफलका समुद्री पहुँच प्राथमिकता',
          'हल्दिया, पारादिप र धामरा बन्दरगाहमा **नेपालका लागि समर्पित बर्थ/गोदाम स्लट भाडामा** लिने र गङ्गा नदीको कालुघाट/साहिबगञ्जसम्म **रिवर–बार्ज** ढुवानी जोड्ने नीति प्रभावकारी हुन्छ ।',
          'नेपाली कन्टेनर पूल र फ्रेट फरवार्डिङ बीमा बलियो बनाई विदेशी सिपिङ लाइनको एकाधिकार तोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'समुद्री जहाज किन्नुभन्दा समर्पित बन्दरगाह गोदाम, गङ्गा नदी बार्ज र स्वदेशी कन्टेनर पूल निर्माणले वास्तविक ढुवानी लागत घटाउँछ ।',
    },
    rubric: [
      ['Critiques capital risk of 1-2 sovereign ocean vessels vs global alliances', '१–२ वटा समुद्री जहाज किन्नुको आर्थिक अव्यावहारिकता देखाएको'],
      ['Advocates dedicated coastal berth leases, Ganga river barges, and container pools', 'तटीय बन्दरगाह स्लट, नदी बार्ज र स्वदेशी कन्टेनर पूल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3335',
    subject: 'Spatial Industrial Planning',
    marks: 10,
    sourceTitle: 'National Spatial Framework & Economic Corridors',
    sourcePath: FED_PDF,
    en: {
      title: 'Integrating North–South Growth Corridors with Industrial Parks & Urban Containment',
      question:
        'Unplanned ribbon-strip factories and concrete slums sprawl chaotically along Nepal’s East–West and North–South highways, devouring prime farmland and overloading drainage. Design an integrated Economic Corridor spatial strategy.',
      introduction:
        'Highways alone spur ugly ribbon sprawl unless paired with planned industrial clusters, agricultural buffers, and trunk utility corridors.',
      sections: [
        [
          '1. Flaws of Unplanned Highway Ribbon Sprawl',
          '**Farmland Loss & Traffic Friction**: Cement plants, poultry barns, schools, and brick yards mix indiscriminately along 2-lane highways, causing severe accidents and flood-blocking culverts.',
        ],
        [
          '2. Structured Economic Corridor Architecture',
          'Anchor growth along **Three North–South Multimodal Corridors** (Koshi/Biratnagar–Kimathanka, Gandaki/Bhairahawa–Korala, Karnali/Nepalgunj–Hilsa) intersecting upgraded East–West expressways.',
          'Restrict polluting/heavy industries strictly inside **Zoned Provincial Industrial Parks** with shared 132kV power, CETP waste plants, and truck bays—leaving surrounding plains strictly for high-yield farming.',
          'Mandate **Highway Access-Control & Green Setbacks** so local slow tractors stay on parallel service roads rather than blocking freight highways.',
        ],
      ],
      conclusion:
        'Zoning industrial growth into serviced nodes along North–South and East–West corridors protects fertile farmland while accelerating clean industrial scale.',
    },
    ne: {
      title: 'उत्तर–दक्षिण र पूर्व–पश्चिम आर्थिक करिडोरमा योजनाबद्ध औद्योगिक पार्क र भू–उपयोग नियन्त्रण',
      question:
        'नेपालका राजमार्गछेउ बिनायोजना उद्योग र बस्ती फैलिँदा उर्वर खेत मासिने, ढल थुनिने र सडक दुर्घटना बढ्ने भइरहेको छ । एकीकृत आर्थिक करिडोर योजनाको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'केवल कालोपत्रे राजमार्ग विस्तारले अव्यवस्थित पट्टी–बस्ती (Ribbon Sprawl) जन्माउँछ; समृद्धिका लागि योजनाबद्ध औद्योगिक नोड र कृषि क्षेत्र संरक्षण सँगै लैजानुपर्छ ।',
      sections: [
        [
          '१. अव्यवस्थित राजमार्ग विस्तारका बेफाइदा',
          '**अतिक्रमण र घर्षण**: एउटै दुई–लेन सडकमा उद्योग, विद्यालय, क्रसर र आवासीय घर जोडिँदा जाम, दुर्घटना र बाढी डुबान बढेको छ ।',
        ],
        [
          '२. व्यवस्थित आर्थिक करिडोर रणनीति',
          'कोसी–किमाथाङ्का, गण्डकी–कोरला र कर्णाली–हिल्सा **तीन उत्तर–दक्षिण करिडोर** र पूर्व–पश्चिम राजमार्गको मिलन बिन्दुमा एकीकृत औद्योगिक नोड तोक्नुपर्छ ।',
          'भारी उद्योगलाई साझा १३२ केभी विद्युत् र फोहोर प्रशोधनसहितका **प्रादेशिक औद्योगिक क्षेत्र** भित्र मात्र सीमित गरी वरपरको उर्वर खेत सुरक्षित राख्नुपर्छ ।',
          'राजमार्गमा पहुँच–नियन्त्रण र स्थानीय ट्राफिकका लागि समानान्तर सर्भिस लेन अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'नियन्त्रित पहुँचयुक्त राजमार्ग र पूर्वाधारयुक्त औद्योगिक पार्कको सन्तुलनले कृषि भूमि जोगाउँदै उच्च औद्योगिक गति निर्माण गर्छ ।',
    },
    rubric: [
      ['Diagnoses chaotic highway ribbon sprawl consuming farmland and safety', 'राजमार्गछेउको अव्यवस्थित विस्तारले खेत र सडक सुरक्षा गुमेको देखाएको'],
      ['Proposes 3 North-South corridors, zoned parks with CETP, and service lanes', '३ उत्तर–दक्षिण करिडोर, सेवासहितको औद्योगिक पार्क र सर्भिस लेन सुझाएको'],
    ],
  }),
];
