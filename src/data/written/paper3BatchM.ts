import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';

export const PAPER_3_BATCH_M_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3376',
    subject: 'Himalayan Cryosphere',
    marks: 10,
    sourceTitle: 'ICIMOD Cryosphere Assessment & High-Altitude Hazard Mapping',
    sourcePath: GEO_PDF,
    en: {
      title: 'Permafrost Thaw & Rock-Ice Avalanches Along High-Altitude Himalayan Trails',
      question:
        'Rapid alpine warming is thawing mountain permafrost across Nepal’s high Himalayas, destabilizing sheer rock-ice slopes like Langtang (2015) and Chamoli-style cascades above trekking corridors and hydro intakes. Assess hazard mapping and early-warning priorities.',
      introduction:
        'While glacial lakes dominate headlines, unseen permafrost "ice-glue" melting inside 4,500m+ cliffs triggers sudden high-velocity rock-ice avalanches with minimal warning.',
      sections: [
        [
          '1. Emerging Cryosphere Hazards',
          '**Destabilized Alpine Cliffs**: Frozen moraines and hanging glaciers lose shear strength as 0°C isotherms climb above 5,000 meters, threatening trekker camps, *Khumbu/Manaslu* teahouses, and run-of-river headworks.',
          '**Cascading Debris Flows**: High-altitude rockfalls slam into valley snowpacks, mobilizing massive mud-boulder surges miles downstream.',
        ],
        [
          '2. Scientific Monitoring & Zoning Safeguards',
          'Deploy **InSAR Satellite Ground-Deformation Radar & Borehole Permafrost Thermistors** above vulnerable valleys (Langtang, Rolwaling, Mustang, Solukhumbu).',
          'Enforce **Cryosphere Hazard Micro-Zonation** barring permanent lodges and hydro intake gates inside mapped avalanche run-out fans.',
          'Install acoustic-seismic **Upstream Debris-Flow Sirens** wired via satellite telemetry to downstream trekking lodges and powerhouses.',
        ],
      ],
      conclusion:
        'Satellite InSAR cliff monitoring, strict lodge run-out setbacks, and satellite-linked debris sirens safeguard mountain livelihoods in a warming cryosphere.',
    },
    ne: {
      title: 'हिमाली पर्माफ्रोस्ट पग्लिने क्रम र चट्टान–हिउँ पहिरो (Rock-Ice Avalanche) जोखिम व्यवस्थापन',
      question:
        'उच्च हिमाली क्षेत्रमा तापक्रम बढ्दा चट्टान जोडेर राख्ने ‘पर्माफ्रोस्ट’ पग्लिएर पदयात्रा मार्ग र जलविद्युत् मुहानमाथि आकस्मिक हिउँ–पहिरो खस्ने खतरा बढेको छ । जोखिम नक्साङ्कन र पूर्वसूचनाका प्राथमिकता लेख्नुहोस् ।',
      introduction:
        'हिमताल विस्फोटनको चर्चा धेरै भए पनि ५,००० मिटरमाथिका पहाडी भित्ताभित्र जमेको बरफ पग्लँदा हुने आकस्मिक चट्टान–हिउँ पहिरो उत्तिकै घातक छ ।',
      sections: [
        [
          '१. हिममण्डलीय (Cryosphere) नयाँ खतरा',
          '**कमजोर हिमाली भित्ता**: शून्य डिग्री रेखा उक्लिँदा लाङटाङ वा चामोली प्रकृतिका विशाल चट्टान–हिउँ खसेर तल्लो उपत्यकामा बाढी–पहिरोको शृङ्खला निम्त्याउन सक्छन् ।',
        ],
        [
          '२. वैज्ञानिक निगरानी र सुरक्षा उपाय',
          'संवेदनशील उपत्यका (लाङटाङ, रोल्वालिङ, खुम्बु, मुस्ताङ) मा **InSAR स्याटेलाइट रडार र पर्माफ्रोस्ट तापक्रम सेन्सर** जडान गर्नुपर्छ ।',
          'पहिरो खस्ने मार्ग (Run-out Zone) भित्र स्थायी होटेल र जलविद्युत् बाँध बनाउन निषेध गर्ने **जोखिम सूक्ष्म–क्षेत्रीकरण** लागू गर्नुपर्छ ।',
          'तल्लो बस्ती र पदमार्गका लागि स्याटेलाइटमा आधारित स्वचालित **साइरन पूर्वसूचना प्रणाली** जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भू–उपग्रह रडार निगरानी, सुरक्षित निर्माण निषेध क्षेत्र र स्याटेलाइट पूर्वसूचनाले हिममण्डल पग्लँदा आउने आकस्मिक विपद्बाट ज्यान जोगाउँछ ।',
    },
    rubric: [
      ['Distinguishes permafrost-cliff rock-ice avalanches from standard glacial floods', 'हिमतालभन्दा फरक पर्माफ्रोस्ट चट्टान–हिउँ पहिरोको जोखिम स्पष्ट पारेको'],
      ['Proposes InSAR cliff monitoring, run-out zoning, and satellite sirens', 'InSAR रडार, जोखिम निषेध क्षेत्र र स्याटेलाइट साइरन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3377',
    subject: 'Disaster Risk Finance',
    marks: 5,
    sourceTitle: 'National Disaster Risk Financing Strategy & Parametric Coverage',
    sourcePath: FIN_PDF,
    en: {
      title: 'Parametric Disaster Insurance Pools: Moving Beyond Slow Post-Flood Cash Appeals',
      question:
        'Following devastating monsoon floods and earthquakes, Nepali authorities spend months scrambling to reallocate development budgets into emergency relief. Explain how sovereign and municipal Parametric Risk Pools work.',
      introduction:
        'Post-disaster budget raids starve schools and roads while leaving disaster survivors waiting weeks for tents and cash.',
      sections: [
        [
          '1. Limits of Ex-Post Budget Reallocation',
          '**Slow & Unpredictable**: Passing emergency relief allocations or begging international donors delays rapid local municipal response during the crucial first 72 hours.',
        ],
        [
          '2. Pre-Arranged Parametric Triggers',
          'Pool provincial and municipal disaster funds into **Sovereign Parametric Weather/Seismic Insurance** backed by international reinsurers (and global climate funds).',
          'Pre-agree objective triggers (e.g., Peak Magnitude ≥6.0 or 24-hr catchment rainfall >250 mm) so cash lands directly into *Palika* emergency accounts within **7 Days**—zero damage-survey delays.',
        ],
      ],
      conclusion:
        'Layered parametric insurance turns unpredictable post-disaster begging into guaranteed 7-day liquidity for local relief.',
    },
    ne: {
      title: 'विपद् जोखिम वित्तीयकरण: प्यारामेट्रिक विपद् बीमा पूलको अवधारणा र लाभ',
      question:
        'ठूलो बाढी र भूकम्पपछि विकास बजेट काटेर राहत जुटाउन महिनौँ लाग्ने अवस्थालाई अन्त्य गर्न सङ्घीय र पालिकास्तरको ‘प्यारामेट्रिक विपद् बीमा पूल’ कसरी प्रभावकारी हुन्छ ?',
      introduction:
        'विपद्पछि दाता गुहार्ने र रकमान्तर गर्ने पुरानो शैलीले पहिलो ७२ घण्टाको उद्धारमा बजेट अभाव र विकास योजनामा कटौती निम्त्याउँछ ।',
      sections: [
        [
          '१. घटनापछिको रकमान्तरका कमजोरी',
          '**ढिलासुस्ती र अनिश्चितता**: क्षति मूल्याङ्कन र बजेट निकासा कुर्दा पीडितले हप्तौँसम्म नगद र सामग्री नपाउने समस्या हुन्छ ।',
        ],
        [
          '२. पूर्व–निर्धारित प्यारामेट्रिक बीमा संयन्त्र',
          'प्रादेशिक र पालिका विपद् कोषलाई अन्तर्राष्ट्रिय पुनर्बीमा र जलवायु कोषसँग जोडेर **प्यारामेट्रिक मौसम/भूकम्प बीमा पूल** बनाउनुपर्छ ।',
          'पहिले नै वैज्ञानिक सूचकाङ्क (जस्तै २४ घण्टामा २५० मिमी वर्षा वा ६ रेक्टर भूकम्प) तय गरी सूचकाङ्क नाघ्नासाथ **७ दिनभित्र सिधै पालिका खातामा नगद आउने** व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्यारामेट्रिक जोखिम पूलले विपद्पछिको ढिलाइ हटाउँदै विकास बजेट नखोसी तत्काल स्थानीय राहत कोष उपलब्ध गराउँछ ।',
    },
    rubric: [
      ['Critiques slow budget raids starving schools/roads post-disaster', 'विपद्पछिको बजेट रकमान्तरले विकास र तत्काल राहत दुवैमा असर पार्ने देखाएको'],
      ['Explains objective rainfall/seismic triggers paying within 7 days', 'पूर्व–तय वर्षा/भूकम्प सूचकाङ्कबाट ७ दिनमै रकम आउने संयन्त्र स्पष्ट पारेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3378',
    subject: 'Cryosphere & Air Pollution',
    marks: 5,
    sourceTitle: 'Short-Lived Climate Pollutants (Black Carbon) on Himalayan Snow',
    sourcePath: GEO_PDF,
    en: {
      title: 'Black Carbon Soot Accelerating Himalayan Snowmelt: Domestic Mitigation Levers',
      question:
        'While CO2 heats the globe slowly, dark Black Carbon (BC) soot from biomass cookstoves, brick kilns, open trash fires, and diesel exhaust settles directly on Himalayan snow, darkening albedo and speeding melt. What domestic levers cut BC fast?',
      introduction:
        'Dark soot particles absorb sunlight on pristine white glacier snow—giving Nepal high immediate leverage over glacier preservation via clean-air actions.',
      sections: [
        [
          '1. Regional & Domestic Soot Mechanics',
          '**Albedo Collapse**: Even trace soot specks reduce snow reflectivity, causing premature spring melt across Langtang, Annapurna, and Khumbu basins.',
        ],
        [
          '2. High-Impact Domestic BC Cuts',
          'Accelerate **Clean Electric Induction Cooking** across mid-hill kitchens, ban **Open Municipal Waste & Leaf Burning**, and convert legacy brick kilns to **Zig-Zag / Tunnel Kilns**.',
          'Couple domestic soot cuts with regional South Asian **Indo-Gangetic Airshed Diplomacy** targeting winter stubble smoke.',
        ],
      ],
      conclusion:
        'Clean induction kitchens, zig-zag kilns, and strict bans on open waste fires yield instant snow-saving cooling dividends within weeks.',
    },
    ne: {
      title: 'हिमाली हिमनदी पगाल्ने कालो कार्बन (Black Carbon): घरेलु न्यूनीकरणका उपाय',
      question:
        'दाउरा चुल्हो, इँटाभट्टा, खुला फोहोर डढाइ र डिजेल गाडीबाट निस्कने ‘ब्ल्याक कार्बन’ (कालो धुवाँ) हिमालको सेतो हिउँमा जमेर पग्लने गति तीव्र बनाइरहेको छ । आन्तरिक नीतिबाट यसलाई कसरी छिटो घटाउन सकिन्छ ?',
      introduction:
        'अल्पकालीन जलवायु प्रदूषकका रूपमा रहेको कालो धुवाँले हिउँको प्रकाश परावर्तन क्षमता (Albedo) घटाएर स्थानीय तापक्रम र हिमपहिरो बढाउँछ ।',
      sections: [
        [
          '१. हिउँ पग्लिने तीव्र प्रक्रिया',
          '**अल्बेडो ह्रास**: सेतो हिउँमा सूक्ष्म कालो धूलो बस्दा सूर्यको ताप सोसिने र वसन्त ऋतुअगावै हिमनदी पग्लिने क्रम बढ्छ ।',
        ],
        [
          '२. छिटो नतिजा दिने घरेलु उपाय',
          'पहाडी भान्सामा **विद्युतीय इन्डक्सन चुल्हो विस्तार**, सहरमा **खुला फोहोर र पातपतिङ्गर डढाउन कडा प्रतिबन्ध**, र पुराना इँटाभट्टालाई **जिग–ज्याग/टनेल भट्टी** मा रूपान्तरण गर्नुपर्छ ।',
          'सीमापारिको पराल धुवाँ रोक्न क्षेत्रीय ‘वायु–क्षेत्र (Airshed) कूटनीति’ सँगै लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्युतीय चुल्हो, खुला आगो निषेध र स्वच्छ इँटाभट्टा प्रविधिले केही हप्ताभित्रै हिमाली कालो कार्बन घटाउन थाल्छ ।',
    },
    rubric: [
      ['Explains snow-albedo darkening mechanics of Black Carbon soot', 'कालो कार्बनले हिउँको अल्बेडो घटाई छिटो पगाल्ने विज्ञान स्पष्ट पारेको'],
      ['Links induction stoves, open-trash fire bans, and zig-zag kilns to snow cooling', 'इन्डक्सन चुल्हो, खुला डढाइ प्रतिबन्ध र जिग–ज्याग भट्टा जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3379',
    subject: 'Watershed & Land Governance',
    marks: 10,
    sourceTitle: 'President Chure-Terai Madhesh Conservation Master Plan',
    sourcePath: CONST_PDF,
    en: {
      title: 'Chure Conservation vs Unplanned Madhesh Urbanization: Aquifer & Floodplain Protection',
      question:
        'Unchecked hill-cutting along the Siwalik foothills and concrete paving over Chure *Bhabar* recharge zones threaten to dry out Madhesh’s shallow groundwater wells while worsening flash floods. Propose balanced ecological land-use controls.',
      introduction:
        'The porous gravel *Bhabar* belt immediately south of the Chure hills acts as the sponge recharging drinking and irrigation water for half of Nepal’s population.',
      sections: [
        [
          '1. Colliding Pressures on the Chure–Bhabar System',
          '**Recharge Sealing & Encroachment**: Wild urban plotting along East–West Highway towns (*Bardibas, Lahan, Nijgadh, Attariya*) paves over porous *Bhabar* gravel beds while forest-edge settlements strip steep Siwalik slopes.',
          '**Bed-Level Rise**: Eroded Chure silt elevates riverbeds above surrounding Tarai villages, turning normal monsoons into catastrophic embankment breaches.',
        ],
        [
          '2. Integrated Chure–Bhabar Governance',
          'Enforce **Zero-Plotting Pervious *Bhabar* Groundwater Recharge Reserves** across all highway municipalities under strict *Land Use Act* zoning.',
          'Stabilize fragile Siwalik gullies through **Bamboo Check-Dams, Stall-Fed Livestock Conversion & Community Leasehold Agroforestry** rather than hard concrete roads.',
          'Require strategic highway and airport designs across *Bhabar* forests to build elevated wildlife-and-water viaducts minimizing aquifer disruption.',
        ],
      ],
      conclusion:
        'Protecting the permeable *Bhabar* gravel belt from concrete sprawl safeguards Madhesh’s water table alongside Siwalik slope stability.',
    },
    ne: {
      title: 'चुरे संरक्षण बनाम अनियन्त्रित मधेश सहरीकरण: भावर जलपुनर्भरण र बाढी सुरक्षा',
      question:
        'चुरे फेदीको ‘भावर क्षेत्र’ मा कङ्क्रिट सहरीकरण र चुरे पहाडमा दोहन बढ्दा एकातर्फ मधेशका चापाकल सुक्दै छन् भने अर्कोतर्फ आकस्मिक बाढी बढेको छ । सन्तुलित भू–उपयोग नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'चुरेको ठ्याक्कै दक्षिणमा रहेको गेग्र्यानयुक्त भावर क्षेत्र नै सम्पूर्ण तराई–मधेशको भूमिगत पानी भण्डारण गर्ने प्राकृतिक ‘स्पन्ज’ हो ।',
      sections: [
        [
          '१. चुरे–भावर प्रणालीमा दोहोरो दबाब',
          '**पुनर्भरण अवरोध र बगर उकास**: पूर्व–पश्चिम राजमार्गका सहरमा हुने अनियन्त्रित प्लटिङले भावर क्षेत्र ढलान गरिदिएको छ भने चुरेबाट बगेको बालुवाले तराईका नदीको सतह गाउँभन्दा अग्लो बनाएको छ ।',
        ],
        [
          '२. एकीकृत चुरे–भावर संरक्षण उपाय',
          'भू–उपयोग ऐनअनुसार राजमार्गछेउको भावर क्षेत्रलाई **‘भूमिगत जल पुनर्भरण संरक्षित क्षेत्र’** घोषणा गरी कङ्क्रिट प्लटिङ रोक्नुपर्छ ।',
          'चुरेमा डोजर सडक रोकी **बाँस गल्छी रोकथाम, खोरमा पशुपालन र कबुलियती कृषि–वन** विस्तार गर्नुपर्छ ।',
          'भावर क्षेत्र हुँदै बन्ने राजमार्ग र पूर्वाधारमा पानी र वन्यजन्तु नरोकिने गरी पिलरयुक्त (Viaduct) संरचना अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भावर क्षेत्रको छिद्रयुक्त भूमि जोगाउँदा मधेशको भूमिगत खानेपानी सधैँका लागि सुरक्षित भई चुरे बाढीको विनाश कम हुन्छ ।',
    },
    rubric: [
      ['Explains Bhabar gravel belt role as Tarai’s drinking-water recharge sponge', 'भावर क्षेत्र तराईको भूमिगत पानी पुनर्भरणको मुख्य आधार भएको स्पष्ट पारेको'],
      ['Proposes pervious Bhabar zoning, stall-fed Chure forestry, and viaduct roads', 'भावर प्लटिङ रोक, बाँस/खोर पशुपालन र पिलरयुक्त राजमार्ग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3380',
    subject: 'Lake Restoration',
    marks: 5,
    sourceTitle: 'National Lake Conservation Committee — Fewa & Pokhara Cluster',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Saving Phewa, Rupa & Ghodaghodi Lakes: Upstream Silt-Traps & Shoreline Enforcement',
      question:
        'Rapid sedimentation, untreated urban sewage, and illegal hotel encroachment have shrunk Pokhara’s Phewa Lake steadily for decades. Design a durable bathymetric restoration and shoreline enforcement plan.',
      introduction:
        'Phewa’s Harpan Khola catchment dumps tens of thousands of tons of silt yearly while concrete resorts nibble at legal 65-meter lake setbacks.',
      sections: [
        [
          '1. Drivers of Lake Shrinkage',
          '**Siltation & Eutrophication**: Hill roads above Pumdibhumdi and Sarangkot wash topsoil straight into Phewa while untreated greywater feeds invasive weeds.',
        ],
        [
          '2. Catchment-to-Shoreline Restoration',
          'Maintain multi-stage **Check-Dam Siltation Traps & Dredging Barges** along Harpan Khola before silt reaches deep lake basins.',
          'Enforce the Supreme Court’s **65-Meter Demarcation Pillar Line** cleanly with municipal storm-sewer interceptors—compensating genuine pre-cutoff landowners transparently while demolishing illegal concrete encroachments.',
        ],
      ],
      conclusion:
        'Upstream silt-trap engineering, intercepted greywater lines, and firm 65-meter boundary enforcement preserve Nepal’s iconic lakes.',
    },
    ne: {
      title: 'फेवा, रूपा र घोडाघोडी ताल संरक्षण: माथिल्लो सिल्ट–ट्र्याप र किनार मापदण्ड कडाइ',
      question:
        'माथिल्लो पहिरोको गेग्र्यान, सहरी ढल र अवैध अतिक्रमणले पोखराको फेवाताल र अन्य सिमसार ताल साँघुरिँदै गएका छन् । ताल गहिराइ पुनर्स्थापना र किनार संरक्षणको ठोस योजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'फेवातालको हर्पन खोलाबाट बर्सेनि बगेर आउने हजारौँ टन माटो र सहरको ढल नरोकिएसम्म तालको आयु र सौन्दर्य जोगिन सक्दैन ।',
      sections: [
        [
          '१. ताल खुम्चिनुका कारण',
          '**गेग्र्यान र पोषक प्रदूषण (Eutrophication)**: माथिल्ला पहाडी सडकको माटो तालमा थुप्रिने र ढल मिसिँदा जलकुम्भी फैलने समस्या छ ।',
        ],
        [
          '२. जलाधारदेखि किनारसम्मको उपचार',
          'हर्पन खोला लगायतका मुहानमा बहुस्तरीय **सिल्ट–ट्र्याप चेकड्याम** निर्माण गरी नियमित गेग्र्यान झिक्नुपर्छ ।',
          'सर्वोच्च अदालतको **६५ मिटर मापदण्ड सीमाङ्कन** लागू गरी अवैध संरचना हटाउनुपर्छ र तालवरिपरि छुट्टै ढल संकलन पाइप (Interceptor Sewer) जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'माथिल्लो सिल्ट–ट्र्याप, किनार ढल नियन्त्रण र कडा ६५ मिटर मापदण्डले नेपालका गौरवमय तालहरूको आयु शताब्दियौँ लम्ब्याउँछ ।',
    },
    rubric: [
      ['Links Harpan hill-road siltation and urban greywater to lake shrinkage', 'हर्पन खोला गेग्र्यान र सहरी ढललाई ताल खुम्चिनुको कारण देखाएको'],
      ['Proposes upstream silt-traps, interceptor sewers, and 65m boundary pillars', 'सिल्ट–ट्र्याप, इन्टरसेप्टर ढल र ६५ मिटर सीमा कडाइ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3381',
    subject: 'Flash-Flood Early Warning',
    marks: 5,
    sourceTitle: 'DHM Community-Based Flood Early Warning System (CBEWS)',
    sourcePath: GEO_PDF,
    en: {
      title: 'Community Early Warning on Small Unmonitored *Chure Khahare* Flash-Flood Torrents',
      question:
        'While Nepal monitors big snow-fed rivers (Koshi, Narayani, Karnali), most monsoon drownings occur along small, sudden *Chure Khahare* streams that surge within 30 minutes of cloudbursts. How can CBEWS protect villages?',
      introduction:
        'Heavy river radar works well for slow-rising Koshi floods, yet fails tiny steep hill-to-Tarai torrents where lead times are measured in minutes.',
      sections: [
        [
          '1. Blind Spot on Small Streams',
          '**Zero Lead-Time Flash Surges**: Rivers like Ratu, Aurahi, West Rapti tributaries, and Tinau tributaries leap from ankle-deep beds to roaring walls inside half an hour.',
        ],
        [
          '2. Ultra-Local Automated CBEWS',
          'Install solar-powered **Ultrasonic Stream-Level Sensors & Tipping-Bucket Rain Gauges** in upper Chure gorges linked via GSM/LoRa directly to ward sirens and volunteer WhatsApp/SMS chains.',
          'Combine sensors with painted **Flood-Evacuation Route Arrows & Raised Tube-Well Shelters** inside Tarai settlements.',
        ],
      ],
      conclusion:
        'Low-cost LoRa gorge rain gauges paired with automatic village sirens deliver crucial 20–40 minute flash-flood evacuation windows.',
    },
    ne: {
      title: 'अन्वेषणविहीन चुरे खहरे खोलाहरूमा सामुदायिक आकस्मिक बाढी पूर्वसूचना (CBEWS)',
      question:
        'कोसी, नारायणी र कर्णाली जस्ता ठूला नदीमा बाढी पूर्वसूचना भए पनि धेरैजसो जनधनको क्षति ३० मिनेटमै उर्लिने साना चुरे खहरे बाढीबाट हुन्छ । स्थानीय बासिन्दा जोगाउन CBEWS कसरी विस्तार गर्ने ?',
      introduction:
        'केन्द्रीय स्टेसनले ठूला नदीको पानी नाप्ने तर पहाड–चुरेको खहरेमा अचानक खस्ने मुसलधारे वर्षा र बाढी ३० मिनेटमै बस्ती पस्ने जोखिम छ ।',
      sections: [
        [
          '१. साना खहरेको सूचना शून्यता',
          '**अल्प पूर्वतयारी समय**: रातु, औरही, बागमती र तिनाउका सहायक खहरे आधा घण्टामै विनाशकारी भेलमा बदलिन्छन् ।',
        ],
        [
          '२. स्थानीय स्वचालित CBEWS सञ्जाल',
          'खहरेको माथिल्लो चुरे गल्छीमा सौर्य–संचालित **अल्ट्रासोनिक जलसतह र स्वचालित वर्षा मापक** राखी लोरा (LoRa)/मोबाइलमार्फत सिधै तल्लो वडाको साइरन बजाउनुपर्छ ।',
          'बस्तीमा उठेका सुरक्षित आश्रयस्थल, अग्लो चापाकल र सुरक्षित निकास मार्गको नक्सा तयार राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सस्तो स्वचालित गल्छी वर्षा सेन्सर र वडा साइरनले खहरे बाढी पस्नुभन्दा २०–४० मिनेटअघि नै जीवन बचाउने सूचना दिन्छ ।',
    },
    rubric: [
      ['Contrasts 6-hour Koshi river lag vs 30-minute Chure Khahare flash floods', 'ठूला नदीभन्दा फरक ३० मिनेटमै आउने खहरे बाढीको चुनौती देखाएको'],
      ['Proposes upper-gorge ultrasonic/LoRa rain gauges linked to ward sirens', 'माथिल्लो गल्छीमा अल्ट्रासोनिक सेन्सर र स्वचालित वडा साइरन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3382',
    subject: 'Infrastructure Resilience',
    marks: 5,
    sourceTitle: 'Monsoon Highway Landslide Resilience & Bio-Engineering',
    sourcePath: SO_PDF,
    en: {
      title: 'Quantifying Monsoon Highway-Closure Losses & Slope Bio-Stabilization along Narayangadh–Mugling',
      question:
        'Every monsoon, landslides along Narayangadh–Mugling, Prithvi, and Siddhartha highways strand thousands of freight trucks and ambulances for days. How should Nepal budget slope stabilization before cutting lanes?',
      introduction:
        'Widening Himalayan highways without spending first on uphill rock-bolting and bio-engineering triggers multi-decade chronic landslide bleeding.',
      sections: [
        [
          '1. Hidden Economic & Human Costs',
          '**Perishable & Fuel Losses**: Stranded milk/vegetable spoilage, ambulance delays, and extra detour mileage cost billions each monsoon—far exceeding the cost of preventive slope work.',
        ],
        [
          '2. Stabilization-First Highway Engineering',
          'Mandate **30%–40% Slope-Stabilization Budget Rings** inside every hill highway upgrade (rock-bolting, shotcrete, sub-horizontal groundwater drain pipes, and deep-rooted *Amliso/Vetiver* bio-mats).',
          'Establish regional **24/7 Monsoon Geotech Rapid-Response Yards** stocked with rock-breakers and soil-nails at hotspot gorges.',
        ],
      ],
      conclusion:
        'Draining subterranean slope water and rock-bolting *before* road widening breaks Nepal’s annual monsoon highway paralysis.',
    },
    ne: {
      title: 'बर्खे राजमार्ग अवरोधको आर्थिक क्षति र पहिरो जैविक–स्थिरीकरण (Bio-Stabilization)',
      question:
        'नारायणगढ–मुग्लिङ, पृथ्वी र सिद्धार्थ राजमार्ग बर्खामा पहिरोले बारम्बार बन्द हुँदा अर्बौँको ढुवानी र एम्बुलेन्स सेवा अवरुद्ध हुन्छ । सडक चौडा पार्नुअघि भिरपाखा स्थिरीकरणमा कस्तो नीति चाहिन्छ ?',
      introduction:
        'पहाडी भित्ताको भूमिगत पानी निकास र चट्टान स्थिरीकरण नगरी भित्ता काट्दा दशकौँसम्म पहिरो बगिरहने समस्या देखिएको छ ।',
      sections: [
        [
          '१. लुकेको आर्थिक र मानवीय क्षति',
          '**व्यापार र स्वास्थ्य लागत**: राजमार्ग बन्द हुँदा तरकारी–दूध सड्ने, इन्धन खर्च बढ्ने र गम्भीर बिरामी बाटोमै रोकिने क्षति रोकथाम खर्चभन्दा कैयौँ गुणा बढी हुन्छ ।',
        ],
        [
          '२. स्थिरीकरण–प्रथम सडक इन्जिनियरिङ',
          'सबै पहाडी राजमार्ग विस्तार ठेक्कामा कम्तीमा **३०–४०% बजेट रक–बोल्टिङ, भूमिगत पानी निकास पाइप र अम्रिसो/भेटिभर जैविक जाली** मा अनिवार्य खर्च गर्नुपर्छ ।',
          'पहिरो संवेदनशील गल्छीमा २४ घण्टे भू–प्राविधिक उद्धार उपकरण यार्ड तयारी राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सडक काट्नुअघि नै भित्री पानी निकास, रक–बोल्टिङ र जैविक आवरण मिलाउँदा बर्खे राजमार्ग बन्दीको वार्षिक सास्ती अन्त्य हुन्छ ।',
    },
    rubric: [
      ['Links widening-before-stabilizing cuts to chronic multi-year monsoon closures', 'पहिरो रोकथामअघि भित्ता काट्ने गल्ती र आर्थिक क्षति देखाएको'],
      ['Mandates sub-horizontal drain pipes, rock-bolting, and 30% stabilization budgets', 'भूमिगत निकास पाइप, रक–बोल्टिङ र ३०% बजेट अनिवार्यता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3383',
    subject: 'Urban Flood Control',
    marks: 5,
    sourceTitle: 'Permeable Urban Design & Flash-Flood Mitigation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Permeable Sidewalks, Bioswales & Retention Parks to Stop Flash Floods in Biratnagar & Kathmandu',
      question:
        'Increasingly intense short-duration cloudbursts now submerge concrete streets in Biratnagar, Kathmandu, and Nepalgunj within an hour. How can permeable street retrofits cut urban waterlogging?',
      introduction:
        'Covering 90% of urban yards with impervious concrete seals natural percolation, turning 60 mm rain bursts straight into knee-deep street rivers.',
      sections: [
        [
          '1. Concrete Sealing & Choked Culverts',
          '**Zero Sponge Capacity**: Encroached historic *Dhobi/Tukucha* floodplains and plastic-choked storm drains cannot cope with modern high-intensity bursts.',
        ],
        [
          '2. Green-Grey Street Retrofits',
          'Replace solid concrete *Tole* pavers and parking lots with **Interlocking Permeable Grass-Pavers, Roadside Vegetated Bioswales & Underground Stormwater Detention Vaults** beneath parks and schoolyards.',
          'Enforce mandatory **On-Plot Rainwater Soak-Pits** on all new commercial complexes and separate plastic-trap grills along roadside storm inlets.',
        ],
      ],
      conclusion:
        'Permeable pavers, vegetated bioswales, and mandatory plot soak-pits recharge sinking urban water tables while preventing street flooding.',
    },
    ne: {
      title: 'विराटनगर र काठमाडौँमा सहरी आकस्मिक डुबान रोकथाम: छिद्रयुक्त फुटपाथ र बायोस्वेल',
      question:
        'एक घण्टाको मुसलधारे वर्षाले नै विराटनगर, काठमाडौँ र नेपालगञ्जका सडक जलमग्न हुन थालेका छन् । छिद्रयुक्त सडक र हरित निकास प्रविधिले सहरी डुबान कसरी कम गर्न सक्छ ?',
      introduction:
        'घरआँगनदेखि सडकसम्म पूर्ण कङ्क्रिट ढलान गर्दा वर्षाको पानी जमिनमा सोसिन नपाई सिधै ढल र बस्तीमा थुप्रिन थालेको छ ।',
      sections: [
        [
          '१. कङ्क्रिटिङ र ढल अवरोध',
          '**सोस्ने क्षमता शून्य**: पुराना खोल्सा अतिक्रमण हुनु र प्लास्टिकले ढल थुनिँदा तीव्र वर्षा थेग्न नसक्ने अवस्था बनेको छ ।',
        ],
        [
          '२. हरित–खैरो सहरी निकास सुधार',
          'सडकपेटी र पार्किङमा कङ्क्रिटको सट्टा **पानी छिर्ने इन्टरलकिङ ब्लक (Permeable Pavers), सडकछेउ हरित बायोस्वेल र पार्कमुनि भूमिगत पानी ट्याङ्की** निर्माण गर्नुपर्छ ।',
          'हरेक नयाँ घरमा अनिवार्य **वर्षात् पानी सोस्ने खाडल (Soak-Pit)** र ढल मुखमा प्लास्टिक छान्ने जाली राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'छिद्रयुक्त पेभर्स र घर–जग्गामै पानी सोस्ने खाडलले सहरी डुबान घटाउनुका साथै सुक्दै गएको भूमिगत पानीसमेत पुनर्भरण गर्छ ।',
    },
    rubric: [
      ['Links 90% concrete sealing and intense cloudbursts to hour-long city inundation', 'पूर्ण कङ्क्रिट ढलान र तीव्र वर्षाले १ घण्टामै डुबान हुने कारण देखाएको'],
      ['Proposes permeable pavers, vegetated bioswales, and plot soak-pits', 'छिद्रयुक्त ब्लक, बायोस्वेल र घर–घडेरी सोक–पिट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3384',
    subject: 'Biodiversity Corridors',
    marks: 10,
    sourceTitle: 'National Biodiversity Strategy & Transboundary Eco-Corridors',
    sourcePath: GEO_PDF,
    en: {
      title: 'Protecting Snow Leopard & Red Panda Eco-Corridors Outside National Park Boundaries',
      question:
        'Although nearly 23% of Nepal lies inside Protected Areas, critical Snow Leopard, Red Panda, and Tiger genetics depend on unprotected community forests and transboundary ridge corridors. How can landscape-level conservation bridge outside park fences?',
      introduction:
        'Isolated national-park "islands" suffer inbreeding depression unless interconnected by living forest corridors across provincial and international borders.',
      sections: [
        [
          '1. Fragmentation Threats Outside Parks',
          '**Linear Cuts & Stray Dogs**: Unplanned high-altitude jeep tracks, uninsulated power lines, and feral village dogs decimate Red Pandas (*Habre*) in Ilam–Panchthar–Taplejung corridors outside strict reserves.',
          '**Livestock Retaliation**: Snow Leopards preying on mountain *Chauri/Bheda* spark retaliatory poisoning by herders.',
        ],
        [
          '2. Landscape & Community Corridor Strategy',
          'Recognize **Other Effective Area-Based Conservation Measures (OECMs)** legally inside community forests connecting Kangchenjunga–Makalu–Langtang–Shey Phoksundo.',
          'Scale **Community Snow-Leopard Insurance Co-ops & Predator-Proof Corrals** alongside feral-dog vaccination/spaying around Red Panda bamboo belts.',
          'Enforce **Wildlife-Friendly Underpasses & Insulated Aerial Bundled Power Cables** along mountain highways crossing bio-corridors.',
        ],
      ],
      conclusion:
        'Empowering corridor community forests with livestock insurance and wildlife-safe roads preserves Himalayan genetic connectivity beyond park borders.',
    },
    ne: {
      title: 'निकुञ्जबाहिर हिउँ चितुवा र रातो हाब्रे (Red Panda) को जैविक मार्ग (Eco-Corridor) संरक्षण',
      question:
        'नेपालको २३% भूभाग संरक्षित क्षेत्र भए पनि हिउँ चितुवा, रातो हाब्रे र बाघको दीर्घकालीन अस्तित्व निकुञ्जबाहिरका सामुदायिक वन र सीमापार जैविक मार्गमा निर्भर छ । भू–परिधिस्तरको संरक्षण कसरी गर्ने ?',
      introduction:
        'संरक्षित क्षेत्रलाई मात्र टापु जस्तो घेरेर राख्दा वन्यजन्तुमा आनुवंशिक कमजोरी आउँछ; त्यसैले बीचका सामुदायिक वन कोरिडोर जोगाउनु अत्यावश्यक छ ।',
      sections: [
        [
          '१. निकुञ्जबाहिरका मुख्य खतरा',
          '**रेखीय पूर्वाधार र छाडा कुकुर**: इलाम–पाँचथर–ताप्लेजुङमा सडक, नाङ्गा तार र घरपालुवा/छाडा कुकुरले रातो हाब्रेमाथि गम्भीर आक्रमण गरिरहेका छन् ।',
          '**प्रतिशोधी विष**: हिउँ चितुवाले चौँरी–भेडा खाँदा गोठालाले प्रतिशोधमा विष हाल्ने जोखिम छ ।',
        ],
        [
          '२. सामुदायिक जैविक मार्ग संरक्षण उपाय',
          'कञ्चनजङ्घा–मकालु–लाङटाङ–फोक्सुन्डो जोड्ने सामुदायिक वनलाई **OECM (अन्य प्रभावकारी क्षेत्र–आधारित संरक्षण)** मान्यता दिई संरक्षण अनुदान दिनुपर्छ ।',
          'सामुदायिक **पशुधन बीमा, चितुवा–प्रतिरोधी खोर** र हाब्रे क्षेत्रका कुकुर बन्ध्याकरण अभियान चलाउनुपर्छ ।',
          'जैविक मार्ग काट्ने सडकमा **वन्यजन्तु अण्डरपास र कभरयुक्त एबीसी विद्युतीय तार** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सामुदायिक वनलाई पशु बीमा र वन्यजन्तुमैत्री पूर्वाधारमार्फत जोड्दा निकुञ्जबाहिरका दुर्लभ हिमाली प्रजाति सुरक्षित हुन्छन् ।',
    },
    rubric: [
      ['Explains park-island genetic fragmentation outside the 23% reserve system', '२३% निकुञ्जबाहिरको जैविक मार्ग टुट्दा आउने आनुवंशिक खतरा देखाएको'],
      ['Proposes OECM recognition, herder insurance co-ops, and ABC/underpass rules', 'OECM मान्यता, सामुदायिक पशु बीमा र वन्यजन्तु अण्डरपास सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3385',
    subject: 'Wetland Bio-Economy',
    marks: 5,
    sourceTitle: 'Wetland Restoration & Aquatic Weed Utilization',
    sourcePath: NS_PDF,
    en: {
      title: 'Turning Invasive *Jalkumbhi* (Water Hyacinth) Into Woven Crafts, Paper & Biogas',
      question:
        'Dense mats of invasive Water Hyacinth (*Jalkumbhi*) suffocate Rupa, Jagdishpur, and Koshi wetlands, killing fish and choking irrigation canals. How can Nepal incentivize sustained community harvesting of *Jalkumbhi*?',
      introduction:
        'Single mechanical cleanups fail because remaining fragments double in biomass every two weeks unless turned into continuous economic value.',
      sections: [
        [
          '1. Why Periodic Cleanups Fail',
          '**Explosive Regrowth & Dumping**: Clearing weeds once a year with municipal excavators merely piles rotting hyacinth on banks, washing nutrients back into lakes.',
        ],
        [
          '2. Circular Craft & Bio-Energy Model',
          'Train wetland women’s groups to harvest, sun-dry, and weave **Water Hyacinth Baskets, Yoga Mats, Lampshades & Handmade Pulp Paper** marketed toward Pokhara/Kathmandu eco-boutiques.',
          'Feed excess shredded biomass mixed with cow dung into **Lakeside Biogas Digesters & Organic Mulch Composting**, creating paid daily removal incentives.',
        ],
      ],
      conclusion:
        'Paid women-led weaving and biogas enterprises convert Nepal’s worst wetland weed into steady lake income.',
    },
    ne: {
      title: 'सिमसार ढाक्ने जलकुम्भी (Water Hyacinth) झारबाट हस्तकला, कागज र बायोग्यास उद्यम',
      question:
        'रूपा, जगदीशपुर र कोसी सिमसारमा जलकुम्भी झारले पानी र माछा निसास्स्याइरहेको छ । एकपटक सफा गरेर नरोकिने यो मिचाहा झारलाई निरन्तर समुदायले निकाल्ने आर्थिक मोडल कसरी बनाउने ?',
      introduction:
        'दुई हप्तामै दोब्बर फैलिने जलकुम्भीलाई मेसिनले एकपटक सफा गरेर किनारमा थुपार्नु स्थायी समाधान होइन; यसलाई कच्चा पदार्थमा बदल्नु आवश्यक छ ।',
      sections: [
        [
          '१. एकपटकको सफाइ असफल हुनुको कारण',
          '**तीव्र पुनर्उत्पादन**: बर्सेनि ठेक्का वा श्रमदानबाट सफा गरे पनि बाँकी रहेको सानो टुक्राले महिनादिनमै पूरै ताल ढाकिदिन्छ ।',
        ],
        [
          '२. चक्रीय हस्तकला र बायोग्यास समाधान',
          'तालवरिपरिका महिला समूहलाई तालिम दिई जलकुम्भीको डाँठ सुकाएर **पर्या–टोकरी, योगा म्याट, ल्याम्पसेड र हाते कागज** बनाई पर्यटकीय बजारमा बेच्नुपर्छ ।',
          'बाँकी झारलाई गोबरसँग मिसाई **बायोग्यास प्लान्ट र प्राङ्गारिक मल** मा रूपान्तरण गरी संकलनकर्तालाई नियमित आम्दानी दिलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'हस्तकला र बायोग्यास उद्यमसँग जोड्दा जलकुम्भी झार हटाउने काम खर्चिलो बोझबाट ग्रामीण महिलाको रोजगारीमा बदलिन्छ ।',
    },
    rubric: [
      ['Notes 2-week biomass doubling defeating one-off municipal cleanups', 'छिटो फैलिने प्रकृतिले एकपटकको सफाइ निष्फल हुने देखाएको'],
      ['Suggests hyacinth-fiber weaving crafts, paper, and lakeside biogas feedstock', 'जलकुम्भी हस्तकला, कागज र बायोग्यास उपयोग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3386',
    subject: 'Emerging Pollutants',
    marks: 5,
    sourceTitle: 'Himalayan Microplastic Studies & Plastic Reduction Policy',
    sourcePath: GEO_PDF,
    en: {
      title: 'Microplastics in Himalayan Snow & Rivers: Tackling Invisible Textile & Packaging Shedding',
      question:
        'Recent expeditions detected synthetic microplastic fibers even inside snow samples near Everest Base Camp and major Nepali rivers. Identify hidden sources and practical mitigation steps.',
      introduction:
        'Plastics no longer merely litter trekking trails as discarded bottles; invisible microscopic polyester fibers and fragmented single-use bags now cycle through Himalayan air and drinking water.',
      sections: [
        [
          '1. Unseen Upstream Pathways',
          '**Synthetic Gear, Tires & Open Burning**: Abrasion from synthetic fleece trekking jackets, crumbling road tires, and shredded valley-dumped multi-layer snack wrappers travel upward via atmospheric valley winds.',
        ],
        [
          '2. Source-Reduction Controls',
          'Enforce the **Under-40-Micron Plastic Bag Ban** strictly at municipal wholesalers alongside **Deposit-Return PET Bottle Crushing Machines** across Sagarmatha and Annapurna gateways.',
          'Incentivize biodegradable **Natural Fiber (*Allo/Hemp/Wool*) Trekking Apparel** and mandate washing-machine microfiber filters in commercial hotels.',
        ],
      ],
      conclusion:
        'Deposit-return trekking gates, multi-layer packaging curbs, and natural-fiber gear curb invisible plastic pollution in the world’s water towers.',
    },
    ne: {
      title: 'हिमाली हिउँ र नदीमा माइक्रोप्लास्टिक प्रदूषण: अदृश्य रेशा र प्याकेजिङ नियन्त्रण',
      question:
        'पछिल्ला अध्ययनहरूले सगरमाथा आधारशिविरको हिउँ र नेपाली नदीमा समेत सूक्ष्म प्लास्टिक (Microplastics) भेटिएको देखाएका छन् । यसका अदृश्य स्रोत र न्यूनीकरणका उपाय लेख्नुहोस् ।',
      introduction:
        'अब प्लास्टिक केवल फ्याँकिएको बोतलमा सीमित छैन; सिन्थेटिक कपडाको रेशा, टायरको धूलो र टुक्रिएको पातलो प्लास्टिक हावाहुरीबाट हिमालको हिउँसम्म पुगेको छ ।',
      sections: [
        [
          '१. अदृश्य प्रदूषण मार्ग',
          '**सिन्थेटिक पोसाक र बहु–तह प्याकेजिङ**: पदयात्रीका पोलिएस्टर ज्याकेट, सवारी टायर र उपत्यकामा डढाइने/टुक्रिने चाउचाउ–बिस्कुटका खोल हावाबाट उचाइमा पुग्छन् ।',
        ],
        [
          '२. स्रोत नियन्त्रण उपाय',
          'सगरमाथा र अन्नपूर्ण प्रवेशद्वारमा **डिपोजिट–रिटर्न पेट बोतल क्रसिङ** र देशभर ४० माइक्रोनमुनिको प्लास्टिक प्रतिबन्ध कडा कार्यान्वयन गर्नुपर्छ ।',
          'होटेल–लजका धुलाई मेसिनमा माइक्रोफाइबर फिल्टर र अल्लो–हेम्प–ऊन जस्ता प्राकृतिक पदयात्रा कपडा प्रवर्द्धन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिपोजिट–रिटर्न प्रणाली, पातलो प्लास्टिक प्रतिबन्ध र प्राकृतिक रेशा प्रवर्द्धनले विश्वकै जल–भण्डार हिमाललाई सूक्ष्म प्लास्टिकबाट जोगाउँछ ।',
    },
    rubric: [
      ['Traces alpine snow microplastics to synthetic fleece shedding and windborne films', 'सिन्थेटिक कपडा र हावाबाट उड्ने प्याकेजिङलाई हिमाली माइक्रोप्लास्टिकसँग जोडेको'],
      ['Proposes trek-gate deposit returns, 40-micron bans, and washer lint filters', 'पदयात्रा डिपोजिट–रिटर्न, ४० माइक्रोन कडाइ र वासर फिल्टर सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3387',
    subject: 'Seismic Geohazards',
    marks: 10,
    sourceTitle: 'Kathmandu Valley Liquefaction Mapping & Building Code Enforcement',
    sourcePath: GEO_PDF,
    en: {
      title: 'Kathmandu Valley Lacustrine Soil Liquefaction & Seismic Micro-Zonation Enforcement',
      question:
        'Kathmandu Valley sits atop an ancient prehistoric lakebed of saturated soft clay and sand layers prone to severe seismic amplification and soil liquefaction during mega-earthquakes. How must municipal permitting enforce seismic micro-zonation?',
      introduction:
        'Treating gravelly hill ridges like Kirtipur identically to water-saturated riverbank sands in Balkhu or Patan courts catastrophic building tilting during the next major rupture.',
      sections: [
        [
          '1. Geological Amplification Risk',
          '**Lakebed Soft-Soil Resonance**: Loose saturated alluvial sands lose bearing strength instantly under strong shaking (*liquefaction*), snapping shallow foundations, bridges, and underground *Melamchi* water pipes.',
          '**Uniform Code Blindness**: Municipal *Naksha Pass* still relies heavily on generic pillar-size templates ignoring site-specific Soil Penetration Tests (SPT) for mid-rise apartments.',
        ],
        [
          '2. Binding Seismic Micro-Zonation Governance',
          'Integrate **DMG/NSET Liquefaction Susceptibility Maps** directly into every Valley municipality’s digital e-BPS building permit portal—automatically triggering mandatory **Deep Pile Foundations & SPT Soil Logs** on red/amber floodplains.',
          'Ban heavy public hospitals, emergency fire stations, and water reservoirs from high-liquefaction river terraces unless soil-stabilized.',
          'Enforce **Flexible Seismic-Joint Couplings** on Valley trunk water pipelines and gas lines.',
        ],
      ],
      conclusion:
        'Baking liquefaction micro-zonation maps directly into municipal digital building permits ensures structures match the ground beneath them.',
    },
    ne: {
      title: 'काठमाडौँ उपत्यकाको ताल–माटो तरलीकरण (Liquefaction) जोखिम र भूकम्पीय सूक्ष्म–क्षेत्रीकरण',
      question:
        'प्राचीन तालको नरम र जलसंतृप्त बालुवा–माटोमाथि बसेको काठमाडौँ उपत्यकामा ठूलो भूकम्प जाँदा ‘माटो तरलीकरण’ (Liquefaction) र कम्पन वृद्धि हुने उच्च जोखिम छ । भवन नक्सा पासमा सूक्ष्म–क्षेत्रीकरण कसरी अनिवार्य गर्ने ?',
      introduction:
        'कीर्तिपुरको कडा चट्टान र बल्खु–मनोहराको पानीयुक्त बालुवामा एउटै प्रकारको जग डिजाइन राख्दा आगामी महाभूकम्पमा अग्ला भवन र पुल भासिने खतरा रहन्छ ।',
      sections: [
        [
          '१. भूगर्भीय कम्पन र तरलीकरण खतरा',
          '**जमिन भासिने जोखिम**: भूकम्पको तीव्र हल्लाइमा जलसंतृप्त बालुवा तरल बन्दा उथलो जग, पुल र मेलम्चीका भूमिगत पाइप एकैसाथ भाँच्चिन्छन् ।',
          '**एकरूपे नक्सा पास**: सहरका पालिकामा अझै जमिनको माटो परीक्षण (SPT) नहेरी उस्तै खम्बा डिजाइन स्वीकृत गर्ने कमजोरी छ ।',
        ],
        [
          '२. बाध्यकारी सूक्ष्म–क्षेत्रीकरण कार्यान्वयन',
          'खानी तथा भूगर्भ विभागको **तरलीकरण जोखिम नक्सा** लाई पालिकाको डिजिटल ई–बीपीएस (e-BPS) प्रणालीमै आबद्ध गरी जोखिम क्षेत्रमा स्वतः **डिप पाइल फाउन्डेसन र माटो जाँच** अनिवार्य गर्नुपर्छ ।',
          'उच्च तरलीकरण क्षेत्रमा अस्पताल, दमकल र ठूला पानी ट्याङ्की निर्माण निषेध वा विशेष भूमि स्थिरीकरण अनिवार्य गर्नुपर्छ ।',
          'मुख्य खानेपानी पाइपमा लचिला **भूकम्प–प्रतिरोधी जोर्नी** जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भवन अनुमति पोर्टलमै तरलीकरण नक्सा र गहिरो जगको नियम एकीकृत गर्दा उपत्यकाको भूगर्भीय संरचनाअनुसार सुरक्षित निर्माण सुनिश्चित हुन्छ ।',
    },
    rubric: [
      ['Explains soft lakebed sand liquefaction snapping shallow pads and pipes', 'प्राचीन तालको बालुवा तरलीकरणले जग र पाइप भाँच्चिने विज्ञान स्पष्ट पारेको'],
      ['Integrates DMG liquefaction micro-zonation into digital e-BPS pile triggers', 'तरलीकरण नक्सा ई–बीपीएस पोर्टल र डिप पाइल नियमसँग जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3388',
    subject: 'School Structural Safety',
    marks: 5,
    sourceTitle: 'Comprehensive School Safety Master Plan (CSSMP)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Pre-2015 Private & Far-West School Buildings: Mandatory Retrofitting & Drills',
      question:
        'Post-2015 reconstruction rebuilt thousands of public schools in central Nepal, yet thousands of unreinforced masonry schools in Far-West (Sudurpashchim/Karnali) and pre-2015 rented urban private school buildings remain seismic death traps. Propose an audit mandate.',
      introduction:
        'Nepal’s active Himalayan seismic gap lies starkly in western Nepal—where un-retrofitted stone-mud classrooms face terrifying vulnerability.',
      sections: [
        [
          '1. Western & Private-Rental Blind Spots',
          '**Unreinforced West & Rented Flats**: Hundreds of private schools in cities operate inside un-engineered residential houses lacking wide exit stairs, while western public stone-masonry schools missed 2015 donor funds.',
        ],
        [
          '2. Mandatory Structural Safety Audits',
          'Enforce **Bi-Annual Municipal Structural Audits** requiring rented private school buildings to pass NBC-105 seismic safety before enrollment renewal.',
          'Prioritize federal **Western-Nepal School Retrofitting Grants** (wire-mesh jacketing & seismic bands) alongside quarterly non-structural hazard securing (bolted bookshelves) and evacuation drills.',
        ],
      ],
      conclusion:
        'Seismic retrofitting in western Nepal and code audits for rented city schools protect Nepal’s next generation during school hours.',
    },
    ne: {
      title: 'पश्चिम नेपाल र भाडाका निजी विद्यालय भवनको भूकम्पीय रेट्रोफिटिङ तथा सुरक्षा अडिट',
      question:
        '२०७२ पछि मध्य नेपालका सरकारी विद्यालय पुनर्निर्माण भए पनि सुदूरपश्चिम–कर्णालीका कच्ची ढुङ्गा–माटाका विद्यालय र सहरका भाडाका घरमा सञ्चालित निजी विद्यालय अझै उच्च भूकम्पीय जोखिममा छन् । अनिवार्य सुरक्षा जाँचको खाका बनाउनुहोस् ।',
      introduction:
        'भूगर्भविद्हरूले पश्चिम नेपालमा लामो समयदेखि ठूलो भूकम्पीय ऊर्जा थुप्रिएको चेतावनी दिइरहँदा त्यहाँका विद्यालय भवन अझै असुरक्षित हुनु गम्भीर चिन्ता हो ।',
      sections: [
        [
          '१. उपेक्षित जोखिम क्षेत्र',
          '**पश्चिमको कच्ची निर्माण र भाडाका घर**: सहरमा आवासीय घर भाडामा लिएर चलाइएका निजी विद्यालयमा फराकिला भर्‍याङ र भूकम्पीय सुरक्षा छैन भने पश्चिमका ढुङ्गे विद्यालय छुटेका छन् ।',
        ],
        [
          '२. बाध्यकारी रेट्रोफिटिङ र अडिट नीति',
          'भाडाका निजी विद्यालय नवीकरणअघि **राष्ट्रिय भवन संहिता (NBC-105) संरचनागत सुरक्षा जाँच** अनिवार्य गर्नुपर्छ ।',
          'सङ्घीय बजेटबाट **पश्चिम नेपाल विद्यालय रेट्रोफिटिङ अभियान** (तारजाली र सिस्मिक ब्यान्ड) र त्रैमासिक भूकम्प पूर्वअभ्यास सञ्चालन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भाडाका विद्यालयको संरचनागत अडिट र पश्चिम नेपालमा तीव्र रेट्रोफिटिङले दिउँसोको समयमा बालबालिकाको ज्यान जोगाउँछ ।',
    },
    rubric: [
      ['Highlights Western seismic gap schools + un-engineered rented private flats', 'पश्चिम नेपालका कच्ची विद्यालय र सहरका भाडा निजी विद्यालयको जोखिम देखाएको'],
      ['Mandates NBC-105 renewal audits and western retrofitting grants', 'NBC-105 अडिट र पश्चिम विद्यालय रेट्रोफिटिङ अनुदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3389',
    subject: 'Historic Core Fire DRR',
    marks: 5,
    sourceTitle: 'Community Fire Hydrant Networks in Dense Core Settlements',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Community Dry-Riser & Traditional *Hiti*-Fed Fire Hydrant Networks in Historic *Toles*',
      question:
        'Narrow brick courtyards (*Bahals* and *Toles*) across Patan, Bhaktapur, Bandipur, and Janakpur cannot admit modern fire engines. How can neighborhood dry-risers and traditional *Hiti/Pokhari* reservoirs protect heritage homes?',
      introduction:
        'In medieval heritage cores, a single kitchen cylinder blast can ignite dozens of timber-joined houses before bulky trucks find an alternate lane.',
      sections: [
        [
          '1. Heritage Access Constraints',
          '**Dead-End Courtyards**: Preserving pedestrian stone alleys is essential for heritage tourism, demanding water reach fires without widening streets.',
        ],
        [
          '2. Fixed *Tole* Fire Hydrants',
          'Pressurize restored historic **Pokharis & Rainwater Cisterns** connected via hidden underground **Stainless Dry-Riser Hydrant Cabinets** inside every courtyard (*Chowk*).',
          'Train **Ward Youth Fire-Responder Squads** holding pump keys and foam extinguishers to douse flames within the first 5 minutes.',
        ],
      ],
      conclusion:
        'Reviving traditional ponds as pressurized courtyard hydrant feeds marries living cultural heritage with rapid fire safety.',
    },
    ne: {
      title: 'सम्पदा बस्ती र घना टोलमा पोखरी–आधारित भूमिगत फायर हाइड्र्यान्ट सञ्जाल',
      question:
        'पाटन, भक्तपुर, बन्दीपुर र जनकपुरका साँघुरा बहाल र टोलभित्र ठूला दमकल छिर्न सक्दैनन् । परम्परागत पोखरी र सामुदायिक ड्राई–राइजर हाइड्र्यान्ट सञ्जालले सम्पदा र घर कसरी जोगाउँछ ?',
      introduction:
        'परम्परागत काठ र इँटाका जोडिएका घरहरूमा दमकल कुर्ने ५–१० मिनेटको ढिलाइले सिङ्गो टोल नै खरानी बन्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. भित्री सहरको पहुँच सीमा',
          '**साँघुरा सांस्कृतिक गल्ली**: सम्पदा बस्तीको ऐतिहासिक बाटो भत्काउन नमिल्ने हुँदा गाडीबिनै पानी पुग्ने स्थायी पाइप सञ्जाल चाहिन्छ ।',
        ],
        [
          '२. पोखरी र ड्राई–राइजर समाधान',
          'पुनर्जीवित ऐतिहासिक **पोखरी र भूमिगत वर्षात् ट्याङ्की** लाई पम्पसहित भूमिगत पाइपमार्फत प्रत्येक चोकमा **ड्राई–राइजर फायर हाइड्र्यान्ट** सँग जोड्नुपर्छ ।',
          'प्रत्येक टोलमा युवा स्वयम्सेवक अग्नि–उद्धार टोली बनाई पहिलो ५ मिनेटमै होजपाइप जोडेर आगो निभाउने तालिम दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'परम्परागत पोखरीलाई आधुनिक हाइड्र्यान्ट पाइपसँग जोड्दा सम्पदाको मौलिकता नमासी भित्री टोलमा द्रुत अग्नि सुरक्षा मिल्छ ।',
    },
    rubric: [
      ['Respects narrow heritage alleys without advocating demolition widening', 'साँघुरा सम्पदा गल्ली नभत्काई भित्रै पानी पुर्‍याउने आवश्यकता देखाएको'],
      ['Proposes pressurized restored Pokharis feeding chowk dry-riser hydrants', 'पोखरीलाई पम्प र ड्राई–राइजर हाइड्र्यान्ट सञ्जालमा जोड्ने सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3390',
    subject: 'Sustainable Mountain Tourism',
    marks: 5,
    sourceTitle: 'National Park Carrying Capacity & Trekking Trail Management',
    sourcePath: GEO_PDF,
    en: {
      title: 'Managing Overtourism, Trail Erosion & Heli-Drop Excess Along Everest & Annapurna',
      question:
        'Peak-season bottlenecks on Everest, uncontrolled helicopter ferry drops at Annapurna Base Camp, and poorly drained jeep cuts erode Nepal’s fragile trekking trails. Recommend sustainable carrying-capacity rules.',
      introduction:
        'Short-term helicopter and jeep shortcuts spoil quiet wilderness trails while crowding high-altitude teahouses and toilets.',
      sections: [
        [
          '1. Trail & Wilderness Degradation',
          '**Motor Roads & Choppers**: Bulldozed roads eat away classic Annapurna Circuit paths while excessive commercial helicopters rattle wildlife and high-altitude silence.',
        ],
        [
          '2. Carrying-Capacity & Fee Reforms',
          'Enforce **Daily Digital Timed-Entry Trekker Quotas** at peak bottlenecks, restrict recreational helicopters strictly to medical rescues and cargo above baseline thresholds, and dedicate eco-paths separated from dusty jeep roads.',
          'Reinvest **TIMS & Park Entry Fees** transparently into stone-paved trail drainage, eco-sanitation, and off-peak winter tourism promotion.',
        ],
      ],
      conclusion:
        'Enforcing timed entry caps, medical-only high-altitude flight zones, and dust-free foot trails protects Nepal’s premium trekking brand.',
    },
    ne: {
      title: 'सगरमाथा र अन्नपूर्ण पदमार्गमा अति–पर्यटन (Overtourism), हेलिकप्टर चाप र बाटो क्षयीकरण नियन्त्रण',
      question:
        'सिजनमा सगरमाथाको भिड, अन्नपूर्ण आधारशिविरमा अनियन्त्रित हेलिकप्टर उडान र पदमार्गमाथि खनिएका धुले मोटरबाटोले नेपालको प्रख्यात पदयात्रा पर्यटन बिगार्दै छन् । दिगो भारवहन क्षमता मापदण्ड सुझाउनुहोस् ।',
      introduction:
        'शान्त पदयात्रा अनुभव र उच्च हिमाली पर्यावरण जोगाउन संख्यात्मक होडभन्दा गुणस्तरीय र क्षमतामा आधारित नियमन आवश्यक छ ।',
      sections: [
        [
          '१. पदमार्ग र पर्यावरण ह्रास',
          '**मोटरबाटो र हेलिकप्टर कोलाहल**: जथाभावी डोजर सडकले पैदल मार्ग मासेको छ भने व्यावसायिक हेलिकप्टर उडानले वन्यजन्तु र पदयात्रीको शान्ति भङ्ग गरेको छ ।',
        ],
        [
          '२. भारवहन क्षमता र शुल्क सुधार',
          'उच्च चाप सिजनमा **डिजिटल दैनिक प्रवेश कोटा** तोकी माथिल्लो उचाइमा व्यावसायिक हेलिकप्टरलाई उद्धार र सामान ढुवानीमा मात्र सीमित गर्नुपर्छ ।',
          'टिम्स (TIMS) र निकुञ्ज शुल्कलाई मोटरबाटोबाट अलग्गिएको सुरक्षित **हरित पदमार्ग निर्माण र इको–शौचालय** मा पुनःलगानी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रवेश कोटा, हेलिकप्टर उडान सीमा र अलग्गै पैदल मार्ग संरक्षणले नेपालको प्रिमियम हिमाली पदयात्रा ब्रान्ड दीर्घकालीन बनाउँछ ।',
    },
    rubric: [
      ['Critiques jeep-cut trail erosion and excessive commercial base-camp flights', 'पदमार्गमा मोटरबाटो र जथाभावी हेलिकप्टर उडानको असर औँल्याएको'],
      ['Proposes timed entry quotas, rescue-only high choppers, and separate paths', 'डिजिटल कोटा, उद्धारमा मात्र हेलिकप्टर र अलग्गै पैदल मार्ग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3391',
    subject: 'Clean-Tech End-of-Life',
    marks: 5,
    sourceTitle: 'Clean Energy Circular Economy & Hazardous Battery Policy',
    sourcePath: FIN_PDF,
    en: {
      title: 'Preparing for Nepal’s Coming Wave of Dead Solar Panels & EV Lithium Batteries',
      question:
        'Nepal leads South Asia in rapid EV adoption and off-grid solar installations, yet has zero facilities to safely dismantle or recycle spent lithium-ion packs and solar PV glass. How should policy prepare before 2030 waste waves hit?',
      introduction:
        'Today’s clean-energy boom will generate thousands of tons of toxic cobalt, electrolyte, and cadmium/lead solar waste within 8–12 years.',
      sections: [
        [
          '1. Looming Clean-Tech Waste Cliff',
          '**Informal *Kabadi* Hazards**: Burning or smashing lithium EV batteries in backyard scrap yards triggers uncontrollable toxic thermal fires and groundwater pollution.',
        ],
        [
          '2. Pre-Funded EPR & Second-Life Reuse',
          'Enact **Mandatory Advance Recycling Deposits (EPR)** on every imported EV battery and solar panel—escrowed per kWh/watt to finance certified domestic dismantling plants.',
          'Promote **Second-Life Stationary Storage** converting 70%-capacity retired EV packs into cheap rural solar micro-grid battery banks before final hydrometallurgical metal recovery.',
        ],
      ],
      conclusion:
        'Advance recycling escrows and second-life rural grid reuse ensure clean mobility and solar growth stay clean from cradle to grave.',
    },
    ne: {
      title: 'पुराना सौर्य प्यानल र ईभी लिथियम ब्याट्री व्यवस्थापन: हरित प्रविधिको चक्रीय तयारी',
      question:
        'नेपालमा विद्युतीय सवारी र सौर्य ऊर्जा तीव्र विस्तार भइरहँदा ८–१० वर्षपछि थुप्रिने काम नलाग्ने लिथियम ब्याट्री र सोलार प्यानल प्रशोधन गर्ने कुनै संयन्त्र छैन । सन् २०३० अघिको नीतिगत तयारी प्रस्तुत गर्नुहोस् ।',
      introduction:
        'आजको स्वच्छ ऊर्जा क्रान्ति भोलि विषाक्त कोबाल्ट, लिथियम र लिड–सोलार फोहोरको पहाड नबनोस् भन्नका लागि अहिले नै चक्रीय नियम आवश्यक छ ।',
      sections: [
        [
          '१. आसन्न हरित–फोहोर जोखिम',
          '**असुरक्षित कवाडी जोखिम**: सामान्य कवाडी पसलमा लिथियम ब्याट्री फुटाउँदा विषाक्त आगलागी र भूमिगत पानी दूषित हुने गम्भीर खतरा छ ।',
        ],
        [
          '२. पूर्व–कोष (EPR) र दोस्रो–जीवन उपयोग',
          'आयात हुने प्रत्येक ईभी ब्याट्री र सोलार प्यानलमा **अग्रिम रिसाइक्लिङ धरौटी (EPR Fee)** एस्क्रो खातामा जम्मा गरी स्वदेशी सुरक्षित डिस–म्यान्टलिङ प्लान्ट बनाउनुपर्छ ।',
          'गाडीका लागि ७०% क्षमता बाँकी रहेका ब्याट्रीलाई अन्तिम प्रशोधनअघि **ग्रामीण सौर्य माइक्रो–ग्रिड भण्डारण (Second-Life Battery)** मा पुनःप्रयोग गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम रिसाइक्लिङ शुल्क र ग्रामीण ग्रिडमा दोस्रो–जीवन उपयोगले नेपालको स्वच्छ ऊर्जा यात्रालाई अन्त्यसम्मै हरित राख्छ ।',
    },
    rubric: [
      ['Foreshadows 8-12 year lithium EV battery and PV glass recycling cliff', '८–१२ वर्षमा आउने ईभी ब्याट्री र सोलार प्यानल फोहोर संकट औँल्याएको'],
      ['Proposes escrowed EPR import deposits and second-life rural microgrid storage', 'अग्रिम EPR धरौटी र ग्रामीण ग्रिडमा दोस्रो–जीवन प्रयोग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3392',
    subject: 'Industrial Ecology',
    marks: 5,
    sourceTitle: 'Environmental Standards & Industrial Buffer Greenbelts',
    sourcePath: GG_PDF,
    en: {
      title: 'Mandatory Greenbelts & Bio-Buffers Around Birgunj, Hetauda & Duhabi Industrial Corridors',
      question:
        'Residential neighborhoods abut noisy, dusty cement, steel, and chemical plants directly along Birgunj–Pathlaiya, Bhairahawa–Lumbini, and Sunsari–Morang corridors. Explain how greenbelt buffers protect community health.',
      introduction:
        'Lacking physical buffer zones, industrial particulate dust, fumes, and heavy truck vibrations spill straight into school playgrounds and homes.',
      sections: [
        [
          '1. Health Conflict in Mixed Industrial Towns',
          '**Unbuffered Emissions**: Residents suffer chronic bronchitis, eye irritation, and crop dust deposition right across factory boundary walls.',
        ],
        [
          '2. Binding Bio-Buffer Standards',
          'Mandate **30% Perimeter Multi-Tier Greenbelts** planted with dust-trapping native species (*Ashok, Neem, Bamboo, Bougainvillea*) around every industrial park and crusher zone.',
          'Enforce continuous **Real-Time Stack Particulate Sensors** linked publicly alongside no-new-housing zoning inside 500-meter heavy-industry safety radii.',
        ],
      ],
      conclusion:
        'Dense perimeter tree-buffers paired with 500-meter residential zoning shields factory towns from chronic industrial toxicity.',
    },
    ne: {
      title: 'वीरगञ्ज, हेटौँडा र दुहबी औद्योगिक करिडोरमा हरित–बफर पेटी (Greenbelts) को अनिवार्यता',
      question:
        'औद्योगिक करिडोरहरू सिधै आवासीय बस्ती र विद्यालयसँग जोडिँदा धूलो, धुवाँ र ध्वनिले जनस्वास्थ्य बिगारिरहेको छ । अनिवार्य हरित बफर पेटीले समुदाय र उद्योगबीच कसरी सन्तुलन कायम गर्छ ?',
      introduction:
        'उद्योग र मानव बस्तीबीच वैज्ञानिक दूरी र हरित आवरण नहुँदा औद्योगिक विकासप्रति स्थानीय समुदायको विरोध र रोग दुवै बढेको छ ।',
      sections: [
        [
          '१. मिश्रित औद्योगिक बस्तीको समस्या',
          '**सिधा प्रदूषण सम्पर्क**: सिमेन्ट, स्टिल र रसायन कारखानाको पर्खालसँगै घर हुँदा दम, आँखाको संक्रमण र बालीमा धूलो जम्ने समस्या तीव्र छ ।',
        ],
        [
          '२. बाध्यकारी हरित–बफर मापदण्ड',
          'हरेक औद्योगिक क्षेत्र र कारखानाको वरिपरि धूलो सोस्ने अशोक, निम र बाँस जस्ता रुखको **३०% बहु–स्तरीय हरित पेटी** अनिवार्य गर्नुपर्छ ।',
          'चिमनीमा **रियल–टाइम प्रदूषण सेन्सर** जडान र भारी उद्योगको ५०० मिटर परिधिमा नयाँ आवासीय घर रोक्ने जोनिङ लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'घन हरित वृक्ष–बफर र ५०० मिटर आवासीय क्षेत्रीकरणले औद्योगिक उत्पादकत्व र स्थानीय स्वास्थ्य अधिकारबीच सुरक्षित पर्खाल बनाउँछ ।',
    },
    rubric: [
      ['Highlights direct boundary-wall health conflicts in industrial corridors', 'औद्योगिक र आवासीय क्षेत्र टाँसिँदा हुने श्वासप्रश्वास क्षति औँल्याएको'],
      ['Proposes 30% dust-trapping greenbelts, stack sensors, and 500m housing buffers', '३०% हरित पेटी, चिमनी सेन्सर र ५०० मिटर बफर जोनिङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3393',
    subject: 'Traditional Water Wisdom',
    marks: 5,
    sourceTitle: 'Traditional Pokhari, Rajkulo & Spring Recharge Conservation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Reviving Traditional *Pokhari*, *Rajkulo* & Contour Trenches for Groundwater Recharge',
      question:
        'Modern pipe schemes ignore Nepal’s centuries-old hydrological engineering of hilltop *Pokharis*, *Rajkulo* canals, and stone spouts (*Hitis*), causing springs and wells to run dry. How can *Palikas* merge traditional recharge with modern hydro-geology?',
      introduction:
        'Before plastic pipes, rural hill communities and Newar towns engineered hilltop ponds specifically to slow monsoon runoff and feed aquifers downslope.',
      sections: [
        [
          '1. Why Old Recharge Networks Collapsed',
          '**Filled Ponds & Sealed *Kulos***: Communities filled historic ponds to build ward offices or basketball courts while concrete slabs severed ancient *Rajkulo* recharge arteries feeding Patan’s *Hitis*.',
        ],
        [
          '2. Hydro-Geological Revival',
          'Map hill spring recharge zones scientifically to excavate **Contour Recharge Trenches & Traditional Hilltop *Pokharis*** above drying village springs.',
          'Legally protect and clear historic **Rajkulo Canals** (Tikabhairav–Patan, Budhanilkantha) and enforce "Zero-Fill" preservation on all mapped *Pokharis*.',
        ],
      ],
      conclusion:
        'Restoring hilltop *Pokharis* and historic *Rajkulo* channels turns monsoon cloudbursts back into perennial dry-season tap water.',
    },
    ne: {
      title: 'परम्परागत पोखरी, राजकुलो र रिचार्ज खाडल पुनर्जीवन: सुक्दै गएका मुहान र ढुङ्गेधारा बचाउने उपाय',
      question:
        'आधुनिक पाइप योजनाले शताब्दीयौँ पुराना पहाडी आहाल–पोखरी र राजकुलो उपेक्षा गर्दा गाउँका मूल र सहरका ढुङ्गेधारा सुक्दै गएका छन् । परम्परागत जल–प्रविधिलाई आधुनिक भू–जलविज्ञानसँग कसरी जोड्ने ?',
      introduction:
        'नेपालका पुर्खाहरूले वर्षाको पानी जमिनमा पठाउन डाँडाका आहाल र बस्तीसम्म राजकुलो बनाएका थिए, जुन मासिँदा पानी सङ्कट गहिरिएको छ ।',
      sections: [
        [
          '१. परम्परागत प्रणाली मासिनुका कारण',
          '**पोखरी पुरेर भवन निर्माण**: पहाडमा आहाल पुरेर खेलमैदान वा वडा भवन बनाउने र सहरमा राजकुलो माथि ढलान गर्नाले भूमिगत रिचार्ज टुट्यो ।',
        ],
        [
          '२. आधुनिक भू–जल पुनर्भरण समन्वय',
          'सुक्दै गएका मूलको माथिल्लो रिचार्ज क्षेत्र पहिचान गरी **परम्परागत आहाल–पोखरी र समोच्च रिचार्ज खाडल (Contour Trenches)** खन्नुपर्छ ।',
          'ललितपुर र उपत्यकाका ऐतिहासिक **राजकुलो (टीकाभैरव–पाटन आदि)** खुला गरी सबै पोखरीमा ‘पुर्न नपाइने’ कानुनी सुरक्षा लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डाँडाका पोखरी र राजकुलोको पुनर्जीवनले बर्खाको भेललाई हिउँदको निरन्तर खानेपानी मुहानमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Links pond-filling and severed Rajkulo canals to dry Hitis and hill springs', 'पोखरी पुरिनु र राजकुलो टुट्नुलाई मुहान र ढुङ्गेधारा सुक्नुसँग जोडेको'],
      ['Proposes contour recharge trenches, restored hilltop ponds, and zero-fill bylaws', 'समोच्च खाडल, आहाल पुनर्जीवन र पोखरी संरक्षण नियम सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3394',
    subject: 'Climate-Resilient Horticulture',
    marks: 5,
    sourceTitle: 'Climate Adaptation in Mountain Apple & Citrus Belts',
    sourcePath: NS_PDF,
    en: {
      title: 'Anti-Hail Netting & Micro-Climate Shelters for Apple & Citrus Orchards',
      question:
        'Erratic spring hailstorms shred blossoming orchards across Mustang, Jumla, Syangja, and Sindhuli within ten minutes, wiping out entire annual incomes. Assess anti-hail netting and farm-level resilience tools.',
      introduction:
        'As convective spring storms intensify in the mid-hills and trans-Himalaya, reactive government disaster compensation rarely covers true orchard losses.',
      sections: [
        [
          '1. Climate Vulnerability of Blossom Windows',
          '**Ten-Minute Annihilation**: High-density apple and *Junar* (sweet orange) orchards are capital-intensive multi-year assets devastated instantly by spring hailstones.',
        ],
        [
          '2. Physical & Agronomic Shields',
          'Co-subsidize durable **UV-Stabilized Anti-Hail Netting Canopy Frames** across commercial high-density apple and citrus pockets.',
          'Combine netting with **Windbreak Shelterbelts, Drip Fertigation & Parametric Hail Index Insurance** so growers survive extreme storm seasons intact.',
        ],
      ],
      conclusion:
        'Co-financed anti-hail canopies protect high-value perennial orchards physically rather than leaving farmers begging for tiny post-storm relief checks.',
    },
    ne: {
      title: 'स्याउ र सुन्तला बगैँचा जोगाउन असिना–प्रतिरोधी जाली (Anti-Hail Net) र सूक्ष्म–जलवायु सुरक्षा',
      question:
        'वसन्त ऋतुको बेमौसमी असिनाले मुस्ताङ, जुम्ला, स्याङ्जा र सिन्धुलीका स्याउ तथा सुन्तला–जुनार बगैँचा दश मिनेटमै सखाप पार्ने गरेको छ । किसानको वार्षिक आय जोगाउने भौतिक र नीतिगत उपाय लेख्नुहोस् ।',
      introduction:
        'जलवायु परिवर्तनले वसन्तमा तीव्र असिना र हुरी बढाउँदा बहुवर्षीय फलफूल बगैँचामा क्षतिपूर्तिले मात्र किसानको घाटा पूर्ति हुन नसक्ने अवस्था छ ।',
      sections: [
        [
          '१. फूल फुल्ने बेलाको असिना जोखिम',
          '**अचानक विनाश**: उच्च सघन स्याउ र जुनार खेतीमा ठूलो पुँजी लाग्ने हुँदा एकै झोँका असिनाले किसानको वर्षभरिको श्रम नष्ट गरिदिन्छ ।',
        ],
        [
          '२. भौतिक र बीमा सुरक्षा उपाय',
          'व्यावसायिक स्याउ र सुन्तला पकेट क्षेत्रमा टिकाउ **यूभी–स्थिर असिना जाली (Anti-Hail Netting)** जडानमा ससर्त अनुदान दिनुपर्छ ।',
          'यससँगै हावा रोक्ने बिरुवा बार, थोपा सिँचाइ र असिना–सूचकाङ्क बाली बीमा जोड्दा उत्पादन सुरक्षित रहन्छ ।',
        ],
      ],
      conclusion:
        'असिना–जाली प्रविधिमा लगानी गर्नु हरेक वर्ष राहत बाँड्नुभन्दा धेरै सस्तो, भरपर्दो र उत्पादनमुखी जलवायु अनुकूलन हो ।',
    },
    rubric: [
      ['Highlights 10-minute spring hail wipeouts in high-capital perennial orchards', '१० मिनेटको असिनाले बहुवर्षीय बगैँचाको पुँजी नष्ट गर्ने जोखिम देखाएको'],
      ['Proposes UV anti-hail netting subsidies, windbreaks, and parametric hail cover', 'असिना जाली अनुदान, हावा बार र असिना बीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3395',
    subject: 'Heatwave Adaptation',
    marks: 10,
    sourceTitle: 'National Heatwave (*Loo*) Action Plan — Tarai Municipalities',
    sourcePath: GEO_PDF,
    en: {
      title: 'Tarai Heatwave (*Loo*) & Dust-Storm Protocols: Cooling Shelters, School Shifts & Worker Rights',
      question:
        'Prolonged 44°C+ pre-monsoon heatwaves across Lumbini, Madhesh, and Sudurpashchim Tarai increasingly shutter schools and threaten outdoor construction and farm workers. Design a municipal Heat Action Plan (HAP).',
      introduction:
        'Extreme heat acts as a silent mass killer across low-income tin-roofed Tarai settlements lacking reliable electricity or air-conditioned spaces.',
      sections: [
        [
          '1. Who Bears the Heat Burden',
          '**Tin Roofs & Noon Labor**: Brick-kiln workers, e-rickshaw drivers, paddy transplanters, and children inside uninsulated zinc-roofed schools face severe dehydration, heatstroke, and kidney injury.',
        ],
        [
          '2. Four-Pillar Municipal Heat Action Plan',
          '**Early-Warning Color Alerts**: Link DHM 5-day heat forecasts to automated **Yellow/Orange/Red Municipal SMS & Loudspeaker Warnings**.',
          '**Shift Schedules & Labor Law**: Mandate **6 AM–11 AM Morning School Shifts** and ban compulsory exposed outdoor labor between 12 PM–3:30 PM on Red-Alert days without paid shaded rest breaks.',
          '**Public Cooling Infrastructure**: Paint white reflective cool-roof coatings on tin classrooms/clinics, open **Air-Cooled Shaded Community Cooling Centers, ORS Water Kiosks (*Piau*) & Mist Sprays** at bus parks.',
        ],
      ],
      conclusion:
        'Shifted morning labor/school hours, cool-roof retrofits, and free hydrated cooling stations save Tarai lives during intensifying heatwaves.',
    },
    ne: {
      title: 'तराईको लु (Heatwave) र तातो हावा कार्ययोजना: शीतल आश्रय, बिहानी विद्यालय र श्रमिक सुरक्षा',
      question:
        'मधेस, लुम्बिनी र सुदूरपश्चिम तराईमा ४४ डिग्री नाघ्ने लामो लु चल्दा विद्यालय बन्द गर्नुपर्ने र बाहिरी श्रमिकको ज्यान जोखिममा पर्ने गरेको छ । नगरस्तरीय तातो लहर कार्ययोजना (Heat Action Plan) तयार पार्नुहोस् ।',
      introduction:
        'जस्तापाताको छानो र नियमित बिजुली नभएका विपन्न बस्ती तथा खुला मजदुरका लागि चरम गर्मी एक अदृश्य प्राणघातक विपद् बन्दै गएको छ ।',
      sections: [
        [
          '१. अत्यधिक जोखिममा रहेका समूह',
          '**जस्ताको छानो र मध्याह्न श्रम**: इँटाभट्टा मजदुर, रिक्साचालक, खेतमा काम गर्ने किसान र जस्ताले छाएका विद्यालयका बालबालिकामा डिहाइड्रेसन र लु लाग्ने खतरा उच्च छ ।',
        ],
        [
          '२. चार–खम्बे नगर तातो लहर कार्ययोजना',
          '**रङ्ग–आधारित पूर्वसूचना**: मौसम विभागको ५ दिने तापक्रम पूर्वानुमानअनुसार रातो/सुन्तला चेतावनी एसएमएस र माइकिङ जारी गर्नुपर्छ ।',
          '**समय परिवर्तन र श्रम नियम**: रातो चेतावनीमा बिहान ६–११ बजे मात्र विद्यालय चलाउने र दिउँसो १२–३:३० बीच छायाबिना बाहिरी श्रम रोक्ने नियम लागू गर्नुपर्छ ।',
          '**शीतल आश्रय र कुल–रुफ**: विद्यालयको जस्ता छतमा ताप परावर्तक सेतो रङ पोत्ने र बसपार्क तथा बजारमा **निःशुल्क चिसो पानी, जीवनजल (Piau) र वातानुकूलित सामुदायिक शीतल कक्ष** खोल्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बिहानी कार्यतालिका, कुल–रुफ र निःशुल्क पानी–शीतल आश्रय केन्द्रले तराईको बढ्दो तातो लहरबाट नागरिक र श्रमशक्ति जोगाउँछ ।',
    },
    rubric: [
      ['Identifies zinc-roof classrooms and noon outdoor laborers as acute victims', 'जस्ता छतका विद्यालय र मध्याह्नका खुला मजदुर जोखिममा रहेको देखाएको'],
      ['Details 4-pillar HAP: alerts, noon labor pause, cool roofs, and ORS stations', 'सूचना, दिउँसो श्रम विराम, कुल–रुफ र पानी–आश्रय केन्द्र समेटेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3396',
    subject: 'Environmental Governance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 — EIA/IEE Reform',
    sourcePath: GG_PDF,
    en: {
      title: 'Fixing Nepal’s Broken EIA/IEE System: Ending "Copy-Paste" Environmental Reports',
      question:
        'Nepal’s Environmental Impact Assessment (EIA/IEE) reports are notoriously ridiculed for "copy-pasting" flora/fauna from unrelated districts and clearing projects without genuine community scrutiny. How can EIA integrity be restored?',
      introduction:
        'When developers directly hire and pressure EIA consultants, environmental clearance shrinks into a corrupt rubber-stamp checklist.',
      sections: [
        [
          '1. Conflicts of Interest in Current EIAs',
          '**Client-Paid Consultants & Zero Post-Audit**: Consultants paid straight by road or crusher owners suppress landslide/water risks, while once approved, nobody audits EMP compliance during construction.',
        ],
        [
          '2. Independent Roster & Post-Approval Audits',
          'Route EIA/IEE consultant selection and payment through an **Escrow Pool Managed by the Environment Ministry/Province** so consultants answer to regulators, not proponents.',
          'Publish full raw geospatial EIA layers publicly online for 30 days, mandate genuine **Free, Prior & Informed Consent (FPIC)** hearings in local languages, and tie annual project financing to **Third-Party EMP Compliance Audits**.',
        ],
      ],
      conclusion:
        'Breaking the developer–consultant paycheck link and enforcing post-approval EMP audits restores credibility to environmental clearances.',
    },
    ne: {
      title: 'नेपालको ईआईए/आईईई (EIA/IEE) प्रणाली सुधार: ‘कपी–पेस्ट’ प्रतिवेदन र स्वार्थको द्वन्द्व अन्त्य',
      question:
        'नेपालमा वातावरणीय प्रभाव मूल्याङ्कन (EIA) प्रतिवेदन अर्को जिल्लाको वनस्पति सारेर ‘कपी–पेस्ट’ गरिने र स्वीकृतिपछि अनुगमन नहुने आलोचना व्याप्त छ । ईआईए प्रणालीको विश्वसनीयता कसरी फर्काउने ?',
      introduction:
        'आयोजना मालिकले नै सिधै परामर्शदाता छानेर तलब दिने व्यवस्था रहुन्जेल निष्पक्ष वातावरणीय मूल्याङ्कन सम्भव हुँदैन ।',
      sections: [
        [
          '१. वर्तमान ईआईए विकृति',
          '**स्वार्थको द्वन्द्व र अनुगमन शून्यता**: प्रवर्द्धकबाट पैसा लिने परामर्शदाताले पहिरो र पानीको जोखिम लुकाउँछन् भने स्वीकृतिपछि व्यवस्थापन योजना (EMP) पालना भए–नभएको जाँच गरिँदैन ।',
        ],
        [
          '२. स्वतन्त्र रोस्टर र स्वीकृतिपछिको अडिट',
          'परामर्शदाताको छनोट र भुक्तानी प्रवर्द्धकबाट नगरी **वातावरण मन्त्रालयको एस्क्रो पूल** बाट स्वतन्त्र रोस्टरमार्फत गरिनुपर्छ ।',
          'ईआईए मस्यौदा र नक्सा ३० दिन अनलाइन सार्वजनिक गरी स्थानीय भाषामा वास्तविक जनसुनुवाइ (FPIC) र निर्माण अवधिमा तेस्रो पक्षको **वार्षिक EMP अडिट** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'एस्क्रो कोषमार्फत स्वतन्त्र परामर्शदाता नियुक्ति र निर्माण चरणको नियमित अडिटले वातावरणीय प्रतिवेदनलाई वास्तविक सुरक्षा कवच बनाउँछ ।',
    },
    rubric: [
      ['Identifies developer-paid consultant conflict of interest and post-EIA neglect', 'प्रवर्द्धकले तलब दिने स्वार्थ द्वन्द्व र स्वीकृतिपछिको अनुगमन अभाव देखाएको'],
      ['Proposes Ministry escrow consultant roster, online raw GIS, and EMP audits', 'मन्त्रालय एस्क्रो रोस्टर, अनलाइन मस्यौदा र वार्षिक EMP अडिट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3397',
    subject: 'Drinking Water Toxicology',
    marks: 5,
    sourceTitle: 'National Arsenic Mitigation & Tarai Groundwater Safety',
    sourcePath: GEO_PDF,
    en: {
      title: 'Addressing Groundwater Arsenic & Iron Contamination Across Tarai Handpumps',
      question:
        'Millions across Nawalparasi, Kapilvastu, Rautahat, and Kailali draw drinking water from shallow private tube-wells contaminated with naturally occurring toxic arsenic and excessive iron. Outline sustainable mitigation strategies.',
      introduction:
        'Long-term ingestion of invisible tasteless arsenic causes painful skin lesions, vascular failure, and cancers—often mistaken locally for superstition.',
      sections: [
        [
          '1. Limits of Household Filter Giveaways',
          '**Abandoned Household Filters**: Handing out fragile plastic Kanchan arsenic-biosand filters fails over time as filter sand clogs and households revert to toxic raw tube-well water.',
        ],
        [
          '2. Piped Safe-Aquifer Substitution',
          'Color-code all tested handpumps unmistakably (**Red >50 ppb / Yellow 10–50 ppb / Green Safe**) coupled with municipal community testing.',
          'Transition red-zone villages onto **Deep-Aquifer (150m+ Arsenic-Free) Overhead Piped *Khanepani* Schemes** or solar-powered river-bank filtration plants.',
        ],
      ],
      conclusion:
        'Replacing shallow arsenic-laden handpumps permanently with tested deep-aquifer piped water ends chronic Tarai poisoning.',
    },
    ne: {
      title: 'तराईका चापाकलमा आर्सेनिक र आइरन प्रदूषण: अल्पकालीन फिल्टरबाट सुरक्षित पाइप पानीतर्फ',
      question:
        'नवलपरासी, कपिलवस्तु, रौतहट र कैलालीका लाखौँ बासिन्दाले पिउने उथलो चापाकलको पानीमा विषाक्त आर्सेनिक र अत्यधिक आइरन पाइएको छ । दिगो र भरपर्दो समाधान उपाय लेख्नुहोस् ।',
      introduction:
        'गन्ध र स्वादहीन आर्सेनिक वर्षौँसम्म पिउँदा छालाको रोग, नसा बिग्रिने र क्यान्सरसमेत लाग्ने भएकाले यसको स्थायी उन्मूलन अनिवार्य छ ।',
      sections: [
        [
          '१. घरेलु फिल्टर मात्रको सीमा',
          '**मर्मत अभावमा परित्याग**: घरायसी फिल्टरको बालुवा र किला केही महिनामा जाम भएपछि परिवार पुनः विषालु चापाकलकै पानी पिउन फर्कन्छन् ।',
        ],
        [
          '२. सुरक्षित पाइप खानेपानी प्रतिस्थापन',
          'सबै चापाकल परीक्षण गरी स्पष्ट **रातो/पहेँलो/हरियो रङ सङ्केत** लगाउने र जनचेतना जगाउनुपर्छ ।',
          'उच्च जोखिम बस्तीमा १५० मिटरभन्दा मुनिको **आर्सेनिकमुक्त गहिरो जलभण्डार (Deep Aquifer) बाट ओभरहेड ट्याङ्की पाइप खानेपानी** विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'चापाकलको रङ वर्गीकरण र गहिरो जलभण्डारमा आधारित सामूहिक पाइप खानेपानीले मात्र तराईलाई आर्सेनिकको दीर्घकालीन विषबाट मुक्त गर्छ ।',
    },
    rubric: [
      ['Critiques abandoned household sand filters failing against chronic arsenicosis', 'घरायसी फिल्टर जाम भई पुनः चापाकल फर्किने कमजोरी देखाएको'],
      ['Proposes color-coded pump testing and 150m+ deep-aquifer piped schemes', 'रङ सङ्केत र १५० मिटर गहिरो जलभण्डार पाइप खानेपानी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3398',
    subject: 'Aquatic Biodiversity',
    marks: 5,
    sourceTitle: 'Koshi Tappu & Karnali River Dolphin Conservation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Saving Gangetic River Dolphins, Gharials & Migratory Birds in Koshi & Karnali Basins',
      question:
        'Barely dozens of critically endangered Gangetic River Dolphins and wild Gharials survive in Nepal’s Karnali, Narayani, and Koshi rivers amid dams, gillnets, and toxic runoff. Suggest river-basin protection rules.',
      introduction:
        'Freshwater river giants act as bellwethers for the biological health of Nepal’s major river ecosystems.',
      sections: [
        [
          '1. Riverine Survival Pressures',
          '**Dry-Season De-Watering & Nylon Gillnets**: Irrigation barrages sever migratory river channels while illegal monofilament fishing nets and electro-fishing wipe out fish prey and drown dolphins.',
        ],
        [
          '2. River Sanctuary Governance',
          'Enforce strict **No-Gillnet & Zero-Electrofishing Bans** enforced by paid local *Mallah/Sonaha* river-guardian cooperatives linked to dolphin eco-tourism.',
          'Mandate **Functional Fish-Ladders & Minimum Dry-Season Environmental Flows** across all new irrigation and hydro barrages.',
        ],
      ],
      conclusion:
        'Co-managing river sanctuaries with traditional *Sonaha/Mallah* river communities alongside barrage e-flows keeps Nepal’s freshwater giants alive.',
    },
    ne: {
      title: 'कोसी र कर्णाली नदी प्रणालीमा डल्फिन, घडियाल गोही र फिरन्ते चराहरूको संरक्षण',
      question:
        'नेपालका कर्णाली, नारायणी र कोसी नदीमा अति लोपोन्मुख गङ्गेय डल्फिन र घडियाल गोही बाँध, नाइलन जाल र विषाक्त रसायनका कारण सङ्कटमा छन् । नदी–आधार संरक्षण उपाय लेख्नुहोस् ।',
      introduction:
        'स्वच्छ जलका सूचक मानिने डल्फिन र घडियाल जोगाउनु भनेको समग्र नदी पारिस्थितिक प्रणाली र माछा जैविक विविधता सुरक्षित राख्नु हो ।',
      sections: [
        [
          '१. नदी जीवजन्तुमाथिका खतरा',
          '**सुक्खायाममा पानी सुक्नु र करेन्ट/जाल**: सिँचाइ ब्यारेजले नदी थुन्दा प्रवाह टुट्ने तथा अवैध करेन्ट र सूक्ष्म नाइलन जालमा परेर डल्फिन र गोही मर्ने गरेका छन् ।',
        ],
        [
          '२. नदी अभयारण्य सुशासन',
          'स्थानीय सोनाहा र माझी समुदायलाई **नदी–रक्षक सहकारी र डल्फिन पर्या–पर्यटन** सँग जोडेर करेन्ट र तियारी जाल पूर्ण निषेध गर्नुपर्छ ।',
          'सबै बाँधमा प्रभावकारी **माछा भर्याङ (Fish Ladder) र हिउँदको न्यूनतम वातावरणीय प्रवाह** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'परम्परागत नदी समुदायको साझेदारीमा अवैध जाल नियन्त्रण र बाँधमा निरन्तर जलप्रवाह सुनिश्चित गर्दा नेपालका नदी जीवजन्तु जोगिन्छन् ।',
    },
    rubric: [
      ['Notes dry-season barrage severing and illegal gillnet/electro-fishing', 'बाँधले प्रवाह टुट्नु र अवैध जाल/करेन्टको खतरा औँल्याएको'],
      ['Engages Sonaha/Mallah river guardians with eco-tourism and fish-ladders', 'सोनाहा/माझी समुदाय, पर्या–पर्यटन र माछा भर्याङ सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3399',
    subject: 'High-Altitude Waste',
    marks: 5,
    sourceTitle: 'Mountaineering Expedition Waste & Khumbu Conservation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Cleaning High Camps Above 7,000m: Fixing Expedition Garbage-Deposit Loopholes',
      question:
        'Tons of discarded oxygen canisters, torn tents, and frozen human waste accumulate above Everest Camp II despite existing garbage-deposit rules. How can Nepal modernize high-altitude expedition waste accountability?',
      introduction:
        'Asking exhausted climbers to carry back 8 kg of arbitrary junk works down at Base Camp yet fails inside the 8,000-meter "Death Zone."',
      sections: [
        [
          '1. Flaws in Existing Deposit Rules',
          '**Base-Camp Substitution**: Operators easily recover their NPR deposits by weighing Base-Camp kitchen scraps instead of retrieving tagged cylinders abandoned at Camp IV South Col.',
        ],
        [
          '2. Serial-Tagged Gear & Bio-Waste Rules',
          'Enforce **RFID/Serial-Numbered Oxygen Cylinders & Expedition Tents** inspected upon entry and exit at Base Camp—with non-refundable clean-up fines per missing high-camp tag.',
          'Mandate **Biodegradable Poop-Bag Carrying** above Camp I paired with high-altitude heavy-lift **Cargo Drones** funded by climbing permit surcharges.',
        ],
      ],
      conclusion:
        'Serial-tracked gear accountability and heavy-lift drone haulage from high camps keep the Roof of the World clean.',
    },
    ne: {
      title: '७,००० मिटरमाथिको हिमाल सरसफाइ: आरोहण फोहोर धरौटीको छिद्र टाल्ने उपाय',
      question:
        'धरौटी नियम हुँदाहुँदै सगरमाथाको क्याम्प–२ माथि रित्तो अक्सिजन सिलिन्डर, च्यातिएका पाल र मानव मल थुप्रिँदै गएको छ । उच्च हिमाली आरोहण फोहोरमा जवाफदेहिता कसरी कडा पार्ने ?',
      introduction:
        'आधारशिविरकै भान्साको फोहोर जोखेर ८ किलो पुर्‍याई धरौटी फिर्ता लिने छिद्रले गर्दा मृत्यु–क्षेत्र (Death Zone) माथिको फोहोर तल झर्न सकेको छैन ।',
      sections: [
        [
          '१. विद्यमान धरौटी नियमका कमजोरी',
          '**तलको फोहोरले सट्टापूर्ति**: क्याम्प–४ मा छोडिएका सिलिन्डर नझारी आधारशिविरकै अन्य फोहोर जोखेर धरौटी फिर्ता लिने प्रवृत्ति छ ।',
        ],
        [
          '२. सिरियल ट्याग र ड्रोन समाधान',
          'माथिल्ला शिविरमा लगिने हरेक **अक्सिजन सिलिन्डर र पालमा बारकोड/आरएफआईडी ट्याग** लगाई नफर्किएको प्रत्येक ट्यागबापत कडा जरिवाना काट्नुपर्छ ।',
          'क्याम्प–१ माथि **जैव–विघटनशील मल झोला (Poop Bag)** अनिवार्य गरी आरोहण रोयल्टीको हिस्साबाट भारी बोक्ने **कार्गो ड्रोन** मार्फत फोहोर तल झार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ट्याग गरिएको उपकरण हिसाब र कार्गो ड्रोन परिचालनले विश्वको सर्वोच्च शिखरको पवित्रता र हिमनदीको स्वच्छता जोगाउँछ ।',
    },
    rubric: [
      ['Exposes Base-Camp kitchen-trash substitution loophole leaving Death Zone littered', 'आधारशिविरकै फोहोर जोखेर धरौटी लिने छिद्र उजागर गरेको'],
      ['Proposes RFID-tagged oxygen cylinders, poop bags, and heavy-lift cargo drones', 'आरएफआईडी ट्याग, बायो–झोला र कार्गो ड्रोन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3400',
    subject: 'Compound Cryosphere Floods',
    marks: 10,
    sourceTitle: 'Melamchi (2021) & Kagbeni (2023) Compound Debris-Flow Lessons',
    sourcePath: GEO_PDF,
    en: {
      title: 'Compound Mountain Debris Flows: Engineering Lessons from Melamchi (2021) & Kagbeni (2023)',
      question:
        'Both the catastrophic 2021 Melamchi flood and 2023 Kagbeni flood in Mustang were not mere heavy rains—they were multi-hazard compound cascades of snowmelt, landslide dams, and moraine bursts. Synthesize structural planning lessons.',
      introduction:
        'Designing bridges, water headworks, and riverbank settlements strictly for clear-water monsoon discharge fails catastrophically against boulder-charged hyper-concentrated debris flows.',
      sections: [
        [
          '1. Anatomy of Compound Cascades',
          '**Damming–Breach Synergy**: High-altitude moraine collapse briefly plugs narrow river gorges (*Bhemathang/Kagbeni*), then ruptures violently—magnifying peak discharge 10x with giant house-sized boulders that bury 10-meter-high concrete bridges.',
        ],
        [
          '2. Design & Land-Use Reforms',
          'Update hydrological bridge and hydropower design codes to model **Sediment-Bulked Debris Flow Heights**, raising bridge freeboards and shifting headworks underground where feasible.',
          'Enforce strict **Alluvial-Fan Setback Zoning**: bar rebuilding towns, hotels, and schools on active lower gorge debris fans regardless of concrete walls.',
          'Install **Upper-Catchment Acoustic/Video Gorge Monitors** above high-risk trans-Himalayan basins.',
        ],
      ],
      conclusion:
        'Accounting for sediment-bulked dam breaches in infrastructure codes and vacating active river debris fans prevents repeating Melamchi-scale destruction.',
    },
    ne: {
      title: 'मेलम्ची (२०७८) र कागबेनी (२०८०) विपद्बाट सिकाइ: बहु–प्रकोप हिमाली लेदो बाढीको इन्जिनियरिङ पाठ',
      question:
        'मेलम्ची र मुस्ताङको कागबेनी बाढी सामान्य वर्षा मात्र नभई हिमपहिरो, अस्थायी नदी थुनिनु र मोरेन फुट्नुको बहु–प्रकोप (Compound Cascade) थियो । पूर्वाधार डिजाइन र बस्ती योजनाका मुख्य पाठ संश्लेषण गर्नुहोस् ।',
      introduction:
        'सफा पानीको बहाव मात्र हिसाब गरेर बनाइने पुल, बाँध र किनार बस्तीहरू ठूला ढुङ्गा र लेदो बोकेको हिमाली बाढीअगाडि असफल साबित भएका छन् ।',
      sections: [
        [
          '१. बहु–प्रकोप बाढीको प्रकृति',
          '**थुनेर फुट्ने भयानक गति**: माथिल्लो क्षेत्रको पहिरो वा मोरेनले साँघुरो गल्छी थुनेर एक्कासि फुट्दा पानीको बहाव र ढुङ्गा–माटोको आयतन १०औँ गुणा बढेर पक्की पुलसमेत पुर्छ ।',
        ],
        [
          '२. इन्जिनियरिङ र भू–उपयोग पाठ',
          'पुल र जलविद्युत् मुहान डिजाइन मापदण्डमा **गेग्र्यान–मिश्रित लेदो बहाव (Sediment-Bulked Flow)** को उचाइ जोडी अग्लो स्पान र भूमिगत संरचना अपनाउनुपर्छ ।',
          'खोला दोभानका सक्रिय **एलुभियल फ्यान (Alluvial Fan)** मा पर्खाल लगाएर होइन, बस्ती र विद्यालय निर्माण नै निषेध गर्नुपर्छ ।',
          'माथिल्ला गल्छीमा वास्तविक–समय सेन्सर र क्यामेरा निगरानी राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लेदो बहावमा आधारित पुल–बाँध डिजाइन र नदी दोभानको बस्ती स्थानान्तरणले मेलम्ची र कागबेनी जस्ता विनाश दोहोरिनबाट जोगाउँछ ।',
    },
    rubric: [
      ['Explains landslide/moraine damming-breach synergy magnifying boulder surges', 'नदी थुनिएर फुट्ने बहु–प्रकोप लेदो प्रवाह स्पष्ट पारेको'],
      ['Calls for sediment-bulked bridge codes and banning alluvial-fan settlements', 'लेदो बहावअनुसार पुल मापदण्ड र दोभान बस्ती निषेध सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3401',
    subject: 'Climate Diplomacy',
    marks: 10,
    sourceTitle: 'UNFCCC Loss and Damage Fund & Himalayan Evidence',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing Nepal’s Loss & Damage Fund Access: Documenting Slow-Onset & Non-Economic Losses',
      question:
        'Nepal played a vocal role advocating for the global Loss and Damage Fund (COP27/28) on behalf of mountain nations. Yet accessing billions requires forensic attribution science and verifiable local damage ledgers. How should Nepal prepare?',
      introduction:
        'Moral speeches at COP summits do not unlock climate grants without rigorous domestic disaster loss accounting separating climate attribution from poor engineering.',
      sections: [
        [
          '1. Evidence & Readiness Gaps',
          '**Incomplete Loss Data**: Nepal’s *BIPAD Portal* captures immediate homes washed away yet misses slow-onset losses—dried hill springs, ruined apple zones, forced out-migration, and lost sacred heritage.',
        ],
        [
          '2. Readiness & Attribution Strategy',
          'Establish a **National Climate Loss & Attribution Registry** under MoFE/NDRRMA quantifying both **Economic Infrastructure Damage & Non-Economic Cultural/Ecosystem Losses** at *Palika* level.',
          'Co-publish peer-reviewed **Himalayan Event Attribution Studies** linking specific GLOFs, droughts, and cloudbursts to global greenhouse warming.',
          'Pre-design accredited **Direct-Access National Implementing Entities (NIEs)** channeling grants straight to impacted mountain communities.',
        ],
      ],
      conclusion:
        'Granular municipal damage ledgers, event attribution science, and accredited national finance channels convert COP advocacy into real Loss and Damage cash.',
    },
    ne: {
      title: 'हानि तथा नोक्सानी कोष (Loss & Damage Fund) मा नेपालको पहुँच: प्रमाण र अभिलेखीकरण तयारी',
      question:
        'नेपालले अन्तर्राष्ट्रिय जलवायु मञ्चमा ‘हानि तथा नोक्सानी कोष’ को वकालत गरे पनि कोषबाट रकम ल्याउन वैज्ञानिक प्रमाण, क्षति अभिलेख र मान्यताप्राप्त संस्थागत तयारी आवश्यक छ । नेपालले के तयारी गर्नुपर्छ ?',
      introduction:
        'सम्मेलनमा नैतिक भाषण मात्र गरेर अन्तर्राष्ट्रिय कोष खुल्दैन; कमजोर सडक निर्माण र जलवायुजन्य क्षतिबीच वैज्ञानिक प्रमाण छुट्याउने तथ्याङ्क अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. तथ्याङ्क र तयारीको अभाव',
          '**अधुरो क्षति लेखाजोखा**: नेपालको विपद् पोर्टलले तत्काल बगेका घर मात्र टिप्छ, तर सुकेका पानी मुहान, नष्ट भएका स्याउ क्षेत्र, बसाइँसराइ र सांस्कृतिक क्षति (Non-Economic Loss) समेट्दैन ।',
        ],
        [
          '२. वैज्ञानिक प्रमाण र कोष पहुँच रणनीति',
          'प्रत्येक पालिकाबाट आर्थिक र गैर–आर्थिक क्षति संकलन गर्ने **राष्ट्रिय जलवायु हानि अभिलेख प्रणाली** स्थापना गर्नुपर्छ ।',
          'विश्वविद्यालय र मौसम विभागमार्फत हिमाली बाढी र खडेरीलाई विश्वव्यापी तापमान वृद्धिसँग जोड्ने **वैज्ञानिक एट्रिब्युसन अध्ययन** प्रकाशन गर्नुपर्छ ।',
          'पीडित समुदायसम्म सिधै अनुदान पुर्‍याउन मान्यताप्राप्त **राष्ट्रिय कार्यान्वयन निकाय (NIE)** तयार पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'पालिकास्तरीय क्षति अभिलेख, वैज्ञानिक जलवायु प्रमाण र सक्षम राष्ट्रिय वित्त संयन्त्रले नेपालको जलवायु कूटनीतिलाई वास्तविक वित्तीय न्यायमा बदल्छ ।',
    },
    rubric: [
      ['Notes BIPAD misses slow-onset springs drying and non-economic cultural loss', 'सुकेका मुहान र गैर–आर्थिक क्षतिको अभिलेख अभाव औँल्याएको'],
      ['Proposes national loss registry, climate attribution studies, and accredited NIEs', 'हानि अभिलेख, वैज्ञानिक एट्रिब्युसन र राष्ट्रिय कार्यान्वयन निकाय सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3402',
    subject: 'Anti-Extraction Tech',
    marks: 5,
    sourceTitle: 'Local Government Resource Royalty & Illegal Riverbed Mining Control',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Ending Illegal Riverbed Sand & Boulder Mining via Drone Audits & Digital Weigh Slips',
      question:
        'Midnight sand and boulder excavation continues along Chure and Tarai rivers despite municipal tender limits, often backed by collusion and violence against whistleblowers. How can technology deter illegal extraction?',
      introduction:
        'Paper tender chits issued at riverside checkposts invite rampant under-reporting of truckloads—robbing *Palikas* of revenue while destroying bridges.',
      sections: [
        [
          '1. Collusion & Volume Fraud',
          '**Midnight Over-Excavation**: Licensed contractors extract triple permitted IEE depth during monsoon nights while issuing duplicate paper slips.',
        ],
        [
          '2. Tech-Enabled Enforcement',
          'Run **Quarterly Drone LiDAR Volumetric Surveys** comparing actual river-pit excavation depth against licensed IEE cubic-meter ceilings—automatically voiding contractor bonds on excess.',
          'Mandate **QR-E-Waybills & Automated Bridge-Radius Weighbridges** blocking tipper registration within 500 meters upstream/downstream of piers.',
        ],
      ],
      conclusion:
        'Drone volumetric pit audits and tamper-proof QR weigh-slips replace risky nighttime roadside chases with objective enforcement.',
    },
    ne: {
      title: 'अवैध नदीजन्य गिट्टी–बालुवा उत्खनन नियन्त्रण: ड्रोन लिडार सर्भे र डिजिटल रसिद',
      question:
        'इजाजत सीमा नाघेर राति नदी दोहन हुने र कागजी रसिदमा परिमाण छलिने समस्याले पुल भासिने र पालिका राजस्व गुम्ने गरेको छ । प्रविधिको प्रयोगबाट कसरी नियन्त्रण गर्ने ?',
      introduction:
        'खोला किनारको कागजी रसिद र रातको आँखा छली रोक्न मानवीय गस्तीभन्दा वस्तुगत उपग्रह तथा ड्रोन मापन प्रणाली प्रभावकारी हुन्छ ।',
      sections: [
        [
          '१. मिलेमतो र परिमाण ठगी',
          '**रात्रिकालीन अति–उत्खनन**: इजाजतप्राप्त ठेकेदारले नै रातारात तीन गुणा गहिरो खाल्डो खन्ने र नक्कली कागजी चिट काट्ने विकृति छ ।',
        ],
        [
          '२. प्रविधि–आधारित कडा नियमन',
          'प्रत्येक त्रैमासिकमा **ड्रोन LiDAR भोल्युमेट्रिक सर्भे** गरी IEE मापदण्डभन्दा बढी खनिएको पाइएमा ठेकेदारको धरौटी स्वतः जफत गर्नुपर्छ ।',
          'पुलको ५०० मिटरवरिपरि टिप्पर प्रवेश जीपीएस–निषेध र क्रसरमा **क्यूआर डिजिटल ई–वेबिल** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ड्रोन खाल्डो मापन र डिजिटल ई–वेबिलले रातिको झडप र मिलेमतो अन्त्य गर्दै पुल र पालिका राजस्व दुवै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Links duplicate paper slips and night over-excavation to bridge pier scouring', 'कागजी रसिद छली र रातको अति–उत्खननले पुल भासिने समस्या देखाएको'],
      ['Proposes quarterly Drone LiDAR volume audits and QR e-waybills', 'त्रैमासिक ड्रोन LiDAR मापन र क्यूआर ई–वेबिल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3403',
    subject: 'Floodplain Zoning',
    marks: 5,
    sourceTitle: 'Supreme Court River Setback Rulings & Floodplain Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing Floodplain Setbacks & "Room for the River" After Urban Monsoon Inundations',
      question:
        'Recent floods in Kathmandu Valley (Hanumante, Nakhu, Bagmati) and eastern Tarai repeatedly inundate multi-million rupee homes built inside historic river floodplains. How should municipalities enforce "Room for the River"?',
      introduction:
        'Pinching natural river meanders inside narrow concrete walls forces floodwaters violently over embankments during extreme cloudbursts.',
      sections: [
        [
          '1. Causes of Floodplain Trespass',
          '**Cadastral Loopholes & Concrete Pinching**: Decades-old private land deeds registered over dry seasonal riverbeds prompt owners to raise plinths right beside flowing channels.',
        ],
        [
          '2. "Room for the River" Recovery',
          'Map and enforce strict **100-Year Floodplain Red Zones** forbidding new residential permits while offering fair **Transferable Development Rights (TDR) or Land Swaps** to remove pinch-point buildings.',
          'Convert reclaimed floodplains into terraced **Sponge River Parks** that safely absorb seasonal monsoon surges.',
        ],
      ],
      conclusion:
        'Using TDR land swaps to widen pinched rivers into terraced sponge parks protects cities far better than endless higher floodwalls.',
    },
    ne: {
      title: 'नदी किनार बाढी क्षेत्र (Floodplain) मापदण्ड र ‘नदीलाई बाटो छोड्ने’ सहरी योजना',
      question:
        'काठमाडौँको हनुमन्ते, नख्खु र पूर्वी तराईका नदीकिनार अतिक्रमण गरी बनेका करोडौँका घर बर्सेनि डुबानमा पर्छन् । पक्की पर्खाल थप्नुको सट्टा ‘नदीलाई आफ्नै बाटो छोड्ने’ नीति कसरी लागू गर्ने ?',
      introduction:
        'नदीको प्राकृतिक बगर साँघुरो पारेर अग्ला कङ्क्रिट पर्खाल लगाउँदा तीव्र वर्षामा पानी उछालिएर बस्ती डुबाउने जोखिम झन् बढ्छ ।',
      sections: [
        [
          '१. बगर अतिक्रमणको जड',
          '**पुरानो नापी र पर्खाल**: नदीको पुरानो बगरमा बनेका लालपुर्जामाथि बस्ती बस्दा र खोला साँघुरो पारिँदा डुबान अपरिहार्य बनेको छ ।',
        ],
        [
          '२. ‘रुम फर द रिभर’ पुनर्स्थापना उपाय',
          '**१०० वर्षे बाढी क्षेत्र नक्साङ्कन** गरी जोखिम बिन्दुका वैध घरधनीलाई न्यायोचित **विकास अधिकार स्थानान्तरण (TDR) वा जग्गा सट्टापट्टा** दिएर बगर खाली गराउनुपर्छ ।',
          'खाली भएको किनारमा बर्खामा पानी सोस्ने र हिउँदमा टहल्न मिल्ने **हरित स्पन्ज रिभर पार्क** निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'TDR र जग्गा सट्टापट्टाबाट नदीको बाटो खुला गरी हरित स्पन्ज पार्क बनाउँदा सहर बाढीको चपेटाबाट स्थायी रूपमा सुरक्षित हुन्छ ।',
    },
    rubric: [
      ['Critiques concrete channel pinching worsening extreme flood surges', 'नदी साँघुरो पार्ने पर्खालले डुबान झन् बढाउने यथार्थ देखाएको'],
      ['Proposes 100-year flood red zones, TDR swaps, and terraced sponge river parks', '१०० वर्षे नक्सा, TDR सट्टापट्टा र स्पन्ज रिभर पार्क सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3404',
    subject: 'Species Recovery',
    marks: 5,
    sourceTitle: 'Vulture Conservation Action Plan & Community *Jatayu* Restaurants',
    sourcePath: NS_PDF,
    en: {
      title: 'Nepal’s Global Success with Community *Jatayu* Restaurants & Veterinary Drug Enforcement',
      question:
        'After veterinary *Diclofenac* wiped out 90% of South Asian vultures, Nepal pioneered diclofenac-free districts and community *Jatayu* Restaurants. How can Nepal sustain vulture recovery against emerging NSAID replacements?',
      introduction:
        'Vultures clean rural landscapes of rotting cattle carcasses free of charge—preventing anthrax and rabies outbreaks among stray dogs.',
      sections: [
        [
          '1. Emerging Threats Beyond Diclofenac',
          '**Ketoprofen, Aceclofenac & Nimesulide Leakage**: While diclofenac fell under strict bans, chemists still sell untested toxic NSAID painkillers to cattle farmers while electric pylons electrocute soaring raptors.',
        ],
        [
          '2. Sustaining Recovery',
          'Ban **Vulture-Toxic Veterinary NSAIDs** proactively (promoting only proven vulture-safe *Meloxicam* & *Tolfenamic Acid*) via DDA import bans.',
          'Sustain **Community *Jatayu* Vulture Restaurants** (Nawalparasi/Dang/Kailali) through municipal eco-tourism grants and insulate high-tension pylons across flyways.',
        ],
      ],
      conclusion:
        'Proactive veterinary NSAID bans and eco-tourism backing for community *Jatayu* hubs cement Nepal’s world-leading vulture recovery.',
    },
    ne: {
      title: 'सामुदायिक जटायु रेस्टुरेन्ट र पशु औषधि नियमन: नेपालको गिद्ध संरक्षण सफलताको निरन्तरता',
      question:
        'डाइक्लोफेनाक प्रतिबन्ध र सामुदायिक जटायु रेस्टुरेन्टबाट नेपालले गिद्ध संरक्षणमा विश्वव्यापी प्रशंसा कमाए पनि अन्य हानिकारक पशु औषधि र विद्युतीय तार नयाँ चुनौती बनेका छन् । दिगो संरक्षण उपाय लेख्नुहोस् ।',
      introduction:
        'प्रकृतिका कुचिकार मानिने गिद्धले मरेका पशु सफा गरी रेबिज र एन्थ्राक्स जस्ता महामारी फैलिन नदिन अमूल्य पारिस्थितिक सेवा दिन्छन् ।',
      sections: [
        [
          '१. नयाँ उदीयमान जोखिम',
          '**अन्य विषाक्त पशु पीडानाशक र तार**: डाइक्लोफेनाक रोकिए पनि किटोप्रोफेन, निमेसुलाइड जस्ता वैकल्पिक औषधि र नाङ्गा हाइटेन्सन तारले गिद्ध मारिरहेका छन् ।',
        ],
        [
          '२. दीर्घकालीन संरक्षण उपाय',
          'औषधि व्यवस्था विभागबाट गिद्धका लागि घातक सबै पशु NSAIDs मा प्रतिबन्ध लगाई सुरक्षित **मेलोक्सिक्याम र टोलफेनामिक एसिड** मात्र उपलब्ध गराउनुपर्छ ।',
          'नवलपरासी, दाङ र कैलालीका **सामुदायिक जटायु रेस्टुरेन्ट** लाई पर्या–पर्यटन अनुदान र उडान मार्गका विद्युतीय खम्बामा इन्सुलेसन जडान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'घातक पशु औषधिमा अग्रिम प्रतिबन्ध र सामुदायिक जटायु केन्द्रको प्रवर्द्धनले गिद्ध पुनर्स्थापनामा नेपालको नेतृत्व कायम राख्छ ।',
    },
    rubric: [
      ['Identifies replacement toxic NSAIDs (ketoprofen/nimesulide) and electrocution', 'वैकल्पिक विषाक्त पशु औषधि र हाइटेन्सन तारको जोखिम देखाएको'],
      ['Recommends Meloxicam-only veterinary lists and Jatayu eco-tourism backing', 'मेलोक्सिक्याम जस्ता सुरक्षित औषधि र जटायु रेस्टुरेन्ट सहयोग सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3405',
    subject: 'Agro-Chemical Runoff',
    marks: 5,
    sourceTitle: 'Pesticide Management Act 2076 & Commercial Vegetable Runoff',
    sourcePath: GG_PDF,
    en: {
      title: 'Curbing Toxic Pesticide & Nitrate Runoff in Kavre, Panchkhal & Chitwan Vegetable Belts',
      question:
        'Intensive commercial vegetable pockets like Panchkhal, Dhading, and Chitwan suffer extreme pesticide spraying—poisoning rivers, pollinators, and farmers’ kidneys while exceeding urban food residue limits. Propose strict enforcement.',
      introduction:
        'Farmers spraying unlabelled chemical cocktails daily without waiting intervals poison both their own rural streams and Kathmandu dinner tables.',
      sections: [
        [
          '1. Supply & Knowledge Failures',
          '**Unlicensed Agro-Vets**: Village pesticide dealers recommend illegal high-toxicity organophosphates for profit while zero mandatory waiting periods are observed before harvest.',
        ],
        [
          '2. Waiting-Period & Residue Governance',
          'Enforce **Mandatory Agro-Vet Licensing, QR Batch Traceability & Farm-Gate Rapid Residue Testing** at Kalimati, Pokhara, and Narayangadh wholesale gates.',
          'Scale municipal **Integrated Pest Management (IPM), Pheromone Traps & Bio-Pesticide Subsidies** backed by regular surface-water nitrate monitoring.',
        ],
      ],
      conclusion:
        'Wholesale gate residue testing plus bio-pest IPM incentives restore clean rural rivers and chemical-safe urban produce.',
    },
    ne: {
      title: 'पाँचखाल, धादिङ र चितवन तरकारी क्षेत्रमा विषादी र नाइट्रेट बहाव नियन्त्रण',
      question:
        'व्यावसायिक तरकारी पकेट क्षेत्रमा अत्यधिक रासायनिक विषादी र मल छर्किंदा किसानको मिर्गौला, नदीको पानी र सहरी उपभोक्ताको स्वास्थ्य गम्भीर जोखिममा परेको छ । कडा नियमन उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'एग्रोभेटको सल्लाहमा पर्खनु पर्ने अवधि (Waiting Period) नपुग्दै तरकारी टिपेर बेच्ने र खोलामा स्प्रेयर पखाल्ने चलनले दोहोरो विपद् निम्त्याएको छ ।',
      sections: [
        [
          '१. प्रणालीगत कमजोरी',
          '**अनियन्त्रित एग्रोभेट र पर्खाइ अवधिको बेवास्ता**: नाफाका लागि कडा विषादी भिडाउने एग्रोभेट र जाँचबिना थोक बजारमा छिर्ने तरकारी मुख्य समस्या हुन् ।',
        ],
        [
          '२. नियमन र जैविक विकल्प',
          'कालीमाटी, पोखरा र नारायणगढका थोक बजार प्रवेशमा **अनिवार्य विषादी अवशेष परीक्षण र किसान क्यूआर ट्रेसिबिलिटी** लागू गर्नुपर्छ ।',
          'पालिकास्तरमा **एकीकृत शत्रुजीव व्यवस्थापन (IPM), फेरोमोन पासो र जैविक विषादी** मा अनुदान दिँदै एग्रोभेट अनुगमन कडा पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'थोक बजारमा अनिवार्य विषादी जाँच र आइपिएम प्रविधि विस्तारले खोलाको प्रदूषण तथा थालीको विष दुवै अन्त्य गर्छ ।',
    },
    rubric: [
      ['Links profit-driven agro-vets and ignored harvest waiting intervals to poisoning', 'एग्रोभेट स्वार्थ र पर्खाइ अवधि उल्लंघनले नदी र खाना प्रदूषित भएको देखाएको'],
      ['Proposes Kalimati/wholesale rapid testing + QR batch trace + IPM bio-subsidies', 'थोक परीक्षण, क्यूआर ट्रेसिबिलिटी र आइपिएम अनुदान सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3406',
    subject: 'Landslide Early Warning',
    marks: 5,
    sourceTitle: 'Community Slope Telemetry & Monsoon Thresholds',
    sourcePath: GEO_PDF,
    en: {
      title: 'Community Landslide Early Warning: Low-Cost Tilt-Meters & Rainfall Threshold Apps',
      question:
        'Hundreds of Nepali hill settlements sit precariously upon creeping slow-moving slopes (like Sindhupalchok and Achham) that collapse fatally during saturated August rains. How can low-cost telemetry give timely evacuation alerts?',
      introduction:
        'Unlike sudden earthquakes, most deep hill landslides telegraph warning signs days ahead through widening soil cracks and tilting hillside trees.',
      sections: [
        [
          '1. Why Villages Miss Pre-Collapse Signs',
          '**Delayed Nighttime Evacuations**: Families sleep inside cracking homes during monsoon downpours because nobody quantifies cumulative 72-hour soil saturation thresholds.',
        ],
        [
          '2. Accessible Slope Telemetry',
          'Deploy low-cost **Solar Inclinometer Tilt-Meters & Crack Extensometers** across mapped red-zone villages paired with DHM **Cumulative Rainfall-Threshold Sirens**.',
          'Train ward *Aama Samuha* and youth monitors to inspect tension cracks weekly and trigger pre-set nighttime safe-shelter evacuations.',
        ],
      ],
      conclusion:
        'Combining cheap slope tilt-sensors with 72-hour rainfall evacuation sirens saves sleeping families before saturated hillsides let go.',
    },
    ne: {
      title: 'सामुदायिक पहिरो पूर्वसूचना: सस्तो टिल्ट–मिटर सेन्सर र वर्षा थ्रेसहोल्ड प्रणाली',
      question:
        'सिन्धुपाल्चोक र अछाम जस्ता पहाडी बस्ती मुनि जमिन बग्दै जाने पहिरो रातिको मुसलधारे वर्षामा अचानक खसेर ठूला मानवीय क्षति हुन्छन् । सस्तो सेन्सर प्रविधिले समयमै कसरी सचेत गराउन सक्छ ?',
      introduction:
        'भूकम्पभन्दा फरक, धेरैजसो ठूला पहिरो खस्नुअघि जमिन चर्कने र भिरालो ढल्किने जस्ता प्रारम्भिक सङ्केत दिन र घण्टौँ अगाडि नै देखिन्छन् ।',
      sections: [
        [
          '१. समयमै सचेत नहुनुको कारण',
          '**रातिको निरन्तर वर्षा**: ७२ घण्टे सञ्चित वर्षाले माटो कति गलेको छ भन्ने वैज्ञानिक मापन नहुँदा मानिस राति जोखिमपूर्ण घरमै सुत्न बाध्य हुन्छन् ।',
        ],
        [
          '२. सस्तो सामुदायिक पहिरो प्रविधि',
          'जोखिम बस्तीमाथिको पाखामा सस्तो **सौर्य टिल्ट–मिटर (Inclinometer) र धाँजा मापक** जडान गरी सञ्चित वर्षा थ्रेसहोल्ड नाघ्नासाथ स्वचालित साइरन बजाउनुपर्छ ।',
          'वडाका आमा समूह र युवालाई धाँजा निरीक्षण र राति सामुदायिक सुरक्षित भवनमा सर्ने अभ्यास तालिम दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पहिरो पाखाको टिल्ट सेन्सर र ७२ घण्टे वर्षा साइरनले रातिको समयमा बस्ती बगाउने विपद्बाट ज्यान जोगाउँछ ।',
    },
    rubric: [
      ['Notes pre-collapse ground cracks and 72-hour saturation triggers', 'पहिरोअघि धाँजा फाट्ने र सञ्चित वर्षा सन्तृप्तिको विज्ञान देखाएको'],
      ['Proposes low-cost solar tilt-meters + rainfall threshold sirens + ward drills', 'सौर्य टिल्ट–मिटर, वर्षा थ्रेसहोल्ड साइरन र वडा अभ्यास सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3407',
    subject: 'Clean Masonry Tech',
    marks: 5,
    sourceTitle: 'National Building Materials & Clean Brick Transition',
    sourcePath: SO_PDF,
    en: {
      title: 'Phasing Out Coal-Fired Brick Kilns: Tunnel Kilns & Compressed Earth Blocks (CSEB)',
      question:
        'Traditional seasonal brick chimneys consume prime agricultural topsoil across Kathmandu, Bhaktapur, and Tarai plains while emitting heavy particulate smog. How can policy shift construction toward clean bricks and earth blocks?',
      introduction:
        'Every baked red clay brick trades fertile rice topsoil and imported coal for structural masonry when non-fired and clean-kiln alternatives exist.',
      sections: [
        [
          '1. Topsoil & Air Cost of Legacy Kilns',
          '**Double Environmental Hit**: Stripping 3 feet of paddy topsoil ruins farmland permanently while coal smoke chokes winter valleys.',
        ],
        [
          '2. Clean Masonry Transition',
          'Ban **Conventional Fixed-Chimney Bulls Trench Kilns**, mandating continuous **Hoffman/Tunnel Kilns** burning biomass pellets or electric heat.',
          'Require **25% Non-Fired Fly-Ash / Compressed Stabilized Earth Blocks (CSEB) & AAC Blocks** across all public municipal buildings, schools, and compound walls.',
        ],
      ],
      conclusion:
        'Public procurement preferences for compressed earth and AAC blocks plus clean tunnel kilns save both fertile topsoil and winter lungs.',
    },
    ne: {
      title: 'कोइला इँटाभट्टा विस्थापन: टनेल भट्टी र आगोबिनाका (CSEB/AAC) ब्लक प्रवर्द्धन',
      question:
        'परम्परागत इँटाभट्टाले धान फल्ने उर्वर माटोको माथिल्लो तह मास्ने र हिउँदे वायु प्रदूषण बढाउने गरिरहेका छन् । स्वच्छ टनेल भट्टी र आगोबिनाका ब्लक प्रविधिमा निर्माण क्षेत्रलाई कसरी लैजाने ?',
      introduction:
        'माटो पोलेर इँटा बनाउने पुरानो प्रविधिले खाद्यान्न उब्जिने जमिन स्थायी रूपमा खाल्डो पार्ने र आयातित कोइला डढाएर धुवाँ फैलाउने दोहोरो हानि गरिरहेको छ ।',
      sections: [
        [
          '१. परम्परागत भट्टीको दोहोरो क्षति',
          '**उर्वर माटो र धुवाँ**: ३ फिट उर्वर माटो काटिँदा खेत मरुभूमि जस्तै बन्छ भने हिउँदे भट्टीको धुवाँले उपत्यकामा श्वासप्रश्वास रोग बढाउँछ ।',
        ],
        [
          '२. स्वच्छ निर्माण सामग्री रूपान्तरण',
          'पुराना कोइला चिमनी भट्टी बन्द गरी बायो–पेलेट वा विद्युतीय तापबाट चल्ने **अविच्छिन्न टनेल भट्टी** मात्र सञ्चालन अनुमति दिनुपर्छ ।',
          'सबै सरकारी भवन, विद्यालय र पर्खालमा कम्तीमा **२५% आगोबिनाका कम्प्रेस्ड माटो ब्लक (CSEB) वा फ्लाई–एस/AAC ब्लक** प्रयोग अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सरकारी निर्माणमा हरित ब्लकको अनिवार्य कोटा र टनेल भट्टी मापदण्डले धानखेतको माटो र सहरी स्वच्छ हावा दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Highlights topsoil paddy stripping alongside imported coal air pollution', 'उर्वर धानमाटो नष्ट र कोइला धुवाँको दोहोरो हानि देखाएको'],
      ['Proposes tunnel kilns and 25% CSEB/AAC block public procurement quotas', 'टनेल भट्टी र सरकारी भवनमा २५% CSEB/AAC ब्लक कोटा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3408',
    subject: 'Urban Aquifer Crisis',
    marks: 5,
    sourceTitle: 'Kathmandu Valley Water Supply Management Board (KVWSMB)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Capping Deep Commercial Boreholes & Saving Kathmandu Valley’s Collapsing Water Table',
      question:
        'Unchecked deep commercial pumping by hotels, hospitals, and private water tankers has dropped Kathmandu Valley’s aquifer by dozens of meters, risking irreversible land subsidence. Propose strict aquifer governance.',
      introduction:
        'Pumping ancient non-rechargeable Valley clay aquifers faster than monsoon rain can refill them risks permanent compaction—leaving future generations dry even after *Melamchi*.',
      sections: [
        [
          '1. Tragedy of the Deep Commons',
          '**Zero Metering on Tanker Miners**: Unlicensed tanker farms pump millions of liters daily from deep strata without volumetric water royalties or mandatory recharge offsets.',
        ],
        [
          '2. Binding Aquifer Protection',
          'Enforce **KVWSMB Smart Volumetric Metering & Scarcity Pricing** on all commercial deep boreholes inside the Valley.',
          'Require commercial extractors to install **1:1 Rooftop-to-Borehole Rainwater Injection Wells** and progressively transition hotels onto metered municipal *Melamchi* bulk supply.',
        ],
      ],
      conclusion:
        'Smart extraction meters paired with mandatory 1:1 rainwater injection protect Kathmandu from permanent aquifer collapse and land sinking.',
    },
    ne: {
      title: 'काठमाडौँ उपत्यकाको भूमिगत पानी दोहन नियन्त्रण: डिप बोरिङमा मिटर र पुनर्भरण अनिवार्य',
      question:
        'होटेल, अस्पताल र पानी ट्याङ्करले अनियन्त्रित रूपमा गहिरो बोरिङ तान्दा काठमाडौँ उपत्यकाको भूमिगत जलसतह दर्जनौँ मिटर तल झरी जमिन भासिने जोखिम बढेको छ । कडा जलभण्डार नियमन उपाय लेख्नुहोस् ।',
      introduction:
        'हजारौँ वर्षमा जम्मा भएको उपत्यकाको गहिरो भूमिगत पानी दोहन भइरहँदा मेलम्ची आए पनि भावी पुस्ताका लागि प्राकृतिक जलभण्डार नै समाप्त हुने खतरा छ ।',
      sections: [
        [
          '१. साझा जलभण्डारको अनियन्त्रित दोहन',
          '**मापनविहीन व्यावसायिक पम्पिङ**: ट्याङ्कर व्यवसायी र ठूला भवनले बिनामिटर र बिनापुनर्भरण लाखौँ लिटर पानी दैनिक तानिरहेका छन् ।',
        ],
        [
          '२. बाध्यकारी जलभण्डार संरक्षण नियम',
          'सबै व्यावसायिक डिप बोरिङमा **स्मार्ट भोल्युमेट्रिक मिटर र प्रगतिशील जल उपयोग शुल्क** कडाइका साथ लागू गर्नुपर्छ ।',
          'व्यावसायिक प्रयोगकर्तालाई आफूले तानेबराबर पानी जमिनमा पठाउने **१:१ वर्षात् पानी इन्जेक्सन इनार** अनिवार्य गरी क्रमशः मेलम्ची आपूर्तिमा सार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल मिटर र १:१ वर्षात् पानी पुनर्भरण अनिवार्यताले काठमाडौँ उपत्यकाको भूमिगत पानी र भू–सन्तुलन दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Warns of irreversible clay compaction and subsidence from deep pumping', 'गहिरो दोहनले जलभण्डार सुक्ने र जमिन भासिने खतरा देखाएको'],
      ['Mandates KVWSMB smart extraction meters and 1:1 rainwater injection wells', 'स्मार्ट मिटर र १:१ वर्षात् इन्जेक्सन इनार सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3409',
    subject: 'Ecological Restoration',
    marks: 5,
    sourceTitle: 'National Forest Restoration & Native Species Guidelines',
    sourcePath: GEO_PDF,
    en: {
      title: 'Replacing Monoculture Pine Plantations with Native *Lali-Gurans*, Oak & Broadleaf Ecosystems',
      question:
        'Decades of fast-growing *Chir Pine* plantations helped green bare mid-hills fast, yet created dry, acidic forest floors devoid of spring water, wildlife berries, or fodder. How should Nepal re-naturalize slopes with native broadleaf forests?',
      introduction:
        'Ecological quantity (canopy percentage) must evolve into ecological quality: deep-rooted broadleaf oak and rhododendron forests hold 3x more spring moisture than pine monocultures.',
      sections: [
        [
          '1. Limits of Legacy Pine Monocultures',
          '**Hydrological & Biodiversity Desert**: Dense *Salla* needles poison undergrowth, trigger fierce spring fires, and fail to nourish hill cattle or village water springs.',
        ],
        [
          '2. Assisted Native Broadleaf Transition',
          'Transition legacy CFUG pine blocks progressively via **Selective Thinning & Native Under-Planting** of *Banjh* (oak), *Katus*, *Utis*, *Chilaune*, and *Lali-Gurans*.',
          'Establish municipal **Native Sapling Nurseries** banning imported exotic eucalyptus/acacia giveaways on hill slopes.',
        ],
      ],
      conclusion:
        'Re-diversifying dry pine hills back into native oak–rhododendron ecosystems revives drying village water springs alongside biodiversity.',
    },
    ne: {
      title: 'एक्लै सल्ला वनको सट्टा रैथाने लालीगुराँस, बाँझ र चौडापाते पारिस्थितिक वन पुनर्स्थापना',
      question:
        'पहाड छिटो हरियाली बनाउन रोपिएका एकल सल्ला (Pine) वनले जमिन सुक्खा बनाउने, डढेलो बढाउने र मुहान सुकाउने देखिएको छ । रैथाने बाँझ–गुराँस–चौडापाते वनमा कसरी रूपान्तरण गर्ने ?',
      introduction:
        'वन क्षेत्रको प्रतिशत मात्र बढाउनु पर्याप्त छैन; पानीका मुहान र जैविक विविधता जोगाउन गहिरो जरा र चिस्यान राख्ने रैथाने चौडापाते वन आवश्यक हुन्छ ।',
      sections: [
        [
          '१. एकल सल्ला वनका पारिस्थितिक सीमा',
          '**सुक्खा भुइँ र डढेलो**: सल्लाको पिरलले अन्य वनस्पति उम्रन नदिने, माटो अम्लीय बनाउने तथा पशुघाँस र पानी मुहान संरक्षणमा सहयोग नगर्ने समस्या छ ।',
        ],
        [
          '२. रैथाने चौडापाते रूपान्तरण उपाय',
          'सामुदायिक वनमा पातलो **सल्ला छँटाइ (Thinning) सँगै बाँझ, कटुस, चिलाउने र लालीगुराँस रोप्ने** क्रमिक पुनर्स्थापना योजना चलाउनुपर्छ ।',
          'पालिका नर्सरीमा विदेशी मसला र सल्लाको सट्टा रैथाने फलफूल र चौडापाते बिरुवा उत्पादन अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सुक्खा सल्ला पाखालाई रैथाने बाँझ–गुराँस वनमा रूपान्तरण गर्दा गाउँका पानी मुहान र स्थानीय जैविक विविधता एकैसाथ पुनर्जीवित हुन्छन् ।',
    },
    rubric: [
      ['Contrasts acidic fire-prone pine monocultures vs moisture-retaining oak/gurans', 'सुक्खा/अम्लीय सल्ला बनाम चिस्यान जोगाउने बाँझ–गुराँस तुलना गरेको'],
      ['Proposes CFUG selective pine thinning + native broadleaf nurseries', 'क्रमिक सल्ला छँटाइ र रैथाने बिरुवा नर्सरी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3410',
    subject: 'Climate Mobility',
    marks: 10,
    sourceTitle: 'Internal Climate Migration & Planned Mountain/Floodplain Resettlement',
    sourcePath: CONST_PDF,
    en: {
      title: 'Planned Climate Relocation: Assisting Drying Hill Ridges & Chronic Tarai Floodplain Villages',
      question:
        'Chronic spring desiccation in Mustang, Panchthar, and Ramechhap alongside annual flooding in Saptari and Bardiya is forcing desperate piecemeal climate distress migration. Design a dignified, participatory Planned Relocation Policy.',
      introduction:
        'Waiting until a village collapses before scattering traumatized residents onto roadside tarps wastes public funds and tears social fabric apart.',
      sections: [
        [
          '1. Realities of Forced Climate Displacement',
          '**Slow & Sudden Traps**: Wealthier villagers migrate early to urban suburbs while impoverished Dalit and Indigenous elders remain stranded on drying ridges or sinking river islands (*Tapus*).',
        ],
        [
          '2. Participatory Planned Relocation Framework',
          'Conduct transparent **Multi-Hazard Habitability Audits** certifying villages where engineering defense is futile—triggering voluntary community-consent relocation.',
          'Avoid dumping displaced hill/Tarai families onto isolated concrete plots without jobs; build **Integrated Agro-Market Model Settlements** co-located near highway infrastructure with land swaps, skills, and cultural community preservation.',
          'Pair receiving urban municipalities with federal **Climate Absorption Infrastructure Grants** for schools and water.',
        ],
      ],
      conclusion:
        'Anticipatory community-consented relocation into livelihood-connected safe towns turns desperate climate flight into resilient adaptation.',
    },
    ne: {
      title: 'जलवायुजन्य बसाइँसराइ: सुकेका पहाडी बस्ती र डुबानग्रस्त तराई गाउँको योजनाबद्ध स्थानान्तरण नीति',
      question:
        'मुस्ताङ, पाँचथर र रामेछापमा पानीका मुहान सुक्नु तथा सप्तरी–बर्दियामा बर्सेनि डुबान पर्नुले बाध्यकारी आन्तरिक जलवायु बसाइँसराइ बढेको छ । मर्यादित र सहभागितामूलक ‘योजनाबद्ध स्थानान्तरण नीति’ प्रस्तुत गर्नुहोस् ।',
      introduction:
        'विपद्ले बस्ती बगाएपछि मात्र सडकछेउ पाल टाँगेर बस्नुभन्दा जोखिम प्रमाणित क्षेत्रको पूर्व–योजनाबद्ध स्थानान्तरण मानवीय र मितव्ययी हुन्छ ।',
      sections: [
        [
          '१. बाध्यकारी जलवायु विस्थापनको यथार्थ',
          '**असमान बसाइँसराइ**: सक्षम परिवार पहिल्यै सहर सरिसक्छन् भने विपन्न, दलित र ज्येष्ठ नागरिक जोखिमपूर्ण टापु र सुक्खा डाँडामा अलपत्र पर्छन् ।',
        ],
        [
          '२. सहभागितामूलक स्थानान्तरण ढाँचा',
          '**बहु–प्रकोप बसोबास योग्यता अध्ययन** गरी संरक्षण असम्भव बस्तीको सामुदायिक मञ्जुरीमा स्वैच्छिक स्थानान्तरण थाल्नुपर्छ ।',
          'रोजगारीबिनाको एकल प्लटमा सार्नुको सट्टा राजमार्ग नजिक खेती, सीप र सांस्कृतिक समुदाय सँगै रहने **एकीकृत नमुना बस्ती** विकास गर्नुपर्छ ।',
          'विस्थापित भित्र्याउने नगरपालिकालाई खानेपानी र विद्यालयका लागि सङ्घीय अनुदान थप्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सामुदायिक मञ्जुरी र जीविकोपार्जन जोडिएको अग्रिम स्थानान्तरणले जलवायु विस्थापनको पीडालाई सुरक्षित पुनःनिर्माणमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Links stranded elderly poor on drying/flooding belts to equity failure', 'सक्षम सरेर विपन्न मात्र जोखिम बस्तीमा अड्किने अन्याय देखाएको'],
      ['Proposes habitability audits, voluntary community-consent moves, and agro-hubs', 'बसोबास योग्यता जाँच, स्वैच्छिक मञ्जुरी र रोजगारीयुक्त एकीकृत बस्ती सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3411',
    subject: 'Sub-Alpine Ecology',
    marks: 5,
    sourceTitle: 'Himalayan Treeline & Bhojpatra Birch Conservation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Safeguarding Sub-Alpine *Bhojpatra* Birch Treelines From Fuelwood Harvest & Overgrazing',
      question:
        'At 3,500–4,200 meters, slow-growing Himalayan birch (*Bhojpatra*) forests anchor fragile alpine soil and regulate snowmelt—yet face heavy tourist campfire woodcutting and trampling. Recommend targeted protections.',
      introduction:
        'A single *Bhojpatra* tree cut for high-camp trekking lodge warmth takes 80–120 years to replace in thin, freezing mountain air.',
      sections: [
        [
          '1. Extreme Slow-Growth Vulnerability',
          '**Treeline Erosion**: Stripping sub-alpine dwarf juniper and birch strips exposes permafrost slopes directly to monsoon gullying and avalanche release.',
        ],
        [
          '2. High-Camp Energy Substitution',
          'Ban **Fuelwood Burning Entirely Above 3,300m** across protected parks and trekking routes—subsidizing **Solar-Thermal Heating, Micro-Hydro Induction Stoves & Yak-Dung Briquettes** at teahouses.',
          'Protect sapling birch regeneration plots with rotational grazing closures co-managed by *Himali Samudayik Ban* committees.',
        ],
      ],
      conclusion:
        'Subsidized micro-hydro stoves and strict above-3,300m wood bans preserve Nepal’s irreplaceable *Bhojpatra* treelines.',
    },
    ne: {
      title: 'उच्च हिमाली भोजपत्र (Bhojpatra) र वृक्ष–रेखा (Treeline) को संरक्षण',
      question:
        '३,५००–४,२०० मिटर उचाइमा अत्यन्त सुस्त गतिमा बढ्ने भोजपत्र वन हिमपहिरो रोक्न र हिउँ पग्लने सन्तुलन मिलाउन महत्त्वपूर्ण छ, तर पदयात्री दाउरा र अति–चरनले मासिँदै छ । लक्षित संरक्षण उपाय लेख्नुहोस् ।',
      introduction:
        'चिसो उच्च हिमाली हावापानीमा एकपटक काटिएको भोजपत्र र धुपीको बोट पुनः उम्रिन ८०–१२० वर्ष लाग्ने हुँदा यसको क्षति अपूरणीय हुन्छ ।',
      sections: [
        [
          '१. सुस्त वृद्धि र वृक्ष–रेखा जोखिम',
          '**दाउरा कटान र भूक्षय**: उच्च शिविरका होटेल तताउन दाउरा बाल्दा भिरालो हिमाली माटो नाङ्गिएर पहिरो र हिमस्खलनको जोखिम बढेको छ ।',
        ],
        [
          '२. उच्च शिविर ऊर्जा प्रतिस्थापन',
          '३,३०० मिटरभन्दा माथिका पदमार्ग र लजमा **दाउरा बाल्न पूर्ण निषेध** गरी सौर्य–तापीय हिटर, लघु–जलविद्युत् र चौँरी गोबर ब्रिकेटमा अनुदान दिनुपर्छ ।',
          'हिमाली सामुदायिक वनमार्फत चक्रीय चरन बन्द गरी भोजपत्रका नयाँ बिरुवा हुर्काउनुपर्छ ।',
        ],
      ],
      conclusion:
        '३,३०० मिटरमाथि दाउरा निषेध र वैकल्पिक सौर्य–जलविद्युत् ऊर्जा व्यवस्थाले शताब्दीऔँ पुराना भोजपत्र जङ्गल जोगाउँछ ।',
    },
    rubric: [
      ['Notes 80-120 year slow regeneration of sub-alpine birch/juniper treelines', '८०–१२० वर्ष लाग्ने सुस्त वृद्धि र हिमपहिरो संरक्षण भूमिका स्पष्ट पारेको'],
      ['Proposes >3,300m firewood ban replaced by micro-hydro/solar teahouse heat', '३,३०० मिटरमाथि दाउरा निषेध र वैकल्पिक सौर्य/जलविद्युत् ऊर्जा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3412',
    subject: 'River Pollution Control',
    marks: 5,
    sourceTitle: 'Sirsiya, Bishnumati & Narayani Industrial Effluent Audits',
    sourcePath: GG_PDF,
    en: {
      title: 'Cleaning Toxic Black Rivers: Mandatory ETP Enforcement Along Sirsiya, Narayani & Bishnumati',
      question:
        'Birgunj’s Sirsiya river runs ink-black from untreated leather tanneries, distilleries, and textile dyes while urban tributaries carry heavy slaughterhouse and hospital waste. How can industrial Effluent Treatment Plants (ETPs) become real rather than cosmetic?',
      introduction:
        'Hundreds of Nepali factories build mock ETP tanks solely to pass initial registration and switch off aeration motors the day inspectors drive away.',
      sections: [
        [
          '1. Why ETPs Sit Switched Off',
          '**Electricity Cost Evasion**: Running biological ETP aerators raises daily costs, tempting factories to open midnight bypass valves directly into rivers.',
        ],
        [
          '2. Continuous Digital Effluent Accountability',
          'Mandate **Online Real-Time BOD/COD/pH Discharge Sensors** beaming 24/7 telemetry straight to Environment Ministry dashboards—imposing automatic factory power disconnects on bypass spikes.',
          'Co-fund **Common Effluent Treatment Plants (CETPs)** for clustered SME tanneries and dye houses across industrial corridors.',
        ],
      ],
      conclusion:
        '24/7 digital outlet telemetry plus shared CETPs eliminate midnight river dumping without crushing small-factory economics.',
    },
    ne: {
      title: 'सिरसिया, नारायणी र विष्णुमती शुद्धीकरण: औद्योगिक प्रशोधन प्लान्ट (ETP) को कडा कार्यान्वयन',
      question:
        'वीरगञ्जको सिरसिया नदी र सहरी खोलाहरू छाला, डिस्टिलरी, रङ र अस्पतालको अप्रशोधित फोहोरले कालो बगिरहेका छन् । देखावटी बनाइएका ETP प्लान्टलाई वास्तविक रूपमा कसरी चलाउने ?',
      introduction:
        'अनुमति लिने बेला मात्र ETP ट्याङ्की देखाउने तर अनुगमन टोली फर्किएपछि बिजुली जोगाउन मोटर बन्द गरी राति खोलामा फोहोर छोड्ने प्रवृत्ति मुख्य समस्या हो ।',
      sections: [
        [
          '१. ETP बन्द रहने मुख्य कारण',
          '**रात्रिकालीन बाइपास प्रवृत्ति**: प्रशोधन मेसिन चलाउँदा विद्युत् खर्च बढ्ने लोभमा उद्योगले गोप्य पाइपबाट सिधै नदीमा रसायन मिसाउने गर्छन् ।',
        ],
        [
          '२. डिजिटल अनुगमन र साझा प्लान्ट उपाय',
          'ठूला उद्योगको निकासमा **२४ घण्टे अनलाइन BOD/COD/pH सेन्सर** जडान गरी सिधै मन्त्रालयको ड्यासबोर्डसँग जोड्नुपर्छ र प्रदूषण बढेमा स्वतः विद्युत् लाइन काटिने नियम राख्नुपर्छ ।',
          'साना छाला र डाइङ उद्योगका लागि औद्योगिक करिडोरमा **साझा प्रशोधन प्लान्ट (CETP)** निर्माण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        '२४ घण्टे डिजिटल आउटलेट सेन्सर र साझा CETP प्लान्टले रात्रिकालीन रसायन चुहावट रोकेर नेपालका नदीलाई पुनः जीवित बनाउँछ ।',
    },
    rubric: [
      ['Exposes cosmetic ETP tanks turned off at night to dodge electricity bills', 'बिजुली जोगाउन राति ETP बन्द गरी बाइपास पाइप खोल्ने विकृति देखाएको'],
      ['Proposes 24/7 online BOD/COD telemetry + shared corridor CETPs', '२४ घण्टे अनलाइन सेन्सर र साझा CETP सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3413',
    subject: 'Hydro Ecology',
    marks: 5,
    sourceTitle: 'Hydropower Environmental Flow (*e-Flow*) Compliance Audit',
    sourcePath: FIN_PDF,
    en: {
      title: 'Ending "Dry Riverbeds" Below Hydropower Dams: Enforcing Statutory Environmental Flows (*e-Flow*)',
      question:
        'Along dozens of run-of-river hydropower cascades (Marshyangdi, Trishuli, Modi, Kabeli), developers divert 100% of dry-season river flow into headrace tunnels, turning natural riverbeds into lifeless stone deserts. How can *e-Flow* rules be enforced?',
      introduction:
        'Nepal’s Hydropower Policy legally requires releasing at least 10% of minimum monthly dry flow—yet zero real-time gauging exists below most diversion weirs.',
      sections: [
        [
          '1. Ecological & Cultural Toll of Dry Reaches',
          '**Dead River Stretches**: De-watered 5–10 km stretches wipe out native *Sahar/Asala* fish, dry downstream *Kulo* irrigation canals, and strip riverside cremation *Ghats* of sacred water.',
        ],
        [
          '2. Tamper-Proof *e-Flow* Telemetry',
          'Build fixed **Concrete Fixed-Notch Environmental Flow Spillways** (impossible to shut with manual sluice gates) calibrated to seasonal ecological flow thresholds.',
          'Install **Automated Downstream Telemetry Cameras & Flow Gauges** feeding ERC tariff penalties whenever dry-season releases fall below statutory minimums.',
        ],
      ],
      conclusion:
        'Non-closable physical spillway notches and automated downstream gauges end illegal winter river-drying beneath hydropower weirs.',
    },
    ne: {
      title: 'जलविद्युत् बाँधमुनिका सुकेका नदी: कानुनी वातावरणीय प्रवाह (e-Flow) को कडा कार्यान्वयन',
      question:
        'मर्स्याङ्दी, त्रिशूली, मोदी र काबेली जस्ता नदीमा जलविद्युत् आयोजनाले हिउँदमा पूरै पानी सुरुङमा पठाउँदा बाँधमुनि किलोमिटरौँ नदी सुख्खा बगर बनेको छ । कानुनी न्यूनतम प्रवाह (e-Flow) कसरी सुनिश्चित गर्ने ?',
      introduction:
        'विद्युत् विकास नीतिले न्यूनतम मासिक बहावको कम्तीमा १०% नदीमै छोड्नुपर्ने नियम राखे पनि वास्तविक अनुगमन नहुँदा जलचर र धार्मिक घाट सुक्दै गएका छन् ।',
      sections: [
        [
          '१. सुक्खा नदी खण्डका असर',
          '**जलचर र सिँचाइ नाश**: ५–१० किमी नदी सुक्दा असला र सहर माछा लोप हुने, तल्ला सिँचाइ कुलो नचल्ने र अन्त्येष्टि घाटमा समेत पानी नहुने अवस्था छ ।',
        ],
        [
          '२. छेडछाड नहुने e-Flow प्रविधि',
          'बाँधमै हातले बन्द गर्न नमिल्ने **स्थायी कङ्क्रिट नच स्पिलवे (Fixed-Notch Spillway)** निर्माण गरी न्यूनतम पानी सधैँ नदीमा झर्ने संरचना बनाउनुपर्छ ।',
          'बाँधमुनि **स्वचालित जलमापक र क्यामेरा** जडान गरी न्यूनतम प्रवाह नछोडेमा विद्युत् महसुल भुक्तानीमै जरिवाना काट्ने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थायी स्पिलवे संरचना र स्वचालित तल्लो प्रवाह मापनले जलविद्युत् विकास र जीवित नदी प्रणालीबीच दिगो सन्तुलन कायम गर्छ ।',
    },
    rubric: [
      ['Links 100% winter tunnel diversions to dead fish stretches and dry Ghats', 'हिउँदमा पूरै पानी सुरुङमा हाल्दा माछा र धार्मिक घाट सुकेको देखाएको'],
      ['Proposes non-closable fixed spillway notches and downstream ERC-linked gauges', 'बन्द गर्न नमिल्ने स्थायी स्पिलवे र स्वचालित जरिवाना गेज सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3414',
    subject: 'Disaster Governance',
    marks: 5,
    sourceTitle: 'Disaster Risk Reduction and Management Act 2074 — Municipal Funds',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Reforming Municipal DRR Funds: From Post-Disaster Blankets to Pre-Disaster Mitigation',
      question:
        'Although the DRRM Act 2074 mandates local disaster funds in all 753 municipalities, most sit idle until floods hit—then buy expensive relief blankets and noodles. How should *Palikas* reorient DRR spending toward prevention?',
      introduction:
        'Every dollar invested in pre-disaster drainage, retrofitting, and early warning saves four to seven dollars in emergency reconstruction.',
      sections: [
        [
          '1. Reactive Relief Bias',
          '**Audit Fear & Political Photo-Ops**: Local politicians prefer handing out visible post-flood relief packets over unglamorous pre-monsoon culvert desilting or landslide drain pipes.',
        ],
        [
          '2. Binding Mitigation Quotas',
          'Amend DRR fund rules requiring **At Least 40% Annual Pre-Disaster Mitigation Spending** (early-warning sensors, slope drains, school evacuation drills, resilient shelter stockpiles).',
          'Connect every *Palika* Emergency Operation Center (LEOC) digitally into the national *BIPAD* risk atlas for real-time preparedness audits.',
        ],
      ],
      conclusion:
        'Ring-fencing 40% of municipal DRR budgets for pre-monsoon prevention turns disaster funds into proactive life-saving shields.',
    },
    ne: {
      title: 'पालिका विपद् व्यवस्थापन कोष सुधार: राहतका कम्बल र चाउचाउबाट पूर्वतयारी र न्यूनीकरणतर्फ',
      question:
        'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन २०७४ अनुसार सबै ७५३ पालिकामा विपद् कोष भए पनि अधिकांश कोष बाढी आएपछि मात्र कम्बल र चाउचाउ बाँड्न खर्च हुन्छ । कोषलाई पूर्वतयारीमुखी कसरी बनाउने ?',
      introduction:
        'विपद्अघि नाला सफाइ, पूर्वसूचना र संरचना मजबुतीमा खर्च हुने १ रुपैयाँले विपद्पछिको ४ देखि ७ रुपैयाँसम्म पुनर्निर्माण खर्च जोगाउँछ ।',
      sections: [
        [
          '१. प्रतिक्रियात्मक राहत मोह',
          '**तत्काल प्रचार र अडिट डर**: जनप्रतिनिधिले बर्खाअघिको नाली–कल्भर्ट र पहिरो रोकथामभन्दा घटनापछि फोटो खिचाएर राहत बाँड्ने खर्चलाई प्राथमिकता दिने प्रवृत्ति छ ।',
        ],
        [
          '२. बाध्यकारी पूर्वतयारी कोटा',
          'नियमावली संशोधन गरी पालिका विपद् कोषको कम्तीमा **४०% रकम वार्षिक रूपमा पूर्वतयारी र न्यूनीकरण** (पूर्वसूचना सेन्सर, ढल सफाइ, विद्यालय अभ्यास, सुरक्षित आश्रय) मा खर्च गर्नुपर्ने बाध्यकारी नियम बनाउनुपर्छ ।',
          'सबै स्थानीय आपत्कालीन कार्यसञ्चालन केन्द्र (LEOC) लाई राष्ट्रिय विपद् पोर्टलसँग जोडी पूर्वतयारीको वार्षिक मूल्याङ्कन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विपद् कोषको ४०% हिस्सा पूर्वतयारीमा सुरक्षित गर्नाले मानवीय क्षति र आकस्मिक राहत खर्च दुवै नाटकीय रूपमा घट्छ ।',
    },
    rubric: [
      ['Critiques waiting for disasters to buy blankets/noodles under DRRM funds', 'घटनापछि मात्र कम्बल–चाउचाउ किन्ने प्रतिक्रियात्मक खर्चको आलोचना गरेको'],
      ['Recommends binding 40% pre-disaster mitigation quota and LEOC-BIPAD audits', '४०% पूर्वतयारी कोटा र LEOC पूर्वतयारी मूल्याङ्कन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3415',
    subject: 'Climate-Smart Budgeting',
    marks: 10,
    sourceTitle: 'National Climate Change Policy 2076 & Eco-DRR Mainstreaming',
    sourcePath: FIN_PDF,
    en: {
      title: 'Mainstreaming Ecosystem-Based Disaster Risk Reduction (Eco-DRR) in Federal & Provincial Budgets',
      question:
        'Nepal tags climate-relevant budgets formally, yet billions in public infrastructure still flow into rigid concrete culverts and bulldozed slopes that intensify floods and landslides. How can Eco-DRR (Ecosystem-Based DRR) become mainstream budget practice?',
      introduction:
        'Eco-DRR leverages healthy wetlands, riverine forests, and bio-engineered slopes to buffer disasters at lower lifetime cost than concrete walls alone.',
      sections: [
        [
          '1. Limits of Concrete-Only Public Works',
          '**Maladaptation in Budgets**: Spending "climate-coded" money on un-drained concrete embankments and fragile hillside tracks actually increases downstream flood velocity and landslide hazard (*maladaptation*).',
        ],
        [
          '2. Eco-DRR Budget & Procurement Reform',
          'Institute **Mandatory Green-Grey Screening** inside National Planning Commission (NPC) and provincial LMBIS project-entry gates—requiring nature-based options (wetland retention, riparian bamboo, permeable surfaces) to be scored alongside concrete.',
          'Issue updated **District Engineering Rate Norms (*Dar-Rate*)** covering living bio-engineering materials (*Vetiver*, *Amliso*, brush-layering) so municipal engineers face zero audit objections when skipping gabions.',
          'Reward *Palikas* demonstrating verified watershed and wetland flood absorption via extra **Environmental Equalization Grants**.',
        ],
      ],
      conclusion:
        'Updating engineering rate norms for bio-materials and blocking maladaptive concrete projects at LMBIS gates embeds true Eco-DRR across all three tiers.',
    },
    ne: {
      title: 'सङ्घ र प्रदेश बजेटमा पारिस्थितिक विपद् जोखिम न्यूनीकरण (Eco-DRR) मूलप्रवाहीकरण',
      question:
        'नेपालले बजेटमा जलवायु सङ्केत (Climate Budget Coding) गरे पनि अर्बौँ रकम अझै बाढी–पहिरो झन् बढाउने कडा कङ्क्रिट र डोजर संरचनामै गइरहेको छ । प्रकृति–आधारित Eco-DRR लाई मुख्य बजेट अभ्यासमा कसरी बदल्ने ?',
      introduction:
        'स्वस्थ सिमसार, नदी तटीय वन र जैविक पाखाहरूले कङ्क्रिट पर्खालभन्दा सस्तो र दिगो रूपमा विपद्को धक्का सोस्ने काम गर्छन् ।',
      sections: [
        [
          '१. कङ्क्रिट–केन्द्रित गलत अनुकूलन (Maladaptation)',
          '**बजेट सङ्केतको दुरुपयोग**: जलवायु बजेटकै नाममा बिनानालीका कङ्क्रिट पर्खाल र कमजोर पहाडी सडकमा खर्च गर्दा तल्लो क्षेत्रमा बाढी र पहिरो झन् चर्किएको छ ।',
        ],
        [
          '२. Eco-DRR बजेट र खरिद सुधार',
          'योजना आयोग र प्रदेशको **LMBIS प्रणालीमा ‘हरित–खैरो छनोट जाँच’** राखी सिमसार संरक्षण, बाँस–भेटिभर तटबन्ध जस्ता प्रकृति–आधारित विकल्प तुलना नगरी कङ्क्रिट स्वीकृत नगर्ने नियम बनाउनुपर्छ ।',
          'प्राविधिकले बेरुजुको डरबिना काम गर्न सकून् भनी **जिल्ला दररेटमा जैविक इन्जिनियरिङ (अम्रिसो, भेटिभर, ब्रस–लेयरिङ)** को मानक दर स्पष्ट तोक्नुपर्छ ।',
          'प्रकृति–आधारित विपद् रोकथाम गर्ने पालिकालाई अतिरिक्त हरित वित्तीय समानीकरण अनुदान दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'जिल्ला दररेटमा जैविक सामग्रीको मान्यता र LMBIS मा हरित छनोट कडाइले तीनै तहको बजेटलाई साँच्चै जलवायु–सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Critiques concrete-only climate-coded spending causing downstream maladaptation', 'कङ्क्रिट बजेटले गलत अनुकूलन (maladaptation) निम्त्याएको आलोचना गरेको'],
      ['Proposes LMBIS Green-Grey screening and District Dar-Rate bio-norms', 'LMBIS हरित छनोट र जिल्ला दररेटमा जैविक सामग्री मानक सुझाएको'],
    ],
  }),
];
