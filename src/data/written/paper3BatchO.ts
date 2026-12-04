import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const HIST_PDF = '/materials/nepal-parichaya-history.pdf';
const CULT_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';

export const PAPER_3_BATCH_O_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3451',
    subject: 'Regional Connectivity',
    marks: 10,
    sourceTitle: 'Sub-Regional Transit & BBIN Motor Vehicle Agreement (MVA)',
    sourcePath: FED_PDF,
    en: {
      title: 'Breaking the BBIN Motor Vehicle Agreement (MVA) Deadlock & Seamless Border Trucking',
      question:
        'Bhutan’s parliamentary opt-out and slow bilateral protocol finalization among Bangladesh, India, and Nepal have stalled full BBIN MVA passenger and cargo movement for years. How can Nepal unlock seamless sub-regional road freight toward Bangladeshi ports?',
      introduction:
        'Forcing every cargo truck to unload and reload onto foreign trucks at Kakarbhitta and Banglabandha borders adds days and steep handling losses.',
      sections: [
        [
          '1. Causes of Sub-Regional Paralysis',
          '**Zero-Quota Fears & Protocol Delays**: Bhutan worried about heavy transit trucks crowding mountain roads, while India–Nepal–Bangladesh struggled to finalize third-party cargo insurance and axle-fee protocols.',
        ],
        [
          '2. Pragmatic B-I-N Trio Freight Unlock',
          'Operationalize the **Three-Nation (Bangladesh–India–Nepal) Cargo Protocol** immediately without waiting for Bhutan, keeping a permanent open accession seat.',
          'Deploy **Electronic GPS Container Seals (ECTS), Unified Cross-Border Insurance & Standard E-Permits** enabling Nepali tea, cardamom, and cement trucks to reach Mongla/Chittagong ports nonstop.',
        ],
      ],
      conclusion:
        'Activating the B-I-N tri-nation freight protocol with GPS seals cuts eastern trade costs overnight while opening Bay of Bengal port alternatives.',
    },
    ne: {
      title: 'बीबीआईएन मोटर वाहन सम्झौता (BBIN MVA) को गतिरोध अन्त्य र निर्बाध सीमापार माल ढुवानी',
      question:
        'भुटानको संसदीय असहमति र प्रोटोकल ढिलाइले बङ्गलादेश–भुटान–भारत–नेपाल (BBIN) मोटर वाहन सम्झौता वर्षौँदेखि अड्किएको छ । नेपालले बङ्गलादेशका बन्दरगाहसम्म सिधा ट्रक ढुवानी कसरी सुचारु गर्न सक्छ ?',
      introduction:
        'काँकडभिट्टा र फूलबारी–बङ्गलाबन्धा नाकामा प्रत्येक ट्रकको सामान अर्को देशको गाडीमा पल्टी गर्नुपर्दा समय, भाडा र सामान टुटफुट बढेको छ ।',
      sections: [
        [
          '१. क्षेत्रीय अवरोधका कारण',
          '**भुटानको हिचकिचाहट र बीमा प्रोटोकल**: साँघुरा पहाडी सडक बिग्रिने भुटानी चिन्ता र भारत–नेपाल–बङ्गलादेशबीच तेस्रो पक्षीय सवारी बीमा प्रोटोकलमा ढिलाइ मुख्य बाधक हुन् ।',
        ],
        [
          '२. व्यावहारिक त्रिदेशीय (B-I-N) समाधान',
          'भुटानका लागि पछि जोडिने ढोका खुला राख्दै **बङ्गलादेश–भारत–नेपाल त्रिदेशीय कार्गो प्रोटोकल** तत्काल कार्यान्वयन गर्नुपर्छ ।',
          '**इलेक्ट्रोनिक जीपीएस सिल (ECTS), साझा क्रस–बोर्डर बीमा र डिजिटल ई–पर्मिट** मार्फत नेपाली ट्रक सिधै मोङ्गला र चटगाउँ बन्दरगाह पुग्ने व्यवस्था मिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'जीपीएस सिल र साझा बीमासहितको त्रिदेशीय कार्गो कार्यान्वयनले पूर्वी नेपालको व्यापार खर्च घटाउँदै बङ्गालको खाडीमा वैकल्पिक समुद्री पहुँच दिन्छ ।',
    },
    rubric: [
      ['Explains Bhutan opt-out and double truck transshipment cost at borders', 'भुटानको हिचकिचाहट र नाकामा सामान पल्टीको दोहोरो खर्च देखाएको'],
      ['Proposes 3-nation B-I-N protocol activation with GPS ECTS + shared insurance', 'B-I-N त्रिदेशीय कार्गो र जीपीएस/बीमा प्रोटोकल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3452',
    subject: 'Regional Diplomacy',
    marks: 5,
    sourceTitle: 'Nepal’s Foreign Policy — SAARC Revival vs BIMSTEC Pivot',
    sourcePath: HIST_PDF,
    en: {
      title: 'Navigating the SAARC Stalemate vs BIMSTEC Himalayan–Bay of Bengal Integration',
      question:
        'With SAARC paralyzed since 2016 over India–Pakistan tensions, Nepal hosts the dormant SAARC Secretariat while pivoting toward BIMSTEC. Evaluate how Nepal should balance both groupings without losing Himalayan leadership.',
      introduction:
        'As SAARC’s birthplace and Secretariat host, Nepal possesses unique convening legitimacy—yet pragmatic trade demands active engagement where corridors actually move.',
      sections: [
        [
          '1. Structural Divergence',
          '**Stuck Consensus vs Maritime-Mountain Bridge**: SAARC’s unanimity rule stalls summits indefinitely, whereas BIMSTEC links Nepal seamlessly with ASEAN-bordering Bay of Bengal growth markets (Thailand, Myanmar, Bangladesh).',
        ],
        [
          '2. Dual-Track Balanced Strategy',
          'Keep SAARC functional at **Technical, Disaster, Agricultural & Seed-Bank Track Levels** inside Kathmandu rather than abandoning South Asian solidarity.',
          'Champion **BIMSTEC Mountain Economy, Grid Interconnection & Buddhist Heritage Corridors** actively to convert landlocked status into land-linked opportunity.',
        ],
      ],
      conclusion:
        'Maintaining SAARC’s technical cooperation while driving concrete BIMSTEC grid and trade corridors maximizes Nepal’s regional leverage.',
    },
    ne: {
      title: 'सार्क (SAARC) को गतिरोध र बिम्स्टेक (BIMSTEC) साझेदारीबीच नेपालको सन्तुलित क्षेत्रीय कूटनीति',
      question:
        'सन् २०१६ देखि सार्क शिखर सम्मेलन ठप्प रहँदा सार्क सचिवालयको आयोजक राष्ट्र नेपालले सार्कको प्रासंगिकता जोगाउँदै बिम्स्टेकमा कसरी सक्रिय र सन्तुलित भूमिका खेल्नुपर्छ ?',
      introduction:
        'भारत–पाकिस्तान तनावले सार्क अवरुद्ध भए पनि नेपालको भौगोलिक र कूटनीतिक हितले दुवै क्षेत्रीय मञ्चको रचनात्मक उपयोग माग गर्छ ।',
      sections: [
        [
          '१. दुई मञ्चको वास्तविक अवस्था',
          '**सर्वसम्मत अवरोध बनाम समुद्री सेतु**: सार्कको सर्वसम्मत नियमले राजनीतिक शिखर बैठक रोके पनि बिम्स्टेकले नेपाललाई बङ्गालको खाडी हुँदै थाइल्यान्ड–म्यान्मार (ASEAN) सँग जोड्छ ।',
        ],
        [
          '२. दोहोरो सक्रियताको कूटनीति',
          'सार्कको काठमाडौँ सचिवालय, **खाद्य तथा बीउ बैंक, विपद् र प्राविधिक सहकार्य** लाई जीवितै राख्दै गैर–विवादित क्षेत्रीय संवाद निरन्तर राख्नुपर्छ ।',
          'बिम्स्टेकभित्र **ऊर्जा ग्रिड, हिमाली अर्थतन्त्र र बौद्ध पर्यटन करिडोर** को नेतृत्व लिँदै भूपरिवेष्टिततालाई भू–जडित अवसरमा बदल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सार्कको प्राविधिक सहकार्य जोगाउँदै बिम्स्टेकमार्फत ऊर्जा र व्यापार करिडोर विस्तार गर्नु नै नेपालको परिपक्व क्षेत्रीय कूटनीति हो ।',
    },
    rubric: [
      ['Contrasts SAARC unanimity paralysis with BIMSTEC ASEAN/Bay linkage', 'सार्कको राजनीतिक अवरोध र बिम्स्टेकको दक्षिण–पूर्वी एसियाली सेतु तुलना गरेको'],
      ['Advocates technical SAARC continuity alongside active BIMSTEC energy/trade', 'सार्क प्राविधिक निरन्तरता र बिम्स्टेक ऊर्जा–व्यापार नेतृत्व सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3453',
    subject: 'Tourism Equity & Soft Power',
    marks: 5,
    sourceTitle: 'Mountaineering Workers’ Welfare & Alpine Soft Power',
    sourcePath: CULT_PDF,
    en: {
      title: 'Elevating Nepali Sherpa & High-Altitude Guides From Wage Risk-Bearers to Global Alpine Brands',
      question:
        'Nepali Sherpa and high-altitude mountain workers make nearly every 8,000-meter summit possible, yet foreign agencies capture luxury brand fees while injured guides fight for insurance payouts. How can Nepal elevate local alpine professionalism?',
      introduction:
        'World-record Nepali climbers like Kami Rita and Nirmal Purja give Nepal unmatched alpine soft power—still poorly translated into domestic operator equity.',
      sections: [
        [
          '1. Asymmetry on 8,000m Peaks',
          '**Risk Without Equity**: High-altitude *Icefall Doctors* and rope-fixers shoulder 80% of avalanche fatalities while foreign expedition companies book $70,000+ premium client fees offshore.',
        ],
        [
          '2. Brand & Welfare Elevation',
          'Enforce **Strict IFMGA International Guide Parity, Inflation-Indexed Life Insurance & Heli-Rescue Escrow** across all climbing permits.',
          'Market **Nepali-Owned Expedition Operators** globally via NTB, require high-altitude royalty shares for the **Mountaineering Workers’ Welfare Fund**, and position Nepal as Asia’s premier Alpine Rescue & Mountain-Medicine Academy.',
        ],
      ],
      conclusion:
        'IFMGA certification support, inflation-indexed rescue escrows, and Nepali-led luxury expedition branding turn mountain courage into sovereign prosperity.',
    },
    ne: {
      title: 'हिमाली शेर्पा र उच्च–पर्वतीय गाइडको उत्थान: जोखिमपूर्ण ज्यालादारीबाट विश्वव्यापी अल्पाइन ब्रान्डतर्फ',
      question:
        'नेपालका ८,००० मिटर हिमालमा बाटो खोल्ने र आरोहण सफल पार्ने मुख्य शक्ति नेपाली शेर्पा र गाइड भए पनि विलासी शुल्क विदेशी एजेन्सीले लैजाने र घाइते गाइडले बीमामै संघर्ष गर्नुपर्ने अवस्था छ । सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'नेपाली हिमाली आरोहीहरूको विश्वव्यापी कीर्तिमान नेपालको अद्वितीय ‘सफ्ट पावर’ भए पनि स्वदेशी आरोहण व्यवसायी र श्रमिकको आर्थिक सुरक्षा कमजोर छ ।',
      sections: [
        [
          '१. हिमालमा श्रम र लाभको असमानता',
          '**जोखिम र आम्दानीको खाडल**: आइसफल डाक्टर र डोरी टाँग्ने गाइडले सबैभन्दा ठूलो जोखिम मोल्छन्, तर महँगो आरोहण प्याकेजको मुख्य नाफा विदेशी कम्पनीको खातामा जान्छ ।',
        ],
        [
          '२. ब्रान्डिङ र कल्याणकारी सुधार',
          'सबै आरोहण अनुमतिमा **IFMGA अन्तर्राष्ट्रिय गाइड मापदण्ड, मुद्रास्फीति–सम्बद्ध जीवन बीमा र हेलिकप्टर उद्धार धरौटी** अनिवार्य गर्नुपर्छ ।',
          'नेपाली स्वामित्वका आरोहण कम्पनीको विश्वव्यापी प्रवर्द्धन, रोयल्टीबाट **पर्वतीय श्रमिक कल्याण कोष** विस्तार र नेपालमै अल्पाइन उद्धार एकेडेमी सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अन्तर्राष्ट्रिय गाइड तालिम, कडा बीमा सुरक्षा र नेपाली–नेतृत्वको ब्रान्डिङले पर्वतारोहणको प्रतिफल स्वदेशमै केन्द्रित गर्छ ।',
    },
    rubric: [
      ['Critiques offshore expedition fee capture while local icefall teams bear fatalities', 'विदेशी कम्पनीले नाफा लैजाने र स्थानीय गाइडले ज्यानको जोखिम मोल्ने असमानता देखाएको'],
      ['Proposes IFMGA parity, heli-rescue escrows, and Nepali luxury operator branding', 'IFMGA तालिम, उद्धार धरौटी र स्वदेशी ब्रान्डिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3454',
    subject: 'Cultural Heritage Tourism',
    marks: 10,
    sourceTitle: 'Greater Lumbini Area Master Plan & Buddhist Circuit',
    sourcePath: CULT_PDF,
    en: {
      title: 'Developing the Greater Lumbini Buddhist Heritage Circuit: Tilaurakot, Ramagrama & Devdaha',
      question:
        'Millions visit India’s Bodh Gaya and Sarnath for days while rushing through Nepal’s Lumbini inside a 3-hour day-trip from Gorakhpur, ignoring nearby Tilaurakot (ancient Kapilvastu), Ramagrama, and Devdaha. Propose an integrated Greater Lumbini circuit.',
      introduction:
        'Lumbini’s birthplace garden is only Chapter 1 of Siddhartha Gautama’s life—Nepal holds the entire palace childhood, maternal home, and untouched relic stupa within 50 km.',
      sections: [
        [
          '1. Why Tourists Rush Through Lumbini',
          '**Zero Interpretive Connectivity**: Cracked local roads, missing multi-lingual digital signage, un-excavated heritage fields, and industrial cement soot nearby degrade sacred serenity.',
        ],
        [
          '2. Greater Lumbini Circuit Integration',
          'Connect **Lumbini–Tilaurakot–Kudan–Gotihawa–Devdaha–Ramagrama** via quiet **Electric Heritage Shuttle Loops**, landscaped bike trails, and an integrated multi-site digital pass linked to Bhairahawa Airport (GBIA).',
          'Accelerate UNESCO World Heritage inscription for **Tilaurakot** while replacing encroaching nearby cement clinker dust zones with monastic meditation retreats and local Tharu/Awadhi cultural hospitality.',
        ],
      ],
      conclusion:
        'Electric shuttle links, UNESCO listing for Tilaurakot, and pollution-free sacred buffers turn 3-hour bus stops into 4-night spiritual pilgrimages.',
    },
    ne: {
      title: 'बृहत्तर लुम्बिनी बौद्ध सम्पदा सर्किट: तिलौराकोट, रामग्राम र देवदहको एकीकृत विकास',
      question:
        'बौद्ध पर्यटकहरू भारतको बोधगयामा दिनौँ बस्ने तर नेपालको लुम्बिनी ३ घण्टामै घुमेर फर्कने र नजिकैको तिलौराकोट, रामग्राम तथा देवदह नपुग्ने प्रवृत्ति छ । बृहत्तर लुम्बिनी सर्किट विकासको ठोस योजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सिद्धार्थ गौतमको जन्मस्थल लुम्बिनी मात्र होइन, २९ वर्ष राजकुमार जीवन बिताएको तिलौराकोट, मावली देवदह र अस्थिधातु स्तूप रामग्राम सबै ५० किमीभित्रै नेपालमा छन् ।',
      sections: [
        [
          '१. छोटो बसाइका मुख्य कारण',
          '**सम्पर्क र व्याख्या अभाव**: साँघुरा स्थानीय बाटो, बहुभाषिक गाइड र डिजिटल सूचनाको कमी तथा नजिकैका सिमेन्ट उद्योगको धूलोले आध्यात्मिक वातावरण खल्बल्याएको छ ।',
        ],
        [
          '२. बृहत्तर बौद्ध सर्किट कार्ययोजना',
          'भैरहवा विमानस्थलसँग जोडेर **लुम्बिनी–तिलौराकोट–कुदान–देवदह–रामग्राम** बीच शान्त **विद्युतीय सम्पदा सटल बस, साइकल मार्ग र एकीकृत डिजिटल पास** चलाउनुपर्छ ।',
          '**तिलौराकोटलाई युनेस्को विश्व सम्पदा सूची** मा दर्ता गराउँदै वरपरका प्रदूषणकारी उद्योग हटाई ध्यान केन्द्र र स्थानीय थारू/अवधी आतिथ्य प्रवर्द्धन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्युतीय सटल सञ्जाल, तिलौराकोटको विश्व सम्पदा मान्यता र स्वच्छ आध्यात्मिक वातावरणले ३ घण्टे यात्रालाई ४ रातको बसाइमा बदल्छ ।',
    },
    rubric: [
      ['Diagnoses 3-hour Gorakhpur day-trips missing Tilaurakot/Ramagrama/Devdaha', '३ घण्टे छोटो भ्रमणले तिलौराकोट–रामग्राम–देवदह छुट्ने समस्या देखाएको'],
      ['Proposes electric circuit shuttles linked to GBIA + Tilaurakot UNESCO listing', 'विद्युतीय सर्किट बस, भैरहवा जोड र तिलौराकोट युनेस्को सूचीकरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3455',
    subject: 'Religious Tourism',
    marks: 5,
    sourceTitle: 'Janakpur–Mithila Heritage Corridor & Ramayana Circuit',
    sourcePath: CULT_PDF,
    en: {
      title: 'Janakpur–Ayodhya Spiritual Tourism Without Eroding Living Mithila Folk Identity',
      question:
        'As cross-border religious footfall surges between Janakpur and Ayodhya, Janakpurdham struggles with overflowing pilgrims, solid waste around sacred *Ganga Sagar* ponds, and generic kitsch displacing authentic Mithila art. Suggest sustainable heritage management.',
      introduction:
        'Religious tourism brings immense Madhesh livelihood gains if sacred *Kundas*, *Janaki Mandir*, and women’s Maithili art ateliers are curated thoughtfully.',
      sections: [
        [
          '1. Urban & Cultural Strain in Janakpur',
          '**Unplanned Congestion & Plastic Waste**: Sudden festival rushes clog narrow temple lanes with parked buses while plastic wrappers ring sacred bathing ponds (*Kundas*).',
        ],
        [
          '2. Curated Mithila Pilgrimage Plan',
          'Pedestrianize the **Inner Janaki Mandir & Sacred 52-Kunda Ring**, shifting tour coaches to outer EV transit parks with e-rickshaw feeders.',
          'Establish **Certified Maithili Art, Sikkigrass & Culinary Villages**, reviving clean *Ponds* and running a seamless Janakpur–Jayanagar rail pilgrimage package.',
        ],
      ],
      conclusion:
        'Pedestrianized clean sacred ponds paired with authentic women-led Maithili art trails anchor enduring spiritual prosperity in Madhesh.',
    },
    ne: {
      title: 'जनकपुर–अयोध्या आध्यात्मिक पर्यटन र जीवन्त मिथिला लोक संस्कृति संरक्षण',
      question:
        'जनकपुर–अयोध्या धार्मिक पर्यटन बढेसँगै जनकपुरधाममा यात्रुको चाप, पवित्र सरोवर (गङ्गासागर आदि) मा फोहोर र मौलिक मिथिला कलाको व्यवसायीकरणको चुनौती थपिएको छ । दिगो व्यवस्थापन कसरी गर्ने ?',
      introduction:
        'धार्मिक आस्था र मिथिला लोक–संस्कृतिको सन्तुलित प्रवर्द्धनले मधेश प्रदेशको पर्यटन अर्थतन्त्रमा दिगो कायापलट गर्न सक्छ ।',
      sections: [
        [
          '१. जनकपुरको सहरी र सांस्कृतिक दबाब',
          '**अव्यवस्थित भिड र फोहोर**: मेला–पर्वमा मन्दिरवरिपरि बस र अटोको जाम लाग्ने तथा पवित्र पोखरीमा प्लास्टिक फोहोर थुप्रिने समस्या छ ।',
        ],
        [
          '२. व्यवस्थित मिथिला तीर्थयात्रा योजना',
          'जानकी मन्दिर र मुख्य **पवित्र कुण्डवरिपरि पैदल क्षेत्र** बनाई बाहिर ई–पार्किङ र इ–रिक्सा सटल चलाउनुपर्छ ।',
          'पोखरी शुद्धीकरण अभियानसँगै महिला नेतृत्वको **मौलिक मिथिला चित्रकला, सिक्की शिल्प र मैथिली भोजन ग्राम** लाई जनकपुर–जयनगर रेल प्याकेजसँग जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वच्छ कुण्ड–सरोवर, पैदलमन्दिर क्षेत्र र प्रामाणिक मिथिला कला ग्रामले जनकपुरको आध्यात्मिक र सांस्कृतिक गरिमा उचाल्छ ।',
    },
    rubric: [
      ['Balances growing pilgrim receipts with Janaki Mandir congestion and Kund waste', 'तीर्थयात्री चापसँगै मन्दिर भिड र पवित्र कुण्डको फोहोर चुनौती देखाएको'],
      ['Proposes pedestrianized sacred ring + authentic women’s Maithili craft villages', 'पैदल मन्दिर क्षेत्र र मौलिक मिथिला शिल्प ग्राम सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3456',
    subject: 'Indigenous Rights',
    marks: 5,
    sourceTitle: 'Indigenous Micro-Communities — Raute, Kusunda & Bankariya Protection',
    sourcePath: CONST_PDF,
    en: {
      title: 'Protecting *Raute*, *Kusunda* & *Bankariya* Micro-Communities Without Forced Assimilation',
      question:
        'Nepal’s critically endangered nomadic and semi-nomadic micro-communities (*Raute*, *Kusunda*, *Bankariya*) face sharp population fragility, toxic alcohol dumping by outsiders, and viral TikTok exploitation. How should state protection work respectfully?',
      introduction:
        'Well-meaning forced concrete resettlement often triggers psychological trauma and loss of cultural identity, whereas passive neglect leaves vulnerable tribes exposed to exploitation.',
      sections: [
        [
          '1. Threats From Unregulated Contact',
          '**Viral Exploitation & Alcoholism**: Vloggers hand cash and cheap liquor to nomadic *Raute* camps for YouTube clicks, wrecking traditional wooden-bowl crafts and health.',
        ],
        [
          '2. Respectful Rights-Based Protection',
          'Enforce strict **Community Consent & Anti-Exploitation Media Protocols** around *Raute* forest camps—barring predatory filming and outside alcohol sales.',
          'Deliver **Mobile Culturally Sensitive Primary Health & Voluntary Craft Cooperative Marketing** alongside *Kusunda/Bankariya* land-tenure security without coercing nomadic bands into concrete boxes.',
        ],
      ],
      conclusion:
        'Anti-exploitation camp protections, mobile healthcare, and dignified woodcraft market access safeguard micro-communities on their own terms.',
    },
    ne: {
      title: 'राउटे, कुसुन्डा र बनकरिया जस्ता अति लोपोन्मुख समुदायको सम्मानजनक संरक्षण',
      question:
        'फिरन्ते राउटे, कुसुन्डा र बनकरिया समुदायमा घट्दो जनसंख्या, बाहिरी मदिरा प्रवेश र सामाजिक सञ्जालको भद्दा प्रयोगले अस्तित्व सङ्कट गहिरिएको छ । जबरजस्ती बस्ती नबसाली सम्मानजनक राज्य संरक्षण कसरी गर्ने ?',
      introduction:
        'संस्कृति र जीवनशैलीविपरीत जबरजस्ती पक्की घरमा सार्ने प्रयास असफल भएका छन् भने अर्कोतर्फ खुला छाड्दा बाह्य शोषण बढेको छ ।',
      sections: [
        [
          '१. अनियन्त्रित बाह्य सम्पर्कको खतरा',
          '**भ्युजका लागि शोषण र मदिरा**: युट्युबर र आगन्तुकले भिडियो खिच्न नगद र सस्तो मदिरा बाँड्दा राउटेको परम्परागत काठे कला र स्वास्थ्य ध्वस्त हुँदै छ ।',
        ],
        [
          '२. मर्यादित अधिकार–आधारित संरक्षण',
          'राउटे शिविरवरिपरि **बाह्य मदिरा बिक्री र शोषणमूलक छायाङ्कनमा कडा कानुनी प्रतिबन्ध** लागू गर्नुपर्छ ।',
          'फिरन्ते जीवनशैली नबिगारी घुम्ती स्वास्थ्य सेवा, सामाजिक सुरक्षा र काठे भाँडाको उचित सहकारी बजार तथा कुसुन्डा–बनकरियालाई सुरक्षित बसोबास–शिक्षा पहुँच दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'शोषण र मदिरा नियन्त्रण, घुम्ती स्वास्थ्य सेवा र मौलिक शिल्पको सम्मानले अति सीमान्तकृत समुदायको अस्मिता र स्वास्थ्य जोगाउँछ ।',
    },
    rubric: [
      ['Critiques both forced concrete assimilation and predatory vlogger/alcohol abuse', 'जबरजस्ती स्थानान्तरण र युट्युबर/मदिरा शोषण दुवैको आलोचना गरेको'],
      ['Proposes camp filming/alcohol bans + mobile clinics + woodcraft co-ops', 'छायाङ्कन/मदिरा निषेध, घुम्ती स्वास्थ्य र काठे भाँडा बजार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3457',
    subject: 'Living Folk Heritage',
    marks: 5,
    sourceTitle: 'Intangible Cultural Heritage & Folk Instrument Artisans',
    sourcePath: CULT_PDF,
    en: {
      title: 'Saving Folk Instruments (*Sarangi, Madal, Panche Baja*) & Master Artisans Beyond Castes',
      question:
        'Imported electronic DJs dominate Nepali weddings while master *Gandharba* *Sarangi* makers, *Madal* craftsmen, and *Damai Panche Baja* ensembles struggle in poverty as youth abandon hereditary arts. How can living music survive?',
      introduction:
        'Intangible folk heritage vanishes permanently when its makers cannot feed their families or pass craft knowledge openly beyond rigid caste stigmas.',
      sections: [
        [
          '1. Economic & Social Threats to Folk Arts',
          '**DJ Displacement & Caste Stigma**: Loud imported sound systems edge out live *Panche Baja*, while caste prejudice deters youth from learning historic instruments.',
        ],
        [
          '2. Institutional Revival Measures',
          'Include **Nepali Folk Instruments (*Sarangi, Madal, Bansuri*)** inside municipal school music curricula—employing master artisans on salaried **Artist-in-Residence Fellowships** open to youth of *all* castes.',
          'Offer **Geographical Certification & Craft-Export Grants** for acoustic *Madal* and *Sarangi* workshops alongside municipal festival performance quotas.',
        ],
      ],
      conclusion:
        'Paid school residencies and inclusive public music academies turn stigmatized hereditary crafts into proud national professions.',
    },
    ne: {
      title: 'सारङ्गी, मादल र पञ्चैबाजा तथा लोक शिल्पी कलाकारहरूको सम्मान र संरक्षण',
      question:
        'बिहे–उत्सवमा आयातित डिजे साउन्ड हाबी हुँदा गन्धर्व सारङ्गी, मादल बनाउने सीप र पञ्चैबाजा लोप हुने क्रममा छ भने युवा पुस्ता जातीय लाञ्छना र गरिबीले पेसा छोड्दै छन् । जीवन्त लोक संगीत कसरी जोगाउने ?',
      introduction:
        'लोक बाजा र संगीतको अमूर्त सम्पदा जोगाउन कलाकारको मर्यादित जीविकोपार्जन र जातीय घेराभन्दा माथि उठेर सीप हस्तान्तरण आवश्यक छ ।',
      sections: [
        [
          '१. लोक कलामाथिका चुनौती',
          '**डिजे विस्थापन र सामाजिक विभेद**: सस्तो इलेक्ट्रोनिक संगीतले मौलिक बाजा खोसेको छ भने परम्परागत शिल्पी समुदायमाथिको विभेदले नयाँ पुस्ता विकर्षित छ ।',
        ],
        [
          '२. संस्थागत संरक्षण उपाय',
          'नगर विद्यालयका संगीत कक्षामा **सारङ्गी, मादल र बाँसुरी शिक्षण** राखी वरिष्ठ लोक कलाकारलाई तलबसहितको ‘आर्टिस्ट फेलोसिप’ मा नियुक्त गर्नुपर्छ ।',
          'सबै जातजातिका युवालाई खुला संगीत प्रशिक्षण, वाद्ययन्त्र निर्माण कार्यशालामा सहुलियत र सरकारी/सांस्कृतिक कार्यक्रममा प्रत्यक्ष पञ्चैबाजा कोटा दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्यालयमा तलबसहितको लोक–शिक्षण र शिल्पी उद्यम प्रोत्साहनले अमूर्त लोक बाजा र कलाकारको गरिमा दुवै पुनर्जीवित गर्छ ।',
    },
    rubric: [
      ['Links DJ displacement and historical caste stigma to youth abandonment', 'डिजे प्रतिस्पर्धा र जातीय विभेदले युवा पलायन भएको देखाएको'],
      ['Proposes salaried school residencies open to all youth + craft export grants', 'विद्यालय तलब फेलोसिप र सबैका लागि खुला प्रशिक्षण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3458',
    subject: 'Digital Cultural Archives',
    marks: 5,
    sourceTitle: 'Nepal Academy & Intangible Folklore Digitization',
    sourcePath: CULT_PDF,
    en: {
      title: 'Digital Archiving of Mithila, Tharu, Tamang & Kirat Oral *Mundhum* Folklore Before Elders Pass',
      question:
        'Crucial oral epics—such as Kirat *Mundhum* chants, Tharu *Barhamasa* ballads, and Karnali *Deuda* lore—survive mainly in the memory of aging shamans and storytellers. Outline an urgent open community archiving initiative.',
      introduction:
        'Every time a rural *Nokchho*, *Guruwa*, or *Hudke* elder passes unrecorded, an irreplaceable library of ecological and social memory vanishes.',
      sections: [
        [
          '1. Urgency of Oral Memory Loss',
          '**Generational Rupture**: Rapid urban schooling and out-migration interrupt decades-long oral master–apprentice transmission chains.',
        ],
        [
          '2. Participatory Digital Archiving',
          'Launch **Provincial Intangible Heritage Recording Grants** equipping local youth researchers with high-fidelity audio/video kits to record oral epics in authentic village settings with community consent.',
          'Host searchable **Bilingual Public Folklore Repositories** under Nepal Academy & *Palika* libraries while safeguarding sacred ritual ownership rights.',
        ],
      ],
      conclusion:
        'Community-consented youth field recordings preserve ancient Himalayan oral philosophies digitally for scholars and grandchildren alike.',
    },
    ne: {
      title: 'मिथिला, थारू र किराँत मुन्धुम जस्ता मौखिक लोक–सम्पदाको डिजिटल अभिलेखीकरण',
      question:
        'किराँत मुन्धुम, थारू लोकगाथा र कर्णालीको देउडा–हुड्केली जस्ता अमूल्य मौखिक परम्पराहरू वृद्ध धामी–गुरुवाको स्मृतिमा मात्र सीमित छन् । ती लोप हुनुअघि डिजिटल अभिलेखीकरण कसरी गर्ने ?',
      introduction:
        'मौखिक इतिहास बोकेको एकजना वृद्ध ज्ञानी बित्दा सिङ्गो पुस्तकालय नै नाश हुने हुँदा तत्काल व्यवस्थित अडियो–भिडियो संकलन अपरिहार्य छ ।',
      sections: [
        [
          '१. पुस्तान्तरण टुट्ने सङ्कट',
          '**बसाइँसराइ र आधुनिक शिक्षा**: युवा पुस्ता गाउँबाहिर रहँदा गुरु–शिष्य मौखिक सिकाइ शृङ्खला छिन्नभिन्न भएको छ ।',
        ],
        [
          '२. सामुदायिक डिजिटल अभिलेख अभियान',
          'प्रदेशस्तरमा स्थानीय युवा र भाषिक समुदायको सहभागितामा उच्च गुणस्तरको **अडियो–भिडियो लोक–सम्पदा अभिलेखीकरण अनुदान** चलाउनुपर्छ ।',
          'समुदायको सांस्कृतिक प्रतिलिपि अधिकार सुरक्षित राख्दै प्रज्ञा प्रतिष्ठान र पालिका पुस्तकालयमा **खोज्न मिल्ने द्विभाषी डिजिटल भण्डार** निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'समुदायको स्वामित्वसहित युवामार्फत गरिने डिजिटल रेकर्डिङले नेपालको प्राचीन मौखिक ज्ञान र लोकदर्शन भावी पुस्ताका लागि सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Recognizes disappearing Nokchho/Guruwa/Deuda oral chains among elders', 'मुन्धुम, गुरुवा र देउडा मौखिक परम्परा वृद्धसँगै लोप हुने जोखिम देखाएको'],
      ['Proposes youth recording grants and community-owned bilingual archives', 'युवा अभिलेखीकरण अनुदान र सामुदायिक स्वामित्वको डिजिटल भण्डार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3459',
    subject: 'Inclusive Sports Policy',
    marks: 5,
    sourceTitle: 'National Sports Development Act 2077 — Grassroots & Para-Sports',
    sourcePath: NS_PDF,
    en: {
      title: 'Beyond Men’s Cricket Hype: District Grassroots, Women’s Leagues & Para-Sports Equity',
      question:
        'Nepal’s recent Olympic Para-Taekwondo medal breakthrough (Palesha Goverdhan) and women’s football/volleyball feats occurred despite chronic funding neglect compared to men’s cricket. How should sports budgets diversify?',
      introduction:
        'True sporting culture cannot rest on one stadium in Kirtipur while outer-district female athletes and para-athletes train on gravel without physiotherapists.',
      sections: [
        [
          '1. Structural Imbalances in Nepali Sports',
          '**Urban Male Concentration**: National Sports Council budgets leak into administrative associations while district female hostels, track ovals, and wheelchair-accessible gyms remain starved.',
        ],
        [
          '2. Equitable Grassroots & Para Investment',
          'Ring-fence **30% of Sports Council Grants** exclusively for **Women’s Pro-Leagues, Accessible Para-Sports Academies & Rural Inter-School Athletics/Martial Arts**.',
          'Construct floodlit **Multi-Sport District Arenas** in all 77 districts with transparent athlete performance stipends replacing political sports-body patronage.',
        ],
      ],
      conclusion:
        'Guaranteed funding floors for women’s leagues, accessible para-training, and district tracks convert raw Nepali grit into consistent global medals.',
    },
    ne: {
      title: 'पुरुष क्रिकेटको चर्चाभन्दा पर: महिला लिग, पारा–खेलकुद र जिल्लास्तरीय खेल पूर्वाधार समता',
      question:
        'पारा–ओलम्पिक पदक (पलेशा गोवर्धन) र महिला फुटबल/भलिबलका सफलता कमजोर लगानीका बाबजुद हासिल भएका छन् । खेलकुद बजेटलाई जिल्ला, महिला र पारा–खेलकुदमा कसरी समतामूलक बनाउने ?',
      introduction:
        'राजधानीको एउटै रङ्गशालामा सीमित प्रचारले देशभरका महिला, अपाङ्गता भएका र ग्रामीण प्रतिभालाई खेल जीवनमा टिकाउन सक्दैन ।',
      sections: [
        [
          '१. नेपाली खेलकुदको संरचनागत असन्तुलन',
          '**सहर र एकल खेल केन्द्रित**: खेलकुद परिषद्को बजेट प्रशासनिक संघ–संस्थामा खर्च हुँदा जिल्लामा महिला छात्रावास, ट्र्याक र पारा–मैत्री जिमखानाको चरम अभाव छ ।',
        ],
        [
          '२. समतामूलक खेल लगानी उपाय',
          'खेलकुद बजेटको कम्तीमा **३०% हिस्सा महिला व्यावसायिक लिग, पहुँचयुक्त पारा–खेलकुद एकेडेमी र ग्रामीण विद्यालय एथलेटिक्स** का लागि सुरक्षित गर्नुपर्छ ।',
          'दलीय भागबन्डा हटाई ७७ जिल्लामै बहु–खेल मैदान र खेलाडीलाई नियमित कार्यसम्पादन भत्ता तथा स्वास्थ्य बीमा दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'महिला र पारा–खेलकुदमा सुरक्षित बजेट कोटा तथा जिल्लास्तरीय मैदान निर्माणले नेपाली खेलकुदलाई दिगो पदक र स्वास्थ्य संस्कृति दिलाउँछ ।',
    },
    rubric: [
      ['Notes Para-Taekwondo & women’s feats achieved despite male-cricket skew', 'पारा–खेल र महिला खेलको उपेक्षाका बाबजुद प्राप्त सफलता औँल्याएको'],
      ['Recommends ring-fenced 30% grants for women/para academies and district tracks', '३०% महिला/पारा बजेट कोटा र जिल्ला बहु–खेल मैदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3460',
    subject: 'Media Governance',
    marks: 10,
    sourceTitle: 'Public Service Broadcasting Act & Media Pluralism',
    sourcePath: CONST_PDF,
    en: {
      title: 'Media Ownership Concentration, Paid News & Reforming Public Service Broadcasting',
      question:
        'Conglomerate business houses control major Nepali media houses while rural newspapers collapse without opaque government advertisements (*Samanupatik Bigyapan*)—undermining investigative journalism. Propose reforms for independent media and Public Service Broadcasting.',
      introduction:
        'Democracy withers when editors serve either corporate conglomerate lobbies or state advertising patronage instead of public accountability.',
      sections: [
        [
          '1. Twin Threats to Press Independence',
          '**Corporate Conflict & State Ad Leverage**: Real-estate/bank conglomerates censor critical investigative stories involving sister firms, while Ministries silence outlets by withholding public-notice revenues.',
        ],
        [
          '2. Pluralism & True Public Broadcasting',
          'Transform the merged **Nepal Television & Radio Nepal Public Service Broadcaster (PSB)** into a genuinely **BBC/NHK-Style Independent Statutory Body** governed by a multi-party/civic board—ending ministerial newsroom interference.',
          'Allocate public **Samanupatik Ads** strictly via audited circulation/digital reach metrics managed by an independent Media Council, plus enforce **Cross-Media Ownership Caps & Journalists’ Minimum Pay Enforcement**.',
        ],
      ],
      conclusion:
        'Insulating the new PSB from cabinet control and making state ad allocation algorithmic shields investigative Nepali journalism.',
    },
    ne: {
      title: 'सञ्चार स्वामित्वको केन्द्रीकरण, ‘पेड न्युज’ र सार्वजनिक सेवा प्रसारण (PSB) सुधार',
      question:
        'ठूला व्यापारिक घरानाले मिडिया नियन्त्रण गर्ने र साना सञ्चारमाध्यम सरकारी विज्ञापनको दयामा चल्नुपर्ने अवस्थाले खोज पत्रकारिता कमजोर पारेको छ । स्वतन्त्र मिडिया र सार्वजनिक प्रसारण सुधारका उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सम्पादकीय स्वतन्त्रता कर्पोरेट स्वार्थ वा सरकारी विज्ञापनको तजबिजमा बाँधिएमा लोकतन्त्रको चौथो अङ्ग कमजोर हुन्छ ।',
      sections: [
        [
          '१. प्रेस स्वतन्त्रतामाथिका दोहोरो दबाब',
          '**कर्पोरेट स्वार्थ र सरकारी विज्ञापन हतियार**: बैंक–व्यापार घरानाका मिडियामा मालिकको स्वार्थविरुद्ध समाचार नआउने र मन्त्रालयले विज्ञापन रोकेर पत्रकारितालाई दबाउने प्रवृत्ति छ ।',
        ],
        [
          '२. बहुलवाद र स्वायत्त सार्वजनिक प्रसारण',
          'नेपाल टेलिभिजन र रेडियो नेपाल गाभेर बनेको **सार्वजनिक सेवा प्रसारण (PSB)** लाई सरकारी प्रचारयन्त्रबाट हटाई बीबीसी जस्तै नागरिक–संसदीय स्वतन्त्र बोर्डमा लैजानुपर्छ ।',
          'सरकारी समानुपातिक विज्ञापन स्वतन्त्र अडिट सूचकाङ्कबाट पारदर्शी वितरण गर्दै **मिडिया क्रस–ओनरसिप सीमा र श्रमजीवी पत्रकार न्यूनतम तलब** कडा पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मन्त्रालयको हस्तक्षेपमुक्त PSB र पारदर्शी विज्ञापन प्रणालीले नेपाली खोज पत्रकारितालाई व्यावसायिक र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Identifies corporate cross-ownership censorship + govt ad patronage coercion', 'कर्पोरेट स्वामित्व सेन्सर र सरकारी विज्ञापनको दबाब औँल्याएको'],
      ['Proposes autonomous PSB board, algorithmic ad parity, and cross-ownership caps', 'स्वायत्त PSB बोर्ड, पारदर्शी विज्ञापन सूत्र र स्वामित्व सीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3461',
    subject: 'National Economic Security',
    marks: 5,
    sourceTitle: 'Strategic Petroleum, Grain & Essential Medicine Buffer Policy',
    sourcePath: FIN_PDF,
    en: {
      title: 'Building Strategic Fuel, Food & Medicine Buffer Stocks Against Geopolitical Supply Shocks',
      question:
        'Nepal holds barely 1–2 weeks of petroleum storage and thin emergency antibiotic/insulin buffers despite painful memories of 2015 supply disruptions and pandemic export bans. How should Nepal build strategic reserves?',
      introduction:
        'Landlocked import dependence turns every external border hiccup, Red Sea maritime disruption, or foreign export ban into immediate domestic panic.',
      sections: [
        [
          '1. Razor-Thin Buffer Vulnerability',
          '**Just-in-Time Fragility**: Holding under 15 days of diesel/LPG lets hoarding and black-marketing erupt within 48 hours of any highway or border delay.',
        ],
        [
          '2. Multi-Commodity Strategic Reserves',
          'Expand **NOC Underground & Provincial Fuel Depots** from 10 days toward a **90-Day Strategic Reserve Target** paired with faster Motihari–Amlekhgunj–Chitwan & Siliguri–Jhapa pipelines.',
          'Maintain rolling **6-Month Essential API/Life-Saving Drug Reserves** and regional grain silos rotated cleanly before expiry.',
        ],
      ],
      conclusion:
        'Expanding 90-day fuel depots, regional grain silos, and rolling drug buffers insulates Nepal from external trade shocks.',
    },
    ne: {
      title: 'भूराजनीतिक आपूर्ति सङ्कटविरुद्ध रणनीतिक इन्धन, खाद्यान्न र अत्यावश्यक औषधि भण्डार नीति',
      question:
        '२०७२ को नाकाबन्दी र कोभिड औषधि निर्यात रोकावटको तीतो अनुभवका बाबजुद नेपालसँग १५ दिनभन्दा कमको इन्धन र न्यून औषधि भण्डारण मात्र छ । राष्ट्रिय रणनीतिक जगेडा भण्डार कसरी सुदृढ गर्ने ?',
      introduction:
        'भूपरिवेष्टित र आयातनिर्भर अर्थतन्त्रमा सीमा अवरोध वा विश्वव्यापी युद्धको धक्काबाट बच्न कम्तीमा तीन महिनाको रणनीतिक मौज्दात अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. अल्प भण्डारणको जोखिम',
          '**४८ घण्टामै कालोबजारी**: १०–१५ दिनको मात्र भण्डारण क्षमता हुँदा सानो अवरोधमा पनि बजारमा हाहाकार र कृत्रिम अभाव सुरु हुन्छ ।',
        ],
        [
          '२. बहु–वस्तु रणनीतिक भण्डारण योजना',
          'पेट्रोलियम भण्डारण क्षमतालाई **९० दिने रणनीतिक लक्ष्य** मा पुर्‍याउन प्रादेशिक डिपो विस्तार तथा चितवन र झापासम्म पाइपलाइन जोड्नुपर्छ ।',
          'जीवनरक्षक औषधि र इन्सुलिनको **६ महिने घुम्ती भण्डार** र प्रादेशिक अन्न साइलोज निरन्तर अद्यावधिक राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        '९० दिने इन्धन डिपो, प्रादेशिक अन्न गोदाम र घुम्ती औषधि मौज्दातले नेपाललाई बाह्य आपूर्ति झट्काबाट सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Notes <15-day fuel buffer vulnerability triggering panic within 48 hours', '१५ दिनमुनिको इन्धन भण्डारले ४८ घण्टामै अभाव सिर्जना गर्ने देखाएको'],
      ['Proposes 90-day regional fuel depots, pipelines, and rolling 6-mo drug stocks', '९० दिने डिपो, पाइपलाइन र ६ महिने घुम्ती औषधि भण्डार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3462',
    subject: 'Heritage Urbanism',
    marks: 5,
    sourceTitle: 'Zero-Car Historic Core Zones — Patan, Bhaktapur & Bandipur',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Zero-Car Historic Core Walkability in Patan, Bhaktapur, Bandipur & Tansen',
      question:
        'Heavy diesel vans, roaring motorbikes, and chaotic parking choke medieval stone courtyards of Patan and Kathmandu Durbar squares, eroding pedestrian charm. Assess expanding Bandipur/Bhaktapur-style Zero-Car Zones.',
      introduction:
        'Pedestrianizing historic cores boosts boutique retail, protects ancient timber foundations from vibration, and delights tourists and elders alike.',
      sections: [
        [
          '1. Motorization Damage to Heritage Cores',
          '**Vibration & Visual Pollution**: Exhaust soot darkens carved *Tundals* while nonstop honking ruins tranquil courtyard heritage.',
        ],
        [
          '2. Smart Pedestrianization Design',
          'Enforce **Time-Windowed Motorized Bans (7 AM–9 PM)** across inner Patan, Hanumandhoka, Tansen, and Thamel—granting night/early-morning shop supply windows plus free silent **Electric Buggy Shuttles** for elders and residents.',
          'Construct **Perimeter Park-and-Ride Garages** outside historic city gates tied to clean stone-paved walking plazas.',
        ],
      ],
      conclusion:
        'Perimeter park-and-rides with silent electric resident shuttles revive safe, vibrant walking heritage towns like Bandipur nationwide.',
    },
    ne: {
      title: 'पाटन, भक्तपुर, बन्दीपुर र तानसेनका ऐतिहासिक भित्री बस्तीमा गाडी–निषेधित पैदल क्षेत्र (Zero-Car Zones)',
      question:
        'डिजेल भ्यान र मोटरसाइकलको भिड तथा धुवाँले पाटन, बसन्तपुर र तानसेनका ऐतिहासिक चोकको शान्ति र काष्ठकला बिगारिरहेका छन् । बन्दीपुर/भक्तपुर मोडलको पैदल क्षेत्र विस्तार कसरी गर्ने ?',
      introduction:
        'सवारीमुक्त ऐतिहासिक बजारले सम्पदाको आयु लम्ब्याउनुका साथै पर्यटक बसाइ र स्थानीय खुद्रा व्यापार झन् बढाउने विश्वव्यापी प्रमाण छ ।',
      sections: [
        [
          '१. सवारी चापले सम्पदामा पारेको असर',
          '**कम्पन र कालो ध्वाँसो**: गाडीको कम्पनले प्राचीन मन्दिरको जग कमजोर पार्ने र धुवाँले टुँडालका बुट्टा कालो बनाउने समस्या छ ।',
        ],
        [
          '२. स्मार्ट पैदल क्षेत्र व्यवस्थापन',
          'भित्री पाटन, हनुमन्ढोका, ठमेल र तानसेनमा **बिहान ७–राति ९ बजेसम्म सवारी निषेध** गरी सामान ढुवानी राति र बिहान सबेरै मात्र खोल्नुपर्छ ।',
          'बाहिरी गेटमा बहु–तले पार्किङ र ज्येष्ठ नागरिक तथा बासिन्दाका लागि निःशुल्क **विद्युतीय सटल बगी** सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बाहिरी पार्किङ र निःशुल्क विद्युतीय बगीसहितको पैदल नीतिले नेपालका प्राचीन सहरलाई विश्वस्तरीय जीवन्त सम्पदा गन्तव्य बनाउँछ ।',
    },
    rubric: [
      ['Links vehicle vibrations/soot to damaged timber carvings and tourist loss', 'कम्पन र धुवाँले सम्पदा र पर्यटकीय आकर्षण बिगारेको देखाएको'],
      ['Proposes 7am-9pm bans, night supply windows, perimeter garages, and e-buggies', 'रात्रि ढुवानी समय, बाहिरी पार्किङ र विद्युतीय बगी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3463',
    subject: 'Post-LDC Trade Strategy',
    marks: 10,
    sourceTitle: 'Nepal LDC Graduation Smooth Transition Strategy (2026)',
    sourcePath: FIN_PDF,
    en: {
      title: 'Post-2026 LDC Graduation: Navigating Lost TRIPS Pharma Waivers & Tariff Eroding Margins',
      question:
        'When Nepal graduates from Least Developed Country (LDC) status in November 2026, domestic exporters and generic drugmakers will gradually lose LDC Duty-Free Quota-Free (DFQF) access and WTO TRIPS pharmaceutical patent exemptions. Outline a smooth transition strategy.',
      introduction:
        'LDC graduation signals proud social progress, yet strips away vital trade safety nets before Nepal’s manufacturing productivity matches competitors.',
      sections: [
        [
          '1. Dual Post-Graduation Shocks',
          '**Tariff Cliff (2029 EU EBA Expiry)**: Nepali pashmina, carpets, and garments risk 8%–12% EU tariff hikes unless Nepal qualifies quickly for **GSP+**, requiring strict ILO/UN environmental conventions compliance.',
          '**TRIPS Medicine Patent Costs**: Losing LDC pharmaceutical waivers risks higher prices on newer patented oncology/chronic generics once transition grace periods close.',
        ],
        [
          '2. Smooth Transition Playbook',
          'Ratify and audit remaining **27 Core ILO/Human-Rights/Climate Conventions** fast to secure uninterrupted **EU GSP+ Zero-Tariff Access** after 2029.',
          'Use WTO **TRIPS Flexibilities (Compulsory Licensing & Bolar Exceptions)** aggressively for public-health generics and negotiate bilateral Trade Agreements (e.g., UK DCTS, India RoO updates).',
          'Shift export competitiveness from tariff preference rents toward **Quality, Branded Origin, Cold Logistics & Hydro-Green Certification**.',
        ],
      ],
      conclusion:
        'Securing EU GSP+ early, exercising TRIPS health flexibilities, and lifting factory productivity turn 2026 graduation into sustainable economic maturity.',
    },
    ne: {
      title: 'सन् २०२६ को LDC स्तरोन्नतिपछिको रणनीति: भन्सार सहुलियत ह्रास र TRIPS औषधि छुट समाप्ति',
      question:
        'सन् २०२६ नोभेम्बरमा अतिकम विकसित राष्ट्र (LDC) बाट स्तरोन्नति भएपछि नेपाली निर्यातले पाउँदै आएको भन्सार–रहित सुविधा र औषधि उद्योगको बौद्धिक सम्पत्ति (TRIPS) छुट क्रमशः समाप्त हुनेछ । सहज संक्रमणको रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'LDC बाट माथि उक्लिनु गौरवको विषय भए पनि औद्योगिक उत्पादकत्व नबढ्दै सहुलियत गुम्दा निर्यात र जनस्वास्थ्य लागत बढ्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. स्तरोन्नतिपछिका दोहोरो झट्का',
          '**भन्सार वृद्धिको मार**: सन् २०२९ पछि युरोपेली EBA छुट सकिँदा नेपाली गार्मेन्ट, कार्पेट र पस्मिनामा ८–१२% कर लाग्ने खतरा छ ।',
          '**TRIPS औषधि छुट समाप्ति**: नयाँ पेटेन्टेड औषधि स्वदेशमा सस्तो जेनेरिक बनाउन पाउने LDC सुविधा गुम्दा उपचार खर्च महँगिन सक्छ ।',
        ],
        [
          '२. सहज संक्रमण कार्ययोजना',
          'युरोपेली **GSP+ शून्य–भन्सार सुविधा** पाउन २७ वटा अन्तर्राष्ट्रिय श्रम, मानवअधिकार र जलवायु महासन्धिको कार्यान्वयन प्रतिवेदन समयमै पूरा गर्नुपर्छ ।',
          'जनस्वास्थ्य जोगाउन विश्व व्यापार संगठनको **TRIPS लचकता (Compulsory Licensing)** प्रयोग गर्ने र बेलायत DCTS तथा भारतसँग उत्पत्तिको नियम (RoO) अद्यावधिक गर्नुपर्छ ।',
          'निर्यात प्रतिस्पर्धालाई केवल भन्सार छुटबाट गुणस्तर, ब्रान्डिङ र हरित प्रमाणीकरणमा उकाल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'GSP+ योग्यता सुनिश्चितता, TRIPS जनस्वास्थ्य लचकता र स्वदेशी उत्पादकत्व वृद्धिले स्तरोन्नतिपछिको व्यापार झट्का सहजै पचाउन सक्षम बनाउँछ ।',
    },
    rubric: [
      ['Covers both EU EBA tariff cliff (8-12%) and TRIPS generic pharma waiver loss', 'EU भन्सार सहुलियत समाप्ति र TRIPS औषधि छुट गुम्ने दुवै असर समेटेको'],
      ['Proposes 27-convention GSP+ fast-track + TRIPS compulsory licensing + productivity', 'GSP+ तयारी, TRIPS लचकता र गुणस्तर प्रतिस्पर्धा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3464',
    subject: 'Long-Term Development Vision',
    marks: 5,
    sourceTitle: 'Sixteenth Periodic Plan & Nepal Vision 2100 Coherence',
    sourcePath: SO_PDF,
    en: {
      title: 'Aligning Nepal’s 16th Plan & Vision 2100 With Provincial & Municipal Realities',
      question:
        'Critics argue Nepal’s grand 5-year Periodic Plans and 25-year Vision 2100 ambitions read like central wish-lists ignored by annual federal ministries and local mayors alike. How can long-term plans bind actual budgets?',
      introduction:
        'Without enforced links between NPC macro-visions, annual Medium-Term Expenditure Frameworks (MTEF), and 753 municipal budgets, plans remain ceremonial books.',
      sections: [
        [
          '1. Causes of Plan–Budget Disconnect',
          '**Pork-Barrel Annual Splits**: Political coalition shifts shred carefully sequenced 5-year projects into thousands of unfunded *Tukre* pet schemes every June.',
        ],
        [
          '2. Binding Coherence Mechanisms',
          'Make **NPC Project Bank & MTEF Readiness** mandatory legal gates—prohibiting any federal or provincial infrastructure project from receiving Line-Item funds without vetted feasibility and multi-year commitment.',
          'Institutionalize **Inter-Governmental Fiscal & Planning Compacts** tying provincial/municipal matching grants directly to shared 16th Plan productivity, nutrition, and climate KPIs.',
        ],
      ],
      conclusion:
        'Gating budgets strictly behind Project Bank readiness turns paper periodic plans into disciplined multi-year execution.',
    },
    ne: {
      title: 'सोह्रौँ योजना र दीर्घकालीन सोच २१०० लाई प्रदेश तथा स्थानीय तहको वास्तविक बजेटसँग जोड्ने उपाय',
      question:
        'नेपालका आवधिक योजना र दीर्घकालीन सोच २१०० आकर्षक दस्तावेज भए पनि वार्षिक बजेट र स्थानीय तहको कार्यप्रणालीमा प्रतिबिम्बित हुँदैनन् । योजना र बजेटबीचको यो खाडल कसरी पुर्ने ?',
      introduction:
        'मध्यकालीन खर्च संरचना (MTEF) र आयोजना बैंकको कडा अनुशासनबिना योजना आयोगका लक्ष्यहरू केवल सन्दर्भ पुस्तकमा सीमित हुन्छन् ।',
      sections: [
        [
          '१. योजना र बजेटबीचको विच्छेद',
          '**टुक्रे र पहुँचवाल आयोजना**: सत्ता समीकरण बदलिँदा ५ वर्षे प्राथमिकता पन्छाएर असारमा हजारौँ साना टुक्रे योजना बजेटमा घुसाउने प्रवृत्ति छ ।',
        ],
        [
          '२. बाध्यकारी समन्वय संयन्त्र',
          '**राष्ट्रिय आयोजना बैंक र MTEF** मा पूर्वतयारी पूरा भई प्रविष्ट नभएका कुनै पनि आयोजनामा बजेट नराख्ने कानुनी अनुशासन लागू गर्नुपर्छ ।',
          'सङ्घ, प्रदेश र पालिकाबीच साझा उत्पादकत्व, पोषण र जलवायु सूचकाङ्क (KPIs) मा आधारित **समपूरक अनुदान सम्झौता** गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'आयोजना बैंकको अनिवार्य छनोट र तीन तहको नतिजामुखी अनुदान आबद्धताले आवधिक योजनालाई वास्तविक कार्यान्वयनमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Critiques June pork-barrel Tukre schemes overriding 5-year plans', 'टुक्रे राजनीतिक योजनाले ५ वर्षे प्राथमिकता भत्काउने कमजोरी देखाएको'],
      ['Proposes mandatory Project Bank/MTEF gates + intergovernmental KPI compacts', 'आयोजना बैंक/MTEF अनिवार्यता र अन्तर–सरकारी KPI सम्झौता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3465',
    subject: 'Heritage Restitution',
    marks: 5,
    sourceTitle: 'Ancient Monument Preservation Act 2013 & Artifact Repatriation',
    sourcePath: HIST_PDF,
    en: {
      title: 'Repatriating Stolen Nepali Sculptures From Foreign Museums & Securing Local Temples',
      question:
        'Citizen campaigns like *Nepal Heritage Recovery Campaign* have helped bring back priceless stolen Laxmi-Narayan and Uma-Maheshwar sculptures from US and European museums—yet returned deities sit locked in museum vaults rather than community shrines over theft fears. Propose a comprehensive policy.',
      introduction:
        'Reclaiming Nepal’s stolen sacred art requires both UNESCO provenance diplomacy abroad and community-trusted temple security back home.',
      sections: [
        [
          '1. Restitution & Reinstallation Dilemma',
          '**Un-Inventoried Shrines**: Many returned 11th-century stone *Murtis* stay caged inside Patan Museum because vulnerable roadside *Chapas* still lack alarms or guards.',
        ],
        [
          '2. End-to-End Heritage Custody',
          'Compile a complete **Digital Provenance & Missing-Sculpture Inventory** across all 77 districts paired with proactive diplomatic restitution desks in Washington, London, and Paris.',
          'Install **Micro-GPS Embedded Anchors, Motion-Sensor CCTV & Armed Community *Guthi* Guards** so repatriated gods safely return to living neighborhood worship.',
        ],
      ],
      conclusion:
        'Complete digital temple inventories abroad plus GPS-anchored security at neighborhood shrines restore stolen deities safely to living worship.',
    },
    ne: {
      title: 'विदेशिएका प्राचीन नेपाली मूर्ति स्वदेश फिर्ती र स्थानीय मन्दिर सुरक्षा',
      question:
        'नागरिक अभियान र कूटनीतिक पहलबाट विदेशी संग्रहालयबाट लक्ष्मीनारायण र उमा–महेश्वर जस्ता अमूल्य मूर्ति फर्किए पनि चोरीको डरले टोलका मन्दिरमा नराखी संग्रहालयमा थुन्नुपरेको छ । समग्र नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'चोरिएका सम्पदा फिर्ता ल्याउनु मात्र पर्याप्त होइन; ती जीवन्त मूर्तिलाई पुनः स्थानीय टोलको आस्था र पूजामा सुरक्षित फर्काउनु वास्तविक सफलता हो ।',
      sections: [
        [
          '१. फिर्ती र पुनर्स्थापनाको द्विविधा',
          '**अभिलेख र सुरक्षा अभाव**: ७७ जिल्लाकै मन्दिरका मूर्तिको डिजिटल अभिलेख पूरा नहुनु तथा पुराना सत्तल–पाटीमा पहरा नहुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. पूर्ण सम्पदा सुरक्षा र फिर्ती नीति',
          'सबै मठ–मन्दिरका मूर्तिको **डिजिटल अभिलेख (Provenance Inventory)** तयार पारी विदेशी दूतावासमार्फत सक्रिय कूटनीतिक फिर्ती अभियान चलाउनुपर्छ ।',
          'स्थानीय गुठी र नगरपालिकाको सहकार्यमा **माइक्रो–जीपीएस, सेन्सर र चौबिसै घण्टा सुरक्षा** मिलाई फिर्ता आएका मूर्ति मूल मन्दिरमै पुनर्स्थापित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल मूर्ति सूची र प्रविधियुक्त सामुदायिक मन्दिर सुरक्षाले विदेशिएका देवतालाई सुरक्षित रूपमा जीवित आस्थामा फर्काउँछ ।',
    },
    rubric: [
      ['Addresses dilemma of returned idols locked inside museum vaults over theft fear', 'फर्किएका मूर्ति चोरी डरले संग्रहालयमै थुनिने द्विविधा उठाएको'],
      ['Proposes 77-district digital provenance inventories + GPS/CCTV Guthi protection', 'डिजिटल अभिलेख र गुठी/प्रविधि मन्दिर सुरक्षा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3466',
    subject: 'Economic Diplomacy',
    marks: 5,
    sourceTitle: 'Foreign Policy 2077 — Economic & Labor Diplomacy Reform',
    sourcePath: GG_PDF,
    en: {
      title: 'Transforming Nepali Embassies Abroad From Ceremonial Posts into Trade & Labor Defenders',
      question:
        'Despite Nepal’s heavy reliance on foreign investment, tourism, and 3 million migrant workers overseas, many Nepali embassies remain under-resourced ceremonial outposts lacking trade analysts or sufficient labor lawyers. How should embassy performance be reformed?',
      introduction:
        'In an interdependent world, embassies must function as proactive export incubators, tourist brand marketers, and 24/7 crisis shields for overseas citizens.',
      sections: [
        [
          '1. Deficits in Traditional Protocol Diplomacy',
          '**KPI-Free Posting**: Ambassadors rarely face quantified benchmarks on export buyers connected, FDI deals closed, or stranded workers rescued.',
        ],
        [
          '2. Outcome-Based Economic & Labor Missions',
          'Sign **Binding Performance Contracts with Ambassadors** specifying export buyer-seller meets, tourism roadshows, and green-FDI targets alongside MoFA promotions.',
          'Staff major destination missions (Riyadh, Doha, KL, Seoul, Tokyo) with bilingual **Local Labor Lawyers, Female Caseworkers & Transparent Passport-Renewal Vans**.',
        ],
      ],
      conclusion:
        'KPI-accountable trade attachés and bilingual labor-law clinics convert diplomatic missions into high-ROI national engines.',
    },
    ne: {
      title: 'विदेशस्थित नेपाली दूतावासहरूको रूपान्तरण: औपचारिक कूटनीतिबाट व्यापार र श्रमिक रक्षा केन्द्रतर्फ',
      question:
        'नेपालको अर्थतन्त्र वैदेशिक लगानी, पर्यटन र ३० लाखभन्दा बढी प्रवासी श्रमिकमा टिकिरहँदा धेरै दूतावास अझै औपचारिकतामै सीमित छन् । राजदूत र नियोगहरूको कार्यसम्पादन कसरी नतिजामुखी बनाउने ?',
      introduction:
        'आर्थिक कूटनीतिको युगमा दूतावासहरू निर्यात बजार खोज्ने, पर्यटक पठाउने र संकटमा परेका श्रमिक बचाउने सक्रिय इकाइ बन्नुपर्छ ।',
      sections: [
        [
          '१. परम्परागत प्रोटोकल कूटनीतिका कमजोरी',
          '**लक्ष्य र मूल्याङ्कनविहीन नियुक्ति**: कति लगानी भित्रियो, कति व्यापारिक सम्पर्क जुट्यो वा कति श्रमिकले न्याय पाए भन्ने मापन नहुने समस्या छ ।',
        ],
        [
          '२. नतिजामुखी आर्थिक तथा श्रम नियोग सुधार',
          'राजदूतसँग **निर्यात खरिदकर्ता समन्वय, पर्यटन प्रवर्द्धन र हरित एफडीआई (FDI) लक्ष्यसहितको कार्यसम्पादन करार** गर्नुपर्छ ।',
          'प्रमुख श्रम गन्तव्य (रियाद, दोहा, क्वालालम्पुर, सोल) मा स्थानीय भाषा जान्ने **श्रम वकिल, महिला परामर्शदाता र घुम्ती राहदानी सेवा** अनिवार्य राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कार्यसम्पादनमा आधारित राजदूत जवाफदेहिता र श्रमिकमैत्री कानुनी सहायताले कूटनीतिक नियोगको लगानीबाट राष्ट्रलाई प्रत्यक्ष प्रतिफल दिलाउँछ ।',
    },
    rubric: [
      ['Critiques protocol-heavy KPI-free ambassador postings', 'प्रोटोकल–सीमित र कार्यसम्पादन सूचकविहीन नियुक्तिको आलोचना गरेको'],
      ['Proposes ambassador trade/FDI contracts + host-country labor lawyers abroad', 'राजदूत व्यापार करार र गन्तव्य देशका श्रम वकिल परिचालन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3467',
    subject: 'Cultural Institutions',
    marks: 5,
    sourceTitle: 'Traditional *Guthi* Governance & Cultural Land Protection',
    sourcePath: CULT_PDF,
    en: {
      title: 'Reforming *Guthi* Governance: Empowering Living Cultural Trusts Without Land Alienation',
      question:
        'Nepal’s ancient *Guthi* community trusts sustained temples, *Hitis*, *Jatras*, and hospitals for centuries before state nationalization under *Guthi Sansthan* bred neglect and land encroachment. How can Nepal empower community *Guthis* safely?',
      introduction:
        'Past top-down attempts to privatize *Guthi* lands sparked historic Kathmandu Valley protests defending living civic heritage.',
      sections: [
        [
          '1. Failure of Centralized *Guthi Sansthan*',
          '**Lost Acreage & Starved Festivals**: Bureaucratic centralization alienated hereditary *Guthiyars*, letting thousands of *ropanis* of cultural endowment land vanish into urban real estate.',
        ],
        [
          '2. Transparent Community Stewardship',
          'Separate **Chhut/Niji Community *Guthis*** cleanly from state bureaucracy—granting registered *Guthi* assemblies direct management of temple *Jatra* endowments while strictly forbidding commercial land sale (*Non-Alienation Clause*).',
          'Digitize every historic **Rajguthi & Chhut Guthi Parcel Map** publicly with automatic lease inflation indexing to fund living artisans and rituals.',
        ],
      ],
      conclusion:
        'Public digital *Guthi* land registries combined with non-alienable community trust autonomy safeguard centuries-old civic traditions.',
    },
    ne: {
      title: 'गुठी शासन सुधार: जग्गा अतिक्रमण रोक्दै जीवन्त सांस्कृतिक समुदायको सशक्तीकरण',
      question:
        'शताब्दीयौँसम्म जात्रा, पाटीपौवा र मन्दिर धान्ने गुठी प्रथा केन्द्रीकृत गुठी संस्थानमा गएपछि जग्गा हराउने र संस्कार मर्ने क्रम बढेको छ । गुठी जग्गा बिक्री नहुने गरी समुदायलाई कसरी अधिकारसम्पन्न बनाउने ?',
      introduction:
        'गुठी केवल जग्गाको मुद्दा होइन; यो काठमाडौँ उपत्यका र देशभरका अमूर्त जात्रा, पर्व र सामुदायिक उत्तरदायित्वको जीवन्त आधार हो ।',
      sections: [
        [
          '१. केन्द्रीकृत गुठी संस्थानको कमजोरी',
          '**गुठियारको विमुखता र जग्गा हिनामिना**: नोकरशाही नियन्त्रणले स्थानीय गुठियारको अपनत्व खोस्दा हजारौँ रोपनी गुठी जग्गा अतिक्रमणमा पर्‍यो ।',
        ],
        [
          '२. पारदर्शी सामुदायिक गुठी मोडल',
          'गुठीको मूल जग्गा **कहिल्यै बेचबिखन गर्न नपाइने कडा कानुनी बन्देज** राखी निजी र छुट गुठीको सञ्चालन तथा पर्व व्यवस्थापन मूल गुठियार समुदायलाई नै दिनुपर्छ ।',
          'सबै राजगुठी र छुट गुठीका जग्गाको **सार्वजनिक डिजिटल नक्सा र बजारमूल्यअनुसार भाडा समायोजन** गरी जीवन्त पर्व र कलाकारलाई निरन्तर आय सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जग्गा हस्तान्तरण प्रतिबन्धसहितको डिजिटल अभिलेख र गुठियार समुदायको स्वायत्तताले नेपालको प्राचीन गुठी परम्परालाई दिगो बनाउँछ ।',
    },
    rubric: [
      ['Diagnoses centralized Guthi Sansthan alienation & lost endowment lands', 'केन्द्रीकृत गुठी संस्थानले गुठियार विमुख र जग्गा हिनामिना भएको देखाएको'],
      ['Proposes strict non-alienation land locks + digitized leases + community autonomy', 'जग्गा बेच्न नपाइने कानुनी बन्देज र सामुदायिक स्वायत्तता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3468',
    subject: 'Gastro-Diplomacy',
    marks: 5,
    sourceTitle: 'Culinary Soft Power & Food-Safety Branding',
    sourcePath: CULT_PDF,
    en: {
      title: 'Culinary Soft Power: Standardizing Hygienic Nepali, Newari, Thakali & Maithili Gastronomy',
      question:
        'While Thai, Korean, and Indian cuisines drive global diaspora restaurants and tourism loyalty, Nepali cuisine lacks standardized branding beyond street *Momos*. How can Nepal leverage diverse ethnic gastronomy as economic soft power?',
      introduction:
        'From *Yomari* and *Samay Baji* to *Thakali* buckwheat platters, Mithila *Bhakka*, and Mustang *Marpha* ciders, Nepal sits on an uncurated culinary goldmine.',
      sections: [
        [
          '1. Missed Culinary Value',
          '**Hygiene & Narrative Gaps**: Lack of food-safety grading on tourist street stalls and zero global recipe/spice export kits hold back Nepali gastronomy.',
        ],
        [
          '2. Gastro-Diplomacy Toolkit',
          'Launch a national **DFTQC Hygiene Star-Grading Stickers** program for street-food alleys and highway *Thakali/Bhansa* stops alongside culinary tourism trails.',
          'Curate **Ready-to-Cook Himalayan Spice Pastes (*Timur, Jimbu, Gundruk, Sukuti*)** through Nepali missions abroad and diaspora restaurant certification.',
        ],
      ],
      conclusion:
        'Hygienic street-food certification paired with diaspora-backed *Timur–Jimbu* culinary exports turns ethnic flavors into global soft power.',
    },
    ne: {
      title: 'नेपाली पाक–कूटनीति (Gastro-Diplomacy): नेवारी, थकाली, मैथिली र हिमाली परिकारको विश्वव्यापीकरण',
      question:
        'थाई र कोरियन खानाले विश्व पर्यटन र निर्यातमा ठूलो ब्रान्ड बनाउँदा नेपाली परिकार मःमः मै सीमित जस्तो छ । विविध जातीय र क्षेत्रीय नेपाली खानपानलाई सांस्कृतिक र आर्थिक ‘सफ्ट पावर’ मा कसरी बदल्ने ?',
      introduction:
        'योमरी, समयबजी, थकाली थाली, थारू ढिक्री, मैथिली परिकार र टिमुर–जिम्बुको अद्वितीय स्वाद नेपालको अनपेक्षित पर्यटकीय र निर्यात खजाना हो ।',
      sections: [
        [
          '१. वर्तमान कमीकमजोरी',
          '**सरसफाइ र मानकीकरण अभाव**: सडक खाना र राजमार्ग भान्साघरमा गुणस्तर ग्रेडिङ नहुनु तथा रेडी–टु–कुक नेपाली मसला प्याक निर्यात नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. पाक–कूटनीति प्रवर्द्धन उपाय',
          'पर्यटकीय सडक खाना र राजमार्ग होटेलमा **खाद्य प्रविधि विभागको स्वच्छता तारा–स्तरीकरण (Hygiene Grading)** लागू गरी पाक–पर्यटन मार्ग प्रवर्द्धन गर्नुपर्छ ।',
          'नेपाली दूतावास र प्रवासी रेस्टुरेन्टमार्फत **प्रमाणीकृत टिमुर, जिम्बु, गुन्द्रुक र मसला किट** निर्यात विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वच्छता ग्रेडिङ र प्रवासी रेस्टुरेन्ट सञ्जालमार्फत नेपाली मौलिक स्वादको ब्रान्डिङले पर्यटन र मसला निर्यात दुवै उचाल्छ ।',
    },
    rubric: [
      ['Highlights Nepal’s ethnic culinary diversity beyond generic street Momo', 'मःमः भन्दा पर नेवारी, थकाली, थारू र मैथिली विविधता उजागर गरेको'],
      ['Proposes DFTQC hygiene star-grading + Timur/Jimbu spice kit exports', 'स्वच्छता तारा–स्तरीकरण र टिमुर–जिम्बु मसला किट निर्यात सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3469',
    subject: 'Transboundary Water Diplomacy',
    marks: 10,
    sourceTitle: 'Koshi, Gandak & Mahakali River Treaties — Institutional Review',
    sourcePath: CONST_PDF,
    en: {
      title: 'Cross-Border Flood & River Diplomacy: Reforming Koshi, Gandak & Mahakali Joint Mechanisms',
      question:
        'Nepali border farmers suffer chronic monsoon inundation due to unilateral southern embankments and stalled maintenance under legacy Koshi and Gandak treaties, while Mahakali Pancheshwar DPR stalls for decades. Recommend pragmatic diplomatic mechanisms.',
      introduction:
        'Treating transboundary Himalayan rivers purely through adversarial 1950s barrage engineering leaves millions on both sides of the Bihar/UP–Nepal border exposed to monsoon misery.',
      sections: [
        [
          '1. Legacies of Asymmetric Water Treaties',
          '**Stalled Maintenance & Silted Barrages**: Legacy Koshi and Gandak treaties gave upstream flood-damage compensation promises that lagged decades, while unilateral southern flood-dykes block natural Nepal-to-India monsoon drainage.',
          '**28-Year Mahakali Impasse**: Disagreements over water-allocation baseline shares stalled Pancheshwar storage benefits for both neighbors.',
        ],
        [
          '2. Basin-Wide Cooperative Diplomacy',
          'Empower a continuous **Bilateral Joint Flood & Drainage Commission** authorizing automated cross-border culvert drainage audits *before* each June monsoon—removing political friction over seasonal waterlogging.',
          'Adopt **Benefit-Sharing Beyond Cusecs** in future storage negotiations: monetizing flood-control savings, dry-season irrigation certainty, and clean peak power fairly between upstream Nepal and downstream India.',
          'Ensure transparent **Hydro-Meteorological Real-Time Data Exchanges** extending basin-wide flood warnings 24 hours earlier.',
        ],
      ],
      conclusion:
        'Shifting river diplomacy from zero-sum water-volume disputes to shared flood protection, drainage engineering, and regulated storage benefits builds lasting trust.',
    },
    ne: {
      title: 'सीमापार बाढी र जल कूटनीति: कोसी, गण्डक र महाकाली सन्धि संयन्त्रको व्यावहारिक सुधार',
      question:
        'कोसी र गण्डक सन्धिको अधुरो मर्मत तथा सीमापारिका एकतर्फी बाँधले तराईमा डुबान पीडा थप्दा पञ्चेश्वर परियोजना दशकौँ अड्किएको छ । पारस्परिक हितका लागि कस्तो व्यावहारिक जल कूटनीति अपनाउनुपर्छ ?',
      introduction:
        'सन् १९५० को दशकका असमान ब्यारेज संरचना र ढिलो संयुक्त संयन्त्रले सीमाका दुवैतर्फका नागरिकलाई बर्खाको डुबान र हिउँदको सिँचाइ अभावमा राखेको छ ।',
      sections: [
        [
          '१. विगतका सन्धिका समस्या',
          '**बाँध र प्राकृतिक निकास अवरोध**: कोसी–गण्डक पीडितको क्षतिपूर्ति बाँकी रहनु र सीमामा बनेका संरचनाले नेपालबाट बग्ने प्राकृतिक वर्षात् पानी थुनेर डुबान निम्त्याउनु मुख्य समस्या हुन् ।',
          '**पञ्चेश्वरको २८ वर्षे अन्योल**: तल्लो तटीय पानीको उपयोग विवादले बहुउद्देश्यीय लाभ रोकिएको छ ।',
        ],
        [
          '२. बेसिन–स्तरीय सहकार्य कूटनीति',
          'हरेक जेठअगावै सीमाका कल्भर्ट र प्राकृतिक निकास खोल्ने अधिकारसहित **संयुक्त बाढी तथा निकास प्राविधिक आयोग** लाई सक्रिय बनाउनुपर्छ ।',
          'पानीको परिमाण (Cusecs) मात्र गन्नुको सट्टा **बाढी नियन्त्रण बचत, सुक्खा सिँचाइ र पिक बिजुलीको लाभ बाँडफाँड** का आधारमा भविष्यका सम्झौता गर्नुपर्छ ।',
          'नदी प्रणालीमा २४ घण्टाअघिको **रियल–टाइम जलमौसम तथ्याङ्क आदानप्रदान** सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रतिक्रियात्मक गुनासोको सट्टा साझा बाढी–निकास इन्जिनियरिङ र लाभ बाँडफाँडमा आधारित जल कूटनीतिले सीमा डुबान र ऊर्जा अवरोध दुवै सुल्झाउँछ ।',
    },
    rubric: [
      ['Identifies border drainage blocks under unilateral embankments & 28-yr Pancheshwar lag', 'सीमापार निकास अवरोध र पञ्चेश्वरको २८ वर्षे अन्योल औँल्याएको'],
      ['Proposes pre-monsoon joint drainage audits + benefit-sharing storage framing', 'बर्खापूर्व संयुक्त निकास जाँच र लाभ बाँडफाँड ढाँचा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3470',
    subject: 'Diaspora & Venture Capital',
    marks: 5,
    sourceTitle: 'Non-Resident Nepali (NRN) Citizenship & Knowledge Investment',
    sourcePath: CONST_PDF,
    en: {
      title: 'Mobilizing the NRN Diaspora Beyond Remittance Consumption: Angel Capital & Brain-Gain',
      question:
        'With NRN cultural-economic citizenship now operational, how can Nepal convert wealthy professionals in the US, Europe, Australia, and Japan from seasonal festival visitors into angel venture investors and visiting faculty?',
      introduction:
        'Millions of second-generation and professional Nepalis abroad hold top global medical, AI, and engineering expertise—far more valuable than consumption remittances alone.',
      sections: [
        [
          '1. Bottlenecks to Diaspora Capital',
          '**Repatriation Friction & Red Tape**: Complex NRB profit-repatriation approvals, unstable tax rules, and unclear NRN land/share rights deter diaspora angel funds.',
        ],
        [
          '2. Brain-Gain & Venture Pipelines',
          'Create a **Fast-Track Diaspora Angel & Venture Sandbox** letting NRN funds co-invest seamlessly into Nepali SaaS, clean-tech, and tourism startups with clear automated exit repatriation.',
          'Institutionalize **Short-Term Visiting Diaspora Fellowships** bringing senior NRN surgeons, robotics professors, and policymakers to TU/KU/hospitals for 3-month co-teaching residencies.',
        ],
      ],
      conclusion:
        'Frictionless venture repatriation and short visiting fellowships convert Nepal’s global diaspora from distant donors into domestic builders.',
    },
    ne: {
      title: 'गैरआवासीय नेपाली (NRN) पुँजी र ज्ञान परिचालन: रेमिट्यान्स उपभोगबाट एन्जल लगानी र ‘ब्रेन–गेन’ तर्फ',
      question:
        'आर्थिक–सामाजिक एनआरएन नागरिकता सुरु भएपछि अमेरिका, युरोप, अस्ट्रेलिया र जापानमा रहेका दक्ष नेपालीलाई चाडपर्व पाहुनाबाट देशभित्रको भेन्चर लगानीकर्ता र अतिथि प्राध्यापकमा कसरी रूपान्तरण गर्ने ?',
      introduction:
        'विदेशमा रहेका नेपाली वैज्ञानिक, चिकित्सक र उद्यमीको सीप तथा पुँजीलाई स्वदेशी नवप्रवर्तनमा जोड्न सके पलायन नै शक्तिमा बदलिन्छ ।',
      sections: [
        [
          '१. प्रवासी लगानीका अवरोध',
          '**लाभांश फिर्ता र नीतिगत अस्थिरता**: राष्ट्र बैंकबाट मुनाफा फिर्ता लैजाने झन्झटिलो प्रक्रिया र पटक–पटक बदलिने कर नियमले प्रवासी लगानी हच्किन्छ ।',
        ],
        [
          '२. ‘ब्रेन–गेन’ र भेन्चर सेतु',
          'एनआरएन लगानी कोषले नेपाली प्रविधि र हरित उद्यममा लगानी गर्न र सजिलै मुनाफा फिर्ता लान मिल्ने **फास्ट–ट्र्याक डायस्पोरा भेन्चर स्यान्डबक्स** खोल्नुपर्छ ।',
          'विश्वविद्यालय र अस्पतालमा **३ महिने प्रवासी अतिथि प्राध्यापक/चिकित्सक फेलोसिप** संस्थागत गरी प्रत्यक्ष ज्ञान हस्तान्तरण गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'सहज मुनाफा फिर्ता प्रक्रिया र छोटो अवधिको अतिथि फेलोसिपले विश्वव्यापी नेपाली डायस्पोरालाई नेपाल निर्माणको साझेदार बनाउँछ ।',
    },
    rubric: [
      ['Links NRB profit-repatriation friction and tax uncertainty to shy NRN funds', 'लाभांश फिर्ता झन्झट र नीतिगत अस्थिरताले प्रवासी लगानी रोकेको देखाएको'],
      ['Proposes fast-track diaspora VC sandbox + 3-month visiting academic/medical fellowships', 'फास्ट–ट्र्याक डायस्पोरा भेन्चर र अतिथि फेलोसिप सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3471',
    subject: 'Youth & Digital Ethics',
    marks: 5,
    sourceTitle: 'Advertising Regulation & Illegal Crypto-Betting Influencer Crackdowns',
    sourcePath: GG_PDF,
    en: {
      title: 'Cracking Down on Influencer-Promoted Illegal Betting Apps & Youth Financial Ruin',
      question:
        'Popular Nepali YouTubers, comedians, and cricket meme pages routinely promote offshore betting apps, pushing thousands of college youths into secret debt and crypto-laundering. How should regulators police digital influencer marketing?',
      introduction:
        'Offshore betting syndicates use beloved local youth influencers and digital wallet mules to siphon crores secretly out of Nepal.',
      sections: [
        [
          '1. Evasion Behind Offshore Proxy Apps',
          '**Celebrity Normalization & Wallet Mules**: Influencers disguise gambling apps as "cricket prediction games" while syndicates use rented youth e-wallet accounts to settle illicit bets.',
        ],
        [
          '2. Coordinated Legal & Payment Blockade',
          'Impose joint criminal liability on **Nepali Digital Influencers & Ad Agencies** promoting banned betting/unlicensed crypto under the Advertising Regulation Act and Muluki Criminal Code.',
          'Deploy **FIU-Nepal Mule-Account AI Detection** across wallets and banks to freeze illicit betting P2P funnels alongside campus financial literacy.',
        ],
      ],
      conclusion:
        'Holding local promoters liable while flagging e-wallet mule patterns starves offshore youth-gambling syndicates of both hype and cash.',
    },
    ne: {
      title: 'इनफ्लुएन्सरमार्फत अवैध सट्टेबाजी (Betting) प्रचार र युवा वित्तीय बर्बादी नियन्त्रण',
      question:
        'नेपाली युट्युबर र लोकप्रिय पेजहरूले विदेशी सट्टेबाजी र अवैध क्रिप्टो एपको प्रचार गर्दा हजारौँ कलेज युवा गोप्य ऋण र सम्पत्ति शुद्धीकरणको जालोमा फस्दै छन् । डिजिटल प्रचार नियमन कसरी गर्ने ?',
      introduction:
        'लोकप्रिय डिजिटल अनुहारको प्रयोग गरी ‘क्रिकेट भविष्यवाणी खेल’ का नाममा युवापुस्तालाई जुवाको लत र अवैध हुण्डीमा धकेल्ने क्रम बढेको छ ।',
      sections: [
        [
          '१. अवैध प्रवर्द्धनको तरिका',
          '**सेलिब्रिटी आवरण र वालेट म्युल**: जुवा एपलाई खेल भनेर प्रचार गरिने र सामान्य युवाको भाडाको डिजिटल वालेट खाता पैसा ओसारपसारमा दुरुपयोग हुने गरेको छ ।',
        ],
        [
          '२. कानुनी र भुक्तानी अवरोध',
          'विज्ञापन नियमन ऐन र मुलुकी संहिताअन्तर्गत अवैध बेटिङ र क्रिप्टोको प्रचार गर्ने **स्वदेशी इनफ्लुएन्सर र एजेन्सीमाथि कडा कारबाही** गर्नुपर्छ ।',
          'राष्ट्र बैंक FIU र वालेटहरूमा **एआई म्युल–खाता पहिचान प्रणाली** राखी शङ्कास्पद पियर–टु–पियर बेटिङ कारोबार तुरुन्त रोक्का गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय प्रचारकमाथि कानुनी कारबाही र वालेट म्युल खाताको स्वचालित रोक्काले युवा लत र अवैध पुँजी पलायन दुवै रोक्छ ।',
    },
    rubric: [
      ['Identifies influencer normalization and rented youth e-wallet mule networks', 'इनफ्लुएन्सर प्रचार र भाडाको वालेट म्युल नेटवर्क औँल्याएको'],
      ['Proposes Ad-Act liability for promoters + FIU wallet mule anomaly freezes', 'प्रचारकमाथि कानुनी दायित्व र FIU म्युल खाता रोक्का सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3472',
    subject: 'Trans-Himalayan Heritage',
    marks: 5,
    sourceTitle: 'Upper Mustang & Dolpo Monastery Conservation',
    sourcePath: CULT_PDF,
    en: {
      title: 'Saving Upper Mustang & Dolpo’s 15th-Century Sky-Caves & Monastery Murals From Extreme Rain',
      question:
        'Built for arid rain-shadow climates, Lo Manthang’s 15th-century earthen *Gompas* and Mustang’s ancient sky-caves are dissolving rapidly as climate change brings intense liquid rain above 3,800 meters. How can conservation adapt?',
      introduction:
        'Earth-and-mud Tibetan Buddhist wall murals that survived six dry centuries now blister and collapse under unaccustomed monsoon downpours.',
      sections: [
        [
          '1. Climate–Heritage Collision',
          '**Rain in the Rain-Shadow**: Heavy summer downpours melt flat mud roofs in Lo Manthang and Kagbeni, washing away priceless mineral-pigment *Thubchen* and *Jampa* frescoes.',
        ],
        [
          '2. Climate-Adaptive Mud Conservation',
          'Train local **Himalayan Artisan-Conservators** in breathable traditional **Lime-Modified Clay Roof Waterproofing & Controlled Roof Sloping** without sealing mud walls in destructive cement.',
          'Install climate-controlled humidity buffers inside historic *Gompas* and share high-fee Restricted Area permit revenues directly with local monastery upkeep trusts.',
        ],
      ],
      conclusion:
        'Breathable lime-clay roof retrofits and local restricted-fee reinvestments protect Mustang and Dolpo’s priceless murals against warming monsoon rains.',
    },
    ne: {
      title: 'उपल्लो मुस्ताङ र डोल्पाका प्राचीन गुम्बा तथा भित्तेचित्रमा जलवायु परिवर्तनजन्य वर्षाको क्षति रोकथाम',
      question:
        'सुक्खा वृष्टिछाया क्षेत्रका लागि बनेका लोमान्थाङ र डोल्पाका १५औँ शताब्दीका माटोका गुम्बा तथा आकाशे गुफाहरू जलवायु परिवर्तनले ३,८०० मिटरमाथि वर्षा बढ्दा पग्लिने र बिग्रने जोखिममा छन् । संरक्षण कसरी गर्ने ?',
      introduction:
        'छ सय वर्षसम्म सुक्खा हिउँमा सुरक्षित रहेका अमूल्य खनिज रङका भित्तेचित्रहरू अहिले झरी पर्न थालेपछि उप्किन र नष्ट हुन थालेका छन् ।',
      sections: [
        [
          '१. जलवायु र माटो सम्पदाको टकराव',
          '**वृष्टिछायामा झरी**: मुस्ताङको समतल माटो छतमा अत्यधिक पानी जम्दा थुब्चेन र जाम्पा गुम्बाका दुर्लभ भित्तेचित्र र पर्खाल पग्लिने खतरा बढेको छ ।',
        ],
        [
          '२. जलवायु–अनुकूलित परम्परागत मर्मत',
          'माटोको भित्तामा सिमेन्ट नहाली सास फेर्ने **चुन–माटो मिश्रित वाटरप्रुफ छत र हल्का पानी निकास प्रविधि** मा स्थानीय कालीगढलाई तालिम दिनुपर्छ ।',
          'संरक्षित क्षेत्र (Restricted Area) को महँगो प्रवेश शुल्कको निश्चित हिस्सा सिधै गुम्बा संरक्षण र आर्द्रता नियन्त्रण कोषमा पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'परम्परागत चुन–माटो प्रविधि र प्रवेश शुल्कको स्थानीय पुनःलगानीले हिमाली गुम्बाका प्राचीन कलालाई बदलिँदो वर्षाबाट जोगाउँछ ।',
    },
    rubric: [
      ['Explains rain-shadow earth roofs dissolving under climate-driven liquid rain', 'वृष्टिछायाको माटो छत बदलिँदो झरीले पग्लने वैज्ञानिक समस्या देखाएको'],
      ['Rejects cement; proposes breathable lime-clay waterproofing & permit sharing', 'सिमेन्ट अस्वीकार गरी चुन–माटो वाटरप्रुफिङ र शुल्क साझेदारी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3473',
    subject: 'Creative Industries',
    marks: 5,
    sourceTitle: 'Film Development Board & Cultural Translation Grants',
    sourcePath: CULT_PDF,
    en: {
      title: 'Scaling Nepali Cinema, Theatre & Literature for Global Streaming & International Translation',
      question:
        'Recent critically acclaimed Nepali films (at Venice/Busan) and rich contemporary Nepali/Maithili novels prove creative talent exists—yet tiny local cinemas and weak copyright enforcement limit global monetization. How can Nepal build creative exports?',
      introduction:
        'South Korea and Iran proved original regional cinema and translated literature can build billion-dollar global prestige and tourism waves.',
      sections: [
        [
          '1. Bottlenecks in Nepal’s Creative Economy',
          '**Screen Scarcity & Zero Translation Funds**: Independent filmmakers battle domestic multiplexer cartels while Nepal Academy prints few world-class literary translations.',
        ],
        [
          '2. Creative Export Policy',
          'Offer **International Co-Production Tax Rebates (Cash Back on Domestic Filming Spend)** turning Nepal’s landscapes into South Asian cinema hubs alongside indie theater quotas.',
          'Fund competitive **Literary Translation & Subtitling Fellowships** taking classic Nepali, Newari, and Madheshi works onto global streaming and Penguin/global book markets.',
        ],
      ],
      conclusion:
        'Filming rebates, anti-piracy protection, and professional literary translation turn Nepal’s storytelling wealth into soft-power exports.',
    },
    ne: {
      title: 'नेपाली चलचित्र, रङ्गमञ्च र साहित्यको विश्वव्यापीकरण: ओटीटी र अन्तर्राष्ट्रिय अनुवाद प्रवर्द्धन',
      question:
        'अन्तर्राष्ट्रिय चलचित्र महोत्सवमा नेपाली सिनेमाले प्रशंसा पाउँदै गर्दा सीमित घरेलु हल, कमजोर प्रतिलिपि अधिकार र अनुवाद अभावले सिर्जनात्मक निर्यात हुन सकेको छैन । सिर्जनात्मक उद्योग विस्तारका उपाय लेख्नुहोस् ।',
      introduction:
        'दक्षिण कोरिया र इरानले मौलिक चलचित्र र अनूदित साहित्यबाट विश्वव्यापी प्रतिष्ठा र पर्यटन कमाएझैँ नेपालसँग पनि विशाल कथात्मक पुँजी छ ।',
      sections: [
        [
          '१. सिर्जनात्मक अर्थतन्त्रका अवरोध',
          '**बजार र अनुवाद कमी**: मौलिक कलात्मक फिल्मले स्वदेशमै हल नपाउने र उत्कृष्ट नेपाली, नेवारी तथा मैथिली साहित्यको स्तरीय अङ्ग्रेजी अनुवाद नहुने समस्या छ ।',
        ],
        [
          '२. सिर्जनात्मक निर्यात रणनीति',
          'नेपालमा छायाङ्कन र सह–उत्पादन गर्ने चलचित्रलाई **खर्चमा कर फिर्ता सहुलियत (Filming Cash Rebate)** तथा मौलिक फिल्मलाई हल कोटा र ओटीटी सहजीकरण दिनुपर्छ ।',
          'नेपालका उत्कृष्ट साहित्यलाई विश्व बजारमा पुर्‍याउन **व्यावसायिक साहित्यिक अनुवाद र सबटाइटल फेलोसिप** स्थापना गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'छायाङ्कन सहुलियत, प्रतिलिपि अधिकार संरक्षण र स्तरीय साहित्यिक अनुवादले नेपालको कथा–संस्कृतिलाई विश्वव्यापी सिर्जनात्मक बजारमा पुर्‍याउँछ ।',
    },
    rubric: [
      ['Notes critical festival success limited by tiny domestic screens & translation gap', 'महोत्सव सफलता तर हल र अनुवाद अभावको सीमा औँल्याएको'],
      ['Proposes filming cash-back rebates, co-production, and translation fellowships', 'छायाङ्कन कर फिर्ता, सह–उत्पादन र अनुवाद फेलोसिप सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3474',
    subject: 'Landscape Aesthetics',
    marks: 5,
    sourceTitle: 'Municipal Outdoor Advertising & Scenic Heritage Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Eliminating Visual Pollution: Regulating Garish Billboards, Cable Tangles & Concrete View-Towers',
      question:
        'Garish commercial billboards mask historic mountain ridges, overhead cable tangles blight temple skylines, and taxpayer-funded concrete "View-Towers" scar natural hilltops across Nepal. Make the case for aesthetic landscape regulation.',
      introduction:
        'Tourists fly thousands of miles to see natural Himalayan ridges and brick craft—not concrete novelty towers and liquor hoardings.',
      sections: [
        [
          '1. Self-Defeating Visual Clutter',
          '**Wasted View-Tower Spending**: Municipalities poured millions into ugly multi-story concrete *View-Towers* atop already panoramic hilltops while leaving heritage facades draped in dead telecom wires.',
        ],
        [
          '2. Scenic Aesthetic Bylaws',
          'Enforce **Zero-Billboard Scenic Highway & Heritage Buffers**, ban municipal capital spending on **Concrete Hilltop View-Towers** in favor of discreet wooden benches and trail signs, and require **Shared Underground Utility Conduits** across heritage zones.',
        ],
      ],
      conclusion:
        'Clearing overhead wire cobwebs, curbing garish billboards, and halting pointless hilltop concrete towers restores Nepal’s natural majesty.',
    },
    ne: {
      title: 'दृश्य प्रदूषण (Visual Pollution) नियन्त्रण: भद्दा होर्डिङ बोर्ड, तारको जालो र कङ्क्रिट भ्यु–टावर रोक',
      question:
        'हिमाली र सांस्कृतिक दृश्य छेक्ने भद्दा होर्डिङ बोर्ड, मन्दिरअघिका तारका जालो र प्राकृतिक डाँडामा करदाताको पैसाले बन्ने कङ्क्रिट ‘भ्यु–टावर’ ले नेपालको सौन्दर्य बिगारिरहेका छन् । दृश्य सौन्दर्य नियमनको औचित्य लेख्नुहोस् ।',
      introduction:
        'विश्वभरका पर्यटक प्राकृतिक पहाड र मौलिक सम्पदा हेर्न आउँछन्, डाँडामाथि ठड्याइएका अनुत्पादक कङ्क्रिट टावर र रक्सी–सिमेन्टका बोर्ड हेर्न होइनन् ।',
      sections: [
        [
          '१. आत्मघाती दृश्य अराजकता',
          '**भ्यु–टावर अपव्यय र तारको जालो**: प्राकृतिक रूपमै रमणीय डाँडामा अर्बौँ खर्चेर भ्यु–टावर बनाइनु तथा सम्पदा क्षेत्रमै मृत केबल–बिजुलीका तार झुण्ड्याइनु मुख्य विकृति हुन् ।',
        ],
        [
          '२. सौन्दर्य र वास्तुकला मापदण्ड',
          'सम्पदा क्षेत्र र राजमार्गका मनोरम बिन्दुलाई **होर्डिङ–मुक्त क्षेत्र** घोषणा गरी **कङ्क्रिट भ्यु–टावर निर्माणमा बजेट पूर्ण प्रतिबन्ध** लगाउनुपर्छ ।',
          'सम्पदा बस्तीमा **साझा भूमिगत तार नाली** अनिवार्य गरी स्थानीय काष्ठ–ढुङ्गामैत्री साना विश्रामस्थल मात्र निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भ्यु–टावर खर्च रोकी होर्डिङ बोर्ड हटाउँदा र तार भूमिगत गर्दा नेपालको प्राकृतिक तथा सांस्कृतिक सौन्दर्यको आकर्षण अक्षुण्ण रहन्छ ।',
    },
    rubric: [
      ['Critiques concrete view-tower waste, telecom cobwebs, and scenic billboards', 'भ्यु–टावर अपव्यय, तारको जालो र होर्डिङ बोर्डको आलोचना गरेको'],
      ['Advocates zero-billboard scenic zones, view-tower bans, and shared cable ducts', 'होर्डिङ–मुक्त क्षेत्र, भ्यु–टावर रोक र भूमिगत तार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3475',
    subject: 'Community Tourism Ethics',
    marks: 5,
    sourceTitle: 'Community Homestay Guidelines & Authentic Cultural Respect',
    sourcePath: CULT_PDF,
    en: {
      title: 'Community Homestays: Guarding Against Commercial Resort Capture & Cultural Commodification',
      question:
        'Popular Nepali homestays in Sirubari, Ghalegaun, and Tharu villages risk losing authenticity as outside hoteliers buy up plots for "fake homestays" and demand staged cultural dances on command. How can homestays stay authentic and community-owned?',
      introduction:
        'True community homestays distribute tourist rupees across ordinary village kitchens rather than enriching distant city resort investors.',
      sections: [
        [
          '1. Warning Signs of Homestay Capture',
          '**Resort Imposters & Token Performances**: Concrete multi-story hotels exploit homestay tax breaks while reducing indigenous culture to rushed 15-minute photo-op dances.',
        ],
        [
          '2. Strict Community-Homestay Standards',
          'Restrict tax-exempt **Homestay Certification** strictly to **Owner-Occupied Local Family Homes (Max 5 Guest Rooms)** managed by rotational village committees.',
          'Replace forced late-night stage shows with respectful **Participatory Cultural Immersion** (shared cooking, harvest walks, indigenous storytelling).',
        ],
      ],
      conclusion:
        'Capping certified homestays at owner-occupied 5-room village homes preserves authenticity and equitable rural wealth sharing.',
    },
    ne: {
      title: 'सामुदायिक होमस्टे सुरक्षा: बाह्य रिसोर्ट कब्जा र संस्कृतिको सतही व्यापारीकरण रोकथाम',
      question:
        'सिरुबारी, घलेगाउँ र थारू होमस्टेमा बाहिरी लगानीकर्ताले ठूला होटेललाई नै ‘होमस्टे’ नाम दिएर कर छुट लिने र स्थानीय संस्कृतिलाई केवल देखावटी नाचमा सीमित पार्ने जोखिम बढेको छ । मौलिकता र स्वामित्व कसरी जोगाउने ?',
      introduction:
        'सामुदायिक होमस्टेको मूल मर्म स्थानीय परिवारको भान्सा र संस्कृतिमा पाहुनाको सहभागितामार्फत गाउँमै समानुपातिक आम्दानी बाँड्नु हो ।',
      sections: [
        [
          '१. होमस्टे विचलनका सङ्केत',
          '**नक्कली होमस्टे र संस्कृति प्रदर्शन**: बहु–तले रिसोर्टले होमस्टेको सहुलियत दुरुपयोग गर्ने र आदिवासी जीवनशैलीलाई सस्तो मनोरञ्जनमा बदल्ने प्रवृत्ति देखिएको छ ।',
        ],
        [
          '२. कडा सामुदायिक होमस्टे मापदण्ड',
          'होमस्टे दर्ता र कर सहुलियत **स्थानीय घरधनी स्वयं बसोबास गर्ने अधिकतम ५ कोठासम्मको घर** र चक्रीय सामुदायिक समितिमा मात्र सीमित गर्नुपर्छ ।',
          'देखावटी मञ्च कार्यक्रमभन्दा पाहुनालाई स्थानीय पाककला, खेती र मौलिक लोककथामा सम्मानजनक सहभागिता गराउने अभ्यास बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'अधिकतम ५ कोठे स्थानीय परिवारको स्वामित्व र सम्मानजनक सांस्कृतिक आदानप्रदानले होमस्टे पर्यटनलाई दिगो र न्यायपूर्ण राख्छ ।',
    },
    rubric: [
      ['Critiques concrete hotel imposters using homestay tax breaks and staged shows', 'ठूला होटेलले होमस्टे सुविधा लिने र संस्कृति सतही बनाउने जोखिम देखाएको'],
      ['Caps certified homestays at owner-occupied 5 rooms with rotational co-ops', 'स्थानीय बसोबासयुक्त अधिकतम ५ कोठा र चक्रीय समिति मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3476',
    subject: 'Diplomatic Capacity',
    marks: 5,
    sourceTitle: 'Institute of Foreign Affairs (IFA) & Diplomatic Specialization',
    sourcePath: GG_PDF,
    en: {
      title: 'Modernizing Nepal’s Foreign Service: Tech, Climate, Trade & Water Negotiation Cadres',
      question:
        'Twenty-first-century diplomacy hinges on complex WTO trade law, carbon markets, cybersecurity, and transboundary hydrology—yet Nepal’s Foreign Service still relies heavily on generalist rotations. How should IFA and MoFA build specialist diplomats?',
      introduction:
        'Without deep domain mastery inside treaty rooms, small states risk signing suboptimal trade, river, or digital agreements.',
      sections: [
        [
          '1. Generalist Vulnerability',
          '**Frequent Transfers & Thin Technical Backups**: Rotating officers randomly between consular desks, UN climate talks, and border boundary committees erodes institutional memory.',
        ],
        [
          '2. Track-Based Specialization',
          'Upgrade the **Institute of Foreign Affairs (IFA)** into an autonomous diplomatic staff college offering mandatory mid-career **WTO Law, Climate Finance, Cyber-Diplomacy & Hydro-Politics Tracks**.',
          'Authorize structured **Lateral Technical Attachés** (lawyers, economists, hydrologists) permanently co-embedded inside Geneva, New York, Delhi, and Beijing missions.',
        ],
      ],
      conclusion:
        'Blending career foreign-service generalists with embedded technical legal/climate tracks sharpens Nepal’s global negotiating edge.',
    },
    ne: {
      title: 'नेपाली परराष्ट्र सेवाको आधुनिकीकरण: व्यापार, जलवायु, जलस्रोत र प्रविधि कूटनीतिक विशेषज्ञता',
      question:
        'एक्काइसौँ शताब्दीको कूटनीति विश्व व्यापार कानुन, कार्बन बजार, साइबर सुरक्षा र सीमापार जलविज्ञानमा केन्द्रित हुँदा सामान्य सरुवा प्रणालीमा चल्ने परराष्ट्र सेवाले कसरी विशेषज्ञ क्षमता विकास गर्नुपर्छ ?',
      introduction:
        'जटिल अन्तर्राष्ट्रिय सन्धि–सम्झौताको मस्यौदा र वार्तामा गहिरो प्राविधिक दक्षता नहुँदा साना राष्ट्रले दीर्घकालीन राष्ट्रिय हित गुमाउने जोखिम रहन्छ ।',
      sections: [
        [
          '१. सामान्य सरुवा प्रणालीका सीमा',
          '**संस्थागत स्मरण अभाव**: कन्सुलर डेस्क, जलवायु वार्ता र सीमा समितिबीच छिटो–छिटो सरुवा हुँदा गहिरो प्राविधिक दक्षता विकसित हुन पाउँदैन ।',
        ],
        [
          '२. ट्र्याक–आधारित विशेषज्ञ कूटनीति',
          'परराष्ट्र मामिला अध्ययन प्रतिष्ठान (IFA) लाई स्तरोन्नति गरी **WTO कानुन, जलवायु वित्त, साइबर कूटनीति र जलस्रोत वार्ता** मा अनिवार्य विशेषज्ञ ट्र्याक चलाउनुपर्छ ।',
          'जेनेभा, न्युयोर्क, दिल्ली र बेइजिङ जस्ता मुख्य नियोगमा स्थायी **प्राविधिक सहचारी (अर्थशास्त्री, जलविद् र अन्तर्राष्ट्रिय कानुनविद्)** संलग्न गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'विशिष्ट विषयगत ट्र्याक तालिम र स्थायी प्राविधिक सहचारी परिचालनले विश्व मञ्चमा नेपालको मोलमोलाइ क्षमता बलियो बनाउँछ ।',
    },
    rubric: [
      ['Links rapid generalist rotation to thin treaty memory on water/climate/WTO', 'छिटो सरुवाले जलवायु–जलस्रोत–व्यापार वार्ता क्षमता कमजोर पारेको देखाएको'],
      ['Proposes autonomous IFA specialist tracks + embedded technical attachés', 'IFA विशेषज्ञ ट्र्याक र स्थायी प्राविधिक सहचारी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3477',
    subject: 'Wildlife Trafficking',
    marks: 5,
    sourceTitle: 'CITES Implementation & Trans-Himalayan Wildlife Crime Control',
    sourcePath: GEO_PDF,
    en: {
      title: 'Disrupting Cross-Border Wildlife Contraband Corridors (Pangolin, Rhino & Red Sandalwood)',
      question:
        'Sitting between biodiversity-rich South Asia and massive East Asian demand markets, Nepal faces organized transit syndicates trafficking pangolin scales, tiger skins, and *Shahtoosh*. How can intelligence-led policing dismantle transit networks?',
      introduction:
        'Arresting poor mountain porters carrying pangolin scales leaves international masterminds untouched unless financial trails and border intelligence connect.',
      sections: [
        [
          '1. Nepal’s Transit Corridor Dilemma',
          '**Porter Arrests Without Kingpins**: Porous northern mountain trails and southern highway freight conceal illicit wildlife parts bound across Tibet.',
        ],
        [
          '2. Intelligence & Forensic Policing',
          'Empower the **Wildlife Crime Control Bureau (WCCB)** with **DNA Forensic Barcoding, Financial Asset-Tracing (FIU-Nepal) & Sniffer Dog Units** at Tatopani, Rasuwagadhi, and Tribhuvan Airport.',
          'Deepen real-time **SAARC/Nepal–India–China Border Intelligence Swaps** while expanding informant rewards inside buffer-zone communities.',
        ],
      ],
      conclusion:
        'Following the illicit money trail via WCCB–FIU intelligence and DNA forensics dismantles wildlife syndicates above street-level porters.',
    },
    ne: {
      title: 'सीमापार वन्यजन्तु तस्करी (सालक, गैंडा, बाघ) सञ्जाल भत्काउन गुप्तचर र फरेन्सिक प्रहरी व्यवस्था',
      question:
        'दक्षिण एसियाली जैविक विविधता र पूर्वी एसियाली बजारको बीचमा रहेकाले नेपाल सालकको खपटा, बाघको छाला र रक्तचन्दन तस्करीको ट्रान्जिट बन्ने जोखिममा छ । भरिया मात्र होइन, मुख्य गिरोह समात्ने उपाय लेख्नुहोस् ।',
      introduction:
        'गरिब भरिया पक्रिएर मात्र वन्यजन्तु तस्करी रोकिँदैन; अवैध पैसाको प्रवाह, डीएनए पहिचान र त्रिदेशीय गुप्तचर समन्वय अनिवार्य छ ।',
      sections: [
        [
          '१. ट्रान्जिट अपराधका कमजोरी',
          '**मुख्य नाइके जोगिनु**: उत्तरी नाका र भन्सारमा भरिया मात्र पक्राउ पर्ने तर अन्तर्राष्ट्रिय कारोबारी र हुण्डी पैसाको सञ्जाल नखुल्ने समस्या छ ।',
        ],
        [
          '२. गुप्तचर र फरेन्सिक सुदृढीकरण',
          'वन्यजन्तु अपराध नियन्त्रण ब्युरो (WCCB) लाई **डीएनए फरेन्सिक, FIU–नेपालमार्फत वित्तीय सम्पत्ति छानबिन र तालिमप्राप्त कुकुर इकाइ** ले सुसज्जित गर्नुपर्छ ।',
          'नेपाल–भारत–चीन सीमा प्रहरीबीच वास्तविक–समय सूचना साटासाट र मध्यवर्ती समुदायमा गोप्य सुराकी प्रोत्साहन बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'वित्तीय सम्पत्ति ट्र्याकिङ, डीएनए फरेन्सिक र त्रिदेशीय सीमा सूचना समन्वयले वन्यजन्तु तस्करीको मुख्य जरो काट्छ ।',
    },
    rubric: [
      ['Critiques arresting mountain porters while international financiers escape', 'भरिया मात्र समातिएर मुख्य लगानीकर्ता उम्किने कमजोरी देखाएको'],
      ['Proposes WCCB DNA forensics, FIU money tracing, and trilateral intel swaps', 'डीएनए फरेन्सिक, FIU वित्तीय छानबिन र त्रिदेशीय सूचना समन्वय सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3478',
    subject: 'Border Flood Infrastructure',
    marks: 5,
    sourceTitle: 'Nepal–India Joint Committee on Inundation & Flood Management (JCIFM)',
    sourcePath: GEO_PDF,
    en: {
      title: 'Solving Chronic Border Inundation Along Tarai Settlements Through Joint Technical Audits',
      question:
        'Border-parallel roads and raised dykes constructed inches inside neighboring territory turn Nepali Tarai settlements like Gaur, Tilathi, and Banke into seasonal lakes every August. Suggest constructive technical diplomacy.',
      introduction:
        'Water obeys gravity rather than political pillars; raising blind border dykes without proportional cross-drainage siphons creates recurring humanitarian friction.',
      sections: [
        [
          '1. Anatomy of Border Backwater Flooding',
          '**Blocked Natural Overflows**: Raised East–West border roads and check-structures across minor transboundary streams pond monsoon runoff inside low-lying Madhesh wards.',
        ],
        [
          '2. Preventive Joint Engineering',
          'Conduct mandatory **Joint Pre-Monsoon Hydrological Drainage Audits (JCIFM)** every March–April mapping clogged siphons and undersized border culverts.',
          'Negotiate **Binding Transboundary Culvert-Capacity Standards** requiring *No-Obstruction Drainage* in any future border highway/embankment work.',
        ],
      ],
      conclusion:
        'Binding March culvert audits and joint cross-border drainage standards resolve recurring Tarai border flooding amicably.',
    },
    ne: {
      title: 'तराई सीमावर्ती डुबान समाधान: संयुक्त प्राविधिक निरीक्षण र प्राकृतिक निकास मापदण्ड',
      question:
        'सीमाछेउमा बनेका अग्ला सडक र बाँधले प्राकृतिक पानी निकास थुन्दा गौर, तिलाठी र बाँकेका बस्ती बर्सेनि डुबानमा पर्छन् । संयुक्त प्राविधिक कूटनीतिबाट दिगो समाधान कसरी खोज्ने ?',
      introduction:
        'पानीले राजनीतिक सीमा चिन्दैन; प्राकृतिक ढलानमा पर्याप्त कल्भर्ट र साइफन नराखी बनाइएका सीमा संरचनाले मानवनिर्मित डुबान निम्त्याउँछन् ।',
      sections: [
        [
          '१. सीमावर्ती डुबानको स्वरूप',
          '**प्राकृतिक बहाव थुनिनु**: साना सीमापार खोला र घोलमा अवरोध पुग्दा बर्खाको पानी जमेर नेपालतर्फका बस्ती तालमा परिणत हुन्छन् ।',
        ],
        [
          '२. पूर्व–वर्षा संयुक्त इन्जिनियरिङ समाधान',
          'नेपाल–भारत **संयुक्त बाढी तथा डुबान समिति (JCIFM)** मार्फत हरेक चैत–वैशाखमा थुनिएका साइफन र साँघुरा कल्भर्ट खुलाउने संयुक्त अडिट अनिवार्य गर्नुपर्छ ।',
          'सीमावरिपरि बन्ने कुनै पनि नयाँ सडक वा बाँधमा **‘निकास–अवरोध शून्य मापदण्ड’** बाध्यकारी बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'हरेक चैत–वैशाखको संयुक्त निकास सफाइ र कल्भर्ट मापदण्ड सहमतिले सीमावर्ती तराई डुबानको वार्षिक तनाव अन्त्य गर्छ ।',
    },
    rubric: [
      ['Explains gravity backwater ponding from undersized border road culverts', 'सीमा सडकका साँघुरा कल्भर्टले पानी थुनिने प्राविधिक कारण देखाएको'],
      ['Proposes annual March JCIFM audits + binding No-Obstruction drainage norms', 'चैत–वैशाख संयुक्त अडिट र निकास–अवरोध शून्य मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3479',
    subject: 'Consumer Supply Governance',
    marks: 5,
    sourceTitle: 'Essential Services Operation Act & Festival Market Regulation',
    sourcePath: GG_PDF,
    en: {
      title: 'Ending Festival Gouging: Fixing *Dashain/Tihar* Bus Ticket Syndicates & Sugar/Oil Cartels',
      question:
        'Every *Dashain–Tihar*, commuters face black-market bus tickets and dangerous overloaded night coaches while hoarding drives sudden sugar and cooking-oil shortages. Design systemic year-round reforms beyond token holiday raids.',
      introduction:
        'One-week October minister photo-ops raiding sweet shops cannot fix cartelized transport permits or thin state consumer buffers.',
      sections: [
        [
          '1. Structural Causes of Festival Exploitation',
          '**Cartel Ticket Hoarding & Paper Buffers**: Legacy bus committees block extra seasonal permits while wholesalers hide imported sugar knowing Salt Trading depots sit thin.',
        ],
        [
          '2. Systemic Pro-Consumer Reforms',
          'Enforce **100% Electronic Seat-Locked Bus Ticketing** linked to NID/phone numbers (killing paper black-market hoarding) alongside **Automatic Temporary Extra-Bus Permits** 30 days pre-Dashain.',
          'Maintain rolling **3-Month State Sugar, Rice & Lentil Retail Buffers** via Salt Trading/FMTC fair-price e-stalls nationwide.',
        ],
      ],
      conclusion:
        'Digital NID-linked bus ticketing and rolling Salt Trading buffers dismantle festival gouging permanently.',
    },
    ne: {
      title: 'दसैँ–तिहार यातायात टिकट सिन्डिकेट र चाडपर्व महँगी नियन्त्रण: पटके अनुगमनभन्दा पर प्रणालीगत सुधार',
      question:
        'प्रत्येक दसैँ–तिहारमा बस टिकट कालोबजारी, छतमा जोखिमपूर्ण यात्रा र चिनी–तेलको कृत्रिम अभाव दोहोरिन्छ । एकहप्ते देखावटी छापाभन्दा दिगो प्रणालीगत सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'असोजमा मिठाई पसलमा गरिने एकहप्ते अनुगमनले यातायात सिन्डिकेट र थोक व्यापारीको गोदाम कृत्रिम अभाव रोक्न सक्दैन ।',
      sections: [
        [
          '१. चाडपर्व शोषणका संरचनागत कारण',
          '**कागजी टिकट कब्जा र कमजोर सरकारी मौज्दात**: समितिहरूले थप बस चलाउन नदिने र साल्ट ट्रेडिङसँग पर्याप्त मौज्दात नहुँदा व्यापारीले मूल्य बढाउने अवसर पाउँछन् ।',
        ],
        [
          '२. प्रणालीगत उपभोक्ता संरक्षण उपाय',
          'सबै लामो दूरीका बसमा **फोन र परिचयपत्रसम्बद्ध १००% अनलाइन टिकट प्रणाली** लागू गरी दसैँको ३० दिनअघि स्वतः अस्थायी रुट पर्मिट खुला गर्नुपर्छ ।',
          'साल्ट ट्रेडिङ र खाद्य व्यवस्था कम्पनीमा **३ महिने घुम्ती चिनी–चामल–दाल मौज्दात** राखी देशभर सहुलियत पसल चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'अनलाइन टिकट प्रणाली र ३ महिने सरकारी खाद्यान्न जगेडाले चाडपर्वको कालोबजारी र यात्रु सास्ती सदाका लागि अन्त्य गर्छ ।',
    },
    rubric: [
      ['Critiques 1-week festival raid photo-ops failing against cartels', 'एकहप्ते देखावटी अनुगमन सिन्डिकेटसामु असफल हुने देखाएको'],
      ['Proposes 100% digital e-ticketing + automatic holiday permits + 3-mo buffers', 'अनलाइन टिकट, अस्थायी रुट खुला र ३ महिने मौज्दात सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3480',
    subject: 'Manuscripts & Scripts',
    marks: 5,
    sourceTitle: 'National Archives & Ancient Script Preservation (*Ranjana / Mithilakshar*)',
    sourcePath: CULT_PDF,
    en: {
      title: 'Preserving Ancient Palm-Leaf Manuscripts, *Ranjana Lipi* & *Mithilakshar* Scripts Digitally',
      question:
        'Nepal’s National Archives and monasteries house tens of thousands of medieval Sanskrit, Newari, and Tibetan palm-leaf (*Tadpatra*) and birch-bark manuscripts—some among South Asia’s oldest—facing mold, silverfish, and script literacy decline. How can Nepal preserve and democratize them?',
      introduction:
        'Medieval manuscripts hold rare astronomy, Ayurvedic medicine, and constitutional history ignored even by domestic students because few read ancient scripts.',
      sections: [
        [
          '1. Fragility & Accessibility Crisis',
          '**Humidity Damage & Script Extinction**: Outside Kathmandu’s microfilmed vaults, private family and monastery *Tadpatras* crumble unseen while *Ranjana Lipi* and *Tirhuta/Mithilakshar* literacy fades.',
        ],
        [
          '2. High-Res Digitization & OCR Revival',
          'Deploy **Non-Destructive Multi-Spectral Scanning Kits** to digitize private and monastic collections *in situ* into an **Open High-Res Digital Manuscript Library**.',
          'Train AI **Handwritten Script OCR & Unicode Translators** for *Ranjana*, *Bhujimol*, and *Mithilakshar* paired with municipal calligraphy workshops for youths.',
        ],
      ],
      conclusion:
        'In-situ spectral scanning and AI script OCR unlock Nepal’s medieval palm-leaf wisdom for global scholars and proud youth.',
    },
    ne: {
      title: 'प्राचीन ताडपत्र, रञ्जना लिपि र मिथिलाक्षर पाण्डुलिपिको डिजिटल संरक्षण र पुनर्जागरण',
      question:
        'राष्ट्रिय अभिलेखालय, विहार र निजी घरमा रहेका दक्षिण एसियाकै प्राचीनमध्येका हजारौँ ताडपत्र, भोजपत्र र रञ्जना/मिथिलाक्षर लिपिहरू ढुसी, कीरा र पाठक अभावले नासिँदै छन् । डिजिटल संरक्षण कसरी गर्ने ?',
      introduction:
        'मध्यकालीन आयुर्वेद, ज्योतिष र ऐतिहासिक तमसुक बोकेका यी पाण्डुलिपि पढ्न जान्ने जनशक्ति घट्दै जाँदा अमूल्य ज्ञान गुम्ने खतरा छ ।',
      sections: [
        [
          '१. भौतिक क्षय र लिपि विस्मृति',
          '**ओस र पाठक शून्यता**: मठ–मन्दिर र निजी संकलनका ताडपत्र सुरक्षित स्क्यान नहुँदा मक्किएका छन् भने रञ्जना, भुजिमोल र तिरहुता लिपि पढ्ने कम हुँदै छन् ।',
        ],
        [
          '२. उच्च–रिजोल्युसन स्क्यान र एआई OCR उपाय',
          'हस्तलिखित ग्रन्थ नबिग्रिने **पोर्टेबल मल्टि–स्पेक्ट्रल स्क्यानर** मार्फत गुम्बा र निजी संकलनमै गएर उच्च गुणस्तरको खुला डिजिटल पुस्तकालय बनाउनुपर्छ ।',
          'रञ्जना, भुजिमोल र मिथिलाक्षरका लागि **एआई हस्तलिपि पहिचान (OCR) र युनिकोड फन्ट** तथा युवा लिपि कार्यशाला चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थलगत डिजिटल स्क्यानिङ र एआई लिपि अनुवाद प्रविधिले नेपालको प्राचीन पाण्डुलिपि ज्ञानलाई विश्वव्यापी शोधकर्ता र युवापुस्तासँग जोड्छ ।',
    },
    rubric: [
      ['Notes private/monastic palm-leaf mold loss & fading Ranjana/Mithilakshar skills', 'ताडपत्रको ओस क्षय र प्राचीन लिपि ज्ञान हराउने जोखिम देखाएको'],
      ['Proposes portable spectral scanning + AI OCR for Ranjana/Mithilakshar', 'पोर्टेबल स्पेक्ट्रल स्क्यानिङ र एआई लिपि OCR सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3481',
    subject: 'Regional Grid Diplomacy',
    marks: 5,
    sourceTitle: 'BIMSTEC Grid Interconnection Master Plan',
    sourcePath: FED_PDF,
    en: {
      title: 'Building Climate-Resilient Cross-Border BIMSTEC Power & Fiber Corridors',
      question:
        'How does completing the BIMSTEC Grid Interconnection alongside terrestrial fiber links position Nepal as the clean-energy battery and digital transit bridge of the Bay of Bengal region?',
      introduction:
        'Regional grid synchronization pools diverse hydro, solar, and coastal wind cycles across mountains and plains—slashing fossil peaking plants everywhere.',
      sections: [
        [
          '1. Regional Grid Synergy',
          '**Peak & Seasonal Balancing**: Nepal’s Himalayan hydro and pumped-storage reservoirs balance daytime solar surges across eastern India and evening cooling peaks in Bangladesh.',
        ],
        [
          '2. Institutional & Infrastructure Steps',
          'Harmonize **BIMSTEC Grid Codes, Cross-Border Balancing Settlements & Non-Discriminatory Open Access** across national transmission operators.',
          'String **OPGW Optical Ground Fiber** along every new 400kV cross-border power line—creating low-latency digital links directly toward Myanmar/Bay submarine cables.',
        ],
      ],
      conclusion:
        'Co-locating OPGW fiber along harmonized BIMSTEC 400kV grids turns Nepal into both a clean hydro battery and a Himalayan digital bridge.',
    },
    ne: {
      title: 'जलवायु–लचिलो बिम्स्टेक क्षेत्रीय विद्युत् ग्रिड र अप्टिकल फाइबर करिडोर निर्माण',
      question:
        'बिम्स्टेक विद्युत् ग्रिड अन्तर–आबद्धता र सँगैको फाइबर करिडोरले नेपाललाई कसरी बङ्गालको खाडी क्षेत्रको स्वच्छ ‘जलविद्युत् ब्याट्री’ र डिजिटल सेतुका रूपमा स्थापित गर्न सक्छ ?',
      introduction:
        'क्षेत्रीय ग्रिड सिङ्क्रोनाइजेसनले भारत–बङ्गलादेशको दिउँसोको सौर्य ऊर्जा र नेपालको हिमाली जलाशय जलविद्युत्लाई एउटै सन्तुलनमा बाँध्छ ।',
      sections: [
        [
          '१. क्षेत्रीय ऊर्जा सन्तुलन लाभ',
          '**मौसमी र दैनिक पूरकता**: नेपालका जलाशय तथा पम्प–स्टोरेज आयोजनाले क्षेत्रीय सौर्य–वायु उतारचढावलाई सन्तुलनमा राखी कोइला खपत घटाउँछन् ।',
        ],
        [
          '२. प्राविधिक र नीतिगत कदम',
          'बिम्स्टेक सदस्यहरूबीच **साझा ग्रिड संहिता, गैर–विभेदकारी प्रसारण पहुँच र सन्तुलन भुक्तानी प्रणाली** लागू गर्नुपर्छ ।',
          'प्रत्येक नयाँ ४०० केभी अन्तरदेशीय प्रसारण लाइनको माथिल्लो तारमा **OPGW अप्टिकल फाइबर** राखी समुद्री केबलसँग नेपालको कम–विलम्ब डिजिटल मार्ग जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'साझा बिम्स्टेक ग्रिड नियम र OPGW फाइबर विस्तारले नेपाललाई क्षेत्रीय हरित ऊर्जा र डेटा पारवहनको केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Explains hydro-storage balancing eastern India/Bangladesh solar/cooling swings', 'नेपाली जलाशयले क्षेत्रीय सौर्य–तापमान लोड सन्तुलन गर्ने लाभ देखाएको'],
      ['Proposes harmonized BIMSTEC grid codes + co-located OPGW fiber corridors', 'साझा ग्रिड संहिता र प्रसारण लाइनसँगै OPGW फाइबर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3482',
    subject: 'Information Ecosystem',
    marks: 5,
    sourceTitle: 'Digital Media Literacy & Algorithmic Polarization Control',
    sourcePath: CONST_PDF,
    en: {
      title: 'Countering Hate Speech & Algorithmic Polarization Across Nepali Social Media Feeds',
      question:
        'Outrage-driven social media algorithms amplify communal hate speech, ethnic slurs, and fabricated diaspora rumors faster than traditional editors can verify. How can Nepal curb algorithmic harm without authoritarian censorship?',
      introduction:
        'Draconian blanket social-media bans backfire into VPN evasion and free-speech suppression, whereas unchecked platform apathy fuels street tensions.',
      sections: [
        [
          '1. Failure of Both Extremes',
          '**Censorship vs Algorithmic Chaos**: Arbitrary platform bans cripple small businesses, yet foreign algorithms reward viral caste/communal outrage for ad clicks without local Nepali/Maithili moderation.',
        ],
        [
          '2. Co-Regulatory Accountability',
          'Require major platforms with >500k Nepali users to appoint **In-Country Grievance Officers & Trained Nepali/Regional-Language Content Moderators** handling rapid lawful court/EC takedowns.',
          'Mandate **Algorithmic Transparency & Media Literacy** rather than sweeping site blocks—requiring chronological feed defaults during sensitive communal/election flashpoints.',
        ],
      ],
      conclusion:
        'Enforcing local Nepali-language moderation teams and transparent platform accountability curbs communal hate without authoritarian internet shutdowns.',
    },
    ne: {
      title: 'नेपाली सामाजिक सञ्जालमा घृणास्पद अभिव्यक्ति र एल्गोरिदमिक ध्रुवीकरण नियन्त्रण: सेन्सरसिपबिनाको नियमन',
      question:
        'सामाजिक सञ्जालका एल्गोरिदमले जातीय/धार्मिक विद्वेष र भ्रामक अफवाह तीव्र फैलाइरहँदा कडा प्रतिबन्ध वा पूर्ण अराजकता दुवै घातक छन् । अभिव्यक्ति स्वतन्त्रता जोगाउँदै प्लेटफर्म जवाफदेही कसरी बनाउने ?',
      introduction:
        'सम्पूर्ण प्लेटफर्म नै बन्द गर्दा साना व्यवसाय र अभिव्यक्ति हक मर्छन्, तर स्थानीय भाषा बुझ्ने मोडरेटर नहुँदा घृणास्पद सामग्रीले सामाजिक सद्भाव बिथोल्छ ।',
      sections: [
        [
          '१. अतिवादी नीतिको विफलता',
          '**प्रतिबन्ध बनाम एल्गोरिदम उक्साहट**: एकतर्फी साइट बन्दले भीपीएन संस्कृति बढाउँछ भने विदेशी प्लेटफर्मले विज्ञापन लोभमा नेपाली तथा मैथिली भाषाको घृणा फैलाउन छुट दिइरहेका छन् ।',
        ],
        [
          '२. सह–नियमन र पारदर्शिता उपाय',
          'नेपालमा ५ लाखभन्दा बढी प्रयोगकर्ता भएका प्लेटफर्मले **देशभित्रै गुनासो अधिकारी र नेपाली/स्थानीय भाषाका प्रशिक्षित मोडरेटर** राख्नुपर्ने कानुनी व्यवस्था गर्नुपर्छ ।',
          'संवेदनशील चुनाव र दङ्गाको बेला भाइरल बुस्ट रोक्ने **कालानुक्रमिक (Chronological) फिड** र विद्यालयमा मिडिया साक्षरता लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थानीय भाषाको मोडरेसन अनिवार्यता र एल्गोरिदम पारदर्शिताले इन्टरनेट बन्द नगरीकनै सामाजिक सद्भाव र वाक् स्वतन्त्रता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Rejects blanket censorship bans while targeting local-language moderation voids', 'पूर्ण प्रतिबन्ध र अनियन्त्रित भाइरल विद्वेष दुवैको सन्तुलित आलोचना गरेको'],
      ['Proposes local language moderators, resident grievance officers, and feed transparency', 'स्थानीय मोडरेटर, गुनासो अधिकारी र कालानुक्रमिक फिड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3483',
    subject: 'Global Security Diplomacy',
    marks: 5,
    sourceTitle: 'Nepal Army & Police UN Peacekeeping Modernization',
    sourcePath: HIST_PDF,
    en: {
      title: 'Elevating Nepal’s UN Peacekeeping Legacy Toward Engineering, Female & Specialized Roles',
      question:
        'Nepal consistently ranks among the world’s top UN Peacekeeping Troop/Police Contributors, earning vital diplomatic goodwill and foreign exchange. How can Nepal adapt to UN demands for high-tech, female, and specialized engineering contingents?',
      introduction:
        'As modern UN missions shrink routine infantry numbers, premium slots go increasingly to specialized combat engineers, Level-II hospitals, aviation, and women peacekeepers.',
      sections: [
        [
          '1. Shifting UN Demand Curve',
          '**Beyond Routine Infantry**: Budget pressures at UN Headquarters reduce basic guard battalions while prioritizing rapid airfield construction, counter-IED, solar camp grids, and female civil-engagement teams.',
        ],
        [
          '2. Specialized Contingent Upgrading',
          'Upgrade Birendra Peace Operations Training Center (Panchkhal) with **Counter-IED Robotics, Drone Surveillance, French/Arabic Language Immersion & Level-III Trauma Hospital Modules**.',
          'Surpass UN **Uniformed Gender Parity Targets** through accelerated female command pipelines and deploy clean solar-microgrid engineering companies.',
        ],
      ],
      conclusion:
        'Pivoting toward female-led, solar-equipped engineering and Level-III medical units secures Nepal’s premier peacekeeping leadership for coming decades.',
    },
    ne: {
      title: 'संयुक्त राष्ट्रसंघीय शान्ति सेनामा नेपालको योगदानको स्तरोन्नति: महिला सहभागिता र विशिष्ट प्रविधि भूमिका',
      question:
        'नेपाल विश्वकै प्रमुख शान्ति सैनिक पठाउने राष्ट्र भए पनि अब संयुक्त राष्ट्रसंघले सामान्य पैदल सेनाको सट्टा इन्जिनियरिङ, अस्पताल, महिला कमान्ड र उच्च प्रविधि खोज्न थालेको छ । नेपालले कसरी अनुकूलन गर्नुपर्छ ?',
      introduction:
        'शान्ति स्थापनाले नेपाललाई उच्च अन्तर्राष्ट्रिय प्रतिष्ठा र विदेशी मुद्रा दिलाइरहँदा बदलिँदो आधुनिक युद्ध र प्रविधिअनुसार कन्टिन्जेन्ट रूपान्तरण आवश्यक छ ।',
      sections: [
        [
          '१. संयुक्त राष्ट्रसंघको बदलिँदो माग',
          '**पैदल बाहिनी घट्दो र विशेषज्ञ बढ्दो**: राष्ट्रसंघीय बजेट कटौतीसँगै अब हवाई मैदान निर्माण, आईईडी निरोधक, सौर्य शिविर र महिला नागरिक–संवाद टोलीको माग बढेको छ ।',
        ],
        [
          '२. विशिष्टीकृत क्षमता विस्तार',
          'पाँचखाल शान्ति तालिम केन्द्रमा **ड्रोन निगरानी, काउन्टर–आईईडी रोबोटिक्स, फ्रेन्च/अरबी भाषा र लेभल–३ ट्रमा अस्पताल** तालिम विस्तार गर्नुपर्छ ।',
          'राष्ट्रसंघीय लैङ्गिक लक्ष्य नाघ्दै **महिला नेतृत्वका विशिष्ट इन्जिनियरिङ र हरित सौर्य–पावर युनिट** परिचालन बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'महिला–नेतृत्व, सौर्य इन्जिनियरिङ र आधुनिक प्रविधियुक्त चिकित्सा एकाइमा रूपान्तरण हुँदा विश्व शान्ति मिसनमा नेपालको अग्रणी स्थान दिगो रहन्छ ।',
    },
    rubric: [
      ['Notes UN shift away from basic infantry toward specialized medical/engineering', 'सामान्य पैदल घटेर इन्जिनियरिङ/अस्पताल माग बढेको यथार्थ देखाएको'],
      ['Proposes Panchkhal counter-IED/language/trauma upgrades + female command parity', 'पाँचखाल प्रविधि–भाषा तालिम र महिला नेतृत्व एकाइ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3484',
    subject: 'Federal Tourism Regulation',
    marks: 5,
    sourceTitle: 'Inter-Governmental Tourism Royalty & Permit Simplification',
    sourcePath: FED_PDF,
    en: {
      title: 'Ending Multi-Ticket Tourism Harassment: Harmonizing Federal, Provincial & Local Permits',
      question:
        'Trekkers and adventure operators increasingly complain about paying duplicate TIMS cards, National Park tickets, provincial eco-fees, and un-receipted *Palika* checkpoint tolls along the same single trail. How should Nepal create a unified digital pass?',
      introduction:
        'Nothing sours high-spending adventure tourists faster than stopping four times on one trail to pay overlapping cash permits to competing government tiers.',
      sections: [
        [
          '1. Fiscal Federalism Friction on Trails',
          '**Permit Fatigue**: Overlapping schedules under the Constitution tempt municipalities and conservation boards to erect redundant toll gates across Everest, Annapurna, and Manaslu.',
        ],
        [
          '2. Single Unified QR Tourism Pass',
          'Launch a legally binding **One-Portal National Tourism QR Pass** pooling federal park entry, TIMS, and local conservation fees into **One Single Digital Checkout**.',
          'Automate **Real-Time Revenue Splitting (e.g., 40% Host *Palika* / 40% Park Conservation / 20% Federal Search-Rescue)** straight into public accounts—eliminating all roadside *Palika* toll barriers.',
        ],
      ],
      conclusion:
        'One unified QR trail pass with automated revenue-sharing stops tourist harassment while delivering faster, transparent funds to local municipalities.',
    },
    ne: {
      title: 'पर्यटकमाथिको दोहोरो शुल्क सास्ती अन्त्य: सङ्घ, प्रदेश र पालिकाबीच एकीकृत डिजिटल पास',
      question:
        'एउटै पदमार्गमा टिम्स कार्ड, निकुञ्ज शुल्क, प्रदेश र पालिकाको अलग–अलग नाकामा रसिद काट्नुपर्दा पर्यटक हैरान हुने गरेका छन् । तीनै तहको राजस्व बाँडिने एकीकृत डिजिटल पास प्रणाली कसरी लागू गर्ने ?',
      introduction:
        'तीन तहका सरकारबीच शुल्क संकलनको होडबाजी चल्दा सगरमाथा र अन्नपूर्ण क्षेत्रका पर्यटकले अनावश्यक झन्झट र अविश्वास भोग्नुपरेको छ ।',
      sections: [
        [
          '१. पदमार्गमा संघीय क्षेत्राधिकार घर्षण',
          '**पटक–पटकको नाका अवरोध**: एउटै यात्रामा चार ठाउँमा नगद रसिद काट्नु पर्दा नेपालको पर्यटन छवि बिग्रिएको छ ।',
        ],
        [
          '२. एकद्वार एकीकृत क्यूआर पर्यटन पास',
          'अनलाइनबाट एकैपटक तिर्न मिल्ने **राष्ट्रिय एकीकृत क्यूआर पर्यटन पास** लागू गरी निकुञ्ज, टिम्स र स्थानीय शुल्क एउटै प्रणालीमा गाभ्नुपर्छ ।',
          'संकलित रकम **स्वचालित सूत्रबाट (जस्तै ४०% स्थानीय पालिका, ४०% संरक्षण, २०% उद्धार कोष)** सिधै तीनै तहको खातामा बाँडी बाटोका तगारो हटाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वचालित राजस्व बाँडफाँडसहितको एकल क्यूआर पासले पर्यटकको झन्झट समाप्त पार्दै स्थानीय तहलाई पारदर्शी र छिटो हिस्सा दिलाउँछ ।',
    },
    rubric: [
      ['Critiques overlapping 4-stop TIMS/park/Palika cash tolls damaging tourism UX', 'एउटै बाटोमा चार ठाउँमा शुल्क उठाउने सास्ती औँल्याएको'],
      ['Proposes single One-Portal QR pass with automated 3-tier formula split', 'एकल क्यूआर पास र स्वचालित तीन–तह राजस्व बाँडफाँड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3485',
    subject: 'SDG Synthesis & Execution',
    marks: 10,
    sourceTitle: 'Nepal SDG Acceleration Roadmap (2024–2030) & Localization',
    sourcePath: SO_PDF,
    en: {
      title: 'Nepal’s 2030 SDG Acceleration Strategy: Bridging Persistent Institutional Execution Gaps',
      question:
        'While Nepal cut extreme poverty and maternal deaths dramatically over two decades, the final stretch to 2030 Sustainable Development Goals lags badly across quality education (SDG 4), decent domestic jobs (SDG 8), and climate/city resilience (SDGs 11 & 13). Synthesize an execution-focused acceleration strategy.',
      introduction:
        'Nepal rarely suffers from missing policies or SDG frameworks—its persistent shortfall lies squarely inside fragmented federalism, slow capital spending, and un-monitored *Palika* delivery.',
      sections: [
        [
          '1. Why Final-Mile SDGs Lag Behind',
          '**Implementation Paradox**: Federal ministries draft ambitious targets while 753 municipalities lack localized SDG baselines, skilled engineers, and multi-year procurement stability.',
          '**Investment Deficit**: Stagnant ~60% capital budget execution and remittance-driven import dependence stall SDG 8 decent job creation and SDG 9 industrial resilience.',
        ],
        [
          '2. Five-Lever 2030 Acceleration Architecture',
          '**Localize SDGs to Ward Scorecards**: Track nutrition, school reading proficiency, clean water, and climate risk via live open *Palika* SDG dashboards linked to Fiscal Commission performance grants.',
          '**Fix Capital Execution & Procurement**: Enforce pre-monsoon project readiness, digital e-GP accountability, and zero untimely civil-service transfers.',
          '**Unlock Clean Hydro Value & Agri-Processing**: Pivot private banking credit out of real estate into green manufacturing, engineered agro-exports, and digital tech jobs.',
        ],
      ],
      conclusion:
        'Aligning intergovernmental fiscal grants, pre-vetted project execution, and ward-level scorecards bridges Nepal’s gap from aspirational SDGs to lived citizen dignity by 2030.',
    },
    ne: {
      title: 'नेपालको दिगो विकास लक्ष्य (SDG 2030) तीव्रता रणनीति: नीति र कार्यान्वयनबीचको खाडल पुर्ने उपाय',
      question:
        'नेपालले गरिबी र मातृ मृत्युदर घटाउन प्रगति गरे पनि गुणस्तरीय शिक्षा (SDG 4), मर्यादित स्वदेशी रोजगारी (SDG 8) र जलवायु–सहरी लचिलोपन (SDG 11/13) मा सन् २०३० को लक्ष्य पछाडि परेको छ । नतिजामुखी कार्यान्वयन रणनीति संश्लेषण गर्नुहोस् ।',
      introduction:
        'नेपालमा राम्रो नीति र योजनाको कमी होइन; सङ्घ–प्रदेश–स्थानीय तहबीचको कमजोर समन्वय, न्यून पुँजीगत खर्च र अस्थिर कर्मचारीतन्त्र नै मुख्य अवरोध हुन् ।',
      sections: [
        [
          '१. अन्तिम चरणका लक्ष्य पछाडि पर्नुका कारण',
          '**कार्यान्वयन विरोधाभास**: केन्द्रमा उत्कृष्ट लक्ष्य बन्ने तर ७५३ पालिकामा स्थानीय तथ्याङ्क, प्राविधिक जनशक्ति र बहुवर्षीय बजेट निरन्तरता नहुने समस्या छ ।',
          '**पुँजीगत खर्च र लगानी खाडल**: ६०% हाराहारी मात्र पुँजीगत खर्च हुनु र बैंक कर्जा जग्गा सट्टेबाजीमा अड्किँदा स्वदेशी मर्यादित रोजगारी सृजना रोकिएको छ ।',
        ],
        [
          '२. सन् २०३० को पाँच–खम्बे तीव्रता कार्ययोजना',
          '**वडास्तरीय SDG स्कोरकार्ड**: पोषण, पठन सीप, स्वच्छ पानी र विपद् सुरक्षाका खुला पालिका ड्यासबोर्ड बनाई वित्त आयोगको कार्यसम्पादन अनुदानसँग जोड्नुपर्छ ।',
          '**पुँजीगत खर्च र सुशासन सुधार**: पूर्वतयारीसहित समयमै ठेक्का, डिजिटल खरिद निगरानी र कर्मचारीको अनावश्यक सरुवा अन्त्य गर्नुपर्छ ।',
          '**हरित ऊर्जा, कृषि–प्रशोधन र प्रविधि रूपान्तरण**: जग्गाबाट कर्जा मोडेर स्वदेशी हरित उद्योग र युवा रोजगारीमा केन्द्रित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'वडास्तरीय नतिजा मापन, वित्त आयोगको अनुदान आबद्धता र स्थिर पुँजीगत कार्यान्वयनले नेपालको दिगो विकास लक्ष्यलाई कागजबाट नागरिकको वास्तविक जीवनमा उतार्छ ।',
    },
    rubric: [
      ['Identifies implementation paradox: strong policies vs 60% capex & Palika baseline gaps', 'राम्रो नीति तर न्यून पुँजीगत खर्च र स्थानीय तथ्याङ्क अभावको विरोधाभास देखाएको'],
      ['Synthesizes ward SDG scorecards tied to NNRFC grants, capex readiness, and green credit', 'वडा स्कोरकार्ड, वित्त आयोग अनुदान आबद्धता र हरित कर्जा संश्लेषण गरेको'],
    ],
  }),
];
