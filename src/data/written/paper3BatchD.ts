import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const PLAN16_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const ECON_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';

export const PAPER_3_BATCH_D_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3082',
    subject: 'Climate Justice & Global Finance',
    marks: 10,
    sourceTitle: 'UNFCCC COP Loss and Damage Fund & Nepal Climate Diplomacy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Climate Justice & Accessing the UN Loss and Damage Fund for Nepal’s Mountain Losses',
      question:
        'Contributing under ~0.03% of global greenhouse emissions, Nepal faces disproportionate glacial melt, Melamchi/Thame debris disasters, and non-economic cultural losses. Analyze how Nepal should document losses scientifically to access the UNFCCC Loss and Damage Fund.',
      introduction:
        'Moral climate advocacy at COP summits unlocks real grant finance only when paired with rigorous attribution science and bankable national fiduciary systems.',
      sections: [
        [
          '1. Moral Case vs Scientific-Fiduciary Readiness Gaps',
          'Nepal’s "Mountain Agenda" rightly highlights acute asymmetry between negligible emissions and devastating Himalayan cryosphere disasters; yet slow project preparation, weak disaster-damage registries, and limited MoF/NDA accreditation delay accessing Green Climate Fund (GCF) and Loss and Damage windows.',
        ],
        [
          '2. Institutional Blueprint for Direct Climate-Justice Finance',
          'Build a standardized *National Climate Loss & Attribution Registry* tracking economic (roads, bridges, hydro plants) and non-economic (displaced heritage, lost springs) losses inside BIPAD Portal; pre-accredit Nepalese institutions (AEPC, Town Development Fund) for Direct Access without losing 10%–15% to UN intermediaries; and deploy dedicated local adaptation grants straight to LDCRPs in vulnerable mountain wards.',
        ],
      ],
      conclusion:
        'Rigorous attribution data in BIPAD and accredited Direct Access entities turn COP climate-justice speeches into fast local recovery grants.',
    },
    ne: {
      title: 'जलवायु न्याय र हिमाली क्षतिका लागि संयुक्त राष्ट्रसङ्घीय हानि–नोक्सानी कोष (Loss & Damage) पहुँच',
      question:
        'विश्व हरितगृह ग्यास उत्सर्जनमा ~०.०३% मात्र हिस्सा राख्ने नेपालले मेलम्ची–थामेजस्ता हिमाली प्रकोप र गैर–आर्थिक सांस्कृतिक क्षति भोगिरहँदा COP हानि–नोक्सानी कोषबाट प्रत्यक्ष अनुदान प्राप्त गर्न आवश्यक वैज्ञानिक र संस्थागत तयारी लेख्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय मञ्चमा जलवायु न्यायको नैतिक आवाजलाई वास्तविक वित्तीय अनुदानमा बदल्न वैज्ञानिक क्षति–अभिलेख र बलियो राष्ट्रिय वित्तीय प्रणाली आवश्यक हुन्छ ।',
      sections: [
        [
          '१. जलवायु न्यायको आधार र संस्थागत तयारी अभाव',
          'न्यून उत्सर्जन तर उच्च हिमाली जोखिमको नैतिक आधार बलियो भए पनि दिगो क्षति अभिलेख, प्राविधिक प्रस्ताव क्षमता र प्रत्यक्ष पहुँच (Direct Access) मान्यता नहुँदा दातृ मध्यस्थकर्तामा कमिसन र समय खेर जाने गरेको छ ।',
        ],
        [
          '२. हानि–नोक्सानी कोषमा प्रत्यक्ष पहुँचको कार्ययोजना',
          'BIPAD पोर्टलभित्र पूर्वाधारसँगै विस्थापित संस्कृति–मुहानजस्ता गैर–आर्थिक क्षतिको वैज्ञानिक *राष्ट्रिय जलवायु क्षति रजिस्ट्री* बनाउने, AEPC र नगर विकास कोषलाई प्रत्यक्ष पहुँच (Direct Access) संस्थाका रूपमा मान्यता दिलाउने तथा रकम सिधै जोखिमयुक्त हिमाली पालिकामा पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक क्षति रजिस्ट्री र प्रत्यक्ष–पहुँच संस्थागत मान्यताले जलवायु न्यायको बहसलाई स्थानीय पुनर्निर्माण कोषमा रूपान्तरण गर्दछन् ।',
    },
    rubric: [
      ['Contrasted ~0.03% emission share against Himalayan losses and weak GCF/fiduciary readiness.', 'न्यून उत्सर्जन, हिमाली क्षति र प्रस्ताव/प्रत्यक्ष पहुँच अभाव औँल्याइएको ।'],
      ['Proposed BIPAD climate attribution registry, Direct Access accreditation, and LDCRP grants.', 'BIPAD क्षति रजिस्ट्री, प्रत्यक्ष पहुँच मान्यता र स्थानीय अनुदान सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3083',
    subject: 'Decarbonization & NDC Policy',
    marks: 10,
    sourceTitle: 'Nepal Long-Term Strategy for Net-Zero Emissions (2045) & NDC 3.0',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Executing Nepal’s Net-Zero 2045 Pathway & Sectoral NDC Commitments',
      question:
        'Nepal pledged Net-Zero greenhouse emissions by 2045—15 years ahead of major neighbors—relying on clean hydropower, electric transport, clean cooking, and 45%+ forest carbon sinks. Evaluate sectoral implementation gaps across transport, industry, and agriculture.',
      introduction:
        'Reaching Net-Zero 2045 is uniquely achievable in Nepal thanks to zero-coal electricity, yet surging urban diesel/LPG use and livestock/rice methane pose real challenges.',
      sections: [
        [
          '1. Sectoral Emission Profile & Execution Gaps',
          'Electricity generation is already near-zero emission, leaving transport/cement-kiln fossil fuels, imported LPG/firewood cooking, solid-waste methane, and agricultural/livestock emissions (enteric fermentation, open residue burning) as Nepal’s rising emission drivers.',
        ],
        [
          '2. Actionable NDC Implementation Across Key Sectors',
          'Enforce phased targets converting city public buses, municipal garbage fleets, and intra-urban delivery vans to electric; subsidize induction cookstoves via smart-meter rural tariffs cutting LPG/firewood; mandate municipal waste-segregation and landfill biogas capture; and adopt alternate wetting-drying (AWD) rice techniques + improved livestock feed cutting methane without harming food security.',
        ],
      ],
      conclusion:
        'Focusing NDC action on electric public freight/buses, induction cooking, landfill methane capture, and smart rice/livestock practices makes 2045 Net-Zero realistic.',
    },
    ne: {
      title: 'नेपालको सन् २०४५ शून्य–कार्बन (Net-Zero) लक्ष्य र क्षेत्रगत NDC प्रतिबद्धता कार्यान्वयन',
      question:
        'नेपालले सन् २०४५ भित्र खुद शून्य उत्सर्जन (Net-Zero) हासिल गर्ने प्रतिबद्धता जनाए पनि बढ्दो यातायात डिजेल, एलपी ग्यास, फोहोर र कृषि उत्सर्जन चुनौतीपूर्ण छन् । क्षेत्रगत कार्यान्वयन खाडल र उपाय लेख्नुहोस् ।',
      introduction:
        'स्वच्छ जलविद्युत् र ४५%+ वन क्षेत्र भएकाले नेपाललाई शून्य–कार्बन लक्ष्य सहज देखिए पनि यातायात, उद्योग र कृषि उत्सर्जन नियन्त्रण निर्णायक छ ।',
      sections: [
        [
          '१. क्षेत्रगत उत्सर्जन प्रवृत्ति र अवरोध',
          'विद्युत् उत्पादन हरित भए पनि यातायातको पेट्रोल–डिजेल, सिमेन्ट–इँटाभट्टा कोइला, खाना पकाउने एलपी ग्यास र कुहिने फोहोर तथा धान–पशुपालन मिथेन ग्यास बढ्दो क्रममा छन् ।',
        ],
        [
          '२. व्यावहारिक क्षेत्रगत Net-Zero कार्ययोजना',
          'सहरी सार्वजनिक बस–ढुवानी सवारीको चरणबद्ध विद्युतीकरण, स्मार्ट मिटर र सस्तो भान्सा महशुलमार्फत इन्डक्सन चुलो विस्तार, ल्यान्डफिलबाट बायोग्यास संकलन र वैकल्पिक सिँचाइ–आहार सुधारबाट कृषि मिथेन कटौती लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सार्वजनिक यातायात विद्युतीकरण, इन्डक्सन चुलो, फोहोर बायोग्यास र जलवायु–मैत्री कृषि अभ्यासले सन् २०४५ को लक्ष्य सफल बनाउँछन् ।',
    },
    rubric: [
      ['Identified transport fossil fuels, LPG/coal kilns, landfill methane, and agri/livestock emissions.', 'यातायात इन्धन, कोइला, फोहोर र कृषि मिथेन उत्सर्जन स्रोत पहिचान गरिएको ।'],
      ['Proposed e-buses/freight, induction tariffs, waste biogas, and AWD rice/livestock feed fixes.', 'विद्युतीय सार्वजनिक यातायात, इन्डक्सन महसुल, बायोग्यास र कृषि सुधार सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3084',
    subject: 'Cryosphere Hazards & Mountain Safety',
    marks: 10,
    sourceTitle: 'ICIMOD Cryosphere Reports & Thame / Imja / Tsho Rolpa GLOF Studies',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Glacial Melt & GLOF Mitigation: Engineering & Early-Warning Lessons From Tsho Rolpa, Imja & Thame',
      question:
        'Accelerated Himalayan warming has swelled dozens of moraine-dammed glacial lakes—culminating in the 2024 Thame (Solukhumbu) glacial outburst disaster. Evaluate structural lake-lowering vs automated Early Warning Systems (EWS) for Nepal’s 20+ high-risk glacial lakes.',
      introduction:
        'As Himalayan glaciers retreat up to 50% faster than past decades, unstable moraine dams sit directly above billion-dollar hydropower plants and Sherpa villages.',
      sections: [
        [
          '1. Lessons From Tsho Rolpa, Imja & the 2024 Thame Event',
          'Successful engineering siphon/spillway drawdowns at Tsho Rolpa (4.5 m) and Imja Tsho (3.4 m) reduced catastrophic breach volumes, yet the surprise cascading outburst above Thame proved that smaller unmonitored supraglacial lakes and rock-ice avalanches can also trigger devastating floods instantaneously.',
        ],
        [
          '2. Hybrid Cryosphere Monitoring & Downstream Protection',
          'Combine multi-year structural water-level lowering on highest-risk lakes (e.g., Thulagi, Lumding, Lower Barun) with satellite synthetic-aperture radar (SAR) + real-time downstream acoustic/pressure Early Warning sirens connected via redundant satellite links straight to municipal phones and hydro control rooms—paired with mandatory GLOF stress-testing of every upper-basin hydropower intake.',
        ],
      ],
      conclusion:
        'Pairing structural lake drawdowns with satellite-linked EWS sirens and GLOF-hardened hydro designs safeguards Himalayan valleys.',
    },
    ne: {
      title: 'हिमनदी पग्लने क्रम र हिमताल विस्फोट (GLOF): च्छो रोल्पा, इम्जा र थामे बाढीका पाठ',
      question:
        'हिमाली तापमान वृद्धिले हिमतालहरू भरिँदै जाँदा २०२४ मा सोलुखुम्बुको थामेमा भएको आकस्मिक हिमताल विस्फोटले नयाँ चेतावनी दिएको छ । नेपालका जोखिमयुक्त २०+ हिमतालमा संरचनागत सतह घटाउने र पूर्वसूचना प्रणाली (EWS) को मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'कमजोर मोरेन बाँध भएका हिमतालमुनि बस्ती र अर्बौँका जलविद्युत् आयोजना रहेकाले हिमताल विस्फोट व्यवस्थापन राष्ट्रिय सुरक्षाको विषय बनेको छ ।',
      sections: [
        [
          '१. च्छो रोल्पा, इम्जा र २०२४ थामे प्रकोपका पाठ',
          'च्छो रोल्पा (४.५ मिटर) र इम्जा (३.४ मिटर) को पानी सतह घटाउने कार्यले ठुलो क्षति टारे पनि थामेमा देखिएको आकस्मिक पहिरो–सुप्राग्ल्यासियल ताल विस्फोटले साना र उच्च हिमाली तालको निगरानीसमेत अनिवार्य देखाएको छ ।',
        ],
        [
          '२. बहु–स्तरीय सतर्कता र संरचनात्मक सुरक्षा रणनीति',
          'अति जोखिमयुक्त ठुला हिमताल (ठूलागी, तल्लो वरुण आदि) को पानी निकासबाट सतह घटाउने; स्याटेलाइट SAR र हिमाली सेन्सर–साइरन (EWS) लाई सिधै जलविद्युत् र स्थानीय फोनमा जोड्ने तथा माथिल्लो नदीका जलविद्युत् बाँधमा GLOF भार सहने डिजाइन अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उच्च जोखिम तालको सतह घटाउने कार्य, स्याटेलाइट–साइरन पूर्वसूचना र जलविद्युत् बाँधको GLOF सुरक्षाबाट मानवीय–आर्थिक क्षति न्यूनीकरण हुन्छ ।',
    },
    rubric: [
      ['Referenced Tsho Rolpa/Imja engineering drawdowns alongside 2024 Thame surprise lessons.', 'च्छो रोल्पा/इम्जा सतह घटाउने अनुभव र थामे आकस्मिक प्रकोप पाठ समेटिएको ।'],
      ['Integrated structural lowering on mega-lakes with SAR monitoring, satellite EWS, and hydro stress-tests.', 'सतह घटाउने, SAR–साइरन EWS र जलविद्युत् बाँध सुरक्षा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3085',
    subject: 'Climate Extremes & Infrastructure Design',
    marks: 5,
    sourceTitle: 'DHM Climate Trends & Resilient Engineering Standards',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Erratic Monsoon Cloudbursts vs Terai Droughts: Updating Nepal’s Engineering Codes',
      question:
        'Recent years show extreme short-duration cloudbursts (e.g., September 2024 Roshi/Bagmati floods) alternating with winter dry spells in the Terai. Explain why bridge, culvert, and road engineering norms must transition away from outdated 20th-century rainfall averages.',
      introduction:
        'Designing bridges and highway culverts for 50-year historic rainfall medians guarantees catastrophic washouts in an era of intense cloudbursts.',
      sections: [
        [
          '1. Obsolescence of Historic Hydrological Norms',
          'Rapid intense rainfall dumps half a month’s monsoon in 24 hours—overtopping narrow bridge spans choked by landslide boulders and flooding low-lying highways, while prolonged pre-monsoon heatwaves parch Terai winter crops.',
        ],
        [
          '2. Climate-Adjusted Design & Conjunctive Water Storage',
          'Update Department of Roads/Irrigation hydrology codes to factor +20%–30% climate peak-runoff safety margins with higher bridge freeboard and scour protection; pair floodplain setbacks with Terai check-dams and village pond revival storing cloudburst runoff for dry-season irrigation.',
        ],
      ],
      conclusion:
        'Climate-adjusted higher bridge clearances and flood-to-drought pond storage protect infrastructure and harvests from weather whiplash.',
    },
    ne: {
      title: 'अतिवृष्टि (Cloudburst) र तराई सुक्खापन: जलवायु–अनुकूलित इन्जिनियरिङ मापदण्ड सुधार',
      question:
        '२०२४ को रोशी–बागमती अतिवृष्टि र हिउँदे खडेरीको तीव्र विषमतालाई ध्यानमा राख्दै पुराना औसत वर्षा तथ्याङ्कमा आधारित पुल, कल्भर्ट र सडक इन्जिनियरिङ मापदण्ड कसरी परिमार्जन गर्नुपर्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'विगतका औसत वर्षाका आधारमा बनेका साँघुरा कल्भर्ट र होचा पुलहरूले बदलिँदो जलवायुका आकस्मिक मुसलधारे बाढी र लेदो थेग्न नसकी बग्ने गरेका छन् ।',
      sections: [
        [
          '१. पुरानो जलविज्ञान मापदण्डको असफलता',
          '२४ घण्टामै महिनादिनको पानी बर्सिँदा लेदो–ढुङ्गाले होचा पुल भत्किने र अर्कोतर्फ हिउँदे सुक्खापनले तराईको कृषि बाली सुक्ने दोहोरो चरम मौसमी प्रहार देखिएको छ ।',
        ],
        [
          '२. जलवायु–अद्यावधिक डिजाइन र बाढी–सुक्खा सन्तुलन',
          'सडक र सिँचाइ विभागका डिजाइन मापदण्डमा +२०–३०% अतिरिक्त शिखर बहाव (Peak Runoff) मार्जिन र उच्च पुल क्लियरेन्स अनिवार्य गर्ने तथा तराई–पहाडमा चेक–ड्याम र पोखरी संरक्षण गरी बर्खाको बाढी सुक्खायामका लागि सञ्चय गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जलवायु–समायोजित पुल/सडक मापदण्ड र बर्खे पानी सञ्चय पोखरीले अतिवृष्टि र खडेरी दुवै आघात सहने क्षमता बढाउँछन् ।',
    },
    rubric: [
      ['Linked intense 24-hr cloudburst washouts (e.g., 2024 floods) to outdated design medians.', 'अतिवृष्टि र पुराना औसत मापदण्ड असफलता स्पष्ट जोडिएको ।'],
      ['Proposed +20-30% peak runoff engineering margins, higher freeboard, and pond water storage.', 'बढाइएको बहाव मार्जिन, उच्च पुल डिजाइन र पोखरी सञ्चय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3086',
    subject: 'Watershed Conservation & Chure Policy',
    marks: 5,
    sourceTitle: 'President Chure-Terai Madhesh Conservation Master Plan',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Auditing Chure Conservation: Bio-Engineering Watersheds vs Fragmented Concrete Embankments',
      question:
        'Despite billions spent under the President Chure-Terai Madhesh Conservation Program, flash floods, riverbed aggradation, and falling Madhesh water tables persist. Critique fragmented concrete *gabion/spur* spending and propose landscape-scale watershed fixes.',
      introduction:
        'Stabilizing the fragile young sedimentary Siwalik/Chure range protects the groundwater recharge and food security of half of Nepal’s population living in the Terai.',
      sections: [
        [
          '1. Why Concrete-Heavy Chure Spending Disappoints',
          'Scattered small concrete check-walls and political river embankments without upstream grazing, forest-fire, or road-excavator controls wash away within two monsoons—leaving downstream Terai rivers raised above surrounding villages.',
        ],
        [
          '2. Ridge-to-Valley Bio-Engineering & Recharge Master Plan',
          'Adopt unified *Ridge-to-Valley* sub-watershed restoration enforcing strict Chure excavation/highway-tunnel safeguards, prioritizing bamboo/vetiver bio-engineering gully plugs and silt-trap ponds in upper recharge zones over downstream concrete walls, and integrating Madhesh village pond/wetland restoration.',
        ],
      ],
      conclusion:
        'Replacing scattered concrete walls with upstream bamboo/vetiver bio-engineering and recharge ponds preserves Chure–Madhesh hydrology.',
    },
    ne: {
      title: 'राष्ट्रपति चुरे संरक्षण समीक्षा: टुक्रे कङ्क्रिट तटबन्ध बनाम बायो–इन्जिनियरिङ जलाधार',
      question:
        'चुरे संरक्षण कार्यक्रममा अर्बौँ खर्च हुँदासमेत मधेसको भूमिगत पानी घट्ने र आकस्मिक बाढी–बलौटेकरण बढ्नुको समीक्षा गर्दै टुक्रे कङ्क्रिट संरचनाको सट्टा समग्र जलाधार र बायो–इन्जिनियरिङ उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कमलो भू–बनोट भएको चुरे क्षेत्र तराई–मधेसको पानीको भण्डार र अन्नभण्डारको सुरक्षा ढाल भएकाले यसको संरक्षण वैज्ञानिक जलाधार पद्धतिबाटै हुनुपर्दछ ।',
      sections: [
        [
          '१. कङ्क्रिट–केन्द्रित टुक्रे कामका कमजोरी',
          'माथिल्लो मुहानमा चरिचरन, डढेलो र अवैध उत्खनन नरोकी तल छरिएका ग्याबियन र सानो कङ्क्रिट पर्खाल बनाउँदा दुई बर्खामै बगेर तराईका नदी बस्तीभन्दा अग्लो बन्दै गएका छन् ।',
        ],
        [
          '२. मुहान–देखि–मधेस (Ridge-to-Valley) बायो–इन्जिनियरिङ मोडल',
          'कङ्क्रिटभन्दा पहिरो–गल्छीमा बाँस–अम्रिसो–भेतिभर बायो–इन्जिनियरिङ, माथिल्लो पुनर्भरण क्षेत्रमा सिल्ट–ट्र्याप पोखरी, डढेलो नियन्त्रण र मधेसका ऐतिहासिक पोखरी–सिमसार पुनर्जीवनलाई एकीकृत गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'माथिल्लो जलाधारमा बायो–इन्जिनियरिङ र पुनर्भरण पोखरी जोड्दा मात्र चुरे–मधेसको पानी र उर्वरता सुरक्षित रहन्छ ।',
    },
    rubric: [
      ['Critiqued fragmented downstream concrete spurs ignoring upstream grazing/fire/excavation.', 'टुक्रे कङ्क्रिट पर्खाल र मुहान समस्या बेवास्ता आलोचना गरिएको ।'],
      ['Advocated Ridge-to-Valley bamboo/vetiver bio-engineering and Terai recharge ponds.', 'मुहान–देखि–मधेस बायो–इन्जिनियरिङ र पुनर्भरण पोखरी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3087',
    subject: 'Urban Climate Adaptation',
    marks: 5,
    sourceTitle: 'National Urban Development Strategy & Urban Heat Island Mitigation',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Urban Heat Islands, Concrete Paving & "Sponge-City" Green Corridors in Nepalese Towns',
      question:
        'Wall-to-wall concrete paving, disappearing *Pokharis* (traditional ponds), and loss of urban tree canopies have triggered severe Urban Heat Islands and flash street flooding in Kathmandu, Birgunj, and Nepalgunj. Apply "Sponge-City" design principles.',
      introduction:
        'Sealing every square meter of city ground under asphalt prevents rainwater from soaking into aquifers—causing dry summer wells alongside knee-deep monsoon street floods.',
      sections: [
        [
          '1. Causes of Urban Flash Flooding & Heat Islands',
          'Municipal footpaths sealed with impermeable concrete, encroached *Rajkulos*/ponds, and dark rooftops absorb lethal summer heat (exceeding 42°C+ in western Terai) while sending 100% of monsoon rain surging into clogged storm drains.',
        ],
        [
          '2. Applying Sponge-City & Heritage Water Infrastructure',
          'Mandate permeable interlocking paver blocks on municipal parking lots and walkways, restore historic *Hitis*, *Pokharis*, and sunken recharge pits (*Akashe Pani Sankalan*) under building codes, and enforce green shaded tree corridors along city avenues and public schools.',
        ],
      ],
      conclusion:
        'Permeable sidewalks, revived *Pokharis*, and shaded avenue trees turn concrete cities into cool, flood-absorbing Sponge Cities.',
    },
    ne: {
      title: 'सहरी ताप टापु (Heat Island), ढलान प्रकोप र "स्पन्ज सिटी" (Sponge City) हरित करिडोर',
      question:
        'अत्यधिक ढलान–कालोपत्रे, पोखरी अतिक्रमण र रुख कटानले काठमाडौँदेखि नेपालगन्जसम्म सहरी गर्मी (Heat Island) र आकस्मिक डुबान बढाएको छ । "स्पन्ज सिटी" सिद्धान्तअनुसार सहरी जल–ताप व्यवस्थापन उपाय लेख्नुहोस् ।',
      introduction:
        'सहरको जमिन पूरै सिमेन्टले छोप्दा आकाशे पानी जमिनभित्र पस्न नपाएर एकातिर इनार सुक्छन् भने अर्कोतिर सानो वर्षामै सडक खोला बन्छन् ।',
      sections: [
        [
          '१. सहरी डुबान र अत्यधिक गर्मीका कारण',
          'पानी नसोस्ने ढलान फुटपाथ, ऐतिहासिक पोखरी र राजकुलो अतिक्रमण तथा हरियाली विनाशले तराईमा ४२°C+ तापक्रम र सहरमा डुबान निम्त्याएको छ ।',
        ],
        [
          '२. स्पन्ज सिटी र परम्परागत जल–संरचना पुनर्जीवन',
          'सडकपेटी र पार्किङमा पानी सोस्ने छिद्रयुक्त ब्लक (Permeable Pavers) अनिवार्य गर्ने, ऐतिहासिक ढुङ्गेधारा–पोखरी र आकासे पानी पुनर्भरण खाडल घर नक्सामा जोड्ने तथा छायादार सहरी वृक्ष–करिडोर विकास गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'छिद्रयुक्त फुटपाथ, पोखरी–पुनर्भरण खाडल र हरित वृक्ष–करिडोरले सहरलाई शीतल र बाढी–उत्थानशील बनाउँछन् ।',
    },
    rubric: [
      ['Linked impermeable concrete paving and lost Pokharis to urban heat and flash floods.', 'ढलान सतह र पोखरी विनाशसँग गर्मी र सहरी डुबान जोडिएको ।'],
      ['Applied Sponge-City permeable pavers, rainwater recharge pits, and avenue tree canopies.', 'स्पन्ज सिटी छिद्रयुक्त ब्लक, पुनर्भरण खाडल र वृक्ष–करिडोर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3088',
    subject: 'Circular Economy & Plastic Governance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Plastic Ban Implementation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Moving Beyond Failed Plastic Bans to Circular Economy & Extended Producer Responsibility (EPR)',
      question:
        'Nepal banned thin plastic bags under 40 microns multiple times—yet markets remain flooded with disposable wrappers and PET bottles clogging drains and rivers. Explain why municipal retail raids fail and how Extended Producer Responsibility (EPR) creates circularity.',
      introduction:
        'Banning end-user plastic bags while leaving beverage corporations and packaging producers unaccountable pushes all waste costs onto struggling municipalities.',
      sections: [
        [
          '1. Why Retail Bag Bans Fail Repeatedly',
          'Lacking cheap cloth/jute packaging substitutes, enforcement inspectors target street vegetable sellers briefly after announcements before porous border smuggled polybags and multi-layer snack sachets return.',
        ],
        [
          '2. Enforcing EPR & Deposit-Return Circular Models',
          'Under Environment Protection Act 2076 rules, legally mandate *Extended Producer Responsibility (EPR)* requiring beverage bottlers and FMCG snack importers to finance take-back recycling quotas and Deposit-Return refunds (Rs. 2–5 per PET bottle); invest in domestic cloth/paper packaging SMEs and co-process non-recyclable multi-layer plastics safely in cement kilns.',
        ],
      ],
      conclusion:
        'Binding corporate EPR targets, PET deposit-return schemes, and affordable eco-alternatives replace symbolic bag bans with circular recycling.',
    },
    ne: {
      title: 'असफल प्लास्टिक प्रतिबन्धबाट चक्रीय अर्थतन्त्र र उत्पादकको विस्तारित दायित्व (EPR) तर्फ',
      question:
        '४० माइक्रोनमुनिका प्लास्टिक प्रतिबन्ध बारम्बार कागजमै सीमित भई नाला र नदीमा प्लास्टिक थुप्रिने समस्या विश्लेषण गर्दै उत्पादकको विस्तारित दायित्व (EPR) र चक्रीय अर्थतन्त्र मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'ठुला पेय र प्याकेजिङ उत्पादकलाई फोहोर संकलनको जिम्मेवारी नदिई खुद्रा तरकारी पसलमा मात्र छापा मार्दा प्लास्टिक समस्या कहिल्यै समाधान हुँदैन ।',
      sections: [
        [
          '१. खुद्रा प्लास्टिक प्रतिबन्ध दोहोरिएर असफल हुनाका कारण',
          'सस्तो कपडा–जुटकप र विकल्प अभाव, बहु–तह चाउचाउ प्याकेटको अनियन्त्रित उत्पादन र खुला सीमाबाट सस्तो पोलिथिन भित्रिनु ।',
        ],
        [
          '२. EPR र डिपोजिट–रिटर्न चक्रीय प्रणाली',
          'वातावरण संरक्षण ऐन २०७६ बमोजिम पेय पदार्थ र FMCG उत्पादकलाई *विस्तारित उत्पादक दायित्व (EPR)* अन्तर्गत बोतल–प्याकेट फिर्ता र पुनःचक्रण कोटा अनिवार्य गर्ने, PET बोतलमा धरौटी फिर्ता लागू गर्ने र पुनःचक्रण नहुने प्लास्टिक सिमेन्ट भट्टामा सुरक्षित प्रयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बाध्यकारी EPR दायित्व, PET धरौटी फिर्ता र सस्तो विकल्प प्रवर्द्धनले चक्रीय फोहोर अर्थतन्त्र निर्माण गर्दछन् ।',
    },
    rubric: [
      ['Critiqued short-lived retail bans missing border imports, snack sachets, and cheap alternatives.', 'खुद्रा छापा असफलता र बहु–तह प्याकेट/विकल्प अभाव औँल्याइएको ।'],
      ['Proposed binding corporate EPR quotas, PET deposit-return, and cement-kiln co-processing.', 'बाध्यकारी EPR, PET धरौटी फिर्ता र सिमेन्ट भट्टा प्रयोग सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3089',
    subject: 'Hazardous Waste & Tech Governance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & E-Waste Management',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Managing Nepal’s Growing E-Waste Crisis: Heavy-Metal Hazards & Informal Scrap Integration',
      question:
        'Rapid smartphone, laptop, solar-inverter, and EV adoption is generating thousands of tons of toxic electronic waste (lead, mercury, lithium)—often burned openly by informal *Kabadi* scrap workers. Design a safe formal e-waste collection and recycling chain.',
      introduction:
        'Toxic e-waste dumped in municipal landfills or acid-leached in backyard scrap yards poisons groundwater and workers’ lungs while losing valuable copper and rare metals.',
      sections: [
        [
          '1. Environmental & Health Hazards of Informal E-Waste Dumping',
          'Informal *Kabadi* collectors extract copper wire by burning PVC insulation openly—releasing carcinogenic dioxins and heavy-metal runoff into Bagmati tributaries while discarded lead-acid solar batteries leak toxins.',
        ],
        [
          '2. Integrating *Kabadi* Networks Into Licensed E-Waste Hubs',
          'Enact binding e-waste EPR rules requiring electronics/solar/EV importers to fund authorized collection centers; partner with rather than displace informal *Kabadi* workers by supplying protective gear and paying fair buy-back rates for intact PCBs/batteries routed to licensed material-recovery plants.',
        ],
      ],
      conclusion:
        'Formalizing *Kabadi* collectors through EPR-funded take-back hubs turns hazardous e-waste into safe urban mining.',
    },
    ne: {
      title: 'बढ्दो विद्युतीय फोहोर (E-Waste) सङ्कट: भारी धातुको खतरा र कबाडी सञ्जालको समायोजन',
      question:
        'स्मार्टफोन, ल्यापटप, सोलार ब्याट्री र EV प्रयोग बढेसँगै उत्पन्न विषाक्त ई–वेस्ट (सिसा, पारो, लिथियम) खुला आगोमा बाल्ने अनौपचारिक अभ्यासको जोखिम औँल्याउँदै सुरक्षित ई–वेस्ट संकलन र पुनःचक्रण प्रणाली प्रस्तुत गर्नुहोस् ।',
      introduction:
        'ई–वेस्टलाई सामान्य फोहोरसँगै फाल्दा वा खुला रूपमा जलाउँदा क्यान्सरजन्य रसायन र भारी धातुले पानी र श्रमिकको स्वास्थ्यमा गम्भीर क्षति पुर्‍याउँछ ।',
      sections: [
        [
          '१. अनौपचारिक ई–वेस्ट विसर्जनका जोखिम',
          'तामा निकाल्न तार जलाउँदा निस्कने विषाक्त डाइअक्सिन धुवाँ तथा सोलार–गाडीका पुराना ब्याट्रीबाट चुहिने सिसा–एसिडले भूमिगत पानी र नदी दूषित बनाइरहेको छ ।',
        ],
        [
          '२. कबाडी सञ्जाल समायोजन र इजाजतप्राप्त रिसाइक्लिङ केन्द्र',
          'इलेक्ट्रोनिक्स–सोलार आयातकर्तामा ई–वेस्ट EPR अनिवार्य गर्ने, अनौपचारिक कबाडी श्रमिकलाई नविस्थापित गरी सुरक्षा उपकरण र उचित खरिद दरसहित अधिकृत ई–वेस्ट संकलन र वैज्ञानिक प्रशोधन केन्द्रमा जोड्ने ।',
        ],
      ],
      conclusion:
        'EPR द्वारा वित्तपोषित संकलन केन्द्रमा कबाडी सञ्जाललाई सुरक्षित रूपमा जोड्दा ई–वेस्ट विषाक्त जोखिमबाट बहुमूल्य स्रोतमा बदलिन्छ ।',
    },
    rubric: [
      ['Highlighted dioxin/lead-acid toxins from open PVC burning and landfill dumping.', 'खुला दहनको डाइअक्सिन र सिसा–एसिड विषाक्तता पहिचान गरिएको ।'],
      ['Proposed e-waste EPR mandates integrating formal-protected Kabadi collectors.', 'ई–वेस्ट EPR र सुरक्षित कबाडी समायोजन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3090',
    subject: 'Sanitation Engineering & Municipal Finance',
    marks: 5,
    sourceTitle: 'Solid Waste Management Act 2068 & Sanitary Landfill Standards',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Municipal Solid Waste Science: Preventing Toxic Leachate & Landfill Methane Fires',
      question:
        'From Sisdol/Bancharedanda to Pokhara and Biratnagar, unsegregated dumping turns Nepalese landfills into toxic leachate leaks and neighborhood protest flashpoints. Explain the science of source segregation, leachate treatment, and composting.',
      introduction:
        'Trying to solve municipal garbage simply by trucking mixed wet-and-dry waste to a neighboring rural valley guarantees endless landfill blockades.',
      sections: [
        [
          '1. Why Unsegregated Dumping Fails Chemically & Socially',
          'Because ~60%–65% of Nepalese household trash is wet organic kitchen waste, burying it mixed with plastics creates anaerobic methane pockets (sparking fires) and acidic toxic *leachate* poisoning rural streams—enraging host communities.',
        ],
        [
          '2. Source Segregation, Decentralized Composting & Engineered Landfills',
          'Enforce strict *two-bin household segregation* (*Kuhine / Nakuhine*) via differentiated municipal pickup days; convert wet organics locally into municipal compost/biogas in neighborhood plants (slashing truck haulage 60%); and allow only inert residues into lined sanitary landfills equipped with leachate treatment lagoons.',
        ],
      ],
      conclusion:
        'Neighborhood composting of wet organics cuts landfill volume 60%+ while protecting downstream water and host-community trust.',
    },
    ne: {
      title: 'फोहोरमैला व्यवस्थापन विज्ञान: विषाक्त लिचेट (Leachate) र ल्यान्डफिल ग्यास आगो नियन्त्रण',
      question:
        'सिसडोल/बन्चरेडाँडादेखि अन्य सहरसम्म कुहिने र नकुहिने फोहोर मिसाएर फाल्दा लिचेट चुहावट, मिथेन आगो र स्थानीय अवरोध दोहोरिएका छन् । स्रोतमा वर्गीकरण, कम्पोस्ट र वैज्ञानिक ल्यान्डफिल समाधान लेख्नुहोस् ।',
      introduction:
        'सबै फोहोर एउटै गाडीमा कोचेर अरू पालिकाको खोल्सामा थुपार्ने परम्परा प्राविधिक र सामाजिक दुवै दृष्टिले असफल भइसकेको छ ।',
      sections: [
        [
          '१. अवर्गीकृत डम्पिङको रासायनिक र सामाजिक विफलता',
          'नेपाली घरायसी फोहोरको ~६०–६५% जैविक कुहिने भएकाले प्लास्टिकसँग मिसाई पुर्दा मिथेन आगो लाग्ने र विषाक्त लिचेट खोलामा बगेर स्थानीय बस्ती आन्दोलित हुने गर्दछन् ।',
        ],
        [
          '२. स्रोत वर्गीकरण, विकेन्द्रित कम्पोस्ट र सेनेटरी ल्यान्डफिल',
          'घरदैलोमै कुहिने–नकुहिने दुई बाल्टिन प्रणाली र फरक दिन संकलन अनिवार्य गर्ने, कुहिने फोहोरलाई वडामै कम्पोस्ट/बायोग्यास बनाउने र बाँकी निष्क्रिय अवशेष मात्र लिचेट प्रशोधन पोखरी भएको वैज्ञानिक सेनेटरी ल्यान्डफिलमा पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'घर–वडास्तरमै कुहिने फोहोर कम्पोस्टिङ गर्दा ल्यान्डफिल चाप ६०% घटेर लिचेट र विवाद दुवै अन्त्य हुन्छन् ।',
    },
    rubric: [
      ['Linked ~60–65% wet organic share to anaerobic methane fires and toxic leachate pollution.', '६०–६५% जैविक फोहोर मिसाइबाट मिथेन र विषाक्त लिचेट बग्ने स्पष्ट गरिएको ।'],
      ['Mandated two-bin segregation, decentralized composting/biogas, and leachate-lined landfills.', 'दुई–बाल्टिन वर्गीकरण, विकेन्द्रित कम्पोस्ट र लिचेट प्रशोधन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3091',
    subject: 'Air Quality & Transport Regulation',
    marks: 5,
    sourceTitle: 'Environment Protection Standards & Kathmandu Air Quality Management Plan',
    sourcePath: ECON_PDF,
    en: {
      title: 'Enforcing Vehicle Emission Standards (Euro VI), Tamper-Proof Green Stickers & Fleet Scrappage',
      question:
        'Kathmandu Valley and Terai industrial towns regularly rank among the world’s most polluted cities during winter inversions—driven heavily by aging smoky diesel trucks, buses, and fraudulent "Green Sticker" inspections. Propose decisive vehicular air-quality enforcement.',
      introduction:
        'A single poorly maintained smoky diesel truck or microbus emits particulate soot equivalent to dozens of compliant vehicles.',
      sections: [
        [
          '1. Causes of Failed Vehicular Emission Control',
          'Outdated Euro III fuel/import standards allow dirty engines into Nepal, manual roadside emission inspections issue fake "Green Stickers" (*Harit Sticker*) without calibrated opacity meters, and Nepal lacks an enforced vehicle-scrappage or catalytic-retrofitting policy beyond arbitrary 20-year taxi bans.',
        ],
        [
          '2. Euro-VI Transition, Digital Testing & Clean Fleet Scrap Incentives',
          'Enforce Euro-VI equivalent vehicle import and NOC fuel standards; digitize automated camera-linked chassis dynamometer testing centers issuing tamper-proof QR Green Stickers; and replace arbitrary age-bans with *emission-measured retirement + electric-conversion subsidies* for aging public buses and brick-carrying tippers.',
        ],
      ],
      conclusion:
        'Euro-VI standards, automated QR emission testing, and electric-bus scrappage rebates tackle Nepal’s deadliest urban PM2.5 source.',
    },
    ne: {
      title: 'युरो–६ सवारी प्रदूषण मापदण्ड, नक्कली हरित स्टिकर नियन्त्रण र पुराना सवारी विस्थापन',
      question:
        'हिउँदमा काठमाडौँ र तराईका सहर विश्वकै प्रदूषित सूचीमा पुग्नुपछाडि धुवाँ फाल्ने पुराना डिजेल सवारी र फितलो हरित स्टिकर जाँच मुख्य कारक छन् । वैज्ञानिक सवारी प्रदूषण नियन्त्रण उपाय लेख्नुहोस् ।',
      introduction:
        'मर्मत नभएका धुवाँ फाल्ने बस, ट्रक र टिपरले सहरको विषाक्त PM2.5 प्रदूषणमा ठुलो हिस्सा ओगट्दछन् ।',
      sections: [
        [
          '१. सवारी प्रदूषण नियमनका कमजोरी',
          'युरो–६ मापदण्ड ढिलाइ, क्यालिब्रेटेड मेसिनबिनै भ्रष्टाचारबाट जारी हुने कागजी हरित स्टिकर तथा उमेरमात्र हेर्ने २०–वर्षे प्रतिबन्ध तर वास्तविक धुवाँ परीक्षण र स्क्र्याप नीति नहुनु ।',
        ],
        [
          '२. युरो–६, डिजिटल परीक्षण र विद्युतीय रूपान्तरण सहुलियत',
          'सवारी आयात र इन्धनमा युरो–६ कडाइ गर्ने, सीसीटीभी र स्वचालित उपकरणबाट QR–युक्त प्रामाणिक हरित स्टिकर परीक्षण केन्द्र चलाउने तथा पुराना डिजेल बस–टिपर स्क्र्याप वा विद्युतीय रूपान्तरण गर्दा सहुलियत अनुदान दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'युरो–६ मानक, डिजिटल QR प्रदूषण जाँच र विद्युतीय बस प्रतिस्थापन प्रोत्साहनले सहरी वायु स्वच्छ बनाउँछन् ।',
    },
    rubric: [
      ['Critiqued outdated import standards, bogus manual Green Stickers, and blind 20-yr rules.', 'युरो ढिलाइ, नक्कली हरित स्टिकर र उमेर–केन्द्रित नियम आलोचना गरिएको ।'],
      ['Proposed Euro-VI, automated camera-linked QR emission tests, and electric fleet rebates.', 'युरो–६, स्वचालित QR परीक्षण र विद्युतीय रूपान्तरण सहुलियत सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3092',
    subject: 'Household Energy & Public Health',
    marks: 5,
    sourceTitle: 'NDHS Cooking Fuel Data & Clean Cooking Alliance Nepal',
    sourcePath: ECON_PDF,
    en: {
      title: 'Tackling Indoor Air Pollution From Biomass *Chulos*: Health Burden & Electric Cooking',
      question:
        'Over half of rural Nepalese households still cook over indoor firewood and dung *Chulos*, inflicting severe COPD/lung disease on women and infants while imported LPG drains billions. Analyze economic barriers to clean electric induction cooking.',
      introduction:
        'Replacing smoky biomass stoves with Nepalese hydropower cooking simultaneously saves mothers’ lungs, cuts forest degradation, and slashes LPG imports.',
      sections: [
        [
          '1. Health Toll & Barriers to Induction Switching',
          'Indoor PM2.5 smoke drives high chronic obstructive pulmonary disease (COPD) among rural Nepalese women; meanwhile, weak 5-amp household wiring, fragile rural transformers tripping during dinner hours, and upfront induction-cookware costs stall adoption despite affordable hydro.',
        ],
        [
          '2. Targeted Clean-Cooking Transition Package',
          'Upgrade rural household meters and village transformers to 15–30A cooking capacity via AEPC/NEA capital grants; gradually redirect untargeted blanket LPG subsidies toward *tiered clean-cooking electricity rebates* and municipal zero-interest induction-cookware bundles for low-income MPI households.',
        ],
      ],
      conclusion:
        'Redirecting LPG subsidies into 15A rural wiring upgrades and induction starter kits brings clean hydro into village kitchens.',
    },
    ne: {
      title: 'दाउरा–गुइँठा चुलोबाट हुने घरभित्रको वायु प्रदूषण: स्वास्थ्य क्षति र विद्युतीय चुलो अर्थशास्त्र',
      question:
        'ग्रामीण नेपालका आधाभन्दा बढी घरमा अझै दाउरा–गुइँठाको धुवाँले महिलामा दम (COPD) र बाल निमोनिया बढाइरहेको छ भने सहरमा आयातित एलपी ग्यासले मुद्रा बाहिरिँदै छ । विद्युतीय चुलो रूपान्तरणका अवरोध र उपाय लेख्नुहोस् ।',
      introduction:
        'स्वदेशी जलविद्युत्‌बाट भान्सा विद्युतीकरण गर्दा एकैसाथ महिला स्वास्थ्य सुधार, वन संरक्षण र एलपी ग्यास आयात प्रतिस्थापन हुन्छ ।',
      sections: [
        [
          '१. स्वास्थ्य हानि र इन्डक्सन विस्तारका अवरोध',
          'घरभित्रको धुवाँले महिलामा दम र बालबालिकामा श्वासप्रश्वास रोग निम्त्याएको छ; तर गाउँमा ५–एम्पियर कमजोर मिटर, बेलुकाको लोडले ट्रान्सफर्मर जल्ने र भाँडा–चुलोको सुरुवाती लागत बाधक बनेका छन् ।',
        ],
        [
          '२. लक्षित स्वच्छ भान्सा रूपान्तरण प्याकेज',
          'AEPC र प्राधिकरणमार्फत ग्रामीण घरमा १५–३० एम्पियर क्षमता र ट्रान्सफर्मर स्तरोन्नति गर्ने, एलपी ग्यासमा दिइने अनुदान क्रमशः विपन्न घरलाई निःशुल्क/किस्ताबन्दी इन्डक्सन चुलो–भाँडा सेट र सस्तो भान्सा विद्युत् दरमा रूपान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '१५–एम्पियर ग्रामीण मिटर स्तरोन्नति र ग्यास अनुदानको इन्डक्सन रूपान्तरणले गाउँका भान्सा धुवाँमुक्त बनाउँछन् ।',
    },
    rubric: [
      ['Linked biomass indoor smoke to women’s COPD and 5A wiring/transformer bottlenecks.', 'दाउरा धुवाँको स्वास्थ्य हानि र ५–एम्पियर/ट्रान्सफर्मर अवरोध पहिचान गरिएको ।'],
      ['Recommended 15-30A grid upgrades and shifting LPG subsidies into induction kits/tariffs.', '१५–३० एम्पियर स्तरोन्नति र ग्यास अनुदान इन्डक्सनमा सार्न सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3093',
    subject: 'Wildlife Conservation & Coexistence',
    marks: 10,
    sourceTitle: 'National Parks and Wildlife Conservation Act 2029 & Tiger Census',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Mitigating Human–Wildlife Conflict Around Chitwan, Bardiya & Mid-Hill Corridors',
      question:
        'Nepal tripled its wild tiger population (reaching 355) and boosted rhino numbers—yet escalating tiger, elephant, leopard, and monkey conflicts injure villagers and wreck crops, sparking local hostility against conservation. Design a sustainable coexistence strategy.',
      introduction:
        'Conservation collapses politically if rural farmers bear deadly nocturnal risks and crop ruin while urban elites celebrate global wildlife trophies.',
      sections: [
        [
          '1. Rising Conflict Hotspots & Compensation Delays',
          'Growing predator numbers inside fragmented Terai parks alongside uncultivated mid-hill scrublands push tigers, elephants, and monkeys (*Rhesus/Langur*) into buffer-zone homes and fields; meanwhile, slow underfunded wildlife-damage compensation claims leave bereaved families bitter.',
        ],
        [
          '2. Science-Based Coexistence & Local Economic Stewardship',
          'Maintain wide *prey-rich wildlife corridors* (Terai Arc Landscape) with dedicated highway underpasses/overpasses so tigers and elephants move safely without entering villages; deploy solar electric fences, early-warning elephant sensors, and rapid-response rescue units; and institute *instant 15-day mobile-wallet wildlife relief payouts* alongside shifting buffer-zone crops to unpalatable high-value turmeric, ginger, mentha, and lemon grass.',
        ],
      ],
      conclusion:
        'Safe highway wildlife crossings, instant 15-day damage relief, and elephant-resistant buffer-zone cash crops preserve coexistence.',
    },
    ne: {
      title: 'मानव–वन्यजन्तु द्वन्द्व न्यूनीकरण: बाघ–गैँडा संरक्षण सफलता र स्थानीय सहअस्तित्व',
      question:
        'बाघको सङ्ख्या तेब्बर (३५५) र गैँडा बढ्नु नेपालको गौरव भए पनि चितवन, बर्दिया र पहाडी बस्तीमा बाघ, हात्ती, चितुवा र बाँदरको आक्रमण–बाली क्षतिले संरक्षणप्रति स्थानीय आक्रोश बढेको छ । दिगो सहअस्तित्व रणनीति लेख्नुहोस् ।',
      introduction:
        'संरक्षणको भार स्थानीय गरिब किसानले ज्यान र बाली गुमाएर व्यहोर्नुपर्ने अवस्था रहेसम्म दीर्घकालीन वन्यजन्तु संरक्षण टिक्दैन ।',
      sections: [
        [
          '१. द्वन्द्वका कारण र राहत ढिलासुस्ती',
          'बासस्थान खण्डीकरण, निकुञ्जभित्र आहारा प्रजाति सन्तुलन अभाव र पहाडका बाँझो झाडीमा चितुवा–बाँदर वृद्धि मुख्य कारक हुन् भने क्षतिपूर्ति राहत पाउन महिनौँ लाग्ने झन्झटले आक्रोश बढाएको छ ।',
        ],
        [
          '२. वैज्ञानिक करिडोर, छिटो राहत र वैकल्पिक बाली रणनीति',
          'राजमार्गमा वन्यजन्तु अन्डरपास–ओभरपाससहित आहारा–युक्त जैविक करिडोर जोगाउने, हात्ती पूर्वसूचना सेन्सर र सौर्य विद्युतीय बार जडान गर्ने, क्षतिपूर्ति १५ दिनभित्रै सिधै मोबाइल खातामा पुर्‍याउने तथा मध्यवर्ती क्षेत्रमा हात्तीले नखाने बेसार, अदुवा, कागती घाँस खेती प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित राजमार्ग वन्यजन्तु करिडोर, १५ दिने छिटो क्षतिपूर्ति र वन्यजन्तु–अरुचिकर नगदे बालीले संरक्षण र जनजीवन सँगै जोगाउँछन् ।',
    },
    rubric: [
      ['Balanced 355 tiger conservation triumph against rising human deaths, crop raids, and slow relief.', '३५५ बाघ संरक्षण उपलब्धि र मानव–बाली क्षति/ढिलो राहत सन्तुलन गरिएको ।'],
      ['Proposed wildlife underpasses, 15-day fast payouts, sensors, and unpalatable buffer crops.', 'अन्डरपास, १५ दिने छिटो राहत, सेन्सर र बेसार–अदुवा वैकल्पिक बाली सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3094',
    subject: 'Wetland Ecology & Conservation',
    marks: 5,
    sourceTitle: 'National Wetland Policy 2069 & Nepal’s 10 Ramsar Sites',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Protecting Nepal’s Ramsar Wetlands (Phewa, Koshi Tappu, Ghodaghodi) From Siltation & Shrinkage',
      question:
        'All ten of Nepal’s Ramsar Wetlands of International Importance—from Pokhara’s Phewa Lake and Terai’s Koshi Tappu/Ghodaghodi to high-altitude Rara/Gosaikunda—face aggressive siltation, invasive water hyacinth, sewage, and real-estate encroachment. Outline conservation fixes.',
      introduction:
        'Wetlands act as natural flood sponges, migratory-bird sanctuaries, and groundwater rechargers—yet municipalities often treat them as dumping grounds or prime land plots.',
      sections: [
        [
          '1. Multi-Front Threats to Wetlands',
          'Unplanned hill road debris accelerates rapid siltation shrinking Phewa Lake’s surface area, untreated hotel/urban sewers trigger eutrophication and invasive *Jalkumbhi* (water hyacinth) blooms, and blurred cadastral boundaries encourage land encroachment.',
        ],
        [
          '2. Catchment Stabilization & Legal Boundary Demarcation',
          'Enforce permanent GPS-pillar wetland boundary demarcation clearing illegal encroachments (Supreme Court Phewa orders), trap upstream hillside silt via check-dams and bio-engineering before streams enter lakes, divert urban sewage strictly to DEWATS/treatment plants, and share eco-boating/birdwatching fees with local wetland user groups.',
        ],
      ],
      conclusion:
        'Catchment silt-trapping, sewage diversion, and firm cadastral boundary enforcement rescue Nepal’s Ramsar wetlands.',
    },
    ne: {
      title: 'नेपालका रामसार सिमसार क्षेत्र (फेवा, कोशी टप्पु, घोडाघोडी) को अतिक्रमण र संरक्षण',
      question:
        'नेपालका १० वटा अन्तर्राष्ट्रिय महत्त्वका रामसार सिमसार क्षेत्रहरू अनियन्त्रित पहिरो–गेग्रान, जलकुम्भी झार, सहरी ढल र जग्गा अतिक्रमणले खुम्चिँदै गएका छन् । सिमसार पुनर्जीवनका कानुनी र पारिस्थितिक उपाय लेख्नुहोस् ।',
      introduction:
        'बाढी सोस्ने, भूमिगत पानी रिचार्ज गर्ने र जैविक विविधता धान्ने सिमसार क्षेत्र मासिँदा पर्यावरण र पर्यटन दुवै सङ्कटमा पर्दछन् ।',
      sections: [
        [
          '१. सिमसार क्षेत्रमाथिका प्रमुख खतरा',
          'माथिल्लो तटीय सडक खनाइको गेग्रानले फेवाताल पुरिनु, होटल–सहरको ढलले जलकुम्भी (Eutrophication) फैलिनु र सिमसार सिमाना अतिक्रमण भई प्लटिङ गरिनु ।',
        ],
        [
          '२. जलाधार संरक्षण र सिमाना कडाइ उपाय',
          'सर्वोच्च अदालतको आदेशअनुरूप सिमसारको स्पष्ट GPS पिलर सिमाङ्कन गरी अतिक्रमण हटाउने, मुहान खोलामा सिल्ट–ट्र्याप बाँध बनाई गेग्रान रोक्ने, ढल अलग प्रशोधन केन्द्रमा पठाउने र चरा–नौका पर्यटन आय स्थानीय समुदायसँग बाँडफाँट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मुहान गेग्रान नियन्त्रण, ढल विस्थापन र अतिक्रमण मुक्त सिमानाले नेपालका रामसार सिमसार जोगाउँछन् ।',
    },
    rubric: [
      ['Diagnosed upstream road siltation, untreated sewage/water hyacinth, and cadastral encroachment.', 'सडक गेग्रान, ढल–जलकुम्भी र जग्गा अतिक्रमण पहिचान गरिएको ।'],
      ['Proposed GPS demarcation enforcement, upstream silt traps, sewage diversion, and local co-benefits.', 'सिमाङ्कन कडाइ, सिल्ट–ट्र्याप, ढल प्रशोधन र सामुदायिक लाभ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3095',
    subject: 'Mountain Hydrology & Water Access',
    marks: 5,
    sourceTitle: 'ICIMOD Springshed Revival (*Mul Suraksha*) Studies',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Drying Mid-Hill Springs (*Mul Suraksha*): Hydrogeological Recharge & Local Water Security',
      question:
        'Over 30%–40% of traditional stone spouts and hillside springs (*Mul/Dhara*) across mid-hill Nepal are drying up—forcing rural women to walk hours or driving entire villages to abandon hill settlements. Explain springshed revival (*Mul Suraksha*) science.',
      introduction:
        'Pumping expensive river-lift water uphill fails when local villages ignore the natural mountain aquifers feeding their ancestral springs.',
      sections: [
        [
          '1. Causes of Mid-Hill Spring Depletion',
          'Unscientific excavator road-cutting slices open subterranean water-bearing rock fractures draining aquifers prematurely, alongside declining gentle winter rain and replacement of broad-leaf *Uttis/Oak* recharge forests with thirsty invasive pines.',
        ],
        [
          '2. Science-Based Springshed Revival (*6-Step Protocol*)',
          'Map each spring’s *hydrogeological recharge zone* (often sitting on the opposite slope ridge above the spring); dig staggered contour trenches and recharge ponds (*Pokharis*) inside the recharge zone; replace pine monocultures with deep-rooted native broad-leaf trees (*Chilaune/Katus/Oak*); and enforce strict no-dig buffers around spring eyes (*Muhans*).',
        ],
      ],
      conclusion:
        'Contour recharge trenches, native broad-leaf reforestation, and hydrogeological mapping revive dying hill springs at a fraction of river-lift costs.',
    },
    ne: {
      title: 'पहाडी पानीका मुहान सुक्ने समस्या (मूल संरक्षण / Springshed Revival) र जल–सुरक्षा',
      question:
        'मध्यपहाडी क्षेत्रका ३०–४०% परम्परागत पानीका मुहान र धारा सुक्दा पहाडी बस्ती नै विस्थापित हुने अवस्था आएको छ । भू–जलविज्ञानमा आधारित "मूल संरक्षण" (Springshed Revival) को वैज्ञानिक उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'तल नदीबाट महँगो बिजुली खर्चेर पानी तान्नुभन्दा डाँडाको प्राकृतिक जल–भण्डार रिचार्ज गरी सुकेका मुहान ब्युँताउनु दिगो र सस्तो उपाय हो ।',
      sections: [
        [
          '१. पहाडी मुहान सुक्नुका कारण',
          'जथाभाबी डोजर खनाइले जमिनमुनिको जल–नसा काटिनु, हिउँदे सिमसिमे झरी घट्नु र पानी जोगाउने चौडापाते जङ्गलको सट्टा सल्लो जस्ता रुख बढ्नु ।',
        ],
        [
          '२. वैज्ञानिक मूल संरक्षण (पुनर्भरण) विधि',
          'प्रत्येक मुहानको *भू–जल पुनर्भरण क्षेत्र* (Recharge Zone) पहिचान गरी डाँडामा रिचार्ज खाडल र पोखरी खन्ने, सल्लो हटाएर कटुस–चिलाउने–बाँझजस्ता चौडापाते बिरुवा लगाउने तथा मुहान वरिपरि सडक खन्न निषेध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'रिचार्ज पोखरी, चौडापाते वृक्षरोपण र डोजर–निषेधित मुहान क्षेत्रले पहाडी गाउँको पिउने पानी पुनःजीवित गर्दछन् ।',
    },
    rubric: [
      ['Explained road-cut aquifer rupture, winter rain drop, and pine vs broad-leaf impacts.', 'डोजरले जल–नसा काटिने, हिउँदे वर्षा र वनस्पतिको असर स्पष्ट गरिएको ।'],
      ['Detailed recharge-zone mapping, contour trenches/Pokharis, and broad-leaf reforestation.', 'पुनर्भरण क्षेत्र पहिचान, रिचार्ज खाडल/पोखरी र चौडापाते रोपण सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3096',
    subject: 'Seismic Resilience & Rural Housing',
    marks: 5,
    sourceTitle: 'National Building Code & West Nepal Seismic Risk Studies',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Seismic Gap in Western Nepal: Sustaining Rural Stone-Mud Retrofitting Beyond Post-Quake Relief',
      question:
        'Seismologists warn of huge accumulated tectonic strain across Nepal’s western seismic gap (Karnali–Sudurpashchim)—exposed vividly by the 2023 Jajarkot–Rukum earthquake where stone-mud houses collapsed overnight. How should Nepal scale preventive rural seismic safety?',
      introduction:
        'Waiting for a magnitude 8.0 quake before pouring billions into emergency tents costs thousands of preventable lives.',
      sections: [
        [
          '1. Failure of Urban-Only Building Codes in Stone-Mud Hills',
          'Modern RCC concrete codes are unaffordable and culturally unsuited to remote Karnali/Sudurpashchim ridges, while heavy unreinforced dry-stone-mud masonry (*Dhungamato*) walls with thick slate roofs collapse instantly during moderate 6.4 shakes.',
        ],
        [
          '2. Affordable Indigenous-Safe Retrofitting & Municipal Enforcement',
          'Train local village masons across high-risk western districts in low-cost earthquake-safe *stone-mud seismic bands* (timber/wire-mesh gabion bands, lighter CGI/insulated roofing, corner bracing); tie local property-tax discounts and concessional housing loans to pre-quake retrofitting; and enforce strict NBC compliance on all rural schools and health posts.',
        ],
      ],
      conclusion:
        'Low-cost timber/wire-mesh seismic banding and trained rural masons make affordable stone-mud homes safe before the next major quake strikes.',
    },
    ne: {
      title: 'पश्चिम नेपालको भूकम्पीय जोखिम: ढुङ्गा–माटोका ग्रामीण घर प्रबलीकरण (Retrofitting) रणनीति',
      question:
        '२०८० को जाजरकोट–रुकुम भूकम्पले पश्चिम नेपालको भूकम्पीय जोखिम र ढुङ्गा–माटोका घरको असुरक्षा छर्लङ्ग पारेको छ । विपद्पछिको राहतभन्दा विपद्अघिको सस्तो ग्रामीण घर प्रबलीकरण अभियान कसरी चलाउने, लेख्नुहोस् ।',
      introduction:
        'शताब्दियौँदेखि संचित पश्चिम नेपालको भूकम्पीय शक्ति विस्फोट हुनुअघि नै ग्रामीण आवास र विद्यालय सुरक्षित नबनाए ठुलो मानवीय क्षति टार्न सकिँदैन ।',
      sections: [
        [
          '१. सहरी सिमेन्ट–संहिता ग्रामीण पहाडमा लागु नहुनु',
          'दुर्गम कर्णाली–सुदूरपश्चिममा महँगो आरसीसी घर असम्भव छ भने विनाकाठ–बन्धनका भारी ढुङ्गा–माटो गारो र स्लेट छानो सामान्य भूकम्पमै भत्किने गर्दछन् ।',
        ],
        [
          '२. सस्तो स्थानीय प्रविधिको प्रबलीकरण र डकर्मी तालिम',
          'स्थानीय काठ वा तारजाली ब्यान्ड (Seismic Banding) र हलुका छानो प्रयोग गरी ढुङ्गा–माटो घर सुरक्षित बनाउने तालिम गाउँका डकर्मीलाई दिने, प्रबलीकरण गर्ने घरलाई पालिका कर छुट–सहुलियत ऋण दिने तथा ग्रामीण विद्यालय–स्वास्थ्य चौकीमा भवन संहिता अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सस्तो काठ–तारजाली बन्धन प्रविधि र प्रशिक्षित स्थानीय डकर्मीले विपद्अघि नै पश्चिम नेपालका गाउँघर सुरक्षित बनाउँछन् ।',
    },
    rubric: [
      ['Referenced western seismic gap / 2023 Jajarkot collapses of unreinforced stone-mud homes.', 'पश्चिमी भूकम्पीय जोखिम र जाजरकोट ढुङ्गा–माटो घर क्षति औँल्याइएको ।'],
      ['Proposed affordable timber/wire-mesh seismic bands, mason training, and school NBC checks.', 'काठ/तारजाली बन्धन, डकर्मी तालिम र विद्यालय भवन संहिता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3097',
    subject: 'Sustainable Rural Roads & Geology',
    marks: 5,
    sourceTitle: 'Local Infrastructure Development Policy & Bio-Engineering Guidelines',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Curbing *Dozer Atanka* (Reckless Excavators) Through Slope Bio-Engineering & Landslide EWS',
      question:
        'Unplanned municipal excavator cuts (*Dozer Atanka*) carving vertical slopes without drains or geological surveys trigger thousands of fatal monsoon landslides across Nepal’s hills. Propose binding engineering and bio-engineering controls.',
      introduction:
        'Opening cheap dirt tracks without drainage channels and retaining vegetation destroys far more farms and lives than the connectivity it creates.',
      sections: [
        [
          '1. Ecological & Fiscal Destruction of Unengineered Rural Cuts',
          'Excavator operators hired by local user committees cut vertical toe-slopes indiscriminately—destabilizing entire hillsides, burying terraced fields, and creating monsoon mudslides that wash away within months.',
        ],
        [
          '2. Mandatory Alignment Audits & Bio-Engineering Stabilization',
          'Prohibit releasing municipal road payments without licensed civil/geotechnical engineer alignment sign-off and IEE screening; require dedicated budget shares (e.g., 15% of rural road contracts) for side-drains, catch-walls, and grass/bamboo bio-engineering slopes; and deploy community rainfall-threshold landslide sensors above vulnerable hillside settlements.',
        ],
      ],
      conclusion:
        'Tying municipal road payments to geotechnical sign-off, side drains, and slope bio-engineering puts an end to destructive *Dozer Atanka*.',
    },
    ne: {
      title: 'अव्यवस्थित डोजर आतङ्क नियन्त्रण: भिरालो बायो–इन्जिनियरिङ र पहिरो पूर्वसूचना प्रणाली',
      question:
        'भू–गर्भीय अध्ययन र नालीबिना खनिने "डोजरे विकास" ले पहाडैभरि पहिरो निम्त्याएर खेतबारी र बस्ती जोखिममा पारेको छ । दिगो ग्रामीण सडक इन्जिनियरिङ र बायो–इन्जिनियरिङ मापदण्ड प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्राविधिक नक्साङ्कन, पानी निकास र वनस्पति संरक्षणबिना डोजर चलाउँदा सडक होइन, वर्षेनी भत्किरहने पहिरो मात्र निर्माण हुन्छ ।',
      sections: [
        [
          '१. प्राविधिक–रहित डोजर कटानका विनाशकारी असर',
          'उपभोक्ता समिति र डोजर चालकको तजबिजमा भिरालो पहाडको फेद ठाडो काट्दा सिंगो पाखो खस्ने र बस्ती बगाउने क्रम तीव्र भएको छ ।',
        ],
        [
          '२. बाध्यकारी भू–प्राविधिक स्वीकृति र बायो–इन्जिनियरिङ',
          'इन्जिनियर–भूगर्भविद्को रेखांकन र IEE बिनाको सडक भुक्तानी रोक्ने, हरेक ग्रामीण सडक बजेटको कम्तीमा १५% नाली र घाँस–बाँस–अम्रिसो बायो–इन्जिनियरिङमा अनिवार्य खर्च गर्ने तथा जोखिमयुक्त बस्तीमा वर्षा–मापक पहिरो पूर्वसूचना सेन्सर जडान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भू–प्राविधिक स्वीकृति, पक्की नाली र १५% बायो–इन्जिनियरिङ नियमले डोजरे विनाश रोकी टिकाउ ग्रामीण सडक बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed vertical un-drained excavator cuts by user committees triggering landslides.', 'नालीबिना ठाडो डोजर कटानबाट पहिरो बढेको पहिचान गरिएको ।'],
      ['Mandated geo-engineer sign-off, 15% drain/bio-engineering earmark, and rainfall EWS.', 'प्राविधिक स्वीकृति, १५% नाली–बायोइन्जिनियरिङ र पहिरो सेन्सर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3098',
    subject: 'Transport Asset Management',
    marks: 5,
    sourceTitle: 'Department of Roads Asset Management & Roads Board Nepal',
    sourcePath: ECON_PDF,
    en: {
      title: 'Asset Management Failure: Prioritizing Road Maintenance Over Unplanned New Track Opening',
      question:
        'Nepal built over 100,000 km of mostly earthen tracks, yet existing strategic highways crumble into potholes because Roads Board Nepal maintenance levies get diverted or underfunded. Analyze lifecycle transport asset management.',
      introduction:
        'Skipping NPR 1 of routine periodic seal-coating forces taxpayers to spend NPR 5–7 rebuilding ruined blacktop roads three years later.',
      sections: [
        [
          '1. Political Bias Toward New Ribbon-Cutting Over Maintenance',
          'Elected representatives favor announcing new dirt roads over funding unglamorous drainage clearing, pothole patching, and bridge-bearing upkeep—while MoF routinely under-transfers fuel-levy collections earmarked for Roads Board Nepal (RBN).',
        ],
        [
          '2. Ring-Fenced Lifecycle Asset Management Reforms',
          'Enforce automatic full transfer of statutory fuel/vehicle maintenance levies straight into RBN’s ring-fenced maintenance fund; adopt digital Road Asset Management Systems (RAMS) prioritizing high-traffic strategic highways (*Mahendra, Mid-Hill, Madan Bhandari*) for timely periodic overlays; and deploy Performance-Based Maintenance Contracts (PBMCs) holding builders accountable for 5-year surface quality.',
        ],
      ],
      conclusion:
        'Ring-fencing RBN fuel levies alongside 5-year Performance-Based Maintenance Contracts protects highway investments.',
    },
    ne: {
      title: 'सडक सम्पत्ति व्यवस्थापन: नयाँ ट्र्याक खोल्नुभन्दा मर्मत–सम्भार र कालोपत्रे जोगाउने प्राथमिकता',
      question:
        'नेपालमा १ लाख किमीभन्दा बढी कच्ची ट्र्याक खनिँदा पनि मुख्य राजमार्गहरू खाल्डाखुल्डीमा बदलिनु र सडक बोर्डको मर्मत कोष पर्याप्त नहुनुका कारण विश्लेषण गर्दै जीवनचक्र मर्मत प्रणाली प्रस्ताव गर्नुहोस् ।',
      introduction:
        'सडक समयमै मर्मत गर्दा १ रुपैयाँले पुग्ने काम बिग्रिएपछि पुनर्निर्माण गर्दा ५–७ रुपैयाँ खर्च हुने हुँदा नियमित मर्मत आर्थिक रूपमा अति महत्त्वपूर्ण छ ।',
      sections: [
        [
          '१. नयाँ उद्घाटन मोह र मर्मत बजेट अपुगता',
          'नेतामा नयाँ कच्ची बाटो शिलान्यासको मोह रहनु तर इन्धन करबाट उठेको सडक मर्मत शुल्क अर्थ मन्त्रालयबाट सडक बोर्ड (RBN) मा पूरा निकासा नहुनु ।',
        ],
        [
          '२. सुरक्षित मर्मत कोष र नतिजा–आधारित ठेक्का (PBMC)',
          'सडक मर्मत शुल्क सिधै RBN को सुरक्षित कोषमा जाने स्वचालित व्यवस्था गर्ने, डिजिटल RAMS बाट मुख्य राजमार्गमा समयमै ओभरले र नाली सफाइ गर्ने तथा निर्माण व्यवसायीलाई कम्तीमा ५ वर्ष सडक टिकाउनुपर्ने PBMC ठेक्का प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित RBN मर्मत कोष र ५–वर्षे PBMC ठेक्काले राष्ट्रिय राजमार्गहरूलाई सधैँ सुरक्षित र खाल्डोरहित राख्दछन् ।',
    },
    rubric: [
      ['Exposed political preference for new dirt tracks and un-transferred RBN fuel levies.', 'नयाँ ट्र्याक मोह र RBN शुल्क पूरा निकासा नहुने समस्या पहिचान गरिएको ।'],
      ['Proposed automatic RBN levy ring-fencing, digital RAMS, and 5-year PBMCs.', 'सुरक्षित RBN कोष, RAMS र ५–वर्षे नतिजा–आधारित मर्मत ठेक्का सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3099',
    subject: 'Urban Mobility & Public Transit',
    marks: 5,
    sourceTitle: 'Kathmandu Valley Sustainable Urban Transport Strategy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Solving Urban Gridlock: Bus Rapid Transit (BRT), Electric Mass Transit & Walkability',
      question:
        'Two-wheelers and private cars clog Kathmandu and regional city arterials while chaotic fragmented microbus cooperatives deliver cramped, unreliable service. Compare Bus Rapid Transit (BRT) vs costly Metro rail and outline practical transit reforms.',
      introduction:
        'Cities escape traffic gridlock not by widening highways endlessly for private cars, but by making electric mass transit faster and safer than a motorbike.',
      sections: [
        [
          '1. Why Unregulated Microbus Syndicates & Metro Dreams Fail',
          'Hundreds of competing tiny *Tempo/Microbuses* clog junctions racing for passengers; simultaneously, multi-billion underground Metro proposals face catastrophic seismic, debt, and 15-year gestation hurdles relative to Nepal’s fiscal scale.',
        ],
        [
          '2. Pragmatic Electric BRT, Cashless Integration & Safe Sidewalks',
          'Dedicate painted/curb-separated express lanes for high-capacity *Electric Bus Rapid Transit (BRT)* corridors along Ring Road and core arterials at ~1/20th of metro costs; consolidate fragmented route syndicates into scheduled unified public–private transit companies using interoperable NFC travel cards; and reclaim broad continuous pedestrian sidewalks and protected cycling lanes.',
        ],
      ],
      conclusion:
        'Dedicated-lane electric BRT paired with consolidated schedules and safe sidewalks delivers rapid, affordable urban mobility.',
    },
    ne: {
      title: 'सहरी ट्राफिक जाम समाधान: विद्युतीय बस र्‍यापिड ट्रान्जिट (BRT) र पैदलयात्रीमैत्री सहर',
      question:
        'मोटरसाइकल–निजी कारको चाप र अव्यवस्थित सानो सवारी (माइक्रो–टेम्पो) प्रतिस्पर्धाले सहर ठप्प बनेको अवस्थामा महँगो मेट्रो रेल बनाम व्यावहारिक विद्युतीय BRT प्रणाली र पैदलमार्ग सुधार तुलना गर्नुहोस् ।',
      introduction:
        'सडक चौडा पारेर निजी सवारीलाई मात्र ठाउँ दिँदा ट्राफिक घट्दैन; भरपर्दो, समयबद्ध र द्रुत सार्वजनिक यातायात नै एकमात्र समाधान हो ।',
      sections: [
        [
          '१. खण्डीकृत यातायात र महँगो मेट्रोको सीमा',
          'यात्रु तानातान गर्ने साना सवारीले चोक जाम पार्छन् भने अर्बौँ डलर लाग्ने भूमिगत मेट्रो नेपालको वर्तमान वित्तीय र भूकम्पीय क्षमतामा दीर्घकालीन चुनौती हो ।',
        ],
        [
          '२. व्यावहारिक विद्युतीय BRT र एकीकृत सञ्जाल',
          'चक्रपथ र मुख्य करिडोरमा मेट्रोको २०औँ भाग खर्चमै छुट्टै लेनको *विद्युतीय BRT बस प्रणाली* चलाउने, छरिएका यातायात समितिलाई साझा समय–सारणी र स्मार्ट कार्ड चल्ने कम्पनीमा एकीकृत गर्ने तथा फराकिलो अविच्छिन्न पैदलपेटी र साइकल लेन निर्माण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'छुट्टै लेनको विद्युतीय BRT, एकीकृत समय–सारणी र सुरक्षित फुटपाथले सहरी यातायात सहज र प्रदूषणरहित बनाउँछन् ।',
    },
    rubric: [
      ['Weighed fiscal/seismic realism of BRT over premature multi-billion Metro rail.', 'मेट्रोको वित्तीय सीमा र BRT को व्यावहारिकता तुलना गरिएको ।'],
      ['Proposed dedicated electric BRT lanes, route consolidation/NFC cards, and sidewalks.', 'छुट्टै BRT लेन, कम्पनी एकीकरण र पैदलपेटी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3100',
    subject: 'Green Mountain Transport',
    marks: 5,
    sourceTitle: 'Alternative Mountain Mobility & Renewable Ropeways',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Rural Ropeways, Gravity Goods Carriers & Electric Cable Cars for Fragile Hills',
      question:
        'Building steep serpentine roads up fragile mountain cliffs triggers landslides, drains diesel, and costs millions per kilometer—while rural farm harvests rot without transport. Evaluate electric ropeways and gravity goods carriers as green mountain alternatives.',
      introduction:
        'Before hydro-powered cable tech matured, ropeways once carried freight efficiently into Kathmandu; today, clean ropeways suit fragile slopes far better than bulldozers.',
      sections: [
        [
          '1. Comparative Advantage Over Steep Mountain Roads',
          'Gravity ropeways (requiring minimal or zero motor electricity) and electric cargo ropeways haul apples, cardamom, dairy, and cement across steep gorges in 10 minutes without blasting unstable rock or importing diesel.',
        ],
        [
          '2. Scaling Agricultural Cargo Ropeways & Public Cable Cars',
          'Provide 50% provincial/federal viability grants to municipal-cooperative *Gravity & Electric Agro-Ropeways* linking high-altitude ridges (e.g., Mustang, Solukhumbu, Kalikot, Ilam) to valley highway collection hubs, alongside regulated eco-safe passenger cable cars reducing monastery/hilltop traffic.',
        ],
      ],
      conclusion:
        'Subsidizing agro-cargo ropeways connects remote hill farmers to highway markets at low cost without scarring mountain slopes.',
    },
    ne: {
      title: 'पहाडी दिगो यातायात: ग्रामीण रोपवे, गुरुत्वाकर्षण ढुवानी (Gravity Ropeway) र केबलकार',
      question:
        'कच्चा भिरमा महँगो र पहिरो–प्रेरक सडक खन्नुको सट्टा हिमाली–पहाडी कृषि उपज बजार झार्न विद्युतीय र गुरुत्वाकर्षण रोपवेको प्राविधिक, आर्थिक र वातावरणीय औचित्य विश्लेषण गर्नुहोस् ।',
      introduction:
        'कमलो पहाडी भूगोलमा डोजरको साटो बिजुली र गुरुत्वाकर्षणबाट चल्ने रोपवेले वातावरण जोगाउँदै किसानको समय र ढुवानी खर्च आधा घटाउँछ ।',
      sections: [
        [
          '१. पहाडी सडकको तुलनामा रोपवेको लाभ',
          'चट्टान फुटाउने र पहिरो निम्त्याउने जोखिम नहुने, आयातित डिजेलको सट्टा स्वदेशी बिजुली वा शून्य ऊर्जा (गुरुत्वाकर्षण) बाट छिटो स्याउ, तरकारी, दूध र निर्माण सामग्री ओसारपसार गर्न सकिने ।',
        ],
        [
          '२. कृषि रोपवे र सार्वजनिक केबलकार विस्तार उपाय',
          'उच्च पहाडी पकेट क्षेत्रलाई राजमार्ग संकलन केन्द्रसँग जोड्ने सामुदायिक–पालिका कृषि रोपवेमा ५०% पुँजीगत अनुदान दिने र मर्मत–तालिमका लागि प्रादेशिक प्राविधिक इकाइ स्थापना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ग्रामीण कृषि रोपवे प्रवर्द्धनले पहाड नखोतली दुर्गम किसानलाई राजमार्ग र बजारसँग छिटो र सस्तोमा जोड्दछ ।',
    },
    rubric: [
      ['Contrasted zero/low-emission ropeways against landslide-prone diesel mountain roads.', 'पहिरो–प्रेरक डिजेल सडक र स्वच्छ रोपवे तुलना गरिएको ।'],
      ['Recommended 50% viability grants for cooperative agro-ropeways linking ridges to valleys.', 'कृषि रोपवेमा ५०% अनुदान र मर्मत प्राविधिक सहयोग सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3101',
    subject: 'River Restoration & Wastewater',
    marks: 5,
    sourceTitle: 'Bagmati Action Plan & Urban Wastewater Treatment Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Abating Bagmati, Bishnumati & Urban River Pollution: Fixing Sewage Treatment Bottlenecks',
      question:
        'Despite decades of high-profile river cleanup campaigns and expensive riverside interceptor pipes, Kathmandu’s Bagmati/Bishnumati and Pokhara/Birgunj streams remain black open sewers. Diagnose the wastewater infrastructure failure and propose solutions.',
      introduction:
        'Saturday morning volunteer trash-picking removes floating plastics—but cannot cure millions of liters of untreated residential and industrial sewage.',
      sections: [
        [
          '1. Infrastructure Breakdown in Urban Sewerage',
          'Separate stormwater and domestic sewer lines rarely exist—flooding treatment plants during monsoons; meanwhile, major Guheshwori/Sallaghari/Kodku wastewater treatment plants face chronic contractor delays, power/sludge operating costs, and disconnected household trunks.',
        ],
        [
          '2. Decentralized DEWATS, Storm Separation & Polluter Penalties',
          'Complete long-stalled trunk wastewater treatment plants backed by ring-fenced municipal sanitation tariffs (*Polluter Pays* water-bill surcharge) covering O&M; mandate strict zero-discharge industrial effluent treatment plants (ETPs) for tanneries, dyeing units, and hospitals; and scale decentralized constructed-wetland DEWATS units in peri-urban settlements.',
        ],
      ],
      conclusion:
        'Operationalizing treatment plants funded by sanitation tariffs alongside strict factory ETP enforcement restores living urban rivers.',
    },
    ne: {
      title: 'बागमती–विष्णुमती तथा सहरी नदी प्रदूषण नियन्त्रण: ढल प्रशोधन प्रणाली सुधार',
      question:
        'वर्षौँका नदी सरसफाइ अभियान र तटबन्ध खर्चपछि पनि बागमती, विष्णुमती र सहरी खोला ढलमै सीमित रहनुका पूर्वाधारगत कमजोरी विश्लेषण गर्दै दिगो ढल प्रशोधन समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'साप्ताहिक स्वयंसेवी फोहोर टिपाइले खोलाको प्लास्टिक हटाए पनि घर–कारखानाबाट बग्ने कालो ढल प्रशोधन नगरी नदी कहिल्यै सफा हुँदैन ।',
      sections: [
        [
          '१. सहरी ढल प्रणाली असफलताका कारण',
          'वर्षाती पानी र घरायसी ढल एउटै पाइपमा मिसिनु, मुख्य प्रशोधन केन्द्र (गुह्येश्वरी, सल्लाघारी, कोड्कु) सञ्चालन–मर्मत खर्च अभावले नचल्नु र घरका ढल मुख्य पाइपमा नजोडिनु ।',
        ],
        [
          '२. विकेन्द्रित DEWATS, उद्योग ETP कडाइ र सरसफाइ शुल्क',
          'पानीको बिलमै सानो सरसफाइ शुल्क जोडी मुख्य प्रशोधन केन्द्रको सञ्चालन सुनिश्चित गर्ने, रङ्गाई–छाला–अस्पतालमा अनिवार्य निजी प्रशोधन प्लान्ट (ETP) कडाइ गर्ने तथा नयाँ बस्तीमा स्थानीय सिमसार–आधारित विकेन्द्रित DEWATS प्रणाली लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रशोधन केन्द्रको निरन्तर सञ्चालन शुल्क, उद्योग ETP कडाइ र विकेन्द्रित DEWATS ले सहरका नदीहरूलाई पुनर्जीवन दिन्छन् ।',
    },
    rubric: [
      ['Identified mixed storm-sewer pipes, stalled treatment O&M, and untreated factory effluents.', 'मिश्रित ढल, प्रशोधन केन्द्र मर्मत अभाव र औद्योगिक ढल औँल्याइएको ।'],
      ['Proposed water-bill sanitation tariffs for O&M, hospital/factory ETPs, and DEWATS wetlands.', 'सरसफाइ शुल्क, कारखाना ETP र विकेन्द्रित DEWATS सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3102',
    subject: 'Groundwater & Terai Water Security',
    marks: 5,
    sourceTitle: 'Groundwater Resource Studies & Terai Irrigation Strategy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Terai Groundwater Depletion, Arsenic Risk & Regulating Unchecked Deep Tube-Wells',
      question:
        'Shallow handpumps across eastern and central Terai towns increasingly go dry every hot spring as commercial factories, urban tankers, and unmonitored deep borewells pump aquifers faster than Chure/Bhabar recharge. Propose sustainable groundwater governance.',
      introduction:
        'Invisible aquifer depletion threatens drinking water, arsenic contamination concentrations, and Terai agricultural productivity simultaneously.',
      sections: [
        [
          '1. Causes & Hazards of Over-Pumping Terai Aquifers',
          'Free-for-all deep industrial/commercial boring without metering, shrinking Bhabar recharge zones, and intense dry-season extraction drop water tables—forcing poor rural households’ shallow handpumps dry while raising geogenic arsenic concentrations in parts of Nawalparasi/Rautahat.',
        ],
        [
          '2. Aquifer Licensing, Metering & Surface-Groundwater Conjunctive Use',
          'Enact binding Groundwater Extraction Permitting and volumetric metering for industrial/commercial borewells under Water Resources Act rules; transition urban drinking supplies (Birgunj, Janakpur, Biratnagar) from deep wells toward treated surface river schemes (e.g., Koshi/Bagmati/Narayani diversions); and mandate factory rainwater recharge pits.',
        ],
      ],
      conclusion:
        'Metering commercial borewells and shifting Terai cities to treated surface water preserves shallow aquifers for rural families.',
    },
    ne: {
      title: 'तराईको भूमिगत जल ह्रास, आर्सेनिक जोखिम र अनियन्त्रित डिप बोरिङ नियमन',
      question:
        'चैत–वैशाखमा तराईका सहर–गाउँमा चापाकल सुक्दै जाने र आर्सेनिक जोखिम बढ्ने समस्या अनियन्त्रित औद्योगिक–व्यावसायिक डिप बोरिङसँग कसरी जोडिएको छ ? दिगो भूमिगत जल व्यवस्थापन उपाय लेख्नुहोस् ।',
      introduction:
        'जमिनमुनिको पानी पुनर्भरणभन्दा तीव्र गतिमा दोहन गर्दा तराईको खानेपानी, कृषि र आर्सेनिक सुरक्षा एकैसाथ जोखिममा परेका छन् ।',
      sections: [
        [
          '१. अत्यधिक दोहन र आर्सेनिक जोखिमका कारण',
          'मापदण्ड र मिटरबिना जथाभाबी औद्योगिक–होटल डिप बोरिङ खन्नु, भावर पुनर्भरण क्षेत्र मासिँदै जानु र पानीको तह घट्दा नवलपरासी–रौतहटलगायतमा आर्सेनिक सान्द्रता बढ्नु ।',
        ],
        [
          '२. बोरिङ अनुमति–मिटरिङ र सतही जल प्रतिस्थापन',
          'व्यावसायिक–औद्योगिक डिप बोरिङमा अनिवार्य अनुमति, मिटर र शुल्क लगाउने; वीरगन्ज–जनकपुर–विराटनगरजस्ता ठुला सहरको खानेपानी नदी सतही जल प्रशोधन प्रणालीमा सार्ने तथा उद्योगमा आकासे पानी पुनर्भरण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'व्यावसायिक बोरिङ मिटरिङ र सहरी सतही खानेपानी योजनाले तराईका गरिब परिवारको चापाकल जोगाउँछन् ।',
    },
    rubric: [
      ['Connected unchecked industrial borewells and Bhabar loss to dry handpumps and arsenic risk.', 'अनियन्त्रित बोरिङ र भावर क्षयसँग चापाकल सुक्ने र आर्सेनिक जोडिएको ।'],
      ['Proposed commercial well metering, Terai urban surface-water schemes, and recharge pits.', 'बोरिङ मिटरिङ, सतही खानेपानी र पुनर्भरण खाडल सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3103',
    subject: 'High-Altitude Tourism Ecology',
    marks: 5,
    sourceTitle: 'Mountaineering Expedition Rules & Sagarmatha/Annapurna Carrying Capacity',
    sourcePath: ECON_PDF,
    en: {
      title: 'Mountaineering Waste, Sherpa Safety & Carrying Capacity on Everest & 8,000m Peaks',
      question:
        'Viral images of summit traffic jams and frozen garbage on Mount Everest tarnish Nepal’s premier global brand while high-altitude Sherpas shoulder deadly icefall risks under weak insurance. Outline mountaineering governance reforms.',
      introduction:
        'Protecting Sagarmatha’s ecological sanctity and Sherpa workers’ lives is essential for preserving Nepal’s global adventure prestige.',
      sections: [
        [
          '1. Congestion, Frozen Waste & Sherpa Welfare Gaps',
          'Uncapped seasonal permits create dangerous summit bottlenecks in thin weather windows; low compliance with refundable trash deposits leaves oxygen canisters and human waste frozen at Camp IV; and liaison officers rarely monitor mountain safety on-site.',
        ],
        [
          '2. Permit Caps, Mandatory Waste Tracking & Climber-Sherpa Protections',
          'Enforce strict daily summit-window staggering and verified climbing experience prerequisites (e.g., prior 7,000m ascent) before issuing Everest permits; mandate RFID-tagged oxygen cylinders, biodegradable waste-bags, and GPS drone monitoring; and double high-altitude Sherpa life/rescue insurance alongside strict Liaison Officer field accountability.',
        ],
      ],
      conclusion:
        'Experience-screened summit caps, RFID trash accountability, and dignified Sherpa safety protect Nepal’s Himalayan crown jewel.',
    },
    ne: {
      title: 'हिमाल आरोहण फोहोर, शेर्पा सुरक्षा र सगरमाथाको वहन क्षमता (Carrying Capacity) व्यवस्थापन',
      question:
        'सगरमाथामा देखिने आरोही ट्राफिक जाम, उच्च शिविरमा थुप्रिने फोहोर र शेर्पा कामदारको जोखिमपूर्ण जीवन बिमाको अवस्था विश्लेषण गर्दै पर्वतारोहण सुशासन सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सगरमाथाको वातावरणीय पवित्रता र उच्च हिमाली पथप्रदर्शक (शेर्पा) को जीवन सुरक्षा जोगाउनु नेपालको विश्वव्यापी पर्यटन प्रतिष्ठाका लागि अपरिहार्य छ ।',
      sections: [
        [
          '१. आरोहण भीड, फोहोर र सुरक्षा कमजोरी',
          'पूर्व–अनुभव र सङ्ख्या सीमाबिना अनुमति दिँदा शिखरमा घातक जाम हुने, अक्सिजन सिलिन्डर र मानव फोहोर माथिल्ला शिविरमा छुट्ने तथा सम्पर्क अधिकृत (Liaison Officer) आधार शिविर नबस्ने समस्या छ ।',
        ],
        [
          '२. आरोहण कोटा, RFID फोहोर ट्र्याकिङ र शेर्पा सुरक्षा सुधार',
          'सगरमाथा अनुमतिका लागि न्यूनतम ६,५००–७,००० मिटर पूर्व–आरोहण योग्यता र दैनिक समय तालिका लागू गर्ने, RFID अक्सिजन सिलिन्डर र बायोडिग्रेडेबल फोहोर झोला अनिवार्य गर्ने तथा शेर्पाको जीवन–उद्धार बिमा दोब्बर र सम्पर्क अधिकृतको आधारशिविर हाजिरी कडा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'योग्यता–आधारित आरोहण कोटा, RFID फोहोर अनुगमन र शेर्पा सुरक्षा कडाइले सगरमाथा पर्यटनलाई दिगो र सुरक्षित बनाउँछन् ।',
    },
    rubric: [
      ['Addressed summit crowding, Camp IV waste/liaison absence, and Sherpa risk.', 'आरोहण जाम, फोहोर/सम्पर्क अधिकृत अभाव र शेर्पा जोखिम औँल्याइएको ।'],
      ['Proposed prior-climb prerequisites, RFID oxygen/waste tracking, and doubled Sherpa insurance.', 'पूर्व–अनुभव सर्त, RFID ट्र्याकिङ र शेर्पा बिमा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3104',
    subject: 'Sustainable Procurement Policy',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 & Green Public Procurement Framework',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Green Public Procurement (GPP): Leveraging Government Tenders for Eco-Friendly Markets',
      question:
        'Nepal’s public sector buys billions in vehicles, office IT, paper, cement, and building contracts annually—yet lowest-bid-only (L1) procurement ignores lifecycle energy and carbon costs. Explain how Green Public Procurement (GPP) drives green industry.',
      introduction:
        'When the state accounts for a huge share of domestic purchasing, shifting public tenders from "cheapest upfront price" to "lowest lifecycle eco-cost" creates guaranteed green demand.',
      sections: [
        [
          '1. Perverse Incentives of Lowest-Upfront-Price (L1) Only',
          'Buying cheap incandescent/inefficient appliances, coal-fired bricks, or fossil SUVs looks cheap on day one while inflating 10-year electricity bills, maintenance, and public-health pollution costs.',
        ],
        [
          '2. Embedding Green Criteria Into PPMO Standard Bidding Docs',
          'Introduce *Lifecycle Costing (LCC)* and verifiable eco-labels inside PPMO e-GP templates—awarding preference points to electric government vehicles, LED lighting, low-carbon green cement, energy-star IT equipment, and recycled local paper while banning single-use plastics in all state offices.',
        ],
      ],
      conclusion:
        'Updating PPMO bidding docs to reward Lifecycle Costing and green certifications turns state spending into a market engine for clean Nepalese firms.',
    },
    ne: {
      title: 'हरित सार्वजनिक खरिद (GPP): सरकारी टेन्डरमार्फत वातावरणमैत्री बजार प्रवर्द्धन',
      question:
        'सरकारी खरिदमा केवल न्यूनतम सुरुवाती मूल्य (L1) मात्र हेरिँदा ऊर्जा खर्चालु उपकरण र प्रदूषणकारी सामग्री किनिने प्रवृत्ति छ । सार्वजनिक खरिद अनुगमन कार्यालय (PPMO) ले हरित सार्वजनिक खरिद कसरी लागू गर्न सक्दछ, लेख्नुहोस् ।',
      introduction:
        'राज्यको अर्बौँ खरिद शक्तिलाई सुरुवाती सस्तो मूल्यको सट्टा दीर्घकालीन ऊर्जा बचत र कम कार्बन मापदण्डमा जोड्दा स्वदेशी हरित उद्योगको स्थायी बजार बन्दछ ।',
      sections: [
        [
          '१. एकल न्यूनतम मूल्य (L1) प्रणालीको कमजोरी',
          'सुरुमा सस्तो देखिने कमसल बिजुली उपकरण, कोइला इँटा वा पेट्रोल–डिजेल सवारी किन्दा १० वर्षे बिजुली, मर्मत र स्वास्थ्य लागत झन् महँगो पर्दछ ।',
        ],
        [
          '२. नमुना बोलपत्रमा जीवनचक्र लागत र हरित मापदण्ड',
          'PPMO का ई–जीपी नमुना बोलपत्रमा जीवनचक्र लागत (Lifecycle Costing) समावेश गरी विद्युतीय सरकारी सवारी, ५–तारे ऊर्जा उपकरण, हरित सिमेन्ट–इँटा र पुनःचक्रित कागजलाई प्राविधिक अङ्कभार र सरकारी कार्यालयमा सिंगल–युज प्लास्टिक निषेध लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जीवनचक्र लागत र हरित प्रमाणपत्र अङ्कभार जोड्दा सरकारी खरिद नै हरित अर्थतन्त्रको प्रमुख उत्प्रेरक बन्दछ ।',
    },
    rubric: [
      ['Critiqued lowest-upfront-bid (L1) myopia ignoring energy, maintenance, and pollution costs.', 'न्यूनतम सुरुवाती मूल्य (L1) को दीर्घकालीन खर्च बेवास्ता आलोचना गरिएको ।'],
      ['Proposed PPMO Lifecycle Costing and eco-criteria favoring EVs, green cement, and energy-star IT.', 'PPMO जीवनचक्र लागत र हरित खरिद मापदण्ड सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3105',
    subject: 'Climate-Resilient Agro-Biodiversity',
    marks: 5,
    sourceTitle: 'National Agro-Biodiversity Policy & Indigenous Mountain Crops',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Reviving Climate-Resilient Indigenous Crops (*Kodo*, *Phapar*, *Chino*, *Kaguno*)',
      question:
        'Subsidized white-rice distribution via Food Management & Trading Company eroded traditional mountain diets—marginalizing drought-hardy nutritious crops like finger millet (*Kodo*), buckwheat (*Phapar*), and foxtail millet (*Kaguno*). Make the economic and nutritional case for reviving them.',
      introduction:
        'Climate change punishes water-thirsty hybrid paddy on dry mountain terraces while indigenous millets thrive effortlessly on marginal slopes.',
      sections: [
        [
          '1. Nutritional, Climate & Cultural Value of *Raithane* Crops',
          'Finger millet (*Kodo*), naked barley (*Uwa*), proso millet (*Chino*), and buckwheat (*Phapar*) contain superior iron, calcium, and low-glycemic fiber combating maternal anemia and diabetes while tolerating severe mountain droughts.',
        ],
        [
          '2. Value-Chain Incentives & School/Public Procurement',
          'End monotonous white-rice-only state subsidies by procuring *Kodo/Phapar/Jumli beans* at attractive Minimum Support Prices through municipal/FMTC depots; invest in labor-saving mechanical *de-huskers/mills* freeing hill women from backbreaking stone-grinding; and include *Raithane* millet recipes in local school midday meals.',
        ],
      ],
      conclusion:
        'Mechanical de-huskers, guaranteed MSP buy-back, and school midday-meal inclusion restore mountain *Raithane* crops as climate-smart superfoods.',
    },
    ne: {
      title: 'जलवायु–सहनशील रैथाने बाली (कोदो, फापर, चिनो, कागुनो) को पुनर्जागरण र मूल्य शृङ्खला',
      question:
        'अनुदानको सेतो चामल वितरणले सुक्खा सहने र उच्च पोषणयुक्त पहाडी–हिमाली रैथाने बाली (कोदो, फापर, चिनो, कागुनो) लोप हुने अवस्थामा पुगेका छन् । यिनको पोषण, जलवायु अनुकूलन र बजारीकरण उपाय लेख्नुहोस् ।',
      introduction:
        'जलवायु परिवर्तनले पानी धेरै चाहिने बाली घटिरहँदा सुक्खा पहाडी पाखामा सहजै फल्ने रैथाने अन्न पोषण र खाद्य सुरक्षाको अमूल्य आधार हुन् ।',
      sections: [
        [
          '१. रैथाने बालीको पोषण र जलवायु महत्त्व',
          'कोदो, फापर, उवा र कागुनोमा आइरन, क्याल्सियम र रेसा उच्च रहने हुँदा रक्तअल्पता र मधुमेह रोक्न उपयोगी छन् र कम पानीमै हिमाली सुक्खा थेग्न सक्दछन् ।',
        ],
        [
          '२. मिल प्रशोधन, समर्थन मूल्य र दिवा खाजा एकीकरण',
          'खाद्य व्यवस्था तथा व्यापार कम्पनी र पालिकामार्फत रैथाने अन्नको आकर्षक न्यूनतम समर्थन मूल्यमा खरिद गर्ने, महिलाको श्रम घटाउन सानो मिल–कुटानी यन्त्र वितरण गर्ने तथा विद्यालय दिवा खाजामा अनिवार्य रैथाने परिकार समावेश गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रशोधन मिल, न्यूनतम समर्थन मूल्य खरिद र विद्यालय दिवा खाजाले रैथाने बालीलाई उच्च–माग सुपरफुडमा बदल्दछन् ।',
    },
    rubric: [
      ['Connected subsidized white rice to loss of drought-tolerant high-calcium/iron millets.', 'सेतो चामल निर्भरता र कोदो–फापरको पोषण–जलवायु गुण स्पष्ट गरिएको ।'],
      ['Proposed MSP buy-back, mechanical de-husking mills for women, and school midday meals.', 'समर्थन मूल्य खरिद, कुटानी मिल र विद्यालय दिवा खाजा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3106',
    subject: 'Urban Environmental Quality',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Urban Pollution Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Urban Noise, Construction Dust & Nighttime Light Pollution Governance in Nepalese Cities',
      question:
        'While air PM2.5 receives media attention, chronic 90+ dB traffic/honking noise, uncovered construction aggregate dust, and unregulated glaring LED billboards degrade public mental and cardiovascular health in Nepal’s cities. Propose enforceable urban standards.',
      introduction:
        'Constitutional rights to a clean and healthy environment (Article 30) encompass acoustic calm and dust-free streets—not just water and trees.',
      sections: [
        [
          '1. Overlooked Health Burden of Urban Noise & Construction Dust',
          'Excessive pressure horns, generator sets, and late-night commercial sound fuel hypertension and hearing loss, while uncovered gravel/sand dumping on streets drives toxic silica dust spikes.',
        ],
        [
          '2. Strict Municipal Zoning & Site-Containment Enforcement',
          'Enforce strict *No-Horn Zones* near hospitals, schools, and heritage squares via traffic decibel meters; mandate green netting, daily water-sprinkling, and covered haulage trucks on all construction sites under municipal *Naksha* conditions; and adopt urban LED-billboard brightness caps.',
        ],
      ],
      conclusion:
        'Decibel zoning, covered construction containment, and LED glare caps protect Article 30 urban environmental health.',
    },
    ne: {
      title: 'सहरी ध्वनि प्रदूषण, निर्माण धुलो र प्रकाश प्रदूषणको स्थानीय नियमन',
      question:
        'सहरी वायु प्रदूषणसँगै अनियन्त्रित हर्न, डिजेल जेनेरेटर ध्वनि, खुला बालुवा–गिट्टी निर्माण धुलो र चम्किलो LED बोर्डले नागरिकको स्वास्थ्यमा पार्ने असर विश्लेषण गर्दै पालिका र ट्राफिक नियमन उपाय लेख्नुहोस् ।',
      introduction:
        'संविधानको धारा ३० को स्वच्छ वातावरणको हकभित्र शान्त ध्वनि वातावरण र धुलो–मुक्त सुरक्षित सडक जीवनसमेत पर्दछ ।',
      sections: [
        [
          '१. उपेक्षित सहरी ध्वनि र निर्माण धुलोको असर',
          'प्रेसर हर्न, लाउडस्पिकर र रात्रि ध्वनिले उच्च रक्तचाप र बहिरापन बढाएको छ भने सडकमा थुपारिने खुला निर्माण सामग्रीले विषाक्त धुलो कण फैलाएको छ ।',
        ],
        [
          '२. कडा स्थानीय मापदण्ड र साइट नियन्त्रण उपाय',
          'अस्पताल–विद्यालय–सम्पदा क्षेत्रमा डिजिटल डेसिबल मिटरसहित कडा "नो–हर्न जोन" लागू गर्ने, नक्सापास सर्तमै हरियो जाली, पानी छर्कने र ढाकिएका टिपर अनिवार्य गर्ने तथा रातको LED होर्डिङ बोर्ड चमक सीमा तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डेसिबल जोनिङ, निर्माण साइट ढाकछोप कडाइ र LED चमक नियमनले सहरलाई स्वास्थ्यमैत्री र शान्त बनाउँछन् ।',
    },
    rubric: [
      ['Linked chronic honking/noise and uncovered aggregate dust to Article 30 health rights.', 'ध्वनि र निर्माण धुलोको स्वास्थ्य हानि धारा ३० सँग जोडिएको ।'],
      ['Proposed decibel-metered No-Horn zones, Naksha-tied construction netting/covers, and LED caps.', 'नो–हर्न जोन, हरियो जाली–ढाकिएको टिपर र LED चमक सीमा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3107',
    subject: 'Environmental Impact Assessment Governance',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & EIA/IEE Credibility',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Reforming Environmental Impact Assessments (EIA/IEE): Stopping Copy-Paste Approvals & Delays',
      question:
        'Nepal’s EIA/IEE system paradoxically faces twin failures: genuine hydropower/highway developers complain of 2–3 year bureaucratic delays, while rubber-stamped "copy-paste" consultant reports hide ecological damage. Fix both credibility and speed.',
      introduction:
        'When private project proponents hire and pay the very consultants writing their environmental clearance, reports tilt predictably toward cosmetic "cut-and-paste" approval.',
      sections: [
        [
          '1. Twin Pathology: Conflict of Interest & Multi-Desk Delays',
          'Consultants paid directly by builders recycle old species lists from unrelated districts while omitting real landslide risks; simultaneously, MoFE’s centralized manual file queues stall urgent national infrastructure for years.',
        ],
        [
          '2. Blind-Roster Consultants & Time-Bound Digital EIA Tracking',
          'Break consultant capture by assigning accredited EIA reviewers blindly from a MoFE independent panel funded via an escrow fee; enforce 60/90-day strict digital statutory timelines for scoping and approval; publish full bilingual EIA drafts online before local public hearings; and run random third-party post-construction compliance audits.',
        ],
      ],
      conclusion:
        'Escrow-blinded consultant selection paired with strict 90-day digital MoFE deadlines makes EIAs both scientifically honest and fast.',
    },
    ne: {
      title: 'वातावरणीय प्रभाव मूल्याङ्कन (EIA/IEE) सुधार: नक्कल (Copy-Paste) प्रतिवेदन र ढिलासुस्ती अन्त्य',
      question:
        'नेपालको EIA/IEE प्रक्रिया एकातिर विकास आयोजना अड्काउने २–३ वर्षे ढिलासुस्ती र अर्कोतिर प्रवर्द्धकले नै किनेको परामर्शदाताबाट "कपी–पेस्ट" प्रतिवेदन बन्ने दोहोरो समस्यामा छ । विश्वसनीयता र गति सँगै सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'आयोजना मालिकले नै तलब दिने परामर्शदाताले निष्पक्ष वातावरणीय जोखिम देखाउन नसक्ने र मन्त्रालयमा फाइल वर्षौँ अड्किने द्वन्द्व सुल्झाउनैपर्दछ ।',
      sections: [
        [
          '१. स्वार्थ–द्वन्द्व र फाइल ढिलाइको दोहोरो विकृति',
          'परामर्शदाताले अरू नै जिल्लाको वन–जीवजन्तु सूची कपी–पेस्ट गरी वास्तविक पहिरो जोखिम लुकाउने तथा वन तथा वातावरण मन्त्रालयको म्यानुअल जाँचमा वर्षौँ बित्ने समस्या छ ।',
        ],
        [
          '२. तटस्थ प्यानल, डिजिटल समयसीमा र निर्माणपछिको अडिट',
          'प्रवर्द्धकले एस्क्रो खातामा शुल्क जम्मा गरी मन्त्रालयको रोस्टरबाट स्वतन्त्र *अपरिचित (Blind)* परामर्शदाता खटाउने, ६०/९० दिने डिजिटल स्वीकृति समयसीमा तोक्ने, स्थानीय सुनुवाइअघि मस्यौदा अनलाइन राख्ने र निर्माणपछि तेस्रो–पक्ष अनुपालना अडिट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एस्क्रो–तटस्थ परामर्शदाता छनोट र ९०–दिने डिजिटल समयसीमाले EIA लाई इमानदार र विकास–मैत्री दुवै बनाउँछन् ।',
    },
    rubric: [
      ['Exposed client-paid copy-paste EIA conflict alongside multi-year MoFE delays.', 'प्रवर्द्धक–निर्भर कपी–पेस्ट स्वार्थ र बहु–वर्षे ढिलाइ दुवै औँल्याइएको ।'],
      ['Proposed escrow blind consultant assignment, 60/90-day digital SLAs, and post-audits.', 'एस्क्रो तटस्थ प्यानल, ६०/९० दिने डिजिटल सीमा र निर्माणपछिको अडिट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3108',
    subject: 'Protected Area Governance & Equity',
    marks: 5,
    sourceTitle: 'National Parks Act 2029 (Sec. 25Ka 30%–50% Buffer Zone Rule)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Protected-Area Buffer Zones & Eco-Tourism Equity: Upgrading the 30%–50% Revenue-Share Rule',
      question:
        'Under the National Parks Act 2029, 30%–50% of park entry revenues return to Buffer Zone Management Committees (BZMCs)—yet remote buffer wards and marginalized forest-dependent groups rarely feel fair benefits while military-park policing breeds friction. Propose equitable reforms.',
      introduction:
        'Over 23% of Nepal’s territory sits inside protected areas; lasting conservation thrives when indigenous Tharu, Bote, Chepang, and Sherpa locals act as co-owners rather than fenced-out subjects.',
      sections: [
        [
          '1. Inequities Inside Buffer-Zone Revenue Distribution',
          'BZMC funds cluster around elite hotel/headquarters wards near park gates while interior remote wards losing crops to wild animals receive scraps; additionally, traditional fishing/foraging indigenous livelihoods (Bote, Majhi, Chepang) face harsh criminalized access.',
        ],
        [
          '2. Co-Management, Target Equity & Fast-Track Park Audits',
          'Weight 30%–50% revenue transfers explicitly toward high wildlife-damage and poorest marginalized buffer wards rather than gate-town elites; establish formal indigenous co-management permits for regulated sustainable fishing/wild-herb harvesting; and align BZMC budgets transparently with municipal SuTRA local plans.',
        ],
      ],
      conclusion:
        'Directing buffer-zone revenues to high-conflict marginalized wards and recognizing indigenous co-stewardship secures peaceful conservation.',
    },
    ne: {
      title: 'संरक्षित क्षेत्र मध्यवर्ती क्षेत्र (Buffer Zone) को ३०–५०% राजस्व साझेदारी र आदिवासी सह–स्वामित्व',
      question:
        'राष्ट्रिय निकुञ्ज ऐन २०२९ अनुसार आम्दानीको ३०–५०% मध्यवर्ती क्षेत्रमा फर्किए पनि प्रवेशद्वार नजिकका सीमित वर्गले मात्र लाभ पाउने र परम्परागत बोटे–चेपाङ–माझी समुदाय किनारामा पर्ने समस्याको न्यायपूर्ण सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'देशको २३%+ भूभाग ओगट्ने संरक्षित क्षेत्रको दिगो रक्षा स्थानीय र आदिवासी समुदायलाई सह–अभिभावक बनाएर मात्र सम्भव हुन्छ ।',
      sections: [
        [
          '१. मध्यवर्ती राजस्व वितरण र पहुँचका असमानता',
          'रकम निकुञ्ज गेट र सहरोन्मुख वडामा केन्द्रित हुँदा भित्री पीडित वडाले कम पाउने तथा माछा–निउरोमा आश्रित बोटे, माझी, थारू र चेपाङ समुदायमाथि कडा प्रतिबन्ध लाग्ने गरेको छ ।',
        ],
        [
          '२. समतामूलक बाँडफाँट र सामुदायिक सह–व्यवस्थापन',
          'वन्यजन्तु क्षति उच्च भएका र विपन्न वडालाई उच्च भार दिई ३०–५०% रकम SuTRA र पालिका योजनासँग समन्वय गरी बाँड्ने तथा परम्परागत समुदायलाई नियमनभित्र दिगो माछा–साग संकलन र इको–गाइड रोजगारीमा प्राथमिकता दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पीडित लक्षित राजस्व वितरण र परम्परागत समुदायको सह–व्यवस्थापनले निकुञ्ज र जनताबीचको दूरी मेट्दछ ।',
    },
    rubric: [
      ['Critiqued gate-town BZMC capture and marginalized indigenous foraging exclusion.', 'गेट–नजिक केन्द्रीकरण र बोटे–चेपाङ–माझी बहिष्करण पहिचान गरिएको ।'],
      ['Weighted 30-50% funds to high-conflict/poor wards plus regulated indigenous co-management.', 'पीडित–विपन्न वडा भार, SuTRA समन्वय र आदिवासी सह–व्यवस्थापन सुझाइएको ।'],
    ],
  }),
];
