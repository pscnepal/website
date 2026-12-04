import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';

export const PAPER_2_BATCH_B_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2030',
    subject: 'Parliamentary Sovereignty & Procedures',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Part 8–9, Arts. 83–108)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Privileges (Art. 103) vs Judicial Accountability & Democratic Limits',
      question:
        'Examine the scope of Parliamentary Privileges under Article 103 of the Constitution—freedom of debate and internal proceedings—and analyze where judicial review intervenes when privileges collide with citizens’ fundamental rights or constitutional provisions.',
      introduction:
        'Article 103 shields legislators from executive intimidation during fearless parliamentary debate, yet parliamentary supremacy in Nepal remains subordinate to the written Constitution.',
      sections: [
        [
          '1. Scope of Constitutional Privileges (Art. 103)',
          'Speech & proceedings immunity: Members enjoy full freedom of speech inside Houses/committees; no court may question remarks made in Parliament or valid internal procedural conduct.',
          'Arrest immunity & breach of privilege: Bars civil arrest of MPs during sessions (except criminal charges with Speaker/Chair notification) and empowers Houses to punish contempt.',
        ],
        [
          '2. Constitutional Boundaries & Judicial Check',
          'Written constitutional supremacy: Unlike the UK Parliament, Nepal’s Parliament cannot cite privilege to shield unconstitutional floor-crossings, criminal offenses, or blatant violations of Part 3 fundamental rights outside internal legislative speech.',
        ],
      ],
      conclusion:
        'Balancing robust speech immunity inside Parliament with constitutional accountability prevents privilege from becoming personal impunity.',
    },
    ne: {
      title: 'संसदीय विशेषाधिकार (धारा १०३) र संवैधानिक तथा न्यायिक सीमाहरू',
      question:
        'संविधानको धारा १०३ ले प्रदान गरेको संसदीय विशेषाधिकारको दायरा व्याख्या गर्दै विशेषाधिकार र नागरिकका मौलिक हक वा संवैधानिक प्रावधान बाझिँदा न्यायिक पुनरावलोकन कहाँ लागू हुन्छ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'धारा १०३ ले जनप्रतिनिधिलाई संसद्‌भित्र निर्भीक बहस गर्ने सुरक्षा प्रदान गर्दछ तर नेपालमा संसद्‌ संविधानभन्दा माथि नरहेको हुँदा विशेषाधिकार निरपेक्ष हुँदैन ।',
      sections: [
        [
          '१. धारा १०३ का संसदीय विशेषाधिकार',
          'वाक् स्वतन्त्रता र आन्तरिक कामकारबाही: सदन र समितिमा व्यक्त विचारउपर कुनै अदालतमा कारबाही नहुने, अधिवेशन अवधिमा देवानी पक्राउ नलाग्ने र विशेषाधिकार हननमा सदनले सजाय गर्न सक्ने अधिकार ।',
        ],
        [
          '२. लिखित संविधान र न्यायिक सीमा',
          'बेलायती संसदीय सर्वोच्चताविपरीत नेपालमा संविधान सर्वोच्च छ; आन्तरिक बहसबाहिरका फौजदारी कसुर, असंवैधानिक प्रक्रिया वा मौलिक हक हननमा विशेषाधिकारको आड लिन मिल्दैन ।',
        ],
      ],
      conclusion:
        'सदनभित्रको वाक् सुरक्षा र संविधानवादको सीमाबीचको सन्तुलनले संसदीय मर्यादा जोगाउँछ ।',
    },
    rubric: [
      ['Detailed Art. 103 speech immunity, session civil-arrest protection, and contempt powers.', 'धारा १०३ को वाक् स्वतन्त्रता, पक्राउ सुरक्षा र विशेषाधिकार हनन सजाय समेटिएको ।'],
      ['Contrasted UK parliamentary supremacy with Nepal’s constitutional supremacy and judicial boundaries.', 'नेपालको संवैधानिक सर्वोच्चता र फौजदारी/मौलिक हक सीमा स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2031',
    subject: 'Anti-Defection & Coalition Ethics',
    marks: 5,
    sourceTitle: 'Political Parties Act 2073 & Constitution Art. 89(e)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Anti-Defection Law (Political Parties Act 2073), Floor-Crossing & Seat Vacancy',
      question:
        'Evaluate how Nepal’s Anti-Defection framework under Article 89(e) and the Political Parties Act 2073 disciplines whip defiance and party splits, and discuss tensions between party discipline and an MP’s conscience.',
      introduction:
        'Frequent floor-crossing toppled governments in the 1990s; anti-defection rules aim to stabilize mandates while risking overly rigid party-boss control.',
      sections: [
        [
          '1. Grounds & Consequences of Defection',
          'Party expulsion & seat loss: Under Art. 89(e) and Political Parties Act 2073, an MP loses their seat upon voluntary resignation, joining another party, or defying an issued whip on key confidence/money/policy votes—subject to statutory party-split thresholds (40% CC + Parliamentary Party).',
        ],
        [
          '2. Democratic Tension & Balanced Reform',
          'Over-broad whips stifle constructive committee dissent and empower narrow party elites; restricting mandatory whip-loss strictly to confidence/no-confidence and budget bills encourages healthier legislative debate.',
        ],
      ],
      conclusion:
        'Confining whip sanctions to survival/money votes preserves coalition stability without silencing legitimate parliamentary deliberation.',
    },
    ne: {
      title: 'दल त्यागसम्बन्धी कानुन (धारा ८९(ङ)), ह्विप उल्लङ्घन र संसदीय अनुशासन',
      question:
        'धारा ८९(ङ) र राजनीतिक दलसम्बन्धी ऐन २०७३ ले दल त्याग र ह्विप उल्लङ्घन नियन्त्रण गर्न खेलेको भूमिका मूल्याङ्कन गर्दै दलको अनुशासन र सांसदको विवेकबीचको सन्तुलन विश्लेषण गर्नुहोस् ।',
      introduction:
        'सरकार अस्थिर पार्ने दल–बदल रोक्न दल त्याग कानुन ल्याइए पनि अति–कठोर ह्विपले सांसदको स्वतन्त्र विचार खुम्च्याउने बहस कायमै छ ।',
      sections: [
        [
          '१. दल त्याग र पद रिक्तताको व्यवस्था',
          'स्वेच्छाले दल त्याग गरेमा, अर्को दल खोले/प्रवेश गरेमा वा विश्वासको मत/बजेट आदि महत्त्वपूर्ण ह्विप उल्लङ्घन गरी दलले निष्कासन गरेमा धारा ८९(ङ) अनुसार सांसद पद रिक्त हुन्छ ।',
        ],
        [
          '२. अनुशासन र विवेकबीच सन्तुलन',
          'साधारण विधेयकमा समेत ह्विप लगाएर छलफल दबाउनुभन्दा विश्वास/अविश्वास प्रस्ताव र अर्थ विधेयकमा मात्र बाध्यकारी ह्विप सीमित गर्नु स्वस्थ संसदीय अभ्यास हो ।',
        ],
      ],
      conclusion:
        'सत्ता स्थिरता र सांसदको स्वतन्त्र बहसबीच सन्तुलन राख्न ह्विपको दायरा प्रमुख राजनीतिक मतमा सीमित गर्नुपर्दछ ।',
    },
    rubric: [
      ['Cited Art. 89(e) and Political Parties Act 2073 expulsion/whip-defiance seat loss rules.', 'धारा ८९(ङ) र राजनीतिक दलसम्बन्धी ऐन २०७३ को पद रिक्त हुने व्यवस्था उल्लेख गरिएको ।'],
      ['Balanced anti-defection stability vs confining whips to confidence/budget bills.', 'स्थिरता र सांसद विवेकबीच ह्विप सीमित गर्ने सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2032',
    subject: 'Legislative Deadlocks & Joint Sittings',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 93, 111 & 113)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Resolving Inter-House Legislative Deadlocks (Art. 111) & Presidential Return (Art. 113)',
      question:
        'Explain the constitutional mechanism for resolving disagreements between the House of Representatives and National Assembly on non-Money bills under Article 111, alongside the President’s conditional return power under Article 113(3).',
      introduction:
        'Bicameral constitutions require clear deadlock-breaking valves so upper-house revisions improve statutes without causing permanent legislative paralysis.',
      sections: [
        [
          '1. Inter-House Deadlock Resolution (Art. 111)',
          'Amendments & Joint Sitting: If the National Assembly amends or rejects an HoR-passed non-Money bill (or holds it >2 months), HoR can reject NA amendments via majority of total HoR members or resolve differences in a Joint Sitting of both Houses convened under Art. 111(5)-(7).',
        ],
        [
          '2. Presidential Assent & One-Time Return (Art. 113)',
          'Non-Money bills may be returned once by the President within 15 days with a reasoned message for reconsideration; if both Houses pass the bill again (with or without changes), the President must authenticate it within 15 days.',
        ],
      ],
      conclusion:
        'Measured bicameral cooling-off and one-time presidential reconsideration safeguard legislative quality while preserving democratic finality.',
    },
    ne: {
      title: 'दुई सदनबीचको विधेयक विवाद समाधान (धारा १११) र राष्ट्रपतिको फिर्ता अधिकार (धारा ११३)',
      question:
        'गैर–अर्थ विधेयकमा प्रतिनिधि सभा र राष्ट्रिय सभाबीच मतभेद हुँदा धारा १११ बमोजिम समाधान हुने संवैधानिक विधि र धारा ११३(३) अन्तर्गत राष्ट्रपतिले एक पटक विधेयक फिर्ता पठाउन सक्ने व्यवस्था स्पष्ट पार्नुहोस् ।',
      introduction:
        'द्विसदनात्मक संसद्‌मा विधेयकलाई परिपक्व बनाउँदै अनावश्यक गतिरोध रोक्न संविधानले स्पष्ट विवाद–समाधान र पुनर्विचार संयन्त्र राखेको छ ।',
      sections: [
        [
          '१. धारा १११ को गतिरोध समाधान प्रक्रिया',
          'राष्ट्रिय सभाले २ महिनाभित्र फिर्ता नपठाए वा संशोधन अस्वीकार भएमा प्रतिनिधि सभाको कुल सदस्य सङ्ख्याको बहुमत वा दुवै सदनको संयुक्त बैठकबाट निर्णय गरी विधेयक पारित गरिन्छ ।',
        ],
        [
          '२. धारा ११३(३) को एक–पटक फिर्ता अधिकार',
          'अर्थ विधेयकबाहेक अन्य विधेयक राष्ट्रपतिले सन्देशसहित १५ दिनभित्र एक पटक फिर्ता पठाउन सक्छन् तर दुवै सदनले पुनः पारित गरेमा १५ दिनभित्र प्रमाणीकरण गर्नैपर्दछ ।',
        ],
      ],
      conclusion:
        'दुई सदनको संयुक्त संयन्त्र र राष्ट्रपतिको एक–पटकको पुनर्विचार व्यवस्थाले कानुन निर्माणमा परिपक्वता र लोकतान्त्रिक निकास सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Covered Art. 111 2-month timeout, HoR total-majority override, and Joint Sitting.', 'धारा १११ को २ महिने अवधि, कुल बहुमत र संयुक्त बैठक उल्लेख गरिएको ।'],
      ['Explained Art. 113(3) 15-day reasoned return and mandatory second-pass assent.', 'धारा ११३(३) को एकपटक फिर्ता र दोस्रो पटक बाध्यकारी प्रमाणीकरण स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2033',
    subject: 'Provincial Governance & Executive',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Part 13–14, Arts. 162–196)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Role of the Provincial Head (Province Chief) & Coalition Deadlocks',
      question:
        'Compare the constitutional status of Nepal’s Provincial Head (Art. 163–168) with the federal President, and analyze controversies surrounding provincial government formation and dissolution recommendations.',
      introduction:
        'Appointed by the federal President on Cabinet recommendation, the Provincial Head acts as constitutional guardian of the province rather than a central political agent.',
      sections: [
        [
          '1. Constitutional Status & Discretion Under Article 168',
          'Nominal provincial head: Exercises provincial executive duties exclusively on the Provincial Council of Ministers’ advice (Art. 166), except when appointing a Chief Minister under Art. 168(1)-(5) or testing floor majorities.',
        ],
        [
          '2. Lessons From Controversial Provincial Transitions',
          'Frequent federal coalition shifts triggered disputed Art. 168(2)/(3)/(5) appointments, premature assembly dissolutions, and repeated Supreme Court invalidations—proving Provincial Heads must verify floor support transparently inside the Provincial Assembly rather than inside party backrooms.',
        ],
      ],
      conclusion:
        'Strict floor-test neutrality by Provincial Heads shields provincial democracy from partisan federal manipulation.',
    },
    ne: {
      title: 'प्रदेश प्रमुखको संवैधानिक भूमिका र प्रादेशिक सत्ता गठन विवाद (धारा १६८)',
      question:
        'संविधानको धारा १६३–१६८ अन्तर्गत प्रदेश प्रमुखको संवैधानिक हैसियत सङ्घीय राष्ट्रपतिसँग तुलना गर्दै प्रदेश सरकार गठन र विघटन विवादमा प्रदेश प्रमुखले अपनाउनुपर्ने तटस्थ मापदण्ड विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्घीय मन्त्रिपरिषद्को सिफारिसमा नियुक्त हुने प्रदेश प्रमुखले केन्द्रको दलीय प्रतिनिधिको रूपमा नभई प्रदेश संविधानको निष्पक्ष संरक्षकका रूपमा कार्य गर्नुपर्दछ ।',
      sections: [
        [
          '१. धारा १६६ र १६८ का संवैधानिक अधिकार',
          'प्रदेश मन्त्रिपरिषद्को सल्लाहमा कार्य गर्ने संवैधानिक प्रमुख भए पनि धारा १६८(१–५) बमोजिम मुख्यमन्त्री नियुक्त गर्दा र विश्वासको मत परीक्षणमा संवैधानिक विवेक प्रयोग गर्दछन् ।',
        ],
        [
          '२. प्रादेशिक विवाद र फ्लोर–टेस्ट तटस्थता',
          'केन्द्रमा गठबन्धन फेरिँदा प्रदेश प्रमुखहरू विवादमा तानिएका नजिर छन्; बहुमतको परीक्षण बन्द कोठामा होइन प्रदेश सभाको फ्लोरमै गरिनुपर्ने सर्वोच्च अदालतको मार्गदर्शक सिद्धान्त छ ।',
        ],
      ],
      conclusion:
        'प्रदेश सभा फ्लोर–टेस्टको सम्मान र दलीय तटस्थताले प्रदेश प्रमुख पदको संवैधानिक गरिमा कायम गर्दछ ।',
    },
    rubric: [
      ['Compared ceremonial advice boundary (Art. 166) and CM appointment discretion (Art. 168).', 'धारा १६६ सल्लाह सीमा र धारा १६८ मुख्यमन्त्री नियुक्ति भूमिका तुलना गरिएको ।'],
      ['Highlighted judicial emphasis on Provincial Assembly floor-testing over partisan dismissals.', 'प्रदेश सभा फ्लोर–टेस्ट तटस्थता र न्यायिक नजिर उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2034',
    subject: 'Fiscal Federalism & Taxation',
    marks: 10,
    sourceTitle: 'Inter-Governmental Fiscal Arrangement Act 2074 & Constitution Arts. 59–60, 250–251',
    sourcePath: FED_PDF,
    en: {
      title: 'Vertical & Horizontal Fiscal Imbalances in Nepal: Grants, Revenue Sharing & Royalties',
      question:
        'Diagnose Nepal’s vertical and horizontal fiscal imbalances across federal, provincial, and local tiers, and evaluate how the four constitutional grants and divisible revenue/royalty sharing under the Fiscal Arrangement Act 2074 address equity.',
      introduction:
        'While Nepal devolved 35%+ of service mandates to provinces and local levels, 85%+ of elastic tax bases (Customs, VAT, Income Tax) remain centralized federally.',
      sections: [
        [
          '1. Vertical & Horizontal Imbalances Explained',
          'Vertical imbalance: Subnational expenditure responsibilities exceed local tax handles (property, vehicle, agri, entertainment), requiring large transfers.',
          'Horizontal imbalance: Stark revenue disparities between Kathmandu/Birgunj metros and remote Karnali/Sudurpaschim hill municipalities require equalizing redistribution.',
        ],
        [
          '2. Four Grants & Divisible Funds Under Act 2074',
          'Revenue & Royalty sharing: VAT & domestic Excise pool divides 70% Federation : 15% Provinces : 15% Local; Natural resource royalties (hydro, mines, forests, mountaineering) divide 50% Federation : 25% Province : 25% Local.',
          'Four Transfer Grants (Art. 60): Fiscal Equalization Grants (formula-driven by NNRFC weighting population, area, HDI, cost-need—unconditional), Conditional Grants (often oversized/earmarked), Matching (*Samapurak*), and Special Grants—needing reduction of excessive fragmented conditional grants.',
        ],
      ],
      conclusion:
        'Expanding formula-based Fiscal Equalization Grants while trimming earmarked federal conditional schemes strengthens genuine subnational fiscal autonomy.',
    },
    ne: {
      title: 'वित्तीय सङ्घीयतामा ठाडो र तेर्सो असन्तुलन: अनुदान र राजस्व बाँडफाँट प्रणाली',
      question:
        'सङ्घ, प्रदेश र स्थानीय तहबीच विद्यमान ठाडो (Vertical) र तेर्सो (Horizontal) वित्तीय असन्तुलन निदान गर्दै अन्तर–सरकारी वित्त व्यवस्थापन ऐन २०७४ का चार अनुदान र राजस्व/रोयल्टी बाँडफाँट सूत्रको प्रभावकारिता मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'प्रमुख खर्च दायित्व प्रदेश र स्थानीय तहमा सरे पनि भन्सार, भ्याट र आयकरजस्ता ठूला कर सङ्घमै केन्द्रित हुँदा सन्तुलित वित्तीय हस्तान्तरण अपरिहार्य भएको छ ।',
      sections: [
        [
          '१. ठाडो र तेर्सो वित्तीय असन्तुलन',
          'ठाडो असन्तुलन: तल्लो तहको खर्च आवश्यकता र आन्तरिक कर अधिकारबीचको खाडल; तेर्सो असन्तुलन: काठमाडौँजस्ता धनी महानगर र दुर्गम कर्णालीका पालिकाबीचको स्रोत क्षमता अन्तर ।',
        ],
        [
          '२. ऐन २०७४ को बाँडफाँट र चार अनुदान',
          'राजस्व र रोयल्टी बाँडफाँट: आन्तरिक भ्याट र अन्तःशुल्क ७०:१५:१५ र प्राकृतिक स्रोत रोयल्टी ५०:२५:२५ मा बाँडिन्छ ।',
          'चार अनुदान (धारा ६०): वित्तीय समानीकरण (NNRFC सूत्रमा आधारित निःसर्त), सशर्त, समपूरक र विशेष अनुदान—जसमा टुक्रिएका सशर्त अनुदान घटाई समानीकरण बढाउनु आवश्यक छ ।',
        ],
      ],
      conclusion:
        'सशर्त टुक्रे योजना घटाउँदै वित्त आयोगको सूत्रमा आधारित समानीकरण अनुदान बढाउनाले वित्तीय सङ्घीयता सबल हुन्छ ।',
    },
    rubric: [
      ['Defined vertical (tier mismatch) and horizontal (region disparity) fiscal imbalances.', 'ठाडो र तेर्सो वित्तीय असन्तुलन सही परिभाषित गरिएको ।'],
      ['Stated exact 70:15:15 VAT/Excise, 50:25:25 royalty splits, and all 4 Art. 60 grants.', '७०:१५:१५, ५०:२५:२५ बाँडफाँट र चारै अनुदान सही राखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2035',
    subject: 'Judiciary & Justice Reform',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Part 11, Arts. 126–156)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Judicial Hierarchy, Integrated Judiciary & Specialized Tribunals in Nepal',
      question:
        'Unlike dual US federal-state courts, Nepal opted for an "integrated unified judiciary" within a federal system (Part 11). Analyze the three-tier court structure plus specialized tribunals/judicial committees and evaluate case-backlog and integrity challenges.',
      introduction:
        'Combining federalist governance with a single integrated court hierarchy avoids jurisdictional confusion while keeping constitutional unity intact.',
      sections: [
        [
          '1. Unified Three-Tier Court & Tribunal Architecture',
          'Supreme Court (Art. 128), 7 High Courts with benches (Art. 139), and 77 District Courts (Art. 148) form an integrated appellate ladder—supplemented by Special Court (corruption/AML), Labor Court, Revenue Tribunal, Administrative Court, and 753 municipal Judicial Committees (Art. 217).',
        ],
        [
          '2. Judicial Integrity & Access-to-Justice Reforms',
          'Chronic delays, judge-appointment politicization, and bench-shopping eroded trust; implementing automated lottery/cause-list assignment (Gola Pratha), transparent Judicial Council vetting, continuous Differentiated Case Management (DCM), and e-courts restores timely integrity.',
        ],
      ],
      conclusion:
        'Automated bench assignment, transparent merit appointments, and digitized case tracking protect judicial independence and speed.',
    },
    ne: {
      title: 'नेपालको एकीकृत सङ्घीय न्यायपालिका, विशिष्टीकृत न्यायाधिकरण र न्यायिक सुधार',
      question:
        'सङ्घीय शासन प्रणाली भए पनि नेपालले अपनाएको "एकीकृत न्यायपालिका" (भाग ११) को तीन–तहको संरचना र विशिष्टीकृत अदालत/न्यायिक समितिको व्याख्या गर्दै मुद्दा ढिलासुस्ती र न्यायिक शुद्धताका चुनौती तथा सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'दोहोरो अदालती झन्झटबाट जोगिई संवैधानिक एकता जोगाउन नेपालले सङ्घीयताभित्र एकल एकीकृत न्यायपालिका अङ्गीकार गरेको हो ।',
      sections: [
        [
          '१. एकीकृत अदालत र विशिष्टीकृत निकाय',
          'सर्वोच्च अदालत, ७ उच्च अदालत, ७७ जिल्ला अदालतसँगै विशेष अदालत, श्रम अदालत, राजस्व न्यायाधिकरण, प्रशासकीय अदालत र ७५३ स्थानीय न्यायिक समिति (धारा २१७) क्रियाशील छन् ।',
        ],
        [
          '२. न्यायिक शुद्धता र छिटो न्याय सुधार',
          'मुद्दा चाप र नियुक्ति विवाद सुधार्न स्वचालित गोलाप्रथा/पेसी व्यवस्थापन, न्याय परिषद्को पारदर्शी योग्यता मापदण्ड, फरक मुद्दा व्यवस्थापन (DCM) र ई–अदालत विस्तार आवश्यक छ ।',
        ],
      ],
      conclusion:
        'स्वचालित पेसी प्रणाली, निष्पक्ष न्यायाधीश नियुक्ति र डिजिटल मुद्दा व्यवस्थापनले न्यायपालिकामाथि जनविश्वास सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Mapped integrated SC/High/District tiers plus specialized tribunals and local Judicial Committees.', 'एकीकृत तीन तह, विशिष्टीकृत अदालत र स्थानीय न्यायिक समिति समेटिएको ।'],
      ['Addressed Gola-Pratha automated assignment, Judicial Council meritocracy, and DCM/e-court speed.', 'गोलाप्रथा, न्याय परिषद् पारदर्शिता र DCM सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2036',
    subject: 'Anti-Corruption Institutions',
    marks: 5,
    sourceTitle: 'CIAA Act 2048 & UNCAC Alignment',
    sourcePath: '/materials/corruption-prevention-act-2059.pdf',
    en: {
      title: 'Strengthening Special Court Adjudication & Asset-Recovery Under UNCAC',
      question:
        'Explain how Nepal’s Special Court adjudicates CIAA/DMLI corruption and money-laundering cases, and analyze legal/operational reforms needed to align domestic illicit-enrichment confiscation with the UN Convention against Corruption (UNCAC).',
      introduction:
        'Filing corruption charges achieves little unless Special Court trials conclude swiftly and stolen public wealth is traced and confiscated cleanly.',
      sections: [
        [
          '1. Mandate of the Special Court (Special Court Act 2059)',
          'Comprising High Court judges, the Special Court hears CIAA corruption prosecutions (bribery, illicit enrichment/disproportionate assets, revenue leakage, fake credentials) and money-laundering cases under statutory fast-track timelines.',
        ],
        [
          '2. UNCAC Alignment: Asset Recovery & Non-Conviction Forfeiture',
          'Amend Prevention of Corruption Act 2059 to penalize private-sector bribery, clarify beneficial-ownership tracing via FIU/banks, shorten multi-year appeal stays, and establish an Asset Management Agency to confiscate ill-gotten assets parked domestically or abroad via UNCAC MLA.',
        ],
      ],
      conclusion:
        'Fast-track Special Court benches paired with UNCAC beneficial-ownership tracing and asset confiscation make corruption genuinely unprofitable.',
    },
    ne: {
      title: 'विशेष अदालतको न्याय निरूपण र UNCAC अनुरूप अवैध सम्पत्ति जफत सुधार',
      question:
        'अख्तियार र सम्पत्ति शुद्धीकरण विभागका मुद्दा हेर्ने विशेष अदालतको भूमिका स्पष्ट पार्दै भ्रष्टाचारविरुद्धको संयुक्त राष्ट्रसंघीय महासन्धि (UNCAC) अनुरूप अवैध सम्पत्ति जफत र निजी क्षेत्रको भ्रष्टाचार समेट्ने कानुनी सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'भ्रष्टाचार नियन्त्रणका लागि मुद्दा दायर मात्र पर्याप्त नभई विशेष अदालतबाट छिटो फैसला र भ्रष्टाचारजन्य सम्पत्ति राज्यकोषमा जफत हुनु निर्णायक हुन्छ ।',
      sections: [
        [
          '१. विशेष अदालत ऐन २०५९ बमोजिम कार्यक्षेत्र',
          'उच्च अदालतका न्यायाधीश सम्मिलित विशेष अदालतले घुस, गैरकानुनी सम्पत्ति आर्जन, राजस्व चुहावट र सम्पत्ति शुद्धीकरण मुद्दा छिटो कार्यविधिबाट निरूपण गर्दछ ।',
        ],
        [
          '२. UNCAC अनुरूप सम्पत्ति जफत सुधार',
          'निजी क्षेत्रको भ्रष्टाचार समेट्ने, वास्तविक लाभग्राही स्वामित्व (Beneficial Ownership) पत्ता लगाउने, अस्वाभाविक पुनरावेदन ढिलाइ घटाउने र जफत सम्पत्ति व्यवस्थापन निकाय गठन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध विशेष अदालत न्याय र UNCAC स्तरको सम्पत्ति जफत प्रणालीले भ्रष्टाचारलाई निरुत्साहित बनाउँछ ।',
    },
    rubric: [
      ['Described Special Court Act 2059 bench composition and CIAA/AML fast-track jurisdiction.', 'विशेष अदालतको संरचना र भ्रष्टाचार/AML क्षेत्राधिकार स्पष्ट पारिएको ।'],
      ['Linked UNCAC asset recovery, beneficial-ownership tracing, and private-sector bribery reforms.', 'UNCAC सम्पत्ति जफत, वास्तविक स्वामित्व र निजी क्षेत्रको भ्रष्टाचार सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2037',
    subject: 'Constitutional Inclusion Commissions',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 252–264)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Inclusion Commissions: Avoiding Overlap & Ensuring Ten-Year Review (Art. 265)',
      question:
        'Explain the rationale behind establishing seven constitutional inclusion commissions (Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu, Muslim) and analyze what objective indicators should guide Parliament’s mandatory 10-year review under Article 265.',
      introduction:
        'To monitor inclusion faithfully beyond general bureaucracy, Articles 252–264 institutionalized seven specialized commissions—subject to a mandatory 10-year constitutional review.',
      sections: [
        [
          '1. Constitutional Rationale & Mandate Overlap',
          'Targeted oversight: Each commission monitors socio-economic policy impact, recommends affirmative measures, and investigates rights violations for marginalized communities—yet vague overlapping boundaries and scarce budgets limit them largely to seminar reports.',
        ],
        [
          '2. Objective Criteria for the Article 265 Ten-Year Review',
          'Evaluate commissions empirically on: disaggregated HDI/poverty closure (NLSS-IV), proportional representation progress (Art. 42), administrative efficiency (merging redundant overhead while upgrading investigative teeth), and measurable legislative uptake.',
        ],
      ],
      conclusion:
        'An evidence-based Article 265 review can consolidate administrative silos while sharpening commissions’ empirical oversight.',
    },
    ne: {
      title: 'संवैधानिक समावेशी आयोगहरू र धारा २६५ को दस–वर्षे पुनरावलोकन मापदण्ड',
      question:
        'संविधानका धारा २५२–२६४ मा सात संवैधानिक समावेशी आयोग गठन गर्नुको औचित्य व्याख्या गर्दै धारा २६५ बमोजिम संसद्‌ले गर्ने दस–वर्षे पुनरावलोकनमा कस्ता वस्तुनिष्ठ सूचकहरू अपनाउनुपर्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'सीमान्तकृत समुदायको नीतिगत निगरानीका लागि गठित सात आयोगहरूको औचित्य र प्रभावकारिता मापन गर्न संविधानले धारा २६५ मा १० वर्षे समीक्षा अनिवार्य गरेको छ ।',
      sections: [
        [
          '१. स्थापना औचित्य र कार्यक्षेत्र दोहोरोपन',
          'महिला, दलित, समावेशी, आदिवासी, मधेसी, थारू र मुस्लिम समुदायको हक र नीति अनुगमन गर्न स्थापित भए पनि सीमित बजेट र उस्तै कार्यक्षेत्रले कतिपय आयोग प्रतिवेदनमा सीमित छन् ।',
        ],
        [
          '२. धारा २६५ पुनरावलोकनका वस्तुनिष्ठ सूचक',
          'लक्षित समुदायको गरिबी/मानव विकास सूचकाङ्क सुधार, राज्य अङ्गमा प्रतिनिधित्व वृद्धि, सिफारिस कार्यान्वयन दर र प्रशासनिक दोहोरोपन घटाएर प्रभावकारी एकीकरणको सम्भाव्यता जाँच्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्यमा आधारित धारा २६५ को पुनरावलोकनले दोहोरो प्रशासनिक खर्च घटाई समावेशी आयोगहरूलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Listed all 7 inclusion commissions and identified budget/overlap constraints.', 'सातै समावेशी आयोग र बजेट/दोहोरोपन चुनौती समेटिएको ।'],
      ['Proposed empirical Art. 265 metrics (disaggregated HDI, representation, uptake, consolidation).', 'धारा २६५ समीक्षाका लागि मानव विकास, प्रतिनिधित्व र एकीकरण सूचक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2038',
    subject: 'Civil Service & Subnational Personnel',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049 & Federal Civil Service Framework',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Designing Nepal’s Pending Federal Civil Service Act: Inter-Tier Mobility & Career Paths',
      question:
        'Nearly a decade after the 2015 Constitution, the absence of a modern Federal Civil Service Act has stalled provincial/local career clarity and bred demoralization. Outline five essential pillars an updated Federal Civil Service Act must harmonize across all three tiers.',
      introduction:
        'Because administrative federalism cannot run smoothly on a 1993 unitary statute (Civil Service Act 2049), passing a balanced Federal Civil Service Act is Nepal’s top governance priority.',
      sections: [
        [
          '1. Structural Defects of Prolonged Legislative Delay',
          'Career dead-ends & acute local shortages: Adjusted municipal/provincial staff lack clear promotion ladders into federal leadership, leading to frequent court stays, acting chief shortages in rural municipalities, and fractured service-group loyalty.',
        ],
        [
          '2. Five Essential Pillars for the Federal Civil Service Act',
          '1) Predictable Inter-Tier Career Ladder: Open competitive promotion tracks enabling high-performing municipal/provincial officers to compete upward without losing seniority.',
          '2) Unified Ethical & Merit Standards: Standardized PSC/PPSC exam integrity, 2-year minimum posting tenure, and objective KPI-based appraisals replacing sycophancy; 3) Clear CAO/Provincial Secretary bridge accountability; 4) Retirement age calibration (58→60) balancing pension sustainability and youth entry; 5) Strict apolitical union discipline.',
        ],
      ],
      conclusion:
        'A cohesive Federal Civil Service Act balancing local administrative autonomy with unified merit career mobility unlocks Nepal’s federal delivery.',
    },
    ne: {
      title: 'सङ्घीय निजामती सेवा ऐनका अपरिहार्य आधारस्तम्भ: तीन तहको वृत्ति विकास र समन्वय',
      question:
        'संविधान जारी भएको लामो समयसम्म सङ्घीय निजामती सेवा ऐन नआउँदा प्रदेश र स्थानीय कर्मचारीको मनोबल र प्रशासनिक सङ्घीयता प्रभावित भएको छ । नयाँ सङ्घीय निजामती सेवा ऐनले समेट्नुपर्ने पाँच प्रमुख सुधारका आधारस्तम्भ प्रस्तुत गर्नुहोस् ।',
      introduction:
        'एकात्मककालीन निजामती सेवा ऐन २०४९ बाट तीन–तहको सङ्घीय प्रशासन चलाउन असम्भव भएकाले एकीकृत मापदण्ड र वृत्ति मार्ग खोल्ने सङ्घीय ऐन अपरिहार्य छ ।',
      sections: [
        [
          '१. ऐन ढिलाइका संरचनागत असर',
          'स्थानीय र प्रदेश तहमा समायोजित कर्मचारीको वृत्ति विकास अवरुद्ध हुनु, दुर्गम पालिकामा प्रमुख प्रशासकीय अधिकृत र प्राविधिक अभाव हुनु तथा निमित्तको भरमा कार्यालय चल्नु ।',
        ],
        [
          '२. नयाँ ऐनका पाँच अनिवार्य आधारस्तम्भ',
          '१) तीन तहबीच खुला र आन्तरिक प्रतिस्पर्धात्मक वृत्ति मार्ग; २) कम्तीमा २ वर्षे स्थिर सरुवा र वस्तुनिष्ठ कार्यसम्पादन मूल्याङ्कन; ३) प्रदेश/स्थानीय प्रमुख सचिव र CAO को स्पष्ट जबाफदेहिता; ४) अवकाश उमेर र पेन्सन दिगोपनको सन्तुलन; ५) दलीय राजनीतिरहित व्यावसायिक आचारसंहिता ।',
        ],
      ],
      conclusion:
        'योग्यता, स्थिर कार्यकाल र तीन–तह समन्वय सुनिश्चित गर्ने सङ्घीय निजामती ऐनले प्रशासनिक सङ्घीयतालाई पूर्णता दिन्छ ।',
    },
    rubric: [
      ['Diagnosed adjustment career bottlenecks, CAO/technical vacancies, and unitary-law mismatch.', 'समायोजन वृत्ति अवरोध र स्थानीय रिक्तता समस्या पहिचान गरिएको ।'],
      ['Articulated 5 concrete pillars: inter-tier mobility, 2-yr tenure, CAO clarity, pension/age balance, union discipline.', 'पाँचै सुधार स्तम्भ स्पष्ट र व्यावहारिक रूपमा प्रस्तुत गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2039',
    subject: 'Civil Service Recruitment & Examinations',
    marks: 5,
    sourceTitle: 'Public Service Commission Act 2079 & Constitution Arts. 242–243',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Modernizing PSC Selection Beyond Rote Memorization: Competency & Psychometric Testing',
      question:
        'While Nepal’s Public Service Commission (PSC) enjoys unmatched public trust for fairness, critics note its exams reward rote memorization over problem-solving, ethics, and digital fluency. How can PSC modernize testing without risking objectivity?',
      introduction:
        'Recruiting civil servants for an AI-enabled, federal Nepal requires testing analytical judgment and ethical character alongside constitutional knowledge.',
      sections: [
        [
          '1. Limits of Traditional Memorization-Heavy Exams',
          'Excessive emphasis on memorizing obscure dates and verbatim section numbers filters for cramming coaching centers while neglecting leadership, spreadsheet/data literacy, Nepali/English drafting precision, and crisis judgment.',
        ],
        [
          '2. Objective Competency-Based Modernization',
          'Keep double-blind coding and unbiased answer checking intact, while shifting Stage II toward realistic Administrative Case Scenarios, Situational Judgment Tests (SJTs) for integrity, practical computer/e-office assessments, and structured competency-based interviews.',
        ],
      ],
      conclusion:
        'Preserving double-blind impartiality while testing applied problem-solving and integrity elevates the next generation of public leaders.',
    },
    ne: {
      title: 'लोक सेवा आयोगको परीक्षा सुधार: घोकाइबाट सक्षमता–आधारित (Competency-Based) छनोट',
      question:
        'निष्पक्षतामा अतुलनीय विश्वास कमाएको लोक सेवा आयोगको परीक्षा प्रणाली बढी घोकाइ–केन्द्रित भएको आलोचना सुनिन्छ । निष्पक्षता नगुमाई समस्या समाधान, नैतिकता र डिजिटल दक्षता जाँच्ने आधुनिक सुधारका उपाय सुझाउनुहोस् ।',
      introduction:
        'डिजिटल र सङ्घीय नेपालको प्रशासन हाँक्न तथ्य घोक्नेभन्दा विश्लेषण, नैतिक निर्णय क्षमता र प्राविधिक दक्षता भएका जनशक्ति छनोट गर्नुपर्दछ ।',
      sections: [
        [
          '१. परम्परागत घोकाइ–आधारित परीक्षाको सीमा',
          'अति–तथ्य र दफा घोकाइमा जोड दिँदा ट्युसन–केन्द्रित तयारी हावी भई व्यवहारिक निर्णय क्षमता, डेटा विश्लेषण र मसौदा लेखन कौशल पछाडि पर्दछ ।',
        ],
        [
          '२. वस्तुनिष्ठ सक्षमता–आधारित (Competency) सुधार',
          'दोहोरो–गोप्य कोडिङ र निष्पक्षता कायमै राख्दै व्यावहारिक केस स्टडी, सिच्युएसनल जजमेन्ट टेस्ट (SJT), डिजिटल/ई–अफिस प्रयोगात्मक परीक्षा र संरचित सक्षमता अन्तर्वार्ता थप्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष कोडिङ कायम राखी व्यावहारिक विश्लेषण र नैतिक निर्णय परीक्षण जोड्दा निजामती सेवाको गुणस्तर उल्लेखनीय रूपमा बढ्दछ ।',
    },
    rubric: [
      ['Credited PSC double-blind trust while critiquing rote date/section memorization.', 'लोक सेवाको निष्पक्षता प्रशंसा गर्दै घोकाइ–प्रवृत्तिको सीमा विश्लेषण गरिएको ।'],
      ['Proposed blind-marked case studies, SJTs, practical digital tests, and structured interviews.', 'केस स्टडी, SJT, प्रयोगात्मक डिजिटल जाँच र संरचित अन्तर्वार्ता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2040',
    subject: 'Administrative Organization & Span of Control',
    marks: 5,
    sourceTitle: 'Organizational Theory & Good Governance Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Line vs Staff Agencies & Unity of Command in Federal Ministries',
      question:
        'Distinguish Line Agencies from Staff Agencies in public administration using Nepalese examples, and examine how dual reporting lines in federal-provincial ministries challenge "Unity of Command."',
      introduction:
        'Clear organizational structure prevents jurisdictional ambiguity, buck-passing, and overlapping oversight inside complex public bureaucracies.',
      sections: [
        [
          '1. Line vs Staff Agencies in Nepal',
          'Line Agencies execute primary public missions directly (e.g., District Administration Offices, Inland Revenue Offices, Road Divisions, Municipal Health Posts); Staff Agencies advise, plan, audit, and support leadership without issuing direct citizen commands (e.g., National Planning Commission, OAG, Ministry Legal/Planning Divisions).',
        ],
        [
          '2. Unity of Command Challenges in Federal Ministries',
          'Henri Fayol’s "one subordinate, one superior" principle frays when federally deputed CAOs or technical staff face conflicting directives from local Mayors, Provincial Ministries, and Federal Line Departments—requiring clear statutory administrative vs technical reporting lines.',
        ],
      ],
      conclusion:
        'Demarcating Staff advisory authority from Line command and clarifying administrative vs technical chains restores accountability.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा लाइन (Line) र स्टाफ (Staff) निकाय तथा आदेशको एकता (Unity of Command)',
      question:
        'नेपालका उदाहरणसहित लाइन र स्टाफ निकायबीचको भिन्नता स्पष्ट पार्दै सङ्घ–प्रदेश–स्थानीय तहका कार्यालयमा दोहोरो आदेशले "आदेशको एकता" सिद्धान्तमा ल्याएको चुनौती विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्गठनात्मक स्पष्टता अभावमा निकायहरूबीच अधिकार क्षेत्रको टकराव र काम पन्छाउने प्रवृत्ति बढ्दछ ।',
      sections: [
        [
          '१. नेपालमा लाइन र स्टाफ निकाय',
          'लाइन निकाय: प्रत्यक्ष सेवा/कार्यान्वयन गर्ने (जिप्रका, आन्तरिक राजस्व, सडक डिभिजन, स्वास्थ्य चौकी); स्टाफ निकाय: योजना, कानुनी सल्लाह र परीक्षण गर्ने (योजना आयोग, मन्त्रालयका योजना/कानुन महाशाखा) ।',
        ],
        [
          '२. सङ्घीय संरचनामा आदेशको एकताको चुनौती',
          'स्थानीय प्रमुख र सङ्घीय/प्रादेशिक मन्त्रालयबाट फरक निर्देशन आउँदा खटिएका कर्मचारी दोहोरो चेपुवामा पर्छन्; प्रशासनिक र प्राविधिक प्रतिवेदन मार्ग स्पष्ट छुट्ट्याउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'लाइन–स्टाफ भूमिका विभाजन र स्पष्ट प्रशासनिक/प्राविधिक चेन–अफ–कमान्डले सङ्गठनात्मक जबाफदेहिता सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Accurately contrasted Line (execution) vs Staff (advisory/planning) with Nepali offices.', 'नेपाली उदाहरणसहित लाइन र स्टाफ निकाय छुट्याइएको ।'],
      ['Applied Fayol’s Unity of Command to dual federal/local reporting tensions.', 'दोहोरो प्रतिवेदनका कारण आदेशको एकतामा आएको चुनौती विश्लेषण गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2041',
    subject: 'Decentralization vs Federalism',
    marks: 5,
    sourceTitle: 'Nepal Parichaya: Federal Structure & Local Governance',
    sourcePath: FED_PDF,
    en: {
      title: 'Deconcentration, Delegation & Devolution vs Constitutional Federalism',
      question:
        'Differentiate the three classic forms of administrative decentralization—Deconcentration, Delegation, and Devolution—and explain how Nepal’s 2015 constitutional federalism goes beyond statutory devolution.',
      introduction:
        'Before 2015, Nepal practiced statutory decentralization under the Local Self-Governance Act 2055—which Parliament could revoke anytime; constitutional federalism transformed local authority.',
      sections: [
        [
          '1. Three Forms of Decentralization',
          'Deconcentration shifts central workloads to regional branch offices (e.g., CDOs/Land Revenue offices) under central hierarchy; Delegation assigns tasks to semi-autonomous boards/corporations (NEA/CAAN); Devolution transfers discretionary powers and budgets to elected local bodies.',
        ],
        [
          '2. Beyond Devolution: Constitutional Federalism (2072 BS)',
          'Unlike revocable statutory devolution, the 2072 Constitution vests original non-revocable sovereign legislative, executive, fiscal, and judicial powers directly in Provinces (Schedule 6) and Local Governments (Schedule 8).',
        ],
      ],
      conclusion:
        'Because subnational powers flow directly from the Constitution rather than central delegation, respecting tier autonomy is a constitutional duty.',
    },
    ne: {
      title: 'विकेन्द्रीकरण (Deconcentration, Delegation, Devolution) र संवैधानिक सङ्घीयता',
      question:
        'प्रशासनिक विकेन्द्रीकरणका तीन रूपहरू—निक्षेपण (Deconcentration), प्रत्यायोजन (Delegation) र अधिकार हस्तान्तरण (Devolution)—बीच भिन्नता देखाउँदै २०७२ को संवैधानिक सङ्घीयता कानुनी विकेन्द्रीकरणभन्दा कसरी माथि छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        '२०५५ को स्थानीय स्वायत्त शासन ऐनअन्तर्गतको विकेन्द्रीकरण सङ्घीय संसद्‌ले जुनसुकै बेला फिर्ता लिन सक्थ्यो तर २०७२ को संविधानले अधिकारलाई संवैधानिक ग्यारेन्टी दियो ।',
      sections: [
        [
          '१. विकेन्द्रीकरणका तीन रूप',
          'निक्षेपण: केन्द्रका शाखा (जिप्रका/मालपोत) मार्फत कार्य; प्रत्यायोजन: स्वायत्त संस्थान/प्राधिकरण (विद्युत् प्राधिकरण) लाई जिम्मेवारी; Devolution: निर्वाचित स्थानीय निकायमा अधिकार र बजेट हस्तान्तरण ।',
        ],
        [
          '२. कानुनी विकेन्द्रीकरणभन्दा माथि संवैधानिक सङ्घीयता',
          '२०७२ को संविधानले अनुसूची ६ र ८ मार्फत प्रदेश र स्थानीय तहलाई केन्द्रले खोस्न नसक्ने मौलिक विधायिकी, कार्यकारिणी, वित्तीय र न्यायिक शक्ति प्रदान गरेको छ ।',
        ],
      ],
      conclusion:
        'संविधानबाटै स्रोत प्राप्त भएकाले प्रदेश र स्थानीय तहको स्वायत्तता सम्मान गर्नु संवैधानिक बाध्यता हो ।',
    },
    rubric: [
      ['Defined Deconcentration, Delegation, and Devolution cleanly with examples.', 'Deconcentration, Delegation र Devolution उदाहरणसहित स्पष्ट पारिएको ।'],
      ['Highlighted non-revocable constitutional source (Schedules 6/8) vs revocable statutory devolution.', 'कानुनी विकेन्द्रीकरणभन्दा संवैधानिक अधिकारको भिन्नता देखाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2042',
    subject: 'E-Governance & Digital Transformation',
    marks: 10,
    sourceTitle: 'Digital Nepal Framework & Good Governance Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'G2C, G2B, G2G & G2E E-Governance Architecture: Moving From Digitization to Interoperability',
      question:
        'Analyze the four interaction domains of e-Governance (G2C, G2B, G2G, G2E) in Nepal and diagnose why fragmented siloed portals force citizens to upload identical documents repeatedly—proposing a unified Interoperability Framework.',
      introduction:
        'Putting PDF forms on websites is merely digitization; true e-Governance connects citizen registries across ministries so data travels instead of citizens queuing.',
      sections: [
        [
          '1. Four E-Governance Domains in Nepal',
          'G2C (Nagarik App, online passport/NID/tax clearance), G2B (OCR company portal, e-GP procurement, NNSW customs), G2G (LMBIS–CGAS–TSA treasury links, VERSP-MIS vital sync), and G2E (PIS/biometric e-attendance, e-Office).',
        ],
        [
          '2. Ending Siloed Portals via Data Interoperability',
          'The "Once-Only" Principle: Currently DoNIDCR (NID), Transport (DOTM), Land (Malpot), and Passport operate isolated databases.',
          'Reform: Mandate a National Interoperability Framework (X-Road/OpenAPI consent-based exchange layer) under GIDC, standardize citizen consent tokens on Nagarik App, enforce WCAG disability accessibility, and maintain fallback Ward facilitation desks.',
        ],
      ],
      conclusion:
        'Consent-based API data exchange under the "Once-Only" principle eliminates repetitive photocopying and transforms citizen trust.',
    },
    ne: {
      title: 'ई–गभर्नेन्सका चार आयाम (G2C, G2B, G2G, G2E) र अन्तर–सञ्चालनयोग्यता (Interoperability)',
      question:
        'नेपालमा ई–गभर्नेन्सका चार क्षेत्र (G2C, G2B, G2G, G2E) को विश्लेषण गर्दै खण्डीकृत पोर्टलका कारण नागरिकले एउटै कागज बारम्बार बुझाउनुपर्ने बाध्यता कसरी अन्तर–सञ्चालनयोग्य (Interoperable) प्रणालीबाट अन्त्य गर्न सकिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'वेबसाइटमा फारम राख्नु मात्र ई–गभर्नेन्स होइन; एक निकायको डेटा अर्को निकायमा सुरक्षित रूपमा स्वतः आदानप्रदान हुनु वास्तविक डिजिटल शासन हो ।',
      sections: [
        [
          '१. ई–गभर्नेन्सका चार आयाम',
          'G2C (नागरिक एप, राहदानी/राष्ट्रिय परिचयपत्र), G2B (e-GP, कम्पनी रजिस्ट्रार, भन्सार एकद्वार), G2G (LMBIS–CGAS–TSA, घटना दर्ता) र G2E (ई–अफिस, PIS, बायोमेट्रिक हाजिरी) ।',
        ],
        [
          '२. खण्डीकरण अन्त्य र "Once-Only" सिद्धान्त',
          'राष्ट्रिय परिचयपत्र, यातायात, मालपोत र राहदानी डेटाबेस आपसमा जोड्न GIDC भित्र OpenAPI/X-Road जस्तो राष्ट्रिय डेटा एक्सचेन्ज तह निर्माण गरी नागरिक एप सहमति टोकनबाट एकपटक बुझाएको कागज सर्वत्र मान्य बनाउने ।',
        ],
      ],
      conclusion:
        'सहमतिमा आधारित अन्तर–सञ्चालनयोग्य डेटा सञ्जालले कागजी झन्झट र बिचौलिया प्रथा एकैसाथ समाप्त पार्दछ ।',
    },
    rubric: [
      ['Mapped G2C, G2B, G2G, G2E accurately with live Nepalese platforms.', 'नेपाली प्रणालीसहित G2C, G2B, G2G, G2E सही व्याख्या गरिएको ।'],
      ['Proposed Once-Only principle, X-Road/OpenAPI exchange layer, consent tokens, and ward helpdesks.', 'Once-Only सिद्धान्त, OpenAPI/X-Road एक्सचेन्ज र वडा सहायता कक्ष सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2043',
    subject: 'Administrative Leadership & Motivation',
    marks: 5,
    sourceTitle: 'Public Personnel Administration & Organizational Behavior',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Applying Herzberg’s Two-Factor Theory & Public Service Motivation (PSM) to Nepal’s Civil Service',
      question:
        'Why do flat pay hikes alone fail to eliminate lethargy and rent-seeking in public offices? Apply Herzberg’s Two-Factor Theory and Perry’s Public Service Motivation (PSM) to design a non-monetary and ethical motivation package for Nepali civil servants.',
      introduction:
        'Adequate living pay prevents corruption pressure, yet sustained administrative excellence springs from recognition, meaningful autonomy, and civic purpose.',
      sections: [
        [
          '1. Hygiene vs Motivator Factors (Herzberg)',
          'Hygiene factors (fair salary, safe workspace, transparent transfers) prevent dissatisfaction when fixed—but do not automatically ignite passion; true Motivators (challenging policy responsibility, merit recognition, training fellowships, rapid promotion) drive peak effort.',
        ],
        [
          '2. Cultivating Public Service Motivation (PSM)',
          'Recognize exemplary district/municipal innovators publicly via Integrity Awards, delegate clear problem-solving autonomy, tie foreign/domestic study fellowships strictly to merit performance rather than political connections, and visibly show how staff work improves rural citizens’ lives.',
        ],
      ],
      conclusion:
        'Pairing decent inflation-indexed pay (hygiene) with merit fellowships and public recognition (motivators) rekindles civil-service pride.',
    },
    ne: {
      title: 'हर्जबर्गको द्वि–तत्त्व सिद्धान्त र सार्वजनिक सेवा उत्प्रेरणा (PSM) को निजामती प्रयोग',
      question:
        'केवल तलब वृद्धिले मात्र सरकारी कार्यालयको सुस्तता किन हटाउन सक्दैन ? हर्जबर्गको द्वि–तत्त्व सिद्धान्त (Hygiene vs Motivators) र सार्वजनिक सेवा उत्प्रेरणा (PSM) का आधारमा नेपाली कर्मचारी उत्प्रेरणाको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'जीविकोपार्जनयोग्य तलब असन्तुष्टि घटाउने आधारभूत सर्त भए पनि उच्च कार्यसम्पादन र सेवाभावका लागि सम्मान, वृत्ति अवसर र सार्थक जिम्मेवारी आवश्यक हुन्छ ।',
      sections: [
        [
          '१. हर्जबर्गका स्वास्थ्य तत्त्व (Hygiene) र उत्प्रेरक तत्त्व (Motivators)',
          'Hygiene तत्त्व (उचित तलब, कार्यवातावरण, निष्पक्ष सरुवा) ले असन्तुष्टि हटाउँछन् तर उत्साह जगाउन Motivators (योग्यता कदर, सिर्जनात्मक जिम्मेवारी, छात्रवृत्ति, पदोन्नति) चाहिन्छ ।',
        ],
        [
          '२. सार्वजनिक सेवा उत्प्रेरणा (PSM) प्रवर्द्धन',
          'उत्कृष्ट सेवाप्रदायक र दुर्गममा काम गर्ने कर्मचारीलाई सदाचार पुरस्कार, राजनीतिक सिफारिसमुक्त योग्यता छात्रवृत्ति, निर्णय स्वायत्तता र नागरिक लाभको प्रत्यक्ष अनुभूति गराउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मर्यादित आधारभूत सुविधासँगै योग्यतामा आधारित सम्मान र छात्रवृत्तिले कर्मचारीमा सार्वजनिक सेवाप्रतिको गौरव जगाउँछ ।',
    },
    rubric: [
      ['Distinguished Hygiene (pay/transfer stability) vs Motivators (recognition/autonomy/growth).', 'Hygiene र Motivators बीचको भेद स्पष्ट पारिएको ।'],
      ['Applied PSM awards, merit scholarships, and citizen-impact visibility.', 'सदाचार पुरस्कार, योग्यता छात्रवृत्ति र सेवाभाव प्रवर्द्धन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2044',
    subject: 'Administrative Leadership & Accountability',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Civil Service Ethics',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Bureaucratic Accountability: Upward Hierarchical vs Downward Citizen Accountability',
      question:
        'Traditional Nepalese administration prioritizes "upward accountability" to ministers and bosses while neglecting "downward accountability" to citizens waiting outside counters. Contrast both forms and explain tools that rebalance power toward citizens.',
      introduction:
        'When officers fear an angry supervisor or audit note far more than an elderly villager walking five hours for a rejected form, service culture turns arrogant.',
      sections: [
        [
          '1. Upward, Horizontal & Downward Accountability',
          'Upward (to Secretary/Minister), Horizontal (to OAG, CIAA, PAC, Judiciary), and Downward (directly to service recipients, Ward communities, and media).',
        ],
        [
          '2. Institutional Tools Shifting Power Downward',
          'Enforce enforceable Service Delivery Guarantees (paying micro-compensation for unjustified delays under Good Governance Act), Citizen Report Cards scored by service users, 100% online complaint tracking (Hello Sarkar / Gunaso), and Ward-level Social Audits tied to officer appraisals.',
        ],
      ],
      conclusion:
        'Embedding citizen satisfaction scores and delay penalties into staff appraisals turns downward accountability from slogan into daily habit.',
    },
    ne: {
      title: 'माथिल्लो पदसोपान उत्तरदायित्व बनाम तल्लो नागरिक–मुखी उत्तरदायित्व',
      question:
        'नेपालको प्रशासनमा हाकिम र मन्त्रीप्रतिको "माथिल्लो उत्तरदायित्व" (Upward) हावी हुँदा सेवाग्राहीप्रतिको "प्रत्यक्ष नागरिक उत्तरदायित्व" (Downward) ओझेलमा परेको छ । दुवैबीच तुलना गर्दै नागरिकतर्फ शक्ति सन्तुलन सार्ने औजारहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कर्मचारी सेवाग्राहीभन्दा माथिल्लो अधिकारी र लेखापरीक्षणसँग मात्र डराउने संस्कारले सेवा प्रवाहलाई ढिलो र संवेदनहीन बनाउँछ ।',
      sections: [
        [
          '१. उत्तरदायित्वका तीन दिशा',
          'माथिल्लो (सचिव/मन्त्री), समकक्षी/तेर्सो (अख्तियार/महालेखा/संसद्) र तल्लो/नागरिक–मुखी (प्रत्यक्ष सेवाग्राही र समुदाय) ।',
        ],
        [
          '२. नागरिक–मुखी उत्तरदायित्व बढाउने उपाय',
          'समयमा सेवा नदिए क्षतिपूर्तिसहितको नागरिक बडापत्र (सुशासन ऐन), सेवाग्राही सर्वेक्षण (Citizen Report Card), डिजिटल गुनासो ट्र्याकिङ र सामाजिक परीक्षण अङ्कलाई कर्मचारी मूल्याङ्कनमा जोड्ने ।',
        ],
      ],
      conclusion:
        'सेवाग्राहीको सन्तुष्टि र समयबद्ध सेवा क्षतिपूर्तिलाई कर्मचारी मूल्याङ्कनसँग जोड्दा प्रशासन साँचो अर्थमा जनमुखी बन्दछ ।',
    },
    rubric: [
      ['Contrasted Upward, Horizontal, and Downward accountability clearly.', 'माथिल्लो, तेर्सो र नागरिक–मुखी उत्तरदायित्व स्पष्ट तुलना गरिएको ।'],
      ['Proposed compensated citizen charters, user Report Cards, digital tracking, and appraisal links.', 'क्षतिपूर्ति बडापत्र, सिटिजन रिपोर्ट कार्ड र मूल्याङ्कन आबद्धता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2045',
    subject: 'Security & Civil-Military Relations',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Part 28, Arts. 266–268)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Democratic Control of Security Forces & Role of the National Security Council (Art. 266)',
      question:
        'Explain how Part 28 (Articles 266–268) establishes democratic civilian supremacy over Nepal’s military and policing agencies, detailing the composition and mobilization protocol for the Nepali Army.',
      introduction:
        'Post-2006 democratization placed Nepal’s armed forces firmly under elected civilian oversight, inclusive recruitment, and human-rights accountability.',
      sections: [
        [
          '1. National Security Council & Civilian Mobilization Protocol (Art. 266–267)',
          'NSC composition: Chaired by Prime Minister with Defense, Home, Foreign, Finance Ministers, Chief Secretary, and Chief of Army Staff—advising the Cabinet on defense policy.',
          'Mobilization check: Army deployment for war, external aggression, armed revolt, or disaster requires Cabinet decision and declaration by the President—and must be ratified by the House of Representatives within 1 month (Art. 267(6)).',
        ],
        [
          '2. Policing Federalism & Inclusive Security (Art. 268)',
          'Provides for Federal Nepal Police, Armed Police Force, National Investigation Department, and Constitutional Provincial Police—requiring urgent passage of federal police adjustment laws.',
        ],
      ],
      conclusion:
        'Parliamentary ratification of troop deployment and inclusive, federalized policing cement democratic civil–military harmony.',
    },
    ne: {
      title: 'सुरक्षा अङ्गमाथि लोकतान्त्रिक नियन्त्रण र राष्ट्रिय सुरक्षा परिषद् (धारा २६६–२६८)',
      question:
        'संविधानको भाग २८ (धारा २६६–२६८) ले नेपाली सेना र प्रहरी सङ्गठनमाथि नागरिक सर्वोच्चता कसरी कायम गरेको छ ? राष्ट्रिय सुरक्षा परिषद्को संरचना र सेना परिचालनको संवैधानिक विधि स्पष्ट पार्नुहोस् ।',
      introduction:
        'लोकतान्त्रिक संविधानवादमा सेना र सुरक्षा निकाय निर्वाचित नागरिक सरकार र संसद्को प्रत्यक्ष निगरानीमा समावेशी र मानवअधिकारप्रति उत्तरदायी रहनुपर्दछ ।',
      sections: [
        [
          '१. राष्ट्रिय सुरक्षा परिषद् र सेना परिचालन विधि (धारा २६६–२६७)',
          'परिषद् संरचना: प्रधानमन्त्रीको अध्यक्षतामा रक्षा, गृह, परराष्ट्र, अर्थमन्त्री, मुख्यसचिव र प्रधानसेनापति रहने ।',
          'परिचालन र संसदीय अनुमोदन: राष्ट्रिय सुरक्षा परिषद्को सिफारिस र मन्त्रिपरिषद् निर्णयमा राष्ट्रपतिबाट सेना परिचालन घोषणा भई १ महिनाभित्र प्रतिनिधि सभाबाट अनुमोदन हुनुपर्दछ (धारा २६७(६)) ।',
        ],
        [
          '२. सङ्घीय र समावेशी प्रहरी व्यवस्था (धारा २६८)',
          'नेपाल प्रहरी, सशस्त्र प्रहरी बल, राष्ट्रिय अनुसन्धान विभाग र प्रदेश प्रहरी रहने संवैधानिक व्यवस्था भएकाले प्रहरी समायोजन ऐन तत्काल कार्यान्वयन गर्नु आवश्यक छ ।',
        ],
      ],
      conclusion:
        'संसदीय अनुमोदन, समावेशी भर्ती र समयबद्ध प्रहरी समायोजनले लोकतान्त्रिक सुरक्षा सुशासन सुदृढ गर्दछ ।',
    },
    rubric: [
      ['Listed all 7 NSC members (Art. 266) and 1-month HoR ratification for Army mobilization (Art. 267).', 'राष्ट्रिय सुरक्षा परिषद्का ७ सदस्य र सेना परिचालनको १ महिने संसदीय अनुमोदन उल्लेख गरिएको ।'],
      ['Covered Art. 268 Federal Police, APF, NID, and Provincial Police adjustment.', 'धारा २६८ का सुरक्षा निकाय र प्रदेश प्रहरी समायोजन समेटिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2046',
    subject: 'Emergency Constitutional Powers',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Part 30, Art. 273)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Emergency Powers (Art. 273): Checks Against Executive Dictatorship',
      question:
        'Analyze the grounds, parliamentary checks, time limits, and non-derogable rights during a State of Emergency under Article 273—explaining why Nepal restricted emergency powers tightly after historical abuses.',
      introduction:
        'Having witnessed royal takeovers abusing broad emergency clauses in 2017 BS and 2061 BS, the 2072 framers surrounded Article 273 with strict legislative and judicial safeguards.',
      sections: [
        [
          '1. Strict Grounds, Parliamentary Super-Majority & Timelines',
          'Trigger threshold: President may proclaim emergency (nationwide or localized) on Cabinet recommendation solely for grave crises threatening sovereignty, integrity, or security via war, external aggression, armed rebellion, extreme economic breakdown, or natural calamity.',
          'Two-thirds check: Must be tabled in both Houses within 1 month and approved by a **two-thirds majority** of total members of each House; lasts max 3 months (extendable once by 3 months via two-thirds vote).',
        ],
        [
          '2. Non-Derogable Rights & Judicial Lifeline (Art. 273(10))',
          'Un-suspendable core: Even during full emergency, Right to Life/Dignity (Art. 16), Habeas Corpus writ (Art. 133/144), Justice/Fair Trial (Art. 20 except preventive detention clauses), Freedom from Torture (Art. 22), Religion, Social Justice, and Child Rights can NEVER be suspended.',
        ],
      ],
      conclusion:
        'Two-thirds parliamentary ratification, 3-month expiry clocks, and non-suspendable Habeas Corpus ensure emergencies defend democracy rather than bury it.',
    },
    ne: {
      title: 'सङ्कटकालीन अधिकार (धारा २७३): निरङ्कुशता रोक्ने संवैधानिक बन्देजहरू',
      question:
        'विगतका ऐतिहासिक दुरुपयोगबाट पाठ सिक्दै संविधानको धारा २७३ मा सङ्कटकाल घोषणाको आधार, संसदीय दुई–तिहाइ अनुमोदन, समयसीमा र निलम्बन नहुने मौलिक हकहरूबारे राखिएका कडा सुरक्षात्मक प्रावधानहरूको विश्लेषण गर्नुहोस् ।',
      introduction:
        '२०१७ र २०६१ को अनुभवका कारण २०७२ को संविधानले सङ्कटकालीन अवस्था कार्यपालिकाले स्वेच्छाचारी शासन गर्ने हतियार नबनोस् भनी कठोर अङ्कुश राखेको छ ।',
      sections: [
        [
          '१. घोषणाको आधार, दुई–तिहाइ अनुमोदन र समयसीमा',
          'सङ्कटकालीन आधार: युद्ध, बाह्य आक्रमण, सशस्त्र विद्रोह, चरम आर्थिक विशृङ्खलता वा प्राकृतिक विपद्‌ले सार्वभौमसत्ता/अखण्डतामा गम्भीर सङ्कट परेमा मन्त्रिपरिषद् सिफारिसमा राष्ट्रपतिले घोषणा गर्न सक्छन् ।',
          'संसदीय नियन्त्रण: १ महिनाभित्र दुवै सदनको कुल सदस्य सङ्ख्याको **दुई–तिहाइ बहुमत** बाट अनुमोदन हुनुपर्ने र अधिकतम ३ महिना (दुई–तिहाइले एकपटक ३ महिना थप्न सक्ने) अवधि तोकिएको छ ।',
        ],
        [
          '२. निलम्बन नहुने हक र बन्दीप्रत्यक्षीकरण (धारा २७३(१०))',
          'सङ्कटकालमा समेत बन्दीप्रत्यक्षीकरणको रिट निवेदन दिने हक, सम्मानपूर्वक बाँच्ने हक, यातनाविरुद्धको हक, धर्म, सामाजिक न्याय र बालबालिकाको हक कदापि निलम्बन हुँदैनन् ।',
        ],
      ],
      conclusion:
        'दुई–तिहाइ संसदीय अनुमोदन, छोटो समयसीमा र बन्दीप्रत्यक्षीकरणको अटल सुविधाले सङ्कटकाललाई संविधानवादभित्रै सीमित राख्दछ ।',
    },
    rubric: [
      ['Listed all Art. 273 crisis triggers, 1-month tabling, 2/3 both-House approval, and 3+3 month cap.', 'घोषणाको आधार, १ महिने पेस, २/३ अनुमोदन र ३+३ महिने सीमा सही राखिएको ।'],
      ['Specified non-derogable rights under Art. 273(10) especially Habeas Corpus and Dignity/Torture.', 'धारा २७३(१०) बमोजिम बन्दीप्रत्यक्षीकरण र निलम्बन नहुने मौलिक हक उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2047',
    subject: 'Constitutional Amendment & Basic Structure',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Part 31, Art. 274)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Amendment Procedure (Art. 274) & Unamendable Clauses',
      question:
        'Explain the procedure for amending Nepal’s Constitution under Article 274—including provincial consent requirements for boundary/schedule changes—and identify its explicit unamendable core.',
      introduction:
        'Article 274 strikes a rigid-yet-adaptable balance: ordinary clauses require a two-thirds federal vote, whereas federal architecture requires provincial concurrence.',
      sections: [
        [
          '1. Standard & Provincial-Consent Amendment Tracks',
          'Two-thirds federal threshold: An amendment bill (published 30 days for public notice) requires a two-thirds majority of existing members in both Houses of Federal Parliament.',
          'Provincial ratification lock (Art. 274(4)-(7)): Amendments altering provincial boundaries or Schedule 6 powers require consent from a majority of Provincial Assemblies (all concerned provinces for boundary shifts) within 3 months.',
        ],
        [
          '2. Explicit Unamendable Core (Art. 274(1))',
          'No amendment may contravene Nepal’s sovereignty, territorial integrity, independence, or sovereignty vested in the people—preventing peaceful constitutional self-destruction.',
        ],
      ],
      conclusion:
        'Article 274 protects federal permanence and popular sovereignty while leaving peaceful democratic reform open.',
    },
    ne: {
      title: 'संविधान संशोधन प्रक्रिया (धारा २७४) र असंशोधनीय मूल तत्त्व',
      question:
        'संविधानको धारा २७४ बमोजिम संविधान संशोधन गर्ने कार्यविधि—विशेषगरी प्रदेशको सीमाना र अनुसूची ६ परिवर्तनमा प्रदेश सभाको सहमति र सार्वजनिक सूचना नियम—उल्लेख गर्दै असंशोधनीय विषयहरू स्पष्ट पार्नुहोस् ।',
      introduction:
        'धारा २७४ ले समयसापेक्ष परिमार्जनको ढोका खुला राख्दै सङ्घीय सन्तुलन र राष्ट्रिय सार्वभौमसत्तालाई एकपक्षीय परिवर्तनबाट जोगाएको छ ।',
      sections: [
        [
          '१. संशोधन कार्यविधि र प्रदेश सहमति नियम',
          '३० दिने सार्वजनिक सूचना र दुई–तिहाइ बहुमत: विधेयक दर्तापछि ३० दिनभित्र सर्वसाधारणको जानकारीका लागि प्रकाशन गरी दुवै सदनको तत्काल कायम सदस्य सङ्ख्याको दुई–तिहाइ बहुमतले पारित गर्नुपर्दछ ।',
          'प्रदेश सभाको स्वीकृति (धारा २७४(४–७)): प्रदेशको सीमाना वा अनुसूची ६ का अधिकार हेरफेर गर्दा सम्बन्धित वा बहुमत प्रदेश सभाको सहमति ३ महिनाभित्र आवश्यक पर्दछ ।',
        ],
        [
          '२. असंशोधनीय विषय (धारा २७४(१))',
          'नेपालको सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ताको प्रतिकूल हुने गरी संविधान संशोधन गर्न पाइँदैन ।',
        ],
      ],
      conclusion:
        'असंशोधनीय राष्ट्रिय आधार र प्रदेश सहमति रक्षक व्यवस्थाले संविधानको स्थायित्व र सङ्घीय विश्वास जोगाउँछ ।',
    },
    rubric: [
      ['Cited Art. 274(1) four unamendable pillars and 30-day public notice + 2/3 both-House vote.', 'चार असंशोधनीय विषय, ३० दिने सूचना र दुई–तिहाइ प्रक्रिया उल्लेख गरिएको ।'],
      ['Explained Provincial Assembly majority consent within 3 months for boundary/Schedule 6 bills.', 'सीमाना र अनुसूची ६ संशोधनमा प्रदेश सभाको सहमति प्रक्रिया स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2048',
    subject: 'Comparative Federalism',
    marks: 10,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: FED_PDF,
    en: {
      title: 'Nepal’s "Holding-Together" Three-Tier Federalism vs US & Indian Federal Models',
      question:
        'Classify Nepal’s federal system ("holding-together" three-tier cooperative federalism) in comparative perspective against the United States ("coming-together" dual federalism) and India ("quasi-federal" union), highlighting unique Nepalese innovations and risks.',
      introduction:
        'Every federal constitution emerges from a distinct history: the US unified independent states, whereas Nepal restructured a 250-year unitary kingdom to share power inclusively.',
      sections: [
        [
          '1. Comparative Federal Typology (Nepal vs USA vs India)',
          'USA (Coming-Together Dual Federalism): Residuary powers rest with 50 states, separate state constitutions/citizenship/courts, and equal 2-seat Senate weight.',
          'India (Asymmetric Union): Strong Union supremacy (Art. 356, All-India Services, single constitution/courts) with constitutionally protected Union/State/Concurrent lists—historically leaving local panchayats until the 73rd/74th Amendments.',
          'Nepal (Three-Tier Cooperative Federalism): Single constitution and integrated judiciary like India, yet elevates 753 Local Governments directly into constitutional third-tier governments (Schedules 8–9) alongside 7 Provinces and Federation—with unique proportional representation.',
        ],
        [
          '2. Strengths & Structural Risks of Nepal’s Model',
          'Strengths: Deep proximity of Ward-level democracy (753 local units) and proportional social inclusion.',
          'Risks: Overlapping Schedule 9 Concurrent List creates duplication, provincial legitimacy struggles ("sandwich syndrome" between Center and strong Municipalities), and high administrative overhead—requiring lean provincial focus on inter-municipal infrastructure and agro-industrial coordination.',
        ],
      ],
      conclusion:
        'Nepal’s three-tier constitutional localism is globally distinctive; clarifying Schedule 9 concurrency and keeping provinces lean yet strategic will ensure lasting success.',
    },
    ne: {
      title: 'नेपालको तीन–तहको सहकारितामूलक सङ्घीयता र अमेरिका/भारतको सङ्घीय मोडलको तुलना',
      question:
        'नेपालको "होल्डिङ–टुगेदर" तीन–तहको सङ्घीय प्रणालीलाई अमेरिकाको "कमिङ–टुगेदर" द्वैध सङ्घीयता र भारतको अर्ध–सङ्घीय मोडलसँग तुलना गर्दै नेपाली मोडलका विशिष्ट विशेषता र संरचनागत जोखिमहरू विश्लेषण गर्नुहोस् ।',
      introduction:
        'स्वतन्त्र राज्यहरू मिलेर बनेको अमेरिकी सङ्घीयता र केन्द्रीकृत एकात्मक राज्यलाई समावेशी रूपान्तरण गरी बनाइएको नेपाली सङ्घीयताको ऐतिहासिक र संवैधानिक प्रकृति भिन्न छ ।',
      sections: [
        [
          '१. तुलनात्मक सङ्घीय मोडल (नेपाल, अमेरिका र भारत)',
          'अमेरिका: अवशिष्ट अधिकार राज्यमा, छुट्टै राज्य संविधान/नागरिकता/अदालत र दोहोरो सङ्घीयता ।',
          'भारत: बलियो केन्द्र (धारा ३५६, अखिल भारतीय सेवा), एकल संविधान/न्यायपालिका र ७३/७४औँ संशोधनबाट मात्र स्थानीय निकाय ।',
          'नेपाल: एकल संविधान र एकीकृत न्यायपालिका भए पनि ७ प्रदेशसँगै ७५३ स्थानीय तहलाई अनुसूची ८ र ९ बाट सुरुआतदेखि नै संवैधानिक तेस्रो सरकारको दर्जा दिइएको ।',
        ],
        [
          '२. नेपाली मोडलका सबल पक्ष र जोखिम',
          'सबलता: वडास्तरसम्म प्रत्यक्ष लोकतन्त्र र समावेशी प्रतिनिधित्व; जोखिम: अनुसूची ९ को साझा अधिकारमा दोहोरोपन, सङ्घ र बलियो स्थानीय तहबीच प्रदेशको भूमिका अस्पष्टता र प्रशासनिक खर्च ।',
        ],
      ],
      conclusion:
        'अनुसूची ९ को स्पष्ट कार्यविस्तृतीकरण र प्रदेशलाई अन्तर–पालिका पूर्वाधार तथा क्षेत्रीय विकासमा केन्द्रित गर्नाले नेपालको मौलिक तीन–तह मोडल सफल हुन्छ ।',
    },
    rubric: [
      ['Contrasted US coming-together dual federalism, Indian strong-union model, and Nepal’s 3-tier constitutional localism.', 'अमेरिका, भारत र नेपालको तीन–तह सङ्घीय मोडल सटीक तुलना गरिएको ।'],
      ['Assessed Nepal’s Ward proximity/inclusion strengths vs Schedule 9 overlap and provincial role tension.', 'स्थानीय सशक्तीकरण र अनुसूची ९ दोहोरोपन/प्रदेश भूमिका चुनौती विश्लेषण गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2049',
    subject: 'Administrative Ethics & Integrity',
    marks: 5,
    sourceTitle: 'Civil Service Conduct Rules & Good Governance Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Ethical Dilemmas in Public Administration: Rules vs Equity & Gift/Hospitality Bans',
      question:
        'Public administrators routinely face conflicts between strict legal compliance, compassionate equity for illiterate rural citizens, and subtle vendor hospitality. Analyze core ethical standards governing gifts, confidentiality, and discretionary compassion.',
      introduction:
        'Ethical dilemmas arise not between obvious right and illegal bribery, but in gray zones where rigid paper rules hurt vulnerable citizens or vendor favors disguise influence.',
      sections: [
        [
          '1. Guarding Against Subtle Vendor Capture',
          'Strict zero-gift rule: Decline contractor-sponsored study tours, festival gifts, and hospitality—even low-value favors build psychological reciprocity biasing bid evaluations and inspections.',
        ],
        [
          '2. Compassionate Equity Within Statutory Bounds',
          'Never bend statutory eligibility illegally; instead, exercise legitimate procedural discretion affirmatively—deploy helpdesks to fill forms for illiterate citizens, prioritize pregnant/elderly/disabled queues, and explain missing evidence kindly instead of abrupt rejection.',
        ],
      ],
      conclusion:
        'Zero tolerance for vendor favors paired with empathetic procedural assistance embodies authentic public-service ethics.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा नैतिक द्विविधा: नियमको कठोरता, मानवीय समभाव र उपहार निषेध',
      question:
        'प्रशासकले नियमको अक्षरशः पालना गर्दा असहाय नागरिक मर्कामा पर्ने अवस्था र ठेकेदार/सेवाग्राहीको सूक्ष्म सत्कारबीच बारम्बार नैतिक द्विविधा झेल्दछन् । उपहार निषेध, गोपनीयता र मानवीय सहजीकरणका नैतिक मापदण्ड स्पष्ट पार्नुहोस् ।',
      introduction:
        'प्रशासनिक नैतिकताको वास्तविक परीक्षा अवैध घुस अस्वीकारमा मात्र होइन, सत्कारका नाममा हुने प्रभाव र निरक्षर नागरिकप्रतिको संवेदनशीलतामा देखिन्छ ।',
      sections: [
        [
          '१. उपहार र सत्कारबाट तटस्थता',
          'ठेकेदार वा सेवाप्रदायकबाट प्राप्त चाडपर्व उपहार, भोज वा प्रायोजित भ्रमण पूर्ण अस्वीकार गर्नुपर्दछ किनभने सानो आतिथ्यले पनि बोलपत्र र अनुगमनको निष्पक्षतामा मनोवैज्ञानिक दबाब पार्दछ ।',
        ],
        [
          '२. कानुनभित्रै मानवीय सहजीकरण (Equity)',
          'गैरकानुनी कागज नबनाई सहायता कक्षबाट निरक्षरको निवेदन लेखिदिने, ज्येष्ठ नागरिक/गर्भवती/अपाङ्गलाई प्राथमिकता दिने र अपुग प्रमाण स्पष्ट रूपमा बुझाएर सहयोग गर्ने नैतिक विवेक प्रयोग गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'आतिथ्य/उपहारमा शून्य सहनशीलता र सेवाग्राहीमाथि सहानुभूतिपूर्ण कानुनी सहजीकरण नै उच्च प्रशासनिक सदाचार हो ।',
    },
    rubric: [
      ['Explained psychological reciprocity risk of gifts/sponsored trips/hospitality.', 'उपहार र प्रायोजित आतिथ्यले निष्पक्षता बिगार्ने जोखिम उल्लेख गरिएको ।'],
      ['Demonstrated lawful empathetic discretion (helpdesks, priority queues) without breaking eligibility.', 'कानुन नमिची सहायता कक्ष र प्राथमिकतामार्फत मानवीय सहजीकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2050',
    subject: 'Administrative Reforms History',
    marks: 10,
    sourceTitle: 'High-Level Administrative Reform Commissions of Nepal',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Administrative Reform Commissions of Nepal (2009 to 2070 BS): Why Recommendations Gather Dust',
      question:
        'Summarize key structural visions of Nepal’s major Administrative Reform Commissions—Buch (2009), Acharya (2013), Jha (2025), Thapa (2032), Koirala (2048), and Dahal (2070)—and diagnose why implementation repeatedly stalls.',
      introduction:
        'Nepal has formed over half a dozen high-level reform commissions since 1952, yet most visionary recommendations on downsizing, merit, and e-governance remain partially unimplemented.',
      sections: [
        [
          '1. Historical Milestones of Reform Commissions',
          'Buch (2009 BS) & Acharya (2013 BS): Established PSC foundation, Civil Service Act 2013, and O&M modernization; Jha (2025) & Thapa (2032): Introduced zonal/regional planning and unified service structure.',
          'Koirala (2048 BS) & Dahal (2070 BS): Koirala recommended trimming redundant ministries/staff, privatization of failing SOEs, and citizen charters; Dahal Commission mapped federal administrative restructuring, e-governance, and citizen-centric service standards.',
        ],
        [
          '2. Reasons for Chronic Implementation Failure',
          'Bureaucratic vested resistance to downsizing, unstable coalitions reversing reform packages, lack of dedicated Reform Implementation Monitoring Units in OPMCM, and weak link between recommendations and annual budget laws.',
        ],
      ],
      conclusion:
        'Empowering an OPMCM Implementation Dashboard with parliamentary time-bound reporting turns commission shelves into real institutional renewal.',
    },
    ne: {
      title: 'नेपालका प्रशासन सुधार आयोगहरू (२००९–२०७०): प्रमुख सुझाव र कार्यान्वयन कमजोरी',
      question:
        'बुच (२००९), आचार्य (२०१३), झा (२०२५), थापा (२०३२), कोइराला (२०४८) र दाहाल (२०७०) प्रशासन सुधार आयोगका मुख्य सिफारिसहरू संक्षेपमा उल्लेख गर्दै ती सुझावहरू पूर्ण कार्यान्वयन नहुनुका कारण विश्लेषण गर्नुहोस् ।',
      introduction:
        '२००९ सालदेखि दर्जनौँ उच्चस्तरीय प्रशासन सुधार आयोग बने पनि मन्त्रालय घटाउने, कार्यदक्षता बढाउने र सेवाप्रवाह सुधार्ने धेरैजसो सिफारिस प्रतिवेदनमै थन्किएका छन् ।',
      sections: [
        [
          '१. प्रमुख आयोगका ऐतिहासिक सुझाव',
          'बुच र आचार्य आयोग: निजामती सेवा ऐन २०१३, लोक सेवा सुदृढीकरण र कार्यविधि निर्माण; झा र थापा आयोग: क्षेत्रीय विकास र एकीकृत सेवा संरचना ।',
          'कोइराला (२०४८) र दाहाल (२०७०): कोइराला आयोगले मन्त्रालय र कर्मचारी दरबन्दी कटौती, संस्थान सुधार र नागरिक सेवाको प्रस्ताव गर्‍यो भने दाहाल आयोगले सङ्घीय प्रशासनिक पुनःसंरचना र ई–गभर्नेन्सको खाका दियो ।',
        ],
        [
          '२. कार्यान्वयन नहुनुका कारण',
          'दरबन्दी कटौतीमा कर्मचारीतन्त्रको आन्तरिक प्रतिरोध, राजनीतिक अस्थिरता, प्रधानमन्त्री कार्यालयमा अनुगमन एकाइको कमजोरी र बजेटसँग नजोडिनु ।',
        ],
      ],
      conclusion:
        'प्रधानमन्त्री कार्यालयमा बाध्यकारी कार्यान्वयन तालिका र संसदीय अनुगमन जोड्दा मात्र सुधार आयोगका सुझाव परिणाममा बदलिन्छन् ।',
    },
    rubric: [
      ['Summarized Buch, Acharya, Jha/Thapa, Koirala (2048), and Dahal (2070) reform themes accurately.', 'बुच, आचार्य, झा/थापा, कोइराला र दाहाल आयोगका मुख्य सुझाव सही राखिएको ।'],
      ['Identified vested resistance, coalition instability, and missing OPMCM monitoring.', 'आन्तरिक प्रतिरोध, अस्थिरता र अनुगमन अभाव पहिचान गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2051',
    subject: 'Civil Society, Media & Governance',
    marks: 5,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Fourth Estate & Civil Society Organizations (CSOs): Watchdogs vs Accountability',
      question:
        'Evaluate the dual role of investigative journalism and Civil Society Organizations (CSOs/NGOs) in strengthening democratic governance in Nepal while addressing challenges of NGO transparency and partisan media bias.',
      introduction:
        'Outside formal state branches, independent media and civic groups expose hidden procurement cartels, defend remote communities, and bridge state-citizen feedback.',
      sections: [
        [
          '1. Governance Contributions of Media & CSOs',
          'Watchdog & civic amplification: Investigative reporting triggers CIAA probes and parliamentary hearings, while CSOs pioneer social audits, community forestry stewardship, and legal aid for marginalized rural citizens.',
        ],
        [
          '2. Strengthening Internal Credibility & Regulation',
          'Curb partisan media capture and "briefcase NGOs" by enforcing Social Welfare Council public-disclosure portals for donor grants, zero partisan-patronage rules, Press Council self-regulatory ethics against misinformation, and balanced public-interest journalism subsidies.',
        ],
      ],
      conclusion:
        'Free, ethical media and transparent, community-rooted CSOs form indispensable allies of constitutional accountability.',
    },
    ne: {
      title: 'लोकतान्त्रिक शासनमा स्वतन्त्र सञ्चार माध्यम (चौथो अङ्ग) र नागरिक समाजको भूमिका',
      question:
        'नेपालमा लोकतान्त्रिक सुशासन सुदृढ पार्न खोज पत्रकारिता र नागरिक समाज (CSOs/NGOs) को भूमिका मूल्याङ्कन गर्दै तिनको आन्तरिक पारदर्शिता र दलीय पक्षधरता सुधार्ने उपायहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'राज्यका तीन अङ्गबाहिर स्वतन्त्र प्रेस र सचेत नागरिक समाजले भ्रष्टाचार उजागर गर्न र सीमान्तकृत समुदायको आवाज नीतिसम्म पुऱ्याउन महत्त्वपूर्ण भूमिका खेल्दछन् ।',
      sections: [
        [
          '१. सुशासनमा प्रेस र नागरिक समाजको योगदान',
          'खोज पत्रकारिताले नीतिगत भ्रष्टाचार र खरिद अनियमितता बाहिर ल्याउँछ भने सामुदायिक वन, सामाजिक परीक्षण र कानुनी सचेतनामा नागरिक समाज सहयोगी बनेको छ ।',
        ],
        [
          '२. आन्तरिक विश्वसनीयता र पारदर्शिता सुधार',
          'प्रेस काउन्सिलको नैतिक आचारसंहिता कडाइ, मिथ्या सूचना नियन्त्रण तथा समाज कल्याण परिषद्मार्फत गैरसरकारी संस्थाको वैदेशिक सहायता र खर्च विवरण पूर्ण सार्वजनिक गरी दलीय प्रभाव रोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'जिम्मेवार स्वतन्त्र प्रेस र पारदर्शी समुदाय–आधारित नागरिक समाज लोकतन्त्रका बलियो पहरेदार हुन् ।',
    },
    rubric: [
      ['Credited investigative watchdog, social-audit, and community legal-aid roles.', 'खोज पत्रकारिता, सामाजिक परीक्षण र सामुदायिक सचेतना भूमिका समेटिएको ।'],
      ['Addressed Press Council ethics and SWC grant transparency against briefcase NGOs.', 'प्रेस आचारसंहिता र समाज कल्याण परिषद् वित्तीय पारदर्शिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2052',
    subject: 'Governance & Local Service Delivery',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Secs. 11–12)',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Empowering Ward Offices (Wada Karyalaya) as Nepal’s Primary Doorstep Government',
      question:
        'Under LGOA 2074 Section 12, Nepal’s 6,743 Wards serve as citizens’ closest point of contact for vital registration, recommendations, and micro-development. Analyze staffing and digital bottlenecks at the Ward level and suggest strengthening measures.',
      introduction:
        'For ordinary Nepalis, the Ward Office—not Singha Durbar—is the daily face of the state; yet many rural wards lack permanent Ward Secretaries and reliable internet.',
      sections: [
        [
          '1. Functional Role Under LGOA Section 12 & Bottlenecks',
          '37+ frontline functions: Birth/death/marriage registration (VERSP-MIS), social security verification, citizenship recommendations, tax clearance, and ward-level development planning.',
          'Bottlenecks: One Ward Secretary covering multiple wards, scarce technical sub-engineers, frequent power/broadband blackouts, and political pressure for improper residency/relationship certificates.',
        ],
        [
          '2. Doorstep Governance Upgrades',
          'Deploy one trained Ward Secretary + IT/data operator per ward via PPSC recruitment, install solar-backed RTDF fiber broadband, integrate digital QR-signed Ward recommendations with DAO/Malpot, and run mobile camps for remote hamlets.',
        ],
      ],
      conclusion:
        'Staffed, solar-connected, QR-integrated Ward Offices fulfill federalism’s founding promise of bringing Singha Durbar to every village.',
    },
    ne: {
      title: 'जनताको घरदैलोको सरकार: वडा कार्यालय सशक्तीकरण (स्थानीय सरकार सञ्चालन ऐन दफा १२)',
      question:
        'स्थानीय सरकार सञ्चालन ऐन २०७४ को दफा १२ बमोजिम ६,७४३ वडा कार्यालयहरू नागरिकको पहिलो सम्पर्क बिन्दु हुन् । वडा तहमा देखिएको जनशक्ति र प्रविधि अभाव विश्लेषण गर्दै घरदैलो सेवा सुदृढ बनाउने उपाय सुझाउनुहोस् ।',
      introduction:
        'नागरिकता सिफारिस, घटना दर्ता, सामाजिक सुरक्षा र साना विकासको प्रत्यक्ष अनुभूति वडा कार्यालयबाटै हुने भएकाले वडाको सक्षमतामा सङ्घीयताको साख निर्भर छ ।',
      sections: [
        [
          '१. वडाका कार्य र विद्यमान अवरोध',
          'दफा १२ का ३७+ सेवा (घटना दर्ता, सिफारिस, कर, वडा योजना) दिँदासमेत एउटै सचिवले दुई–तीन वडा हेर्नुपर्ने, सब–इन्जिनियर र इन्टरनेट अभाव तथा गलत सिफारिसको दबाब मुख्य समस्या छन् ।',
        ],
        [
          '२. वडा सेवा सुधारका उपाय',
          'प्रदेश लोक सेवाबाट प्रत्येक वडामा स्थायी सचिव र आईटी सहायक पदपूर्ति, RTDF/सौर्य–ब्याकअप इन्टरनेट, QR-प्रमाणित डिजिटल सिफारिस प्रणाली (जिप्रका/मालपोतसँग आबद्ध) र दुर्गम बस्तीमा घुम्ती शिविर चलाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्ण जनशक्ति, सौर्य–इन्टरनेट र डिजिटल सिफारिसयुक्त वडा कार्यालयले गाउँ–गाउँमा सिंहदरबारको मर्म साकार पार्दछ ।',
    },
    rubric: [
      ['Cited LGOA Sec. 12 Ward mandates and multi-ward secretary/connectivity bottlenecks.', 'दफा १२ का वडा कार्य र सचिव/इन्टरनेट अभाव पहिचान गरिएको ।'],
      ['Proposed 1-secretary-per-ward PPSC hiring, solar RTDF connectivity, and QR integration with DAO.', 'प्रत्येक वडामा स्थायी सचिव, सौर्य–इन्टरनेट र डिजिटल QR आबद्धता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2053',
    subject: 'Electoral Governance & Campaign Finance',
    marks: 10,
    sourceTitle: 'Constitution Art. 246 & Election Commission Reform Debates',
    sourcePath: CONST_PDF,
    en: {
      title: 'Money Power in Elections: Reforming Campaign Finance & State Party Funding in Nepal',
      question:
        'Escalating informal campaign spending in Nepal prices out honest candidates, fuels post-election cronyism and policy corruption, and weakens internal party democracy. Analyze failures in enforcing Election Commission spending ceilings and evaluate state funding and digital disclosure reforms.',
      introduction:
        'When parliamentary races unofficially cost tens of millions far above statutory Election Commission caps, corruption begins before the winning MP even takes oath.',
      sections: [
        [
          '1. Failure of Current Campaign-Spending Ceilings',
          'Opaque cash economy: Although the Election Commission sets formal constituency ceilings (Rs. 2.5–3.3M), candidates routinely submit fictional under-reported statements, accept undisclosed cash from contractors/syndicates, and convert PR closed-list nominations into fundraising auctions.',
        ],
        [
          '2. Comprehensive Campaign-Finance Reform Package',
          'Mandatory bank-only audited accounts & real-time disclosure: Require single dedicated election bank accounts cross-audited by OAG/IRD with automatic disqualification for non-filing or gross falsification.',
          'Transparent State Funding & Clean PR Lists: Introduce partial public party subsidies tied strictly to valid vote share and audited internal primaries (ending billionaire PR ticket-selling), paired with free public-broadcaster airtime and strict limits on corporate/contractor donations.',
        ],
      ],
      conclusion:
        'Transparent bank-audited donations, vote-linked public party funding, and open PR candidate selection cut corruption at the political source.',
    },
    ne: {
      title: 'निर्वाचनमा धनबल नियन्त्रण: चुनावी खर्च पारदर्शिता र राज्यद्वारा दल अनुदान बहस',
      question:
        'अनियन्त्रित अनौपचारिक चुनावी खर्चले इमानदार उम्मेदवारलाई पाखा लगाउँदै चुनावपछि नीतिगत भ्रष्टाचार जन्माएको छ । निर्वाचन आयोगको खर्च सीमा कार्यान्वयन नहुनुका कारण विश्लेषण गर्दै बैङ्किङ अडिट र राज्य–अनुदान (State Funding) सुधार मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'निर्वाचन आयोगले तोकेको सीमाभन्दा कैयौँ गुणा बढी कालो धन र ठेकेदार चन्दा खर्च हुँदा सुशासनको जरामै भ्रष्टाचार रोपिन्छ ।',
      sections: [
        [
          '१. विद्यमान खर्च सीमा असफल हुनुका कारण',
          'कागजी झुटो खर्च विवरण बुझाउने, नगद चन्दामा ठेकेदार र स्वार्थ समूहको लगानी रहने तथा समानुपातिक बन्दसूचीमै आर्थिक चलखेल हुने प्रवृत्ति ।',
        ],
        [
          '२. चुनावी वित्त सुधारका ठोस उपाय',
          'एकल बैङ्क खाता र वास्तविक लेखापरीक्षण: सबै चुनावी आय–व्यय बैङ्क खाताबाट मात्र गरी महालेखा/कर कार्यालयसँग भिडाउने र झुटो विवरणमा पद खारेज गर्ने ।',
          'आंशिक राज्य अनुदान र आन्तरिक प्राइमरी: प्राप्त वैध मतका आधारमा पारदर्शी राज्य कोषबाट दललाई अनुदान, ठेकेदार चन्दा निषेध, सरकारी सञ्चारमा निःशुल्क समय र समानुपातिक छनोटमा आन्तरिक मतदान अनिवार्य गर्ने ।',
        ],
      ],
      conclusion:
        'बैङ्क–लेखापरीक्षित चुनावी खर्च र मत–आधारित राज्य अनुदानले राजनीतिक भ्रष्टाचारको मूल मुहान सफा गर्दछ ।',
    },
    rubric: [
      ['Diagnosed fictional EC statements, cash contractor funding, and PR list auctions.', 'नक्कली विवरण, नगद ठेकेदार चन्दा र समानुपातिक चलखेल पहिचान गरिएको ।'],
      ['Proposed single audited bank account, disqualification penalties, vote-linked state funding, and primaries.', 'एकल बैङ्क खाता, पद खारेजी, आंशिक राज्य अनुदान र आन्तरिक प्राइमरी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2054',
    subject: 'Governance & Conflict Sensitivity',
    marks: 5,
    sourceTitle: 'Constitution Art. 51 & Good Governance Framework',
    sourcePath: CONST_PDF,
    en: {
      title: 'Transitional Justice Closure & Inclusive Peacebuilding Governance',
      question:
        'Nearly two decades after the 2006 Comprehensive Peace Accord, completing Nepal’s Transitional Justice (TRC & CIEDP) process remains unfinished. Explain how victim-centric, Supreme Court–compliant TJ completion strengthens rule of law and governance legitimacy.',
      introduction:
        'Unresolved conflict-era human-rights claims leave victims waiting for truth and reparations while casting uncertainty over international peacekeeping and human-rights credibility.',
      sections: [
        [
          '1. Four Pillars & Supreme Court Mandate',
          'Truth, Justice, Reparations & Non-Recurrence: Following the 2081 BS Enforced Disappearances Enquiry, Truth and Reconciliation Commission Act amendments, credible commissions must separate ordinary conflict offenses from serious violations (extrajudicial killing, torture, sexual violence) barred from blanket amnesty per Supreme Court rulings.',
        ],
        [
          '2. Victim-Centric Governance Closure',
          'Ensure victim consultation in commissioner selection, timely socio-economic/medical reparations, and credible Special Court prosecution of gross atrocities to close the post-conflict chapter durably.',
        ],
      ],
      conclusion:
        'Victim-centered truth, dignified reparations, and non-amnesty accountability for gross crimes anchor lasting national reconciliation.',
    },
    ne: {
      title: 'सङ्क्रमणकालीन न्याय (Transitional Justice) को पूर्णता र दिगो शान्ति सुशासन',
      question:
        'विस्तृत शान्ति सम्झौताको करिब दुई दशकसम्म पनि सत्य निरूपण तथा मेलमिलाप र बेपत्ता आयोगको कार्य पूरा नहुँदा विधिको शासनमा प्रश्न उठिरहेको छ । पीडित–मैत्री र सर्वोच्च अदालतको नजिरअनुकूल सङ्क्रमणकालीन न्याय निष्कर्षले सुशासन कसरी बलियो बनाउँछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'सङ्क्रमणकालीन न्यायको विश्वसनीय टुङ्गो पीडितलाई सत्य–परिपूरण दिनुका साथै नेपालको विधिको शासन र शान्ति सेनाको अन्तर्राष्ट्रिय साख जोगाउन अपरिहार्य छ ।',
      sections: [
        [
          '१. चार स्तम्भ र सर्वोच्च अदालतको मापदण्ड',
          'सत्य, न्याय, परिपूरण र नदोहोरिने सुनिश्चितता: २०८१ को ऐन संशोधनपछि गम्भीर मानवअधिकार उल्लङ्घन (हत्या, यातना, यौन हिंसा) मा आममाफी नदिई विशेष अदालतबाट न्यायिक प्रक्रिया अघि बढाउनुपर्दछ ।',
        ],
        [
          '२. पीडित–केन्द्रित निष्कर्षका उपाय',
          'विश्वसनीय र पीडितको विश्वास जित्ने आयोग गठन, समयबद्ध आर्थिक–स्वास्थ्य–शिक्षा परिपूरण र पारदर्शी अभियोजनले द्वन्द्वका घाउहरू मेटाउँछ ।',
        ],
      ],
      conclusion:
        'पीडितको सम्मान, परिपूरण र गम्भीर अपराधमा जबाफदेहिताले दिगो राष्ट्रिय मेलमिलाप र विधिको शासन सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Listed 4 TJ pillars (Truth, Justice, Reparations, Non-recurrence) and SC non-amnesty boundary.', 'सत्य, न्याय, परिपूरण, नदोहोरिने ग्यारेन्टी र आममाफी निषेध समेटिएको ।'],
      ['Connected victim consultation, reparations, and credible prosecutions to rule-of-law legitimacy.', 'पीडित सहभागिता, परिपूरण र विश्वसनीय अभियोजन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2055',
    subject: 'Administrative Discretion & Fairness',
    marks: 5,
    sourceTitle: 'Administrative Law & Good Governance Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Administrative Discretion in Public Governance: Necessity vs Abuse (Wednesbury Unreasonableness)',
      question:
        'Why can modern public administration never eliminate official discretion completely, and what administrative-law doctrines prevent discretion from mutating into arbitrariness or corruption?',
      introduction:
        'Statutes cannot anticipate every crisis or local nuance; bounded administrative discretion gives government flexibility while administrative law fences against abuse.',
      sections: [
        [
          '1. Necessity of Structured Discretion',
          'Emergency disaster relief, CDO security decisions, selective tax/customs risk audits, and compassionate deadline extensions require human situational judgment beyond rigid mechanical checklists.',
        ],
        [
          '2. Legal Fences Against Abuse of Discretion',
          'Ultra vires, mala fide, improper purpose, irrelevant considerations, and Wednesbury unreasonableness (manifestly irrational orders)—curbed in practice through written "speaking orders," published objective scoring rubrics, and Good Governance Act timelines.',
        ],
      ],
      conclusion:
        'Publishing clear decision criteria and written reasons preserves necessary administrative flexibility while keeping every official accountable.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा स्वविवेकीय अधिकार (Discretion): आवश्यकता र कानुनी अङ्कुश',
      question:
        'आधुनिक प्रशासनबाट स्वविवेकीय अधिकार पूर्णतः हटाउन किन सम्भव छैन ? स्वविवेक स्वेच्छाचारिता वा भ्रष्टाचारमा नबदलियोस् भनी प्रशासनिक कानुनले कस्ता न्यायिक तथा कार्यविधिगत अङ्कुश लगाएको छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'सबै आकस्मिक परिस्थिति ऐनमा पहिले नै लेख्न नसकिने हुँदा प्रशासकलाई निश्चित स्वविवेकीय अधिकार चाहिन्छ, तर अनियन्त्रित स्वविवेक भ्रष्टाचारको जननी बन्दछ ।',
      sections: [
        [
          '१. स्वविवेकको आवश्यकता',
          'विपद् उद्धार, प्रजिअको शान्ति सुरक्षा निर्णय, जोखिममा आधारित कर/भन्सार जाँच र विशेष परिस्थिति खरिदमा नियमको मर्मअनुसार परिस्थितिजन्य निर्णय आवश्यक पर्दछ ।',
        ],
        [
          '२. स्वेच्छाचारिता रोक्ने प्रशासनिक कानुनका सिद्धान्त',
          'अधिकारक्षेत्र बाहिर (Ultra Vires), बदनियत (Mala Fide), अप्रासङ्गिक तथ्य र तर्कहीनता (Wednesbury Unreasonableness) निषेध गरिएको छ; लिखित कारणयुक्त आदेश (Speaking Order) र पूर्वप्रकाशित मापदण्डले स्वविवेकलाई अनुशासित बनाउँछन् ।',
        ],
      ],
      conclusion:
        'पूर्वनिर्धारित वस्तुनिष्ठ मापदण्ड र लिखित कारणयुक्त निर्णयले स्वविवेकीय अधिकारलाई जनहितमा सीमित राख्दछ ।',
    },
    rubric: [
      ['Explained situational necessity of discretion (disasters, security, risk audits).', 'विपद्, सुरक्षा र जोखिम जाँचमा स्वविवेकको आवश्यकता स्पष्ट पारिएको ।'],
      ['Cited ultra vires, mala fide, Wednesbury unreasonableness, speaking orders, and published criteria.', 'Ultra Vires, बदनियत, कारणयुक्त आदेश र प्रकाशित मापदण्ड समेटिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2056',
    subject: 'Public Policy & Regulatory Quality',
    marks: 5,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Regulatory Governance & Ending "Inspector Raj": Risk-Based Compliance in Nepal',
      question:
        'Excessive redundant licenses, manual stamp renewals, and arbitrary inspections stifle MSMEs in Nepal while failing to catch major polluters or tax evaders. Explain how Risk-Based Regulation and "Trusted Trader" green channels improve both business growth and compliance.',
      introduction:
        'Smart regulation targets high-risk violators rigorously instead of harassing low-risk honest enterprises with identical yearly paperwork.',
      sections: [
        [
          '1. Costs of Unstructured "Inspector Raj"',
          'Blanket physical inspections waste scarce regulators’ time on compliant small shops while creating petty extortion friction and pushing entrepreneurs into informality.',
        ],
        [
          '2. Risk-Based Compliance & Single-Window Reforms',
          'Replace annual paper renewals with auto-renewing digital registrations, classify firms into High/Medium/Low risk via ASYCUDA/IRD/Environmental data analytics, inspect high-risk violators strictly with joint checklists, and reward compliant MSMEs with fast-track clearance.',
        ],
      ],
      conclusion:
        'Data-driven risk tiering frees honest entrepreneurs from red tape while concentrating enforcement on systemic violators.',
    },
    ne: {
      title: 'नियामकीय सुशासन: जोखिममा आधारित अनुगमन र इजाजत झन्झट न्यूनीकरण',
      question:
        'दोहोरिने इजाजत नवीकरण र जथाभावी स्थलगत अनुगमन ("इन्स्पेक्टर राज") ले साना उद्यमीलाई सास्ती दिए पनि ठूला कर छली र प्रदूषकलाई समात्न सकेको छैन । जोखिममा आधारित नियमन (Risk-Based Regulation) ले व्यवसाय सहजीकरण र अनुपालन दुवै कसरी सुधार्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'स्मार्ट नियमनले इमानदार साना उद्यमीलाई कागजी झन्झटबाट मुक्त गरी उच्च जोखिम भएका उल्लङ्घनकर्तामाथि अनुगमन शक्ति केन्द्रित गर्दछ ।',
      sections: [
        [
          '१. अव्यवस्थित "इन्स्पेक्टर राज" को लागत',
          'सबै व्यवसायीमाथि उस्तै म्यानुअल नवीकरण र तजबिजी निरीक्षणले अनौपचारिक क्षेत्र बढाउने र सानो स्तरको घुसखोरी निम्त्याउने गरेको छ ।',
        ],
        [
          '२. जोखिम–आधारित नियमन र एकद्वार सुधार',
          'वार्षिक कागजी नवीकरण हटाई स्वतः डिजिटल अद्यावधिक गर्ने, ASYCUDA/कर/वातावरण डेटाबाट उच्च–मध्यम–न्यून जोखिम वर्गीकरण गरी उच्च जोखिममा कडा संयुक्त जाँच र असल करदातालाई हरियो च्यानल सुविधा दिने ।',
        ],
      ],
      conclusion:
        'डेटामा आधारित जोखिम वर्गीकरणले व्यवसायमैत्री वातावरण र प्रभावकारी कानुन कार्यान्वयन सँगसँगै हासिल गर्दछ ।',
    },
    rubric: [
      ['Critiqued blanket renewals and arbitrary inspector discretion driving informality.', 'अनावश्यक नवीकरण र तजबिजी अनुगमनको आर्थिक लागत पहिचान गरिएको ।'],
      ['Recommended auto-digital registration, data-driven H/M/L risk tiering, and Green Lanes.', 'स्वचालित डिजिटल दर्ता, जोखिम वर्गीकरण र हरियो च्यानल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2057',
    subject: 'Governance & Citizen Participation',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Good Governance',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Nepal’s 7-Step Local Planning Process: From Tole Basti Consultations to Assembly Approval',
      question:
        'Outline the mandatory seven-step participatory planning cycle for Nepal’s local governments under LGOA 2074 and diagnose why Tole-level priorities frequently get hijacked before final Assembly passage.',
      introduction:
        'Nepal’s 7-step municipal planning design ensures local budgets originate from grassroots settlement (*Tole/Basti*) priorities—provided elected representatives respect the process.',
      sections: [
        [
          '1. Seven-Step Participatory Municipal Planning Cycle',
          '1) Federal/provincial grant ceilings received (Magh/Falgun) → 2) Resource Estimation & Budget Ceiling Committee allocates ward ceilings (Chaitra) → 3) Basti/Tole inclusive settlement consultations → 4) Ward-level prioritization (Baishakh) → 5) Integrated Budget & Program Formulation Committee vetting (Jestha) → 6) Municipal Executive approval → 7) Tabling by Ashadh 10 & Local Assembly passage by Ashadh end.',
        ],
        [
          '2. Stopping Hijack of Grassroots Priorities',
          'Enforce digital tracking of Basti-selected schemes into SuTRA so Ward Chairs and Mayors cannot swap vetted community water/school projects overnight into unplanned pocket roads.',
        ],
      ],
      conclusion:
        'Linking Tole Basti minutes digitally to SuTRA preserves genuine community ownership from village meeting to final Assembly budget.',
    },
    ne: {
      title: 'स्थानीय तहको सात–चरणको सहभागितामूलक योजना तर्जुमा प्रक्रिया र सुधार',
      question:
        'स्थानीय सरकार सञ्चालन ऐन २०७४ बमोजिमको सात–चरणको स्थानीय योजना तर्जुमा चक्र उल्लेख गर्दै टोल/बस्ती तहबाट छानिएका योजनाहरू अन्तिम नगर/गाउँ सभामा पुग्दा किन परिवर्तन हुन्छन्, समाधानसहित स्पष्ट पार्नुहोस् ।',
      introduction:
        'स्थानीय तहको बजेट माथिबाट थोपर्नुको सट्टा बस्ती र वडाको प्रत्यक्ष आवश्यकताबाट उक्लिने गरी सात–चरणको सहभागितामूलक प्रणाली बनाइएको छ ।',
      sections: [
        [
          '१. सात–चरणको योजना तर्जुमा चक्र',
          '१) सङ्घ/प्रदेशबाट स्रोत अनुमान र सीमा प्राप्ति → २) स्रोत अनुमान तथा बजेट सीमा निर्धारण → ३) टोल/बस्ती स्तरमा योजना छनोट → ४) वडातहमा प्राथमिकीकरण → ५) एकीकृत बजेट तथा कार्यक्रम तर्जुमा समिति → ६) कार्यपालिका स्वीकृति → ७) असार १० भित्र सभामा पेस र असार मसान्तसम्म पारित ।',
        ],
        [
          '२. बस्ती छनोट अपहरण रोक्ने उपाय',
          'बस्ती भेलाका निर्णय डिजिटल अभिलेखमा राखी सूत्र (SuTRA) मा लक गर्ने र सभामा अन्तिम समयमा अनियोजित "डल्लो बजेट" वा खल्तीका योजना थप्न निषेध गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'टोल भेलाका निर्णयलाई सूत्र प्रणालीसँग डिजिटल आबद्ध गर्नाले स्थानीय योजनाको जनस्वामित्व सुरक्षित रहन्छ ।',
    },
    rubric: [
      ['Sequenced all 7 planning steps accurately with Ashadh 10 tabling timeline.', 'सातै चरण र असार १० को बजेट पेस समयसीमा क्रमबद्ध राखिएको ।'],
      ['Proposed digital Basti-to-SuTRA locking to prevent last-minute project swapping.', 'बस्ती निर्णयलाई SuTRA सँग डिजिटल लक गर्ने सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2058',
    subject: 'Global Governance & International Law',
    marks: 10,
    sourceTitle: 'Constitution Art. 51(m) & International Governance Frameworks',
    sourcePath: CONST_PDF,
    en: {
      title: 'Nepal’s Role in UN Peacekeeping & Global Governance Institutions (UN, WTO, FATF, ILO)',
      question:
        'As one of the world’s largest UN Peacekeeping troop and police contributors, evaluate how Nepal’s participation in global governance institutions (UN, WTO, ILO, FATF) shapes domestic governance reforms and international standing.',
      introduction:
        'Global governance frameworks increasingly set binding standards on labor rights, anti-money laundering, trade rules, and human-rights accountability even inside sovereign states.',
      sections: [
        [
          '1. UN Peacekeeping Leadership & Multilateral Standing',
          'Blue-Helmet diplomacy: Consistently ranking among top global troop/police contributors (UNIFIL, UNMISS, MONUSCO, MINUSCA) gives Nepal unique diplomatic goodwill, female peacekeeper leadership, and high-level UN Secretariat credibility—requiring strict zero-tolerance conduct standards.',
        ],
        [
          '2. Domestic Governance Spillovers (WTO, ILO, FATF)',
          'External standards as domestic reform catalysts: WTO commitments modernize customs valuation and IP protection; ILO conventions drive Labor Act/SSF reforms and ethical G2G migration; FATF/APG mutual evaluations compel Nepal to pass beneficial-ownership and AML safeguards.',
        ],
      ],
      conclusion:
        'Aligning proactive UN peacekeeping leadership with credible domestic compliance across WTO, ILO, and FATF strengthens Nepal’s sovereign resilience.',
    },
    ne: {
      title: 'संयुक्त राष्ट्रसंघीय शान्ति सेना र विश्वव्यापी शासन संस्था (UN, WTO, ILO, FATF) मा नेपालको भूमिका',
      question:
        'विश्वका प्रमुख शान्ति सैनिक योगदानकर्तामध्ये एक नेपालका लागि UN, WTO, ILO र FATF जस्ता विश्वव्यापी शासन संस्थाहरूको सहभागिताले आन्तरिक सुशासन सुधार र अन्तर्राष्ट्रिय प्रतिष्ठामा पारेको प्रभाव विश्लेषण गर्नुहोस् ।',
      introduction:
        'विश्वव्यापी अन्तरनिर्भरताको युगमा अन्तर्राष्ट्रिय व्यापार, श्रम, सम्पत्ति शुद्धीकरण र मानवअधिकार मापदण्डहरूले राष्ट्रिय नीति निर्माणलाई प्रत्यक्ष मार्गदर्शन गर्दछन् ।',
      sections: [
        [
          '१. शान्ति स्थापना (UN Peacekeeping) र बहुपक्षीय कूटनीति',
          'अग्रणी योगदान: UNMISS, UNIFIL लगायतका मिसनमा नेपाली सेना र प्रहरी (महिला शान्ति सैनिकसहित) को उच्च सहभागिताले नेपाललाई विश्व मञ्चमा विशिष्ट सद्भाव र विश्वसनीयता दिलाएको छ ।',
        ],
        [
          '२. आन्तरिक सुशासनमा WTO, ILO र FATF को प्रभाव',
          'आन्तरिक सुधारको उत्प्रेरक: WTO ले भन्सार/बौद्धिक सम्पत्ति आधुनिकीकरण, ILO ले श्रम ऐन तथा सुरक्षित आप्रवासन र FATF/APG मूल्याङ्कनले सम्पत्ति शुद्धीकरण तथा वास्तविक स्वामित्व पारदर्शिता सुधारमा बाध्यकारी गति दिएका छन् ।',
        ],
      ],
      conclusion:
        'शान्ति कूटनीतिको साख र विश्व मापदण्डको इमानदार आन्तरिक कार्यान्वयनले नेपालको अन्तर्राष्ट्रिय स्थान उँचो बनाउँछ ।',
    },
    rubric: [
      ['Assessed Nepal’s top UN troop/police & female peacekeeper role alongside zero-tolerance standards.', 'शान्ति सेनामा नेपालको अग्रणी योगदान र महिला सहभागिता समेटिएको ।'],
      ['Connected WTO customs, ILO labor/migration, and FATF AML standards to domestic reforms.', 'WTO, ILO र FATF मापदण्डको आन्तरिक सुधार प्रभाव विश्लेषण गरिएको ।'],
    ],
  }),
];
