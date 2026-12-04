import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const SO_PDF = '/materials/psc-section-officer-syllabus.pdf';

export const PAPER_2_BATCH_O_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2476',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Administrative Law Judicial Review — Proportionality vs Wednesbury Standards',
    sourcePath: CONST_PDF,
    en: {
      title: 'Applying Proportionality Review Over *Wednesbury Unreasonableness* in Nepalese Writs',
      question:
        'When Nepalese citizens challenge harsh administrative penalties, shutdowns, or travel bans under Article 133/144 writs, explain why modern courts move beyond deferential *Wednesbury Unreasonableness* toward the strict four-step *Proportionality* test.',
      introduction:
        'Administrative discretion must never employ a sledgehammer to crack a walnut when fundamental constitutional rights are restricted.',
      sections: [
        [
          '1. Wednesbury vs Proportionality Standard',
          '**Wednesbury** strikes down an executive act only if it is *so absurd no sensible authority could dream of it*—setting an overly forgiving bar that shields bureaucratic excess.',
          '**Proportionality** asks four structured questions: (a) legitimate statutory aim; (b) rational connection; (c) **least restrictive means available**; and (d) fair balance between public benefit and individual harm.',
        ],
        [
          '2. Lessons for Nepali Administrators',
          'Before sealing an entire market stall, blocking an app, or dismissing a clerk, officers must record written findings explaining why **milder corrective steps** (warnings, cure periods, targeted fines) would fail.',
        ],
      ],
      conclusion:
        'Adopting proportionality reasoning inside administrative orders prevents human-rights excess while insulating well-reasoned decisions against Supreme Court annulment.',
    },
    ne: {
      title: 'प्रशासनिक न्यायिक पुनरावलोकनमा वेडनेस्बरी (Wednesbury) र समानुपातिकता (Proportionality) सिद्धान्त',
      question:
        'नागरिकको मौलिक हक सीमित गर्ने प्रशासनिक कारबाहीविरुद्ध दायर रिटमा अदालतले पुरानो वेडनेस्बरी मापदण्डभन्दा कडा ‘समानुपातिकता परीक्षण’ किन अपनाउँछ ? नेपाली प्रशासकले यसबाट के सिक्नुपर्दछ ?',
      introduction:
        'प्रशासनिक विवेकाधिकार प्रयोग गर्दा सानो त्रुटिमा अत्यधिक कठोर सजाय तोकिन नदिन समानुपातिकताको संवैधानिक कसी आवश्यक हुन्छ ।',
      sections: [
        [
          '१. वेडनेस्बरी र समानुपातिकताको भेद',
          '**वेडनेस्बरी** ले निर्णय नितान्त असम्भव/बौलाहापूर्ण भए मात्र खारेज गर्दथ्यो; तर आधुनिक **समानुपातिकता परीक्षण** ले (क) वैध उद्देश्य, (ख) तार्किक सम्बन्ध, (ग) **न्यूनतम क्षति पुर्याउने वैकल्पिक उपाय** र (घ) लाभ–हानि सन्तुलन जाँच्दछ ।',
        ],
        [
          '२. नेपाली प्रशासकका लागि पाठ',
          'पसल सिल गर्नु, सेवा बन्द गर्नु वा बर्खास्त गर्नुअघि चेतावनी वा सुधार म्याद जस्ता **कम कठोर विकल्प किन पर्याप्त भएनन्** भनी लिखित कारण खोल्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'निर्णयमा समानुपातिकताको तर्क अभिलेखन गर्दा नागरिक हक जोगिनुका साथै प्रशासनिक आदेश अदालतबाट बदर हुने जोखिम घट्दछ ।',
    },
    rubric: [
      ['Contrasted Wednesbury extreme absurdity against 4-prong Proportionality test cleanly.', 'वेडनेस्बरी र ४–चरणीय समानुपातिकता परीक्षणको भेद देखाइएको ।'],
      ['Applied least-restrictive-means reasoning directly to Nepali regulatory orders.', 'न्यूनतम क्षति विकल्पको व्यावहारिक प्रयोग सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2477',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Doctrine of Legitimate Expectation in Public Policy Changes',
    sourcePath: GG_PDF,
    en: {
      title: 'Balancing *Legitimate Expectation* Against Sovereign Policy Shifts in Administration',
      question:
        'When a ministry abruptly cancels promised rural hydro tax holidays or scholarship rules relied upon by citizens, courts invoke *Legitimate Expectation*. Explain its scope and lawful limits.',
      introduction:
        'Governments cannot remain frozen in past policies forever, yet fair administration forbids ambushing citizens who relied on solemn official assurances.',
      sections: [
        [
          '1. Substantive vs Procedural Expectation',
          'Courts require agencies departing from long-standing practice or explicit circulars at least to **grant prior fair hearing** (*procedural expectation*) and protect vested reliance unless overriding public interest justifies transition.',
        ],
        [
          '2. Lawful Policy-Change Guardrails',
          'Include explicit **grandfathering clauses** for ongoing investments and publish 90-day transition windows whenever altering customs or subsidy rules.',
        ],
      ],
      conclusion:
        'Fair transition notices preserve democratic flexibility to reform bad policies without betraying citizen reliance.',
    },
    ne: {
      title: 'सार्वजनिक प्रशासनमा ‘वैध अपेक्षाको सिद्धान्त’ (Legitimate Expectation) र नीति परिवर्तनको सीमा',
      question:
        'सरकारले पूर्वघोषित कर छुट वा छात्रवृत्ति नियम अचानक रद्द गर्दा नागरिकले अदालतमा उठाउने ‘वैध अपेक्षाको सिद्धान्त’ को दायरा र कानुनी सीमा लेख्नुहोस् ।',
      introduction:
        'राज्यलाई जनहितमा नीति बदल्ने सार्वभौम हक हुन्छ तर पूर्व–आश्वासनका आधारमा लगानी गरिसकेका नागरिकलाई अचानक अन्यायमा पार्न पाइँदैन ।',
      sections: [
        [
          '१. प्रक्रियागत र सारवान् वैध अपेक्षा',
          'दीर्घकालीन अभ्यास वा स्पष्ट सरकारी प्रतिबद्धता हटाउँदा कम्तीमा **पूर्वसूचना र सुनुवाइ** दिनुपर्छ तथा बृहत् सार्वजनिक हित प्रमाणित नभई अर्जित भरोसा तोड्न मिल्दैन ।',
        ],
        [
          '२. सुरक्षित नीति परिवर्तन विधि',
          'नयाँ कर वा अनुदान परिवर्तनमा **पुरानो लगानी जोगाउने सङ्क्रमणकालीन व्यवस्था (Grandfathering)** र ९० दिने पूर्वसूचना दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'सङ्क्रमणकालीन संरक्षण प्रावधानले राज्यको सुधार अधिकार र नागरिकको वैध भरोसा दुवै सन्तुलित राख्दछ ।',
    },
    rubric: [
      ['Explained procedural hearing and overriding-public-interest limits cleanly.', 'प्रक्रियागत सुनुवाइ र सार्वजनिक हित सीमा स्पष्ट पारिएको ।'],
      ['Proposed grandfathering clauses and 90-day transition notices.', 'पुरानो लगानी संरक्षण र ९० दिने सूचना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2478',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Principles of Natural Justice (*Audi Alteram Partem* & *Nemo Judex*)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing *Natural Justice* & Speaking Orders in Nepali Quasi-Judicial Offices',
      question:
        'CDOs, Land Revenue Officers (*Malpot*), Tax Officers, and Forest Officers adjudicate thousands of quasi-judicial disputes, yet Supreme Court writs routinely quash their decisions for violating Natural Justice. Examine the three pillars of Natural Justice in Nepal.',
      introduction:
        'Natural Justice guarantees procedural fairness whenever executive officials determine citizen rights, property, or liberty.',
      sections: [
        [
          '1. Three Pillars & Common Violations',
          '**Nemo Judex in Causa Sua (Rule Against Bias)**: Tax/customs officers auditing firms linked to relatives or acting as both prosecutor and judge violate impartiality.',
          '**Audi Alteram Partem (Right to Fair Hearing)**: Canceling business licenses or confiscating timber without serving evidence and time to rebut invalidates orders.',
          '**Reasoned Speaking Orders (*Tarkapurna Adesh*)**: Writing one-line rejections without addressing defense arguments violates constitutional transparency.',
        ],
        [
          '2. Institutionalizing Procedural Compliance',
          'Standardize a **Mandatory Speaking-Order Checklist** in quasi-judicial templates requiring explicit issue framing, evidence weight, and statutory reasoning.',
          'Separate **investigation teams from adjudicating officers** cleanly inside Tax, Forestry, and Municipal offices.',
        ],
      ],
      conclusion:
        'Recusing biased decision-makers, disclosing full evidence, and writing reasoned speaking orders cut Supreme Court certiorari reversals sharply.',
    },
    ne: {
      title: 'नेपालका अर्धन्यायिक निकायमा ‘प्राकृतिक न्यायको सिद्धान्त’ र कारणयुक्त आदेशको पालना',
      question:
        'प्रजिअ, मालपोत, कर र वन अधिकृतहरूले गरेका धेरै अर्धन्यायिक निर्णय प्राकृतिक न्याय उल्लङ्घनका कारण अदालतबाट बदर हुन्छन् । प्राकृतिक न्यायका तीन स्तम्भ र सुधारका उपाय विवेचना गर्नुहोस् ।',
      introduction:
        'कार्यकारी अधिकारीले नागरिकको हक, सम्पत्ति र स्वतन्त्रतामा असर पर्ने निर्णय गर्दा स्वच्छ सुनुवाइ र निष्पक्षताको न्यूनतम मापदण्ड अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. प्राकृतिक न्यायका तीन आधार र त्रुटिहरू',
          '**आफ्नै मुद्दामा आफैँ न्यायाधीश नहुने (Nemo Judex)**: उजुरीकर्ता/अनुसन्धानकर्ता नै निर्णयकर्ता बन्दा र स्वार्थ बाझिँदा निष्पक्षता टुट्छ ।',
          '**सुनुवाइको मौका (Audi Alteram Partem)**: सबुद प्रमाण नदिई र सफाइको पर्याप्त म्याद नदिई एकतर्फी दण्ड दिनु अवैध हुन्छ ।',
          '**कारणयुक्त आदेश (Speaking Order)**: प्रतिवादीको जिकिर नकेलाई एक हरफे ठाडो आदेश लेख्दा उत्प्रेषणबाट बदर हुन्छ ।',
        ],
        [
          '२. प्रक्रियागत सुधार',
          'अनुसन्धान र निर्णय गर्ने अधिकारी अलग्याउने तथा **मानक कारणयुक्त आदेश चेकलिस्ट** (विवादित प्रश्न, प्रमाण विश्लेषण र कानुनी आधार) अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष निर्णयकर्ता, पूर्ण प्रमाण पहुँच र तर्कपूर्ण लिखित आदेशले अर्धन्यायिक न्यायलाई विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Covered Nemo Judex, Audi Alteram Partem, and Reasoned Speaking Orders with examples.', 'तीन स्तम्भ र नेपाली कार्यालयका त्रुटि उदाहरण दिइएको ।'],
      ['Proposed investigation-adjudication separation and mandatory reasoning checklists.', 'अनुसन्धान–निर्णय पृथकीकरण र तर्क चेकलिस्ट सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2479',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Constitutional Bench (Art. 137) — Severability & Doctrine of Eclipse',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Bench Doctrines: *Severability* vs *Eclipse* Under Article 133/137',
      question:
        'When an Act passed by Parliament or a Province contains one unconstitutional clause inside an otherwise valid statute, explain how the Supreme Court applies *Severability* and *Doctrine of Eclipse* under Article 133(1).',
      introduction:
        'Constitutional judicial review invalidates inconsistent statutory provisions cleanly while avoiding unnecessary legislative vacuums.',
      sections: [
        [
          '1. Doctrine of Severability (*Prithakkaran Siddhanta*)',
          'If the invalid clause can be surgically removed without destroying the statute’s core legislative intent, the Court strikes down *only* that bad provision—saving the rest of the Act.',
        ],
        [
          '2. Doctrine of Eclipse (*Grahan Siddhanta*)',
          'Pre-constitutional laws inconsistent with new Fundamental Rights are not physically erased; they fall dormant (*eclipsed*) and can revive if a later constitutional amendment cures the clash.',
        ],
      ],
      conclusion:
        'Surgical severability and eclipse doctrines preserve democratic statutory stability while keeping the Constitution supreme (Article 1).',
    },
    ne: {
      title: 'संवैधानिक इजलासका सिद्धान्त: पृथक्कीकरण (Severability) र ग्रहण (Eclipse) सिद्धान्त',
      question:
        'ऐनको एउटा दफा मात्र संविधानसँग बाझिएमा पूरै ऐन खारेज नगरी सर्वोच्च अदालतले प्रयोग गर्ने पृथक्कीकरण र ग्रहण सिद्धान्त धारा १ तथा १३३ का आधारमा स्पष्ट पार्नुहोस् ।',
      introduction:
        'संवैधानिक सर्वोच्चता जोगाउँदै विधायिकी शून्यता आउन नदिन सर्वोच्च अदालतले न्यायिक संयमका यी सूक्ष्म सिद्धान्त प्रयोग गर्दछ ।',
      sections: [
        [
          '१. पृथक्कीकरणको सिद्धान्त (Severability)',
          'संविधानसँग बाझिएको अंश हटाउँदा पनि बाँकी ऐनको मूल उद्देश्य र स्वरूप जीवित रहन्छ भने अदालतले **बाझिएको दफा मात्र बदर** गरी बाँकी ऐन जोगाउँछ ।',
        ],
        [
          '२. ग्रहणको सिद्धान्त (Eclipse)',
          'नयाँ संविधान बन्नुअघिको कानुन मौलिक हकसँग बाझिएमा पूरै नष्ट नभई **निष्क्रिय (ग्रहण लागेको)** रहन्छ र भविष्यमा संविधान संशोधन भई मिलेमा पुनः सक्रिय हुन सक्छ ।',
        ],
      ],
      conclusion:
        'पृथक्कीकरण र ग्रहण सिद्धान्तले संविधानको सर्वोच्चता र संसदीय कानुनी स्थिरताबीच परिपक्व सन्तुलन कायम गर्दछ ।',
    },
    rubric: [
      ['Distinguished surgical Severability from dormant-law Eclipse accurately.', 'पृथक्कीकरण र ग्रहण सिद्धान्तको भेद सटीक रूपमा लेखिएको ।'],
      ['Connected both to Article 1 supremacy and Article 133/137 review.', 'धारा १ र १३३/१३७ न्यायिक पुनरावलोकनसँग जोडिएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2480',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Comparative Fiscal Federalism — VAT & Excise Sharing Assignment',
    sourcePath: FED_PDF,
    en: {
      title: 'Evaluating Nepal’s 70:15:15 Domestic VAT & Excise Revenue-Sharing Design',
      question:
        'Unlike India’s Dual GST or Canada’s provincial sales taxes, Nepal centralizes VAT and internal Excise collection via the Federal IRD, sharing net pools 70% Federal, 15% Provincial, and 15% Local. Evaluate this design comparatively.',
      introduction:
        'Centralized VAT collection avoids inter-state border checkpoints, yet the 70:15:15 formula faces intense subnational pressure for rebalancing.',
      sections: [
        [
          '1. Strengths Over Decentralized Sales Taxes',
          'Single national VAT administration preserves Nepal’s unified internal market, avoids cascading subnational tariffs, and prevents poor hill provinces from losing tax bases to border customs towns (*Birgunj/Biratnagar*).',
        ],
        [
          '2. Stress Points & Comparative Fixes',
          'Import-stage VAT dominates Nepal’s treasury yet sits outside the 70:15:15 domestic-VAT sharing pool, fueling provincial fiscal resentment.',
          'Reform options: Gradually expand **Total VAT/Excise Divisible Pool transparency**, shift subnational shares toward **65:20:15** matching actual devolved school/hospital payroll liabilities, and mirror **India’s GST Council** cooperative voting for tariff changes.',
        ],
      ],
      conclusion:
        'Preserving unified IRD collection while widening the divisible pool and creating a cooperative Federal–Provincial Tax Council strengthens fiscal trust.',
    },
    ne: {
      title: 'मूल्य अभिवृद्धि कर (VAT) र अन्तःशुल्क बाँडफाँड (७०:१५:१५) को तुलनात्मक मूल्याङ्कन',
      question:
        'भारतको दोहोरो GST वा क्यानडाको प्रान्तीय बिक्री करको तुलनामा नेपालको एकल सङ्घीय कर सङ्कलन र ७०:१५:१५ आन्तरिक VAT/अन्तःशुल्क बाँडफाँड प्रणालीका सबल र दुर्बल पक्ष विश्लेषण गर्नुहोस् ।',
      introduction:
        'एकल सङ्घीय कर प्रशासनले आन्तरिक बजार र भन्सार एकरूपता जोगाए पनि बाँडफाँडको दायरा र अनुपातबारे प्रदेश–स्थानीय असन्तुष्टि बढ्दो छ ।',
      sections: [
        [
          '१. एकीकृत सङ्कलनका फाइदा',
          'क्यानडा वा पुराना प्रान्तीय कर जस्तो अन्तर–प्रदेश भन्सार अवरोध नआउनु र वीरगञ्ज–विराटनगर जस्ता भन्सार नाकाबाहेकका पहाडी प्रदेशले समेत हिस्सा पाउनु सकारात्मक पक्ष हुन् ।',
        ],
        [
          '२. कमजोरी र तुलनात्मक सुधार',
          'आयात बिन्दुको VAT विभाज्य कोषमा नसमेटिँदा र ७०% केन्द्रमै रहँदा विद्यालय–अस्पतालको दायित्व बोकेका प्रदेश–स्थानीय तहको हिस्सा साँघुरिएको छ ।',
          'भारतको **GST काउन्सिल** जस्तै कर दरमा साझा परामर्श संयन्त्र र वास्तविक दायित्वअनुसार विभाज्य कोष अनुपात पुनरावलोकन गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'एकीकृत सङ्कलन कायम राख्दै फराकिलो विभाज्य कोष र साझा कर परिषद् बनाउँदा नेपालको वित्तीय सङ्घीयता परिपक्व बन्दछ ।',
    },
    rubric: [
      ['Compared unified IRD collection against dual GST/provincial sales tax distortions.', 'भारत/क्यानडासँग तुलनात्मक बजार एकता र प्रशासनिक लाभ देखाइएको ।'],
      ['Critiqued import-VAT exclusion and proposed cooperative Council plus ratio review.', 'आयात VAT बाहिर रहेको पक्ष र साझा कर परिषद् सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2481',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Constitution Articles 76 & 77 — Hung Parliament & Caretaker Limits',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Conventions for Caretaker Governments & Hung Coalitions Under Articles 76–77',
      question:
        'Repeated Supreme Court rulings against hasty House dissolutions and caretaker midnight appointments highlighted sharp gaps in Nepal’s constitutional conventions under Articles 76–77. Codify strict caretaker governance norms.',
      introduction:
        'Coalition instability routinely forces Caretaker Prime Ministers (*Kamchalau Sarkar*) into office for months, tempting outgoing cabinets into parting favors.',
      sections: [
        [
          '1. Constitutional Abuses Under Caretaker Tenure',
          'Defeated or resigned cabinets under Art. 77(3) continue making ambassadorial nominations, big capital reallocations, and secretary transfers without House confidence.',
        ],
        [
          '2. Binding Caretaker Governance Charter',
          'Enact an **Article 77 Caretaker Conduct Law** restricting outgoing governments strictly to **routine payroll and emergency disaster response**, barring policy decrees, ambassadorial picks, and non-budgeted transfers.',
          'Enforce Article 76 sequential coalition formation exhaustively (*76(2) → 76(3) → 76(5)*) before any premature dissolution under Art. 76(7).',
        ],
      ],
      conclusion:
        'Statutory caretaker restraint rules keep lame-duck cabinets from mortgaging incoming governments’ budgets and diplomatic posts.',
    },
    ne: {
      title: 'त्रिशङ्कु संसद् र कामचलाउ सरकार (धारा ७६–७७) को संवैधानिक मर्यादा र सीमा',
      question:
        'संसद्को विश्वास गुमाएको वा राजीनामा दिएको कामचलाउ सरकार (*Kamchalau*) ले राजदूत नियुक्ति, रकमान्तर र सचिव सरुवा गर्ने विकृति रोक्न धारा ७६–७७ को आलोकमा स्पष्ट आचारसंहिता लेख्नुहोस् ।',
      introduction:
        'त्रिशङ्कु संसद्को अभ्यासमा कामचलाउ सरकारको नैतिक सीमा स्पष्ट कानुनमा नबाँधिँदा संवैधानिक मर्यादा उल्लङ्घन हुने गरेको छ ।',
      sections: [
        [
          '१. कामचलाउ सरकारका दुरुपयोग',
          'संसद्को विश्वास नरहेको अवस्थामा दीर्घकालीन नीति, गैर–बजेटरी रकमान्तर र संवैधानिक/कूटनीतिक सिफारिस गर्नु संसदीय उत्तरदायित्वको मर्म विपरीत हो ।',
        ],
        [
          '२. बाध्यकारी कामचलाउ मर्यादा कानुन',
          'धारा ७७(३) अन्तर्गतको सरकारलाई **नियमित तलब–भत्ता र आकस्मिक विपद् उद्धारमा मात्र सीमित** गरी नीतिगत निर्णय, सरुवा र नियुक्ति पूर्णतः निषेध गर्ने ऐन बनाइनुपर्छ ।',
          'धारा ७६(२), (३) र (५) का सबै विकल्प इमानदारीपूर्वक परीक्षण नगरी विघटन गर्न नपाइने सर्वोच्च नजिरको कडा पालना गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बाध्यकारी कामचलाउ आचारसंहिताले सत्ता बहिर्गमनको घडीमा राज्य स्रोत र नियुक्तिमा हुने अनावश्यक चलखेल रोक्दछ ।',
    },
    rubric: [
      ['Exposed caretaker abuse of appointments/transfers under Art. 77(3).', 'कामचलाउ सरकारबाट हुने नियुक्ति र रकमान्तर विकृति देखाइएको ।'],
      ['Codified routine-plus-emergency caretaker ceiling and Art. 76 sequential compliance.', 'नियमित–विपद् सीमा र धारा ७६ क्रमिक पालना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2482',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Cross-Border Digital Services Taxation (DST) & E-Commerce Governance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Implementing Nepal’s 2% Digital Services Tax (DST) & VAT on Foreign Tech Platforms',
      question:
        'Global social-media ad networks, streaming giants, and cloud vendors earn millions from Nepali users without physical branch offices. Assess administrative challenges in enforcing Nepal’s Digital Services Tax and VAT registration.',
      introduction:
        'Traditional "permanent establishment" corporate tax rules miss cross-border digital ad and SaaS revenues entirely.',
      sections: [
        [
          '1. Compliance & Enforcement Hurdles',
          'Non-resident platforms resist local PAN registration, while routing forex via dollar cards and offshore intermediaries leaks VAT.',
        ],
        [
          '2. Simplified One-Portal Non-Resident Registration & Payment Withholding',
          'Streamline IRD’s **Non-Resident Electronic VAT/DST Portal** with frictionless quarterly dollar remittance, paired with **NRB Card-Gateway Automated 2%–13% Withholding** on unregistered foreign SaaS/ad merchants.',
        ],
      ],
      conclusion:
        'Easy non-resident filing portals backed by automated NRB payment-gateway withholding bring global Big Tech fairly into Nepal’s tax net.',
    },
    ne: {
      title: 'विदेशी डिजिटल प्लेटफर्ममा २% डिजिटल सेवा कर (DST) र कर प्रशासन चुनौती',
      question:
        'भौतिक कार्यालयबिना नेपाली बजारबाट विज्ञापन र क्लाउड सेवामार्फत करोडौँ कमाउने विदेशी टेक प्लेटफर्मबाट डिजिटल सेवा कर र VAT असुल्ने व्यावहारिक प्रशासनिक उपाय लेख्नुहोस् ।',
      introduction:
        'भौतिक उपस्थितिमा आधारित परम्परागत कर प्रणालीले सीमापार डिजिटल अर्थतन्त्रको आयलाई समेट्न नसक्दा डिजिटल कर अपरिहार्य भएको छ ।',
      sections: [
        [
          '१. कर असुलीका चुनौती',
          'विदेशी कम्पनी स्थानीय कर दर्तामा अनिच्छुक हुनु र डलर कार्डमार्फत हुने सानो–सानो भुक्तानी ट्र्याक नहुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. सरल गैर–आवासीय पोर्टल र भुक्तानी विथहोल्डिङ',
          'आन्तरिक राजस्वको **गैर–आवासीय अनलाइन कर पोर्टल** सरल बनाउँदै दर्ता नहुने विदेशी डिजिटल विक्रेताको डलर कार्ड/पेमेन्ट गेटवे भुक्तानीमै **बैंक स्तरबाट स्वचालित कर कट्टा (Withholding)** गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सरल अनलाइन दर्ता र भुक्तानी गेटवे स्तरको स्वचालित कर कट्टाले विदेशी डिजिटल प्लेटफर्मलाई न्यायपूर्ण कर दायरामा ल्याउँछ ।',
    },
    rubric: [
      ['Identified lack of physical establishment and fragmented card/forex tax leakage.', 'भौतिक कार्यालय अभाव र कार्ड भुक्तानी चुहावट देखाइएको ।'],
      ['Proposed simplified non-resident e-portal plus automated bank gateway withholding.', 'सरल अनलाइन पोर्टल र पेमेन्ट गेटवे कर कट्टा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2483',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'UN Convention Against Corruption (UNCAC) — Nepal’s Implementation Gaps',
    sourcePath: CORR_PDF,
    en: {
      title: 'Closing Nepal’s Implementation Gaps Under the UN Convention Against Corruption (UNCAC)',
      question:
        'Nepal ratified UNCAC in 2011, yet domestic laws still lag global standards on private-sector bribery, foreign public-official bribery, and whistleblower shields. Highlight priority UNCAC reforms.',
      introduction:
        'UNCAC requires signatories to close not just public ministerial graft, but private corporate kickbacks and transnational asset recovery.',
      sections: [
        [
          '1. Major Statutory Gaps',
          'Nepal’s CIAA jurisdiction remains confined primarily to *public officeholders*, leaving private corporate/bank procurement bribery, conflict-of-interest disclosure gaps, and foreign bribery under-regulated.',
        ],
        [
          '2. Priority Legal Harmonization',
          'Criminalize **Private-Sector Bribery & Illicit Enrichment** comprehensively, enact standalone **Conflict-of-Interest & Whistleblower Protection Acts**, and strip statute-of-limitations hurdles blocking stolen-asset recovery abroad.',
        ],
      ],
      conclusion:
        'Extending anti-bribery teeth into private procurement and enacting Conflict-of-Interest laws fulfills Nepal’s binding UNCAC treaty commitments.',
    },
    ne: {
      title: 'भ्रष्टाचार विरुद्धको संयुक्त राष्ट्रसंघीय महासन्धि (UNCAC) कार्यान्वयनमा नेपालका कानुनी खाडल',
      question:
        'नेपालले UNCAC अनुमोदन गरिसक्दा पनि निजी क्षेत्रको घुसखोरी, स्वार्थको द्वन्द्व र सूचक संरक्षणमा अझै कानुनी अधुरोपन छ । प्राथमिकताका कानुनी सुधार लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक पदमा सीमित भ्रष्टाचार निवारण कानुनले आधुनिक निजी–बैंकिङ क्षेत्रको घुस र सीमापार सम्पत्ति फिर्ती समेट्न सकेको छैन ।',
      sections: [
        [
          '१. विद्यमान कानुनी खाडल',
          'अख्तियारको क्षेत्राधिकार सरकारी निकायमा सीमित हुँदा निजी–कर्पोरेट घुसखोरी, विदेशी अधिकारीलाई दिइने घुस र स्वार्थको द्वन्द्व नियमन कमजोर छ ।',
        ],
        [
          '२. प्राथमिकताका कानुनी सुधार',
          '**निजी तथा बैंकिङ क्षेत्रको घुसखोरी र अकुत सम्पत्ति** लाई कडा अपराध मानी छुट्टै **स्वार्थको द्वन्द्व निवारण ऐन तथा सूचक संरक्षण ऐन** जारी गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'निजी क्षेत्र भ्रष्टाचार निषेध र स्वार्थ द्वन्द्व ऐनले नेपालको आन्तरिक सुशासनसँगै UNCAC दायित्व पूरा गर्दछ ।',
    },
    rubric: [
      ['Pinpointed public-only CIAA limits missing private bribery and CoI statutes.', 'सार्वजनिक–सीमित अख्तियार र निजी/स्वार्थ–द्वन्द्व कानुन अभाव देखाइएको ।'],
      ['Recommended criminalizing private bribery plus enacting CoI and whistleblower laws.', 'निजी घुसखोरी दण्ड र स्वार्थ–द्वन्द्व/सूचक संरक्षण ऐन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2484',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Post-LDC Aid Governance — Concessional Debt vs Grants Management',
    sourcePath: FIN_PDF,
    en: {
      title: 'Governing Foreign Aid & Debt Sustainability as Nepal Transitions Out of LDC Status',
      question:
        'Graduating from Least Developed Country (LDC) status shifts external development finance from pure grants toward blended concessional loans and commercial bonds. How must Nepal reform public debt governance?',
      introduction:
        'As grant ratios shrink below 15%, borrowing for unproductive airport terminals or idle buildings threatens macro-fiscal sovereignty.',
      sections: [
        [
          '1. Rising Debt-Service Risk',
          'Rapid growth in external and domestic public debt (> 42% of GDP) alongside low capital-project returns compresses education and health budgets.',
        ],
        [
          '2. Strict Debt-Productivity & PDMO Rules',
          'Empower the **Public Debt Management Office (PDMO)** to veto foreign loans whose **Economic Internal Rate of Return (EIRR)** falls below borrowing cost, mandate **Project-Completion Readiness** prior to loan signing (*ending idle commitment fees*), and align blended green finance strictly to hydro/transmission export earners.',
        ],
      ],
      conclusion:
        'Restricting loans strictly to high-EIRR export or productivity assets shields post-LDC Nepal from external debt distress.',
    },
    ne: {
      title: 'LDC स्तरोन्नतिपछिको वैदेशिक सहायता र सार्वजनिक ऋण व्यवस्थापन सुशासन',
      question:
        'अतिकम विकसित राष्ट्रबाट स्तरोन्नति हुँदै जाँदा निःशुल्क अनुदान घटेर सहुलियत तथा व्यावसायिक ऋणको हिस्सा बढ्ने परिप्रेक्ष्यमा ऋण–दिगोपन जोगाउने उपाय लेख्नुहोस् ।',
      introduction:
        'बढ्दो ऋण–GDP अनुपातबीच अनुत्पादक पूर्वाधारमा विदेशी ऋण थुपारिए भावी पुस्तामाथि गम्भीर वित्तीय सङ्कट आइपर्न सक्दछ ।',
      sections: [
        [
          '१. ऋण–भुक्तानी चापको जोखिम',
          'प्रोजेक्ट तयारीबिना ऋण सम्झौता गर्दा लाग्ने प्रतिबद्धता शुल्क (*Commitment Fee*) र कम प्रतिफलका परियोजनाले साँवा–ब्याज तिर्ने क्षमता कमजोर पार्दछ ।',
        ],
        [
          '२. PDMO कडाइ र प्रतिफल–आधारित ऋण नियम',
          '**सार्वजनिक ऋण व्यवस्थापन कार्यालय (PDMO)** ले आर्थिक प्रतिफल दर (EIRR) ऋण लागतभन्दा कम भएका प्रस्ताव अस्वीकार गरी **पूर्ण पूर्व–तयारी (जग्गा/EIA) सकिएपछि मात्र ऋण सम्झौता** गर्ने नियम लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'उच्च आर्थिक प्रतिफल र पूर्ण पूर्व–तयारी सर्तले वैदेशिक ऋणलाई बोझ होइन आत्मनिर्भर समृद्धिको माध्यम बनाउँछ ।',
    },
    rubric: [
      ['Noted grant-to-loan shift post-LDC and idle loan commitment-fee waste.', 'अनुदान घटेर ऋण बढ्ने र पूर्व–तयारीबिनाको प्रतिबद्धता शुल्क देखाइएको ।'],
      ['Proposed PDMO EIRR vetoes and readiness-before-signing safeguards.', 'PDMO बाट EIRR परीक्षण र पूर्व–तयारी सर्त सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2485',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Delegated Legislation Scrutiny — *Niyamawali* & *Karyavidhi* Overreach',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reining in Executive Overreach Inside Delegated Legislation (*Niyamawali* & *Karyavidhi*)',
      question:
        'While Parliament debates statutes carefully, ministries routinely insert unauthorized fees, jail penalties, or licensing monopolies quietly inside Cabinet *Niyamawalis* and ministerial *Karyavidhis* (*executive lawmaking*). Propose parliamentary checks.',
      introduction:
        'Delegated legislation enables technical flexibility, yet unchecked ministry rule-writing hollows out Parliament’s constitutional monopoly on taxation and liberty limits.',
      sections: [
        [
          '1. Constitutional Hazards of Unchecked *Karyavidhis*',
          'Ministries invent non-statutory taxes/charges via *Nirdeshikas*, create discretionary subsidy boards bypassing Red Book accountability, and delay publishing rules until years after Acts pass.',
        ],
        [
          '2. Binding Delegated Legislation Controls',
          'Strengthen Parliament’s **Delegated Legislation & Government Assurances Committee** with independent legal drafters empowered to **annul *ultra vires* ministerial rules within 45 days of Gazette tabling**.',
          'Ban **taxes, fines, or arrest powers inside subordinate rules** (*requiring explicit parent Act authority*).',
          'Require **single unified Gazette + Law Commission digital consolidation** with mandatory sunset on archaic uncodified *Karyavidhis*.',
        ],
      ],
      conclusion:
        '45-day parliamentary disallowance vetoes and strict bans on non-statutory levies restore democratic supremacy over ministry *Karyavidhis*.',
    },
    ne: {
      title: 'प्रत्यायोजित विधायन (नियमावली/कार्यविधि) को कार्यकारी अतिक्रमण र संसदीय नियन्त्रण',
      question:
        'संसद्ले बनाएको मूल ऐनविपरीत मन्त्रालयहरूले नियमावली, निर्देशिका र कार्यविधिमार्फत नयाँ कर, दण्ड वा तजबिजी बोर्ड थप्ने ‘प्रत्यायोजित विधायन अतिक्रमण’ रोक्ने संसदीय उपाय लेख्नुहोस् ।',
      introduction:
        'प्राविधिक विवरण पूरा गर्न दिइएको प्रत्यायोजित अधिकारको दुरुपयोग गरी कार्यपालिकाले समानान्तर कानुन बनाउनु संवैधानिक शक्ति पृथकीकरण विपरीत हो ।',
      sections: [
        [
          '१. कार्यविधि अतिक्रमणका रूप',
          'मूल ऐनमा नभएको शुल्क/दण्ड कार्यविधिमा राख्नु, ऐन बनेको वर्षौँसम्म नियमावली नबनाउनु र संसदीय जाँचबिना राजपत्रमा प्रकाशित हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. बाध्यकारी संसदीय नियन्त्रण',
          'संसद्को **प्रत्यायोजित व्यवस्थापन समिति** लाई राजपत्रमा प्रकाशित नियम **४५ दिनभित्र ऐनविपरीत पाइए बदर (Disallowance) गर्ने** अधिकार दिइनुपर्छ ।',
          'नियमावली/निर्देशिकाबाट **कर र दण्ड तोक्न पूर्ण निषेध** गर्दै सबै कार्यविधि कानुन आयोगको डिजिटल पोर्टलमा समेकित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        '४५ दिने संसदीय अस्वीकार अधिकार र कर/दण्ड निषेधले प्रत्यायोजित विधायनलाई मूल ऐनको मर्यादाभित्र राख्दछ ।',
    },
    rubric: [
      ['Exposed unauthorized levies/penalties hidden inside ministerial Karyavidhis.', 'कार्यविधिमा लुकाइने अवैध शुल्क र दण्डको समस्या देखाइएको ।'],
      ['Proposed 45-day parliamentary disallowance veto and strict ultra-vires tax bans.', '४५ दिने संसदीय बदर अधिकार र कर/दण्ड निषेध सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2486',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Doctrine of Ultra Vires — Substantive vs Procedural Administrative Excess',
    sourcePath: GG_PDF,
    en: {
      title: 'Applying Substantive & Procedural *Ultra Vires* Principles to Guard Ministerial Orders',
      question:
        'Distinguish between *Substantive Ultra Vires* and *Procedural Ultra Vires* using concrete examples from Nepali licensing, tax, or municipal governance.',
      introduction:
        'Whenever an authority exceeds statutory power boundaries (*beyond powers*), courts declare the action legally void *ab initio*.',
      sections: [
        [
          '1. Substantive vs Procedural Ultra Vires',
          '**Substantive Ultra Vires**: Acting outside statutory power altogether—such as a Ward Chair arresting a debtor or a municipality levying import customs.',
          '**Procedural Ultra Vires**: Holding power in law, yet ignoring mandatory steps—such as canceling a tender without required 7-day notice or missing quorum.',
        ],
        [
          '2. Pre-Issuance Legal Vetting',
          'Mandatory Section-citation headers on every ministerial notice prevent both substantive overreach and fatal procedural defects.',
        ],
      ],
      conclusion:
        'Checking both *statutory authority* and *mandatory steps* before signing protects administrative orders from instant judicial voiding.',
    },
    ne: {
      title: 'अधिकारबाहिर (Ultra Vires): सारवान् र प्रक्रियागत अधिकार अतिक्रमणको भेद',
      question:
        'नेपाली कर, स्थानीय तह र इजाजत प्रशासनको उदाहरणसहित सारवान् अधिकारबाहिर (Substantive Ultra Vires) र प्रक्रियागत अधिकारबाहिर (Procedural Ultra Vires) बीचको अन्तर स्पष्ट पार्नुहोस् ।',
      introduction:
        'प्रशासनिक अधिकारीसँग कानुनले दिएको क्षेत्र र विधिभित्र मात्र निर्णय गर्ने वैधता हुन्छ; सीमा नाघ्नासाथ निर्णय शून्य ठहरिन्छ ।',
      sections: [
        [
          '१. सारवान् र प्रक्रियागत अधिकारबाहिरको भिन्नता',
          '**सारवान् Ultra Vires**: कानुनले नै नदिएको अधिकार प्रयोग गर्नु (जस्तै वडाले थुना आदेश दिनु वा नगरपालिकाले भन्सार कर लगाउनु); **प्रक्रियागत Ultra Vires**: अधिकार भए पनि अनिवार्य कार्यविधि छुटाउनु (जस्तै म्याद सूचना वा गणपूरक सङ्ख्याबिना ठेक्का रद्द गर्नु) ।',
        ],
        [
          '२. पूर्व–कानुनी जाँच',
          'प्रत्येक आदेशमा स्पष्ट ऐन–दफा उद्धरण र कार्यविधि चेकलिस्ट अनिवार्य गर्नाले दुवै त्रुटि रोकिन्छ ।',
        ],
      ],
      conclusion:
        '‘अधिकार छ कि छैन’ र ‘विधि पुग्यो कि पुगेन’ भन्ने दोहोरो जाँचले प्रशासनिक निर्णयलाई अदालती बदरबाट जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished Substantive vs Procedural Ultra Vires with accurate Nepal examples.', 'सारवान् र प्रक्रियागत अल्ट्रा भाइरेसको सटीक उदाहरणसहित भेद देखाइएको ।'],
      ['Recommended pre-signature statutory-section and procedure checklists.', 'हस्ताक्षरपूर्व दफा र कार्यविधि जाँच सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2487',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Public Interest Litigation (Art. 133) — Balancing Access & Frivolous Abuse',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Frivolous PIL Abuse While Preserving Public Interest Justice Under Article 133',
      question:
        'Expanding *locus standi* through Public Interest Litigation (PIL) delivered landmark wins on environment and inclusion—yet rival contractors and publicity seekers increasingly file stay-order PILs to halt highways. How should courts balance both?',
      introduction:
        'Article 133 empowers any Nepali citizen to defend public rights, demanding judicial filters against disguised commercial sabotage.',
      sections: [
        [
          '1. Rival-Proxy PIL Misuse',
          'Losing tender bidders finance proxy "public petitioners" seeking interim stay orders that stall bridges for years.',
        ],
        [
          '2. Bona Fide Screening & Cost Penalties',
          'Mandate **Sworn Conflict-of-Interest Disclosures** in PIL filings, prioritize **7-day Preliminary Maintainability Hearings** before issuing stays on infrastructure, and levy **exemplary compensatory costs** on proven blackmail or rival-funded petitioners.',
        ],
      ],
      conclusion:
        'Strict preliminary conflict screens and exemplary costs deter tender-sabotage PILs while keeping court doors wide open for genuine human-rights advocates.',
    },
    ne: {
      title: 'सार्वजनिक सरोकारको रिट (PIL): न्यायिक पहुँच संरक्षण र व्यावसायिक दुरुपयोग नियन्त्रण',
      question:
        'हकदैयाको फराकिलो व्याख्याले वातावरण र समावेशितामा ऐतिहासिक न्याय दिलाए पनि प्रतिस्पर्धी ठेकेदार वा प्रचारका लागि दायर हुने नक्कली PIL ले विकास रोकेको छ । सन्तुलन कसरी मिलाउने ? लेख्नुहोस् ।',
      introduction:
        'धारा १३३ को सार्वजनिक सरोकार क्षेत्राधिकार सीमान्तकृतको रक्षक हो, व्यापारिक बार्गेनिङ वा आयोजना अड्काउने हतियार बन्नु हुँदैन ।',
      sections: [
        [
          '१. छद्म रिटको दुरुपयोग',
          'बोलपत्र हारेका पक्षले अरूको नामबाट छद्म रिट हाली अन्तरिम आदेशमार्फत पुल र सडक वर्षौँ अड्काउने प्रवृत्ति देखिएको छ ।',
        ],
        [
          '२. प्रारम्भिक छानबिन र क्षतिपूर्ति जरिवाना',
          'PIL दायर गर्दा **स्वार्थ–नबाझिएको स्वघोषणा**, विकास आयोजनामा अन्तरिम आदेशअघि **७ दिने प्रारम्भिक सुनुवाइ** र नियतवश बार्गेनिङ वा छद्म रिट प्रमाणित भए **भारित क्षतिपूर्ति जरिवाना** लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रारम्भिक स्वार्थ जाँच र दुरुपयोगमा कडा जरिवानाले वास्तविक जनहितकारी न्यायलाई मात्र प्रोत्साहन गर्दछ ।',
    },
    rubric: [
      ['Balanced genuine PIL human-rights milestones against proxy bid-stay sabotage.', 'वास्तविक PIL उपलब्धि र छद्म रिट दुरुपयोगबीच सन्तुलन देखाइएको ।'],
      ['Proposed sworn CoI disclosures, 7-day preliminary hearings, and exemplary costs.', 'स्वार्थ स्वघोषणा, ७ दिने सुनुवाइ र क्षतिपूर्ति जरिवाना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2488',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Constitutional Tort Liability — Compensating Unlawful Detention & Demolition',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforcing Personal *Constitutional Tort* Liability for Unlawful Detention & Bulldozing',
      question:
        'When police hold an innocent person beyond 24 hours without judicial remand (Art. 20) or a mayor bulldozes a lawful home without due notice, taxpayers currently foot the bill—if any compensation is ever paid. Explain *Constitutional Tort* accountability.',
      introduction:
        'Rights remain hollow parchment if state officials violate Fundamental Rights with zero personal financial consequence.',
      sections: [
        [
          '1. Moral Hazard of Zero Personal Cost',
          'Simply quashing an illegal demolition order years later does not rebuild a demolished family shop nor deter future arbitrary power.',
        ],
        [
          '2. Personal Salary Recovery & Tort Damages',
          'Empower High/Supreme Courts under Art. 133/144 to award immediate **Public-Law Constitutional Tort Damages** recovered *proportionally* from the errant official’s personal salary/pension whenever willful malice is proven.',
        ],
      ],
      conclusion:
        'Recovering proven willful damages from abusive officers—rather than taxpayers—instills instant constitutional discipline.',
    },
    ne: {
      title: 'गैरकानुनी थुना र डोजर आतङ्कमा संवैधानिक क्षतिपूर्ति (Constitutional Tort) उत्तरदायित्व',
      question:
        '२४ घण्टाभन्दा बढी गैरकानुनी थुनामा राख्ने वा बिना सूचना घर भत्काउने अधिकारीलाई व्यक्तिगत आर्थिक दायित्व नलाग्दा स्वेच्छाचारिता बढेको छ । संवैधानिक अपकृत्य (Constitutional Tort) दायित्व स्पष्ट पार्नुहोस् ।',
      introduction:
        'अधिकारीले मौलिक हक मिच्ने तर क्षतिपूर्ति राज्यको ढुकुटीबाट तिर्नुपर्ने र दोषी कर्मचारी निर्दोष झैँ जोगिने व्यवस्थाले दण्डहीनता बढाउँछ ।',
      sections: [
        [
          '१. व्यक्तिगत दायित्व अभावको जोखिम',
          'वर्षौँपछि आदेश बदर हुँदा भत्किएको पसल वा गुमेको स्वतन्त्रता फिर्ता आउँदैन र गलत आदेश दिने अधिकारीलाई कुनै पीडा महसुस हुँदैन ।',
        ],
        [
          '२. दोषी अधिकारीको तलब/पेन्सनबाट क्षतिपूर्ति असुली',
          'बदनियतपूर्ण मौलिक हक हनन प्रमाणित भए अदालतले तत्काल **सार्वजनिक कानुनी क्षतिपूर्ति** दिलाई त्यसको निश्चित अंश **दोषी कर्मचारी/पदाधिकारीको तलब वा पेन्सनबाटै कट्टा** गर्ने नियम कडा गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बदनियतपूर्ण हक हननमा व्यक्तिगत तलब–पेन्सन कट्टाको नियमले कानुनी राज्य र नागरिक सुरक्षाको बलियो रक्षा गर्दछ ।',
    },
    rubric: [
      ['Critiqued treasury-only payouts leaving willful rights violators unscathed.', 'राज्यकोषबाट मात्र क्षतिपूर्ति हुँदा दोषी नडराउने देखाइएको ।'],
      ['Recommended public-law tort damages recovered proportionally from personal pay.', 'बदनियतमा तलब/पेन्सनबाट व्यक्तिगत असुली सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2489',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'National Assembly (Art. 86) — Making the Upper House a True House of Provinces',
    sourcePath: CONST_PDF,
    en: {
      title: 'Strengthening Nepal’s National Assembly (*Rastriya Sabha*) as a Revising & Federal Chamber',
      question:
        'Conceived under Article 86 as a permanent 59-member revising chamber representing provinces, the National Assembly often mirrors partisan Lower House whips and lacks veto leverage over federal–provincial laws. Assess comparative reforms.',
      introduction:
        'Federal upper chambers like the US Senate, German *Bundesrat*, or India’s *Rajya Sabha* guard provincial autonomy and slow populist haste.',
      sections: [
        [
          '1. Constitutional & Political Limitations',
          'Equal 8-member-per-province seat apportionment ignores huge population disparities (Madhesh vs Karnali), while central party whips override provincial perspectives.',
          'Under Art. 111, the House of Representatives can bypass National Assembly amendments to ordinary bills easily—even on Schedule 7/9 concurrent laws affecting provinces directly.',
        ],
        [
          '2. Comparative Federalist Upgrades',
          'Reserve **Explicit Concurrent-Bill Deadlock Resolution** requiring **Joint-Sitting Supermajority or Provincial Consultation** before overriding *Rastriya Sabha* rejections on federalism matters.',
          'Prohibit **party whip expulsion** inside the Upper House on non-money federalism bills, enabling cross-party provincial caucuses (*modeled partly on German Bundesrat coordination*).',
        ],
      ],
      conclusion:
        'Relaxing party whips on federalism bills and requiring real concurrence on Schedule 7/9 legislation elevates the *Rastriya Sabha* into an authentic guardian of provinces.',
    },
    ne: {
      title: 'राष्ट्रिय सभा (धारा ८६) लाई सङ्घीयता र प्रदेश हितको वास्तविक संरक्षक सदन बनाउने सुधार',
      question:
        'स्थायी तथा परिपक्व सदनका रूपमा परिकल्पित राष्ट्रिय सभा दलको ह्विप र प्रतिनिधि सभाको छायामा परेको विश्लेषण गरिन्छ । तुलनात्मक सङ्घीयताका आधारमा राष्ट्रिय सभालाई सशक्त बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'जर्मनीको बुन्डेस्राट वा भारतको राज्यसभा झैँ नेपालको राष्ट्रिय सभाले हतारो विधायन सच्याउने र प्रदेशको अधिकार रक्षा गर्ने भूमिका खेल्नुपर्दछ ।',
      sections: [
        [
          '१. विद्यमान संवैधानिक सीमा',
          'धारा १११ अनुसार सामान्य विधेयकमा प्रतिनिधि सभाले राष्ट्रिय सभाको संशोधन सजिलै लत्याउन सक्नु र केन्द्रीय दलको कडा ह्विपले प्रादेशिक आवाज दबिनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. तुलनात्मक सङ्घीय सुधार',
          'अनुसूची ७ र ९ जस्ता **सङ्घ–प्रदेश साझा अधिकारका विधेयकमा राष्ट्रिय सभाको असहमति संयुक्त सदनको विशेष बहुमतबिना नउल्झिने** व्यवस्था र गैर–अर्थ विधेयकमा **दलीय ह्विप खुकुलो** बनाइनुपर्छ ।',
        ],
      ],
      conclusion:
        'साझा अधिकारका विधेयकमा सशक्त सहमति अधिकार र स्वतन्त्र प्रादेशिक बहसले राष्ट्रिय सभालाई साँच्चिकै परिपक्व सङ्घीय सदन बनाउँछ ।',
    },
    rubric: [
      ['Critiqued central party whips and easy Lower House overrides under Art. 111.', 'केन्द्रीय ह्विप र धारा १११ को सहज अस्वीकार सीमा देखाइएको ।'],
      ['Compared Bundesrat/Rajya Sabha and proposed concurrent-bill concurrence upgrades.', 'तुलनात्मक सङ्घीय सदन र साझा विधेयक सहमति सुधार सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2490',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Provincial Chief (*Pradesh Pramukh*) Constitutional Boundaries (Art. 163–168)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Curbing Governor (*Pradesh Pramukh*) Discretion During Provincial Coalition Crises',
      question:
        'Recent provincial government battles saw *Pradesh Pramukhs* withholding assembly sessions, swapping Chief Ministers hurriedly, or returning bills inconsistently. Define the constitutional limits of Governor discretion.',
      introduction:
        'Under Nepal’s Westminster parliamentary design, a *Pradesh Pramukh* acts as constitutional referee—not a partisan agent of Kathmandu’s ruling coalition.',
      sections: [
        [
          '1. Constitutional Friction Areas',
          'Delayed special-session summons requested by 25% of provincial MPs (Art. 183) or selective timing on Art. 168(2) vs 168(3) government calls spark Supreme Court reversals.',
        ],
        [
          '2. Binding Objective Rules',
          'Strictly require Governors to follow **Assembly-floor majority verification** rather than palace headcounts (*S.R. Bommai* benchmark), enforce **7-day mandatory summoning** upon valid Art. 183(3) petitions, and restrict discretion strictly to clear tie-breaks.',
        ],
      ],
      conclusion:
        'Testing majorities strictly inside Provincial Assembly chambers keeps *Pradesh Pramukhs* cleanly above partisan coalition brawls.',
    },
    ne: {
      title: 'प्रदेश प्रमुखको संवैधानिक मर्यादा र सत्ता समीकरणमा तजबिजी अधिकारको सीमा',
      question:
        'पछिल्ला प्रदेश सरकार परिवर्तनमा प्रदेश प्रमुखले अधिवेशन बोलाउन ढिलाइ गर्ने वा धारा १६८ प्रयोगमा विवादित कदम चाल्ने प्रवृत्ति देखियो । प्रदेश प्रमुखको संवैधानिक सीमा स्पष्ट पार्नुहोस् ।',
      introduction:
        'संसदीय प्रणालीमा प्रदेश प्रमुख सङ्घीय सत्ताको प्रतिनिधि होइन, प्रदेश संविधानको निष्पक्ष अभिभावक र रेफ्री मात्र हुन् ।',
      sections: [
        [
          '१. विवादित क्षेत्रहरू',
          'एक–चौथाइ सांसदको मागमा विशेष अधिवेशन ढिलाइ गर्नु र प्रदेश सभाभित्र परीक्षण नगरी रातारात मुख्यमन्त्री नियुक्त वा बर्खास्त गर्नु मुख्य विवाद हुन् ।',
        ],
        [
          '२. बाध्यकारी संवैधानिक मापदण्ड',
          'बहुमतको परीक्षण **प्रदेश प्रमुखको निवासमा होइन प्रदेश सभाको फ्लोरमै** गर्ने (S.R. Bommai नजिर सरह) र धारा १८३(३) को निवेदनमा **७ दिनभित्र अनिवार्य अधिवेशन** डाक्ने बाध्यकारी नियम पालना गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सदनको फ्लोरमा बहुमत परीक्षण गर्ने निष्पक्ष अभ्यासले प्रदेश प्रमुखको संवैधानिक गरिमा र प्रदेश स्थायित्व दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Identified selective Art. 168 invocations and delayed special sessions.', 'धारा १६८ र विशेष अधिवेशन ढिलाइका विवाद स्पष्ट पारिएको ।'],
      ['Applied floor-test rule (Bommai standard) and 7-day mandatory session summoning.', 'फ्लोर–टेस्ट सिद्धान्त र ७ दिने अधिवेशन बाध्यता सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2491',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Freedom of Peaceful Assembly (Art. 17) vs Prohibitory Zones (*Nishedhagya*)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Balancing Peaceful Protest Rights (Art. 17) Against Arbitrary *Nishedhagya* Bans',
      question:
        'District Administration Offices routinely slap blanket multi-month *Nishedhagya* (prohibitory orders) over Maitighar Mandala, Singha Durbar, and city squares under Local Administration Act 2028. Assess constitutionality under Article 17.',
      introduction:
        'Blanket indefinite assembly bans turn a narrow public-order exception into permanent erasure of democratic protest space.',
      sections: [
        [
          '1. Constitutional Tension',
          'While Art. 17(2)(b) permits *reasonable restrictions* protecting public peace, perpetual six-month prohibitory decrees push peaceful demonstrators onto traffic junctions.',
        ],
        [
          '2. Time-Bounded Security Zones & Designated Civic Plazas',
          'Amend Local Administration Act 2028 to limit prohibitory orders strictly to **72-hour renewable intelligence-justified emergencies**, while protecting **designated visible Civic Protest Plazas** (like Maitighar edge) within earshot of Parliament.',
        ],
      ],
      conclusion:
        'Replacing indefinite blanket bans with visible designated protest plazas and 72-hour security checks honors both public order and peaceful dissent.',
    },
    ne: {
      title: 'शान्तिपूर्ण भेला हुने स्वतन्त्रता (धारा १७) र अनिश्चितकालीन निषेधाज्ञा (*Nishedhagya*) बीच सन्तुलन',
      question:
        'स्थानीय प्रशासन ऐन २०२८ प्रयोग गरी माइतीघर लगायत सार्वजनिक चोकमा महिनौँसम्म निषेधाज्ञा तोक्ने अभ्यास संविधानको धारा १७ सँग कत्तिको मेल खान्छ ? सन्तुलित समाधान लेख्नुहोस् ।',
      introduction:
        'मौलिक हकमाथि लगाइने मनासिब प्रतिबन्ध अस्थायी र आनुपातिक हुनुपर्दछ; अनिश्चितकालीन निषेधाज्ञाले लोकतान्त्रिक आवाज थुन्दछ ।',
      sections: [
        [
          '१. संवैधानिक तनाव',
          'महिनाँै लामो एकमुष्ट निषेधाज्ञाले शान्तिपूर्ण नागरिक प्रदर्शनलाई सडक र ट्राफिक अवरोधतर्फ धकेलेर द्वन्द्व झन् बढाउने गरेको छ ।',
        ],
        [
          '२. ७२ घण्टे सीमा र तोकिएको नागरिक प्रदर्शन स्थल',
          'निषेधाज्ञालाई ठोस सुरक्षा कारणसहित **अधिकतम ७२ घण्टे आवधिक पुनरावलोकन** मा सीमित गर्दै संसद्–मन्त्रालयको दृष्टि–सुनुवाइ पुग्ने **तोकिएको शान्तिपूर्ण प्रदर्शन स्थल** सुरक्षित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सीमित समयको सुरक्षा समीक्षा र सुरक्षित प्रदर्शन स्थलले शान्ति–सुरक्षा र नागरिक असहमतिको हक एकसाथ जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued perpetual multi-month blanket bans under Art. 17 reasonableness.', 'महिनाँै लामो निषेधाज्ञाको संवैधानिक असन्तुलन देखाइएको ।'],
      ['Proposed 72-hr intelligence-backed caps and visible civic protest plazas.', '७२ घण्टे पुनरावलोकन र तोकिएको नागरिक प्रदर्शन स्थल सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2492',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Presidential Clemency & Pardon (Art. 276) Judicial Review Boundaries',
    sourcePath: CONST_PDF,
    en: {
      title: 'Limiting Arbitrary Executive Clemency & Pardons Under Article 276',
      question:
        'Successive cabinets repeatedly use Republic Day/Constitution Day recommendations to grant presidential pardons (Art. 276) to politically connected murder convicts, triggering Supreme Court annulments (*Regal Dhakal* case). Suggest strict statutory limits.',
      introduction:
        'Constitutional mercy exists to correct rare miscarriages or reward genuine jail reformation—not erase heinous crimes for coalition arithmetic.',
      sections: [
        [
          '1. Abuse of Mercy Power',
          'Cabinet pardon recommendations bypass victim-family notice, non-remission lists under Muluki Criminal Code, and reasoned judicial criteria.',
        ],
        [
          '2. Victim Consent & Non-Pardonable Crime Shield',
          'Strictly enforce **zero executive clemency** for murder, rape, corruption, and war crimes; mandate **published reasoned Probation Board reports** and mandatory **Victim-Impact Hearing Notices** 30 days ahead of any Constitution Day remission.',
        ],
      ],
      conclusion:
        'Transparent Probation Board scoring and zero impunity for grave violent/corruption offenses protect constitutional mercy from partisan abuse.',
    },
    ne: {
      title: 'राष्ट्रपतिको आममाफी तथा सजाय मिनाहा (धारा २७६) मा कार्यकारी दुरुपयोग र न्यायिक सीमा',
      question:
        'संविधान दिवस र गणतन्त्र दिवसमा गम्भीर हत्या–अपराधका राजनीतिक दोषीलाई समेत आममाफी सिफारिस गर्दा सर्वोच्च अदालतले बदर गर्नुपरेको सन्दर्भमा धारा २७६ को पारदर्शी मापदण्ड लेख्नुहोस् ।',
      introduction:
        'संवैधानिक माफी कारागारमा साँच्चै सुधारिएका कैदी र मानवीय दयाका लागि हो, दलीय अपराधलाई उन्मुक्ति दिने राजनीतिक सौदाबाजीका लागि होइन ।',
      sections: [
        [
          '१. आममाफी अधिकारको दुरुपयोग',
          'पीडित परिवारको सुनुवाइबिना, नकारात्मक सूचीका गम्भीर अपराध र आचरण प्रमाण छलेर रातारात मन्त्रिपरिषद्बाट सिफारिस गरिनु विधिको शासन विपरीत हो ।',
        ],
        [
          '२. पीडित सूचना र कडा नकारात्मक सूची',
          'हत्या, बलात्कार, भ्रष्टाचार र गम्भीर अपराधमा **पूर्ण माफी निषेध** कडाइका साथ लागू गरी सामान्य सुधारयोग्य कैदीमा समेत **३० दिनअघि पीडित सूचना र स्वतन्त्र प्रोबेसन बोर्डको कारणयुक्त प्रतिवेदन** अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'पीडितको आवाज र वस्तुनिष्ठ प्रोबेसन मापदण्डले धारा २७६ लाई दण्डहीनताको आवरण बन्नबाट रोक्दछ ।',
    },
    rubric: [
      ['Referenced Supreme Court limits (e.g., Regal case) on partisan Cabinet pardons.', 'दलीय आममाफीमा सर्वोच्चको रोक र विधिको शासन सीमा देखाइएको ।'],
      ['Proposed zero clemency for grave/corruption crimes plus 30-day victim notices.', 'गम्भीर अपराधमा पूर्ण निषेध र ३० दिने पीडित सूचना सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2493',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Anti-Defection & Floor-Crossing Law — Party Whip vs MP Conscience',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming Nepal’s Anti-Defection Law: Party Stability vs Parliamentary Conscience',
      question:
        'Under the Political Parties Act 2073, party chiefs can expel MPs for defying whips—yet loopholes over party splits (*20% ordinance vs 40% statute*) fuel constant coalition instability and horse-trading. Balance anti-defection discipline against MP autonomy.',
      introduction:
        'Unchecked floor-crossing destroys voter mandates, yet blind whip dictatorship reduces elected MPs into speechless party puppets.',
      sections: [
        [
          '1. Twin Flaws in Current Practice',
          'Changing party-split thresholds via executive ordinances enables tailored party fractures overnight, while broad whips punish MPs even for criticizing corrupt ministerial budgets in committees.',
        ],
        [
          '2. Calibrated Anti-Defection Framework',
          'Constitutionally freeze **Party Split Thresholds at 40% Central Committee + Parliamentary Party**, banning ad-hoc split ordinances.',
          'Narrow **Defection Expulsion strictly to Confidence Votes, Money Bills, and Budget Passage**—protecting free conscience speech and committee amendments on ordinary bills (*mirroring nuanced Westminster/UK practice*).',
          'Empower the **Election Commission** with 15-day summary hearings on contested expulsions.',
        ],
      ],
      conclusion:
        'Locking 40% split barriers while freeing MPs on routine non-confidence bills stabilizes coalitions without crushing legislative debate.',
    },
    ne: {
      title: 'दल त्याग र ह्विप कानुन सुधार: सरकार स्थायित्व र सांसदको स्वतन्त्र विवेकबीच सन्तुलन',
      question:
        'दल विभाजन अध्यादेशले राजनीतिक अस्थिरता बढाउने र कडा ह्विपले सांसदलाई रबर–स्ट्याम्प बनाउने दोहोरो समस्या सुल्झाउने सन्तुलित दल–त्याग कानुनी ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'जनमतको अपमान हुने ‘हर्स–ट्रेडिङ’ रोक्न दल त्याग अनुशासन आवश्यक छ तर हरेक सामान्य विधेयकमा सांसदको मुख थुन्ने ह्विपले संसदीय बहस मार्दछ ।',
      sections: [
        [
          '१. विद्यमान दोहोरो कमजोरी',
          'स्वार्थअनुसार अध्यादेशबाट २०% मा दल फुटाउने खेल र सामान्य समिति छलफलमा समेत ह्विप लगाएर आलोचना दबाउने प्रवृत्ति मुख्य समस्या हुन् ।',
        ],
        [
          '२. सन्तुलित दल–त्याग नियम',
          'दल विभाजन सीमा **४०% मा संवैधानिक स्थिरीकरण** गरी अध्यादेशबाट घटाउन निषेध गरिनुपर्छ ।',
          'सांसदको पद जाने ह्विप **विश्वासको मत, अविश्वास प्रस्ताव र बजेट/अर्थ विधेयकमा मात्र सीमित** गरी सामान्य कानुनमा स्वतन्त्र विवेक मत संरक्षण गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अध्यादेश–विभाजन निषेध र विश्वास/बजेटमा मात्र बाध्यकारी ह्विपले सरकार स्थायित्व र जीवन्त संसदीय बहस एकसाथ सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Critiqued tailored split ordinances alongside stifling all-bill party whips.', 'दल विभाजन अध्यादेश र सर्वव्यापी ह्विप दुवैको आलोचना गरिएको ।'],
      ['Restricted expulsion whips to confidence/budget votes while locking 40% split rule.', 'विश्वास/बजेटमा मात्र ह्विप र ४०% स्थिर विभाजन नियम सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2494',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Constitutional Protection of Ex-Post Facto & Double Jeopardy Rights (Art. 20)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Safeguarding Article 20 Protections Against Retroactive Criminalization & Double Jeopardy',
      question:
        'Administrators and regulators sometimes attempt to penalize past business acts under newly tightened circulars or prosecute cleared civil servants twice via parallel agencies. Explain Article 20(4) and 20(6) guardrails.',
      introduction:
        'Legal certainty collapses if citizens can be jailed today for behavior completely lawful yesterday, or retried endlessly after acquittal.',
      sections: [
        [
          '1. Article 20(4) & 20(6) Prohibitions',
          '**Art. 20(4)** bars retroactive criminal laws (*Nulla poena sine lege*); **Art. 20(6)** guarantees no person is prosecuted and punished twice for the *same offense* (*Double Jeopardy*).',
        ],
        [
          '2. Parallel Agency Coordination',
          'Distinguish lawful **internal departmental administrative suspension** from second criminal trials—and ensure Tax, CIAA, and Police respect prior final court acquittals on identical facts.',
        ],
      ],
      conclusion:
        'Honoring non-retroactivity and final acquittals separates fair law enforcement from vindictive administrative harassment.',
    },
    ne: {
      title: 'भूतप्रभावी फौजदारी कानुन र दोहोरो सजाय (Double Jeopardy) विरुद्ध धारा २० को सुरक्षा',
      question:
        'नयाँ परिपत्रबाट विगतको काममा दण्ड लगाउने वा अदालतबाट सफाइ पाइसकेको विषयमा अर्को निकायबाट पुनः मुद्दा चलाउने प्रयासविरुद्ध धारा २०(४) र २०(६) को संवैधानिक रक्षा स्पष्ट पार्नुहोस् ।',
      introduction:
        'कानुनको पूर्वानुमेयता र अन्तिम न्यायिक फैसलाको सम्मानबिना नागरिक स्वतन्त्रता सुरक्षित रहन सक्दैन ।',
      sections: [
        [
          '१. संवैधानिक निषेध',
          '**धारा २०(४)** ले काम गर्दाका बखत अपराध नमानिएको कार्यमा पछि कानुन बनाई सजाय गर्न रोक्दछ; **धारा २०(६)** ले एउटै कसुरमा एकै व्यक्तिउपर दुईपटक मुद्दा र सजाय (*Double Jeopardy*) निषेध गर्दछ ।',
        ],
        [
          '२. प्रशासनिक र फौजदारी सीमा',
          'आन्तरिक विभागीय अनुशासन कारबाही र फौजदारी अभियोजनबीचको कानुनी भेद बुझी एउटै तथ्यमा अदालतबाट सफाइ पाइसकेपछि अर्को निकायले प्रतिशोधी दोहोरो मुद्दा चलाउनु हुँदैन ।',
        ],
      ],
      conclusion:
        'भूतप्रभावी दण्ड निषेध र अन्तिम सफाइको सम्मानले प्रशासनिक शक्ति प्रयोगलाई मर्यादित कानुनी राज्यमा बाँध्दछ ।',
    },
    rubric: [
      ['Defined Art. 20(4) non-retroactivity and Art. 20(6) double-jeopardy shields cleanly.', 'धारा २०(४) र २०(६) को संवैधानिक अर्थ स्पष्ट पारिएको ।'],
      ['Clarified civil/departmental vs second criminal trial boundaries.', 'विभागीय कारबाही र दोहोरो फौजदारी मुद्दाबीच भेद देखाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2495',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Preventive Detention Safeguards Under Article 23 & Public Security Act',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Abuse of Preventive Detention Under Article 23 & CDO Security Orders',
      question:
        'Under the Public Security Act 2046, Chief District Officers (CDOs) can detain individuals preventively without trial—risking partisan arrests of dissidents. Outline Article 23 constitutional safeguards.',
      introduction:
        'Detaining citizens *before* any crime occurs is an extraordinary exception tightly bounded by habeas corpus review.',
      sections: [
        [
          '1. Constitutional Guardrails Under Art. 23',
          'No person may be held under preventive detention unless an **immediate threat to sovereignty, integrity, or public peace** exists, requiring **instant written grounds, 24-hour family notice, Advisory Board review**, and compensation for bad-faith detention.',
        ],
        [
          '2. Preventing Re-Arrest Loops (*Chain Arrests*)',
          'Enforce strict High Court **Habeas Corpus (*Bandi Pratyakshikaran*) accountability** barring police from re-arresting acquitted activists at prison gates.',
        ],
      ],
      conclusion:
        'Written statutory grounds, independent Advisory Boards, and habeas corpus teeth stop preventive detention from silencing political speech.',
    },
    ne: {
      title: 'निवारक नजरबन्द (Preventive Detention) मा धारा २३ को संवैधानिक सीमा र बन्दीप्रत्यक्षीकरण',
      question:
        'सार्वजनिक सुरक्षा ऐन २०४६ प्रयोग गरी प्रजिअले मुद्दाबिना थुनामा राख्ने निवारक नजरबन्दको दुरुपयोग रोक्न संविधानको धारा २३ ले गरेका सुरक्षा कवचहरू लेख्नुहोस् ।',
      introduction:
        'कुनै अपराध प्रमाणित नहुँदै शङ्काको भरमा नागरिकको स्वतन्त्रता हरण गर्ने निवारक नजरबन्दमाथि कडा संवैधानिक अङ्कुश अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. धारा २३ का संवैधानिक सुरक्षा',
          'राष्ट्रिय सार्वभौमसत्ता र शान्तिमा **तत्काल गम्भीर खतरा** बाहेक थुन्न नपाइने, **२४ घण्टाभित्र परिवारलाई सूचना र थुनाको लिखित आधार** दिनुपर्ने, सल्लाहकार बोर्डको समीक्षा र बदनियतपूर्ण थुनामा **क्षतिपूर्ति** व्यवस्था छ ।',
        ],
        [
          '२. गेट–पुनःगिरफ्तारी अन्त्य',
          'अदालतको बन्दीप्रत्यक्षीकरण आदेशबाट छुटेका व्यक्तिलाई कारागारको गेटबाटै पुनः अर्को मुद्दामा पक्रने प्रहरी प्रवृत्तिको कडाइका साथ अन्त्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट लिखित आधार र सक्रिय बन्दीप्रत्यक्षीकरण न्यायले निवारक नजरबन्दलाई राजनीतिक दमनको औजार बन्न दिँदैन ।',
    },
    rubric: [
      ['Listed Art. 23 threshold, written grounds, family notice, Advisory Board, and compensation.', 'धारा २३ का सबै संवैधानिक सुरक्षा सर्त समेटिएको ।'],
      ['Condemned prison-gate re-arrest loops undermining Habeas Corpus orders.', 'गेट पुनःगिरफ्तारी विरुद्ध बन्दीप्रत्यक्षीकरण कडाइ सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2496',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Language Commission Recommendations (Art. 7 & 287) — Multilingual Services',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing Provincial Official Languages Under Articles 7 & 287 Without Exclusion',
      question:
        'Provinces and municipalities increasingly recognize Maithili, Bhojpuri, Nepal Bhasha, Tamang, Limbu, and Tharu alongside Nepali under Article 7(2). How can offices deliver genuine multilingual governance cost-effectively?',
      introduction:
        'Constitutional multilingualism affirms cultural belonging while risking administrative paralysis if implemented poorly without digital tools.',
      sections: [
        [
          '1. Implementation Gaps',
          'Many municipal resolutions remain symbolic signboard translations while ward clerks still reject complaints drafted in recognized local languages.',
        ],
        [
          '2. Practical Multilingual Service Rollout',
          'Deploy **Bilingual Digital Form Wizards & Voice Kiosks** at ward counters, fund **PSC Mother-Tongue Bonus Incentives** for clerks serving linguistic-minority wards, and retain **Nepali + English legal standardization** across federal interoperability portals.',
        ],
      ],
      conclusion:
        'AI-assisted bilingual templates and mother-tongue counter staff transform Article 7 symbolism into welcoming local access.',
    },
    ne: {
      title: 'धारा ७ र २८७ अनुसार प्रदेश तथा स्थानीय सरकारी कामकाजको बहुभाषिक सेवा व्यवस्थापन',
      question:
        'भाषा आयोगको सिफारिसमा प्रदेश र स्थानीय तहले मैथिली, भोजपुरी, नेपालभाषा, तामाङ, लिम्बू वा थारू भाषालाई सरकारी कामकाजमा मान्यता दिँदा साइनबोर्डमा सीमित नराखी व्यवहारिक कसरी बनाउने ?',
      introduction:
        'बहुभाषिक पहिचान संविधानको सौन्दर्य हो तर दक्ष जनशक्ति र डिजिटल सहयोगबिना यो साइनबोर्डको औपचारिकतामा सीमित हुन सक्छ ।',
      sections: [
        [
          '१. कार्यान्वयनका चुनौती',
          'कार्यालयमा मातृभाषामा आएका निवेदन बुझ्ने र अनुवाद गर्ने कर्मचारीको अभाव तथा सबै सफ्टवेयर नेपाली/अङ्ग्रेजीमा मात्र सीमित हुनु मुख्य अवरोध हुन् ।',
        ],
        [
          '२. प्रविधि र जनशक्ति उपाय',
          'वडा काउन्टरमा **द्विभाषी डिजिटल फारम तथा भ्वाइस सहायता**, लक्षित वडामा खटिने कर्मचारीलाई **मातृभाषा दक्षता प्रोत्साहन अङ्क** र मूल अभिलेखमा साझा नेपाली मानक अन्तरआबद्धता कायम गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल अनुवाद उपकरण र स्थानीय मातृभाषी कर्मचारी प्रोत्साहनले धारा ७ को भाषिक समानतालाई दैनिक सेवामा जीवन्त बनाउँछ ।',
    },
    rubric: [
      ['Noted symbolic signboard implementation gaps vs active ward-counter access.', 'साइनबोर्ड मात्र होइन वास्तविक काउन्टर पहुँचको कमी देखाइएको ।'],
      ['Proposed bilingual digital form wizards and PSC mother-tongue counter incentives.', 'द्विभाषी डिजिटल फारम र कर्मचारी भाषा प्रोत्साहन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2497',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Doctrine of Colourable Legislation in Federal–Provincial Disputes',
    sourcePath: FED_PDF,
    en: {
      title: 'Preventing *Colourable Legislation* in Federal–Provincial Concurrent Powers',
      question:
        'Sometimes Parliament or a Province disguises legislation invading another tier’s exclusive Schedule list under a harmless fiscal or administrative label. Explain the *Doctrine of Colourable Legislation* and *Pith and Substance*.',
      introduction:
        'What a legislature cannot constitutionally do directly, it cannot stealthily achieve indirectly through clever statutory labels.',
      sections: [
        [
          '1. Pith and Substance vs Colourable Legislation',
          '**Pith and Substance**: Courts examine the *true core subject* of an Act; minor incidental overlap into another Schedule does not invalidate valid legislation.',
          '**Colourable Legislation**: If a Province disguises an immigration or customs tariff as a "municipal road safety fee", the Supreme Court strikes it down for disguised jurisdictional encroachment.',
        ],
        [
          '2. Pre-Enactment Federalism Screening',
          'Require Attorney General & Ministry of Law **Schedule-Compliance Memoranda** inside every federal and provincial bill before introduction.',
        ],
      ],
      conclusion:
        'Applying *Pith and Substance* thoughtfully prevents petty federal turf wars while invalidating disguised jurisdictional grabs.',
    },
    ne: {
      title: 'सङ्घ–प्रदेश विधायिकी विवादमा ‘सारतत्त्व’ (Pith & Substance) र ‘छद्म कानुन’ (Colourable Legislation)',
      question:
        'संविधानले प्रत्यक्ष रूपमा नदिएको अर्को तहको एकल अधिकार क्षेत्रलाई नाम बदलेर अप्रत्यक्ष रूपमा मिच्ने प्रवृत्तिविरुद्ध अदालतले प्रयोग गर्ने सारतत्त्व र छद्म कानुनको सिद्धान्त व्याख्या गर्नुहोस् ।',
      introduction:
        'प्रत्यक्ष रूपले गर्न नपाइने संवैधानिक अतिक्रमणलाई अर्को शीर्षकको आवरण दिएर अप्रत्यक्ष रूपले पनि गर्न पाइँदैन ।',
      sections: [
        [
          '१. सारतत्त्व र छद्म कानुनको अर्थ',
          '**सारतत्त्व (Pith and Substance)**: कानुनको नाम होइन मूल विषयवस्तु हेरिँदा थोरै आकस्मिक स्पर्श भए पनि मूल कानुन वैध रहन्छ; **छद्म कानुन (Colourable)**: जस्तै प्रदेश वा पालिकाले भन्सार करलाई ‘सडक सुरक्षा शुल्क’ नाम दिएर लगाउँदा अदालतले बदनियतपूर्ण अतिक्रमण ठहर गरी बदर गर्दछ ।',
        ],
        [
          '२. पूर्व–अनुसूची जाँच',
          'प्रत्येक विधेयक दर्ताअगावै कानुन मन्त्रालय र महान्यायाधिवक्ताबाट **अनुसूची–सङ्गतता टिप्पणी** संलग्न गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सारतत्त्व परीक्षण र पूर्व–अनुसूची जाँचले तीनै तहका विधायिकी अधिकारलाई संवैधानिक सिमानाभित्र सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Defined both Pith & Substance and Colourable Legislation with Nepal federalism examples.', 'सारतत्त्व र छद्म कानुनको अर्थ नेपाली उदाहरणसहित देखाइएको ।'],
      ['Recommended pre-tabling Schedule-compliance legal memoranda.', 'विधेयकअघि अनुसूची–सङ्गतता जाँच सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2498',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Judicial Case Management — Tackling Supreme & District Court Arrears',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reforming Court Administration: Cutting 5-Year Supreme & High Court Case Backlogs',
      question:
        'Over 25,000 cases sit pending inside the Supreme Court alone, while ordinary land or contract suits drag 5–10 years across courts—denying justice through delay. Design a modern Judicial Case Management reform.',
      introduction:
        'Justice delayed is justice denied; archaic adjournment habits erode economic investment and citizen trust in courts equally.',
      sections: [
        [
          '1. Bottlenecks Driving Case Congestion',
          'Unlimited counsel adjournment requests (*Peshi Saraune*), overloaded single-track dockets mixing complex constitutional writs with simple check-bounce disputes, and slow handwritten process serving cause years of drift.',
        ],
        [
          '2. Differentiated Case Management & E-Litigation',
          'Enforce **Differentiated Case Management (DCM)** routing cases automatically onto **Fast-Track (6-month), Standard (12-month), and Complex Constitutional Tracks**.',
          'Cap **attorney adjournments strictly at maximum 2 per case**, migrating minor debt/check-bounce suits to **Mandatory Pre-Trial Court-Annexed Mediation**.',
          'Digitize **Electronic Summons (*E-Myad Tameli*), Automated Random Gola Cause-Lists, and Live Hearing Streaming** alongside specialist Commercial & Tax Benches.',
        ],
      ],
      conclusion:
        'Differentiated tracks, strict adjournment caps, and mandatory pre-trial mediation slash multi-year dockets without compromising judicial independence.',
    },
    ne: {
      title: 'अदालत प्रशासन सुधार: सर्वोच्च र तल्ला अदालतको वर्षौँको मुद्दा थुप्रो घटाउने उपाय',
      question:
        'सर्वोच्च अदालतमा मात्र २५ हजारभन्दा बढी मुद्दा थुप्रिने र सामान्य देवानी मुद्दा टुङ्गिन ५–१० वर्ष लाग्ने न्यायिक ढिलासुस्ती समाधान गर्न आधुनिक मुद्दा व्यवस्थापन ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'ढिलो न्याय दिनु न्याय नदिनु सरह हो; अदालती ढिलासुस्तीले नागरिकको मौलिक हकसँगै व्यावसायिक करार र लगानी वातावरणसमेत कमजोर पार्दछ ।',
      sections: [
        [
          '१. मुद्दा चापका मुख्य कारण',
          'असीमित पेसी सार्ने (*Peshi Saraune*) प्रवृत्ति, जटिल संवैधानिक रिट र सामान्य चेक बाउन्स मुद्दा एउटै लाइनमा रहनु तथा कागजी म्याद तामेली ढिलाइ मुख्य अवरोध हुन् ।',
        ],
        [
          '२. वर्गीकृत मुद्दा व्यवस्थापन (DCM) र ई–न्याय',
          'मुद्दाको जटिलता हेरी **फास्ट–ट्र्याक (६ महिना), मानक (१२ महिना) र जटिल संवैधानिक ट्र्याक** मा वर्गीकरण गरिनुपर्छ ।',
          'वकिलबाट **अधिकतम २ पटक मात्र पेसी स्थगन सीमा**, सामान्य लेनदेनमा अनिवार्य **पूर्व–सुनुवाइ मेलमिलाप** र **ई–म्याद तामेली तथा स्वचालित गोला प्रणाली** पूर्ण लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'वर्गीकृत मुद्दा ट्र्याक, पेसी स्थगन सीमा र डिजिटल म्याद तामेलीले वर्षौँको न्यायिक पीडा अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Diagnosed unlimited adjournments, mixed dockets, and slow manual summons.', 'असीमित पेसी स्थगन र कागजी म्याद तामेलीको कमजोरी देखाइएको ।'],
      ['Proposed Differentiated Case Management, 2-adjournment caps, mediation, and e-summons.', 'वर्गीकृत मुद्दा व्यवस्थापन, २ पेसी सीमा र ई–म्याद तामेली सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2499',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Parliamentary Privilege (Art. 103) — Free Debate vs Defamation & Crime Shields',
    sourcePath: CONST_PDF,
    en: {
      title: 'Drawing Constitutional Boundaries on Parliamentary Privilege (Art. 103)',
      question:
        'Article 103 protects MPs’ fearless speech inside Parliament from arrest or lawsuits—yet wild unsubstantiated personal smears inside House floors or attempts to shield criminal MPs spark public outcry. Clarify the privilege boundaries.',
      introduction:
        'Parliamentary privilege protects democratic legislative scrutiny of ministers, never private defamation or immunity from ordinary criminal prosecution.',
      sections: [
        [
          '1. Scope vs Misuse of Privilege',
          'Absolute speech immunity applies strictly to proceedings inside the Chamber/Committees—NOT press conferences outside or criminal bribery/murder charges outside legislative votes.',
        ],
        [
          '2. House Ethics & Right-of-Reply Remedies',
          'Enforce **Speaker expungement rules** for unsubstantiated private smears lacking prima facie proof, allow citizens an **instant written Right-of-Reply in Parliamentary Records**, and automatically suspend criminal-custody MPs cleanly under House Rules.',
        ],
      ],
      conclusion:
        'Separating fearless floor scrutiny from ordinary criminal accountability preserves parliamentary integrity without muzzling MPs.',
    },
    ne: {
      title: 'संसदीय विशेषाधिकार (धारा १०३) को सीमा: निर्भीक बहस र व्यक्तिगत मानहानि–अपराधबीच भेद',
      question:
        'संसद्भित्र बोलेकै भरमा मुद्दा नलाग्ने धारा १०३ को विशेषाधिकारको आडमा प्रमाणबिनाको व्यक्तिगत चरित्रहत्या गर्ने वा फौजदारी अभियुक्त जोगाउने प्रयासविरुद्ध संवैधानिक सीमा लेख्नुहोस् ।',
      introduction:
        'संसदीय विशेषाधिकार कार्यपालिकामाथि प्रश्न उठाउने लोकतान्त्रिक कवच हो, सामान्य फौजदारी अपराध वा आधारहीन गालीगलौजको उन्मुक्ति होइन ।',
      sections: [
        [
          '१. विशेषाधिकारको सही दायरा',
          'वाक् स्वतन्त्रता सदन र समितिको औपचारिक कार्यवाहीमा मात्र सीमित हुन्छ; बाहिरका पत्रकार सम्मेलन वा गैर–संसदीय फौजदारी अपराधमा उन्मुक्ति लागू हुँदैन ।',
        ],
        [
          '२. आचारसंहिता र रेकर्ड खण्डन अधिकार',
          'प्रथम दृष्ट्या आधार नभएका व्यक्तिगत लाञ्छना सभामुखबाट **तत्काल रेकर्डबाट हटाउने**, मर्का परेका नागरिकलाई **संसदीय अभिलेखमा खण्डन हक** दिने र फौजदारी थुनामा स्वतः निलम्बन नियम कडा गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'सदनको आचारसंहिता र फौजदारी समानताले संसदीय विशेषाधिकारलाई मर्यादित र जनविश्वासयोग्य बनाउँछ ।',
    },
    rubric: [
      ['Clarified chamber-only speech immunity vs non-immunity for ordinary crimes.', 'सदनभित्रको वाक् संरक्षण र सामान्य अपराधको भिन्नता स्पष्ट पारिएको ।'],
      ['Proposed Speaker expungement rules, citizen record Right-of-Reply, and custody suspension.', 'रेकर्ड हटाउने, नागरिक खण्डन हक र थुना निलम्बन सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2500',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Sovereign Immunity Waiver & Commercial Arbitration Enforcement',
    sourcePath: FIN_PDF,
    en: {
      title: 'Managing Government Contract Disputes & International Arbitration Awards',
      question:
        'Public agencies routinely stall domestic and international commercial arbitrations over infrastructure contracts for years, incurring compounding interest liabilities that drain budgets. Improve state litigation and arbitration governance.',
      introduction:
        'Refusing to honor legitimate contractor variation claims forces costly arbitral defaults paid by future taxpayers.',
      sections: [
        [
          '1. Why the State Loses Mega Arbitrations',
          'Fear of CIAA scrutiny drives engineers to reject valid price-adjustment claims blindly, forcing contractors into arbitration where poorly briefed government counsel lose massively.',
        ],
        [
          '2. Dispute Boards & Pre-Arbitration Settlement Authority',
          'Activate **Standing Dispute Adjudication Boards (DABs)** during active highway/hydro works, grant the **Attorney General & MoF Joint Settlement Committees** explicit statutory immunity for documented commercial compromises, and enforce timely arbitration awards.',
        ],
      ],
      conclusion:
        'Empowered Dispute Adjudication Boards resolve engineering variations on site before interest compounds into multi-billion arbitral losses.',
    },
    ne: {
      title: 'सरकारी ठेक्का विवाद र मध्यस्थता (Arbitration) हारबाट हुने अर्बौँ नोक्सानी नियन्त्रण',
      question:
        'अख्तियारको डरले इन्जिनियरले जायज ठेक्का दाबी नसुनी मध्यस्थतामा पठाउँदा राज्यले अर्बौँ ब्याज र क्षतिपूर्ति हार्ने गरेको छ । सरकारी मध्यस्थता तथा विवाद समाधान सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'निर्माणस्थलमै समाधान हुने सामान्य भेरिएसन विवाद पन्छाउँदा अन्तर्राष्ट्रिय मध्यस्थतामा राज्यको खर्बौँ दायित्व थुप्रिने गरेको छ ।',
      sections: [
        [
          '१. राज्य हार्नुको मुख्य कारण',
          'सद्भावपूर्ण समझदारी गर्ने अधिकारीलाई भ्रष्टाचार मुद्दा लाग्ने त्रास तथा मध्यस्थतामा दक्ष प्राविधिक–कानुनी प्रतिरक्षाको कमी मुख्य समस्या हुन् ।',
        ],
        [
          '२. विवाद निरुपण बोर्ड (DAB) र कानुनी सुरक्षा',
          'ठूला आयोजनामै सक्रिय **स्थायी विवाद निरुपण बोर्ड (DAB)** बाट समयमै छिनोफानो गरिनुपर्छ र महान्यायाधिवक्ता–अर्थ सम्मिलित **तथ्यपरक समझदारी समितिलाई सद्भावपूर्ण निर्णयको कानुनी सुरक्षा** दिइनुपर्छ ।',
        ],
      ],
      conclusion:
        'स्थलगत DAB समाधान र सद्भावपूर्ण सम्झौता रक्षाले मध्यस्थतामा राज्यको अर्बौँ रुपैयाँ जोगिन्छ ।',
    },
    rubric: [
      ['Linked fear-driven claim rejection to massive compounding arbitration defaults.', 'अख्तियार डरले जायज दाबी अस्वीकार गर्दा मध्यस्थता नोक्सान हुने देखाइएको ।'],
      ['Proposed active DABs and good-faith AG-MoF settlement safe harbors.', 'स्थायी DAB र सद्भावपूर्ण समझदारी सुरक्षा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2501',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Doctrine of Promissory Estoppel Against Arbitrary Incentive Repeals',
    sourcePath: FIN_PDF,
    en: {
      title: 'Applying *Promissory Estoppel* When Ministries Abruptly Withdraw Industrial Incentives',
      question:
        'If an entrepreneur invests Rs. 500 million building a remote-area cement or hydro plant relying on a Finance Act’s 10-year tax holiday, can the government abruptly scrap the rebate in Year 3? Explain *Promissory Estoppel*.',
      introduction:
        'Long-horizon infrastructure capital requires credible state promises—not bait-and-switch budget repeals.',
      sections: [
        [
          '1. Core Legal Principle',
          '**Promissory Estoppel** prevents public authorities from retracting unambiguous statutory promises once an investor alters financial position irrevocably—unless supervening grave public emergency requires compensation.',
        ],
        [
          '2. Fiscal Drafting Discipline',
          'Restrict multi-year industrial tax holidays rigorously at enactment via NPC/MoF costings, then honor legally vested 5–10 year schedules without retroactive surprises.',
        ],
      ],
      conclusion:
        'Honoring legally vested investment promises under promissory estoppel lowers Nepal’s sovereign risk premium dramatically.',
    },
    ne: {
      title: 'औद्योगिक कर छुट अचानक फिर्ता लिन नपाइने ‘वाचा–बन्धन सिद्धान्त’ (Promissory Estoppel)',
      question:
        'ऐनले दिएको १० वर्षे कर छुटको भरोसामा उद्यमीले दुर्गममा अर्बौँ लगानी गरिसकेपछि तेस्रो वर्षमै बजेटबाट छुट खारेज गर्न मिल्छ कि मिल्दैन ? ‘प्रोमिसरी इस्टोपेल’ का आधारमा लेख्नुहोस् ।',
      introduction:
        'दीर्घकालीन औद्योगिक र जलविद्युत् लगानी राज्यको स्थिर वचन र कानुनी विश्वसनीयतामा टिकेको हुन्छ ।',
      sections: [
        [
          '१. कानुनी सिद्धान्त',
          '**प्रोमिसरी इस्टोपेल** अनुसार राज्यको स्पष्ट र वैध आश्वासनको भरोसामा नागरिक वा लगानीकर्ताले आफ्नो आर्थिक स्थिति बदली लगानी गरिसकेपछि गम्भीर सार्वजनिक सङ्कटबिना सरकारले वाचा तोड्न पाउँदैन ।',
        ],
        [
          '२. बजेट मस्यौदा अनुशासन',
          'सुरुमै अनावश्यक कर छुट नदिने तर एकपटक ऐनबाट दिइसकेको अवधिभर **भूतप्रभावी रूपमा फिर्ता नलिने** विश्वसनीयता कायम गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रोमिसरी इस्टोपेलको सम्मानले देशको सार्वभौम लगानी जोखिम घटाई स्वदेशी तथा विदेशी पुँजी आकर्षित गर्दछ ।',
    },
    rubric: [
      ['Defined Promissory Estoppel and irrevocable reliance accurately.', 'वाचा–बन्धन र लगानीकर्ताको भरको सुरक्षा स्पष्ट पारिएको ।'],
      ['Balanced upfront incentive vetting with honoring vested multi-year schedules.', 'पूर्व–परीक्षण कडाइ र प्रतिबद्ध अवधिको सम्मान सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2502',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Inter-Generational Equity & Environmental Constitutionalism (Art. 30)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing *Inter-Generational Equity* & Article 30 Environmental Rights in Courts',
      question:
        'From the landmark *Godavari Marble* case to recent Chure hill-export halts, Nepal’s Supreme Court enforces *Inter-Generational Equity* under Article 30. Explain what this doctrine demands from mineral and hydro regulators.',
      introduction:
        'Public-trust environmental jurisprudence holds that living citizens are temporary custodians—not outright owners—of Himalayan rivers and Chure hills.',
      sections: [
        [
          '1. Public Trust & Precautionary Duties',
          'Article 30 demands applying the **Precautionary Principle** and **Polluter-Pays Principle** whenever mining or dam designs pose irreversible aquifer collapse.',
        ],
        [
          '2. Administrative Integration',
          'Embed mandatory **25-Year Ecological Restoration Bonds** before issuing quarry leases and quantify long-term groundwater/glacial risks explicitly inside project EIAs.',
        ],
      ],
      conclusion:
        'Escrowed restoration bonds and precautionary EIAs translate lofty environmental rulings into intact aquifers for future Nepalis.',
    },
    ne: {
      title: 'पुस्तान्तरण न्याय (Inter-Generational Equity) र धारा ३० वातावरणीय हकको प्रशासनिक पालना',
      question:
        'गोदावरी मार्बलदेखि चुरे उत्खनन रोकसम्म सर्वोच्च अदालतले प्रतिपादन गरेको ‘पुस्तान्तरण न्याय’ र धारा ३० ले खानी तथा जलविद्युत् नियामकलाई कस्तो बाध्यकारी कर्तव्य तोक्दछ ? लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक न्यास सिद्धान्त (Public Trust) अनुसार हिमाल, चुरे र नदीहरू वर्तमान पुस्ताले भावी पुस्ताका लागि जोगाउनुपर्ने साझा धरोहर हुन् ।',
      sections: [
        [
          '१. सावधानी र प्रदूषक–तिर्ने सिद्धान्त',
          'धारा ३० र नजिरहरूले अपरिवर्तनीय पारिस्थितिक क्षति रोक्ने **सावधानीको सिद्धान्त (Precautionary)** र क्षतिपूर्ति बेहोर्ने **प्रदूषक–तिर्ने सिद्धान्त** अनिवार्य गर्दछन् ।',
        ],
        [
          '२. खानी र आयोजनामा लागू गर्ने उपाय',
          'खानी इजाजतअगावै **अग्रिम पारिस्थितिक पुनर्स्थापना धरौटी (Restoration Bond)** राख्ने र २५ वर्षे भूमिगत जल–प्रभाव EIA मा अनिवार्य गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'अग्रिम पुनर्स्थापना धरौटी र सावधानी–आधारित EIA ले भावी पुस्ताको स्वच्छ वातावरण हक सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Linked Godavari Marble/Chure rulings to Public Trust and Precautionary principles.', 'गोदावरी/चुरे नजिर, सार्वजनिक न्यास र सावधानी सिद्धान्त देखाइएको ।'],
      ['Proposed upfront restoration bonds and long-horizon aquifer EIA gates.', 'अग्रिम पुनर्स्थापना धरौटी र जल–प्रभाव परीक्षण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2503',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Cooperative Autonomy (Art. 50) vs Prudential Banking Limits',
    sourcePath: CONST_PDF,
    en: {
      title: 'Reconciling Cooperative Self-Governance (Art. 50) With Strict Prudential Finance Law',
      question:
        'Failed cooperative lobby groups often cite Article 50(3)’s constitutional recognition of the cooperative pillar to resist NRB-style audits and capital ceilings. Clarify the lawful balance between autonomy and financial protection.',
      introduction:
        'Democratic member governance of genuine village agro-cooperatives never grants license to operate unregulated shadow banks.',
      sections: [
        [
          '1. Distorted "Autonomy" Defense',
          'True Rochdale cooperatives mobilize member-only small savings; mega urban cooperatives taking billion-rupee public deposits mimic commercial banks while dodging capital-adequacy supervision.',
        ],
        [
          '2. Functional Threshold Separation',
          'Preserve light-touch self-governance solely for **production, marketing, and small member credit cooperatives**, while subjecting deposit-taking cooperatives above statutory thresholds to **binding NRB-grade prudential audits and asset caps**.',
        ],
      ],
      conclusion:
        'Distinguishing real farmer cooperatives from multi-branch shadow banks honors Article 50 while protecting small savers.',
    },
    ne: {
      title: 'सहकारी स्वायत्तता (धारा ५०) र कठोर वित्तीय नियमनबीचको संवैधानिक सन्तुलन',
      question:
        'अर्थतन्त्रको तीन खम्बामध्ये एक भनी धारा ५० ले सहकारीलाई मान्यता दिएकै आधारमा कडा वित्तीय अनुगमन र कर्जा सीमाबाट पन्छिने तर्कको संवैधानिक र नियामकीय सीमा लेख्नुहोस् ।',
      introduction:
        'सहकारी स्वायत्तता सदस्यको लोकतान्त्रिक सहभागिताका लागि हो, नियामकको आँखा छलेर अवैध छाया बैंकिङ (Shadow Banking) चलाउनका लागि होइन ।',
      sections: [
        [
          '१. स्वायत्तताको गलत व्याख्या',
          'सच्चा कृषि तथा उत्पादन सहकारीमा सीमित नियमन उपयुक्त भए पनि अर्बौँ निक्षेप उठाउने ठूला बचत–ऋण सहकारीले बैंकसरह जोखिम बोक्दछन् ।',
        ],
        [
          '२. आकार र कार्य–आधारित नियमन पृथकीकरण',
          'उत्पादन तथा साना सामुदायिक सहकारीको स्वायत्तता जोगाउँदै **ठुलो निक्षेप लिने सहकारीमा राष्ट्र बैंकसरह पुँजी पर्याप्तता, एकल कर्जा सीमा र बाध्यकारी बाह्य लेखापरीक्षण** लागू गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'कृषि–उत्पादन सहकारीको संरक्षण र ठूला निक्षेप सहकारीमा बैंक–स्तरीय नियमन नै धारा ५० को वास्तविक रक्षा हो ।',
    },
    rubric: [
      ['Differentiated small Rochdale agro-cooperatives from urban shadow-banking risks.', 'साना उत्पादन सहकारी र सहरी छाया बैंकिङबीच भेद देखाइएको ।'],
      ['Applied threshold-based NRB-grade prudential caps cleanly.', 'आकार–आधारित पुँजी पर्याप्तता र कर्जा सीमा सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2504',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 5,
    sourceTitle: 'Constitutional Protection of Social Security Entitlements & Judicial Review',
    sourcePath: CONST_PDF,
    en: {
      title: 'Are Social Security Allowances Enforceable Rights or Discretionary Promises? (Art. 43)',
      question:
        'Under Article 43, economically indigent, incapacitated, senior citizens, and single women hold a Fundamental Right to Social Security. Explain how courts balance "as provided by law" fiscal limits against abrupt allowance cuts.',
      introduction:
        'Social-economic rights carry progressive budgetary realities yet create binding constitutional floors against arbitrary discriminatory deprivation.',
      sections: [
        [
          '1. Progressive Realization vs Core Minimum Floor',
          'While Parliament sets exact rupee amounts and age thresholds (*"as provided by law"*), once statutory eligibility is enacted, executives cannot arbitrarily withhold verified beneficiaries’ pensions without violating equality (Art. 18).',
        ],
        [
          '2. Fiscal Sustainability Guardrails',
          'Replace competitive pre-election age-lowering races with **independent actuarial pension projections** protecting truly indigent elders cleanly.',
        ],
      ],
      conclusion:
        'Insulating statutory minimums from arbitrary cuts while tying expansions to actuarial budgets keeps Article 43 both compassionate and solvent.',
    },
    ne: {
      title: 'सामाजिक सुरक्षाको मौलिक हक (धारा ४३): ‘कानुनबमोजिम’ सीमा र वित्तीय दिगोपन',
      question:
        'धारा ४३ मा असहाय, एकल महिला र ज्येष्ठ नागरिकका लागि सामाजिक सुरक्षा हक ‘कानुनबमोजिम’ भनिएको सन्दर्भमा राज्यको बजेट सीमा र भत्ता कटौती विरुद्धको संवैधानिक संरक्षण स्पष्ट पार्नुहोस् ।',
      introduction:
        'आर्थिक–सामाजिक मौलिक हक राज्यको वित्तीय क्षमताअनुसार क्रमशः लागू हुने भए पनि एकपटक ऐनबाट दिइएको न्यूनतम आधार स्वेच्छाचारी रूपमा खोस्न मिल्दैन ।',
      sections: [
        [
          '१. क्रमशः परिपूर्ति र न्यूनतम संवैधानिक आधार',
          'संसद्ले ऐनमार्फत रकम र उमेर तोक्न सक्दछ तर कानुनबमोजिम योग्य ठहरिएका लाभग्राहीको भत्ता कार्यपालिकाले भेदभावपूर्ण ढङ्गले रोक्न पाउँदैन (धारा १८ समानता) ।',
        ],
        [
          '२. बिमाङ्कीय र लक्षित दिगोपन',
          'चुनावी होडमा उमेर घटाउँदै जानुको सट्टा **दीर्घकालीन वित्तीय प्रक्षेपण** का आधारमा अतिविपन्न र असहाय केन्द्रित संरक्षण सुरक्षित गरिनुपर्छ ।',
        ],
      ],
      conclusion:
        'बिमाङ्कीय योजना र स्वेच्छाचारी कटौती निषेधले धारा ४३ लाई वित्तीय रूपले दिगो र न्यायपूर्ण राख्दछ ।',
    },
    rubric: [
      ['Balanced statutory discretion ("as provided by law") against arbitrary Art. 18 cuts.', '‘कानुनबमोजिम’ लचकता र स्वेच्छाचारी कटौती निषेध सन्तुलित देखाइएको ।'],
      ['Advocated actuarial sustainability over populist pre-election age cuts.', 'चुनावी होडको साटो दीर्घकालीन वित्तीय प्रक्षेपण सुझाइएको ।'],
    ],
  }),

  p2Q({
    id: 'PSC-WR-2505',
    subject: 'Comparative Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Comparative Administrative Law — France Conseil d’État vs Westminster Unified Courts',
    sourcePath: SO_PDF,
    en: {
      title: 'Comparing French *Droit Administratif* vs Westminster Judicial Review: Lessons for Nepal’s Administrative Court',
      question:
        'Nepal relies primarily on Westminster-style Supreme Court writs alongside a narrow Administrative Court (*Prashasakiya Adalat*) confined mostly to civil-service appeals. Contrast France’s specialized *Conseil d’État* system with Westminster courts and draw lessons for Nepal.',
      introduction:
        'As administrative disputes explode across taxes, procurement, zoning, and licensing, generalist civil judges struggle with specialized public-law volume.',
      sections: [
        [
          '1. Westminster Unified vs French Dual-Court Tradition',
          '**Westminster (UK/India/Nepal)**: Ordinary High/Supreme Courts review both private crimes and public ministerial acts (*Rule of Law equality*), risking huge general docket bottlenecks.',
          '**France (*Droit Administratif / Conseil d’État*)**: Separate specialized administrative tribunals staffed by seasoned public-policy jurists adjudicate state-citizen disputes rapidly while double-hatting as pre-bill legal advisors.',
        ],
        [
          '2. Hybrid Reforms for Nepal',
          'Expand Nepal’s **Administrative Court** beyond civil-service discipline into a genuine **First-Instance Public-Law & Licensing Tribunal** across provinces—relieving Supreme Court Art. 133 writ congestion while preserving final Supreme Court constitutional oversight.',
        ],
      ],
      conclusion:
        'Upgrading Nepal’s Administrative Court into a real provincial public-law forum delivers French-style speed within Westminster constitutional supremacy.',
    },
    ne: {
      title: 'फ्रान्सेली प्रशासनिक अदालत (*Droit Administratif*) र वेस्टमिनिस्टर प्रणाली: नेपालका लागि पाठ',
      question:
        'कर्मचारी मुद्दामा सीमित नेपालको प्रशासकीय अदालत र सर्वोच्चको रिट बोझ घटाउन फ्रान्सको ‘कोन्सेल द इटा’ (Conseil d’État) र बेलायती न्यायिक पुनरावलोकन प्रणालीको तुलनात्मक पाठ प्रस्तुत गर्नुहोस् ।',
      introduction:
        'कर, खरिद, लाइसेन्स र सेवा विवाद बढ्दै जाँदा सामान्य देवानी–फौजदारी अदालतमा मात्र भर पर्दा प्रशासनिक न्याय वर्षौँ अड्कने गरेको छ ।',
      sections: [
        [
          '१. दुई प्रणालीको तुलना',
          '**वेस्टमिनिस्टर (नेपाल/भारत/बेलायत)**: सामान्य र प्रशासनिक दुवै मुद्दा एउटै अदालतमा चल्दा सर्वोच्चमा रिटको चाप थुप्रिन्छ; **फ्रान्सेली प्रणाली**: अनुभवी प्रशासनिक न्यायविद् सम्मिलित छुट्टै **प्रशासनिक न्यायाधिकरण (Conseil d’État)** ले सार्वजनिक विवाद छिटो टुङ्ग्याउनुका साथै पूर्व–कानुनी सल्लाहसमेत दिन्छ ।',
        ],
        [
          '२. नेपालका लागि मिश्रित सुधार',
          'नेपालको **प्रशासकीय अदालत** लाई कर्मचारी सरुवा–बर्खास्तीमा सीमित नराखी प्रादेशिक तहमा **पहिलो तहको सार्वजनिक–प्रशासनिक तथा इजाजत न्यायाधिकरण** का रूपमा विस्तार गर्दै अन्तिम संवैधानिक पुनरावलोकन सर्वोच्चमा राखिनुपर्छ ।',
        ],
      ],
      conclusion:
        'विस्तारित प्रशासकीय न्यायाधिकरणले सर्वोच्च अदालतको रिट बोझ घटाउँदै नागरिकलाई छिटो र विशेषज्ञ प्रशासनिक न्याय दिलाउँछ ।',
    },
    rubric: [
      ['Contrasted French dual-court Conseil d’État cleanly with Westminster writ structure.', 'फ्रान्सेली र वेस्टमिनिस्टर प्रणालीको स्पष्ट तुलना गरिएको ।'],
      ['Recommended upgrading Nepal’s Administrative Court into a broader first-instance public-law forum.', 'प्रशासकीय अदालतलाई व्यापक सार्वजनिक कानुनी न्यायाधिकरण बनाउने सुझाव दिइएको ।'],
    ],
  }),
];
