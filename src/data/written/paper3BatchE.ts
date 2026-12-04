import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const PLAN16_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/%E0%A4%B8%E0%A5%8B%E0%A4%B9%E0%A5%8D%E0%A4%B0%E0%A5%8C%E0%A4%82%20%E0%A4%AF%E0%A5%8B%E0%A4%9C%E0%A4%A8%E0%A4%BE_rfucaur.pdf';
const ECON_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/Economic%20Survey%202082%2083%20(1)_cimkjjb.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const CULT_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';

export const PAPER_3_BATCH_E_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3109',
    subject: 'Geopolitics & Foreign Policy',
    marks: 10,
    sourceTitle: 'Constitution Art. 51(m) & Contemporary Indo-Pacific / BRI Balancing',
    sourcePath: CONST_PDF,
    en: {
      title: 'Strategic Hedging & Non-Alignment Between MCC/Indo-Pacific and China’s BRI Frameworks',
      question:
        'As US–China–India strategic rivalry intensifies across the Himalayas, Nepal faces competing pressures over China’s Belt and Road Initiative (BRI) vs US Millennium Challenge Corporation (MCC) and Indo-Pacific partnerships. Analyze how Nepal safeguards sovereign non-alignment while capturing development grants.',
      introduction:
        'Constitutional *Panchsheel* and non-alignment require evaluating external infrastructure partnerships purely on national economic merit and debt sustainability—never ideological camp loyalty.',
      sections: [
        [
          '1. Geopolitical Pressures & Domestic Polarization',
          'Signing BRI MoUs (2017) alongside ratifying the USD 500M MCC transmission/road grant (with Nepal’s Interpretative Declaration rejecting military alliances) sparked fierce domestic polarization, delayed project approvals, and mutual suspicion among Kathmandu’s major external partners.',
        ],
        [
          '2. Sovereign Criteria-Based Engagement Doctrine',
          'Enforce a transparent *National Infrastructure & Security Doctrine*: accept strictly concessional grants or ultra-low-interest loans backed by transparent competitive bidding and feasibility audits; reject security/military pacts unconditionally (Art. 51(m)); build domestic MoFA–MoF capacity to speak with one non-partisan voice rather than leaking fragmented diplomatic drafts.',
        ],
      ],
      conclusion:
        'Criteria-based transparent procurement paired with strict exclusion of military alignments converts geopolitical competition into sovereign infrastructure gains.',
    },
    ne: {
      title: 'रणनीतिक सन्तुलन र असंलग्नता: अमेरिकी MCC र चिनियाँ BRI बीच नेपालको सार्वभौम कूटनीति',
      question:
        'हिमाली क्षेत्रमा अमेरिका, चीन र भारतको रणनीतिक प्रतिस्पर्धा बढिरहँदा नेपालले BRI र MCC जस्ता पहलबीच राष्ट्रिय हित, ऋण दिगोपना र असंलग्न परराष्ट्र नीति (धारा ५१(ड)) कसरी सन्तुलित राख्ने, विश्लेषण गर्नुहोस् ।',
      introduction:
        'पञ्चशील र असंलग्नतामा आधारित परराष्ट्र नीतिले कुनै पनि बाह्य सहकार्यलाई सैन्य गुटबन्दीबाट अलग राखी केवल नेपालको आर्थिक लाभ र ऋण वहन क्षमताका आधारमा मूल्याङ्कन गर्दछ ।',
      sections: [
        [
          '१. भू–राजनीतिक दबाब र आन्तरिक ध्रुवीकरण',
          'सन् २०१७ को BRI समझदारी र ५० करोड डलरको MCC अनुदान (व्याख्यात्मक घोषणासहित) ले देशभित्र तीव्र दलीय ध्रुवीकरण तथा बाह्य शक्तिहरूबीच शङ्का र आयोजना ढिलाइ सिर्जना गर्‍यो ।',
        ],
        [
          '२. राष्ट्रिय मापदण्ड–आधारित स्वायत्त कूटनीति',
          'सैन्य–रणनीतिक गठबन्धन अस्वीकार गर्ने, अनुदान वा अति–सहुलियतपूर्ण ऋण मात्र खुला प्रतिस्पर्धा र सम्भाव्यता परीक्षणका आधारमा छान्ने तथा परराष्ट्र–अर्थ मन्त्रालयबीच गैर–दलीय एकरूप कूटनीतिक आवाज कायम गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गैर–सैन्य अडान र पारदर्शी आर्थिक लाभ मापदण्डले भू–राजनीतिक प्रतिस्पर्धालाई नेपालको पूर्वाधार अवसरमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Contextualized BRI vs MCC Interpretative Declaration and domestic polarization risks.', 'BRI, MCC व्याख्यात्मक घोषणा र आन्तरिक ध्रुवीकरण सन्दर्भ विश्लेषण गरिएको ।'],
      ['Formulated strict non-military criteria, competitive tenders, and debt-safe grant rules.', 'गैर–सैन्य मापदण्ड, खुला प्रतिस्पर्धा र सुरक्षित ऋण नीति सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3110',
    subject: 'Territorial Diplomacy & Border Law',
    marks: 10,
    sourceTitle: 'Sugauli Treaty 1816, Updated Map 2077 & Diplomatic Resolution',
    sourcePath: CONST_PDF,
    en: {
      title: 'Kalapani, Lipulekh & Susta Border Diplomacy: Peaceful Mechanisms Under International Law',
      question:
        'Evaluate Nepal’s evidentiary legal claim over Kalapani–Limpiyadhura–Lipulekh (origin of the Kali/Mahakali River under the 1816 Treaty of Sugauli) and Susta, and outline sustained diplomatic and technical border-management mechanisms to resolve disputes peacefully.',
      introduction:
        'Protecting territorial integrity through quiet, persistent historical-cartographic diplomacy—rather than seasonal domestic sloganeering—defines mature statecraft.',
      sections: [
        [
          '1. Evidentiary Foundation & Diplomatic Impasse',
          'Under Article 5 of the 1816 Treaty of Sugauli, Nepal ceded territory west of the Kali River; Nepal’s 2077 updated political map relies on 19th-century British Survey maps, 2018 B.S. census records, and tax receipts pointing to Limpiyadhura as the river’s primary hydrological origin, while Susta faces river-course shift disputes outside fixed 1816 boundaries.',
        ],
        [
          '2. Sustained Multi-Track Peaceful Diplomatic Resolution',
          'Institutionalize regular Foreign-Secretary Joint Boundary Working Group meetings rather than reactive protests; assemble an authoritative digitized archive of original Sugauli-era British maps, census logs, and land-revenue receipts; maintain continuous quiet Track-I/Track-II dialogue alongside Eminent Persons’ Group (EPG) engagement; and establish humane basic road/health/telecom presence for resident Byas/Chhangru villagers.',
        ],
      ],
      conclusion:
        'Combining digitized historical evidence with persistent quiet diplomacy and frontier community development strengthens Nepal’s sovereign position peacefully.',
    },
    ne: {
      title: 'कालापानी, लिपुलेक र सुस्ता सीमा कूटनीति: अन्तर्राष्ट्रिय कानुन र शान्तिपूर्ण समाधान संयन्त्र',
      question:
        'सन् १८१६ को सुगौली सन्धि र ऐतिहासिक प्रमाणका आधारमा कालापानी–लिम्पियाधुरा–लिपुलेक तथा सुस्ता सीमा विवाद समाधान गर्न नेपालले अपनाउनुपर्ने तथ्य–आधारित, निरन्तर र शान्तिपूर्ण कूटनीतिक रणनीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'मौसमी आन्तरिक नाराबाजीको साटो सुदृढ ऐतिहासिक–नक्सा प्रमाण र निरन्तर कूटनीतिक वार्ता नै असमान शक्ति सन्तुलनमा पनि राष्ट्रिय भूगोल जोगाउने परिपक्व मार्ग हो ।',
      sections: [
        [
          '१. सुगौली सन्धि र ऐतिहासिक प्रमाणको आधार',
          'सुगौली सन्धि धारा ५ बमोजिम काली नदी पूर्वको भूभाग नेपालको रहेको, ब्रिटिस सर्वे नक्सा–२०१८ को जनगणना र तिरो रसिदले लिम्पियाधुरालाई मुहान देखाउने तथा सुस्तामा नदीको धार परिवर्तनले विवाद निम्त्याएको तथ्य स्पष्ट छ ।',
        ],
        [
          '२. निरन्तर कूटनीतिक र सीमा–विकास रणनीति',
          'परराष्ट्र सचिवस्तरीय संयुक्त सीमा कार्यदलको नियमित बैठक सक्रिय पार्ने, मूल ऐतिहासिक नक्सा र अभिलेखको प्रामाणिक डिजिटल कोष तयार गर्ने, EPG प्रतिवेदन र ट्र्याक–२ संवाद निरन्तर राख्ने तथा व्यास–छाङ्रु क्षेत्रका बासिन्दाका लागि स्वदेशी बाटो–स्वास्थ्य–सञ्चार सेवा विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल ऐतिहासिक प्रमाण, शान्त निरन्तर कूटनीतिक वार्ता र सीमावर्ती बस्ती विकासले शान्तिपूर्ण सीमा समाधानको आधार तयार पार्दछन् ।',
    },
    rubric: [
      ['Cited 1816 Sugauli Art. 5, Limpiyadhura hydrological/census evidence, and Susta river shifts.', 'सुगौली सन्धि धारा ५, लिम्पियाधुरा प्रमाण र सुस्ता धार परिवर्तन सही समेटिएको ।'],
      ['Advocated quiet regular FS talks, digitized archives, EPG/Track-II, and Byas infrastructure.', 'नियमित वार्ता, डिजिटल अभिलेख, EPG र व्यास बस्ती सेवा सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3111',
    subject: 'Trade Diversification & Northern Transit',
    marks: 5,
    sourceTitle: 'Nepal–China Transit and Transport Agreement Protocol (2019)',
    sourcePath: ECON_PDF,
    en: {
      title: 'Operationalizing Nepal–China Transit Protocol: Making Northern Sea & Land Ports Economically Viable',
      question:
        'Although Nepal signed the 2019 Transit Protocol granting access to seven Chinese sea and dry ports (Tianjin, Shenzhen, Lianyungang, Zhanjiang, Lanzhou, Lhasa, Xigatse), virtually zero third-country trade uses northern corridors today. Diagnose why and propose practical steps.',
      introduction:
        'Breaking single-neighbor transit dependence strategically requires turning paper port rights across Tibet into cost-competitive Himalayan logistics.',
      sections: [
        [
          '1. Geographic & Cost Barriers Along Northern Transit',
          'Long 3,000+ km distances across high-altitude Tibetan plateaus to Tianjin sea ports cost far more than ~1,000 km flat rail to Kolkata/Haldia, compounded by landslide-prone Rasuwagadhi/Tatopani cliff roads and seasonal winter closures.',
        ],
        [
          '2. Making Northern Corridors Commercially Viable',
          'Prioritize upgrading all-weather Rasuwagadhi, Korala (Mustang), and Kimathanka highways with landslide tunnels/snow-sheds; link cargo smoothly to Tibet’s Xigatse/Kerung railhead; target specialized high-value low-weight goods (e-commerce parcels, herbs, Pashmina, Japanese/Korean car parts) rather than heavy bulk cement; and automate bilingual customs clearance.',
        ],
      ],
      conclusion:
        'Targeting high-value Tibetan/East-Asian e-commerce along all-weather Korala and Kerung links operationalizes Nepal’s strategic transit diversification.',
    },
    ne: {
      title: 'नेपाल–चीन पारवहन प्रोटोकल कार्यान्वयन: उत्तरी सामुद्रिक र सुक्खा बन्दरगाहको व्यावहारिक उपयोग',
      question:
        'चीनका तियानजिन, सेन्जेन, ल्हासा, सिगात्सेलगायत ७ बन्दरगाह प्रयोग गर्ने पारवहन प्रोटोकल भए पनि व्यवहारमा उत्तरी नाकाबाट तेस्रो मुलुकको व्यापार लगभग शून्य छ । यसका कारण र व्यावहारिक उपयोग उपाय लेख्नुहोस् ।',
      introduction:
        'एकातर्फको पारवहन निर्भरता कम गर्ने रणनीतिक सम्झौतालाई कागजबाट व्यवहारमा उतार्न हिमाली सडक सुधार र लक्षित उच्च–मूल्य कार्गो छनोट आवश्यक छ ।',
      sections: [
        [
          '१. उत्तरी पारवहनका भौगोलिक र लागत अवरोध',
          'कोलकाता (~१,००० किमी) को तुलनामा तियानजिन (~३,०००+ किमी उच्च पठार) को महँगो ढुवानी भाडा तथा रसुवागढी–तातोपानी सडकमा निरन्तर पहिरो र हिउँदे अवरोध ।',
        ],
        [
          '२. व्यावसायिक सम्भाव्यता बढाउने उपाय',
          'रसुवागढी, कोरोला र किमाथाङ्का नाकालाई बाह्रै महिना चल्ने सुरुङ–सुरक्षित राजमार्ग बनाउने, केरुङ–सिगात्से रेल सञ्जालसँग जोड्ने र भारी सामानभन्दा पूर्वी एसियाली इलेक्ट्रोनिक्स, ई–कमर्स पार्सल र जडीबुटीमा केन्द्रित भन्सार सरलीकरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बाह्रै महिना चल्ने उत्तरी सडक–रेल र उच्च–मूल्य पूर्वी एसियाली कार्गोले पारवहन विविधीकरणलाई व्यावसायिक बनाउँछन् ।',
    },
    rubric: [
      ['Contrasted 3,000+ km plateau freight cost and cliff landslides against Kolkata rail.', 'लामो पठार ढुवानी लागत र रसुवा–तातोपानी पहिरो अवरोध पहिचान गरिएको ।'],
      ['Targeted all-weather Korala/Kerung roads, Xigatse railhead, and high-value e-cargo.', 'बाह्रै महिना नाका सुधार, रेल आबद्धता र उच्च–मूल्य कार्गो सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3112',
    subject: 'Border Governance & Security',
    marks: 5,
    sourceTitle: 'Nepal–India Open Border Management & APF Border Outposts',
    sourcePath: CONST_PDF,
    en: {
      title: 'Governing the 1,880-km Open Nepal–India Border: Balancing Mobility With Security',
      question:
        'The open Nepal–India border sustains deep family, cultural, and daily livelihood ties—yet also enables smuggling, human trafficking, counterfeit currency, and cross-border crime. How can Nepal modernize border security without harming daily citizen mobility?',
      introduction:
        'Securing an open border means introducing smart digital identification and joint intelligence—not erecting barbed walls that sever ancient *Roti-Beti* kinship ties.',
      sections: [
        [
          '1. Twin Mandate: Human Mobility vs Illicit Flows',
          'Millions cross freely for healthcare, weddings, markets, and seasonal work; meanwhile, porous unmanned tracks outside main customs points facilitate gold/narcotics smuggling and criminal escape.',
        ],
        [
          '2. "Smart Regulated Open Border" Without Closing Crossing Rights',
          'Equip Armed Police Force (APF) Border Outposts (BOPs) with thermal/CCTV drones along unmanned gaps; deploy voluntary quick biometric/ID check-in counters at major transit gates without requiring passports/visas; establish real-time Nepal–India customs/police crime-alert hotlines; and build integrated joint veterinary/SPS checkposts.',
        ],
      ],
      conclusion:
        'APF smart-surveillance BOPs paired with quick ID logging at major crossings secure the border while keeping citizen mobility warm and open.',
    },
    ne: {
      title: '१,८८० किमी खुला नेपाल–भारत सिमाना व्यवस्थापन: आवागमन सहजता र सुरक्षा सन्तुलन',
      question:
        'नेपाल–भारत खुला सिमानाले पारिवारिक–सांस्कृतिक र दैनिक आर्थिक सम्बन्ध जोडे पनि तस्करी, मानव बेचबिखन र अपराध लुक्ने चुनौती बढाएको छ । नागरिक आवागमन नरोकी सिमाना कसरी व्यवस्थित गर्ने, लेख्नुहोस् ।',
      introduction:
        'खुला सिमानाको व्यवस्थापन भनेको काँडेतार लगाउनु होइन, बरु डिजिटल पहिचान अभिलेख र प्रविधि–युक्त संयुक्त निगरानीबाट अवाञ्छित गतिविधि रोक्नु हो ।',
      sections: [
        [
          '१. आवागमन स्वतन्त्रता र अवैध कारोबारको दोहोरो चुनौती',
          'उपचार, विवाह र किनमेलका लागि सहज आवागमन जनजीविकासँग जोडिएको छ भने नाकाबाहिरका चोर बाटोबाट सुन, लागुऔषध र अपराधी पलायन भइरहेका छन् ।',
        ],
        [
          '२. स्मार्ट तथा नियमनयुक्त खुला सिमाना मोडल',
          'सशस्त्र प्रहरी बल (APF) का BOP लाई ड्रोन–सीसीटीभी र संयुक्त गस्तीबाट सुदृढ पार्ने, मुख्य नाकामा भिसाबिनै छिटो डिजिटल परिचयपत्र इन्ट्री अभिलेख राख्ने तथा दुवै देशका भन्सार–प्रहरीबीच वास्तविक–समय अपराध सूचना आदानप्रदान लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्मार्ट APF निगरानी र सहज परिचयपत्र अभिलेख प्रणालीले जनस्तरको सम्बन्ध जोगाउँदै सीमा अपराध नियन्त्रण गर्दछन् ।',
    },
    rubric: [
      ['Protected cultural/livelihood cross-border mobility against barbed-wire overreactions.', 'जनस्तरको सहज आवागमन जोगाउने र तस्करी/अपराध नियन्त्रण सन्तुलन गरिएको ।'],
      ['Proposed drone/CCTV-equipped APF BOPs, visa-free quick ID logging, and joint hotlines.', 'स्मार्ट APF BOP, भिसारहित परिचय अभिलेख र संयुक्त हटलाइन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3113',
    subject: 'Geo-Economics & Connectivity',
    marks: 10,
    sourceTitle: 'Trilateral Geo-Economics & Nepal’s Transit-Bridge Vision',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'From "Yam Between Two Boulders" to "Vibrant Economic Bridge" Between India & China',
      question:
        'In the 18th century, Prithvi Narayan Shah described Nepal as a fragile "yam between two boulders." Today, economists urge repositioning Nepal as a dynamic economic, energy, and digital bridge linking booming Indian and Chinese markets. Assess feasibility and policy prerequisites.',
      introduction:
        'Turning geography from a landlocked vulnerability into a central South-East Asian crossroads requires world-class corridors, regulatory neutrality, and peace.',
      sections: [
        [
          '1. Geographic Reality vs Unrealistic Transit Fantasies',
          'Direct China–India trade prefers cheaper maritime shipping via Malacca or coastal hubs—meaning Nepal cannot win heavy container transshipment easily; instead, Nepal’s realistic bridge lies in *Southwest China (Tibet/Sichuan) ↔ Northern India (UP/Bihar)* regional supply chains, Himalayan tourism circuits, and cross-border green energy.',
        ],
        [
          '2. Building Pragmatic Trilateral Bridge Pillars',
          'Complete north–south fast-track highway/rail corridors (Birgunj–Kathmandu–Rasuwagadhi and Jogbani–Kimathanka) to serve Tibet–Bihar trade; position Nepal as an integrated Himalayan green-hydropower and data-center hub; attract neutral third-country FDI serving both giant consumer markets under SAFTA/bilateral rules of origin; and foster joint Buddhist-Himalayan cross-border tourism.',
        ],
      ],
      conclusion:
        'Targeting Tibet–North India regional logistics, clean energy, and trilateral Buddhist tourism turns Nepal’s location into real prosperity.',
    },
    ne: {
      title: '"दुई ढुङ्गाबीचको तरुल" बाट भारत र चीन जोड्ने "जीवन्त आर्थिक पुल" तर्फको रूपान्तरण',
      question:
        'नेपाललाई दुई विशाल छिमेकीबीचको संवेदनशील तरुल मात्र नभई गतिशील आर्थिक, ऊर्जा र पारवहन पुलमा रूपान्तरण गर्ने सम्भावना, भू–आर्थिक यथार्थ र आवश्यक नीतिगत पूर्वाधार विश्लेषण गर्नुहोस् ।',
      introduction:
        'विश्वका दुई ठुला अर्थतन्त्रको बीचमा रहेको नेपालले समुद्री मार्गको सट्टा तिब्बत–सिचुआन र उत्तर भारत (यूपी–बिहार) बीचको क्षेत्रीय करिडोर र हरित ऊर्जामा अवसर खोज्नुपर्दछ ।',
      sections: [
        [
          '१. भू–आर्थिक यथार्थ र व्यावहारिक क्षेत्र पहिचान',
          'बेइजिङ–मुम्बई समुद्री ढुवानीसँग प्रतिस्पर्धा सम्भव नभए पनि तिब्बत र उत्तर भारतको बजार जोड्ने क्षेत्रीय आपूर्ति शृङ्खला, हरित जलविद्युत् र संयुक्त हिमाली पर्यटन नेपालको वास्तविक सामर्थ्य हो ।',
        ],
        [
          '२. त्रिदेशीय आर्थिक पुलका ठोस स्तम्भहरू',
          'उत्तर–दक्षिण द्रुतमार्ग (रसुवागढी–वीरगन्ज, किमाथाङ्का–जोगबनी) पूरा गर्ने, हरित ऊर्जा र डेटा सेन्टर हब विकास गर्ने, दुवै बजार लक्षित स्वदेशी मूल्य–अभिवृद्धि उद्योगमा FDI भित्र्याउने र बौद्ध–हिमाली संयुक्त पर्यटन सर्किट चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तिब्बत–उत्तर भारत उत्तर–दक्षिण करिडोर, स्वच्छ ऊर्जा र त्रिदेशीय पर्यटनले नेपाललाई व्यावहारिक आर्थिक पुल बनाउँछन् ।',
    },
    rubric: [
      ['Distinguished sea-lane fantasy from realistic Tibet/Sichuan–North India regional corridors.', 'समुद्री तुलनाभन्दा तिब्बत–उत्तर भारत क्षेत्रीय करिडोर यथार्थपरक देखाइएको ।'],
      ['Proposed north-south corridors, green-hydro/data hub, rules-of-origin FDI, and tourism.', 'उत्तर–दक्षिण करिडोर, ऊर्जा/डेटा हब र संयुक्त पर्यटन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3114',
    subject: 'Economic Diplomacy & Missions',
    marks: 5,
    sourceTitle: 'Foreign Policy 2077 & MoFA Economic Diplomacy Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming Nepali Embassies Around Measurable Economic Diplomacy KPIs',
      question:
        'Nepal maintains 30+ diplomatic missions abroad—yet ambassadors spend disproportionate time on ceremonial protocol rather than landing FDI, export buyers, or tourism charters. Design a KPI-driven economic diplomacy overhaul.',
      introduction:
        'In a cash-strapped developing nation, every foreign embassy must justify its dollar budget through measurable trade, investment, tourism, and diaspora outcomes.',
      sections: [
        [
          '1. Weaknesses of Protocol-Heavy Missions',
          'Political ambassadorial spoils appointments without commercial/trade literacy, zero dedicated Commercial Attachés inside key capitals, and absence of quantified annual mission scorecards turn embassies into passive visa/passport counters.',
        ],
        [
          '2. KPI Contracts & Professional Commercial Desks',
          'Sign annual *Economic Diplomacy Performance Contracts* with every Ambassador measuring verified trade-fair B2B deals, vetted FDI leads routed to IBN, tour-operator familiarization trips, and zero-backlog labor welfare rescues; deploy trained MoICS Commercial Attachés to top trading/GCC hubs; and mobilize NRN tech/business networks systematically.',
        ],
      ],
      conclusion:
        'Performance-contract KPIs and specialized Commercial Attachés turn diplomatic missions into active engines of export and FDI.',
    },
    ne: {
      title: 'नेपाली दूतावासहरूको सुधार: कर्मकाण्डी प्रोटोकलबाट नतिजामुखी आर्थिक कूटनीति (KPI)',
      question:
        'विदेशस्थित ३०+ नेपाली नियोगहरू राहदानी र औपचारिक समारोहमा सीमित देखिएको सन्दर्भमा व्यापार, वैदेशिक लगानी, पर्यटन र श्रमिक सुरक्षाको वार्षिक KPI मा आधारित आर्थिक कूटनीति सुधार लेख्नुहोस् ।',
      introduction:
        'अर्थतन्त्र कमजोर रहेको मुलुकका दूतावासहरू राज्यको विदेशी मुद्रा खर्च गर्ने मात्र होइन, निर्यात र लगानी भित्र्याउने व्यावसायिक केन्द्र बन्नुपर्दछ ।',
      sections: [
        [
          '१. परम्परागत नियोग कार्यशैलीका कमजोरी',
          'व्यावसायिक दक्षताबिनाको राजनीतिक राजदूत नियुक्ति, प्रमुख व्यापारिक सहरमा वाणिज्य सहचारी अभाव र मापनयोग्य वार्षिक लक्ष्य प्रणाली नहुनु ।',
        ],
        [
          '२. वार्षिक कार्यसम्पादन करार (KPI) र व्यावसायिक डेस्क',
          'प्रत्येक राजदूतसँग B2B व्यापार सम्झौता, IBN मार्फत ल्याइएको FDI, पर्यटन प्रवर्द्धन र श्रमिक कानुनी उद्धारका सूचकसहितको *आर्थिक कूटनीति करार* गर्ने, वाणिज्य सहचारी खटाउने र गैरआवासीय नेपाली सञ्जाल परिचालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मापनयोग्य KPI करार र दक्ष वाणिज्य सहचारीको व्यवस्थाले नेपाली नियोगहरूलाई निर्यात र लगानीका सक्रिय द्वार बनाउँछन् ।',
    },
    rubric: [
      ['Critiqued political spoils ambassadors, absent trade attachés, and protocol focus.', 'राजनीतिक राजदूत नियुक्ति, वाणिज्य सहचारी अभाव र औपचारिकता आलोचना गरिएको ।'],
      ['Proposed ambassadorial Economic Diplomacy KPIs, Commercial Attachés, and NRN links.', 'राजदूत आर्थिक कूटनीति KPI, वाणिज्य सहचारी र NRN परिचालन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3115',
    subject: 'Soft Power & Public Diplomacy',
    marks: 5,
    sourceTitle: 'Nepal Soft Power Strategy & Cultural Heritage Diplomacy',
    sourcePath: CULT_PDF,
    en: {
      title: 'Nepal’s Soft Power: Leveraging Lumbini, Sagarmatha & Sagarmatha Sambad in Global Diplomacy',
      question:
        'How can small landlocked states punch far above their economic weight using Soft Power? Analyze how Nepal can convert Lumbini’s peace legacy, Mount Everest’s ecological symbolism, and platforms like *Sagarmatha Sambad* into global diplomatic influence.',
      introduction:
        'While Nepal lacks military or economic heft, few nations hold unmatched global symbols of peace (Buddha’s birthplace) and planetary ecology (Sagarmatha).',
      sections: [
        [
          '1. Under-Leveraged Pillars of Nepali Soft Power',
          'Sagarmatha (Everest), Lumbini (UNESCO birthplace of Gautama Buddha), Kathmandu’s living Newar heritage, and brave humanitarian Gurkha/UN peacekeepers enjoy extraordinary global goodwill—yet inconsistent domestic diplomacy lets neighbors host international Buddhist summits without Nepal leading.',
        ],
        [
          '2. Institutionalizing Public & Track-II Diplomacy',
          'Establish *Sagarmatha Sambad* as an uninterrupted biennial global forum on Mountain Climate Justice (like Singapore’s Shangri-La or India’s Raisina Dialogue); lead international Buddhist Peace & Interfaith initiatives out of Lumbini International Peace Center; and sponsor Nepalese culinary, film, and academic fellowships worldwide.',
        ],
      ],
      conclusion:
        'Consistent institutional stewardship of *Sagarmatha Sambad* and Lumbini peace leadership multiplies Nepal’s diplomatic voice globally.',
    },
    ne: {
      title: 'नेपालको सफ्ट पावर (Soft Power): लुम्बिनी, सगरमाथा संवाद र सांस्कृतिक कूटनीति',
      question:
        'सैन्य र आर्थिक शक्ति सीमित भए पनि नेपालले बुद्ध जन्मस्थल लुम्बिनी, सगरमाथाको पर्यावरणीय प्रतीक र "सगरमाथा संवाद" जस्ता मञ्चमार्फत विश्व कूटनीतिमा आफ्नो प्रभाव कसरी बढाउन सक्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'शान्तिका अग्रदूत बुद्ध, विश्वको सर्वोच्च शिखर सगरमाथा र अद्वितीय हिमाली संस्कृति नेपालका अतुलनीय अन्तर्राष्ट्रिय "सफ्ट पावर" पुँजी हुन् ।',
      sections: [
        [
          '१. उपयोग हुन नसकेका सफ्ट पावर स्रोत',
          'सगरमाथा, लुम्बिनी, जीवित नेवार–हिमाली सम्पदा र शान्ति सेनाप्रति विश्वव्यापी सद्भाव रहे पनि निरन्तर संस्थागत कूटनीतिक नेतृत्व अभावले अन्तर्राष्ट्रिय बौद्ध तथा हिमाली मञ्चमा नेपाल पछि परेको छ ।',
        ],
        [
          '२. सार्वजनिक कूटनीति र सगरमाथा संवाद संस्थागतकरण',
          '*सगरमाथा संवाद* लाई हिमाली जलवायु न्यायको नियमित द्विवार्षिक विश्व मञ्चका रूपमा स्थापित गर्ने, लुम्बिनीबाट विश्व शान्ति र अन्तर–धार्मिक सम्मेलन नेतृत्व गर्ने तथा नेपाली कला, चलचित्र र प्राज्ञिक छात्रवृत्ति प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सगरमाथा संवादको निरन्तरता र लुम्बिनी शान्ति नेतृत्वले सानो राष्ट्र नेपालको विश्वव्यापी कूटनीतिक ओज कई गुणा बढाउँछन् ।',
    },
    rubric: [
      ['Identified Lumbini, Sagarmatha, heritage, and peacekeepers as Nepal’s soft-power assets.', 'लुम्बिनी, सगरमाथा, सम्पदा र शान्ति सेना सफ्ट पावरका रूपमा पहिचान गरिएको ।'],
      ['Proposed institutionalizing Sagarmatha Sambad for climate and Lumbini peace forums.', 'सगरमाथा संवाद नियमितता र लुम्बिनी विश्व शान्ति नेतृत्व सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3116',
    subject: 'AI Policy & Digital Sovereignty',
    marks: 5,
    sourceTitle: 'National AI Concept Paper & Multilingual Digital Preservation',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Formulating Nepal’s National AI Strategy & Preserving Nepali/Indigenous Languages in LLMs',
      question:
        'As generative AI tools reshape governance, education, and software exports, under-resourced Nepali and 124+ indigenous languages risk marginalization or hallucinated distortions in global AI models. Outline priorities for Nepal’s National AI Strategy.',
      introduction:
        'Without deliberate public investment in clean open Nepali language corpora and ethical AI governance, Nepal remains solely a passive consumer of foreign AI.',
      sections: [
        [
          '1. Risks of Linguistic Exclusion & Passive AI Consumption',
          'Global LLMs perform poorly in Devanagari legal/administrative Nepali, Maithili, Tamang, or Newari speech—excluding rural citizens from AI medical/agri advisory apps while threatening junior BPO/coding jobs unless Nepali engineers upskill.',
        ],
        [
          '2. Strategic Pillars of a Sovereign Nepalese AI Roadmap',
          'Fund open-access public *Nepali & Indigenous Speech/Text Corpora* via NAST, Madan Puraskar Pustakalaya, and universities; embed AI-engineering and data science into Nepalese IT curricula targeting high-value global AI services; and establish risk-based public AI ethics guidelines protecting citizen privacy and deepfake safety.',
        ],
      ],
      conclusion:
        'Investing in open Nepali/indigenous language datasets and upskilling IT youth ensures Nepal shapes AI equitably rather than being left behind.',
    },
    ne: {
      title: 'राष्ट्रिय एआई (AI) रणनीति र ठुला भाषा मोडल (LLMs) मा नेपाली तथा मातृभाषा संरक्षण',
      question:
        'जेनेरेटिभ एआईले शासन, शिक्षा र सफ्टवेयर बजार बदल्दै जाँदा नेपाली तथा १२४+ मातृभाषा विश्व एआई डेटामा कमजोर हुने र युवा आईटी रोजगारी जोखिममा पर्ने अवस्था छ । नेपालको राष्ट्रिय एआई रणनीतिका प्राथमिकता लेख्नुहोस् ।',
      introduction:
        'आफ्नै भाषा, कानुन र संस्कृति समेटिएको खुला डेटाबेस र दक्ष एआई जनशक्ति तयार नगरे नेपाल केवल विदेशी एआई उपभोक्तामा सीमित हुनेछ ।',
      sections: [
        [
          '१. भाषिक वञ्चितीकरण र प्रविधि परनिर्भरताका जोखिम',
          'विश्वव्यापी एआई मोडलमा नेपाली प्रशासनिक शब्दावली, मैथिली, नेवारी वा तामाङ भाषा र आवाज कम हुँदा ग्रामीण कृषि–स्वास्थ्य सेवामा उपयोग सीमित हुने र परम्परागत कोडिङ काम घट्ने जोखिम छ ।',
        ],
        [
          '२. सार्वभौम नेपाली एआई रणनीतिका स्तम्भ',
          'नास्ट (NAST), मदन पुरस्कार पुस्तकालय र विश्वविद्यालयमार्फत खुला *नेपाली र मातृभाषा पाठ–ध्वनि डेटासेट* निर्माण गर्ने, विश्वविद्यालयमा एआई/डेटा साइन्स सीप बढाउने र गोपनीयता–डिपफेक नियमनसहितको एआई आचारसंहिता लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'खुला नेपाली–मातृभाषा डेटासेट र एआई दक्ष जनशक्ति निर्माणले नेपाललाई एआई युगको सक्रिय लाभग्राही बनाउँछ ।',
    },
    rubric: [
      ['Flagged weak Devanagari/indigenous language coverage in global LLMs and junior job risks.', 'विश्व एआईमा नेपाली–मातृभाषा कमजोरी र रोजगारी जोखिम औँल्याइएको ।'],
      ['Proposed open Nepali/indigenous corpora, university AI upskilling, and safety rules.', 'खुला भाषा डेटासेट, एआई सीप र नैतिक नियमन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3117',
    subject: 'IT Infrastructure & Digital Economy',
    marks: 5,
    sourceTitle: 'Digital Nepal Framework & IT Park Revitalization',
    sourcePath: ECON_PDF,
    en: {
      title: 'Reviving Dormant IT Parks (Banepa/Butwal) & Scaling Nepal’s Global Remote BPO Sector',
      question:
        'While Nepal’s private software startups export hundreds of millions of dollars from rented apartments, the government’s flagship Banepa IT Park sat largely vacant for nearly two decades. Diagnose the failure and redesign modern IT export hubs.',
      introduction:
        'Software engineers gravitate toward reliable fiber internet, urban talent pools, flexible co-working spaces, and clean cafes—not isolated bureaucratic buildings.',
      sections: [
        [
          '1. Why Old Top-Down IT Parks Stalled',
          'Banepa IT Park suffered poor Kathmandu-commute connectivity, rigid government tenancy rules, absent vibrant startup ecosystems, and lack of dedicated Tax/FDI facilitation.',
        ],
        [
          '2. Modern Private-Led Tech Hubs & Export Enablers',
          'Convert Banepa IT Park via PPP into an affordable *AI/Robotics R&D, Data-Center, and Residential Bootcamp* campus while empowering private university-linked Tech Innovation Hubs across Kathmandu, Pokhara, Biratnagar, and Butwal; expand affordable symmetrical dark-fiber broadband nationwide; and stabilize corporate tax-export exemptions for software/BPO firms.',
        ],
      ],
      conclusion:
        'PPP-managed tech ecosystems in cities with fast broadband and stable export tax rules outperform isolated state monuments.',
    },
    ne: {
      title: 'निष्क्रिय आईटी पार्क (बनेपा/बुटवल) पुनरुत्थान र विश्वव्यापी सफ्टवेयर/BPO निर्यात विस्तार',
      question:
        'नेपालका निजी सफ्टवेयर कम्पनीले कोठामै बसेर करोडौँ डलरको आईटी सेवा निर्यात गरिरहँदा सरकारी बनेपा आईटी पार्क वर्षौँ खाली रहनुको कारण खोतल्दै आधुनिक प्रविधि हब र निर्यात सहजीकरण उपाय लेख्नुहोस् ।',
      introduction:
        'प्रविधि उद्यमलाई अलग–थलग सरकारी भवन होइन, उच्च गतिको इन्टरनेट, प्रतिभावान युवाको सहज पहुँच र लचिलो स्टार्टअप वातावरण चाहिन्छ ।',
      sections: [
        [
          '१. सरकारी आईटी पार्क असफल हुनाका कारण',
          'बनेपा आईटी पार्कमा यातायात–बसाइ असुविधा, कडा सरकारी भाडा–नियम, जीवन्त स्टार्टअप संस्कृति अभाव र कर–बैङ्किङ सहजीकरण नहुनु ।',
        ],
        [
          '२. PPP टेक हब र सफ्टवेयर निर्यात प्रवर्द्धन',
          'बनेपा पार्कलाई PPP मोडलमा एआई/रोबोटिक्स अनुसन्धान तथा आवासीय कोडिङ क्याम्पसमा बदल्ने; पोखरा, विराटनगर र बुटवलका विश्वविद्यालय नजिक निजी सह–कार्य हब, सस्तो फाइबर ब्रोडब्यान्ड र सफ्टवेयर निर्यातमा स्थिर कर सहुलियत लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'PPP प्रविधि हब, सस्तो उच्च–गति फाइबर र स्थिर सफ्टवेयर कर नीतिले आईटी निर्यातलाई अर्थतन्त्रको प्रमुख खम्बा बनाउँछन् ।',
    },
    rubric: [
      ['Diagnosed Banepa IT Park isolation, rigid bureaucracy, and missing startup ecosystem.', 'बनेपा आईटी पार्क असफलताको प्रशासनिक–भौगोलिक कारण औँल्याइएको ।'],
      ['Proposed PPP R&D conversion, regional city tech hubs, fast fiber, and export tax stability.', 'PPP रूपान्तरण, सहरिया टेक हब, फाइबर र कर स्थिरता सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3118',
    subject: 'Space Technology & Geospatial Data',
    marks: 5,
    sourceTitle: 'NAST CubeSat Initiatives (NepaliSat-1) & Geospatial Data Policy',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Harnessing Space & Satellite Geospatial Data for Precision Agriculture, Forests & Disasters',
      question:
        'Following student/NAST milestones like *NepaliSat-1* and *Munal* CubeSats, how can Nepal practically leverage Earth-Observation satellite imagery and GIS platforms to cut crop losses, monitor wildfires, and guide disaster rescue?',
      introduction:
        'Space data is no longer a luxury for rich powers; open-access satellite telemetry saves real Nepali farms, forests, and villages every monsoon.',
      sections: [
        [
          '1. High-Impact Domestic Use Cases of Satellite Earth Observation',
          'Real-time Sentinel/Landsat/VIIRS thermal imagery detects Terai/Chure forest fires within hours, maps glacial lake expansion and landslide scars instantaneously, and estimates crop moisture/NDVI drought stress across 753 municipalities.',
        ],
        [
          '2. Institutionalizing an Open National Spatial Data Infrastructure (NSDI)',
          'Integrate Survey Department, DHM, MoFE, and NAST satellite analytics into an accessible municipal GIS/BIPAD portal providing localized SMS drought/fire alerts to farmers and CFUGs; nurture domestic aerospace/GIS engineering startups rather than keeping satellite data locked inside academic reports.',
        ],
      ],
      conclusion:
        'Connecting satellite thermal/NDVI analytics straight into BIPAD and municipal farmer alerts turns space science into grassroots resilience.',
    },
    ne: {
      title: 'अन्तरिक्ष तथा भू–उपग्रह (Satellite/GIS) डेटा: कृषि, वन डढेलो र विपद् व्यवस्थापनमा उपयोग',
      question:
        'नेपालीस्याट–१ र मुनालजस्ता भू–उपग्रह पहलपछि नेपालले पृथ्वी–अवलोकन स्याटेलाइट र GIS प्रविधिलाई व्यावहारिक रूपमा बाली अनुमान, वन डढेलो नियन्त्रण र विपद् उद्धारमा कसरी उपयोग गर्न सक्दछ, लेख्नुहोस् ।',
      introduction:
        'अन्तरिक्ष तथा भू–उपग्रह प्रविधि विलासिता होइन; डढेलो, हिमताल जोखिम र खडेरीको पूर्वसूचना दिने अत्यन्त किफायती विकास औजार हो ।',
      sections: [
        [
          '१. स्याटेलाइट डेटाका व्यावहारिक राष्ट्रिय उपयोग',
          'वास्तविक–समय थर्मल इमेजरीबाट चुरे–पहाडको वन डढेलो तुरुन्त पत्ता लगाउने, हिमताल फैलावट तथा पहिरो नक्साङ्कन गर्ने र बालीको चिस्यान (NDVI) बाट सुक्खा मूल्याङ्कन गर्ने ।',
        ],
        [
          '२. राष्ट्रिय भू–स्थानिक डेटा प्रणाली (NSDI) र स्थानीय पहुँच',
          'नापी विभाग, जल–मौसम, नास्ट र विपद् प्राधिकरण (BIPAD) का स्याटेलाइट विश्लेषणलाई ७५३ वटै पालिका, किसान र सामुदायिक वनको मोबाइल अलर्टमा जोड्ने तथा स्वदेशी GIS स्टार्टअप प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्याटेलाइट विश्लेषणलाई BIPAD र पालिका मोबाइल सतर्कतासँग जोड्दा अन्तरिक्ष विज्ञान सिधा जनजीवन रक्षामा काम लाग्दछ ।',
    },
    rubric: [
      ['Listed real-time wildfire alerts, GLOF/landslide mapping, and NDVI drought monitoring.', 'वन डढेलो, हिमताल–पहिरो नक्साङ्कन र बाली सुक्खा अनुगमन समेटिएको ।'],
      ['Connected NAST/Survey/DHM analytics into municipal BIPAD/CFUG alerts and GIS startups.', 'नास्ट–BIPAD एकीकरण र स्थानीय मोबाइल अलर्ट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3119',
    subject: 'Biotechnology & Health Security',
    marks: 5,
    sourceTitle: 'National Biotechnology Policy & Post-COVID Health Security',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Building Biotechnology, Vaccine Fill-and-Finish & Genomic Surveillance Readiness',
      question:
        'COVID-19 and recurring dengue/influenza variants exposed Nepal’s near-total dependence on foreign labs for genome sequencing and vaccines. Outline realistic steps to build domestic biotechnology and diagnostic capacity.',
      introduction:
        'While discovering novel mRNA vaccines from scratch takes decades, establishing regional genomic sequencing and sterile vaccine fill-and-finish plants is fully achievable.',
      sections: [
        [
          '1. Current Biotech & Lab Vulnerabilities',
          'During early COVID-19 waves, Nepal shipped swabs abroad awaiting variant confirmation for weeks, while National Public Health Laboratory (NPHL) and veterinary vaccine facilities suffered outdated equipment and biosafety-level (BSL) bottlenecks.',
        ],
        [
          '2. Pragmatic Biotech Hubs & Regional Public-Health Labs',
          'Equip all seven Provincial Public Health Laboratories with operational PCR/genomic sequencing capacity linked to NPHL; incentivize private/PPP *vaccine fill-and-finish* and diagnostic-reagent manufacturing plants; and fund research at TU/KU/NAST converting Nepal’s vast Himalayan microbial/botanical biodiversity into patented bio-enzymes and diagnostics.',
        ],
      ],
      conclusion:
        'Decentralized provincial genomic surveillance alongside PPP diagnostic/fill-and-finish manufacturing strengthens pandemic self-reliance.',
    },
    ne: {
      title: 'जैविक प्रविधि (Biotechnology), खोप फिल–एण्ड–फिनिस र जिनोमिक निगरानी तयारी',
      question:
        'कोभिड–१९ र डेङ्गुका नयाँ भेरियन्ट परीक्षण तथा खोपका लागि पूर्णतः विदेश निर्भर हुनुपरेको पाठबाट सिक्दै नेपालमा व्यावहारिक जैविक प्रविधि, खोप प्याकेजिङ र प्रादेशिक जिनोमिक प्रयोगशाला निर्माण गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'सुरुवातदेखि नै नयाँ खोप आविष्कार गर्न समय लागे पनि रोग पहिचान, जिनोमिक सिक्वेन्सिङ र खोप फिल–एण्ड–फिनिस क्षमता स्वदेशमै विकास गर्न सकिन्छ ।',
      sections: [
        [
          '१. विद्यमान प्रयोगशाला र बायोटेक कमजोरी',
          'महामारी सुरुमा नमुना विदेश पठाएर हप्तौँ कुर्नुपरेको अनुभव तथा राष्ट्रिय जनस्वास्थ्य प्रयोगशाला (NPHL) र पशु खोप केन्द्रमा आधुनिक उपकरण–BSL स्तर अभाव ।',
        ],
        [
          '२. प्रादेशिक जिनोमिक सञ्जाल र बायोटेक उद्योग नीति',
          'सातै प्रदेश जनस्वास्थ्य प्रयोगशालामा जिनोमिक सिक्वेन्सिङ क्षमता जोड्ने, निजी–सरकारी साझेदारीमा *खोप फिल–एण्ड–फिनिस* र डायग्नोस्टिक किट उद्योग प्रवर्द्धन गर्ने तथा त्रिवि–काठमाडौँ विवि–नास्टमा हिमाली जैविक विविधता आधारित बायोटेक शोध लगानी गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक जिनोमिक सञ्जाल र स्वदेशी डायग्नोस्टिक–खोप प्याकेजिङ उद्योगले महामारी तयारीमा आत्मनिर्भरता बढाउँछन् ।',
    },
    rubric: [
      ['Referenced variant-testing bottlenecks and outdated BSL/NPHL diagnostic infrastructure.', 'भेरियन्ट परीक्षण ढिलाइ र प्रयोगशाला क्षमता अभाव पहिचान गरिएको ।'],
      ['Prioritized 7-province genomic surveillance, PPP fill-and-finish, and Himalayan bio-R&D.', 'सात–प्रदेश जिनोमिक सञ्जाल र PPP फिल–एण्ड–फिनिस सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3120',
    subject: 'Science, Innovation & R&D Policy',
    marks: 5,
    sourceTitle: 'National Science, Technology and Innovation Policy 2076',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Overcoming Chronic Underinvestment in STEM R&D (~0.3% GDP) & Academic Commercialization',
      question:
        'Nepal invests barely ~0.3% of GDP in Research and Development (R&D)—compared to 2%–4% in innovation economies—while university theses gather dust on library shelves. Propose practical mechanisms linking STEM research to industry.',
      introduction:
        'Sustainable middle-income growth beyond remittances is impossible without domestic scientific problem-solving in energy, agro-tech, and engineering.',
      sections: [
        [
          '1. Causes of Nepal’s Weak R&D Ecosystem',
          'NAST, UGC, and university engineering/science faculties endure minuscule lab budgets, bureaucratic PPMO hurdles buying specialized lab reagents, and academic promotion systems rewarding paper quantity over patents or industry solutions.',
        ],
        [
          '2. Outcome-Driven R&D Grants & Industry Matching Funds',
          'Commit steadily toward 1% of GDP combined public–private R&D; launch competitive *Industry–University Matching Grants* where cement, hydro, or pharma companies co-fund TU/KU/PU labs solving real production defects; exempt research lab instruments from rigid low-bid rules; and protect university IP revenue-sharing for faculty inventors.',
        ],
      ],
      conclusion:
        'Industry–university matching grants, patent royalty incentives, and specialized lab procurement rules unlock genuine STEM innovation.',
    },
    ne: {
      title: 'विज्ञान तथा अनुसन्धान (R&D) मा न्यून लगानी (~०.३% GDP) र विश्वविद्यालय–उद्योग शोध व्यावसायिकरण',
      question:
        'नेपालले कुल गार्हस्थ्य उत्पादनको ~०.३% मात्र अनुसन्धानमा खर्च गर्दा विश्वविद्यालयका शोधपत्र दराजमै थन्किने र उद्योगले प्रविधि आयात मात्र गर्ने अवस्था छ । R&D लगानी र व्यावसायिकरण बढाउने उपाय लेख्नुहोस् ।',
      introduction:
        'रेमिट्यान्स–निर्भर अर्थतन्त्रबाट ज्ञान र नवप्रवर्तनमा आधारित मध्यम–आय मुलुक बन्न विज्ञान–प्रविधि अनुसन्धान र उद्योगबीचको सेतु निर्माण अनिवार्य छ ।',
      sections: [
        [
          '१. कमजोर R&D प्रणालीका कारण',
          'नास्ट र विश्वविद्यालय प्रयोगशालामा अत्यन्त न्यून बजेट, अनुसन्धान उपकरण खरिदमा खरिद ऐनको झन्झट र प्राध्यापक बढुवामा पेटेन्ट वा औद्योगिक समाधानको कदर नहुनु ।',
        ],
        [
          '२. उद्योग–विश्वविद्यालय म्याचिङ ग्रान्ट र खरिद सुधार',
          'अनुसन्धान बजेट क्रमशः १% GDP तर्फ बढाउने, उद्योगका वास्तविक समस्या हल गर्न *उद्योग–विश्वविद्यालय सह–लगानी कोष* चलाउने, शोध उपकरणमा लचिलो खरिद नियम लागू गर्ने र आविष्कारक प्राध्यापक–विद्यार्थीलाई पेटेन्ट रोयल्टी हिस्सा दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उद्योग–विश्वविद्यालय म्याचिङ ग्रान्ट र पेटेन्ट रोयल्टी प्रोत्साहनले दराजका शोधलाई बजारको उत्पादनमा बदल्दछन् ।',
    },
    rubric: [
      ['Cited ~0.3% GDP R&D spending, lab procurement hurdles, and shelved academic theses.', '~०.३% शोध खर्च, खरिद अवरोध र दराजमा थन्किने शोधपत्र औँल्याइएको ।'],
      ['Proposed industry-matching grants, IP royalty sharing, and flexible lab procurement.', 'उद्योग–म्याचिङ कोष, पेटेन्ट रोयल्टी र लचिलो खरिद सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3121',
    subject: 'School Education Quality & Equity',
    marks: 10,
    sourceTitle: 'Economic Survey Education Indicators & SEE Quality Analysis',
    sourcePath: ECON_PDF,
    en: {
      title: 'Diagnosing High School Dropout Rates & Grade-10 SEE Quality Disparities Across Nepal',
      question:
        'Although primary enrollment exceeds 96%, nearly 35%–40% of students drop out or fail to complete Grade 12—and SEE results expose massive gaps in Math, Science, and English between community schools and private urban schools. Design structural school reforms.',
      introduction:
        'Universal enrollment on Day 1 means little if systemic teaching gaps push working-class and rural youths out before acquiring functional secondary skills.',
      sections: [
        [
          '1. Structural Drivers of Dropout & SEE Failures',
          'Acute shortages of qualified subject teachers in Math, Science, and English in rural municipal schools; weak teacher accountability under politicized School Management Committees (SMCs); seasonal poverty forcing teen boys into labor; and poor sanitation/menstrual facilities pushing adolescent girls out.',
        ],
        [
          '2. Comprehensive Municipal School Quality Package',
          'Recruit and retain rural STEM/English teachers via hardship top-ups and continuous classroom coaching; depoliticize SMC chair elections and link headteacher performance contracts directly to student learning growth; expand mid-day meals up to Grade 8 alongside separate hygienic girls’ WASH rooms; and reform Grade 10–12 exams from pure rote memorization toward practical problem-solving.',
        ],
      ],
      conclusion:
        'Dedicated rural STEM teacher staffing, depoliticized headteacher accountability, and adolescent WASH/meal support close Nepal’s public–private school divide.',
    },
    ne: {
      title: 'माध्यमिक विद्यालय परित्याग (Dropout) र SEE गुणस्तर असमानताको संरचनात्मक सुधार',
      question:
        'प्रारम्भिक भर्ना दर ९६%+ पुगे पनि कक्षा १२ सम्म झन्डै ३५–४०% विद्यार्थी टुट्ने तथा सामुदायिक र निजी विद्यालयबीच गणित, विज्ञान र अङ्ग्रेजीको SEE नतिजामा विशाल खाडल देखिनुका कारण र सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'विद्यालयमा नाम लेखिनु मात्र पर्याप्त होइन; विपन्न तथा ग्रामीण बालबालिकालाई गुणस्तरीय सिकाइसहित कक्षा १२ सम्म टिकाउनु वास्तविक शैक्षिक न्याय हो ।',
      sections: [
        [
          '१. कक्षा छाड्ने दर र SEE असफलताका कारण',
          'ग्रामीण सामुदायिक विद्यालयमा गणित–विज्ञान–अङ्ग्रेजी विषयगत शिक्षक अभाव, विद्यालय व्यवस्थापन समितिमा राजनीतिकरण, आर्थिक कारणले किशोर–श्रम र किशोरीमैत्री शौचालय–प्याड अभाव ।',
        ],
        [
          '२. सामुदायिक विद्यालय गुणस्तर रूपान्तरण प्याकेज',
          'दुर्गममा STEM शिक्षकका लागि विशेष प्रोत्साहन भत्ता, प्रधानाध्यापकसँग सिकाइ नतिजामा आधारित कार्यसम्पादन करार, कक्षा ८ सम्म दिवा खाजा र सुरक्षित किशोरी शौचालय विस्तार तथा रटानको साटो प्रयोगात्मक मूल्याङ्कन लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विषयगत STEM शिक्षक व्यवस्थापन, गैर–राजनीतिक प्रधानाध्यापक जवाफदेहिता र किशोरी–मैत्री वातावरणले सामुदायिक शिक्षाको स्तर उकास्छन् ।',
    },
    rubric: [
      ['Diagnosed STEM/English teacher deficits, SMC politics, poverty labor, and WASH dropouts.', 'STEM शिक्षक अभाव, SMC राजनीति र गरिबी–सरसफाइ ड्रपआउट पहिचान गरिएको ।'],
      ['Proposed rural STEM incentives, headteacher KPI contracts, Grade 8 meals, and girls’ WASH.', 'STEM भत्ता, प्रधानाध्यापक करार, दिवा खाजा र किशोरी शौचालय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3122',
    subject: 'Higher Education Accreditation & Migration',
    marks: 5,
    sourceTitle: 'University Grants Commission (UGC) QAA & NOC Outflow Data',
    sourcePath: ECON_PDF,
    en: {
      title: 'Reforming University Accreditation (UGC QAA) & Stemming Mass Student-Visa Outflows',
      question:
        'Over 110,000+ Nepali students obtain foreign study No Objection Certificates (NOCs) annually—draining hundreds of billions in tuition forex while domestic campuses stand half-empty. Analyze how UGC Quality Assurance and academic calendar reforms reverse this exodus.',
      introduction:
        'Young Nepalis leave for Australia, Japan, and the US not solely for migration—many flee erratic 5-year delays on 4-year bachelor exams and politicized campus closures.',
      sections: [
        [
          '1. Push Factors Driving the NOC Student Exodus',
          'Chronic delays in TU exam publication (results lagging 10–14 months), frequent partisan student-union strikes, outdated rote curricula, and fewer than ~10% of constituent/affiliated colleges achieving UGC Quality Assurance and Accreditation (QAA) push middle-class families abroad.',
        ],
        [
          '2. Predictable Academic Calendars & Global-Standard Domestic Campuses',
          'Enforce an ironclad *Zero-Delay Digital Exam & Transcript Calendar* across all Nepali universities; make UGC QAA accreditation mandatory within 5 years (merging unviable empty colleges); partner selectively with reputable foreign universities for dual-degree in-country programs (*brain retention*); and link NOC foreign-study approvals with strict anti-fraud consultancy audits.',
        ],
      ],
      conclusion:
        'Enforcing predictable 4-year degree completion, QAA quality floors, and dual-degree partnerships retains student talent and forex at home.',
    },
    ne: {
      title: 'विश्वविद्यालय गुणस्तर प्रत्यायन (UGC QAA) र विद्यार्थी पलायन (NOC बहिर्गमन) नियन्त्रण',
      question:
        'वर्षेनी १ लाख १० हजार+ विद्यार्थी विदेश अध्ययन (NOC) का लागि बाहिरिँदा खर्बौँ विदेशी मुद्रा पलायन भएको र स्वदेशी क्याम्पस रित्तिएको अवस्था विश्लेषण गर्दै शैक्षिक पात्रो र UGC QAA सुधार लेख्नुहोस् ।',
      introduction:
        'युवा विद्यार्थी रहरले मात्र होइन, ४ वर्षे स्नातक सक्न ५–६ वर्ष लाग्ने भद्रगोल परीक्षा पात्रो र गुणस्तरहीन पठनपाठनबाट आजित भएर बाहिरिइरहेका छन् ।',
      sections: [
        [
          '१. विद्यार्थी पलायनका प्रमुख आन्तरिक कारण',
          'नतिजा प्रकाशनमा १०–१४ महिना ढिलाइ, दलीय विद्यार्थी सङ्गठनको तालाबन्दी, पुरानो पाठ्यक्रम र अति न्यून क्याम्पसले मात्र UGC बाट गुणस्तर प्रत्यायन (QAA) पाउनु ।',
        ],
        [
          '२. समयबद्ध शैक्षिक पात्रो र गुणस्तर सुधार उपाय',
          'सबै विश्वविद्यालयमा *शून्य–विलम्ब डिजिटल परीक्षा र नतिजा पात्रो* कडाइले लागू गर्ने, ५ वर्षभित्र QAA अनिवार्य गरी कमजोर क्याम्पस मर्ज गर्ने तथा विदेशी विश्वविद्यालयसँग स्वदेशमै संयुक्त डिग्री कार्यक्रम सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयमै परीक्षा–नतिजा, अनिवार्य QAA गुणस्तर र स्वदेशमै अन्तर्राष्ट्रिय स्तरका कार्यक्रमले विद्यार्थी र विदेशी मुद्रा पलायन रोक्दछन् ।',
    },
    rubric: [
      ['Linked 110k+ NOC outflows to multi-month exam delays, campus strikes, and sparse QAA.', '१.१ लाख+ NOC, परीक्षा ढिलाइ र न्यून QAA क्याम्पस औँल्याइएको ।'],
      ['Proposed strict zero-delay digital exam calendars, mandatory QAA mergers, and dual degrees.', 'समयबद्ध डिजिटल परीक्षा पात्रो, अनिवार्य QAA र संयुक्त डिग्री सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3123',
    subject: 'Vocational Education & Apprenticeship',
    marks: 5,
    sourceTitle: 'CTEVT Reforms & Industrial Apprenticeship Guidelines',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Transforming TVET Through Dual Apprenticeship Systems With Nepalese Private Industry',
      question:
        'Why do many CTEVT classroom diplomas fail to guarantee factory or hotel jobs—even as Nepali industries import skilled technicians from India? Explain how a German-style Dual Apprenticeship TVET system solves both gaps simultaneously.',
      introduction:
        'Classroom-only vocational courses taught on obsolete tools fail employers; true skill mastery happens directly on live factory floors and construction sites.',
      sections: [
        [
          '1. Flaws of Supply-Driven Classroom TVET',
          'CTEVT institutes teach outdated theory in fixed classrooms detached from modern CNC machinery, EV diagnostics, or 5-star hospitality protocols—leaving graduates unemployable while manufacturers import foreign fitters.',
        ],
        [
          '2. Scaling Employer-Led Dual Apprenticeships (70:30 Model)',
          'Adopt a 24-month Dual Apprenticeship model (70% paid on-the-job factory/hotel training + 30% CTEVT classroom theory) co-designed with FNCCI/CNI/HAN; reimburse participating employers’ trainee stipends via payroll tax credits or municipal skill funds; and mandate industry-assessor sign-off before issuing skill diplomas.',
        ],
      ],
      conclusion:
        'Shifting CTEVT from classroom lectures to employer-led 70:30 paid apprenticeships aligns Nepalese youth directly with industry vacancies.',
    },
    ne: {
      title: 'व्यावसायिक तथा प्राविधिक शिक्षा (TVET) मा उद्योग–आधारित दोहोरो प्रशिक्षुता (Dual Apprenticeship)',
      question:
        'CTEVT का प्रमाणपत्रधारी युवाले रोजगारी नपाउने तर स्वदेशी उद्योग–होटलले विदेशबाट दक्ष कामदार ल्याउनुपर्ने विरोधाभास कसरी हटाउने ? जर्मन मोडलको दोहोरो प्रशिक्षुता प्रणालीको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'पुराना औजार र कक्षाकोठाको व्याख्यानमा मात्र सीमित तालिमले उद्योगको आधुनिक सीप माग पूरा गर्न नसकेको यथार्थ स्पष्ट छ ।',
      sections: [
        [
          '१. आपूर्ति–मुखी कक्षाकोठा तालिमका कमजोरी',
          'आधुनिक CNC मेसिन, EV मर्मत वा आधुनिक हस्पिटालिटी प्रविधिसँग असम्बन्धित सैद्धान्तिक पठनपाठन र निजी उद्योगको सहभागिता नहुनु ।',
        ],
        [
          '२. ७०:३० दोहोरो प्रशिक्षुता प्रणाली (Dual Apprenticeship)',
          'निजी उद्योग–होटल महासङ्घसँगको सहकार्यमा ७०% कार्यस्थलमै सशुल्क अभ्यास र ३०% कक्षाकोठा सिकाइ हुने २४ महिने प्रशिक्षुता लागू गर्ने, प्रशिक्षार्थी भत्तामा उद्योगलाई कर छुट दिने र उद्योगकै विज्ञबाट अन्तिम सीप मूल्याङ्कन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'उद्योग नेतृत्वको ७०:३० दोहोरो प्रशिक्षुता प्रणालीले सीप–बेरोजगारी र विदेशी दक्ष श्रमिक आयात दुवै अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Exposed paradox of classroom CTEVT unemployment vs imported factory technicians.', 'CTEVT बेरोजगारी र विदेशी दक्ष कामदार आयात विरोधाभास पहिचान गरिएको ।'],
      ['Outlined 70:30 paid workplace-classroom dual apprenticeship with industry tax incentives.', '७०:३० दोहोरो प्रशिक्षुता, कर सहुलियत र उद्योग मूल्याङ्कन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3124',
    subject: 'Health Workforce & Brain Drain',
    marks: 10,
    sourceTitle: 'National Health Policy 2076 & Health Workforce Retention Strategy',
    sourcePath: ECON_PDF,
    en: {
      title: 'Retaining Doctors & Nurses in Rural Public Hospitals: Overcoming Medical Brain Drain',
      question:
        'While Nepal produces thousands of doctors and nurses annually, rural District Hospitals suffer severe specialist shortages as over 2,000+ nurses and young physicians migrate yearly to the UK, US, and Australia. Diagnose push factors and craft retention policies.',
      introduction:
        'Building shiny 15-bed municipal hospital buildings across 753 municipalities achieves zero healthcare impact without motivated doctors, nurses, and lab teams inside them.',
      sections: [
        [
          '1. Push Factors Driving Medical Flight & Urban Clustering',
          'Scandalously low private/public nurse entry pay (often below statutory labor minimums), unsafe hospital workplace assaults against physicians, slow MD/MS residency bottlenecks, and lack of rural equipment, housing, or children’s schooling drive acute flight abroad.',
        ],
        [
          '2. Rural Retention & Ethical Workforce Governance',
          'Enforce strict minimum dignified nurse/intern salary floors across private and public hospitals; guarantee fast-track MD/MS postgraduate seat scholarships exclusively tied to verified 2-year rural public service; build safe residential staff quarters and functioning diagnostics in Karnali/mountain hospitals; and enact strict non-bailable protections against healthcare-worker violence alongside bilateral NHS/OECD ethical recruitment agreements co-investing in Nepali nursing colleges.',
        ],
      ],
      conclusion:
        'Dignified nursing pay, safe workplaces, PG-scholarship rural bonding, and ethical destination-country co-investment keep rural hospitals staffed.',
    },
    ne: {
      title: 'ग्रामीण सरकारी अस्पतालमा चिकित्सक–नर्स टिकाउने नीति र स्वास्थ्य जनशक्ति पलायन (Medical Brain Drain)',
      question:
        'नेपालमा हजारौँ डाक्टर र नर्स उत्पादन हुँदासमेत ग्रामीण जिल्ला अस्पताल विशेषज्ञविहीन रहने र वर्षेनी हजारौँ नर्स–चिकित्सक विदेश पलायन हुने समस्याका कारण खोतल्दै प्रभावकारी टिकाउ र नैतिक भर्ना रणनीति लेख्नुहोस् ।',
      introduction:
        'सबै पालिकामा १५ शय्याको अस्पताल भवन बनाउँदैमा उपचार हुँदैन; तिनमा सुरक्षित, सम्मानित र उत्प्रेरित चिकित्सक–नर्स टिक्ने वातावरण अपरिहार्य छ ।',
      sections: [
        [
          '१. स्वास्थ्यकर्मी पलायन र सहरी केन्द्रीकरणका कारण',
          'निजी–सरकारी अस्पतालमा नर्सको अत्यन्त न्यून पारिश्रमिक, चिकित्सकमाथि हुने कार्यस्थल कुटपिट असुरक्षा, स्नातकोत्तर (MD/MS) सिट सङ्कुचन र दुर्गममा आवास–उपकरण अभाव ।',
        ],
        [
          '२. ग्रामीण टिकाउपन र नैतिक साझेदारी उपाय',
          'सबै अस्पतालमा नर्स र इन्टर्नको सम्मानजनक न्यूनतम तलब कडाइ गर्ने, दुर्गममा २ वर्ष सेवा गर्नेलाई MD/MS छात्रवृत्ति सुनिश्चित गर्ने, सुरक्षित क्वार्टर र स्वास्थ्यकर्मी सुरक्षा कानुन कडा पार्ने तथा गन्तव्य मुलुक (जस्तै बेलायत) सँग नेपाली नर्सिङ कलेजमा सह–लगानीको नैतिक सम्झौता गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सम्मानजनक तलब, सुरक्षित कार्यस्थल र स्नातकोत्तर–आबद्ध दुर्गम सेवाले ग्रामीण अस्पतालमा दक्ष स्वास्थ्य जनशक्ति सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Identified low nurse pay, hospital violence, PG bottlenecks, and missing rural equipment.', 'न्यून नर्स तलब, अस्पताल असुरक्षा र दुर्गम उपकरण अभाव पहिचान गरिएको ।'],
      ['Proposed salary floors, 2-year rural PG bonds, staff quarters, and NHS-style ethical compacts.', 'न्यूनतम तलब कडाइ, दुर्गम MD/MS छात्रवृत्ति र नैतिक सह–लगानी सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3125',
    subject: 'Public Health & Epidemiological Transition',
    marks: 5,
    sourceTitle: 'Nepal STEPS Survey & Multisectoral NCD Action Plan',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Tackling Nepal’s Surging Non-Communicable Disease (NCD) Epidemic: Prevention & Screening',
      question:
        'Non-Communicable Diseases (cardiovascular disease, diabetes, COPD, cancer) now account for over 70% of all deaths in Nepal—catastrophically impoverishing families via late-stage ICU/dialysis bills. Outline primary-care NCD prevention and early screening.',
      introduction:
        'Nepal’s epidemiological profile shifted rapidly from purely infectious fevers to chronic hypertension and diabetes while rural health posts remain designed mainly for episodic acute care.',
      sections: [
        [
          '1. Drivers & Catastrophic Financial Burden of NCDs',
          'High sodium/trans-fat processed diets, pervasive tobacco/alcohol consumption, urban sedentary life, and rural indoor smoke drive silent hypertension (only ~10% controlled)—pushing patients straight into expensive urban emergency rooms.',
        ],
        [
          '2. Scaling PEN Protocols & Preventive Fiscal Levers',
          'Roll out WHO Package of Essential NCD Interventions (PEN) universally across all municipal Basic Health Service Centers—offering free annual blood-pressure, blood-sugar, and cervical-cancer screenings plus continuous generic maintenance drugs; raise aggressive "sin taxes" on tobacco, sugary sodas, and alcohol earmarked directly for NCD prevention; and cap trans-fats strictly.',
        ],
      ],
      conclusion:
        'Universal primary-care PEN screening, steady free generic pills, and sin-tax prevention avert late-stage catastrophic medical bankruptcy.',
    },
    ne: {
      title: 'बढ्दो नसर्ने रोग (NCD) महामारी: उच्च रक्तचाप, मधुमेह र क्यान्सरको प्राथमिक रोकथाम र स्क्रिनिङ',
      question:
        'नेपालको कुल मृत्युको ७०% भन्दा बढी हिस्सा नसर्ने रोग (मुटु, मधुमेह, दम, क्यान्सर) ले ओगट्न थालेको छ र ढिलो पहिचानले परिवारलाई उपचार खर्चमै कङ्गाल बनाउँदै छ । प्राथमिक स्वास्थ्य तहमा रोकथाम र स्क्रिनिङ रणनीति लेख्नुहोस् ।',
      introduction:
        'संक्रामक रोगको तुलनामा नसर्ने दीर्घरोग मुख्य चुनौती बन्दै जाँदा स्वास्थ्य चौकीहरूलाई नियमित स्क्रिनिङ र दीर्घकालीन औषधि व्यवस्थापनमा रूपान्तरण गर्न आवश्यक छ ।',
      sections: [
        [
          '१. नसर्ने रोग वृद्धि र उपचार गरिबीका कारण',
          'अत्यधिक नुन–चिनी–ट्रान्सफ्याट र सुर्ती–मदिरा सेवन, निष्क्रिय जीवनशैली र धुवाँका कारण उच्च रक्तचाप र मधुमेह समयमै पत्ता नलागी सिधै महँगो डायलाइसिस र ICU मा पुग्ने अवस्था छ ।',
        ],
        [
          '२. PEN प्रोटोकल विस्तार र निवारक स्वास्थ्य कर नीति',
          'सबै आधारभूत स्वास्थ्य केन्द्रमा WHO को PEN कार्यक्रममार्फत निःशुल्क वार्षिक रक्तचाप, सुगर र पाठेघर क्यान्सर जाँच र नियमित जेनेरिक औषधि सुनिश्चित गर्ने तथा सुर्ती, गुलियो पेय र मदिरामा उच्च स्वास्थ्य कर लगाई सोही रकम रोकथाममा खर्चिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्राथमिक तहमा नियमित PEN स्क्रिनिङ, निःशुल्क नियमित औषधि र उच्च सुर्ती–चिनी करले नसर्ने रोगको मानवीय र आर्थिक भार घटाउँछन् ।',
    },
    rubric: [
      ['Cited 70%+ NCD mortality shift, silent hypertension, and catastrophic late-stage bills.', '७०%+ NCD मृत्यु र ढिलो उपचारको आर्थिक भार पहिचान गरिएको ।'],
      ['Recommended primary-care PEN screening/generics, trans-fat caps, and earmarked sin taxes.', 'PEN स्क्रिनिङ/निःशुल्क औषधि र सुर्ती–चिनी स्वास्थ्य कर सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3126',
    subject: 'Mental Health & Youth Well-Being',
    marks: 5,
    sourceTitle: 'National Mental Health Strategy 2077 & Suicide Prevention',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Mental Health & Youth Suicide Prevention Policy: Decentralizing Counseling to Schools & Clinics',
      question:
        'Rising youth suicide rates, depression among migrant-left families, and severe stigma mask a silent public-health emergency across Nepal—where fewer than 250 psychiatrists serve 29 million citizens. Design decentralized community mental-health care.',
      introduction:
        'Treating mental health solely inside overcrowded urban psychiatric wards leaves 90% of distressed rural youths and mothers completely unserved.',
      sections: [
        [
          '1. Acute Treatment Gap & Social Stigma',
          'Acute scarcity of clinical psychologists outside Kathmandu, criminalized/taboo perceptions of depression, easy rural access to lethal agricultural pesticides, and post-pandemic academic/unemployment stress leave suicide among leading causes of young adult deaths.',
        ],
        [
          '2. Task-Shifting & Multi-Sectoral Prevention Ecosystem',
          'Integrate WHO mhGAP mental-health screening and counseling training into primary-care medical officers and FCHVs; station trained school counselors across secondary schools alongside national 24/7 multilingual crisis helplines (1166); restrict lethal hazardous pesticide packaging; and cover full outpatient psychotherapy/meds under Social Health Insurance.',
        ],
      ],
      conclusion:
        'School counselors, mhGAP-trained primary clinics, 1166 helplines, and pesticide controls bring lifesaving mental care to every ward.',
    },
    ne: {
      title: 'मानसिक स्वास्थ्य र युवा आत्महत्या रोकथाम नीति: विद्यालय र प्राथमिक क्लिनिकमा परामर्श विस्तार',
      question:
        '२ करोड ९० लाख जनसङ्ख्यामा अत्यन्त न्यून मनोचिकित्सक रहनु तर युवा र वैदेशिक रोजगार परिवारमा आत्महत्या र डिप्रेसन बढ्नु गम्भीर जनस्वास्थ्य सङ्कट हो । विकेन्द्रित सामुदायिक मानसिक स्वास्थ्य नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'मानसिक रोगलाई अझै सामाजिक लाञ्छना मानिँदा र सेवा सहरका सीमित वार्डमा खुम्चिँदा गाउँ–सहरका हजारौँ युवा समयमै परामर्शबाट वञ्चित छन् ।',
      sections: [
        [
          '१. उपचार खाडल र सामाजिक अवरोध',
          'जिल्ला–पालिका तहमा मनोविमर्शकर्ता अभाव, सामाजिक लाञ्छना, शैक्षिक–बेरोजगारी तनाव तथा गाउँमा घातक कीटनाशक विषादीको सहज उपलब्धताले आत्महत्या जोखिम बढाएको छ ।',
        ],
        [
          '२. सामुदायिक परामर्श र बहु–क्षेत्रीय रोकथाम ढाँचा',
          'प्राथमिक स्वास्थ्य चौकीका स्वास्थ्यकर्मी र स्वयंसेविकालाई WHO mhGAP मानसिक स्वास्थ्य तालिम दिने, माध्यमिक विद्यालयमा तालिमप्राप्त परामर्शदाता र ११६६ २४ घण्टे हेल्पलाइन सुदृढ गर्ने, घातक विषादी बिक्री नियमन र स्वास्थ्य बिमामा पूर्ण मानसिक उपचार समेटिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विद्यालय परामर्शदाता, mhGAP प्राथमिक स्वास्थ्य सेवा र विषादी नियमनले मानसिक स्वास्थ्य र जीवन रक्षामा ठोस सुधार ल्याउँछन् ।',
    },
    rubric: [
      ['Identified ~250 psychiatrist shortage, stigma, pesticide lethality, and youth suicide surge.', 'मनोचिकित्सक कमी, लाञ्छना र कीटनाशक–युवा आत्महत्या जोखिम औँल्याइएको ।'],
      ['Proposed WHO mhGAP primary task-shifting, school counselors, 1166 helpline, and insurance.', 'mhGAP प्राथमिक सेवा, विद्यालय परामर्शदाता र बिमा समेट सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3127',
    subject: 'Health Infrastructure Resilience',
    marks: 5,
    sourceTitle: 'National Health Sector Strategic Plan & Pandemic Preparedness',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Medical Oxygen, Blood-Bank Networks & Supply-Chain Resilience Across All Seven Provinces',
      question:
        'During Nepal’s deadly 2021 Delta wave, hospitals ran out of liquid medical oxygen and ICU supplies—yet installed PSA oxygen plants later sat idle from missing maintenance. How should Nepal sustain resilient provincial medical supply chains?',
      introduction:
        'Emergency pandemic equipment delivers zero value during the next crisis if biomedical maintenance contracts and regional logistics lapse immediately after headlines fade.',
      sections: [
        [
          '1. Post-Crisis Infrastructure Neglect',
          'Dozens of PSA oxygen plants, ventilators, and RT-PCR labs purchased in 2021 deteriorated rapidly due to zero dedicated provincial biomedical engineering posts and erratic power backup, while remote mountain blood banks still rely on emergency on-call walking donors.',
        ],
        [
          '2. Sustaining Regional Supply Resilience',
          'Establish regional Provincial Biomedical Engineering & Calibration Workshops maintaining shared preventive maintenance SLAs across all district hospitals; integrate Red Cross/provincial blood-component hubs with cold-chain drone/vehicle delivery; and standardize digitized LMIS (Logistics Management Information System) tracking buffer stocks of oxygen, insulin, and emergency kits.',
        ],
      ],
      conclusion:
        'Provincial biomedical maintenance hubs and digitized LMIS buffer stocks keep emergency oxygen and blood infrastructure battle-ready year-round.',
    },
    ne: {
      title: 'अक्सिजन प्लान्ट, रक्तसञ्चार सञ्जाल र सातै प्रदेशमा स्वास्थ्य आपूर्ति–शृङ्खला उत्थानशीलता',
      question:
        'कोभिड महामारीताका जडान गरिएका दर्जनौँ अक्सिजन प्लान्ट र भेन्टिलेटर पछि मर्मत अभावमा थन्किने अवस्थाको समीक्षा गर्दै सातै प्रदेशमा दिगो बायोमेडिकल मर्मत, रक्तसञ्चार र औषधि आपूर्ति सञ्जाल बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'सङ्कटका बेला किनिएका जीवनरक्षक उपकरण शान्त समयमा मर्मत–सम्भार र दक्ष प्राविधिकबिना कबाड बन्न नदिनु स्वास्थ्य प्रणालीको प्रमुख पाठ हो ।',
      sections: [
        [
          '१. सङ्कटपछिको पूर्वाधार उपेक्षा',
          'जिल्ला अस्पतालमा बायोमेडिकल इन्जिनियर दरबन्दी र मर्मत बजेट नहुँदा PSA अक्सिजन प्लान्ट बिग्रिएर थन्किनु तथा दुर्गममा अझै रक्तसञ्चार कम्पोनेन्ट अभाव रहनु ।',
        ],
        [
          '२. दिगो प्रादेशिक स्वास्थ्य आपूर्ति र मर्मत सञ्जाल',
          'सातै प्रदेशमा साझा बायोमेडिकल इन्जिनियरिङ कार्यशाला खडा गरी वार्षिक मर्मत SLA चलाउने, प्रादेशिक रक्तसञ्चार र कोल्ड–चेन सञ्जाल सुदृढ गर्ने तथा डिजिटल LMIS मार्फत अक्सिजन र अत्यावश्यक औषधि बफर मौज्दात अनुगमन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक बायोमेडिकल मर्मत केन्द्र र डिजिटल LMIS भण्डारण प्रणालीले स्वास्थ्य संकटका बेला जीवनरक्षक आपूर्ति अबाध राख्दछन् ।',
    },
    rubric: [
      ['Critiqued idle post-2021 PSA oxygen plants lacking biomedical engineers/maintenance.', '२०२१ पछिका अक्सिजन प्लान्ट मर्मत अभाव र प्राविधिक शून्यता पहिचान गरिएको ।'],
      ['Proposed provincial biomedical workshops, blood-component hubs, and digitized LMIS buffers.', 'प्रादेशिक बायोमेडिकल कार्यशाला, रक्तसञ्चार र डिजिटल LMIS सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3128',
    subject: 'Cultural Heritage & Repatriation',
    marks: 5,
    sourceTitle: 'Ancient Monument Preservation Act 2013 & UNESCO 1970 Convention',
    sourcePath: CULT_PDF,
    en: {
      title: 'Repatriating Stolen Nepali Sacred Art & Digitizing Endangered Manuscripts & Stone Inscriptions',
      question:
        'Hundreds of sacred Licchavi/Malla stone sculptures stolen from Nepalese *bahals* and *hitis* resurfaced in foreign museums, while centuries-old Sanskrit/Newari palm-leaf manuscripts crumble from humidity. Outline heritage repatriation and digitization reforms.',
      introduction:
        'Bringing home stolen gods like the Patan *Laxmi-Narayan* restores community spiritual continuity—while digital archiving prevents historical erasure forever.',
      sections: [
        [
          '1. Gaps in Domestic Provenance & Anti-Theft Protection',
          'Missing comprehensive national inventory photos previously blocked proving Nepalese origin under the 1970 UNESCO Convention; meanwhile, unguarded rural temples still face theft and priceless stone inscriptions (*Shilalekh*) erode under urban acid rain.',
        ],
        [
          '2. Provenance Registries, Community Custody & Digital Archives',
          'Complete a high-resolution 3D/GIS *National Heritage Inventory* managed by Department of Archaeology and local *Guthis*; partner with diplomatic missions and volunteer provenance researchers (*Lost Arts of Nepal* model) to repatriate stolen icons back into living community *dyochems* rather than dark storage vaults; and scale multi-spectral digitization of National Archives palm-leaf manuscripts.',
        ],
      ],
      conclusion:
        '3D provenance inventories, diplomatic-civic repatriation, and multi-spectral manuscript digitization safeguard Nepal’s living heritage.',
    },
    ne: {
      title: 'चोरिएका नेपाली मूर्तिको फिर्ती (Repatriation) र दुर्लभ शिलालेख–पाण्डुलिपिको डिजिटाइजेसन',
      question:
        'नेपालका बहाल र ढुङ्गेधाराबाट चोरिएर विदेशी सङ्ग्रहालयमा पुगेका लिच्छवि–मल्लकालीन मूर्ति स्वदेश फर्काउने कूटनीतिक–कानुनी प्रयास तथा मक्किँदै गएका ताडपत्र–शिलालेखको डिजिटल संरक्षण कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      introduction:
        'चोरिएका देवमूर्तिलाई समुदायको आस्थामा पुनःस्थापित गर्नु र नासिँदै गएका अभिलेख डिजिटल राख्नु राष्ट्रिय सभ्यता र पहिचान रक्षाको आधार हो ।',
      sections: [
        [
          '१. अभिलेख अभाव र सम्पदा असुरक्षा',
          'सङ्ग्रह गरिएका आधिकारिक तस्बिर–सूची नहुँदा युनेस्को १९७० महासन्धिअनुसार प्रमाण जुटाउन गाह्रो हुनु तथा खुला मन्दिरका मूर्ति र शिलालेख चोरी–क्षरण जोखिममा रहनु ।',
        ],
        [
          '२. ३डी प्रमाण–सूची, सामुदायिक पुनर्स्थापना र डिजिटल अभिलेख',
          'पुरातत्त्व विभाग र गुठीमार्फत देशभरका मूर्तिको ३डी/GIS राष्ट्रिय सूची बनाउने, कूटनीति र नागरिक अभियान सहकार्यबाट मूर्ति फिर्ता ल्याई अँध्यारो गोदाममा होइन मूल सामुदायिक मन्दिरमा सुरक्षित राख्ने तथा राष्ट्रिय अभिलेखालयका ताडपत्र–शिलालेखको उच्च–गुणस्तर डिजिटाइजेसन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '३डी राष्ट्रिय सम्पदा सूची, कूटनीतिक फिर्ती अभियान र पाण्डुलिपि डिजिटाइजेसनले नेपालको जीवित इतिहास जोगाउँछन् ।',
    },
    rubric: [
      ['Referenced 1970 UNESCO Convention, missing provenance inventories, and living heritage loss.', 'युनेस्को १९७० महासन्धि र अभिलेख अभाव औँल्याइएको ।'],
      ['Proposed 3D/GIS inventory, diplomatic-civic repatriation to community sites, and digitization.', '३डी सूची, सामुदायिक पुनर्स्थापना र पाण्डुलिपि डिजिटाइजेसन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3129',
    subject: 'Linguistic Diversity & Intangible Heritage',
    marks: 5,
    sourceTitle: 'Constitution Art. 6/7/287 (Language Commission) & Census 2078 Languages',
    sourcePath: CULT_PDF,
    en: {
      title: 'Safeguarding Nepal’s 124+ Indigenous Mother Tongues & Critically Endangered Languages',
      question:
        'Census 2078 enumerated 124+ languages spoken in Nepal—yet dozens like *Kusunda*, *Raute*, *Tilung*, and *Baram* hover near extinction with barely a handful of fluent elders left. Design practical linguistic preservation policies.',
      introduction:
        'When an indigenous mountain language dies, irreplaceable botanical knowledge, oral histories, and ecological wisdom vanish forever.',
      sections: [
        [
          '1. Causes of Rapid Language Attrition',
          'Urban migration, monolingual media/social platforms, Nepali/English-only classroom pressure, and delayed provincial rollout of official working languages (despite Language Commission recommendations) discourage youth from speaking ancestral mother tongues.',
        ],
        [
          '2. Digital Documentation, Mother-Tongue Schools & Provincial Implementation',
          'Operationalize Article 7(2) provincial official languages meaningfully inside courts, health posts, and municipal forms; fund community audio-video dictionaries and *Master-Apprentice* oral immersion stipends for critically endangered tongues (*Kusunda/Raute/Dura*); and expand Mother-Tongue-Based Multilingual Education (MTB-MLE) textbooks via local governments.',
        ],
      ],
      conclusion:
        'Provincial official-language rollout, MTB-MLE primary schooling, and urgent Master-Apprentice recordings save endangered mother tongues.',
    },
    ne: {
      title: 'नेपालका १२४+ मातृभाषा र लोपोन्मुख आदिवासी भाषा–सभ्यताको संरक्षण रणनीति',
      question:
        'जनगणना २०७८ ले १२४+ भाषा देखाए पनि कुसुन्डा, राउटे, बराम र तिलुङजस्ता दर्जनौँ भाषा लोप हुने सङ्घारमा छन् । भाषा आयोगका सिफारिसअनुसार प्रादेशिक कामकाजी भाषा र लोपोन्मुख भाषा जोगाउने व्यावहारिक उपाय लेख्नुहोस् ।',
      introduction:
        'एक मातृभाषा लोप हुनु केवल शब्द हराउनु मात्र होइन, त्यस समुदायको हजारौँ वर्षको जडीबुटी ज्ञान, इतिहास र लोकसंस्कृति समाप्त हुनु हो ।',
      sections: [
        [
          '१. तीव्र भाषिक ह्रासका कारण',
          'सहरी बसाइँसराइ, नेपाली–अङ्ग्रेजी माध्यमको दबाब, डिजिटल सामग्री अभाव तथा भाषा आयोगका प्रादेशिक कामकाजी भाषा सिफारिस कार्यान्वयनमा ढिलाइ ।',
        ],
        [
          '२. डिजिटल अभिलेखन, मातृभाषा शिक्षा र प्रादेशिक प्रयोग',
          'धारा ७(२) अनुसार प्रदेश–पालिकाका कार्यालयमा स्थानीय भाषा कामकाजमा लागू गर्ने, अति लोपोन्मुख भाषाका लागि जीवित वक्ता र युवाबीच *गुरु–शिष्य* (Master-Apprentice) सशुल्क भाषिक अभिलेखन चलाउने तथा पालिकातहमा मातृभाषा पाठ्यपुस्तक–डिजिटल शब्दकोश विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक कामकाजी भाषा कार्यान्वयन, मातृभाषा शिक्षा र गुरु–शिष्य डिजिटल अभिलेखनले नेपालको भाषिक सम्पदा जोगाउँछन् ।',
    },
    rubric: [
      ['Cited Census 2078 (124+ tongues), critically endangered Kusunda/Raute, and Language Commission.', '१२४+ भाषा, कुसुन्डा–राउटे जोखिम र भाषा आयोग सिफारिस उल्लेख गरिएको ।'],
      ['Proposed Art. 7(2) administrative rollout, MTB-MLE schools, and Master-Apprentice documentation.', 'धारा ७(२) कामकाजी प्रयोग, मातृभाषा शिक्षा र गुरु–शिष्य अभिलेख सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3130',
    subject: 'Public Knowledge & Cultural Institutions',
    marks: 5,
    sourceTitle: 'National Archives, Libraries & Cultural Modernization Strategy',
    sourcePath: CULT_PDF,
    en: {
      title: 'Modernizing National Museums, Community Libraries & Public Archives Beyond Kathmandu',
      question:
        'Outside Kathmandu’s Patan/Chhauni museums, provincial towns lack modern interactive museums, public youth libraries, and climate-controlled municipal archives—limiting civic education and heritage tourism. Propose a modernization strategy.',
      introduction:
        'Vibrant public libraries and living regional museums nurture critical reading habits, local pride, and year-round educational tourism.',
      sections: [
        [
          '1. Neglect of Civic Knowledge Spaces',
          'Existing public libraries operate in dusty cramped rooms without digital catalogs or youth Wi-Fi study hubs, while provincial cultural museums display poorly lit unlabeled artifacts without storytelling.',
        ],
        [
          '2. Provincial Heritage Hubs & Ward Digital Libraries',
          'Convert old Rana-era palaces and unused municipal buildings outside Kathmandu into curated regional ecological/ethnographic museums (e.g., Tharu Museum in Lumbini/Sudurpashchim, Limbu/Kirat in Koshi, Khas in Karnali); establish modern *Ward Community Learning Centers* pairing physical books with high-speed digital archives and maker labs.',
        ],
      ],
      conclusion:
        'Curated provincial ethnic/ecological museums and digital Ward libraries decentralize cultural pride and civic learning nationwide.',
    },
    ne: {
      title: 'राष्ट्रिय सङ्ग्रहालय, सार्वजनिक पुस्तकालय र अभिलेखालयको काठमाडौँबाहिर आधुनिकीकरण',
      question:
        'सांस्कृतिक सङ्ग्रहालय र अभिलेख काठमाडौँ उपत्यकामा मात्र केन्द्रित रहँदा प्रदेश र पालिका तहमा आधुनिक सार्वजनिक पुस्तकालय र जीवन्त प्रादेशिक सङ्ग्रहालय अभाव छ । आधुनिकीकरण र विकेन्द्रीकरण रणनीति लेख्नुहोस् ।',
      introduction:
        'आधुनिक पुस्तकालय र कथा भन्ने जीवन्त सङ्ग्रहालयले युवामा पठन संस्कृति, स्थानीय इतिहासको गौरव र शैक्षिक पर्यटन एकैसाथ प्रवर्द्धन गर्दछन् ।',
      sections: [
        [
          '१. सार्वजनिक ज्ञान–संस्थाको उपेक्षा',
          'अधिकांश सामुदायिक पुस्तकालय जीर्ण कोठा र डिजिटल अभावमा सुस्ताएका छन् भने स्थानीय कला–इतिहास देखाउने व्यवस्थित प्रादेशिक सङ्ग्रहालय छैनन् ।',
        ],
        [
          '२. प्रादेशिक सांस्कृतिक सङ्ग्रहालय र वडा डिजिटल पुस्तकालय',
          'प्रत्येक प्रदेशमा थारू, किरात, खस, मधेसी र हिमाली सभ्यता झल्काउने अन्तरक्रियात्मक प्रादेशिक सङ्ग्रहालय स्थापना गर्ने तथा प्रत्येक पालिका–वडामा निःशुल्क वाइफाई, ई–पुस्तकालय र अध्ययन कक्षसहितको सामुदायिक सिकाइ केन्द्र सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अन्तरक्रियात्मक प्रादेशिक सङ्ग्रहालय र वडास्तरका डिजिटल पुस्तकालयले ज्ञान र सांस्कृतिक पर्यटनलाई देशभर फैलाउँछन् ।',
    },
    rubric: [
      ['Critiqued Kathmandu-centric heritage institutions and neglected rural public libraries.', 'काठमाडौँ केन्द्रीकरण र जीर्ण सार्वजनिक पुस्तकालय अवस्था औँल्याइएको ।'],
      ['Proposed provincial cultural/ethnic museums and digital Ward Learning Centers.', 'प्रादेशिक सांस्कृतिक सङ्ग्रहालय र वडा डिजिटल पुस्तकालय सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3131',
    subject: 'Information Integrity & Media Literacy',
    marks: 5,
    sourceTitle: 'Constitution Art. 19, Press Council Code & Digital Literacy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Combating Deepfakes & Disinformation Without Censorship: Media Literacy Policy',
      question:
        'Algorithmic deepfakes, coordinated election disinformation, and viral panic rumors during floods/epidemics threaten social harmony—yet blunt cyber-law arrests or TikTok bans violate Article 19 freedom of expression. Propose democratic countermeasures.',
      introduction:
        'Protecting democratic truth in the AI era requires equipping citizens to verify claims rather than empowering bureaucrats to police political speech.',
      sections: [
        [
          '1. Danger of Both Viral Disinformation & Heavy-Handed Censorship',
          'Sensationalist YouTube/Facebook monetization spreads communal hate and fake health cures rapidly; conversely, sweeping Electronic Transactions Act (ETA Sec. 47) arrests and blanket app bans chill legitimate investigative journalism and political satire.',
        ],
        [
          '2. Democratic Shield: Media Literacy, Fact-Checking & Platform Transparency',
          'Embed practical digital *Media & Information Literacy (MIL)* into Grade 6–12 curricula; repeal vague ETA Sec. 47 criminal defamation clauses while enforcing clear *AI-deepfake disclosure watermarking* during elections; and fund independent non-partisan civic fact-checking coalitions alongside rapid transparent government crisis portals.',
        ],
      ],
      conclusion:
        'School media literacy, independent fact-checking, and repealing ETA Sec. 47 abuses counter disinformation while defending Article 19 free speech.',
    },
    ne: {
      title: 'सेन्सरसिपबिना एआई डिपफेक र भ्रामक सूचना नियन्त्रण: मिडिया साक्षरता नीति',
      question:
        'सामाजिक सञ्जालमा फैलिने एआई डिपफेक, चुनावी भ्रम र विपद् अफवाहले सद्भाव खल्बल्याइरहँदा विद्युतीय कारोबार ऐन दफा ४७ वा एप प्रतिबन्धले धारा १९ को अभिव्यक्ति स्वतन्त्रता खुम्च्याउने जोखिम छ । लोकतान्त्रिक समाधान लेख्नुहोस् ।',
      introduction:
        'भ्रामक सूचनाको समाधान सरकारी सेन्सरसिप र थुनछेक होइन, बरु नागरिकमा तथ्य–जाँच क्षमता र प्लेटफर्म पारदर्शिता बढाउनु हो ।',
      sections: [
        [
          '१. भ्रामक प्रचार र कठोर सेन्सरसिप दुवैका खतरा',
          'सनसनीपूर्ण भिडियोबाट साम्प्रदायिक द्वेष र गलत स्वास्थ्य अफवाह फैलिनु खतरनाक छ भने दफा ४७ को दुरुपयोग र एकमुष्ट एप प्रतिबन्धले स्वतन्त्र पत्रकारिता र आलोचनात्मक आवाज दबाउँछ ।',
        ],
        [
          '२. लोकतान्त्रिक प्रतिरक्षा: मिडिया साक्षरता र स्वतन्त्र तथ्य–जाँच',
          'विद्यालय तहदेखि डिजिटल मिडिया साक्षरता पाठ्यक्रम राख्ने, दफा ४७ को दुरुपयोग रोक्ने कानुनी सुधार गर्दै चुनावमा एआई–निर्मित सामग्रीको स्पष्ट लेबल अनिवार्य गर्ने र स्वतन्त्र तथ्य–जाँच (Fact-Checking) सञ्जाल प्रवर्द्धन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विद्यालय मिडिया साक्षरता, स्वतन्त्र तथ्य–जाँच र दफा ४७ सुधारले अभिव्यक्ति स्वतन्त्रता जोगाउँदै दुष्प्रचार निस्तेज पार्दछन् ।',
    },
    rubric: [
      ['Balanced viral deepfake/disinformation harms against ETA Sec. 47/blanket-ban censorship.', 'डिपफेक दुष्प्रचार र दफा ४७/प्रतिबन्ध सेन्सरसिप खतरा सन्तुलन गरिएको ।'],
      ['Proposed school MIL curricula, AI watermarking, independent fact-checkers, and ETA reform.', 'मिडिया साक्षरता, एआई लेबल र स्वतन्त्र तथ्य–जाँच सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3132',
    subject: 'Evidence-Based Crisis Policy',
    marks: 5,
    sourceTitle: 'NAST, PRI & Science-Policy Interface in Governance',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Strengthening the Science–Policy Interface in Pandemics, Quakes & Climate Crises',
      question:
        'During pandemics, urban smog alerts, and highway landslides, critical public decisions in Nepal often follow partisan intuition rather than geological, epidemiological, or economic evidence. Institutionalize a credible Science–Policy Interface.',
      introduction:
        'When scientists sit outside decision rooms while ad-hoc political committees improvise crisis rules, public trust and lives are lost needlessly.',
      sections: [
        [
          '1. Disconnect Between Scientists & Singha Durbar',
          'NAST, Policy Research Institute (PRI), DHM meteorologists, and TU/KU climate/medical researchers operate in isolated silos disconnected from Cabinet and NDRRMA emergency command tables.',
        ],
        [
          '2. Institutionalizing Chief Scientific Advisors & Fast Evidence Briefs',
          'Create a statutory non-partisan *National Science & Evidence Advisory Council* advising OPMCM and NDRRMA directly during health/disaster/climate crises; mandate rapid transparent publication of scientific advisories alongside Cabinet quarantine/evacuation orders; and integrate PRI policy-impact briefs prior to major economic legislation.',
        ],
      ],
      conclusion:
        'Embedding a non-partisan Science Advisory Council directly at OPMCM/NDRRMA ensures policy answers follow data rather than rumor.',
    },
    ne: {
      title: 'राष्ट्रिय सङ्कटमा विज्ञान–नीति अन्तरसम्बन्ध (Science–Policy Interface) सुदृढीकरण',
      question:
        'महामारी, वायु प्रदूषण र पहिरोजस्ता सङ्कटमा वैज्ञानिक–भूगर्भविद्को रायभन्दा राजनीतिक अनुमान हाबी हुँदा जनविश्वास र स्रोत खेर गएको छ । नास्ट (NAST), PRI र मन्त्रिपरिषद् जोड्ने संस्थागत विज्ञान–नीति ढाँचा लेख्नुहोस् ।',
      introduction:
        'निर्णय कक्षबाहिर वैज्ञानिकलाई थन्क्याएर राजनीतिक समितिले मात्र सङ्कटको नियम बनाउँदा नीति अस्थिर र अवैज्ञानिक बन्न पुग्दछ ।',
      sections: [
        [
          '१. वैज्ञानिक समुदाय र सिंहदरबारबीचको विच्छेद',
          'नास्ट, नीति अनुसन्धान प्रतिष्ठान (PRI), मौसम विज्ञान र विश्वविद्यालयका शोधकर्ता आ–आफ्नै घेरामा सीमित रहँदा विपद्–स्वास्थ्य निर्णय तथ्यबाट विमुख हुने गरेका छन् ।',
        ],
        [
          '२. मुख्य वैज्ञानिक सल्लाहकार र खुला प्रमाण–पत्र (Evidence Brief)',
          'प्रधानमन्त्री कार्यालय र विपद् प्राधिकरणसँग सिधा जोडिने गैर–दलीय *राष्ट्रिय विज्ञान सल्लाहकार परिषद्* गठन गर्ने, आपत्कालीन निर्णयसँगै वैज्ञानिक आधार सार्वजनिक गर्ने तथा ठुला कानुनअघि PRI को तथ्य–समीक्षा अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गैर–दलीय विज्ञान सल्लाहकार परिषद् र अनिवार्य तथ्य–समीक्षाले सङ्कटकालीन शासनलाई वैज्ञानिक र विश्वसनीय बनाउँछन् ।',
    },
    rubric: [
      ['Highlighted isolation of NAST/PRI/DHM experts from Cabinet/NDRRMA crisis command.', 'नास्ट–PRI विज्ञ र निर्णय कक्षबीचको विच्छेद औँल्याइएको ।'],
      ['Proposed non-partisan Science Advisory Council and published crisis scientific briefs.', 'राष्ट्रिय विज्ञान सल्लाहकार परिषद् र प्रमाण प्रकाशन सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3133',
    subject: 'Medical Education Governance',
    marks: 5,
    sourceTitle: 'National Medical Education Act 2075 & MEC Regulation',
    sourcePath: PLAN16_PDF,
    en: {
      title: 'Regulating Medical & Nursing Education: Fee Integrity, Merit & Rural Service Equity',
      question:
        'Evaluate the impact of the National Medical Education Act 2075 and Medical Education Commission (MEC) common entrance/merit matching—and explain why predatory private fee circumvention and rural teaching-hospital shortages persist.',
      introduction:
        'Medical education shapes who receives compassionate care across rural districts, yet commercialized seats historically favored wealth over merit.',
      sections: [
        [
          '1. Reforms Achieved vs Lingering Abuses',
          'MEC’s single national common entrance exam, centralized merit matching, and 75% scholarships in public medical colleges curbed blatant backdoor admissions; however, several private medical colleges still extract illegal extra hostel/exam fees while resisting rural clinical postings.',
        ],
        [
          '2. Strengthening MEC Oversight & Provincial Public Medical Colleges',
          'Enforce automated direct escrow tuition routing through MEC eliminating private cash overcharging; expand functional *Public Medical Academies* across all seven provinces (Surkhet, Dadeldhura, Janakpur, Ilam) to decentralize clinical specialists; and enforce strict 2-year rural posting rules for scholarship doctors.',
        ],
      ],
      conclusion:
        'Escrow fee collection under MEC alongside fully equipped public medical colleges across seven provinces protects merit and rural healthcare.',
    },
    ne: {
      title: 'चिकित्सा शिक्षा नियमन: योग्यता, शुल्क पारदर्शिता र प्रादेशिक सार्वजनिक मेडिकल कलेज',
      question:
        'राष्ट्रिय चिकित्सा शिक्षा ऐन २०७५ र चिकित्सा शिक्षा आयोग (MEC) को एकीकृत प्रवेश परीक्षाको उपलब्धि मूल्याङ्कन गर्दै निजी कलेजको अतिरिक्त शुल्क असुली रोक्ने र सातै प्रदेशमा सरकारी मेडिकल शिक्षा विस्तार गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'धनको बलमा होइन, योग्यताको आधारमा चिकित्सक–नर्स उत्पादन गरी ग्रामीण अस्पतालमा सेवा पुर्‍याउन चिकित्सा शिक्षा सुशासन अनिवार्य छ ।',
      sections: [
        [
          '१. एकीकृत परीक्षाको उपलब्धि र बाँकी विकृति',
          'साझा प्रवेश परीक्षा र सरकारीमा ७५% छात्रवृत्तिले विकृति घटाए पनि कतिपय निजी कलेजले होस्टेल–परीक्षाका नाममा अतिरिक्त शुल्क असुल्ने र काठमाडौँकेन्द्रित पठनपाठन कायम राखेका छन् ।',
        ],
        [
          '२. एस्क्रो शुल्क भुक्तानी र प्रादेशिक स्वास्थ्य विज्ञान प्रतिष्ठान',
          'MEC मार्फत एस्क्रो खाताबाटै शुल्क भुक्तानी अनिवार्य गरी अतिरिक्त असुलीमा कडा खारेजी कारबाही गर्ने, सुर्खेत–डडेलधुरा–जनकपुर–इलामजस्ता सातै प्रदेशमा सरकारी मेडिकल कलेज सञ्चालन गर्ने र छात्रवृत्ति चिकित्सकको २–वर्षे ग्रामीण सेवा कडा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'MEC एस्क्रो शुल्क नियमन र सातै प्रदेशमा सरकारी मेडिकल प्रतिष्ठान विस्तारले योग्यता र ग्रामीण स्वास्थ्य सेवा सँगै सुनिश्चित गर्दछन् ।',
    },
    rubric: [
      ['Credited MEC common entrance/75% public scholarships while noting extra-fee circumvention.', 'MEC साझा परीक्षा/छात्रवृत्ति उपलब्धि र निजी अतिरिक्त शुल्क औँल्याइएको ।'],
      ['Proposed MEC escrow tuition payment, 7-province public academies, and rural bonding.', 'एस्क्रो भुक्तानी, सात–प्रदेश सरकारी प्रतिष्ठान र ग्रामीण सेवा कडाइ सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3134',
    subject: 'Clean Energy Engineering & Grids',
    marks: 5,
    sourceTitle: 'National Grid Modernization & Clean-Energy Research Strategy',
    sourcePath: ECON_PDF,
    en: {
      title: 'Modernizing Nepal’s Power Grid: Battery Energy Storage (BESS) & Smart Distribution Automation',
      question:
        'Even when Nepal generates sufficient electricity, households suffer frequent voltage fluctuations and prolonged tripping from aging overhead feeders. Explain how Battery Energy Storage Systems (BESS) and Smart Grids solve power-quality crises.',
      introduction:
        'Ending load-shedding solved megawatt quantity—now Nepal must win the battle for uninterrupted high-voltage industrial and domestic power *quality*.',
      sections: [
        [
          '1. Causes of Persistent Voltage Tripping & Distribution Losses',
          'Overloaded neighborhood transformers, radial single-feed substations lacking automatic fault re-closers, and ~12%–13% technical/non-technical system losses disrupt factories and urban EV/induction appliances.',
        ],
        [
          '2. Smart Grid Automation & Utility-Scale Battery Storage (BESS)',
          'Deploy SCADA distribution automation with smart AMI household meters pinpointing transformer overloads and pilferage instantaneously; underground major urban feeders in Kathmandu/Pokhara/Biratnagar; and co-locate Grid-Scale *Battery Energy Storage Systems (BESS)* alongside solar plants to stabilize evening peaks and frequency surges.',
        ],
      ],
      conclusion:
        'SCADA smart distribution, undergrounded city feeders, and BESS peak stabilization transform megawatts into industrial-grade reliability.',
    },
    ne: {
      title: 'राष्ट्रिय विद्युत् ग्रिड आधुनिकीकरण: ब्याट्री भण्डारण (BESS) र स्मार्ट वितरण प्रणाली',
      question:
        'विद्युत् उत्पादन पर्याप्त हुँदासमेत भोल्टेज घटबढ र बारम्बार लाइन ट्रिप हुने समस्याले उद्योग र घरायसी उपकरण प्रभावित छन् । स्मार्ट ग्रिड (SCADA/AMI) र ब्याट्री भण्डारण प्रणाली (BESS) ले विद्युत् गुणस्तर कसरी सुधार्छन्, लेख्नुहोस् ।',
      introduction:
        'लोडसेडिङ अन्त्यपछि अबको मुख्य ऊर्जा चुनौती अविच्छिन्न, स्थिर भोल्टेज र गुणस्तरीय विद्युत् वितरण सुनिश्चित गर्नु हो ।',
      sections: [
        [
          '१. बारम्बार ट्रिपिङ र भोल्टेज समस्याका कारण',
          'ओभरलोड ट्रान्सफर्मर, एकल रेडियल फिडर लाइन, १२–१३% प्रणाली चुहावट र पुरानो खुला वितरण तार प्रणाली ।',
        ],
        [
          '२. स्मार्ट ग्रिड, भूमिगत तार र ब्याट्री भण्डारण (BESS)',
          'SCADA स्वचालन र स्मार्ट AMI मिटर जडान गरी ओभरलोड र चुहावट तुरुन्त पत्ता लगाउने, प्रमुख सहरका तार भूमिगत गर्ने तथा सौर्य प्लान्टसँगै ग्रिड–स्तरीय *ब्याट्री भण्डारण (BESS)* राखी पिक–आवर भोल्टेज र फ्रिक्वेन्सी स्थिर गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्मार्ट SCADA/AMI वितरण, भूमिगत फिडर र ब्याट्री भण्डारणले विद्युत्‌लाई औद्योगिक गुणस्तरको भरपर्दो ऊर्जामा बदल्दछन् ।',
    },
    rubric: [
      ['Diagnosed overloaded transformers, radial feeders, and ~12–13% losses causing tripping.', 'ओभरलोड ट्रान्सफर्मर, रेडियल लाइन र चुहावट कारण पहिचान गरिएको ।'],
      ['Recommended SCADA/AMI smart meters, undergrounded city grids, and solar-paired BESS.', 'SCADA/AMI स्मार्ट मिटर, भूमिगत तार र BESS सुझाइएको ।'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3135',
    subject: 'Global Security & Peacekeeping Diplomacy',
    marks: 5,
    sourceTitle: 'UN Peacekeeping Operations & Nepal’s Global Standing',
    sourcePath: CONST_PDF,
    en: {
      title: 'Leveraging Nepal’s UN Peacekeeping Legacy (150,000+ Blue Helmets) for Diplomatic Stature',
      question:
        'As one of the world’s largest troop- and police-contributing nations to UN Peacekeeping since 1958, how can Nepal convert its operational sacrifice into stronger senior UN leadership representation, equipment reimbursements, and global diplomatic leverage?',
      introduction:
        'Over 150,000 Nepali soldiers and police personnel have served UN peace missions with remarkable discipline—earning global goodwill rarely leveraged fully in diplomatic negotiations.',
      sections: [
        [
          '1. Operational Contribution vs Under-Representation at UN HQ',
          'Despite ranking top globally in Blue Helmet deployments and pioneering female peacekeeper contingents, Nepal remains underrepresented in senior UN Force Commander, Special Representative (SRSG), and DPO policy posts while facing slow UN contingent-owned equipment (COE) modernization.',
        ],
        [
          '2. Upgrading From Troop Quantity to High-Tech & Leadership Diplomacy',
          'Invest UN peacekeeping welfare/reimbursement returns into modern armored engineering/medical/demining capabilities (*higher UN reimbursement tiers*); run sustained diplomatic campaigns placing qualified Nepali generals, police officers, and civilian diplomats in UN senior leadership; and leverage peacekeeping credibility inside multilateral climate and LDC summits.',
        ],
      ],
      conclusion:
        'Modernizing specialized peacekeeping units and pursuing senior UN HQ leadership turns battlefield sacrifice into lasting diplomatic prestige.',
    },
    ne: {
      title: 'संयुक्त राष्ट्रसङ्घीय शान्ति सेनामा नेपालको योगदान र कूटनीतिक उचाइ प्रवर्द्धन',
      question:
        'सन् १९५८ देखि १५०,०००+ शान्ति सैनिक खटाउँदै विश्वका शीर्ष योगदानकर्तामध्ये रहेको नेपालले जनशक्ति योगदान मात्र होइन, उच्च संयुक्त राष्ट्रसङ्घीय नेतृत्व, आधुनिक उपकरण शोधभर्ना र कूटनीतिक लाभ कसरी हासिल गर्ने, लेख्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय शान्ति स्थापनामा नेपाली सेना, नेपाल प्रहरी र सशस्त्र प्रहरीको अनुशासन र बलिदान नेपालको विश्वव्यापी प्रतिष्ठाको अद्वितीय आधार हो ।',
      sections: [
        [
          '१. उच्च फिल्ड योगदान तर कूटनीतिक–नेतृत्व असमानता',
          'शीर्ष योगदानकर्ता र महिला शान्ति सैनिक सहभागितामा अग्रणी भए पनि UN मुख्यालयका वरिष्ठ फोर्स कमान्डर, SRSG र नीति निर्माण पदमा नेपालको उपस्थिति न्यून रहनु तथा आधुनिक उपकरण शोधभर्ना चुनौती ।',
        ],
        [
          '२. प्राविधिक स्तरोन्नति र उच्च कूटनीतिक पहल',
          'सामान्य पैदल टुकडीसँगै आधुनिक इन्जिनियरिङ, मेडिकल र डिमाइनिङ युनिट पठाएर उच्च UN शोधभर्ना भित्र्याउने, योग्य नेपाली कूटनीतिज्ञ–सुरक्षा अधिकारीलाई वरिष्ठ UN पदमा व्यवस्थित लबिङ गर्ने र बहुपक्षीय मञ्चमा यो विश्वसनीयतालाई जलवायु–विकास कूटनीतिमा उपयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'विशिष्टीकृत प्राविधिक शान्ति टुकडी र UN उच्च नेतृत्व कूटनीतिले नेपालको शान्ति योगदानलाई दीर्घकालीन कूटनीतिक शक्तिमा बदल्दछन् ।',
    },
    rubric: [
      ['Highlighted top global troop/female contribution vs sparse senior UN HQ/SRSG roles.', 'शीर्ष शान्ति योगदान र UN उच्च नेतृत्वमा न्यून प्रतिनिधित्व औँल्याइएको ।'],
      ['Proposed high-tech engineering/medical contingents and diplomatic campaigns for UN posts.', 'प्राविधिक युनिट स्तरोन्नति र वरिष्ठ UN पद कूटनीति सुझाइएको ।'],
    ],
  }),
];
