import { p3Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';
const NS_PDF = '/materials/psc-nayab-subba-syllabus.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';

export const PAPER_3_BATCH_L_QUESTIONS: WrittenQuestion[] = [
  p3Q({
    id: 'PSC-WR-3336',
    subject: 'Demographics & Ageing',
    marks: 10,
    sourceTitle: 'National Population Policy & Demographic Dividend Window',
    sourcePath: SO_PDF,
    en: {
      title: 'Nepal’s Closing Demographic Dividend (~2040): Preparing for Rapid Ageing Before Getting Rich',
      question:
        'With Total Fertility Rate (TFR) already near replacement (~2.1) and mass youth emigration accelerating aging in rural hills, Nepal risks growing old before becoming rich. Outline an urgent policy response before the demographic window closes.',
      introduction:
        'Nepal enjoys a fleeting window until roughly 2040 where working-age adults outnumber dependents—after which the elderly dependency ratio will surge.',
      sections: [
        [
          '1. The "Old Before Rich" Structural Threat',
          '**Hollowed-Out Working Base**: Exporting prime-age youth leaves aging parents behind in mountain villages while shrinking domestic Social Security Fund (SSF) payroll contributors.',
          '**Ballooning Pension Liabilities**: Non-contributory old-age allowances already consume rising shares of tax revenue as longevity crosses 72 years.',
        ],
        [
          '2. Dividend Capture & Ageing Preparedness',
          'Maximize female labor-force participation and domestic productivity via **Childcare Hubs, Flexible Formal Jobs & Upskilling** for 35–55 mid-career workers.',
          'Transition informal and migrant workers into **Mandatory Contributory Personal Pension Accounts** rather than expanding unfunded cash doles indefinitely.',
          'Establish district **Geriatric Health Wings & Senior Day-Care Cooperatives** inside depopulating hill municipalities.',
        ],
      ],
      conclusion:
        'Activating domestic women’s employment, enrolling youth into contributory pensions, and building local elder-care prevent an unfunded silver-tsunami crisis.',
    },
    ne: {
      title: 'बन्द हुँदै गरेको जनसाङ्ख्यिक लाभांश (२०४०): धनी नहुँदै वृद्ध हुने जोखिमको तयारी',
      question:
        'प्रजनन दर करिब २.१ मा झर्नु र युवा पलायन तीव्र हुनुले नेपाल समृद्ध नहुँदै बुढ्यौली समाजमा प्रवेश गर्ने खतरा बढेको छ । जनसाङ्ख्यिक लाभांशको अवसर गुम्नुअघि नै के–कस्ता नीतिगत तयारी आवश्यक छन् ?',
      introduction:
        'करिब वि.सं. २०९७ (सन् २०४०) सम्म मात्र काम गर्ने उमेरका नागरिकको बाहुल्य रहने हुँदा त्यसअगावै उत्पादकत्व र सामाजिक सुरक्षा बलियो बनाउनु अपरिहार्य छ ।',
      sections: [
        [
          '१. ‘धनी नहुँदै वृद्ध’ हुने सङ्कट',
          '**श्रमशक्तिको बहिर्गमन**: उत्पादनशील युवा विदेशिँदा गाउँमा वृद्ध मात्र रहने र देशभित्र योगदानमा आधारित पेन्सन कोषमा योगदान गर्ने आधार साँघुरिने खतरा छ ।',
          '**गैर–योगदान भत्ताको बोझ**: औसत आयु ७२ वर्ष नाघ्दै जाँदा करबाटै बाँडिने वृद्धभत्ताको वित्तीय भार थेग्न कठिन हुँदै छ ।',
        ],
        [
          '२. लाभांश उपयोग र बुढ्यौली तयारी',
          'शिशु स्याहार केन्द्र र सुरक्षित कार्यस्थलमार्फत **महिला श्रम सहभागिता** र प्रौढ सीप विकास बढाएर स्वदेशी उत्पादकत्व उकाल्नुपर्छ ।',
          'अनौपचारिक तथा वैदेशिक श्रमिकलाई **योगदानमा आधारित अनिवार्य निवृत्तिभरण (SSF)** मा आबद्ध गरी भविष्यको भत्ता बोझ कम गर्नुपर्छ ।',
          'पालिकास्तरमा **जेष्ठ नागरिक स्वास्थ्य कक्ष र सामुदायिक दिवा हेरचाह केन्द्र** विकास गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'महिला रोजगार विस्तार, योगदानमा आधारित पेन्सन र सामुदायिक ज्येष्ठ नागरिक हेरचाहले आसन्न बुढ्यौली चापलाई व्यवस्थित गर्न सक्छ ।',
    },
    rubric: [
      ['Connects falling TFR and youth emigration to pre-wealth aging risk', 'घट्दो प्रजनन दर र युवा पलायनले धनी नहुँदै बुढ्यौली आउने जोखिम देखाएको'],
      ['Proposes female workforce activation, contributory SSF, and local eldercare', 'महिला श्रम सहभागिता, योगदान पेन्सन र स्थानीय वृद्ध हेरचाह सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3337',
    subject: 'Gender & Migration',
    marks: 5,
    sourceTitle: 'National Migration Governance & Feminization of Rural Labor',
    sourcePath: CONST_PDF,
    en: {
      title: 'Supporting Left-Behind Rural Wives Bearing Dual Care & Farming Burdens',
      question:
        'Male out-migration leaves millions of rural Nepali women acting simultaneously as de facto household heads, subsistence farmers, and sole caregivers without matching land titles or banking powers. Propose targeted state support.',
      introduction:
        'Feminization of rural agriculture has increased women’s physical workload without unlocking equal credit or decision-making authority.',
      sections: [
        [
          '1. Structural Double-Burden',
          '**Time Poverty & Tenure Exclusion**: Wives manage plowing, livestock, children’s schooling, and elder care alone, yet banks demand absent husbands’ *Lalpurja* signatures for crop loans.',
        ],
        [
          '2. Women-Headed Farm & Financial Reforms',
          'Promote **Joint Husband–Wife Land Ownership (*Samyukta Lalpurja*)** with zero registration fee and allow *Palika* female-farmer IDs to access collateral-free credit.',
          'Design women-ergonomic **Lightweight Electric Mini-Tillers, Corn Shellers & Solar Grain Mills** alongside mobile remittance literacy.',
        ],
      ],
      conclusion:
        'Joint land titles and ergonomic labor-saving farm tools relieve time poverty for Nepal’s backbone rural women farmers.',
    },
    ne: {
      title: 'पुरुष पलायनपछि ग्रामीण महिलाको दोहोरो बोझ: स्वामित्व, प्रविधि र कर्जा पहुँच',
      question:
        'पुरुष वैदेशिक रोजगारीमा जाँदा लाखौँ ग्रामीण महिलाले घरपरिवार, वृद्धवृद्धा स्याहार र सम्पूर्ण खेतीपाती एक्लै धाने पनि जग्गा स्वामित्व र बैंकिङ पहुँच पाएका छैनन् । लक्षित सरकारी सहयोग उपाय लेख्नुहोस् ।',
      introduction:
        'कृषिको महिलाकरण बढे पनि श्रम घटाउने उपकरण र वित्तीय निर्णय अधिकार नहुँदा ग्रामीण महिलाहरू अत्यधिक समय–गरिबीको मारमा छन् ।',
      sections: [
        [
          '१. दोहोरो बोझ र संस्थागत अवरोध',
          '**स्वामित्व र समय अभाव**: खेतबारी र हेरचाहको पूरै भारी महिलाले बोक्छन्, तर कृषि कर्जा लिन विदेशमा रहेका श्रीमान् वा ससुराको लालपुर्जा र मञ्जुरी चाहिन्छ ।',
        ],
        [
          '२. महिला–केन्द्रित सुधार उपाय',
          'शुल्क शून्य गरी **श्रीमान्–श्रीमती संयुक्त लालपुर्जा** प्रवर्द्धन गर्ने र महिला किसान परिचयपत्रका आधारमा बिनाधितो सहुलियत कर्जा दिनुपर्छ ।',
          'महिलामैत्री हल्का **विद्युतीय हाते ट्र्याक्टर, मकै छोडाउने र सौर्य मिल** मा विशेष अनुदान दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'संयुक्त जग्गा स्वामित्व र श्रम बचाउने हल्का कृषि उपकरणले ग्रामीण महिलाको भार घटाई कृषि उत्पादकत्व बढाउँछ ।',
    },
    rubric: [
      ['Links male migration to women’s time poverty and Lalpurja credit lockout', 'पुरुष पलायनपछि महिलाको समय–गरिबी र लालपुर्जा/कर्जा बहिष्करण देखाएको'],
      ['Recommends fee-free joint Lalpurja and ergonomic lightweight tools', 'निःशुल्क संयुक्त लालपुर्जा र महिलामैत्री हल्का उपकरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3338',
    subject: 'Child Protection & Education',
    marks: 5,
    sourceTitle: 'School Safety Guidelines & Private Hostel Regulation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'School Bus Overloading, Unregulated Private Hostels & Child Commute Accountability',
      question:
        'Preventable tragedies involving overloaded school vans, unverified hostel wardens, and unsafe campus structures expose glaring regulatory blind spots. Outline municipal inspection protocols.',
      introduction:
        'Parents pay steep private tuition and hostel fees assuming child safety, yet municipal education offices rarely audit vans or boarding facilities.',
      sections: [
        [
          '1. Neglect in Student Transport & Hostels',
          '**Crammed Vans & Zero Licensing**: Private school vans pack double seated capacity without GPS speed governors, fire extinguishers, or attendant guards; private coaching hostels operate in cramped basement rooms without child-safeguarding checks.',
        ],
        [
          '2. Binding Municipal Safety Protocols',
          'Enforce **Mandatory Bus Attendants, Speed Governors, Seatbelts & Annual Transport Permits** co-inspected by Traffic Police and *Palika* Education Units.',
          'Require **Hostel Fire-Escape Audits, Nurse Ratios & Police Background Clearances** for all boarding staff before academic-year renewal.',
        ],
      ],
      conclusion:
        'Pre-session safety licensing for school buses and private hostels turns reactive grief after accidents into proactive child protection.',
    },
    ne: {
      title: 'विद्यालय बस सुरक्षा, अव्यवस्थित होस्टेल र विद्यार्थी आवागमन नियमन',
      question:
        'क्षमताभन्दा बढी विद्यार्थी कोच्ने स्कुल भ्यान, मापदण्डविपरीतका निजी होस्टेल र असुरक्षित भवनले बाल सुरक्षामा जोखिम बढाएका छन् । स्थानीय तहको कडा अनुगमन मापदण्ड प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अभिभावकले चर्को शुल्क तिरे पनि धेरै निजी विद्यालय र कोचिङ होस्टेलमा यातायात, आगलागी र बाल सुरक्षाका न्यूनतम आधारसमेत पालना गरिएका हुँदैनन् ।',
      sections: [
        [
          '१. वर्तमान लापरबाही',
          '**असुरक्षित सवारी र होस्टेल**: सिट क्षमताभन्दा दोब्बर बालबालिका कोचेर चलाइने भ्यानमा सह–चालक वा सुरक्षा पेटी हुँदैन भने होस्टेलमा आपत्कालीन निकास र कर्मचारीको चारित्रिक जाँच गरिँदैन ।',
        ],
        [
          '२. बाध्यकारी नगर अनुगमन मापदण्ड',
          'ट्राफिक प्रहरी र पालिका शिक्षा शाखाले **अनिवार्य स्कुल बस सहयोगी, गति नियन्त्रक (Speed Governor), सिटबेल्ट र वार्षिक फिटनेस पास** कडाइका साथ जाँच्नुपर्छ ।',
          'सबै होस्टेल नवीकरणअघि **अग्नि सुरक्षा, नर्सिङ सुविधा र कर्मचारीको प्रहरी क्लियरेन्स** अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'शैक्षिक सत्रअघि नै बस र होस्टेलको अनिवार्य सुरक्षा इजाजत जाँचले बालबालिकाको ज्यान र सुरक्षा जोखिम शून्यमा झार्न मद्दत गर्छ ।',
    },
    rubric: [
      ['Identifies crammed school vans and unvetted basement hostels', 'अतिभारित भ्यान र मापदण्डहीन होस्टेलको जोखिम औँल्याएको'],
      ['Mandates speed governors, attendants, fire audits, and police staff vetting', 'गति नियन्त्रक, सहयोगी, अग्नि जाँच र प्रहरी चारित्रिक क्लियरेन्स सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3339',
    subject: 'Public Health & Nutrition',
    marks: 5,
    sourceTitle: 'NDHS Nutrition Survey — Stunting & Childhood Obesity Double Burden',
    sourcePath: SO_PDF,
    en: {
      title: 'Nepal’s Nutrition Double Burden: Rural Stunting Alongside Urban Adolescent Obesity',
      question:
        'Nepal faces a paradox where rural children in Madhesh and Karnali remain stunted from calorie-protein deficits while urban teens show rising obesity and pre-diabetes. Propose dual-track nutrition actions.',
      introduction:
        'Nutritional inequality now divides Nepal sharply between nutrient-poor poverty and ultra-processed urban sugar/salt saturation.',
      sections: [
        [
          '1. Causes of the Two Extremes',
          '**Deficit vs Excess**: Rural under-fives miss diverse animal protein and iron during the critical 1,000-day window, while urban adolescents consume daily sugary drinks, deep-fried street snacks, and screen-bound lifestyles.',
        ],
        [
          '2. Dual-Track Policy Interventions',
          'Expand **First-1,000-Days Egg, Lentil & Nutritious *Sarbottam Pitho*** counseling through ward health workers in high-stunting belts.',
          'Ban sugary sodas and trans-fat snacks inside 200 meters of urban schools, enforce **Front-of-Pack Traffic-Light Sugar/Salt Labels**, and restore daily school sports.',
        ],
      ],
      conclusion:
        'Closing rural 1,000-day protein gaps while regulating ultra-processed urban diets tackles both arms of malnutrition together.',
    },
    ne: {
      title: 'पोषणको दोहोरो बोझ (Double Burden): ग्रामीण पुड्कोपन र सहरी बाल मोटोपना',
      question:
        'कर्णाली र मधेशका बालबालिकामा कुपोषण र पुड्कोपन (Stunting) रहिरहँदा सहरका किशोरकिशोरीमा मोटोपना र मधुमेहको जोखिम बढ्दै छ । दुवै समस्या सम्बोधन गर्ने दोहोरो पोषण रणनीति लेख्नुहोस् ।',
      introduction:
        'नेपालको पोषण सङ्कट अब अभावमा मात्र सीमित छैन; सहरमा प्रशोधित जङ्क फुड र चिनीयुक्त पेय पदार्थले अर्को खालको रोग निम्त्याइरहेको छ ।',
      sections: [
        [
          '१. दुई ध्रुवका कारण',
          '**अभाव बनाम अति–प्रशोधित आहार**: गाउँमा सुनौलो १००० दिनमा अण्डा, गेडागुडी र आइरनको कमी छ भने सहरमा गुलियो पेय र स्क्रिन–लतले मोटोपना बढेको छ ।',
        ],
        [
          '२. दोहोरो पोषण कार्यनीति',
          'उच्च पुड्कोपन भएका पालिकामा **सुनौलो १००० दिन लक्षित स्थानीय सर्वोत्तम पिठो, अण्डा र परामर्श** सघन बनाउनुपर्छ ।',
          'सहरी विद्यालयको २०० मिटरवरिपरि चिनीयुक्त पेय बिक्री निषेध, प्याकेटमा **चेतावनी लेबल (Traffic-Light Label)** र विद्यालयमा अनिवार्य खेलकुद लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'गाउँमा प्रोटिन–सूक्ष्म पोषण वृद्धि र सहरमा जङ्क–चिनी नियन्त्रणको संयुक्त प्रयासले मात्र भावी पुस्ताको स्वास्थ्य जोगिन्छ ।',
    },
    rubric: [
      ['Contrasts 1,000-day rural protein gaps with urban sugary ultra-processed diets', 'ग्रामीण १००० दिने पोषण कमी र सहरी चिनी/जङ्क मोटोपना तुलना गरेको'],
      ['Proposes ward Sarbottam Pitho counseling + front-of-pack warning labels', 'सर्वोत्तम पिठो परामर्श र प्याकेट चेतावनी लेबल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3340',
    subject: 'Occupational Health',
    marks: 5,
    sourceTitle: 'Labor Act 2074 — Occupational Safety & Health (OSH)',
    sourcePath: GG_PDF,
    en: {
      title: 'Hidden Crisis of Silicosis, Dust Lung & Hearing Loss in Stone-Crushers & Tunnel Workers',
      question:
        'Thousands of Nepali stone-crusher workers, tunnel drillers, and brick-kiln loaders contract fatal silicosis and permanent hearing damage while employers bypass Labor Act OSH protections. How can inspection and insurance protect them?',
      introduction:
        'Informal daily-wage stone and tunnel workers routinely breathe crystalline silica dust without masks or pre-employment medical records.',
      sections: [
        [
          '1. Regulatory Blind Spots',
          '**Invisible Occupational Disease**: Symptoms of incurable silicosis appear years after workers leave quarry contractors, leaving employers unliable and families ruined.',
        ],
        [
          '2. Binding OSH Enforcement',
          'Mandate **Wet-Drilling Dust Suppression, N95/P100 Respirators & Acoustic Earmuffs** at all crusher, quarry, and hydro-tunnel sites tied directly to operating-license renewal.',
          'Enroll all seasonal stone, tunnel, and kiln workers into **Social Security Fund (SSF) Occupational Disease Pools** with mandatory six-month spirometry lung checkups.',
        ],
      ],
      conclusion:
        'Wet-suppression mandates and mandatory SSF occupational disease tracking protect blue-collar lung health from silent industrial poisoning.',
    },
    ne: {
      title: 'क्रसर र सुरुङ श्रमिकमा सिलिकोसिस (Silicosis) र श्रवणशक्ति गुम्ने लुकेको स्वास्थ्य सङ्कट',
      question:
        'क्रसर उद्योग, खानी र जलविद्युत् सुरुङमा काम गर्ने हजारौँ श्रमिक धूलोबाट हुने घातक सिलिकोसिस र बहिरापनको सिकार भइरहँदा रोजगारदाता उत्तरदायी छैनन् । श्रम सुरक्षा र बीमाका उपाय लेख्नुहोस् ।',
      introduction:
        'दैनिक ज्यालादारीमा चट्टान फोर्ने र सुरुङ खन्ने श्रमिकले न्यूनतम मास्क र इयरमफसमेत नपाई वर्षौँपछि निको नहुने फोक्सोको रोग भोगिरहेका छन् ।',
      sections: [
        [
          '१. कानुनी र अनुगमन रिक्तता',
          '**ढिलो देखिने रोग र उन्मुक्ति**: सिलिकोसिसको लक्षण काम छोडेको वर्षौँपछि देखिने हुँदा ठेकेदारहरू क्षतिपूर्तिबाट पन्छिने गरेका छन् ।',
        ],
        [
          '२. बाध्यकारी व्यवसायजन्य सुरक्षा (OSH)',
          'सबै क्रसर र सुरुङमा **पानी छर्केर ड्रिलिङ (Wet-Drilling), गुणस्तरीय मास्क र ध्वनि रोक्ने इयरमफ** प्रयोगबिना इजाजत नवीकरण रोक्नुपर्छ ।',
          'सबै निर्माण श्रमिकलाई **सामाजिक सुरक्षा कोष (SSF) को व्यवसायजन्य रोग बीमा** र ६ महिने अनिवार्य फोक्सो जाँचमा आबद्ध गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'चिसो ड्रिलिङ मापदण्ड र सामाजिक सुरक्षा कोषको अनिवार्य रोग बीमाले जोखिमपूर्ण श्रमिकको फोक्सो र भविष्य सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Notes delayed silicosis onset letting informal quarry contractors dodge liability', 'ढिलो देखिने सिलिकोसिसका कारण ठेकेदार दायित्वबाट उम्किने समस्या देखाएको'],
      ['Mandates wet-drilling, PPE licensing ties, and SSF occupational disease coverage', 'वेट–ड्रिलिङ, इजाजत सर्त र SSF व्यवसायजन्य रोग बीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3341',
    subject: 'Maternal Health',
    marks: 5,
    sourceTitle: 'Safe Motherhood Program & Airlift Audit',
    sourcePath: NS_PDF,
    en: {
      title: 'Beyond Emergency Helicopters: Fixing Maternal Anemia, Fistula & District C-Section Gaps',
      question:
        'While Nepal’s *Rashtrapati Mahila Utthan* helicopter airlift saves high-risk mothers in remote hills, true maternal safety requires stronger local birthing centers and anemia prevention. Assess how to balance rescue with primary readiness.',
      introduction:
        'Flying mothers in emergencies highlights the failure of nearby district hospitals to maintain reliable 24/7 Comprehensive Emergency Obstetric Care (CEmOC).',
      sections: [
        [
          '1. Limits of Helicopter-Only Rescue',
          '**Weather Groundings & High Cost**: Helicopters cannot fly in monsoon clouds and cost lakhs per sortie while >40% of pregnant women enter labor already anemic.',
        ],
        [
          '2. Grounded Maternal Readiness',
          'Guarantee 24/7 **Anaesthetists, Blood Banks & Operating Theatres** in every mountain district hospital through bonded scholarship rotations and housing perks.',
          'Screen and treat **Iron-Deficiency Anemia, Hookworm & Obstetric Fistula** early via mobile rural ultrasound camps and iron-folate adherence.',
        ],
      ],
      conclusion:
        'Staffed district C-section theatres and prenatal anemia eradication turn emergency airlifts into a true last resort rather than standard care.',
    },
    ne: {
      title: 'आपत्कालीन हेलिकप्टर उद्धारभन्दा पर: मातृ रक्तअल्पता, फिस्टुला र जिल्ला शल्यक्रिया सुदृढीकरण',
      question:
        'राष्ट्रपति महिला उत्थान कार्यक्रमअन्तर्गत दुर्गम सुत्केरीको हेलिकप्टर उद्धार सराहनीय भए पनि दिगो मातृ सुरक्षा स्थानीय बर्थिङ सेन्टर र रक्तअल्पता रोकथाममै निर्भर हुन्छ । सन्तुलित सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'प्रसूति जटिलताका लागि महँगो हेलिकप्टर कुर्नुपर्ने अवस्था वास्तवमा जिल्ला अस्पतालमा २४ घण्टे शल्यक्रिया र रगत सेवा नहुनुको परिणाम हो ।',
      sections: [
        [
          '१. हेलिकप्टर उद्धार मात्रको सीमा',
          '**मौसम अवरोध र लागत**: कुहिरो र झरीमा हेलिकप्टर उड्न सक्दैन भने ४०% भन्दा बढी गर्भवती पहिले नै रक्तअल्पताबाट ग्रस्त हुन्छन् ।',
        ],
        [
          '२. स्थानीय मातृ तयारी सुदृढीकरण',
          'छात्रवृत्ति चिकित्सक र एनेस्थेटिस्ट परिचालन गरी हरेक हिमाली–पहाडी जिल्ला अस्पतालमा **२४ घण्टे सिजेरियन शल्यक्रिया र ब्लड बैंक** सञ्चालन गर्नुपर्छ ।',
          'गाउँघर क्लिनिकमै आइरन–चक्की, गर्भवती अल्ट्रासाउन्ड र अब्सटेट्रिक फिस्टुलाको प्रारम्भिक पहिचान तथा निःशुल्क उपचार विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'जिल्ला अस्पतालमा २४ घण्टे शल्यक्रिया क्षमता र गर्भावस्थामा रक्तअल्पता अन्त्यले मात्र हेलिकप्टर उद्धारलाई साँच्चै अपवादमा झार्छ ।',
    },
    rubric: [
      ['Critiques weather limits of helicopters vs 40% maternal anemia prevalence', 'मौसम अवरोध र गर्भवती रक्तअल्पताको वास्तविकता औँल्याएको'],
      ['Prioritizes 24/7 district CEmOC theatres, blood banks, and mobile ultrasound', 'जिल्ला शल्यक्रिया, ब्लड बैंक र ग्रामीण अल्ट्रासाउन्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3342',
    subject: 'Climate Epidemiology',
    marks: 10,
    sourceTitle: 'National Climate Change Health Adaptation Plan',
    sourcePath: SO_PDF,
    en: {
      title: 'Dengue, Scrub Typhus & Kala-Azar Climbing Into Nepal’s Mid-Hills: Climate Epidemiology Strategy',
      question:
        'Once confined to low tropical plains, *Aedes* dengue mosquitoes, scrub typhus mites, and kala-azar sandflies now trigger explosive outbreaks in Kathmandu, Pokhara, and 2,000m hill valleys. Design a climate-resilient vector surveillance system.',
      introduction:
        'Rising minimum mountain winter temperatures plus unplanned urban water storage drums have dissolved Nepal’s historic altitudinal disease barrier.',
      sections: [
        [
          '1. Why Vector Outbreaks Surged Upslope',
          '**Warming + Intermittent Tap Water**: Intermittent municipal *Khanepani* forces households to store open rooftop buckets—creating ideal *Aedes* breeding nurseries right inside dense cities like Lalitpur and Dharan.',
          '**Late Reactive Fogging**: Municipalities spray toxic insecticide fog *after* hospital ICUs overflow, missing early monsoon larval destruction.',
        ],
        [
          '2. Climate-Adaptive Vector Surveillance',
          'Launch **Ward-Level Search-and-Destroy Larval Brigades** paired with **Covered Water-Drum Codes** at construction sites, tire yards, and households starting pre-monsoon in May.',
          'Equip provincial labs with **Weather-Linked Epidemic Forecasting Models** pairing temperature/rainfall spikes with rapid NS1 dengue and scrub typhus test stocks at Palika health posts.',
          'Integrate *One Health* rodent and sandfly monitoring across newly warming mid-hill districts.',
        ],
      ],
      conclusion:
        'Shifting from late toxic fogging to pre-monsoon urban water-container hygiene and climate-linked sentinel testing blunts upslope outbreaks.',
    },
    ne: {
      title: 'मध्यपहाड उक्लिँदै डेङ्गी, स्क्रब टाइफस र कालाजार: जलवायु–सङ्क्रमण रोग नियन्त्रण रणनीति',
      question:
        'कुनै बेला तराईमा सीमित डेङ्गी लामखुट्टे, स्क्रब टाइफस र कालाजार अहिले काठमाडौँ, पोखरा र २,००० मिटर उचाइसम्म महामारी बनिरहेका छन् । जलवायु–अनुकूलित रोग निगरानी प्रणालीको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'पहाडमा हिउँद तातो हुँदै जानु र सहरमा जथाभावी पानी जम्मा गर्ने प्रवृत्तिले नेपालको परम्परागत उचाइ–आधारित रोग सुरक्षा कवच तोडिएको छ ।',
      sections: [
        [
          '१. रोग पहाड उक्लिनुका कारण',
          '**तातो मौसम र भाँडामा पानी भण्डारण**: सहरमा नियमित धारा नआउँदा ट्याङ्की, ड्रम र गमलामा पानी जम्मा भई एडिस लामखुट्टे हुर्कने नर्सरी बनेको छ ।',
          '**ढिलो फगिङ**: अस्पताल भरिएपछि मात्र धुवाँ फ्याँक्ने (Fogging) प्रतिक्रियात्मक अभ्यासले लार्भा नष्ट गर्न सक्दैन ।',
        ],
        [
          '२. पूर्वतयारी र निगरानी प्रणाली',
          'वैशाख–जेठदेखि नै वडास्तरमा **‘खोज र नष्ट गर’ लार्भा अभियान** तथा निर्माणस्थल र टायर पसलमा पानी छोप्ने कडा नगर नियम लागू गर्नुपर्छ ।',
          'मौसम विभागको तापक्रम/वर्षा तथ्याङ्कसँग जोडेर पालिका स्वास्थ्य चौकीमै **द्रुत डेङ्गी (NS1) र स्क्रब टाइफस परीक्षण किट** पूर्व–भण्डारण गर्नुपर्छ ।',
          'पहाडी जिल्लामा एकीकृत **‘वन हेल्थ’ (One Health)** मुसा र भुसुना निगरानी विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रतिक्रियात्मक विषादी धुवाँको सट्टा बर्खापूर्वको लार्भा नियन्त्रण र मौसम–सम्बद्ध पूर्वनिगरानीले पहाडी महामारी रोक्छ ।',
    },
    rubric: [
      ['Connects rising hill temperatures + open urban water drums to upslope dengue', 'पहाडी तापक्रम वृद्धि र खुला पानी भाँडासँग डेङ्गी फैलावट जोडेको'],
      ['Critiques late fogging and proposes May larval brigades + climate-linked testing', 'ढिलो फगिङको आलोचना गरी वैशाख लार्भा अभियान र मौसम–सम्बद्ध परीक्षण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3343',
    subject: 'Neonatal Care',
    marks: 5,
    sourceTitle: 'Nepal Every Newborn Action Plan (NENAP)',
    sourcePath: NS_PDF,
    en: {
      title: 'Closing NICU/SNCU Deserts Outside Kathmandu to Meet 2030 Newborn Mortality Targets',
      question:
        'While Nepal cut child deaths markedly, Neonatal Mortality Rate (~21 per 1,000 live births) has plateaued due to sepsis, birth asphyxia, and lack of NICU/SNCU care in outer provinces. How should Nepal close newborn care deserts?',
      introduction:
        'Over half of all under-five deaths now occur inside the first 28 days of life—mostly in districts lacking functional Special Newborn Care Units.',
      sections: [
        [
          '1. Geographic Inequity in Newborn Survival',
          '**Kathmandu Concentration**: Families from Karnali, Sudurpashchim, and Madhesh face lethal transport delays or crushing private NICU bills exceeding NPR 50,000/day.',
        ],
        [
          '2. Decentralized SNCU Network',
          'Operationalize fully equipped **Level-II Special Newborn Care Units (SNCUs)** with CPAP bubble oxygen, phototherapy, and uninterrupted solar backups across all zonal/provincial hospitals.',
          'Train maternity nurses in **Helping Babies Breathe (Golden Minute Resuscitation)** and scale Kangaroo Mother Care (KMC) corners for low-birthweight babies.',
        ],
      ],
      conclusion:
        'Equipping every provincial hospital with solar-backed Level-II SNCUs and Golden-Minute resuscitation saves newborns where they are born.',
    },
    ne: {
      title: 'काठमाडौँबाहिर एनआईसीयू/एसएनसीयू (NICU/SNCU) अभाव अन्त्य र नवजात शिशु मृत्युदर कटौती',
      question:
        'बाल मृत्युदर घटे पनि जन्मेको २८ दिनभित्रको नवजात शिशु मृत्युदर (~२१ प्रतिहजार) अझै अड्किनुमा दुर्गम र प्रादेशिक अस्पतालमा एनआईसीयू सेवा नहुनु मुख्य कारण छ । यो खाडल कसरी पुर्ने ?',
      introduction:
        'पाँच वर्षमुनिका कुल मृत्युमध्ये आधाभन्दा बढी जीवनको पहिलो महिनामै हुने गर्छ, जसको मुख्य कारण सेप्सिस, निसास्सिएर जन्मनु र समयमै सघन उपचार नपाउनु हो ।',
      sections: [
        [
          '१. नवजात सेवाको भौगोलिक असमानता',
          '**निजी र राजधानीकेन्द्रित भार**: बाहिरी प्रदेशका बिरामीलाई निजी एनआईसीयूमा दैनिक ५० हजारसम्म तिर्नुपर्ने वा रेफरको बाटोमै शिशु गुमाउनुपर्ने पीडा छ ।',
        ],
        [
          '२. विकेन्द्रित नवजात सघन सेवा',
          'सबै प्रादेशिक तथा जिल्ला अस्पतालमा सौर्य ब्याकअपसहितको **लेभल–२ एसएनसीयू (SNCU)**, बबल सिप्याप र फोटोथेरापी एकाइ सञ्चालन गर्नुपर्छ ।',
          'प्रसूति नर्सहरूलाई जन्मनेबित्तिकै सास फेराउने **गोल्डेन मिनेट तालिम** र कम तौलका शिशुका लागि ‘कंगारु मदर केयर’ कक्ष अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सबै प्रादेशिक अस्पतालमा सौर्य ब्याकअपयुक्त SNCU र दक्ष नर्सिङ सेवा पुर्‍याउँदा मात्रै सन् २०३० को नवजात मृत्युदर लक्ष्य हासिल हुन्छ ।',
    },
    rubric: [
      ['Notes neonatal plateau (~21/1000) and crippling private NICU referral gaps', 'नवजात मृत्युदर अड्किनु र निजी/राजधानीकेन्द्रित उपचार लागत देखाएको'],
      ['Proposes Level-II SNCUs at provincial hospitals plus KMC and Golden Minute training', 'प्रादेशिक अस्पतालमा लेभल–२ SNCU र गोल्डेन मिनेट तालिम सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3344',
    subject: 'Health Regulation',
    marks: 5,
    sourceTitle: 'Public Health Service Act 2075 & Diagnostic Price Regulation',
    sourcePath: GG_PDF,
    en: {
      title: 'Curbing Unregulated Private Diagnostic Labs, Referral Kickbacks & Opaque ICU Billing',
      question:
        'Out-of-pocket spending exceeds 50% of Nepal’s health expenditure, driven largely by kickback-fueled duplicate lab tests and arbitrary private ICU charges. Suggest enforceable regulatory reforms.',
      introduction:
        'Weak licensing audits enable mushrooming uncalibrated pathology labs and unethical commission splits (*Cut-Practice*) that impoverish middle- and low-income families.',
      sections: [
        [
          '1. Market Failures in Private Healthcare',
          '**Commission-Driven Over-Testing**: Referral commissions distort clinical judgement, forcing patients to repeat identical CT/MRI and blood panels across labs.',
          '**Opaque Package Billing**: Unstandardized private ICU/ventilator fee slabs wipe out household savings overnight.',
        ],
        [
          '2. Transparency & Quality Regulation',
          'Enforce **Mandatory NPHL (National Public Health Laboratory) ISO Calibration Audits**, criminalize diagnostic *Cut-Practice* via Nepal Medical Council license suspension, and mandate digital lab portability across hospitals.',
          'Require all private hospitals to display **Standardized Ceiling Tariffs & Line-Item Electronic Bills** tied directly to Health Insurance Board ceilings.',
        ],
      ],
      conclusion:
        'Portable calibrated test reports, standardized ICU fee ceilings, and strict anti-kickback enforcement shield patients from medical bankruptcy.',
    },
    ne: {
      title: 'निजी प्रयोगशालाको अनियन्त्रित कमिसन (Cut-Practice) र अपारदर्शी आईसीयू बिलिङ नियमन',
      question:
        'नेपालमा स्वास्थ्य खर्चको ५०% भन्दा बढी नागरिकको खल्तीबाट जाने मुख्य कारण अनावश्यक दोहोरो ल्याब परीक्षण, कमिसन र मनपरी आईसीयू शुल्क हुन् । कडा नियमन सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'नियमित गुणस्तर जाँचबिना खुलेका प्याथोलोजी ल्याब र ‘कमिसन–आधारित रेफरल’ ले बिरामीमाथि अनावश्यक आर्थिक र मानसिक बोझ थोपरेको छ ।',
      sections: [
        [
          '१. निजी स्वास्थ्य बजारका विकृति',
          '**कमिसन र दोहोरो जाँच**: कमिसनको लोभमा बिरामीलाई एउटै रगत वा एमआरआई परीक्षण पटक–पटक अर्को ल्याबमा पठाउने प्रवृति छ ।',
          '**मनपरी आईसीयू शुल्क**: पारदर्शी दररेट नहुँदा निजी अस्पतालको आईसीयू बिलले सामान्य परिवारलाई टाट पल्टाउँछ ।',
        ],
        [
          '२. पारदर्शिता र गुणस्तर नियमन',
          'राष्ट्रिय जनस्वास्थ्य प्रयोगशाला (NPHL) बाट **अनिवार्य गुणस्तर मापन (Calibration)** लागू गरी अन्य अस्पतालले रिपोर्ट स्वीकार्नुपर्ने र कमिसन लिने चिकित्सकको लाइसेन्स निलम्बन गर्ने व्यवस्था गर्नुपर्छ ।',
          'सबै निजी अस्पतालमा **अधिकतम शुल्क सीमा (Tariff Ceiling) र वस्तुगत डिजिटल बिल** सार्वजनिक गर्न अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'रिपोर्टको अन्तर–स्वीकार्यता, कमिसनविरुद्ध कडा कारबाही र आईसीयू शुल्क सीमाले नागरिकलाई स्वास्थ्य खर्चबाट गरिब बन्नबाट जोगाउँछ ।',
    },
    rubric: [
      ['Links >50% OOP health poverty to cut-practice duplicate labs and ICU gouging', '५०%+ खल्ती खर्चमा कमिसन र मनपरी आईसीयू शुल्कको भूमिका देखाएको'],
      ['Proposes NPHL calibration portability, anti-cut NMC rules, and ICU fee ceilings', 'NPHL मापदण्ड, कमिसन कारबाही र अधिकतम शुल्क सीमा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3345',
    subject: 'Geriatric & Rural Care',
    marks: 5,
    sourceTitle: 'Senior Citizens Act 2063 & Rural Depopulation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Elderly Isolation, Dementia & Palliative Care in Depopulating Hill Municipalities',
      question:
        'Whole wards in Khotang, Gulmi, Syangja, and Taplejung now house mostly lone elderly couples whose children reside in Kathmandu or abroad. How can local governments organize dignified home-based elder care?',
      introduction:
        'Sending monthly old-age cash allowances does not cook meals, monitor hypertension, or break crushing loneliness among bedridden mountain elders.',
      sections: [
        [
          '1. The Invisible Hill Care Deficit',
          '**Empty Villages**: Depopulated *Toles* leave frail seniors facing untreated dementia, falls, and isolation with zero palliative support.',
        ],
        [
          '2. Ward-Based Elder-Care Networks',
          'Integrate **Mobile Ward Geriatric Nurses & FCHV Home Visits** checking blood pressure, cataract referrals, and chronic prescriptions monthly.',
          'Convert underutilized rural school classrooms into **Senior Social Day-Centers (*Chautari Milan Kendra*)** alongside *Palika* subsidized home-meal deliveries for frail elders.',
        ],
      ],
      conclusion:
        'Mobile home nursing and local day-care hubs bring warmth, chronic care, and community belonging back to Nepal’s empty hill villages.',
    },
    ne: {
      title: 'रित्तिएका पहाडी गाउँमा एक्ला वृद्धवृद्धा, डिमेन्सिया र सामुदायिक हेरचाह प्रणाली',
      question:
        'छोराछोरी सहर र विदेश गएपछि खोटाङ, गुल्मी, स्याङ्जा र ताप्लेजुङका गाउँमा एक्ला वृद्धवृद्धा मात्र बाँकी छन् । स्थानीय तहले सम्मानजनक घरदैलो हेरचाह र प्यालिएटिभ सेवा कसरी मिलाउन सक्छन् ?',
      introduction:
        'मासिक सामाजिक सुरक्षा भत्ताले मात्र थला परेका ज्येष्ठ नागरिकको एक्लोपन, औषधि सेवन र दैनिक स्याहारको समस्या समाधान गर्दैन ।',
      sections: [
        [
          '१. अदृश्य हेरचाह सङ्कट',
          '**एक्लो बुढ्यौली**: बस्ती रित्तिँदै जाँदा बिर्सिने रोग (डिमेन्सिया), लड्ने चोट र उच्च रक्तचापको नियमित हेरचाह नपाउने अवस्था छ ।',
        ],
        [
          '२. वडास्तरीय हेरचाह सञ्जाल',
          'वडा स्वास्थ्य चौकी र महिला स्वास्थ्य स्वयंसेविकामार्फत **घरदैलो ज्येष्ठ नागरिक नर्सिङ भ्रमण** (रक्तचाप, मोतिबिन्दु र नियमित औषधि) सञ्चालन गर्नुपर्छ ।',
          'मर्ज भई खाली भएका विद्यालय भवनलाई **‘चौतारी दिवा हेरचाह केन्द्र’** मा रूपान्तरण गरी असहायका लागि पालिका पोषण भोजन सेवा चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'घरदैलो घुम्ती नर्सिङ र खाली विद्यालयमा सामुदायिक दिवा केन्द्र बनाउँदा पहाडका वृद्धवृद्धाले मर्यादित बुढ्यौली बिताउन पाउँछन् ।',
    },
    rubric: [
      ['Notes cash Bhatta alone cannot solve isolation, dementia, or home nursing', 'भत्ताले मात्र एक्लोपन र डिमेन्सिया/स्वास्थ्य हेरचाह नपुग्ने देखाएको'],
      ['Proposes ward home-visiting nurses and empty-school senior day centers', 'घरदैलो नर्सिङ र खाली विद्यालयमा दिवा हेरचाह केन्द्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3346',
    subject: 'School Governance',
    marks: 10,
    sourceTitle: 'School Education Sector Plan (SESP) & School Consolidation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Multi-Grade Micro-Schools & Teacher Absenteeism: Politically Smart School Consolidation',
      question:
        'Thousands of public schools across Nepal’s mid-hills operate with 15–30 students across five grades yet resist mergers while teacher absenteeism and political patronage persist. Design an equitable school consolidation and teacher accountability plan.',
      introduction:
        'Maintaining tiny ghost schools with 1–2 teachers sitting under one tin roof cheats hill children of peer learning, science labs, and subject specialists.',
      sections: [
        [
          '1. Why Mergers Fail Politically',
          '**Patronage & Commute Fears**: Local politicians protect tiny schools as voter hubs and SMC turf, while parents rightly fear forcing 7-year-olds to walk an hour along steep trails.',
        ],
        [
          '2. Dignified Consolidation & Accountability',
          'Pair primary-school mergers into well-resourced **Hub Model Schools** with **Free Safe School Buses, Midday Hot Meals & Rural Boarding Stipends** so no child loses access.',
          'Enforce **Biometric Attendance Linked to Digital Payroll**, shift teacher selection strictly from political SMCs to an independent Teacher Service Commission pool, and compensate closed school wards by converting buildings into ECD or elder hubs.',
        ],
      ],
      conclusion:
        'Bundling safe school transport and hot meals with decisive hub-school mergers upgrades rural learning quality without sacrificing equity.',
    },
    ne: {
      title: 'सामुदायिक विद्यालय समायोजन (Consolidation) र शिक्षक अनुपस्थिति अन्त्य गर्ने व्यावहारिक योजना',
      question:
        'पहाडका हजारौँ सामुदायिक विद्यालयमा विद्यार्थी १५–३० जना मात्र हुँदा पनि राजनीतिक स्वार्थले मर्ज हुन सकेका छैनन् भने शिक्षक अनुपस्थिति कायम छ । समतामूलक विद्यालय समायोजन र गुणस्तर योजना बनाउनुहोस् ।',
      introduction:
        'दुई जना शिक्षकले पाँचवटा कक्षा एकै कोठामा पढाउने साना विद्यालय राख्नुभन्दा सुविधासम्पन्न नमुना हब–विद्यालयमा समायोजन गर्नु विद्यार्थीकै हितमा हुन्छ ।',
      sections: [
        [
          '१. मर्जमा राजनीतिक र भौगोलिक अवरोध',
          '**भोटबैंक र बाटोको डर**: स्थानीय नेताले व्यवस्थापन समिति कब्जा गुम्ने डरले मर्ज रोक्छन् भने अभिभावकलाई साना नानी टाढा हिँडाउने चिन्ता हुन्छ ।',
        ],
        [
          '२. मर्यादित समायोजन र जवाफदेहिता योजना',
          'मर्ज गर्दा अभिभावकको चिन्ता हटाउन **निःशुल्क विद्यालय बस, न्यानो दिवा खाजा र आवासीय छात्रवृत्ति** सहितको सुसज्जित हब–विद्यालय निर्माण गर्नुपर्छ ।',
          'शिक्षकमा **बायोमेट्रिक हाजिरीमा आधारित तलब निकासा** र राजनीतिक भर्ती रोकी शिक्षक सेवा आयोगको निष्पक्ष परिचालन तथा खाली भवनलाई बालविकास केन्द्र बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'निःशुल्क यातायात र आवास सुविधासहितको विद्यालय समायोजनले साना बालबालिकाको पहुँच नगुमाई ग्रामीण शिक्षाको गुणस्तर उकाल्छ ।',
    },
    rubric: [
      ['Balances patronage opposition against genuine 7-year-old trail commute fears', 'राजनीतिक स्वार्थ र बालबालिकाको हिँडाइ जोखिम दुवै विश्लेषण गरेको'],
      ['Pairs hub mergers with free school buses/stipends and biometric payrolls', 'निःशुल्क बस/छात्रवृत्तिसहितको समायोजन र बायोमेट्रिक हाजिरी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3347',
    subject: 'Higher & Technical Education',
    marks: 5,
    sourceTitle: 'National Qualifications Framework (NQF) & CTEVT Reform',
    sourcePath: SO_PDF,
    en: {
      title: 'Ending the Prestige Gap: Bridging Technical Polytechnics (*Diploma*) & University Degrees',
      question:
        'Nepali families view CTEVT vocational diplomas as second-class dead-end tracks for weak students, fueling oversupplied general BA/BBS unemployment. How can Nepal create parity between technical diplomas and bachelor degrees?',
      introduction:
        'Without seamless credit-transfer ladders into applied engineering degrees, bright youths shun hands-on trades needed desperately by industry.',
      sections: [
        [
          '1. Structural Causes of Vocational Stigma',
          '**Dead-End Track & Weak Industry Link**: Diploma graduates often hit rigid academic walls entering bachelor programs and suffer outdated workshop tools.',
        ],
        [
          '2. NQF Credit Mobility & Dual Apprenticeships',
          'Operationalize a unified **National Qualifications Framework (NQF)** guaranteeing **Direct Lateral Credit Entry** from 3-year CTEVT diplomas into 2-year Applied B.Tech/Engineering degrees.',
          'Mandate paid **1-Year Industry Apprenticeships** alongside private factories, co-designing modern CNC, EV, and solar curricula.',
        ],
      ],
      conclusion:
        'Lateral university ladders and paid corporate apprenticeships elevate skilled technical trades from fallback tracks into aspirational careers.',
    },
    ne: {
      title: 'प्राविधिक शिक्षा (CTEVT डिप्लोमा) र विश्वविद्यालय डिग्रीबीचको खाडल र प्रतिष्ठा असमानता',
      question:
        'नेपाली समाजले प्राविधिक डिप्लोमालाई कमजोर विद्यार्थीको ‘दोस्रो दर्जाको’ मार्ग ठान्दा एकातिर बेरोजगार स्नातक थुप्रिएका छन् भने अर्कोतिर उद्योगले दक्ष प्राविधिक पाएको छैन । समकक्षता र प्रतिष्ठा कसरी बढाउने ?',
      introduction:
        'उच्च शिक्षामा सहज प्रवेश नपाइने र उद्योगसँग नजोडिएको पाठ्यक्रमले गर्दा प्राविधिक र व्यावसायिक शिक्षाप्रति युवा आकर्षण कम देखिएको छ ।',
      sections: [
        [
          '१. प्राविधिक शिक्षामा हेलाँका कारण',
          '**माथिल्लो तहको अवरोध**: ३ वर्षे डिप्लोमा पढेका विद्यार्थीलाई स्नातकमा सोझो क्रेडिट ट्रान्सफर नहुने र कलेजमा पुराना उपकरण मात्र हुने समस्या छ ।',
        ],
        [
          '२. NQF क्रेडिट गतिशीलता र प्रशिक्षु मोडल',
          '**राष्ट्रिय योग्यता प्रारूप (NQF)** लागू गरी प्राविधिक डिप्लोमाबाट सिधै एप्लाइड बी–टेक/इन्जिनियरिङ स्नातकमा **क्रेडिट स्थानान्तरण (Lateral Entry)** खुला गर्नुपर्छ ।',
          'उद्योगहरूसँगको सहकार्यमा **सशुल्क १ वर्षे इन्डस्ट्री अप्रेन्टिससिप** र ईभी, सीएनसी तथा सोलारका आधुनिक पाठ्यक्रम अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'उच्च शिक्षामा सहज बाटो र सशुल्क औद्योगिक तालिमले प्राविधिक सीपलाई बेरोजगार डिग्रीभन्दा प्रतिष्ठित बनाउँछ ।',
    },
    rubric: [
      ['Diagnoses dead-end academic ladders breeding BA/BBS oversupply', 'उच्च शिक्षामा अवरोधले सामान्य डिग्री बेरोजगारी बढाएको औँल्याएको'],
      ['Proposes NQF lateral B.Tech credit entry and paid factory apprenticeships', 'NQF क्रेडिट स्थानान्तरण र सशुल्क औद्योगिक प्रशिक्षुता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3348',
    subject: 'Higher Education Reform',
    marks: 10,
    sourceTitle: 'Tribhuvan University Calendar & Academic Governance Reform',
    sourcePath: FED_PDF,
    en: {
      title: 'Fixing Broken Exam Calendars, Delayed Transcripts & Massive Youth Student Exodus',
      question:
        'Over 100,000 Nepali students take No Objection Certificates (NOCs) yearly not purely for foreign jobs, but out of despair over 6-year 4-year bachelor degrees, delayed transcripts, and politicized campuses. Propose urgent higher-education governance reforms.',
      introduction:
        'Draining billions of dollars abroad in undergraduate tuition begins inside domestic universities that fail to publish exam results on time.',
      sections: [
        [
          '1. Drivers of Academic Collapse',
          '**Politicized Governance**: Factional party lockouts (*Talabandi*) and partisan VC/Dean appointments paralyze academic calendars for months.',
          '**Archaic Exam Machinery**: Hand-carried paper answer bundles across hundreds of affiliated colleges delay BA/BBS/B.Sc. results by 12–18 months, destroying graduate job timelines.',
        ],
        [
          '2. Non-Negotiable Calendar & Merit Reforms',
          'Enact an **Ironclad Academic Calendar Charter** imposing automatic salary freezes or dean replacements if exam results exceed **60 Days**.',
          'Digitize **On-Screen Marking, Decentralized Provincial Exam Hubs & Online Verifiable Transcripts** while replacing partisan appointments with open merit search-committees and banning campus lockouts.',
          'De-merge bloated Tribhuvan University’s 1,100+ campuses into autonomous agile regional hubs paired with global co-taught semester programs.',
        ],
      ],
      conclusion:
        'Binding 60-day result deadlines, merit-selected leadership, and digitized provincial exam hubs will restore confidence in studying inside Nepal.',
    },
    ne: {
      title: 'विश्वविद्यालयको भत्केको शैक्षिक पात्रो, नतिजा ढिलाइ र विद्यार्थी विदेश पलायन रोकथाम',
      question:
        'वार्षिक एक लाखभन्दा बढी विद्यार्थी ‘नो अब्जेक्सन लेटर’ (NOC) लिएर विदेशिनुको मुख्य कारण ४ वर्षे स्नातक ६ वर्ष लाग्ने, नतिजा ढिला आउने र दलीय तालाबन्दी हो । उच्च शिक्षा सुधारको ठोस मार्गचित्र प्रस्तुत गर्नुहोस् ।',
      introduction:
        'स्वदेशी विश्वविद्यालयले समयमा परीक्षा र ट्रान्सक्रिप्ट नदिँदा देशबाट अर्बौँ विदेशी मुद्रा सनातन स्नातक तहकै अध्ययनका नाममा बाहिरिरहेको छ ।',
      sections: [
        [
          '१. शैक्षिक अराजकताका मूल जड',
          '**दलीय भागबन्डा र तालाबन्दी**: उपकुलपति–डिन नियुक्तिमा राजनीतिक भागबन्डा र विद्यार्थी संगठनको तालाबन्दीले पठनपाठन ठप्प हुने गरेको छ ।',
          '**कागजी परीक्षा प्रणाली**: हजारौँ आङ्गिक र सम्बन्धन कलेजको कापी केन्द्रमा ल्याई जाँच्दा नतिजा आउन १२–१८ महिना लाग्छ ।',
        ],
        [
          '२. बाध्यकारी सुधार कार्ययोजना',
          '**६० दिनभित्र नतिजा अनिवार्य** गर्ने कानुनी शैक्षिक पात्रो लागू गरी ढिलाइ भएमा पदाधिकारी जवाफदेही हुने व्यवस्था गर्नुपर्छ ।',
          'प्रदेशस्तरीय **डिजिटल परीक्षा र अन–स्क्रिन कापी जाँच** प्रणाली लागू गरी अनलाइन प्रमाणित ट्रान्सक्रिप्ट दिनुपर्छ र क्याम्पसमा तालाबन्दी गैरकानुनी घोषित गर्नुपर्छ ।',
          'अति–विशाल त्रिभुवन विश्वविद्यालयका क्याम्पसलाई स्वायत्त प्रादेशिक विश्वविद्यालयमा रूपान्तरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दलीय भागबन्डाको अन्त्य, डिजिटल परीक्षा प्रणाली र बाध्यकारी ६० दिने नतिजा पात्रोले मात्र नेपाली विद्यार्थीलाई स्वदेशमै रोक्न सक्छ ।',
    },
    rubric: [
      ['Links 100k+ NOC exodus to Talabandi, 6-year delays, and partisan VCs', 'तालाबन्दी, १८ महिने नतिजा ढिलाइ र दलीय भागबन्डालाई पलायनसँग जोडेको'],
      ['Proposes 60-day statutory calendar, digital on-screen marking, and TU decentralization', '६० दिने नतिजा कानुन, अन–स्क्रिन जाँच र प्रादेशिक स्वायत्तता सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3349',
    subject: 'Social Reintegration',
    marks: 5,
    sourceTitle: 'Human Trafficking Control Act & Survivor Reintegration',
    sourcePath: CONST_PDF,
    en: {
      title: 'Trauma-Informed Psychosocial Care & Economic Reintegration for Abuse & Trafficking Survivors',
      question:
        'Rescued women and migrant workers returning from trafficking or severe domestic abuse often face social stigma and re-trafficking risk after brief NGO shelter stays. How can *Palikas* build durable reintegration?',
      introduction:
        'Rescue at the border or airport marks only Day 1; survivors pushed back into poverty without mental-health care or jobs remain acutely vulnerable.',
      sections: [
        [
          '1. Gaps After Short-Term Shelters',
          '**Stigma & Income Vacuum**: Families sometimes reject returning survivors over perceived shame while token 3-month tailoring classes fail to pay rent.',
        ],
        [
          '2. Survivor-Centered Municipal Support',
          'Connect every **One-Stop Crisis Management Center (OCMC)** directly with municipal **Trauma Psychologists, Confidential Legal Aid & Market-Linked Enterprise Seed Capital**.',
          'Provide confidential **Rental Subsidies, School Re-Enrollment & Fast-Track Citizenship Issuance** without exposing survivor identities publicly.',
        ],
      ],
      conclusion:
        'Linking hospital OCMCs directly to confidential municipal housing, mental-health care, and viable jobs prevents tragic re-victimization.',
    },
    ne: {
      title: 'बेचबिखन र हिंसापीडित महिलाको मनोसामाजिक परामर्श तथा दिगो आर्थिक पुनर्स्थापना',
      question:
        'सीमा वा विदेशबाट उद्धार गरिएका मानव बेचबिखन र घरेलु हिंसापीडितहरू छोटो आश्रयपछि लाञ्छना र गरिबीले पुनः जोखिममा पर्छन् । स्थानीय तहले दिगो पुनर्स्थापना कसरी सुनिश्चित गर्न सक्छ ?',
      introduction:
        'उद्धार मात्र समाधान होइन; मानसिक आघातको उपचार, गोपनीयता र भरपर्दो आयआर्जनबिना पीडितको पुनःएकीकरण अधुरो रहन्छ ।',
      sections: [
        [
          '१. अल्पकालीन आश्रयपछिका चुनौती',
          '**सामाजिक लाञ्छना र रोजगारी अभाव**: तीन महिने परम्परागत सिलाइ–बुनाइ तालिमले सहरको कोठा भाडा नचल्ने र परिवारले अस्वीकार गर्दा पुनः पीडित हुने जोखिम रहन्छ ।',
        ],
        [
          '२. पीडित–केन्द्रित पालिका सहयोग',
          'अस्पतालका **एकद्वार सङ्कट व्यवस्थापन केन्द्र (OCMC)** लाई सिधै पालिकाको मनोचिकित्सक, निःशुल्क कानुनी सहायता र बजार–आधारित उद्यम पुँजीसँग जोड्नुपर्छ ।',
          'पीडितको गोपनीयता कायम राख्दै अस्थायी घरभाडा सहयोग, सन्तानको शिक्षा र नागरिकता प्राप्तिमा सहजीकरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अस्पताल OCMC, गोपनीय मनोसामाजिक उपचार र दिगो जीविकोपार्जनको त्रिकोणात्मक सहयोगले मात्र पीडितको मर्यादित जीवन सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Critiques short shelters and token sewing kits failing against re-trafficking', 'छोटो आश्रय र कमजोर सीपले पुनः जोखिम निम्त्याउने समस्या देखाएको'],
      ['Connects OCMCs to trauma psychologists, confidential housing, and market seed grants', 'OCMC लाई मनोचिकित्सक, गोप्य आवास र बजारमुखी उद्यम पुँजीसँग जोडेको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3350',
    subject: 'Urban Safety',
    marks: 5,
    sourceTitle: 'Urban Road Safety & Pedestrian-First Zones',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Urban Pedestrian Fatality Crisis: High-Visibility Crossings & School-Zone Speed Calming',
      question:
        'Pedestrians account for roughly 40% of urban traffic fatalities in Kathmandu Valley despite walking without engines. Recommend engineering-first urban speed calming and crossing interventions.',
      introduction:
        'Treating pedestrians as trespassers on high-speed urban arterial roads turns crossing a street into daily Russian roulette.',
      sections: [
        [
          '1. Engineering Causes of Pedestrian Deaths',
          '**Hostile Multi-Lane Crossings**: Faded zebra paints without signal buttons, broken sky-bridges unusable by seniors/wheelchairs, and unlit highway bends invite 70 km/h fatal impacts.',
        ],
        [
          '2. Vision-Zero Engineering Fixes',
          'Construct **Raised Speed-Table Crosswalks**, pedestrian refuge islands on 4-lane roads, and **Push-Button Pelican Signals** replacing steep inaccessible overhead bridges.',
          'Enforce **30 km/h School & Hospital Zone Speed Bumps** backed by automatic radar speed cameras.',
        ],
      ],
      conclusion:
        'Raised crosswalk tables, refuge islands, and radar-enforced 30 km/h zones protect walkers far more effectively than lecturing pedestrians.',
    },
    ne: {
      title: 'सहरी पैदलयात्रु दुर्घटना सङ्कट: सुरक्षित क्रसिङ र विद्यालय क्षेत्र गति नियन्त्रण',
      question:
        'काठमाडौँ उपत्यकाको सहरी सवारी दुर्घटनामा मर्नेहरूमध्ये करिब ४०% पैदलयात्रु नै छन् । आकाशे पुलको साटो इन्जिनियरिङमा आधारित गति नियन्त्रण र सुरक्षित जेब्राक्रस उपाय सुझाउनुहोस् ।',
      introduction:
        'पैदलयात्रुलाई मात्र दोष दिनुको साटो सडकको डिजाइन नै गाडीको गति घटाउने (Traffic Calming) खालको बनाउनु विश्वव्यापी ‘भिजन जिरो’ मान्यता हो ।',
      sections: [
        [
          '१. दुर्घटनाका भौतिक कारण',
          '**असुरक्षित फराकिला सडक**: बत्ती नभएको जेब्राक्रस, ज्येष्ठ नागरिक र ह्विलचेयर चढ्न नसक्ने अग्लो आकाशे पुल तथा रातिको अँध्यारोले पैदलयात्रु जोखिममा पर्छन् ।',
        ],
        [
          '२. इन्जिनियरिङ सुरक्षा समाधान',
          'अग्लो आकाशे पुलको सट्टा सडकको स्तरमै **उठेको जेब्राक्रस (Raised Speed-Table), बीचको सुरक्षित टापु र बटन थिच्ने पेलिकन बत्ती** जडान गर्नुपर्छ ।',
          'विद्यालय र अस्पताल क्षेत्रमा **३० किमी/घण्टा गति सीमा** र स्वचालित राडार स्पिड क्यामेरा कडाइका साथ लागू गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सडकको तहमा उठेका जेब्राक्रस र स्वचालित गति नियन्त्रण प्रविधिले मात्र पैदलयात्रुको जीवन अधिकार सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Critiques inaccessible overhead skybridges and high-speed wide crossings', 'असहज आकाशे पुल र गति–नियन्त्रणहीन फराकिला सडकको आलोचना गरेको'],
      ['Proposes raised speed-table crosswalks, refuge islands, and 30km/h cameras', 'उठेका जेब्राक्रस, बीचको टापु र ३० किमी/घण्टा राडार क्यामेरा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3351',
    subject: 'Urban Fire Resilience',
    marks: 5,
    sourceTitle: 'National Building Code — Fire Safety & Municipal Brigades',
    sourcePath: LGOA_PDF,
    en: {
      title: 'High-Rise Apartment & Narrow-Alley Fire Hazards: Fixing Nepal’s Fire-Brigade Gaps',
      question:
        'Nepali metros allow 15-story apartments and dense core-city commercial markets while most municipalities own zero aerial turntable ladders or dry-riser inspection capacity. Propose a fire-resilience overhaul.',
      introduction:
        'Explosive vertical construction combined with tangle-spaghetti electrical wires has created catastrophic urban fire vulnerability.',
      sections: [
        [
          '1. Equipment & Regulatory Blind Spots',
          '**Height & Alley Mismatch**: Standard fire trucks carry 15-meter hoses useless on 12th-floor condo fires and cannot enter 2-meter historic *Tole* alleys.',
        ],
        [
          '2. Multi-Tier Fire Defense',
          'Pool metropolitan budgets to procure **60-Meter Aerial Turntable Ladders** alongside compact **Electric Fire-Scooters & Mini-Bowsers** for historic brick alleys.',
          'Enforce **Annual Mandatory Sprinkler, Dry-Riser & Exit Audits** on every apartment, hospital, and shopping mall—revoking occupancy certificates for blocked fire stairs.',
        ],
      ],
      conclusion:
        'Pairing high-reach metropolitan ladders with annual occupancy-linked sprinkler audits averts looming high-rise tragedies.',
    },
    ne: {
      title: 'अग्ला अपार्टमेन्ट र साँघुरा गल्लीमा आगलागी जोखिम: दमकल क्षमता र भवन संहिता सुधार',
      question:
        'सहरमा १५ तले अपार्टमेन्ट र बाक्ला व्यापारिक मल बनिरहँदा नगरपालिकाहरूसँग अग्लो भर्‍याङयुक्त दमकल र नियमित अग्नि–परीक्षण क्षमता छैन । सहरी अग्नि सुरक्षा सुधारका उपाय लेख्नुहोस् ।',
      introduction:
        'अव्यवस्थित बिजुलीका तार र आपत्कालीन निकासबिनाका अग्ला भवनले नेपालका सहरलाई गम्भीर अग्नि विपद्को मुखमा पुर्‍याएका छन् ।',
      sections: [
        [
          '१. उपकरण र नियमनको खाडल',
          '**उचाइ र गल्ली असन्तुलन**: सामान्य दमकल १२औँ तलामा पुग्न सक्दैन भने साँघुरा पुराना भित्री गल्लीमा ठूला गाडी छिर्नै सक्दैनन् ।',
        ],
        [
          '२. बहु–तह अग्नि सुरक्षा योजना',
          'महानगर समन्वय कोषबाट **६० मिटर अग्लो टर्नटेबल भर्‍याङ दमकल** तथा भित्री गल्लीका लागि साना अग्नि–स्कुटर र स्थानीय हाइड्र्यान्ट जडान गर्नुपर्छ ।',
          'सबै अपार्टमेन्ट, अस्पताल र मलमा **वार्षिक स्प्रिङ्कलर, ड्राई–राइजर र आपत्कालीन भर्‍याङ परीक्षण** अनिवार्य गरी लापरबाहीमा सञ्चालन इजाजत रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्लो दमकल, गल्ली हाइड्र्यान्ट र बाध्यकारी वार्षिक अग्नि–संहिता अडिटले सहरी आगलागीको मानवीय क्षति रोक्न सक्छ ।',
    },
    rubric: [
      ['Notes vertical condo boom vs missing 60m ladders and tight-alley access', 'अग्ला भवन बनाम अग्लो दमकल र गल्ली प्रवेश अभाव औँल्याएको'],
      ['Proposes metro shared aerial ladders, alley mini-bowsers, and sprinkler audits', 'साझा अग्लो दमकल, गल्ली उपकरण र वार्षिक स्प्रिङ्कलर अडिट सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3352',
    subject: 'Urban Land & Dignity',
    marks: 5,
    sourceTitle: 'Municipal Public Infrastructure & Environmental Sanitation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Dignified Urban Crematoria, Electric *Shavdahan* & Multi-Faith Burial Land Zoning',
      question:
        'Rapid urbanization leaves minority faith groups struggling for burial land while open riverside wood pyres struggle with timber scarcity and riverbank pollution. How should municipalities plan dignified end-of-life spaces?',
      introduction:
        'End-of-life infrastructure is an overlooked fundamental municipal obligation touching cultural dignity, urban land planning, and clean rivers.',
      sections: [
        [
          '1. Emerging Urban Frictions',
          '**Land & Emission Conflicts**: Shrinking forest patches spark clashes over Christian/Muslim/Kirat burial grounds while smoky open pyres along Bagmati, Narayani, and Seti drain soot and ash into sacred rivers.',
        ],
        [
          '2. Inclusive & Clean Solutions',
          'Zone dedicated, non-encroachable **Multi-Faith Community Cemeteries & Memorial Gardens** inside provincial master plans via respectful inter-faith dialogue.',
          'Expand clean, affordable **Electric & Solar-Assisted Crematoria** (*Vidhutiya Shavdahan*) integrated with traditional Hindu mourning pavilions, cutting funeral wood consumption by 80%.',
        ],
      ],
      conclusion:
        'Clean electric crematoria and zoned multi-faith memorial parks uphold religious dignity alongside river ecology.',
    },
    ne: {
      title: 'सहरी अन्त्येष्टि व्यवस्थापन: विद्युतीय शवदाह गृह र बहु–धार्मिक चिहान क्षेत्र योजना',
      question:
        'तीव्र सहरीकरणसँगै अल्पसंख्यक समुदायका लागि चिहान भूमि अभाव बढ्ने र खुला दाउरा चिताले नदी प्रदूषण तथा काठ खर्च बढाउने समस्या देखिएको छ । नगरपालिकाले मर्यादित अन्त्येष्टि पूर्वाधार कसरी योजना गर्नुपर्छ ?',
      introduction:
        'अन्त्येष्टि स्थल सांस्कृतिक मर्यादा, सहरी भू–उपयोग र नदी सरसफाइसँग जोडिएको उपेक्षित तर अत्यावश्यक सार्वजनिक सेवा हो ।',
      sections: [
        [
          '१. सहरी द्वन्द्व र प्रदूषण',
          '**जग्गा र धुवाँ समस्या**: क्रिस्चियन, मुस्लिम र किराँत समुदायका लागि समाधिस्थल अभाव हुँदा विवाद देखिएको छ भने खुला दाहसंस्कारले पवित्र नदीमा खरानी र धुवाँ थपेको छ ।',
        ],
        [
          '२. समावेशी र स्वच्छ उपाय',
          'सहरी गुरुयोजनामै अन्तर–धार्मिक संवादमार्फत सुरक्षित **बहु–धार्मिक समाधिस्थल र स्मृति उद्यान** का लागि जग्गा आरक्षित गर्नुपर्छ ।',
          'परम्परागत क्रिया–मण्डपसहित स्वच्छ र सस्तो **विद्युतीय शवदाह गृह** विस्तार गरी दाउरा खपत ८०% घटाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'धार्मिक संवेदनशीलतासहितको बहु–धार्मिक चिहान क्षेत्र र विद्युतीय शवदाह गृहले सांस्कृतिक सम्मान र स्वच्छ नदी दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Addresses burial-ground conflicts for minorities + riverside wood/ash pollution', 'अल्पसंख्यक समाधिस्थल विवाद र नदी चिता प्रदूषण समेटेको'],
      ['Proposes zoned multi-faith cemeteries and culturally respectful electric crematoria', 'बहु–धार्मिक क्षेत्र निर्धारण र मर्यादित विद्युतीय शवदाह गृह सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3353',
    subject: 'Gender & Youth Protection',
    marks: 10,
    sourceTitle: 'National Strategy to End Child Marriage 2072',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ending Child Marriage Micro-Hotspots in Madhesh & Karnali Beyond Legal Age Rules',
      question:
        'Despite setting the legal marriage age at 20, Nepal still posts one of South Asia’s highest child-marriage rates—concentrated across Madhesh, Karnali, and Dalit pockets. Why do pure police bans fail, and what socio-economic incentives work?',
      introduction:
        'Laws prohibiting marriage under 20 simply drive teen weddings underground into unregistered temple ceremonies unless dowry economics and girls’ schooling shift.',
      sections: [
        [
          '1. Why Pure Criminalization Fails',
          '**Dowry Escalation & Elopement**: Across Tarai belts, parents marry daughters at 15 because dowry prices double once girls turn 19 with high school degrees; meanwhile, hill adolescent elopements surge amid weak secondary-school retention.',
        ],
        [
          '2. Cash-Plus-Norms Micro-Hotspot Strategy',
          'Scale targeted **Girls’ Conditional Education Bonds (*Beti Bachau / Bank Account Mature at 20*)** paying substantial graduation/entrepreneurship bonuses only if girls stay unmarried through Grade 12.',
          'Mobilize local religious priests (*Pandits/Maulvis*), youth clubs, and mothers’ groups to refuse underage rituals while deploying **Ward Marriage-Certificate Checks** tied to municipal scholarships.',
          'Pair adolescent life-skills and reproductive health education with safe hostel access for rural secondary girls.',
        ],
      ],
      conclusion:
        'Matching strict anti-dowry policing with conditional Grade-12 maturity bonds and safe girls’ hostels dismantles the poverty logic of child marriage.',
    },
    ne: {
      title: 'मधेश र कर्णालीका बालविवाह ‘हटस्पट’ अन्त्य: कानुनी प्रतिबन्धभन्दा पर सामाजिक–आर्थिक उपाय',
      question:
        'विवाहको कानुनी उमेर २० वर्ष तोकिए पनि मधेश, कर्णाली र दलित बस्तीमा बालविवाह उच्च रहनुमा दाइजो अर्थतन्त्र र उमेरसँगै बढ्ने सामाजिक दबाब कारक छन् । कानुनसँगै प्रभावकारी सामाजिक–आर्थिक प्रोत्साहन उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'केवल प्रहरी कारबाहीले बालविवाह रोकिँदैन; बरु उमेर घटाएर वा गोप्य मन्दिर विवाह मार्फत दर्ताबिना नै बालविवाह चलिरहन्छ ।',
      sections: [
        [
          '१. दण्डात्मक कानुन मात्र अपर्याप्त हुनुका कारण',
          '**दाइजो र स्व–विवाह प्रवृत्ति**: तराईमा छोरीको उमेर र पढाइ बढेसँगै दाइजो दोब्बर माग्ने कुप्रथा र पहाडमा माध्यमिक तहमा विद्यालय छोड्ने तथा सानैमा भाग्ने प्रवृत्तिले बालविवाह टिकाएको छ ।',
        ],
        [
          '२. ससर्त प्रोत्साहन र सामाजिक रूपान्तरण',
          '**‘२० वर्ष कटेपछि मात्र परिपक्व हुने बालिका शिक्षा बन्ड’** लागू गरी कक्षा १२ उत्तीर्ण र अविवाहित रहने किशोरीलाई उच्च शिक्षा/उद्यम पुँजी दिनुपर्छ ।',
          'पण्डित, मौलवी र आमा समूहलाई उमेर नपुगी विवाह संस्कार नगर्न परिचालन गर्ने र दाइजो माग्नेविरुद्ध कडा सामाजिक–कानुनी कारबाही चलाउनुपर्छ ।',
          'दुर्गम किशोरीका लागि सुरक्षित छात्रावास र विद्यालयमा प्रजनन स्वास्थ्य शिक्षा विस्तार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कक्षा १२ र २० वर्षसँग जोडिएको ससर्त बालिका बन्ड, छात्रावास र धर्मगुरुको सहभागिताले बालविवाहको आर्थिक जरो उखेल्छ ।',
    },
    rubric: [
      ['Explains escalating dowry-with-age in Tarai and adolescent elopements in hills', 'दाइजोको उमेर–आधारित लागत र किशोर भाग्ने प्रवृत्तिको जड देखाएको'],
      ['Proposes conditional Age-20/Grade-12 education bonds and clergy/hostel engagement', '२० वर्षे ससर्त शिक्षा बन्ड, धर्मगुरु परिचालन र छात्रावास सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3354',
    subject: 'Demographic Ethics',
    marks: 5,
    sourceTitle: 'Census 2078 Sex Ratio at Birth & Safe Motherhood Act',
    sourcePath: CONST_PDF,
    en: {
      title: 'Arresting Skewed Birth-Sex Ratios & Illegal Prenatal Sex Selection',
      question:
        'Census 2078 and hospital records reveal alarming masculine birth-sex ratios (110+ boys per 100 girls) across Arghakhanchi, Gulmi, Bhaktapur, and Tarai urban hubs. Diagnose the cause and policy response.',
      introduction:
        'Access to portable ultrasound scans combined with unchecked patriarchal son-preference has turned safe abortion legalization into hidden female feticide.',
      sections: [
        [
          '1. Causes of Skewed Ratios',
          '**Misuse of Ultrasound Tech**: Unethical private clinics whisper fetal sex off-record using coded terms, leading to selective second-trimester abortions especially for second pregnancies after a first daughter.',
        ],
        [
          '2. Enforcement & Son-Preference Reversal',
          'Audit all private **Ultrasound Machines via Serial Registration & Monthly Log Audits**—revoking medical licenses instantly on sting-verified sex disclosure.',
          'Eliminate discriminatory cultural incentives by enforcing **Equal Daughters’ Inheritance Rights** in practice and offering municipal pension/property rebates to single-daughter families.',
        ],
      ],
      conclusion:
        'Strict ultrasound clinic audits alongside genuine economic parity for daughters prevent a looming gender-ratio imbalance.',
    },
    ne: {
      title: 'असन्तुलित जन्म लिङ्ग अनुपात (Sex Ratio at Birth) र अवैध गर्भपतन नियन्त्रण',
      question:
        '२०७८ को जनगणनाले अर्घाखाँची, गुल्मी, भक्तपुर र सहरिया तराईमा छोरा जन्मने दर अस्वाभाविक उच्च (१०० छोरीमा ११०+ छोरा) देखाएको छ । अवैध लिङ्ग पहिचान र गर्भपतन रोक्ने उपाय लेख्नुहोस् ।',
      introduction:
        'छोरा चाहिने पितृसत्तात्मक सोच र अल्ट्रासाउन्ड प्रविधिको दुरुपयोगले सुरक्षित गर्भपतनको कानुनी अधिकारलाई छनोटपूर्ण भ्रूणहत्यामा मोडिरहेको छ ।',
      sections: [
        [
          '१. असन्तुलनको जड',
          '**गोप्य लिङ्ग पहिचान**: निजी क्लिनिकहरूले सांकेतिक भाषामा गर्भको लिङ्ग बताइदिने र पहिलो छोरीपछि दोस्रो गर्भमा अवैध गर्भपतन गराउने प्रवृत्ति बढेको छ ।',
        ],
        [
          '२. नियमन र सामाजिक सुधार',
          'सबै **अल्ट्रासाउन्ड मेसिनको दर्ता र मासिक रेकर्ड अडिट** गरी गोप्य लिङ्ग खुलाउने क्लिनिकको दर्ता र चिकित्सक लाइसेन्स तत्काल खारेज गर्नुपर्छ ।',
          'व्यवहारमै **छोरीको समान पैतृक सम्पत्ति हक** र छोरी मात्र भएका परिवारलाई स्थानीय कर/शिक्षामा विशेष प्रोत्साहन दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अल्ट्रासाउन्ड क्लिनिकमा कडा निगरानी र छोरीमैत्री आर्थिक–सम्पत्ति अधिकारले जन्म लिङ्ग अनुपातको खतरनाक खाडल रोक्छ ।',
    },
    rubric: [
      ['Links portable ultrasound abuse and son preference to 110+ birth sex ratio', 'अल्ट्रासाउन्ड दुरुपयोग र छोरा मोहलाई उच्च लिङ्ग अनुपातसँग जोडेको'],
      ['Proposes ultrasound serial log audits, license revocation, and daughter rebates', 'मेसिन अडिट, लाइसेन्स खारेजी र छोरी परिवार प्रोत्साहन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3355',
    subject: 'Urban Commons',
    marks: 5,
    sourceTitle: 'Urban Open Space Protection & Disaster Evacuation',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Reclaiming Encroached Urban Playgrounds, *Tundikhels* & Youth Sports Commons',
      question:
        'Rapid concrete sprawl has swallowed school playgrounds, historic *Chaur* commons, and riverside open parks needed both for youth fitness and post-earthquake evacuation. How can municipalities protect and reclaim open spaces?',
      introduction:
        'Kathmandu’s 2015 earthquake proved that shrinking urban *Tundikhels* are life-saving emergency shelters—yet commercial encroachment keeps nibbling them away.',
      sections: [
        [
          '1. Silent Privatization of Public Spaces',
          '**Commercial Leases & Parking Creep**: Municipal authorities lease historic grounds and school boundaries for shopping complexes, wedding halls, or bus parks, starving teenagers of free sports pitches.',
        ],
        [
          '2. Legal & Spatial Reclamation',
          'Publish a **Digitally Cadastral-Locked Inventory of All Public Open Spaces (*Parti/Ailani/Chaur*)** banning commercial concrete leases permanently.',
          'Convert fenced school sports grounds into **After-Hours Community Youth Turfs** and mandate 15% public park set-asides in all new private housing approvals.',
        ],
      ],
      conclusion:
        'Cadastral locking of public greens and after-hours sharing of school pitches restore healthy play and earthquake survival zones.',
    },
    ne: {
      title: 'अतिक्रमित सहरी खेलमैदान, टुँडिखेल र सार्वजनिक खुला स्थानको पुनःस्थापना',
      question:
        'सहरी विस्तारले खेलमैदान, ऐतिहासिक चौर र नदी किनारका खुला पार्क निल्दै जाँदा युवाको शारीरिक विकास र भूकम्पपछिको आश्रयस्थल दुवै गुम्दै छ । खुला स्थान कसरी जोगाउने ?',
      introduction:
        '२०७२ को भूकम्पले सहरका खुला चौर जीवनरक्षक हुने प्रमाणित गरिसक्दा पनि सटर, पार्टी प्यालेस र पार्किङको नाममा खुला भूमि मासिँदै छन् ।',
      sections: [
        [
          '१. सार्वजनिक भूमिको मौन अतिक्रमण',
          '**व्यापारिक भाडा प्रवृत्ति**: स्थानीय तह र विद्यालयले नै आर्थिक आम्दानीका नाममा चौर भाडामा दिँदा किशोरकिशोरी खेल्ने ठाउँविहीन भएका छन् ।',
        ],
        [
          '२. संरक्षण र पुनःप्राप्ति उपाय',
          'सबै **पर्ती, ऐलानी र सार्वजनिक चौरको डिजिटल नक्साङ्कन गरी कानुनी ‘नो–कन्क्रिट’ बन्देज** लगाउनुपर्छ ।',
          'विद्यालयका खेलमैदान बिहान–साँझ समुदायका युवाका लागि खुला गर्ने र नयाँ हाउजिङ स्वीकृतिमा १५% खुला पार्क अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल नक्सा लक र विद्यालय मैदानको सामुदायिक उपयोगले सहरी युवा स्वास्थ्य र विपद् आश्रय सुरक्षा दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Links open-space loss to both youth inactivity and 2015-style quake shelter loss', 'खुला स्थान मासिँदा युवा खेलकुद र भूकम्प आश्रय दुवै गुमेको देखाएको'],
      ['Proposes cadastral lock of public greens and after-hours school grounds', 'सार्वजनिक जमिन डिजिटल लक र विद्यालय चौर खुला राख्ने सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3356',
    subject: 'Disability Inclusion',
    marks: 5,
    sourceTitle: 'Rights of Persons with Disabilities Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Making Public Spaces & Schools Truly Accessible: NSL, Braille & Tactile Infrastructure',
      question:
        'Nepal’s disability law mandates universal accessibility, yet new public offices lack wheelchair ramps, deaf citizens lack Nepali Sign Language (NSL) interpreters, and blind students lack timely Braille textbooks. Propose concrete fixes.',
      introduction:
        'Symbolic blue-card allowances cannot replace independent access to classrooms, courts, buses, and municipal service counters.',
      sections: [
        [
          '1. Tokenism in Infrastructure & Communication',
          '**Cosmetic Steep Ramps**: Many newly built *Palika* buildings install 45-degree un-climbable decorative ramps, while news, courts, and hospitals operate without NSL interpreters.',
        ],
        [
          '2. Enforceable Accessibility Compliance',
          'Tie building completion certificates (*Nirman Sampanna*) strictly to **NBC 206 Ramp Slopes (<1:12), Tactile Paving & Accessible Toilets**.',
          'Deploy **On-Demand Video NSL Relay Interpreters** at municipal desks and courts, and guarantee digitized **Audio/Refreshable-Braille Textbooks** on Day 1 of every academic year.',
        ],
      ],
      conclusion:
        'Strict building-code audits, video NSL relays, and Day-1 Braille delivery translate constitutional disability rights into daily independence.',
    },
    ne: {
      title: 'अपाङ्गतामैत्री भौतिक र सञ्चार पहुँच: साङ्केतिक भाषा, ब्रेल र मापदण्डयुक्त र्‍याम्प',
      question:
        'अपाङ्गता अधिकार ऐन २०७४ हुँदाहुँदै नयाँ सरकारी भवन ह्विलचेयरमैत्री नहुने, बहिरा नागरिकले नेपाली साङ्केतिक भाषा (NSL) दोभासे नपाउने र दृष्टिविहीन विद्यार्थीले समयमा ब्रेल पुस्तक नपाउने अवस्था छ । सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'मासिक सामाजिक भत्ताले मात्र अपाङ्गता भएका नागरिकको शिक्षा, न्याय र रोजगारीमा समान पहुँचको संवैधानिक हक पूरा हुँदैन ।',
      sections: [
        [
          '१. देखावटी पहुँचका कमजोरी',
          '**अव्यावहारिक संरचना**: भिरालो चढ्नै नसकिने सजावटी र्‍याम्प, टुटफुट ट्याक्टाइल बाटो र अदालत–अस्पतालमा दोभासे नहुँदा सेवाग्राही वञ्चित छन् ।',
        ],
        [
          '२. बाध्यकारी पहुँच कार्यान्वयन',
          'भवन निर्माण सम्पन्न प्रमाणपत्र दिँदा **१:१२ भन्दा कम भिरालो र्‍याम्प, स्पर्शयुक्त ट्याक्टाइल र अपाङ्गतामैत्री शौचालय** अनिवार्य जाँच्नुपर्छ ।',
          'पालिका र अदालतमा **भिडियो NSL दोभासे सेवा** र शैक्षिक सत्रको पहिलो दिनमै डिजिटल अडियो तथा ब्रेल पुस्तक उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मापदण्डयुक्त संरचना, भिडियो साङ्केतिक सेवा र समयमै ब्रेल पुस्तक वितरणले अपाङ्गता भएका नागरिकको स्वावलम्बी जीवन सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Critiques steep cosmetic ramps and missing NSL/Day-1 Braille access', 'अव्यावहारिक र्‍याम्प र साङ्केतिक/ब्रेल पहुँचको अभाव औँल्याएको'],
      ['Proposes 1:12 NBC-206 completion audits and video NSL relay desks', '१:१२ र्‍याम्प जाँच र भिडियो साङ्केतिक सेवा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3357',
    subject: 'Informal Urban Livelihoods',
    marks: 5,
    sourceTitle: 'Urban Informal Economy & Street Vendor Management',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Equitable Street-Vendor Formalization: Designated Night Markets & Micro-Kiosks',
      question:
        'Violent municipal confiscations of pushcarts in Kathmandu and regional cities push urban poor families into destitution without freeing sidewalks permanently. Design a humane, orderly vendor management model.',
      introduction:
        'Street vendors provide affordable fresh produce and meals to working-class commuters, yet unchecked sidewalk crowding hampers pedestrian movement.',
      sections: [
        [
          '1. Failure of Periodic Crackdowns',
          '**Cat-and-Mouse Harassment**: Seizing baskets destroys poor women’s working capital overnight, yet hunger forces vendors back onto sidewalks the next evening.',
        ],
        [
          '2. Time-Shared & Designated Vending Zones',
          'Designate **Pedestrianized Evening & Weekend Night-Markets (*Ratri Bazaar*)**, vacant transit setbacks, and modular solar carts with clean QR vendor IDs and affordable daily sanitation fees.',
          'Issue **Municipal Street-Vendor Licenses** tied to local tax registration, waste bins per cart, and clear **Red/Amber/Green Vending Maps** protecting hospital and narrow heritage lanes.',
        ],
      ],
      conclusion:
        'Zoning evening markets and clean licensed carts balances walkable sidewalks with dignified urban working-class livelihoods.',
    },
    ne: {
      title: 'सडक व्यापारीको मानवीय व्यवस्थापन: तोकिएका रात्रि बजार र इजाजतयुक्त किओस्क',
      question:
        'नगर प्रहरीले ठेला र डोको खोसेर लखेट्दा सहरका विपन्न परिवारको रोजीरोटी खोसिए पनि फुटपाथ समस्या दीर्घकालीन समाधान भएको छैन । मानवीय र व्यवस्थित सहरी व्यापार मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सडक व्यापारले न्यून आय भएका मजदुर र यात्रुलाई सस्तो तरकारी र खाजा दिन्छ, तर फुटपाथ अतिक्रमण नरोकिँदा पैदलयात्रु मर्कामा पर्छन् ।',
      sections: [
        [
          '१. बल प्रयोग नीतिको विफलता',
          '**आजीविका र द्वन्द्व**: सामान जफत गर्दा विपन्न महिलाको सानो पुँजी डुब्ने तर बाध्यताले भोलिपल्टै पुनः सडकमा फर्कनुपर्ने चक्र चलेको छ ।',
        ],
        [
          '२. समय र क्षेत्र–निर्धारित समाधान',
          'सहरका चौडा चोक र पार्किङ क्षेत्रमा साँझ–बिहानको **‘रात्रि/साप्ताहिक हाट बजार’**, स्वच्छ घुम्ती कार्ट र क्यूआर–युक्त नगर परिचयपत्र वितरण गर्नुपर्छ ।',
          'अस्पताल र साँघुरा गल्लीलाई ‘निषेधित क्षेत्र’ तोक्दै फोहोर टोकरीसहित हरित क्षेत्रमा सानो सफाइ शुल्क लिएर व्यवस्थित व्यापार गर्न दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'रात्रि बजार र समय–निर्धारित इजाजत प्रणालीले पैदलयात्रुको अधिकार र विपन्न श्रमिकको बाँच्ने आधार दुवैको सम्मान गर्छ ।',
    },
    rubric: [
      ['Critiques cyclical cart seizures destroying poor working capital', 'ठेला खोस्ने चक्रले गरिबको पुँजी नाश तर फुटपाथ समाधान नहुने देखाएको'],
      ['Proposes Red/Green zoning, evening Ratri Bazaars, and QR vendor licenses', 'निषेधित/अनुमत क्षेत्र वर्गीकरण, रात्रि बजार र क्यूआर इजाजत सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3358',
    subject: 'Youth Mental Health',
    marks: 5,
    sourceTitle: 'National Mental Health Strategy & Suicide Prevention',
    sourcePath: SO_PDF,
    en: {
      title: 'Rising Youth & Adolescent Suicides: School Counselors, Helplines & Exam Reform',
      question:
        'Police data show suicide climbing sharply as a leading cause of death among Nepali adolescents and young adults. Analyze the psychosocial drivers and design a preventive school-and-community safety net.',
      introduction:
        'Stigma keeps depression and anxiety silent inside families until academic failure, cyber-shaming, or economic despair triggers fatal crises.',
      sections: [
        [
          '1. Key Drivers & Service Gaps',
          '**Severe Counselor Scarcity**: Most secondary schools lack trained counselors while district hospitals rely on distant psychiatric referrals; high-stakes SEE/+2 exam shame compounds isolation.',
        ],
        [
          '2. Multi-Layer Prevention Net',
          'Fund shared **Cluster School Psychosocial Counselors** serving every 3–4 municipal secondary schools alongside stress-free continuous assessment reforms.',
          'Strengthen **Toll-Free 24/7 Youth Helplines (1166)** with regional language counselors and restrict lethal agricultural pesticide over-the-counter access via locked household cabinets.',
        ],
      ],
      conclusion:
        'Accessible school counselors, 24/7 crisis lines, and safer pesticide storage turn silent adolescent distress into timely care.',
    },
    ne: {
      title: 'किशोरकिशोरी तथा युवामा बढ्दो आत्महत्या: विद्यालय परामर्शदाता र मानसिक स्वास्थ्य सुरक्षा',
      question:
        'प्रहरी तथ्याङ्कले नेपालमा किशोर र युवा मृत्युको प्रमुख कारणमध्ये आत्महत्या तीव्र बढेको देखाएको छ । मनोसामाजिक कारण विश्लेषण गरी विद्यालय र समुदायस्तरीय रोकथाम सञ्जाल बनाउनुहोस् ।',
      introduction:
        'मानसिक स्वास्थ्यसम्बन्धी सामाजिक लाञ्छना, परीक्षा दबाब र परामर्श सेवा अभावले युवा पीडा समयमै उपचारसम्म पुग्न सकेको छैन ।',
      sections: [
        [
          '१. प्रमुख कारक र सेवा रिक्तता',
          '**परामर्शदाताको शून्यता**: अधिकांश विद्यालयमा मनोवैज्ञानिक परामर्शदाता छैनन् भने एसईई/कक्षा १२ को नतिजा दबाब, साइबर बुलिङ र पारिवारिक तनाव बढ्दो छ ।',
        ],
        [
          '२. बहु–तह रोकथाम सञ्जाल',
          'प्रत्येक ३–४ माध्यमिक विद्यालयको क्लस्टरमा **प्रशिक्षित मनोसामाजिक परामर्शदाता** राखी परीक्षाको अनावश्यक भय घटाउने मूल्याङ्कन प्रणाली लागू गर्नुपर्छ ।',
          '**२४ घण्टे निःशुल्क हेल्पलाइन (११६६)** मा स्थानीय भाषा सेवा विस्तार र विषादीको खुला बिक्री नियन्त्रण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'विद्यालय परामर्शदाता, सक्रिय संकट हेल्पलाइन र विषादी नियन्त्रणले युवा आत्महत्यामा उल्लेखनीय कमी ल्याउन सक्छ ।',
    },
    rubric: [
      ['Links exam shame, cyber-stress, and missing school counselors to youth risk', 'परीक्षा दबाब, साइबर तनाव र परामर्शदाता अभावलाई कारण देखाएको'],
      ['Proposes cluster school counselors, 1166 regional helplines, and pesticide control', 'क्लस्टर परामर्शदाता, ११६६ हेल्पलाइन र विषादी नियन्त्रण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3359',
    subject: 'Antibiotic Stewardship',
    marks: 5,
    sourceTitle: 'National Antimicrobial Resistance (AMR) Containment Action Plan',
    sourcePath: GG_PDF,
    en: {
      title: 'Stopping Antimicrobial Resistance (AMR): Ending Over-the-Counter Antibiotic Sales',
      question:
        'Corner pharmacies across Nepal routinely dispense broad-spectrum antibiotics for viral colds without prescriptions while poultry farms pump growth-promoting antibiotics into feed. How can Nepal contain looming AMR superbugs?',
      introduction:
        'Antimicrobial Resistance threatens to render routine surgeries, C-sections, and pneumonia untreatable across Nepali hospitals within a decade.',
      sections: [
        [
          '1. Twin Human–Livestock Misuse',
          '**Unregulated Chemists & Poultry Feed**: Incomplete 2-day OTC azithromycin courses breed resistant human pathogens, while non-therapeutic poultry feed dosing spreads resistant *E. coli* into urban meat.',
        ],
        [
          '2. One-Health AMR Enforcement',
          'Enforce **Schedule-H Prescription-Only Audits & Red-Strip Blister Warnings** on all pharmacies, penalizing unlicensed dispensing during joint DDA–*Palika* raids.',
          'Ban antibiotic **Livestock Growth Promoters** in commercial poultry/pig feeds via Veterinary Drug audits and promote bio-secure probiotic alternatives.',
        ],
      ],
      conclusion:
        'Strict pharmacy prescription audits and livestock antibiotic feed bans protect life-saving medicines for future generations.',
    },
    ne: {
      title: 'एन्टिबायोटिक प्रतिरोध (AMR) नियन्त्रण: प्रेस्क्रिप्सनबिनाको बिक्री र कुखुरा दानाको दुरुपयोग अन्त्य',
      question:
        'सामान्य रुघाखोकीमा औषधि पसलबाट चिकित्सकको पुर्जीबिना कडा एन्टिबायोटिक बेचिने र कुखुराको दानामा समेत अनियन्त्रित प्रयोग हुनाले ‘सुपरबग’ खतरा बढेको छ । नियन्त्रणका उपाय लेख्नुहोस् ।',
      introduction:
        'एन्टिबायोटिकले काम गर्न छोडेमा सामान्य शल्यक्रिया, सुत्केरी र निमोनियासमेत ज्यान लिने रोग बन्ने गम्भीर स्वास्थ्य सङ्कट नजिकिएको छ ।',
      sections: [
        [
          '१. मानव र पशु क्षेत्रमा दुरुपयोग',
          '**खुला बिक्री र दाना मिश्रण**: पूरा कोर्स नखाई २ दिनमै औषधि छोड्ने र ब्रोइलर कुखुराको दानामा तौल बढाउन एन्टिबायोटिक हाल्दा प्रतिरोधी जीवाणु फैलन्छन् ।',
        ],
        [
          '२. ‘वन हेल्थ’ AMR नियन्त्रण उपाय',
          'सबै फार्मेसीमा **चिकित्सकको पुर्जी (Prescription) बिना एन्टिबायोटिक बिक्री पूर्ण प्रतिबन्ध** र औषधि व्यवस्था विभागको आकस्मिक अनुगमन कडा पार्नुपर्छ ।',
          'पशुपन्छीको दानामा **एन्टिबायोटिक वृद्धि–उत्प्रेरक (Growth Promoters) प्रतिबन्ध** लगाई जैविक प्रोबायोटिक विकल्प प्रवर्द्धन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'फार्मेसीमा पुर्जी अनिवार्यता र पशुपन्छी दाना नियमनले जीवनरक्षक एन्टिबायोटिकको प्रभावकारिता भावी पुस्ताका लागि जोगाउँछ ।',
    },
    rubric: [
      ['Connects OTC chemist dispensing and poultry feed antibiotics to AMR', 'पुर्जीबिना बिक्री र कुखुरा दानामा प्रयोगलाई प्रतिरोधको कारण देखाएको'],
      ['Recommends Schedule-H prescription raids and ban on livestock growth promoters', 'पुर्जी कडाइ र दानाको एन्टिबायोटिक प्रतिबन्ध सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3360',
    subject: 'Sanitation & Water',
    marks: 5,
    sourceTitle: 'Total Sanitation & Fecal Sludge Management (FSM) Framework',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Beyond ODF Declarations: Fecal Sludge Management (FSM) in Nepal’s Fast-Growing Towns',
      question:
        'Nepal celebrated Open Defecation Free (ODF) status in 2019, yet over 80% of urban septic-tank sludge is still pumped straight into rivers or open fields without treatment. Design a sustainable Fecal Sludge Management (FSM) system.',
      introduction:
        'Building household toilets without downstream emptying trucks and treatment plants simply shifts raw human pathogens from bushes straight into drinking-water rivers.',
      sections: [
        [
          '1. The Post-ODF "Second-Generation" Gap',
          '**Unlined Pits & River Dumping**: Vacuum tankers empty septic sludge from Dharan, Pokhara, Bharatpur, and Kathmandu suburbs illegally onto agricultural fields or streams at night.',
        ],
        [
          '2. Affordable Non-Sewered FSM',
          'Rather than multi-billion underground sewers unsuited to scattered towns, construct modular **Municipal Fecal Sludge Treatment Plants (FSTPs)** converting sludge safely into pathogen-free **Co-Compost Agricultural Pellets**.',
          'Regulate vacuum tankers via **GPS Geo-Fencing, Scheduled 3-Year Desludging** bundled cleanly onto municipal water bills.',
        ],
      ],
      conclusion:
        'GPS-tracked septic tankers discharging into co-composting FSTPs complete Nepal’s sanitation promise without costly underground pipe networks.',
    },
    ne: {
      title: 'खुला दिसामुक्त (ODF) पछिको दोस्रो चरण: सहरी दिसाजन्य लेदो व्यवस्थापन (FSM)',
      question:
        'नेपाल खुला दिसामुक्त घोषणा भए पनि सहरका ८०% भन्दा बढी सेप्टिक ट्याङ्कीको लेदो प्रशोधनबिनै खोला र खेतमा फ्याँकिन्छ । दिगो दिसाजन्य लेदो व्यवस्थापन (FSM) प्रणाली कसरी बनाउने ?',
      introduction:
        'चर्पी बनाएर मात्र सरसफाइ पूरा हुँदैन; ट्याङ्की भरिएपछि ट्याङ्करले नदीमा फ्याँक्ने प्रवृत्तिले पानीजन्य महामारी पुनः निम्त्याइरहेको छ ।',
      sections: [
        [
          '१. ODF पछिको मुख्य खाडल',
          '**राति खोलामा फ्याँक्ने विकृति**: सेप्टिक ट्याङ्क तान्ने निजी ट्याङ्करहरूले प्रशोधन केन्द्र नहुँदा राति सुटुक्क नदी वा खाली चौरमा लेदो खन्याउने गर्छन् ।',
        ],
        [
          '२. सस्तो र दिगो FSM समाधान',
          'अर्बौँको भूमिगत ढलभन्दा उपयुक्त लागतका **पालिका दिसाजन्य लेदो प्रशोधन प्लान्ट (FSTP)** बनाई त्यसबाट सुरक्षित प्राङ्गारिक मल (Co-compost) उत्पादन गर्नुपर्छ ।',
          'सबै ट्याङ्करमा **जीपीएस ट्र्याकिङ** राखी पानी वा कर बिलमै आवधिक ट्याङ्क सरसफाइ सेवा जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रशोधन प्लान्ट र जीपीएस अनुगमनसहितको लेदो व्यवस्थापनले महँगो ढल प्रणालीबिनै सहर र नदीलाई साँचो अर्थमा स्वच्छ बनाउँछ ।',
    },
    rubric: [
      ['Highlights 80% septic sludge river dumping undermining ODF gains', 'ODF भए पनि सेप्टिक लेदो नदीमा फ्याँकिने दोस्रो पुस्ताको समस्या देखाएको'],
      ['Proposes modular co-composting FSTPs and GPS-tracked scheduled desludging', 'FSTP सह–कम्पोस्ट प्लान्ट र जीपीएस ट्याङ्कर नियमन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3361',
    subject: 'Early Childhood Development',
    marks: 5,
    sourceTitle: 'Early Childhood Education & Development (ECED) Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Closing the Early Childhood Gap: Play-Based Public ECD vs Profit-Driven Urban Montessori',
      question:
        'Wealthy urban toddlers enter plush Montessori preschools while rural public ECD centers (*Bal Bikas*) operate in bare dark rooms under poorly paid facilitators. How can municipalities equalize early brain development?',
      introduction:
        'Since 85% of brain architecture wires up before age five, early childhood inequality locks in lifetime learning gaps before Grade 1 even starts.',
      sections: [
        [
          '1. Two-Tier Early Childhood Divide',
          '**Rote Pressure vs Neglect**: Pricey city preschools often drill 3-year-olds on rote English homework, while rural *Bal Bikas* facilitators earn below minimum wage with zero toys or picture books.',
        ],
        [
          '2. Universal Play-Based Standards',
          'Pay all public **ECD Facilitators Full Legal Minimum Wage + Early-Years Pedagogy Training**, stocking bright local-wood sensory kits and Nepali storybooks.',
          'Regulate private Montessoris to enforce **Play-First Activity Guidelines** banning formal written exams under age six.',
        ],
      ],
      conclusion:
        'Investing in trained, fairly paid *Bal Bikas* facilitators gives rural children an equal cognitive launchpad alongside urban peers.',
    },
    ne: {
      title: 'प्रारम्भिक बालविकास (ECD) मा असमानता: सामुदायिक बालविकास केन्द्र बनाम सहरी मन्टेसरी',
      question:
        'सहरका महँगा मन्टेसरी र गाउँका न्यून तलब तथा अँध्यारो कोठामा चल्ने बालविकास केन्द्रबीचको गहिरो खाडलले कक्षा १ अघि नै शैक्षिक असमानता जन्माएको छ । समतामूलक बालविकास सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'मानिसको मस्तिष्कको ८५% विकास ५ वर्षभित्रै हुने भएकाले प्रारम्भिक बाल्यकालमा गरिने लगानी नै सबैभन्दा उच्च प्रतिफल दिने शैक्षिक न्याय हो ।',
      sections: [
        [
          '१. दुईथरी बालविकासको विसङ्गति',
          '**घोकन्ते र उपेक्षा**: महँगा सहरी विद्यालयले ३ वर्षमै होमवर्कको बोझ थोपर्छन् भने ग्रामीण बालविकास सहयोगीले न्यूनतम ज्यालासमेत नपाई खेलौनाविहीन कोठामा पढाउनुपर्छ ।',
        ],
        [
          '२. समान खेल–आधारित मापदण्ड',
          'सबै सामुदायिक **बालविकास सहजकर्तालाई पूर्ण न्यूनतम पारिश्रमिक र बालमैत्री तालिम** दिई स्थानीय काठका खेलौना र चित्रपुस्तक उपलब्ध गराउनुपर्छ ।',
          'निजी मन्टेसरीहरूमा ६ वर्षमुनि **लिखित परीक्षा निषेध** गरी खेल र सिर्जनात्मक पाठ्यक्रम अनिवार्य नियमन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तालिमप्राप्त र मर्यादित तलब पाउने बालविकास सहजकर्ताले ग्रामीण तथा विपन्न बालबालिकालाई सहरसरहको बौद्धिक सुरुवात दिलाउँछन् ।',
    },
    rubric: [
      ['Contrasts rote urban commercial preschools with underpaid rural Bal Bikas', 'सहरी घोकन्ते मन्टेसरी र ग्रामीण न्यून–वेतन बालविकासको खाडल देखाएको'],
      ['Proposes minimum-wage ECD facilitators, local toys, and banning under-6 exams', 'न्यूनतम पारिश्रमिक, खेल सामग्री र ६ वर्षमुनि लिखित परीक्षा निषेध सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3362',
    subject: 'Migrant Child Education',
    marks: 5,
    sourceTitle: 'Compulsory and Free Education Act 2075 — Mobile Children',
    sourcePath: CONST_PDF,
    en: {
      title: 'Mobile Bridge Schools & Credit Portability for Seasonal Brick-Kiln Migrant Children',
      question:
        'Tens of thousands of children move with parents from Rolpa, Rukum, and Kavre to Kathmandu and Tarai brick kilns every winter, dropping out of school for six months a year. Propose a credit-portable schooling model.',
      introduction:
        'Fixed annual school calendars fail families forced into seasonal circular labor migration between mountain farms and lowland brick yards.',
      sections: [
        [
          '1. Structural Exclusion of Seasonal Migrant Kids',
          '**Missing Birth Papers & Calendar Clashes**: Leaving home villages in November misses final exams in March, trapping children in dusty brick-kiln labor.',
        ],
        [
          '2. Portable Learning & Kiln Bridge Centers',
          'Issue a nationwide **EMIS Digital Student ID** letting seasonal children attend **On-Site Kiln Bridge Classrooms & Host Municipal Schools** from November to April and transfer academic credits straight back to home hill schools in May.',
          'Enforce **Zero-Child-Labor Kiln Audits** bundled with daycare creches and midday meals at brick factories.',
        ],
      ],
      conclusion:
        'Digital credit portability and kiln-site bridge creches ensure seasonal poverty migration never steals a child’s school year.',
    },
    ne: {
      title: 'इँटाभट्टाका मौसमी श्रमिक बालबालिकाका लागि घुम्ती ब्रिज स्कुल र शैक्षिक क्रेडिट स्थानान्तरण',
      question:
        'रोल्पा, रुकुम र काभ्रेबाट अभिभावकसँगै हिउँदे ६ महिना इँटाभट्टामा जाने हजारौँ बालबालिका बर्सेनि विद्यालय छुटेर बालश्रममा फस्छन् । तिनको पढाइ निरन्तर राख्ने शैक्षिक मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'स्थिर एकै ठाउँको वार्षिक परीक्षा तालिकाले हिउँदमा बसाइँ सर्ने गरिब मौसमी मजदुरका बालबालिकालाई शिक्षाको अधिकारबाट वञ्चित गरिरहेको छ ।',
      sections: [
        [
          '१. बहिष्करणको चक्र',
          '**परीक्षा र बसाइँसराइ टकराव**: मङ्सिरमा भट्टा झर्दा चैतको परीक्षा छुट्ने र नयाँ सहरमा जन्मदर्ता/स्थानान्तरण पत्र नहुँदा भर्ना नपाइने समस्या छ ।',
        ],
        [
          '२. क्रेडिट पोर्टेबल शिक्षा मोडल',
          '**राष्ट्रिय EMIS डिजिटल विद्यार्थी कार्ड** मार्फत मङ्सिर–वैशाखसम्म इँटाभट्टा स्थल वा नजिकको नगर विद्यालयमा पढेको क्रेडिट सिधै पहाडी मूल विद्यालयमा जोडिने व्यवस्था गर्नुपर्छ ।',
          'भट्टाभित्र **बालश्रम शून्य जाँच** सँगै दिवा शिशु स्याहार र दिवा खाजा अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल क्रेडिट स्थानान्तरण र भट्टास्थलको ब्रिज कक्षाले मौसमी गरिबीका कारण बालबालिकाको शैक्षिक वर्ष खेर जान दिँदैन ।',
    },
    rubric: [
      ['Links Nov-Apr brick migration to missed March exams and kiln labor', 'मङ्सिर–चैत बसाइँसराइले परीक्षा छुट्ने र बालश्रम बढ्ने समस्या देखाएको'],
      ['Proposes EMIS digital portable credits and on-site kiln bridge creches', 'EMIS डिजिटल क्रेडिट स्थानान्तरण र भट्टा शिशु/ब्रिज कक्षा सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3363',
    subject: 'Environmental Health',
    marks: 5,
    sourceTitle: 'Lead Paint Standards & Environmental Toxicology',
    sourcePath: GG_PDF,
    en: {
      title: 'Silent Child Neurotoxicity: Enforcing Lead-Free Paints, Pure Spices & Battery Recycling',
      question:
        'Blood studies in Nepali urban children reveal elevated lead levels linked to toxic enamel paints, adulterated turmeric, and informal lead-acid battery smelting. Outline environmental health protections.',
      introduction:
        'Invisible childhood lead poisoning causes irreversible IQ loss, behavioral disorders, and kidney damage at zero safe blood threshold.',
      sections: [
        [
          '1. Hidden Domestic Lead Sources',
          '**Weak 90 ppm Enforcement & Backyard Smelting**: Cheap unbranded paints exceed Nepal’s 90 ppm lead limit while informal battery breakers melt toxic plates near suburban slums.',
        ],
        [
          '2. Source Elimination',
          'Conduct **Random Market Shelf Audits** banning over-90 ppm house paints, school-furniture coatings, and lead-chromate adulterated turmeric powder.',
          'License **Extended Producer Responsibility (EPR) Battery Return Depots** shutting down open backyard lead smelting.',
        ],
      ],
      conclusion:
        'Eliminating leaded paint coatings, adulterated spices, and backyard battery smelting safeguards Nepal’s future cognitive capital.',
    },
    ne: {
      title: 'बालबालिकामा सिसा (Lead) विषाक्तता नियन्त्रण: रङ, मसला र ब्याट्री रिसाइक्लिङ नियमन',
      question:
        'सहरी नेपाली बालबालिकाको रगतमा उच्च सिसा (Lead) भेटिनुमा मापदण्डविपरीतका रङ, मिसावटयुक्त बेसार र अव्यवस्थित ब्याट्री गलाउने भट्टी प्रमुख मानिएका छन् । जनस्वास्थ्य संरक्षणका उपाय लेख्नुहोस् ।',
      introduction:
        'सिसाको सानो मात्राले पनि बालबालिकाको बौद्धिक क्षमता (IQ) स्थायी रूपमा घटाउने भएकाले घरेलु विषाक्त स्रोत तत्काल बन्द गर्नु जरुरी छ ।',
      sections: [
        [
          '१. लुकेका विषाक्त स्रोत',
          '**९० ppm सीमाको उल्लंघन**: सस्ता घरायसी इनामेल रङ, फर्निचर रङ र बेसार चम्काउने रसायनमा सिसा पाइने गरेको छ भने सुकुम्बासी बस्तीछेउ पुराना ब्याट्री खुला रूपमा गालिन्छन् ।',
        ],
        [
          '२. स्रोत उन्मूलन उपाय',
          'बजारबाट नमुना उठाई **९० ppm भन्दा बढी सिसा भएका रङ** र सिसायुक्त मसला बेच्नेमाथि कडा जरिवाना तथा जफत गर्नुपर्छ ।',
          'पुरानो ब्याट्री संकलनमा **उत्पादकको विस्तारित दायित्व (EPR)** लागू गरी अवैध भट्टीहरू बन्द गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सिसामुक्त रङ, शुद्ध मसला जाँच र वैध ब्याट्री पुनःप्रयोग प्रणालीले भावी पुस्ताको मस्तिष्क र स्वास्थ्य सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Identifies >90ppm paints, chromate turmeric, and backyard battery smelting', '९० ppm बढीका रङ, बेसार मिसावट र खुला ब्याट्री भट्टी औँल्याएको'],
      ['Proposes random shelf enforcement and EPR closed-loop battery collection', 'बजार अनुगमन जफत र EPR ब्याट्री संकलन सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3364',
    subject: 'Medical Logistics',
    marks: 5,
    sourceTitle: 'National Blood Policy & Hub-Hospital Cold Chains',
    sourcePath: SO_PDF,
    en: {
      title: 'Closing Rural Blood-Bank Deserts: Hub-and-Spoke Blood Component Cold Networks',
      question:
        'Surgical and trauma patients in outer hills often lose precious hours waiting for relatives to drive across districts to Red Cross blood banks—or rely on emergency walk-in donors. How can Nepal modernize blood supply logistics?',
      introduction:
        'Separating whole blood into platelets, plasma, and packed red cells requires uninterrupted cold chains rarely present outside big cities.',
      sections: [
        [
          '1. Current Fragility',
          '**Replacement-Donor Delays**: Under-stocked rural banks force panicked families to hunt matching donors during life-threatening obstetric hemorrhages.',
        ],
        [
          '2. Hub-and-Spoke Component Logistics',
          'Establish **Provincial Automated Component Separation Hubs** supplying solar-monitored blood-storage refrigerators inside every mountain district hospital.',
          'Deploy a **Real-Time National Blood Inventory App & Youth Voluntary Donor Registry** alongside drone/cold-van courier transfers during highway blockades.',
        ],
      ],
      conclusion:
        'Regional component hubs connected via live digital inventory eliminate panicked family donor hunts in rural emergencies.',
    },
    ne: {
      title: 'ग्रामीण रक्तसञ्चार अभाव अन्त्य: हब–एन्ड–स्पोक ब्लड कम्पोनेन्ट कोल्ड नेटवर्क',
      question:
        'बाहिरी पहाडी जिल्लाका शल्यक्रिया र सुत्केरी बिरामीले रगतका लागि अझै आफन्त खोज्दै दौडिनुपर्ने वा अर्को जिल्ला धाउनुपर्ने बाध्यता छ । राष्ट्रिय रक्तसञ्चार लजिस्टिक्स कसरी आधुनिक बनाउने ?',
      introduction:
        'रगतलाई राता रक्तकोष, प्लाज्मा र प्लेटलेट्समा छुट्याएर सुरक्षित राख्न निरन्तर चिस्यान र डिजिटल मौज्दात सञ्जाल अनिवार्य छ ।',
      sections: [
        [
          '१. वर्तमान असुरक्षा',
          '**सट्टादाता (Replacement) को बाध्यता**: ग्रामीण अस्पतालमा रगत मौज्दात नहुँदा आकस्मिक रक्तस्रावको बेला मिल्ने समूहको रगत खोज्नै घण्टौँ खेर जान्छ ।',
        ],
        [
          '२. हब–एन्ड–स्पोक रक्त सञ्जाल',
          'प्रादेशिक केन्द्रमा आधुनिक **रक्त–तत्त्व विभाजन (Component Separation) हब** राखी हरेक जिल्ला अस्पतालमा सौर्य–नियन्त्रित ब्लड फ्रिज पुर्‍याउनुपर्छ ।',
          '**रियल–टाइम राष्ट्रिय रगत मौज्दात एप**, नियमित युवा रक्तदाता सञ्जाल र आपत्कालीन कोल्ड–भ्यान/ड्रोन आपूर्ति जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रादेशिक रक्त–विभाजन हब र डिजिटल मौज्दात सञ्जालले दुर्गम अस्पतालमा बिरामी बचाउन तत्काल सुरक्षित रगत सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Critiques panicked family replacement-donor dependency in rural trauma', 'आपत्कालीन समयमा परिवारले रगत खोज्नुपर्ने जोखिम देखाएको'],
      ['Proposes provincial component hubs, solar district fridges, and live inventory app', 'प्रादेशिक हब, सौर्य ब्लड फ्रिज र डिजिटल मौज्दात एप सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3365',
    subject: 'Health Workforce',
    marks: 10,
    sourceTitle: 'National Health Workforce Strategy & Nurse Retention',
    sourcePath: FIN_PDF,
    en: {
      title: 'Nursing & Allied-Health Exodus to UK/Australia: Retention Beyond Exit Bans',
      question:
        'Nepal invests years training nurses and paramedics only to see massive waves depart for the UK, Australia, and US—leaving Nepali ICUs critically short-staffed. Why do restrictive NOC bans backfire, and how can Nepal retain clinical talent?',
      introduction:
        'Blocking young nurses’ passports without fixing exploitative NPR 15,000 hospital pay and unpaid night shifts simply breeds resentment and informal migration.',
      sections: [
        [
          '1. Push Factors Driving the Exodus',
          '**Exploitative Private Hospital Wages**: Many registered staff nurses earn less than unskilled clerks despite 12-hour ICU shifts, zero overtime pay, and disrespectful ward hierarchies.',
          '**Public Vacancy Freeze**: Provincial and federal hospitals leave sanctioned nursing positions unfilled for years while relying on precarious contract staff.',
        ],
        [
          '2. Ethical Retention & Bilateral Skill Partnerships',
          'Enforce a **Binding Minimum Nurse Pay Scale (Matching Officer/Subba Parity)** across all private and public hospitals linked directly to annual renewal.',
          'Fill sanctioned rural ICU/ANM posts annually with **Rural Service Stipends, Safe On-Site Hostels & Sponsored Specialty Master’s Seats**.',
          'Negotiate **Government-to-Government (G2G) Ethical Mobility Agreements** (similar to Nepal–UK MoU) requiring destination nations to co-fund nursing faculty and simulator labs inside Nepal.',
        ],
      ],
      conclusion:
        'Dignified nursing pay, predictable public recruitment, and co-funded G2G training partnerships retain clinical talent ethically without self-defeating exit bans.',
    },
    ne: {
      title: 'नर्स र स्वास्थ्य जनशक्तिको बेलायत/अस्ट्रेलिया पलायन: प्रतिबन्ध होइन मर्यादित पारिश्रमिक समाधान',
      question:
        'स्वदेशी आईसीयूमा नर्स अभाव चर्किँदै गर्दा दक्ष नर्स र स्वास्थ्यकर्मी तीव्र गतिमा बेलायत, अस्ट्रेलिया र अमेरिका गइरहेका छन् । विदेश जान रोक्ने प्रतिबन्ध किन असफल हुन्छ र स्वदेशमै टिकाउने नीति के हुनुपर्छ ?',
      introduction:
        'मासिक १५–१८ हजारको शोषणमूलक तलब र अनिश्चित भविष्य नसुधारी केवल पासपोर्ट वा एनओसी रोक्नुले स्वास्थ्यकर्मीको मनोबल झन् खस्काउँछ ।',
      sections: [
        [
          '१. पलायनका आन्तरिक कारक',
          '**निजी अस्पतालको न्यून ज्याला**: १२ घण्टे कठिन ड्युटी गर्दा पनि न्यूनतम पारिश्रमिक र अतिरिक्त भत्ता नपाउने तथा सम्मानजनक व्यवहार नहुने अवस्था छ ।',
          '**सरकारी दरबन्दी रोकावट**: प्रदेश र सङ्घीय अस्पतालमा स्थायी लोक सेवा दरबन्दी वर्षौँ नखुल्दा करारमा असुरक्षित काम गर्नुपरेको छ ।',
        ],
        [
          '२. नैतिक संरक्षण र G2G सहकार्य उपाय',
          'अस्पताल नवीकरण सर्तमा जोडेर निजी तथा सरकारी सबैमा **बाध्यकारी न्यूनतम नर्स पारिश्रमिक मानक** लागू गर्नुपर्छ ।',
          'नियमित स्थायी पदपूर्ति, दुर्गम भत्ता, सुरक्षित आवास र विशेष नर्सिङ छात्रवृत्ति उपलब्ध गराउनुपर्छ ।',
          'बेलायत जस्ता गन्तव्य देशसँग **सरकारी–सरकारी (G2G) सम्झौता** गरी उनीहरूले नै नेपालका नर्सिङ कलेज र सिमुलेसन ल्याबमा लगानी गर्ने सर्त राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मर्यादित न्यूनतम तलब, नियमित सरकारी नियुक्ति र गन्तव्य देशबाट कलेज लगानी भिœयाउने G2G ढाँचाले नर्स पलायन सन्तुलित बनाउँछ ।',
    },
    rubric: [
      ['Connects exploitative NPR 15k private nurse wages and frozen PSC seats to exodus', 'न्यून निजी तलब र रोकिएको सरकारी दरबन्दीलाई पलायनसँग जोडेको'],
      ['Proposes enforceable pay parity, safe hostels, and UK-style co-funded G2G deals', 'बाध्यकारी पारिश्रमिक, आवास र G2G कलेज सह–लगानी सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3366',
    subject: 'Urban Housing Equity',
    marks: 5,
    sourceTitle: 'Right to Housing Act 2075 & Slum (*Sukumbasi*) Upgrading',
    sourcePath: CONST_PDF,
    en: {
      title: 'Beyond Bulldozer Evictions: In-Situ Upgrading & Social Rental Housing for Urban Poor',
      question:
        'Bulldozing riverside *Sukumbasi* settlements without dignified alternatives violates housing rights while leaving underlying urban labor shortages unaddressed. Propose a rights-based urban low-income housing framework.',
      introduction:
        'Informal riverside workers clean city streets, drive taxis, and staff factories—yet face sky-high urban land speculation with zero affordable rentals.',
      sections: [
        [
          '1. Flaws of Force-First & Plot-Giveaway Extremes',
          '**Two Dead Ends**: Sudden excavator evictions create humanitarian crises, while handing free prime urban land titles sparks speculative resale.',
        ],
        [
          '2. Social Rental & In-Situ Upgrading',
          'Enforce **Biometric Genuine-Landless Verification** to separate real impoverished laborers from land-grabbing brokers.',
          'Develop multi-story **Municipal Social Rental Flats & Incremental Upgrading** near employment centers (removing flood-zone encroachments into safe walk-up cooperative rentals with 20-year rent caps).',
        ],
      ],
      conclusion:
        'Biometrically verified social rental flats protect riverside ecosystems while housing essential urban workers humanely.',
    },
    ne: {
      title: 'डोजर आतङ्कको विकल्प: सहरी विपन्नका लागि सामाजिक भाडा आवास र स्तरोन्नति',
      question:
        'नदी किनारका सुकुम्बासी बस्तीमा वैकल्पिक व्यवस्थाबिनै डोजर चलाउँदा मानवअधिकार हनन र सहरी मजदुर सङ्कट सिर्जना हुन्छ । अधिकारमा आधारित न्यून–आय सहरी आवास नीति प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सहरको सरसफाइ, निर्माण र यातायात धान्ने श्रमिक वर्ग महँगो जग्गा सट्टेबाजीका कारण नदी किनार र भिरालो असुरक्षित भूमिमा बस्न बाध्य छन् ।',
      sections: [
        [
          '१. अतिवादी नीतिका कमजोरी',
          '**विस्थापन बनाम जग्गा बाँड्ने मोह**: एक्कासि डोजर लगाउँदा मानवीय विपद् आउँछ भने सहरको महँगो जग्गा सिधै लालपुर्जा दिँदा दलालले किनेर अर्को ठाउँमा अतिक्रमण दोहोरिन्छ ।',
        ],
        [
          '२. सामाजिक भाडा आवास मोडल',
          '**बायोमेट्रिक वास्तविक भूमिहीन प्रमाणीकरण** गरी नक्कली हुकुम्बासी र वास्तविक विपन्न श्रमिक छुट्याउनुपर्छ ।',
          'खोला किनारको जोखिमपूर्ण बस्ती खाली गराएर कार्यस्थल नजिकै **नगर सामाजिक भाडा अपार्टमेन्ट (Social Rental Flats)** र सस्तो सहकारी आवासमा सार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक प्रमाणीकरणमा आधारित सामाजिक भाडा आवासले नदी क्षेत्र जोगाउँदै सहरका अत्यावश्यक श्रमिकलाई सुरक्षित छानो दिलाउँछ ।',
    },
    rubric: [
      ['Critiques both heartless evictions and speculative prime-land giveaways', 'डोजर विस्थापन र महँगो जग्गा लालपुर्जा दुवैको कमजोरी देखाएको'],
      ['Proposes biometric landless verification and capped social rental flats', 'बायोमेट्रिक पहिचान र नगर सामाजिक भाडा आवास सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3367',
    subject: 'WASH & Gender Dignity',
    marks: 5,
    sourceTitle: 'Dignified Menstruation & School/Workplace WASH Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Menstrual Hygiene Beyond Chhaupadi: Workplace Toilets, Pad Access & Period Dignity',
      question:
        'Even in urban offices and high schools far from Chhaupadi sheds, girls miss school days and women vendors suffer urinary infections over missing private toilets and costly pads. How can Nepal ensure universal menstrual dignity?',
      introduction:
        'Menstrual exclusion persists silently across Nepal’s classrooms, markets, and factories through absent water taps, broken door latches, and zero disposal bins.',
      sections: [
        [
          '1. Everyday Structural Exclusion',
          '**Absenteeism & Hidden Illness**: Over 70% of girls skip classes during periods when school toilets lack water or locks, while market women restrict drinking water all day.',
        ],
        [
          '2. Universal Dignity Package',
          'Zero-rate **VAT & Customs on Biodegradable Pads and Raw Pulp Inputs**, funding free school sanitary dispensers and incinerators across all grades 6–12.',
          'Mandate clean, lockable **Gender-Segregated WASH Toilets** in every *Haat Bazaar*, bus park, factory, and municipal building.',
        ],
      ],
      conclusion:
        'Tax-free pads, lockable school WASH blocks, and clean public market toilets normalize menstrual health across Nepal.',
    },
    ne: {
      title: 'छाउपडीभन्दा पर महिनावारी मर्यादा: विद्यालय र कार्यस्थलमा स्वच्छ शौचालय तथा प्याड पहुँच',
      question:
        'सहरकै विद्यालय र बजारमा समेत सुरक्षित शौचालय र प्याड नहुँदा छात्राको पढाइ छुट्ने र महिला श्रमिकमा पिसाब संक्रमण बढ्ने गरेको छ । सर्वव्यापी महिनावारी मर्यादा कसरी सुनिश्चित गर्ने ?',
      introduction:
        'महिनावारी विभेद सुदूरपश्चिमको छाउगोठमा मात्र होइन; पानी, चुकुल र फोहोर फाल्ने डस्टबिन नभएको प्रत्येक विद्यालय र बजार शौचालयमा विद्यमान छ ।',
      sections: [
        [
          '१. दैनिक संरचनात्मक बहिष्करण',
          '**पढाइ छुट्नु र स्वास्थ्य समस्या**: विद्यालय शौचालयमा पानी र चुकुल नहुँदा छात्राहरू महिनावारीमा कक्षा छोड्छन् भने बजारका महिलाले दिनभर पानी नखाएर बस्नुपर्ने बाध्यता छ ।',
        ],
        [
          '२. सर्वव्यापी मर्यादा उपाय',
          'जैव–विघटनशील सेनिटरी प्याड र कच्चा पदार्थमा **भ्याट/भन्सार शून्य** गरी कक्षा ६–१२ का सबै विद्यालयमा निःशुल्क प्याड र सुरक्षित विसर्जन यन्त्र राख्नुपर्छ ।',
          'हरेक हाटबजार, बसपार्क र कारखानामा पानी र चुकुलसहितको सुरक्षित महिला शौचालय अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'करमुक्त प्याड र सुरक्षित विद्यालय–बजार शौचालयले महिनावारीलाई गोप्य र विभेदकारी विषयबाट सामान्य जनस्वास्थ्य अधिकारमा रूपान्तरण गर्छ ।',
    },
    rubric: [
      ['Extends focus beyond Chhaupadi to urban school/market WASH failures', 'छाउपडीभन्दा पर सहरिया विद्यालय र बजार शौचालय अभाव औँल्याएको'],
      ['Proposes zero-VAT biodegradable pads and lockable market/school WASH', 'करमुक्त जैविक प्याड र सुरक्षित शौचालय मापदण्ड सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3368',
    subject: 'Zoonotic Public Health',
    marks: 5,
    sourceTitle: 'Zero by 30 Rabies Elimination & Municipal Animal Welfare',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Humane Urban Stray-Dog Management & Reaching Zero-Rabies Deaths by 2030',
      question:
        'Dog-bite cases cost Nepali hospitals hundreds of thousands of anti-rabies vaccine vials yearly while chaotic poisoning campaigns spark public outrage. Design a humane municipal CNVR and Zero-Rabies program.',
      introduction:
        'Cruel poisoning or dumping strays in outer forests violates animal welfare and quickly triggers rebound breeding of unvaccinated street packs.',
      sections: [
        [
          '1. Why Unplanned Culling Fails',
          '**Vacuum Effect & Garbage Feed**: Killing strays opens territory for fertile outside dogs feeding freely on uncollected urban municipal garbage piles.',
        ],
        [
          '2. Scientific CNVR & Waste Synergy',
          'Fund continuous **Catch-Neuter-Vaccinate-Return (CNVR)** wards covering ≥70% of free-roaming dogs per municipality in partnership with veterinary colleges and NGOs.',
          'Couple CNVR with **Covered Street Waste Bins, Mandatory Pet Licensing & Universal Post-Exposure Prophylaxis (PEP)** free at every health post.',
        ],
      ],
      conclusion:
        'Sustained 70% CNVR sterilization plus clean covered garbage bins eliminates rabies humanely while stabilizing street dog populations.',
    },
    ne: {
      title: 'मानवीय सामुदायिक कुकुर व्यवस्थापन (CNVR) र सन् २०३० सम्म शून्य रेबिज लक्ष्य',
      question:
        'कुकुरको टोकाइबाट बर्सेनि लाखौँ खोप खर्च भइरहँदा जथाभावी विष हालेर मार्ने अवैज्ञानिक कार्यले विरोध निम्त्याउँछ । मानवीय CNVR र रेबिज उन्मूलन कार्यक्रम कसरी सञ्चालन गर्ने ?',
      introduction:
        'कुकुर मार्नु अनैतिक मात्र होइन, खाली भएको ठाउँमा खोप नलगाइएका नयाँ कुकुर भित्रिने हुँदा वैज्ञानिक बन्ध्याकरण र खोप नै एकमात्र दिगो उपाय हो ।',
      sections: [
        [
          '१. अवैज्ञानिक नियन्त्रणको असफलता',
          '**भ्याकुम असर र खुला फोहोर**: सहरमा खुला फोहोरको थुप्रो रहुन्जेल कुकुरको संख्या घट्दैन र विष प्रयोगले संक्रमण झन् अनियन्त्रित बनाउँछ ।',
        ],
        [
          '२. वैज्ञानिक CNVR र सफाइ समन्वय',
          'सबै नगरपालिकामा कम्तीमा **७०% सामुदायिक कुकुरलाई समात्ने–बन्ध्याकरण–खोप–फिर्ता (CNVR)** अभियान निरन्तर चलाउनुपर्छ ।',
          'खुला फोहोर डिब्बा बन्द गर्ने, घरपालुवा कुकुर दर्ता अनिवार्य गर्ने र स्वास्थ्य चौकीमा **रेबिजविरुद्धको निःशुल्क खोप (PEP)** सधैँ उपलब्ध राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        '७०% बन्ध्याकरण–खोप र फोहोर व्यवस्थापनको संयोजनले मानवीय संवेदना कायम राख्दै रेबिज मृत्यु शून्यमा झार्छ ।',
    },
    rubric: [
      ['Explains ecological vacuum effect of inhumane culling + open garbage feed', 'मार्दा आउने भ्याकुम असर र खुला फोहोरको सम्बन्ध स्पष्ट पारेको'],
      ['Proposes 70% sustained CNVR sterilization, covered bins, and free PEP', '७०% CNVR बन्ध्याकरण, ढाकिएको फोहोर र निःशुल्क खोप सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3369',
    subject: 'Linguistic Equity in Education',
    marks: 5,
    sourceTitle: 'Constitution Art. 31(5) & Mother-Tongue Multilingual Education (MLE)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Implementing Mother-Tongue Multilingual Education (MLE) in Grades 1–3 Without Polarization',
      question:
        'Article 31(5) guarantees mother-tongue primary schooling, yet rural Madheshi, Tharu, Tamang, and Limbu pupils struggle in Nepali/English-only classrooms while municipalities skip MLE over textbook confusion. Outline a practical MLE bridge model.',
      introduction:
        'Forcing six-year-olds to learn reading and arithmetic in an unfamiliar language fuels massive Grade 1–3 repetition and dropout rates.',
      sections: [
        [
          '1. Causes of Early Comprehension Failure',
          '**Submersion vs Bridge**: Parents want English/Nepali job fluency yet teachers lacking local mother tongues leave indigenous and Maithili/Bhojpuri children silent in early grades.',
        ],
        [
          '2. Mother-Tongue-Based Bridge MLE',
          'Adopt **Bridging Multilingual Education (MLE)**: teach foundational literacy and numeracy in the child’s **Local Mother Tongue (Grades 1–3)** while systematically bridging into fluent **Nepali and English** from Grade 3 onward.',
          'Recruit bilingual local teachers and co-produce digital illustrated bilingual readers via municipal Language Commissions.',
        ],
      ],
      conclusion:
        'Mother-tongue foundation bridging smoothly into Nepali and English eliminates early comprehension dropouts while honoring parental career aspirations.',
    },
    ne: {
      title: 'कक्षा १–३ मा मातृभाषामा आधारित बहुभाषिक शिक्षा (MLE): सिकाइ र भाषा सेतु मोडल',
      question:
        'संविधानको धारा ३१(५) ले मातृभाषा शिक्षाको हक दिए पनि अङ्ग्रेजी र नेपाली मात्रमा पढाउँदा मधेशी, थारू, तामाङ र लिम्बू बालबालिका प्रारम्भिक कक्षामै कमजोर हुने गरेका छन् । व्यावहारिक बहुभाषिक शिक्षा मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'बालबालिकाले नबुझ्ने भाषामा सीधै साक्षरता र गणित थोपर्दा आधारभूत सिकाइ कमजोर भई विद्यालय छोड्ने दर उच्च भएको छ ।',
      sections: [
        [
          '१. प्रारम्भिक सिकाइ असफलता',
          '**अपरिचित भाषाको दबाब**: अभिभावक अङ्ग्रेजी र नेपालीमा दक्षता चाहन्छन्, तर स्थानीय भाषा नजान्ने शिक्षक र पाठ्यपुस्तकले साना नानीलाई कक्षामा मौन बनाइदिन्छ ।',
        ],
        [
          '२. मातृभाषा–सेतु (Bridge MLE) रणनीति',
          'कक्षा १–३ मा **स्थानीय मातृभाषाबाटै पढाइ र गणितको जग बसाली** कक्षा ३ पछि क्रमशः नेपाली र अङ्ग्रेजीमा सहज रूपान्तरण हुने ‘सेतु मोडल’ लागू गर्नुपर्छ ।',
          'स्थानीय द्विभाषी शिक्षक भर्ना र भाषा आयोगको सहकार्यमा डिजिटल चित्र–कथायुक्त द्विभाषी सामग्री तयार पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मातृभाषाको बलियो जगबाट नेपाली र अङ्ग्रेजीमा सेतु जोड्ने बहुभाषिक शिक्षाले सिकाइ गुणस्तर र भाषिक सम्मान दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Links Grade 1-3 language submersion to early comprehension dropouts', 'नबुझ्ने भाषामा पढाउँदा प्रारम्भिक सिकाइ र विद्यालय छोड्ने समस्या देखाएको'],
      ['Proposes Grades 1-3 Mother-Tongue Bridge MLE transitioning into Nepali/English', 'कक्षा १–३ मातृभाषा र त्यसपछि नेपाली/अङ्ग्रेजी सेतु मोडल सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3370',
    subject: 'Education Governance & Debt',
    marks: 5,
    sourceTitle: 'Educational Consultancy Guidelines & Student Exploitation',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulating Unlicensed Study-Abroad Consultancies & Student Bank-Loan Debt Traps',
      question:
        'Aggressive billboards by thousands of study-abroad consultancies push rural youths into taking predatory land-mortgaged loans for unaccredited foreign diploma mills. Suggest consumer protection and financial regulation.',
      introduction:
        'Rural families sell irrigated farmland or borrow at 24% interest chasing guaranteed "PR dreams" sold by unregulated education agents.',
      sections: [
        [
          '1. Fraud & Mis-Selling Risks',
          '**Zero-Accountability Commissions**: Agents pocket 15%–25% commission from shady foreign private colleges while disavowing liability when visas fail or colleges shut down.',
        ],
        [
          '2. Licensing & Debt-Disclosure Safeguards',
          'Enforce **Ministry of Education Escrow Bonds, Verified College Blacklists & Public Commission Disclosure** banning deceptive PR/work-guarantee ads.',
          'Require commercial banks issuing foreign education loans to verify **Accredited University Status & Clear Repayment Stress-Tests** directly with parents.',
        ],
      ],
      conclusion:
        'Public college blacklists, escrow bonds, and transparent loan warnings shield rural families from predatory education-broker debt traps.',
    },
    ne: {
      title: 'अवैध शैक्षिक परामर्श केन्द्र (Consultancies) र विद्यार्थी वैदेशिक ऋण पासो नियमन',
      question:
        'सहरभरि फैलिएका अनियन्त्रित कन्सल्टेन्सीहरूले नक्कली पीआर सपना देखाई ग्रामीण युवालाई खेतबारी धितो राखेर चर्को ऋणमा कमसल विदेशी कलेज पठाइरहेका छन् । नियमन र उपभोक्ता संरक्षणका उपाय लेख्नुहोस् ।',
      introduction:
        'विदेशी कमसल कलेजबाट मोटो कमिसन लिने एजेन्टको भ्रामक प्रचारले हजारौँ नेपाली परिवारलाई गम्भीर ऋण र मानसिक सङ्कटमा पारेको छ ।',
      sections: [
        [
          '१. ठगी र कमिसनको जालो',
          '**जवाफदेहिताविहीन विज्ञापन**: भिसा अस्वीकृत हुँदा वा कलेज बन्द हुँदा कन्सल्टेन्सीले सेवा शुल्क फिर्ता नगरी जिम्मेवारीबाट पन्छिने प्रवृत्ति छ ।',
        ],
        [
          '२. कडा इजाजत र ऋण सुरक्षा उपाय',
          'शिक्षा मन्त्रालयमा **अनिवार्य धरौटी (Escrow Bond), अवैध कलेजको कालोसूची र भ्रामक पीआर विज्ञापनमा प्रतिबन्ध** लागू गर्नुपर्छ ।',
          'शैक्षिक कर्जा दिने बैंकले कलेजको आधिकारिक मान्यता र अभिभावकसँग किस्ता क्षमता जाँच (Stress-Test) अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कन्सल्टेन्सी धरौटी, कलेज कालोसूची र पारदर्शी बैंक कर्जा परीक्षणले विद्यार्थी र अभिभावकलाई ठगीको पासोबाट जोगाउँछ ।',
    },
    rubric: [
      ['Diagnoses commission-driven diploma-mill mis-selling and land-mortgage traps', 'कमिसन लोभमा कमसल कलेज पठाएर जग्गा धितो ऋण फसाउने समस्या देखाएको'],
      ['Proposes MoE escrow bonds, college blacklists, and bank accreditation checks', 'मन्त्रालय धरौटी, कालोसूची र बैंक ऋण प्रमाणीकरण सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3371',
    subject: 'Social Justice & Labor',
    marks: 5,
    sourceTitle: 'Freed Haliya, Kamaiya, Kamlari & Haruwa-Charuwa Rehabilitation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Completing Rehabilitation of Freed *Haliya*, *Kamaiya*, *Kamlari* & *Haruwa-Charuwa* Families',
      question:
        'Though legally emancipated, thousands of *Haruwa-Charuwa* and *Haliya* families across Madhesh and Sudurpashchim remain landless, undocumented, or trapped back in informal bonded debt. What completes true emancipation?',
      introduction:
        'Paper emancipation declarations mean hollow freedom if freed laborers possess zero homestead land, zero citizenship, and zero off-farm income.',
      sections: [
        [
          '1. Unfinished Rehabilitation Gaps',
          '**Re-Bondage Through Poverty**: Unissued ID cards block access to Dalit child grants and cheap bank credit, pushing freed families right back to landlord consumption loans.',
        ],
        [
          '2. Integrated Rehabilitation Package',
          'Complete **Verification & Homestead Housing Land Allocation** via coordinated provincial land commissions alongside universal ward citizenship drives.',
          'Bundle **Technical Skill Scholarships (Carpentry, Solar, Plumbing) & Cooperative Micro-Enterprise Grants** specifically for second-generation *Kamlari* and *Haruwa* youth.',
        ],
      ],
      conclusion:
        'Combining secure homestead titles, citizenship delivery, and youth technical trades finally breaks multi-generational bonded debt.',
    },
    ne: {
      title: 'मुक्त हलिया, कमैया, कमलरी र हरुवा–चरुवा परिवारको पूर्ण पुनर्स्थापना र ऋणमुक्ति',
      question:
        'कानुनी रूपमा मुक्त घोषित भए पनि मधेश र सुदूरपश्चिमका हजारौँ हरुवा–चरुवा र हलिया परिवार अझै घरबासविहीन, नागरिकताविहीन र पुनः साहुको ऋणमा फसेका छन् । वास्तविक मुक्तिका लागि के पूरा गर्नुपर्छ ?',
      introduction:
        'सुरक्षित बास, नागरिकता र वैकल्पिक रोजगारीबिना गरिएको कागजी मुक्ति घोषणाले पुस्तौँदेखिको बधुवा श्रम चक्र तोड्न सकेको छैन ।',
      sections: [
        [
          '१. अधुरो पुनर्स्थापनाका खाडल',
          '**पुनः ऋणको पासो**: परिचयपत्र र नागरिकता नहुँदा सरकारी भत्ता तथा सस्तो कर्जा नपाएर बाध्य भई पुरानै मालिकबाट चर्को ब्याजमा ऋण लिनुपरेको छ ।',
        ],
        [
          '२. एकीकृत पुनर्स्थापना प्याकेज',
          'स्थानीय र प्रदेश तहबाट **वास्तविक लगत संकलन, सुरक्षित घडेरी/आवास र घरदैलो नागरिकता अभियान** तत्काल टुङ्ग्याउनुपर्छ ।',
          'मुक्त परिवारका दोस्रो पुस्ताका युवालाई **निःशुल्क प्राविधिक सीप (प्लम्बिङ, सिकर्मी, सोलार) र सहकारी उद्यम पुँजी** उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'सुरक्षित बास, नागरिकता र आधुनिक प्राविधिक रोजगारीको एकीकृत प्याकेजले मात्र बधुवा श्रमको अवशेष सदाका लागि अन्त्य गर्छ ।',
    },
    rubric: [
      ['Links missing ID cards and homestead plots to informal debt re-bondage', 'परिचयपत्र र बासको अभावले पुनः साहु ऋणमा फर्कने समस्या देखाएको'],
      ['Proposes ward citizenship drives, homestead allocation, and youth skill trades', 'घरदैलो नागरिकता, आवास र युवा प्राविधिक सीप प्याकेज सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3372',
    subject: 'Urban Livability',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 — Acoustic Noise Limits',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Urban Noise Pollution: Pressure Horns, Generator Hum & Late-Night Acoustic Zoning',
      question:
        'Chronic high-decibel exposure near Kathmandu’s Ring Road, hospitals, and dense mixed residential–commercial zones harms cardiovascular health and child focus. Design enforceable acoustic zoning.',
      introduction:
        'Noise pollution remains Nepal’s most neglected urban hazard despite statutory decibel standards under the Environment Protection Rules.',
      sections: [
        [
          '1. Everyday Decibel Violators',
          '**Mixed Zoning Chaos**: Modified motorcycle exhausts, bus pressure horns, diesel generators, wedding bands, and open-air clubs blast past 85 dBA right beside hospitals and homes.',
        ],
        [
          '2. Acoustic Governance Toolkit',
          'Enforce strict **Zero-Tolerance Pressure Horn & Modified Muffler Confiscation**, acoustic enclosures on commercial diesel generators, and **Quiet Buffer Zones (≤50 dBA)** around hospitals and schools.',
          'Deploy roadside **Decibel-Triggered Display Cameras** paired with municipal night-club sound-insulation inspections.',
        ],
      ],
      conclusion:
        'Sound-proofed generators, muffler checks, and enforced hospital quiet zones restore sleep and cognitive calm in dense cities.',
    },
    ne: {
      title: 'सहरी ध्वनि प्रदूषण नियन्त्रण: प्रेसर हर्न, जेनेरेटर र रात्रि ध्वनि क्षेत्रीकरण',
      question:
        'रिङरोड, अस्पताल र घना आवासीय क्षेत्रछेउ अत्यधिक ध्वनि प्रदूषणले मुटुरोग र बालबालिकाको एकाग्रतामा असर पारिरहेको छ । कार्यान्वयनयोग्य ध्वनि क्षेत्रीकरण योजना बनाउनुहोस् ।',
      introduction:
        'वातावरण संरक्षण नियमावलीमा डेसिबल सीमा तोकिए पनि अनुगमन नहुँदा ध्वनि प्रदूषण सहरको सबैभन्दा उपेक्षित स्वास्थ्य जोखिम बनेको छ ।',
      sections: [
        [
          '१. मुख्य ध्वनि प्रदूषक',
          '**मिश्रित सहरी अराजकता**: परिमार्जित मोटरसाइकल साइलेन्सर, बसको प्रेसर हर्न, खुला डिजेल जेनेरेटर र रात्रि क्लबले अस्पतालछेउमै ८५ डेसिबल नाघ्ने हल्ला फैलाउँछन् ।',
        ],
        [
          '२. ध्वनि नियमन उपाय',
          'प्रेसर हर्न र चर्को साइलेन्सर जफत गर्ने, व्यावसायिक जेनेरेटरमा **ध्वनि अवरोधक कभर (Acoustic Canopy)** र अस्पताल–विद्यालयवरिपरि ५० डेसिबलमुनिको ‘शान्त क्षेत्र’ कडाइ गर्नुपर्छ ।',
          'मुख्य चोकमा डेसिबल मापन डिस्प्ले र रात्रि मनोरञ्जन स्थलमा साउन्डप्रुफिङ अडिट अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'शान्त क्षेत्र कडाइ, साइलेन्सर नियन्त्रण र साउन्डप्रुफ मापदण्डले नेपाली सहरको निद्रा र मानसिक स्वास्थ्य सुधार्छ ।',
    },
    rubric: [
      ['Identifies modified mufflers, open gensets, and mixed residential noise harm', 'चर्को साइलेन्सर, खुला जेनेरेटर र मिश्रित क्षेत्रको स्वास्थ्य असर देखाएको'],
      ['Proposes acoustic genset hoods, decibel displays, and hospital quiet buffers', 'साउन्डप्रुफ कभर, डेसिबल मिटर र अस्पताल शान्त क्षेत्र सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3373',
    subject: 'Youth & Border Health',
    marks: 5,
    sourceTitle: 'National Drug Control Strategy & Harm Reduction',
    sourcePath: SO_PDF,
    en: {
      title: 'Adolescent Substance Abuse Along Border Transit Towns: Shifting From Jails to Rehab Clinics',
      question:
        'Pharmaceutical opioid, brown sugar, and solvent abuse among youths has escalated sharply across Biratnagar, Dharan, Bhairahawa, Nepalgunj, and Pokhara. Why should policy pair border policing with clinical harm reduction?',
      introduction:
        'Locking addicted teenagers inside crowded police custody alongside hardened criminals worsens recidivism and spreads HIV/Hepatitis-C.',
      sections: [
        [
          '1. Twin Supply & Treatment Failures',
          '**Open-Border Flows vs Predatory Rehabs**: Cheap pharma cocktails slip across pedestrian border crossings while unregulated private rehabs lock youths in abusive isolation.',
        ],
        [
          '2. Clinical Harm-Reduction Framework',
          'Decriminalize personal user-treatment via **Certified Public Opioid Substitution Therapy (OST) & Needle-Exchange Clinics** coupled with trauma counseling and family support.',
          'Audit private rehab centers strictly under medical-ethics licensing while focusing border narcotics intelligence ruthlessly on wholesale cross-border syndicates.',
        ],
      ],
      conclusion:
        'Replacing abusive lockups with regulated clinical OST rehab and syndicate-focused border policing saves addicted youths and slows blood-borne disease.',
    },
    ne: {
      title: 'सीमा सहरमा युवा लागुऔषध दुर्व्यसन: थुनुवा कक्षबाट चिकित्सकीय पुनर्स्थापना क्लिनिकतर्फ',
      question:
        'विराटनगर, धरान, भैरहवा, नेपालगञ्ज र पोखरामा युवामाझ फार्मास्युटिकल लागुऔषध र इन्जेक्सन दुर्व्यसन बढ्दो छ । केवल जेल हाल्नुको सट्टा सीमा निगरानीसँगै क्लिनिकल हानि न्यूनीकरण (Harm Reduction) किन आवश्यक छ ?',
      introduction:
        'दुर्व्यसनमा फसेका किशोरलाई थुनामा कोचेर होइन, चिकित्सकीय उपचार र पारिवारिक पुनर्मिलनबाट मात्र मुख्यधारामा फर्काउन सकिन्छ ।',
      sections: [
        [
          '१. आपूर्ति र उपचारका कमजोरी',
          '**खुला सीमा र अनियन्त्रित सुधार गृह**: पैदल नाकाबाट औषधीय लागुऔषध सहजै भित्रिने र निजी सुधार गृहले यातना दिएर पैसा असुल्ने समस्या छ ।',
        ],
        [
          '२. हानि न्यूनीकरण र पुनर्स्थापना नीति',
          'प्रयोगकर्तालाई अपराधी होइन बिरामी मानी सरकारी **ओपिओइड प्रतिस्थापन उपचार (OST), सफा सुई विनिमय र मनोसामाजिक क्लिनिक** विस्तार गर्नुपर्छ ।',
          'निजी पुनर्स्थापना केन्द्रको कडा मेडिकल मापदण्ड अनुगमन गर्दै प्रहरी ध्यान खुद्रा प्रयोगकर्ताभन्दा ठूला सीमा गिरोह पक्रनमा केन्द्रित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणीकृत क्लिनिकल उपचार, सुधार गृह नियमन र गिरोह–लक्षित सीमा कारबाहीले युवा दुर्व्यसन र एचआईभी संक्रमण दुवै घटाउँछ ।',
    },
    rubric: [
      ['Critiques youth custody lockups and abusive unregulated private rehabs', 'जेल कोचाइ र अनियन्त्रित सुधार गृह यातनाको कमजोरी औँल्याएको'],
      ['Proposes clinical OST/needle clinics, rehab licensing, and syndicate focus', 'चिकित्सकीय OST क्लिनिक, सुधार गृह मापदण्ड र गिरोह कारबाही सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3374',
    subject: 'Digital Health Systems',
    marks: 5,
    sourceTitle: 'National e-Health Strategy & DHIS2 Interoperability',
    sourcePath: GG_PDF,
    en: {
      title: 'Electronic Health Records (EHR) Interoperability & Rural Health-Post Lab Strengthening',
      question:
        'Nepali patients carry fragile paper *Opd Parchis* from rural health posts up to Kathmandu hospitals—repeating X-rays and blood panels at every referral step. How can standardized EHRs and rural point-of-care labs transform care?',
      introduction:
        'Fragmented hospital software islands trap patient allergies, past prescriptions, and diagnostic results inside closed silos.',
      sections: [
        [
          '1. Cost of Paper Silos',
          '**Blind Referrals & Rural Trust Deficit**: Empty basic health posts force villagers to skip straight to tertiary city hospitals simply for routine CBC, lipid, or glucose checks.',
        ],
        [
          '2. Portable EHR & Mini-Lab Upgrades',
          'Mandate **HL7/FHIR-Standard Electronic Health Records** linked seamlessly to National ID and Health Insurance Board cards so physicians pull past histories cleanly anywhere in Nepal.',
          'Equip every ward *Aadharbhut Swasthya Kendra* with **Point-of-Care Hematology/Biochemistry Analyzers & Tele-Pathology** reviewed remotely by provincial specialists.',
        ],
      ],
      conclusion:
        'Interoperable national EHRs paired with equipped ward mini-labs cure urban hospital overcrowding at the rural source.',
    },
    ne: {
      title: 'विद्युतीय स्वास्थ्य अभिलेख (EHR) अन्तर–सञ्चालन र ग्रामीण स्वास्थ्य चौकी प्रयोगशाला सुदृढीकरण',
      question:
        'नेपाली बिरामीले कागजी पुर्जी बोकेर एक अस्पतालबाट अर्कोमा जाँदा प्रत्येक पटक उही रगत र एक्स–रे दोहोर्‍याउनुपर्छ । एकीकृत विद्युतीय स्वास्थ्य अभिलेख र वडा ल्याबले उपचार प्रणाली कसरी बदल्न सक्छ ?',
      introduction:
        'अस्पतालपिच्छे फरक सफ्टवेयर र कागजी पुर्जीका कारण बिरामीको पुरानो रोग र औषधि इतिहास अर्को डाक्टरसम्म पुग्न सकेको छैन ।',
      sections: [
        [
          '१. कागजी प्रणाली र ग्रामीण अविश्वास',
          '**दोहोरो खर्च र भिड**: सामान्य रगत वा मधुमेह जाँचसमेत नहुँदा गाउँका बिरामी सिधै सहरका ठूला अस्पताल धाउँछन् र त्यहाँ पुनः परीक्षण गर्न बाध्य हुन्छन् ।',
        ],
        [
          '२. पोर्टेबल EHR र मिनी–ल्याब सुधार',
          'राष्ट्रिय परिचयपत्र र स्वास्थ्य बीमा कार्डसँग जोडिएको **मानकीकृत EHR प्रणाली (HL7/FHIR)** लागू गरी देशको जुनसुकै अस्पतालमा पुरानो रिपोर्ट देखिने बनाउनुपर्छ ।',
          'हरेक आधारभूत स्वास्थ्य केन्द्रमा **पोइन्ट–अफ–केयर रगत ल्याब र टेलि–प्याथोलोजी** जडान गरी सामान्य जाँच गाउँमै टुङ्ग्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'अन्तर–सञ्चालित डिजिटल अभिलेख र वडा मिनी–ल्याबले बिरामीको दोहोरो खर्च घटाउँदै सहरका ठूला अस्पतालको भिड कम गर्छ ।',
    },
    rubric: [
      ['Links paper OPD slips and missing rural CBC labs to city hospital crowding', 'कागजी पुर्जी र ग्रामीण ल्याब अभावले सहरमा भिड र दोहोरो खर्च भएको देखाएको'],
      ['Proposes FHIR-interoperable EHR via National ID + ward point-of-care labs', 'राष्ट्रिय परिचयपत्रसम्बद्ध EHR र वडा पोइन्ट–अफ–केयर ल्याब सुझाएको'],
    ],
  }),
  p3Q({
    id: 'PSC-WR-3375',
    subject: 'Social Protection Finance',
    marks: 10,
    sourceTitle: 'National Social Protection Framework & Fiscal Sustainability',
    sourcePath: FIN_PDF,
    en: {
      title: 'Reforming Nepal’s Social Security Allowances (*Samajik Suraksha Bhatta*): Fiscal Realism & Targeting',
      question:
        'Competitive electoral pledges have inflated Nepal’s non-contributory cash allowances (*Bhatta*) to over 15% of the national budget while leaving ultra-poor families and informal workers under-insured. Propose a fiscally sustainable social protection reform.',
      introduction:
        'Universal age-cutoff allowances handed indiscriminately to wealthy retired elites alongside destitute seniors strain public capital budgets.',
      sections: [
        [
          '1. Structural Flaws in Current *Bhatta* Politics',
          '**Populist Age-Lowering & Overlap**: Dropping eligibility age to 68 in 2022 ballooned mandatory recurrent bills while missing poor working families hit by sudden disability, medical shocks, or crop failure.',
          '**Ghost Beneficiaries**: Weak integration with civil death registries leaked funds prior to e-payment audits.',
        ],
        [
          '2. Targeted, Tiered & Contributory Architecture',
          'Build an integrated **Dynamic National Social Registry** merging tax, land, pension, and bank data to enforce **Affluence Exclusion (*Tax-Payer Opt-Out*)**—redirecting savings to raise payouts for truly destitute seniors and severe-disability cards.',
          'Auto-enroll informal construction, farm, and domestic workers into **State-Co-Matched Contributory Micro-Pensions** under the Social Security Fund.',
          'Consolidate fragmented 70+ small social programs under one shock-responsive **Digital G2P Direct Benefit Platform**.',
        ],
      ],
      conclusion:
        'Excluding affluent pension-holders, indexing genuine destitute relief, and scaling co-matched informal pensions preserve compassion without bankrupting infrastructure.',
    },
    ne: {
      title: 'सामाजिक सुरक्षा भत्ता (Social Security Allowance) सुधार: वित्तीय दिगोपन र लक्षित न्याय',
      question:
        'चुनावी प्रतिस्पर्धाले गैर–योगदानमूलक नगद भत्ता कुल बजेटको १५% नाघ्दा एकातिर विकास बजेट खुम्चिएको छ भने अर्कोतिर अति विपन्न र अनौपचारिक श्रमिक अझै असुरक्षित छन् । दिगो सुधारको खाका प्रस्तुत गर्नुहोस् ।',
      introduction:
        'दोहोरो पेन्सन र सम्पत्ति भएका धनाढ्य तथा बेसहारा विपन्न सबैलाई एकैनासे भत्ता बाँड्ने नीतिले सामाजिक न्याय र वित्तीय सन्तुलन दुवैमा दबाब पारेको छ ।',
      sections: [
        [
          '१. विद्यमान भत्ता नीतिका विकृति',
          '**लोकप्रियतावादी होड र दोहोरोपन**: भत्ता पाउने उमेर ७० बाट ६८ झार्दा अनिवार्य चालु खर्च अकासियो, तर आकस्मिक रोग वा विपद्मा परेका विपन्न श्रमिक समेटिएनन् ।',
          '**मृत्यु दर्ता ढिलाइ चुहावट**: पञ्जीकरण प्रणालीसँग पूर्ण एकीकरण नहुँदा दोहोरो तथा मृतकका नाममा भुक्तानी जोखिम कायम रह्यो ।',
        ],
        [
          '२. लक्षित र योगदान–आधारित सुधार ढाँचा',
          'कर, जग्गा र पेन्सन डेटा जोड्ने **एकीकृत राष्ट्रिय सामाजिक पञ्जीकरण (Social Registry)** बनाई उच्च आय र दोहोरो पेन्सनवालालाई बाहिर राखी अति विपन्न र पूर्ण अशक्तको भत्ता बढाउनुपर्छ ।',
          'अनौपचारिक श्रमिकका लागि **सरकारी सह–योगदान (Co-Matching) युक्त लघु–पेन्सन** विस्तार गर्नुपर्छ ।',
          'छरिएका दर्जनौँ साना कार्यक्रमलाई एउटै डिजिटल G2P विपद्–सजग प्लेटफर्ममा गाभ्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सम्पन्नलाई हटाई विपन्न केन्द्रित भत्ता र अनौपचारिक सह–योगदान पेन्सन प्रणाली लागू गर्दा करुणा र विकास बजेटबीच सन्तुलन कायम हुन्छ ।',
    },
    rubric: [
      ['Critiques >15% budget absorption and populist age drops ignoring informal shocks', '१५%+ बजेट भार र लोकप्रियतावादी उमेर कटौतीको आलोचना गरेको'],
      ['Proposes Dynamic Social Registry affluence opt-out + co-matched micro-pensions', 'एकीकृत सामाजिक पञ्जीकरण, सम्पन्न बहिर्गमन र सह–योगदान पेन्सन सुझाएको'],
    ],
  }),
];
