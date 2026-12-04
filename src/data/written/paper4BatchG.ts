import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CS_PDF = '/materials/civil-service-act-2049.pdf';
const PF_PDF = '/materials/public-procurement-fiscal-act.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const ETA_PDF =
  'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf';

export const PAPER_4_BATCH_G_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4163',
    subject: 'Legislative Drafting & Legal Operations',
    marks: 10,
    sourceTitle: 'Bill Drafting Manual, Ministry of Law & Constitution of Nepal',
    sourcePath: CONST_PDF,
    en: {
      title: 'Drafting Primary Statutory Bills: Long Title, Preamble, Definitions, Rule-Making & Repeal/Savings Clauses',
      question:
        'Poorly drafted Nepalese federal and provincial bills often spark constitutional ultra-vires challenges, vague delegated legislation, or legal vacuums upon enactment. Lay out the rigorous structural architecture and drafting checks for a sound primary statutory Bill.',
      introduction:
        'Precision legislative drafting translates political policy into unambiguous, enforceable law that respects constitutional jurisdiction and seamless transition.',
      sections: [
        [
          '1. Constitutional Competence & Core Structural Anatomy',
          'Begin every draft by verifying Schedule 5–9 legislative competence; frame an exact **Long Title** capturing legislative scope and a concise **Preamble** stating statutory purpose without ideological prose. Maintain an alphabetically/DevNagari-ordered **Definition Clause** (*Paribhasha*) defining only terms carrying specialized statutory meaning, avoiding hidden substantive rules inside definitions.',
        ],
        [
          '2. Substantive Provisions, Penalties & Mens Rea Clarity',
          'Draft operative duties in active present tense (*shall* / *गर्नेछ*), clearly specifying the competent authority, statutory timelines, appellate tiers, and proportionate civil/criminal sanctions. Distinguish strict administrative fines from criminal offences requiring explicit intent (*Baddaniyat*) and safeguard fair hearing (*Sunuwai*) rights.',
        ],
        [
          '3. Delegated Rule-Making Guardrails & Repeal/Savings Continuity',
          'Constrain **Rule-Making Clauses** (*Niyam Banaune Adhikar*) strictly to procedural details—never delegating tax imposition, new offences, or core rights to executive regulations. Include airtight **Repeal and Savings** (*Khareji Ra Bachau*) clauses ensuring acts done, pending litigation, licenses, and appointments under the repealed Act remain legally valid without disruption.',
        ],
        [
          '4. Pre-Cabinet Legal Vetting & Plain-Language Testing',
          'Conduct Ministry of Law, MoF (financial-burden clearance), and PSC consultation (if affecting civil service) prior to Cabinet submission, alongside bilingual terminology alignment.',
        ],
      ],
      conclusion:
        'Disciplined structural anatomy, bounded rule-making power, and airtight repeal-savings clauses build durable statutes resistant to court invalidation.',
    },
    ne: {
      title: 'प्राथमिक ऐनको विधेयक तर्जुमा: लामो शीर्षक, प्रस्तावना, परिभाषा, नियम बनाउने अधिकार र खारेजी/बचाउ दफा',
      question:
        'कमजोर ढङ्गले तर्जुमा गरिएका सङ्घीय र प्रादेशिक विधेयकहरू अदालतबाट बदर हुने, प्रत्यायोजित अधिकार दुरुपयोग हुने वा सङ्क्रमणकालीन कानुनी शून्यता आउने जोखिम रहन्छ । स्तरीय विधेयक तर्जुमाका संरचनात्मक चरणहरू लेख्नुहोस् ।',
      introduction:
        'विधेयक तर्जुमा भन्नाले नीतिगत उद्देश्यलाई संविधानसम्मत, स्पष्ट र कार्यान्वयनयोग्य कानुनी भाषामा रूपान्तरण गर्ने प्राविधिक कला हो ।',
      sections: [
        [
          '१. संवैधानिक क्षेत्राधिकार र आधारभूत संरचना',
          'अनुसूची ५–९ भित्रको विधायिकी अधिकार यकिन गरी **लामो शीर्षक**, संक्षिप्त **प्रस्तावना**, प्रारम्भ र विस्तार तथा वर्णाणुक्रममा **परिभाषा (Definitions)** राखिनुपर्दछ । परिभाषाभित्रै सारभूत हक वा दायित्व लुकाउने गल्ती गर्नु हुँदैन ।',
        ],
        [
          '२. सारभूत व्यवस्था, दण्ड र पुनरावेदनको स्पष्टता',
          'दायित्व तोक्दा सक्रिय वर्तमान काल प्रयोग गरी सक्षम अधिकारी, समयसीमा, सुनुवाइको अवसर र कसुरअनुसार समानुपातिक दण्ड–जरिवाना तथा पुनरावेदन तह किटान गरिनुपर्दछ ।',
        ],
        [
          '३. नियम बनाउने अधिकारको सीमा र खारेजी/बचाउ',
          '**नियम बनाउने अधिकार** कार्यविधिमा मात्र सीमित राखी कर, नयाँ कसुर वा मौलिक हक कटौती कार्यपालिकालाई सुम्पनु हुँदैन । **खारेजी र बचाउ (Repeal & Savings)** दफाले अघिल्लो ऐनअन्तर्गत भएका निर्णय, मुद्दा र इजाजतपत्रको निरन्तरता सुरक्षित गर्दछ ।',
        ],
        [
          '४. अन्तर–निकाय परामर्श र कानुनी जाँच',
          'अर्थ मन्त्रालयको वित्तीय सहमति, लोक सेवा आयोगको परामर्श (आवश्यकतानुसार) र कानुन मन्त्रालयको अन्तिम भाषागत परिमार्जनपछि मात्र मन्त्रिपरिषद् पेस गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट परिभाषा, सीमित प्रत्यायोजित अधिकार र सुदृढ बचाउ दफाले ऐनलाई विवादरहित र दीर्घजीवी बनाउँछ ।',
    },
    rubric: [
      ['Detailed Long Title, Preamble, Definitions, and Schedule 5–9 competence check.', 'संवैधानिक क्षेत्राधिकार, लामो शीर्षक, प्रस्तावना र परिभाषा नियम स्पष्ट पारिएको ।'],
      ['Bounded Rule-Making clauses and transitional Repeal & Savings protections.', 'नियम बनाउने अधिकारको सीमा र खारेजी/बचाउ दफाको महत्त्व समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4164',
    subject: 'Secretariat & Cabinet Coordination',
    marks: 5,
    sourceTitle: 'Government of Nepal (Allocation & Transaction of Business) Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Preparing Cabinet Summary Memos (*Prastab Saransha*) & Post-Cabinet Inter-Agency Action Circulars',
      question:
        'Ministries frequently see Cabinet proposals deferred because summaries bury financial liabilities or skip mandatory inter-ministerial consents, while post-Cabinet decisions stall due to vague circulars. Explain how to prepare crisp Cabinet summaries and actionable follow-up circulars.',
      introduction:
        'High-stakes executive decision-making depends on concise, legally verified Cabinet memos and unambiguous post-decision implementation directives.',
      sections: [
        [
          '1. Crisp Cabinet Proposal Summary (*Prastab Saransha*) Architecture',
          'Restrict the cover summary to 1–2 pages covering: clear legal authority (*Act/Rule clause*), concise problem statement, exact alternative options analyzed, **mandatory opinions attached** (MoF financial concurrence, Ministry of Law legal vetting, PSC/NPC feedback if required), budget-head source (*Srot Sunishchitata*), and one bold, self-contained **Draft Decision Clause (*Nirnaya ko Byahora*)**.',
        ],
        [
          '2. Post-Cabinet Circulars & Automated Action-Tracking',
          'Within 48 hours of OPMCM authentication, issue targeted **Action Circulars (*Karyabahi Paripatra*)** naming the focal ministry/unit, concrete deliverable, milestone deadline, and monthly OPMCM MIS tracker reporting until final execution.',
        ],
      ],
      conclusion:
        'Self-contained *Prastab Saransha* memos speed Cabinet approval, while time-bound circulars convert policy decisions into tracked field results.',
    },
    ne: {
      title: 'मन्त्रिपरिषद् प्रस्ताव सारांश (Prastab Saransha) तयारी र निर्णयपछिको अन्तर–निकाय कार्यान्वयन परिपत्र',
      question:
        'वित्तीय दायित्व लुकाइँदा वा पूर्व–सहमति नलिँदा मन्त्रिपरिषद् प्रस्तावहरू फिर्ता हुने र निर्णयपछि स्पष्ट परिपत्र नजाँदा कार्यान्वयन अड्किने समस्या छ । स्तरीय प्रस्ताव सारांश र कार्य–परिपत्र कसरी तयार गरिन्छ ?',
      introduction:
        'मन्त्रिपरिषद् निर्णयको गति र गुणस्तर संक्षिप्त, कानुनसम्मत प्रस्ताव सारांश तथा स्पष्ट कार्यान्वयन परिपत्रमा निर्भर हुन्छ ।',
      sections: [
        [
          '१. प्रभावकारी प्रस्ताव सारांशको ढाँचा',
          'प्रस्तावको सुरुमै १–२ पृष्ठमा कानुनी आधार, संक्षिप्त पृष्ठभूमि, विकल्प विश्लेषण, **अर्थ/कानुन मन्त्रालयलगायतको अनिवार्य राय संलग्न**, स्रोत सुनिश्चितता र एकल तथा स्पष्ट **निर्णयको बेहोरा (Draft Decision)** उल्लेख गरिनुपर्दछ ।',
        ],
        [
          '२. निर्णय प्रमाणितपछिको कार्य–परिपत्र र अनुगमन',
          'मुख्यसचिवबाट निर्णय प्रमाणित भएको ४८ घण्टाभित्र जिम्मेवार निकाय, समयसीमा र मासिक प्रगति रिपोर्टिङ तोकिएको स्पष्ट कार्यान्वयन परिपत्र जारी गरी अनलाइन ट्र्याकरमा प्रविष्ट गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'पूर्ण रायसहितको सारांश र समयबद्ध परिपत्रले मन्त्रिपरिषद् निर्णयको कार्यान्वयन खाडल पुर्दछ ।',
    },
    rubric: [
      ['Covered legal basis, MoF/Law mandatory concurrences, and crisp draft decision clause.', 'कानुनी आधार, अनिवार्य राय संलग्नता र स्पष्ट निर्णय बेहोरा समेटिएको ।'],
      ['Outlined 48-hour action circulars naming focal units, deadlines, and OPMCM MIS tracking.', '४८ घण्टे परिपत्र, जिम्मेवार निकाय र समयबद्ध अनुगमन उल्लेख भएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4165',
    subject: 'District Protocol & Service Continuity',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & Good Governance Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Managing High-Security VIP/VVIP Protocol Visits in Districts Without Halting Citizen Service Counters',
      question:
        'Whenever VVIPs or senior ministers visit districts, DAO/municipality officers often abandon public service desks to line up at helipads or circuit houses, leaving rural citizens stranded for hours. Design a balanced protocol-continuity SOP.',
      introduction:
        'Dignified state protocol and uninterrupted citizen service are complementary administrative obligations, not mutually exclusive choices.',
      sections: [
        [
          '1. Lean Protocol Roster & Protected Core Service Desk Rule',
          'Strictly apply federal protocol guidelines limiting reception teams solely to designated officials (CDO/Mayor/security chiefs)—explicitly prohibiting pulling **Citizenship, Passport, Land, and Registration counter staff** away from desks for ceremonial garlands or convoys.',
        ],
        [
          '2. Staggered Traffic Windows & Pre-Scheduled Public Hearings',
          'Restrict roadblocks to rolling **10-minute sterile corridors** rather than hour-long highway shutdowns; appoint a Deputy Officer as dedicated "Service Continuity Commander" keeping counters open; and broadcast VIP movement windows on local FM/social pages a day prior.',
        ],
      ],
      conclusion:
        'Lean reception rosters and protected counter mandates preserve VVIP dignity without sacrificing citizen rights and time.',
    },
    ne: {
      title: 'जिल्लामा उच्चस्तरीय VIP/VVIP सवारी प्रोटोकल र नागरिक सेवा प्रवाहबीच सन्तुलन व्यवस्थापन',
      question:
        'विशिष्ट व्यक्ति (VVIP/मन्त्री) को जिल्ला भ्रमणका बेला कार्यालयका सबै कर्मचारी स्वागत–सत्कारमा खटिँदा नागरिकता, राहदानी र पालिका काउन्टर ठप्प भई सेवाग्राही अलपत्र पर्ने गरेका छन् । सन्तुलित कार्यविधि लेख्नुहोस् ।',
      introduction:
        'राज्यको मर्यादित प्रोटोकल निर्वाह गर्दा नागरिकको नियमित सेवा पाउने हक अवरुद्ध नहुने सुनिश्चितता प्रशासनको कर्तव्य हो ।',
      sections: [
        [
          '१. मितव्ययी स्वागत टोली र काउन्टर कर्मचारी नछोड्ने नियम',
          'प्रोटोकल मापदण्डअनुसार तोकिएका प्रमुख अधिकारी (प्रजिअ/नगरप्रमुख/सुरक्षा प्रमुख) मात्र स्वागतमा रहने र **नागरिकता, राहदानी, मालपोत र पञ्जीकरण काउन्टरका कर्मचारीलाई अनिवार्य डेस्कमै रहने** कडा आदेश लागू गर्ने ।',
        ],
        [
          '२. सवारी रुट समयबद्धता र सेवा निरन्तरता कमान्डर',
          'लामो सडक जामको सट्टा अधिकतम १० मिनेटको रोलिङ ट्राफिक व्यवस्थापन गर्ने, सहायक अधिकारीलाई "सेवा निरन्तरता फोकल पर्सन" तोक्ने र अघिल्लै दिन स्थानीय रेडियोबाट ट्राफिक समय सूचना दिने ।',
        ],
      ],
      conclusion:
        'सीमित प्रोटोकल उपस्थिति र संरक्षित सेवा काउन्टरले राज्यको मर्यादा र नागरिक सन्तुष्टि दुवै कायम राख्दछ ।',
    },
    rubric: [
      ['Restricted welcome rosters to designated officials while shielding counter staff.', 'काउन्टर कर्मचारीलाई माला–स्वागतमा नखटाउने स्पष्ट प्रोटोकल नियम राखिएको ।'],
      ['Added rolling 10-min traffic windows and a dedicated Service Continuity focal officer.', 'रोलिङ ट्राफिक र सेवा निरन्तरता फोकल पर्सन प्रस्तावित गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4166',
    subject: 'Participatory Local Governance',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Public Hearing Guidelines',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Organizing Impactful Statutory Public Consultations & Ward Hearings Without Political Capture',
      question:
        'Mandatory *Sarwajanik Sunuwai* (Public Hearings) and ward-level planning consultations frequently turn into staged rituals packed with partisan cadres who drown out marginalized citizens. Design reforms for genuinely inclusive consultations.',
      introduction:
        'Statutory hearings deliver accountability only when ordinary women, Dalits, and disadvantaged citizens speak safely without partisan intimidation.',
      sections: [
        [
          '1. Neutral Facilitation, Advance Notice & Stratified Seating',
          'Publish venue, simplified financial/project briefs, and grievance drop-boxes **7 days ahead** via ward loudspeakers and SMS; engage independent local journalists or CSO facilitators rather than ward-chair loyalists to moderate microphones; and guarantee dedicated speaking slots for women, senior citizens, and Dalit/Janajati representatives.',
        ],
        [
          '2. Binding Written Action Logs & Anonymous Feedback Channels',
          'Record every complaint into a stamped **Public Hearing Action Register** assigning 15-day resolution deadlines and reporting closure status at the opening of the next hearing—complemented by QR/paper anonymous suggestion boxes for timid citizens.',
        ],
      ],
      conclusion:
        'Independent moderation, 7-day data disclosure, and tracked resolution logs convert performative hearings into real downward accountability.',
    },
    ne: {
      title: 'राजनीतिक कब्जामुक्त, अर्थपूर्ण सार्वजनिक सुनुवाइ (Sarwajanik Sunuwai) र वडा भेलाको सञ्चालन विधि',
      question:
        'ऐनबमोजिम गर्नुपर्ने सार्वजनिक सुनुवाइ र योजना तर्जुमा भेलामा दलीय कार्यकर्ता मात्र जम्मा भई वास्तविक विपन्न तथा सीमान्तकृत नागरिकको आवाज दबिने गरेको छ । समावेशी र प्रभावकारी सुनुवाइ विधि लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक सुनुवाइ तब मात्र सार्थक हुन्छ जब सामान्य महिला, दलित र सेवाग्राहीले भयरहित वातावरणमा प्रश्न उठाउन सक्छन् ।',
      sections: [
        [
          '१. तटस्थ सहजकर्ता, ७ दिने पूर्वसूचना र समावेशी बोल्ने पालो',
          'सुनुवाइभन्दा ७ दिनअघि नै आय–व्यय सारांश सार्वजनिक गर्ने, जनप्रतिनिधिका समर्थकको सट्टा **स्वतन्त्र पत्रकार वा नागरिक समाजबाट सहजकर्ता** छान्ने र महिला, दलित, अपाङ्गता तथा ज्येष्ठ नागरिकका लागि अनिवार्य बोल्ने समय सुरक्षित गर्ने ।',
        ],
        [
          '२. लिखित कार्य–प्रतिबद्धता पुस्तिका र गोप्य उजुरी पेटिका',
          'उठेका प्रश्नहरू समयसीमासहित कार्यान्वयन रजिस्टरमा अभिलेख गरी अर्को सुनुवाइमा अनिवार्य प्रगति वाचन गर्ने र बोल्न डराउनेका लागि गुमनाम पेटिका/QR फारम राख्ने ।',
        ],
      ],
      conclusion:
        'स्वतन्त्र सहजीकरण, पूर्वसूचना र लिखित प्रतिबद्धताको अनुगमनले सुनुवाइलाई वास्तविक जबाफदेहिताको औजार बनाउँछ ।',
    },
    rubric: [
      ['Proposed neutral external facilitators, 7-day advance briefs, and inclusive speaking quotas.', 'तटस्थ सहजकर्ता, ७ दिने पूर्वसूचना र सीमान्तकृतको आवाज सुनिश्चित गरिएको ।'],
      ['Included stamped Action Registers with closure follow-up and anonymous input boxes.', 'कार्यान्वयन अभिलेख, अर्को सुनुवाइमा समीक्षा र गोप्य सुझाव पेटिका सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4167',
    subject: 'Quasi-Judicial & Revenue Field Inquiries',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028 & Land Revenue Act 2034',
    sourcePath: GG_PDF,
    en: {
      title: 'Conducting Legally Valid Quasi-Judicial Field *Sarjamin* & *Muchulka* Inquiries With Impartial Witnesses',
      question:
        'Land-boundary corrections, delayed citizenship claims, and CDO quasi-judicial disputes regularly collapse in appellate courts due to sloppy *Sarjamin Muchulkas* signed only by interested relatives or fabricated in office rooms. Detail the gold-standard *Sarjamin* SOP.',
      introduction:
        'A *Sarjamin Muchulka* carries heavy evidentiary weight before quasi-judicial officers and courts; procedural sloppiness destroys substantive justice.',
      sections: [
        [
          '1. Pre-Inquiry Notice & On-Site Geotagged Verification',
          'Issue written 3–7 day field notice to all adjoining neighbors (*Sandhiyar*), the ward representative, and local police; conduct the inquiry strictly on the physical spot (*Ghatana Sthal*), capturing **time-stamped geotagged photographs/videos** of landmarks and assembled neighbors.',
        ],
        [
          '2. Impartial *Rohobar* Selection, Exact Statements & Transparency',
          'Exclude close relatives or interested parties from *Sakshi/Rohobar* signatures, verifying each signatory’s original **Citizenship ID number** alongside clear thumbprints; read the drafted *Muchulka* aloud in plain Nepali before everyone signs so witnesses never endorse pre-written falsehoods; and forbid blank-space additions.',
        ],
      ],
      conclusion:
        'Geotagged on-site presence, verified impartial neighbors, and public read-aloud signatures make *Sarjamin* records court-proof.',
    },
    ne: {
      title: 'अदालतमा टिक्ने निष्पक्ष र कानुनसम्मत स्थलगत सर्जमिन मुचुल्का (Sarjamin Muchulka) तयार पार्ने कार्यविधि',
      question:
        'कार्यालय कोठामै बसी वा स्वार्थ बाझिएका नातेदारको मात्र सहीछाप गराएर बनाइएका सर्जमिन मुचुल्का पुनरावेदन अदालतबाट बदर हुने गरेका छन् । कानुनी रूपमा सुदृढ सर्जमिन कार्यविधि लेख्नुहोस् ।',
      introduction:
        'अर्धन्यायिक र प्रशासनिक निर्णयमा स्थलगत सर्जमिन मुचुल्का प्रमुख प्रमाण मानिने हुँदा यसको प्रक्रियागत शुद्धता अनिवार्य छ ।',
      sections: [
        [
          '१. पूर्वसूचना, संधियार उपस्थिति र जिओ–ट्याग प्रमाण',
          'संधियार, वडा प्रतिनिधि र प्रहरीलाई पूर्वसूचना दिई वास्तविक घटनास्थल/जग्गामै पुगेर मात्र सर्जमिन गर्ने तथा उपस्थित समुदाय र स्थलको **मिति–समय खुलेको जिओ–ट्याग फोटो/भिडियो** मिसिलमा संलग्न गर्ने ।',
        ],
        [
          '२. निष्पक्ष रोहवर, नागरिकता नम्बर र मुचुल्का पढेर सुनाउने नियम',
          'नातेदार र स्वार्थ जोडिएका व्यक्तिलाई रोहवरमा नराखी तटस्थ छिमेकीको **नागरिकता नम्बर र प्रस्ट औँठाछाप** लिने, मस्यौदा सबैलाई ठूलो स्वरले पढेर सुनाएपछि मात्र सहीछाप गराउने र खाली ठाउँ नछोड्ने ।',
        ],
      ],
      conclusion:
        'वास्तविक स्थलगत उपस्थिति, तटस्थ रोहवर र पारदर्शी पठनले सर्जमिन मुचुल्कालाई न्यायालयमा अकाट्य प्रमाण बनाउँछ ।',
    },
    rubric: [
      ['Required advance notice to neighbors (Sandhiyar), physical on-site visits, and geotag photos.', 'संधियार सूचना, स्थलगत उपस्थिति र जिओ–ट्याग प्रमाण समेटिएको ।'],
      ['Mandated impartial witnesses with Citizenship IDs and public read-aloud before signing.', 'तटस्थ साक्षी, नागरिकता नम्बर र पढेर सुनाई सहीछाप गराउने विधि लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4168',
    subject: 'Market Inspection & Consumer Protection',
    marks: 5,
    sourceTitle: 'Consumer Protection Act 2075 & Food Hygiene and Quality Act 2081',
    sourcePath: CORR_PDF,
    en: {
      title: 'Enforcing Food, Drug & Consumer Market Raid *Muchulkas* That Hold Up in Appellate Courts',
      question:
        'Adulterated food and expired medicine traders seized during high-profile market inspections frequently walk free on technicalities because inspectors mishandle sample sealing or violate chain-of-custody rules. Outline legally bulletproof raid procedures.',
      introduction:
        'Market enforcement protects public health only when every seizure, sample seal, and *Muchulka* strictly satisfies evidentiary due process.',
      sections: [
        [
          '1. Three-Part Sample Sealing & Chain-of-Custody Integrity',
          'Under the Food/Consumer Acts, divide seized samples into **three identical sealed parts** signed jointly by the trader, independent witnesses, and inspector—giving one coded sample to the trader, sending one to the accredited lab (*DFTQC/NML*) via sealed courier log, and keeping one as court reference.',
        ],
        [
          '2. Video-Documented Seizure Inventory & Fair Hearing Orders',
          'Record continuous body-cam/phone video from shop entry through **Laha-Chhap** warehouse sealing; prepare an itemized batch/quantity/expiry inventory signed on the spot (noting explicit refusal if trader declines); and issue reasoned written fine/recall orders mentioning exact statutory sections and 35-day appeal rights.',
        ],
      ],
      conclusion:
        'Three-part sample splits, continuous video logs, and exact statutory notices keep consumer enforcement immune from technical acquittals.',
    },
    ne: {
      title: 'पुनरावेदनमा नटुट्ने खाद्य, औषधि तथा उपभोक्ता बजार अनुगमन मुचुल्का र नमुना सिलबन्दी कार्यविधि',
      question:
        'बजार अनुगमनमा अखाद्य वस्तु र म्याद नाघेका औषधि समातिए पनि नमुना सिलबन्दी र चेन–अफ–कस्टडीको प्राविधिक त्रुटिले व्यापारीहरू अदालतबाट छुट्ने गरेका छन् । कानुनी रूपमा त्रुटिरहित अनुगमन कार्यविधि लेख्नुहोस् ।',
      introduction:
        'बजार अनुगमनको सफलता केवल छापा मार्नुमा होइन, कानुनी प्रमाण (Evidentiary Integrity) सुरक्षित राख्नुमा निहित हुन्छ ।',
      sections: [
        [
          '१. त्रि–भाग नमुना विभाजन (Three-Part Split) र चेन–अफ–कस्टडी',
          'कानुनबमोजिम सङ्कलित नमुनालाई व्यापारी, साक्षी र निरीक्षकको रोहवरमा **तीन समान भागमा लाहाछाप** गरी एक व्यापारीलाई, एक कोडसहित प्रयोगशालामा र एक सन्दर्भ नमुनाको रूपमा सुरक्षित राख्ने ।',
        ],
        [
          '२. भिडियो अभिलेख, यकिन परिमाण विवरण र सकारण आदेश',
          'प्रवेशदेखि गोदाम सिलबन्दीसम्म निरन्तर भिडियो खिच्ने, ब्याच नम्बर र परिमाण खुलेको **थान–म्याद मुचुल्का** तयार पार्ने (सही गर्न नमाने कैफियत जनाउने) तथा पुनरावेदन म्याद खुलेको लिखित आदेश दिने ।',
        ],
      ],
      conclusion:
        'त्रि–भाग नमुना सिलबन्दी, निरन्तर भिडियो र त्रुटिरहित मुचुल्काले कालोबजारीकर्तालाई प्राविधिक सफाइ पाउनबाट रोक्दछ ।',
    },
    rubric: [
      ['Specified three-part sample split sealing and coded lab chain-of-custody logs.', 'तीन भाग नमुना लाहाछाप र प्रयोगशाला चेन–अफ–कस्टडी स्पष्ट पारिएको ।'],
      ['Detailed continuous video capture, itemized inventory, and appeal-compliant orders.', 'भिडियो प्रमाण, ब्याच/परिमाण मुचुल्का र पुनरावेदन अधिकार खुलेको आदेश लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4169',
    subject: 'Urban Governance & Building Safety',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & National Building Code (NBC)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Designing Fraud-Proof Digital Municipal Building Permit (*Naksha Pass*) & Seismic Sign-Off Workflows',
      question:
        'Citizens endure months of middleman extortion during municipal building permit (*Naksha Pass*) approvals, yet seismic National Building Code (NBC) structural checks are routinely rubber-stamped without site inspection. Propose an end-to-end digital workflow.',
      introduction:
        'Automated **Electronic Building Permit Systems (e-BPS)** must simultaneously eliminate middleman delays and enforce non-negotiable seismic safety.',
      sections: [
        [
          '1. Digital e-BPS Filing, CAD Rule Checks & Single-Visit Plinth Inspection',
          'Accept online structural drawings registered strictly under licensed **NEC-certified engineers** via e-BPS; run automated Floor Area Ratio (FAR), setback, and road-right-of-way checks; send automated 15-day SMS notices to *Sandhiyar* neighbors; and freeze *DPC/Plinth-level* construction until a municipal engineer uploads **geotagged rebar-spacing verification**.',
        ],
        [
          '2. Multi-Stage Sign-Offs & Mandatory Completion Certificate (*Nirman Sampanna*)',
          'Tie electricity meter installation and property-tax valuation strictly to passing three photographic structural milestones and issuing the final **Completion Certificate (*Nirman Sampanna Pramanpatra*)**, blocking unauthorized extra-floor extensions.',
        ],
      ],
      conclusion:
        'Digital e-BPS workflows, geotagged rebar checks, and utility-linked completion certificates deliver fast service without compromising seismic resilience.',
    },
    ne: {
      title: 'भ्रष्टाचाररहित डिजिटल नक्सापास (e-BPS) र भूकम्पीय सुरक्षा प्रमाणीकरण कार्यप्रवाह निर्माण',
      question:
        'पालिकाहरूमा घर नक्सापासमा बिचौलियाको सास्ती र ढिलासुस्ती छ भने अर्कातिर राष्ट्रिय भवन संहिता (NBC) को भूकम्पीय जाँच कागजमै सीमित हुने गरेको छ । प्रभावकारी डिजिटल नक्सापास प्रणाली लेख्नुहोस् ।',
      introduction:
        'इलेक्ट्रोनिक भवन अनुमति प्रणाली (e-BPS) ले सेवाप्रवाहलाई छरितो बनाउँदै जीवनरक्षक भूकम्पीय मापदण्ड कडाइका साथ लागू गर्नुपर्दछ ।',
      sections: [
        [
          '१. e-BPS मार्फत स्वचालित जाँच र प्लिन्थ/डीपीसी चरणगत निरीक्षण',
          'नेपाल इन्जिनियरिङ परिषद्मा दर्तावाल इन्जिनियरबाट डिजिटल नक्सा दर्ता, स्वचालित सेटब्याक/FAR परीक्षण, अनलाइन संधियार सूचना र **डीपीसी/बिम्ब डन्डीको जिओ–ट्याग फोटो अपलोडपछि मात्र माथिल्लो तला अनुमति** दिने व्यवस्था गर्ने ।',
        ],
        [
          '२. निर्माण सम्पन्न प्रमाणपत्र र उपयोगिता सेवा आबद्धता',
          'नयाँ बिजुली मिटर र घरबहाल/सम्पत्ति कर मूल्याङ्कनलाई नक्साअनुसार **निर्माण सम्पन्न प्रमाणपत्र** सँग जोडी अनधिकृत तला थप रोक्ने ।',
        ],
      ],
      conclusion:
        'डिजिटल e-BPS, चरणगत फोटो प्रमाणीकरण र निर्माण सम्पन्न कडाइले सुरक्षित सहर र पारदर्शी सेवा दिन्छ ।',
    },
    rubric: [
      ['Integrated e-BPS automated FAR/setback checks and licensed NEC engineer accountability.', 'e-BPS स्वचालित जाँच र दर्तावाल इन्जिनियर उत्तरदायित्व सुझाइएको ।'],
      ['Enforced geotagged rebar/plinth checks and utility-linked Completion Certificates.', 'जिओ–ट्याग डीपीसी जाँच र निर्माण सम्पन्न प्रमाणपत्रलाई बिजुली मिटरसँग जोडिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4170',
    subject: 'Infrastructure Utility Coordination',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 & Public Roads Act',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Enforcing Municipal "Dig-Once" Utility Trenching Protocols Across Roads, Water Pipes, Fiber & NEA Cables',
      question:
        'Newly blacktopped urban roads across Nepal are routinely dug up weeks later by water supply offices, NEA underground cabling crews, or private ISPs—wasting billions and wrecking public trust. Design an enforceable municipal "Dig-Once" protocol.',
      introduction:
        'Unplanned sequential road-cutting turns capital road investments into recurring potholes; disciplined underground utility coordination ends institutional silos.',
      sections: [
        [
          '1. Shared Utility Corridor Registry & Mandatory Pre-Paving Freeze',
          'Mandate a **GIS Utility Corridor Committee** inside every municipality/metropolis requiring DoR, KUKL/Water Boards, NEA, and NTC/ISPs to submit 12-month digging plans before any road blacktopping tender is floated; enforce a strict **24-month No-Dig Moratorium** on newly paved roads unless emergency rupture occurs.',
        ],
        [
          '2. Common Multi-Duct Conduits & Escrow Restoration Bonds',
          'Lay shared HDPE multi-duct sleeves along road shoulders during construction so ISPs lease ducts instead of trenching asphalt; require utility agencies seeking excavation permits to deposit **125% Escrow Road-Restoration Bonds** plus standard machine-compacted asphalt repair within 7 days.',
        ],
      ],
      conclusion:
        'Pre-paving utility coordination, shared HDPE ducts, and 125% restoration escrows protect urban asphalt and taxpayer budgets.',
    },
    ne: {
      title: 'सडक, खानेपानी, अप्टिकल फाइबर र विद्युत् तारबीच समन्वयका लागि "एकपटक खन्ने" (Dig-Once) कार्यविधि',
      question:
        'नेपालका सहरहरूमा कालोपत्रे भएको केही हप्तामै खानेपानी, भूमिगत विद्युत् र इन्टरनेट प्रदायकले सडक खनेर ध्वस्त पार्ने समस्या विकराल छ । पालिकास्तरको कडा "Dig-Once" कार्यविधि बनाउनुहोस् ।',
      introduction:
        'सडक र भूमिगत युटिलिटी निकायबीचको समन्वयहीनताले अर्बौँ बजेट खेर गइरहेको छ; साझा कोरिडोर नीति यसको अनिवार्य समाधान हो ।',
      sections: [
        [
          '१. साझा युटिलिटी समन्वय समिति र २४ महिने खन्न निषेध नियम',
          'कालोपत्रे ठेक्काअघि नै सडक विभाग, खानेपानी, प्राधिकरण र ISP सँग १२ महिने योजना सङ्कलन गरी **GIS युटिलिटी नक्सा** बनाउने तथा नयाँ कालोपत्रे सडकमा आपत्कालीनबाहेक **२४ महिना खन्न निषेध (Moratorium)** लागू गर्ने ।',
        ],
        [
          '२. साझा डक्ट (Multi-Duct) र १२५% धरौटी मर्मत व्यवस्था',
          'सडक किनारमा साझा HDPE डक्ट बिछ्याएर ISP लाई भाडामा प्रयोग गर्न दिने तथा अनिवार्य रूपमा खन्नुपरेमा **१२५% सडक पुनर्स्थापना धरौटी** जम्मा गराई ७ दिनभित्र मेसिनबाट गुणस्तरीय कालोपत्रे गराउने ।',
        ],
      ],
      conclusion:
        'सडक निर्माणअघिको समन्वय, साझा डक्ट र धरौटी प्रणालीले नवनिर्मित सडक दोहोरो खनिने विडम्बना अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Mandated GIS utility planning before tenders and a 24-month post-paving moratorium.', 'ठेक्काअघिको GIS समन्वय र २४ महिने खन्न निषेध नियम सुझाइएको ।'],
      ['Proposed shared HDPE ISP ducts and 125% road-restoration escrow deposits.', 'साझा HDPE डक्ट र १२५% पुनर्स्थापना धरौटी व्यवस्था राखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4171',
    subject: 'Transport & Licensing Service Reform',
    marks: 5,
    sourceTitle: 'Motor Vehicles & Transport Management Act 2049 & Citizen Charter',
    sourcePath: GG_PDF,
    en: {
      title: 'Streamlining Vehicle Roadworthiness Testing, Smart Trial Queues & Bluebook Renewal Workflows',
      question:
        'Provincial Transport Management Offices remain hotspots for queues, smart-card print backlogs, and middleman bribery around license trials and vehicle fitness tests. Outline a citizen-friendly service overhaul.',
      introduction:
        'High-volume transport counters demand end-to-end digitization, outsourced peripheral steps, and biometric fairness rather than congested manual windows.',
      sections: [
        [
          '1. Tokenized Trial Slots, Automated Sensor Tracks & Print Decentralization',
          'Replace random crowds with **QR time-slot appointments** capped per hour; automate motorcycle/car trial evaluation using **optical-sensor tracks and live CCTV** eliminating subjective inspector bias; and decentralize Smart License / Embossed Plate printing to provincial hubs while accepting **Nagarik App Digital License** legally during card transit.',
        ],
        [
          '2. Annual Bluebook Tax via Wallets & Accredited Vehicle Fitness Centers',
          'Allow full **Bluebook tax, third-party insurance, and renewal verification online** via e-wallets with home/ward courier stickers, while contracting ISO-audited private **Vehicle Fitness Testing Centers (VFTC)** for objective brake/emission diagnostics.',
        ],
      ],
      conclusion:
        'Sensor-based trials, Nagarik App digital validity, and online bluebook renewals dismantle middleman ecosystems overnight.',
    },
    ne: {
      title: 'यातायात व्यवस्था कार्यालयमा सवारी परीक्षण, स्मार्ट ट्रायल पालो र ब्लुबुक नवीकरण सेवा सुधार',
      question:
        'प्रदेश यातायात कार्यालयहरूमा लाइसेन्स ट्रायल, स्मार्ट कार्ड छपाइ र सवारी नवीकरणमा भीडभाड तथा बिचौलियाको बिगबिगी कायमै छ । नागरिकमैत्री सेवा सुधार कार्ययोजना लेख्नुहोस् ।',
      introduction:
        'दैनिक हजारौँ सेवाग्राही आउने यातायात सेवामा प्रविधि, स्वचालन र विकेन्द्रीकरणबिना बिचौलिया प्रथा समाप्त हुँदैन ।',
      sections: [
        [
          '१. समय–स्लट टोकन, सेन्सर ट्रायल र डिजिटल लाइसेन्स मान्यता',
          'घण्टागत **QR समय–स्लट**, मानवीय तजबिज हटाउने **अप्टिकल सेन्सर तथा CCTV युक्त ट्रायल ग्राउन्ड**, प्रादेशिक छपाइ केन्द्र स्थापना र कार्ड नछापिउन्जेल **नागरिक एपको डिजिटल लाइसेन्स** लाई पूर्ण कानुनी मान्यता दिने ।',
        ],
        [
          '२. अनलाइन ब्लुबुक नवीकरण र स्वचालित सवारी फिटनेस केन्द्र',
          'कर, तेस्रो पक्ष बीमा र ब्लुबुक नवीकरण पूर्ण रूपमा अनलाइन भुक्तानीबाट हुने (स्टीकर हुलाक/वडाबाट पाउने) तथा ब्रेक–प्रदूषण जाँचका लागि प्रमाणित स्वचालित फिटनेस सेन्टर विस्तार गर्ने ।',
        ],
      ],
      conclusion:
        'सेन्सर ट्रायल, डिजिटल लाइसेन्स र अनलाइन कर भुक्तानीले यातायात क्षेत्रको लामो लाइन र बिचौलिया प्रथा अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Proposed optical-sensor/CCTV trials, QR time-slots, and Nagarik App license validity.', 'सेन्सर ट्रायल, समय–स्लट र नागरिक एप डिजिटल लाइसेन्स समेटिएको ।'],
      ['Included full online Bluebook tax/insurance renewal and accredited automated VFTCs.', 'अनलाइन ब्लुबुक नवीकरण र स्वचालित सवारी जाँच केन्द्र प्रस्तावित गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4172',
    subject: 'Public Examination Integrity',
    marks: 5,
    sourceTitle: 'Public Service Commission Act 2079 & Examination Conduct Guidelines',
    sourcePath: CS_PDF,
    en: {
      title: 'Ensuring Zero-Leak Integrity in PSC, NEB & University Examination Center Dispatch and Sealing SOPs',
      question:
        'Question-paper leaks on messaging apps or biased invigilation shatter youth trust in merit-based public recruitment and national board exams. Detail the chain-of-custody SOP from print-room to center evaluation.',
      introduction:
        'Public examination credibility relies on airtight cryptographic, physical, and multi-custodian chain-of-custody safeguards.',
      sections: [
        [
          '1. GPS-Locked Steel Trunks, Triple-Key Custody & Timed Unsealing',
          'Dispatch question sets inside **GPS-tracked, tamper-evident steel trunks** stored solely at nearby District Police/Treasury strongrooms—never private vehicles or hotels; enforce **30-minute-prior joint unsealing** inside center CCTV range signed jointly by Center Superintendent, Police Representative, and Observer.',
        ],
        [
          '2. Mobile Jammers/Scan Checks, Random OMR Barcodes & Strict Sanctions',
          'Prohibit smartphones inside exam halls via handheld metal detectors and transparent storage pouches; detach candidate identities using **double-blind coded OMR barcoding** prior to optical grading; and prosecute any leaker immediately under non-bailable statutory examination-offence clauses.',
        ],
      ],
      conclusion:
        'GPS strongroom custody, joint CCTV unsealing, and double-blind coded OMR grading preserve untainted meritocracy.',
    },
    ne: {
      title: 'लोक सेवा आयोग, NEB र विश्वविद्यालय परीक्षा प्रश्नपत्र ढुवानी तथा केन्द्र सिलबन्दीको शून्य–चुहावट कार्यविधि',
      question:
        'प्रश्नपत्र लिक वा केन्द्रको लापरबाहीले योग्यता प्रणालीमाथिको युवा विश्वास भत्किने खतरा रहन्छ । छपाइदेखि उत्तरपुस्तिका सङ्कलनसम्मको सुरक्षित कार्यविधि (SOP) लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक परीक्षाको विश्वसनीयता कडा भौतिक सुरक्षा, संयुक्त अभिरक्षा र प्रविधिजन्य गोपनीयतामा टिकेको हुन्छ ।',
      sections: [
        [
          '१. GPS लक बाकस, प्रहरी सुरक्षा भण्डारण र CCTV भित्र सिल खोल्ने नियम',
          'प्रश्नपत्रलाई **GPS ट्र्याकर र ट्याम्पर–प्रुफ सिल** सहित नजिकको प्रहरी/कोष भण्डारमा राख्ने तथा परीक्षा सुरु हुनु ३० मिनेटअघि मात्र केन्द्राध्यक्ष, सुरक्षा प्रतिनिधि र पर्यवेक्षकको **संयुक्त रोहवरमा CCTV अगाडि** खोल्ने ।',
        ],
        [
          '२. मोबाइल निषेध, डबल–ब्लाइन्ड बारकोड र कडा कानुनी कारबाही',
          'परीक्षा हलमा मेटल डिटेक्टर जाँच र मोबाइल पूर्ण निषेध गर्ने, उत्तरपुस्तिका सङ्कलनपछि **डबल–ब्लाइन्ड बारकोड** लगाई परीक्षणमा पठाउने र चुहावटमा संलग्नलाई तत्काल निलम्बन तथा फौजदारी मुद्दा चलाउने ।',
        ],
      ],
      conclusion:
        'संयुक्त अभिरक्षा, CCTV अनसिलिङ र बारकोड कोडिङले परीक्षा प्रणालीलाई निष्कलङ्क र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Detailed GPS trunks, strongroom custody, and 30-min joint CCTV unsealing.', 'GPS बाकस, सुरक्षा भण्डारण र संयुक्त रोहवर अनसिलिङ उल्लेख गरिएको ।'],
      ['Included phone sweeps, double-blind OMR barcoding, and strict statutory penalties.', 'मोबाइल निषेध, डबल–ब्लाइन्ड बारकोडिङ र कडा दण्ड समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4173',
    subject: 'Office Discipline & Attendance Control',
    marks: 5,
    sourceTitle: 'Civil Service Act 2049 & Civil Service Rules 2050',
    sourcePath: CS_PDF,
    en: {
      title: 'Controlling Staff Leave Rosters, *Bida* Substitution, *Kaj* Travel Clearances & Eliminating Mid-Day Desk Vacancies',
      question:
        'Citizens arriving at public offices around 1:30 PM regularly encounter empty desks marked "on *Kaj*" or unscheduled *Bida* leave without a backup officer. Establish enforceable leave, substitution, and attendance controls.',
      introduction:
        'Official duty hours belong entirely to taxpayers; unregulated *Kaj* tours and uncoordinated leave hollow out frontline administration.',
      sections: [
        [
          '1. Mandatory *Bida* Handover Roster & Staggered Lunch Windows',
          'Prohibit approving casual (*Bhaipari*) or home leave unless the written/e-HR application explicitly names and secures sign-off from a **nominated Substitute Officer (*Nimittta*)** briefed on pending files; enforce staggered 30-minute lunch breaks (1–2 PM shifts) ensuring **zero empty public counters** during 10–5 hours.',
        ],
        [
          '2. Biometric Ties, Strict *Kaj* Justification & Travel Outcome Memos',
          'Eliminate vague "field *Kaj*" entries by requiring prior supervisor approval on e-attendance portals, attaching verifiable meeting/field minutes within 48 hours of return before TADA reimbursement, and conducting surprise CDO/NVC attendance checks.',
        ],
      ],
      conclusion:
        'Mandatory leave substitutes, staggered lunch shifts, and verified *Kaj* outcome memos restore full-day desk presence.',
    },
    ne: {
      title: 'कर्मचारी बिदा सट्टा–व्यवस्थापन, "काज" नियन्त्रण र दिउँसो डेस्क खाली हुने समस्याको समाधान',
      question:
        'दिउँसो १–२ बजे सरकारी कार्यालय पुग्दा "काजमा गएको" वा "बिदामा बसेको" भन्दै काउन्टर खाली भेटिने गुनासो व्यापक छ । उपस्थिति र बिदा व्यवस्थापनको कडा कार्यविधि लेख्नुहोस् ।',
      introduction:
        'कार्यालय समयको प्रत्येक मिनेट नागरिक सेवाको निम्ति हो; बेपर्वाह काज र बिनासट्टा बिदा प्रशासनिक अनुशासनहीनता हो ।',
      sections: [
        [
          '१. बिदामा अनिवार्य सट्टा कर्मचारी र आलोपालो खाजा समय',
          'इलेक्ट्रोनिक बिदा निवेदनमा **अर्को कर्मचारीले जिम्मेवारी बुझेको सट्टा सहमति** बिना बिदा स्वीकृत नगर्ने तथा दिउँसो १–२ बजे आलोपालो ३० मिनेटको खाजा समय तोकी काउन्टर कदापि खाली नहुने व्यवस्था गर्ने ।',
        ],
        [
          '२. बायोमेट्रिक आबद्धता र काज प्रतिवेदनविना भ्रमण भत्ता रोक्का',
          'हचुवाको "फिल्ड काज" बन्द गरी पूर्वस्वीकृत काज आदेश र फर्किएको ४८ घण्टाभित्र **प्रमाणित कार्य–प्रतिवेदन (Outcome Memo)** पेस नगरे दैनिक भ्रमण भत्ता (TADA) भुक्तानी रोक्ने तथा छड्के जाँच गर्ने ।',
        ],
      ],
      conclusion:
        'अनिवार्य सट्टा व्यवस्था, आलोपालो खाजा र प्रमाणित काज प्रतिवेदनले कार्यालयमा पूर्णकालीन कर्मचारी उपस्थिति सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Mandated named leave substitutes and staggered 30-minute lunch shifts for zero empty desks.', 'अनिवार्य सट्टा कर्मचारी र आलोपालो खाजा समय सुझाइएको ।'],
      ['Tied biometric Kaj clearances to prior approval and 48-hour return outcome memos.', 'पूर्वस्वीकृत काज र प्रतिवेदनबिना TADA रोक्ने कडाइ लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4174',
    subject: '24/7 Essential Operations Management',
    marks: 5,
    sourceTitle: 'Labor Act 2074 & Civil Service Shift Operational Rules',
    sourcePath: CS_PDF,
    en: {
      title: 'Designing Fair 24/7 Shift Rosters & Fatigue Safeguards in Public Hospitals, Immigration & Border Customs Posts',
      question:
        'Public hospitals, TIA immigration desks, and 24-hour customs checkpoints suffer either chronic night-shift burnout among junior staff or covert bribery for prime daytime shifts. Design a fair, fatigue-safe 24/7 roster model.',
      introduction:
        'Continuous public-safety and border services require scientifically rotated shift schedules that protect staff alertness and eradicate shift-allocation favoritism.',
      sections: [
        [
          '1. Automated Forward-Rotating Rosters & Rest Minimums',
          'Generate monthly schedules via algorithmic **Forward-Rotating Shifts (Morning → Evening → Night → Mandatory Rest)** rather than manual favoritism, strictly capping consecutive night duties at 3–4 nights and enforcing a minimum **12-hour turnaround gap** between shifts to prevent clinical or security fatigue errors.',
        ],
        [
          '2. Structured Handover Briefs & Transparent Night Incentives',
          'Mandate a 15-minute overlap **Written Shift-Handover Log (*Charge Handover Register*)** covering unresolved patients/cargo; prohibit informal proxy swaps (*Khepa*) among nurses or guards; and standardize transparent night-duty hazard/meal allowances via electronic payroll.',
        ],
      ],
      conclusion:
        'Algorithmic forward rotation, mandatory rest intervals, and anti-proxy logs ensure alert, corruption-free 24/7 operations.',
    },
    ne: {
      title: 'अस्पताल, अध्यागमन र सीमा भन्सारमा न्यायपूर्ण २४/७ सिफ्ट रोस्टर र थकान नियन्त्रण मापदण्ड',
      question:
        '२४सै घण्टा चल्ने सरकारी अस्पताल, विमानस्थल अध्यागमन र भन्सारमा रात्रि सिफ्ट जुनियरलाई मात्र थुपारिने वा दिउँसोको सिफ्टका लागि चलखेल हुने समस्या छ । वैज्ञानिक सिफ्ट व्यवस्थापन विधि लेख्नुहोस् ।',
      introduction:
        'निरन्तर संवेदनशील सेवामा कर्मचारीको मानसिक सतर्कता कायम राख्न र पक्षपात रोक्न वैज्ञानिक सिफ्ट रोस्टर अनिवार्य छ ।',
      sections: [
        [
          '१. स्वचालित अग्रगामी रोटेसन र अनिवार्य आराम अवधि',
          'मनपरीको सट्टा सफ्टवेयरबाट **अग्रगामी रोटेसन (बिहान → बेलुका → राति → अनिवार्य बिदा)** लागू गर्ने, लगातार ३–४ रातभन्दा बढी ड्युटी नदिने र सिफ्टबीच कम्तीमा **१२ घण्टा आराम** सुनिश्चित गर्ने ।',
        ],
        [
          '२. १५ मिनेट लिखित चार्ज–बरबुझारथ र खेपा (Proxy) निषेध',
          'सिफ्ट बदलिँदा बिरामी वा मालवस्तुको स्थिति अभिलेख गर्न १५ मिनेट ओभरल्याप **चार्ज हस्तान्तरण रजिस्टर** अनिवार्य गर्ने, अनौपचारिक सट्टा मान्छे राख्ने (*खेपा*) प्रथा पूर्ण निषेध गर्ने र पारदर्शी रात्रि भत्ता व्यवस्था गर्ने ।',
        ],
      ],
      conclusion:
        'स्वचालित रोटेसन, अनिवार्य आराम र खेपा निषेधले २४/७ सेवालाई चुस्त, मानवीय र पक्षपातरहित बनाउँछ ।',
    },
    rubric: [
      ['Designed algorithmic forward rotation with minimum 12-hour rest and night-duty caps.', 'स्वचालित अग्रगामी रोटेसन र १२ घण्टे आराम अवधि स्पष्ट पारिएको ।'],
      ['Enforced 15-minute written handover overlaps and strict proxy-swap bans.', 'चार्ज हस्तान्तरण लग र अनौपचारिक सट्टा (खेपा) निषेध सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4175',
    subject: 'Fleet Risk & Liability Operations',
    marks: 5,
    sourceTitle: 'Motor Vehicles Act 2049 & Financial Accountability Rules',
    sourcePath: PF_PDF,
    en: {
      title: 'Handling Official Government Vehicle Accidents, Third-Party Claims & Driver Departmental Liability SOPs',
      question:
        'When a white-plate government vehicle meets with an accident, offices frequently face chaotic mob pressure, unpaid third-party medical bills due to expired or absent insurance, and stalled *Beruju* over damaged assets. Outline the statutory accident SOP.',
      introduction:
        'Prompt medical care, lawful third-party indemnity, and strict asset-negligence accountability must govern every official fleet incident.',
      sections: [
        [
          '1. Immediate Rescue, Police *Muchulka* & Mandatory Comprehensive Insurance',
          'Ensure immediate hospitalization of any injured victim and obtain an official **Traffic Police Accident *Muchulka*** and breathalyzer/drug screening of the driver; enforce MoF-mandated annual **Third-Party + Comprehensive Insurance** on every government vehicle so victims are compensated smoothly without ad-hoc budget chaos.',
        ],
        [
          '2. Vehicle Logbook Audit & Fault-Based Departmental Liability',
          'Cross-check authorized **Logbook movement & *Kaj* orders** immediately: if the driver/officer operated off-duty, intoxicated, or unauthorized, initiate departmental recovery (*Asul Upar*) and disciplinary sanctions under Civil Service Rules; otherwise process insurer claim and Board-of-Survey write-off cleanly.',
        ],
      ],
      conclusion:
        'Unexpired fleet insurance, instant police *Muchulkas*, and strict off-duty logbook liability protect victims and public assets alike.',
    },
    ne: {
      title: 'सरकारी सवारी साधन दुर्घटना व्यवस्थापन, तेस्रो पक्ष क्षतिपूर्ति र चालक दायित्व सम्बन्धी कार्यविधि',
      question:
        'सेतो नम्बर प्लेटको सरकारी सवारी दुर्घटना हुँदा बीमा नहुनु, भीडको दबाब आउनु र मर्मत तथा क्षतिपूर्ति बेरुजुमा फस्ने समस्या देखिन्छ । कानुनी र प्रशासनिक कार्यविधि (SOP) लेख्नुहोस् ।',
      introduction:
        'सरकारी सवारी दुर्घटनामा घाइतेको तत्काल उपचार, बीमा दाबी र अनधिकृत प्रयोगमाथिको विभागीय जबाफदेहिता सँगसँगै चल्नुपर्दछ ।',
      sections: [
        [
          '१. तत्काल उद्धार, प्रहरी मुचुल्का र अनिवार्य व्यापक बीमा',
          'घाइतेलाई तुरुन्त अस्पताल पुर्‍याई ट्राफिक प्रहरीबाट दुर्घटना मुचुल्का र चालकको मापसे परीक्षण गराउने; साथै प्रत्येक सरकारी सवारीको **तेस्रो पक्ष र व्यापक (Comprehensive) बीमा** नवीकरण अनिवार्य गरी कानुनी क्षतिपूर्ति सहज बनाउने ।',
        ],
        [
          '२. लगबुक जाँच र लापरबाही अनुसारको विभागीय असुलउपर',
          'दुर्घटनाका बेला सवारी **लगबुक र स्वीकृत काम** भित्र थियो कि व्यक्तिगत काम वा नशामा थियो भनी छानबिन गर्ने; अनधिकृत वा लापरबाही पाइए चालक/पदाधिकारीबाट मर्मत खर्च असुलउपर र विभागीय कारबाही गर्ने ।',
        ],
      ],
      conclusion:
        'अनिवार्य बीमा, प्रहरी मुचुल्का र लगबुकमा आधारित दायित्व निर्धारणले पीडित र सरकारी सम्पत्ति दुवैको संरक्षण गर्दछ ।',
    },
    rubric: [
      ['Mandated immediate medical aid, police/breathalyzer Muchulka, and valid fleet insurance.', 'तत्काल उद्धार, प्रहरी मुचुल्का र सवारी बीमा अनिवार्यता समेटिएको ।'],
      ['Applied logbook checks separating legitimate duty claims from off-duty personal recovery.', 'लगबुक जाँच गरी व्यक्तिगत लापरबाहीमा असुलउपर गर्ने विधि लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4176',
    subject: 'Digital Interoperability & Data Protection',
    marks: 5,
    sourceTitle: 'Electronic Transactions Act 2063 & Privacy Act 2075',
    sourcePath: ETA_PDF,
    en: {
      title: 'Drafting Legally Sound Non-Disclosure Agreements (NDAs) & Inter-Agency API Data-Sharing MoUs',
      question:
        'As ministries integrate NID, Land, Tax, and Health registries via APIs and hire external IT vendors, sensitive citizen biometrics and fiscal records face insider leakage risks. Detail key legal clauses for NDAs and inter-agency API MoUs.',
      introduction:
        'Digital interoperability fails without binding privacy boundaries, purpose limits, and enforceable vendor non-disclosure obligations.',
      sections: [
        [
          '1. Purpose Limitation, Tokenization & Audit-Log Clauses in API MoUs',
          'Specify exact legal authority under the **Privacy Act 2075** and **ETA 2063**, restricting recipient agencies strictly to **Least-Privilege Field-Level API Pulls** (e.g., pass/fail KYC token rather than bulk database dumps), banning secondary commercialization, and mandating immutable query audit logs.',
        ],
        [
          '2. Binding Vendor NDAs, Breach Notice Timelines & Survival Clauses',
          'Require IT contractors and interns to sign enforceable **NDAs** prohibiting off-site source/data cloning, imposing **24-hour breach notification SLAs**, naming cyber-incident liability damages, and extending confidentiality obligations **5+ years post-contract** (*Survival Clause*).',
        ],
      ],
      conclusion:
        'Field-level API scoping, immutable audit trails, and survival-clause NDAs secure inter-agency data exchanges lawfully.',
    },
    ne: {
      title: 'सरकारी निकायबीच API डाटा आदानप्रदान समझदारीपत्र (MoU) र IT भेन्डर NDA का मुख्य कानुनी सर्तहरू',
      question:
        'राष्ट्रिय परिचयपत्र, मालपोत र कर प्रणाली API मार्फत जोडिँदा तथा बाह्य IT कम्पनी प्रयोग गर्दा नागरिकको संवेदनशील बायोमेट्रिक र वित्तीय विवरण चुहिने जोखिम छ । MoU र NDA का मुख्य दफा लेख्नुहोस् ।',
      introduction:
        'डिजिटल अन्तर–आबद्धताका लागि वैयक्तिक गोपनीयता ऐन २०७५ र विद्युतीय कारोबार ऐन २०६३ अनुकूल कडा कानुनी सुरक्षा आवश्यक छ ।',
      sections: [
        [
          '१. API समझदारीपत्रमा उद्देश्य सीमा र न्यूनतम पहुँच (Least Privilege)',
          'डाटाबेस पूरै कपी नगरी आवश्यक फिल्डको **टोकन प्रमाणिकरण** मात्र लिने, तेस्रो पक्षलाई बिक्री वा दुरुपयोग पूर्ण निषेध गर्ने तथा कसले कहिले डाटा हेर्‍यो भन्ने **परिवर्तन नहुने लग (Immutable Audit Log)** राख्ने ।',
        ],
        [
          '२. बाह्य भेन्डर NDA मा २४ घण्टे सूचना र कार्यकालपछिको दायित्व',
          'बाह्य सफ्टवेयर इन्जिनियरले प्रणाली बाहिर डाटा नलग्ने, सुरक्षा भङ्ग भएमा **२४ घण्टाभित्र सूचना** दिनुपर्ने, क्षतिपूर्ति दायित्व रहने र करार सकिएको ५ वर्षपछिसम्म गोपनीयता कायम रहने **Survival Clause** राख्ने ।',
        ],
      ],
      conclusion:
        'न्यूनतम डाटा पहुँच, अडिट लग र कडा NDA सर्तले डिजिटल सरकारमा नागरिक गोपनीयता सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Scoped API MoUs to least-privilege field pulls, purpose limits, and immutable query logs.', 'न्यूनतम API पहुँच, उद्देश्य सीमा र अपरिवर्तनीय अडिट लग सुझाइएको ।'],
      ['Included 24-hour breach SLA, anti-cloning prohibitions, and post-contract NDA survival clauses.', '२४ घण्टे सूचना, डाटा कपी निषेध र करारपछिको गोपनीयता सर्त राखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4177',
    subject: 'Sustainable & Green Office Operations',
    marks: 5,
    sourceTitle: 'Environment Protection Act 2076 & Green Office Directive',
    sourcePath: GG_PDF,
    en: {
      title: 'Implementing Zero-Single-Use-Plastic, Paper-Light & Energy-Efficient Green Government Office Standards',
      question:
        'Government meetings and offices generate mountains of single-use PET bottles, disposable plastic plates, and redundant reams of photocopied dossiers while burning standby electricity overnight. Design an actionable Green Office Standard.',
      introduction:
        'Public institutions should spearhead environmental stewardship through frugal, plastic-free, and digitally streamlined daily workplace habits.',
      sections: [
        [
          '1. Zero-Single-Use-Plastic Meetings & Paper-Light Workflow Rules',
          'Ban 500 ml plastic water bottles and styrofoam plates across all government meetings—switching permanently to glass carafes, steel/ceramic cups, and locally made leaf plates (*Tapari*); enforce **double-sided duplex default printing** and digital projector/tablet agendas (*GIOMS* e-files) cutting paper consumption by 50%.',
        ],
        [
          '2. Energy Conservation, E-Waste Auctions & Green Procurement Scoring',
          'Mandate occupancy-sensor LED lighting, 25°C HVAC thermostat caps, automatic after-hours workstation shutdown, rooftop solar backups, and segregated **Certified E-Waste Recycling** of obsolete printers/PCs rather than backyard dumping.',
        ],
      ],
      conclusion:
        'Eliminating plastic bottles, enforcing duplex e-files, and automating energy cutoffs turn public offices into low-carbon role models.',
    },
    ne: {
      title: 'एकल–प्रयोग प्लास्टिकमुक्त, कागजरहित उन्मुख र ऊर्जा–कुशल "हरित सरकारी कार्यालय" (Green Office) मापदण्ड',
      question:
        'सरकारी बैठकमा प्लास्टिक पानीका बोतल, अनावश्यक कागज छपाइ र रातभरि बिजुली–एसी बलिरहने फजुल खर्च व्यापक छ । व्यावहारिक हरित कार्यालय मापदण्ड तयार पार्नुहोस् ।',
      introduction:
        'वातावरण संरक्षण र सार्वजनिक खर्च मितव्ययिता दुवैका लागि सरकारी कार्यालयहरूले हरित कार्यसंस्कृतिको नेतृत्व गर्नुपर्दछ ।',
      sections: [
        [
          '१. प्लास्टिक बोतल निषेध र दोहोरो–पाने/डिजिटल बैठक प्रणाली',
          'सरकारी बैठक र तालिममा प्लास्टिक बोतल/प्लेट पूर्ण निषेध गरी सिसा/स्टिल र स्थानीय टपरी प्रयोग गर्ने; प्रचलित फाइल र बैठक एजेन्डा **GIOMS/प्रोजेक्टर** बाट चलाउने तथा अनिवार्य **दुवै पाना (Duplex) प्रिन्ट** लागू गर्ने ।',
        ],
        [
          '२. ऊर्जा बचत, सोलार जडान र सुरक्षित ई–वेस्ट विसर्जन',
          'LED बत्ती र एसीमा २५ डिग्री सीमा तोक्ने, कार्यालय समयपछि स्वचालित पावर–कट गर्ने, छतमा सोलार राख्ने र काम नलाग्ने कम्प्युटर/प्रिन्टर प्रमाणित ई–वेस्ट रिसाइक्लिङमार्फत लिलाम गर्ने ।',
        ],
      ],
      conclusion:
        'प्लास्टिक निषेध, डिजिटल फाइलिङ र ऊर्जा अनुशासनले सरकारी खर्च घटाई वातावरणीय नमुना प्रस्तुत गर्दछ ।',
    },
    rubric: [
      ['Banned single-use meeting plastics and mandated duplex/GIOMS paper-light workflows.', 'प्लास्टिक बोतल निषेध, स्थानीय टपरी र डिजिटल/दुवै पाने छपाइ सुझाइएको ।'],
      ['Added thermostat/LED energy caps, solar power, and certified e-waste disposal.', 'ऊर्जा बचत सीमा, सोलार र सुरक्षित ई–वेस्ट व्यवस्थापन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4178',
    subject: 'Public Communication & Crisis Messaging',
    marks: 5,
    sourceTitle: 'Right to Information Act 2064 & Government Spokesperson Guidelines',
    sourcePath: RTI_PDF,
    en: {
      title: 'Managing Official Spokesperson Protocols, Rapid Rumor-Busting & Crisis Press Briefings in District Offices',
      question:
        'During landslides, fuel queues, or viral misinformation on social media, silence or contradictory statements by different desk officers spark public panic. Outline an authoritative crisis communication and spokesperson SOP.',
      introduction:
        'In the digital age, an administrative vacuum within the first golden hour is instantly filled by panic and disinformation.',
      sections: [
        [
          '1. Single Verified Voice & Two-Hour Golden-Window Rumor Busting',
          'Enforce the **"One Office, One Spokesperson (*Pravakta*)"** rule under the RTI Act so unauthorized subordinates do not leak unverified speculations; when dangerous rumors trend online, release a stamped **"Fact vs. Rumor" bilingual infographic card** on the official `.gov.np` portal and local FM stations within **2 hours**.',
        ],
        [
          '2. Structured Crisis Press Briefings & Victim-Sensitive Restraint',
          'Hold scheduled daily briefings during disasters reporting confirmed facts clearly (rescued counts, open roads, active helplines), while strictly withholding unverified death counts, juvenile names, or victim photos that violate privacy and trauma ethics.',
        ],
      ],
      conclusion:
        'A single disciplined spokesperson, rapid fact-cards, and trauma-sensitive briefings replace panic with calm public cooperation.',
    },
    ne: {
      title: 'सरकारी प्रवक्ता प्रोटोकल, भ्रामक हल्लाको तत्काल खण्डन र सङ्कटकालीन प्रेस ब्रिफिङ कार्यविधि',
      question:
        'बाढी–पहिरो, इन्धन लाइन वा सामाजिक सञ्जालमा फैलिने हल्लाका बेला कार्यालयको मौनता वा कर्मचारीपिच्छेको फरक बोलीले जनआतङ्क मच्चिन्छ । प्रभावकारी प्रवक्ता र सङ्कट सञ्चार कार्यविधि लेख्नुहोस् ।',
      introduction:
        'सूचनाको डिजिटल युगमा प्रशासनको सुरुवाती २ घण्टाको मौनतालाई अफवाह र अराजकताले भरिदिन्छ ।',
      sections: [
        [
          '१. "एक कार्यालय, एक प्रवक्ता" र २ घण्टाभित्र तथ्य–कार्ड खण्डन',
          'सूचनाको हक ऐनअनुरूप तोकिएका **प्रवक्ता/सूचना अधिकारीबाहेक अन्यले अपुष्ट टिप्पणी नगर्ने** कडाइ गर्ने तथा भ्रामक अफवाह फैलिएको **२ घण्टाभित्रै आधिकारिक वेबसाइट र स्थानीय रेडियोबाट तथ्य–खण्डन (Fact Card)** जारी गर्ने ।',
        ],
        [
          '२. नियमित सङ्कट ब्रिफिङ र पीडित–संवेदनशील गोपनीयता',
          'विपद्मा निश्चित समयमा उद्धार, खुला सडक र हेल्पलाइनसहितको प्रेस नोट दिने तर अपुष्ट मृत्यु विवरण, बालबालिका वा पीडितको पहिचान/तस्बिर सार्वजनिक नगर्ने ।',
        ],
      ],
      conclusion:
        'आधिकारिक एकल आवाज, द्रुत तथ्य–खण्डन र पीडितमैत्री सञ्चारले सङ्कटमा जनविश्वास कायम राख्दछ ।',
    },
    rubric: [
      ['Enforced single spokesperson discipline and a 2-hour Fact vs. Rumor rapid response.', 'एकल प्रवक्ता नियम र २ घण्टे तथ्य–खण्डन कार्ड प्रविधि समेटिएको ।'],
      ['Included regular factual crisis updates and privacy safeguards for victims/minors.', 'नियमित तथ्यपरक ब्रिफिङ र पीडितको गोपनीयता संरक्षण उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4179',
    subject: 'Records Management & Archiving',
    marks: 5,
    sourceTitle: 'Records Preservation (Abhilekh Samrakshan) Act 2046 & Disposal Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Running Compliant Annual Old-Paper *Dhulyau* Archival Screening & Shredding Destruction Committees',
      question:
        'Corridors of Malpot, District Courts, and municipal storerooms are suffocated by decades of rodent-chewed loose papers because officers fear audit backlash if they dispose of old records—even as historic land deeds rot beside trivial receipts. Detail the compliant *Dhulyau* SOP.',
      introduction:
        'Lawful records disposal (*Dhulyau*) is the twin pillar of archival preservation: destroying obsolete clutter saves space to protect permanent legal heritage.',
      sections: [
        [
          '1. Four-Tier Retention Classification & Anti-Beruju Gatekeeping',
          'Form the statutory **Record Screening Committee** to sort documents strictly under schedule timelines: (a) **Permanent/Historical (*Sthayi*)** (e.g., *Lalpurja Moth*, treaties, citizenship registers) microfilmed/digitized and transferred to National Archives; (b) **10–20 Year**; (c) **3–5 Year**; and (d) **1-Year trivial drafts**. Never destroy financial vouchers until **OAG audit and *Beruju* settlement** are formally cleared.',
        ],
        [
          '2. Itemized Destruction Register & Eco-Friendly Pulping',
          'Prepare a double-signed **Dhulyau Schedule List**, publish brief notice if public claims apply, shred/pulp sensitive personal files into recycled paper rather than burning open fires or selling intact citizen ID copies to *Kawadi* scrap dealers.',
        ],
      ],
      conclusion:
        'Beruju-cleared retention sorting, National Archives transfers, and secure pulping clear storerooms safely without losing historic proof.',
    },
    ne: {
      title: 'कानुनसम्मत वार्षिक पुराना कागजात "धुल्याउने" (Dhulyau) छनोट समिति र सुरक्षित अभिलेख नष्ट कार्यविधि',
      question:
        'अख्तियार वा महालेखाको डरले काम नलाग्ने रसिदसमेत नष्ट नगरिँदा मालपोत, अदालत र कार्यालयका कोठा पुराना कागजका थुप्राले भरिएर ऐतिहासिक स्रेस्ता नै मुसाले काटिरहेको छ । कानुनसम्मत धुल्याउने कार्यविधि लेख्नुहोस् ।',
      introduction:
        'अभिलेख संरक्षण ऐन २०४६ ले समय पुगेका अनावश्यक कागज विधिपूर्वक धुल्याएर स्थायी ऐतिहासिक अभिलेख जोगाउन मार्गनिर्देश गरेको छ ।',
      sections: [
        [
          '१. अवधि वर्गीकरण, डिजिटल रूपान्तरण र बेरुजु फर्छ्योट सर्त',
          'अभिलेख छानबिन समिति गठन गरी कागजातलाई **स्थायी (लालपुर्जा मोठ, नागरिकता ढड्डा—स्क्यान गरी राष्ट्रिय अभिलेखालय पठाउने)** र १, ३, ५, १० वर्षे अवधिमा छुट्याउने; आर्थिक कागजात महालेखाको **अन्तिम लेखापरीक्षण र बेरुजु फर्छ्योट नभई** कदापि नधुल्याउने ।',
        ],
        [
          '२. प्रमाणित धुल्याउने मुचुल्का र कवाडीमा दुरुपयोग रोकावट',
          'धुल्याइने फाइलको सूची मुचुल्कामा चढाई वैयक्तिक विवरण भएका कागजात सिधै कवाडीलाई नबेची **मेसिनमा टुक्र्याएर (Shredding/Pulping)** मात्र पुनःप्रयोगमा पठाउने ।',
        ],
      ],
      conclusion:
        'बेरुजु जाँचपछिको अवधि वर्गीकरण र सुरक्षित पल्पिङले कार्यालय सफा राख्दै स्थायी अभिलेखको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Applied statutory retention tiers, digitization of permanent deeds, and OAG/Beruju clearance.', 'स्थायी अभिलेख डिजिटाइज, अवधि वर्गीकरण र बेरुजु फर्छ्योट सर्त समेटिएको ।'],
      ['Prohibited intact ID sales to scrap dealers in favor of witnessed shredding/pulping.', 'मुचुल्कासहित कवाडी बिक्री निषेध र मेसिन श्रेडिङ/पल्पिङ विधि राखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4180',
    subject: 'Service Quality Telemetry',
    marks: 5,
    sourceTitle: 'Good Governance (Management & Operation) Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Designing Quick Citizen Exit-Polls & QR Counter Rating Analytics to Spot Service Bottlenecks Weekly',
      question:
        'Office chiefs often remain unaware that Desk #4 is causing two-hour bottlenecks or rude behavior until a scandal erupts months later. Design a low-cost, fraud-resistant weekly citizen exit-feedback loop.',
      introduction:
        'Real-time citizen feedback measured right at the exit door exposes silent bottlenecks long before formal complaints accumulate.',
      sections: [
        [
          '1. 3-Tap Smiley/QR Kiosks & Anti-Rigging Controls',
          'Place physical **3-button smiley terminals** (Happy / Neutral / Dissatisfied) plus multilingual QR posters at exit gates covering exactly three metrics: waiting time, staff courtesy, and clarity of steps. Prevent clerks from spam-tapping their own buttons using rate-limiting and random independent volunteer exit checks.',
        ],
        [
          '2. Weekly Monday Bottleneck Stand-Up & Public Dashboard',
          'Auto-route counter-wise weekly scores directly to the Office Chief and CDO; review the worst-performing counter every Monday morning during 15-minute staff stand-ups to fix staffing imbalances, missing forms, or slow printers—posting cumulative monthly scores beside the Citizen Charter.',
        ],
      ],
      conclusion:
        'Fraud-checked 3-tap exit kiosks paired with Monday bottleneck stand-ups turn citizen impressions into weekly operational fixes.',
    },
    ne: {
      title: 'साप्ताहिक सेवा अवरोध पहिचान गर्न नागरिक बहिर्गमन मत (Exit-Poll) र QR काउन्टर रेटिङ प्रणाली',
      question:
        'कार्यालयको कुन काउन्टरमा अनावश्यक ढिलाइ वा दुर्व्यवहार भइरहेको छ भन्ने कुरा महिनाैँसम्म हाकिमले थाहा नपाउने अवस्था छ । कम खर्चिलो साप्ताहिक नागरिक फिडब्याक प्रणाली तयार पार्नुहोस् ।',
      introduction:
        'सेवा लिएर निस्कने बित्तिकै लिइने सरल नागरिक प्रतिक्रियाले ठूलो गुनासो विस्फोट हुनुअगावै प्रणालीगत कमजोरी देखाइदिन्छ ।',
      sections: [
        [
          '१. ३–बटम स्माइली टर्मिनल, QR र नक्कली क्लिक रोकावट',
          'निर्गमन ढोकामा समय, व्यवहार र स्पष्टता नाप्ने **३–बटम टर्मिनल र बहुभाषिक QR** राख्ने; कर्मचारी आफैँले रेटिङ बढाउन नपाऊन् भनी समय–सीमा लक र स्वतन्त्र छड्के सर्वेक्षणबाट सत्यापन गर्ने ।',
        ],
        [
          '२. साप्ताहिक सोमबारे समीक्षा र सार्वजनिक स्कोरबोर्ड',
          'प्रत्येक सोमबार बिहान १५ मिनेटको बैठकमा सबैभन्दा कम अङ्क पाएको काउन्टरको कारण (कर्मचारी अभाव, प्रिन्टर, फारम जटिलता) पहिचान गरी सुधार्ने र मासिक अङ्क बडापत्रसँगै टाँस्ने ।',
        ],
      ],
      conclusion:
        'निर्गमन रेटिङ र साप्ताहिक सोमबारे समीक्षाले सेवाप्रवाहको कमजोरी तत्काल सुधार गर्ने संस्कृति निर्माण गर्दछ ।',
    },
    rubric: [
      ['Designed simple 3-metric exit kiosks/QR with anti-manipulation rate limits.', '३–सूचक टर्मिनल/QR र नक्कली रेटिङ रोक्ने उपाय समेटिएको ।'],
      ['Linked weekly counter scores to Monday operational stand-ups and public dashboards.', 'साप्ताहिक सोमबारे बैठक र सार्वजनिक स्कोरबोर्डसँग जोडिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4181',
    subject: 'Ward-Level Mediation & Dispute Resolution',
    marks: 5,
    sourceTitle: 'Local Government Operation Act 2074 (Secs. 47–53) & Mediation Act 2068',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Mediating Inter-Neighbor Boundary Wall & *Sadak/Dhal* Drainage Disputes Fairly Inside Ward Desks',
      question:
        'Petty neighbor disputes over 6-inch boundary walls, shared courtyard drains (*Dhal*), and rainwater eaves (*Pani Dhalo*) choke district courts for years while poisoning rural harmony. Explain how ward mediation centers should resolve them fairly.',
      introduction:
        'Community mediation under the LGOA Judicial Committee restores neighborhood harmony faster and cheaper than adversarial litigation—provided neutrality is preserved.',
      sections: [
        [
          '1. Impartial Community Mediators (*Melmilapkarta*) & Joint Field Walk',
          'Refer Section 47(2) civil disputes strictly to trained, conflict-free **Ward Mediation Panels** rather than partisan ward politicians; conduct a joint walk with municipal surveyor/Amin holding original cadastral maps (*Napi Naksa*) so mediation rests on objective measurements, not loud voices.',
        ],
        [
          '2. Interest-Based Win-Win Drafting & Binding Judicial Committee Registration',
          'Shift talks from zero-sum blame toward shared engineering solutions (e.g., recessed shared rainwater gutters or staggered boundary fences); register signed **Compromise Deeds (*Milapatra*)** at the Deputy Mayor’s Judicial Committee giving them court-decree enforceability.',
        ],
      ],
      conclusion:
        'Surveyor-assisted facts, neutral *Melmilapkarta* facilitators, and registered *Milapatras* settle neighborhood disputes durably without court congestion.',
    },
    ne: {
      title: 'वडा मेलमिलाप केन्द्रबाट सँधियार साँध–सीमा र सडक/ढल निकास विवादको निष्पक्ष समाधान',
      question:
        'आँगनको ढल, छानोको पानी खस्ने (पानीढलो) र साँध–सीमाका साना विवादले अदालतमा वर्षौँ मुद्दा लम्बिने र छिमेकीबीच शत्रुता बढ्ने गरेको छ । वडा मेलमिलाप विधिबाट निष्पक्ष समाधान कसरी गरिन्छ ?',
      introduction:
        'स्थानीय सरकार सञ्चालन ऐनको दफा ४७ ले समुदायस्तरमै विवाद सुल्झाई सामाजिक सद्भाव जोगाउने प्रभावकारी मेलमिलाप संयन्त्र दिएको छ ।',
      sections: [
        [
          '१. तटस्थ मेलमिलापकर्ता र अमिन/नक्सासहितको संयुक्त निरीक्षण',
          'विवाद दलीय जनप्रतिनिधिको तजबिजमा नराखी **सूचीकृत तटस्थ मेलमिलापकर्ता** लाई जिम्मा दिने तथा अमिन र नापी नक्सासहित संयुक्त स्थलगत नापजाँच गरी तथ्यका आधारमा वार्ता चलाउने ।',
        ],
        [
          '२. हितमा आधारित सहमति र न्यायिक समितिमा दर्ता',
          'हारजितको सट्टा साझा ढल निकास वा साँध छोड्ने व्यावहारिक इन्जिनियरिङ विकल्पमा सहमति जुटाई दुवै पक्षको हस्ताक्षरसहितको **मिलापत्र उपप्रमुख/उपाध्यक्षको न्यायिक समितिमा अभिलेखीकरण** गरी कानुनी बाध्यता प्रदान गर्ने ।',
        ],
      ],
      conclusion:
        'तथ्यगत नापजाँच, तटस्थ सहजीकरण र न्यायिक समिति दर्ताले छिमेकी विवादलाई छिटो र दिगो रूपमा सुल्झाउँछ ।',
    },
    rubric: [
      ['Positioned trained neutral Melmilapkartas and cadastral surveyor verification at center.', 'तटस्थ मेलमिलापकर्ता र अमिन नक्सा तथ्य जाँच स्पष्ट पारिएको ।'],
      ['Connected engineering compromises to binding Judicial Committee Milapatra registration.', 'व्यावहारिक सहमति र न्यायिक समितिमा मिलापत्र अभिलेखीकरण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4182',
    subject: 'Office Cybersecurity Hygiene',
    marks: 5,
    sourceTitle: 'National Cybersecurity Policy 2080 & Electronic Transactions Act 2063',
    sourcePath: ETA_PDF,
    en: {
      title: 'Enforcing Official Government Email Hygiene (`@gov.np`), Phishing Drills & Password MFA Inside Offices',
      question:
        'Nepalese officials routinely conduct sensitive official correspondence on personal `@gmail.com` accounts, share office passwords on sticky notes, and fall for invoice-attachment phishing. Establish an office cyber-hygiene protocol.',
      introduction:
        'No multi-million-rupee firewall protects a ministry if staff exchange state files over unsecured personal consumer email without Multi-Factor Authentication.',
      sections: [
        [
          '1. Mandatory `@gov.np` Correspondence & Phishing-Resistant MFA',
          'Ban transmitting official memos, procurement BOQs, or personal records via personal Gmail/WhatsApp accounts—mandating NITC-hosted **`@gov.np` mail** secured with hardware/app **Multi-Factor Authentication (MFA)** and automatic lockout after inactivity.',
        ],
        [
          '2. USB Blocking, Quarterly Phishing Drills & Role-Change Revocation',
          'Disable unauthorized USB flash drives on sensitive finance/registry terminals; enforce licensed OS patching; conduct unannounced quarterly **simulated phishing tests** with mandatory refresher coaching for clickers; and revoke system credentials within **2 hours of staff transfer or retirement**.',
        ],
      ],
      conclusion:
        'Strict `@gov.np` MFA usage, USB locks, quarterly phishing drills, and instant transfer revocations lock down human cyber vulnerabilities.',
    },
    ne: {
      title: 'सरकारी कार्यालयमा आधिकारिक `@gov.np` इमेल अनुशासन, फिसिङ अभ्यास र MFA पासवर्ड सुरक्षा',
      question:
        'धेरै सरकारी कर्मचारीले संवेदनशील चिठी र फाइल व्यक्तिगत Gmail/WhatsApp बाट पठाउने, पासवर्ड साझा गर्ने र फिसिङ लिङ्कमा क्लिक गर्ने समस्या छ । कार्यालयीय साइबर सुरक्षा कार्यविधि लेख्नुहोस् ।',
      introduction:
        'कमजोर पासवर्ड र व्यक्तिगत इमेलको प्रयोगले सरकारी सूचना प्रणालीलाई बाह्य आक्रमणभन्दा ठूलो आन्तरिक जोखिममा पार्दछ ।',
      sections: [
        [
          '१. अनिवार्य `@gov.np` इमेल र मल्टी–फ्याक्टर प्रमाणीकरण (MFA)',
          'व्यक्तिगत जिमेल/ह्वाट्सएपबाट सरकारी फाइल आदानप्रदान निषेध गरी NITC को आधिकारिक **`@gov.np` इमेल** र अनिवार्य **MFA (OTP/App)** तथा पासवर्ड म्यानेजर प्रयोग लागू गर्ने ।',
        ],
        [
          '२. पेनड्राइभ नियन्त्रण, त्रैमासिक फिसिङ अभ्यास र सरुवा–बन्द',
          'आर्थिक तथा अभिलेख कम्प्युटरमा अनधिकृत USB/पेनड्राइभ रोक्ने, त्रैमासिक नक्कली **फिसिङ परीक्षण (Drill)** मार्फत सचेतना दिने र कर्मचारी सरुवा/अवकाश भएको **२ घण्टाभित्रै युजर खाता बन्द** गर्ने ।',
        ],
      ],
      conclusion:
        'आधिकारिक इमेल, MFA, फिसिङ अभ्यास र तत्काल खाता खारेजीले कार्यालयको डिजिटल सुरक्षा बलियो बनाउँछ ।',
    },
    rubric: [
      ['Banned personal Gmail/WhatsApp official transfers in favor of MFA-protected @gov.np.', 'व्यक्तिगत इमेल निषेध गरी MFA युक्त @gov.np अनिवार्य गरिएको ।'],
      ['Included USB controls, quarterly phishing simulations, and 2-hour transfer revocation.', 'USB रोक, फिसिङ अभ्यास र सरुवामा तत्काल पहुँच खारेजी सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4183',
    subject: 'National Field Operations & Logistics',
    marks: 5,
    sourceTitle: 'Statistics Act 2079 & Election Commission / NSO Field Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Coordinating Accurate National Census, Poverty-ID & Voter-Roll Field Enumerations Smoothly Across Wards',
      question:
        'Large national field surveys—such as the Census, Poor Household Identification, or Voter-Roll updates—often fail due to skipped scattered houses, politicized poverty classifications, and duplicate registrations. Outline an exact field-coordination model.',
      introduction:
        'Credible planning and welfare targeting collapse if field enumerations miss vulnerable hamlets or bend to local political patronage.',
      sections: [
        [
          '1. GIS Grid Blocking, Tablet GPS Footprints & Neutral Enumerators',
          'Assign enumerators strict **GIS map polygons** showing every roof cluster rather than leaving out remote Dalit/Squatter settlements; record every survey submission with live **GPS coordinates and house-number stickers** using neutral teachers/youth selected outside ward-politics circles.',
        ],
        [
          '2. Multi-Stage Verification, Community Objection Windows & Inter-Registry Deduplication',
          'Conduct 10% supervisor back-checks; publish provisional **Poverty-ID / Voter lists at ward noticeboards for 15-day public challenge/correction** preventing elite capture; and deduplicate against NID/Civil Registration records before finalizing.',
        ],
      ],
      conclusion:
        'GIS polygon coverage, GPS timestamps, and 15-day public ward verification produce clean, uncontested national household databases.',
    },
    ne: {
      title: 'वडास्तरमा राष्ट्रिय जनगणना, गरिब घरपरिवार पहिचान र मतदाता नामावली संकलनको त्रुटिरहित समन्वय विधि',
      question:
        'जनगणना, गरिब परिचयपत्र वा मतदाता अद्यावधिक जस्ता स्थलगत अभियानमा दुर्गम बस्ती छुट्ने, दलीय प्रभावमा धनीले गरिब कार्ड पाउने र दोहोरो नाम चढ्ने विकृति छ । त्रुटिरहित स्थलगत समन्वय विधि लेख्नुहोस् ।',
      introduction:
        'तथ्याङ्कको शुद्धताविना लक्षित सामाजिक सुरक्षा र निर्वाचनको निष्पक्षता दुवै असम्भव हुन्छ ।',
      sections: [
        [
          '१. GIS नक्सा क्षेत्र, ट्याब्लेट GPS छाप र तटस्थ गणक छनोट',
          'दुर्गम र विपन्न बस्ती नछुटून् भनी प्रत्येक गणकलाई घरधुरी देखिने **GIS ब्लक नक्सा** दिने, ट्याब्लेटमा **GPS कोअर्डिनेट र घर–स्टिकर** अनिवार्य गर्ने र दलीय प्रभावमुक्त तटस्थ गणक खटाउने ।',
        ],
        [
          '२. १०% छड्के जाँच, १५ दिने दाबी–विरोध र NID मिलान',
          'सुपरिवेक्षकबाट १०% घरपरिवार पुनःजाँच गराउने, प्रारम्भिक सूची वडामा टाँसी **१५ दिने सार्वजनिक दाबी–विरोध** खुलाउने तथा अन्तिम रूप दिनुअघि राष्ट्रिय परिचयपत्र डाटाबेससँग दोहोरोपन छान्ने ।',
        ],
      ],
      conclusion:
        'GIS नक्सा, GPS प्रमाणीकरण र १५ दिने दाबी–विरोध प्रक्रियाले तथ्याङ्कलाई विवादरहित र यथार्थपरक बनाउँछ ।',
    },
    rubric: [
      ['Combined GIS polygon mapping, GPS survey footprints, and neutral enumerator recruitment.', 'GIS नक्सा ब्लक, GPS छाप र तटस्थ गणक छनोट उल्लेख गरिएको ।'],
      ['Mandated 10% supervisor audits, 15-day ward challenge windows, and NID deduplication.', '१०% पुनःजाँच, १५ दिने दाबी–विरोध र NID दोहोरो जाँच सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4184',
    subject: 'Program Monitoring & Execution Reviews',
    marks: 5,
    sourceTitle: 'National Planning Commission M&E Guidelines & Good Governance Act',
    sourcePath: GG_PDF,
    en: {
      title: 'Reviewing Departmental Annual Work-Plans Through Structured Quarterly Progress Tracking & Milestone Pivots',
      question:
        'Ministries routinely pass 9 months in silence before holding theatrical annual reviews in *Ashad* where low capital spending is blamed vaguely on "lack of staff or procurement laws." Design a diagnostic quarterly review rhythm.',
      introduction:
        'Annual reviews are post-mortems; only rigorous quarterly milestone tracking gives leaders time to break bottlenecks mid-year.',
      sections: [
        [
          '1. Milestone Scoring Against Monthly Cash/Work Calendars',
          'Replace percentage-only reporting with **Red–Amber–Green (RAG)** tracking against pre-set quarterly milestones (Q1: BOQ & tender notice; Q2: Contract award & mobilization; Q3: 60% physical progress; Q4: Final testing). Pair financial burn strictly with verified physical site milestones.',
        ],
        [
          '2. Solution-First Bottleneck Escalation & Reallocation Triggers',
          'Require stalled project chiefs to submit a 1-page **"Root Blockage & Specific Action Needed"** brief 5 days prior (e.g., forest clearance stalled at DoF) so Ministers/Secretaries resolve inter-agency blocks during the meeting; enforce automatic Q3 budget surrenders from chronic non-starters toward shovel-ready works.',
        ],
      ],
      conclusion:
        'RAG quarterly milestones, pre-meeting blockage escalation, and Q3 budget reallocations prevent the *Ashad* execution panic.',
    },
    ne: {
      title: 'विभागीय वार्षिक कार्ययोजनाको त्रैमासिक प्रगति समीक्षा र मध्य–वर्ष सुधार (Milestone Pivot) प्रणाली',
      question:
        'मन्त्रालयहरूले ९ महिना सुतेर असारमा मात्र देखावटी वार्षिक समीक्षा गरी "कर्मचारी वा ऐन बाधक" भन्दै पन्छिने प्रवृत्ति छ । परिणाममुखी त्रैमासिक समीक्षा पद्धति लेख्नुहोस् ।',
      introduction:
        'वार्षिक समीक्षा केवल मृत–परीक्षण (Post-mortem) हो; समयमै गाँठो फुकाउन कडा त्रैमासिक माइलस्टोन अनुगमन अपरिहार्य छ ।',
      sections: [
        [
          '१. RAG (रातो–पहेँलो–हरियो) माइलस्टोन र भौतिक–वित्तीय तुलना',
          'अन्तिम खर्च प्रतिशतको सट्टा प्रथम त्रैमासिक (लागत अनुमान/बोलपत्र), दोस्रो (ठेक्का सम्झौता), तेस्रो (६०% भौतिक प्रगति) र चौथो (परीक्षण) मा **RAG स्कोरकार्ड** लागू गरी भौतिक प्रगतिसँग खर्च दाँज्ने ।',
        ],
        [
          '२. गाँठो फुकाउने एजेन्डा र तेस्रो त्रैमासिकमा बजेट रकमान्तर',
          'पछाडि परेका आयोजना प्रमुखले ५ दिनअघि नै "वन स्वीकृति वा मुआब्जा कहाँ अड्कियो" भन्ने **अवरोध समाधान पत्र** पेस गरी बैठकमै अन्तर–निकाय निर्णय लिने तथा काम नहुने शीर्षकको बजेट Q3 मै तयार आयोजनामा सार्ने ।',
        ],
      ],
      conclusion:
        'RAG माइलस्टोन अनुगमन र मध्य–वर्षीय बजेट रकमान्तरले असारे विकास र न्यून पुँजीगत खर्चको रोग निको पार्दछ ।',
    },
    rubric: [
      ['Replaced passive annual talks with Q1–Q4 RAG physical milestone tracking.', 'Q1–Q4 माइलस्टोन र RAG स्कोरकार्ड अनुगमन सुझाइएको ।'],
      ['Required pre-submitted bottleneck briefs and Q3 reallocation triggers.', 'अवरोध समाधान पत्र र Q3 बजेट रकमान्तर संयन्त्र समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4185',
    subject: 'Diplomatic & Joint Commission Drafting',
    marks: 5,
    sourceTitle: 'Ministry of Foreign Affairs Protocol & Bilateral Negotiation SOP',
    sourcePath: GG_PDF,
    en: {
      title: 'Negotiating & Recording Multi-Party Consensual Diplomatic Brackets Inside Bilateral Joint Commission Minutes',
      question:
        'During bilateral Joint Commission or trade/transit talks with neighboring states, hasty minute-drafting or unclear reservation brackets can inadvertently surrender national leverage. Explain how officials negotiate and record diplomatic minutes cleanly.',
      introduction:
        'In diplomacy, the exact phrasing of Agreed Minutes (*Samyukta Baithak ko Nischaya*) becomes the benchmark for decades of bilateral engagement.',
      sections: [
        [
          '1. Pre-Talks Mandate Redlines & Constructive Ambiguity vs Brackets',
          'Before entering talks, secure written Cabinet/MoFA approval dividing clauses into **Non-Negotiable Redlines**, fallback positions, and trade-offs. During joint drafting, enclose unresolved clauses inside **`[Square Brackets]`** clearly attributing competing drafts without prematurely conceding national positions under time pressure.',
        ],
        [
          '2. Precise Operational Verbs & Bilateral Sign-Off Discipline',
          'Distinguish non-binding diplomatic courtesy (*"noted," "welcomed"*) from binding implementation commitments (*"agreed to operationalize within 90 days"*), verify identical meanings across English/diplomatic copies (*"authentic text"*), and circulate clean, page-initialed Agreed Minutes immediately before closing.',
        ],
      ],
      conclusion:
        'Disciplined pre-talk redlines, clean bracket management, and precise operational verbs protect Nepal’s sovereign bargaining equity.',
    },
    ne: {
      title: 'द्विपक्षीय संयुक्त आयोग बैठकमा सहमति–असहमति ब्र्याकेट (Brackets) र कूटनीतिक माइन्युट लेखन कला',
      question:
        'छिमेकी वा साझेदार मुलुकसँगका व्यापार, पारवहन वा सीमा बैठकमा हतारमा गरिने त्रुटिपूर्ण माइन्युटिङले दीर्घकालीन राष्ट्रिय हितमा धक्का पुग्न सक्छ । स्तरीय कूटनीतिक माइन्युट लेखन र वार्ता विधि लेख्नुहोस् ।',
      introduction:
        'कूटनीतिमा संयुक्त बैठकको माइन्युट (Agreed Minutes) का हरेक शब्द र क्रियापदले भविष्यको द्विदेशीय अधिकार र दायित्व तय गर्दछन् ।',
      sections: [
        [
          '१. पूर्वतयारी लक्ष्मणरेखा (Redlines) र वर्गाकार कोष्ठक `[Brackets]` प्रयोग',
          'वार्ताअगावै परराष्ट्र/मन्त्रिपरिषद्बाट "कुनै हालतमा नछोड्ने बुँदा" र लचकताको सीमा तय गर्ने; सहमति नजुटेको वाक्यांशलाई हतारमा नछोडी **`[Square Brackets]`** भित्र दुवै पक्षको प्रस्ताव सुरक्षित राख्ने ।',
        ],
        [
          '२. सटीक कूटनीतिक क्रियापद र पृष्ठ–प्रमाणीकरण',
          'सामान्य सद्भाव (*noted/appreciated*) र बाध्यकारी समयसीमा (*agreed to implement within...*) बीच स्पष्ट भाषागत भेद राख्ने, भाषानुवादमा एकरूपता जाँच्ने र प्रत्येक पृष्ठमा सह–अध्यक्षको छोटा सही (*Initial*) गराई माइन्युट प्रमाणित गर्ने ।',
        ],
      ],
      conclusion:
        'स्पष्ट म्यान्डेट, व्यवस्थित कोष्ठक र सटीक कूटनीतिक शब्दावलीले द्विपक्षीय वार्तामा राष्ट्रिय हित सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Outlined pre-negotiation redlines and disciplined [Square Bracket] drafting for deadlocks.', 'पूर्वनिर्धारित लक्ष्मणरेखा र असहमतिका लागि [Brackets] प्रयोग स्पष्ट पारिएको ।'],
      ['Distinguished non-binding verbs from time-bound commitments plus page-initial verification.', 'कूटनीतिक क्रियापद र पृष्ठ–प्रमाणीकरण अनुशासन उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4186',
    subject: 'Immigration & Border Law Enforcement',
    marks: 5,
    sourceTitle: 'Immigration Act 2049, Rules 2051 & International Non-Refoulement Norms',
    sourcePath: CONST_PDF,
    en: {
      title: 'Handling Asylum, Deportation & Irregular Overstay Detention Verifications Lawfully at Immigration Offices',
      question:
        'Immigration desks occasionally face undocumented foreign nationals overstaying expired visas, claiming persecution risks (*asylum*), or lacking valid travel papers for deportation. Outline lawful, humane, and fraud-proof verification procedures.',
      introduction:
        'Sovereign border control requires strict visa-overstay enforcement balanced seamlessly with human dignity and international non-refoulement safeguards.',
      sections: [
        [
          '1. Biometric Screening, Embassy Verification & Overstay Fine Calculation',
          'Upon detention or reporting, capture **Interpol/Visa-system biometrics**, compute statutory late fees and fines transparently via automated e-receipts (eliminating arbitrary officer waivers), and liaise immediately through MoFA/Consular channels with the individual’s diplomatic mission to confirm nationality and issue Emergency Travel Documents.',
        ],
        [
          '2. Humane Detention Standards & UNHCR Asylum Referral Guardrails',
          'House irregular detainees strictly in clean, gender-segregated holding facilities—not mixed with hardened felony convicts—while granting consular/legal access; where credible persecution claims arise, coordinate screening with **UNHCR** respecting **non-refoulement** norms prior to executing any removal order.',
        ],
      ],
      conclusion:
        'Biometric screening, diplomatic consular verification, and humane non-refoulement referrals reconcile firm border security with human rights.',
    },
    ne: {
      title: 'अध्यागमन कार्यालयमा ओभरस्टे, शरणार्थी दाबी (Asylum) र देश निकालाको कानुनसम्मत प्रमाणीकरण कार्यविधि',
      question:
        'भिसा म्याद नाघेर बसेका, कागजातविहीन वा शरणार्थी सुरक्षा दाबी गर्ने विदेशी नागरिकको थुना, जरिवाना र देश निकाला (Deportation) प्रक्रियामा कानुनी तथा मानवीय जटिलता आउने गर्दछन् । उचित कार्यविधि लेख्नुहोस् ।',
      introduction:
        'सीमा सुरक्षा र अध्यागमन ऐनको कडाइलाई मानव अधिकार र गैर–फिर्ती (Non-Refoulement) का अन्तर्राष्ट्रिय मूल्यसँग सन्तुलन गर्नुपर्दछ ।',
      sections: [
        [
          '१. बायोमेट्रिक जाँच, कूटनीतिक प्रमाणीकरण र पारदर्शी जरिवाना',
          'इन्टर्पोल/बायोमेट्रिक प्रणालीबाट पहिचान जाँच गर्ने, तजबिजी छुटबिनै ई–रसिदबाट ओभरस्टे शुल्क असुल गर्ने र परराष्ट्र मन्त्रालयमार्फत सम्बन्धित राजदूतावासबाट राष्ट्रियता पुष्टि तथा ट्राभल डकुमेन्ट मगाउने ।',
        ],
        [
          '२. मानवीय हिरासत र UNHCR/गैर–फिर्ती सुरक्षा मापदण्ड',
          'अध्यागमन हिरासतलाई फौजदारी कैदीबाट अलग, महिला–मैत्री र स्वच्छ राखी कानुनी/कन्सुलर पहुँच दिने; ज्यान खतरा वा उत्पीडनको विश्वसनीय दाबी आएमा देशनिकालाअघि **UNHCR** सँग समन्वय गरी **गैर–फिर्ती** सिद्धान्त पालना गर्ने ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक जाँच, दूतावास समन्वय र मानवीय शरणार्थी स्क्रिनिङले सीमा व्यवस्थापनलाई कानुनी र मर्यादित बनाउँछ ।',
    },
    rubric: [
      ['Combined biometric screening, automated overstay e-receipts, and consular travel-doc coordination.', 'बायोमेट्रिक जाँच, अनलाइन शुल्क र कन्सुलर समन्वय उल्लेख गरिएको ।'],
      ['Protected humane segregated detention and UNHCR non-refoulement assessment before deportation.', 'अलग मानवीय थुना र गैर–फिर्ती/UNHCR समन्वय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4187',
    subject: 'High-Altitude Medical Logistics',
    marks: 5,
    sourceTitle: 'National Health Policy & Disaster Medical Logistics SOP',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Managing Emergency Blood/Medical Cold-Chain Flight & Mule-Track Transport Dispatch in Mountain Districts',
      question:
        'Vaccines, snakebite/anti-rabies serums, and emergency blood units routinely spoil during multi-day weather cancellations or uninsulated mule/jeep climbs in Karnali and Himalayan districts. Detail a resilient last-mile cold-chain SOP.',
      introduction:
        'A single cold-chain temperature excursion silently destroys vaccine potency—wasting public funds while leaving remote communities defenseless.',
      sections: [
        [
          '1. Solar Direct-Drive Hubs, Phase-Change Carriers & Logger Telemetry',
          'Equip remote PHCs with grid-independent **Solar Direct-Drive (SDD) refrigerators**, dispatch supplies inside **WHO-PQS phase-change freeze-free carriers** equipped with continuous **USB/BLE temperature data loggers** audited upon arrival before signing store receipts.',
        ],
        [
          '2. Multi-Modal Dispatch & Buffer Stock Pre-Positioning Before Monsoon/Snow',
          'Pre-position 60-day critical buffer stocks at high-altitude hubs ahead of *Ashad* monsoon and *Poush* snowfall; coordinate priority cargo slots on regional STOL flights and certified porters/mule operators using insulated GPS-tagged boxes with clear blood/serum emergency waivers.',
        ],
      ],
      conclusion:
        'Solar refrigeration, logged phase-change carriers, and pre-monsoon buffer stocking keep mountain medical cold chains unbroken.',
    },
    ne: {
      title: 'हिमाली र कर्णाली जिल्लामा रगत, खोप र औषधिको कोल्ड–चेन हवाई तथा खच्चड ढुवानी व्यवस्थापन कार्यविधि',
      question:
        'मौसम खराबीले उडान रद्द हुँदा वा कच्ची बाटोमा खच्चड/जीपबाट ढुवानी गर्दा जीवनरक्षक रगत, खोप र एन्टी–रेबिज सिराम बिग्रने समस्या छ । दुर्गम कोल्ड–चेन सुरक्षा कार्यविधि लेख्नुहोस् ।',
      introduction:
        'तापक्रम सन्तुलन टुट्नासाथ खोप र रगतको प्रभावकारिता शून्य हुन्छ; त्यसैले दुर्गम आपूर्तिमा प्रविधि र पूर्व–भण्डारण अनिवार्य छ ।',
      sections: [
        [
          '१. सोलार फ्रिज, फेज–चेन्ज बक्स र तापक्रम डाटा लगर',
          'विद्युत् नपुगेका स्वास्थ्य केन्द्रमा **सोलार डाइरेक्ट–ड्राइभ फ्रिज** राख्ने तथा ढुवानीमा जम्न नदिने **WHO-PQS फेज–चेन्ज क्यारियर** र निरन्तर **तापक्रम डाटा लगर (Data Logger)** हेरेर मात्र स्टोर दाखिला गर्ने ।',
        ],
        [
          '२. मनसुन/हिउँदअघिको बफर स्टक र बहु–माध्यम प्राथमिकता ढुवानी',
          'असार र पुस लाग्नुअगावै ६० दिनको अत्यावश्यक औषधि बफर स्टक माथिल्लो केन्द्रमा पुर्‍याउने; साथै क्षेत्रीय उडान र प्रशिक्षित खच्चड/भरियामार्फत प्राथमिकतायुक्त इन्सुलेटेड ढुवानी समन्वय गर्ने ।',
        ],
      ],
      conclusion:
        'सोलार फ्रिज, डाटा लगर र मौसमअघिको बफर भण्डारणले हिमाली स्वास्थ्य कोल्ड–चेनलाई अटुट राख्दछ ।',
    },
    rubric: [
      ['Used Solar Direct-Drive fridges, PQS carriers, and mandatory temperature-logger intake audits.', 'सोलार फ्रिज, इन्सुलेटेड बक्स र डाटा लगर जाँच समेटिएको ।'],
      ['Planned 60-day pre-monsoon/winter buffer pre-positioning and priority air/mule coordination.', 'मनसुनअघिको बफर स्टक र प्राथमिकता ढुवानी समन्वय लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4188',
    subject: 'Public Works Quality Assurance',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 & DoR Technical Specifications',
    sourcePath: PF_PDF,
    en: {
      title: 'Verifying Contractor Geotechnical/Structural Quality Assurance Plans (QAPs) Before Bridge Foundation Concreting',
      question:
        'Several newly built bridges across Nepal’s rivers have collapsed or tilted during their very first monsoon due to unverified riverbed scour depths, weak M30/M35 concrete batches, and unchecked pile foundations. Detail the non-negotiable pre-concreting Quality Assurance verification SOP.',
      introduction:
        'Once bridge piers and pile foundations sit underwater beneath concrete, defects cannot be repaired—making pre-pour Quality Assurance the decisive safeguard of public engineering.',
      sections: [
        [
          '1. Independent Borehole Geotechnical Re-Verification Before Mobilization',
          'Reject copy-pasted consultant soil logs; verify contractor **Confirmatory Boreholes at every pier/abutment axis**, ensuring founding strata, Standard Penetration Test (SPT) N-values, and **100-year flood Scour Depth** margins match actual river geology before driving piles or open caissons.',
        ],
        [
          '2. Approved Mix Design, Cube Testing & Third-Party Material Certification',
          'Mandate site-specific **Concrete Mix Design (M30/M35+)** from accredited central labs using the actual quarry aggregate and batching plant; verify **Mill Test Certificates** for Fe-500D rebar tensile strength and cement fineness, rejecting hand-mixed concrete for structural bridge members.',
        ],
        [
          '3. "Hold-Point" Sign-Offs, Tremie Controls & Non-Destructive Pile Integrity Testing',
          'Enforce rigid **"Hold Points"**: no contractor may pour concrete until the Project Engineer personally signs off bar-bending schedules, cover blocks, and slump tests on site. For bored piles, enforce continuous **tremie-pipe concreting** without air gaps followed by **100% Low-Strain Pile Integrity Testing (PIT)** plus Ultrasonic Pulse Velocity tests.',
        ],
        [
          '4. Digital Concrete Pour Registers & Criminal Negligence Liability',
          'Maintain real-time **Daily Pour Logs** with geo-stamped photos and 7/28-day crushed cube strengths tied automatically to IPC billing—enforcing strict blacklisting and structural defect prosecution if falsified.',
        ],
      ],
      conclusion:
        'Confirmatory boreholes, rigid Hold-Point inspections, and mandatory PIT pile tests prevent monsoon bridge collapses before a drop of concrete is poured.',
    },
    ne: {
      title: 'पुलको जग ढलान (Concreting) अघि ठेकेदारको भू–गर्भीय तथा संरचनात्मक गुणस्तर योजना (QAP) प्रमाणीकरण',
      question:
        'नेपालका कैयौँ पुलहरू पहिलो बर्खामै भासिने वा बग्ने मुख्य कारण जगको गहिराइ, माटो परीक्षण र कङ्क्रिट गुणस्तरमा हेलचेक्र्याइँ हुनु हो । जग ढलानअघिको अनिवार्य गुणस्तर प्रमाणीकरण कार्यविधि लेख्नुहोस् ।',
      introduction:
        'नदीभित्रको पाइल वा जग ढलान भइसकेपछि त्रुटि सच्याउन असम्भवप्रायः हुने हुँदा ढलानअघिको कडा प्राविधिक जाँच नै पुल सुरक्षाको मेरुदण्ड हो ।',
      sections: [
        [
          '१. हरेक पिलर विन्दुमा स्वतन्त्र भू–गर्भीय (Borehole/SPT) पुनःसत्यापन',
          'पुरानो कपी–पेस्ट माटो प्रतिवेदन अस्वीकार गरी प्रत्येक पिलर स्थानमा पुनः **बोरहोल/SPT जाँच** गराई कडा चट्टान/स्तर र १०० वर्षे बाढी **Scour Depth** मिलेको सुनिश्चित गर्ने ।',
        ],
        [
          '२. प्रयोगशाला मिक्स डिजाइन र निर्माण सामग्री प्रमाणपत्र',
          'प्रयोग हुने वास्तविक गिट्टी–बालुवा र ब्याचिङ प्लान्टको आधारमा **M30/M35 मिक्स डिजाइन** स्वीकृत गर्ने तथा Fe-500D छड र सिमेन्टको ल्याब परीक्षण प्रमाणपत्र (Mill Test) जाँची हातले मुछेको ढलान पूर्ण निषेध गर्ने ।',
        ],
        [
          '३. कडा "होल्ड पोइन्ट" (Hold Point) र पाइल इन्टेग्रिटी टेस्ट (PIT)',
          'साइट इन्जिनियरले डन्डी जडान, कभर ब्लक र स्लम्प जाँच गरी **लिखित होल्ड पोइन्ट स्वीकृति** नदिई ढलान गर्न नपाउने नियम लगाउने; बोर पाइलमा निरन्तर ट्रिमि ढलानपछि शतप्रतिशत **Pile Integrity Test (PIT)** गराउने ।',
        ],
        [
          '४. बिलिङमा ७/२८ दिने क्युब रिपोर्ट आबद्धता र कडा कारबाही',
          'ढलान रजिस्टर र २८ दिने क्युब स्ट्रेन्थ पास नभई रनिङ बिल (IPC) भुक्तानी रोक्ने तथा नक्कली रिपोर्ट बनाएमा कालोसूची र फौजदारी कारबाही गर्ने ।',
        ],
      ],
      conclusion:
        'प्रत्येक पिलरको भू–गर्भीय जाँच, होल्ड पोइन्ट र अनिवार्य PIT परीक्षणले बर्खामै पुल भत्किने त्रासदी अन्त्य गर्दछ ।',
    },
    rubric: [
      ['Mandated confirmatory pier boreholes, scour-depth checks, and accredited M30/M35 mix design.', 'प्रत्येक पिलरको बोरहोल जाँच, Scour Depth र मिक्स डिजाइन अनिवार्य गरिएको ।'],
      ['Enforced Engineer Hold-Points, tremie pour supervision, and 100% PIT pile integrity tests.', 'होल्ड पोइन्ट स्वीकृति, ट्रिमि ढलान र शतप्रतिशत PIT जाँच समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4189',
    subject: 'Institutional Building & Office Leadership',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Federal Restructuring Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Leading Newly Formed Provincial Ministries & Municipal Sections: Building Manuals, SOPs & Esprit de Corps From Scratch',
      question:
        'As a newly posted Section Officer or Chief Administrative Officer arriving at a newly created provincial ministry or rural municipality lacking clear filing rooms, SOPs, or unified work culture across transferred/local staff, outline your 90-day institutional-building plan.',
      introduction:
        'Start-up public institutions succeed or stall in their first 90 days based on whether leadership installs clear manuals, records discipline, and mutual respect among mixed staff cadres.',
      sections: [
        [
          '1. Immediate Functional Manuals, Citizen Charter & File-Registry Blueprint',
          'Within 30 days, codify an accessible **Office Operation & Delegation Manual (*Karya Sanchalan Pustika*)**, standardize **GIOMS / paper subject-wise file indexes (*Darta-Chalani* + archive shelf codes)**, display a realistic Citizen Charter, and verify every financial bank signatory and *PAMS* asset handover.',
        ],
        [
          '2. Bridging Cadre Silos & Mentoring *Esprit de Corps*',
          'Heal friction between federal *Samayojan* staff, locally recruited technical officers, and elected representatives through transparent **weekly cross-unit task huddles**, standardized job descriptions (*Karya Vivaran*), shared onboarding ethics, and fair recognition of frontline clerks.',
        ],
      ],
      conclusion:
        'Clear operating manuals, clean file architectures, and inclusive team mentoring turn fragile start-up offices into high-performing public institutions.',
    },
    ne: {
      title: 'नवगठित प्रादेशिक मन्त्रालय वा पालिका शाखाको नेतृत्व: शून्यबाट कार्यविधि, फाइलिङ र टोली भावना निर्माण',
      question:
        'व्यवस्थित फाइलिङ, कार्यविधि वा साझा कार्यसंस्कृति नभएको नवस्थापित प्रादेशिक मन्त्रालय वा गाउँपालिकामा खटिएको अधिकृत/प्रमुख प्रशासकीय अधिकृतले ९० दिनभित्र संस्थागत जग कसरी बसाल्नुपर्दछ ?',
      introduction:
        'नयाँ सरकारी संरचनाको दीर्घकालीन कार्यक्षमता सुरुवाती दिनमा स्थापित गरिने कार्यपद्धति, अभिलेख प्रणाली र कर्मचारी समन्वयमा निर्भर हुन्छ ।',
      sections: [
        [
          '१. ३० दिनभित्र कार्यसञ्चालन निर्देशिका, फाइलिङ कोड र सम्पत्ति अभिलेख',
          'स्पष्ट **कार्यालय कार्यसञ्चालन तथा कार्यविवरण पुस्तिका**, विषयगत **दर्ता–चलानी तथा फाइल इन्डेक्स प्रणाली (GIOMS समेत)**, यथार्थपरक नागरिक बडापत्र र बैङ्क/जिन्सी (PAMS) बरबुझारथ व्यवस्थित गर्ने ।',
        ],
        [
          '२. विभिन्न सेवा समूहबीचको दूरी मेटाउँदै टोली भावना (Esprit de Corps) निर्माण',
          'समायोजित कर्मचारी, स्थानीय सेवा र प्राविधिक कर्मचारीबीचको गुटबन्दी अन्त्य गर्न साप्ताहिक **संयुक्त कार्य–समीक्षा बैठक**, स्पष्ट जिम्मेवारी बाँडफाँट, जनप्रतिनिधिसँग कानुनी मर्यादित संवाद र उत्कृष्ट सहयोगी कर्मचारीको कदर गर्ने ।',
        ],
      ],
      conclusion:
        'स्पष्ट कार्यनिर्देशिका, व्यवस्थित फाइलिङ र समावेशी नेतृत्वले नयाँ कार्यालयलाई गतिशील र जनविश्वासिलो संस्थामा रूपान्तरण गर्दछ ।',
    },
    rubric: [
      ['Built a 30-day Office Operation Manual, file-indexing system, and PAMS asset baseline.', 'कार्यसञ्चालन निर्देशिका, फाइलिङ कोड र सम्पत्ति अभिलेख समेटिएको ।'],
      ['Addressed federal/local staff integration through joint huddles, JDs, and team recognition.', 'विभिन्न समूहका कर्मचारीबीच एकता र स्पष्ट कार्यविवरण सुझाइएको ।'],
    ],
  }),
];
