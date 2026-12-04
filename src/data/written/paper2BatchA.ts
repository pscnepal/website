import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';

export const PAPER_2_BATCH_A_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2001',
    subject: 'Constitutional History & Framework',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 & Constitutional History',
    sourcePath: CONST_PDF,
    en: {
      title: 'Evolution of Constitutionalism in Nepal: 2004 BS to 2072 BS',
      question:
        'Trace the major milestones in Nepal’s constitutional evolution from the Government of Nepal Act 2004 to the Constitution of Nepal 2072, highlighting how each charter shifted the locus of sovereignty and executive accountability.',
      introduction:
        'Nepal’s 67-year constitutional journey reflects a sustained struggle to transition from autocratic oligarchy and absolute monarchy toward federal republican constitutionalism.',
      sections: [
        [
          '1. Early Charters & Sovereign Contestation (2004–2047 BS)',
          '2004 & 2007 BS: Padma Shumsher’s 2004 Act was never enforced, while the 2007 Interim Government Act ended Rana rule on paper; the 2015 BS Constitution established multi-party parliament briefly before the 2019 BS Panchayat charter centralized sovereignty back in the Crown.',
          '2047 BS Milestone: Restored multi-party parliamentary democracy and constitutional monarchy, vesting sovereignty in the people, though palace reserve powers and centralized unitary state structure persisted.',
        ],
        [
          '2. Republican Federal Turn (2063–2072 BS)',
          '2063 Interim Constitution: Abolished monarchical authority and initiated peace and Constituent Assembly elections; the 2072 Constitution (promulgated by elected CA) institutionalized federal democratic republic, secularism, proportional inclusion, and three-tier sovereignty.',
        ],
      ],
      conclusion:
        'The 2072 Constitution completes Nepal’s formal shift to popular sovereignty, making institutional performance its decisive next test.',
    },
    ne: {
      title: 'नेपालको संवैधानिक विकासक्रम: २००४ देखि २०७२ सालसम्म',
      question:
        'नेपाल सरकार वैधानिक कानुन २००४ देखि नेपालको संविधान २०७२ सम्मका प्रमुख संवैधानिक कोसेढुङ्गाहरूको विश्लेषण गर्दै प्रत्येक संविधानले सार्वभौमसत्ता र कार्यपालिका उत्तरदायित्व कसरी रूपान्तरण गर्‍यो, स्पष्ट पार्नुहोस् ।',
      introduction:
        'नेपालको करिब सात दशक लामो संवैधानिक इतिहास राणा र निरङ्कुश शासनबाट सङ्घीय लोकतान्त्रिक गणतन्त्रात्मक संविधानवादतर्फको निरन्तर सङ्घर्षको प्रतिफल हो ।',
      sections: [
        [
          '१. प्रारम्भिक संविधान र सार्वभौमसत्ताको सङ्घर्ष (२००४–२०४७)',
          '२००४–२०१९: २००४ को वैधानिक कानुन लागू भएन; २००७ ले राणा शासन अन्त्य गर्‍यो; २०१५ को संसदीय प्रयोगपछि २०१९ को पञ्चायती संविधानले सार्वभौमसत्ता राजामा केन्द्रित गर्‍यो ।',
          '२०४७ को परिवर्तन: बहुदलीय प्रजातन्त्र र संवैधानिक राजतन्त्रसहित सार्वभौमसत्ता जनतामा निहित गर्‍यो तर एकात्मक राज्यसंरचना र राजदरबारको विशेषाधिकार कायमै राख्यो ।',
        ],
        [
          '२. गणतन्त्र र सङ्घीय संविधानवाद (२०६३–२०७२)',
          '२०६३ को अन्तरिम संविधानले राजतन्त्र निलम्बन गरी संविधानसभाको बाटो खोल्यो र संविधानसभाबाट जारी २०७२ को संविधानले सङ्घीय लोकतान्त्रिक गणतन्त्र, धर्मनिरपेक्षता र समावेशी तीन–तहको राज्यसंरचना संस्थागत गर्‍यो ।',
        ],
      ],
      conclusion:
        '२०७२ को संविधानले जनसार्वभौमसत्ता औपचारिक रूपमा स्थापित गरेकाले अब यसको सार्थकता सुशासन र कार्यान्वयनमा निर्भर छ ।',
    },
    rubric: [
      ['Chronologically covered 2004, 2007, 2015, 2019, 2047, 2063, and 2072 charters.', '२००४ देखि २०७२ सम्मका सातै संवैधानिक दस्तावेज क्रमबद्ध समेटिएको ।'],
      ['Analyzed shift of sovereignty from Rana/Crown to federal popular sovereignty.', 'सार्वभौमसत्ता राजाबाट सङ्घीय जनसार्वभौमसत्तामा सरेको विश्लेषण गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2002',
    subject: 'Constitutional Preamble & Identity',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Preamble & Arts. 1–9)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Interpretive Significance of the Preamble & Salient Features of Nepal’s Constitution',
      question:
        'Explain the legal and interpretive significance of the Preamble of the Constitution of Nepal 2072 and examine how its core pledges—federalism, secularism, and socialism-oriented economy—guide statutory interpretation.',
      introduction:
        'The Preamble serves as the philosophical compass of the Constitution, expressing the Constituent Assembly’s collective mandate and the foundational values courts invoke during constitutional ambiguity.',
      sections: [
        [
          '1. Core Pledges in the Preamble',
          'Sovereignty, inclusion & anti-discrimination: Affirms ending feudal, autocratic, and centralized discrimination while guaranteeing proportional inclusion, press freedom, independent judiciary, and competitive multi-party democracy.',
          'Socialism orientation: Commits the state to equitable prosperity rooted in social justice rather than laissez-faire exclusion.',
        ],
        [
          '2. Interpretive Role in Courts & Legislation',
          'While not directly enforceable as a standalone cause of action, the Supreme Court treats the Preamble as the "key to the framers’ mind" when testing statutes against Part 3 fundamental rights and Basic Structure values.',
        ],
      ],
      conclusion:
        'Reading statutory provisions in harmony with the Preamble ensures laws evolve equitably without losing constitutional soul.',
    },
    ne: {
      title: 'नेपालको संविधानको प्रस्तावनाको व्याख्यात्मक महत्त्व र आधारभूत विशेषता',
      question:
        'नेपालको संविधान २०७२ को प्रस्तावनाको कानुनी तथा व्याख्यात्मक महत्त्व स्पष्ट पार्दै सङ्घीयता, धर्मनिरपेक्षता र समाजवाद–उन्मुख अर्थतन्त्रको प्रतिबद्धताले कानुन व्याख्यामा कसरी मार्गदर्शन गर्दछ, विवेचना गर्नुहोस् ।',
      introduction:
        'संविधानको प्रस्तावना संविधानसभाको ऐतिहासिक जनादेश र दार्शनिक मार्गचित्र हो, जसले संवैधानिक अस्पष्टता सुल्झाउन अदालतलाई आधार प्रदान गर्दछ ।',
      sections: [
        [
          '१. प्रस्तावनाका मूल संवैधानिक प्रतिबद्धता',
          'सार्वभौमसत्ता र समावेशिता: सामन्ती, निरङ्कुश र केन्द्रीकृत विभेद अन्त्य गर्दै समानुपातिक समावेशी र सहभागितामूलक समाज, पूर्ण प्रेस स्वतन्त्रता तथा स्वतन्त्र न्यायपालिकाको प्रतिज्ञा गर्दछ ।',
          'समाजवाद–उन्मुख प्रणाली: सामाजिक न्यायमा आधारित समतामूलक समृद्धि हासिल गर्ने राज्यको लक्ष्य निर्धारण गर्दछ ।',
        ],
        [
          '२. न्यायिक व्याख्यामा प्रस्तावनाको भूमिका',
          'प्रस्तावना सिधै मुद्दाको आधार नभए पनि मौलिक हक र आधारभूत संरचनासँग बाझिएका कानुनको न्यायिक पुनरावलोकन गर्दा सर्वोच्च अदालतले यसलाई संविधानको आत्माका रूपमा लिन्छ ।',
        ],
      ],
      conclusion:
        'प्रस्तावनाको भावनाअनुरूप कानुन निर्माण र न्यायिक व्याख्या गर्नाले संविधानको रूपान्तरणकारी मर्म जीवन्त रहन्छ ।',
    },
    rubric: [
      ['Identified key Preamble pledges: sovereignty, inclusion, democracy, socialism-orientation.', 'सार्वभौमसत्ता, समावेशिता, लोकतन्त्र र समाजवाद–उन्मुखता उल्लेख गरिएको ।'],
      ['Clarified non-standalone enforceability vs strong judicial-interpretation value.', 'स्वतन्त्र दाबी नभई संवैधानिक व्याख्याको मार्गदर्शक शक्ति स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2003',
    subject: 'Fundamental Rights',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 16, 17 & 46)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Live With Dignity (Art. 16) & Reasonable Restrictions on Freedom (Art. 17)',
      question:
        'Examine the expansive judicial scope of the Right to Live with Dignity under Article 16 and analyze the constitutional test for imposing "reasonable restrictions" on Article 17 freedoms without sliding into censorship.',
      introduction:
        'Articles 16 and 17 anchor civil liberty in Nepal, balancing human dignity and personal freedom against narrowly defined public-order safeguards.',
      sections: [
        [
          '1. Expansive Scope of Article 16',
          'Beyond bare physical survival: Abolishes death penalty permanently (Art. 16(2)) and has been interpreted by courts to encompass basic nutrition, shelter, bodily autonomy, reputation, and freedom from degrading state treatment.',
        ],
        [
          '2. Constitutional Test for Article 17 Provisos',
          'Strict proportionality & statutory legality: Restrictions on speech, assembly, or movement may only be imposed via an Act of Parliament (never executive circulars), must pursue legitimate aims (sovereignty, public order, non-incitement), and must be strictly proportionate and time-bound.',
        ],
      ],
      conclusion:
        'Strict scrutiny of Article 17 provisos protects democratic dissent while Article 16 guarantees every citizen’s fundamental human worth.',
    },
    ne: {
      title: 'सम्मानपूर्वक बाँच्न पाउने हक (धारा १६) र स्वतन्त्रतामा मनासिब प्रतिबन्ध (धारा १७)',
      question:
        'धारा १६ को सम्मानपूर्वक बाँच्न पाउने हकको व्यापक न्यायिक दायरा व्याख्या गर्दै धारा १७ का स्वतन्त्रतामा लगाइने "मनासिब प्रतिबन्ध" (Reasonable Restrictions) सेन्सरसिपमा नबदलिने संवैधानिक परीक्षण स्पष्ट पार्नुहोस् ।',
      introduction:
        'धारा १६ र १७ ले नागरिक स्वतन्त्रता र मानवीय गरिमालाई संरक्षण गर्दै सार्वजनिक शान्तिका नाममा हुन सक्ने राज्यको स्वेच्छाचारितालाई सीमित पार्दछन् ।',
      sections: [
        [
          '१. धारा १६ को विस्तारित दायरा',
          'मृत्युदण्डको पूर्ण निषेध (धारा १६(२)) का साथै जीवनरक्षा, प्रतिष्ठा, आधारभूत जीविका र अमानवीय व्यवहारबाट मुक्तिसमेत यसै हकभित्र पर्दछ ।',
        ],
        [
          '२. धारा १७ को प्रतिबन्धात्मक वाक्यांशको परीक्षण',
          'संसदीय कानुनद्वारा मात्र: कार्यपालिकाको परिपत्रबाट नभई ऐनद्वारा सार्वभौमसत्ता, सार्वजनिक शान्ति वा शिष्टाचारका लागि अत्यन्त आवश्यक र समानुपातिक सीमाभित्र मात्र प्रतिबन्ध लगाउन पाइन्छ ।',
        ],
      ],
      conclusion:
        'मनासिब प्रतिबन्धको कडा समानुपातिक परीक्षणले अभिव्यक्ति स्वतन्त्रता र सार्वजनिक मर्यादाबीच सन्तुलन जोगाउँछ ।',
    },
    rubric: [
      ['Noted abolition of death penalty (Art. 16(2)) and broad dignity jurisprudence.', 'मृत्युदण्ड निषेध र सम्मानपूर्वक जीवनको व्यापक अर्थ समेटिएको ।'],
      ['Applied statutory-Act requirement, legitimate aim, and proportionality to Art. 17.', 'ऐनको आधार, वैध उद्देश्य र समानुपातिकताको सिद्धान्त लागू गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2004',
    subject: 'Fundamental Rights & Social Justice',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 18, 38, 40 & 42)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Substantive Equality (Art. 18) vs Affirmative Action for Dalits & Women',
      question:
        'Distinguish formal equality before law from substantive equality under Article 18(3), and evaluate how Articles 38 (Women) and 40 (Dalits) operationalize positive discrimination while guarding against elite capture.',
      introduction:
        'Treating historically marginalized groups identically to privileged elites entrenches structural disparity; Article 18(3) therefore pairs formal equality with targeted affirmative action.',
      sections: [
        [
          '1. Formal Equality vs Substantive Equality (Art. 18)',
          'Formal equality (Art. 18(1)-(2)) bars arbitrary state discrimination based on origin, caste, sex, or ideology; Substantive equality (Art. 18(3) proviso) explicitly authorizes special laws empowering women, Dalits, Indigenous nationalities, Madhesis, Tharus, Muslims, and backward classes.',
        ],
        [
          '2. Operationalizing Arts. 38 & 40 Without Elite Capture',
          'Women (Art. 38) & Dalits (Art. 40): Guarantee safe motherhood, equal lineage/property rights, 33% parliamentary seat floors, and Dalit scholarship, health, and once-in-a-lifetime land/housing entitlements.',
          'Preventing elite capture: Periodic empirical review, needs-based economic sub-targeting within reserved groups, and heavy investment in early public schooling ensure marginalized rural households—not just urban elites—benefit.',
        ],
      ],
      conclusion:
        'Coupling constitutional quotas with rural schooling and periodic creamy-layer/need audits fulfills Article 18’s promise of substantive justice.',
    },
    ne: {
      title: 'तात्त्विक समानता (धारा १८) र महिला तथा दलित विशेषाधिकार कार्यान्वयन',
      question:
        'धारा १८ अन्तर्गत औपचारिक समानता र तात्त्विक समानता (Substantive Equality) बीचको भेद स्पष्ट पार्दै धारा ३८ (महिला) र धारा ४० (दलित) का सकारात्मक विभेद प्रावधानको प्रभावकारिता तथा टाठाबाठा वर्गको कब्जा रोक्ने उपाय विश्लेषण गर्नुहोस् ।',
      introduction:
        'ऐतिहासिक रूपमा पछाडि पारिएका समुदायलाई समान अवसरमा मात्र सीमित गर्दा असमानता कायम रहने हुँदा धारा १८(३) ले विशेष संरक्षणको व्यवस्था गरेको छ ।',
      sections: [
        [
          '१. औपचारिक र तात्त्विक समानता (धारा १८)',
          'धारा १८(१–२) ले कानुनको नजरमा समान संरक्षण दिन्छ भने धारा १८(३) को प्रतिबन्धात्मक वाक्यांशले महिला, दलित, आदिवासी, मधेसी, थारू, मुस्लिम र पिछडिएको क्षेत्रका लागि विशेष कानुन बनाउने अधिकार दिन्छ ।',
        ],
        [
          '२. धारा ३८ र ४० को कार्यान्वयन तथा लक्षित सुधार',
          'संवैधानिक हक: महिलालाई पैतृक सम्पत्ति र ३३% प्रतिनिधित्व तथा दलितलाई निःशुल्क शिक्षा, स्वास्थ्य र भूमि–आवासको हक सुनिश्चित गरिएको छ ।',
          'लक्षित वर्गसम्म पहुँच: आरक्षणको लाभ सहरिया टाठाबाठामा मात्र सीमित नहोस् भनी आवधिक समीक्षा, आर्थिक पिछडिएको आधार र ग्रामीण सामुदायिक शिक्षा सुदृढीकरण आवश्यक छ ।',
        ],
      ],
      conclusion:
        'गुणस्तरीय सार्वजनिक शिक्षा र आवधिक समीक्षासँग जोडिएको सकारात्मक विभेदले मात्र वास्तविक सामाजिक न्याय दिलाउँछ ।',
    },
    rubric: [
      ['Differentiated Art. 18(1)/(2) formal equality vs Art. 18(3) substantive affirmative proviso.', 'औपचारिक र तात्त्विक समानता (धारा १८) प्रस्ट छुट्याइएको ।'],
      ['Analyzed Arts. 38/40 entitlements and anti-elite-capture reforms.', 'धारा ३८ र ४० का व्यवस्था तथा वास्तविक लक्षित पहुँच सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2005',
    subject: 'Criminal Justice & Constitutional Rights',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 20, 21 & 22)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Safeguards Against Arbitrary Detention, Torture & Unfair Trial',
      question:
        'Summarize the fair-trial and custodial rights guaranteed under Articles 20 (Justice), 21 (Crime Victim), and 22 (Torture) of the Constitution, and explain why custodial enforcement still lags in practice.',
      introduction:
        'Constitutional protections inside police custody and trial courts prevent coerced confessions and safeguard human dignity during criminal prosecution.',
      sections: [
        [
          '1. Core Rights Under Articles 20, 21 & 22',
          'Art. 20 (Justice): Notice of arrest grounds, legal counsel from arrest, mandatory production before judicial authority within 24 hours, presumption of innocence, ban on double jeopardy, non-retroactivity, and right against self-incrimination.',
          'Arts. 21 & 22: Grants victims case information and state compensation (Art. 21) while criminalizing physical/mental torture and granting victim compensation (Art. 22).',
        ],
        [
          '2. Enforcement Gaps & Practical Remedies',
          'Delayed medical checks, reliance on confession over forensics, and scarce public defenders weaken implementation; CCTV lockups, mandatory audio-video interrogation, and independent judicial inspection close the gap.',
        ],
      ],
      conclusion:
        'Forensic policing, timely legal aid, and zero-tolerance accountability turn Articles 20–22 into living custodial protection.',
    },
    ne: {
      title: 'थुनुवाको न्यायसम्बन्धी हक (धारा २०), अपराध पीडित (धारा २१) र यातनाविरुद्धको हक (धारा २२)',
      question:
        'संविधानको धारा २०, २१ र २२ ले सुनिश्चित गरेका स्वच्छ सुनुवाइ, थुनुवा सुरक्षा र पीडित हकहरू संक्षेपमा उल्लेख गर्दै व्यवहारमा कार्यान्वयन कमजोर हुनुका कारण र सुधारका उपाय बताउनुहोस् ।',
      introduction:
        'फौजदारी न्याय प्रणालीमा प्रहरी हिरासत र अदालतको सुनुवाइ निष्पक्ष बनाउन संविधानले पक्राउदेखि सजायसम्म कडा मानवअधिकार सुरक्षा कवच प्रदान गरेको छ ।',
      sections: [
        [
          '१. धारा २०, २१ र २२ का प्रमुख संवैधानिक हक',
          'धारा २०: पक्राउको कारण जानकारी, कानुन व्यवसायीको सल्लाह, २४ घण्टाभित्र न्यायिक अधिकारीसमक्ष पेस, निर्दोषिताको अनुमान, दोहोरो खतरा र आत्मदोषीकरणविरुद्धको संरक्षण ।',
          'धारा २१ र २२: अपराध पीडितलाई मुद्दा जानकारी र क्षतिपूर्ति (धारा २१) तथा शारीरिक–मानसिक यातनालाई दण्डनीय अपराध र क्षतिपूर्ति हक (धारा २२) ।',
        ],
        [
          '२. कार्यान्वयन कमजोरी र सुधारका उपाय',
          'साविती बयानमा निर्भरता र कानुनी सहायता कमीले अधिकार खुम्चिएकाले हिरासतमा सीसीटीभी, श्रव्य–दृश्य बयान, विधिविज्ञान अनुसन्धान र नियमित न्यायिक निरीक्षण अनिवार्य गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'विधिविज्ञानमा आधारित अनुसन्धान र समयबद्ध कानुनी सहायताले थुनुवा तथा पीडित दुवैको संवैधानिक हक सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Listed 24-hr rule, counsel, silence/innocence (Art. 20), victim rights (Art. 21), and anti-torture (Art. 22).', '२४ घण्टे नियम, कानुन व्यवसायी, पीडित हक र यातना निषेध समेटिएको ।'],
      ['Proposed CCTV lockups, forensic policing, and legal aid reforms.', 'सीसीटीभी, विधिविज्ञान अनुसन्धान र कानुनी सहायता सुधार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2006',
    subject: 'Press Freedom & Privacy Law',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 19, 27 & 28) & Privacy Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Balancing Right to Information (Art. 27) & Press Freedom (Art. 19) Against Privacy (Art. 28)',
      question:
        'How does Nepal’s constitutional framework reconcile the public’s Right to Information (Art. 27) and Press Freedom (Art. 19) with an individual’s Right to Privacy (Art. 28) in the era of viral journalism and digital citizen registries?',
      introduction:
        'Democratic transparency demands open scrutiny of public power, yet unchecked disclosure of personal medical, biometric, or private home data destroys citizen dignity.',
      sections: [
        [
          '1. Press & RTI Openness vs Privacy Shields',
          'Arts. 19 & 27: Prohibit prior censorship or equipment seizure for news publication and empower citizens to demand public-interest records held by public agencies.',
          'Art. 28 & Privacy Act 2075: Protect bodily, residential, property, correspondence, and electronic personal data inviolability except under due statutory order.',
        ],
        [
          '2. Practical Reconciliation Principle',
          'Apply the "Public Interest Test": Public officials’ asset/official conduct records lean toward RTI disclosure, whereas private citizens’ biometric NID, health, and private communications remain strictly confidential unless outweighed by overriding lawful investigation.',
        ],
      ],
      conclusion:
        'Clear public-interest redaction guidelines harmonize vigorous journalism and open government with strict personal-data protection.',
    },
    ne: {
      title: 'सूचनाको हक (धारा २७), सञ्चार हक (धारा १९) र गोपनीयताको हक (धारा २८) बीच सन्तुलन',
      question:
        'डिजिटल पत्रकारिता र राष्ट्रिय अभिलेख विस्तारको युगमा संविधानका धारा १९ (सञ्चार), धारा २७ (सूचनाको हक) र धारा २८ (गोपनीयताको हक) बीच कसरी कानुनी सन्तुलन कायम गरिन्छ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'लोकतन्त्रमा सार्वजनिक निकायको पारदर्शिता र नागरिकको निजी जीवन तथा जैविक डेटाको गोपनीयताबीच सन्तुलित कानुनी सीमा कोर्नुपर्दछ ।',
      sections: [
        [
          '१. पारदर्शिता र गोपनीयताको संवैधानिक सीमा',
          'धारा १९ र २७: पूर्वप्रतिबन्ध (Censorship) निषेध गरी सार्वजनिक सरोकारको सूचना माग्ने अधिकार दिन्छन् ।',
          'धारा २८ र गोपनीयता ऐन २०७५: व्यक्तिको जिउ, आवास, सम्पत्ति, पत्राचार र डिजिटल डेटाको गोपनीयता कानुनबमोजिमबाहेक अनतिक्रम्य मान्दछ ।',
        ],
        [
          '२. व्यावहारिक सन्तुलन (सार्वजनिक हित परीक्षण)',
          'सार्वजनिक पदधारकको निर्णय र खर्च पारदर्शी राख्नुपर्दछ तर निजी स्वास्थ्य, बायोमेट्रिक विवरण र व्यक्तिगत डेटामा पब्लिक–इन्टरेस्ट परीक्षण लागू गरी गोप्य अंश काँटछाँट (Redaction) गरेर मात्र सूचना दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट गोपनीयता वर्गीकरण र सार्वजनिक हित परीक्षणले प्रेस स्वतन्त्रता र व्यक्तिगत डेटा सुरक्षा सँगसँगै जोगाउँछ ।',
    },
    rubric: [
      ['Explained no-prior-censorship (Art. 19), RTI (Art. 27), and Privacy Act/Art. 28 boundaries.', 'पूर्वप्रतिबन्ध निषेध, सूचना हक र गोपनीयता सीमा स्पष्ट पारिएको ।'],
      ['Applied public-interest test and redaction of personal biometric/health data.', 'सार्वजनिक हित परीक्षण र व्यक्तिगत डेटा काँटछाँट सिद्धान्त सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2007',
    subject: 'Socio-Economic Constitutional Rights',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 30–36, 47 & Part 4)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Enforceability of Socio-Economic Fundamental Rights: Rhetoric vs Fiscal Reality',
      question:
        'Articles 30 to 43 of Nepal’s Constitution elevate environment, basic education, free healthcare, employment, food, and housing into justiciable Fundamental Rights—unlike Part 4 Directive Principles. Critically assess implementation progress under Article 47 laws and fiscal constraints.',
      introduction:
        'Making socio-economic entitlements legally enforceable within three years under Article 47 signaled ambitious transformative constitutionalism for a low-income country.',
      sections: [
        [
          '1. Constitutional Architecture & Article 47 Legislation',
          'Part 3 vs Part 4: Unlike non-justiciable Directive Principles (Art. 55), Arts. 30–43 bind the state via framework statutes enacted in 2075 BS (Right to Employment Act, Food Sovereignty Act, Housing Act, Free & Compulsory Education Act, Public Health Act).',
          'Minimum core obligations: Citizens can seek judicial mandamus when statutory entitlements (e.g., emergency health treatment or basic food relief) are arbitrarily denied.',
        ],
        [
          '2. Fiscal Gaps & Credible Progressive Realization',
          'Resource-capacity mismatch: Unfunded mandates leave municipal classrooms under-staffed, Prime Minister Employment Program jobs short-lived, and health facilities lacking medicines.',
          'Path forward: Prioritize targeted pro-poor "minimum core" guarantees first, match Part 3 mandates with multi-year MTEF fiscal equalization transfers, and enforce measurable service standards rather than hollow paper promises.',
        ],
      ],
      conclusion:
        'Linking Article 47 statutes to targeted MTEF financing converts aspirational socio-economic rights into tangible minimum floors for the poor.',
    },
    ne: {
      title: 'आर्थिक–सामाजिक मौलिक हकहरूको कार्यान्वयनयोग्यता: संवैधानिक आकाङ्क्षा र वित्तीय यथार्थ',
      question:
        'संविधानको भाग ४ का निर्देशक सिद्धान्तभन्दा भिन्नै धारा ३०–४३ ले स्वच्छ वातावरण, शिक्षा, स्वास्थ्य, रोजगारी, खाद्य र आवासलाई प्रवर्तनीय मौलिक हक बनाएको छ । धारा ४७ अन्तर्गत बनेका ऐन र सीमित राज्य स्रोतबीचको कार्यान्वयन यथार्थ मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'धारा ४७ बमोजिम तीन वर्षभित्र कानुन बनाई आर्थिक–सामाजिक हक लागू गर्ने संवैधानिक सङ्कल्प विकासशील नेपालका लागि महत्वाकाङ्क्षी र चुनौतीपूर्ण प्रयोग हो ।',
      sections: [
        [
          '१. संवैधानिक व्यवस्था र २०७५ का कार्यान्वयन ऐन',
          'भाग ३ बनाम भाग ४: धारा ५५ अनुसार निर्देशक सिद्धान्त अदालतबाट लागू नहुने भए पनि धारा ३०–४३ कार्यान्वयन गर्न २०७५ मा रोजगारी, खाद्य सम्प्रभुता, आवास, अनिवार्य शिक्षा र जनस्वास्थ्य ऐन जारी भए ।',
        ],
        [
          '२. वित्तीय अन्तर र क्रमिक कार्यान्वयन रणनीति',
          'स्रोत अभावको यथार्थ: वित्तीय स्रोत र स्थानीय क्षमताबिना आकस्मिक स्वास्थ्य, बेरोजगार भत्ता वा आवास हक पूर्ण लागू हुन नसक्दा कागजी प्रतिबद्धता र वास्तविकताबीच खाडल देखिएको छ ।',
          'न्यूनतम आधारभूत दायित्व: अति–विपन्नमा लक्षित न्यूनतम सेवा ग्यारेन्टी, मध्यकालीन खर्च संरचना (MTEF) सँग बजेट आबद्धता र स्थानीय तहमा स्रोत हस्तान्तरण सुदृढ गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'लक्षित विपन्न प्राथमिकता र विश्वसनीय वित्तीय योजनासँग जोड्दा मात्र आर्थिक–सामाजिक मौलिक हक वास्तविक नागरिक सुरक्षामा बदलिन्छन् ।',
    },
    rubric: [
      ['Contrasted Part 3 Art. 47 enforceability + 2075 statutes vs non-justiciable Part 4 (Art. 55).', 'भाग ३ र धारा ४७ का ऐन तथा भाग ४ को गैरप्रवर्तनीयता तुलना गरिएको ।'],
      ['Balanced fiscal constraints with targeted minimum-core realization and MTEF linkage.', 'वित्तीय सीमितता, लक्षित न्यूनतम दायित्व र MTEF आबद्धता प्रस्तुत गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2008',
    subject: 'Child, Senior Citizen & Social Rights',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 39, 41 & 43)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Protecting Child Rights (Art. 39), Senior Citizens (Art. 41) & Social Security (Art. 43)',
      question:
        'Outline the constitutional guarantees for children (Art. 39) and senior citizens (Art. 41), and evaluate how Nepal’s municipalities can translate Article 43 Social Security beyond cash stipends into dignified care.',
      introduction:
        'Articles 39, 41, and 43 establish life-cycle protection for vulnerable groups who cannot independently bargain in labor markets.',
      sections: [
        [
          '1. Constitutional Protections (Arts. 39 & 41)',
          'Children (Art. 39): Birth registration, nutrition, early childhood development, ban on hazardous child labor/marriage, child-friendly justice, and special rescue for street/orphaned children.',
          'Senior citizens (Art. 41): Guarantees special protection and social security from the state alongside amended Senior Citizens Act duties on adult children’s care.',
        ],
        [
          '2. Beyond Cash Transfers Under Article 43',
          'Municipalities should pair Social Security Allowances with Ward Child Protection Committees, school anti-trafficking tracking, municipal geriatric day-care centers, and disability rehabilitation aids.',
        ],
      ],
      conclusion:
        'Integrating cash support with local social-care infrastructure honors Nepal’s constitutional commitment to generational dignity.',
    },
    ne: {
      title: 'बालबालिका (धारा ३९), ज्येष्ठ नागरिक (धारा ४१) र सामाजिक सुरक्षा हक (धारा ४३)',
      question:
        'संविधानका धारा ३९ र ४१ ले बालबालिका तथा ज्येष्ठ नागरिकलाई प्रदान गरेका विशेष हकहरू उल्लेख गर्दै स्थानीय तहले धारा ४३ को सामाजिक सुरक्षालाई नगद भत्ताबाट माथि उठाई सेवामूलक संरक्षणमा कसरी बदल्न सक्छन्, स्पष्ट पार्नुहोस् ।',
      introduction:
        'धारा ३९, ४१ र ४३ ले जीवनचक्रका संवेदनशील चरणमा रहेका नागरिकको संरक्षण र मर्यादित जीवन सुनिश्चित गर्दछन् ।',
      sections: [
        [
          '१. धारा ३९ र ४१ का संवैधानिक व्यवस्था',
          'बालबालिका (धारा ३९): पहिचान, जन्मदर्ता, पोषण, प्रारम्भिक विकास, जोखिमपूर्ण बालश्रम/बालविवाह निषेध र बालमैत्री न्याय ।',
          'ज्येष्ठ नागरिक (धारा ४१): राज्यबाट विशेष संरक्षण र सामाजिक सुरक्षाको हक ।',
        ],
        [
          '२. नगद भत्ताभन्दा बाहिर सेवामूलक संरक्षण',
          'वडास्तरीय बाल संरक्षण समिति, अनाथ/सडक बालबालिका उद्धार, ज्येष्ठ नागरिक दिवा सेवा केन्द्र, स्वास्थ्य परीक्षण र अपाङ्गता सहायक सामग्री वितरणलाई स्थानीय योजनामा जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'नगद सुरक्षासँगै स्थानीय स्याहार र संरक्षण सेवा विस्तारले मात्र संवैधानिक मर्म पूरा गर्दछ ।',
    },
    rubric: [
      ['Summarized Art. 39 child protections and Art. 41 senior citizen protection.', 'धारा ३९ र ४१ का प्रमुख संरक्षण प्रावधान समेटिएको ।'],
      ['Recommended local care services beyond cash stipends under Art. 43.', 'नगद भत्तासँगै स्थानीय स्याहार सेवा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2009',
    subject: 'Directive Principles & State Policies',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 49–55)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Role of Directive Principles (Part 4) & Parliamentary Monitoring Under Article 54',
      question:
        'If Part 4 Directive Principles and State Policies are not enforceable in court (Art. 55), why are they placed in the Constitution and how does Article 54 monitoring operate?',
      introduction:
        'Part 4 maps Nepal’s long-term political, economic, social, environmental, and international governance trajectory across changing governments.',
      sections: [
        [
          '1. Constitutional Purpose Despite Article 55 Bar',
          'Policy compass & judicial guide: Article 49 states Part 4 guides national governance; courts rely on Article 51 policies (like environmental justice or social inclusion) to interpret ambiguous laws, while voters judge governments against them.',
        ],
        [
          '2. Accountability Mechanism (Arts. 53 & 54)',
          'Annual report & parliamentary committee: The Government submits an annual Part 4 progress report to the President for Parliament (Art. 53), monitored actively by a dedicated Parliamentary Monitoring Committee (Art. 54).',
        ],
      ],
      conclusion:
        'Strengthening Article 54 committee scrutiny with measurable KPIs turns Part 4 from moral rhetoric into parliamentary accountability.',
    },
    ne: {
      title: 'राज्यका निर्देशक सिद्धान्त तथा नीतिहरू (भाग ४) र धारा ५४ को संसदीय अनुगमन',
      question:
        'अदालतबाट कार्यान्वयन नहुने (धारा ५५) भए तापनि संविधानको भाग ४ मा निर्देशक सिद्धान्त र राज्यका नीतिहरू किन राखिएका छन् ? धारा ५३ र ५४ अन्तर्गतको अनुगमन संयन्त्र समेत स्पष्ट पार्नुहोस् ।',
      introduction:
        'भाग ४ ले सरकार परिवर्तन भए पनि राज्य सञ्चालन, आर्थिक नीति, सामाजिक न्याय र परराष्ट्र सम्बन्धको दीर्घकालीन संवैधानिक दिशा तय गर्दछ ।',
      sections: [
        [
          '१. धारा ५५ को बन्देजका बाबजुद संवैधानिक महत्त्व',
          'शासनको मार्गदर्शक (धारा ४९): कानुन बनाउँदा र अदालतले अस्पष्ट कानुन व्याख्या गर्दा धारा ५०–५१ का मूल्य (पर्यावरण, समावेशिता) प्रयोग गरिन्छन् तथा निर्वाचनमा राजनीतिक जवाफदेहिताको कसी बन्दछन् ।',
        ],
        [
          '२. धारा ५३ र ५४ को प्रतिवेदन तथा संसदीय अनुगमन',
          'नेपाल सरकारले वार्षिक कार्यान्वयन प्रतिवेदन राष्ट्रपतिमार्फत संसद्‌मा पेस गर्नुपर्ने (धारा ५३) र सङ्घीय संसद्‌को अनुगमन समितिले (धारा ५४) प्रगति मूल्याङ्कन गर्ने व्यवस्था छ ।',
        ],
      ],
      conclusion:
        'धारा ५४ को संसदीय समितिमा सूचकमा आधारित समीक्षा सक्रिय बनाउँदा भाग ४ प्रभावकारी नीतिगत अनुगमनमा रूपान्तरण हुन्छ ।',
    },
    rubric: [
      ['Explained Art. 49/55 non-justiciability alongside legislative/interpretive/electoral significance.', 'धारा ४९ र ५५ सँगै नीतिगत र व्याख्यात्मक महत्त्व स्पष्ट पारिएको ।'],
      ['Identified Art. 53 annual report to Parliament and Art. 54 monitoring committee.', 'धारा ५३ प्रतिवेदन र धारा ५४ संसदीय अनुगमन समिति उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2010',
    subject: 'Civic Duties & Citizenship Culture',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 48)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Duties of Citizens (Art. 48) & Balancing Rights With Civic Responsibility',
      question:
        'Rights cannot survive without shared civic duty. Analyze the four constitutional duties under Article 48 and suggest how public institutions can cultivate tax compliance, public-property stewardship, and constitutional civic culture.',
      introduction:
        'Inserted for the first time in Nepal’s constitutional history under Article 48, citizen duties remind individuals that democracy thrives on reciprocal responsibility.',
      sections: [
        [
          '1. Four Constitutional Duties Under Article 48',
          'Article 48 obligates every citizen to: (a) safeguard nationality, sovereignty, and territorial integrity; (b) abide by the Constitution and law; (c) render compulsory service when required by the state; and (d) protect and preserve public property.',
        ],
        [
          '2. Cultivating Civic Duty Without Authoritarianism',
          'Lead by state example: Transparent tax-to-service visible budgets, civic education in schools, swift repair/community stewardship of parks and schools, and strict non-tolerance for vandalism during protests build voluntary civic pride.',
        ],
      ],
      conclusion:
        'Trustworthy public service delivery inspires citizens to honor Article 48 duties willingly.',
    },
    ne: {
      title: 'नागरिकका कर्तव्य (धारा ४८) र अधिकार–कर्तव्यबीच सन्तुलन',
      question:
        'जिम्मेवार नागरिकबिना मौलिक हक दिगो हुँदैनन् । संविधानको धारा ४८ ले तोकेका चार नागरिक कर्तव्यहरू विश्लेषण गर्दै कर अनुपालन र सार्वजनिक सम्पत्तिको संरक्षण संस्कार कसरी विकास गर्न सकिन्छ, सुझाव दिनुहोस् ।',
      introduction:
        'नेपालको संवैधानिक इतिहासमै पहिलो पटक धारा ४८ मार्फत नागरिकका कर्तव्य लिपिबद्ध गरिनुले लोकतन्त्रमा अधिकार र उत्तरदायित्वको अन्योन्याश्रित सम्बन्ध देखाउँछ ।',
      sections: [
        [
          '१. धारा ४८ का चार संवैधानिक कर्तव्य',
          'राष्ट्रियता/सार्वभौमसत्ता र अखण्डता रक्षा, संविधान र कानुनको पालना, राज्यले चाहेको बखत अनिवार्य सेवा र सार्वजनिक सम्पत्तिको सुरक्षा तथा संरक्षण ।',
        ],
        [
          '२. नागरिक संस्कार प्रवर्द्धनका उपाय',
          'करको सदुपयोगको प्रत्यक्ष अनुभूति, विद्यालय तहमा नागरिक शिक्षा, सामुदायिक सहभागिता र आन्दोलनमा सार्वजनिक सम्पत्ति तोडफोडविरुद्ध कडा कानुनी चेतना ।',
        ],
      ],
      conclusion:
        'राज्यको पारदर्शी र सम्मानजनक सेवाले नागरिकलाई धारा ४८ का कर्तव्य स्वस्फूर्त पालना गर्न प्रेरित गर्दछ ।',
    },
    rubric: [
      ['Accurately listed all four duties under Art. 48.', 'धारा ४८ का चारै नागरिक कर्तव्य सही उल्लेख गरिएको ।'],
      ['Connected state transparency/tax-to-service visibility and civic education to duty.', 'पारदर्शी सेवा, कर अनुभूति र नागरिक शिक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2011',
    subject: 'Secularism & Cultural Pluralism',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 4, 26 & 32)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Secularism (Art. 4 Explanation) & Religious Freedom (Art. 26)',
      question:
        'Analyze how Article 4’s constitutional definition of "secularism" (*Dharmanirapekshata*) pairs equal religious freedom (Art. 26) with protection of age-old religion and culture (*Sanatan*), and evaluate the statutory limits on proselytization.',
      introduction:
        'Nepal’s secularism reflects a distinctly South Asian pluralism—neither hostile to faith nor privileging one creed over minority traditions.',
      sections: [
        [
          '1. Constitutional Meaning of Secularism & Freedom of Religion',
          'Article 4 Explanation defines secularism as religious/cultural freedom alongside protection of religion and culture handed down since time immemorial (*Sanatan*); Article 26 protects professing, practicing, and managing religious trusts (*Guthi*) peacefully.',
        ],
        [
          '2. Ban on Coercive Conversion (Art. 26(3) & Criminal Code Sec. 158)',
          'No person may convert another by coercion, inducement, or hurt religious sentiments—balancing individual conscience against vulnerable-community protection.',
        ],
      ],
      conclusion:
        'Impartial protection of all religious communities alongside fair Guthi stewardship preserves Nepal’s rare interfaith harmony.',
    },
    ne: {
      title: 'संवैधानिक धर्मनिरपेक्षता (धारा ४) र धार्मिक स्वतन्त्रता (धारा २६)',
      question:
        'संविधानको धारा ४ को स्पष्टीकरणमा रहेको "धर्मनिरपेक्षता" को परिभाषा, धारा २६ को धार्मिक स्वतन्त्रता र बलपूर्वक धर्म परिवर्तनविरुद्धको संवैधानिक सीमा (धारा २६(३)) बीचको सन्तुलन विश्लेषण गर्नुहोस् ।',
      introduction:
        'नेपालको धर्मनिरपेक्षता धर्मविरोधी नभई बहुधार्मिक सद्भाव, आस्थाको स्वतन्त्रता र सनातनदेखि चलिआएका धर्म–संस्कृतिको समान संरक्षणमा आधारित छ ।',
      sections: [
        [
          '१. धारा ४ र २६ को संवैधानिक मर्म',
          'धारा ४ ले धार्मिक–सांस्कृतिक स्वतन्त्रताका साथै सनातनदेखि चलिआएको धर्म–संस्कृतिको संरक्षणलाई धर्मनिरपेक्षता भन्दछ; धारा २६ ले आस्था, अभ्यास र गुठी सञ्चालनको हक दिन्छ ।',
        ],
        [
          '२. जबरजस्ती धर्म परिवर्तन निषेध',
          'धारा २६(३) र मुलुकी अपराध संहिता दफा १५८ ले कसैको धर्ममा खलल पार्न वा प्रलोभन/दबाबमा धर्म परिवर्तन गराउन निषेध गरेको छ ।',
        ],
      ],
      conclusion:
        'सबै धर्म र गुठीप्रतिको समभाव र दबाबरहित आस्था संरक्षणले नेपालको ऐतिहासिक धार्मिक सहिष्णुता सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Quoted Art. 4 Explanation (freedom + Sanatan protection) and Art. 26 Guthi/faith rights.', 'धारा ४ को स्पष्टीकरण र धारा २६ को आस्था/गुठी हक उल्लेख गरिएको ।'],
      ['Noted Art. 26(3) / Criminal Code Sec. 158 ban on coercive/induced conversion.', 'बलपूर्वक धर्म परिवर्तन निषेध र सामाजिक सद्भाव सन्तुलन स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2012',
    subject: 'Language Policy & Federal Identity',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 6, 7, 32 & 287)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Official Language Architecture & Role of the Language Commission (Art. 287)',
      question:
        'Explain Nepal’s constitutional multilingual framework under Articles 6, 7, and 32, and assess how provinces and local governments should implement the Language Commission’s (Art. 287) recommendations for official regional languages.',
      introduction:
        'Recognizing 124+ mother tongues as "national languages" (Art. 6) while facilitating Nepali and regional official scripts addresses longstanding linguistic exclusion.',
      sections: [
        [
          '1. Constitutional Language Tiers (Arts. 6, 7 & 32)',
          'National vs Official languages: All mother tongues spoken in Nepal are national languages (Art. 6); Nepali in Devanagari is the federal official language (Art. 7(1)), while provinces may add majority regional languages as provincial official languages (Art. 7(2)), and communities hold mother-tongue primary education rights (Art. 32).',
        ],
        [
          '2. Operationalizing Language Commission (Art. 287) Proposals',
          'Train bilingual municipal desks, build Unicode keyboards/digital forms for Maithili, Bhojpuri, Tharu, Tamang, Nepal Bhasa, Magar, Limbu, and Doteli where adopted provincially, and ensure translation interoperability across federal portals.',
        ],
      ],
      conclusion:
        'Practical multilingual municipal counters and digital Unicode support turn constitutional language equality into accessible citizen service.',
    },
    ne: {
      title: 'नेपालको भाषा नीति (धारा ६, ७, ३२) र भाषा आयोग (धारा २८७) को कार्यान्वयन',
      question:
        'संविधानको धारा ६, ७ र ३२ अन्तर्गत बहुभाषिक व्यवस्था व्याख्या गर्दै भाषा आयोग (धारा २८७) को सिफारिसअनुसार प्रदेश र स्थानीय तहले सरकारी कामकाजका भाषा कसरी व्यावहारिक रूपमा लागू गर्नुपर्दछ, स्पष्ट पार्नुहोस् ।',
      introduction:
        'नेपालमा बोलिने सबै मातृभाषालाई राष्ट्रभाषा मान्दै प्रदेशमा बहुसङ्ख्यक भाषालाई कामकाजको भाषा बनाउने व्यवस्थाले भाषिक पहिचान र पहुँच विस्तार गरेको छ ।',
      sections: [
        [
          '१. धारा ६, ७ र ३२ का भाषिक तह',
          'देवनागरी लिपिमा नेपाली सङ्घीय सरकारी कामकाजको भाषा हो भने प्रदेश कानुनबमोजिम थप राष्ट्रभाषालाई प्रादेशिक सरकारी कामकाजको भाषा बनाउन सकिन्छ; धारा ३२ ले मातृभाषा शिक्षाको हक दिन्छ ।',
        ],
        [
          '२. भाषा आयोग सिफारिसको कार्यान्वयन उपाय',
          'स्थानीय र प्रादेशिक कार्यालयमा द्विभाषिक सहायता कक्ष, युनिकोड डिजिटल फारम, अनुवाद प्रणाली र मातृभाषा शिक्षक–पाठ्यपुस्तक व्यवस्थापन गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल युनिकोड र स्थानीय सेवामा बहुभाषिक सहजीकरणले भाषिक समानतालाई नागरिकमैत्री प्रशासनसँग जोड्दछ ।',
    },
    rubric: [
      ['Distinguished Art. 6 national languages, Art. 7(1) Nepali, Art. 7(2) provincial additions, and Art. 32.', 'धारा ६, ७ र ३२ को भाषिक संरचना स्पष्ट पारिएको ।'],
      ['Proposed bilingual municipal desks, Unicode forms, and mother-tongue resources per Art. 287.', 'भाषा आयोग सिफारिसअनुसार द्विभाषिक डेस्क र डिजिटल फारम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2013',
    subject: 'Federal Structure & State Symbols',
    marks: 5,
    sourceTitle: 'Nepal Parichaya: Federal Structure & Constitution Arts. 1–9, 56',
    sourcePath: FED_PDF,
    en: {
      title: 'Three-Tier State Structure (Art. 56) & Constitutional Safeguards of State Integrity',
      question:
        'Explain the constitutional basis of Nepal’s three-tier state architecture under Article 56 and analyze how Articles 3, 4, and 5 safeguard sovereignty, territorial integrity, and national unity within federalism.',
      introduction:
        'Nepal adopted "cooperative federalism" directly out of a unitary past—creating 1 federal, 7 provincial, and 753 local governments without any state secession right.',
      sections: [
        [
          '1. Three-Tier Constitutional Architecture (Art. 56)',
          'Divides state power across Federation, 7 Provinces (14 zones/77 districts restructured functionally), and 753 Local Levels (6 Metros, 11 Sub-Metros, 276 Municipalities, 460 Rural Municipalities) plus Special/Autonomous Areas.',
        ],
        [
          '2. Unity & Sovereignty Safeguards (Arts. 3–5 & 274)',
          'Article 3 defines one indivisible multi-ethnic/multi-lingual nation; Article 5 defines national interest; Article 274 permanently locks Nepal’s sovereignty, territorial integrity, independence, and popular sovereignty against any constitutional amendment.',
        ],
      ],
      conclusion:
        'Three-tier empowerment works harmoniously precisely because Articles 3–5 and 274 anchor indivisible national solidarity.',
    },
    ne: {
      title: 'तीन तहको राज्यसंरचना (धारा ५६) र राष्ट्रिय एकताको संवैधानिक रक्षाकवच',
      question:
        'संविधानको धारा ५६ बमोजिमको तीन–तहको राज्यसंरचना स्पष्ट पार्दै धारा ३, ४, ५ र २७४ ले सङ्घीयताभित्र राष्ट्रिय सार्वभौमसत्ता, अखण्डता र एकता कसरी सुरक्षित राखेका छन्, विवेचना गर्नुहोस् ।',
      introduction:
        'एकात्मक प्रणालीबाट सहकारितामूलक सङ्घीयतामा रूपान्तरित नेपालले सङ्घ, ७ प्रदेश र ७५३ स्थानीय तहमा राज्यशक्ति बाँडफाँट गरेको छ ।',
      sections: [
        [
          '१. धारा ५६ को तीन–तहको संरचना',
          'सङ्घ, ७ प्रदेश र ७५३ स्थानीय तह (६ महानगर, ११ उपमहानगर, २७६ नगरपालिका, ४६० गाउँपालिका) तथा विशेष/स्वायत्त क्षेत्रको व्यवस्था गरिएको छ ।',
        ],
        [
          '२. सार्वभौमसत्ता र अखण्डताका रक्षक धारा (धारा ३–५, २७४)',
          'धारा ३ ले बहुजातीय–बहुभाषिक अविभाज्य राष्ट्र परिभाषित गर्दछ, धारा ५ ले राष्ट्रिय हित तोक्छ र धारा २७४ ले सार्वभौमसत्ता र भौगोलिक अखण्डतालाई संशोधन–अतीत (Unamendable) बनाएको छ ।',
        ],
      ],
      conclusion:
        'तीन तहको स्वशासन र धारा २७४ को अखण्डता कवचले नेपालको सङ्घीयतालाई बलियो र दिगो बनाएको छ ।',
    },
    rubric: [
      ['Accurately detailed Art. 56 tiers (1 + 7 + 753 municipal breakdown).', 'धारा ५६ का तीन तह र ७५३ स्थानीय तहको वर्गीकरण सही राखिएको ।'],
      ['Linked Arts. 3, 5, and Art. 274 unamendable sovereignty/territorial integrity.', 'धारा ३, ५ र धारा २७४ को असंशोधनीय अखण्डता सुरक्षा जोडिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2014',
    subject: 'Labor & Trade Union Rights',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 29 & 34) & Labor Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Freedom From Forced Labor (Art. 29) & Constitutional Right to Fair Labor (Art. 34)',
      question:
        'Analyze how Articles 29 and 34 of the Constitution alongside the Labor Act 2074 combat bonded labor remnants (*Kamaiya/Haliya*), human trafficking, and informal wage theft in Nepal.',
      introduction:
        'Ending historical feudal exploitation and ensuring dignified wages with contributory social security form key pillars of Article 34 labor justice.',
      sections: [
        [
          '1. Constitutional Ban on Exploitation (Art. 29)',
          'Art. 29 prohibits human trafficking, slavery, serfdom, and forced labor in any form (making violations punishable and entitling victims to compensation), reinforcing historic Kamaiya/Haliya emancipation.',
        ],
        [
          '2. Fair Labor & Collective Bargaining (Art. 34 & Labor Act 2074)',
          'Guarantees proper remuneration, contributory social security (SSF), and right to form trade unions/collective bargaining; Labor Act 2074 extends statutory minimum wages, written contracts, and workplace safety even to temporary/domestic workers.',
        ],
      ],
      conclusion:
        'Strengthening municipal labor inspections and mandatory formal bank wage trails turns Articles 29 and 34 into everyday worker protection.',
    },
    ne: {
      title: 'शोषणविरुद्धको हक (धारा २९) र उचित श्रम अभ्यासको हक (धारा ३४)',
      question:
        'संविधानका धारा २९ र ३४ तथा श्रम ऐन २०७४ ले कमैया/हलिया प्रथाका अवशेष, मानव बेचबिखन र अनौपचारिक क्षेत्रको ज्याला ठगी नियन्त्रण गर्न कसरी काम गर्दछन्, विश्लेषण गर्नुहोस् ।',
      introduction:
        'ऐतिहासिक सामन्ती श्रम शोषण अन्त्य गरी मर्यादित पारिश्रमिक र सामाजिक सुरक्षा सुनिश्चित गर्नु संविधानको श्रम न्यायको मूल आधार हो ।',
      sections: [
        [
          '१. शोषणविरुद्धको संवैधानिक निषेध (धारा २९)',
          'मानव बेचबिखन, दासता, कमैया/बाधा प्रथा र इच्छाविरुद्धको कामलाई दण्डनीय बनाई पीडितलाई क्षतिपूर्तिको हक सुनिश्चित गरिएको छ ।',
        ],
        [
          '२. उचित श्रम र सामूहिक सौदाबाजी (धारा ३४ र श्रम ऐन २०७४)',
          'न्यूनतम पारिश्रमिक, योगदानमूलक सामाजिक सुरक्षा (SSF) र ट्रेड युनियनको अधिकार सबै प्रकृतिका श्रमिकमा विस्तार गरिएको छ ।',
        ],
      ],
      conclusion:
        'स्थानीय तहमा श्रम निरीक्षण र बैङ्किङ ज्याला भुक्तानी अनिवार्य गर्दा श्रमिकको संवैधानिक हक व्यवहारमा सुरक्षित हुन्छ ।',
    },
    rubric: [
      ['Explained Art. 29 anti-trafficking/bonded-labor ban and Art. 34 wage/SSF/union rights.', 'धारा २९ शोषण निषेध र धारा ३४ ज्याला/सामाजिक सुरक्षा/युनियन हक उल्लेख गरिएको ।'],
      ['Connected Labor Act 2074 written contracts and inspection enforcement.', 'श्रम ऐन २०७४ को करार र निरीक्षण कार्यान्वयन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2015',
    subject: 'Property, Environment & Consumer Rights',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 25, 30 & 44) & Land Acquisition Act 2034',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Property (Art. 25), Eminent Domain Compensation & Clean Environment (Art. 30)',
      question:
        'Examine the legal conditions under which the state may acquire private land for public development under Article 25 without violating property rights, and explain how Article 30(2) "Polluter Pays" environmental compensation operates alongside Article 44 consumer remedies.',
      introduction:
        'Infrastructure progress requires fair land acquisition under eminent domain while protecting citizens against arbitrary confiscation, industrial pollution, and hazardous goods.',
      sections: [
        [
          '1. Eminent Domain & Fair Compensation Safeguards (Art. 25)',
          'Conditions for public acquisition: Private property may only be requisitioned/acquired for a genuine public purpose, strictly under due process of law (Land Acquisition Act 2034), and only upon transparent, market-aligned compensation determined equitably.',
          'Social reform ceiling: Article 25(3)-(4) preserves state power to enact scientific land reform ceilings and tax progressive landholdings.',
        ],
        [
          '2. Polluter Pays (Art. 30(2)) & Consumer Redress (Art. 44)',
          'Environmental compensation: Article 30(2) empowers citizens harmed by industrial/vehicular pollution to claim statutory compensation directly from polluters alongside balancing environment with development (Art. 30(3)).',
          'Consumer protection: Article 44 grants quality goods/services and compensation for substandard injury—enforced via Consumer Courts/Committees under Consumer Protection Act 2075.',
        ],
      ],
      conclusion:
        'Fair upfront land valuation, enforceable Polluter-Pays penalties, and swift consumer tribunals reconcile public infrastructure with citizen property and health.',
    },
    ne: {
      title: 'सम्पत्तिको हक (धारा २५), जग्गा प्राप्ति क्षतिपूर्ति र स्वच्छ वातावरण/उपभोक्ता हक (धारा ३०, ४४)',
      question:
        'धारा २५ बमोजिम सार्वजनिक विकासका लागि निजी जग्गा अधिग्रहण गर्दा राज्यले पालना गर्नुपर्ने कानुनी सर्तहरू विश्लेषण गर्दै धारा ३०(२) को "प्रदूषकले तिर्नुपर्ने" क्षतिपूर्ति र धारा ४४ को उपभोक्ता हकको कार्यान्वयन स्पष्ट पार्नुहोस् ।',
      introduction:
        'पूर्वाधार विकासका लागि न्यायपूर्ण जग्गा प्राप्ति र औद्योगिक प्रदूषण तथा गुणस्तरहीन वस्तुबाट नागरिकको रक्षा संवैधानिक सन्तुलनका मुख्य पाटा हुन् ।',
      sections: [
        [
          '१. जग्गा प्राप्ति र क्षतिपूर्तिको संवैधानिक सीमा (धारा २५)',
          'सार्वजनिक हित र कानुनी क्षतिपूर्ति: कानुनबमोजिम सार्वजनिक हितका लागि मात्र जग्गा प्राप्ति ऐन २०३४ अनुसार उचित र समयबद्ध मुआब्जा दिई जग्गा लिन पाइन्छ; भूमिसुधार हदबन्दी र कर लगाउने राज्यको अधिकार सुरक्षित छ ।',
        ],
        [
          '२. प्रदूषक दायित्व (धारा ३०) र उपभोक्ता उपचार (धारा ४४)',
          'धारा ३०(२) ले वातावरणीय प्रदूषणबाट पीडितलाई प्रदूषकबाट क्षतिपूर्ति भराउने हक दिन्छ भने धारा ४४ ले गुणस्तरीय वस्तु नपाएमा उपभोक्ता संरक्षण ऐन २०७५ बमोजिम क्षतिपूर्तिको ग्यारेन्टी गर्दछ ।',
        ],
      ],
      conclusion:
        'वैज्ञानिक मुआब्जा निर्धारण, प्रदूषकमाथि कडा जरिवाना र सक्रिय उपभोक्ता इजलासले विकास र नागरिक हक सँगसँगै जोगाउँछन् ।',
    },
    rubric: [
      ['Stated Art. 25 public-purpose, statutory due-process, and fair compensation rules + land reform ceilings.', 'धारा २५ को सार्वजनिक हित, कानुनी प्रक्रिया र उचित मुआब्जा स्पष्ट पारिएको ।'],
      ['Explained Art. 30(2) Polluter Pays and Art. 44 Consumer Court compensation.', 'धारा ३०(२) प्रदूषक दायित्व र धारा ४४ उपभोक्ता क्षतिपूर्ति व्याख्या गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2016',
    subject: 'Political Rights & Democratic Participation',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 84, 245 & 269)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Universal Adult Suffrage, Right to Reject (NOTA Debate) & Out-of-Country Voting',
      question:
        'Discuss Supreme Court directives regarding "None of the Above" (NOTA) and out-of-country voting for millions of Nepali migrant workers, analyzing administrative and legal steps needed for practical rollout.',
      introduction:
        'Meaningful democratic participation requires extending the ballot beyond domestic polling booths to Nepal’s diaspora and widening voter choice.',
      sections: [
        [
          '1. Constitutional & Judicial Rationale (NOTA & Diaspora Voting)',
          'Supreme Court precedents recognized that free expression (Art. 17) includes the negative right to reject unsuitable candidates (NOTA) and that Nepali citizens abroad (holding valid voter status) retain constitutional voting rights without discrimination.',
        ],
        [
          '2. Operational & Legal Implementation Roadmap',
          'Amend electoral statutes to add a "No Vote" recount/re-poll threshold, build biometric embassy pre-registration linked to NID, pilot secure postal/embassy PR-ballot voting in high-concentration Gulf/Malaysia/OECD hubs, and train consular election staff.',
        ],
      ],
      conclusion:
        'Phased embassy PR voting and statutory NOTA provisions deepen democratic legitimacy without compromising ballot secrecy.',
    },
    ne: {
      title: 'प्रवासी नेपालीको मताधिकार र "नो भोट" (NOTA) सम्बन्धी संवैधानिक बहस',
      question:
        'सर्वोच्च अदालतले विदेशमा रहेका नेपाली नागरिकको मताधिकार र "राइट टु रिजेक्ट" (NOTA) बारे दिएका निर्देशनात्मक आदेशहरूको विवेचना गर्दै व्यावहारिक कार्यान्वयनका कानुनी र प्राविधिक उपायहरू सुझाउनुहोस् ।',
      introduction:
        'लाखौँ युवा श्रमिक र विद्यार्थी विदेशमा रहँदा तिनको मताधिकार सुनिश्चित गर्नु र मतदातालाई उम्मेदवार अस्वीकारको विकल्प दिनु लोकतन्त्र सुदृढीकरणको आवश्यक कदम हो ।',
      sections: [
        [
          '१. संवैधानिक तथा न्यायिक आधार',
          'अभिव्यक्ति स्वतन्त्रता (धारा १७) र मताधिकारको समानताअन्तर्गत सर्वोच्च अदालतले मन नपरेका उम्मेदवार अस्वीकार गर्ने विकल्प (NOTA) र प्रवासी नागरिकलाई मतदान व्यवस्था गर्न आदेश दिएको छ ।',
        ],
        [
          '२. व्यावहारिक कार्यान्वयन मार्गचित्र',
          'निर्वाचन कानुन संशोधन गरी समानुपातिक मतबाट दूतावास/राष्ट्रिय परिचयपत्रमा आधारित पूर्व–दर्ता पाइलट गर्ने तथा निश्चित प्रतिशत NOTA मत आए पुनःनिर्वाचनको कानुनी थ्रेसहोल्ड तोक्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'चरणबद्ध दूतावास मतदान र कानुनी NOTA व्यवस्थाले गोपनीयता जोगाउँदै नेपाली लोकतन्त्रको प्रतिनिधित्व फराकिलो बनाउँछ ।',
    },
    rubric: [
      ['Linked Art. 17 expression/voting equality and Supreme Court NOTA + diaspora directives.', 'सर्वोच्च अदालतका NOTA र प्रवासी मताधिकार आदेश स्पष्ट पारिएको ।'],
      ['Proposed statutory amendments, NID/embassy PR pilot, and security/re-poll thresholds.', 'कानुनी संशोधन, दूतावास पाइलट र सुरक्षा उपाय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2017',
    subject: 'Governance Theory & Statecraft',
    marks: 10,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Evolution From "Government" to "Governance": Good, Corporate & Global Governance',
      question:
        'Explain the conceptual shift from traditional state-centric "Government" to multi-actor "Governance," and compare Good Governance, Corporate Governance, and Global Governance with Nepalese examples.',
      introduction:
        'Modern public problems—pandemics, fintech fraud, climate disasters—exceed the capacity of hierarchical ministries alone, requiring collaborative steering across state, market, and civil society.',
      sections: [
        [
          '1. From Unilateral "Government" to Collaborative "Governance"',
          'Government denotes formal state institutions exercising top-down monopoly authority ("rowing"), whereas Governance encompasses participatory, networked decision-making ("steering") combining public agencies, private sector, NGOs, and communities.',
        ],
        [
          '2. Good, Corporate & Global Governance in Nepal',
          'Good Governance: Rule of law, transparency, responsiveness, and accountability under Good Governance Act 2064 (e.g., citizen charters, RTI).',
          'Corporate & Global Governance: Board ethics, NFRS/NRB/SEBON disclosures protecting bank/hydropower shareholders (Corporate); WTO, Paris Agreement, UN peacekeeping, and FATF AML standards shaping domestic rules (Global).',
        ],
      ],
      conclusion:
        'Aligning democratic Good Governance with ethical Corporate boards and proactive Global standards anchors sustainable national development.',
    },
    ne: {
      title: '"सरकार" (Government) बाट "शासन" (Governance) तर्फको रूपान्तरण र यसका आयाम',
      question:
        'परम्परागत राज्य–केन्द्रित "सरकार" बाट बहु–अभिनेता "शासन" तर्फको वैचारिक रूपान्तरण व्याख्या गर्दै नेपालको सन्दर्भमा सुशासन, कर्पोरेट सुशासन र विश्वव्यापी शासन (Global Governance) बीच तुलना गर्नुहोस् ।',
      introduction:
        'जलवायु विपद्, वित्तीय प्रविधि र सेवा प्रवाहजस्ता जटिल समस्या सरकार एक्लैले समाधान गर्न नसक्ने हुँदा निजी क्षेत्र र नागरिक समाजसहितको सहकार्यात्मक शासन प्रणाली विकसित भएको हो ।',
      sections: [
        [
          '१. "सरकार" बाट "शासन" तर्फको बदलाव',
          'सरकारले एकपक्षीय आदेश र नियन्त्रण (Rowing) जनाउँछ भने शासनले राज्य, बजार र नागरिक समाजको सहकार्यमा नीतिगत मार्गदर्शन (Steering) र सह–उत्पादन जनाउँछ ।',
        ],
        [
          '२. सुशासन, कर्पोरेट र विश्वव्यापी शासन',
          'सुशासन: सुशासन ऐन २०६४ अनुसार विधिको शासन, पारदर्शिता र नागरिक बडापत्र; कर्पोरेट सुशासन: राष्ट्र बैङ्क र धितोपत्र बोर्डअन्तर्गत बैङ्क/हाइड्रो कम्पनीको पारदर्शी लेखापरीक्षण; विश्वव्यापी शासन: WTO, पेरिस सम्झौता, शान्ति सेना र FATF मापदण्ड ।',
        ],
      ],
      conclusion:
        'जनमुखी सुशासन, नैतिक कर्पोरेट क्षेत्र र विश्व मापदण्डको समन्वयले समग्र राष्ट्रको शासकीय क्षमता उकास्दछ ।',
    },
    rubric: [
      ['Contrasted unilateral state "rowing" (Government) vs networked multi-actor "steering" (Governance).', 'सरकार र बहु–अभिनेता शासनबीच स्पष्ट भेद देखाइएको ।'],
      ['Compared Good, Corporate, and Global Governance using concrete Nepalese institutions.', 'नेपाली उदाहरणसहित सुशासन, कर्पोरेट र विश्वव्यापी शासन तुलना गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2018',
    subject: 'Governance & Transparency',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & RTI Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Transparency vs Secrecy Culture: Reforming Official Classification in Nepal',
      question:
        'Despite the Right to Information Act 2064, bureaucratic "culture of secrecy" and sweeping "Confidential" stamps still obstruct routine public data. Analyze why secrecy persists and how open-by-default rules cure it.',
      introduction:
        'True administrative transparency means citizens access budgets, procurement evaluations, and environmental permits proactively—not only after exhausting RTI appeals.',
      sections: [
        [
          '1. Roots of Bureaucratic Secrecy Culture',
          'Risk-averse habits inherited from pre-1990 administration, fear of selective media leaks, loose interpretation of Sec. 3(3) RTI exceptions (national security/crime investigation/privacy), and missing digital indexing sustain file hoarding.',
        ],
        [
          '2. Institutionalizing "Open-by-Default" Proactive Disclosure',
          'Enforce RTI Act Sec. 5(3) 20-point quarterly proactive portal publication automatically via e-Office/SuTRA, impose statutory penalties via NIC for arbitrary denials, and require written justification on any "Confidential" stamp with automatic declassification clocks.',
        ],
      ],
      conclusion:
        'Automated quarterly machine-readable disclosure shifts the burden from citizen pursuit to institutional openness.',
    },
    ne: {
      title: 'पारदर्शिता बनाम गोपनीयता संस्कृति: सार्वजनिक सूचना वर्गीकरण सुधार',
      question:
        'सूचनाको हकसम्बन्धी ऐन २०६४ भए तापनि कर्मचारीतन्त्रमा जरा गाडेको "गोपनीयता संस्कृति" र अनावश्यक "गोप्य" छाप लगाउने प्रवृत्ति कायमै छ । यसको कारण विश्लेषण गर्दै स्वतः खुला (Open-by-Default) प्रणाली लागू गर्ने उपाय सुझाउनुहोस् ।',
      introduction:
        'बजेट खर्च, बोलपत्र मूल्याङ्कन र वातावरणीय प्रतिवेदन नागरिकले माग्नुअगावै स्वतः सार्वजनिक हुनु नै वास्तविक प्रशासनिक पारदर्शिता हो ।',
      sections: [
        [
          '१. गोपनीयता संस्कृति कायम रहनुका कारण',
          'नियन्त्रणमुखी पुरानो मानसिकता, मिडिया छानबिनको भय, ऐनको दफा ३(३) का अपवादको फराकिलो दुरुपयोग र डिजिटल अभिलेखको कमी ।',
        ],
        [
          '२. स्वतः खुला (Open-by-Default) सुधारका उपाय',
          'ऐनको दफा ५(३) बमोजिम त्रैमासिक २०-बुँदे विवरण ई–अफिस/सूत्रबाट स्वतः प्रकाशित गर्ने, अकारण सूचना रोक्नेमाथि राष्ट्रिय सूचना आयोगबाट जरिवाना र "गोप्य" वर्गीकरणमा म्याद तोक्ने व्यवस्था गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित डिजिटल प्रकाशन र अनावश्यक गोपनीयतामाथिको उत्तरदायित्वले प्रशासनलाई पारदर्शी र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed bureaucratic risk-aversion and over-broad misuse of RTI Sec. 3(3) exemptions.', 'पुरानो मानसिकता र दफा ३(३) को व्यापक दुरुपयोग पहिचान गरिएको ।'],
      ['Recommended automated Sec. 5(3) proactive disclosure, NIC fines, and timed declassification.', 'दफा ५(३) स्वचालित प्रकाशन, सूचना आयोग जरिवाना र वर्गीकरण म्याद सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2019',
    subject: 'Legislature & Law-Making',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Part 9, Arts. 109–114)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Legislative Process in Nepal’s Federal Parliament: Money Bills vs Ordinary Bills',
      question:
        'Trace the complete legislative stages of passing an Ordinary Bill versus a Money Bill through the Federal Parliament (Arts. 110–114), highlighting the distinct constitutional role of the National Assembly and Speaker certification.',
      introduction:
        'Bicameral law-making balances democratic immediacy in the directly elected House of Representatives with federal and reflective revision in the National Assembly.',
      sections: [
        [
          '1. Legislative Stages of Ordinary Bills',
          'Introduction & First Reading: Introduced in either House (except security/finance bills originating in HoR); published for public/member notice before general principle debate.',
          'Committee Clause-by-Clause Scrutiny & Passage: Referred to thematic House Committee for amendment review (or joint sitting if deadlock occurs under Art. 111(5)), passed by majority of both Houses, and authenticated by the President within 15 days (one-time return power for non-Money bills under Art. 113(3)).',
        ],
        [
          '2. Special Constitutional Rules for Money Bills (Arts. 110–112)',
          'Origin & Speaker finality: Money Bills (taxes, consolidated fund, public debt) originate strictly in HoR; Speaker’s certification is final (Art. 110(3)).',
          '15-day National Assembly ceiling: National Assembly can only debate and offer non-binding suggestions within 15 days—if returned unchanged or ignored after 15 days, HoR presents it directly to the President, who cannot return a Money Bill.',
        ],
      ],
      conclusion:
        'Respecting committee scrutiny, public consultation, and bicameral checks prevents hasty, litigation-prone statutes.',
    },
    ne: {
      title: 'सङ्घीय संसद्‌मा कानुन निर्माण प्रक्रिया: साधारण विधेयक र अर्थ विधेयकबीच भिन्नता',
      question:
        'नेपालको सङ्घीय संसद्‌मा साधारण विधेयक र अर्थ विधेयक पारित हुने सम्पूर्ण चरणहरू (धारा ११०–११४) उल्लेख गर्दै राष्ट्रिय सभाको भूमिका र सभामुखको प्रमाणीकरण अधिकार स्पष्ट पार्नुहोस् ।',
      introduction:
        'द्विसदनात्मक व्यवस्थापिकाले प्रतिनिधि सभाको जनप्रतिनिधित्व र राष्ट्रिय सभाको प्रदेश–समावेशी परिपक्वतालाई कानुन निर्माणमा सन्तुलित गर्दछ ।',
      sections: [
        [
          '१. साधारण विधेयक पारित हुने चरण',
          'प्रस्तुति र सामान्य छलफल: अर्थ/सुरक्षाबाहेक दुवै सदनमा पेस हुने; सैद्धान्तिक छलफलपछि दफावार छलफल र संशोधनका लागि संसदीय विषयगत समितिमा पठाइन्छ ।',
          'दुवै सदनबाट पारित र प्रमाणीकरण: दुवै सदनले पारित गरेपछि (विवाद भए धारा १११(५) बमोजिम संयुक्त बैठक) राष्ट्रपतिबाट १५ दिनभित्र प्रमाणीकरण हुन्छ—साधारण विधेयक एक पटक फिर्ता पठाउन सकिन्छ ।',
        ],
        [
          '२. अर्थ विधेयकका विशेष संवैधानिक नियम (धारा ११०–११२)',
          'प्रतिनिधि सभामा मात्र सुरु: कर/सञ्चित कोषसम्बन्धी अर्थ विधेयक हो–होइन भनी सभामुखको निर्णय अन्तिम हुन्छ ।',
          'राष्ट्रिय सभाको १५ दिने सीमा: राष्ट्रिय सभाले १५ दिनभित्र सुझावसहित फिर्ता पठाउन सक्छ तर प्रतिनिधि सभाले अस्वीकार वा पास गरी सिधै राष्ट्रपतिसमक्ष पठाउन सक्छ (राष्ट्रपतिले फिर्ता गर्न नमिल्ने) ।',
        ],
      ],
      conclusion:
        'विषयगत समितिमा गहन दफावार छलफल र नागरिक परामर्शले त्रुटिरहित र जनमुखी ऐन निर्माण गर्दछ ।',
    },
    rubric: [
      ['Sequenced introduction, general debate, committee clause review, both-House passage, and presidential assent.', 'विधेयक प्रस्तुति, समिति दफावार छलफल, दुवै सदन र प्रमाणीकरण क्रम सही राखिएको ।'],
      ['Highlighted Speaker Money-Bill finality, 15-day NA limit, and presidential non-return rule.', 'सभामुख प्रमाणीकरण, राष्ट्रिय सभा १५ दिने सीमा र राष्ट्रपति फिर्ता नहुने नियम स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2020',
    subject: 'Executive & Ordinance Abuse',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 114)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Ordinance-Making Power (Art. 114): Constitutional Urgency vs Democratic Bypass',
      question:
        'Examine the safeguards attached to Ordinance-making power under Article 114 of the Constitution and explain why repeated proroguing of Parliament to rule by ordinances undermines constitutionalism.',
      introduction:
        'Article 114 equips the executive to respond to genuine urgent crises when Parliament is not in session, never as a substitute for legislative debate.',
      sections: [
        [
          '1. Constitutional Limits on Ordinances (Art. 114)',
          'President promulgates on Cabinet recommendation only when neither House is in session and immediate action is necessary; automatically lapses unless tabled on day-one of the next session and replaced/approved by both Houses within 60 days.',
        ],
        [
          '2. Judicial Condemnation of Ordinance Abuse',
          'Deliberately proroguing Parliament to issue politically contentious ordinances (party-split, constitutional council quorum, or amnesty bills) bypasses parliamentary committees and invites Supreme Court invalidation as colorable legislation.',
        ],
      ],
      conclusion:
        'Confining Article 114 strictly to unforeseen emergencies respects legislative supremacy and democratic consensus.',
    },
    ne: {
      title: 'अध्यादेश जारी गर्ने अधिकार (धारा ११४): आकस्मिक आवश्यकता र लोकतान्त्रिक दुरुपयोग',
      question:
        'संविधानको धारा ११४ अन्तर्गत अध्यादेश जारी गर्ने संवैधानिक सर्त र सीमाहरू उल्लेख गर्दै संसद् छलेर पटक–पटक अध्यादेशबाट शासन गर्ने प्रवृत्तिले संविधानवादलाई कसरी कमजोर पार्दछ, विश्लेषण गर्नुहोस् ।',
      introduction:
        'संसद् अधिवेशन नचलेको बेला तत्काल उत्पन्न आकस्मिक आवश्यकता सम्बोधन गर्न मात्र धारा ११४ ले अध्यादेशको व्यवस्था गरेको हो ।',
      sections: [
        [
          '१. धारा ११४ का संवैधानिक सीमा',
          'दुवै सदन नचलेको बखत तत्काल आवश्यक परेमा मन्त्रिपरिषद् सिफारिसमा राष्ट्रपतिले जारी गर्ने; आगामी अधिवेशनको पहिलो दिनमै पेस भई ६० दिनभित्र दुवै सदनबाट स्वीकृत नभए स्वतः निष्क्रिय हुने ।',
        ],
        [
          '२. अध्यादेश दुरुपयोगको लोकतान्त्रिक जोखिम',
          'संसद् अधिवेशन अन्त्य गरेर राजनीतिक स्वार्थका अध्यादेश (दल विभाजन, संवैधानिक परिषद् आदि) ल्याउनु विधायिकी अधिकारमाथिको अतिक्रमण हो, जसलाई सर्वोच्च अदालतले बदरसमेत गरेको छ ।',
        ],
      ],
      conclusion:
        'अध्यादेशलाई वास्तविक आकस्मिक संकटमा मात्र सीमित गर्नाले संसदीय सर्वोच्चता र कानुनी स्थायित्व जोगिन्छ ।',
    },
    rubric: [
      ['Stated Art. 114 non-session requirement, day-one tabling, and 60-day lapse rule.', 'सदन नचलेको अवस्था, पहिलो दिन पेस र ६० दिने निष्क्रियता नियम उल्लेख गरिएको ।'],
      ['Critiqued deliberate prorogation/re-promulgation as bypass of committee scrutiny.', 'अधिवेशन छलेर ल्याइने अध्यादेशको संवैधानिक आलोचना गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2021',
    subject: 'Treaty Ratification & Foreign Law',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Art. 279) & Treaty Act 2047',
    sourcePath: CONST_PDF,
    en: {
      title: 'Parliamentary Ratification of Treaties (Art. 279) & Domestic Implementation (Treaty Act 2047)',
      question:
        'Differentiate treaties requiring a two-thirds joint parliamentary majority versus simple House of Representatives majority under Article 279, and explain Section 9 of the Nepal Treaty Act 2047 regarding conflict with domestic law.',
      introduction:
        'Constitutional treaty ratification checks prevent executive commitments from surrendering Nepal’s sovereign strategic or natural-resource interests.',
      sections: [
        [
          '1. Two-Tier Parliamentary Ratification (Art. 279)',
          'Two-thirds joint majority: Mandatory for treaties on peace & friendship, defense & strategic alliance, national boundaries, and national natural resources & sharing (subject to ordinary majority if non-pervasive/non-long-term).',
          'Simple HoR majority vs Executive agreements: Trade/other treaties outside Art. 279(2) categories require simple majority or executive signing as per Treaty Act 2047.',
        ],
        [
          '2. Section 9 Supremacy of Ratified Treaties',
          'Under Section 9 of Treaty Act 2047, once ratified by Parliament, if any domestic statute conflicts with the treaty (including human rights conventions), domestic law becomes void to the extent of inconsistency and treaty provisions prevail.',
        ],
      ],
      conclusion:
        'Transparent parliamentary scrutiny under Article 279 paired with Treaty Act Section 9 upholds Nepal’s international credibility and sovereign checks.',
    },
    ne: {
      title: 'सन्धि अनुमोदन (धारा २७९) र नेपाल सन्धि ऐन २०४७ को आन्तरिक प्रभाव',
      question:
        'संविधानको धारा २७९ बमोजिम दुई–तिहाइ बहुमत र साधारण बहुमत चाहिने सन्धिहरूबीच भेद देखाउँदै सन्धि ऐन २०४७ को दफा ९ ले आन्तरिक कानुनसँग बाझिएमा पार्ने प्रभाव स्पष्ट पार्नुहोस् ।',
      introduction:
        'राष्ट्रको सीमा, सुरक्षा र प्राकृतिक स्रोतमा दीर्घकालीन असर पार्ने अन्तर्राष्ट्रिय सन्धिमा जनप्रतिनिधिको स्वीकृति अनिवार्य गर्न धारा २७९ राखिएको हो ।',
      sections: [
        [
          '१. धारा २७९ का दुई अनुमोदन तह',
          'दुई–तिहाइ संयुक्त बहुमत: शान्ति र मैत्री, सुरक्षा तथा सामरिक सम्बन्ध, सीमाना र प्राकृतिक स्रोतको उपयोग र बाँडफाँटसम्बन्धी सन्धि (व्यापक/दीर्घकालीन असर नभए साधारण बहुमत) ।',
        ],
        [
          '२. सन्धि ऐन २०४७ को दफा ९ (सन्धिको प्रबलता)',
          'संसद्‌बाट अनुमोदित सन्धि र आन्तरिक ऐन बाझिएमा बाझिएको हदसम्म आन्तरिक कानुन अमान्य भई सन्धिकै व्यवस्था लागू हुन्छ (मानवअधिकार महासन्धिमा सर्वोच्च अदालतले निरन्तर प्रयोग गरेको) ।',
        ],
      ],
      conclusion:
        'धारा २७९ को संसदीय परीक्षण र दफा ९ को पालनाले राष्ट्रिय हित र अन्तर्राष्ट्रिय दायित्वबीच सन्तुलन राख्दछ ।',
    },
    rubric: [
      ['Listed all four 2/3 categories (peace, security, boundary, natural resources) and ordinary-impact proviso.', 'दुई–तिहाइ चाहिने चारै विषय र साधारण असरको अपवाद सही राखिएको ।'],
      ['Accurately applied Treaty Act 2047 Sec. 9 prevalence over conflicting domestic statutes.', 'सन्धि ऐन २०४७ दफा ९ बमोजिम आन्तरिक कानुनमाथि सन्धिको प्रबलता स्पष्ट पारिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2022',
    subject: 'Federal Executive & Accountability',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 75, 76 & 78)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Collective Responsibility of the Council of Ministers & Cabinet Size Cap (25 Ministers)',
      question:
        'Explain the Westminster principle of Collective and Individual Ministerial Responsibility under Article 76(10) and analyze the governance benefits of Nepal’s constitutional 25-member Cabinet ceiling (Art. 76(9)).',
      introduction:
        'Ending the jumbo-cabinet coalition bargaining of the 2064–2072 transition, the 2072 Constitution capped federal ministers tightly while binding them to Parliament.',
      sections: [
        [
          '1. Collective & Individual Responsibility (Art. 76(10))',
          'Collective solidarity: The Prime Minister and Cabinet "swim or sink together"—every minister must publicly defend Cabinet policy or resign; a successful no-confidence vote removes the entire government.',
          'Individual answerability: Each minister answers directly to Parliament for ministry failures, audit Beruju, and departmental lapses.',
        ],
        [
          '2. Constitutional 25-Minister Ceiling (Art. 76(9))',
          'Restricting the federal Council of Ministers to max 25 (including PM, Ministers of State, and Assistant Ministers) plus barring defeated HoR candidates from appointment (Art. 78(4)) curbs ministry-splitting patronage and recurrent overhead.',
        ],
      ],
      conclusion:
        'Enforcing the 25-minister cap alongside candid parliamentary answerability keeps coalition executives lean and accountable.',
    },
    ne: {
      title: 'मन्त्रिपरिषद्को सामूहिक उत्तरदायित्व र २५ सदस्यीय संवैधानिक सीमा (धारा ७६)',
      question:
        'धारा ७६(१०) अन्तर्गत मन्त्रीहरूको सामूहिक र व्यक्तिगत उत्तरदायित्व स्पष्ट पार्दै धारा ७६(९) मा राखिएको अधिकतम २५ सदस्यीय मन्त्रिपरिषद् सीमाको सुशासन महत्त्व विश्लेषण गर्नुहोस् ।',
      introduction:
        'सङ्क्रमणकालको जम्बो मन्त्रिपरिषद् विकृति अन्त्य गर्दै कार्यपालिकालाई छरितो र संसद्‌प्रति जवाफदेही बनाउन संविधानले स्पष्ट सीमा तोकेको हो ।',
      sections: [
        [
          '१. सामूहिक तथा व्यक्तिगत उत्तरदायित्व (धारा ७६(१०))',
          'मन्त्रिपरिषद् सामूहिक रूपमा सङ्घीय संसद्‌प्रति र मन्त्री व्यक्तिगत रूपमा आफ्नो मन्त्रालयको कामप्रति प्रधानमन्त्री र संसद्‌प्रति उत्तरदायी हुन्छन् ।',
        ],
        [
          '२. अधिकतम २५ मन्त्रीको संवैधानिक सीमा (धारा ७६(९))',
          'प्रधानमन्त्रीसहित बढीमा २५ जना मात्र रहने र पराजित उम्मेदवार मन्त्री बन्न नपाउने (धारा ७८(४)) व्यवस्थाले मन्त्रालय टुक्र्याउने भागबन्डा र प्रशासनिक खर्च रोक्दछ ।',
        ],
      ],
      conclusion:
        'छरितो २५ सदस्यीय मन्त्रिपरिषद् र कठोर संसदीय उत्तरदायित्वले स्थायी सुशासन प्रवर्द्धन गर्दछ ।',
    },
    rubric: [
      ['Distinguished collective Cabinet solidarity from individual ministerial portfolio accountability.', 'सामूहिक र व्यक्तिगत उत्तरदायित्वबीच भेद स्पष्ट पारिएको ।'],
      ['Highlighted Art. 76(9) 25-cap and Art. 78(4) restriction against ministry-splitting patronage.', '२५ सदस्य सीमा र धारा ७८(४) ले भागबन्डा र खर्च घटाउने उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2023',
    subject: 'Inter-Governmental Coordination',
    marks: 10,
    sourceTitle: 'Constitution Arts. 232–235 & Federal-Provincial-Local Coordination Act 2077',
    sourcePath: FED_PDF,
    en: {
      title: 'Cooperative Federalism Mechanisms: Inter-Provincial Council & Coordination Act 2077',
      question:
        'Article 232 defines Nepal’s federal relations on "cooperation, coexistence, and coordination." Evaluate existing institutional mechanisms—the Inter-Provincial Council (Art. 234), National Coordination Council (Act 2077), and Fiscal Council—and diagnose why disputes still linger.',
      introduction:
        'Because Schedules 5–9 leave vast concurrent powers across transport, forestry, policing, and revenue, cooperative federalism collapses into turf wars unless coordination councils function actively.',
      sections: [
        [
          '1. Constitutional & Statutory Coordination Architecture',
          'Inter-Provincial Council (Art. 234): Chaired by the PM (with Home, Finance Ministers, and all 7 Chief Ministers) to settle political disputes between Federation and Provinces.',
          'Coordination Act 2077 Councils: National Coordination Council (incorporating local association chiefs too), Subject Thematic Committees, and Inter-Governmental Fiscal Council harmonize concurrent laws, civil service standards, and revenue grants.',
        ],
        [
          '2. Lingering Friction & Institutional Remedies',
          'Rare sittings & centralized mindset: Irregular IPC meetings, delayed federal umbrella acts (Police, Federal Civil Service, Education), and unilateral federal project intrusion frustrate provinces.',
          'Remedies: Mandate bi-annual statutory calendars for IPC/NCC, pass pending concurrent framework bills immediately, and activate joint provincial-municipal coordination cells.',
        ],
      ],
      conclusion:
        'Regular scheduled sittings of Coordination Councils paired with clear umbrella legislation turn constitutional coexistence into smooth public delivery.',
    },
    ne: {
      title: 'सहकारितामूलक सङ्घीयता: अन्तर–प्रदेश परिषद् र समन्वय ऐन २०७७ का संयन्त्र',
      question:
        'संविधानको धारा २३२ ले अङ्गीकार गरेको "सहकारिता, सहअस्तित्व र समन्वय" को सिद्धान्त कार्यान्वयन गर्न अन्तर–प्रदेश परिषद् (धारा २३४), राष्ट्रिय समन्वय परिषद् (ऐन २०७७) र अन्तर–सरकारी वित्त परिषद्को भूमिका तथा अवरोधहरू मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'अनुसूची ५–९ मा साझा अधिकार धेरै रहेकाले तीन तहबीचको समन्वयकारी परिषद्हरू सक्रिय नहुँदा कानुनी र प्रशासनिक टकराव उत्पन्न हुन्छ ।',
      sections: [
        [
          '१. संवैधानिक तथा कानुनी समन्वय संयन्त्र',
          'अन्तर–प्रदेश परिषद् (धारा २३४): प्रधानमन्त्रीको अध्यक्षतामा गृहमन्त्री, अर्थमन्त्री र सातै मुख्यमन्त्री रहने उच्च राजनीतिक विवाद समाधान मञ्च ।',
          'समन्वय ऐन २०७७ र वित्त परिषद्: स्थानीय तहका प्रमुखसमेत रहने राष्ट्रिय समन्वय परिषद्, विषयगत समिति र अन्तर–सरकारी वित्त परिषद्ले साझा कानुन र वित्तीय समन्वय गर्दछन् ।',
        ],
        [
          '२. विद्यमान कमजोरी र सुधारका उपाय',
          'बैठक अनियमितता, सङ्घीय निजामती/प्रहरी/शिक्षा छाता ऐनमा ढिलाइ र केन्द्रीकृत मानसिकता मुख्य अवरोध हुन्; तोकिएको समयतालिकामा नियमित बैठक र छाता ऐन तत्काल पारित गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियमित समन्वय बैठक र समयबद्ध छाता कानुनले तीन तहबीचको सहअस्तित्वलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Mapped Art. 234 IPC, Act 2077 National Coordination Council/Thematic Committees, and Fiscal Council.', 'धारा २३४, समन्वय ऐन २०७७ र वित्त परिषद्को संरचना समेटिएको ।'],
      ['Diagnosed irregular meetings/delayed umbrella laws and proposed statutory meeting calendars.', 'अनियमित बैठक/छाता ऐन ढिलाइ पहिचान गरी समयतालिका र ऐन पारित सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2024',
    subject: 'Constitutional Bodies',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 (Part 25, Arts. 248–249) & Paris Principles',
    sourcePath: CONST_PDF,
    en: {
      title: 'National Human Rights Commission (NHRC): Mandate, Impact & Paris Principles Status',
      question:
        'Assess the constitutional mandate and independence of Nepal’s National Human Rights Commission (Arts. 248–249), explaining why compliance with UN Paris Principles and government action on NHRC recommendations remain critical.',
      introduction:
        'Elevated from statutory body to full constitutional commission in 2063/2072, the NHRC serves as Nepal’s principal domestic human-rights watchdog.',
      sections: [
        [
          '1. Constitutional Powers & Jurisdiction (Art. 249)',
          'Investigative & judicial-like authority: Empowered to inquire *suo motu* or on petitions into human-rights violations, summon witnesses/documents like a court, inspect prisons/detention cells unannounced, recommend prosecution/compensation, and publish names of non-compliant officials ("naming and shaming").',
        ],
        [
          '2. Paris Principles Challenges & Strengthening Implementation',
          'Pending accreditation threats: Controversial ordinance appointments bypassing transparent parliamentary hearings and low (<15–20%) government implementation of NHRC compensation/prosecution recommendations jeopardize GANHRI "A-Status" accreditation under the UN Paris Principles.',
          'Reforms: Guarantee pluralistic merit-based appointments under Constitutional Council transparency, legally require Cabinet/Attorney General reasoned action reports within fixed deadlines, and protect full budgetary autonomy.',
        ],
      ],
      conclusion:
        'Transparent Paris-Principles appointments and binding government follow-up preserve Nepal’s international human-rights credibility and domestic accountability.',
    },
    ne: {
      title: 'राष्ट्रिय मानवअधिकार आयोग (धारा २४८–२४९): अधिकार, कार्यान्वयन र पेरिस सिद्धान्त',
      question:
        'राष्ट्रिय मानवअधिकार आयोगको संवैधानिक कार्यक्षेत्र (धारा २४९) को मूल्याङ्कन गर्दै संयुक्त राष्ट्रसंघको पेरिस सिद्धान्त ("A" श्रेणी मान्यता) जोगाउन र आयोगका सिफारिस कार्यान्वयन बढाउन के–कस्ता सुधार आवश्यक छन्, विश्लेषण गर्नुहोस् ।',
      introduction:
        'संवैधानिक अङ्गका रूपमा स्थापित राष्ट्रिय मानवअधिकार आयोग नागरिक स्वतन्त्रता, हिरासत अनुगमन र दण्डहीनताविरुद्धको प्रमुख राष्ट्रिय पहरेदार हो ।',
      sections: [
        [
          '१. धारा २४९ बमोजिम आयोगका अधिकार',
          'स्वविवेक वा उजुरीमा छानबिन, अदालतसरह साक्षी/प्रमाण बुझ्ने, कारागार/हिरासत आकस्मिक निरीक्षण, क्षतिपूर्ति तथा मुद्दा सिफारिस र अटेर गर्ने अधिकारीको नाम सार्वजनिक (Blacklisting) गर्ने अधिकार छ ।',
        ],
        [
          '२. पेरिस सिद्धान्त चुनौती र कार्यान्वयन सुधार',
          'अध्यादेशबाट भएका नियुक्ति विवाद र सिफारिस कार्यान्वयनको न्यून दर (<२०%) ले GANHRI को "A" श्रेणी मान्यतामा जोखिम पारेको छ; पारदर्शी संसदीय सुनुवाइ, समयबद्ध सरकारी कारबाही प्रतिवेदन र वित्तीय स्वायत्तता अनिवार्य गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'पेरिस सिद्धान्तअनुरूप निष्पक्ष नियुक्ति र सिफारिसको अनिवार्य कार्यान्वयनले मानवअधिकार रक्षा र राष्ट्रको अन्तर्राष्ट्रिय प्रतिष्ठा जोगाउँछ ।',
    },
    rubric: [
      ['Detailed Art. 249 inquiry, prison inspection, compensation/prosecution recommendation, and naming power.', 'धारा २४९ का छानबिन, हिरासत निरीक्षण, क्षतिपूर्ति सिफारिस र नाम सार्वजनिक अधिकार समेटिएको ।'],
      ['Connected GANHRI Paris Principles A-status risks to transparent appointments and execution rates.', 'पेरिस सिद्धान्तको "A" श्रेणी र सिफारिस कार्यान्वयन सुधार जोडिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2025',
    subject: 'Constitutional Appointments & Checks',
    marks: 5,
    sourceTitle: 'Constitution of Nepal 2072 (Arts. 284 & 292)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Council (Art. 284) & Parliamentary Hearing (Art. 292): Curbing Partisan Deadlock',
      question:
        'How are heads and members of constitutional bodies appointed under Articles 284 and 292, and how did ordinance dilutions of Constitutional Council quorum rules expose flaws requiring consensus-preserving reform?',
      introduction:
        'Impartiality in the CIAA, Election Commission, OAG, PSC, and Judiciary begins with consensus vetting rather than unilateral ruling-party picks.',
      sections: [
        [
          '1. Multi-Branch Composition & Hearing Check',
          'Constitutional Council (Art. 284): Chaired by PM with Chief Justice, Speaker, National Assembly Chair, Leader of Opposition, and Deputy Speaker—requiring multi-branch consensus before Art. 292 Joint Parliamentary Hearing Committee (15 members) vets competence and integrity (two-thirds vote needed to reject).',
        ],
        [
          '2. Lessons From Quorum Manipulation & Needed Reforms',
          'Repeated ordinance tweaks dropping quorum/consensus enabled majoritarian captures without opposition presence; preserving mandatory consensus quorum, publishing transparent merit scorecards, and removing Art. 292’s unworkable automatic 45-day deemed approval protect commission integrity.',
        ],
      ],
      conclusion:
        'Genuine multi-branch consensus and transparent merit vetting shield constitutional watchdogs from executive capture.',
    },
    ne: {
      title: 'संवैधानिक परिषद् (धारा २८४) र संसदीय सुनुवाइ (धारा २९२): दलीय भागबन्डा र सुधार',
      question:
        'संवैधानिक निकायका पदाधिकारी नियुक्तिमा धारा २८४ र २९२ को भूमिका व्याख्या गर्दै गणपूरक सङ्ख्या घटाउने अध्यादेश प्रकरणले देखाएका कमजोरी सुधार्ने उपायहरू प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अख्तियार, निर्वाचन, महालेखा, लोक सेवा र न्यायपालिकाको निष्पक्षता तिनका पदाधिकारी छनोट गर्ने संवैधानिक परिषद् र संसदीय सुनुवाइको विश्वसनीयतामा निर्भर हुन्छ ।',
      sections: [
        [
          '१. त्रि–अङ्गीय परिषद् र संसदीय सुनुवाइ',
          'प्रधानमन्त्रीको अध्यक्षतामा प्रधानन्यायाधीश, सभामुख, राष्ट्रिय सभा अध्यक्ष, विपक्षी दलका नेता र उपसभामुख रहने परिषद्‌को सिफारिसलाई १५ सदस्यीय संयुक्त संसदीय सुनुवाइ समितिले (अस्वीकार गर्न २/३ बहुमत) परीक्षण गर्दछ ।',
        ],
        [
          '२. गणपूरक हेरफेरको पाठ र सुधारका उपाय',
          'अध्यादेशमार्फत विपक्षीबिनाको अल्पमत नियुक्तिले विश्वसनीयता घटाएकाले सर्वसम्मत/उच्च गणपूरक नियम जोगाउने, खुला योग्यता रोस्टर बनाउने र ४५ दिनमा स्वतः अनुमोदन हुने विकृति सुधार्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'पारदर्शी योग्यता सूची र बहु–पक्षीय सहमतिले संवैधानिक निकायको स्वायत्तता रक्षा गर्दछ ।',
    },
    rubric: [
      ['Accurately listed all 6 Art. 284 members and Art. 292 15-member 2/3 rejection check.', 'धारा २८४ का छ पदाधिकारी र धारा २९२ को सुनुवाइ प्रक्रिया सही राखिएको ।'],
      ['Critiqued quorum ordinances and 45-day loophole, proposing transparent merit rosters.', 'गणपूरक अध्यादेश र ४५ दिने त्रुटि औँल्याई योग्यता रोस्टर सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2026',
    subject: 'Local Governance Architecture',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 & Constitution Part 17–18',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Checks and Balances at the Local Level: Assembly, Executive & Chief Administrative Officer',
      question:
        'Unlike Parliament where executives depend on shifting house majorities, Nepal’s directly elected Mayors/Chairs lead Municipal Executives for fixed five-year terms. Analyze the checks and balances among the Local Assembly, Executive, Deputy Mayor/Judicial Committee, and federally deputed Chief Administrative Officer (CAO).',
      introduction:
        'Nepal’s 753 local governments blend executive presidential stability with deliberative local assemblies, yet Mayor–Assembly deadlocks and Mayor–CAO friction often stall budgets.',
      sections: [
        [
          '1. Internal Separation & Checks in Local Governments',
          'Municipal/Rural Assembly vs Executive: Directly elected Mayor/Chair and Ward Chairs form the Executive (*Karyapalika*), accountable to the larger Assembly (*Sabha*) which must pass annual budgets (by Ashadh 10) and local laws.',
          'Deputy Mayor/Vice-Chair institutional counterweights: Heads three vital roles—Revenue Advisory Committee, Budget/Program Formulation Committee, and the three-member Judicial Committee (Art. 217)—balancing Mayoral authority.',
        ],
        [
          '2. Role & Friction With the Chief Administrative Officer (CAO)',
          'Statutory bridge & legal custodian: Deputed federally under Art. 227/LGOA Sec. 84, the CAO authenticates Assembly/Executive decisions, oversees treasury execution (SuTRA), and guards procurement legality—creating tension when elected mayors pressure illegal spending or rapid CAO transfers.',
          'Reform: Stabilize CAO 2-year minimum tenures, train elected wards on statutory roles, and resolve Assembly budget deadlocks via predictable provincial mediation rules.',
        ],
      ],
      conclusion:
        'Respecting Deputy Mayoral committees, Assembly budget supremacy, and protected CAO legal oversight turns local stability into honest delivery.',
    },
    ne: {
      title: 'स्थानीय तहमा शक्ति सन्तुलन: सभा, कार्यपालिका, उपप्रमुख र प्रमुख प्रशासकीय अधिकृत',
      question:
        'प्रत्यक्ष निर्वाचित प्रमुख/अध्यक्षको स्थिर कार्यकाल रहने स्थानीय तहमा स्थानीय सभा, कार्यपालिका, उपप्रमुख/न्यायिक समिति र प्रमुख प्रशासकीय अधिकृत (CAO) बीचको शक्ति सन्तुलन तथा विवादका कारण र समाधान विश्लेषण गर्नुहोस् ।',
      introduction:
        'स्थानीय तहमा प्रत्यक्ष निर्वाचित नेतृत्वको स्थायित्वसँगै स्थानीय सभाको विधायिकी निगरानी र प्रमुख प्रशासकीय अधिकृतको कानुनी सन्तुलन राखिएको छ ।',
      sections: [
        [
          '१. स्थानीय आन्तरिक शक्ति सन्तुलन',
          'सभा बनाम कार्यपालिका: असार १० भित्र बजेट र स्थानीय कानुन पारित गर्ने अधिकार सभामा निहित छ; उपप्रमुख/उपाध्यक्षले राजस्व परामर्श, बजेट तर्जुमा र धारा २१७ को न्यायिक समितिको नेतृत्व गरी संस्थागत सन्तुलन राख्दछन् ।',
        ],
        [
          '२. प्रमुख प्रशासकीय अधिकृत (CAO) को भूमिका र घर्षण',
          'कानुनी र वित्तीय रक्षक: दफा ८४ बमोजिम सङ्घबाट खटिने CAO ले निर्णय प्रमाणीकरण, सूत्र (SuTRA) खर्च र खरिद कानुन जोगाउँछन्; गैरकानुनी खर्च अस्वीकार गर्दा छिटो सरुवा वा मेयर–अध्यक्षसँग विवाद देखिन्छ ।',
          'समाधान: कम्तीमा २ वर्षे स्थिर कार्यकाल, जनप्रतिनिधि–कर्मचारी स्पष्ट आचारसंहिता र प्रदेशस्तरीय विवाद सहजीकरण ।',
        ],
      ],
      conclusion:
        'सभाको बजेट सर्वोच्चता, उपप्रमुखीय समिति र सुरक्षित प्रशासकीय परीक्षणको सम्मानले स्थानीय सुशासन बलियो बनाउँछ ।',
    },
    rubric: [
      ['Mapped Assembly budget/law power, Deputy Mayor’s 3 key committees, and fixed Mayoral term.', 'स्थानीय सभा, उपप्रमुखका तीन समिति र प्रत्यक्ष प्रमुखको सन्तुलन समेटिएको ।'],
      ['Analyzed CAO statutory custody vs political transfer friction and proposed tenure stability.', 'प्रमुख प्रशासकीय अधिकृतको कानुनी भूमिका, सरुवा घर्षण र २ वर्षे स्थायित्व सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2027',
    subject: 'Administrative & Governance Theory',
    marks: 10,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Max Weber’s Bureaucracy vs New Public Management (NPM) & New Public Service (NPS)',
      question:
        'Contrast Max Weber’s ideal-type Bureaucracy, New Public Management (NPM), and Denhardt’s New Public Service (NPS), evaluating which hybrid paradigm best addresses Nepal’s current civil-service challenges.',
      introduction:
        'Public administration evolved from rigid rule-following hierarchies toward market-driven efficiency and finally citizen-centered democratic co-creation.',
      sections: [
        [
          '1. Three Paradigms Compared',
          'Weberian Bureaucracy: Emphasizes legal-rational hierarchy, written files, merit recruitment, and strict impartiality—preventing spoils corruption, yet fostering slow red-tapism and means-over-ends rigidity.',
          'New Public Management (NPM) vs New Public Service (NPS): NPM imports private-sector KPIs, contracting out, deregulation, and treating citizens as "customers" (risking equity loss); NPS ("serving rather than steering") restores public-interest dialogue, ethics, and treating citizens as democratic co-owners.',
        ],
        [
          '2. Designing a "Neo-Weberian + NPS" Hybrid for Nepal',
          'Keep Weberian PSC meritocracy and legal-file integrity (crucial against nepotism), inject NPM performance contracts and digital citizen e-services, and anchor NPS empathy, social inclusion, and participatory local accountability.',
        ],
      ],
      conclusion:
        'A Neo-Weberian core—combining clean PSC meritocracy with NPM service KPIs and NPS civic ethics—suits Nepal best.',
    },
    ne: {
      title: 'म्याक्स वेबरको कर्मचारीतन्त्र, नवीन सार्वजनिक व्यवस्थापन (NPM) र नवीन सार्वजनिक सेवा (NPS)',
      question:
        'म्याक्स वेबरको आदर्श कर्मचारीतन्त्र, नवीन सार्वजनिक व्यवस्थापन (NPM) र डेनहार्टको नवीन सार्वजनिक सेवा (NPS) बीच तुलना गर्दै नेपालको निजामती प्रशासन सुधार्न कुन मिश्रित मोडल सबैभन्दा उपयुक्त हुन्छ, मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'सार्वजनिक प्रशासन कठोर नियम–केन्द्रित पदसोपानबाट बजारमुखी दक्षता हुँदै नागरिक–स्वामित्वमा आधारित नैतिक सेवातर्फ विकसित भएको छ ।',
      sections: [
        [
          '१. तीनै प्रशासनिक सिद्धान्तको तुलना',
          'वेबरियन कर्मचारीतन्त्र: लिखित नियम, योग्यता प्रणाली र पदसोपानले नातावाद रोके पनि लालफित्ताशाही र प्रक्रियामुखी जडता जन्माउँछ ।',
          'NPM र NPS: NPM ले निजी क्षेत्रको कार्यसम्पादन करार, प्रतिस्पर्धा र "ग्राहक सन्तुष्टि" भित्र्याउँछ (तर समता गुम्ने जोखिम), जबकि NPS ले नागरिकलाई ग्राहक होइन "लोकतान्त्रिक साझेदार" मानेर सार्वजनिक हितमा जोड दिन्छ ।',
        ],
        [
          '२. नेपालका लागि उपयुक्त "नव–वेबरियन + NPS" मोडल',
          'लोक सेवाको निष्पक्ष योग्यता र कानुनी अभिलेख सुरक्षित राख्दै NPM को डिजिटल/कार्यसम्पादन सूचक र NPS को समावेशी–सहानुभूतिपूर्ण नागरिक सहभागिता जोड्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'योग्यतामा आधारित वेबरियन आधारमा NPM दक्षता र NPS नागरिक सेवाभाव मिसाउनु नै नेपाली प्रशासन सुधारको सही मार्ग हो ।',
    },
    rubric: [
      ['Accurately contrasted Weber (rules/merit), NPM (market/customer KPIs), and NPS (citizenship/ethics).', 'वेबर, NPM र NPS का मुख्य विशेषता सटीक तुलना गरिएको ।'],
      ['Proposed Neo-Weberian hybrid suited to Nepal’s anti-nepotism and inclusion needs.', 'नेपालको सन्दर्भमा नव–वेबरियन मिश्रित मोडल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2028',
    subject: 'Public Policy Process',
    marks: 10,
    sourceTitle: 'PSC Section Officer Governance Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Evidence-Based Public Policy Cycle & Institutional Policy Research in Nepal',
      question:
        'Explain the five stages of the Public Policy Cycle and diagnose why Nepal’s policies suffer from weak problem diagnosis, stakeholder capture, and missing ex-post impact evaluation—proposing reforms for Policy Research Institute (PRI) and NPC.',
      introduction:
        'Well-intentioned laws fail on the ground when drafted hastily behind closed doors without empirical cost-benefit data or street-level implementation feedback.',
      sections: [
        [
          '1. Public Policy Cycle & Diagnostic Failures in Nepal',
          'Five stages: Agenda Setting → Policy Formulation → Adoption/Legitimation → Implementation → Monitoring & Impact Evaluation.',
          'Nepalese bottlenecks: Donor-copied templates or political slogans replace domestic data; narrow business lobbies capture formulation; laws pass without subordinate regulations or budgets; and zero ex-post review leaves failed schemes running for decades.',
        ],
        [
          '2. Institutionalizing Evidence-Based Policy Making',
          'Mandatory Regulatory Impact Assessment (RIA): Require fiscal, social, and federal-capacity impact statements before Cabinet/Parliament bills advance.',
          'Empower PRI, NSO & NPC: Base policies on NLSS-IV/Census microdata, run mandatory 30-day public green-paper consultations in Nepali, and embed independent 3-year sunset/impact evaluations.',
        ],
      ],
      conclusion:
        'Mandatory Regulatory Impact Assessments, open Nepali consultations, and PRI/NSO microdata transform guesswork into effective public policy.',
    },
    ne: {
      title: 'सार्वजनिक नीति चक्र र नेपालमा तथ्य–आधारित (Evidence-Based) नीति निर्माण सुधार',
      question:
        'सार्वजनिक नीति चक्रका पाँच चरणहरू व्याख्या गर्दै नेपालमा कमजोर समस्या पहिचान, स्वार्थ समूहको प्रभाव र नीतिपछिको मूल्याङ्कन अभावका कारण विश्लेषण गर्नुहोस् तथा नीति अनुसन्धान प्रतिष्ठान (PRI) र योजना आयोग सुधार्ने उपाय सुझाउनुहोस् ।',
      introduction:
        'तथ्याङ्क, लागत–लाभ विश्लेषण र स्थानीय यथार्थबिना हतारमा बनाइने नीति र ऐनहरू कार्यान्वयनको चरणमा असफल हुने गरेका छन् ।',
      sections: [
        [
          '१. नीति चक्रका चरण र नेपालका कमजोरी',
          'पाँच चरण: एजेन्डा तय → नीति तर्जुमा → स्वीकृति/वैधता → कार्यान्वयन → अनुगमन र प्रभाव मूल्याङ्कन ।',
          'नेपाली समस्या: दातृ निकाय वा सस्तो नाराको नक्कल, स्वार्थ समूहको दबाब, नियमावली र बजेटबिना ऐन पास हुनु र कार्यान्वयनपछिको प्रभाव मूल्याङ्कन (Ex-post) शून्य रहनु ।',
        ],
        [
          '२. तथ्य–आधारित नीति निर्माणका सुधार',
          'अनिवार्य नियामकीय प्रभाव मूल्याङ्कन (RIA): विधेयक वा नीति पेस गर्नुअघि वित्तीय, सामाजिक र तीन–तह क्षमता प्रभाव विवरण अनिवार्य गर्ने ।',
          'PRI, तथ्याङ्क कार्यालय र परामर्श: जनगणना/NLSS डेटा प्रयोग, ३० दिने खुला नेपाली मस्यौदा परामर्श र ३ वर्षे आवधिक नीति समीक्षा लागू गर्ने ।',
        ],
      ],
      conclusion:
        'अनिवार्य प्रभाव मूल्याङ्कन, खुला नागरिक परामर्श र अनुसन्धान तथ्याङ्कको प्रयोगले नेपालको नीतिगत गुणस्तर उकास्दछ ।',
    },
    rubric: [
      ['Sequenced all 5 policy-cycle stages and diagnosed donor-copying, lobby capture, and zero ex-post review.', 'नीतिका पाँचै चरण र नक्कल/स्वार्थ प्रभाव/मूल्याङ्कन अभाव पहिचान गरिएको ।'],
      ['Proposed mandatory RIA, NSO/PRI microdata integration, open consultations, and sunset reviews.', 'RIA अनिवार्यता, तथ्याङ्क प्रयोग र आवधिक समीक्षा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2029',
    subject: 'Bureaucratic Reform & Civil Service Neutrality',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & PSC Administrative Reform Reports',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Political Neutrality vs Responsive Competence in Nepal’s Permanent Civil Service',
      question:
        'How should a Nepali civil servant maintain "political neutrality" (standing firmly against partisan abuse) while delivering "responsive competence" to the democratically elected government of the day?',
      introduction:
        'Democracy relies on a permanent meritocratic bureaucracy that serves successive ruling coalitions faithfully within the law without becoming partisan loyalists.',
      sections: [
        [
          '1. Demarcating Neutrality & Responsive Competence',
          'Policy advice & lawful execution: Civil servants must offer candid, evidence-based legal and fiscal advice privately on Tippani—and once the elected Minister takes a lawful policy decision, execute it vigorously regardless of personal political beliefs.',
          'Red line against illegality: Neutrality prohibits campaigning, union factionalism, selective leakages, or executing unlawful/corrupt orders.',
        ],
        [
          '2. Institutional Shields Preserving Neutrality',
          'Transparent tenure protections (curbing arbitrary mid-term transfers), objective performance contracts, and strict enforcement of Civil Service Act conduct bans on partisan alignment safeguard courageous professionalism.',
        ],
      ],
      conclusion:
        'Speaking truth to power lawfully—and implementing lawful mandates without partisan favor—embodies civil-service integrity.',
    },
    ne: {
      title: 'स्थायी निजामती सेवामा राजनीतिक तटस्थता र निर्वाचित सरकारप्रतिको व्यावसायिक उत्तरदायित्व',
      question:
        'नेपालको स्थायी कर्मचारीतन्त्रले दलीय दुरुपयोगबाट जोगिँदै "राजनीतिक तटस्थता" कसरी जोगाउने र निर्वाचित सरकारको कानुनसम्मत नीति कार्यान्वयनमा "व्यावसायिक दक्षता" कसरी देखाउने, स्पष्ट पार्नुहोस् ।',
      introduction:
        'आवधिक निर्वाचनबाट सरकार बदलिरहने लोकतन्त्रमा स्थायी कर्मचारीतन्त्रले दलीय पक्षधरता नलिई कानुनको परिधिभित्र रही निर्वाचित सरकारको नीति कार्यान्वयन गर्नुपर्दछ ।',
      sections: [
        [
          '१. तटस्थता र उत्तरदायित्वबीचको सीमा',
          'निष्पक्ष राय र इमानदार कार्यान्वयन: कर्मचारीले टिप्पणीमा निर्भीक कानुनी र तथ्यपरक सल्लाह दिनुपर्दछ तर कानुनसम्मत नीति बनेपछि दलीय पूर्वाग्रहबिना दक्षतापूर्वक लागू गर्नुपर्दछ; गैरकानुनी आदेश र दलीय सङ्गठनबाट टाढा रहनुपर्दछ ।',
        ],
        [
          '२. तटस्थता जोगाउने संस्थागत कवच',
          'मनोगत सरुवा रोक्ने पारदर्शी पदस्थापन नीति, वस्तुनिष्ठ कार्यसम्पादन सम्झौता र निजामती ऐनको आचारसंहिताको कडा पालनाले कर्मचारीलाई निर्भीक बनाउँछ ।',
        ],
      ],
      conclusion:
        'कानुनसम्मत सत्य सल्लाह र निष्पक्ष कार्यान्वयन नै निजामती सेवाको व्यावसायिक मर्यादा हो ।',
    },
    rubric: [
      ['Distinguished candid private legal advice + lawful policy execution vs partisan/unlawful refusal.', 'निष्पक्ष राय, कानुनसम्मत कार्यान्वयन र गैरकानुनी/दलीय काम अस्वीकार स्पष्ट पारिएको ।'],
      ['Highlighted tenure stability and meritocratic appraisals protecting neutrality.', 'सरुवा स्थायित्व र वस्तुनिष्ठ मूल्याङ्कन संरक्षण सुझाइएको ।'],
    ],
  }),
];
