import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const FED_PDF = '/materials/nepal-parichaya-federal-structure.pdf';
const HERITAGE_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';

export const PAPER_4_BATCH_K_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4296',
    subject: 'Administrative Law & Natural Justice',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 & Judicial Principles of Natural Justice',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting Legally Sound Show-Cause Notices (*Spastikaran*) in Statutory License Cancellations',
      question:
        'Courts routinely quash government revocations of quarry, clinic, or contractor licenses on certiorari because officers issue vague, pre-judgmental, or unserved *Spastikaran* notices. Draft the essential legal anatomy of a court-proof Show-Cause Notice.',
      introduction:
        'A defective show-cause notice violates *audi alteram partem*, invalidating subsequent enforcement regardless of the underlying violation.',
      sections: [
        [
          '1. Substantive Elements Preventing *Void* Proceedings',
          '**Exact Statutory Charge & Factual Particulars**: Cite the exact Act/Rule section violated alongside inspection dates, lab results, or measured deviations rather than generic "misconduct" allegations.',
          '**Non-Prejudicial Language & Reasonable Cure Window**: Phrase allegations provisionally ("why license should not be suspended") rather than announcing guilt prematurely, granting statutory defense days (typically 7–15 days) and inspection dossier access.',
        ],
        [
          '2. Proof of Service & Reasoned Final Order',
          'Record **Verifiable *Myad Tameli* Service** (personal receipt, registered post, or Ward-witnessed pasting) before starting statutory countdowns.',
          'Address every defense point inside the **Final Speaking Order (*Reasoned Decision*)** explaining proportionality and statutory appeal routes.',
        ],
      ],
      conclusion:
        'Precise statutory citations, neutral phrasing, and verified notice service immunize administrative enforcement against procedural judicial reversal.',
    },
    ne: {
      title: 'इजाजतपत्र खारेजीमा कानुनी रूपले त्रुटिरहित स्पष्टीकरण (Show-Cause Notice) मस्यौदा गर्ने विधि',
      question:
        'क्रसर, क्लिनिक वा ठेकेदारको इजाजतपत्र खारेज गर्दा अधिकारीले अस्पष्ट, पूर्वग्रही वा रीत नपुर्‍याई स्पष्टीकरण सोधेका कारण अदालतबाट उत्प्रेषण आदेशले निर्णय बदर हुने गरेको छ । अदालतमा टिक्ने स्पष्टीकरण पत्रको कानुनी संरचना तयार पार्नुहोस् ।',
      introduction:
        'सुनुवाइको उचित मौका (Audi Alteram Partem) नदिई वा त्रुटिपूर्ण सूचनाका आधारमा गरिएको कारबाही जतिसुकै गम्भीर कसुर भए पनि कानुनी रूपमा खारेज हुन्छ ।',
      sections: [
        [
          '१. निर्णय बदर हुन नदिने सारभूत तत्वहरू',
          '**स्पष्ट कानुनी दफा र तथ्यगत विवरण**: सामान्य ‘अवाञ्छित कार्य’ भन्नुको सट्टा उल्लङ्घन भएको ऐन/नियमको दफा, स्थलगत निरीक्षण मिति र परीक्षण प्रतिवेदनको ठोस तथ्य खुलाउनुपर्छ ।',
          '**पूर्वाग्रहरहित भाषा र प्रतिवाद अवधि**: पहिले नै दोषी ठहर नगरी ‘किन कारबाही नगर्ने ?’ भन्ने खुला भाषा प्रयोग गर्दै कानुनी म्याद (७–१५ दिन) र प्रमाण कागजात हेर्ने सुविधा दिनुपर्छ ।',
        ],
        [
          '२. म्याद तामेली प्रमाण र सकारण अन्तिम निर्णय',
          'व्यक्तिगत बुझाइ, हुलाक रसिद वा वडा साक्षीको मुचुल्कासहितको **वैध म्याद तामेली अभिलेख** सुरक्षित भएपछि मात्र म्याद गणना गर्नुपर्छ ।',
          'अन्तिम निर्णयमा प्रतिवादीको प्रत्येक जिकिरको कानुनी खण्डन र **पुनरावेदन लाग्ने निकाय** स्पष्ट उल्लेख गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ठोस तथ्य, पूर्वाग्रहरहित भाषा र रीतपूर्वकको म्याद तामेलीले प्रशासनिक कारबाहीलाई न्यायिक परीक्षणमा बलियो र टिकाउ बनाउँछ ।',
    },
    rubric: [
      ['Ensures exact statutory citations, factual inspection details, and neutral phrasing', 'स्पष्ट दफा, तथ्यगत विवरण र पूर्वाग्रहरहित भाषा सुनिश्चित गरेको'],
      ['Requires verifiable Myad Tameli proof and reasoned final speaking orders', 'रीतपूर्वक म्याद तामेली प्रमाण र सकारण अन्तिम निर्णय समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4297',
    subject: 'Quasi-Judicial & Constitutional Liberty',
    marks: 10,
    sourceTitle: 'Constitution Art. 20, Art. 133 & Local Administration Act 2028',
    sourcePath: CONST_PDF,
    en: {
      title: 'Night-Time Preventive Detention Compliance & *Habeas Corpus* Safeguards for CDOs',
      question:
        'When Chief District Officers (CDOs) exercise preventive detention or summary public-order custody powers during violent unrest or black-marketing raids, hasty omissions invite Supreme/High Court *Habeas Corpus* writs and strictures. Detail the mandatory constitutional custody checklist.',
      introduction:
        'Personal liberty under Article 17 and Justice Rights under Article 20 leave zero administrative discretion over detention formalities.',
      sections: [
        [
          '1. Constitutional Arrest & 24-Hour Production Mandates',
          '**Immediate Grounds Disclosure & Counsel Access**: Serve written arrest reasons in plain Nepali at the moment of detention and permit immediate family notification and legal consultation.',
          '**Mandatory 24-Hour Judicial Remand**: Produce detainees before the competent judicial/quasi-judicial authority within 24 hours excluding genuine travel time, supported by contemporaneous medical health checks (*Janch-Bujh*).',
        ],
        [
          '2. Strict Thresholds for Preventive Detention (Public Security Act)',
          'Invoke preventive detention *exclusively* upon documented, imminent threats to sovereignty or public order—never as a substitute for ordinary criminal investigation—issuing mandatory written advisory-board notices within statutory deadlines.',
        ],
      ],
      conclusion:
        'Strict adherence to 24-hour remand, medical screening, and written arrest grounds protects public order without violating Article 20.',
    },
    ne: {
      title: 'प्रमुख जिल्ला अधिकारीको आकस्मिक हिरासत अधिकार र बन्दीप्रत्यक्षीकरण (Habeas Corpus) बाट जोगिने संवैधानिक कार्यविधि',
      question:
        'प्रमुख जिल्ला अधिकारीले शान्ति सुरक्षा वा कालोबजारी नियन्त्रणमा राति कसैलाई नियन्त्रणमा लिँदा प्रक्रियागत त्रुटि भए अदालतबाट बन्दीप्रत्यक्षीकरण आदेश जारी भई प्रशासनमाथि न्यायिक टिप्पणी हुने गर्छ । अनिवार्य संवैधानिक कार्यसूची प्रस्तुत गर्नुहोस् ।',
      introduction:
        'संविधानको धारा १७ र २० ले सुनिश्चित गरेको वैयक्तिक स्वतन्त्रता र न्यायसम्बन्धी हकमा प्रशासनिक तजबिज चल्दैन ।',
      sections: [
        [
          '१. पक्राउ र २४ घण्टाभित्र उपस्थितिको संवैधानिक सर्त',
          '**तत्काल कारण सूचना र कानुन व्यवसायी पहुँच**: पक्राउ पर्नासाथ स्पष्ट नेपाली भाषामा कारण सहितको पक्राउ पुर्जी थमाई परिवार र वकिलसँग सम्पर्क गर्न दिनुपर्छ ।',
          '**२४ घण्टे म्याद र स्वास्थ्य जाँच**: बाटोको म्यादबाहेक २४ घण्टाभित्रै अधिकारप्राप्त अधिकारी वा अदालतमा उपस्थित गराई अनिवार्य शारीरिक स्वास्थ्य परीक्षण अभिलेख राख्नुपर्छ ।',
        ],
        [
          '२. सार्वजनिक सुरक्षा ऐनअन्तर्गत नजरबन्दको कठोर मापदण्ड',
          'नियमित फौजदारी अनुसन्धानको सट्टामा कहिल्यै नजरबन्द प्रयोग नगरी **तत्काल र गम्भीर शान्ति-सुरक्षा खतराको लिखित प्रमाण** का आधारमा मात्र आदेश दिई परामर्श बोर्डलाई सूचित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लिखित कारण पुर्जी, स्वास्थ्य परीक्षण र २४-घण्टे न्यायिक म्यादको पूर्ण पालनाले कानुनी शासन र मानव अधिकारको रक्षा गर्छ ।',
    },
    rubric: [
      ['Applies Article 20 immediate written grounds, lawyer access, and 24-hour remand', 'धारा २० अनुसार लिखित कारण, वकिल पहुँच र २४-घण्टे म्याद राखेको'],
      ['Restricts Public Security detention strictly to documented threats with medical logs', 'प्रमाणीत खतरा र स्वास्थ्य जाँचसहित मात्र नजरबन्द सीमित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4298',
    subject: 'Legislative-Executive Relations',
    marks: 5,
    sourceTitle: 'Constitution Art. 103 / 187 & Provincial Assembly Rules',
    sourcePath: FED_PDF,
    en: {
      title: 'Handling Provincial Assembly Privilege Summons & Ministerial Committee Accountability',
      question:
        'Provincial secretaries and division chiefs increasingly face legislative committee summons and privilege notices over delayed responses or contradictory implementation data. Design a disciplined Secretariat protocol for parliamentary appearances.',
      introduction:
        'Constructive respect for legislative oversight upholds democratic accountability while preserving administrative neutrality.',
      sections: [
        [
          '1. Pre-Appearance Brief Verification & Civil Service Demarcation',
          '**Single Verified Data Pack**: Reconcile LMBIS/SuTRA financial progress figures with executing divisions 72 hours prior to committee hearings so senior officers never cite conflicting numbers on record.',
          '**Policy vs Execution Boundary**: Present factual legal constraints, budget cashflows, and operational risks respectfully while letting Ministers answer political policy trade-offs.',
        ],
        [
          '2. Action-Taken Compliance Trackers',
          'Maintain a **Ministerial Legislative Directive Register** tracking every House/Committee directive with named action officers and 15-day written progress replies to avert privilege disputes.',
        ],
      ],
      conclusion:
        'Verified briefing packs and disciplined 15-day compliance trackers turn legislative scrutiny into constructive administrative improvement.',
    },
    ne: {
      title: 'प्रदेश सभा विशेषाधिकार सूचना र संसदीय समितिमा प्रशासनिक जवाफदेहिता व्यवस्थापन',
      question:
        'तथ्याङ्क फरक पर्दा वा निर्देशन कार्यान्वयन ढिला हुँदा प्रादेशिक सचिव र कार्यालय प्रमुखहरू संसदीय समितिको कडा सोधपुछ तथा विशेषाधिकार चेतावनीमा पर्ने गरेका छन् । संसदीय समितिसमक्ष उपस्थितिको कार्यविधि तयार पार्नुहोस् ।',
      introduction:
        'व्यवस्थापिकीय निगरानीको सम्मान गर्नु लोकतान्त्रिक प्रशासनको धर्म हो, जसमा कर्मचारीले तथ्यपरक र तटस्थ भूमिका निर्वाह गर्नुपर्छ ।',
      sections: [
        [
          '१. उपस्थितिपूर्व तथ्याङ्क रुजु र नीति–कार्यान्वयन सीमा',
          '**एकीकृत प्रमाणित ब्रिफिङ नोट**: समितिमा जानु ७२ घण्टाअगावै LMBIS/SuTRA र फिल्ड कार्यालयको प्रगति तथ्याङ्क एकरूप पारी फरक-फरक अंक बोलिने जोखिम हटाउनुपर्छ ।',
          '**तटस्थ प्राविधिक प्रस्तुति**: प्रशासनिक अधिकारीले कानुनी र बजेट सीमाका तथ्य मात्र राखी राजनीतिक नीतिगत प्रश्नको जवाफ मन्त्रीका लागि छोड्नुपर्छ ।',
        ],
        [
          '२. समिति निर्देशन कार्यान्वयन अभिलेख',
          'मन्त्रालयमा **संसदीय निर्देशन अनुगमन रजिस्टर** राखी प्रत्येक निर्देशनमा जिम्मेवार अधिकृत तोकी १५ दिनभित्र लिखित प्रगति विवरण पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'एकैखाले प्रमाणित तथ्याङ्क र समयबद्ध लिखित प्रतिवेदनले संसद् र कार्यपालिकाबीच विश्वासिलो समन्वय कायम गर्छ ।',
    },
    rubric: [
      ['Reconciles LMBIS/SuTRA progress briefs 72 hours ahead of legislative hearings', 'संसदीय समितिपूर्व ७२ घण्टाअगावै तथ्याङ्क रुजु कार्यविधि देखाएको'],
      ['Maintains neutral civil service fact-reporting paired with 15-day compliance trackers', 'तटस्थ प्राविधिक प्रस्तुति र १५-दिने निर्देशन अनुगमन अभिलेख राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4299',
    subject: 'Federalism & Inter-Governmental Law',
    marks: 10,
    sourceTitle: 'Federation, Province & Local Level (Coordination & Inter-Relation) Act 2077',
    sourcePath: FED_PDF,
    en: {
      title: 'Drafting Binding Inter-Governmental Coordination Agreements Under Act 2077',
      question:
        'Joint watershed management, shared metropolitan solid-waste corridors, and cross-border irrigation canals frequently collapse due to informal verbal promises between municipalities and provinces. Draft the structural clauses of a binding Inter-Governmental Agreement under the Coordination Act 2077.',
      introduction:
        'Informal handshakes cannot survive electoral transitions or shared-cost budget disputes between autonomous federal units.',
      sections: [
        [
          '1. Core Legal & Financial Architecture',
          '**Jurisdictional Mandate & Concurrent Authority Citation**: Anchor the MoU explicitly to Constitution Articles 232/235 and Coordination Act 2077 Sections 10–14, attaching identical Assembly resolutions from each signatory unit.',
          '**Escrow Cost-Sharing & Default Offset Formula**: Specify exact capital/O&M contribution ratios deposited into a ring-fenced joint project account alongside binding fiscal dispute resolution.',
        ],
        [
          '2. Governance, Sunset & Dispute Escalation Clauses',
          'Establish a **Joint Executive Steering Committee** rotating chairpersonship annually, with clear deadlock escalation to the Provincial Coordination Council or Inter-Governmental Fiscal Council.',
          'Define **Asset Ownership & Post-Term Maintenance Rules** so completed cross-border infrastructure never becomes orphaned.',
        ],
      ],
      conclusion:
        'Assembly-ratified charters with ring-fenced escrow financing convert fragile inter-governmental cooperation into durable joint delivery.',
    },
    ne: {
      title: 'संघ, प्रदेश र स्थानीय तह (समन्वय तथा अन्तरसम्बन्ध) ऐन २०७७ बमोजिम बाध्यकारी अन्तर-सरकारी सम्झौता मस्यौदा',
      question:
        'साझा जलाधार संरक्षण, अन्तर-पालिका फोहोरमैला व्यवस्थापन र सिँचाइ नहरका योजना स्थानीय तह र प्रदेशबीचको अनौपचारिक समझदारी भङ्ग हुँदा अलपत्र पर्ने गरेका छन् । ऐन २०७७ अनुरूप बाध्यकारी सम्झौताको ढाँचा बनाउनुहोस् ।',
      introduction:
        'निर्वाचन वा नेतृत्व परिवर्तनपछि पनि निरन्तरता पाउन स्वायत्त सरकारहरूबीच कानुनी तथा वित्तीय दायित्व स्पष्ट भएको सम्झौता अपरिहार्य हुन्छ ।',
      sections: [
        [
          '१. कानुनी आधार र वित्तीय साझेदारी संरचना',
          '**संवैधानिक र सभा अनुमोदन**: संविधानको धारा २३२/२३५ र समन्वय ऐन २०७७ उल्लेख गरी सहभागी प्रत्येक सभाबाट अनुमोदित समान निर्णय सम्झौताको अनुसूचीमा राख्नुपर्छ ।',
          '**संयुक्त एस्क्रो कोष सूत्र**: पुँजीगत निर्माण र वार्षिक मर्मत खर्चको हिस्सा स्पष्ट तोकी संयुक्त खातामा जम्मा गर्ने र नतिरेमा अनुदानबाट मिलान हुने सर्त राख्नुपर्छ ।',
        ],
        [
          '२. सञ्चालन समिति र विवाद समाधान संयन्त्र',
          'वार्षिक आलोपालो अध्यक्षता रहने **संयुक्त कार्यकारिणी समिति** गठन गरी गतिरोध आएमा प्रदेश समन्वय परिषद् वा अन्तर-प्रदेश परिषद्मा जाने स्पष्ट व्यवस्था गर्नुपर्छ ।',
          'आयोजना सकिएपछिको **सम्पत्ति स्वामित्व र मर्मत दायित्व** सुरुमै लिखतमा तय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सभाबाट अनुमोदित लिखत र संयुक्त कोषको सर्तले तीन तहका सरकारबीचका साझा पूर्वाधारलाई दीर्घकालीन स्थायित्व दिन्छ ।',
    },
    rubric: [
      ['Grounds agreements in Art. 232/235, Act 2077, and Assembly ratification annexes', 'संविधान धारा २३२/२३५ र सभा अनुमोदन अनुसूची स्पष्ट पारेको'],
      ['Includes ring-fenced escrow cost-sharing, rotating steering chairs, and asset rules', 'एस्क्रो कोष सूत्र, आलोपालो समिति र सम्पत्ति स्वामित्व बुँदा राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4300',
    subject: 'Local Quasi-Judicial Practice',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 Section 47(1) & 47(2)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Auditing Local Judicial Committee (*Nyayik Samiti*) Jurisdiction Boundaries (Sec. 47(1) vs (2) LGOA)',
      question:
        'Deputy Mayors chairing Judicial Committees occasionally issue final binding verdicts on felony assaults, land-title invalidations, or corporate contracts outside their statutory remit—exceeding Section 47(1) adjudication vs Section 47(2) mediation limits. Design a clean jurisdictional audit protocol.',
      introduction:
        'Conflating adjudication (*Nirnaya*) powers under Sec. 47(1) with mediation-only (*Melmilap*) disputes under Sec. 47(2) breeds void orders and fundamental-rights harms.',
      sections: [
        [
          '1. Strict Registry Intake Screening Gate',
          '**Two-Track Statutory Classification Stamp**: Require the Legal Officer attached to the Judicial Committee to sign a mandatory jurisdictional gate sheet before docket registration—separating 13 adjudicable petty disputes (Sec. 47(1)) from 11 mediation-only matters (Sec. 47(2), including domestic/conjugal or <1-year assault cases).',
          '**Immediate Referral of Criminal/Title Offenses**: Forward criminal bodily harm, fraud, or *Malpot* deed-cancellation suits immediately to Police or District Courts rather than holding coercive mediation.',
        ],
        [
          '2. Annual District Judge Bench-Audit & Legal Aid',
          'Invite **District Court Inspections** annually to audit *Nyayik Samiti* case registers, verifying that Section 47(2) compromises remain strictly voluntary without Deputy Mayor coercion.',
        ],
      ],
      conclusion:
        'Mandatory intake jurisdiction checks and clear mediation-vs-verdict boundaries keep local justice lawful, accessible, and respected.',
    },
    ne: {
      title: 'स्थानीय न्यायिक समितिको क्षेत्राधिकार सीमा (दफा ४७(१) र ४७(२) लोजोआ) लेखापरीक्षण र नियमन',
      question:
        'उपप्रमुखको नेतृत्वमा रहेको न्यायिक समितिले क्षेत्राधिकार नाघेर फौजदारी कुटपिट, जग्गाको स्वामित्व बदर वा ठूला ठेक्का विवादमा निर्णय सुनाउने समस्या देखिएको छ । दफा ४७(१) को निर्णय र ४७(२) को मेलमिलाप सीमा कसरी कडाइ गर्ने ?',
      introduction:
        'निर्णय गर्ने अधिकार र मेलमिलाप मात्र गराउन पाउने विवादबीचको कानुनी रेखा नचिन्दा स्थानीय न्यायिक आदेशहरू बदर हुने र पीडित थप मर्कामा पर्ने हुन्छ ।',
      sections: [
        [
          '१. दर्ता चरणमै अनिवार्य क्षेत्राधिकार छनोट',
          '**दुई-ट्र्याक कानुनी प्रमाणीकरण**: न्यायिक समितिमा उजुरी दर्ता गर्नुअघि कानुन अधिकृतले दफा ४७(१) का १३ निर्णययोग्य र ४७(२) का ११ मेलमिलापयोग्य विवाद स्पष्ट छुट्याई सहीछाप गर्नुपर्छ ।',
          '**गम्भीर फौजदारी र हकसफा मुद्दा पन्छाउने**: गम्भीर कुटपिट, लिखत बदर वा ठगीका निवेदनमा दबाबमूलक मेलमिलाप नगरी तत्काल प्रहरी वा जिल्ला अदालतमा पठाउनुपर्छ ।',
        ],
        [
          '२. जिल्ला न्यायाधीशबाट वार्षिक मिसिल निरीक्षण',
          'जिल्ला अदालतको समन्वयमा वार्षिक मिसिल परीक्षण गरी मेलमिलाप स्वेच्छिक भए/नभएको र आदेशको ढाँचा कानुनसम्मत भए/नभएको जाँच गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दर्ता तहकै कानुनी जाँच र अदालतको आवधिक निरीक्षणले स्थानीय न्यायिक समितिको गरिमा र कानुनी वैधता सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Separates Sec. 47(1) 13 adjudicable cases from Sec. 47(2) 11 mediation cases cleanly', 'दफा ४७(१) निर्णय र ४७(२) मेलमिलाप क्षेत्राधिकार स्पष्ट छुट्याएको'],
      ['Mandates Legal Officer intake gates, felony referrals, and District Judge audits', 'दर्ता तह कानुनी परीक्षण, फौजदारी प्रेषण र न्यायाधीश निरीक्षण जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4301',
    subject: 'Civil Code & Local Dispute Resolution',
    marks: 5,
    sourceTitle: 'National Civil Code 2074 — Servitudes & Public Pathways',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Resolving *Muluki Civil Code* Public Easement (*Sandi-Sarpan*) & Boundary Disputes',
      question:
        'Rural and urban wards face endless neighborhood standoffs over traditional walking trails, rainwater drainage outlets (*Nikaas*), and overhanging eaves (*Balesi*). Explain the quasi-judicial fact-finding protocol under the National Civil Code and LGOA.',
      introduction:
        'Resolving neighborhood easement clashes promptly at ward level prevents violent boundary feuds and years of costly civil litigation.',
      sections: [
        [
          '1. Historical Cadastral & Field Fact-Finding',
          '**Triangulated Evidence Inspection**: Combine Survey Office (*Napi*) trace maps (*Naksa Trace*), 2021 BS survey *Field Books*, and old-age community neighbor *Sarjamin* statements to verify historical public paths or natural drainage slopes.',
          '**Non-Obstruction & Proportionality Principles**: Enforce Civil Code easement norms protecting established access while balancing private privacy (e.g., frosted window rules or piped storm drains).',
        ],
        [
          '2. Enforceable Mediated Easements & Ward Survey Maps',
          'Record signed **GPS-Tagged *Milapatra* Maps** in Ward registers and transmit copies to Survey/Malpot offices so future parcel buyers respect recognized public pathways.',
        ],
      ],
      conclusion:
        'Cadastral trace checks paired with GPS-recorded *Milapatra* deeds provide durable peace in neighborhood boundary disputes.',
    },
    ne: {
      title: 'मुलुकी देवानी संहिताअन्तर्गत सँधियारको बाटो, निकास (Sandi-Sarpan) र बलेसी विवाद समाधान कार्यविधि',
      question:
        'वडा र पालिका स्तरमा परम्परागत गोरेटो बाटो, वर्षाको पानी निकास र घरको बलेसीसम्बन्धी छिमेकी विवाद अत्यधिक आउने गरेका छन् । देवानी संहिता र स्थानीय शासन ऐनअनुसारको तथ्य जाँच कार्यविधि प्रस्तुत गर्नुहोस् ।',
      introduction:
        'सँधियार विवादको स्थानीय तहमै न्यायपूर्ण निरूपण हुँदा छिमेकी झगडा र जिल्ला अदालतको अनावश्यक मुद्दा चाप घट्छ ।',
      sections: [
        [
          '१. नापी अभिलेख र स्थलगत सर्जमिन जाँच',
          '**त्रिकोणात्मक प्रमाण परीक्षण**: नापी कार्यालयको ट्रेस नक्सा, २०२१ सालको फिल्डबुक र पुरानो साँध–सँधियारको स्थलगत सर्जमिन मुचुल्का भिडाएर परम्परागत बाटो वा पानी बग्ने प्राकृतिक ढलान पुष्टि गर्नुपर्छ ।',
          '**अवरोध निषेध र सन्तुलन**: स्थापित बाटो/निकास रोक्न नपाइने देवानी संहिताको नियम लागू गर्दै गोपनीयता र पाइप निकासको व्यवहारिक समाधान खोज्नुपर्छ ।',
        ],
        [
          '२. जियो-ट्याग मिलापत्र अभिलेखीकरण',
          'विवाद मिलेपछि **जीपीएस विन्दुसहितको मिलापत्र नक्सा** वडामा राखी नापी र मालपोतमा समेत अभिलेख पठाउँदा भविष्यमा जग्गा बिक्री हुँदासमेत विवाद बल्झिँदैन ।',
        ],
      ],
      conclusion:
        'नापी नक्सा र डिजिटल मिलापत्र अभिलेखले स्थानीय स्तरका सँधियार विवादलाई दिगो रूपमा अन्त्य गर्छ ।',
    },
    rubric: [
      ['Triangulates Napi trace maps, 2021 BS Field Books, and neighbor Sarjamin evidence', 'नापी ट्रेस, २०२१ फिल्डबुक र सँधियार सर्जमिन त्रिकोणात्मक परीक्षण गरेको'],
      ['Records GPS-tagged Milapatra easement deeds across Ward and Survey ledgers', 'जीपीएस मिलापत्र अभिलेख वडा र नापी कार्यालयमा सुरक्षित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4302',
    subject: 'Market Regulation & Consumer Law',
    marks: 5,
    sourceTitle: 'Consumer Protection Act 2075 — Inspection Officers',
    sourcePath: GG_PDF,
    en: {
      title: 'Enforcing Consumer Protection Act Summary Spot Fines by Market Inspection Officers',
      question:
        'Market inspection raids during *Dashain–Tihar* frequently draw accusations of selective targeting or procedural invalidity when traders challenge summary spot fines imposed by Inspection Officers. Design a legally defensible consumer inspection SOP.',
      introduction:
        'Festival raids fail when unstandardized sample seizures or missing witness memos force appellate dismissal of consumer fines.',
      sections: [
        [
          '1. Standardized Evidentiary Seizure & Summary Fine Rules',
          '**Digital Bodycam & Dual-Witness *Muchulka***: Record continuous video of expired shelf-stock, rigged digital scales, or missing MRP stickers alongside signatures from municipal ward reps and consumer-forum observers.',
          '**Exact Schedule-Based Fine Receipts**: Issue computerized/serialized Section 39 spot-fine challans matching exact statutory penalty bands (e.g., Rs. 5,000–3,00,000 by offense tier) payable strictly to TSA revenue accounts—never in cash.',
        ],
        [
          '2. Year-Round Risk-Based Surveillance & Sealed Lab Splits',
          'Leave one **Counter-Sealed Split Sample** with the shopkeeper during food-adulteration raids to preclude tampering allegations during prosecution.',
        ],
      ],
      conclusion:
        'Video-backed *Muchulkas*, split sample seals, and cashless TSA penalty challans make market enforcement swift and court-proof.',
    },
    ne: {
      title: 'उपभोक्ता संरक्षण ऐन २०७५ बमोजिम बजार निरीक्षण अधिकृतको तत्काल जरिवाना र अनुगमन कार्यविधि',
      question:
        'चाडबाडका बेला गरिने बजार अनुगमनमा प्रक्रिया नपुर्‍याई तत्काल जरिवाना तोकिँदा व्यवसायीबाट पक्षपातको आरोप लाग्ने र पुनरावेदनमा निर्णय बदर हुने गरेको छ । कानुनसम्मत बजार अनुगमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सबल प्रमाण र पारदर्शी मुचुल्काबिनै गरिने अनुगमनले कालोबजारी रोक्नुको सट्टा प्रशासनिक कारबाहीको विश्वसनीयता कमजोर बनाउँछ ।',
      sections: [
        [
          '१. डिजिटल प्रमाण संकलन र तत्काल जरिवाना रसिद',
          '**भिडियो अभिलेख र बहुपक्षीय मुचुल्का**: म्याद नाघेका सामग्री, कम तौल वा मूल्यसूची नभएको अवस्थाको निरन्तर भिडियो खिची स्थानीय वडा र उपभोक्ता प्रतिनिधिको रोहवरमा मुचुल्का उठाउनुपर्छ ।',
          '**नगदरहित राजस्व भौचर**: दफा ३९ अनुसार कसुरको तहअनुसार तोकिएको जरिवाना रसिद काटी बैंक/क्यूआरमार्फत सरकारी खातामा मात्र दाखिला गराउनुपर्छ ।',
        ],
        [
          '२. काउन्टर सिल नमुना र वर्षभरि अनुगमन',
          'मिसावट परीक्षणमा एक थान **काउन्टर सिल गरिएको नमुना व्यापारीलाई नै दिँदा** प्रयोगशाला नतिजामाथि शंका गर्ने ठाउँ रहँदैन ।',
        ],
      ],
      conclusion:
        'भिडियो प्रमाण, काउन्टर सिल नमुना र बैंकिङ जरिवाना प्रणालीले बजार अनुगमनलाई निष्पक्ष र प्रभावकारी बनाउँछ ।',
    },
    rubric: [
      ['Requires bodycam Muchulkas, split counter-sealed lab samples, and Sec. 39 challans', 'भिडियो मुचुल्का, काउन्टर सिल नमुना र दफा ३९ रसिद कार्यविधि बनाएको'],
      ['Mandates cashless TSA fine deposits alongside year-round risk inspections', 'नगदरहित राजस्व दाखिला र वर्षभरि जोखिम अनुगमन सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4303',
    subject: 'Civil Status & Citizenship Administration',
    marks: 10,
    sourceTitle: 'Constitution Part 2 & Nepal Citizenship Act 2063 (First Amendment 2080)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Verifying Citizenship by Descent, Naturalization & Non-Resident Nepali (NRN) Citizenship Trails',
      question:
        'District Administration Offices must verify delicate citizenship applications—including maternal-descent cases where the father is untraceable and NRN political-excluded citizenship certificates—under intense public scrutiny. Design a fair, error-proof verification SOP.',
      introduction:
        'Arbitrary rejection leaves rightful citizens stateless, while lax document checks compromise national security and sovereign identity.',
      sections: [
        [
          '1. Standardized Track-Specific Verification Checklists',
          '**Maternal Descent & Self-Declaration Verification**: Apply Section 3(5) rules fairly—accepting mother’s citizenship plus local *Sarjamin* and applicant’s verified self-declaration of untraceable father without demanding impossible paternal documents.',
          '**NRN Citizenship (Economic, Social & Cultural Rights)**: Verify prior renunciation/ancestral Nepali citizenship records from CCIMS alongside foreign citizenship proof while clearly encoding non-political status inside NID/CCIMS.',
        ],
        [
          '2. Digitized Inter-District *Dhadda* Verification & Dignity Protocol',
          'Verify parent records via **Centralized Citizenship Information Management System (CCIMS)** within 5 working days instead of forcing poor applicants to carry physical letters across districts.',
          'Prohibit discriminatory or demeaning questioning by frontline staff through clear Ministry circulars and 15-day statutory refusal orders giving written reasons.',
        ],
      ],
      conclusion:
        'Digital CCIMS cross-verification paired with humane, rule-bound *Sarjamin* checks prevents statelessness while safeguarding citizenship integrity.',
    },
    ne: {
      title: 'वंशज, अंगीकृत र गैरआवासीय नेपाली (NRN) नागरिकता प्रमाणपत्र प्रमाणीकरण र अभिलेख सुरक्षा कार्यविधि',
      question:
        'जिल्ला प्रशासन कार्यालयहरूले बाबुको ठेगान नभएको आमाको नामबाट वंशज नागरिकता र गैरआवासीय नेपाली नागरिकता जारी गर्दा संवेदनशील कानुनी परीक्षण गर्नुपर्छ । निष्पक्ष र त्रुटिरहित प्रमाणीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अनावश्यक झन्झटले वास्तविक नागरिक राज्यविहीन बन्ने र फितलो जाँचले राष्ट्रिय सुरक्षामा असर पर्ने भएकाले सन्तुलित कानुनी परीक्षण अपरिहार्य छ ।',
      sections: [
        [
          '१. वर्गअनुसार स्पष्ट प्रमाणीकरण मापदण्ड',
          '**आमाको नामबाट वंशज नागरिकता**: बाबुको पहिचान नखुलेको हकमा आमाको नागरिकता, स्थानीय सर्जमिन र आवेदकको स्वघोषणालाई कानुनबमोजिम सम्मान गर्दै असम्भव कागजात माग्नु हुँदैन ।',
          '**गैरआवासीय नेपाली नागरिकता**: पुर्ख्यौली नेपाली नागरिकताको अभिलेख र विदेशी नागरिकता प्रमाण रुजु गरी राजनीतिक अधिकारबाहेकको संकेत CCIMS मा स्पष्ट दर्ज गर्नुपर्छ ।',
        ],
        [
          '२. अन्तर-जिल्ला डिजिटल रुजु र मर्यादित व्यवहार',
          'गरिब नागरिकलाई अर्को जिल्लाको अभिलेख बोकेर हिँड्न नलगाई **एकीकृत नागरिकता प्रणाली (CCIMS)** मार्फत ५ दिनभित्रै आन्तरिक रुजु सम्पन्न गर्नुपर्छ ।',
          'नागरिकता अस्वीकृत गर्नुपरेमा १५ दिनभित्र लिखित कानुनी कारण दिनुपर्ने र कर्मचारीबाट मर्यादित व्यवहार अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल अभिलेख रुजु र मानवीय संवेदनशीलतासहितको कानुनी कार्यविधिले वास्तविक नागरिकको हक र राष्ट्रिय पहिचान दुवैको रक्षा गर्छ ।',
    },
    rubric: [
      ['Applies maternal-descent self-declaration rules fairly alongside NRN status encoding', 'आमाको नामबाट वंशज नागरिकता र गैरआवासीय संकेत स्पष्ट पारेको'],
      ['Uses 5-day internal CCIMS verification and reasoned written refusal safeguards', '५-दिने आन्तरिक CCIMS रुजु र लिखित अस्वीकृति कारण अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4304',
    subject: 'Civil Status & Immigration Coordination',
    marks: 5,
    sourceTitle: 'Nepal Citizenship Act 2063 Sec. 10–11 & Passport Act 2076',
    sourcePath: CONST_PDF,
    en: {
      title: 'Processing Dual-Citizenship Renunciation Verifications & Passport Surrender Audits',
      question:
        'High-profile disputes periodically erupt over officials or candidates who re-acquired Nepali citizenship after renouncing foreign nationality—or held uncancelled Nepali passports while holding foreign citizenship. Design a unified renunciation audit trail.',
      introduction:
        'Disconnected records between Embassies, Department of Passports, and CDO Offices create legal blind spots under Sections 10 and 11.',
      sections: [
        [
          '1. Integrated Immigration–Passport–CCIMS Alert Loop',
          '**Mandatory Renunciation Surrender Gate**: Require authenticated foreign government renunciation certificates (verified via MOFA/Nepali Mission apostille or official seal) before reactivating Nepali citizenship under Section 11.',
          '**Automatic Passport Revocation Sync**: Trigger instant electronic invalidation of old Nepali passports in Department of Passports & Immigration e-Gates the moment foreign naturalization or Section 10 cancellation logs into CCIMS.',
        ],
        [
          '2. Pre-Nomination & Public-Appointment Clearance Checks',
          'Run automated CCIMS–Passport status verification for constitutional appointees and civil service promotions to prevent post-appointment disqualification crises.',
        ],
      ],
      conclusion:
        'Real-time synchronization across CCIMS, Immigration, and Embassies closes dual-citizenship documentation loopholes cleanly.',
    },
    ne: {
      title: 'दोहोरो नागरिकता परित्याग प्रमाणीकरण र राहदानी सरेन्डर अभिलेख एकीकरण कार्यविधि',
      question:
        'विदेशी नागरिकता लिएपछि नेपाली नागरिकता रद्द नगरी राहदानी प्रयोग गर्ने वा पछि पुनः नेपाली नागरिकता लिँदा प्रक्रियागत विवाद आउने गरेको छ । एकीकृत नागरिकता–राहदानी मिलान प्रणाली तयार पार्नुहोस् ।',
      introduction:
        'दूतावास, राहदानी विभाग र जिल्ला प्रशासनबीच सूचना आबद्धता नहुँदा नागरिकता ऐनको दफा १० र ११ कार्यान्वयनमा कानुनी छिद्र देखिने गरेका छन् ।',
      sections: [
        [
          '१. अध्यागमन–राहदानी–नागरिकता प्रणाली आबद्धता',
          '**परित्याग प्रमाणको कूटनीतिक रुजु**: दफा ११ बमोजिम नागरिकता पुनः कायम गर्नुअघि सम्बन्धित देशबाट नागरिकता त्यागेको आधिकारिक प्रमाणपत्र नेपाली नियोग वा परराष्ट्रबाट प्रमाणीकरण गर्नुपर्छ ।',
          '**स्वचालित राहदानी निष्क्रियकरण**: विदेशी नागरिकता लिएको वा नागरिकता रद्द भएको सूचना CCIMS मा चढ्नासाथ राहदानी विभाग र अध्यागमनको ई-गेटमा पुरानो राहदानी स्वतः निष्क्रिय हुनुपर्छ ।',
        ],
        [
          '२. सार्वजनिक पद र मनोनयनपूर्व जाँच',
          'संवैधानिक नियुक्ति, उच्च पदस्थ सरुवा–बढुवा र निर्वाचन मनोनयनपूर्व नागरिकता तथा राहदानी स्थिति स्वतः परीक्षण गर्ने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सीसिएमएस, राहदानी र अध्यागमन प्रणालीको प्रत्यक्ष आबद्धताले दोहोरो नागरिकतासम्बन्धी कानुनी विवाद र पदमुक्तिको जोखिम अन्त्य गर्छ ।',
    },
    rubric: [
      ['Requires authenticated foreign renunciation proof before Sec. 11 reactivation', 'दफा ११ पुनः प्राप्तिका लागि प्रमाणित परित्याग कागजात अनिवार्य गरेको'],
      ['Syncs CCIMS updates automatically with Passport revocation and Immigration e-Gates', 'CCIMS, राहदानी र अध्यागमन प्रणालीको स्वचालित निष्क्रियकरण जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4305',
    subject: 'Media Law & Constitutional Rights',
    marks: 5,
    sourceTitle: 'Constitution Art. 19 & Press Council Act 2048 / Electronic Transactions Norms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Press Council & Online Media Regulation Within Constitutional Freedom of Expression (Art. 19)',
      question:
        'Provincial and municipal officials sometimes demand police cyber-arrests of journalists over critical corruption stories, while unchecked clickbait portals spread malicious defamation and extortion. How should administrators balance press freedom with accountability?',
      introduction:
        'Criminalizing journalism breaches Article 19’s constitutional press protection, yet statutory self-regulation remedies against blackmail defamation must remain swift.',
      sections: [
        [
          '1. Strict Non-Criminalization of Editorial Critique',
          '**Respect Article 19 Prior-Restraint Ban**: Prohibit CDOs, police, or *Palikas* from shutting down media servers, arresting editors under cybercrime clauses for public-interest reporting, or withholding public ads punitively.',
          '**Right-to-Reply & Administrative Rebuttals**: Direct offices facing factual inaccuracies to issue formal factual clarifications (*Khandan*) rather than police complaints.',
        ],
        [
          '2. Civil Defamation & Press Council Code Enforcement',
          'Route genuine blackmail, privacy breaches, or hate-speech violations strictly through **Press Council Nepal Code-of-Conduct Hearings** and Civil Code Chapter on Defamation rather than pre-trial detention.',
        ],
      ],
      conclusion:
        'Channeling media disputes through Press Council ethics and civil remedies protects investigative journalism while deterring extortion portals.',
    },
    ne: {
      title: 'संवैधानिक प्रेस स्वतन्त्रता (धारा १९) को सीमाभित्र अनलाइन सञ्चारमाध्यम र गालीबेइज्जती नियमन',
      question:
        'आलोचनात्मक समाचार प्रकाशन हुँदा स्थानीय वा प्रादेशिक अधिकारीले पत्रकारमाथि विद्युतीय अपराधअन्तर्गत पक्राउ गराउन खोज्ने, तर अर्कोतिर पहेँलो पत्रकारिताबाट चरित्रहत्या र मोलमोलाइ हुने द्वन्द्व छ । प्रशासनले सन्तुलन कसरी कायम गर्ने ?',
      introduction:
        'धारा १९ ले प्रेसलाई पूर्वप्रतिबन्धबाट जोगाएको छ, तसर्थ फौजदारी थुनाको सट्टा पेशागत आचारसंहिता र देवानी उपचार नै लोकतान्त्रिक मार्ग हो ।',
      sections: [
        [
          '१. समाचार लेखेकै भरमा फौजदारी कारबाही निषेध',
          '**पूर्वप्रतिबन्ध विरुद्ध संवैधानिक सम्मान**: सार्वजनिक सरोकारको समाचार लेखेका कारण वेबसाइट बन्द गराउने, विज्ञापन रोक्ने वा साइबर अपराधमा पक्राउ गर्ने कार्य पूर्णतः निषेध गर्नुपर्छ ।',
          '**तथ्यपरक खण्डन र सूचना पहुँच**: गलत तथ्य आएमा कार्यालयका प्रवक्तामार्फत प्रमाणसहित आधिकारिक खण्डन पठाई सच्याउन लगाउनुपर्छ ।',
        ],
        [
          '२. प्रेस काउन्सिल र देवानी उपचारको मार्ग',
          'गम्भीर बार्गेनिङ, गोपनीयता भङ्ग वा घृणास्पद सामग्रीमा थुनुवा कारबाहीको सट्टा **प्रेस काउन्सिलको आचारसंहिता उजुरी र देवानी संहिताको गालीबेइज्जती दाबी** बाट कानुनी उपचार खोज्नुपर्छ ।',
        ],
      ],
      conclusion:
        'फौजदारी दमन त्यागेर प्रेस काउन्सिल आचारसंहिता र देवानी न्यायिक मार्ग अवलम्बन गर्दा स्वतन्त्र र जिम्मेवार पत्रकारिता फस्टाउँछ ।',
    },
    rubric: [
      ['Upholds Article 19 ban on prior restraint and cyber-arrests over critical reporting', 'धारा १९ अनुसार समाचारकै कारण पक्राउ र पूर्वप्रतिबन्ध निषेध गरेको'],
      ['Routes genuine extortion or defamation strictly via Press Council and Civil Code', 'गालीबेइज्जती विवाद प्रेस काउन्सिल र देवानी उपचारबाट सुल्झाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4306',
    subject: 'Labor Inspection & Child Protection',
    marks: 5,
    sourceTitle: 'Child Labour (Prohibition & Regulation) Act 2056 & Constitution Art. 39',
    sourcePath: CONST_PDF,
    en: {
      title: 'Prosecuting Child Labor Violations in Brick Kilns, Factories & Domestic Sectors',
      question:
        'Joint inspections periodically rescue underage workers from seasonal brick kilns, transport helpers, and urban eateries, yet prosecutions fail due to poor age proof and family rehabilitation gaps. Design an effective child-labor enforcement & rescue SOP.',
      introduction:
        'Rescuing working children without prosecuting employers or securing school/family stipends merely pushes them back into hidden hazardous labor.',
      sections: [
        [
          '1. Admissible Evidence & Employer Deterrence',
          '**Medical Ossification + Birth-Registry Age Proof**: Collect municipal vital records or forensic hospital bone-age reports immediately during rescue so employers cannot claim minors were 18+.',
          '**Link Municipal Business License & Tax Clearance to Child-Free Audits**: Revoke industrial/kiln operating permits and impose statutory fines plus unpaid minimum wage back-pay ordered directly by Labor Offices.',
        ],
        [
          '2. Trauma-Informed Rescue & Rehabilitation Continuity',
          'Hand rescued minors immediately to **Municipal Child Welfare Officers & Safe Houses** with conditional school-reentry cash grants so poverty does not trigger immediate re-trafficking.',
        ],
      ],
      conclusion:
        'Forensic age documentation, business-license revocation, and school-stipend reintegration turn child-labor raids into lasting protection.',
    },
    ne: {
      title: 'इँटाभट्टा, कलकारखाना र घरेलु क्षेत्रमा बालश्रम कसुरको अभियोजन तथा उद्धार कार्यविधि',
      question:
        'इँटाभट्टा, यातायात र होटलबाट बालबालिका उद्धार गरिए पनि उमेर प्रमाण नपुग्दा र पुनर्स्थापना कमजोर हुँदा रोजगारदातामाथि मुद्दा नटिक्ने र बालबालिका पुनः श्रममै फर्कने गरेका छन् । प्रभावकारी बालश्रम नियन्त्रण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'उद्धारसँगै रोजगारदातालाई कानुनी सजाय र परिवारलाई शैक्षिक–आर्थिक सहायता नजोडेसम्म बालश्रमको चक्र तोड्न सकिँदैन ।',
      sections: [
        [
          '१. प्रमाण संकलन र इजाजतपत्रसँग आबद्ध कारबाही',
          '**जन्मदर्ता र स्वास्थ्य उमेर परीक्षण**: उद्धारकै दिन स्थानीय पञ्जीकरण अभिलेख वा अस्पतालबाट वैज्ञानिक उमेर प्रमाण संकलन गरी रोजगारदाताको झूटो उमेर दाबी खारेज गर्नुपर्छ ।',
          '**व्यावसायिक अनुमति खारेजी र पारिश्रमिक असुली**: बालश्रम राख्ने भट्टा वा उद्योगको स्थानीय व्यवसाय दर्ता र खरिद अनुमति रोकी श्रम कार्यालयबाट जरिवाना तथा बाँकी ज्याला भराउनुपर्छ ।',
        ],
        [
          '२. बालमैत्री पुनर्स्थापना र शैक्षिक भत्ता',
          'उद्धार गरिएका बालबालिकालाई तत्काल **स्थानीय बाल कल्याण अधिकारी र सुरक्षित गृह** मार्फत विद्यालय भर्ना तथा ससर्त पारिवारिक छात्रवृत्तिमा जोड्नुपर्छ ।',
        ],
      ],
      conclusion:
        'उमेर प्रमाणीकरण, इजाजत खारेजी र शैक्षिक पुनर्स्थापनाको एकीकृत कार्यविधिले बालश्रमविरुद्धको कारबाहीलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Secures birth-registry or medical bone-age proof alongside business license revocations', 'उमेर प्रमाण संकलन र व्यावसायिक इजाजत खारेजी कारबाही जोडेको'],
      ['Links rescued minors directly to safe houses and conditional school-reentry stipends', 'उद्धार गरिएका बालबालिकालाई सुरक्षित गृह र विद्यालय छात्रवृत्तिमा जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4307',
    subject: 'Public Health Law & Crisis Orders',
    marks: 5,
    sourceTitle: 'Infectious Disease Act 2020 & Disaster Risk Reduction Act 2074',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting Enforceable Epidemic Containment Orders (*Bandobast*) Under Infectious Disease Act 2020',
      question:
        'During sudden dengue, cholera, or novel respiratory outbreaks, hastily worded district lockdown or clinic closure orders get challenged as arbitrary or vague. Draft legal parameters for valid public-health *Bandobast* orders.',
      introduction:
        'Emergency health restrictions remain lawful only when anchored in epidemiological necessity, clear delegation, and proportionality.',
      sections: [
        [
          '1. Statutory Authority & Epidemiological Proportionality',
          '**Cite Explicit Section 2 Delegation & Medical Evidence**: Invoke Cabinet-delegated Section 2 authority alongside formal District Health Office outbreak advisories specifying affected wards, duration (max 14-day renewable windows), and exempted essential medical/food supply chains.',
          '**Proportional Least-Restrictive Measures**: Distinguish targeted quarantine wards or water-source bans from blanket movement freezes to satisfy constitutional proportionality.',
        ],
        [
          '2. Clear Penalties & Public Notice Publication',
          'Publish orders simultaneously in Nepali and local languages via district radio and portals, quoting exact Section 3 statutory penalties rather than inventing extra-legal police punishments.',
        ],
      ],
      conclusion:
        'Evidence-backed, time-bound *Bandobast* orders safeguard epidemic response against legal challenges and administrative overreach.',
    },
    ne: {
      title: 'सङ्क्रामक रोग ऐन २०२० बमोजिम महामारी नियन्त्रण आदेश (Bandobast Order) को कानुनी मस्यौदा मापदण्ड',
      question:
        'हैजा, डेंगु वा श्वासप्रश्वास महामारीका बेला हतारमा जारी गरिने जिल्ला निषेधाज्ञा वा बजार बन्दका आदेश अस्पष्ट हुँदा कानुनी चुनौती आउने गरेका छन् । वैध जनस्वास्थ्य आदेशका मापदण्ड तयार पार्नुहोस् ।',
      introduction:
        'आपत्कालीन स्वास्थ्य बन्देजहरू जनस्वास्थ्य प्रमाण, स्पष्ट अधिकार प्रत्यायोजन र समानुपातिकताको सिद्धान्तमा आधारित भए मात्र कानुनी रूपमा टिक्छन् ।',
      sections: [
        [
          '१. कानुनी अधिकार र जनस्वास्थ्य समानुपातिकता',
          '**दफा २ को प्रत्यायोजित अधिकार र स्वास्थ्य प्रतिवेदन**: मन्त्रिपरिषद्बाट प्रत्यायोजित अधिकार र स्वास्थ्य कार्यालयको लिखित महामारी प्रतिवेदन उद्धृत गरी प्रभावित क्षेत्र, अवधि (अधिकतम १४ दिन) र अत्यावश्यक आपूर्ति छुट स्पष्ट लेख्नुपर्छ ।',
          '**न्यूनतम आवश्यक बन्देज**: सम्पूर्ण जिल्ला ठप्प पार्नुको सट्टा प्रभावित वडा वा दूषित पानीको स्रोतमा लक्षित निषेध लागू गरी संवैधानिक समानुपातिकता जोगाउनुपर्छ ।',
        ],
        [
          '२. स्पष्ट दण्ड र व्यापक सार्वजनिक सूचना',
          'ऐनको दफा ३ बाहिरका मनपरी सजाय नतोकी स्थानीय भाषा र सञ्चारमाध्यमबाट पूर्वसूचना प्रसारण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्वास्थ्य प्रमाणमा आधारित, समय-सीमित र स्पष्ट सूचनायुक्त आदेशले महामारी नियन्त्रणलाई कानुनी र मानवीय दुवै दृष्टिले सबल बनाउँछ ।',
    },
    rubric: [
      ['Anchors Bandobast orders to Section 2 delegation, DHO data, and 14-day limits', 'दफा २ अख्तियारी, स्वास्थ्य प्रतिवेदन र १४-दिने समयसीमा तोकेको'],
      ['Maintains constitutional proportionality, supply-chain exemptions, and Sec. 3 fines', 'न्यूनतम बन्देज, अत्यावश्यक आपूर्ति छुट र दफा ३ दण्ड सीमित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4308',
    subject: 'International Criminal Cooperation',
    marks: 5,
    sourceTitle: 'Extradition Act 2070 & Mutual Legal Assistance Act 2070',
    sourcePath: CONST_PDF,
    en: {
      title: 'Assessing *Dual Criminality* & Human-Rights Assurances in Extradition Treaty Requests',
      question:
        'When a foreign state requests extradition of an individual residing in Nepal for financial fraud or cyber-theft, ministries and courts must strictly screen treaty safeguards before surrender. Explain the executive and judicial screening checklist.',
      introduction:
        'Extradition balances international anti-crime solidarity against sovereign constitutional protections against political persecution or torture.',
      sections: [
        [
          '1. Substantive Screening Gates Under Extradition Act 2070',
          '**Dual Criminality & Penalty Threshold**: Verify that the alleged offense is punishable under *both* foreign and Nepalese criminal statutes carrying at least 1 year imprisonment, checking against Nepal’s *non-extradition of political offenses* bar.',
          '**Specialty & Non-Torture Diplomatic Assurances**: Obtain binding diplomatic assurances guaranteeing the person will be tried *solely* for the extradited offense (*Rule of Specialty*) and never face death penalty or torture.',
        ],
        [
          '2. Diplomatic Forwarding & Judicial Hearing',
          'Route authenticated dossiers through **MOFA → Ministry of Home Affairs → Kathmandu District Court Inquiry**, guaranteeing full legal counsel and *Habeas/Appeal* rights before Cabinet final approval.',
        ],
      ],
      conclusion:
        'Strict dual-criminality checks and binding no-death-penalty assurances uphold Nepal’s treaty duties without compromising human rights.',
    },
    ne: {
      title: 'सुपुर्दगी अनुरोधमा दोहोरो अपराध (Dual Criminality) र मानव अधिकार सुनिश्चितताको परीक्षण कार्यविधि',
      question:
        'कुनै विदेशी राष्ट्रले वित्तीय ठगी वा साइबर अपराधमा नेपालमा रहेका व्यक्तिको सुपुर्दगी माग गर्दा कार्यपालिका र अदालतले कस्ता कानुनी तथा मानव अधिकार मापदण्ड परीक्षण गर्नुपर्छ ? कार्यसूची प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अन्तर्राष्ट्रिय अपराध नियन्त्रणमा सहयोग र राजनीतिक प्रतिशोध वा यातनाविरुद्ध नागरिकको संवैधानिक सुरक्षाबीच सन्तुलन राख्नु सुपुर्दगी कानुनको मर्म हो ।',
      sections: [
        [
          '१. सुपुर्दगी ऐन २०७० का सारभूत परीक्षण द्वार',
          '**दोहोरो अपराध र राजनीतिक अपराध निषेध**: आरोपित कार्य नेपाल र अनुरोध गर्ने दुवै देशको कानुनमा कम्तीमा १ वर्ष कैद हुने कसुर हो भनी जाँच्दै राजनीतिक प्रकृतिको अपराध भए अस्वीकार गर्नुपर्छ ।',
          '**विशेषताको नियम र कूटनीतिक प्रत्याभूति**: जुन कसुरमा लगिएको हो सोहीमा मात्र मुद्दा चलाइने र **मृत्युदण्ड वा यातना नदिइने** लिखित कूटनीतिक प्रत्याभूति लिनुपर्छ ।',
        ],
        [
          '२. कूटनीतिक र न्यायिक छानबिन प्रक्रिया',
          'परराष्ट्र हुँदै गृह मन्त्रालय र जिल्ला अदालतको न्यायिक जाँचबुझपछि प्रतिरक्षाको पूर्ण मौका दिएर मात्र अन्तिम निर्णय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दोहोरो अपराध परीक्षण र मृत्युदण्ड–निषेधको कूटनीतिक प्रत्याभूतिले सुपुर्दगी प्रक्रियालाई अन्तर्राष्ट्रिय मानव अधिकार मापदण्डअनुकूल राख्छ ।',
    },
    rubric: [
      ['Verifies dual criminality (>=1 year penalty) and political-offense exclusions', 'दोहोरो अपराध परीक्षण र राजनीतिक अपराध निषेध जाँच स्पष्ट पारेको'],
      ['Mandates Rule of Specialty, no-death-penalty assurances, and judicial hearing', 'विशेषताको नियम, मृत्युदण्ड-निषेध प्रत्याभूति र अदालत जाँचबुझ समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4309',
    subject: 'Diplomatic Law & Treaty Practice',
    marks: 5,
    sourceTitle: 'Nepal Treaty Act 2047 & Vienna Convention on Diplomatic Relations',
    sourcePath: CONST_PDF,
    en: {
      title: 'Drafting Multilateral Diplomatic *Credentials*, *Full Powers* & Instruments of Accession',
      question:
        'Nepalese delegations attending UN treaty conferences or signing bilateral development agreements risk diplomatic embarrassment if *Full Powers* or *Credentials* lack proper head-of-state/FM seal or treaty ratification authority. Outline standard treaty-drafting protocol.',
      introduction:
        'Under Article 7 of the Vienna Convention on the Law of Treaties, unauthorized signatures lack international legal validity.',
      sections: [
        [
          '1. Distinguishing *Credentials* vs *Full Powers*',
          '**Credentials (Conference Attendance)**: Signed by the Minister for Foreign Affairs empowering delegates to attend, debate, and adopt final conference texts—insufficient for binding treaty signature.',
          '**Full Powers (Treaty Signing)**: Formal instrument signed by President/Prime Minister or Foreign Minister after Cabinet approval authorizing named plenipotentiaries specifically to sign a designated convention (*ad referendum* or definitive).',
        ],
        [
          '2. Instruments of Ratification / Accession & Parliament Alignment',
          'Match parliamentary vs simple-majority ratification routes strictly under **Article 279 of the Constitution & Treaty Act 2047**, depositing authenticated sealed instruments with the UN Secretary-General or treaty depositary.',
        ],
      ],
      conclusion:
        'Accurate *Full Powers* instruments and Article 279 parliamentary alignment ensure seamless international legal validity of Nepal’s treaties.',
    },
    ne: {
      title: 'बहुपक्षीय कूटनीतिक ‘ओहदाको प्रमाणपत्र (Credentials)’, ‘पूर्ण अख्तियारी (Full Powers)’ र सम्मिलन लिखत मस्यौदा विधि',
      question:
        'संयुक्त राष्ट्रसंघ वा द्विपक्षीय सन्धि सम्मेलनमा नेपाली प्रतिनिधिमण्डलको अख्तियारपत्र वा प्रमाणीकरण प्रक्रिया त्रुटिपूर्ण हुँदा सन्धि हस्ताक्षर नै अमान्य हुने जोखिम रहन्छ । मानक सन्धि तथा कूटनीतिक लिखत कार्यविधि प्रस्तुत गर्नुहोस् ।',
      introduction:
        'भियना सन्धि अभिसन्धिको धारा ७ अनुसार अधिकारप्राप्त अख्तियारपत्रबिना गरिएको हस्ताक्षरले अन्तर्राष्ट्रिय कानुनी मान्यता पाउँदैन ।',
      sections: [
        [
          '१. ‘क्रिडेन्सियल्स’ र ‘फुल पावर्स’ बीचको स्पष्ट भिन्नता',
          '**ओहदाको प्रमाणपत्र (Credentials)**: सम्मेलनमा भाग लिन, बहस गर्न र मस्यौदा पारित गर्न परराष्ट्र मन्त्रीले जारी गर्ने अख्तियारी हो, तर यसले सन्धिमा अन्तिम हस्ताक्षर गर्ने अधिकार दिँदैन ।',
          '**पूर्ण अख्तियारी (Full Powers)**: मन्त्रिपरिषद्को निर्णयपछि राष्ट्रप्रमुख, प्रधानमन्त्री वा परराष्ट्र मन्त्रीको हस्ताक्षर र राज्यको छापसहित निश्चित सन्धिमा हस्ताक्षर गर्न दिइने विशेष लिखत हो ।',
        ],
        [
          '२. अनुमोदन वा सम्मिलन लिखत र संवैधानिक धारा २७९',
          'सन्धि ऐन २०४७ र संविधानको **धारा २७९** बमोजिम संसदीय अनुमोदन आवश्यक पर्ने विषय पहिचान गरी मात्र अनुमोदन वा सम्मिलन (Accession) को लिखत निक्षेपकसमक्ष बुझाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'त्रुटिरहित पूर्ण अख्तियारीपत्र र धारा २७९ को पालनाले नेपालका अन्तर्राष्ट्रिय सन्धि–सम्झौतालाई निर्विवाद कानुनी मान्यता दिलाउँछ ।',
    },
    rubric: [
      ['Distinguishes Credentials (debate/adoption) cleanly from Full Powers (treaty signing)', 'क्रिडेन्सियल्स र फुल पावर्सबीचको कानुनी भिन्नता स्पष्ट पारेको'],
      ['Aligns ratification and accession instruments strictly with Art. 279 and Treaty Act', 'धारा २७९ र सन्धि ऐन २०४७ अनुरूप संसदीय अनुमोदन मार्ग देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4310',
    subject: 'Diplomatic Protocol & Consular Law',
    marks: 5,
    sourceTitle: 'Vienna Convention on Diplomatic Relations 1961 Art. 31–32',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing Embassy Diplomatic Immunity Waivers & Traffic-Accident Claims Under Vienna Convention Art. 31–32',
      question:
        'When a diplomat’s vehicle injures a Nepali citizen in Kathmandu or faces commercial tenancy/labor wage disputes, local police and courts wrestle with diplomatic immunity limits. Explain MOFA’s operational protocol under the Vienna Convention.',
      introduction:
        'Immunity from local jurisdiction does not exempt diplomats from respecting Nepalese laws or compensating injured citizens.',
      sections: [
        [
          '1. Immediate Traffic & Police Protocol Respecting Immunity',
          '**Document Scene Without Coercive Arrest**: Record accident photos, breathalyzer consent/refusal notes, license-plate diplomatic status (CD/UN), and witness statements respectfully while refraining from handcuffing immune diplomatic agents (Art. 29/31).',
          '**Compulsory Diplomatic Insurance Claims**: Process victim medical and vehicle damages rapidly via embassy mandatory third-party liability insurance managed through MOFA Protocol Division.',
        ],
        [
          '2. Formal *Note Verbale* Waiver Requests & *Persona Non Grata* Leverage',
          'For grave felonies or persistent refusal to settle civil/wage obligations, issue a formal MOFA *Note Verbale* requesting an **Express Sending-State Immunity Waiver (Art. 32)**—invoking Article 9 *Persona Non Grata* recall if unaddressed.',
        ],
      ],
      conclusion:
        'Dignified police documentation paired with insurance settlement and Article 32 waiver requests balances diplomatic law with citizen justice.',
    },
    ne: {
      title: 'भियना अभिसन्धि धारा ३१–३२ अन्तर्गत कूटनीतिक उन्मुक्ति छूट र सवारी दुर्घटना/क्षतिपूर्ति दाबी व्यवस्थापन',
      question:
        'कूटनीतिक नियोगको सवारीसाधनबाट नेपाली नागरिक घाइते हुँदा वा स्थानीय कर्मचारीको तलब विवाद पर्दा प्रहरी र अदालतले कूटनीतिक उन्मुक्तिको सीमा कसरी व्यवस्थापन गर्ने ? परराष्ट्र मन्त्रालयको कार्यविधि व्याख्या गर्नुहोस् ।',
      introduction:
        'कूटनीतिक उन्मुक्तिले स्थानीय कानुन उल्लङ्घन गर्ने वा नागरिकको क्षतिपूर्ति नतिर्ने छुट नदिने भएकाले सन्तुलित कूटनीतिक कार्यविधि आवश्यक छ ।',
      sections: [
        [
          '१. दुर्घटना स्थलमा प्रहरी र बीमा क्षतिपूर्ति प्रक्रिया',
          '**सम्मानजनक प्रमाण संकलन**: कूटनीतिक नियोगका पदाधिकारीलाई पक्राउ वा हतकडी नलगाई (धारा २९) घटनास्थलको नक्सा, सीसीटीभी, साक्षी मुचुल्का र सीडी (CD) नम्बर प्लेटको अभिलेख सुरक्षित गर्नुपर्छ ।',
          '**अनिवार्य तेस्रो-पक्ष बीमा भुक्तानी**: परराष्ट्रको शिष्टाचार महाशाखाको समन्वयमा दूतावासको अनिवार्य बीमामार्फत घाइते नागरिकको उपचार र क्षतिपूर्ति छिटो दिलाउनुपर्छ ।',
        ],
        [
          '२. उन्मुक्ति फुकुवा (Waiver) र गम्भीर कसुरमा कूटनीतिक कदम',
          'गम्भीर अपराध वा क्षतिपूर्ति अस्वीकार भएमा **कूटनीतिक नोटमार्फत धारा ३२ बमोजिम उन्मुक्ति फुकुवा अनुरोध** गर्ने र समाधान नभए धारा ९ अनुसार अवाञ्छित व्यक्ति (Persona Non Grata) घोषणा गर्ने विकल्प प्रयोग गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मर्यादित प्रमाण अभिलेख, बीमा क्षतिपूर्ति र धारा ३२ को कूटनीतिक पहलले भियना अभिसन्धिको पालना र पीडित नागरिकको न्याय दुवै सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Follows VCDR Art. 29/31 non-arrest scene logging alongside embassy insurance claims', 'भियना धारा २९/३१ सम्मान गर्दै दुर्घटना प्रमाण र बीमा क्षतिपूर्ति दिलाएको'],
      ['Explains MOFA Note Verbale Art. 32 immunity waivers and Art. 9 recall leverage', 'धारा ३२ उन्मुक्ति फुकुवा र धारा ९ कूटनीतिक कदम स्पष्ट पारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4311',
    subject: 'District Security Licensing',
    marks: 5,
    sourceTitle: 'Arms & Ammunition Act 2019 & Private Security Regulatory Norms',
    sourcePath: GG_PDF,
    en: {
      title: 'Regulating Private Security Guards & Firearms Licensing Renewals Under Arms & Ammunition Norms',
      question:
        'Unrenewed licensed hunting firearms, expired bank-guard shotguns, and unregulated private security agencies pose acute district security vulnerabilities. Design a digital firearms and private-security compliance audit.',
      introduction:
        'Paper license ledgers leave thousands of legacy civilian firearms untraceable across generational deaths and unrenewed permits.',
      sections: [
        [
          '1. Digitized District Arms Registry & Biometric Annual Renewal',
          '**Centralized Ballistic & Serial Registry**: Migrate legacy paper *Banduk* ledgers onto an encrypted Home Ministry arms portal linking gun serial numbers, National ID biometrics, and annual Ashadh renewal receipts.',
          '**Estate Transfer & Election Surrender Enforcement**: Mandate automatic 30-day firearm surrender to District Police upon license-holder death or declared election periods—cancelling expired permits after grace windows.',
        ],
        [
          '2. Private Security Agency Vetting & Training Standards',
          'Audit commercial security firms annually for **Police Criminal Clearance, Safe Vault Storage, and First-Aid/De-escalation Training** before renewing guard deployment permits.',
        ],
      ],
      conclusion:
        'Biometric digital registries and strict inheritance surrender rules prevent civilian firearms from leaking into illicit hands.',
    },
    ne: {
      title: 'हातहतियार इजाजतपत्र नवीकरण र निजी सुरक्षा कम्पनी नियमनको डिजिटल कार्यविधि',
      question:
        'नवीकरण नभएका पुराना व्यक्तिगत हतियार, बैंक सुरक्षाकर्मीका बन्दुक र अनियमित निजी सुरक्षा एजेन्सीले जिल्लामा सुरक्षा चुनौती थपेका छन् । हतियार इजाजत र सुरक्षा कम्पनी नियमन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'ढड्डामा सीमित अभिलेखका कारण इजाजतकर्ताको मृत्युपछि वा म्याद सकिएपछि पनि हजारौँ हतियारको वास्तविक अवस्था पत्ता नलाग्ने समस्या छ ।',
      sections: [
        [
          '१. डिजिटल हतियार अभिलेख र बायोमेट्रिक नवीकरण',
          '**केन्द्रीकृत सिरियल नम्बर दर्ता**: पुराना कागजी ढड्डा गृह मन्त्रालयको इन्क्रिप्टेड पोर्टलमा उतारेर हतियारको सिरियल नम्बर, धनीको राष्ट्रिय परिचयपत्र र वार्षिक नवीकरण रसिद जोड्नुपर्छ ।',
          '**मृत्यु र निर्वाचनमा अनिवार्य समर्पण**: इजाजतकर्ताको मृत्यु भएको ३० दिनभित्र वा निर्वाचनका बेला नजिकको प्रहरी कार्यालयमा अनिवार्य हतियार बुझाउने नियम कडाइ गर्नुपर्छ ।',
        ],
        [
          '२. निजी सुरक्षा एजेन्सीको वार्षिक जाँच',
          'निजी सुरक्षा कम्पनी नवीकरणअघि गार्डको **प्रहरी चारित्रिक प्रमाणपत्र, हतियार लकर सुरक्षा र व्यावसायिक तालिम** अनिवार्य परीक्षण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक डिजिटल दर्ता र समयबद्ध समर्पण नियमले वैध हतियार अवैध हातमा पुग्ने सुरक्षा जोखिम नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Digitizes gun serials with NID biometrics and enforces 30-day inheritance surrender', 'परिचयपत्र आबद्ध डिजिटल अभिलेख र ३०-दिने समर्पण नियम राखेको'],
      ['Audits private security firms on police clearance, secure vaults, and training', 'सुरक्षा एजेन्सीको चारित्रिक जाँच, हतियार भल्ट र तालिम परीक्षण तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4312',
    subject: 'Correctional Administration & Human Rights',
    marks: 5,
    sourceTitle: 'Prison Act 2079 (Karagar Ain) & Sentencing Act 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Auditing Prison Remand Overcrowding & Good-Conduct Parole/Remission Registers (*Karagar Act 2079*)',
      question:
        'Many Nepalese prisons operate at 200%+ capacity due to pre-trial remand bottlenecks while transparent parole, open-prison, and remission systems remain underutilized or accused of political favoritism. Design a fair correctional audit framework.',
      introduction:
        'Overcrowded pre-trial detention breaches human dignity and blocks rehabilitation under the modernized *Karagar Act 2079*.',
      sections: [
        [
          '1. Objective Pre-Trial Remand & Bail-Review Dashboards',
          '**Automated Overstay Trial Alerts**: Connect District Prison management software to Court case trackers flagging pre-trial detainees held beyond statutory trial schedules or eligible for non-custodial bail/community service.',
          '**Indigent Legal-Aid Referrals**: Auto-notify District Government Attorneys and Bar Legal Aid desks whenever detainees sit without lawyers for over 15 days.',
        ],
        [
          '2. Merit-Scored Good-Conduct Remission & Open-Prison Transfers',
          'Replace discretionary pardon lists with **Transparent Point-Based Behavior, Literacy & Vocational Skill Logs**, excluding statutory non-remissible crimes strictly under Sentencing Act 2074 while publishing approved remission criteria.',
        ],
      ],
      conclusion:
        'Trial-overstay dashboards and objective behavior-point remissions relieve prison crowding fairly while shielding against politicized pardons.',
    },
    ne: {
      title: 'कारागार ऐन २०७९ बमोजिम पुर्पक्ष थुनुवा चाप न्यूनीकरण र चालचलन/प्यारोल अभिलेखको लेखापरीक्षण',
      question:
        'पुर्पक्षका थुनुवाको लामो सुनुवाइले कारागारमा २०० प्रतिशतभन्दा बढी कैदी चाप छ भने अर्कोतिर कैद मिनाहा र प्यारोलमा राजनीतिक पक्षपातको आरोप लाग्ने गरेको छ । निष्पक्ष कारागार व्यवस्थापन ढाँचा बनाउनुहोस् ।',
      introduction:
        'नयाँ कारागार ऐन २०७९ र फौजदारी कसुर सजाय निर्धारण ऐन २०७४ ले सुधारमुखी तथा खुला कारागार प्रणालीमा जोड दिएकाले वस्तुगत मापदण्ड जरुरी छ ।',
      sections: [
        [
          '१. थुनुवा म्याद र निःशुल्क कानुनी सहायता अनुगमन',
          '**स्वचालित मुद्दा विलम्ब चेतावनी**: कारागार सफ्टवेयरलाई अदालतको मुद्दा प्रणालीसँग जोडी कानुनी अवधिभन्दा बढी पुर्पक्षमा बसेका वा धरौटी–सामुदायिक सेवामा योग्य थुनुवाको सूची अदालतमा पठाउनुपर्छ ।',
          '**वैतनिक वकिल समन्वय**: १५ दिनसम्म कानुन व्यवसायी नभएका विपन्न थुनुवालाई स्वतः जिल्ला बार र वैतनिक वकिल कार्यालयमा पठाउनुपर्छ ।',
        ],
        [
          '२. वस्तुगत अङ्कमा आधारित कैद मिनाहा र खुला कारागार',
          'अनुशासन, साक्षरता र सीपमूलक कामको **वस्तुगत अङ्क तालिका** का आधारमा मात्र कैद मिनाहा वा प्यारोल सिफारिस गरी निषेधित गम्भीर कसुरमा पूर्ण रोक लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मुद्दा विलम्ब अनुगमन र वस्तुगत चालचलन अङ्क प्रणालीले कारागारको भीडभाड घटाई सुधार प्रणालीलाई विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Uses court-synced remand overstay alerts and 15-day indigent legal-aid referrals', 'अदालत-आबद्ध थुनुवा म्याद चेतावनी र १५-दिने वैतनिक वकिल समन्वय राखेको'],
      ['Replaces discretionary pardons with point-scored behavior logs excluding barred crimes', 'वस्तुगत अङ्कमा आधारित कैद मिनाहा र निषेधित कसुर बन्देज देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4313',
    subject: 'Public & Heritage Property Defense',
    marks: 5,
    sourceTitle: 'Guthi Corporation Act 2033 & Land Revenue Act 2034 Sec. 24',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Defending Public & *Guthi* Trust Lands Against Encroachment & Fraudulent Title Litigations',
      question:
        'Valuable temple *Guthi* plots, ponds (*Pokhari*), and public *Parti/Ailani* lands regularly vanish through collusive *Malpot* registrations or stale civil lawsuits where public attorneys receive incomplete file records too late. Design an integrated public-land legal defense mechanism.',
      introduction:
        'Once public or *Guthi* land turns into fragmented private residential plots, decades of litigation rarely recover physical possession.',
      sections: [
        [
          '1. Proactive GIS Red-Flagging Inside *Malpot* PAM Systems',
          '**Immutable *Parti/Guthi* Parcel Lock**: Tag every public, forest, river-corridor, and *Guthi* parcel inside the Land Management PAM database with an absolute digital transfer lock requiring Cabinet/Guthi Sansthan Central ratification.',
          '**Monthly Unclaimed/Transfer Anomaly Audit**: Auto-alert Chief District Officers and Attorney Offices whenever contiguous *Ailani* borders shrink on cadastral updates.',
        ],
        [
          '2. Dedicated Evidence Dossiers for Government Attorneys',
          'Maintain digitized **1995/2021 BS *Moth/Shrestha* Archival Evidence Bundles** directly accessible to *Sarkari Vakils* so state counter-arguments never fail from missing historical land rolls.',
        ],
      ],
      conclusion:
        'PAM database transfer locks and digitized 2021 BS archival bundles stop stealth *Guthi* and public-land privatization.',
    },
    ne: {
      title: 'सार्वजनिक, पर्ती तथा गुठी जग्गाको अतिक्रमण र नक्कली दर्ताविरुद्ध कानुनी प्रतिरक्षा प्रणाली',
      question:
        'मठमन्दिरको गुठी, पोखरी र सार्वजनिक पर्ती जग्गा मालपोतको मिलेमतो वा कमजोर सरकारी प्रतिरक्षाका कारण निजी नाममा दर्ता हुने क्रम बढेको छ । सार्वजनिक तथा गुठी जग्गा संरक्षणको एकीकृत कानुनी रक्षा प्रणाली बनाउनुहोस् ।',
      introduction:
        'एकपटक सार्वजनिक जग्गा निजी कित्ताकाट भएर बिक्री भएपछि वर्षौँको अदालत धावाबाट समेत फिर्ता ल्याउन अत्यन्त कठिन हुन्छ ।',
      sections: [
        [
          '१. मालपोत प्रणाली (PAM) मै डिजिटल ‘रेड-लक’ संरक्षण',
          '**अपरिवर्तनीय कित्ता लक**: सबै गुठी, नदी उकास, वन र पर्ती जग्गालाई मालपोतको डिजिटल प्रणालीमै हस्तान्तरण निषेधित (Transfer Lock) गरी मन्त्रिपरिषद्को निर्णयबिना संशोधन नहुने बनाउनुपर्छ ।',
          '**सीमाना परिवर्तन चेतावनी**: सार्वजनिक कित्तासँग जोडिएका निजी जग्गाको क्षेत्रफल अचानक बढेमा प्रजिअ र सरकारी वकिललाई स्वचालित चेतावनी जाने व्यवस्था गर्नुपर्छ ।',
        ],
        [
          '२. सरकारी वकिलका लागि डिजिटल अभिलेख कोष',
          '२०२१ सालको नापी फिल्डबुक, मोठ र स्रेस्ता स्क्यान गरी सरकारी वकिलको पहुँचमा राख्दा अदालतमा प्रमाण नपुगेर राज्यले मुद्दा हार्ने अवस्था अन्त्य हुन्छ ।',
        ],
      ],
      conclusion:
        'मालपोत प्रणालीको डिजिटल लक र ऐतिहासिक अभिलेखको सहज उपलब्धताले सार्वजनिक तथा गुठी सम्पत्तिको अक्षुण्ण रक्षा गर्छ ।',
    },
    rubric: [
      ['Locks public/Guthi parcels in Malpot PAM systems requiring central Cabinet approval', 'मालपोत प्रणालीमै डिजिटल रोक्का र अतिक्रमण सीमा अलर्ट राखेको'],
      ['Equips Government Attorneys with digitized 2021 BS Moth/Shrestha evidence packs', 'सरकारी वकिलका लागि २०२१ सालको डिजिटल अभिलेख कोष उपलब्ध गराएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4314',
    subject: 'Agrarian Law & Land Ceiling Enforcement',
    marks: 5,
    sourceTitle: 'Lands Act 2021 (Bhumi Sambandhi Ain) — Ceiling Exemptions',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Processing Land Ceiling (*Hadbadi*) Excess Land Confiscation & Redistribution Fairly',
      question:
        'Corporate farms, industries, and estates granted statutory land-ceiling (*Hadbadi*) exemptions frequently convert idle factory/tea-estate tracts into real-estate housing plots instead of approved industrial uses. Design an enforceable compliance and recovery protocol.',
      introduction:
        'Misusing industrial land-ceiling exemptions defeats agrarian equity while generating windfall real-estate speculation.',
      sections: [
        [
          '1. Strict Purpose-Bound Transfer Locks & Periodic Use Audits',
          '**Conditional Title Encumbrance (*Rokka*)**: Endorse statutory *Hadbadi*-exempt titles directly on *Malpot* ledgers barring collateral mortgage diversion or third-party sale without federal Cabinet re-approval.',
          '**Triennial Physical Utilization Audits**: Deploy joint Land Reform–Industry inspection teams to verify that at least 75% of exempted acreage remains actively used for the approved tea, hydro, or industrial purpose.',
        ],
        [
          '2. Confiscation Orders & Transparent Landless Redistribution',
          'Initiate **Section 12 Confiscation Proceedings** for unauthorized commercial plotting, transferring recovered parcels to Municipal Land Commissions exclusively for verified landless squatters (*Sukumbasi*) and Dalit families.',
        ],
      ],
      conclusion:
        'Ledger-level *Rokka* restrictions and triennial use audits recover misused corporate ceiling exemptions fairly for landless citizens.',
    },
    ne: {
      title: 'हदबन्दीभन्दा बढीको जग्गा जफत र सुकुम्बासी/भूमिहीनमा न्यायोचित वितरण कार्यविधि',
      question:
        'उद्योग, चियाबगान वा कृषि फर्मको नाममा हदबन्दी छुट पाएको जग्गा तोकिएको उद्देश्यमा प्रयोग नगरी जग्गा प्लटिङ र रियल इस्टेटमा बेचबिखन गर्ने जोखिम छ । हदबन्दी अनुपालन र जफत कार्यविधि बनाउनुहोस् ।',
      introduction:
        'औद्योगिक प्रयोजनको छुटलाई आवासीय प्लटिङमा बदल्नु भूमिसुधारको मर्मविपरीत र राज्यको भूमि स्रोतको दुरुपयोग हो ।',
      sections: [
        [
          '१. मालपोत रोक्का र आवधिक उपयोग परीक्षण',
          '**ससर्त लालपुर्जा रोक्का**: हदबन्दी छुट पाएको जग्गा मन्त्रिपरिषद्को पूर्वस्वीकृतिबिना टुक्र्याउन, बेच्न वा अन्य व्यवसायको धितो राख्न नमिल्ने गरी स्रेस्तामै रोक्का जनाउनुपर्छ ।',
          '**त्रि-वर्षीय उपयोग निरीक्षण**: भूमि सुधार र उद्योग कार्यालयको संयुक्त टोलीले कम्तीमा ७५ प्रतिशत जग्गा स्वीकृत उद्योग वा कृषिमा प्रयोग भए/नभएको स्थलगत परीक्षण गर्नुपर्छ ।',
        ],
        [
          '२. जफत र भूमिहीन वितरणमा पारदर्शिता',
          'उद्देश्यविपरीत प्लटिङ गरिएको वा बाँझो राखिएको अतिरिक्त जग्गा **दफा १२ बमोजिम सरकारीकरण** गरी प्रमाणित भूमिहीन दलित तथा सुकुम्बासीलाई वितरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मालपोतको ससर्त रोक्का र त्रिवर्षीय उपयोग परीक्षणले हदबन्दी छुटको दुरुपयोग रोकी भूमिहीन नागरिकलाई न्याय दिलाउँछ ।',
    },
    rubric: [
      ['Endorses purpose-bound Malpot Rokka barring plotting/mortgages on Hadbadi land', 'हदबन्दी छुट जग्गामा प्लटिङ र धितो रोक्ने मालपोत रोक्का विधि देखाएको'],
      ['Uses triennial inspections and Sec. 12 confiscation for landless redistribution', 'त्रिवर्षीय परीक्षण र दफा १२ जफतबाट भूमिहीन वितरण समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4315',
    subject: 'Criminal Justice & Prosecution Governance',
    marks: 5,
    sourceTitle: 'National Criminal Procedure Code 2074 Sec. 116 — Case Withdrawal',
    sourcePath: CONST_PDF,
    en: {
      title: 'Drafting Reasoned *Sarkari Vakil* Case-Withdrawal Memos Under Muluki Criminal Procedure Code',
      question:
        'Political pressures periodically seek withdrawal of active criminal prosecutions under Section 116 of the Criminal Procedure Code, risking Supreme Court invalidation unless strict statutory criteria are met. Detail the lawful screening memo for Government Attorneys.',
      introduction:
        'Arbitrary political case withdrawals erode victim justice and equal protection under law, making Section 116 screening a vital constitutional safeguard.',
      sections: [
        [
          '1. Absolute Negative List & Evidentiary Screening',
          '**Verify Non-Withdrawable Offenses First**: Reject upfront any request involving corruption, rape, human trafficking, homicide, torture, narcotics, money laundering, or offenses against public property excluded under Section 116.',
          '**Recorded Evidentiary & Public-Interest Assessment**: Require the District Government Attorney to submit an independent written opinion weighing victim restitution, peaceful settlement of eligible political-movement cases, and public interest.',
        ],
        [
          '2. Judicial Leave Gatekeeping',
          'Present Cabinet withdrawal decisions with full reasoning before the **Trial Court for Independent Judicial Leave**, respecting judicial refusal immediately without executive interference.',
        ],
      ],
      conclusion:
        'Rigorous Section 116 exclusion checks, victim restitution audits, and open judicial leave uphold prosecutorial independence.',
    },
    ne: {
      title: 'मुलुकी फौजदारी कार्यविधि संहिता दफा ११६ बमोजिम मुद्दा फिर्तासम्बन्धी सरकारी वकिलको सकारण राय मस्यौदा विधि',
      question:
        'राजनीतिक दबाबमा अदालतमा विचाराधीन फौजदारी मुद्दा फिर्ता लिने प्रस्ताव आउँदा कानुनी मापदण्ड नपुगे सर्वोच्च अदालतबाट बदर हुने गरेको छ । दफा ११६ अन्तर्गत सरकारी वकिलले तयार पार्ने कानुनी परीक्षण रायको ढाँचा प्रस्तुत गर्नुहोस् ।',
      introduction:
        'मुद्दा फिर्ताको अधिकार स्वेच्छाचारी बनेमा पीडितको न्याय र दण्डहीनता अन्त्यको सिद्धान्त भत्कन्छ, तसर्थ सरकारी वकिलको कडा स्क्रिनिङ अनिवार्य छ ।',
      sections: [
        [
          '१. निषेधित कसुर सूची र प्रमाण परीक्षण',
          '**फिर्ता लिन नमिल्ने मुद्दाको कडा जाँच**: भ्रष्टाचार, बलात्कार, मानव बेचबिखन, ज्यान, यातना, लागुऔषध र सम्पत्ति शुद्धीकरणजस्ता दफा ११६ ले निषेध गरेका मुद्दा सुरुमै अस्वीकार गर्नुपर्छ ।',
          '**पीडित क्षतिपूर्ति र सार्वजनिक हित राय**: फिर्ता लिन मिल्ने प्रकृतिका मुद्दामा पीडितले पाएको क्षतिपूर्ति र सार्वजनिक शान्तिमा पर्ने असरको स्वतन्त्र लिखित विश्लेषण संलग्न गर्नुपर्छ ।',
        ],
        [
          '२. अदालतको अनुमति र न्यायिक सम्मान',
          'मन्त्रिपरिषद्को निर्णय सकारण अदालतमा पेश गरी **अदालतको स्वतन्त्र स्वीकृति** लाई अन्तिम मानी अस्वीकृत भएमा तुरुन्त मुद्दा सुचारु गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'निषेधित सूचीको कठोर पालना, पीडित केन्द्रित राय र न्यायिक स्वीकृतिले मुद्दा फिर्ता प्रक्रियालाई कानुनी शासनअनुकूल राख्छ ।',
    },
    rubric: [
      ['Screens out non-withdrawable offenses (corruption, rape, AMLA, murder) under Sec. 116', 'दफा ११६ ले निषेध गरेका भ्रष्टाचार, बलात्कार आदि मुद्दा सुरुमै अस्वीकार गरेको'],
      ['Requires written victim-restitution opinions and respects Trial Court leave rulings', 'पीडित क्षतिपूर्ति राय र अदालतको अन्तिम अनुमति सम्मान स्पष्ट पारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4316',
    subject: 'Digital Forensics & Administrative Inquiries',
    marks: 5,
    sourceTitle: 'Electronic Transactions Act 2063 & Evidence Act 2031 Sec. 6A',
    sourcePath: CORR_PDF,
    en: {
      title: 'Securing Cybercrime Electronic Evidence Chain-of-Custody (*Hash Verification & Device Sealing*)',
      question:
        'Bribery WhatsApp chats, tampered CGAS logs, and cyber-fraud CCTV clips routinely get excluded in Special Courts or District Courts because inquiry officers copied files onto personal pen drives without cryptographic hashes. Establish an unbroken digital Chain-of-Custody SOP.',
      introduction:
        'Without verifiable hash integrity and write-blocking acquisition, digital evidence collapses under defense tampering challenges.',
      sections: [
        [
          '1. Forensic Acquisition & Cryptographic Hashing',
          '**Hardware Write-Blockers & Instant SHA-256 Hashing**: Never browse seized suspects’ phones or office PCs live; image storage via hardware write-blockers and compute SHA-256 hash digests recorded directly onto the *Muchulka* signed by witnesses.',
          '**Tamper-Evident Anti-Static Evidence Bags**: Place seized devices inside Faraday/anti-static numbered bags preventing remote factory-wipe commands via mobile networks.',
        ],
        [
          '2. Section 6A Evidence Act Authentication',
          'Maintain a continuous **Signed Custody Transfer Log** from seizure to Forensic Lab analyst certification satisfying Evidence Act digital admissibility standards.',
        ],
      ],
      conclusion:
        'SHA-256 hashing, Faraday bagging, and signed custody logs make electronic corruption and cyber evidence legally unassailable.',
    },
    ne: {
      title: 'साइबर तथा डिजिटल प्रमाणको अक्षुण्ण चेन-अफ-कस्टडी (ह्यास प्रमाणीकरण र सिलबन्दी) कार्यविधि',
      question:
        'घुस संवाद, सर्भर लग वा सीसीटीभी फुटेज छानबिन अधिकृतले व्यक्तिगत पेनड्राइभमा कपी गर्दा अदालतमा प्रमाण अमान्य ठहरिने जोखिम छ । अदालतमा मान्य हुने डिजिटल प्रमाण संकलन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'डिजिटल तथ्याङ्क सजिलै परिवर्तन हुन सक्ने भएकाले क्रिप्टोग्राफिक ह्यास र भौतिक सिलबन्दीबिना फौजदारी वा विभागीय मुद्दामा प्रमाण टिक्दैन ।',
      sections: [
        [
          '१. फोरेन्सिक संकलन र क्रिप्टोग्राफिक ह्यास (SHA-256)',
          '**राइट-ब्लकर र ह्यास मुचुल्का**: बरामद मोबाइल वा कम्प्युटर सीधै नखोली हार्डवेयर राइट-ब्लकर प्रयोग गरी इमेज निकाल्नुपर्छ र तत्काल निस्कने SHA-256 ह्यास कोड साक्षी मुचुल्कामा लेखिनुपर्छ ।',
          '**फ्याराडे झोलामा सिलबन्दी**: मोबाइल नेटवर्कबाट रिमोट वाइप (डेटा मेटाउन) नहोस् भनेर डिभाइसलाई एन्टी-स्ट्याटिक फ्याराडे ब्यागमा सिल गर्नुपर्छ ।',
        ],
        [
          '२. प्रमाण ऐन दफा ६क अनुरूप हस्तान्तरण अभिलेख',
          'बरामद स्थलदेखि फोरेन्सिक प्रयोगशाला र अदालतसम्म प्रत्येक अधिकारीको हस्ताक्षरसहितको **निरन्तर अभिलेख (Chain of Custody)** सुरक्षित राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ह्यास प्रमाणीकरण, फ्याराडे सिलबन्दी र निरन्तर हस्तान्तरण अभिलेखले डिजिटल प्रमाणलाई अदालतमा अटल र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Mandates write-blockers, SHA-256 hash Muchulkas, and anti-static Faraday bagging', 'हार्डवेयर राइट-ब्लकर, SHA-256 ह्यास र फ्याराडे सिलबन्दी विधि बनाएको'],
      ['Satisfies Evidence Act Sec. 6A admissibility through signed unbroken custody logs', 'प्रमाण ऐन दफा ६क बमोजिम निरन्तर हस्तान्तरण अभिलेख राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4317',
    subject: 'Public Employment & Labor Law',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049, Labor Act 2074 & LGOA Sec. 83',
    sourcePath: CSA_PDF,
    en: {
      title: 'Auditing Municipal Contract (*Karar*) Staff Terminations Against Labor & Administrative Law',
      question:
        'After municipal elections, incoming leadership frequently dismisses dozens of technical and support *Karar* staff en masse overnight via verbal or single-line notices, triggering costly High Court reinstatement writs. Outline the lawful *Karar* HR management protocol.',
      introduction:
        'Even fixed-term contract employees possess statutory due-process protections against mid-term arbitrary dismissal or statutory notice violations.',
      sections: [
        [
          '1. Valid Fixed-Term Drafting & Mid-Term Due Process',
          '**Respect O&M Limits & Non-Renewal Windows**: Hire *Karar* staff strictly against approved technical posts with explicit end-dates, giving 30-day written non-renewal notices rather than abrupt political purges.',
          '**Performance Grounds for Mid-Term Termination**: Never cancel an unexpired *Karar* contract mid-term without documented performance evaluation failure or a formal show-cause defense hearing.',
        ],
        [
          '2. Severance & Social Security Fund (SSF) Parity',
          'Enroll municipal *Karar* workers into the **Contribution-Based Social Security Fund (SSF)** and settle accrued leave/gratuity dues cleanly upon lawful contract expiry to prevent labor-court arrears.',
        ],
      ],
      conclusion:
        'Clear fixed-term terms, 30-day notices, and SSF enrollment eliminate retaliatory mass-firing litigation in local governments.',
    },
    ne: {
      title: 'स्थानीय तहका करार (Karar) कर्मचारीको बर्खास्तीमा श्रम र प्रशासनिक कानुनको पालना कार्यविधि',
      question:
        'निर्वाचनपछि नयाँ नेतृत्व आउँदा स्थानीय तहका प्राविधिक तथा सहयोगी करार कर्मचारीलाई एकलाइनको पत्र वा मौखिक आदेशमा सामूहिक बर्खास्त गर्दा उच्च अदालतबाट पुनस्र्थापना आदेश आउने गरेको छ । कानुनसम्मत करार व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'निश्चित अवधिको करार सेवामा रहेकालाई समेत सम्झौता अवधिभित्र प्राकृतिक न्याय र श्रम कानुनको न्यूनतम प्रक्रियाबिना हटाउन मिल्दैन ।',
      sections: [
        [
          '१. संगठन संरचना र म्यादभित्रको प्रक्रिया',
          '**स्वीकृत दरबन्दी र ३०-दिने सूचना**: स्वीकृत प्राविधिक दरबन्दीमा मात्र म्याद तोकी करार राखी म्याद सकिँदा कम्तीमा ३० दिनअघि नवीकरण नहुने लिखित सूचना दिनुपर्छ ।',
          '**म्याद नसकिँदै हटाउने सर्त**: करार अवधि बाँकी छँदै हटाउनुपरे कार्यसम्पादन मूल्याङ्कन असफल भएको वा स्पष्टीकरण सोधी सुनुवाइको मौका दिएको प्रमाण हुनैपर्छ ।',
        ],
        [
          '२. सामाजिक सुरक्षा कोष (SSF) र हिसाब फरफारक',
          'सबै करार कर्मचारीलाई **योगदानमा आधारित सामाजिक सुरक्षा कोष** मा आबद्ध गरी करार सकिँदा संचित सुविधा नियमानुसार भुक्तानी गरिदिँदा श्रम विवाद उत्पन्न हुँदैन ।',
        ],
      ],
      conclusion:
        'स्पष्ट करार सर्त, कार्यसम्पादन मूल्याङ्कन र सामाजिक सुरक्षा कोष आबद्धताले स्थानीय तहमा राजनीतिक प्रतिशोध र मुद्दासम्बन्धी क्षति रोक्छ ।',
    },
    rubric: [
      ['Requires O&M-aligned contracts, 30-day non-renewal notices, and mid-term due process', 'स्वीकृत दरबन्दी, ३०-दिने सूचना र म्यादभित्र सुनुवाइ प्रक्रिया राखेको'],
      ['Enrolls municipal Karar workers into SSF and settles leave dues cleanly at expiry', 'सामाजिक सुरक्षा कोष आबद्धता र संचित सुविधा फरफारक समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4318',
    subject: 'Federal Boundary & Resource Arbitration',
    marks: 5,
    sourceTitle: 'Constitution Art. 234–235 & Inter-Provincial Council Rules',
    sourcePath: FED_PDF,
    en: {
      title: 'Preparing Inter-Provincial Water & Forest Boundary Arbitration Briefs for Federal Commissions',
      question:
        'Adjacent provinces and municipalities increasingly dispute watershed diversion royalties, river-island quarry boundaries, and shared trekking-route permits along shifting Himalayan riverbeds. How should senior officers prepare arbitration briefs?',
      introduction:
        'Unresolved inter-jurisdictional boundary ambiguities stall hydro development and foster dual taxation on border citizens.',
      sections: [
        [
          '1. Cartographic & Statutory Fact Compilation',
          '**Multi-Era Cadastral & Hydrological Layers**: Compile Department of Survey 2021/2035 BS district boundary sheets, Gazette border coordinates, and 30-year river-meander satellite overlays rather than partisan local claims.',
          '**Impact Assessment of Upstream/Downstream Equity**: Quantify downstream irrigation loss, flood risk, and historical community forest user-group registrations.',
        ],
        [
          '2. Structured Federal Conciliation Submission',
          'Present joint factual briefs first to the **Provincial Coordination Council / Inter-Provincial Council** proposing proportional 50:50 shared-royalty compacts before escalating boundary litigation.',
        ],
      ],
      conclusion:
        'Survey-verified satellite boundary files and equitable royalty-sharing formulas resolve inter-provincial border disputes constructively.',
    },
    ne: {
      title: 'अन्तर-प्रदेश जलस्रोत तथा वन सिमाना विवादमा संघीय आयोगका लागि मध्यस्थता ब्रिफिङ मस्यौदा विधि',
      question:
        'नदीको धार परिवर्तन, सामुदायिक वनको सिमाना र जलविद्युत् रोयल्टीका विषयमा छिमेकी प्रदेश र स्थानीय तहबीच विवाद बढ्दो छ । यस्ता विवाद समाधानका लागि मध्यस्थता ब्रिफिङ नोट कसरी तयार पार्ने ?',
      introduction:
        'सीमा विवाद लम्बिएमा दोहोरो कर असुली हुने र ठूला पूर्वाधार आयोजना वर्षौँ अड्किने जोखिम रहन्छ ।',
      sections: [
        [
          '१. नक्साङ्कन र ऐतिहासिक अभिलेख संकलन',
          '**बहुकालिक नापी र स्याटेलाइट प्रमाण**: राजपत्रको सिमाना विवरण, २०२१/२०३५ सालको नापी सिट र ३० वर्षको नदी धार परिवर्तनको स्याटेलाइट नक्सा एकसाथ प्रस्तुत गर्नुपर्छ ।',
          '**तल्लो तटीय र माथिल्लो तटीय प्रभाव**: सिँचाइ कटौती, बाढी जोखिम र पुरानो वन उपभोक्ता समूह दर्ताको तुलनात्मक विवरण समावेश गर्नुपर्छ ।',
        ],
        [
          '२. सहकार्यमुखी रोयल्टी बाँडफाँड प्रस्ताव',
          'अन्तर-प्रदेश परिषद् वा समन्वय परिषद्मा विवाद लाँदा अडान मात्र नराखी **आनुपातिक रोयल्टी बाँडफाँड र संयुक्त व्यवस्थापन** को व्यवहारिक विकल्प पेश गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रमाणित नापी अभिलेख र सहकार्यमुखी रोयल्टी सूत्रले अन्तर-प्रदेश सिमाना विवादलाई अदालतबाहिरै समाधान गर्न सघाउँछ ।',
    },
    rubric: [
      ['Compiles multi-era 2021/2035 BS survey maps, Gazette coordinates, and meander overlays', 'बहुकालिक नापी नक्सा, राजपत्र सिमाना र नदी धार स्याटेलाइट प्रमाण राखेको'],
      ['Proposes 50:50 shared-royalty compacts at Inter-Provincial Councils before litigation', 'अन्तर-प्रदेश परिषद्मा आनुपातिक रोयल्टी साझेदारी प्रस्ताव देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4319',
    subject: 'Heritage Protection Law',
    marks: 5,
    sourceTitle: 'Ancient Monument Preservation Act 2013 & UNESCO World Heritage Norms',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Enforcing Ancient Monument Act Demolition Freezes on Heritage Buffer-Zone Violations',
      question:
        'Concrete commercial complexes frequently rise inside Kathmandu Valley or Lumbini/Janakpur heritage buffer zones violating height and facade limits despite municipal bans. Design a decisive heritage enforcement SOP.',
      introduction:
        'Weak post-construction fines embolden illegal skyscrapers that risk stripping Nepal’s sites of UNESCO World Heritage status.',
      sections: [
        [
          '1. Real-Time Construction Freeze & Utility Disconnection',
          '**Zero-Tolerance Stop-Work Orders**: Coordinate Department of Archaeology (DoA), Municipal Police, and CDOs to seal violating sites at excavation/pillar stage under Section 12 of the Ancient Monument Preservation Act.',
          '**Electricity, Water & *Malpot Rokka* Enforcement**: Direct NEA and water utilities to refuse temporary meters and ask *Malpot* to freeze parcel collateralization unless DoA issues height/facade clearance.',
        ],
        [
          '2. Traditional Facade Grants & Fast-Track Demolition',
          'Pair fast demolition of illegal concrete top floors with **Municipal Timber/Brick Facade Subsidies** helping genuine historic-core homeowners preserve traditional architecture affordably.',
        ],
      ],
      conclusion:
        'Early pillar-stage utility locks coupled with traditional facade subsidies safeguard living heritage cleanly.',
    },
    ne: {
      title: 'प्राचीन स्मारक संरक्षण ऐन २०१३ बमोजिम सम्पदा बफर-जोन अतिक्रमणमा निर्माण रोक्का र भत्काउने कार्यविधि',
      question:
        'काठमाडौं उपत्यका, लुम्बिनी र जनकपुरका सम्पदा संरक्षण क्षेत्रभित्र उचाइ र मोहडा मापदण्ड मिचेर कंक्रिट भवन ठड्याउने क्रम रोकिएको छैन । प्रभावकारी सम्पदा कानुन कार्यान्वयन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'निर्माण सकिएपछि सामान्य जरिवाना तिरेर उम्कने प्रवृतिले नेपालका विश्व सम्पदा सूचीमा परेका क्षेत्रको अस्तित्व नै संकटमा पारेको छ ।',
      sections: [
        [
          '१. जग/पिल्लर चरणमै निर्माण रोक्का र सेवा विच्छेदन',
          '**तत्काल काम रोक्ने आदेश**: पुरातत्व विभाग, नगर प्रहरी र प्रजिअको समन्वयमा जग खन्ने वा पिल्लर उठाउने चरणमै प्राचीन स्मारक संरक्षण ऐनअनुसार स्थल सिल गर्नुपर्छ ।',
          '**बिजुली, पानी र मालपोत रोक्का**: पुरातत्वको स्वीकृति नभएका भवनमा अस्थायी विद्युत्–पानी मिटर जडान र बैंक धितो प्रयोजनको मालपोत कारोबार रोक्नुपर्छ ।',
        ],
        [
          '२. परम्परागत मोहडा अनुदान र अवैध तला भत्काउने',
          'मापदण्डविपरीतका तला भत्काउने कडाइसँगै स्थानीय घरधनीलाई परम्परागत काठ र इँटाको **मोहडा निर्माण अनुदान** दिँदा समुदायको सहयोग प्राप्त हुन्छ ।',
        ],
      ],
      conclusion:
        'युटिलिटी सेवा रोक्का र परम्परागत मोहडा अनुदानको सन्तुलनले जीवन्त सम्पदा क्षेत्रको मौलिकता जोगाइराख्छ ।',
    },
    rubric: [
      ['Coordinates DoA, Police, NEA, and Malpot to freeze pillar-stage buffer violations', 'पिल्लर चरणमै पुरातत्व, विद्युत् र मालपोत रोक्का समन्वय बनाएको'],
      ['Pairs swift top-floor demolitions with traditional brick/timber facade grants', 'अवैध तला भत्काउनेसँगै परम्परागत मोहडा अनुदान समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4320',
    subject: 'Anti-Money Laundering Administration',
    marks: 5,
    sourceTitle: 'Asset (Money) Laundering Prevention Act 2064 & FIU-Nepal Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Coordinating *Benami* Property Attachment Under the Anti-Money Laundering Act (AMLA) 2064',
      question:
        'Corrupt officials and illicit syndicates routinely park unexplained real-estate and luxury assets under drivers’, in-laws’, or shell cooperatives’ names (*Benami*). Outline the inter-agency freezing and confiscation workflow under AMLA 2064.',
      introduction:
        'Convicting offenders without seizing concealed *Benami* wealth leaves criminal capital intact to re-corrupt institutions.',
      sections: [
        [
          '1. Financial Intelligence & Rapid Freeze Triggers',
          '**FIU-Nepal STR → Land/Bank Freeze Sync**: Connect Financial Information Unit Suspicious Transaction Reports (STRs) seamlessly to Department of Money Laundering Investigation (DoMLI), NRB, and *Malpot* systems to freeze suspect transfers before asset flight.',
          '**Unexplained Wealth Lifestyle Audits**: Establish income-vs-net-worth baselines linking relatives’ non-earning PAN records to rapid high-value real estate or vehicle acquisitions.',
        ],
        [
          '2. Burden-Shifting Statutory Proof & Confiscation Execution',
          'Under AMLA Section 28, compel suspects unable to prove lawful source of acquisition to face **Special Court Confiscation Orders**, transferring seized assets to the Proceeds of Crime Management Fund transparently.',
        ],
      ],
      conclusion:
        'Rapid FIU-to-*Malpot* freezes and unexplained-wealth tracing strip corrupt networks of hidden *Benami* gains.',
    },
    ne: {
      title: 'सम्पत्ति शुद्धीकरण निवारण ऐन २०६४ बमोजिम ‘बेनामी’ सम्पत्ति रोक्का र जफत समन्वय कार्यविधि',
      question:
        'भ्रष्टाचारी र अवैध कारोबारीहरूले अवैध आर्जनबाट जोडेको जग्गा र सवारीसाधन आफन्त, चालक वा सहकारीको नाममा (बेनामी) लुकाउने गरेका छन् । यस्ता सम्पत्ति रोक्का तथा जफत गर्ने अन्तर-निकाय कार्यविधि बनाउनुहोस् ।',
      introduction:
        'कसुरदारलाई कैद सजाय मात्र भएर पुग्दैन; लुकाइएको अवैध सम्पत्ति जफत नभएसम्म अपराधको आर्थिक प्रेरणा समाप्त हुँदैन ।',
      sections: [
        [
          '१. वित्तीय जानकारी र तत्काल रोक्का सञ्जाल',
          '**एफआईयू–मालपोत–बैंक द्रुत रोक्का**: नेपाल राष्ट्र बैंकको वित्तीय जानकारी एकाइ (FIU) को शंकास्पद कारोबार प्रतिवेदनका आधारमा सम्पत्ति शुद्धीकरण अनुसन्धान विभागले मालपोत र बैंक खाता तत्काल डिजिटल रोक्का गर्नुपर्छ ।',
          '**आय र जीवनशैली तुलना**: आम्दानीको स्रोत नखुलेका नातेदारको प्यानमा अचानक ठूला जग्गा वा सवारी दर्ता भएमा स्रोत खोजबिन सुरु गर्नुपर्छ ।',
        ],
        [
          '२. स्रोत प्रमाणीकरण दायित्व र जफत व्यवस्थापन',
          'ऐनको दफा २८ अनुसार वैध आयस्रोत पुष्टि गर्न नसकेमा विशेष अदालतबाट **सम्पत्ति जफत गराई कसुरजन्य सम्पत्ति व्यवस्थापन विभाग** मार्फत राज्यको कोषमा ल्याउनुपर्छ ।',
        ],
      ],
      conclusion:
        'द्रुत रोक्का सञ्जाल र आयस्रोत प्रमाणको कानुनी दायित्वले बेनामी सम्पत्ति लुकाउने प्रवृति निस्तेज पार्छ ।',
    },
    rubric: [
      ['Syncs FIU-Nepal STRs to instant DoMLI/NRB/Malpot asset freezes and lifestyle audits', 'एफआईयू सूचनाबाट तत्काल सम्पत्ति रोक्का र आय–जीवनशैली तुलना देखाएको'],
      ['Applies AMLA Sec. 28 source-proof burden and Special Court confiscation transfers', 'दफा २८ स्रोत प्रमाण दायित्व र कसुरजन्य सम्पत्ति जफत प्रक्रिया लेखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4321',
    subject: 'Administrative Law & Authority',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 Sec. 23 & Interpretation of Statutes Act 2010',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting Clear Delegated Authority (*Adhikar Pratyayojan*) Instruments to Prevent *Ultra Vires* Orders',
      question:
        'Busy Secretaries, CDOs, and Mayors routinely ask deputies or section officers to sign statutory approvals verbally, causing High Courts to strike down decisions as *ultra vires* ("delegatus non potest delegare"). Design an airtight delegation protocol.',
      introduction:
        'Every public exercise of power must trace an unbroken written statutory line from the parent Act to the signing officer.',
      sections: [
        [
          '1. Statutory Verification Before Delegation',
          '**Non-Delegable Core Check**: Verify whether the parent Act permits delegation at all; strictly retain quasi-judicial verdicts, major blacklisting, and punitive detentions with the named statutory authority unless expressly delegable.',
          '**Written, Gazetted & Bounded Instruments**: Issue formal *Adhikar Pratyayojan* orders citing exact parent section, named designation (not ad-hoc person), monetary/geographic ceilings, and reporting frequency.',
        ],
        [
          '2. Prohibition of Sub-Delegation (*Delegatus Non Potest Delegare*)',
          'Embed an explicit clause barring delegated officers from re-delegating powers downward, accompanied by a quarterly **Office Delegation Register** verified by legal advisors.',
        ],
      ],
      conclusion:
        'Written, designation-bound delegation orders prevent *ultra vires* collapses and safeguard institutional accountability.',
    },
    ne: {
      title: 'अधिकारक्षेत्रबाहिर (Ultra Vires) का निर्णय रोक्न स्पष्ट अधिकार प्रत्यायोजन लिखत मस्यौदा विधि',
      question:
        'सचिव, प्रजिअ वा नगरप्रमुखले मौखिक वा अस्पष्ट पत्रबाट सहायकलाई कानुनी निर्णयमा सही गर्न लगाउँदा अदालतबाट अधिकारक्षेत्रविहीन (Ultra Vires) ठहर भई निर्णय बदर हुने गरेको छ । त्रुटिरहित अधिकार प्रत्यायोजन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'प्रत्येक सार्वजनिक निर्णयको जरो मूल ऐनको दफासम्म स्पष्ट लिखित रूपले जोडिनुपर्छ; मौखिक वा मनपरी हस्तान्तरण कानुनी रूपमा शून्य हुन्छ ।',
      sections: [
        [
          '१. प्रत्यायोजनपूर्व कानुनी परीक्षण र लिखित सीमा',
          '**अप्रत्यायोज्य अधिकारको रक्षा**: अर्धन्यायिक फैसला, कालोसूची वा थुनाजस्ता मूल कानुनले तोकेका अधिकार बाहेक अन्य प्रशासनिक काम मात्र ऐनले अनुमति दिएमा प्रत्यायोजन गर्नुपर्छ ।',
          '**स्पष्ट दफा र पद उल्लेख**: प्रत्यायोजन पत्रमा मूल ऐनको दफा, अख्तियारी पाउने पद (व्यक्ति होइन), आर्थिक/भौगोलिक सीमा र मासिक प्रतिवेदन सर्त अनिवार्य लेखिनुपर्छ ।',
        ],
        [
          '२. पुनः प्रत्यायोजन निषेध र अद्यावधिक अभिलेख',
          'प्रत्यायोजित अधिकार पाएको अधिकारीले तल पुनः प्रत्यायोजन गर्न नपाउने (*Delegatus non potest delegare*) सर्त राखी कार्यालयमा अद्यावधिक रजिस्टर राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ऐनको स्पष्ट दफामा आधारित लिखित अधिकार प्रत्यायोजनले प्रशासनिक निर्णयलाई अदालतमा कानुनी रूपले सुरक्षित राख्छ ।',
    },
    rubric: [
      ['Retains non-delegable quasi-judicial rulings and specifies exact statutory sections', 'अप्रत्यायोज्य अधिकार जोगाई मूल ऐन र दफा स्पष्ट उल्लेख गरेको'],
      ['Drafts designation-bound limits prohibiting sub-delegation via legal office audits', 'पद-आधारित सीमा तोकी पुनः प्रत्यायोजन निषेध र अभिलेख राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4322',
    subject: 'Intellectual Property Enforcement',
    marks: 5,
    sourceTitle: 'Patent, Design & Trademark Act 2022 & Copyright Act 2059',
    sourcePath: FIN_PDF,
    en: {
      title: 'Enforcing Copyright, Trademark & Counterfeit Industrial Property Inspections',
      question:
        'Counterfeit cement bags, pirated textbooks, and lookalike packaged foods flood border markets while genuine domestic and foreign brands struggle with slow Department of Industry (DoI) trademark enforcement. Design a swift IP inspection SOP.',
      introduction:
        'Weak intellectual property enforcement harms consumer health and deters domestic brand innovation and FDI.',
      sections: [
        [
          '1. Border Customs & Domestic Joint IP Enforcement',
          '**Customs IP Recordation Watchlist**: Maintain an electronic trademark registry shared between DoI and Department of Customs allowing border officers to temporarily detain blatant counterfeit batches upon brand-owner alerts.',
          '**Joint DoI–Police–Commerce Raids**: Conduct coordinated market seizures of lookalike medicines, cement, and software/textbooks backed by verified registration certificates.',
        ],
        [
          '2. Time-Bound Quasi-Judicial Disposal & Deterrent Destruction',
          'Adjudicate trademark infringement complaints at DoI within 60 days, ordering **Public Destruction of Seized Counterfeits** and statutory victim damages.',
        ],
      ],
      conclusion:
        'Synchronizing DoI registries with Customs border alerts and swift counterfeit destruction protects both consumers and authentic brands.',
    },
    ne: {
      title: 'प्रतिलिपि अधिकार, ट्रेडमार्क र नक्कली औद्योगिक सामग्री (Counterfeit) नियमन निरीक्षण कार्यविधि',
      question:
        'बजारमा नक्कली सिमेन्ट, पाठ्यपुस्तक, औषधि र चर्चित ब्रान्डको हुबहु नक्कल गरिएका खाद्यवस्तु छ्यापछ्याप्ती भेटिँदा पनि उद्योग विभागको कारबाही सुस्त हुने गुनासो छ । प्रभावकारी बौद्धिक सम्पत्ति संरक्षण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'बौद्धिक सम्पत्तिको कमजोर रक्षाले उपभोक्ताको स्वास्थ्यमा खेलबाड गर्नुका साथै स्वदेशी नवप्रवर्तन र वैदेशिक लगानीलाई निरुत्साहित गर्छ ।',
      sections: [
        [
          '१. भन्सार नाका र आन्तरिक बजार संयुक्त अनुगमन',
          '**भन्सार ट्रेडमार्क अभिलेख सूची**: उद्योग विभागमा दर्ता भएका ट्रेडमार्कको डिजिटल सूची भन्सार विभागसँग जोडी नाकाबाटै नक्कली ब्रान्डका सामान अस्थायी रूपमा रोक्नुपर्छ ।',
          '**संयुक्त बजार छापा**: प्रहरी र वाणिज्य कार्यालयको सहयोगमा नक्कली सिमेन्ट, औषधि र पुस्तक बिक्री केन्द्रमा प्रमाणसहित जफत कारबाही चलाउनुपर्छ ।',
        ],
        [
          '२. छिटो अर्धन्यायिक फैसला र सामग्री नष्ट',
          'उद्योग विभागको उजुरी ६० दिनभित्र किनारा लगाई बरामद नक्कली सामग्री सार्वजनिक रूपले नष्ट गर्ने र पीडित उद्योगलाई क्षतिपूर्ति भराउने व्यवस्था गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'भन्सार र उद्योग विभागको अभिलेख आबद्धता तथा छिटो अर्धन्यायिक कारबाहीले नक्कली ब्रान्डको व्यापार निरुत्साहित गर्छ ।',
    },
    rubric: [
      ['Shares DoI trademark registries with Customs border watchlists alongside joint raids', 'उद्योग र भन्सारको ट्रेडमार्क सूची आबद्धता तथा संयुक्त बजार अनुगमन देखाएको'],
      ['Enforces 60-day DoI adjudication, counterfeit destruction, and victim damages', '६०-दिने फैसला, नक्कली सामग्री नष्ट र पीडित क्षतिपूर्ति समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4323',
    subject: 'Regulatory Adjudication & Extractive Law',
    marks: 5,
    sourceTitle: 'Mines & Minerals Act 2042 & Environment Protection Act 2076',
    sourcePath: GG_PDF,
    en: {
      title: 'Issuing Quarry & Mining Lease Suspension Orders Compliant with Natural Justice',
      question:
        'Provincial and local monitors periodically seal limestone quarries or river crushers overnight following public complaints without technical measurements, leading courts to stay closures immediately. Draft a legally bulletproof lease suspension SOP.',
      introduction:
        'Environmental regulation demands technical precision; procedurally sloppy seals collapse in court and prolong ecological damage.',
      sections: [
        [
          '1. Technical Evidence Before Seal Execution',
          '**Joint Engineering & GPS Boundary Survey**: Measure exact unauthorized excavation depth, IEE/EIA buffer violations, and particulate emissions using calibrated instruments signed by technical inspectors.',
          '**Graduated Show-Cause & Cure Directive**: Unless imminent landslide or life-safety hazard demands immediate temporary suspension (strictly limited to 7 days pending hearing), issue a 7-day compliance-cure notice first.',
        ],
        [
          '2. Reasoned Suspension & Restoration Escrow',
          'Cite exact lease clauses and statutory sections in suspension orders, conditioning reopening strictly on **Verified Slope Stabilization & Royalty Arrears Clearance**.',
        ],
      ],
      conclusion:
        'GPS-verified deviation reports and clear cure notices ensure crusher and quarry enforcement holds up under judicial review.',
    },
    ne: {
      title: 'खानी तथा क्रसर उद्योगको इजाजतपत्र निलम्बन गर्दा प्राकृतिक न्याय सम्मत कानुनी कार्यविधि',
      question:
        'जनगुनासो आउनासाथ प्राविधिक नापजाँच र स्पष्टीकरणबिना रातोरात खानी वा क्रसर सिल गर्दा अदालतबाट अन्तरिम आदेशले तुरुन्त खुल्ने गरेको छ । कानुनी रूपमा बलियो निलम्बन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'वातावरणीय नियम कडा कार्यान्वयन गर्न भावनात्मक कदम होइन, प्राविधिक प्रमाण र प्राकृतिक न्यायको प्रक्रिया पूरा हुनुपर्छ ।',
      sections: [
        [
          '१. सिल गर्नुअघिको प्राविधिक प्रमाण र सूचना',
          '**जीपीएस र वातावरणीय मापन प्रतिवेदन**: इजाजत सीमाभन्दा बाहिर उत्खनन भएको नक्सा, IEE/EIA सर्त उल्लङ्घन र धुलो–धुवाँ मापन प्राविधिकबाट प्रमाणित गराउनुपर्छ ।',
          '**तत्काल खतराबाहेक सफाइको मौका**: पहिरो वा ज्यानको तत्काल जोखिम भए ७ दिनको अस्थायी रोक लगाई अन्य अवस्थामा ७-दिने सुधार र स्पष्टीकरण मौका दिनुपर्छ ।',
        ],
        [
          '२. सकारण निलम्बन र पुनःसञ्चालन सर्त',
          'निलम्बन पत्रमा सम्झौताको दफा र ऐन उद्धृत गरी भिरालो संरक्षण तथा रोयल्टी बक्यौता फर्स्योट भएपछि मात्र खुल्ने स्पष्ट सर्त राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्राविधिक नापजाँच र प्राकृतिक न्यायको पालनाले अवैध उत्खनन विरुद्धको प्रशासनिक कारबाहीलाई अदालतमा अजेय बनाउँछ ।',
    },
    rubric: [
      ['Requires GPS excavation surveys and calibrated dust/emission measurements before seals', 'जीपीएस नापजाँच र उत्सर्जन मापन प्रमाणपछि मात्र कारबाही थालेको'],
      ['Applies 7-day cure/hearing rules and conditions reopening on slope/royalty clearance', '७-दिने सफाइ मौका र भिरालो संरक्षण/रोयल्टी भुक्तानी सर्त राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4324',
    subject: 'Vital Registration & Civil Documentation',
    marks: 5,
    sourceTitle: 'National ID & Civil Registration Act 2076',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Standardizing Vital Events Late Registration & Court-Decree Civil Record Correction SOPs',
      question:
        'Thousands of rural citizens face barriers registering late births/marriages past the 35-day window or correcting spelling errors (*Naam-Thar*) across Ward Vital Registers, SEE certificates, and NIDs. Design a humane yet fraud-proof Vital Records SOP.',
      introduction:
        'Mismatched spelling across vital records locks poor citizens out of passports, pensions, and inheritance rights.',
      sections: [
        [
          '1. Tiered Late-Registration Verification (Post-35 Days)',
          '**Proportional Documentary Evidence**: Avoid blocking elderly or rural late registrations; verify via hospital immunization cards, school admission rolls, or Ward-certified neighbor *Sarjamin* recorded digitally in VERSP-MIS.',
          '**Zero-Bribe Fixed Fee Transparency**: Display statutory zero fees (within 35 days) and fixed minimal late-fees prominently inside Ward offices via ConnectIPS/QR.',
        ],
        [
          '2. Single-Window Typo Correction & Court Decree Sync',
          'Empower Local Registrars to correct **Obvious Clerical/Translation Typos Within 1 Year** upon verified proof, while syncing District Court age/parentage decrees instantly across VERSP-MIS, CCIMS, and NID databases.',
        ],
      ],
      conclusion:
        'Unified VERSP-MIS–NID record syncing and clear typo-correction rules resolve chronic name/date mismatches peacefully.',
    },
    ne: {
      title: 'व्यक्तिगत घटना ढिला दर्ता र नाम-थर/जन्ममिति सच्याउने एकरूप कार्यविधि',
      question:
        '३५ दिन नाघेका जन्म–विवाह दर्ता गर्न र जन्मदर्ता, एसईई तथा राष्ट्रिय परिचयपत्रबीचको हिज्जे वा मिति फरक सच्याउन ग्रामीण नागरिकले ठूलो सास्ती खेप्नुपरेको छ । सरल तर सुरक्षित पञ्जीकरण कार्यविधि बनाउनुहोस् ।',
      introduction:
        'अभिलेखमा सानातिना त्रुटि रहँदा विपन्न नागरिकहरू राहदानी, सामाजिक सुरक्षा भत्ता र पैतृक सम्पत्ति अधिकारबाट समेत वञ्चित हुन्छन् ।',
      sections: [
        [
          '१. ३५ दिनपछिको ढिला दर्तामा व्यवहारिक प्रमाण',
          '**वैकल्पिक प्रमाणको मान्यता**: खोप कार्ड, विद्यालय भर्ना अभिलेख वा वडाको सर्जमिन मुचुल्काका आधारमा VERSP-MIS प्रणालीमा ढिला दर्ता सहज बनाइनुपर्छ ।',
          '**पारदर्शी शुल्क प्रणाली**: ३५ दिनभित्र निःशुल्क र त्यसपछिको न्यूनतम कानुनी दस्तुर वडामा स्पष्ट टाँसी डिजिटल भुक्तानी लिनुपर्छ ।',
        ],
        [
          '२. लिपिकीय त्रुटि सच्याउने र अदालत आदेश आबद्धता',
          'प्रमाण देखिने **सामान्य हिज्जे वा अनुवाद त्रुटि १ वर्षभित्रै स्थानीय पञ्जीकाधिकारीबाट सच्याउने** र अदालतको आदेश सीधै पञ्जीकरण, नागरिकता र परिचयपत्र प्रणालीमा अद्यावधिक हुनुपर्छ ।',
        ],
      ],
      conclusion:
        'सजिलो त्रुटि संशोधन र तीनै डिजिटल प्रणालीको आबद्धताले नागरिकको कागजात सास्ती सदाका लागि अन्त्य गर्छ ।',
    },
    rubric: [
      ['Accepts immunization/school/Sarjamin evidence for late post-35-day registrations', '३५ दिनपछिको दर्तामा खोप कार्ड/विद्यालय/सर्जमिन प्रमाण मान्य गरेको'],
      ['Allows 1-year clerical typo fixes and syncs court decrees across VERSP-MIS and NID', '१ वर्षभित्र लिपिकीय त्रुटि सच्याउने र अदालत आदेश आबद्धता देखाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4325',
    subject: 'Border Administration & Humanitarian Law',
    marks: 5,
    sourceTitle: 'Immigration Act 2049 & International Customary Principle of Non-Refoulement',
    sourcePath: CONST_PDF,
    en: {
      title: 'Managing Refugee & Asylum *Non-Refoulement* Screening & UNHCR Coordination at Border Posts',
      question:
        'Although Nepal is not a party to the 1951 Refugee Convention, border immigration offices periodically encounter asylum seekers fleeing persecution alongside economic overstayers. Explain how administrators uphold *Non-Refoulement* while enforcing Immigration Law.',
      introduction:
        'Customary international law and constitutional human dignity forbid summarily pushing genuine persecution refugees back into mortal danger.',
      sections: [
        [
          '1. Border Triage & Confidential Protection Screening',
          '**Separate Asylum Claims from Routine Deportation**: Train Immigration Officers at Tribhuvan Airport and land borders to halt summary pushbacks whenever an entrant expresses fear of persecution, torture, or conflict.',
          '**Immediate Referral to NUCRA & UNHCR**: Transfer screened claimants securely to the National Unit for Coordination of Refugee Affairs (Home Ministry) and UNHCR Kathmandu for formal Refugee Status Determination (RSD).',
        ],
        [
          '2. Humanitarian Identity Documentation & Resettlement Channels',
          'Issue **Temporary Humanitarian Stay Passes** curbing stateless detention while coordinating third-country resettlement or voluntary safe repatriation transparently.',
        ],
      ],
      conclusion:
        'Border protection screening and swift UNHCR/Home Ministry handoffs honor Nepal’s humanitarian traditions alongside orderly immigration security.',
    },
    ne: {
      title: 'सीमा नाकामा शरणार्थी ‘गैर-फिर्ती’ (Non-Refoulement) परीक्षण र युएनएचसीआर समन्वय कार्यविधि',
      question:
        'नेपाल १९५१ को शरणार्थी महासन्धिको पक्ष राष्ट्र नभए पनि सीमा तथा विमानस्थल अध्यागमनमा ज्यान जोगाउन आएका शरणार्थी र अवैध बसोबासकर्ता दुवै आउने गर्छन् । अध्यागमन कानुन र मानवीय दायित्वबीच सन्तुलन कसरी राख्ने ?',
      introduction:
        'प्रथाजनित अन्तर्राष्ट्रिय कानुन र संवैधानिक मानव गरिमाले यातना वा मृत्युको जोखिम रहेको देशमा कसैलाई जबरजस्ती फिर्ता नपठाउन निर्देशन गर्छ ।',
      sections: [
        [
          '१. सीमा नाकामै गोप्य संरक्षण स्क्रिनिङ',
          '**शरण खोजी र सामान्य निष्कासन अलग्याउने**: यातना वा युद्धबाट भागेर शरण माग्ने व्यक्तिलाई तुरुन्तै सिमानाबाट फिर्ता नपठाई गोप्य प्रारम्भिक सोधपुछ गर्ने तालिम अध्यागमन अधिकृतलाई दिनुपर्छ ।',
          '**गृह मन्त्रालय र UNHCR समन्वय**: स्क्रिनिङ भएका व्यक्तिलाई राष्ट्रिय शरणार्थी समन्वय एकाइ र UNHCR समक्ष शरणार्थी पहिचान प्रक्रियाका लागि सुरक्षित हस्तान्तरण गर्नुपर्छ ।',
        ],
        [
          '२. अस्थायी मानवीय परिचयपत्र र तेस्रो देश पुनर्वास',
          'थुनामा नराखी **अस्थायी मानवीय बसाइ अनुमतिपत्र** दिँदै सुरक्षित स्वैच्छिक फिर्ती वा तेस्रो देश पुनर्वासको कूटनीतिक सहजीकरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'संवेदनशील नाका स्क्रिनिङ र UNHCR सँगको समन्वयले राष्ट्रिय सुरक्षासँगै नेपालको मानवीय प्रतिष्ठा कायम राख्छ ।',
    },
    rubric: [
      ['Enforces confidential border protection screening barring summary persecution pushbacks', 'नाकामा गोप्य संरक्षण स्क्रिनिङ गरी गैर-फिर्ती सिद्धान्त पालेको'],
      ['Coordinates NUCRA/UNHCR RSD referrals and humanitarian stay passes safely', 'गृह र युएनएचसीआर प्रेषण तथा अस्थायी मानवीय पास व्यवस्था गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4326',
    subject: 'Environmental Regulatory Enforcement',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 Sec. 22–28',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Enforcing Industrial Noise, Effluent & Emission Closure Orders Under Environment Protection Act 2076',
      question:
        'Tanneries, dye factories, and urban brick/cement units routinely bypass effluent treatment plants (ETPs) at night, contaminating rivers and residential air. Design an enforceable environmental closure and fine SOP.',
      introduction:
        'Daytime inspection checklists miss midnight effluent discharges and lack real-time calibrated monitoring evidence.',
      sections: [
        [
          '1. Surprise Night Sampling & Continuous Emission Monitoring',
          '**Mandatory Real-Time Effluent/Stack Sensors**: Require red-category industries to install automated BOD/COD and particulate sensors streaming live alerts to Department of Environment and Municipal dashboards.',
          '**24-Hour Joint Night Sampling**: Conduct unannounced night outlet water sampling with GPS timestamped seals tested at accredited labs.',
        ],
        [
          '2. Escalating Section 35 Penalties & Strict Polluter-Pays Orders',
          'Issue **Staged Compliance Orders**—imposing progressive statutory fines under EPA 2076, ordering immediate line-shutdown until ETP repairs pass test runs, and recovering river-remediation damages under the *Polluter Pays* principle.',
        ],
      ],
      conclusion:
        'Live discharge sensors, surprise night sampling, and strict *Polluter-Pays* shutdown orders hold industrial polluters meaningfully accountable.',
    },
    ne: {
      title: 'वातावरण संरक्षण ऐन २०७६ बमोजिम औद्योगिक ध्वनि, फोहोर पानी र धुवाँ उत्सर्जन रोक्ने कारबाही कार्यविधि',
      question:
        'छाला, रङ, इँटा र सिमेन्ट उद्योगले दिउँसो प्रशोधन प्लान्ट देखाउने तर राति विषाक्त पानी नदीमा र धुवाँ हावामा फाल्ने गरेका छन् । प्रभावकारी वातावरणीय अनुगमन र बन्द आदेश कार्यविधि बनाउनुहोस् ।',
      introduction:
        'दिउँसो मात्र गरिने औपचारिक निरीक्षणले रात्रिकालीन प्रदूषण नसमात्ने हुँदा स्वचालित सेन्सर र आकस्मिक रात्रि परीक्षण आवश्यक हुन्छ ।',
      sections: [
        [
          '१. रात्रि आकस्मिक नमुना र स्वचालित सेन्सर निगरानी',
          '**प्रत्यक्ष उत्सर्जन सेन्सर**: उच्च प्रदूषणकारी उद्योगको निकासमा BOD/COD र धुलो सेन्सर जडान गरी वातावरण विभाग र पालिकामा प्रत्यक्ष डाटा पठाउनुपर्छ ।',
          '**रात्रिकालीन संयुक्त परीक्षण**: राति गोप्य रूपले निकास पानीको नमुना संकलन गरी प्रमाणित प्रयोगशालाबाट परीक्षण गराउनुपर्छ ।',
        ],
        [
          '२. ‘प्रदूषकले तिर्नुपर्ने’ सिद्धान्त र उत्पादन बन्द आदेश',
          'ऐनको दफा ३५ बमोजिम जरिवानासँगै **ETP मर्मत प्रमाणित नभएसम्म उत्पादन लाइन बन्द** गर्ने र नदी सफाइ खर्च उद्योगबाटै भराउने आदेश जारी गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'प्रत्यक्ष सेन्सर, रात्रि नमुना परीक्षण र प्रदूषक-दायित्वसहितको बन्द आदेशले औद्योगिक प्रदूषण नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Requires continuous BOD/COD outlet sensors and surprise GPS-sealed night sampling', 'निरन्तर सेन्सर निगरानी र आकस्मिक रात्रि नमुना संकलन देखाएको'],
      ['Applies Sec. 35 fines, line shutdowns until ETP repair, and Polluter-Pays damages', 'दफा ३५ जरिवाना, ईटीपी मर्मतसम्म बन्द र प्रदूषक क्षतिपूर्ति तोकेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4327',
    subject: 'Public Order & Fundamental Rights',
    marks: 5,
    sourceTitle: 'Constitution Art. 17(2)(b) & Local Administration Act 2028 Sec. 6',
    sourcePath: CONST_PDF,
    en: {
      title: 'Balancing Article 17 Assembly Rights with Public-Order Protest Route Permits',
      question:
        'District Security Committees often impose blanket city-wide *Nishedhagya* bans around Maitighar or provincial capitals against peaceful demonstrations, drawing Supreme Court scrutiny over Article 17(2)(b) peaceful assembly rights. Design a balanced protest management SOP.',
      introduction:
        'Reasonable restrictions on assembly must protect hospitals, ambulances, and public safety—never suppress peaceful political dissent.',
      sections: [
        [
          '1. Presumption in Favor of Peaceful Assembly',
          '**Designated Civic Protest Zones**: Keep traditional civic gathering zones open through advance organizer notification rather than blanket prohibitive bans, reserving narrow security perimeters strictly around active Parliament/Hospital ICU gates.',
          '**Written Reasoned *Nishedhagya* Limits**: Cite concrete, documented intelligence threats before declaring time-bound restricted zones (max 7 days), publishing emergency detour corridors.',
        ],
        [
          '2. Dialogue Liaison & Non-Lethal Crowd Management',
          'Assign trained **Police–Organizer Liaison Officers** to escort marches peacefully along agreed routes while holding officers strictly accountable under Force-Proportionality norms.',
        ],
      ],
      conclusion:
        'Narrowly tailored ambulance/hospital zones and proactive organizer liaison protect democratic dissent alongside urban public order.',
    },
    ne: {
      title: 'संविधानको धारा १७ को शान्तिपूर्ण प्रदर्शन हक र निषेधाज्ञा/जुलुस मार्ग अनुमतिबीच सन्तुलन कार्यविधि',
      question:
        'माइतीघर वा प्रदेश राजधानीमा शान्तिपूर्ण जुलुस रोक्न जिल्ला सुरक्षा समितिले दीर्घकालीन र व्यापक निषेधाज्ञा लगाउँदा नागरिकको भेला हुने मौलिक हकमा आँच आएको भनी न्यायिक प्रश्न उठ्ने गरेको छ । सन्तुलित जुलुस व्यवस्थापन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सार्वजनिक शान्तिको नाममा गरिने मनासिब प्रतिबन्ध अस्पताल र एम्बुलेन्स मार्ग खुला राख्नेमा केन्द्रित हुनुपर्छ, शान्तिपूर्ण असहमति दमनमा होइन ।',
      sections: [
        [
          '१. शान्तिपूर्ण भेलाको प्राथमिकता र सीमित निषेध क्षेत्र',
          '**निश्चित नागरिक प्रदर्शन क्षेत्र**: पूर्वसूचनाका आधारमा नागरिक आवाज राख्ने खुला स्थल उपलब्ध गराउँदै अस्पताल, एम्बुलेन्स मार्ग र संसद् भवनका अत्यावश्यक गेटमा मात्र संकीर्ण सुरक्षा घेरा राख्नुपर्छ ।',
          '**तथ्यमा आधारित समय-सीमित निषेधाज्ञा**: ठोस सुरक्षा खतराको लिखित आधारमा मात्र अधिकतम ७ दिने निषेधाज्ञा जारी गरी वैकल्पिक यातायात मार्ग खुलाउनुपर्छ ।',
        ],
        [
          '२. आयोजक संवाद र समानुपातिक बल प्रयोग',
          'प्रहरी–आयोजक सम्पर्क अधिकृत तोकी जुलुस मार्ग समन्वय गर्ने र बल प्रयोग गर्नै परे न्यूनतम समानुपातिक मापदण्ड कडाइका साथ पालना गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'तोकिएको शान्तिपूर्ण प्रदर्शन स्थल र संवादमुखी सुरक्षा समन्वयले लोकतान्त्रिक हक र सार्वजनिक सुरक्षा दुवैको रक्षा गर्छ ।',
    },
    rubric: [
      ['Protects Art. 17(2)(b) peaceful assembly while shielding hospitals and emergency gates', 'धारा १७ शान्तिपूर्ण प्रदर्शन जोगाउँदै अस्पताल र एम्बुलेन्स मार्ग सुरक्षित गरेको'],
      ['Limits Nishedhagya strictly to documented threats via Police-organizer liaison', 'तथ्यमा आधारित सीमित निषेधाज्ञा र प्रहरी–आयोजक संवाद राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4328',
    subject: 'Legal Drafting & Procurement Clarity',
    marks: 5,
    sourceTitle: 'Public Procurement Act 2063 Sec. 19–22 — Clarifications & Addenda',
    sourcePath: FIN_PDF,
    en: {
      title: 'Drafting Unambiguous Tender Addenda & Pre-Bid Clarification Bulletins Without Legal Ambiguity',
      question:
        'Poorly phrased verbal answers at pre-bid meetings or contradictory addenda frequently spark multimillion-rupee post-award variation claims and PPRC disqualifications. Outline precision rules for drafting binding Pre-Bid Clarifications and Addenda.',
      introduction:
        'Ambiguous BOQ footnotes or late addenda turn evaluation committees into defendants before review tribunals.',
      sections: [
        [
          '1. Strict Separation Between Clarifications and Material Addenda',
          '**Clarification vs Amendment Discipline**: Never alter turnover thresholds, BOQ quantities, or technical tolerances under the guise of "Q&A clarification"—issue a formal numbered *Addendum* explicitly striking and replacing exact clause numbers.',
          '**Mandatory Submission Deadline Extensions**: Whenever issuing a material Addendum within 10 days of bid closing (under PPR 2064 norms), automatically extend e-GP submission deadlines by adequate days.',
        ],
        [
          '2. Consolidated Clean Version & Silence Prohibition',
          'Publish one **Unified Redline + Clean Consolidated Pre-Bid Minute** on e-GP simultaneously for all prospective bidders—prohibiting informal phone/email interpretations by engineers.',
        ],
      ],
      conclusion:
        'Formal clause-replacing addenda and automatic e-GP deadline extensions eliminate post-award contract ambiguity disputes.',
    },
    ne: {
      title: 'बोलपत्रपूर्व बैठक (Pre-Bid) स्पष्टीकरण र संशोधन सूचना (Addendum) को विवादरहित कानुनी मस्यौदा विधि',
      question:
        'प्री-बिड बैठकमा दिइने अस्पष्ट मौखिक जवाफ वा बाझिने खालका संशोधन सूचनाले ठेक्कापछि करोडौँको भेरिएसन विवाद र उजुरी निम्त्याउने गरेको छ । त्रुटिरहित स्पष्टीकरण र संशोधन मस्यौदा नियम बनाउनुहोस् ।',
      introduction:
        'ठेक्का कागजातमा रहने दोहोरो अर्थ लाग्ने भाषाले मूल्याङ्कन विवाद र खरिद पुनरावलोकनमा कार्यालय पराजित हुने जोखिम बढाउँछ ।',
      sections: [
        [
          '१. स्पष्टीकरण र सारभूत संशोधन (Addendum) बीच स्पष्ट भेद',
          '**बुँदागत प्रतिस्थापन ढाँचा**: योग्यता, परिमाण वा प्राविधिक मापदण्ड फेर्नुपरेमा सामान्य प्रश्नोत्तरमा नराखी औपचारिक नम्बरसहितको संशोधन सूचना (Addendum) जारी गरी ‘पुरानो बुँदा खारेज भई नयाँ कायम गरिएको’ स्पष्ट लेख्नुपर्छ ।',
          '**अनिवार्य म्याद थप**: बोलपत्र बुझाउने अन्तिम म्यादको १० दिनभित्र सारभूत संशोधन आएमा e-GP मा नियमानुसार म्याद थप गर्नुपर्छ ।',
        ],
        [
          '२. एकीकृत प्रकाशन र अनौपचारिक व्याख्या निषेध',
          'सबै इच्छुक बोलपत्रदाताका लागि एउटै एकीकृत स्पष्टीकरण तालिका e-GP मा प्रकाशन गरी प्राविधिक कर्मचारीले फोन वा इमेलबाट व्यक्तिगत व्याख्या दिन पूर्ण रोक लगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'दफावार प्रतिस्थापन संशोधन र समयबद्ध म्याद थपले बोलपत्र मूल्याङ्कन र ठेक्का कार्यान्वयनका कानुनी विवाद निर्मूल पार्छ ।',
    },
    rubric: [
      ['Separates informal Q&A from clause-replacing formal numbered Addenda on e-GP', 'सामान्य स्पष्टीकरण र बुँदागत संशोधन सूचना (Addendum) अलग राखेको'],
      ['Automates submission extensions and bans unrecorded engineer phone interpretations', 'म्याद थप स्वचालन र अनौपचारिक फोन व्याख्या निषेध गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4329',
    subject: 'Victim Justice & Administrative Confidentiality',
    marks: 5,
    sourceTitle: 'Crime Victim Protection Act 2075 & Right to Information Act Exceptions',
    sourcePath: GG_PDF,
    en: {
      title: 'Maintaining Witness Protection & Victim Confidentiality in Quasi-Judicial Proceedings',
      question:
        'Female and Dalit complainants in local *Nyayik Samiti*, CDO workplace-harassment inquiries, and CIAA whistleblowing cases routinely drop complaints after their identities and testimonies leak inside offices. Design an enforceable confidentiality SOP.',
      introduction:
        'Publicly exposing vulnerable victims inside administrative dockets destroys trust in state redress and invites violent retaliation.',
      sections: [
        [
          '1. Pseudonym Coding & Closed-Room Testimony',
          '**Mandatory Victim Identity Masking**: Assign coded docket identifiers (e.g., *Complainant-A*) in all public cause-lists, hearing notices, and appellate copies in sexual-harassment, caste-discrimination, and domestic-violence files.',
          '**In-Camera Statements & RTI Section 3(3) Shields**: Conduct trauma-sensitive hearings strictly in private chambers and exclude unredacted witness details from RTI releases under Section 3(3)(e) privacy protections.',
        ],
        [
          '2. Leak Discipline & Anti-Retaliation Enforcement',
          'Impose **Immediate Departmental Suspension** on clerks leaking sealed victim dossiers and secure Police protection orders where intimidation threatens witnesses.',
        ],
      ],
      conclusion:
        'Coded case dockets, in-camera hearings, and strict clerk leak penalties protect vulnerable complainants through final adjudication.',
    },
    ne: {
      title: 'अर्धन्यायिक प्रक्रियामा साक्षी संरक्षण र पीडितको गोपनीयता कायम राख्ने कार्यविधि',
      question:
        'न्यायिक समिति, कार्यस्थल दुव्र्यवहार छानबिन र उजुरी निवेदनमा पीडित तथा साक्षीको नाम र बयान कार्यालयबाटै चुहावट हुँदा पीडितले उजुरी फिर्ता लिने बाध्यता आउने गरेको छ । कडा गोपनीयता कार्यविधि बनाउनुहोस् ।',
      introduction:
        'न्याय माग्न आउने कमजोर वर्गको पहिचान असुरक्षित हुँदा दण्डहीनता बढ्छ र राज्यको न्यायिक संयन्त्रप्रतिको विश्वास समाप्त हुन्छ ।',
      sections: [
        [
          '१. सांकेतिक नामकरण र बन्द इजलास सुनुवाइ',
          '**गोप्य सांकेतिक कोडिङ**: यौन दुव्र्यवहार, जातीय विभेद, घरेलु हिंसा र सुराकीसम्बन्धी फाइलको पेशी सूची र सार्वजनिक प्रतिलिपिमा पीडित/साक्षीको नाम लुकाई सांकेतिक कोड (जस्तै: उजुरीकर्ता-क) प्रयोग गर्नुपर्छ ।',
          '**बन्द सुनुवाइ र आरटीआई अपवाद**: संवेदनशील बयान बन्द कोठामा लिने र सूचनाको हक ऐनको दफा ३(३) बमोजिम पीडितको निजी विवरण सार्वजनिक हुन नदिने सुरक्षा अपनाउनुपर्छ ।',
        ],
        [
          '२. सूचना चुहावटमा निलम्बन र सुरक्षा समन्वय',
          'बन्द फाइलको विवरण बाहिर पठाउने कर्मचारीलाई तत्काल निलम्बन र विभागीय कारबाही गर्दै धम्की आएमा प्रहरी सुरक्षा उपलब्ध गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'सांकेतिक कोडिङ, बन्द सुनुवाइ र चुहावटविरुद्ध कडा विभागीय कारबाहीले पीडितलाई निर्भीक भई न्याय खोज्ने वातावरण दिन्छ ।',
    },
    rubric: [
      ['Enforces pseudonym docket coding, in-camera statements, and RTI Sec. 3(3)(e) shields', 'सांकेतिक कोडिङ, बन्द इजलास र दफा ३(३) गोपनीयता सुरक्षा राखेको'],
      ['Imposes immediate suspension for clerk leaks alongside Police witness protection', 'फाइल चुहाउने कर्मचारीमाथि निलम्बन र साक्षी सुरक्षा जोडेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4330',
    subject: 'Legislative Drafting & Statutory Translation',
    marks: 5,
    sourceTitle: 'Nepal Gazette (Rajapatra) Publication Rules & Ministry of Law Guidelines',
    sourcePath: CONST_PDF,
    en: {
      title: 'Resolving Bilingual Nepali–English *Nepal Gazette (Rajapatra)* Text Discrepancies',
      question:
        'Foreign investors, customs traders, and bilingual courts frequently clash when official English translations of Nepali *Rajapatra* Finance Acts, Directives, or Tax Schedules omit exceptions or mistranslate statutory thresholds. Establish a drafting alignment protocol.',
      introduction:
        'Divergent English and Nepali statutory texts create legal uncertainty for international contracts and cross-border investment.',
      sections: [
        [
          '1. Precedence Clause & Parallel Bilingual Drafting',
          '**Authentic Text Priority Rule**: Print an explicit statutory clause on every Ministry of Law/Rajapatra bilingual issue affirming that the authentic Nepali Gazette text governs in domestic legal interpretation unless an English treaty text states otherwise.',
          '**Co-Drafting by Bilingual Parliamentary Counsel**: Draft English versions simultaneously alongside Finance Bill and Regulation revisions rather than outsourcing hurried translations weeks after Gazette printing.',
        ],
        [
          '2. Official Errata (*Bhul-Sudhar*) & Unified Digital Law Portal',
          'Maintain a **Single Authoritative Digital *Rajapatra* Repository** linking consolidated amendments with dated Errata notices eliminating circulating stale PDF translations.',
        ],
      ],
      conclusion:
        'Simultaneous bilingual legal drafting and authoritative Law Commission digital consolidation end costly translation discrepancies.',
    },
    ne: {
      title: 'नेपाल राजपत्रका नेपाली र अङ्ग्रेजी पाठबीचको भाषागत बेमेल समाधान गर्ने कानुनी मस्यौदा कार्यविधि',
      question:
        'आर्थिक ऐन, भन्सार अनुसूची र नियमावलीको आधिकारिक नेपाली राजपत्र र अङ्ग्रेजी अनुवादबीच अपवाद वा शब्दार्थ फरक पर्दा वैदेशिक लगानीकर्ता र कर विवादमा कानुनी अन्योल सिर्जना हुने गरेको छ । भाषिक एकरूपता कार्यविधि बनाउनुहोस् ।',
      introduction:
        'द्विभाषिक कानुनी पाठ बाझिँदा अन्तर्राष्ट्रिय ठेक्का र वैदेशिक लगानीको पूर्वानुमानयोग्यता कमजोर हुन्छ ।',
      sections: [
        [
          '१. आधिकारिक पाठ प्राथमिकता र समानान्तर मस्यौदा',
          '**नेपाली पाठको प्रामाणिकता**: प्रत्येक द्विभाषिक प्रकाशनमा सन्धिबाहेक आन्तरिक कानुनको व्याख्यामा मूल नेपाली राजपत्र नै आधिकारिक मानिने स्पष्ट उल्लेख गर्नुपर्छ ।',
          '**कानुन विज्ञद्वारा समानान्तर मस्यौदा**: राजपत्र छापिएपछि हतारमा अनुवाद गराउनुको सट्टा कानुन मन्त्रालयका द्विभाषिक मस्यौदाकारबाट विधेयकसँगै एकैसाथ अङ्ग्रेजी पाठ तयार पार्नुपर्छ ।',
        ],
        [
          '२. तत्काल भुलसुधार र एकीकृत डिजिटल पोर्टल',
          'कानुन आयोग र मुद्रण विभागको पोर्टलमा **एकीकृत अद्यावधिक संस्करण र भुलसुधार (Errata)** राखी पुराना गलत अनुवादको प्रयोग रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'समानान्तर द्विभाषिक मस्यौदा र एकीकृत डिजिटल राजपत्र प्रणालीले कानुनको व्याख्यामा हुने भाषिक विवाद सदाका लागि अन्त्य गर्छ ।',
    },
    rubric: [
      ['Establishes Nepali authentic-text priority clause and parallel bilingual counsel drafting', 'मूल नेपाली पाठ प्राथमिकता र समानान्तर द्विभाषिक मस्यौदा देखाएको'],
      ['Maintains single Law Commission/Rajapatra consolidated portal with dated Errata', 'एकीकृत डिजिटल राजपत्र र भुलसुधार (Errata) प्रणाली सुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4331',
    subject: 'Information Security & Civil Service Ethics',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 Sec. 47, Secrecy Oath & Right to Information Act 2064',
    sourcePath: CSA_PDF,
    en: {
      title: 'Conducting Fair Administrative Inquiries into Official Secrets & Classified Document Leaks',
      question:
        'Sensitive Cabinet summaries, PSC exam manuscripts, and confidential bid estimates occasionally leak onto social media, triggering reactive witch-hunts against junior staff while senior culprits escape. Design an objective, rights-respecting leak inquiry SOP.',
      introduction:
        'Protecting legitimate state secrets requires digital provenance trails rather than scapegoating junior clerks or punishing RTI whistleblowers.',
      sections: [
        [
          '1. Watermarking & Access-Log Provenance Before Blame',
          '**Digital Watermarking & Need-to-Know Encryption**: Restrict confidential exam, tender-estimate, and Cabinet drafts inside encrypted VDR/GIOMS folders stamping dynamic viewer IDs onto every PDF download.',
          '**Technical Log Forensics First**: Audit GIOMS print/download access timestamps and email relay logs before suspending junior assistants arbitrarily.',
        ],
        [
          '2. Whistleblower Exception & Due-Process Protection',
          'Distinguish **Malicious Leak of Bids/Exams/Security Secrets** from protected **Good-Faith Corruption Disclosures** safeguarded under RTI Act Section 29, ensuring full Civil Service Act defense procedures.',
        ],
      ],
      conclusion:
        'Dynamic PDF watermarking and objective digital access forensics isolate genuine leakers fairly while shielding ethical whistleblowers.',
    },
    ne: {
      title: 'गोप्य सरकारी दस्तावेज चुहावटको निष्पक्ष छानबिन र सूचना सुरक्षा कार्यविधि',
      question:
        'मन्त्रिपरिषद्का गोप्य प्रस्ताव, परीक्षा प्रश्नपत्र वा बोलपत्र लागत अनुमान सामाजिक सञ्जालमा चुहावट हुँदा प्राविधिक छानबिनबिना तल्लो तहका कर्मचारीलाई मात्र दोषी ठहऱ्याउने जोखिम रहन्छ । निष्पक्ष छानबिन कार्यविधि बनाउनुहोस् ।',
      introduction:
        'गोपनीयताको रक्षा कर्मचारीको त्रासले होइन, प्रविधिमा आधारित पहुँच अभिलेख र इमानदार सुराकी संरक्षणको स्पष्ट रेखाले मात्र सम्भव हुन्छ ।',
      sections: [
        [
          '१. डिजिटल वाटरमार्किङ र पहुँच लग फोरेन्सिक',
          '**प्रयोगकर्ता-आधारित वाटरमार्क**: संवेदनशील लागत अनुमान, प्रश्नपत्र र प्रस्ताव हेर्ने प्रत्येक अधिकारीको नाम र समय अंकित हुने गतिशील वाटरमार्क र इन्क्रिप्टेड फोल्डर प्रणाली लागू गर्नुपर्छ ।',
          '**पहुँच अभिलेखबाट तथ्य जाँच**: कसैलाई निलम्बन गर्नुअघि GIOMS र सर्भर डाउनलोड/प्रिन्ट लगको प्राविधिक विश्लेषण अनिवार्य गर्नुपर्छ ।',
        ],
        [
          '२. भ्रष्टाचार सुराकी र गोपनीयता भङ्गबीच भेद',
          'परीक्षा वा ठेक्का चुहावट गर्ने आपराधिक कार्य र सूचनाको हक ऐन दफा २९ ले जोगाएको **सद्भावपूर्ण भ्रष्टाचार भण्डाफोर** बीच स्पष्ट भेद राखी न्यायपूर्ण सफाइ मौका दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल वाटरमार्किङ र पहुँच लग जाँचले वास्तविक चुहावटकर्तालाई कानुनी दायरामा ल्याउँदै निर्दोष कर्मचारी र सुराकीको रक्षा गर्छ ।',
    },
    rubric: [
      ['Uses dynamic PDF watermarking and GIOMS log forensics before blaming junior staff', 'डिजिटल वाटरमार्किङ र जिओम्स लग फोरेन्सिक जाँच प्राथमिकता राखेको'],
      ['Protects RTI Sec. 29 good-faith whistleblowers while punishing bid/exam leakers', 'दफा २९ सद्भावपूर्ण सुराकी जोगाउँदै परीक्षा/ठेक्का चुहावटकर्ता कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4332',
    subject: 'Cooperative Insolvency & Depositor Justice',
    marks: 10,
    sourceTitle: 'Cooperatives Act 2074 (Crisis-Ridden Cooperatives & Liquidation)',
    sourcePath: CORR_PDF,
    en: {
      title: 'Auditing Troubled Cooperative Liquidation Receiver Inventories & Depositor Claim Priorities',
      question:
        'Following widespread savings-and-credit cooperative defaults, liquidators and Troubled Cooperative Management Committees face angry depositors alleging preferential payouts to insiders and undervalued insider property auctions. Design a transparent liquidation SOP.',
      introduction:
        'Fair asset recovery and transparent priority payouts represent the only path to restoring small-saver faith across Nepal’s cooperative sector.',
      sections: [
        [
          '1. Forensic Asset Freeze & Priority Claim Waterfall',
          '**Immediate Receiver Control & Director Net-Worth Freeze**: Secure all branch ledgers, loan collateral deeds, and directors’ personal/family assets via *Malpot* and NRB freezes on Day 1 of crisis declaration.',
          '**Small-Depositor First Payout Waterfall**: Verify authentic passbooks digitally against core ledgers and prioritize returning savings to **Small Vulnerable Depositors (e.g., <= Rs. 5 lakh)** ahead of unsecured insider claims.',
        ],
        [
          '2. Independent Valuation & e-Auction Collateral Recovery',
          'Sell seized director and borrower real estate exclusively via **Independent Licensed Valuers & Public e-Auctions**—publishing monthly recovery and pro-rata distribution dashboards publicly.',
        ],
      ],
      conclusion:
        'Transparent ledger verification, small-saver payout priority, and public e-auctions ensure equitable justice during cooperative liquidations.',
    },
    ne: {
      title: 'समस्याग्रस्त सहकारीको लिक्विडेटर सम्पत्ति सूची र बचतकर्ताको दाबी प्राथमिकता लेखापरीक्षण कार्यविधि',
      question:
        'संकटग्रस्त बचत तथा ऋण सहकारीको सम्पत्ति व्यवस्थापन तथा खारेजी प्रक्रियामा सञ्चालक निकट व्यक्तिलाई पहिले रकम फिर्ता दिइएको र धितो सस्तोमा बेचिएको आरोप लाग्ने गरेको छ । पारदर्शी खारेजी तथा बचत फिर्ती कार्यविधि बनाउनुहोस् ।',
      introduction:
        'विपन्न साना बचतकर्ताको पसिनाको रकम फिर्ता दिलाउन निष्पक्ष सम्पत्ति जफत र पारदर्शी भुक्तानी प्राथमिकता अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. सम्पत्ति नियन्त्रण र साना बचतकर्ता प्राथमिकता क्रम',
          '**सञ्चालक र ऋणी सम्पत्ति रोक्का**: समस्याग्रस्त घोषणा हुनासाथ सहकारीको सम्पूर्ण सफ्टवेयर, धितो फाइल र सञ्चालक परिवारको व्यक्तिगत सम्पत्ति मालपोत र बैंकबाट तत्काल रोक्का गर्नुपर्छ ।',
          '**साना बचतकर्ताको पहिलो हक**: पासबुक र कोर लेजर रुजु गरी **साना र विपन्न बचतकर्ता (जस्तै: रु. ५ लाखसम्म)** लाई प्राथमिकता क्रममा पहिलो किस्ता फिर्ता दिनुपर्छ ।',
        ],
        [
          '२. स्वतन्त्र मूल्याङ्कन र सार्वजनिक ई-लिलामी',
          'बरामद घरजग्गा र धितो सम्पत्ति इजाजतप्राप्त स्वतन्त्र मूल्याङ्कनकर्ताबाट दर तोकी **सार्वजनिक ई-लिलामी** बाट मात्र बिक्री गरी मासिक असुली विवरण सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल बचत रुजु, साना बचतकर्ताको प्राथमिकता र ई-लिलामी पारदर्शिताले सहकारी पीडितको विश्वास र न्याय सुनिश्चित गर्छ ।',
    },
    rubric: [
      ['Secures Day-1 Malpot/NRB director asset freezes and core-ledger passbook audits', 'पहिलो दिनमै सञ्चालक सम्पत्ति रोक्का र कोर लेजर रुजु देखाएको'],
      ['Enforces small-depositor payout priority and independent public e-auction sales', 'साना बचतकर्ताको पहिलो हक र स्वतन्त्र ई-लिलामी असुली राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4333',
    subject: 'Local Disaster Law & Executive Orders',
    marks: 5,
    sourceTitle: 'Disaster Risk Reduction & Management Act 2074 & LGOA Sec. 11',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Drafting Executive Orders for Municipal Disaster State-of-Emergency Declarations',
      question:
        'When flash floods or landslides cut off half a rural municipality, Mayors/Chairs invoke local disaster crisis declarations to mobilize budgets and private machinery, yet vague wording later fails OAG audit scrutiny. Draft a compliant emergency order template.',
      introduction:
        'Legal emergency declarations unlock agile procurement and budget transfers only when strict geographic, temporal, and financial boundaries appear upfront.',
      sections: [
        [
          '1. Statutory Triggers & Essential Emergency Clauses',
          '**Council Ratification & Ward Scope**: Invoke DRRM Act 2074 Section 32 alongside Local Disaster Management Committee resolutions, specifying affected wards, calamity type, and strict **Maximum 30-Day Sunset Period**.',
          '**Authorized Budget Reallocation Cap**: Explicitly authorize transfers solely from the Municipal Disaster Management Fund or earmarked capital surpluses under defined expenditure heads (shelter, medicine, road clearance).',
        ],
        [
          '2. Mandatory Post-Disaster Transparency Audit',
          'Require publishing every **Section 66 Emergency Purchase & Relief Recipient List** on the municipal portal within 15 days after emergency termination.',
        ],
      ],
      conclusion:
        'Ward-scoped, time-bound disaster declarations paired with 15-day expenditure disclosure protect rapid rescue from post-crisis *Beruju*.',
    },
    ne: {
      title: 'स्थानीय विपद् संकटकाल घोषणाको कार्यकारिणी आदेश मस्यौदा र वित्तीय उत्तरदायित्व मापदण्ड',
      question:
        'बाढी वा पहिरोले आधा गाउँपालिका विच्छेद हुँदा विपद् संकटकाल घोषणा गरी बजेट रस्क्याउने तथा डोजर लगाउने गरिन्छ, तर अस्पष्ट आदेशका कारण पछि महालेखाको बेरुजु लाग्ने गर्छ । कानुनसम्मत संकटकाल आदेशको ढाँचा तयार पार्नुहोस् ।',
      introduction:
        'विपद्कालीन लचकता र सार्वजनिक कोषको जवाफदेहिता सँगसँगै लैजान संकटकाल आदेशमा भौगोलिक, समयगत र वित्तीय सीमा स्पष्ट हुनुपर्छ ।',
      sections: [
        [
          '१. संकटकाल आदेशका अनिवार्य कानुनी बुँदा',
          '**वडा क्षेत्र र ३०-दिने समयसीमा**: विपद् जोखिम न्यूनीकरण ऐन २०७४ र कार्यपालिकाको निर्णय उद्धृत गरी प्रभावित वडा, विपद्को प्रकृति र अधिकतम **३० दिनको स्वतः समाप्त हुने अवधि** तोक्नुपर्छ ।',
          '**खर्च शीर्षक र कोष सीमा**: स्थानीय विपद् व्यवस्थापन कोष वा रकमान्तर सीमा तोकी उद्धार, त्रिपाल, औषधि र सडक खुलाउने अत्यावश्यक खर्च मात्र अनुमोदन गर्नुपर्छ ।',
        ],
        [
          '२. संकटोत्तर १५-दिने सार्वजनिक लेखाजोखा',
          'संकटकाल सकिएको १५ दिनभित्र दफा ६६ बमोजिमका सबै आकस्मिक खरिद र राहत पाउने लाभग्राहीको विवरण पालिका वेबसाइटमा अनिवार्य सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'स्पष्ट क्षेत्र, अवधि र पछि गरिने १५-दिने सार्वजनिक विवरणले विपद् उद्धारलाई छिटो र बेरुजुरहित बनाउँछ ।',
    },
    rubric: [
      ['Specifies DRRM Act Sec. 32 ward scope, fund caps, and 30-day automatic sunset dates', 'दफा ३२ वडा क्षेत्र, कोष सीमा र ३०-दिने स्वतः समाप्ति अवधि तोकेको'],
      ['Mandates publishing all Sec. 66 purchases and relief rosters within 15 days post-crisis', 'संकटपछि १५ दिनभित्र आकस्मिक खरिद र राहत सूची प्रकाशन अनिवार्य गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4334',
    subject: 'Labor Diplomacy & Treaty Vetting',
    marks: 5,
    sourceTitle: 'Foreign Employment Act 2064 & International Labour Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Legal Vetting of Bilateral Labor Agreements (BLAs) & Standard Migrant Employment Contracts',
      question:
        'Over 2 million Nepalis work abroad under Bilateral Labor Agreements (BLAs) and MoUs, yet many face contract substitution, passport confiscation, and unpaid wages upon landing. Outline the legal vetting checklist for Ministry of Labor and MOFA drafters.',
      introduction:
        'Enforceable clauses inside Bilateral Labor Agreements prevent destination-country exploitation far better than post-crisis embassy rescues.',
      sections: [
        [
          '1. Non-Negotiable Worker Protection Clauses',
          '**Employer-Pays Zero-Cost Recruitment Mandate**: Prohibit shifting visa, airfare, and agency commissions onto workers under ILO *Employer Pays* norms.',
          '**Single Bilingual Unalterable Contract**: Require destination-country immigration registration of an authenticated English–Nepali contract before visa issuance—outlawing airport contract substitution and passport retention.',
        ],
        [
          '2. Wage Escrow, Insurance & Joint Dispute Committees',
          'Include **Direct Bank Salary Deposits, 24-Hour Occupational/Non-Occupational Insurance, and Bi-Annual Joint Technical Working Group Audits** reviewing embassy blacklists and unpaid wage cases.',
        ],
      ],
      conclusion:
        'Binding zero-cost recruitment, unalterable bilingual contracts, and bank wage mandates transform labor diplomacy into enforceable worker protection.',
    },
    ne: {
      title: 'द्विपक्षीय श्रम सम्झौता (BLA) र वैदेशिक रोजगार करारपत्रको कानुनी परीक्षण मापदण्ड',
      question:
        'द्विपक्षीय श्रम सम्झौता भएरै वैदेशिक रोजगारीमा गएका नेपाली श्रमिकहरूसमेत गन्तव्य देशमा दोहोरो करारपत्र, राहदानी जफत र तलब ठगीको शिकार हुने गरेका छन् । परराष्ट्र र श्रम मन्त्रालयका लागि सम्झौता कानुनी परीक्षण कार्यसूची तयार पार्नुहोस् ।',
      introduction:
        'संकट परेपछि दूतावासबाट उद्धार गर्नुभन्दा द्विपक्षीय सम्झौतामै बाध्यकारी श्रमिक सुरक्षा सर्त राख्नु दिगो समाधान हो ।',
      sections: [
        [
          '१. सम्झौतामा नछुट्ने अनिवार्य श्रमिक अधिकार बुँदा',
          '**रोजगारदाताले शुल्क बेहोर्ने शून्य-लागत सिद्धान्त**: भिसा, हवाई टिकट र भर्ती शुल्क श्रमिकले तिर्न नपर्ने स्पष्ट बाध्यकारी सर्त सम्झौतामा समावेश हुनुपर्छ ।',
          '**अपरिवर्तनीय द्विभाषिक करार र राहदानी हक**: गन्तव्य देशको प्रणालीमा दर्ता भएको एउटै नेपाली–अङ्ग्रेजी करार मान्य हुने र राहदानी श्रमिककै साथमा रहनुपर्ने कानुनी प्रत्याभूति राख्नुपर्छ ।',
        ],
        [
          '२. बैंकिङ तलब, बीमा र संयुक्त अनुगमन समिति',
          'बैंक खातामार्फत तलब भुक्तानी, २४-घण्टे दुर्घटना बीमा र हरेक छ महिनामा **संयुक्त प्राविधिक कार्यदल** बाट कालोसूची तथा ठगी मुद्दा समीक्षा गर्ने व्यवस्था अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'शून्य-लागत सर्त, अपरिवर्तनीय करार र संयुक्त अनुगमन संयन्त्रले श्रम कूटनीतिलाई श्रमिक संरक्षणको ठोस कवच बनाउँछ ।',
    },
    rubric: [
      ['Vets BLAs for ILO Employer-Pays zero-cost rules and unalterable bilingual contracts', 'शून्य-लागत भर्ती र अपरिवर्तनीय द्विभाषिक करार सर्त राखेको'],
      ['Includes bank salary deposits, 24-hour insurance, and semi-annual Joint Audits', 'बैंकिङ तलब, २४-घण्टे बीमा र संयुक्त प्राविधिक अनुगमन समेटेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4335',
    subject: 'Administrative Precedent & Consistency',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 — Predictability & Equal Treatment',
    sourcePath: GG_PDF,
    en: {
      title: 'Codifying Ministerial & *Palika* Legal Precedent Compendiums to Curb Arbitrary Desk Rulings',
      question:
        'Identical applications for tax waivers, building setbacks, or leave encashments receive contradictory decisions from different desks or successive officers inside the same ministry or municipality. Design an institutional Precedent Compendium system.',
      introduction:
        'Institutional amnesia turns administrative law into a personality lottery; codified public rulings enforce constitutional equality.',
      sections: [
        [
          '1. Searchable Digital Precedent & Legal-Opinion Portal',
          '**Centralized Anonymized Ruling Library**: Index every Supreme/High Court writ decision affecting the agency alongside Ministry of Law advisory opinions and *Tippani* policy rulings inside an internal searchable database.',
          '**Mandatory Precedent Check in *Tippani***: Require drafting *Nayab Subbas* and Section Officers to cite prior settled *Tippani* precedents on identical facts—and record written legal justification whenever departing from established practice.',
        ],
        [
          '2. Annual Regulatory Cleanup & Citizen Transparency',
          'Publish consolidated citizen-facing FAQs from settled rulings annually while repealing contradictory legacy *Paripatras* formally.',
        ],
      ],
      conclusion:
        'Searchable *Tippani* precedent libraries and mandatory departure explanations replace arbitrary desk discretion with predictable equal justice.',
    },
    ne: {
      title: 'मन्त्रालय र पालिकामा मनपरी निर्णय रोक्न प्रशासनिक नजीर संग्रह (Precedent Compendium) निर्माण पद्धति',
      question:
        'एउटै प्रकृति र तथ्य भएका कर छुट, नक्सापास वा सुविधाका निवेदनमा एउटै कार्यालयका फरक डेस्क वा बदलिएका हाकिमबाट परस्पर विरोधी निर्णय हुने गरेको छ । संस्थागत नजीर संग्रह प्रणाली तयार पार्नुहोस् ।',
      introduction:
        'संस्थागत स्मरणशक्तिको अभावमा प्रशासनिक निर्णय व्यक्तिको मुडमा निर्भर हुने जोखिम रहने हुँदा एकरूप नजीर अभिलेख अपरिहार्य छ ।',
      sections: [
        [
          '१. खोज्न मिल्ने डिजिटल नजीर तथा कानुनी राय कोष',
          '**एकीकृत नजीर पुस्तकालय**: कार्यालयसम्बन्धी अदालतका फैसला, कानुन मन्त्रालयका राय र नीतिगत निर्णय भएका महत्वपूर्ण टिप्पणीहरू नाम गोप्य राखी खोज्न मिल्ने डिजिटल पोर्टलमा संग्रह गर्नुपर्छ ।',
          '**टिप्पणीमा पूर्वनजीर उद्धरण अनिवार्य**: समान प्रकृतिको विषयमा टिप्पणी उठाउँदा अघिल्लो स्थापित नजीर उल्लेख गर्नुपर्ने र फरक निर्णय लिनुपरे ठोस कानुनी कारण खुलाउनुपर्ने नियम बनाउनुपर्छ ।',
        ],
        [
          '२. बाझिएका परिपत्र खारेजी र नागरिक पारदर्शिता',
          'पुराना परस्पर विरोधी परिपत्र औपचारिक रूपमा खारेज गरी स्थापित प्रशासनिक व्याख्याहरू नागरिक मार्गदर्शनका रूपमा वार्षिक प्रकाशन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'डिजिटल नजीर कोष र टिप्पणीमा पूर्वनिर्णय उद्धरणको बाध्यताले प्रशासनिक काममा समानता, पारदर्शिता र अनुमानयोग्यता कायम गर्छ ।',
    },
    rubric: [
      ['Builds searchable court/opinion/Tippani precedent databases inside offices', 'खोज्न मिल्ने अदालत–राय–टिप्पणी नजीर कोष प्रणाली बनाएको'],
      ['Requires Tippani precedent citations and formal repeal of conflicting legacy circulars', 'टिप्पणीमा पूर्वनजीर उद्धरण र बाझिएका परिपत्र खारेजी सुझाएको'],
    ],
  }),
];
