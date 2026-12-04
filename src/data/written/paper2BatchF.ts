import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';

export const PAPER_2_BATCH_F_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2146',
    subject: 'Constitutional Jurisprudence',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 133 & Art. 274)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Basic Structure Doctrine & Judicial Review of Constitutional Amendments Under Art. 274',
      question:
        'Unlike India’s judge-made Basic Structure doctrine (*Kesavananda Bharati*), Nepal’s Article 274(1) explicitly codifies unamendable clauses (sovereignty, territorial integrity, independence, and people’s sovereignty). Analyze how courts should apply Basic Structure review when parliamentary supermajorities amend core republican or secular pillars.',
      introduction:
        'Constitutional supremacy requires guarding foundational democratic norms against transient two-thirds legislative majorities without enabling unelected judicial oligarchy.',
      sections: [
        [
          '1. Explicit Entrenchment vs Implicit Constitutional Identity',
          'Article 274(1) expressly forbids amendments contravening sovereignty, territorial integrity, independence, or people-centered sovereignty, while Art. 274(4)–(5) require provincial assembly consent to alter provincial boundaries or Schedule-6/9 powers. Controversies arise over whether non-listed pillars—federal republic, multi-party democracy, secularism, and judicial independence—possess implicit eternity protection.',
        ],
        [
          '2. Calibrated Judicial Review Standards',
          'The Constitutional Bench (Art. 137) must uphold wide parliamentary latitude for socio-economic or electoral adjustments while invalidating only "constitutional dismemberment" attempts that abolish competitive elections, fundamental dignity, or independent courts—distinguishing legitimate democratic evolution from authoritarian self-entrenchment.',
        ],
      ],
      conclusion:
        'Restrained, principled Basic Structure review protects constitutional identity while respecting elected constituent adaptation.',
    },
    ne: {
      title: 'संविधानको आधारभूत संरचना सिद्धान्त र धारा २७४ अन्तर्गत संशोधनको न्यायिक पुनरावलोकन',
      question:
        'भारतको अदालत–निर्मित आधारभूत संरचना सिद्धान्त (केशवानन्द भारती) विपरीत नेपालको संविधान धारा २७४(१) ले नै असंशोधनीय विषय तोकेको छ । संसद्को दुई–तिहाइ बहुमतले गणतन्त्र, सङ्घीयता वा न्यायिक स्वतन्त्रतामा हेरफेर गरेमा अदालतले कस्तो मापदण्ड अपनाउनुपर्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'संवैधानिक सर्वोच्चताको रक्षाका लागि तात्कालिक संसदीय बहुमतबाट संविधानको आत्मा नष्ट हुन नदिनु र न्यायिक अतिक्रमणसमेत रोक्नु अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. स्पष्ट असंशोधनीयता र अन्तर्निहित संवैधानिक पहिचान',
          'धारा २७४(१) ले सार्वभौमिकता, भौगोलिक अखण्डता, स्वाधीनता र जनतामा निहित सार्वभौमसत्ता प्रतिकूल संशोधन निषेध गरेको छ भने उपधारा (४)–(५) ले प्रदेश सिमाना वा अधिकारमा प्रदेश सभाको सहमति अनिवार्य गरेको छ । तथापि आवधिक निर्वाचन, न्यायिक स्वतन्त्रता र मौलिक हकजस्ता आधारभूत स्तम्भमा अन्तर्निहित संरक्षणको प्रश्न उठ्दछ ।',
        ],
        [
          '२. सन्तुलित न्यायिक पुनरावलोकन मापदण्ड',
          'संवैधानिक इजलास (धारा १३७) ले नीतिगत वा निर्वाचन प्रणाली सुधारमा संसद्लाई फराकिलो स्थान दिँदै प्रतिस्पर्धी लोकतन्त्र, मानव मर्यादा वा स्वतन्त्र न्यायपालिका नै समाप्त पार्ने "संवैधानिक विघटन" (Constitutional Dismemberment) मात्र बदर गर्ने संयमित मापदण्ड अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संयमित आधारभूत संरचना पुनरावलोकनले जननिर्वाचित लचकता र संवैधानिक आत्मा दुवैको सन्तुलन जोगाउँछ ।',
    },
    rubric: [
      ['Compared Art. 274(1) explicit eternity clauses with implicit democratic pillars.', 'धारा २७४(१) को स्पष्ट असंशोधनीयता र अन्तर्निहित संवैधानिक स्तम्भ तुलना गरिएको ।'],
      ['Articulated a restrained standard blocking constitutional dismemberment without judicial overreach.', 'संसदीय सुधारलाई सम्मान गर्दै संवैधानिक विघटन रोक्ने संयमित मापदण्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2147',
    subject: 'Judiciary & Press Freedom',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 19 & Art. 128) & Contempt Jurisprudence',
    sourcePath: CONST_PDF,
    en: {
      title: 'Contempt of Court (Art. 128) vs Fair Media & Academic Criticism of Judicial Conduct',
      question:
        'How should Nepalese courts draw the line between punishable Contempt of Court (*Adalatko Apaman*, Art. 128) and constitutionally protected journalistic or scholarly criticism of judgments and bench delays?',
      introduction:
        'Judicial authority rests on public confidence won through reasoned fairness—not fear of criminal contempt sanctions.',
      sections: [
        [
          '1. Differentiating "Scandalizing the Court" From Fair Comment',
          'While willful disobedience of writs (*civil contempt*) or courtroom intimidation undermines justice directly, using vague criminal contempt notices against journalists, cartoons, or professors critiquing bench delays chills Art. 19 press freedom.',
        ],
        [
          '2. Enacting Statutory Defenses & High Thresholds',
          'Codify an updated Contempt of Court Act making truth backed by public interest, good-faith scholarly critique, and fair reporting absolute defenses—reserving contempt strictly for deliberate non-enforcement of court orders or tangible obstruction of pending trials.',
        ],
      ],
      conclusion:
        'Narrowing criminal contempt to genuine obstruction while welcoming reasoned public critique strengthens judicial legitimacy.',
    },
    ne: {
      title: 'अदालतको अवहेलना (धारा १२८) बनाम न्यायिक कार्यको स्वस्थ सञ्चार र प्राज्ञिक आलोचना',
      question:
        'नेपालका अदालतहरूले दण्डनीय अदालतको अवहेलना (धारा १२८) र धारा १९ द्वारा संरक्षित प्रेस तथा प्राज्ञिक स्वस्थ आलोचनाबीच कसरी स्पष्ट सिमाना कोर्नुपर्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'न्यायपालिकाको सम्मान दण्डको भयबाट होइन, तर्कसङ्गत फैसला र पारदर्शी आचरणबाट कमाइने जनविश्वासमा टिकेको हुन्छ ।',
      sections: [
        [
          '१. आदेश अवज्ञा र स्वस्थ आलोचनाबीचको भिन्नता',
          'अदालती आदेश जानिजानि नमान्नु (देवानी अवहेलना) वा इजलासमा अवरोध गर्नु दण्डनीय भए पनि फैसलाको गुणदोष, ढिलासुस्ती वा न्यायपरिषद् कार्यशैलीमाथि पत्रकार र प्राज्ञले गर्ने आलोचनामा फौजदारी अवहेलना चलाउँदा अभिव्यक्ति स्वतन्त्रता कुण्ठित हुन्छ ।',
        ],
        [
          '२. कानुनी बचाउ र उच्च थ्रेसहोल्ड',
          'सत्यतथ्य, जनहित र सद्भावपूर्ण प्राज्ञिक टिप्पणीलाई पूर्ण कानुनी बचाउ मान्ने आधुनिक अदालतको अवहेलना ऐन जारी गरी विचाराधीन मुद्दामा प्रत्यक्ष हस्तक्षेप वा आदेश अवज्ञामा मात्र अवहेलना कारबाही सीमित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष अवरोधमा कडाइ र स्वस्थ बौद्धिक आलोचनामा सहिष्णुताले न्यायपालिकाको नैतिक ओज बढाउँछ ।',
    },
    rubric: [
      ['Distinguished willful order disobedience/obstruction from good-faith criticism of judgments.', 'आदेश अवज्ञा र सद्भावपूर्ण आलोचनाबीच स्पष्ट भिन्नता देखाइएको ।'],
      ['Proposed truth/public-interest statutory defenses protecting Art. 19 press freedom.', 'धारा १९ र सद्भावपूर्ण प्राज्ञिक बचाउको कानुनी मापदण्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2148',
    subject: 'Judicial Administration',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 137) & Supreme Court Act',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Bench (Art. 137) Backlog, Jurisdiction Boundaries & Direct Filing Reforms',
      question:
        'Nepal’s five-judge Constitutional Bench under Article 137 faces multi-year case backlogs—delaying vital federal-provincial dispute resolutions and election petitions. Suggest institutional and procedural remedies.',
      introduction:
        'When constitutional-tier federal conflicts wait years for hearing dates, governance uncertainty paralyzes intergovernmental legislation across all 761 governments.',
      sections: [
        [
          '1. Structural Causes of Constitutional Bench Bottlenecks',
          'Convening the five-judge bench only once or twice weekly competes with regular Supreme Court dockets, while petitioners routinely tag ordinary statutory disputes as "constitutional questions" to bypass division benches.',
        ],
        [
          '2. Dedicated Registry Screening & Fixed Federal-Dispute Timelines',
          'Create a specialized Constitutional Bench Research Secretariat enforcing strict *prima facie* admission filtering within 15 days, schedule full-time continuous hearing weeks for Art. 137(2)(a) intergovernmental and election disputes, and mandate non-extendable 180-day decision timelines for federal-provincial competence petitions.',
        ],
      ],
      conclusion:
        'Rigorous *prima facie* filtering and dedicated hearing calendars turn Article 137 into an agile arbiter of Nepali federalism.',
    },
    ne: {
      title: 'संवैधानिक इजलास (धारा १३७) को मुद्दा चाप, क्षेत्राधिकार सीमा र छिटो न्याय सुधार',
      question:
        'संविधानको धारा १३७ अन्तर्गतको पाँच सदस्यीय संवैधानिक इजलासमा वर्षौँ मुद्दा थाती रहँदा सङ्घ–प्रदेश विवाद र निर्वाचन उजुरी अड्किने गरेका छन् । यसको संस्थागत र कार्यविधिगत सुधार उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सङ्घीय संरचनासम्बन्धी संवैधानिक विवाद समयमै नटुङ्गिँदा तीनै तहको कानुन निर्माण र प्रशासनिक समन्वयमा अन्योल उत्पन्न हुन्छ ।',
      sections: [
        [
          '१. इजलास ढिलासुस्तीका संरचनात्मक कारण',
          'हप्तामा एक–दुई दिन मात्र इजलास बस्नु, नियमित मुद्दासँग न्यायाधीश समय बाँडिनु तथा सामान्य कानुनी विवादसमेत संवैधानिक प्रश्नका नाममा सिधै दर्ता गर्ने प्रवृत्तिले भारी चाप सिर्जना गरेको छ ।',
        ],
        [
          '२. छुट्टै शोध सचिवालय र समयबद्ध सुनुवाइ',
          '१५ दिनभित्र प्रारम्भिक ग्राह्यता (Prima Facie) छान्ने समर्पित संवैधानिक शोध सचिवालय गठन गर्ने, धारा १३७(२) का अन्तर–तह विवादका लागि निरन्तर सुनुवाइ क्यालेन्डर तोक्ने र १८० दिनभित्र अन्तिम फैसला गर्ने नियम लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रारम्भिक छानबिन कडाइ र समर्पित सुनुवाइ तालिकाले संवैधानिक इजलासलाई छरितो सङ्घीय मध्यस्थकर्ता बनाउँछ ।',
    },
    rubric: [
      ['Identified part-time bench sittings and disguised ordinary writs causing Art. 137 backlogs.', 'आंशिक इजलास र सामान्य रिटको चापले ढिलाइ भएको औँल्याइएको ।'],
      ['Recommended 15-day prima facie screening, continuous federal calendars, and 180-day deadlines.', 'प्रारम्भिक छानबिन, निरन्तर सुनुवाइ र १८० दिने समयसीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2149',
    subject: 'Executive Clemency & Justice',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 276) & National Criminal Procedure Code 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Presidential Pardon Discretion (Art. 276) vs Victim Justice & Non-Pardonable Heinous Crimes',
      question:
        'Controversial Cabinet-recommended mass pardons on Republic Day and Constitution Day have triggered public outrage when violent offenders walk free without victim consent. Analyze constitutional limits on Article 276 clemency.',
      introduction:
        'Executive clemency exists to temper rigid justice with humanitarian mercy—never to nullify final Supreme Court convictions for political expediency.',
      sections: [
        [
          '1. Arbitrary Use of Cabinet-Advised Pardons',
          'Although Article 276 empowers the President to grant pardons upon Council of Ministers recommendation, repeated inclusions of murder, corruption, or politically connected convicts undermine judicial finality and violate the Crime Victim Protection Act 2075.',
        ],
        [
          '2. Binding Substantive & Procedural Guardrails',
          'Enforce statutory negative lists barring clemency for murder, rape, torture, disappearance, human trafficking, and corruption; mandate prior judicial review, public notice inviting victim impact objections, verified remorse/restitution, and individualized reasoned Cabinet criteria.',
        ],
      ],
      conclusion:
        'Strict negative lists and mandatory victim-hearing procedures harmonize executive mercy with constitutional rule of law.',
    },
    ne: {
      title: 'राष्ट्रपतीय आममाफी स्वविवेक (धारा २७६) बनाम पीडित न्याय र जघन्य अपराधको सीमा',
      question:
        'गणतन्त्र वा संविधान दिवसमा मन्त्रिपरिषद्को सिफारिसमा दिइने आममाफीले जघन्य अपराधीसमेत छुट्दा जनआक्रोश बढेको छ । धारा २७६ को माफी अधिकारमाथिका संवैधानिक र पीडित–न्यायिक सीमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'माफी अधिकार मानवीय करुणा र सुधारको अपवादका लागि हो, राजनीतिक आस्थाका आधारमा अदालतको अन्तिम फैसला निष्क्रिय पार्न होइन ।',
      sections: [
        [
          '१. एकतर्फी आममाफीको दुरुपयोग',
          'धारा २७६ अन्तर्गत मन्त्रिपरिषद् सिफारिसमा दिइने कतिपय माफीमा पीडितको सहमति नलिने तथा कर्तव्य ज्यान वा जघन्य कसुरदारसमेत समेटिँदा अपराध पीडित संरक्षण ऐन २०७५ र विधिको शासनमाथि प्रहार भएको छ ।',
        ],
        [
          '२. कडा नकारात्मक सूची र पीडित सुनुवाइ सुरक्षा',
          'हत्या, बलात्कार, यातना, बेपत्ता, मानव बेचबिखन र भ्रष्टाचारलाई पूर्ण गैर–माफी सूचीमा राख्ने; माफी सिफारिसपूर्व पीडितको प्रतिक्रिया र क्षतिपूर्ति पूर्ति सुनिश्चित गर्ने तथा प्रत्येक फाइलमा वस्तुगत कारण खुलाउने मापदण्ड बाध्यकारी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'गैर–माफी कसुरको स्पष्ट सूची र पीडित सुनुवाइले आममाफीलाई न्यायोचित अपवादमा सीमित गर्दछ ।',
    },
    rubric: [
      ['Critiqued opaque festival pardons undermining judicial finality and victim rights.', 'अपारदर्शी आममाफीले पीडित अधिकार र न्यायिक अन्तिमपन कमजोर पारेको औँल्याइएको ।'],
      ['Proposed strict heinous-crime negative lists, victim notice, and reasoned individualized review.', 'नकारात्मक सूची, पीडित सहमति र कारणयुक्त सिफारिस सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2150',
    subject: 'Parliamentary Procedure',
    marks: 5,
    sourceTitle: 'Federal Parliament Rules & Parliamentary Oversight Practice',
    sourcePath: CONST_PDF,
    en: {
      title: 'Zero Hour, Calling-Attention (*Dhyanakarshan*) & Adjournment Motions in Parliamentary Accountability',
      question:
        'Compare Zero Hour (*Shunya Samaya*), Special Hour (*Bishesh Samaya*), and Calling-Attention Motions (*Dhyanakarshan Prastav*) in Nepal’s Federal Parliament, and explain why urgent executive responses remain weak.',
      introduction:
        'Between full-blown no-confidence votes lie daily parliamentary floor tools designed to force ministers into immediate public answers on emerging citizen crises.',
      sections: [
        [
          '1. Distinct Purpose of Parliamentary Floor Tools',
          '*Zero Hour* lets MPs raise urgent local grievances in 1 minute without prior notice; *Special Hour* allows party-allocated structured debate on national events; *Calling-Attention* compels a specific Minister to read an official response on an urgent public issue, whereas *Adjournment Motions* (*Sthagan Prastav*) halt normal house business to debate acute emergencies.',
        ],
        [
          '2. Making Ministerial Follow-Up Binding',
          'Currently ministers often skip Zero Hour benches and leave promises unrecorded. Institutionalize a Parliamentary Assurance Tracker requiring written ministerial action reports within 15 days for every Zero/Calling-Attention issue raised, audited quarterly by the Business Advisory & Committee Secretariat.',
        ],
      ],
      conclusion:
        'Digital tracking of ministerial floor assurances turns rhetorical speeches into enforceable executive action.',
    },
    ne: {
      title: 'संसदीय जवाफदेहितामा शून्य समय, ध्यानाकर्षण र स्थगन प्रस्तावको भूमिका',
      question:
        'सङ्घीय संसद्मा प्रचलित शून्य समय, विशेष समय, ध्यानाकर्षण प्रस्ताव र स्थगन प्रस्तावको तुलना गर्दै यी माध्यमबाट मन्त्रीहरूमाथि तत्काल जवाफदेहिता किन कमजोर छ, सुधारसहित लेख्नुहोस् ।',
      introduction:
        'सरकार ढाल्ने ठुला प्रस्तावबाहेक दैनिक जनसरोकारका विषयमा मन्त्रीलाई तुरुन्त कठघरामा उभ्याउने जीवन्त संसदीय औजार यिनै हुन् ।',
      sections: [
        [
          '१. प्रमुख संसदीय औजारहरूको भिन्न भूमिका',
          '*शून्य समय* मा १ मिनेटमा आकस्मिक स्थानीय समस्या उठाइन्छ; *विशेष समय* मा दलगत आधारमा राष्ट्रिय विषयमा बहस हुन्छ; *ध्यानाकर्षण प्रस्ताव* ले सम्बन्धित मन्त्रीको औपचारिक जवाफ माग्छ भने *स्थगन प्रस्ताव* ले नियमित कार्यसूची रोकेर अत्यावश्यक सङ्कटमाथि छलफल गराउँछ ।',
        ],
        [
          '२. मन्त्रीको अनुपस्थिति र आश्वासन ट्र्याकिङ सुधार',
          'शून्य समयमा मन्त्री अनुपस्थित हुने र बोलेका आश्वासन थन्किने प्रवृत्ति अन्त्य गर्न "संसदीय आश्वासन ट्र्याकर" मार्फत उठेका विषयमा १५ दिनभित्र लिखित कार्यान्वयन प्रतिवेदन अनिवार्य गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'मन्त्रीको उपस्थिति र १५ दिने लिखित जवाफ ट्र्याकिङले संसदीय समयलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Accurately differentiated Zero Hour, Special Hour, Calling-Attention, and Adjournment motions.', 'शून्य, विशेष, ध्यानाकर्षण र स्थगन प्रस्तावको सही भिन्नता छुट्याइएको ।'],
      ['Diagnosed ministerial absenteeism and proposed a 15-day Assurance Tracker.', 'मन्त्री अनुपस्थिति औँल्याउँदै १५ दिने आश्वासन ट्र्याकिङ सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2151',
    subject: 'Legislative Governance',
    marks: 5,
    sourceTitle: 'Westminster Parliamentary Democracy & Nepal’s Legislative Practice',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Opposition’s Shadow-Governance Role vs Prolonged House Obstructions',
      question:
        'In Nepal’s Federal Parliament and Provincial Assemblies, prolonged rostrum encirclement (*Rostrum Gherao*) routinely paralyzes entire legislative sessions. Contrast disruptive obstruction with constructive Shadow Cabinet accountability.',
      introduction:
        'A vibrant opposition scrutinizes budgets, drafts alternative policy bills, and defends minorities—without robbing citizens of functional legislative sessions.',
      sections: [
        [
          '1. Democratic Cost of Chronic House Obstructions',
          'Blocking sittings for weeks over singular political demands stalls critical federal implementation bills (like Police Adjustment or Civil Service Acts), forces Cabinet rule via Art. 114 Ordinances, and erodes public trust in democracy.',
        ],
        [
          '2. Institutionalizing Opposition Days & Shadow Committees',
          'Reserve statutory "Opposition Days" setting weekly floor agendas, guarantee proportional Opposition chairs on key oversight panels (like PAC), and publish constructive *Shadow Cabinet* counter-budgets and clause-by-clause bill amendments rather than total boycotts.',
        ],
      ],
      conclusion:
        'Structured Opposition Days and Shadow-Cabinet policy rigor replace self-defeating chamber shutdowns with persuasive scrutiny.',
    },
    ne: {
      title: 'संसदीय प्रतिपक्षको रचनात्मक छाया–सरकार भूमिका बनाम लगातारको संसद् अवरोध',
      question:
        'सङ्घ र प्रदेश सभामा रोस्ट्रम घेराउ र लामो संसद् अवरोधले महत्त्वपूर्ण विधेयक र बजेट छलफल थप्प पार्ने गरेको छ । अवरोधको सट्टा रचनात्मक छाया–सरकार (Shadow Cabinet) र वैकल्पिक संसदीय निगरानी कसरी विकास गर्न सकिन्छ ?',
      introduction:
        'बलियो प्रतिपक्षको धर्म संसद् बन्द गर्नु होइन, तथ्य र वैकल्पिक नीतिसहित सरकारका कमजोरी जनतासामु उजागर गर्नु हो ।',
      sections: [
        [
          '१. लगातार संसद् अवरोधको लोकतान्त्रिक मूल्य',
          'हप्तौँ सदन अवरुद्ध हुँदा अत्यावश्यक सङ्घीय कानुन निर्माण रोकिन्छ, अध्यादेश (धारा ११४) बाट शासन गर्ने बहाना मिल्छ र जनप्रतिनिधि संस्थाप्रति नै नागरिक वितृष्णा बढ्दछ ।',
        ],
        [
          '२. प्रतिपक्ष दिवस र छाया–मन्त्रिपरिषद् अभ्यास',
          'संसदीय नियमावलीमा प्रतिपक्षले कार्यसूची तोक्ने "प्रतिपक्ष दिवस" (Opposition Day) राख्ने, लेखा समितिलगायत निगरानी समितिमा नेतृत्व सुनिश्चित गर्ने तथा छाया–मन्त्रिपरिषद्मार्फत वैकल्पिक बजेट र विधेयक संशोधन पेस गर्ने संस्कृति विकास गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रतिपक्ष दिवस र वैकल्पिक नीति प्रस्तुत गर्ने छाया–अभ्यासले संसद्लाई अवरोध होइन, विमर्शको केन्द्र बनाउँछ ।',
    },
    rubric: [
      ['Showed how prolonged boycotts stall essential laws and invite ordinance rule.', 'सदन अवरोधले कानुन निर्माण रोकी अध्यादेश संस्कृति निम्त्याएको विश्लेषण गरिएको ।'],
      ['Proposed Opposition Days, PAC leadership norms, and Shadow Cabinet policy alternatives.', 'प्रतिपक्ष दिवस र रचनात्मक छाया–मन्त्रिपरिषद् सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2152',
    subject: 'Fiscal Federalism',
    marks: 10,
    sourceTitle: 'Inter-Governmental Fiscal Management Act 2074 & NNRFC Grant Guidelines',
    sourcePath: PF_PDF,
    en: {
      title: 'Subnational Fiscal Equalization Grant Formula: Balancing Population, Area, HDI & Cost Index',
      question:
        'Evaluate the criteria used by the National Natural Resources and Fiscal Commission (NNRFC) to distribute Fiscal Equalization Grants (*Bittiya Samarikaran Anudan*) to 7 provinces and 753 local levels. Why do Himalayan/Karnali municipalities argue population-heavy weights perpetuate regional inequality?',
      introduction:
        'Fiscal equalization must bridge the gap between a local government’s standard expenditure needs and its realistic own-source revenue capacity.',
      sections: [
        [
          '1. NNRFC Formula Architecture & Himalayan Cost Disadvantage',
          'Under Art. 60(3) and the NNRFC Act 2074, equalization weights combine expenditure need and revenue capacity using Population (~70% historic weight across sub-indices), Geographical Area (~15%), Human Development Index/Deprivation (~5%), and Socio-Economic Inequality/Cost Index (~10%). Sparsely populated Himalayan/Karnali palikas argue heavy population weighting starves rugged terrains where building 1 km of road or maintaining health posts costs 3x–5x Terai plains.',
        ],
        [
          '2. Refining Expenditure-Cost Normalization & Fiscal Effort Rewards',
          'Increase weighting for *Unit Cost of Service Delivery* (remoteness, slope, winter energy need) and *Multi-Dimensional Poverty*, separate genuine low tax-base poverty from lax tax collection (*revenue effort*), and lock multi-year equalization predictability so Kathmandu’s mid-year cuts do not derail rural municipal budgets.',
        ],
      ],
      conclusion:
        'Calibrating cost-adjusted expenditure need alongside fair tax-effort benchmarks delivers genuine spatial equity across Nepal’s geography.',
    },
    ne: {
      title: 'वित्तीय समानीकरण अनुदान सूत्र: जनसङ्ख्या, क्षेत्रफल, मानव विकास र लागत सूचकको सन्तुलन',
      question:
        'राष्ट्रिय प्राकृतिक स्रोत तथा वित्त आयोग (NNRFC) ले प्रदेश र स्थानीय तहलाई वित्तीय समानीकरण अनुदान बाँडफाँट गर्दा प्रयोग गर्ने सूचकहरूको मूल्याङ्कन गर्नुहोस् । हिमाली र कर्णालीका पालिकाहरूले जनसङ्ख्या–केन्द्रित भारले क्षेत्रीय असमानता बढाएको तर्क किन गर्दछन् ?',
      introduction:
        'वित्तीय समानीकरण अनुदानको मूल मर्म न्यूनतम खर्च आवश्यकता र आन्तरिक राजस्व क्षमताबीचको खाडल पुरी समतामूलक सेवा सुनिश्चित गर्नु हो ।',
      sections: [
        [
          '१. हालको सूत्र संरचना र हिमाली लागत असमानता',
          'जनसङ्ख्या (प्रमुख भार), क्षेत्रफल, मानव विकास सूचकाङ्क र सामाजिक–आर्थिक असमानता सूचकमा आधारित सूत्रमा जनसङ्ख्याको हिस्सा अत्यधिक हुँदा कम जनसङ्ख्या तर विशाल भूगोल र कडा भौगोलिक लागत भएका हिमाली/कर्णाली पालिकाहरूले सडक–स्वास्थ्यको ३–५ गुणा महँगो एकाइ लागत धान्न नसक्ने गुनासो छ ।',
        ],
        [
          '२. एकाइ सेवा लागत र कर–प्रयास समायोजन सुधार',
          'सूत्रमा भौगोलिक विकटता र एकाइ सेवा लागत (Unit Cost Index) तथा बहुआयामिक गरिबीको भार बढाउने, कमजोर कर आधार र कर उठाउने आलस्य (Tax Effort) छुट्याउने तथा आर्थिक वर्षको बीचमा सङ्घबाट समानीकरण अनुदान नकाटिने कानुनी सुनिश्चितता गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'लागत–समायोजित खर्च आवश्यकता र कर–प्रयास प्रोत्साहनले भौगोलिक न्यायसहितको वित्तीय सङ्घीयता बलियो बनाउँछ ।',
    },
    rubric: [
      ['Analyzed NNRFC parameters (population, area, HDI, inequality) and sparse-mountain unit-cost gaps.', 'आयोगका चार सूचक र हिमाली/कर्णाली एकाइ लागत असमानता स्पष्ट गरिएको ।'],
      ['Proposed higher unit-cost/poverty weights, revenue-effort distinction, and banning mid-year cuts.', 'एकाइ लागत भार वृद्धि र मध्य–वर्ष कटौती निषेध सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2153',
    subject: 'Fiscal Federalism & Grants',
    marks: 10,
    sourceTitle: 'Constitution Art. 60 & Inter-Governmental Fiscal Management Act 2074',
    sourcePath: PF_PDF,
    en: {
      title: 'Conditional (*Sasharta*), Matching (*Samapurak*) & Special (*Bishesh*) Grants Effectiveness Critique',
      question:
        'Over-reliance on fragmented federal Conditional Grants (*Sasharta Anudan*) reduces local assemblies into federal branch offices, while Matching and Special grants face political favoritism. Evaluate grant-mix reforms for authentic fiscal autonomy.',
      introduction:
        'Unconditional equalization preserves local democratic choice, whereas micromanaged conditional transfers erode subnational ownership and distort local priorities.',
      sections: [
        [
          '1. Distortions Across Conditional, Matching & Special Transfers',
          'Conditional transfers often bundle thousands of micro-earmarked schemes (down to Rs. 500k club buildings) chosen by federal MPs, violating Art. 57 local autonomy. Meanwhile, *Samapurak* (50:50 matching infrastructure) favors rich urban palikas able to co-fund, leaving impoverished rural municipalities out, and *Bishesh* grants suffer ad-hoc lobbying.',
        ],
        [
          '2. Consolidating Block Conditional Transfers & Objective Scoring',
          'Shift from project-by-project micro *Sasharta* to broad outcome-based sectoral block grants (e.g., Basic Health, School Quality), drop poor palikas’ *Samapurak* co-financing floor from 50% to 10%–20% tiered by fiscal capacity, and publish NNRFC-scored transparent criteria before awarding Special Grants.',
        ],
      ],
      conclusion:
        'Replacing micro-earmarked transfers with tiered matching floors and broad outcome grants balances national standards with local autonomy.',
    },
    ne: {
      title: 'सशर्त, समपूरक र विशेष अनुदानको प्रभावकारिता तथा वित्तीय स्वायत्तता सुधार',
      question:
        'टुक्रे सङ्घीय योजनासहितको सशर्त अनुदानले स्थानीय तहको स्वायत्तता खुम्च्याएको र समपूरक तथा विशेष अनुदानमा राजनीतिक पहुँच हाबी भएको आलोचना छ । अनुदान संरचनामा आवश्यक सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'निःसर्त अनुदानले स्थानीय प्राथमिकता बलियो बनाउँछ भने अत्यधिक सूक्ष्म सशर्त अनुदानले स्थानीय सरकारलाई सङ्घीय शाखा कार्यालयमा सीमित गरिदिन्छ ।',
      sections: [
        [
          '१. तीनै अनुदानमा देखिएका व्यावहारिक विकृति',
          'सशर्त अनुदानमा ५–१० लाखका ससाना टुक्रे कार्यक्रम थोपरिँदा स्थानीय प्राथमिकता मिचिएको छ; समपूरक अनुदानमा ५०% सह–लगानी सर्तले धनी सहरी पालिकालाई फाइदा र गरिब ग्रामीण पालिकालाई वञ्चित गरेको छ भने विशेष अनुदानमा पहुँचवाद हाबी छ ।',
        ],
        [
          '२. नतिजा–आधारित सशर्त र तहगत समपूरक सुधार',
          'टुक्रे सशर्त योजना हटाई क्षेत्रगत नतिजामा आधारित एकमुष्ट सशर्त अनुदान दिने, कमजोर पालिकाका लागि समपूरक सह–लगानी सीमा १०%–२०% मा झार्ने र विशेष अनुदान पूर्ण वस्तुगत अङ्कभारका आधारमा मात्र वितरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नतिजामुखी क्षेत्रगत अनुदान र क्षमता–आधारित समपूरक सह–लगानीले वित्तीय सङ्घीयतामा समता र स्वायत्तता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Critiqued micro-earmarked Sasharta schemes and 50% Samapurak barriers harming poor palikas.', 'टुक्रे सशर्त योजना र गरिब पालिकालाई समपूरक ५०% को अवरोध औँल्याइएको ।'],
      ['Proposed broad outcome grants, capacity-tiered co-financing (10–20%), and open Bishesh scoring.', 'क्षेत्रगत अनुदान, तहगत सह–लगानी र पारदर्शी अङ्कभार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2154',
    subject: 'Public Debt & Parliamentary Control',
    marks: 5,
    sourceTitle: 'Constitution Art. 115 & Public Debt Management Act 2079',
    sourcePath: PF_PDF,
    en: {
      title: 'Sovereign Debt Transparency & Parliamentary Borrowing Consent Under Art. 115',
      question:
        'With Nepal’s public debt rising past 42% of GDP and debt-servicing crowding out capital budgets, explain how Article 115 and the Public Debt Management Act 2079 ensure legislative oversight over domestic and external borrowing.',
      introduction:
        'Every rupee borrowed by the Executive binds future generations of taxpayers—making transparent legislative ceilings an essential constitutional guardrail.',
      sections: [
        [
          '1. Constitutional & Statutory Debt Safeguards',
          'Article 115 prohibits raising any public loan or offering sovereign guarantees except pursuant to federal law; the Public Debt Management Act 2079 consolidates treasury borrowing under PDMO, requires annual borrowing ceilings approved inside the Appropriation/Debt Act, and subjects subnational borrowing to NNRFC caps.',
        ],
        [
          '2. Strengthening Debt-Sustainability & Project-Return Audits',
          'Require publishing a mandatory *Debt Sustainability Analysis (DSA)* and cost-benefit justification before signing bilateral/commercial foreign loans, ban using external debt for recurrent salaries, and empower Parliamentary Finance Committees to scrutinize hidden SOE guaranteed debts.',
        ],
      ],
      conclusion:
        'Strict adherence to Art. 115 ceilings and productive-only capital borrowing shields macroeconomic sovereignty from debt distress.',
    },
    ne: {
      title: 'सार्वजनिक ऋण पारदर्शिता र धारा ११५ अन्तर्गत संसदीय स्वीकृति',
      question:
        'नेपालको सार्वजनिक ऋण कुल गार्हस्थ्य उत्पादनको ४२% नाघ्दै साँवा–ब्याज भुक्तानीले विकास बजेट च्यापिरहेको अवस्थामा संविधानको धारा ११५ र सार्वजनिक ऋण व्यवस्थापन ऐन २०७९ ले संसदीय नियन्त्रण कसरी सुनिश्चित गर्दछ, लेख्नुहोस् ।',
      introduction:
        'कार्यपालिकाले उठाउने ऋणको भार भावी पुस्ताका करदातामाथि पर्ने भएकाले संसदीय पूर्वस्वीकृति र पारदर्शी सीमा संवैधानिक अपरिहार्यता हो ।',
      sections: [
        [
          '१. संवैधानिक तथा कानुनी ऋण सुरक्षा कवच',
          'धारा ११५ ले सङ्घीय ऐनबिना कुनै ऋण उठाउन वा जमानी दिन निषेध गरेको छ; सार्वजनिक ऋण व्यवस्थापन ऐन २०७९ ले वार्षिक ऋण सीमा संसद्बाट पारित गर्ने, PDMO मार्फत व्यवस्थापन गर्ने र प्रदेश–स्थानीय ऋणमा वित्त आयोगको सीमा लागू गर्ने व्यवस्था गरेको छ ।',
        ],
        [
          '२. ऋण दिगोपन र उत्पादक उपयोग कडाइ',
          'द्विपक्षीय वा व्यावसायिक वैदेशिक ऋण सम्झौतापूर्व अनिवार्य ऋण दिगोपन विश्लेषण (DSA) सार्वजनिक गर्ने, चालु खर्चमा ऋण प्रयोग पूर्ण निषेध गर्ने र सरकारी संस्थानको जमानी ऋणसमेत संसदीय अर्थ समितिमा पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'धारा ११५ को सीमा कडाइ र पुँजीगत प्रतिफलमुखी ऋण परिचालनले देशलाई ऋण सङ्कटबाट जोगाउँछ ।',
    },
    rubric: [
      ['Cited Art. 115 parliamentary consent requirement and Public Debt Management Act 2079.', 'धारा ११५ र सार्वजनिक ऋण व्यवस्थापन ऐन २०७९ को व्यवस्था उल्लेख गरिएको ।'],
      ['Proposed pre-loan DSA disclosure, strict capital-use rule, and SOE guarantee scrutiny.', 'ऋण दिगोपन विश्लेषण र संस्थान जमानी निगरानी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2155',
    subject: 'Financial & Cooperative Governance',
    marks: 10,
    sourceTitle: 'Cooperative Act 2074 & Cooperative Regulation Reforms',
    sourcePath: GG_PDF,
    en: {
      title: 'Cooperative Societies Governance (Cooperative Act 2074) & Depositor Crisis Oversight',
      question:
        'Thousands of small savers across urban Nepal lost lifetime deposits in collapsing Saving and Credit Cooperatives (SACCOs) due to insider lending, fake audits, and three-tier regulatory fragmentation. Design a comprehensive cooperative governance rescue and supervision reform.',
      introduction:
        'Recognized as Nepal’s third economic pillar (Art. 50), cooperatives uplift rural livelihoods only when strict prudential oversight prevents pyramid-style embezzlement.',
      sections: [
        [
          '1. Causes of the Multi-Billion Cooperative Crisis',
          'Fragmented registration across federal (only 125+), provincial (~6,000), and municipal (~25,000) desks lacking chartered accountants left large billion-rupee urban SACCOs unsupervised; violators flouted Cooperative Act 2074 member-only lending rules to divert deposits into speculative real estate.',
        ],
        [
          '2. Second-Tier Regulator, Asset Recovery & Depositor Insurance',
          'Immediately operationalize the statutory *National Cooperative Regulatory Authority* enforcing NRB-aligned capital adequacy and single-borrower caps on SACCOs > Rs. 25 crore; digitize mandatory COPOMIS live reporting, empower a fast-track Asset Management Commission to liquidate defrauded promoters’ frozen properties for small-depositor refunds, and establish mandatory Deposit & Credit Guarantee coverage.',
        ],
      ],
      conclusion:
        'Unified prudential supervision, swift promoter-asset recovery, and deposit insurance restore faith in Nepal’s genuine grassroots cooperative movement.',
    },
    ne: {
      title: 'सहकारी सुशासन (सहकारी ऐन २०७४) र बचतकर्ता सङ्कट समाधानका नियमन सुधार',
      question:
        'सहरी बचत तथा ऋण सहकारीमा सञ्चालकको स्वार्थपरक कर्जा, नक्कली लेखापरीक्षण र तीन तहको कमजोर नियमनले हजारौँ साना बचतकर्ताको रकम डुबेको छ । सहकारी ऐन २०७४ को सन्दर्भमा बचत फिर्ता र कडा नियमन सुधार प्रस्तुत गर्नुहोस् ।',
      introduction:
        'संविधानले तीनखम्बे अर्थनीतिको एक स्तम्भ मानेको सहकारी क्षेत्र सट्टेबाजी र ठगीबाट मुक्त भई सदस्य–केन्द्रित मितव्ययितामा फर्कनुपर्दछ ।',
      sections: [
        [
          '१. बहु–अर्ब सहकारी सङ्कटका संरचनात्मक कारण',
          'सङ्घ, प्रदेश र स्थानीय गरी तीन तहमा बाँडिएको नियमनमा दक्ष वित्तीय निरीक्षक अभाव हुँदा ठुला सहरी सहकारीहरूले सदस्य–सीमा नाघी घरजग्गामा जथाभाबी लगानी गरे र नक्कली लेखापरीक्षणबाट सङ्कट लुकाइयो ।',
        ],
        [
          '२. दोस्रो तहको नियामक र सम्पत्ति व्यवस्थापन सुधार',
          'स्वतन्त्र राष्ट्रिय सहकारी नियमन प्राधिकरण सक्रिय पारी रु. २५ करोडभन्दा माथिका सहकारीमा राष्ट्र बैङ्कसरह पुँजी पर्याप्तता र एकल कर्जा सीमा लागू गर्ने, COPOMIS प्रणाली अनिवार्य गर्ने तथा ठग सञ्चालकको रोक्का सम्पत्ति लिलामी गरी साना बचतकर्तालाई क्रमशः फिर्ता दिलाउने अधिकारसम्पन्न आयोग र बचत बिमा कोष स्थापना गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सबल नियामक प्राधिकरण, सम्पत्ति असुली र निक्षेप सुरक्षणले वास्तविक ग्रामीण सहकारी अभियानको गरिमा बचाउँछ ।',
    },
    rubric: [
      ['Diagnosed three-tier regulatory fragmentation, real-estate diversion, and fake SACCO audits.', 'तीन तहको कमजोर नियमन, घरजग्गा लगानी र नक्कली लेखापरीक्षण पहिचान गरिएको ।'],
      ['Proposed National Cooperative Regulatory Authority, COPOMIS transparency, asset recovery, and deposit insurance.', 'राष्ट्रिय नियामक प्राधिकरण, सम्पत्ति लिलामी र बचत बिमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2156',
    subject: 'Public Enterprise Governance',
    marks: 10,
    sourceTitle: 'Public Enterprises Performance Reviews & OECD SOE Guidelines',
    sourcePath: PF_PDF,
    en: {
      title: 'Holding-Company Restructuring & Corporate Governance Reform for Loss-Making Public Enterprises (SOEs)',
      question:
        'Out of Nepal’s 44 public enterprises (SOEs), chronic loss-makers like Nepal Airlines and state industrial units drain Treasury bailouts while accumulating unfunded pension liabilities and *Beruju*. Evaluate holding-company restructuring and board governance reforms.',
      introduction:
        'State-owned enterprises must deliver strategic public missions with commercial discipline rather than serving as political patronage parking lots.',
      sections: [
        [
          '1. Anatomy of SOE Dysfunction in Nepal',
          'Line ministries simultaneously act as owner, regulator, and political patron—appointing partisan MDs/Boards without aviation, banking, or manufacturing credentials, enforcing below-cost political pricing without transparent CSO subsidies, and hiding multi-year audited financial statements.',
        ],
        [
          '2. Separating Ownership via a Professional Holding Structure',
          'Transfer commercial SOE equity out of political line ministries into an autonomous *Nepal Public Asset Holding Company* governed under OECD SOE Guidelines: select boards strictly via professional merit rosters, sign public annual performance compacts with clear *Community Service Obligation (CSO)* reimbursements, mandate IFRS annual audits, and liquidate or lease irredeemable defunct shells.',
        ],
      ],
      conclusion:
        'Insulating SOE boards inside a transparent holding company ends bailout bleed while turning viable public firms profitable.',
    },
    ne: {
      title: 'घाटामा रहेका सार्वजनिक संस्थानको होल्डिङ–कम्पनी पुनर्संरचना र संस्थागत सुशासन सुधार',
      question:
        'नेपालका ४४ सार्वजनिक संस्थानमध्ये नेपाल वायुसेवा निगम र कतिपय औद्योगिक संस्थान बर्सेनि राज्यकोषको भार र बेरुजुको खानी बनेका छन् । होल्डिङ–कम्पनी मोडेल र सञ्चालक समिति सुशासन सुधारको विश्लेषण गर्नुहोस् ।',
      introduction:
        'सार्वजनिक संस्थानहरू राजनीतिक कार्यकर्ता भर्ती केन्द्र होइन, व्यावसायिक दक्षतासहित रणनीतिक सेवा र लाभांश दिने निकाय बन्नुपर्दछ ।',
      sections: [
        [
          '१. सार्वजनिक संस्थान असफलताका कारण',
          'सम्बन्धित मन्त्रालय नै मालिक, नियामक र भर्तीकर्ता बन्दा अयोग्य राजनीतिक नियुक्ति हुने, व्यावसायिक मूल्यविपरीत सस्तो मूल्य तोकिने र समयमै लेखापरीक्षण तथा वार्षिक प्रतिवेदन सार्वजनिक नहुने समस्या छ ।',
        ],
        [
          '२. व्यावसायिक होल्डिङ संरचना र OECD सुशासन सुधार',
          'मन्त्रालयको प्रत्यक्ष स्वामित्व हटाई स्वायत्त "नेपाल सार्वजनिक सम्पत्ति होल्डिङ कम्पनी" मार्फत संस्थान व्यवस्थापन गर्ने, विज्ञ रोस्टरबाट सञ्चालक/कार्यकारी प्रमुख छनोट गर्ने, सामाजिक दायित्व (CSO) बापत पारदर्शी शोधभर्ना दिने र बन्द रुग्ण संस्थान खारेज वा लिजमा दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वामित्व र नियामक भूमिका छुट्याउने व्यावसायिक होल्डिङ मोडलले सार्वजनिक संस्थानको वित्तीय र सेवा साख पुनःस्थापित गर्दछ ।',
    },
    rubric: [
      ['Identified ministry owner-regulator conflict, political appointments, and uncompensated CSO burdens.', 'मन्त्रालयको दोहोरो स्वार्थ र राजनीतिक नियुक्ति समस्या औँल्याइएको ।'],
      ['Recommended an autonomous SOE Holding Company, merit boards, IFRS audits, and CSO transparency.', 'स्वायत्त होल्डिङ कम्पनी, विज्ञ बोर्ड र पारदर्शी CSO शोधभर्ना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2157',
    subject: 'Economic Governance & Privatization',
    marks: 5,
    sourceTitle: 'Privatization Act 2050 & Public Asset Audit Lessons',
    sourcePath: PF_PDF,
    en: {
      title: 'Privatization Act 2050 Lessons: Asset Valuation Transparency & Labor Safeguards',
      question:
        'Nepal’s first-wave privatization of 30 public enterprises in the 1990s under the Privatization Act 2050 left mixed legacies—from Bhrikuti Paper and Bansbari Shoe closures to land-grab allegations. Summarize governance lessons for future divestment or PPP leases.',
      introduction:
        'Transferring state assets without strict land-use covenants and realistic independent valuations risks replacing state monopolies with speculative real-estate windfalls.',
      sections: [
        [
          '1. Key Failures of the 1990s Privatization Wave',
          'Undervalued factory land enabled buyers to shut industrial lines, strip machinery, and repurpose subsidized public plots into commercial real estate—leaving displaced workers battling prolonged severance disputes without viable enterprise revival.',
        ],
        [
          '2. Modernizing Divestment & Asset-Lease Rules',
          'Prefer time-bound *Management Contracts or Productive Asset Leases* retaining land ownership with the state; mandate independent international valuation published pre-bid, lock industrial/employment continuity covenants with clawback forfeiture clauses, and ring-fence statutory worker gratuity funds before closing.',
        ],
      ],
      conclusion:
        'Retaining underlying public land while enforcing production clawbacks ensures private capital revives factories rather than liquidating land.',
    },
    ne: {
      title: 'निजीकरण ऐन २०५० का पाठ: सम्पत्ति मूल्याङ्कन पारदर्शिता र श्रमिक संरक्षण',
      question:
        'निजीकरण ऐन २०५० अन्तर्गत विगतमा गरिएका ३० सार्वजनिक संस्थान निजीकरण (जस्तै भृकुटी कागज, बाँसबारी छाला) बाट प्राप्त तितो अनुभव समीक्षा गर्दै भावी विनिवेश वा लिजका लागि सुशासन मापदण्ड लेख्नुहोस् ।',
      introduction:
        'कठोर उत्पादन सर्त र पारदर्शी मूल्याङ्कनबिना सरकारी सम्पत्ति हस्तान्तरण गर्दा उद्योग सञ्चालनको सट्टा जग्गा हडप्ने प्रवृत्तिको जन्म हुन्छ ।',
      sections: [
        [
          '१. विगतको निजीकरणका मुख्य कमजोरी',
          'कारखानाको जग्गा न्यून मूल्याङ्कन हुँदा क्रेताहरूले मेसिन बेच्ने, उद्योग बन्द गर्ने र सरकारी जग्गा घरजग्गा कारोबारमा प्रयोग गर्ने अवस्था आयो, जसबाट श्रमिकहरू उपदानका लागि वर्षौँ भौँतारिनुपर्‍यो ।',
        ],
        [
          '२. आधुनिक लिज र श्रमिक सुरक्षा मापदण्ड',
          'जग्गाको स्वामित्व राज्यमै राखी उत्पादन–आधारित दीर्घकालीन लिज वा व्यवस्थापन करार रोज्ने, बोलपत्रपूर्व स्वतन्त्र सम्पत्ति मूल्याङ्कन सार्वजनिक गर्ने, उद्योग बन्द गरे सम्पत्ति फिर्ता हुने (Clawback) सर्त र श्रमिक उपदान कोष सुरक्षित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जग्गा स्वामित्व राज्यमै राख्ने नीति र उत्पादन–आधारित फिर्ता सर्तले भावी निजी साझेदारीलाई सुरक्षित बनाउँछ ।',
    },
    rubric: [
      ['Analyzed 1990s undervaluation, asset-stripping/land-conversion, and worker arrears.', 'न्यून मूल्याङ्कन, जग्गा दुरुपयोग र श्रमिक उपदान समस्या औँल्याइएको ।'],
      ['Proposed retaining state land via productive leases, open valuation, and clawback covenants.', 'जग्गा राज्यमै राख्ने लिज, पारदर्शी मूल्याङ्कन र Clawback सर्त सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2158',
    subject: 'Fundamental Rights Implementation',
    marks: 5,
    sourceTitle: 'Constitution Art. 35 & Public Health Service Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Operationalizing Right to Health (Art. 35): Enforcing Free Basic Care Across Rural Wards',
      question:
        'Article 35 guarantees every citizen free basic health services and emergency medical care—yet ward health posts frequently lack essential 98 free drugs and diagnostic staff. Suggest governance fixes across three tiers.',
      introduction:
        'Constitutional right to health fails the rural poor if prescribed "free medicines" sit out of stock at local health posts, forcing catastrophic out-of-pocket spending.',
      sections: [
        [
          '1. Supply-Chain & Inter-Tier Governance Gaps',
          'Overlapping federal, provincial, and municipal medicine procurement causes either expiry hoarding or acute ward stock-outs, while under-trained *Basic Health Centers* refer simple emergencies to expensive urban private hospitals.',
        ],
        [
          '2. Pooled Procurement, Live Stock Dashboards & Emergency Funds',
          'Use provincial pooled e-bidding for economies of scale while retaining municipal last-mile stock alerts (*eLMIS* public dashboard), enforce mandatory doctor/paramedic retention bonuses in remote wards, and require private hospitals to provide initial emergency stabilization under Public Health Service Act 2075 backed by an automated municipal reimbursement pool.',
        ],
      ],
      conclusion:
        'Pooled drug procurement, live ward-stock visibility, and enforceable private-ER stabilization turn Art. 35 into tangible rural protection.',
    },
    ne: {
      title: 'स्वास्थ्यको मौलिक हक (धारा ३५) कार्यान्वयन: ग्रामीण वडासम्म निःशुल्क आधारभूत सेवा सुनिश्चितता',
      question:
        'संविधानको धारा ३५ ले निःशुल्क आधारभूत स्वास्थ्य र आकस्मिक उपचारको ग्यारेन्टी गरे पनि ग्रामीण स्वास्थ्य चौकीमा ९८ प्रकारका निःशुल्क औषधि र जनशक्ति अभाव कायमै छ । तीन तहबीचको सुशासन सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'वडा स्वास्थ्य केन्द्रमा निःशुल्क औषधि नपाएर गरिब नागरिक निजी क्लिनिकमा ऋण काढ्न बाध्य हुनु संवैधानिक हकको विफलता हो ।',
      sections: [
        [
          '१. औषधि खरिद र तीन तहको समन्वय खाडल',
          'सङ्घ, प्रदेश र पालिकाको खरिद तालमेल नमिल्दा कतै म्याद गुज्रिने त कतै औषधि अभाव हुने तथा सामान्य आकस्मिक सेवाको लागिसमेत महँगो सहर पठाउनुपर्ने अवस्था छ ।',
        ],
        [
          '२. एकीकृत खरिद, डिजिटल मौज्दात र आकस्मिक उपचार कोष',
          'प्रदेशस्तरीय एकीकृत ई–खरिद गरी सस्तो दरमा औषधि जुटाउने, प्रत्येक स्वास्थ्य चौकीको औषधि मौज्दात सार्वजनिक ड्यासबोर्ड (eLMIS) मा देखाउने र जनस्वास्थ्य ऐन २०७५ अनुसार निजी अस्पतालको आकस्मिक स्थिरीकरण सेवाको भुक्तानी पालिका कोषबाट स्वचालित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकीकृत खरिद र पारदर्शी डिजिटल मौज्दातले धारा ३५ को निःशुल्क स्वास्थ्य हकलाई कागजबाट नागरिकसम्म पुर्‍याउँछ ।',
    },
    rubric: [
      ['Identified fragmented 3-tier medicine procurement, ward stock-outs, and emergency gaps.', 'खरिद विखण्डन र वडामा निःशुल्क औषधि अभाव औँल्याइएको ।'],
      ['Proposed provincial pooled tenders, public eLMIS stock tracking, and ER stabilization reimbursement.', 'प्रदेश एकीकृत खरिद, eLMIS ड्यासबोर्ड र आकस्मिक शोधभर्ना सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2159',
    subject: 'Criminal Justice & Human Rights',
    marks: 5,
    sourceTitle: 'Constitution Art. 21 & Crime Victim Protection Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Rights of Crime Victims (Art. 21) & Witness Protection Implementation Gaps',
      question:
        'Article 21 elevates crime victims’ rights to case information, socio-economic rehabilitation, and compensation into Fundamental Rights—yet intimidated witnesses routinely turn hostile. Identify implementation gaps under the Crime Victim Protection Act 2075.',
      introduction:
        'Criminal justice has historically obsessed over state-versus-accused battles while abandoning traumatized victims and threatened witnesses to retaliation.',
      sections: [
        [
          '1. Implementation Deficits in Victim & Witness Protection',
          'Victim Relief Funds (*Pidit Rahat Kosh*) remain undercapitalized because convict fines go uncollected; lack of witness relocation, masked testimony, or video-link hearings allows wealthy or politically shielded accused to coerce hostile retractions.',
        ],
        [
          '2. Operationalizing Digital Case Alerts & Witness Shielding',
          'Mandate automatic SMS/portal status updates to victims on bail, hearing, and release dates (Act 2075 Sec. 7), operationalize *in-camera* and encrypted remote testimony booths across all 77 District Courts, and guarantee interim emergency state compensation within 30 days ahead of trial closure.',
        ],
      ],
      conclusion:
        'Enforcing witness anonymity and prompt interim relief restores dignity to victims and stops trial collapses.',
    },
    ne: {
      title: 'अपराध पीडितको संवैधानिक हक (धारा २१) र साक्षी संरक्षण कार्यान्वयनका खाडल',
      question:
        'धारा २१ र अपराध पीडित संरक्षण ऐन २०७५ ले पीडितलाई मुद्दाको जानकारी, सामाजिक पुनर्स्थापना र क्षतिपूर्तिको हक दिए पनि साक्षी होस्टाइल हुने र पीडित असुरक्षित रहने क्रम रोकिएको छैन । व्यावहारिक सुधार उपाय प्रस्तुत गर्नुहोस् ।',
      introduction:
        'पीडित र साक्षीलाई सुरक्षा दिन नसक्दा अपराधी उन्मुक्त हुने र न्यायप्रणालीप्रति नै जनभरोसा टुट्ने जोखिम बढ्दछ ।',
      sections: [
        [
          '१. पीडित तथा साक्षी संरक्षणका कमजोरी',
          'दोषीबाट जरिवाना असुली नहुँदा पीडित राहत कोष रित्तै छ भने गोप्य साक्षी कक्ष, सुरक्षा वा अडियो–भिडियो बकपत्र अभावमा शक्तिशाली अभियुक्तको धम्कीले साक्षी बयान फेर्न बाध्य हुन्छन् ।',
        ],
        [
          '२. डिजिटल मुद्दा सूचना र सुरक्षित साक्षी प्रणाली',
          'अभियुक्तको धरौटी, पेसी र रिहाइको स्वचालित SMS सूचना पीडितलाई दिने, ७७ वटै जिल्ला अदालतमा बन्द इजलास र भर्चुअल बकपत्र कक्ष सक्रिय पार्ने तथा फैसला कुर्नुअघि नै ३० दिनभित्र राज्यकोषबाट अन्तरिम क्षतिपूर्ति दिलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सुरक्षित साक्षी प्रविधि र तत्काल अन्तरिम राहतले पीडित न्याय सुनिश्चित गर्दै अपराध दण्डहीनता रोक्दछ ।',
    },
    rubric: [
      ['Linked uncollected fines and lack of witness protection to hostile retractions.', 'राहत कोष र साक्षी असुरक्षाले साक्षी होस्टाइल हुने समस्या औँल्याइएको ।'],
      ['Proposed automated victim case alerts, in-camera/remote testimony, and 30-day interim payouts.', 'स्वचालित सूचना, सुरक्षित बकपत्र र ३० दिने अन्तरिम क्षतिपूर्ति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2160',
    subject: 'Inclusive Constitutionalism',
    marks: 5,
    sourceTitle: 'Constitution Art. 12, 18 & 42 & Supreme Court Precedents (Sunil Babu Pant)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Intersex, LGBTIQ+ & Gender-Identity Inclusion Under Constitutional Equality (Art. 12 & Art. 18)',
      question:
        'Despite landmark recognition of gender and sexual minorities in Articles 12, 18, and 42 following *Sunil Babu Pant v. Nepal*, transgender and intersex citizens still face humiliating medical-proof hurdles in changing citizenship, NID, and passport records. Propose administrative reforms.',
      introduction:
        'True constitutional inclusion requires translating progressive paper guarantees into respectful, hassle-free identity and welfare services at every local ward and DAO.',
      sections: [
        [
          '1. Administrative Barriers Despite Progressive Text',
          'While Article 12 affirms gender identity citizenship and the Supreme Court affirmed self-identification, Citizenship Rule amendments and ward clerks frequently demand invasive medical certificates, blocking "Other" (*Anya*) or affirmed gender updates and stalling same-sex marriage registration.',
        ],
        [
          '2. Self-Identification Rules & Sensitized Frontline Desks',
          'Standardize simple self-declaration procedures without coercive surgery/medical proofs across Citizenship, NID, Passport, and Vital Events portals; train DAO, ward, and hospital staff on respectful gender-diverse intake, and launch anti-bullying and skill-grant tracks under Art. 42.',
        ],
      ],
      conclusion:
        'Replacing intrusive medical hurdles with standardized self-declaration turns Nepal’s pioneering constitutional equality into lived daily dignity.',
    },
    ne: {
      title: 'लैङ्गिक तथा यौनिक अल्पसङ्ख्यक (LGBTIQ+) र अन्तरलिङ्गी नागरिकको संवैधानिक समावेशीकरण (धारा १२ र १८)',
      question:
        'सुनिलबाबु पन्त मुद्दा र संविधानका धारा १२, १८ तथा ४२ मा लैङ्गिक तथा यौनिक अल्पसङ्ख्यकको हक सुनिश्चित भए पनि नागरिकता, राष्ट्रिय परिचयपत्र र विवाह दर्तामा अझै अपमानजनक चिकित्सकीय प्रमाण मागिने गुनासो छ । प्रशासनिक सुधार सुझाउनुहोस् ।',
      introduction:
        'प्रगतिशील संवैधानिक प्रावधानको सार्थकता वडा र प्रशासन कार्यालयमा नागरिकले पाउने सम्मानजनक व्यवहारमा निहित हुन्छ ।',
      sections: [
        [
          '१. कानुनी मान्यता र प्रशासनिक अवरोधबीचको खाडल',
          'संविधानले पहिचानअनुसारको नागरिकता र सर्वोच्च अदालतले स्व–अनुभूति मान्यता दिए पनि जिल्ला प्रशासन र वडामा चिकित्सा प्रमाणपत्र मागिने, "अन्य" वा परिवर्तित लैङ्गिक विवरण सच्याउन झन्झट हुने र विवाह दर्तामा अन्योल देखिने समस्या छ ।',
        ],
        [
          '२. स्व–घोषणा कार्यविधि र संवेदनशील सेवा डेस्क',
          'चिकित्सकीय शल्यक्रिया वा बाध्यकारी प्रमाणबिना सरल स्व–घोषणाका आधारमा नागरिकता, NID र राहदानी अद्यावधिक हुने एकरूप कार्यविधि लागू गर्ने, कर्मचारीलाई संवेदनशीलता तालिम दिने तथा धारा ४२ अन्तर्गत रोजगार–शिक्षा छात्रवृत्ति पहुँच विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सरल स्व–घोषणा कार्यविधि र सचेत प्रशासनले लैङ्गिक तथा यौनिक अल्पसङ्ख्यकको संवैधानिक समानतालाई व्यवहारमा उतार्दछ ।',
    },
    rubric: [
      ['Noted the gap between Arts. 12/18/42 guarantees and invasive medical-proof demands at DAOs.', 'संवैधानिक व्यवस्था र चिकित्सकीय प्रमाण माग्ने प्रशासनिक अवरोध औँल्याइएको ।'],
      ['Recommended self-declaration identity updates, portal uniformity, and staff sensitization.', 'सरल स्व–घोषणा कार्यविधि र कर्मचारी संवेदनशीलता तालिम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2161',
    subject: 'Local Governance & Child Protection',
    marks: 5,
    sourceTitle: 'Constitution Art. 39, Children Act 2075 & CFLG Directives',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Child Labor Elimination & Child-Friendly Local Governance (CFLG) Institutionalization',
      question:
        'Despite Nepal’s constitutional prohibition on hazardous child labor (Art. 39) and Children Act 2075, children still toil in brick kilns, transport, and domestic servitude. How can municipalities sustain Child-Friendly Local Governance (CFLG) beyond ceremonial declarations?',
      introduction:
        'A municipality deserves the "Child-Friendly" badge only when every vulnerable child is tracked out of hazardous labor and kept thriving in school.',
      sections: [
        [
          '1. Why Ceremonial CFLG Declarations Fall Short',
          'Many municipalities chase the 51 CFLG indicators once for ribbon-cutting plaques without funding permanent Child Welfare Officers (*Bal Kalyan Adhikari*), rescue shelters, or poverty-linked family stipends—allowing seasonal migration into brick kilns and eateries.',
        ],
        [
          '2. Permanent Municipal Child Protection Ecosystem',
          'Appoint dedicated Child Welfare Officers in all 753 palikas linked to ward Child Clubs, enforce surprise joint labor inspections of kilns/workshops/homes, tie municipal conditional cash transfers to 85% school attendance for at-risk Dalit/migrant families, and audit CFLG outcomes every two years.',
        ],
      ],
      conclusion:
        'Pairing active ward labor inspections with family school-retention stipends eradicates child labor permanently.',
    },
    ne: {
      title: 'बालश्रम उन्मूलन र बालमैत्री स्थानीय शासन (CFLG) को दिगो संस्थागतकरण',
      question:
        'धारा ३९ र बालबालिकासम्बन्धी ऐन २०७५ ले जोखिमपूर्ण बालश्रम निषेध गरे पनि इँटाभट्टा, यातायात र घरेलु श्रममा बालबालिका कायमै छन् । बालमैत्री स्थानीय शासन (CFLG) लाई औपचारिक घोषणामा सीमित नराखी दिगो बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'बालमैत्री नगर घोषणाको वास्तविक परीक्षा प्रत्येक बालक जोखिमपूर्ण श्रमबाट मुक्त भई विद्यालयमा टिक्नुमा निर्भर रहन्छ ।',
      sections: [
        [
          '१. औपचारिक CFLG घोषणाको कमजोरी',
          '५१ सूचक एकपटक पूरा गरी बोर्ड झुन्ड्याइए पनि स्थायी बाल कल्याण अधिकारी नियुक्ति, उद्धार कोष र गरिब परिवार लक्षित शिक्षा सहयोग नहुँदा बालबालिका पुनः इँटाभट्टा र होटेल श्रममा फर्किने गरेका छन् ।',
        ],
        [
          '२. स्थायी पालिका बाल संरक्षण प्रणाली',
          'सबै ७५३ पालिकामा समर्पित बाल कल्याण अधिकारी खटाउने, इँटाभट्टा–कार्यशालामा आकस्मिक अनुगमन गर्ने, अतिविपन्न परिवारलाई ८५% विद्यालय हाजिरी सर्तसहित छात्रवृत्ति भत्ता दिने र द्विवार्षिक CFLG पुनःपरीक्षण अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियमित श्रम निरीक्षण र गरिब परिवारलक्षित विद्यालय भत्ताले बालमैत्री स्थानीय शासनलाई दिगो बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed indicator-chasing CFLG ceremonies lacking Child Welfare Officers and poverty stipends.', 'औपचारिक घोषणा र बाल कल्याण अधिकारी/गरिबी भत्ता अभाव औँल्याइएको ।'],
      ['Proposed dedicated palika officers, workplace raids, and school-attendance family transfers.', 'बाल कल्याण अधिकारी, श्रम अनुगमन र हाजिरी–सर्त भत्ता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2162',
    subject: 'Electoral & Democratic Theory',
    marks: 5,
    sourceTitle: 'Constitutional Democracy & Local Governance Reform Debates',
    sourcePath: CONST_PDF,
    en: {
      title: 'Recalling Elected Representatives vs Fixed-Term Stability in Nepalese Local Democracy',
      question:
        'Frustrated by corrupt or absent mayors and ward chairs, civil groups occasionally demand introducing a "Right to Recall" (*Pratyavartan*). Weigh democratic accountability gains against destabilization and blackmail risks in Nepal’s context.',
      introduction:
        'Between five-year elections, citizens rightfully demand responsiveness—yet recall mechanisms must not turn local governance into permanent partisan warfare.',
      sections: [
        [
          '1. Arguments For and Against Recall Mechanisms',
          'Proponents note recall deters post-election arrogance and unchecked procurement abuse. Conversely, in Nepal’s hyper-polarized multiparty wards, low-threshold recall petitions risk relentless political vendettas by defeated runners-up, paralyzing hard decisions like zoning enforcement or tax collection.',
        ],
        [
          '2. High-Threshold Recall vs Robust Mid-Term Oversight',
          'Before considering recall—which would require narrow supermajority thresholds (e.g., 2-year cooling-off, verified signatures of 40%–50% voters, and judicial validation)—Nepal should first enforce existing tools: compulsory public hearings, CIAA swift corruption trials, automatic suspension upon graft indictment, and Ward Citizen Assemblies.',
        ],
      ],
      conclusion:
        'Enforcing mid-term anti-corruption suspension and strong assembly scrutiny offers safer accountability than easily weaponized recall elections.',
    },
    ne: {
      title: 'निर्वाचित जनप्रतिनिधिलाई फिर्ता बोलाउने अधिकार (Right to Recall) बनाम निश्चित कार्यकाल स्थायित्व',
      question:
        'कतिपय स्थानीय जनप्रतिनिधिको गैरजिम्मेवारी र भ्रष्टाचारप्रति असन्तुष्ट नागरिक समाजबाट "प्रत्यावर्तन" (Right to Recall) को माग उठ्ने गरेको छ । नेपालको सन्दर्भमा यसको लोकतान्त्रिक लाभ र अस्थिरता जोखिमको सन्तुलित विश्लेषण गर्नुहोस् ।',
      introduction:
        'निर्वाचनपछिको जनप्रतिनिधि उत्तरदायित्व बढाउनु आवश्यक भए पनि अनावश्यक राजनीतिक प्रतिशोधले स्थानीय विकास अवरुद्ध नहुने सुनिश्चितता गर्नुपर्दछ ।',
      sections: [
        [
          '१. प्रत्यावर्तन (Recall) का पक्ष र विपक्ष तर्क',
          'प्रत्यावर्तनले जनप्रतिनिधिलाई स्वेच्छाचारी हुन नदिने र निरन्तर सचेत राख्ने तर्क गरिन्छ; तर नेपालको तीव्र दलीय ध्रुवीकरणमा पराजित पक्षले लगातार प्रत्यावर्तन अभियान चलाएर कर असुली वा अतिक्रमण हटाउने कठोर निर्णयसमेत ठप्प पार्ने उच्च जोखिम रहन्छ ।',
        ],
        [
          '२. कडा थ्रेसहोल्ड र विद्यमान निगरानी सुदृढीकरण',
          'प्रत्यावर्तन सोच्नुअघि नै कडा सर्त (जस्तै २ वर्षे अवधि, ४०%–५०% मतदाता हस्ताक्षर) भन्दा पहिले भ्रष्टाचार मुद्दा दर्तासँगै स्वतः निलम्बन, प्रभावकारी सार्वजनिक सुनुवाइ, नगर सभाको कडा निगरानी र समयमै अख्तियार फैसला सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भ्रष्टाचारमा स्वचालित निलम्बन र सक्रिय सभा निगरानीले बारम्बारको निर्वाचन अस्थिरताबिनै जवाफदेहिता सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Balanced accountability benefits against partisan vendetta and paralyzed local enforcement.', 'उत्तरदायित्व र दलीय प्रतिशोधबाट हुने अस्थिरताबीच सन्तुलित तुलना गरिएको ।'],
      ['Prioritized existing oversight/suspension over low-threshold recall or set high barriers.', 'विद्यमान निलम्बन–निगरानी वा उच्च थ्रेसहोल्ड सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2163',
    subject: 'Participatory Local Governance',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Municipal Tol Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Tol Bikash Sanstha (Neighborhood Development Organizations) Accountability & Elite Capture Risks',
      question:
        'Thousands of *Tol Bikash Sansthas* (TBOs) manage neighborhood roads, waste, and ward projects across Nepal’s municipalities—often blurring lines between grassroots volunteerism and unregulated ward-level patronage. Propose governance norms.',
      introduction:
        'Neighborhood associations bring hyper-local agility to waste and lane maintenance, provided democratic elections and transparent accounts prevent lifelong gatekeeping.',
      sections: [
        [
          '1. Strengths & Governance Risks of *Tol Bikash Sansthas*',
          'TBOs mobilize citizen matching labor (*Janashramdan*), foster neighborhood cohesion, and feed Ward 7-step plans; however, self-appointed executive cliques frequently exclude renters, Dalits, and women while monopolizing small ward *Upabhokta* projects without audits.',
        ],
        [
          '2. Democratic Charter & Financial Disclosure Standards',
          'Under municipal *Tol Bikash Directives*, require bi-annual open neighborhood elections including long-term tenants, reserve proportional executive seats for women and marginalized groups, ban TBO office-bearers from acting simultaneously as paid user-committee contractors, and post monthly QR-linked income/expense boards publicly.',
        ],
      ],
      conclusion:
        'Tenant-inclusive elections and banning dual contractor roles preserve *Tol Bikash Sansthas* as genuine civic partners.',
    },
    ne: {
      title: 'टोल विकास संस्थाहरूको जवाफदेहिता र स्थानीय अभिजात नियन्त्रण (Elite Capture) रोक्ने उपाय',
      question:
        'नेपालका नगरपालिकाहरूमा हजारौँ टोल विकास संस्थाहरूले टोल सरसफाइ, बाटो निर्माण र वडा योजना परिचालनमा भूमिका खेलिरहेका छन् । जनसहभागिता र टोलस्तरको अनियमितता रोक्न कस्ता सुशासन मापदण्ड आवश्यक छन् ?',
      introduction:
        'टोल विकास संस्थाहरू स्थानीय जनश्रमदान र सामुदायिक अपनत्वका बलिया आधार हुन् तर पारदर्शिताबिना सीमित व्यक्तिको स्वार्थ केन्द्र बन्ने जोखिम रहन्छ ।',
      sections: [
        [
          '१. टोल विकास संस्थाका सबल पक्ष र जोखिम',
          'टोल संस्थाले सामुदायिक फोहोर व्यवस्थापन र ७–चरण योजना तर्जुमामा सहयोग पुर्‍याए पनि एउटै नेतृत्व वर्षौँ टिकिरहने, डेरावाल/महिला/दलित छुट्ने र उपभोक्ता समितिमा एकाधिकार जमाई लेखापरीक्षण नगर्ने विकृति देखिने गरेको छ ।',
        ],
        [
          '२. लोकतान्त्रिक विधान र वित्तीय पारदर्शिता मापदण्ड',
          'नगरपालिकाको कार्यविधिमार्फत २–२ वर्षमा डेरावालसमेत समेटिने खुला निर्वाचन, कार्यसमितिमा समावेशी प्रतिनिधित्व, टोल पदाधिकारीले ठेक्का/उपभोक्ता समिति नेतृत्व गर्न नपाउने नियम र टोलको सूचनापाटीमा मासिक आय–व्यय सार्वजनिक अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'आवधिक लोकतान्त्रिक निर्वाचन र स्वार्थ द्वन्द्व निषेधले टोल विकास संस्थालाई विश्वसनीय नागरिक मञ्च बनाउँछ ।',
    },
    rubric: [
      ['Balanced grassroots Janashramdan benefits against clique monopolies and tenant/marginalized exclusion.', 'जनश्रमदान लाभ र सीमित व्यक्ति तथा डेरावाल बहिष्करण जोखिम पहिचान गरिएको ।'],
      ['Proposed biennial open elections, inclusive seats, conflict bans, and public ledgers.', 'द्विवार्षिक निर्वाचन, समावेशी कोटा र आय–व्यय पारदर्शिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2164',
    subject: 'Anthropology & Federal Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 32 & 56(5) & Indigenous Customary Institutions',
    sourcePath: FED_PDF,
    en: {
      title: 'Customary Indigenous Institutions (*Badghar*, *Mukhiya*, *Kipat*, *Majhi Hadam*) Coexistence Under Federalism',
      question:
        'Tharu *Badghar*, Mustang *Mukhiya*, Kirat *Chumlung/Kipat* heritage, and Santhal *Majhi Hadam* have resolved local irrigation, forest, and family disputes for centuries. Analyze how Nepal’s Constitution and Local Government Operation Act can harmonize customary governance with human-rights standards.',
      introduction:
        'True pluralistic federalism honors Nepal’s indigenous social capital while ensuring customary mediation upholds constitutional equality and due process.',
      sections: [
        [
          '1. Vitality of Nepal’s Customary Institutions',
          'Operating at near-zero cost with deep community legitimacy, *Badghar* in Kailali–Bardiya coordinates canal cleaning (*Kulo*) and labor sharing, while *Mukhiya/Ghempa* in Upper Mustang regulates seasonal pasture and grazing—delivering faster restorative harmony than distant courts.',
        ],
        [
          '2. Harmonization With Municipal Law & Constitutional Rights',
          'Municipalities (e.g., Barbardiya, Bansgadhi *Badghar* Acts) should formally register customary panels under LGOA Sec. 47 *Melmilap* coordination for civil/resource mediation, while strictly prohibiting coercive fines, banishment, gender bias, or mediation of criminal offenses—subjecting all voluntary settlements to right of appeal before municipal Judicial Committees.',
        ],
      ],
      conclusion:
        'Integrating registered customary institutions alongside constitutional human-rights guardrails enriches grassroots dispute resolution and ecological stewardship.',
    },
    ne: {
      title: 'सङ्घीय शासनमा परम्परागत प्रथाजनित संस्थाहरू (बडघर, मुखिया, किपट, माझी हडम) को सहअस्तित्व',
      question:
        'थारू समुदायको बडघर, मुस्ताङको मुखिया/घेम्पा, किरात परम्परा र सन्थालको माझी हडमजस्ता प्रथाजनित संस्थाले सदियौँदेखि कुलो, वन र सामाजिक विवाद मिलाउँदै आएका छन् । यिनलाई स्थानीय शासन ऐन र मानवअधिकार मापदण्डसँग कसरी सामञ्जस्य गर्न सकिन्छ ?',
      introduction:
        'नेपालको बहुलवादी सङ्घीयताले समुदायको मौलिक सामाजिक पुँजीलाई सम्मान गर्दै संवैधानिक समानता र कानुनी शासनभित्र समेट्नुपर्दछ ।',
      sections: [
        [
          '१. प्रथाजनित संस्थाको स्थानीय उपयोगिता',
          'बर्दिया–कैलालीको बडघरले सिँचाइ कुलो सफाइ र सामुदायिक श्रम परिचालन गर्दछ भने मुस्ताङको मुखिया प्रथाले खर्क र वन जोगाउँछ; यी संस्थाले शून्य लागतमा छिटो मेलमिलाप र सामाजिक सद्भाव कायम राख्दछन् ।',
        ],
        [
          '२. स्थानीय कानुनमा सूचीकरण र मानवअधिकार सुरक्षा कवच',
          'पालिकाहरूले ऐनमार्फत प्रथाजनित संस्थालाई दफा ४७ अन्तर्गत मेलमिलाप साझेदारका रूपमा मान्यता दिनुपर्दछ तर लैङ्गिक विभेद, सामाजिक बहिष्कार, अनुचित दण्ड वा फौजदारी मुद्दा मिलाउने कार्य निषेध गरी न्यायिक समितिमा पुनरावेदन खुला राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रथाजनित संस्थाको कानुनी सहकार्य र संवैधानिक मानवअधिकार सीमाले स्थानीय विवाद समाधानलाई समृद्ध बनाउँछ ।',
    },
    rubric: [
      ['Described roles of Badghar, Mukhiya, and indigenous stewardship in irrigation, forests, and mediation.', 'बडघर, मुखिया आदि प्रथाजनित संस्थाको व्यावहारिक भूमिका वर्णन गरिएको ।'],
      ['Balanced municipal Melmilap recognition with bans on gender bias, criminal overreach, and coercion.', 'नगर ऐनबाट मान्यता तर लैङ्गिक विभेद र फौजदारी हस्तक्षेप निषेध सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2165',
    subject: 'Security Federalism',
    marks: 5,
    sourceTitle: 'Constitution Schedule-6 & Police Operation Coordination Act 2076',
    sourcePath: FED_PDF,
    en: {
      title: 'Provincial Police Investigation vs Federal Central Investigation Bureau (CIB) Coordination Protocols',
      question:
        'Once Provincial Police operate under Schedule-6 alongside the Federal Nepal Police and Central Investigation Bureau (CIB), overlapping criminal investigations could trigger turf wars or lost evidence. Design operational crime-investigation protocols.',
      introduction:
        'Federalizing policing must bring policing closer to local communities without weakening unified forensic intelligence against cross-border and cyber syndicates.',
      sections: [
        [
          '1. Concurrent Crime Jurisdictions & Turf Risks',
          'While Provincial Police handle routine public order, theft, and localized crime, cross-provincial organized crime, cyber-fraud, human trafficking, and terrorism require federal CIB reach—creating risks of parallel raids or chain-of-custody errors if jurisdiction triggers remain vague.',
        ],
        [
          '2. National Crime Data Grid & Joint Investigation SOPs',
          'Operationalize the Police Operation and Coordination Act 2076 via a single interoperable *National Crime Information & Forensic Database* accessible across tiers, establish clear statutory handover triggers (e.g., inter-province nexus or > Rs. 5 crore organized fraud automatically escalates to CIB), and deploy joint federal-provincial task forces for rapid preservation of crime scenes.',
        ],
      ],
      conclusion:
        'Shared forensic databases and clear escalation SOPs harmonize provincial law-and-order autonomy with federal investigative muscle.',
    },
    ne: {
      title: 'प्रदेश प्रहरी अनुसन्धान र सङ्घीय केन्द्रीय अनुसन्धान ब्युरो (CIB) बीच समन्वय कार्यविधि',
      question:
        'संविधानको अनुसूची–६ अनुसार प्रदेश प्रहरी सञ्चालनमा आएपछि सङ्घीय नेपाल प्रहरी र CIB सँग अपराध अनुसन्धानमा क्षेत्राधिकार टकराव वा प्रमाण नष्ट हुने जोखिम रहन्छ । प्रभावकारी अनुसन्धान समन्वय प्रोटोकल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'प्रहरी सङ्घीयकरणको लक्ष्य समुदाय–नजिकको सुरक्षा दिनु हो, अन्तर–प्रदेश वा साइबर सङ्गठित अपराधविरुद्धको क्षमता कमजोर पार्नु होइन ।',
      sections: [
        [
          '१. अपराध अनुसन्धानमा सम्भावित दोहोरोपन जोखिम',
          'स्थानीय शान्ति–सुरक्षा र सामान्य अपराध प्रदेश प्रहरीले हेरे पनि अन्तर–प्रदेश ठगी, साइबर अपराध, मानव बेचबिखन र आतङ्कवादमा CIB को प्रवेश हुने हुँदा स्पष्ट हस्तान्तरण मापदण्ड नभए दोहोरो छापा वा प्रमाण सङ्कलन बिग्रने खतरा रहन्छ ।',
        ],
        [
          '२. एकीकृत अपराध डाटाबेस र स्पष्ट हस्तान्तरण SOP',
          'सञ्चालन तथा समन्वय ऐन २०७६ बमोजिम तीनै तह जोडिने एकीकृत राष्ट्रिय अपराध तथा फरेन्सिक डाटाबेस विकास गर्ने, अन्तर–प्रदेश सञ्जाल वा ठुलो रकमका सङ्गठित अपराध स्वतः CIB मा जाने स्पष्ट सीमा तोक्ने र संयुक्त कार्यदल अभ्यास गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा फरेन्सिक प्रणाली र स्पष्ट क्षेत्राधिकार हस्तान्तरण प्रोटोकलले प्रदेश र सङ्घीय प्रहरीलाई पूरक बनाउँछ ।',
    },
    rubric: [
      ['Identified local-provincial crime vs inter-provincial/cyber CIB escalation turf risks.', 'स्थानीय र सङ्गठित अपराध अनुसन्धानमा क्षेत्राधिकार टकराव पहिचान गरिएको ।'],
      ['Proposed shared forensic/crime databases and statutory CIB handover SOPs.', 'साझा अपराध डाटाबेस र स्पष्ट CIB हस्तान्तरण SOP सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2166',
    subject: 'Executive & Constitutional Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 76, 77 & Supreme Court Dissolution Rulings',
    sourcePath: CONST_PDF,
    en: {
      title: 'Dissolution of House vs Continuity of Caretaker Cabinet Powers Under Judicial Precedents',
      question:
        'Nepal’s Supreme Court established strict limits on prime-ministerial House dissolution (Art. 76(7)) and caretaker (*Kamchalau*) cabinet authority. What constitutional boundaries govern caretaker cabinets before a new government assumes office?',
      introduction:
        'Caretaker administrations bridge electoral transitions by keeping essential state machinery running—without abusing state coffers or binding incoming majorities to irreversible policy.',
      sections: [
        [
          '1. Constitutional Restraints on Dissolution & Caretaker Status',
          'Supreme Court precedents affirmed that House dissolution is strictly a last resort under Art. 76(7) only after all coalition formation alternatives fail, and once a government loses confidence or elections are called, it becomes a restricted *caretaker* executive under Art. 77(3).',
        ],
        [
          '2. Permissible Routine Acts vs Prohibited Major Commitments',
          'A caretaker cabinet may handle daily administration, salary payments, disaster relief, and routine law-and-order; however, judicial rulings bar it from cabinet expansion, controversial ambassadorial/board appointments, long-term PPP concessions, or major fiscal giveaways—suggesting clear codification in a Transition Governance Act.',
        ],
      ],
      conclusion:
        'Codifying explicit caretaker prohibitions prevents pre-election patronage abuse while preserving essential public continuity.',
    },
    ne: {
      title: 'प्रतिनिधि सभा विघटन र कामचलाउ सरकारको संवैधानिक अधिकार सीमा',
      question:
        'सर्वोच्च अदालतका संवैधानिक नजिरहरूले प्रतिनिधि सभा विघटन (धारा ७६(७)) र कामचलाउ सरकारको अधिकारमा कडा सीमा तोकेका छन् । नयाँ सरकार नबनुन्जेल कामचलाउ मन्त्रिपरिषद्ले के गर्न पाउँछ र के गर्न पाउँदैन, विश्लेषण गर्नुहोस् ।',
      introduction:
        'कामचलाउ सरकारको उद्देश्य प्रशासनिक निरन्तरता जोगाउनु हो, आगामी निर्वाचित सरकारलाई दीर्घकालीन नीति र नियुक्तिमा बाँध्नु होइन ।',
      sections: [
        [
          '१. विघटन र कामचलाउ हैसियतका संवैधानिक सीमा',
          'संवैधानिक इजलासले वैकल्पिक सरकार बन्ने सम्भावना समाप्त नभएसम्म संसद् विघटन नहुने स्थापित गरेको छ भने धारा ७७(३) बमोजिमको कामचलाउ सरकारले नियमित शासन मात्र सञ्चालन गर्नुपर्दछ ।',
        ],
        [
          '२. दैनिक कार्यसञ्चालन बनाम निषेधित दीर्घकालीन निर्णय',
          'कामचलाउ सरकारले तलब–भत्ता, विपद् राहत र नियमित शान्ति–सुरक्षा चलाउन पाए पनि मन्त्रिपरिषद् विस्तार, राजदूत वा संस्थान नियुक्ति, ठुला ठेक्का/विदेशी ऋण सम्झौता र लोकप्रिय बजेट रकमान्तर गर्न नपाउने आचारसंहिता ऐनमै स्पष्ट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'कामचलाउ अधिकारको स्पष्ट कानुनी सीमाले सत्ता हस्तान्तरण अवधिमा स्रोत र नियुक्तिको दुरुपयोग रोक्दछ ।',
    },
    rubric: [
      ['Referenced Art. 76(7)/77(3) precedents limiting dissolution and defining caretaker status.', 'धारा ७६(७)/७७(३) र सर्वोच्च नजिरको आधार उल्लेख गरिएको ।'],
      ['Contrasted routine continuity (pay, relief) with banned appointments and long-term deals.', 'दैनिक कार्य र निषेधित दीर्घकालीन नियुक्ति–सम्झौता छुट्याइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2167',
    subject: 'Electoral Architecture',
    marks: 5,
    sourceTitle: 'National Assembly Election Act 2075 & Local Election Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Single-Transferable Vote (STV) vs First-Past-the-Post in Upper House & Local Elections',
      question:
        'Explain how Nepal’s National Assembly uses Single Transferable Vote (STV) alongside provincial-weighted electoral colleges (Art. 86), and debate whether Ranked-Choice / Instant-Runoff voting should replace First-Past-the-Post (FPTP) in Municipal Mayor elections.',
      introduction:
        'Electoral formulas shape coalition behavior: simple plurality rewards narrow vote splits, whereas preferential ballots build broader civic consensus.',
      sections: [
        [
          '1. National Assembly STV Design vs Local Mayoral Plurality Distortion',
          'In National Assembly elections (weighted votes: 53 for Provincial MPs, 19 for Palika Chiefs/Deputies), STV enables multi-seat preferential transfers reflecting proportional provincial strengths. Conversely, FPTP in Municipal Mayor races regularly elects leaders with under 32% votes amid multi-candidate splits.',
        ],
        [
          '2. Assessing Ranked-Choice (IRV) Feasibility for Mayors',
          'Introducing Ranked-Choice / Instant-Runoff voting for single-seat Mayors and Rural Chairs would guarantee every victor crosses a 50% legitimate mandate without costly second-round runoffs—though illiterate-voter ballot design and phased electronic counting literacy must precede rollout.',
        ],
      ],
      conclusion:
        'Ranked-choice ballots for local executives could cure sub-35% minority-mandate victories once voter education matures.',
    },
    ne: {
      title: 'राष्ट्रिय सभाको एकल सङ्क्रमणीय मत (STV) र स्थानीय प्रमुखमा बहुमतीय (FPTP) बनाम वैकल्पिक मत प्रणाली',
      question:
        'राष्ट्रिय सभा निर्वाचनमा एकल सङ्क्रमणीय मत प्रणाली (STV) र मतभारको प्रयोग स्पष्ट पार्दै नगरपालिका प्रमुख तथा अध्यक्षमा ३०%–३५% मतमै विजयी हुने FPTP प्रणालीको सट्टा श्रेणीबद्ध मत (Ranked-Choice) कति उपयुक्त हुन्छ, विवेचना गर्नुहोस् ।',
      introduction:
        'निर्वाचन प्रणालीको डिजाइनले जनप्रतिनिधिको वैधता र दलीय सहकार्यको संस्कृति निर्धारण गर्दछ ।',
      sections: [
        [
          '१. राष्ट्रिय सभाको STV र स्थानीय FPTP को सीमा',
          'राष्ट्रिय सभामा प्रदेश सांसद (५३) र स्थानीय प्रमुख/उपप्रमुख (१९) को मतभारसहित STV ले बहु–सदस्यीय समानुपातिक सन्तुलन दिन्छ; तर स्थानीय प्रमुखमा FPTP का कारण मत विभाजन भई ३२% मत पाउने उम्मेदवारसमेत मेयर बन्ने वैधता समस्या छ ।',
        ],
        [
          '२. स्थानीय प्रमुखमा श्रेणीबद्ध मत (Ranked-Choice) को सम्भावना',
          'प्रमुख/अध्यक्षमा प्राथमिकताक्रम सहितको मत (Instant-Runoff) लागू गर्दा दोस्रो चरणको महँगो चुनावबिनै ५०%+ बहुमत वैधता सुनिश्चित हुन्छ; यद्यपि निरक्षर मतदाता र बदर मत घटाउने सरल मतपत्र र प्रविधि पूर्वाधार पहिले तयार पार्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'मतदाता साक्षरता र सरल मतपत्र डिजाइनपछि स्थानीय प्रमुखमा श्रेणीबद्ध मत प्रणालीले ५०%+ जनवैधता दिलाउन सक्छ ।',
    },
    rubric: [
      ['Explained Art. 86 weighted electoral college (53/19) and STV vs sub-35% FPTP mayoral wins.', 'राष्ट्रिय सभा मतभार र FPTP को अल्पमत विजय समस्या स्पष्ट गरिएको ।'],
      ['Evaluated Ranked-Choice 50% mandate merits alongside ballot complexity/illiteracy constraints.', 'श्रेणीबद्ध मतको ५०%+ लाभ र बदर मत/साक्षरता चुनौती सन्तुलित गरिएका ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2168',
    subject: 'Socio-Economic Rights',
    marks: 10,
    sourceTitle: 'Right to Food and Food Sovereignty Act 2075 & Right to Housing Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Housing (Art. 37) & Right to Food Sovereignty (Art. 36): Statutory Implementation Under 2075 Acts',
      question:
        'Enacted to fulfill Articles 36 and 37, the Right to Food Sovereignty Act 2075 and Right to Housing Act 2075 promise starvation protection and housing for the homeless. Critically evaluate municipal enforcement hurdles and realistic delivery models.',
      introduction:
        'Socio-economic legislation turns hollow without standardized beneficiary registries, dedicated fiscal pools, and local delivery clarity.',
      sections: [
        [
          '1. Statutory Mandates & Municipal Bottlenecks',
          'Both 2075 Acts place primary identification and relief duties on municipalities (Food Coordination Committees and Housing Identification units), yet unverified *Garib Parichaya Patra* poverty cards, disputed river-bank (*Sukumbasi*) land records, and scattered small Janata Awas roofs hinder coherent execution.',
        ],
        [
          '2. Integrated Registry, Seed Sovereignty & Resilient Housing Design',
          'Link digital poverty registries to National ID to provide automatic nutrition/grain vouchers during lean hunger months; uphold farmers’ indigenous seed rights and minimum support prices with prompt municipal buy-back; and shift *Safe Citizen Housing* toward climate-resilient cluster/rental-voucher solutions rather than building remote, jobless concrete huts.',
        ],
      ],
      conclusion:
        'Verified NID poverty registries and livelihood-linked cluster housing transform 2075 food and housing statutes into real dignity.',
    },
    ne: {
      title: 'आवासको हक (धारा ३७) र खाद्य सम्प्रभुता (धारा ३६): २०७५ का ऐनहरूको कार्यान्वयन समीक्षा',
      question:
        'धारा ३६ र ३७ कार्यान्वयन गर्न बनेका खाद्य अधिकार तथा खाद्य सम्प्रभुता ऐन २०७५ र आवासको अधिकार सम्बन्धी ऐन २०७५ ले भोकमरी र आवासविहीनता अन्त्यको वाचा गरेका छन् । पालिकास्तरका कार्यान्वयन बाधा र व्यावहारिक मोडल प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सामाजिक–आर्थिक कानुनहरू तब मात्र सार्थक हुन्छन् जब वास्तविक गरिबको पहिचान, स्रोत सुनिश्चितता र जीविकोपार्जनसँग जोडिन्छन् ।',
      sections: [
        [
          '१. २०७५ का ऐन र स्थानीय कार्यान्वयन अवरोध',
          'दुवै ऐनले पालिकालाई मुख्य कार्यान्वयन इकाइ बनाए पनि गरिब परिचयपत्र वितरण अधुरो रहनु, वास्तविक भूमिहीन र सुकुमबासी पहिचान विवाद तथा छरिएका जनता आवास घर अधुरा रहनु मुख्य अवरोध हुन् ।',
        ],
        [
          '२. एकीकृत पहिचान, स्थानीय बीउ संरक्षण र सुरक्षित आवास सुधार',
          'राष्ट्रिय परिचयपत्रमा आबद्ध गरिब डाटाबेसबाट अनिकाल/विपद्मा स्वचालित खाद्य भौचर दिने, रैथाने बीउ र न्यूनतम समर्थन मूल्यमा पालिका खरिद सुनिश्चित गर्ने तथा एकान्त बस्तीको सट्टा रोजगारी–नजिक सुरक्षित एकीकृत आवास वा भाडा–भौचर मोडल अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रमाणित गरिब डाटाबेस र जीविकोपार्जनसहितको एकीकृत आवासले खाद्य र आवासका ऐनलाई जीवन्त बनाउँछ ।',
    },
    rubric: [
      ['Critiqued missing poverty registries, disputed Sukumbasi IDs, and fragmented housing.', 'गरिब परिचयपत्र अभाव, सुकुमबासी विवाद र छरिएको आवास कमजोरी औँल्याइएको ।'],
      ['Proposed NID-linked food vouchers, municipal MSP procurement, and livelihood-linked housing.', 'NID आबद्ध खाद्य भौचर, न्यूनतम समर्थन खरिद र एकीकृत आवास सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2169',
    subject: 'Social Justice & Rule of Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 24 & Caste-Based Discrimination and Untouchability Act 2068',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right Against Untouchability & Caste Discrimination (Art. 24): Moving Beyond Impunity',
      question:
        'Despite strict penalties under Article 24 and the Caste-Based Discrimination and Untouchability Act 2068, caste atrocities—from temple entry bans to Rukum-type violence and subtle urban rental discrimination—routinely end in forced village mediation. Recommend administrative and prosecutorial reforms.',
      introduction:
        'Untouchability is not a private village disagreement amenable to compromise—it is a grave constitutional crime attacking human dignity.',
      sections: [
        [
          '1. Why Legal Prohibitions Fail on the Ground',
          'Police stations occasionally pressure Dalit complainants into informal *Melmilap* compromises to avoid local political friction, witnesses fear economic boycott from dominant landowners, and urban landlords evade accountability behind unwritten excuses.',
        ],
        [
          '2. Mandatory FIR Registration, Anti-Boycott Protection & Fast-Track Trial',
          'Enforce strict departmental suspension for police or local officers refusing/mediating non-compoundable Art. 24 FIRs; launch anonymous municipal rental-discrimination helplines with license/tax penalties; provide immediate victim socio-economic shielding against village boycotts, and mandate 90-day District Court fast-track trials.',
        ],
      ],
      conclusion:
        'Zero-tolerance FIR enforcement and economic protection for complainants are essential to uproot centuries of caste impunity.',
    },
    ne: {
      title: 'छुवाछुत तथा जातीय भेदभावविरुद्धको हक (धारा २४): दण्डहीनता अन्त्यका उपाय',
      question:
        'संविधानको धारा २४ र जातीय भेदभाव तथा कसुर र सजाय ऐन २०६८ कडा भए पनि मन्दिर प्रवेश निषेध, सहरमा कोठा नदिने र रुकुमजस्ता हिंस्रक घटनामा समेत गाउँमै मिलापत्र दबाब पर्ने गरेको छ । प्रशासनिक र अभियोजन सुधार लेख्नुहोस् ।',
      introduction:
        'छुवाछुत मिलापत्र गर्न मिल्ने निजी झगडा होइन, मानवीय मर्यादामाथिको गम्भीर संवैधानिक फौजदारी अपराध हो ।',
      sections: [
        [
          '१. जातीय न्याय कार्यान्वयनमा देखिने अवरोध',
          'प्रहरी वा स्थानीय अगुवाले जाहेरी दर्ता नगरी अनौपचारिक मिलापत्र गराउने, साक्षीलाई सामाजिक–आर्थिक नाकाबन्दीको डर देखाइने तथा सहरमा कोठा नदिँदा प्रमाण जुटाउन कठिन हुने समस्या छ ।',
        ],
        [
          '२. अनिवार्य जाहेरी, नाकाबन्दी सुरक्षा र द्रुत सुनुवाइ',
          'छुवाछुत जस्तो असमाधेय अपराधमा मिलापत्र दबाब दिने प्रहरी वा जनप्रतिनिधिलाई तत्काल निलम्बन गर्ने, उजुरीकर्तालाई सामाजिक बहिष्कारविरुद्ध राज्य सुरक्षा र आर्थिक राहत दिने तथा जिल्ला अदालतमा ९० दिने द्रुत सुनुवाइ अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जाहेरी दर्तामा शून्य सहनशीलता र पीडितको आर्थिक–सामाजिक सुरक्षा बिना जातीय दण्डहीनता अन्त्य हुँदैन ।',
    },
    rubric: [
      ['Exposed forced police/village mediation, economic boycott threats, and urban rental bias.', 'अनौपचारिक मिलापत्र दबाब, नाकाबन्दी र सहरिया डेरा विभेद पहिचान गरिएको ।'],
      ['Mandated discipline for FIR refusal, boycott shielding, and 90-day fast-track courts.', 'जाहेरी अस्वीकारमा कारबाही, नाकाबन्दी सुरक्षा र ९० दिने द्रुत न्याय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2170',
    subject: 'Consumer Protection Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 44 & Consumer Protection Act 2075',
    sourcePath: GG_PDF,
    en: {
      title: 'Right of Consumers (Art. 44): Enforcing Product Safety & Compensation Remedies Through Consumer Courts',
      question:
        'Article 44 guarantees every consumer quality goods, information, and compensation for substandard harm, backed by the Consumer Protection Act 2075. Why have dedicated Consumer Courts been slow to materialize, and how can market monitoring become deterrent?',
      introduction:
        'Festival-season publicity raids that disappear within two weeks fail to shield families from adulterated cooking oil, expired medicines, and defective services.',
      sections: [
        [
          '1. Deficits in Reactive Market Raids & Adjudication',
          'Inspectors lack mobile pesticide/adulteration labs, small Rs. 5,000 spot fines serve merely as a cheap business cost, and delays in establishing dedicated Consumer Courts (*Upabhokta Adalat*) across provinces leave injured buyers with no affordable compensation forum.',
        ],
        [
          '2. Operationalizing Consumer Courts & Year-Round Risk Monitoring',
          'Immediately operationalize three-member Consumer Courts across all provinces empowered to award punitive damages and medical costs within 60 days; empower municipal Market Monitoring Committees with rapid food-testing kits, publish offending brand blacklists online, and link digital consumer complaints directly to e-billing audits.',
        ],
      ],
      conclusion:
        'Active provincial Consumer Courts and swift blacklisting turn Art. 44 from seasonal theater into everyday market discipline.',
    },
    ne: {
      title: 'उपभोक्ताको हक (धारा ४४): उपभोक्ता अदालत र बजार अनुगमनबाट क्षतिपूर्ति न्याय सुनिश्चितता',
      question:
        'धारा ४४ र उपभोक्ता संरक्षण ऐन २०७५ ले गुणस्तरीय वस्तु तथा हानिको क्षतिपूर्ति हक दिए पनि चाडबाडकेन्द्रित अनुगमन मात्र हुने र उपभोक्ता अदालत सक्रिय नहुने समस्या छ । प्रभावकारी बजार न्याय सुधार लेख्नुहोस् ।',
      introduction:
        'मिसावटयुक्त खाद्यवस्तु, म्याद गुज्रिएको औषधि र ठगी सेवाबाट नागरिक जोगाउन नियमित र दण्डात्मक न्याय संयन्त्र आवश्यक हुन्छ ।',
      sections: [
        [
          '१. चाडबाड अनुगमन र न्यायिक संयन्त्रको कमजोरी',
          'घुम्ती प्रयोगशाला अभाव, सानो नगद जरिवाना तिरेर व्यापारी उम्किने अवस्था तथा प्रदेशस्तरमा उपभोक्ता अदालत स्थापनामा ढिलाइ हुँदा पीडित उपभोक्ताले क्षतिपूर्ति पाउन सकेका छैनन् ।',
        ],
        [
          '२. सक्रिय उपभोक्ता अदालत र वर्षभरि जोखिम–आधारित अनुगमन',
          'सातै प्रदेशमा ६० दिनभित्र क्षतिपूर्ति दिलाउने उपभोक्ता अदालत सञ्चालन गर्ने, पालिका अनुगमन समितिलाई द्रुत खाद्य परीक्षण किट दिने, दोषी फर्मको कालोसूची सार्वजनिक गर्ने र बिलिङ अनियमितता कर प्रणालीसँग जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रदेशस्तरीय उपभोक्ता अदालत र सार्वजनिक कालोसूचीले धारा ४४ को उपभोक्ता अधिकारलाई व्यावहारिक शक्ति दिन्छ ।',
    },
    rubric: [
      ['Critiqued seasonal publicity raids, trivial fines, and delayed Consumer Courts.', 'चाडबाड अनुगमन, न्यून जरिवाना र उपभोक्ता अदालत ढिलाइ औँल्याइएको ।'],
      ['Proposed provincial 60-day Consumer Courts, municipal lab kits, and public blacklists.', '६० दिने उपभोक्ता अदालत, परीक्षण किट र कालोसूची प्रकाशन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2171',
    subject: 'Linguistic & Cultural Rights',
    marks: 5,
    sourceTitle: 'Constitution Art. 31(5) & 32 & Language Commission Recommendations',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Protection of Cultural Heritage & Right to Mother-Tongue Basic Education (Art. 31–32)',
      question:
        'Articles 31(5) and 32 entitle every community to preserve its language, script, and culture and receive basic education in its mother tongue. Analyze the practical pedagogical and administrative steps municipalities need to deliver multilingual schooling.',
      introduction:
        'Children learn foundational literacy and math fastest in their home tongue while gradually mastering Nepali and global languages.',
      sections: [
        [
          '1. Implementation Challenges in Multilingual Schooling',
          'Despite Language Commission recommendations designating provincial official languages, municipalities struggle with standardized scripts for unwritten minority tongues, shortage of mother-tongue textbooks beyond Grade 1, and parental anxiety preferring English-medium prestige.',
        ],
        [
          '2. Mother-Tongue-Based Multilingual Education (MTB-MLE) Roadmap',
          'Implement gradual MTB-MLE models teaching Grade 1–3 core concepts in the dominant local mother tongue while systematically transitioning into Nepali and English; recruit bilingual local teachers via municipal quotas, co-develop graded digital primers with university linguistic centers, and fund endangered language documentation grants.',
        ],
      ],
      conclusion:
        'Structured MTB-MLE pedagogy raises learning outcomes while fulfilling Nepal’s linguistic diversity promise.',
    },
    ne: {
      title: 'सांस्कृतिक सम्पदा र मातृभाषामा आधारभूत शिक्षाको हक (धारा ३१–३२) कार्यान्वयन',
      question:
        'संविधानको धारा ३१(५) र ३२ ले मातृभाषामा आधारभूत शिक्षा पाउने र भाषा–लिपि संरक्षण गर्ने हक सुनिश्चित गरेको छ । बहुभाषी विद्यालय शिक्षा लागू गर्न स्थानीय तहले चाल्नुपर्ने व्यावहारिक शैक्षिक र प्रशासनिक कदमहरू लेख्नुहोस् ।',
      introduction:
        'बालबालिकाले सिकाइको जग आफ्नै मातृभाषामा छिटो बुझ्दछन् र त्यसैका आधारमा नेपाली तथा अङ्ग्रेजी भाषासमेत सहजै सिक्न सक्छन् ।',
      sections: [
        [
          '१. बहुभाषिक शिक्षाका व्यावहारिक चुनौती',
          'भाषा आयोगले प्रादेशिक सरकारी कामकाजको भाषा सिफारिस गरे पनि अलिखित भाषाको मानक लिपि अभाव, कक्षा १ पछि पाठ्यपुस्तक र द्विभाषी शिक्षक कमी तथा अभिभावकको अङ्ग्रेजी माध्यमप्रतिको आकर्षण मुख्य चुनौती हुन् ।',
        ],
        [
          '२. मातृभाषामा आधारित बहुभाषिक शिक्षा (MTB-MLE) कार्यदिशा',
          'कक्षा १–३ सम्म स्थानीय मातृभाषामा आधारभूत अवधारणा सिकाई क्रमशः नेपाली र अङ्ग्रेजीमा जोड्ने MTB-MLE मोडेल लागू गर्ने, स्थानीय द्विभाषी शिक्षक करारमा राख्ने तथा विश्वविद्यालयसँगको सहकार्यमा डिजिटल बालसाहित्य र लोपोन्मुख भाषा अभिलेख कोष सञ्चालन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'योजनाबद्ध बहुभाषिक शिक्षण विधिले शैक्षिक गुणस्तर र सांस्कृतिक पहिचान दुवैलाई एकसाथ उचाइमा पुर्‍याउँछ ।',
    },
    rubric: [
      ['Identified missing scripts/textbooks, bilingual teacher shortages, and English-medium parental pull.', 'लिपि–पाठ्यपुस्तक अभाव, शिक्षक कमी र अङ्ग्रेजी आकर्षण पहिचान गरिएको ।'],
      ['Recommended Grade 1-3 MTB-MLE bridging into Nepali/English plus local bilingual hiring.', 'कक्षा १–३ MTB-MLE मोडल र स्थानीय द्विभाषी शिक्षक नियुक्ति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2172',
    subject: 'Inter-Governmental Coordination',
    marks: 10,
    sourceTitle: 'Federation, Province and Local Level (Coordination & Interrelation) Act 2077',
    sourcePath: FED_PDF,
    en: {
      title: 'Inter-Tier Concurrent Legislative Overlap Resolution Through National Coordination Council (Coord. Act 2077)',
      question:
        'Schedule-9 places education, health, cooperatives, forests, and disaster management under concurrent jurisdiction of all three tiers—triggering conflicting municipal fees, parallel forest levies, and stalled teacher transfers. Assess the National Coordination Council under the 2077 Act.',
      introduction:
        'Cooperative federalism succeeds only when vertical policy alignment is negotiated proactively around structured tables rather than fought out in court writs.',
      sections: [
        [
          '1. Mandate & Under-Performance of Coordination Act 2077 Bodies',
          'The 2077 Act establishes the Prime Minister-chaired *National Coordination Council* (with CMs and local association heads), Sectoral Thematic Committees, and Provincial Coordination Councils—yet irregular meetings (sometimes years apart) and non-binding summaries fail to halt conflicting double taxation or overlapping school-curriculum mandates.',
        ],
        [
          '2. Institutionalizing Mandatory Pre-Bill Clearance & Secretariat',
          'Equip the National Coordination Council with a permanent full-time joint technical Secretariat inside OPMCM; enforce mandatory quarterly meetings on a fixed statutory calendar; require *Federal–Provincial–Local Impact Checklists* before Parliament introduces any Schedule-7 or Schedule-9 framework bill; and treat published Council consensus standards on royalties/tax limits as binding administrative benchmarks.',
        ],
      ],
      conclusion:
        'Permanent secretariat staffing and mandatory quarterly impact vetting make Coordination Act 2077 councils the true engine of cooperative federalism.',
    },
    ne: {
      title: 'तीन तहको साझा अधिकार क्षेत्रको विवाद समाधान र राष्ट्रिय समन्वय परिषद् (ऐन २०७७)',
      question:
        'अनुसूची–९ का शिक्षा, स्वास्थ्य, वन, सहकारी र विपद्जस्ता साझा अधिकारमा तीनै तहले बाझिने कर, शुल्क र नियम बनाउँदा द्वन्द्व बढेको छ । समन्वय तथा अन्तरसम्बन्ध ऐन २०७७ अन्तर्गतको राष्ट्रिय समन्वय परिषद्को प्रभावकारिता मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'सहकारी सङ्घीयताको विवाद अदालतको रिटबाट होइन, तीनै तहबीचको नियमित र संस्थागत समन्वय मञ्चबाट समाधान हुनुपर्दछ ।',
      sections: [
        [
          '१. समन्वय ऐन २०७७ का संयन्त्र र न्यून सक्रियता',
          'प्रधानमन्त्रीको अध्यक्षतामा राष्ट्रिय समन्वय परिषद्, विषयगत समिति र प्रदेश समन्वय परिषद् कानुनतः बने पनि नियमित बैठक नबस्नु, स्थायी प्राविधिक सचिवालय नहुनु र निर्णय बाध्यकारी नहुँदा दोहोरो कर र कानुनी टकराव रोकिएको छैन ।',
        ],
        [
          '२. स्थायी सचिवालय र साझा विधेयक पूर्व–परामर्श सुधार',
          'प्रधानमन्त्री कार्यालयमा स्थायी संयुक्त प्राविधिक सचिवालय स्थापना गर्ने, त्रैमासिक अनिवार्य बैठक क्यालेन्डर तोक्ने, अनुसूची–७ र ९ का सङ्घीय विधेयक पेस गर्नुअघि परिषद्को अन्तर–तह परामर्श अनिवार्य गर्ने र कर/मापदण्ड सहमतिलाई मार्गदर्शक बाध्यता दिइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियमित त्रैमासिक बैठक र विधेयक पूर्व–परामर्शले समन्वय परिषद्लाई कागजी मञ्चबाट जीवन्त सङ्घीय सेतु बनाउँछ ।',
    },
    rubric: [
      ['Critiqued irregular meetings, weak secretariat support, and Schedule-9 overlapping levies.', 'अनियमित बैठक र अनुसूची–९ को दोहोरो कर/नियम टकराव विश्लेषण गरिएको ।'],
      ['Proposed a permanent OPMCM joint secretariat, fixed quarterly calendars, and pre-bill vetting.', 'स्थायी सचिवालय, त्रैमासिक क्यालेन्डर र विधेयक पूर्व–परामर्श सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2173',
    subject: 'Subnational Legislative Drafting',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Sec. 102) & Law Drafting Standards',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Local-Level Law Drafting Standards: Avoiding Ultra Vires Municipal *Ain* & *Niyamawali*',
      question:
        'Under LGOA Section 102, 753 rural and urban municipalities act as mini-legislatures—yet dozens of local laws have been struck down as *ultra vires* for imposing illegal border transit taxes or invading criminal law. How can municipal legislative quality be raised?',
      introduction:
        'Autonomous local law-making strengthens grassroots democracy only when municipal assemblies stay faithfully inside constitutional Schedule-8 boundaries.',
      sections: [
        [
          '1. Common Defects in Local *Ain* & *Karyabidhi*',
          'Lacking trained legislative drafters, many palikas copy-paste faulty templates from neighbors, impose unconstitutional *Nikaasi Kar* transit barriers (violating Art. 236), grant mayor-level excessive fee waivers without assembly thresholds, or omit *Nepal Gazette/Local Gazette* publication making laws unenforceable.',
        ],
        [
          '2. Model Law Banks, Provincial Law Clinics & Digital Gazette',
          'Have MoFAGA and Provincial Ministries of Internal Affairs/Law co-publish vetted, annotated Model Local Acts (*Namuna Kanun*) translated into accessible guides; assign shared cluster Legal Officers across 2–3 neighboring rural palikas; and host a single searchable **National Local Gazette Portal** validating publication dates.',
        ],
      ],
      conclusion:
        'Shared cluster legal drafters and a centralized searchable Local Gazette elevate all 753 councils to constitutional rigor.',
    },
    ne: {
      title: 'स्थानीय तहको कानुन मस्यौदा गुणस्तर: अधिकार क्षेत्रबाहिरको (Ultra Vires) ऐन र नियमावली रोकथाम',
      question:
        'स्थानीय सरकार सञ्चालन ऐन दफा १०२ अनुसार ७५३ पालिकाले कानुन बनाउने अधिकार पाए पनि कतिपय स्थानीय ऐनहरू अन्तर–पालिका कर वा फौजदारी क्षेत्र मिचेर अदालतबाट बदर भएका छन् । स्थानीय विधायन गुणस्तर सुधार्ने उपाय लेख्नुहोस् ।',
      introduction:
        'स्थानीय कानुनी स्वायत्तता तब मात्र टिकाउ हुन्छ जब पालिका सभाबाट पारित ऐन संविधानको अनुसूची–८ र राष्ट्रिय कानुनको परिधिभित्र रहन्छन् ।',
      sections: [
        [
          '१. स्थानीय ऐन र कार्यविधिमा देखिने मुख्य त्रुटि',
          'कानुन मस्यौदा विज्ञ अभावमा अरू पालिकाको त्रुटिपूर्ण नक्कल सार्ने, धारा २३६ विपरीत अवैध निकासी/सडक कर लगाउने, कार्यविधिबाटै ऐनको मर्म काट्ने र स्थानीय राजपत्रमा प्रकाशन नै नगरी कार्यान्वयन गर्ने गल्ती दोहोरिन्छन् ।',
        ],
        [
          '२. नमुना कानुन बैंक, क्लस्टर कानुन अधिकृत र डिजिटल राजपत्र',
          'सङ्घ र प्रदेश कानुन मन्त्रालयले व्याख्यासहित अद्यावधिक नमुना ऐन उपलब्ध गराउने, २–३ ग्रामीण पालिकामा साझा कानुन मस्यौदा अधिकृत खटाउने तथा सबै स्थानीय कानुन अनिवार्य रूपमा "एकीकृत राष्ट्रिय स्थानीय राजपत्र पोर्टल" मा प्रकाशन गर्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा कानुन अधिकृत र एकीकृत डिजिटल राजपत्रले ७५३ वटै पालिकाको कानुन निर्माणलाई संवैधानिक र त्रुटिरहित बनाउँछ ।',
    },
    rubric: [
      ['Identified copy-paste templates, Art. 236 illegal transit taxes, and missing Gazette publication.', 'नक्कल मस्यौदा, धारा २३६ विपरीत कर र राजपत्र प्रकाशन त्रुटि औँल्याइएको ।'],
      ['Proposed annotated Model Acts, shared rural Legal Officers, and a National Local Gazette Portal.', 'नमुना कानुन बैंक, क्लस्टर कानुन अधिकृत र डिजिटल राजपत्र सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2174',
    subject: 'Access to Justice',
    marks: 5,
    sourceTitle: 'Legal Aid Act 2054 & LGOA Sec. 47',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Public Defender & Pro-Bono Legal Aid Clinics Inside Municipal Wards',
      question:
        'Many rural citizens lose land, custody, or labor wage claims simply because hiring private advocates in district headquarters costs more than the dispute itself. Propose integrating municipal para-legal clinics with District Legal Aid.',
      introduction:
        'Equal protection of laws rings hollow when courtrooms remain financially accessible only to litigants able to afford private representation.',
      sections: [
        [
          '1. Limits of District-Headquarter-Only Legal Aid',
          'Under the Legal Aid Act 2054, *Baitaliki* (paid) court-appointed lawyers sit inside District Headquarters with tiny honoraria and heavy caseloads—leaving remote mountain wards unreached at the crucial pre-litigation drafting stage.',
        ],
        [
          '2. Ward Paralegal Desks & Law-School Pro-Bono Fellowships',
          'Train community paralegals (*Nyayik Sahayogi*) at Ward offices to assist indigent women, Dalits, and elderly in drafting simple complaints and navigating Judicial Committees; tie Nepal Bar Association mandatory pro-bono hours and university legal-aid clinics to rural circuit camps.',
        ],
      ],
      conclusion:
        'Connecting ward paralegal desks with Bar pro-bono networks brings practical justice before poor citizens ever board a bus to headquarters.',
    },
    ne: {
      title: 'वडास्तरमा पारा–लिगल सहायता र सार्वजनिक प्रतिरक्षा क्लिनिक विस्तार',
      question:
        'सदरमुकाममा निजी वकिल राख्न नसक्दा ग्रामीण गरिब नागरिकले जग्गा, अंश वा ज्यालाका हक गुमाउनुपरेको छ । जिल्ला कानुनी सहायता समितिलाई स्थानीय वडा पारा–लिगल क्लिनिकसँग जोड्ने सुधार योजना लेख्नुहोस् ।',
      introduction:
        'आर्थिक अभावकै कारण कोही नागरिक न्यायिक प्रतिरक्षाबाट वञ्चित हुनुपरेमा संविधानको समान न्यायको मर्म अधुरो रहन्छ ।',
      sections: [
        [
          '१. सदरमुकाम–केन्द्रित कानुनी सहायताको सीमा',
          'कानुनी सहायता ऐन २०५४ अन्तर्गतका वैतनिक वकिल सदरमुकाममै सीमित हुनु, न्यून पारिश्रमिक र मुद्दाको बोझले गर्दा दुर्गम वडाका नागरिकले उजुरी लेख्ने र प्रारम्भिक परामर्श पाउने चरणमै पहुँच नपुग्ने समस्या छ ।',
        ],
        [
          '२. वडा पारा–लिगल डेस्क र प्रो–बोनो वकालत सञ्जाल',
          'प्रत्येक वडामा प्रशिक्षित समुदाय पारा–लिगल (न्यायिक सहयोगी) मार्फत गरिब, महिला र ज्येष्ठ नागरिकलाई निवेदन लेखन र न्यायिक समिति मार्गदर्शन गर्ने; नेपाल बार एसोसिएसनका वकिललाई अनिवार्य निःशुल्क (Pro-bono) घण्टा र ल–कलेज घुम्ती क्लिनिक गाउँ केन्द्रित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वडा पारा–लिगल डेस्क र प्रो–बोनो घुम्ती सेवाले न्यायलाई गरिब नागरिकको घरदैलोमै सहज बनाउँछ ।',
    },
    rubric: [
      ['Critiqued district-HQ confinement and low-honorarium bottlenecks of Legal Aid Act 2054.', 'सदरमुकाम सीमितता र वैतनिक वकिलको कार्यचाप समस्या औँल्याइएको ।'],
      ['Proposed Ward Paralegal Desks linked to Bar mandatory pro-bono hours and law-school clinics.', 'वडा पारा–लिगल, अनिवार्य प्रो–बोनो र ल–कलेज क्लिनिक सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2175',
    subject: 'Civil Liberties & Remedies',
    marks: 5,
    sourceTitle: 'Constitution Art. 20, Art. 21 & Criminal Procedure Code 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Compensation for Unjust Imprisonment & Malicious Prosecution Safeguards',
      question:
        'When an innocent citizen is acquitted after enduring years in pre-trial detention due to fabricated police charges or reckless prosecutorial remand, what constitutional and statutory mechanisms should ensure restitution and deter malicious prosecution?',
      introduction:
        'Stolen years behind bars destroy livelihoods and family honor; acquittal without compensation leaves grave state injustice unhealed.',
      sections: [
        [
          '1. Reality of Prolonged Pre-Trial Detention & Weak Accountability',
          'Nearly half of Nepal’s prison population consists of under-trial detainees (*Thunuwa*), yet even when High Courts throw out fabricated NDPS, rape, or banking-offense prosecutions, acquitted citizens rarely receive automatic state compensation while negligent investigators walk away untouched.',
        ],
        [
          '2. Statutory Innocence Compensation & Malicious-Charge Penalties',
          'Enact clear compensation scales under Art. 20/46 awarding daily lost-income restitution plus public exoneration certificates upon clear judicial findings of wrongful detention; simultaneously initiate mandatory departmental and criminal liability under National Penal Code Sec. 99 against officers fabricating evidence.',
        ],
      ],
      conclusion:
        'Automatic wrongful-detention restitution paired with real liability for fabricated evidence ensures police investigate rigorously before jailing citizens.',
    },
    ne: {
      title: 'निर्दोष थुनुवाका लागि क्षतिपूर्ति र दुराशयपूर्ण अभियोजन (Malicious Prosecution) विरुद्ध सुरक्षा',
      question:
        'झुटो प्रहरी आरोप वा हचुवा पुर्पक्ष थुनामा वर्षौँ जेल बसेर पछि सफाइ पाउने निर्दोष नागरिकलाई राज्यले क्षतिपूर्ति दिनुपर्ने तथा दुराशयपूर्ण अभियोजन गर्ने अधिकारीमाथि जवाफदेहिता तोक्ने कानुनी र प्रशासनिक उपाय लेख्नुहोस् ।',
      introduction:
        'निर्दोष व्यक्तिले जेलमा गुमाएका वर्ष र प्रतिष्ठाको क्षति केवल "सफाइ" फैसलाले मात्र पूर्ति हुन सक्दैन ।',
      sections: [
        [
          '१. पुर्पक्ष थुनुवाको अधिक चाप र उन्मुक्ति संस्कृति',
          'नेपालका कारागारमा झन्डै आधा कैदी पुर्पक्ष थुनुवा छन्; कतिपय बनावटी प्रमाणमा वर्षौँ थुनेर पछि अदालतबाट सफाइ पाए पनि राज्यबाट स्वचालित क्षतिपूर्ति नपाउने र झुटो प्रतिवेदन लेख्ने अनुसन्धानकर्तामाथि कारबाही नहुने समस्या छ ।',
        ],
        [
          '२. अनिवार्य निर्दोष क्षतिपूर्ति र प्रमाण कीर्तेमा दण्ड',
          'धारा २० र ४६ को मर्मअनुसार बदनियत वा घोर लापरबाहीपूर्वक थुनिएको प्रमाणित भएमा राज्यकोषबाट दैनिक आय–क्षतिपूर्ति र सम्मानजनक निर्दोष प्रमाणपत्र दिने तथा मुलुकी अपराध संहिता दफा ९९ बमोजिम झुटो प्रमाण बनाउने कर्मचारीमाथि फौजदारी र विभागीय कारबाही अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निर्दोष थुनामा स्वचालित क्षतिपूर्ति र दुराशयपूर्ण अभियोजनमा दण्डले फौजदारी न्यायलाई जिम्मेवार र संयमित बनाउँछ ।',
    },
    rubric: [
      ['Highlighted high under-trial prison share and zero accountability for fabricated charges.', 'उच्च पुर्पक्ष थुनुवा दर र झुटो अभियोजनमा दण्डहीनता औँल्याइएको ।'],
      ['Proposed statutory wrongful-detention compensation and Penal Code Sec. 99 officer liability.', 'निर्दोष क्षतिपूर्ति कोष र दफा ९९ अनुसार दोषी कर्मचारीमाथि कारबाही सुझाइएको ।'],
    ],
  }),
];
