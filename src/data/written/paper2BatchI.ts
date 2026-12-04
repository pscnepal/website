import { p2Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';

export const PAPER_2_BATCH_I_QUESTIONS: WrittenQuestion[] = [
  p2Q({
    id: 'PSC-WR-2236',
    subject: 'Constitutional Law & Federalism',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 — Art. 58 & Comparative Federalism',
    sourcePath: CONST_PDF,
    en: {
      title: 'Federal Residuary Powers (Art. 58) & Centralizing Tendencies vs Asymmetric Federal Needs',
      question:
        'Article 58 vests all residuary legislative and executive powers exclusively in the Federation—differing from US/Swiss subnational residuary models. Analyze how centralizing fiscal and legal habits reshape cooperative federalism in Nepal.',
      introduction:
        'Allocation of residual authority (*Avashishta Adhikar*) shapes whether a federation evolves organically upward from provinces or concentrates power downward in Kathmandu.',
      sections: [
        [
          '1. Constitutional Logic of Article 58',
          'Adopted along the **Indian/Canadian holding-together tradition**, Art. 58 prevents jurisdictional vacuums on emerging domains like **AI, cybersecurity, cross-border carbon markets, and space telemetry** by assigning unenumerated matters solely to the Federation.',
        ],
        [
          '2. Centralizing Drift in Practice',
          'Paired with **Schedule 5 exclusivity** and federal "umbrella" laws under Schedule 9, federal ministries routinely stretch residuary and implied powers to override provincial mining, forest, and policing authority—treating provinces as administrative sub-units rather than co-equal constitutional orders.',
        ],
        [
          '3. Case for Asymmetric Flexibility (Art. 56(5) & Functional Devolution)',
          'Severe disparities between Bagmati/Koshi and Karnali/Sudurpashchim require asymmetric fiscal capacity support, while allowing provinces room to innovate on regional tourism, mountain farming, and provincial digital governance.',
        ],
        [
          '4. Rebalancing Guardrails',
          'Apply strict **Subsidiarity** principles during National Coordination Council reviews, narrow federal framework laws strictly to national minimums, and let the Constitutional Bench police Art. 58 encroachment evenly.',
        ],
      ],
      conclusion:
        'Exercising Art. 58 through genuine subsidiarity protects national unity on emerging tech without suffocating provincial policy innovation.',
    },
    ne: {
      title: 'सङ्घीय अवशिष्ट अधिकार (धारा ५८) र केन्द्रीकृत प्रवृत्तिको सन्तुलन',
      question:
        'संविधानको धारा ५८ ले सम्पूर्ण अवशिष्ट अधिकार सङ्घमा निहित गरेको छ । यसले नेपालको सहकारितामूलक सङ्घीयतामा पारेको प्रभाव र सन्तुलनका उपाय विश्लेषण गर्नुहोस् ।',
      introduction:
        'अनुसूचीमा नपरेका नयाँ विषयमा कानून बनाउने अवशिष्ट अधिकार (Residuary Power) ले सङ्घीयताको शक्ति सन्तुलन निर्देशित गर्दछ ।',
      sections: [
        [
          '१. धारा ५८ को संवैधानिक आधार',
          'राष्ट्रिय सुरक्षा, साइबर, AI तथा नयाँ प्रविधिमा कानुनी शून्यता नआओस् भनी भारत–क्यानडा मोडलअनुसार अवशिष्ट अधिकार सङ्घलाई दिइएको हो ।',
        ],
        [
          '२. व्यवहारमा देखिएको केन्द्रीकरण',
          'सङ्घीय मन्त्रालयहरूले धारा ५८ र साझा अनुसूची ९ को आडमा प्रदेशको वन, खनिज र सुरक्षा अधिकारसमेत सङ्कुचन गर्ने प्रवृत्ति देखिएको छ ।',
        ],
        [
          '३. असममित आवश्यकता र सन्तुलन',
          'कर्णाली र मधेसजस्ता प्रदेशको विशिष्ट आवश्यकता सम्बोधन गर्न सहायकता (Subsidiarity) सिद्धान्त लागू गरी सङ्घीय छाता ऐन न्यूनतम मापदण्डमा सीमित गर्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'सहायकता र संवैधानिक इजलासको सन्तुलित व्याख्याले मात्र धारा ५८ र प्रदेश स्वायत्तताबीच समन्वय सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Positioned Art. 58 within holding-together federalism alongside implied centralization risks.', 'धारा ५८ को पृष्ठभूमि र केन्द्रीकृत अतिक्रमण जोखिम स्पष्ट पारिएको ।'],
      ['Balanced emerging-tech uniformity with Subsidiarity and framework-law restraint.', 'सहायकता सिद्धान्त र न्यूनतम छाता ऐन सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2237',
    subject: 'Judicial Review & Constitutionalism',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 — Art. 126–137 & Precedents',
    sourcePath: CONST_PDF,
    en: {
      title: 'Judicial Activism vs Judicial Restraint in Nepal’s Constitutional Jurisprudence',
      question:
        'Nepal’s Supreme Court has repeatedly stepped into political and policy arenas—dissolution reversals, citizenship/tax directives, and dam cancellations—drawing praise for defending democracy yet criticism for judicial overreach. Evaluate the boundary between activism and restraint.',
      introduction:
        'When Parliament stalls or executives bypass constitutional guardrails, courts face constant tension between guarding basic rights and usurping elected policy trade-offs.',
      sections: [
        [
          '1. Legitimate Constitutional Activism',
          'Under **Articles 1, 133, and 137**, landmark interventions overturning unconstitutional House dissolutions, enforcing environmental/right-to-food duties, and protecting minority equality reflect **transformative constitutionalism** rather than overreach.',
        ],
        [
          '2. Risks of Overreach & "Juristocracy"',
          'Issuing uncosted socio-economic mandates (ignoring fiscal limits), delaying mega-infrastructure arbitrarily without technical expertise, or micro-managing routine civil transfers erodes executive accountability and clogs court dockets.',
        ],
        [
          '3. Disciplined Restraint Standards',
          'Preserve **strict political-question restraint** on foreign policy, macro-budget trade-offs, and technical feasibility unless clear **constitutional violation, mala fide intent, or Wednesbury irrationality** is established.',
        ],
        [
          '4. Institutional Hygiene',
          'Pair timely **Structural Interdicts** (requiring periodic executive compliance plans) with transparent Judicial Council accountability to safeguard judicial legitimacy.',
        ],
      ],
      conclusion:
        'Principled activism on fundamental rights and democratic structure, matched by fiscal/policy restraint, secures enduring constitutional equilibrium.',
    },
    ne: {
      title: 'नेपालको संवैधानिक न्यायशास्त्रमा न्यायिक सक्रियता बनाम न्यायिक संयम',
      question:
        'सर्वोच्च अदालतले प्रतिनिधि सभा पुनःस्थापनादेखि विकास आयोजना स्थगनसम्म दिएका आदेशले न्यायिक सक्रियता र अतिक्रमणको बहस जन्माएको छ । दुवैबीचको उचित सीमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'कार्यपालिका र व्यवस्थापिका चुक्दा संविधान र नागरिक हक जोगाउन अदालत सक्रिय हुनु स्वाभाविक भए पनि नीतिगत अतिक्रमण जोखिमपूर्ण हुन्छ ।',
      sections: [
        [
          '१. रूपान्तरणकारी न्यायिक सक्रियता',
          'धारा १ र १३३–१३७ बमोजिम असंवैधानिक संसद् विघटन बदर, वातावरण संरक्षण र सीमान्तकृतको हक रक्षा न्यायिक सक्रियताका सकारात्मक उदाहरण हुन् ।',
        ],
        [
          '२. न्यायिक अतिक्रमणका जोखिम',
          'बजेट स्रोत नहेरी आर्थिक आदेश दिनु, प्राविधिक आयोजना रोक्नु वा नियमित प्रशासनिक सरुवामा हस्तक्षेप गर्नुले कार्यपालिकाको जवाफदेहिता कमजोर पार्दछ ।',
        ],
        [
          '३. सन्तुलित संयम मापदण्ड',
          'संविधानको स्पष्ट उल्लङ्घन र बदनियतबाहेक राजनीतिक प्रश्न, परराष्ट्र नीति र बजेट प्राथमिकतामा अदालतले संयम (Judicial Restraint) अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मौलिक हकमा दृढ सक्रियता र नीतिगत छनोटमा संयमित सन्तुलन नै न्यायपालिकाको जनविश्वासको आधार हो ।',
    },
    rubric: [
      ['Distinguished transformative rights/structural protection from uncosted policy micro-management.', 'मौलिक हक सुरक्षा र नीतिगत अतिक्रमणबीचको भेद स्पष्ट पारिएको ।'],
      ['Proposed clear restraint criteria around political questions, fiscal limits, and mala fides.', 'न्यायिक संयमका मापदण्ड र सन्तुलन उपाय लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2238',
    subject: 'Fundamental Rights Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 33 & Right to Employment Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Employment (Art. 33) & Prime Minister Employment Program (*PMEP*) Governance Audit',
      question:
        'Despite constitutional guarantees under Art. 33 and the Right to Employment Act 2075, the *PMEP* minimum-100-day employment scheme faces severe OAG audit criticism for trivial weed-clearing work and patronage. Propose structural governance reforms.',
      introduction:
        'Translating Art. 33 into dignified livelihoods requires productive skill-building rather than seasonal make-work relief.',
      sections: [
        [
          '1. PMEP Governance Bottlenecks',
          'Fragmented **Local Employment Service Centers (ESCs)** register unemployed youth manually without labor-market skill matching; rushed Ashad spending creates unproductive sweeping/weeding micro-projects vulnerable to political quota allocation.',
        ],
        [
          '2. Productive Transition Reforms',
          'Tie Art. 33 payouts strictly to **verified asset-building works** (rural trail stone-paving, irrigation canal desilting, slope bio-engineering) tracked via **biometric e-attendance + DBT bank transfers**, while pivoting budgets toward certified **TVET apprenticeships** co-funded with local private employers.',
        ],
      ],
      conclusion:
        'Digital attendance, durable community asset creation, and TVET apprenticeship links shift PMEP from patronage relief into genuine employment.',
    },
    ne: {
      title: 'रोजगारीको हक (धारा ३३) र प्रधानमन्त्री रोजगार कार्यक्रम (PMEP) को सुशासन सुधार',
      question:
        'धारा ३३ र रोजगारीको हक ऐन २०७५ कार्यान्वयनमा आएको PMEP कार्यक्रम झार उखेल्ने र कार्यकर्ता पोस्ने भनी महालेखाबाट आलोचित छ । संरचनात्मक सुधार सुझाइदिनुहोस् ।',
      introduction:
        'संवैधानिक रोजगारीको हक सार्थक हुन अनुत्पादक अस्थायी ज्यालाको सट्टा दिगो सीप र पुँजी निर्माणतर्फ मोडिनुपर्दछ ।',
      sections: [
        [
          '१. विद्यमान कमजोरी',
          'रोजगार सेवा केन्द्रमा सीप र श्रम बजारको मिलान नहुनु तथा असारको अन्त्यमा झार काट्ने जस्ता टुक्रे काममा राजनीतिक भागबन्डा हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. सुधार उपाय',
          'डिजिटल हाजिरी र बैङ्क भुक्तानीमार्फत **सिँचाइ कुलो, पहिरो रोकथाम र गोरेटो निर्माण** जस्ता दिगो सम्पत्ति सिर्जना तथा निजी क्षेत्रसँग **TVET प्रशिक्षुता (Apprenticeship)** जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सीप प्रमाणीकरण र दिगो पूर्वाधारसँग आबद्ध गरे मात्र धारा ३३ को रोजगारी हक परिणाममुखी बन्छ ।',
    },
    rubric: [
      ['Diagnosed manual ESC fragmentation, Ashad make-work weeding, and patronage.', 'PMEP का टुक्रे काम र रोजगार केन्द्रका कमजोरी औँल्याइएको ।'],
      ['Proposed asset-building works, DBT biometric tracking, and private-co-funded TVET links.', 'बायोमेट्रिक हाजिरी, दिगो पूर्वाधार र TVET प्रशिक्षुता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2239',
    subject: 'Civil Liberties & Digital Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 28, Privacy Act 2075 & Supreme Court CDR Rulings',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Privacy (Art. 28) vs State Surveillance, Call Detail Records (CDR) & Digital Rights',
      question:
        'Article 28 protects citizens’ communications privacy, yet warrantless police access to telecom Call Detail Records (CDRs) and proposed social-media decryption/interception rules spark civil-liberty alarms. Design a constitutional surveillance framework.',
      introduction:
        'Modern criminal investigation requires timely digital forensics, yet unchecked telecom interception destroys constitutional privacy (*Art. 28*).',
      sections: [
        [
          '1. Constitutional Privacy Threshold & Supreme Court Guardrails',
          'Under **Art. 28** and Supreme Court **CDR Precedents (2072/2075)**, police cannot demand blanket subscriber call/SMS records arbitrarily; interception demands **prior District Court warrant approval** grounded in specific serious-crime probable cause.',
        ],
        [
          '2. Proportionality Test (*Necessity, Legality, Minimal Intrusion*)',
          'Adopt a strict four-part constitutional test: explicit statutory authority, legitimate national-security/serious-felony aim, **least-intrusive scope** (metadata/timeframe bounds), and independent judicial review.',
        ],
        [
          '3. Institutionalizing Cryptographic Audit Trails & Sunset Alerts',
          'Maintain immutable audit logs inside NTA/telecom lawful-interception gateways so unauthorized snooping by officers is automatically traceable, accompanied by **post-investigation citizen notification** once secrecy no longer harms probes.',
        ],
        [
          '4. Independent Parliamentary & Data Protection Commissioner Oversight',
          'Enact an independent **Data Protection Authority** auditing state surveillance metrics annually before Parliament while protecting end-to-end encryption for journalists and whistleblowers.',
        ],
      ],
      conclusion:
        'Judicial warrants, immutable telecom interception logs, and independent privacy oversight reconcile national security with Art. 28.',
    },
    ne: {
      title: 'गोपनीयताको हक (धारा २८) र राज्य निगरानी, कल डिटेल (CDR) तथा डिजिटल सुरक्षा सीमा',
      question:
        'धारा २८ ले सञ्चार गोपनीयता सुरक्षित गरे पनि अदालती अनुमतिबिना CDR तान्ने र अनलाइन निगरानी गर्ने प्रवृत्तिले नागरिक स्वतन्त्रतामाथि प्रश्न उठाएको छ । संवैधानिक निगरानी ढाँचा लेख्नुहोस् ।',
      introduction:
        'गम्भीर अपराध अनुसन्धानमा डिजिटल प्रमाण चाहिए पनि मनपरी निगरानीले संवैधानिक गोपनीयताको हक भङ्ग गर्दछ ।',
      sections: [
        [
          '१. अदालती पूर्व–अनुमति र सर्वोच्च नजिर',
          'धारा २८ र सर्वोच्च अदालतको **CDR नजिर** अनुसार गम्भीर अपराधमा **अदालतको पूर्व–अनुमति (Warrant)** बिना टेलिकमबाट कल विवरण लिन नपाइने कडाइ अनिवार्य छ ।',
        ],
        [
          '२. समानुपातिकता र न्यूनतम हस्तक्षेप परीक्षण',
          'स्पष्ट कानुनी आधार, सीमित समय–सीमा र अन्य विकल्प नहुँदा मात्र निगरानी गर्न पाइने **न्यूनतम हस्तक्षेप सिद्धान्त** लागू गरिनुपर्दछ ।',
        ],
        [
          '३. अपरिवर्तनीय लग र स्वतन्त्र डेटा संरक्षण प्राधिकरण',
          'टेलिकम गेटवेमा कसले कहिले डेटा हेर्‍यो भन्ने अडिट लग राखी स्वतन्त्र **डेटा संरक्षण आयोग** मार्फत संसद्मा वार्षिक निगरानी प्रतिवेदन पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'न्यायिक वारेन्ट, अडिट लग र डेटा संरक्षण प्राधिकरणले राज्य सुरक्षा र धारा २८ बीच सन्तुलन कायम गर्दछन् ।',
    },
    rubric: [
      ['Anchored judicial warrants in Art. 28 and Supreme Court CDR precedents.', 'धारा २८, अदालती वारेन्ट र सर्वोच्च CDR नजिर स्पष्ट पारिएको ।'],
      ['Built proportionality tests, immutable interception logs, and independent Data Authority.', 'न्यूनतम हस्तक्षेप, अडिट लग र डेटा संरक्षण प्राधिकरण सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2240',
    subject: 'Cooperative Federalism',
    marks: 5,
    sourceTitle: 'Constitution Art. 278 & Federal-Provincial-Local Coordination Act 2077',
    sourcePath: FED_PDF,
    en: {
      title: 'Article 278 Inter-Provincial Agreements & Unexplored Regional Economic Corridors',
      question:
        'Despite constitutional authorization under Article 278 allowing provinces to sign mutual resource, transport, and market pacts, inter-provincial agreements remain virtually unused in Nepal. Analyze the bottlenecks and potential gains.',
      introduction:
        'Horizontal provincial collaboration unlocks regional economies of scale that isolated single-province budgets cannot achieve.',
      sections: [
        [
          '1. Legal Scope & Institutional Inertia',
          '**Article 278** permits any two or more provinces to write mutual agreements on shared matters (subject to federal notification/assent where national jurisdiction touches), yet provinces behave radially toward Singha Durbar rather than building **horizontal corridors** like Lumbini–Karnali dairy/apple logistics or Madhesh–Bagmati EV transit.',
        ],
        [
          '2. Unlocking Horizontal Federalism',
          'Standardize simple **Coord. Act 2077 bilateral templates** for shared forensic labs, river-basin flood warning, tourist circuit passes, and joint wholesale *Krishi Mandis*—incentivized through matching NNRFC horizontal infrastructure top-ups.',
        ],
      ],
      conclusion:
        'Activating Art. 278 horizontal pacts turns Nepal’s seven provinces from fragmented fiscal petitioners into mutually reinforcing regional markets.',
    },
    ne: {
      title: 'धारा २७८ को अन्तर–प्रदेश सहकार्य र प्रयोगमा नआएका क्षेत्रीय आर्थिक कोरिडोर',
      question:
        'संविधानको धारा २७८ ले प्रदेशहरूबीच साझा विकास र स्रोत साझेदारी सम्झौताको बाटो खोले पनि व्यावहारिक प्रयोग शून्यप्रायः छ । अवरोध र सम्भावनाहरू लेख्नुहोस् ।',
      introduction:
        'सङ्घीयतामा केन्द्रतिर मात्र फर्कने ठाडो निर्भरताको सट्टा प्रदेश–प्रदेशबीचको तेर्सो सहकार्यले ठूलो आर्थिक लाभ दिन्छ ।',
      sections: [
        [
          '१. धारा २७८ को व्यवस्था र निष्क्रियता',
          'दुई वा बढी प्रदेशले साझा कृषि बजार, पर्यटन सर्किट र यातायातमा सम्झौता गर्न सक्ने भए पनि प्रशासनिक क्षमता अभाव र सङ्घीय निर्भरताले अभ्यास सुरु हुन सकेको छैन ।',
        ],
        [
          '२. तेर्सो सहकार्य प्रवर्द्धन उपाय',
          'लुम्बिनी–कर्णाली स्याउ/पशु कोरिडोर, साझा फरेन्सिक ल्याब र बाढी पूर्वसूचनामा मानक सम्झौता ढाँचा तथा समपूरक अनुदान प्रोत्साहन दिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'धारा २७८ को सक्रिय उपयोगले सातै प्रदेशलाई प्रतिस्पर्धी र आत्मनिर्भर क्षेत्रीय बजारमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Identified horizontal Art. 278 treaty power and radial Singha Durbar dependency bottlenecks.', 'धारा २७८ को तेर्सो अधिकार र केन्द्रीकृत निर्भरता अवरोध औँल्याइएको ।'],
      ['Proposed concrete joint market/flood corridors incentivized by matching NNRFC grants.', 'साझा कृषि/बाढी कोरिडोर र समपूरक प्रोत्साहन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2241',
    subject: 'Separation of Powers & Fiscal Law',
    marks: 10,
    sourceTitle: 'Constitution Art. 56, 119 & Supreme Court Writ Nullifying CDF/LISA Funds',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutionality of Constituency Development Funds After Supreme Court Strike-Downs',
      question:
        'Federal and provincial legislators repeatedly resurrect discretionary Constituency Development Funds (*Sansad Kosh*) despite Supreme Court rulings nullifying them as breaches of Separation of Powers. Examine the constitutional objections and proper legislative alternatives.',
      introduction:
        'Blurry lines between lawmaking and pork-barrel project execution undermine both parliamentary neutrality and local-government autonomy.',
      sections: [
        [
          '1. Separation-of-Powers & Federalism Objections',
          'Parliamentarians exist to enact laws, authorize macro budgets, and scrutinize executive delivery; handing MPs personal Rs. 50 million slush funds turns **auditors into contractors**, breaches **Schedule 8 municipal autonomy**, and tilts elections unfairly against challengers.',
        ],
        [
          '2. Judicial Nullification & Backdoor Reincarnations',
          'Even after the **Supreme Court’s 2080 Constitutional Bench stay/annulment** barring MP-selected pork funds, ministries periodically disguise identical allocations inside line-ministry annexes (*"MP-recommended ward schemes"*), violating judicial finality (**Art. 126(2)**).',
        ],
        [
          '3. Legitimate Parliamentary Input Channels',
          'MPs represent constituencies legitimately through **Budget Pre-Discussion Debates**, Standing Committee project scrutiny, and transparent **NPC Project Bank proposals** scored objectively on HDI/poverty rather than partisan preference.',
        ],
        [
          '4. Fiscal Accountability Safeguards',
          'Empower the OAG and Finance Committees to block hidden discretionary line-items while routing community micro-works strictly through municipal **7-step planning**. ',
        ],
      ],
      conclusion:
        'Respecting Supreme Court bans on *Sansad Kosh* restores MPs to unbiased oversight while protecting municipal fiscal integrity.',
    },
    ne: {
      title: 'सर्वोच्च अदालतको खारेजीपछि पनि सांसद विकास कोष (CDF) को संवैधानिकता र विकल्प',
      question:
        'सर्वोच्च अदालतले शक्ति पृथकीकरण विपरीत भनी खारेज गरे पनि सङ्घ र प्रदेशमा सांसद विकास कोष ब्युँताउने प्रयास दोहोरिरहन्छन् । यसका संवैधानिक त्रुटि र सही विकल्प विश्लेषण गर्नुहोस् ।',
      introduction:
        'कानुन बनाउने र सरकारको निगरानी गर्ने सांसद स्वयम् योजना छान्ने ठेक्कामुखी भूमिकामा उत्रिँदा संसदीय मर्यादा र सङ्घीयता कमजोर हुन्छ ।',
      sections: [
        [
          '१. शक्ति पृथकीकरण र स्थानीय स्वायत्ततामाथिको प्रहार',
          'संसद् सदस्यले नै बजेट बाँड्दा **अनुगमनकर्ता र कार्यान्वयनकर्ता एउटै** भई स्वार्थ बाझिन्छ, अनुसूची ८ को पालिका अधिकार मिचिन्छ र निर्वाचन प्रतिस्पर्धा असमान हुन्छ ।',
        ],
        [
          '२. न्यायिक आदेश र छद्म पुनरागमन',
          'सर्वोच्चको संवैधानिक इजलासले खारेज गर्दासमेत मन्त्रालयको रातो किताबमा घुमाउरो शीर्षक राख्नु धारा १२६(२) विपरीत न्यायिक अवज्ञा हो ।',
        ],
        [
          '३. सही विधायिकी भूमिका',
          'सांसदले **पूर्व–बजेट छलफल, संसदीय समिति र राष्ट्रिय योजना बैङ्क** मार्फत वस्तुनिष्ठ प्राथमिकता उठाउनुपर्दछ, खुद्रे योजना बाँड्ने होइन ।',
        ],
      ],
      conclusion:
        'सांसद कोष अन्त्य गरी वस्तुनिष्ठ योजना बैङ्क र पालिका ७–चरण प्रणाली सुदृढ पार्नु नै संवैधानिक निकास हो ।',
    },
    rubric: [
      ['Analyzed conflict of auditor-turned-allocator, Schedule 8 bypass, and Art. 126(2) finality.', 'अनुगमनकर्ता र वितरक एउटै हुने त्रुटि, पालिका अधिकार अतिक्रमण र सर्वोच्च आदेश पालना स्पष्ट पारिएको ।'],
      ['Replaced discretionary funds with pre-budget debates, Project Bank scoring, and 7-step local planning.', 'पूर्व–बजेट बहस, योजना बैङ्क र ७–चरण स्थानीय योजना विकल्प लेखिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2242',
    subject: 'Social Protection & Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 41 & Senior Citizens Act 2063 (2079 Amendment)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right of Senior Citizens (Art. 41) & Shifting Toward Active-Aging & Care-Economy Governance',
      question:
        'With youth out-migration leaving thousands of rural Nepalese villages populated disproportionately by elderly parents, Art. 41 cannot stop at cash pensions. Propose holistic active-aging and care-economy policies.',
      introduction:
        'Rapid demographic aging alongside migrant-emptied hills turns elder dignity into an urgent care-infrastructure test rather than merely an allowance transfer.',
      sections: [
        [
          '1. Cash Allowance Traps vs Statutory Neglect',
          'While Senior Citizen Allowances soften cash poverty, isolated elders face untreated chronic illness, property fraud, and loneliness despite **Senior Citizens Act 2079 amendments** obligating earning children to remit a modest share of income for destitute parents.',
        ],
        [
          '2. Ward-Level Care-Economy Ecosystem',
          'Establish ward **Day-Care Community Hubs (*Diwa Sewa Kendra*)** inside idle community buildings, integrate **mobile geriatric/NCD home health checkups** with municipal FCHVs, train certified **elder-caregiver jobs**, and build **barrier-free public footpaths/transports** respecting Art. 41.',
        ],
      ],
      conclusion:
        'Combining universal allowances with ward day-care hubs and mobile geriatric services transforms Art. 41 into dignified active aging.',
    },
    ne: {
      title: 'ज्येष्ठ नागरिकको हक (धारा ४१): भत्ताभन्दा माथि सक्रिय बुढ्यौली र स्याहार–अर्थतन्त्र नीति',
      question:
        'युवा पलायनले गाउँमा ज्येष्ठ नागरिक मात्र एक्लिँदै जाँदा धारा ४१ को कार्यान्वयन केवल वृद्धभत्तामा सीमित रहन सक्दैन । समग्र स्याहार–अर्थतन्त्र नीति सुझाइदिनुहोस् ।',
      introduction:
        'तीव्र जनसाङ्ख्यिक बुढ्यौली र युवा विदेशिनुले नेपालमा नगद भत्तासँगै सामुदायिक स्याहार र स्वास्थ्य सेवा अनिवार्य बनाएको छ ।',
      sections: [
        [
          '१. भत्ताको सीमितता र कानुनी दायित्व',
          'वृद्धभत्ताले थोरै आर्थिक टेवा दिए पनि एक्लोपन, दीर्घरोगा र सम्पत्ति ठगी बढेको छ; ज्येष्ठ नागरिक ऐन संशोधनले सन्तानको कमाइको अंश दायित्व तोके पनि कार्यान्वयन कमजोर छ ।',
        ],
        [
          '२. वडास्तरीय दिवा सेवा र केयर–इकोनोमी',
          'वडामा **ज्येष्ठ नागरिक दिवा सेवा केन्द्र**, महिला स्वास्थ्य स्वयंसेविकामार्फत घरदैलो दीर्घरोगा जाँच, **तालिमप्राप्त स्याहारकर्ता रोजगारी** र अपाङ्गता–ज्येष्ठमैत्री यातायात विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दिवा सेवा केन्द्र र घरदैलो स्वास्थ्य सेवाले धारा ४१ लाई सम्मानजनक र सुरक्षित बुढ्यौलीमा बदल्दछ ।',
    },
    rubric: [
      ['Identified isolation and geriatric healthcare gaps beyond cash allowances.', 'भत्ताबाहेक एक्लोपन र दीर्घरोगा स्याहारको खाडल औँल्याइएको ।'],
      ['Proposed ward Diwa Sewa hubs, FCHV geriatric outreach, and certified caregiver jobs.', 'दिवा सेवा केन्द्र, घरदैलो स्वास्थ्य जाँच र स्याहार रोजगारी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2243',
    subject: 'Constitutional & Administrative Law',
    marks: 10,
    sourceTitle: 'Constitution Art. 133 & 144 — Extraordinary Writ Jurisdictions',
    sourcePath: CONST_PDF,
    en: {
      title: 'Extraordinary Writ Jurisdictions (Art. 133 & 144): Comparing Five Writs & Administrative Remedies',
      question:
        'Articles 133 and 144 empower Nepal’s Supreme and High Courts to issue five extraordinary writs defending citizens against unlawful executive action. Compare each writ’s exact scope, standing rules, and the Doctrine of Alternative Remedy.',
      introduction:
        'Extraordinary writs act as swift constitutional shields correcting unlawful state detention, jurisdiction abuse, or administrative inertia.',
      sections: [
        [
          '1. Five Constitutional Writs & Exact Remedial Targets',
          '**Habeas Corpus (*Bandi Pratyakshikaran*)**: immediate release from illegal detention; **Mandamus (*Paramadesh*)**: compels officials to perform mandatory legal duties; **Prohibition (*Pratishedh*)**: stops inferior courts/quasi-judicial bodies before exceeding jurisdiction; **Certiorari (*Utpreshan*)**: quashes completed ultra-vires or natural-justice-violating orders; **Quo Warranto (*Adhikar Prichha*)**: removes unauthorized holders of public office.',
        ],
        [
          '2. Liberalized *Locus Standi* & PIL Under Art. 133(2)',
          'While traditional writs require personal injury, Art. 133(2) lets any citizen file **Public Interest Litigation (PIL)** for constitutional/collective community rights—even sending handwritten Habeas Corpus notes for detained relatives.',
        ],
        [
          '3. Doctrine of Alternative Remedy & Self-Restraint',
          'Writs remain **discretionary extraordinary reliefs**: courts routinely dismiss petitions where statutory **appeals (e.g., Revenue/Administrative Tribunal)** remain unexhausted, *unless* fundamental rights violation, pure lack of jurisdiction, or natural justice breach (*audi alteram partem*) makes ordinary appeals illusory.',
        ],
        [
          '4. High Court Decentralization (Art. 144) & Interim Order Discipline',
          'Routing routine writs to **High Courts (Art. 144)** curbs Kathmandu docket congestion while limiting ex-parte stay orders against infrastructure tenders.',
        ],
      ],
      conclusion:
        'Clear doctrinal boundaries across the five writs and strict exhaustion of statutory appeals keep constitutional remedies swift and respected.',
    },
    ne: {
      title: 'असाधारण रिट क्षेत्राधिकार (धारा १३३ र १४४): पाँच रिटको तुलना र वैकल्पिक उपचारको सिद्धान्त',
      question:
        'संविधानको धारा १३३ र १४४ अन्तर्गत जारी हुने पाँच असाधारण रिटहरूको क्षेत्राधिकार, हकदैया (Locus Standi) र वैकल्पिक उपचारको सिद्धान्त (Alternative Remedy) तुलना गर्नुहोस् ।',
      introduction:
        'कार्यपालिका र अर्धन्यायिक निकायको स्वेच्छाचारिता र अधिकारक्षेत्र उल्लङ्घन रोक्न असाधारण रिट संविधानको प्रमुख कवच हो ।',
      sections: [
        [
          '१. पाँच संवैधानिक रिटको प्रकृति',
          '**बन्दीप्रत्यक्षीकरण** (गैरकानुनी थुनामुक्त), **परमादेश** (कानुनी कर्तव्य पालन आदेश), **प्रतिषेध** (विचाराधीन मुद्दामा अधिकारक्षेत्र नाघ्न रोक्ने), **उत्प्रेषण** (अवैध निर्णय बदर गर्ने) र **अधिकारपृच्छा** (अवैध सार्वजनिक पद धारण खारेज गर्ने) ।',
        ],
        [
          '२. उदार हकदैया र सार्वजनिक सरोकार (PIL)',
          'व्यक्तिगत मर्काबाहेक सार्वजनिक हकका विषयमा धारा १३३(२) ले जो–कोही नागरिकलाई सार्थक सरोकार राखी PIL दायर गर्ने अधिकार दिन्छ ।',
        ],
        [
          '३. वैकल्पिक उपचारको सिद्धान्त र अपवाद',
          'ऐनले पुनरावेदनको बाटो दिएमा सिधै रिट नलाग्ने भए पनि **मौलिक हक हनन, प्राकृतिक न्याय विपरीत वा शून्य अधिकारक्षेत्र** मा भने रिट सोझै ग्रहण गरिन्छ ।',
        ],
      ],
      conclusion:
        'उच्च अदालत (धारा १४४) को प्रभावकारी प्रयोग र वैकल्पिक उपचारको सन्तुलनले रिट न्यायलाई छरितो बनाउँछ ।',
    },
    rubric: [
      ['Accurately contrasted all five writs (Habeas, Mandamus, Prohibition, Certiorari, Quo Warranto).', 'पाँचै रिटको सटीक कार्यक्षेत्र र भेद स्पष्ट पारिएको ।'],
      ['Explained PIL standing plus Alternative Remedy rule and its jurisdiction/natural-justice exceptions.', 'PIL हकदैया तथा वैकल्पिक उपचार र त्यसका अपवाद उल्लेख गरिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2244',
    subject: 'Linguistic Federalism & Administration',
    marks: 5,
    sourceTitle: 'Constitution Art. 7, 287 & Language Commission Recommendations',
    sourcePath: FED_PDF,
    en: {
      title: 'Multilingual Public Administration (Art. 7) vs Monolingual Legal Drafting Habits',
      question:
        'Article 7(2) allows provinces to adopt majority regional languages alongside Nepali as official languages, yet Bagmati’s Nepal Bhasa/Tamang move faced delays and local forms remain strictly Nepali. Analyze multilingual implementation hurdles.',
      introduction:
        'Inclusive federalism means rural mothers and minority elders understand official summons, land deeds, and citizen charters in languages they speak.',
      sections: [
        [
          '1. Implementation Bottlenecks Under Art. 7(2)',
          'Following **Language Commission (Art. 287)** recommendations, provinces began adopting **Maithili, Bhojpuri, Tharu, Tamang, Limbu, Nepal Bhasa, Magar, Doteli**, etc., yet lack standardized **legal glossaries, Unicode Devanagari/Ranjana keyboards, and bilingual administrative clerks**, sparking operational paralysis.',
        ],
        [
          '2. Practical Bilingual Rollout',
          'Prioritize **audio/visual IVR and oral interpreters** at Ward, Malpot, and District Court helpdesks immediately; launch machine-verified standardized legal dictionaries for top provincial languages; and offer **language-proficiency bonus incentives** for civil servants serving minority-language zones.',
        ],
      ],
      conclusion:
        'Standardized glossaries, ward interpreters, and multilingual digital portals convert Art. 7 from symbolic pride into accessible citizen service.',
    },
    ne: {
      title: 'बहुभाषिक सरकारी कामकाज (धारा ७) र एकल–भाषी प्रशासनिक अभ्यासबीचको खाडल',
      question:
        'धारा ७(२) र भाषा आयोगको सिफारिसअनुसार प्रदेशमा मातृभाषा सरकारी कामकाजमा प्रयोग गर्ने निर्णय भए पनि व्यावहारिक कार्यान्वयन सुस्त छ । अवरोध र समाधान लेख्नुहोस् ।',
      introduction:
        'नागरिकले बुझ्ने भाषामा सेवा, न्याय र सूचना पाउनु समावेशी सङ्घीयताको आधारभूत कसी हो ।',
      sections: [
        [
          '१. कार्यान्वयनका अवरोध',
          'कानुनी पारिभाषिक शब्दकोशको अभाव, कर्मचारीमा बहुभाषी दक्षता नहुनु र डिजिटल प्रणाली युनिकोड/अन्य लिपिमा अद्यावधिक नहुनु मुख्य बाधा हुन् ।',
        ],
        [
          '२. व्यावहारिक निकास',
          'वडा, मालपोत र अदालतमा दोभाषे सहायता कक्ष राख्ने, भाषा आयोगबाट मानक कानुनी शब्दकोश निर्माण गर्ने र प्रादेशिक भाषा सिक्ने कर्मचारीलाई प्रोत्साहन भत्ता दिने ।',
        ],
      ],
      conclusion:
        'मानक शब्दकोश, दोभाषे सेवा र डिजिटल पोर्टलले धारा ७ को बहुभाषिक मर्मलाई जीवन्त बनाउँछ ।',
    },
    rubric: [
      ['Linked Art. 7(2) and Art. 287 Language Commission rollouts to glossary/staffing bottlenecks.', 'धारा ७(२), भाषा आयोग र शब्दकोश/जनशक्ति अभाव स्पष्ट पारिएको ।'],
      ['Proposed ward interpreters, standardized legal glossaries, and bilingual clerk incentives.', 'दोभाषे कक्ष, मानक शब्दकोश र कर्मचारी प्रोत्साहन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2245',
    subject: 'Parliamentary Financial Scrutiny',
    marks: 5,
    sourceTitle: 'Constitution Art. 115–124 & Financial Accountability Act 2076',
    sourcePath: PF_PDF,
    en: {
      title: 'Parliamentary Oversight Over Contingency Funds, Off-Budget Funds & Supplementary Budgets',
      question:
        'Under Arts. 115–124, no tax is levied or Consolidated Fund spent without law—yet ballooning off-budget revolving funds (*Abhibhajya Kosh*) and opaque *Virements* (*Rakamantar*) weaken legislative control of the purse. Propose strict oversight reforms.',
      introduction:
        'Democratic legitimacy rests on Parliament controlling *every* rupee raised in the state’s name, not just headline Red Book totals.',
      sections: [
        [
          '1. Evasion of Legislative Scrutiny',
          'Ministries bypass parliamentary debate by parking surpluses inside autonomous **board/committee off-budget funds**, transferring billions mid-year through opaque MoF **budget *Rakamantar*** away from voted projects, and rushing *Vote on Account* (*Peshki Kharcha*) approvals.',
        ],
        [
          '2. Restoring Power of the Purse',
          'Mandate annual consolidation of **all statutory off-budget funds** into Budget Annexes under **Art. 116–124**, cap unapproved *Rakamantar* transfers strictly at **10% per head** with mandatory Finance Committee quarterly tabling, and publish live *Sanchit Kosh* execution telemetry.',
        ],
      ],
      conclusion:
        'Consolidating off-budget funds and capping mid-year *Rakamantar* shifts restores authentic parliamentary control over public finance.',
    },
    ne: {
      title: 'आकस्मिक कोष, बजेट–बाहिरका कोष र रकमान्तरमाथि संसदीय वित्तीय नियन्त्रण',
      question:
        'धारा ११५–१२४ ले संसद्को स्वीकृतिबिना खर्च निषेध गरे पनि बजेट–बाहिरका कोष र जथाभावी रकमान्तरले संसदीय नियन्त्रण कमजोर पारेका छन् । सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'करदाताको हरेक रुपैयाँमाथि जनप्रतिनिधिमूलक संसद्को निगरानी लोकतान्त्रिक वित्तीय शासनको प्राण हो ।',
      sections: [
        [
          '१. संसदीय छड्के रकमान्तर र छुट्टै कोष समस्या',
          'विभिन्न बोर्ड/समितिका कोषमा रकम थन्क्याइँदा र वर्षको बीचमा मनपरी **रकमान्तर (Virement)** गरिँदा संसद्ले पास गरेको रातो किताबको मर्म मर्दछ ।',
        ],
        [
          '२. नियन्त्रण सुधार',
          'सबै कोषलाई वार्षिक बजेट अनुसूचीमा समेट्ने, अनियन्त्रित **रकमान्तरमा १०% सीमा** तोकी त्रैमासिक प्रतिवेदन अर्थ समितिमा पेस गर्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बजेट–बाहिरका कोषको एकीकरण र रकमान्तर सीमाले संसद्को "ढुकुटीमाथिको अधिकार" पुनर्स्थापित गर्दछ ।',
    },
    rubric: [
      ['Exposed off-budget committee funds and mid-year Rakamantar eroding Art. 115–124 control.', 'बजेट–बाहिरका कोष र मनपरी रकमान्तर समस्या औँल्याइएको ।'],
      ['Proposed annex disclosure, 10% Rakamantar caps, and quarterly Finance Committee tabling.', 'बजेट अनुसूची एकीकरण र १०% रकमान्तर सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2246',
    subject: 'Civil Service Federalization',
    marks: 5,
    sourceTitle: 'Constitution Art. 302 & Employee Adjustment Act 2075',
    sourcePath: CS_PDF,
    en: {
      title: 'Article 302 Civil Service Adjustment (*Karmachari Samayojan*) Unresolved Friction & Career Parity',
      question:
        'Nearly a decade after federalization, civil servants adjusted to provincial and local tiers under Art. 302 remain trapped in litigation over blocked inter-tier promotions and federal return petitions. Suggest equitable closure.',
      introduction:
        'Demotivated adjusted civil servants at municipalities cannot deliver strong local governance until career stagnation is cured legally.',
      sections: [
        [
          '1. Root Causes of Samayojan Grievances',
          'Hasty **Adjustment Act 2075** execution split unified cadres prematurely before passing the **Federal Civil Service Act**—creating dead-end promotional ceilings for local-adjusted clerks while Kathmandu retained plum foreign scholarships and fast-track federal promotions.',
        ],
        [
          '2. Career-Mobility Bridge Without Reversing Federalism',
          'Enact unified national **Minimum Service Standards** opening **fair vertical promotion ladders** up to Provincial Secretary/CAO within provinces plus **merit-based cross-tier lateral competition quotas (e.g., 10–15%)** so capable local officers advance cleanly without abandoning rural service.',
        ],
      ],
      conclusion:
        'Transparent career bridges and cross-tier merit mobility heal *Samayojan* resentment while keeping skilled staff inside provinces and municipalities.',
    },
    ne: {
      title: 'धारा ३०२ कर्मचारी समायोजनको अधुरो विवाद र वृत्ति विकास समानता समाधान',
      question:
        'समायोजन ऐन २०७५ अन्तर्गत प्रदेश र स्थानीय तहमा खटिएका कर्मचारीको बढुवा र अन्तर–तह सरुवा अवरुद्ध हुँदा मुद्दामामिला र असन्तुष्टि कायमै छ । न्यायपूर्ण समाधान लेख्नुहोस् ।',
      introduction:
        'सङ्घीयताको अग्रमोर्चामा रहेका प्रदेश र स्थानीय कर्मचारीको मनोबल जोगाउन वृत्ति विकासको अवरोध खोल्नु अपरिहार्य छ ।',
      sections: [
        [
          '१. असन्तुष्टिका कारण',
          'सङ्घीय निजामती ऐन नबन्दै समायोजन गरिँदा स्थानीय तहमा गएका कर्मचारीको माथिल्लो बढुवा ढोका र वैदेशिक अवसर बन्दजस्तै रह्यो ।',
        ],
        [
          '२. व्यावहारिक निकास',
          'एकीकृत राष्ट्रिय सेवा मापदण्ड बनाई प्रदेश–स्थानीय तहमै उच्च पदमा बढुवा बाटो खोल्ने र योग्यतामा आधारित **आन्तरिक/अन्तर–तह प्रतिस्पर्धा कोटा** सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट वृत्ति पथ र अन्तर–तह प्रतिस्पर्धाले समायोजन विवाद सुल्झाई स्थानीय प्रशासन सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed dead-end local promotion ceilings created by passing Adjustment Act before Federal Civil Service Act.', 'ऐनअघि समायोजन गर्दा अवरुद्ध बढुवा र अवसर असमानता औँल्याइएको ।'],
      ['Proposed provincial promotion ladders plus merit cross-tier competitive mobility.', 'प्रदेश–स्थानीय वृत्ति पथ र अन्तर–तह योग्यता प्रतिस्पर्धा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2247',
    subject: 'Electoral Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 245–247 & Art. 286 Constituency Delimitation',
    sourcePath: CONST_PDF,
    en: {
      title: 'Election Commission Independence (Art. 245), Boundary Delimitation (Art. 286) & Fixed Poll Calendars',
      question:
        'Critics argue Nepal’s Election Commission lacks statutory authority to fix election dates autonomously without Cabinet bargaining—distorting by-elections and incumbency fairness. Evaluate reform priorities.',
      introduction:
        'Electoral integrity requires predictable legal calendars and impartial boundary rules insulated from ruling-coalition convenience.',
      sections: [
        [
          '1. Date-Setting & Budgetary Vulnerability',
          'Unlike India’s EC announcing polls independently, Nepal’s statutes require the Cabinet to declare election dates after "consulting" the Commission—enabling incumbent parties to stall local/by-elections strategically; furthermore, EC depends on Finance Ministry clearance for procurement budgets.',
        ],
        [
          '2. Institutional Insulation & 20-Year Delimitation Sync',
          'Amend electoral acts to lock **statutory automatic poll windows** (60 days prior to term expiry) empowering the Commission to notify schedules directly; charge essential election budgets to Consolidated Fund accountability; and prepare transparent **20-year Art. 286 constituency delimitation** criteria honoring equal-vote population ratios alongside geography.',
        ],
      ],
      conclusion:
        'Statutory fixed poll schedules and independent EC budget/date authority insulate democratic turnovers from partisan timing tricks.',
    },
    ne: {
      title: 'निर्वाचन आयोगको स्वायत्तता (धारा २४५), क्षेत्र निर्धारण (धारा २८६) र निश्चित निर्वाचन पात्रो',
      question:
        'सरकारको तजबिजमा निर्वाचन मिति तोकिने र बजेट निर्भरता रहने व्यवस्थाले निर्वाचन आयोगको निष्पक्षतामा प्रश्न उठ्ने गरेको छ । सुधारका प्राथमिकता लेख्नुहोस् ।',
      introduction:
        'निष्पक्ष आवधिक निर्वाचनका लागि मिति निर्धारण र प्रशासनिक तयारी सत्तासीन दलको अनुकूलताबाट मुक्त हुनुपर्दछ ।',
      sections: [
        [
          '१. मिति र बजेटमा कार्यपालिकी निर्भरता',
          'ऐनले आयोगको परामर्शमा सरकारले मिति तोक्ने व्यवस्था गर्दा उपनिर्वाचन वा स्थानीय निर्वाचन सार्ने/ढिलाउने राजनीतिक दाउपेच चल्ने गर्दछ ।',
        ],
        [
          '२. कानुनी स्वायत्तता सुधार',
          'एकीकृत निर्वाचन ऐनमार्फत **आयोग स्वयम्ले मिति तोक्ने निश्चित पात्रो**, सञ्चित कोषबाट वित्तीय स्वायत्तता र धारा २८६ अनुसार वस्तुनिष्ठ २०–वर्षे जनसङ्ख्या–भूगोल सन्तुलित क्षेत्र निर्धारण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निश्चित निर्वाचन पात्रो र आयोगको वित्तीय–निर्णायक स्वायत्तताले लोकतान्त्रिक प्रतिस्पर्धालाई निष्पक्ष बनाउँछ ।',
    },
    rubric: [
      ['Pinpointed executive date-declaration leverage and MoF budget dependence flaws.', 'सरकारी मिति निर्धारण र बजेट निर्भरताको कमजोरी औँल्याइएको ।'],
      ['Recommended statutory auto-calendars granting EC scheduling authority and Art. 286 parity.', 'आयोगलाई मिति तोक्ने कानुनी अधिकार र निश्चित पात्रो सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2248',
    subject: 'Constitutional Inclusion Commissions',
    marks: 5,
    sourceTitle: 'Constitution Parts 23–25 (Art. 252–257)',
    sourcePath: CONST_PDF,
    en: {
      title: 'National Women Commission (Art. 252) & Dalit Commission (Art. 255): Beyond Advisory Reports',
      question:
        'While the National Women and Dalit Commissions hold full constitutional status, their recommendations on gender-based violence and caste impunity routinely collect dust without enforcement power. How can their impact be elevated?',
      introduction:
        'Constitutional elevation fails marginalized women and Dalits if commissions lack investigative muscle, regional reach, and binding follow-up.',
      sections: [
        [
          '1. Advisory Powerlessness vs Ground Realities',
          'Both Commissions lack provincial offices across remote districts, suffer chronic budget/staff constraints, and hold purely **recommendatory authority**—forcing rural victims of domestic violence or *Chhaupadi*/untouchability to rely on slow local police.',
        ],
        [
          '2. Enforcement, Legal-Aid & Parliamentary Teeth',
          'Grant statutory **subpoena and joint-investigation observer powers** at district police Women/Dalit Desks; require Ministries and local units to table **written Action-Taken Reports within 60 days** on Commission directives; and embed toll-free **1145 GBV helpline** fast-track legal-aid coordination across all 7 provinces.',
        ],
      ],
      conclusion:
        'Subpoena powers, provincial mobile desks, and mandatory 60-day executive response duties transform advisory commissions into effective rights defenders.',
    },
    ne: {
      title: 'राष्ट्रिय महिला आयोग (धारा २५२) र दलित आयोग (धारा २५५): सिफारिसमुखी भूमिकाबाट प्रभावकारी न्याय',
      question:
        'संवैधानिक हैसियत पाए पनि महिला र दलित आयोगका सिफारिसहरू कार्यान्वयन नहुँदा हिंसा र जातीय विभेद घट्न सकेको छैन । प्रभावकारिता बढाउने उपाय लेख्नुहोस् ।',
      introduction:
        'सीमान्तकृत समुदायको न्यायका लागि आयोगहरू केवल प्रतिवेदन बुझाउने निकायबाट सशक्त अनुगमन र कारबाही संयन्त्र बन्नुपर्दछ ।',
      sections: [
        [
          '१. विद्यमान सीमितता',
          'प्रदेश कार्यालय र पर्याप्त प्राविधिक जनशक्तिको अभाव तथा बाध्यकारी कारबाहीको अधिकार नहुँदा पीडितले तत्काल राहत पाउन सकेका छैनन् ।',
        ],
        [
          '२. सशक्तीकरण सुधार',
          'प्रहरी अनुसन्धानमा **संयुक्त पर्यवेक्षण र प्रमाण झिकाउने अधिकार**, आयोगका निर्देशनमा निकायहरूले **६० दिनभित्र अनिवार्य कार्यान्वयन जवाफ** दिनुपर्ने नियम तथा ११४५ हेल्पलाइनको सातै प्रदेश विस्तार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '६० दिने बाध्यकारी जवाफदेहिता र प्रादेशिक पहुँचले महिला तथा दलित आयोगलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Highlighted purely advisory limits and absence of provincial victim-reach desks.', 'सिफारिसमुखी सीमा र प्रादेशिक कार्यालय अभाव औँल्याइएको ।'],
      ['Proposed subpoena/observer powers, 60-day Action-Taken rules, and regional helpline hubs.', 'प्रमाण झिकाउने अधिकार, ६० दिने जवाफ बाध्यता र प्रादेशिक हेल्पलाइन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2249',
    subject: 'Identity Commissions & Social Cohesion',
    marks: 5,
    sourceTitle: 'Constitution Part 27 (Art. 261–265)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Indigenous, Madhesi, Tharu & Muslim Commissions (Art. 261–265): Shifting From Patronage to Empirical Policy',
      question:
        'Ahead of the mandatory ten-year constitutional review under Art. 265, evaluate how Nepal’s identity commissions can avoid narrow patronage roles and contribute rigorous socio-economic policy data.',
      introduction:
        'Identity commissions retain democratic legitimacy only when rigorous research on marginalized gaps replaces partisan political appointments.',
      sections: [
        [
          '1. Overlap & Patronage Critique',
          'Seven separate commissions operate out of Kathmandu with overlapping awareness mandates, thin empirical budgets, and partisan Constitutional Council nominations—fueling public skepticism ahead of **Art. 265 ten-year review**.',
        ],
        [
          '2. Evidence-Driven Consolidation & Impact Audits',
          'Pivot mandates toward producing authoritative **disaggregated socio-economic/education/landless scorecards** guiding federal/provincial budgets, scrutinize public procurement and scholarship targeting objectively, and consider **shared administrative/provincial hubs** cutting administrative overhead while sharpening specialized advocacy.',
        ],
      ],
      conclusion:
        'Disaggregated empirical audits and shared regional secretariats maximize protection for Janajati, Madhesi, Tharu, and Muslim communities cleanly.',
    },
    ne: {
      title: 'आदिवासी जनजाति, मधेसी, थारु र मुस्लिम आयोग (धारा २६१–२६५): तथ्यमा आधारित नीतिगत भूमिका',
      question:
        'धारा २६५ को १०–वर्षे पुनरावलोकनको सन्दर्भमा यी पहिचान आयोगहरूलाई दलीय भर्ती केन्द्रबाट माथि उठाई प्रभावकारी नीतिगत संस्था कसरी बनाउने ?',
      introduction:
        'आयोगहरूको सार्थकता केवल गोष्ठीमा होइन, लक्षित समुदायको वास्तविक शिक्षा, स्वास्थ्य र रोजगारी अवस्था सुधार गर्ने तथ्याङ्कमा निर्भर हुन्छ ।',
      sections: [
        [
          '१. दोहोरोपन र दलीय नियुक्तिको आलोचना',
          'काठमाडौँकेन्द्रित दोहोरिएका कार्यक्रम र दलीय भागबन्डाका कारण बजेटको तुलनामा लक्षित समुदायमा ठोस नतिजा कम देखिएको छ ।',
        ],
        [
          '२. तथ्य–आधारित सुधार र साझा सचिवालय',
          'वार्षिक **खण्डीकृत सामाजिक–आर्थिक स्कोरकार्ड** तयार पारी बजेट र छात्रवृत्ति लक्षित गर्ने, योग्यता–मापदण्डबाट पदाधिकारी छान्ने र प्रदेशमा साझा क्षेत्रीय सचिवालयबाट खर्च मितव्ययी बनाउने ।',
        ],
      ],
      conclusion:
        'योग्यतामा आधारित नियुक्ति र खण्डीकृत तथ्याङ्क विश्लेषणले धारा २६५ को पुनरावलोकनलाई सार्थक बनाउँछ ।',
    },
    rubric: [
      ['Critiqued partisan appointments, Kathmandu concentration, and Art. 265 review pressures.', 'दलीय नियुक्ति, दोहोरोपन र धारा २६५ पुनरावलोकन सन्दर्भ स्पष्ट पारिएको ।'],
      ['Recommended disaggregated data scorecards and shared regional administrative secretariats.', 'खण्डीकृत तथ्याङ्क स्कोरकार्ड र साझा प्रादेशिक सचिवालय सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2250',
    subject: 'Prosecutorial Independence & Rule of Law',
    marks: 10,
    sourceTitle: 'Constitution Art. 157–158 & Criminal Procedure Code Sec. 116',
    sourcePath: CONST_PDF,
    en: {
      title: 'Attorney General’s Prosecutorial Independence (Art. 158) vs Political Case Withdrawals (*Mudda Firta*)',
      question:
        'Under Art. 157–158, the Attorney General serves simultaneously as the Prime Minister’s chief legal advisor and Nepal’s supreme public prosecutor—creating tension whenever Cabinets move to withdraw criminal cases (*Mudda Firta*) against allies. Analyze safeguards.',
      introduction:
        'Dual loyalty as government legal counsel and independent criminal prosecutor puts intense pressure on the rule of law.',
      sections: [
        [
          '1. Constitutional Tension in Dual Roles',
          'Appointed at the Prime Minister’s pleasure under **Art. 157**, the Attorney General represents executive legality yet also controls **Art. 158 prosecutorial discretion** across all non-CIAA criminal courts—tempting partisan interference during coalition negotiations.',
        ],
        [
          '2. Abuse of Case Withdrawals (*Mudda Firta*)',
          'Successive governments attempted mass criminal withdrawals or ordinances freeing political cadres on murder, arson, and public-property charges—violating victim equality (**Art. 18 & 21**) until blocked repeatedly by the **Supreme Court** and **Sec. 116 of the Criminal Procedure Code 2074**.',
        ],
        [
          '3. Statutory Guardrails & Victim Consent',
          'Strictly enforce **Sec. 116 negative lists** banning withdrawals in heinous, corruption, torture, and victim-opposed cases; require **reasoned court approval** verifying genuine public interest rather than political deals.',
        ],
        [
          '4. Institutional Reform: Independent Director of Public Prosecutions (DPP)',
          'Establish a tenured career **Director of Public Prosecutions (DPP)** insulated inside the AG Secretariat handling routine criminal decisions independently while the AG focuses on constitutional/cabinet counsel.',
        ],
      ],
      conclusion:
        'Strictly enforcing Sec. 116 non-withdrawal lists and insulating career prosecutors under a tenured DPP safeguard criminal justice impartiality.',
    },
    ne: {
      title: 'महान्यायाधिवक्ताको अभियोजन स्वतन्त्रता (धारा १५८) र राजनीतिक "मुद्दा फिर्ता" (Mudda Firta) विवाद',
      question:
        'महान्यायाधिवक्ता सरकारको कानुनी सल्लाहकार र प्रमुख अभियोजनकर्ता दुवै हुँदा राजनीतिक दबाबमा "मुद्दा फिर्ता" लिने विकृति देखिन्छ । संवैधानिक सन्तुलन उपाय लेख्नुहोस् ।',
      introduction:
        'गठबन्धन राजनीतिमा फौजदारी मुद्दा फिर्ता लिने प्रवृत्तिले पीडितको न्याय र विधिको शासनमाथि गम्भीर चोट पुर्‍याउँछ ।',
      sections: [
        [
          '१. दोहोरो भूमिकाको द्वन्द्व',
          'धारा १५७ अनुसार प्रधानमन्त्रीको सिफारिसमा नियुक्त महान्यायाधिवक्ताले एकातिर सरकार बचाउने र अर्कातिर धारा १५८ अन्तर्गत निष्पक्ष अभियोजन गर्ने दोहोरो दबाब झेल्छन् ।',
        ],
        [
          '२. मुद्दा फिर्ता दुरुपयोग र दफा ११६ सीमा',
          'राजनीतिक सौदाबाजीमा जघन्य अपराधका मुद्दा फिर्ता लिने प्रयासलाई सर्वोच्च अदालत र **मुलुकी फौजदारी कार्यविधि संहिताको दफा ११६** ले गम्भीर अपराध र पीडितको असहमतिमा कडा रोक लगाएको छ ।',
        ],
        [
          '३. स्वतन्त्र अभियोजन निर्देशक (DPP) सुधार',
          'नियमित फौजदारी अभियोजन निर्णयलाई राजनीतिक हस्तक्षेपबाट मुक्त गर्न स्थायी सेवाको **स्वतन्त्र अभियोजन निर्देशक (DPP)** व्यवस्था र अदालतको सकारण स्वीकृति अनिवार्य गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'दफा ११६ को कडाइ र स्थायी अभियोजन निर्देशक प्रणालीले फौजदारी न्यायलाई दलीय सौदाबाजीबाट जोगाउँछ ।',
    },
    rubric: [
      ['Identified AG dual-role conflict alongside Sec. 116 non-withdrawal criminal limits.', 'महान्यायाधिवक्ताको दोहोरो भूमिका र दफा ११६ को मुद्दा फिर्ता सीमा स्पष्ट पारिएको ।'],
      ['Proposed tenured career DPP insulation and victim-consent judicial checks.', 'स्वतन्त्र अभियोजन निर्देशक (DPP) र पीडित–सहमति न्यायिक जाँच सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2251',
    subject: 'Human Rights & Labor Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 29 & Bonded Labor Rehabilitation Reports',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right Against Exploitation (Art. 29) & Residual *Haruwa-Charuwa*, *Kamaiya* & *Kamlari* Rehabilitation Gaps',
      question:
        'Despite constitutional bans on forced labor (Art. 29) and official emancipation declarations, hundreds of freed *Kamaiya*, *Kamlari*, *Haliya*, and *Haruwa-Charuwa* families in western and eastern Terai still lack land titles and sustainable incomes. Diagnose governance gaps.',
      introduction:
        'Formal legal emancipation without land, credit, and vocational security merely replaces feudal bondage with urban debt precarity.',
      sections: [
        [
          '1. Implementation Failures After Emancipation',
          'Incomplete beneficiary ID cards, disputed public land (*Ailani*) allocations delayed across overlapping Landless Commissions, usurious *Meterbyaj* re-enslavement, and unfulfilled housing/education grants leave second-generation freed families trapped in brick kilns and hazardous debt.',
        ],
        [
          '2. Integrated Local Rehabilitation Action',
          'Empower **Municipalities under LGOA** to complete biometric *Haruwa-Charuwa* verification within 12 months, grant joint **husband-wife *Lalpurja* land titles**, bundle zero-collateral cooperative/agri-enterprise seed capital, and enforce mandatory school scholarships for emancipated youth.',
        ],
      ],
      conclusion:
        'Municipal biometric verification, joint land titles, and debt-free skill enterprise finally fulfill Art. 29 freedom in lived reality.',
    },
    ne: {
      title: 'शोषणविरुद्धको हक (धारा २९) र मुक्त कमैया, कमलरी, हलिया तथा हरुवा–चरुवा पुनर्स्थापना खाडल',
      question:
        'बाँधुवा श्रम मुक्तिको घोषणा र धारा २९ को व्यवस्थापछि पनि तराई–पहाडका हजारौँ हरुवा–चरुवा, हलिया र मुक्त कमैया परिवार अझै जग्गाविहीन र ऋणपासोमा छन् । प्रशासनिक कमजोरी र समाधान लेख्नुहोस् ।',
      introduction:
        'जग्गा, सीप र शिक्षाबिनाको कागजी मुक्तिको घोषणाले गरिब श्रमिकलाई पुरानो सामन्ती बन्धनबाट मिटरब्याज र इँटाभट्टाको नयाँ पासोमा धकेल्दछ ।',
      sections: [
        [
          '१. अधुरो पुनर्स्थापनाका कारण',
          'छुटेका परिवारको परिचयपत्र वितरण नहुनु, ऐलानी जग्गा वितरण आयोगहरू बारम्बार विघटन हुनु र सहुलियत कर्जा नपाउँदा पुनः ऋणमा फस्नु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. स्थानीय तहकेन्द्रित समाधान',
          'पालिकाबाट डिजिटल प्रमाणीकरण पूरा गरी **संयुक्त लालपुर्जा**, बालबालिकालाई आवासीय शिक्षा, र बिनाधितो कृषि/सीप बीउ–पुँजी एकीकृत रूपमा उपलब्ध गराउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संयुक्त लालपुर्जा, निःशुल्क शिक्षा र सहुलियत उद्यमशीलताले मात्र धारा २९ को पूर्ण मुक्ति सम्भव तुल्याउँछ ।',
    },
    rubric: [
      ['Diagnosed ID-card omissions, dissolved land commissions, and Meterbyaj relapse risks.', 'अधुरो परिचयपत्र, जग्गा आयोग अस्थिरता र मिटरब्याज पुनरावृत्ति औँल्याइएको ।'],
      ['Proposed municipal verification, joint Lalpurja titles, and bundled youth skills/credit.', 'पालिका प्रमाणीकरण, संयुक्त लालपुर्जा र सीप–पुँजी प्याकेज सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2252',
    subject: 'Urban Law & Property Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 17(2)(f), Art. 37 & LGOA 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Freedom of Residence (Art. 17(2)(f)) vs Riverbank *Sukumbasi* Encroachment & Humane Relocation',
      question:
        'Rapid rural-to-urban migration swells informal settlements along Kathmandu and Terai river floodplains—triggering clashes between bulldozing municipal police and protesters citing Housing Rights (Art. 37). Balance urban river safety with constitutional due process.',
      introduction:
        'Allowing unregulated floodplain squatting invites fatal floods, yet midnight bulldozing violates human dignity and constitutional housing safeguards.',
      sections: [
        [
          '1. Constitutional Bounds: Movement vs Public Riverbank Rights',
          '**Art. 17(2)(f)** guarantees freedom to reside lawfully anywhere—not a license to occupy floodplains, wetlands, or road rights-of-way (*Sarkari Parti*). Conversely, **Art. 37** prohibits arbitrary evictions that throw genuine landless poor onto streets without prior verification and humane alternatives.',
        ],
        [
          '2. Two-Track Scientific Relocation Strategy',
          'Conduct biometric **Genuine Landless vs Speculator (*Hukumbaasi*) Audits** matching national land registries; evict commercial speculators firmly under due notice while relocating genuinely landless urban poor into **dignified municipal rental/cooperative housing flats** tied to livelihoods before clearing flood zones.',
        ],
      ],
      conclusion:
        'Registry-backed speculator audits paired with dignified rental relocation clear dangerous riverbanks humanely and lawfully.',
    },
    ne: {
      title: 'बसोबासको स्वतन्त्रता (धारा १७(२)(च)), नदी किनार अतिक्रमण र मानवीय स्थानान्तरण',
      question:
        'नदी किनारका अव्यवस्थित बस्ती हटाउन खोज्दा आवासको हक (धारा ३७) का नाममा र डोजर प्रयोगमा टकराव बढेको छ । कानुनी सुरक्षा र नदी संरक्षणबीच सन्तुलन कसरी मिलाउने ?',
      introduction:
        'बाढी जोखिमयुक्त नदी उकास क्षेत्र सुरक्षित राख्नु र वास्तविक भूमिहीनको बाँच्ने हक जोगाउनु सहरी सुशासनको दोहोरो दायित्व हो ।',
      sections: [
        [
          '१. कानुनी सीमा: बसोबासको हक बनाम सार्वजनिक नदी किनार',
          'धारा १७(२)(च) ले देशभर वैध बसोबास गर्न दिए पनि सरकारी नदी/सडक मिच्ने हक दिँदैन; तर धारा ३७ अनुसार वास्तविक भूमिहीनलाई विकल्पबिना रातारात उठाउन मिल्दैन ।',
        ],
        [
          '२. दोहोरो छानबिन र ससम्मान स्थानान्तरण',
          'मालपोत अभिलेख भिडाई **वास्तविक सुकुम्बासी र हुकुमबासी (व्यापारी) छुट्याउने**, अतिक्रमणकारीमाथि कडाइ गर्ने र वास्तविक भूमिहीनलाई **पालिकाको सहुलियत अपार्टमेन्ट/भाडा आवासमा** सारेर मात्र नदी करिडोर खाली गर्ने ।',
        ],
      ],
      conclusion:
        'अभिलेखमा आधारित वर्गीकरण र ससम्मान वैकल्पिक आवासले सहरी नदी सुरक्षा र मानव अधिकार दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished Art. 17(2)(f) lawful residence from river encroachment alongside Art. 37 dignity.', 'वैध बसोबास र नदी अतिक्रमणको भेद तथा धारा ३७ मर्यादा स्पष्ट पारिएको ।'],
      ['Proposed land-registry audit separating speculators from genuinely landless rental housing.', 'वास्तविक सुकुम्बासी र अतिक्रमणकारी छुट्याई वैकल्पिक आवास सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2253',
    subject: 'Social Justice & Inclusive Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 42 & Proportional Representation Jurisprudence',
    sourcePath: CONST_PDF,
    en: {
      title: 'Right to Social Justice (Art. 42): Proportional Inclusion Across State Organs vs Elite Capture',
      question:
        'Article 42 entitles socially backward groups to participation in state structures on the principle of proportional inclusion—yet closed PR party lists and political appointments routinely favor affluent elites and spouses. Critically examine and propose reforms.',
      introduction:
        'Proportional inclusion (*Samanupatik Samaveshikaran*) fails transformative justice when procedural quotas get captured by wealthy urban elites.',
      sections: [
        [
          '1. Constitutional Vision of Article 42',
          'Unlike narrow administrative reservations, **Art. 42** applies horizontally across **all organs of the state**—Parliament, Cabinet, Diplomacy, Judiciary, Security Forces, and Commissions—aiming to dismantle centuries of exclusionary state capture.',
        ],
        [
          '2. Distortion Via Elite Capture & Closed Lists',
          'Party bosses exploit the **110-seat PR closed-list system** and Constitutional/diplomatic appointments to reward tycoons, spouses, and loyalists within marginalized labels—leaving genuinely poor Terai Dalits, Karnali women, and remote Janajatis still unrepresented.',
        ],
        [
          '3. Structural Reforms: Means-Testing & Open Primaries',
          'Introduce transparent **socio-economic / "Creamy-Layer" exclusion thresholds** prioritizing first-generation rural/public-school beneficiaries within each constitutional cluster; mandate **open or rank-ordered intra-party primaries** preventing last-minute list reshuffling; and cap repeated family PR nominations.',
        ],
        [
          '4. Qualitative Empowerment Beyond Headcounts',
          'Pair numerical representation with **parliamentary research fellowships, mentorship, and decision-making committee chairs** so marginalized lawmakers shape national policy substantively.',
        ],
      ],
      conclusion:
        'Creamy-layer targeting, open intra-party primaries, and strict PR rotation restore Art. 42 from elite patronage to grassroots empowerment.',
    },
    ne: {
      title: 'सामाजिक न्यायको हक (धारा ४२): समानुपातिक समावेशीकरण बनाम अभिजात वर्गको कब्जा',
      question:
        'धारा ४२ ले राज्यका सबै निकायमा समानुपातिक समावेशी सहभागिता सुनिश्चित गरे पनि समानुपातिक सूची र नियुक्तिमा धनाढ्य तथा नेताका नातेदार हाबी भएको आलोचना छ । समस्या र सुधार लेख्नुहोस् ।',
      introduction:
        'समानुपातिक समावेशीकरणको उद्देश्य ऐतिहासिक रूपमा पछाडि पारिएका वास्तविक भुइँमान्छेलाई राज्यमा जोड्नु हो, न कि धनी वर्गको कोटा सुरक्षित गर्नु ।',
      sections: [
        [
          '१. धारा ४२ को फराकिलो दायरा',
          'यो हक निजामती मात्र नभई संसद्, मन्त्रिपरिषद्, कूटनीति, न्यायपालिका र सुरक्षा निकाय सबैमा लागू हुने समावेशी राज्य निर्माणको कडी हो ।',
        ],
        [
          '२. अभिजात कब्जा (Elite Capture) का विकृति',
          'बन्दसूची र राजनीतिक नियुक्तिमा दलका शीर्ष नेताले उद्योगपति र परिवारजनलाई क्लस्टरमा घुसाउँदा दुर्गम दलित र विपन्न महिला फेरि पनि वञ्चित भइरहेका छन् ।',
        ],
        [
          '३. सुधार: क्रिमी–लेयर र खुला प्राथमिक निर्वाचन',
          'प्रत्येक क्लस्टरभित्र आर्थिक–शैक्षिक रूपमा विपन्न र पहिलो पुस्तालाई प्राथमिकता दिने **सामाजिक–आर्थिक मापदण्ड**, दलभित्र **प्राथमिक निर्वाचन (Open Primary)** र समानुपातिक पदमा एक–पटकको सीमा लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्रिमी–लेयर छनोट र खुला आन्तरिक लोकतन्त्रले धारा ४२ लाई वास्तविक सीमान्तकृतको पहुँचमा पुर्‍याउँछ ।',
    },
    rubric: [
      ['Exposed party-list elite capture undermining Art. 42 horizontal inclusion goals.', 'बन्दसूची र नियुक्तिमा भएको अभिजात कब्जा समस्या विश्लेषण गरिएको ।'],
      ['Recommended socioeconomic creamy-layer criteria, intra-party primaries, and PR term caps.', 'क्रिमी–लेयर मापदण्ड, खुला आन्तरिक निर्वाचन र दोहोरिने सीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2254',
    subject: 'Local & Special Autonomy Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 56(5) & Art. 295(3) Special Areas',
    sourcePath: FED_PDF,
    en: {
      title: 'Constitutional Special, Protected & Autonomous Regions (Art. 56(5)): Unfulfilled Federalism Mandate',
      question:
        'Article 56(5) mandates creating Special (*Bishesh*), Protected (*Samrakshit*), and Autonomous (*Swayatta*) Regions under federal law for socio-cultural and marginalized uplift—yet almost a decade later zero such regions exist. Examine why and how to operationalize them.',
      introduction:
        'Sub-provincial special and autonomous regions were designed to protect micro-minorities lacking numerical majority inside big provinces.',
      sections: [
        [
          '1. Constitutional Intent & Nine-Year Inertia',
          'During constitution drafting, **Art. 56(5)** and **Art. 295(3)** promised asymmetric special zones for endangered groups (Raute, Chepang, Kusunda, Lepcha) and ultra-remote Himalayan corridors—yet successive Cabinets delayed enabling legislation fearing administrative complexity or rival regional demands.',
        ],
        [
          '2. Targeted Model Without Parallel Bureaucracy',
          'Operationalize **Protected & Special Regions** cleanly atop existing municipal clusters rather than inflating costly new tiers—vesting **tailored linguistic, cultural, pastoral, and compensatory-grant authorities** governed jointly with endangered community councils.',
        ],
      ],
      conclusion:
        'Overlaying special-purpose cultural and fiscal autonomy onto existing local units fulfills Art. 56(5) affordably without fragmenting the map.',
    },
    ne: {
      title: 'विशेष, संरक्षित र स्वायत्त क्षेत्र (धारा ५६(५)): कार्यान्वयन नभएको संवैधानिक प्रतिबद्धता',
      question:
        'धारा ५६(५) ले सामाजिक–सांस्कृतिक संरक्षणका लागि विशेष, संरक्षित र स्वायत्त क्षेत्र बनाउने व्यवस्था गरे पनि अझै कानुन बनेको छैन । कारण र व्यावहारिक खाका लेख्नुहोस् ।',
      introduction:
        'प्रदेश वा ठूला पालिकामा अल्पमतमा पर्ने अति–सीमान्तकृत समुदायको भाषा, संस्कृति र विकास जोगाउन विशेष क्षेत्रको परिकल्पना गरिएको हो ।',
      sections: [
        [
          '१. नौ वर्षदेखिको ढिलासुस्तीका कारण',
          'प्रशासनिक खर्च बढ्ने र थप जातीय विभाजन निम्तिन सक्ने राजनीतिक हिचकिचाहटले सङ्घीय कानुन बन्न सकेको छैन ।',
        ],
        [
          '२. खर्च नबढाई व्यावहारिक कार्यान्वयन',
          'नयाँ तह खडा नगरी मौजुदा वडा/पालिका समूहभित्रै चेपाङ, राउटे, लेप्चा वा दुर्गम हिमाली करिडोरका लागि **विशिष्ट सांस्कृतिक, भाषिक र विशेष अनुदान अधिकारसहितको संरक्षित क्षेत्र** घोषणा गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मौजुदा स्थानीय तहमै विशेष अनुदान र सांस्कृतिक स्वायत्तता जोडेर धारा ५६(५) सरल रूपमा लागू गर्न सकिन्छ ।',
    },
    rubric: [
      ['Explained Art. 56(5)/295(3) micro-minority intent and reasons for legislative delay.', 'धारा ५६(५) को उद्देश्य र कानुन नबन्नुका कारण स्पष्ट पारिएको ।'],
      ['Proposed zero-bloat overlays of cultural/compensatory autonomy onto existing local clusters.', 'नयाँ प्रशासनिक बोझबिना मौजुदा पालिकामै संरक्षित/विशेष अधिकार मोडल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2255',
    subject: 'Provincial Governance Friction',
    marks: 10,
    sourceTitle: 'Constitution Art. 162, Schedule 6 & Federal Restructuring Reviews',
    sourcePath: FED_PDF,
    en: {
      title: 'Provincial Executive Power (Art. 162) vs Persistent Federal Line-Agency Shadows (CDO & Divisions)',
      question:
        'Provincial Chief Ministers frequently complain of functioning like glorified mayors because federal ministries still operate shadow district agencies and command Chief District Officers (CDOs) over provincial law-and-order. Analyze structural fixes.',
      introduction:
        'Effective provinces require clear command over executive enforcement inside Schedule 6 jurisdictions rather than competing federal field shadows.',
      sections: [
        [
          '1. Constitutional Mandate Under Article 162 & Schedule 6',
          '**Article 162** vests provincial executive authority across **Schedule 6 exclusive powers** (provincial police, civil service, regional highways, land management, health, higher education) unequivocally in the Provincial Council of Ministers.',
        ],
        [
          '2. Parallel Federal Shadow Structures',
          'Unresolved federal **Police Integration**, retention of federal **District Administration Officers (CDOs)** answering solely to MoHA on routine local order, and re-created federal **project/water/forest field units** duplicate offices, waste administrative overhead, and sideline Provincial Secretariats.',
        ],
        [
          '3. Functional Dual-Reporting Solution for CDOs',
          'Retain CDOs purely on **federal citizenship, passport, border, and national security** under MoHA while mandating **dual statutory accountability to Provincial Home Ministries** on provincial peace, disaster coordination, and inter-district regulation—paired with finalizing Provincial Police transfers.',
        ],
        [
          '4. Shutting Duplicate Federal District Offices',
          'Abolish lingering federal district irrigation, road, and agriculture units on Schedule 6/8 schemes completely, transferring assets and engineers straight to provinces and municipalities.',
        ],
      ],
      conclusion:
        'Finalizing police devolution, dual-hatting CDO accountability, and shutting duplicate federal field offices empower genuine Art. 162 governance.',
    },
    ne: {
      title: 'प्रदेश कार्यकारिणी अधिकार (धारा १६२) र जिल्लामा सङ्घीय छाया संरचना (CDO र डिभिजन कार्यालय)',
      question:
        'प्रहरी समायोजन नहुनु, प्रजिअ सङ्घमातहत रहनु र सङ्घीय विकास डिभिजन कार्यालयहरू ब्युँताइनुले प्रदेश सरकारको अधिकार सङ्कुचित भएको छ । संरचनात्मक सुधार लेख्नुहोस् ।',
      introduction:
        'अनुसूची ६ को एकल अधिकार कार्यान्वयन गर्न प्रदेश कार्यपालिकामाथि समानान्तर सङ्घीय इकाइहरूको दोहोरोपन अन्त्य हुनैपर्दछ ।',
      sections: [
        [
          '१. धारा १६२ र समानान्तर छाया समस्या',
          'संविधानले प्रदेश शान्ति–सुरक्षा र क्षेत्रीय विकास प्रदेशलाई दिए पनि सङ्घीय मन्त्रालयका फिल्ड कार्यालय कायमै राख्दा दोहोरो खर्च र क्षेत्राधिकार टकराव बढेको छ ।',
        ],
        [
          '२. प्रजिअको दोहोरो जवाफदेहिता मोडल',
          'नागरिकता, राहदानी र सीमा सुरक्षामा सङ्घप्रति र प्रदेशस्तरीय शान्ति–सुरक्षा तथा विपद्मा **प्रदेश गृह मन्त्रालयप्रति कानुनी जवाफदेहिता** रहने दोहोरो मोडल र प्रहरी समायोजन तत्काल टुङ्ग्याउनुपर्दछ ।',
        ],
        [
          '३. दोहोरिएका सङ्घीय कार्यालय खारेजी',
          'प्रदेश र स्थानीय तहको अधिकार क्षेत्रभित्र पर्ने साना सिँचाइ, सडक र कृषि कार्यालयका सङ्घीय इकाइहरू पूर्णतः प्रदेश/पालिकामा हस्तान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रहरी समायोजन, प्रजिअको स्पष्ट समन्वय र दोहोरिएका डिभिजन खारेजीले प्रदेश सरकारलाई वास्तविक कार्यकारी बनाउँछ ।',
    },
    rubric: [
      ['Exposed duplicated federal field offices and pending Police/CDO tensions under Art. 162.', 'धारा १६२ विरुद्ध दोहोरिएका सङ्घीय कार्यालय र प्रहरी/प्रजिअ टकराव औँल्याइएको ।'],
      ['Proposed dual CDO accountability (federal citizenship vs provincial peace) plus shutting redundant units.', 'प्रजिअको स्पष्ट दोहोरो जवाफदेहिता र अनावश्यक फिल्ड इकाइ खारेजी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2256',
    subject: 'Fiscal Federalism & Subnational Debt',
    marks: 5,
    sourceTitle: 'Intergovernmental Fiscal Arrangement Act 2074 & NNRFC Borrowing Limits',
    sourcePath: PF_PDF,
    en: {
      title: 'Subnational Debt Rules & Guarding Against Hidden Municipal Bailout Moral Hazards',
      question:
        'Under the Intergovernmental Fiscal Management Act 2074 and NNRFC caps, provinces and municipalities may borrow within strict limits—yet unchecked arrears (*Bhuktani Baki*) and off-book contractor IOUs create silent debt risks. Propose fiscal discipline controls.',
      introduction:
        'Subnational borrowing unlocks urban water and bus-park infrastructure only when strict debt ceilings and anti-bailout rules block reckless deficits.',
      sections: [
        [
          '1. Statutory Borrowing Ceilings vs Hidden Arrears',
          'NNRFC caps annual internal borrowing at **12% of shared + internal revenue**, yet municipalities regularly create **hidden floating debt** by signing multi-year contracts far beyond budgets and stalling contractor payments past fiscal year-end (*Bhuktani Baki*).',
        ],
        [
          '2. Hard Budget Constraints & Creditworthiness',
          'Treat unpaid verified contractor arrears inside **SuTRA debt ceilings** automatically; bar federal bailouts (*"No Bailout Rule"*) for reckless local debt except statutory natural disasters; and require **independent credit ratings + revenue-escrow waterfalls** before approving any municipal infrastructure loan.',
        ],
      ],
      conclusion:
        'Accounting for hidden contractor arrears inside NNRFC ceilings and enforcing strict no-bailout rules safeguard macro-fiscal stability.',
    },
    ne: {
      title: 'प्रदेश तथा स्थानीय ऋण सीमा र लुकेको भुक्तानी बाँकी (नैतिक जोखिम) नियन्त्रण',
      question:
        'आन्तरिक ऋणमा NNRFC को १२% सीमा रहे पनि पालिकाहरूले बजेटबेगर ठेक्का लगाएर लुकेको उधारो (भुक्तानी बाँकी) सिर्जना गरिरहेका छन् । वित्तीय अनुशासन उपाय लेख्नुहोस् ।',
      introduction:
        'स्थानीय तहले उत्पादनशील पूर्वाधारमा ऋण लिनुअघि लुकेको बक्यौता र सङ्घीय बेलआउटको गलत अपेक्षामा कडाइ अनिवार्य छ ।',
      sections: [
        [
          '१. लुकेको ऋण (भुक्तानी बाँकी) समस्या',
          'स्रोत सुनिश्चितताबिना बहुवर्षीय ठेक्का लगाई ठेकेदारको बिल वर्षौँ रोक्नाले स्रेस्तामा नदेखिने खतरनाक ऋण भार थुप्रिन्छ ।',
        ],
        [
          '२. कडा वित्तीय अनुशासन नियम',
          'नतिरेको बक्यौतालाई **SuTRA ऋण सीमाभित्रै गणना गर्ने**, विपद्बाहेक सङ्घीय उद्धार (Bailout) नहुने कडा नियम लागू गर्ने र क्रेडिट रेटिङबिना ऋण रोक्ने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'ठेक्का बक्यौतालाई ऋण सीमामा जोड्ने र बेलआउट निषेधले समष्टिगत आर्थिक स्थायित्व सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Exposed off-book contractor arrears bypassing official 12% NNRFC borrowing ceilings.', '१२% सीमा छलेर थुप्रिने लुकेको ठेक्का बक्यौता जोखिम औँल्याइएको ।'],
      ['Mandated SuTRA arrears inclusion, No-Bailout rules, and credit-rated revenue escrows.', 'SuTRA बक्यौता गणना र नो–बेलआउट नियम सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2257',
    subject: 'National Unity & Cultural Pluralism',
    marks: 5,
    sourceTitle: 'Constitution Art. 3, 51(a) & Cultural Diversity Policy',
    sourcePath: CONST_PDF,
    en: {
      title: 'Article 3 Multi-Ethnic Nation & Institutionalizing Cultural Pluralism Without Fragmentation',
      question:
        'Article 3 defines Nepal as a multi-ethnic, multi-lingual, multi-religious, and multi-cultural nation—balancing shared civic identity with subnational diversity. Explain administrative practices that nurture unity in diversity.',
      introduction:
        'Durable national integration grows not from forced uniformity (*Ekal Sanskriti*), but from equal state respect for every community’s dignity.',
      sections: [
        [
          '1. Constitutional Paradigm Shift (Art. 3 & 51(a))',
          'Moving away from historic single-language/single-dress assimilation, **Art. 3** anchors Nepali sovereignty in a shared mosaic of **142+ castes/ethnicities and 124+ languages**—strengthening loyalty to the republic across Himal, Pahad, and Terai.',
        ],
        [
          '2. Practical Governance Institutions',
          'Institutionalize **inter-provincial youth/school cultural exchanges**, include **diverse local histories and festivals** fairly in school curricula and public holidays, ensure respectful representation inside police/civil frontlines, and enforce Art. 24 anti-discrimination laws swiftly against hate speech.',
        ],
      ],
      conclusion:
        'Equal state recognition in schools, public spaces, and frontlines cements durable constitutional patriotism across diverse communities.',
    },
    ne: {
      title: 'बहुजातीय–बहुसांस्कृतिक राष्ट्र (धारा ३) र राष्ट्रिय एकताको संस्थागत प्रवर्द्धन',
      question:
        'संविधानको धारा ३ र ५१(क) ले विविधतामा एकताको परिकल्पना गरेको छ । विभाजनबिना सांस्कृतिक बहुलवादलाई प्रशासन र समाजमा कसरी संस्थागत गर्ने ?',
      introduction:
        'जबर्जस्ती एकरूपताले होइन, सबै समुदायको भाषा, संस्कृति र पहिचानप्रतिको समान राजकीय सम्मानले मात्र दिगो राष्ट्रिय एकता निर्माण गर्दछ ।',
      sections: [
        [
          '१. संवैधानिक मर्म (धारा ३ र ५१(क))',
          '१४२ जातजाति र १२४ भाषाको साझा फूलबारीलाई राज्यले समान स्वामित्व दिँदा हिमाल–पहाड–तराईबीच गणतन्त्रप्रतिको अपनत्व गहिरिन्छ ।',
        ],
        [
          '२. व्यावहारिक प्रशासनिक अभ्यास',
          'अन्तर–प्रदेश युवा सांस्कृतिक आदानप्रदान, विद्यालय पाठ्यक्रममा स्थानीय इतिहास समावेश, अग्रमोर्चामा समावेशी प्रहरी/प्रशासन र घृणास्पद अभिव्यक्तिविरुद्ध कडा कारबाही गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समान सांस्कृतिक सम्मान र समावेशी सेवाप्रवाहले नेपालको बहुलवादी राष्ट्रिय एकतालाई अजेय बनाउँछ ।',
    },
    rubric: [
      ['Contrasted assimilationist past against Art. 3 mosaic diversity across 142 castes/124 languages.', 'धारा ३ को विविधतामा एकता र एकल नीतिको तुलना स्पष्ट पारिएको ।'],
      ['Suggested inter-provincial youth exchanges, inclusive curricula, and anti-hate enforcement.', 'अन्तर–प्रदेश आदानप्रदान र पाठ्यक्रम/प्रशासनिक समावेशिता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2258',
    subject: 'Parliamentary Law & Anti-Defection',
    marks: 5,
    sourceTitle: 'Constitution Art. 89, 103 & Political Parties Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Judicial Review of Speaker Decisions & Parliamentary Anti-Defection Notices in Nepal',
      question:
        'Speakers in federal and provincial assemblies have repeatedly faced bias allegations for selectively delaying or instantly notifying party anti-defection expulsion letters to topple or save coalitions. Examine judicial review boundaries.',
      introduction:
        'When partisan Speakers weaponize administrative notice desks to alter House arithmetic, impartial constitutional review protects democracy.',
      sections: [
        [
          '1. Partisan Weaponization of Notice Delays',
          'Under the **Political Parties Act 2073**, party central committees expel whip-violating MPs by notifying the Speaker/Assembly Secretariat. Biased Speakers either sit indefinitely on rivals’ notices to keep numbers intact or rush same-hour notices to rescue shaky majorities.',
        ],
        [
          '2. Constitutional Boundaries & UK/Indian Lessons',
          'While **Art. 103(2)** shields genuine parliamentary proceedings inside the House, Supreme Court jurisprudence clarifies that a Speaker’s **quasi-judicial/ministerial verification of party expulsions** remains fully **reviewable for *mala fides* and discrimination**. Enact a **15-day statutory parity deadline** plus a non-partisan Deputy/Ethics Panel check.',
        ],
      ],
      conclusion:
        'Strict statutory verification deadlines and judicial review of Speaker *mala fides* prevent coalition manipulation of expulsion notices.',
    },
    ne: {
      title: 'सभामुखको निर्णयको न्यायिक पुनरावलोकन र संसदीय दल त्याग सूचनाको निष्पक्षता',
      question:
        'सङ्घ र प्रदेशमा गठबन्धन बचाउन वा ढाल्न सभामुखले दल त्याग/कारबाहीको सूचना तुरुन्त टाँस्ने वा हप्तौँ अड्काउने पक्षपातपूर्ण आरोप लाग्ने गरेको छ । न्यायिक सीमा र सुधार लेख्नुहोस् ।',
      introduction:
        'सभामुख पदको गरिमा दलीय पक्षधरतामा खस्किँदा दल त्यागसम्बन्धी अर्धन्यायिक निर्णयमाथि न्यायिक पुनरावलोकन अपरिहार्य बन्छ ।',
      sections: [
        [
          '१. सूचना टाँसको राजनीतिक दुरुपयोग',
          'राजनीतिक दलसम्बन्धी ऐन २०७३ बमोजिम दलले सांसद निष्कासन गर्दा सत्तापक्षीय र विपक्षी सूचनामा सभामुखले समयको दोहोरो मापदण्ड अपनाएको विवाद दोहोरिएको छ ।',
        ],
        [
          '२. न्यायिक पुनरावलोकन र समयसीमा सुधार',
          'संसद्भित्रको बहसलाई धारा १०३ को विशेषाधिकार भए पनि सभामुखको **प्रशासनिक/अर्धन्यायिक दल त्याग प्रमाणीकरण बदनियतपूर्ण भएमा अदालतबाट बदर** हुन सक्छ; यसर्थ **१५ दिने बाध्यकारी समान समयसीमा** तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समान समयसीमा र बदनियतमाथिको न्यायिक जाँचले सभामुखको तटस्थता र संसदीय नैतिकता जोगाउँछ ।',
    },
    rubric: [
      ['Distinguished Art. 103 internal House debate privilege from reviewable Speaker ministerial notices.', 'धारा १०३ र सभामुखको पुनरावलोकनयोग्य सूचना भूमिका छुट्याइएको ।'],
      ['Recommended uniform 15-day statutory timelines preventing partisan coalition delays.', '१५ दिने समान कानुनी समयसीमा सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2259',
    subject: 'Judicial Independence & Fiscal Autonomy',
    marks: 5,
    sourceTitle: 'Constitution Art. 115, 136 & Judicial Strategic Plan',
    sourcePath: CONST_PDF,
    en: {
      title: 'Nepal’s Judiciary Budgetary Autonomy vs Ministry of Finance Treasury Control',
      question:
        'Despite constitutional judicial independence, Nepal’s Supreme, High, and District Courts routinely receive under 1% of the national budget and depend on Ministry of Finance clerks for court buildings and IT recruitment. Assess budgetary independence reforms.',
      introduction:
        'Judicial independence withers practically when courts must plead with executive treasury officials for courtroom computers and bailiff posts.',
      sections: [
        [
          '1. Structural Executive Chokehold',
          'Currently, the **Ministry of Finance** routinely slashes Judicial Strategic Plan capital requests during national ceiling cuts, delaying digitized **e-Court recording, High Court benches, and backlog-clearing judges’ clerks** while demanding court-fee revenue sweeps directly into the Consolidated Fund.',
        ],
        [
          '2. Balanced Fiscal Autonomy With OAG Scrutiny',
          'Negotiate a transparent **Multi-Year Judicial Budget Floor (e.g., 1.2–1.5% minimum envelope)** approved directly by Parliament’s **Law & Human Rights Committee** after MoF technical consultation—granting Supreme Court internal *virement* flexibility across court modernization while preserving strict **OAG compliance audits**.',
        ],
      ],
      conclusion:
        'A Parliament-vetted judicial budget envelope audited by the OAG secures modern courtrooms without weakening financial accountability.',
    },
    ne: {
      title: 'न्यायपालिकाको बजेट स्वायत्तता बनाम अर्थ मन्त्रालयको वित्तीय नियन्त्रण',
      question:
        'राष्ट्रिय बजेटको १% भन्दा कम हिस्सा पाउने र भवन तथा IT जनशक्तिका लागि अर्थ मन्त्रालयको मुख ताक्नुपर्ने अवस्थाले न्यायिक स्वतन्त्रतामा कसरी असर पारेको छ ? सुधार लेख्नुहोस् ।',
      introduction:
        'अदालतको प्रशासनिक र प्रविधिगत आधुनिकीकरण कार्यपालिकाको बजेट तजबिजमा अड्किँदा न्याय सम्पादन ढिलो हुन्छ ।',
      sections: [
        [
          '१. कार्यपालिकी बजेट अवरोध',
          'अर्थ मन्त्रालयले सिलिङ कटौती गर्दा ई–कोर्ट, अभिलेख डिजिटाइजेसन र जिल्ला अदालत भवन निर्माण रोकिने गरेका छन् ।',
        ],
        [
          '२. संसदीय बजेट र महालेखा लेखापरीक्षण सन्तुलन',
          'संसद्को कानुन समितिबाट सिधै **बहुवर्षीय न्यूनतम बजेट सीमा** सुनिश्चित गरी आन्तरिक रकमान्तर लचकता दिने तर खर्चमा **महालेखापरीक्षकको कडा अडिट** कायमै राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'संसद्बाट सुरक्षित बजेट र महालेखाको पारदर्शी लेखापरीक्षणले न्यायपालिकाको स्वतन्त्रता र क्षमता सँगै बढाउँछ ।',
    },
    rubric: [
      ['Showed how <1% allocations and MoF ceiling cuts stall e-Court and courtroom capacity.', 'कम बजेट र अर्थ सिलिङले ई–कोर्ट तथा न्याय सम्पादनमा पारेको असर लेखिएको ।'],
      ['Balanced a Parliament-vetted multi-year envelope with strict OAG expenditure audits.', 'संसदीय बहुवर्षीय बजेट सीमा र महालेखा अडिट सन्तुलन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2260',
    subject: 'Access to Justice',
    marks: 5,
    sourceTitle: 'Constitution Art. 20(10) & Legal Aid Act 2054',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Right to Free Legal Aid (Art. 20(10)) & Restructuring District Legal Aid Committees',
      question:
        'Although Art. 20(10) guarantees indigent citizens free legal aid, district Legal Aid Committees rely on token stipends attracting inexperienced juniors while detainees rot without counsel during early police remand. Reform legal aid delivery.',
      introduction:
        'An empty constitutional promise of free legal aid leaves poor accused citizens effectively defenseless against pre-trial detention.',
      sections: [
        [
          '1. Dysfunctions Under the Legal Aid Act 2054',
          'Restrictive poverty thresholds, fragmented NGO vs District Committee silos, uncompetitive fees, and absent **24/7 duty lawyers at police custody remand hearings** guarantee indigent suspects enter court unrepresented.',
        ],
        [
          '2. Unified Duty-Counsel & Law-School Clinic Model',
          'Replace ad-hoc token panels with **salaried full-time District Public Defenders** stationed at every court and custody desk, standardize **objective automatic eligibility** (for juveniles, DV victims, disability/elderly, and wage earners), and partner with **University Legal Clinics** and Bar Council pro-bono mandatory hours.',
        ],
      ],
      conclusion:
        'Salaried custody duty-defenders and clear automatic eligibility convert Art. 20(10) from paper charity into real courtroom fairness.',
    },
    ne: {
      title: 'निःशुल्क कानुनी सहायताको हक (धारा २०(१०)) र जिल्ला कानुनी सहायता समितिको पुनर्संरचना',
      question:
        'धारा २०(१०) ले असमर्थ पक्षलाई निःशुल्क कानुनी सहायता ग्यारेन्टी गरे पनि म्याद थपका बेला हिरासतमा वकिल नपाउने र कम शुल्कले कमजोर प्रतिनिधित्व हुने समस्या छ । सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'निष्पक्ष सुनुवाइको हक तब मात्र सुरक्षित हुन्छ जब गरिब अभियुक्तले पक्राउ परेको पहिलो क्षणमै योग्य वकिल पाउँछन् ।',
      sections: [
        [
          '१. विद्यमान कानुनी सहायता ऐन २०५४ का कमजोरी',
          'थोरै पारिश्रमिक, कठिन गरिबी प्रमाण र प्रहरी हिरासत तथा म्याद थपमा २४सै घण्टे ड्युटी वकिल नहुँदा विपन्न थुनुवा प्रतिरक्षाविहीन हुन्छन् ।',
        ],
        [
          '२. पूर्णकालीन पब्लिक डिफेन्डर र कानुन क्लिनिक सुधार',
          'हरेक जिल्ला अदालतमा **पूर्णकालीन तलबप्राप्त सरकारी प्रतिरक्षा वकिल (Public Defender)** राख्ने, बालबालिका/हिंसा पीडितलाई स्वतः पात्रता दिने र ल कलेज क्लिनिक जोड्ने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्णकालीन ड्युटी डिफेन्डर प्रणालीले धारा २०(१०) लाई कागजबाट वास्तविक न्यायिक संरक्षणमा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Pinpointed remand-hearing counsel gaps and low-stipend Legal Aid Act 2054 flaws.', 'म्याद थपमा वकिल अभाव र कम पारिश्रमिकको समस्या स्पष्ट पारिएको ।'],
      ['Proposed salaried District Public Defenders, automatic vulnerability eligibility, and law clinics.', 'पूर्णकालीन पब्लिक डिफेन्डर र स्वचालित पात्रता सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2261',
    subject: 'Comparative Constitutional Government',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 & Comparative Political Systems',
    sourcePath: CONST_PDF,
    en: {
      title: 'Comparative Executives: Nepal’s Reformed Parliamentary Model vs French Semi-Presidential & Swiss Directorial Systems',
      question:
        'Chronic hung Parliaments and frequent coalition collapses in Nepal periodically revive public demands for a directly elected Executive President or Swiss-style consensus council. Evaluate Nepal’s reformed parliamentary model against French and Swiss executive designs.',
      introduction:
        'Executive stability cannot be engineered solely by swapping titles; constitutional systems succeed only when matched to a society’s ethnic diversity and party culture.',
      sections: [
        [
          '1. Nepal’s Reformed Parliamentary Architecture (Arts. 76 & 100)',
          'To cure 1990s instability, the 2072 Constitution restricted no-confidence motions with **a two-year honeymoon lock**, banned repeat motions within one year, required naming an **alternative Prime Minister (Constructive Vote of No Confidence)**, and capped Cabinet at **25 Ministers**—yet failed to prevent fragile coalition switching.',
        ],
        [
          '2. French Semi-Presidential Model: Stability vs "Cohabitation" Risk',
          'France’s directly elected President wields foreign/defense primacy alongside a Parliament-backed PM. In Nepal’s fractured multi-party setting, this risks **institutional paralysis (*Cohabitation*)** if President and House majority collide—or dangerous hyper-centralization sidelining Madhesi/Janajati voice in majoritarian runoffs.',
        ],
        [
          '3. Swiss Collegial Directorial Council (7-Member Fixed-Term Executive)',
          'Switzerland’s seven-member Federal Council elected proportionally for a fixed 4-year term (**Magic Formula**) delivers unmatched ethnic-linguistic inclusion and stability—yet relies deeply on centuries of direct-democracy referenda and zero opposition-bloc culture absent in Nepal’s polarized politics.',
        ],
        [
          '4. Pragmatic Synthesis for Nepal',
          'Rather than risky constitutional upheaval toward presidentialism, strengthen stability by tightening **intra-party coalition agreements, minimum 3–5% electoral threshold consistency, and anti-defection accountability** within our existing parliamentary democracy.',
        ],
      ],
      conclusion:
        'Refining coalition rules within Nepal’s parliamentary framework outperforms importing hyper-centralized presidentialism inside a diverse republic.',
    },
    ne: {
      title: 'तुलनात्मक शासन प्रणाली: नेपालको सुधारिएको संसदीय, फ्रान्सेली अर्ध–राष्ट्रपतीय र स्विस बहुल कार्यकारी',
      question:
        'नेपालमा बारम्बार गठबन्धन ढल्ने अस्थिरताबीच प्रत्यक्ष कार्यकारी राष्ट्रपति वा स्विस शैलीको सहमतीय परिषद्को बहस चल्ने गर्दछ । तीनै प्रणालीको तुलनात्मक मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'शासन प्रणालीको सफलता नाममा मात्र होइन, देशको सामाजिक विविधता, दलीय संस्कार र शक्ति सन्तुलनसँगको तालमेलमा निर्भर हुन्छ ।',
      sections: [
        [
          '१. नेपालको सुधारिएको संसदीय प्रणाली (धारा ७६ र १००)',
          'दुई वर्षसम्म अविश्वास प्रस्ताव नलाग्ने र **वैकल्पिक प्रधानमन्त्री तोक्नुपर्ने रचनात्मक अविश्वास** राख्दासमेत त्रिशङ्कु संसद्मा गठबन्धन फेरबदल रोकिएको छैन ।',
        ],
        [
          '२. फ्रान्सेली अर्ध–राष्ट्रपतीय प्रणाली र द्वन्द्व जोखिम',
          'प्रत्यक्ष राष्ट्रपति र संसदीय प्रधानमन्त्री फरक दलको भएमा **संवैधानिक टकराव (Cohabitation)** वा एउटै दलमा अत्यधिक केन्द्रीकरण भई समावेशी सन्तुलन बिग्रने डर रहन्छ ।',
        ],
        [
          '३. स्विस ७–सदस्यीय सहमतीय परिषद्',
          'निश्चित ४ वर्षे अवधि र समानुपातिक प्रतिनिधित्व स्थायित्वका लागि आकर्षक भए पनि नेपालको तीव्र दलीय ध्रुवीकरणमा निर्णयहीनता बढ्ने चुनौती रहन्छ ।',
        ],
        [
          '४. नेपालका लागि व्यावहारिक निष्कर्ष',
          'राष्ट्रपतीय व्यवस्थाको जोखिम लिनुभन्दा मौजुदा संसदीय प्रणालीभित्रै **चुनावअघिको स्पष्ट गठबन्धन र दल त्याग कडाइ** मार्फत स्थायित्व खोज्नु उपयुक्त हुन्छ ।',
        ],
      ],
      conclusion:
        'बहुलतायुक्त नेपालमा गठबन्धन र दलीय अनुशासन सुधार्नु नै प्रत्यक्ष राष्ट्रपतीय प्रणालीभन्दा सुरक्षित विकल्प हो ।',
    },
    rubric: [
      ['Evaluated Arts. 76/100 constructive no-confidence, French Cohabitation, and Swiss Magic Formula.', 'धारा ७६/१००, फ्रान्सेली Cohabitation र स्विस प्रणालीको गुण–दोष तुलना गरिएको ।'],
      ['Grounded recommendation in Nepal’s ethnic pluralism and multi-party polarization.', 'नेपालको विविधता र ध्रुवीकरणअनुसार संसदीय सुधार निष्कर्ष निकालिएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2262',
    subject: 'Custodial Rights & Policing Reform',
    marks: 5,
    sourceTitle: 'Constitution Art. 22 & Muluki Criminal Code 2074 (Sec. 167)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Freedom From Torture (Art. 22): Criminalizing Custodial Abuse & Ratifying OPCAT Oversight',
      question:
        'Despite Art. 22 criminalizing custodial torture and Criminal Code 2074 penalties, suspicious lockup deaths continue due to confession-driven policing and zero surprise inspections. Propose preventive institutional reforms.',
      introduction:
        'True prohibition of torture requires replacing forced-confession interrogation habits with forensic evidence and unannounced jail monitoring.',
      sections: [
        [
          '1. Implementation Gaps Under Art. 22 & Criminal Code Sec. 167',
          'Underpaid police rely heavily on extracted confessions instead of forensic labs; mandatory 24-hour medical checks (*Art. 20*) often become cursory visual sign-offs; and colleagues shield accused officers delaying FIRs past short limitation windows.',
        ],
        [
          '2. Structural Custodial Safeguards',
          'Install tamper-proof **CCTV covering 100% of interrogation rooms and custody corridors** linked to District Attorney audit servers; declare unrecorded police confessions strictly inadmissible; ratify **UN OPCAT** empowering **NHRC unannounced midnight lockup inspections**; and fund regional forensic DNA/ballistic labs.',
        ],
      ],
      conclusion:
        'CCTV-logged interrogation rooms, OPCAT unannounced inspections, and forensic policing eliminate custodial deaths structurally.',
    },
    ne: {
      title: 'यातनाविरुद्धको हक (धारा २२): हिरासत दुर्व्यवहार अन्त्य र OPCAT अनुगमन सुधार',
      question:
        'धारा २२ र अपराध संहिता दफा १६७ ले यातनालाई अपराध माने पनि हिरासतमा शङ्कास्पद मृत्यु दोहोरिनुको कारण र निवारक सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'साविती बयानमुखी अनुसन्धानलाई वैज्ञानिक फरेन्सिक प्रमाण र आकस्मिक हिरासत निरीक्षणमा नबदलेसम्म यातना प्रथा हट्दैन ।',
      sections: [
        [
          '१. कार्यान्वयनका कमजोरी',
          'फरेन्सिक क्षमताको कमीले बयानमै भर पर्नु, २४ घण्टे स्वास्थ्य परीक्षण औपचारिकतामा सीमित हुनु र प्रहरीविरुद्ध उजुरी दर्ता ढिलो हुनु मुख्य समस्या हुन् ।',
        ],
        [
          '२. निवारक संस्थागत सुधार',
          'प्रहरी हिरासत र सोधपुछ कक्षमा **शतप्रतिशत CCTV** जडान गर्ने, यातनाबाट लिइएको बयान अमान्य मान्ने र **UN OPCAT अनुमोदन** गरी मानव अधिकार आयोगबाट आकस्मिक रात्रि निरीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'CCTV सोधपुछ कक्ष, फरेन्सिक अनुसन्धान र OPCAT निरीक्षणले हिरासतमा हुने यातना सदाका लागि बन्द गर्दछ ।',
    },
    rubric: [
      ['Linked confession-centric policing and perfunctory medical exams to ongoing lockup deaths.', 'बयानमुखी अनुसन्धान र औपचारिक स्वास्थ्य जाँचको कमजोरी औँल्याइएको ।'],
      ['Proposed 100% interrogation CCTV, OPCAT unannounced inspections, and regional forensic labs.', 'सोधपुछ CCTV, OPCAT निरीक्षण र फरेन्सिक ल्याब विस्तार सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2263',
    subject: 'Security Governance & Constitutional Role',
    marks: 5,
    sourceTitle: 'Constitution Art. 266–267 & Civil-Military Boundaries',
    sourcePath: CONST_PDF,
    en: {
      title: 'Article 267 Constitutional Role of the Nepali Army: Balancing Park, Highway & Defense Mandates',
      question:
        'Under Art. 267, the Nepali Army performs national security, disaster relief, conservation guarding, and fast-track development projects—raising debate over militarizing civilian procurement vs unique mountain capability. Assess proper boundaries.',
      introduction:
        'Democratic civil–military stability depends on keeping armed forces non-partisan, disaster-agile, and narrowly focused on defense rather than routine commercial contracting.',
      sections: [
        [
          '1. Constitutional Authority & Operational Niche',
          '**Article 267(4)** explicitly permits deploying the Army in **disaster management and national development works** under federal law—leveraged during rock-blasting road cuts in Karnali/Kathmandu–Terai Fast Track and protecting Rhino/Tiger reserves.',
        ],
        [
          '2. Preventing Commercial Drift & Preserving Civilian Primacy',
          'Handing routine civil contracts, medical equipment imports, or real-estate ventures directly to the military blurs procurement transparency and crowds out civilian engineering capacity; limit military construction strictly to **high-risk strategic terrain**, subject to open **OAG/PAC scrutiny**, while gradually transitioning conservation guarding toward specialized civilian park rangers.',
        ],
      ],
      conclusion:
        'Restricting Army engineering strictly to extraordinary strategic terrain under transparent OAG oversight protects civilian markets and military professionalism.',
    },
    ne: {
      title: 'धारा २६७ अनुसार नेपाली सेनाको भूमिका: राष्ट्रिय निकुञ्ज, विकास निर्माण र रक्षा सन्तुलन',
      question:
        'संविधानको धारा २६७(४) ले सेनालाई विपद् र विकास कार्यमा खटाउने बाटो खोले पनि सामान्य खरिद र ठेक्कामा संलग्नताबारे बहस छ । सन्तुलित सीमा विश्लेषण गर्नुहोस् ।',
      introduction:
        'लोकतान्त्रिक नागरिक–सैन्य सम्बन्धमा सेनाको व्यावसायिक रक्षा क्षमता जोगाउँदै असाधारण कठिन कार्यमा मात्र निर्माण सहकार्य सीमित गरिनुपर्दछ ।',
      sections: [
        [
          '१. संवैधानिक क्षेत्र र अद्वितीय क्षमता',
          'धारा २६७(४) अनुरूप विपद् उद्धार, फास्ट ट्र्याक र कर्णालीका कठिन चट्टान फोर्ने रणनीतिक मार्गमा सेनाको अनुशासन र क्षमता उपयोगी सिद्ध भएको छ ।',
        ],
        [
          '२. व्यावसायिक ठेक्काबाट अलग र पारदर्शिता',
          'सामान्य खरिद, औषधि आयात वा व्यावसायिक निर्माण सेनालाई दिँदा नागरिक इन्जिनियरिङ क्षमता र खरिद पारदर्शिता घट्छ; अतः असाधारण रणनीतिक काममा मात्र सीमित राखी **महालेखा र लेखा समितिको पूर्ण निगरानी** कायम गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अति–कठिन रणनीतिक पूर्वाधार र विपद्मा सीमित रही पारदर्शी लेखापरीक्षण अपनाउँदा सेना र नागरिक प्रशासन दुवै सबल रहन्छन् ।',
    },
    rubric: [
      ['Cited Art. 267(4) disaster/strategic niche while warning against commercial contracting creep.', 'धारा २६७(४) को दायरा र सामान्य ठेक्कापट्टाबाट हुने जोखिम स्पष्ट पारिएको ।'],
      ['Recommended confining works to extreme strategic terrain under full OAG/PAC accountability.', 'अति–कठिन रणनीतिक निर्माणमा सीमितता र महालेखा/PAC निगरानी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2264',
    subject: 'Affirmative Action Policy Audit',
    marks: 5,
    sourceTitle: 'Constitution Art. 281 & Equity Monitoring',
    sourcePath: CONST_PDF,
    en: {
      title: 'Article 281 Special Provision Review: Conducting an Evidence-Based 10-Year Inclusion Audit',
      question:
        'Article 281 requires reviewing all constitutional special provisions and inclusion reservations every ten years based on human-development indices. Design the empirical methodology for an honest Art. 281 audit.',
      introduction:
        'Periodic sunset and recalibration reviews (*Art. 281*) distinguish rational affirmative action from permanent political entitlements.',
      sections: [
        [
          '1. Why Ten-Year Calibration Matters',
          'Static 2064 BS quota percentages risk over-benefiting already upward-mobile urban families inside quota groups while still failing ultra-marginalized sub-castes (e.g., *Musahar, Dom, Chepang*) left at <1% university enrollment.',
        ],
        [
          '2. Empirical Audit Matrix Under Art. 281',
          'Cross-link **Census 2078 caste-disaggregated literacy, NSO poverty data, and PSC PIS representation tables** to measure intra-group inequality; introduce **graduated household creamy-layer exits** alongside targeted extra pre-entry **residential PSC coaching scholarships** for hyper-lagging sub-groups.',
        ],
      ],
      conclusion:
        'Data-backed Art. 281 audits preserve fairness by redirecting affirmative support toward genuinely trailing households and sub-communities.',
    },
    ne: {
      title: 'धारा २८१ विशेष अधिकार पुनरावलोकन: तथ्यमा आधारित १०–वर्षे समावेशी मूल्याङ्कन विधि',
      question:
        'संविधानको धारा २८१ ले मानव विकास सूचकाङ्कका आधारमा प्रत्येक १० वर्षमा विशेष अधिकार र आरक्षणको पुनरावलोकन गर्ने व्यवस्था गरेको छ । यसको वस्तुनिष्ठ मूल्याङ्कन ढाँचा बनाउनुहोस् ।',
      introduction:
        'आरक्षणलाई स्थायी राजनीतिक अधिकार मात्र नबनाई वास्तविक पछाडि परेका वर्ग उत्थानको वैज्ञानिक औजार बनाउन धारा २८१ राखिएको हो ।',
      sections: [
        [
          '१. पुनरावलोकनको आवश्यकता',
          'एउटै क्लस्टरभित्रका सम्पन्न सहरी परिवारले पटक–पटक लाभ लिइरहने तर मुसहर, डोम, चेपाङजस्ता अति–सीमान्तकृतको प्रतिनिधित्व अझै शून्य रहनुले सुधार मागेको छ ।',
        ],
        [
          '२. वस्तुनिष्ठ मूल्याङ्कन र सुधार मोडल',
          'जनगणना २०७८ को खण्डीकृत शिक्षा–गरिबी तथ्याङ्क र निजामती PIS अभिलेख भिडाएर **सम्पन्न तह बहिर्गमन (Creamy Layer Exit)** तथा अति–पछाडि परेका उप–समूहलाई **विशेष आवासीय तयारी छात्रवृत्ति** प्रदान गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'तथ्याङ्कमा आधारित धारा २८१ पुनरावलोकनले आरक्षणको लाभ सबैभन्दा पछाडि पारिएको परिवारसम्म पुर्‍याउँछ ।',
    },
    rubric: [
      ['Linked Census 2078 literacy/poverty data with PSC PIS representation to detect intra-group gaps.', 'जनगणना २०७८ र PIS तथ्याङ्क भिडाई क्लस्टरभित्रको असमानता नाप्ने विधि लेखिएको ।'],
      ['Proposed creamy-layer graduation and targeted residential prep scholarships for hyper-lagging groups.', 'सम्पन्न वर्ग बहिर्गमन र अति–सीमान्तकृतको तयारी छात्रवृत्ति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2265',
    subject: 'Local Legislative Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 226 & Local Government Operation Act 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Local Assembly Legislative Autonomy vs Federal "Model Law" (*Namuna Kanun*) Copy-Paste Dependency',
      question:
        'Municipal Assemblies under Art. 226 possess constitutional power to enact 22 Schedule-8 local laws—yet over 80% pass identical MoFAGA *Namuna Kanun* templates verbatim without changing a comma or checking local geography. Examine remedies.',
      introduction:
        'Blindly rubber-stamping federal templates erases local self-government innovation and leaves statutes mismatched to rural realities.',
      sections: [
        [
          '1. Causes of Copy-Paste Lawmaking',
          'Most Rural Municipalities lack qualified legal draftsmen, Assembly Legislative Committees function minimally during hurried 2-day winter/budget sessions, and CAOs rush federal **MoFAGA model drafts** solely to satisfy LISA performance checklists.',
        ],
        [
          '2. Building Authentic Local Lawmaking',
          'Deploy **shared cluster Legal Officers** across 3–4 neighboring rural municipalities via DCC/Provincial Law Clinics; mandate **15-day pre-session citizen + ward drafts** translated into local contexts; and train Municipal Legislative Committees to tailor tax rates, forest grazing, and waste bylaws accurately.',
        ],
      ],
      conclusion:
        'Cluster legal drafters and tailored Assembly committee scrutiny turn *Namuna Kanun* starting guides into living local laws.',
    },
    ne: {
      title: 'स्थानीय सभाको विधायिकी स्वायत्तता बनाम सङ्घीय "नमुना कानुन" कपी–पेस्ट निर्भरता',
      question:
        'धारा २२६ र अनुसूची ८ ले पालिकालाई स्थानीय कानुन बनाउने अधिकार दिए पनि अधिकांशले सङ्घीय नमुना कानुन अक्षरशः सार्ने प्रवृत्ति छ । कारण र समाधान लेख्नुहोस् ।',
      introduction:
        'स्थानीय भूगोल, संस्कृति र आवश्यकता नहेरी केन्द्रको मस्यौदा हुबहु पारित गर्दा स्थानीय स्वशासनको मर्म मर्दछ ।',
      sections: [
        [
          '१. नमुना कानुन कपी–पेस्टका कारण',
          'गाउँपालिकामा कानुन अधिकृत नहुनु, हतारमा दुईदिने सभा बस्नु र LISA अङ्क पाउनकै लागि कार्यविधि पास गर्नु मुख्य कारण हुन् ।',
        ],
        [
          '२. स्थानीय विधायिकी क्षमता विकास',
          '३–४ पालिकामा **साझा कानुनी मस्यौदा अधिकृत**, सभाअघि **१५ दिने वडास्तरीय मस्यौदा परामर्श** र विधायन समितिको क्षमता अभिवृद्धि गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'साझा कानुनी विज्ञ र स्थानीय परामर्शले नमुना कानुनको यान्त्रिक नक्कल हटाई मौलिक स्थानीय ऐन निर्माण सम्भव बनाउँछ ।',
    },
    rubric: [
      ['Identified missing local legal drafters and LISA-driven hurried template stamping.', 'कानुन जनशक्ति अभाव र LISA अङ्कका लागि हतारमा पास गर्ने कमजोरी औँल्याइएको ।'],
      ['Proposed shared cluster legal officers and 15-day ward/committee contextualization.', 'साझा कानुनी अधिकृत र १५ दिने स्थानीय परामर्श सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2266',
    subject: 'Fiscal Constitutionalism & Tax Law',
    marks: 5,
    sourceTitle: 'Constitution Art. 115, Rule of Law & Income Tax Jurisprudence',
    sourcePath: PF_PDF,
    en: {
      title: 'Constitutional Guarantee Against Retrospective Tax Legislation & Certainty in Fiscal Administration',
      question:
        'Unexpected Finance Act changes retroactively re-interpreting capital-gains or telco license/FPO tax liabilities spark investor flight and years of Revenue Tribunal litigation in Nepal. Analyze the Rule-of-Law standard on fiscal certainty.',
      introduction:
        'Predictable, prospective tax rules are essential for investment confidence; retroactive tax surprises punish rule-abiding taxpayers retroactively.',
      sections: [
        [
          '1. Prospective Certainty vs Retrospective Tax Ambiguity',
          'While **Article 20(4)** bans retrospective *criminal* laws explicitly, constitutional **Rule of Law (Art. 1) and Property Protection (Art. 25)** demand strict **prospectivity and textual clarity** in taxation (*Art. 115*)—allowing retroactive clarifications solely to cure minor technical typos, never to invent massive multi-year back-taxes on closed M&A or FPO filings.',
        ],
        [
          '2. Pre-Budget Stability & Advance Ruling Reform',
          'Mandate **binding IRD Advance Rulings (*Purwa Aadesh*)** delivered within 45 days for complex corporate transactions, require 60-day industry exposure drafts before structural Finance Bill shifts, and honor negotiated FITTA tax-stability commitments cleanly.',
        ],
      ],
      conclusion:
        'Strict prospective Finance Bills and timely binding IRD Advance Rulings safeguard Nepal’s tax base alongside investor certainty.',
    },
    ne: {
      title: 'भूतप्रभावी कर कानुनविरुद्ध संवैधानिक निश्चितता र कर प्रशासनको विश्वसनीयता',
      question:
        'आर्थिक ऐनमार्फत विगतका FPO वा पुँजीगत लाभ कारोबारमा भूतप्रभावी (Retrospective) कर व्याख्या गरिँदा लगानी वातावरण र राजस्व न्याय प्रभावित हुने गरेको छ । विधिको शासनअनुसार सुधार लेख्नुहोस् ।',
      introduction:
        'कर कानुनमा पूर्वानुमानयोग्यता र भविष्यलक्षी स्पष्टताविना स्वदेशी तथा विदेशी लगानी आकर्षित हुँदैन ।',
      sections: [
        [
          '१. भूतप्रभावी करको जोखिम',
          'धारा २०(४) ले फौजदारीमा मात्र स्पष्ट रोके पनि विधिको शासन (धारा १) र सम्पत्तिको हक (धारा २५) ले पहिले नै फरछ्योट भइसकेका कारोबारमा भूतप्रभावी नयाँ कर थोपर्न निषेध गर्दछ ।',
        ],
        [
          '२. कर निश्चितता सुधार',
          'जटिल व्यावसायिक कारोबारमा **४५ दिनभित्र बाध्यकारी पूर्वादेश (Advance Ruling)** दिने, संरचनात्मक कर परिवर्तनमा पूर्व–परामर्श गर्ने र FITTA को कर स्थायित्व सम्मान गर्ने गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'भविष्यलक्षी कर नीति र समयबद्ध पूर्वादेश प्रणालीले राजस्व परिचालन र लगानी विश्वास दुवै बढाउँछन् ।',
    },
    rubric: [
      ['Connected Art. 1 Rule of Law and Art. 25 Property rights to prospective tax certainty.', 'धारा १ र २५ अनुसार करमा भविष्यलक्षी स्पष्टताको महत्त्व लेखिएको ।'],
      ['Proposed 45-day binding IRD Advance Rulings and industry exposure drafts.', '४५ दिने बाध्यकारी पूर्वादेश र पूर्व–परामर्श सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2267',
    subject: 'Parliamentary Procedure & Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 95 & Federal Parliament Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Presidential Policy & Program (*Niti Tatha Karyakram*) vs Actual Budget Alignment',
      question:
        'Every Jestha, the President reads a sweeping 200-point *Niti Tatha Karyakram* before a joint Parliament session—yet weeks later the Finance Minister presents a Red Book dropping half those pledges. Explain how to fix this credibility gap.',
      introduction:
        'Disconnecting the ceremonial Policy Address from the binding Budget turns parliamentary policy debate into hollow ritual.',
      sections: [
        [
          '1. Structural Disconnect Between OPMCM and MoF',
          'Ministries stuff uncosted wishlists into OPMCM’s *Niti Tatha Karyakram* speech without MTEF fiscal clearance, enabling MoF to ignore them silently inside the **Art. 119 Budget Speech**—rendering the joint Vote-of-Thanks debate meaningless.',
        ],
        [
          '2. Binding Policy-to-Budget Traceability Matrix',
          'Require NPC and MoF to vet every *Niti Tatha Karyakram* pledge against **3-year MTEF ceilings** beforehand, attach a **Policy-to-Budget Crosswalk Table** inside Budget Day documents showing exact Red Book line-items per promise, and enforce a **Constructive Amendment Convention** debating concrete budget shifts.',
        ],
      ],
      conclusion:
        'Pre-costed MTEF vetting and an explicit Policy-to-Budget Crosswalk Table restore honesty to Parliament’s annual policy debate.',
    },
    ne: {
      title: 'राष्ट्रपतिको नीति तथा कार्यक्रम र वार्षिक बजेटबीचको तालमेल अभाव समाधान',
      question:
        'हरेक जेठमा प्रस्तुत हुने नीति तथा कार्यक्रमका आधा बुँदा केही हप्तापछिको बजेट वक्तव्य (रातो किताब) बाट गायब हुने विडम्बना कसरी अन्त्य गर्ने ?',
      introduction:
        'सरकारको नीतिगत घोषणा र बजेट विनियोजनबीच प्रत्यक्ष तादात्म्य नहुँदा संसदीय बहस औपचारिकतामा सीमित भएको छ ।',
      sections: [
        [
          '१. विद्यमान विच्छेदको कारण',
          'मन्त्रालयहरूले स्रोत नहेरी महत्त्वाकाङ्क्षी बुँदा प्रधानमन्त्री कार्यालयमा पठाउने तर अर्थ मन्त्रालयले बजेट सिलिङमा नराखी काटिदिने असङ्गति छ ।',
        ],
        [
          '२. अनिवार्य नीति–बजेट क्रसवाक सुधार',
          'नीति तथा कार्यक्रम मस्यौदामै **मध्यमकालीन खर्च संरचना (MTEF)** र अर्थको सहमति अनिवार्य गर्ने तथा बजेट पुस्तिकामा प्रत्येक नीतिको **रातो किताब कार्यक्रम कोड खुलेको क्रसवाक तालिका** संलग्न गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'MTEF पूर्व–परीक्षण र नीति–बजेट क्रसवाक तालिकाले संसद्प्रतिको कार्यपालिकी इमानदारी प्रमाणित गर्दछ ।',
    },
    rubric: [
      ['Diagnosed uncosted OPMCM wishlists dropped quietly in MoF Art. 119 Red Book.', 'स्रोतविहीन घोषणा र अर्थको बजेट कटौतीबीचको असङ्गति औँल्याइएको ।'],
      ['Proposed mandatory MTEF vetting plus Policy-to-Budget Crosswalk line-item tables.', 'MTEF पूर्व–सहमति र बजेट कोड खुलेको क्रसवाक तालिका सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2268',
    subject: 'Electoral Ethics & State Neutrality',
    marks: 5,
    sourceTitle: 'Election Commission Act 2073 & Election Code of Conduct',
    sourcePath: GG_PDF,
    en: {
      title: 'Election Code of Conduct Enforceability Against Incumbent Misuse of State Machinery',
      question:
        'Before every election, caretaker cabinets accelerate mass staff transfers, helicopter tours, and foundation-laying (*Shilanyas*) despite Election Code freezes—while Election Commission penalties remain mild token fines. Propose deterrence reforms.',
      introduction:
        'Level electoral playing fields collapse if incumbents deploy taxpayer helicopters, budgets, and civil servants as campaign staff.',
      sections: [
        [
          '1. Loopholes & Weak Penalties',
          'Outgoing officials push mass backdated transfers hours before midnight freezes, rebrand partisan rallies as "official inauguration tours," and brush off Rs. 25,000–100,000 paper fines easily against multimillion-rupee campaign war chests.',
        ],
        [
          '2. Binding Freezing Windows & Civil Service Shield',
          'Lock a **mandatory 90-day pre-poll freeze** on all *Rakamantar*, non-disaster transfers, and new grants triggered automatically upon poll announcement; empower EC to order **immediate recovery of misused helicopter/vehicle costs** from party accounts; and disqualify egregious repeat violators swiftly through specialized fast-track election benches.',
        ],
      ],
      conclusion:
        'Automatic 90-day transfer/budget freezes and full state-resource cost recovery protect electoral neutrality against incumbency abuse.',
    },
    ne: {
      title: 'निर्वाचन आचारसंहिता पालना र सत्तासीनद्वारा सरकारी स्रोत दुरुपयोग नियन्त्रण',
      question:
        'निर्वाचनको मुखमा हेलिकप्टर भ्रमण, शिलान्यास र हतारको कर्मचारी सरुवामा सामान्य जरिवानाले नटेर्ने समस्या छ । प्रभावकारी दण्ड र निवारण उपाय लेख्नुहोस् ।',
      introduction:
        'करदाताको ढुकुटी र सरकारी संयन्त्र दुरुपयोग गरी लडिने निर्वाचनले लोकतान्त्रिक प्रतिस्पर्धाको समान धरातल नष्ट गर्दछ ।',
      sections: [
        [
          '१. मौजुदा छिद्र र कमजोर दण्ड',
          'आचारसंहिता लागू हुनु ठीकअघि मिति पछाडि राखेर सरुवा गर्ने र सरकारी कार्यक्रमको आडमा प्रचार गर्दा साना जरिवानाले रोक्न सकेको छैन ।',
        ],
        [
          '२. कडा निवारण सुधार',
          'निर्वाचन मिति घोषणासँगै **९० दिने स्वचालित सरुवा–रकमान्तर रोक्का**, दुरुपयोग भएको सरकारी हेलिकप्टर/इन्धन खर्च **दल/उम्मेदवारबाटै असुलउपर** र गम्भीर उल्लङ्घनमा उम्मेदवारी रद्दको द्रुत कारबाही लागू गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित ९०–दिने रोक्का र राज्यस्रोत खर्च असुलीले सत्ताको दुरुपयोग रोकी स्वच्छ निर्वाचन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Exposed pre-midnight backdated transfers, disguised official tours, and token fines.', 'पूर्व–सरुवा, सरकारी भ्रमण आड र कमजोर जरिवाना समस्या औँल्याइएको ।'],
      ['Proposed automatic 90-day freezes, full state-cost recovery, and fast-track disqualification.', '९० दिने स्वचालित रोक्का, खर्च असुलउपर र उम्मेदवारी खारेजी सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2269',
    subject: 'Federal Legislative Coordination',
    marks: 10,
    sourceTitle: 'Constitution Art. 57, Schedule 9 & Unbundling Reports',
    sourcePath: FED_PDF,
    en: {
      title: 'The Schedule 9 Concurrent Powers Trap: Why Missing Federal "Framework Acts" Paralyze Provinces',
      question:
        'Nine years on, crucial federal enabling laws across Schedule 9 concurrent subjects—Education, Civil Service, Police, Mines, and Forests—remain stalled or hyper-centralized, leaving provinces and municipalities paralyzed or embroiled in litigation. Analyze the deadlock and solutions.',
      introduction:
        'Concurrent lists succeed in federations only when the center enacts lean national standards quickly rather than withholding authority indefinitely.',
      sections: [
        [
          '1. Constitutional Architecture of Schedule 9 & Article 57(6)',
          'Under **Schedule 9** (shared across all three tiers), provincial and local laws remain constitutionally valid unless **inconsistent (*Bajhiyeko*)** with federal law—yet fear of future repugnancy traps subnational governments into waiting years for stalled Kathmandu Bills.',
        ],
        [
          '2. Paralysis Across Key Sectors',
          'Delayed **Federal Education, Federal Civil Service, National Forest, and Police Acts** blocked provincial teacher recruitment, forest royalty collection, and unified police policing—hollowing public faith in federalism itself.',
        ],
        [
          '3. Lean "Framework" vs Detailed Command Laws',
          'Even when drafted, federal bills frequently dictate granular district posting details rather than sticking strictly to **national standards, safety floors, and portability rules**—violating cooperative federalism.',
        ],
        [
          '4. Breaking the Deadlock: Time-Bound Parliament & Default Autonomy',
          'Set statutory **National Coordination Council legislative timelines** for residual concurrent bills; authorize provinces via Supreme Court guidelines to enforce interim provincial laws cleanly on Schedule 9 until narrow federal minimums pass; and strip centralized micro-controls out of federal framework drafts.',
        ],
      ],
      conclusion:
        'Replacing stalled micro-managing federal drafts with lean Framework Acts unlocks subnational service delivery immediately.',
    },
    ne: {
      title: 'अनुसूची ९ को साझा अधिकार पासो: सङ्घीय "छाता ऐन" ढिलाइले प्रदेश–स्थानीय तहमा अवरोध',
      question:
        'शिक्षा, निजामती, प्रहरी र खनिजजस्ता साझा अधिकार (अनुसूची ९) का सङ्घीय छाता ऐन नबन्दा वा अति–केन्द्रीकृत बन्दा प्रदेश र स्थानीय तह कसरी थला परेका छन् ? निकास लेख्नुहोस् ।',
      introduction:
        'साझा अधिकारमा सङ्घले समयमै न्यूनतम राष्ट्रिय मापदण्ड मात्र बनाइदिनुपर्नेमा ऐन नै अड्काएर राख्दा सङ्घीयताको कार्यान्वयन नै सुस्त भएको छ ।',
      sections: [
        [
          '१. धारा ५७(६) र बाझिने त्रास',
          'सङ्घीय कानुन नआउँदै प्रदेश/पालिका ऐन बनाए पछि खारेज हुने वा विवादमा फस्ने डरले उप–राष्ट्रिय तह वर्षौँ निष्क्रिय बस्न बाध्य छन् ।',
        ],
        [
          '२. प्रमुख क्षेत्रमा पारेको क्षति',
          'सङ्घीय शिक्षा, निजामती र प्रहरी ऐन ढिलाइले शिक्षक व्यवस्थापन, प्रदेश कर्मचारी बढुवा र शान्ति–सुरक्षा समायोजन पूर्ण रूपमा अड्किएका छन् ।',
        ],
        [
          '३. सूक्ष्म नियन्त्रण होइन, छरितो छाता ऐन (Framework Act)',
          'सङ्घीय ऐनले हरेक प्रशासनिक विवरण तोक्नुको सट्टा केवल **राष्ट्रिय गुणस्तर, एकरूपता र अन्तर–तह समन्वय मापदण्ड** मात्र समेट्नुपर्दछ ।',
        ],
        [
          '४. समयसीमा र अन्तरिम स्वायत्तता',
          'राष्ट्रिय समन्वय परिषद्बाट बाँकी विधेयकको समयतालिका तोकी सङ्घीय ऐन नआउन्जेल प्रदेशलाई अन्तरिम कानुनी निरन्तरता सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नियन्त्रणमुखी मस्यौदा त्यागी न्यूनतम मापदण्डमा आधारित छरितो छाता ऐन जारी गर्नु नै सङ्घीय गतिरोधको निकास हो ।',
    },
    rubric: [
      ['Diagnosed Schedule 9 paralysis in Education, Civil Service, and Police plus repugnancy fears.', 'अनुसूची ९ अन्तर्गत शिक्षा, निजामती र प्रहरी ऐन ढिलाइको असर स्पष्ट पारिएको ।'],
      ['Advocated lean Framework Acts setting national minimums plus NCC legislative deadlines.', 'छरितो छाता ऐन र समन्वय परिषद् समयतालिका सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2270',
    subject: 'Right to Education Governance',
    marks: 10,
    sourceTitle: 'Constitution Art. 31 & Compulsory and Free Education Act 2075',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Right to Free Education (Art. 31) vs Profit-Driven Private School Commercialism',
      question:
        'Article 31 guarantees free basic and secondary education, yet middle-class and poor families pour crippling shares of income into unregulated private schools while public schools empty out. Analyze regulatory and public-turnaround reforms.',
      introduction:
        'Unchecked education commercialization widens class apartheid from age five unless public schools win back quality trust.',
      sections: [
        [
          '1. Constitutional Tension Under Art. 31 & 2075 Act',
          'While **Act 2075** mandates free tuition, textbooks, and noon meals across public schools plus **10–15% targeted free scholarships** inside private schools, private trusts operate as opaque profit-making companies violating fee caps and uniform/book tie-in cartels.',
        ],
        [
          '2. Regulatory Enforcement Failures',
          'Weak **Local Education Units** rarely audit private-school scholarship selection (often awarded to staff relatives rather than Dalit/poor kids) or cap exorbitant annual "re-admission" fees.',
        ],
        [
          '3. Turnaround Public School Quality Over Punitive Bans',
          'Banning private schools abruptly without fixing public classrooms harms parents; instead, transform community schools into magnets via **merit Headmaster contracts, English/Nepali bilingual STEM instruction, digital labs, strict teacher attendance, and smart school-bus consolidation** of sparse hillside schools.',
        ],
        [
          '4. Transparent Private Scholarship Portals & Trust Transition',
          'Automate mandatory **10–15% private scholarships strictly via Municipal merit-poverty portals** and enforce transparent fee-tier disclosures.',
        ],
      ],
      conclusion:
        'Elevating public school rigor alongside automated municipal private-scholarship portals makes Art. 31 genuinely equitable.',
    },
    ne: {
      title: 'निःशुल्क शिक्षाको हक (धारा ३१) बनाम निजी विद्यालयको अनियन्त्रित व्यापारीकरण',
      question:
        'संविधानको धारा ३१ र ऐन २०७५ ले माध्यमिक तहसम्म निःशुल्क शिक्षा भने पनि अभिभावक महँगो निजी विद्यालयमा धकेलिएका छन् र सामुदायिक विद्यालय रित्तिँदै छन् । नियमन र गुणस्तर सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'निजी विद्यालयमाथिको कागजी गालीले होइन, सामुदायिक विद्यालयको गुणस्तर क्रान्ति र पारदर्शी नियमनले मात्र शैक्षिक वर्ग–विभेद अन्त्य गर्दछ ।',
      sections: [
        [
          '१. कानुनी मर्म र व्यापारीकरण समस्या',
          'निजी विद्यालयले १०–१५% लक्षित छात्रवृत्ति पहुँचवालालाई बाँड्ने, वार्षिक भर्ना र पुस्तक सिन्डिकेट चलाउने तथा सामुदायिकमा सिकाइ खस्किने दोहोरो सङ्कट छ ।',
        ],
        [
          '२. सामुदायिक विद्यालय गुणस्तर रूपान्तरण',
          'प्रतिबन्धको सट्टा सामुदायिकमा **प्रअ करार सम्झौता, शिक्षक हाजिरी कडाइ, विज्ञान/अङ्ग्रेजी ल्याब, र साना विद्यालय समायोजन गरी स्कुल बस** चलाएर आकर्षण बढाउनुपर्दछ ।',
        ],
        [
          '३. पालिका पोर्टलबाट निजी छात्रवृत्ति र शुल्क सीमा',
          'निजी विद्यालयको **१०–१५% छात्रवृत्ति सिधै पालिकाको गरिबी–योग्यता पोर्टल** बाट वितरण गर्ने र शुल्क वर्गीकरण पारदर्शी बनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'सामुदायिक विद्यालयको गुणस्तर उकास्नु र पालिकाबाट निजी छात्रवृत्ति वितरण गर्नु नै धारा ३१ को सार्थक कार्यान्वयन हो ।',
    },
    rubric: [
      ['Critiqued private fee cartels and hijacked 10–15% scholarships alongside public quality gaps.', 'निजी शुल्क/सिन्डिकेट र छात्रवृत्ति दुरुपयोग तथा सामुदायिक गुणस्तर कमजोरी विश्लेषण गरिएको ।'],
      ['Focused on public-school Principal contracts/consolidation plus municipal scholarship portals.', 'प्रअ करार, विद्यालय समायोजन र पालिका छात्रवृत्ति पोर्टल सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2271',
    subject: 'Gender & Health Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 38(2) & Safe Motherhood & Reproductive Health Act 2075',
    sourcePath: CONST_PDF,
    en: {
      title: 'Safe Motherhood & Reproductive Health Rights (Art. 38(2)) Across Rural Birthing Centers',
      question:
        'Despite constitutional rights under Art. 38(2) and falling national maternal mortality averages, postpartum hemorrhage and unsafe home births remain disproportionately high in Karnali, Madhesh, and remote hill wards. Propose targeted governance fixes.',
      introduction:
        'National maternal health averages hide acute subnational survival gaps requiring reliable 24/7 clinical staffing and emergency referral.',
      sections: [
        [
          '1. Rural Birthing Center Gaps',
          'Hundreds of municipal ward birthing centers lack **24/7 SBA-trained nurses**, running water, heating, blood-transfusion backup, or emergency C-section access within the two-hour golden window—leaving poor Dalit/mountain mothers facing steep out-of-pocket jeep hires.',
        ],
        [
          '2. Continuum-of-Care Interventions',
          'Guarantee **24/7 rotational SBA nurse pairs** with rural hardship allowances, link remote centers via **municipal 102 ambulances and Air Ambulance vouchers** (*President Women Upliftment* transparent rules), fund waiting-home stays near district CEONC hospitals, and audit **every maternal death confidentially** to fix system breaks.',
        ],
      ],
      conclusion:
        'SBA-staffed 24/7 birthing centers, maternal waiting homes, and rapid air/jeep referrals make Art. 38(2) real for rural mothers.',
    },
    ne: {
      title: 'सुरक्षित मातृत्व तथा प्रजनन स्वास्थ्य हक (धारा ३८(२)) को ग्रामीण बर्थिङ सेन्टरमा कार्यान्वयन',
      question:
        'राष्ट्रिय मातृ मृत्युदर घटे पनि कर्णाली, मधेस र दुर्गम पहाडमा सुरक्षित प्रसूति सेवाको अभाव कायमै छ । धारा ३८(२) अनुसार लक्षित स्वास्थ्य सुशासन सुधार लेख्नुहोस् ।',
      introduction:
        'औसत राष्ट्रिय सूचकाङ्कभन्दा माथि उठेर दुर्गम आमाहरूको जीवनरक्षाका लागि २४/७ दक्ष प्रसूति सेवा र द्रुत प्रेषण अनिवार्य छ ।',
      sections: [
        [
          '१. ग्रामीण बर्थिङ सेन्टरका समस्या',
          '२४सै घण्टा SBA तालिमप्राप्त नर्सको अभाव, तातो कोठा/पानी नहुनु, रगत अभाव र महँगो आपत्कालीन जीप भाडाले आमाहरू घरमै सुत्केरी हुन बाध्य छन् ।',
        ],
        [
          '२. निरन्तर सेवा सुधार उपाय',
          'दुर्गम भत्तासहित **जोडी SBA नर्स**, जिल्ला अस्पतालनजिक **मातृ प्रतीक्षा घर (Waiting Homes)**, पारदर्शी **हवाई उद्धार/१०२ एम्बुलेन्स** र प्रत्येक मातृ मृत्युको गोप्य लेखापरीक्षण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        '२४/७ SBA जनशक्ति, प्रतीक्षा घर र द्रुत उद्धार सञ्जालले धारा ३८(२) लाई ग्रामीण आमासम्म पुर्‍याउँछ ।',
    },
    rubric: [
      ['Pinpointed regional maternal disparities, SBA staffing shortages, and referral transport costs.', 'कर्णाली/मधेस असमानता, SBA अभाव र महँगो प्रेषण समस्या औँल्याइएको ।'],
      ['Proposed rotational SBA pairs, hospital waiting homes, air/102 referrals, and death audits.', 'जोडी SBA नर्स, प्रतीक्षा घर, हवाई/१०२ उद्धार र मातृ मृत्यु अडिट सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2272',
    subject: 'Judicial Administration',
    marks: 5,
    sourceTitle: 'Constitution Art. 136 & Judicial Administration Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Chief Justice’s Administrative Stewardship (Art. 136) vs Collegial Court Governance',
      question:
        'Article 136 entrusts the Chief Justice with final responsibility for efficient judicial administration—yet past scandals over arbitrary *Pesi* (bench) allocation exposed excessive one-person concentration. Evaluate collegial reforms like Automated Cause-Lists.',
      introduction:
        'Efficiency in judicial leadership (*Art. 136*) works best through transparent algorithms and collegial committees rather than opaque sole discretion.',
      sections: [
        [
          '1. Bench-Shopping Vulnerability Under Individual Discretion',
          'Historic unchecked Chief Justice discretion to assign sensitive political/tax cases manually to handpicked benches eroded intra-bench morale and invited external lobbying (*Setting* critiques).',
        ],
        [
          '2. Automated *Gola* Lottery & Collegial Stewardship',
          'Institutionalize permanent **Automated Random Bench Assignment (*Gola Pratha* / Algorithm)** across Supreme, High, and District Courts eliminating cherry-picking completely; delegate court budgeting, transfers, and IT modernization cleanly to a **collegial Management Committee** including senior justices.',
        ],
      ],
      conclusion:
        'Automated random cause-lists paired with collegial judicial management preserve Art. 136 efficiency while eliminating single-person bench bias.',
    },
    ne: {
      title: 'प्रधानन्यायाधीशको प्रशासनिक नेतृत्व (धारा १३६) र सामूहिक न्यायालय व्यवस्थापन सुधार',
      question:
        'धारा १३६ ले न्याय प्रशासनको अन्तिम जिम्मेवारी प्रधानन्यायाधीशलाई दिए पनि विगतमा इजलास (पेसी) तोक्ने एकल तजबिजले गम्भीर विवाद निम्त्यायो । स्वचालित र सामूहिक सुधार मूल्याङ्कन गर्नुहोस् ।',
      introduction:
        'न्यायपालिकाको प्रशासनिक नेतृत्व व्यक्तिमुखी तजबिजबाट मुक्त भई पारदर्शी स्वचालन र सामूहिक उत्तरदायित्वमा चल्नुपर्दछ ।',
      sections: [
        [
          '१. एकल पेसी तजबिजको जोखिम',
          'संवेदनशील राजनीतिक र कर मुद्दामा मनमौजी इजलास तोकिँदा "बेन्च सपिङ" र "सेटिङ" को आशङ्काले न्यायिक विश्वास खस्कियो ।',
        ],
        [
          '२. स्वचालित गोलाप्रथा र सामूहिक व्यवस्थापन',
          'सबै तहका अदालतमा स्थायी **स्वचालित (Random/Gola) पेसी प्रणाली** लागू गर्ने र सरुवा, बजेट तथा IT सुधारका लागि वरिष्ठ न्यायाधीश सम्मिलित **सामूहिक व्यवस्थापन समिति** सक्रिय पार्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्वचालित पेसी प्रणाली र सामूहिक न्यायिक व्यवस्थापनले धारा १३६ को मर्म र जनविश्वास दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Exposed bench-shopping risks under past unchecked Chief Justice case allocation.', 'एकल पेसी तजबिजले निम्त्याएको बेन्च सपिङ र अविश्वास औँल्याइएको ।'],
      ['Endorsed permanent automated random bench assignment plus senior-justice collegial committees.', 'स्थायी स्वचालित गोलाप्रथा र सामूहिक व्यवस्थापन समिति सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2273',
    subject: 'Civic Responsibility & Ethics',
    marks: 5,
    sourceTitle: 'Constitution Art. 48 & Civic Engagement Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Duty to Protect Public Property & Environment (Art. 48(d)): From Slogan to Practice',
      question:
        'Even as citizens rightly demand services under Articles 16–46, vandalism of public buses during protests, littering of public parks, and tax evasion violate Art. 48 duties. How can schools and municipalities foster active civic stewardship?',
      introduction:
        'Rights without reciprocal civic duty hollow out common spaces; durable democracy pairs public entitlements with shared stewardship.',
      sections: [
        [
          '1. Non-Justiciable Nature vs Moral Necessity',
          'Though **Article 48** (loyalty, Constitution obedience, national service, protecting public/cultural property) carries moral rather than direct punitive court force, burning public buses and vandalizing heritage hurts ordinary citizens far more than rulers.',
        ],
        [
          '2. Positive Civic Nudges & Restitution Rules',
          'Embed hands-on **community clean-ups, tax literacy, and constitutional civics** inside school curricula; award visible citizen-honor recognitions to honest tax-payers and ward park caretakers; and enforce **civil restitution fines** requiring protest organizers to pay for intentionally torched public property.',
        ],
      ],
      conclusion:
        'Civic education, positive ward recognition, and strict vandalism restitution transform Art. 48 into everyday democratic discipline.',
    },
    ne: {
      title: 'सार्वजनिक सम्पत्ति र वातावरण सुरक्षाको नागरिक कर्तव्य (धारा ४८(घ)): व्यवहारिक रूपान्तरण',
      question:
        'नागरिकले मौलिक हक मागे पनि आन्दोलनमा सरकारी गाडी जलाउने, पार्क फोहोर गर्ने र कर छल्ने प्रवृत्तिले धारा ४८ को कर्तव्य उपेक्षित छ । नागरिक उत्तरदायित्व कसरी बढाउने ?',
      introduction:
        'अधिकार र कर्तव्य एउटै सिक्काका दुई पाटा हुन्; सार्वजनिक सम्पत्तिको संरक्षणविना सुशासन र समृद्धि सम्भव हुँदैन ।',
      sections: [
        [
          '१. नैतिक दायित्व र हानिकारक संस्कृति',
          'धारा ४८ अदालतबाट सिधै दण्डनीय नभए पनि आन्दोलनका नाममा सार्वजनिक सवारी र संरचना तोडफोड गर्दा करदाता नागरिककै अर्बौँ क्षति हुन्छ ।',
        ],
        [
          '२. सकारात्मक संस्कार र क्षतिपूर्ति नियम',
          'विद्यालय तहमै व्यवहारिक **नागरिक शिक्षा र कर साक्षरता**, इमानदार करदाताको सम्मान, तथा विरोधमा सार्वजनिक सम्पत्ति जलाउने आयोजकबाटै **देवानी क्षतिपूर्ति असुलउपर** कडाइ गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नागरिक शिक्षा, सम्मान र तोडफोड क्षतिपूर्ति नियमले धारा ४८ लाई व्यावहारिक जीवनशैली बनाउँछ ।',
    },
    rubric: [
      ['Clarified Art. 48 moral character alongside damage caused by protest arson and littering.', 'धारा ४८ को नैतिक प्रकृति र तोडफोड/कर छलीबाट हुने क्षति स्पष्ट पारिएको ।'],
      ['Balanced school civic/tax education and awards with civil restitution for torched public assets.', 'नागरिक शिक्षा, सम्मान र सार्वजनिक क्षति असुलउपर सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2274',
    subject: 'Labor Rights & Industrial Governance',
    marks: 5,
    sourceTitle: 'Constitution Art. 34(3), SEZ Act 2073 & Labor Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Constitutional Labor Rights (Art. 34(3)) vs "No-Strike" Clauses in Special Economic Zones (SEZs)',
      question:
        'Section 34 of the Special Economic Zone (SEZ) Act restricts workers’ strikes to lure export FDI—sparking constitutional challenges under Art. 34(3) (right to unionize and collective bargaining). Reconcile investor certainty with labor rights.',
      introduction:
        'Industrial competitiveness cannot survive either wildcat strikes or unconstitutional strips of basic trade-union dignity.',
      sections: [
        [
          '1. Constitutional Friction',
          '**Article 34(3)** guarantees every laborer the right to form trade unions and engage in collective bargaining under law; critics argue blanket SEZ strike bans conflict with both **Art. 34(3) and ILO Conventions 87/98**, risking international GSP/export sanctions.',
        ],
        [
          '2. Proportionate "Cooling-Off & Compulsory Arbitration" Compromise',
          'Replace blanket union suppression with **mandatory bipartite works-councils, strict 30-day peaceful mediation/cooling-off timelines, and binding Labor Court fast-track arbitration** inside SEZs—preserving the ultimate lawful right to strike strictly as a peaceful last resort after failed dialogue.',
        ],
      ],
      conclusion:
        'Fast-track SEZ mediation and works-councils assure investors uninterrupted factory floors while honoring Art. 34(3) and ILO standards.',
    },
    ne: {
      title: 'श्रमिक हक (धारा ३४(३)) बनाम विशेष आर्थिक क्षेत्र (SEZ) मा "हडताल निषेध" विवाद',
      question:
        'वैदेशिक लगानी आकर्षित गर्न SEZ ऐनले हडतालमा रोक लगाउँदा धारा ३४(३) को ट्रेड युनियन र सामूहिक सौदाबाजी हकसँग बाझिएको छ । लगानी सुरक्षा र श्रमिक हकबीच सन्तुलन लेख्नुहोस् ।',
      introduction:
        'औद्योगिक शान्ति र श्रमिकको संवैधानिक मर्यादा एकअर्काका विरोधी होइनन्; संवादमा आधारित विवाद समाधानले दुवै जोगाउँछ ।',
      sections: [
        [
          '१. संवैधानिक र ILO टकराव',
          'धारा ३४(३) र ILO मापदण्डअनुसार श्रमिकको सामूहिक सौदाबाजी अधिकार कुण्ठित गर्दा अन्तर्राष्ट्रिय निर्यात सुविधा (GSP) समेत जोखिममा पर्दछ ।',
        ],
        [
          '२. ३० दिने कुलिङ–अफ र द्रुत मध्यस्थता सन्तुलन',
          'पूर्ण प्रतिबन्धको सट्टा अनिवार्य **द्विपक्षीय कार्य–परिषद्, ३० दिने शान्तिपूर्ण मध्यस्थता (Cooling-off) र द्रुत श्रम अदालत निर्णय** राखी वार्ता पूर्ण असफल भए मात्र अन्तिम शान्तिपूर्ण उपाय मान्ने सन्तुलित मार्ग अपनाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य मध्यस्थता र कार्य–परिषद् संवादले लगानीकर्तालाई औद्योगिक स्थिरता र श्रमिकलाई संवैधानिक सम्मान दिन्छ ।',
    },
    rubric: [
      ['Identified conflict between SEZ blanket strike bans, Art. 34(3), and ILO standards.', 'SEZ हडताल निषेध र धारा ३४(३)/ILO मापदण्डबीचको द्वन्द्व स्पष्ट पारिएको ।'],
      ['Proposed bipartite works-councils, 30-day mediation cooling-off, and fast arbitration.', 'द्विपक्षीय परिषद्, ३० दिने मध्यस्थता र द्रुत मध्यस्थता सन्तुलन सुझाइएको ।'],
    ],
  }),
  p2Q({
    id: 'PSC-WR-2275',
    subject: 'Comparative Fiscal & Ethnic Federalism',
    marks: 10,
    sourceTitle: 'Constitution of Nepal 2072 & Comparative Federalism Literature',
    sourcePath: FED_PDF,
    en: {
      title: 'Comparative Federalism: Equalization & Minority Lessons From Canada, India & Switzerland for Nepal',
      question:
        'As a young "holding-together" federation, Nepal struggles with fiscal disparities, linguistic federalism tensions, and local tier friction. Draw three actionable lessons from Canadian, Indian, and Swiss federalism tailored to Nepal.',
      introduction:
        'Selective comparative learning helps Nepal cure institutional growing pains without blindly transplanting foreign structures.',
      sections: [
        [
          '1. Canadian Asymmetric & Equalization Wisdom',
          'Canada’s **Equalization Formula** and **Asymmetric Quebec cultural/immigration accords** show Nepal how uniform national standards can coexist cleanly with tailored fiscal/cultural arrangements for Karnali, Madhesh, and linguistic minorities.',
        ],
        [
          '2. Indian Cooperative Councils & GST-Style Harmonization',
          'India’s **Finance Commission, GST Council consensus voting**, and judicial *Basic Structure* discipline highlight the power of institutionalizing rules-based fiscal transfers and joint tax harmonization—while warning Nepal **never to copy India’s partisan Article 356 Governor dismissal abuse**.',
        ],
        [
          '3. Swiss Radical Subsidiarity & Inter-Cantonal Concordats',
          'Switzerland’s strict **Subsidiarity** rule (*confederation intervenes solely when cantons cannot*) and dense web of **horizontal Inter-Cantonal Concordats** model exactly how Nepal’s Art. 278 provinces and municipal clusters can share hospitals, waste plants, and water grids smoothly.',
        ],
        [
          '4. Caution Against Blind Borrowing',
          'Protect Nepal’s unique constitutional asset—explicit **constitutional recognition of the Local Level (753 units)**—missing in classic dual US/Canadian federations.',
        ],
      ],
      conclusion:
        'Combining Canadian asymmetric grants, Indian GST-style fiscal councils, and Swiss horizontal subsidiarity strengthens Nepal’s distinct three-tier republic.',
    },
    ne: {
      title: 'तुलनात्मक सङ्घीयता: क्यानडा, भारत र स्विट्जरल्यान्डबाट नेपालले सिक्नुपर्ने तीन पाठ',
      question:
        'वित्तीय असमानता र तहगत घर्षण झेलिरहेको नेपालको तीन–तह सङ्घीयताले क्यानडा, भारत र स्विट्जरल्यान्डको सङ्घीय अभ्यासबाट के–के ग्राह्य र त्याज्य पाठ सिक्नुपर्दछ ?',
      introduction:
        'अरू देशको अन्धानुकरण होइन, आफ्नै तीन–तह संविधानअनुकूल छनोटपूर्ण तुलनात्मक सिकाइले नेपालको सङ्घीयतालाई परिपक्व बनाउँछ ।',
      sections: [
        [
          '१. क्यानडा: समानीकरण र असममित सांस्कृतिक लचकता',
          'क्यानडाको **वित्तीय समानीकरण र क्युबेक असममित सम्झौता** ले नेपालमा कर्णाली/मधेसको विशिष्ट आवश्यकताअनुसार लचक नीति अपनाउने बाटो देखाउँछ ।',
        ],
        [
          '२. भारत: GST परिषद् सहमति तर गभर्नर दुरुपयोगबाट जोगिने पाठ',
          'भारतको **वित्त आयोग र GST परिषद्** को कर समन्वय ग्राह्य छ; तर **धारा ३५६ अनुसार प्रदेश सरकार बर्खास्त गर्ने दुरुपयोग** नेपालले कदापि नक्कल गर्नु हुँदैन ।',
        ],
        [
          '३. स्विट्जरल्यान्ड: सहायकता (Subsidiarity) र अन्तर–प्रान्तीय सम्झौता',
          'स्विस सहायकता सिद्धान्त र **अन्तर–क्यान्टन सम्झौता** ले नेपालका प्रदेश र पालिकाबीच साझा अस्पताल/फोहोर/खानेपानी सहकार्य सिकाउँछ ।',
        ],
        [
          '४. नेपालको मौलिक तीन–तह शक्ति रक्षा',
          'स्थानीय तहलाई संवैधानिक स्वायत्तता दिनु नेपालको अद्वितीय सबल पक्ष हो, जसलाई जोगाएर अघि बढ्नुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्यानडाको समानीकरण, भारतको कर परिषद् र स्विट्जरल्यान्डको सहायकताले नेपालको तीन–तह सङ्घीयतालाई सुदृढ बनाउँछ ।',
    },
    rubric: [
      ['Extracted specific fiscal/cultural lessons from Canada, India (warning vs Art. 356 abuse), and Switzerland.', 'क्यानडा, भारत (धारा ३५६ चेतावनीसहित) र स्विट्जरल्यान्डका विशिष्ट पाठ तुलना गरिएको ।'],
      ['Preserved Nepal’s unique constitutional local tier while applying horizontal concordats/subsidiarity.', 'नेपालको तीन–तह मौलिकता जोगाउँदै सहायकता र तेर्सो सहकार्य सुझाइएको ।'],
    ],
  }),
];
