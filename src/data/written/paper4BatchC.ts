import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const RTI_PDF = '/materials/right-to-information-act-2064.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';

export const PAPER_4_BATCH_C_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4055',
    subject: 'Administrative Law & Interpretation',
    marks: 5,
    sourceTitle: 'Interpretation of Statutes Act 2010 & Constitutional Jurisprudence',
    sourcePath: CONST_PDF,
    en: {
      title: 'Statutory Interpretation in Administrative Decision-Making: Literal, Golden, Mischief & Purposive Rules',
      question:
        'Administrators apply Acts and Rules daily without waiting for courtroom lawsuits. Explain how the Literal, Golden, Mischief, and Purposive rules of statutory interpretation guide lawful administrative discretion under the Interpretation of Statutes Act 2010.',
      introduction:
        'Misreading a single word like "may" versus "shall" or reading one clause outside statutory intent invites writ annulment by the Supreme Court.',
      sections: [
        [
          '1. Four Classical Interpretation Canons',
          'The Literal Rule applies plain grammatical meaning where text is unambiguous; the Golden Rule modifies literal phrasing solely to avoid manifest absurdity; the Mischief Rule (Heydon’s Rule) asks what pre-existing legal defect the legislature cured; and the Purposive Rule construes administrative powers to advance constitutional values and legislative objectives.',
        ],
        [
          '2. Daily Desk Discipline for Civil Servants',
          'Read statutory definitions (*Paribhasha* Sec. 2) and Interpretation of Statutes Act 2010 presumptions first, interpret tax/penal clauses strictly in favor of due process without inventing hidden penalties, and seek formal Ministry of Law or Government Attorney opinion whenever provisions genuinely conflict.',
        ],
      ],
      conclusion:
        'Grounding administrative interpretation in plain statutory text plus legislative purpose keeps decisions both citizen-friendly and writ-proof.',
    },
    ne: {
      title: 'प्रशासनिक निर्णयमा कानुन व्याख्याका नियम: शाब्दिक, स्वर्णिम, त्रुटि–निवारण र उद्देश्यमूलक व्याख्या',
      question:
        'प्रशासकहरूले दैनिक कार्यसम्पादनमा ऐन–नियमको प्रयोग गर्दा कानुन व्याख्याको शाब्दिक, स्वर्णिम (Golden), त्रुटि–निवारण (Mischief) र उद्देश्यमूलक सिद्धान्तले कसरी मार्गनिर्देशन गर्दछन् लेख्नुहोस् ।',
      introduction:
        'कानुनको ‘सक्नेछ’ र ‘पर्नेछ’ जस्ता शब्द वा दफाको गलत व्याख्याले प्रशासनिक निर्णय अदालतबाट बदर हुने जोखिम बढाउँछ ।',
      sections: [
        [
          '१. कानुन व्याख्याका चार प्रमुख सिद्धान्त',
          'शाब्दिक नियमले स्पष्ट भाषाको प्रत्यक्ष अर्थ लिन्छ; स्वर्णिम नियमले शाब्दिक अर्थबाट हास्यास्पद वा अन्यायपूर्ण नतिजा आउने भए मात्र सीमित सुधार गर्दछ; त्रुटि–निवारण (Mischief) नियमले पुरानो कानुनी कमजोरी सुधार्न ऐन बनेको पृष्ठभूमि हेर्दछ; र उद्देश्यमूलक नियमले संविधान र विधायिकी लक्ष्यअनुसार अर्थ लगाउँछ ।',
        ],
        [
          '२. प्रशासकीय अभ्यासमा ध्यान दिनुपर्ने पक्ष',
          'कानुन व्याख्या ऐन २०१० र ऐनको परिभाषा खण्ड पहिले पढ्ने, दण्ड वा कर लगाउने व्यवस्थाको विस्तारित व्याख्या नगर्ने र अस्पष्टतामा कानुन मन्त्रालय वा सरकारी वकिलको औपचारिक राय लिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट कानुनी पाठ र विधायिकी उद्देश्यको सन्तुलित व्याख्याले प्रशासनिक निर्णयलाई न्यायिक परीक्षणमा बलियो बनाउँछ ।',
    },
    rubric: [
      ['Defined Literal, Golden, Mischief, and Purposive rules accurately.', 'शाब्दिक, स्वर्णिम, त्रुटि–निवारण र उद्देश्यमूलक चारै सिद्धान्त सही परिभाषित गरिएको ।'],
      ['Applied rules to civil-service discretion, Interpretation Act 2010, and legal vetting.', 'दैनिक निर्णय, कानुन व्याख्या ऐन २०१० र कानुनी राय अभ्याससँग जोडिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4056',
    subject: 'Subordinate Legislation Drafting',
    marks: 10,
    sourceTitle: 'Good Governance Act 2064 & Nepal Law Drafting Manual',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting *Niyamawali* vs *Nirdeshika*: Guarding Against Substantive & Procedural *Ultra Vires*',
      question:
        'Ministries frequently issue Directives (*Nirdeshika*) and Working Procedures (*Karyabidhi*) that create new taxes, penalties, or restrictions missing in the parent Act. Distinguish Rules (*Niyamawali*) from Directives and explain how to prevent *Ultra Vires* delegated legislation.',
      introduction:
        'Delegated legislation accelerates technical governance, yet unchecked bureaucratic rule-making threatens parliamentary supremacy and fundamental rights.',
      sections: [
        [
          '1. Legal Hierarchy: *Ain* vs *Niyamawali* vs *Karyabidhi/Nirdeshika*',
          'Parent Acts (*Ain*) enacted by Parliament establish primary rights, duties, taxes, and offenses; Cabinet-approved Rules (*Niyamawali*) flesh out statutory mechanics within explicit rule-making clauses; Departmental Directives (*Nirdeshika*) and *Karyabidhi* organize internal workflows and operational checklists—never overriding Acts or imposing unlegislated obligations.',
        ],
        [
          '2. Preventing Substantive & Procedural *Ultra Vires*',
          'Cite the exact parent-Act section authorizing every Rule; prohibit creating new fees/fines, retrospective criminal liability, or ouster of court jurisdiction via *Nirdeshika*; mandate mandatory Ministry of Law, Justice & Parliamentary Affairs (MoLJPA) vetting and Nepal Gazette publication where required; and submit delegated rules to Parliament’s Delegated Legislation Committee.',
        ],
      ],
      conclusion:
        'Strict adherence to parent-Act scope, MoLJPA legal vetting, and parliamentary committee oversight keeps delegated legislation lawful.',
    },
    ne: {
      title: 'प्रत्यायोजित विधायन मस्यौदा: नियमावली र निर्देशिका/कार्यविधिबीचको भिन्नता र ‘अधिकारबाहिर’ (Ultra Vires) नियन्त्रण',
      question:
        'मन्त्रालयहरूले निर्देशिका वा कार्यविधिमार्फत मूल ऐनमा नभएका शुल्क, दण्ड वा प्रतिबन्ध तोक्ने प्रवृत्ति बढेको छ । नियमावली र निर्देशिकाबीच फरक छुट्याउँदै अधिकारबाहिर (Ultra Vires) का प्रत्यायोजित कानुन रोक्ने उपाय लेख्नुहोस् ।',
      introduction:
        'विधेयक र नियमको बोझ हल्का पार्न प्रत्यायोजित विधायन आवश्यक भए पनि कार्यपालिकाले विधायिकी सीमा नाघ्दा नागरिक अधिकार कुण्ठित हुन्छ ।',
      sections: [
        [
          '१. ऐन, नियमावली र निर्देशिका/कार्यविधिबीचको पदसोपान',
          'संसद्बाट पारित मूल ऐनले कर, दण्ड र सारभूत अधिकार तोक्दछ; ऐनले दिएको अधिकारभित्र मन्त्रिपरिषद्ले नियमावली बनाई प्रक्रिया खुलाउँछ; र निर्देशिका/कार्यविधि आन्तरिक कार्यसञ्चालन मार्गदर्शन मात्र हुन्—जसले ऐनविपरीत नयाँ दायित्व थप्न मिल्दैन ।',
        ],
        [
          '२. सारभूत र कार्यविधिगत Ultra Vires रोक्ने उपाय',
          'प्रत्येक नियमावलीमा मूल ऐनको अधिकार–दफा स्पष्ट उद्धृत गर्ने, निर्देशिकाबाट शुल्क–जरिवाना वा भूतप्रभावी दायित्व सिर्जना निषेध गर्ने, कानुन मन्त्रालयको अनिवार्य सहमति र राजपत्र प्रकाशन गर्ने तथा संसदीय प्रत्यायोजित व्यवस्थापन समितिमा समीक्षा सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मूल ऐनको परिधि, कानुन मन्त्रालयको परीक्षण र संसदीय निगरानीले प्रत्यायोजित विधायनलाई संविधानसम्मत राख्दछ ।',
    },
    rubric: [
      ['Distinguished Act, Cabinet Niyamawali, and operational Nirdeshika/Karyabidhi clearly.', 'ऐन, नियमावली र निर्देशिका/कार्यविधिको कानुनी हैसियत स्पष्ट छुट्याइएको ।'],
      ['Covered Ultra Vires prohibitions (new taxes/fines), MoLJPA vetting, and Parliamentary committee.', 'नयाँ कर–दण्ड निषेध, कानुन मन्त्रालय सहमति र संसदीय समिति परीक्षण समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4057',
    subject: 'Official Correspondence Drafting',
    marks: 5,
    sourceTitle: 'Government Correspondence & Office Procedure Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Precision Official *Patrachar*: Choosing *Paripatra*, *Ardha-Sarkari (D.O.)*, *Gopya* & Cabinet *Prastav*',
      question:
        'Differentiate the format, authority, and appropriate administrative context of a Circular (*Paripatra*), Demi-Official Letter (*Ardha-Sarkari / D.O.*), Confidential (*Gopya*), Urgent (*Turantha*), and Ministerial Proposal (*Mantriparishad Prastav*).',
      introduction:
        'Official correspondence shapes institutional coordination speed, hierarchical courtesy, and evidentiary auditability across ministries.',
      sections: [
        [
          '1. Choosing the Correct Administrative Instrument',
          'A Circular (*Paripatra*) transmits binding uniform policy instructions simultaneously to subordinate agencies; a Demi-Official (*Ardha-Sarkari / D.O.*) is signed personally by a senior officer to a named peer to expedite sensitive inter-agency bottlenecks; *Gopya/Ati-Gopya* protects classified security/personnel integrity via double-sealed custody; *Turantha/Ati-Turantha* flags disaster or writ deadlines; and a Cabinet *Prastav* packages inter-ministerial consents (*MoF/MoLJPA Rayaparamasha*) for Council of Ministers resolution.',
        ],
        [
          '2. Mandatory Formal Elements',
          'Every correspondence must carry *Patra Sankhya*, *Chalani No.*, explicit Subject, legal authority citation, clear actionable timelines, and authentic digital/wet signature designation.',
        ],
      ],
      conclusion:
        'Selecting the right letter instrument with crisp legal citations eliminates inter-ministerial ambiguity and delays.',
    },
    ne: {
      title: 'सरकारी पत्राचारका स्वरूप: परिपत्र, अर्ध–सरकारी (D.O.), गोप्य, तुरुन्त र मन्त्रिपरिषद् प्रस्ताव',
      question:
        'सरकारी कार्यालयमा प्रयोग हुने परिपत्र, अर्ध–सरकारी पत्र (D.O.), गोप्य पत्र, तुरुन्त पत्र र मन्त्रिपरिषद् प्रस्तावको ढाँचा, प्रयोजन र प्रयोग हुने अवस्था स्पष्ट पार्नुहोस् ।',
      introduction:
        'प्रशासनिक पत्राचारमा सही माध्यम र भाषा चयन नगर्दा नीतिगत अस्पष्टता, समन्वय अभाव र गोपनीयता भङ्ग हुने खतरा रहन्छ ।',
      sections: [
        [
          '१. पत्राचारका विभिन्न प्रकार र प्रयोग क्षेत्र',
          'परिपत्र एकैपटक मातहत निकायमा एकरूप निर्देशन पठाउन; अर्ध–सरकारी पत्र (D.O.) उच्च अधिकृतले व्यक्तिगत नाममा लेखी जटिल अन्तर–निकाय अवरोध छिटो फुकाउन; गोप्य/अतिगोप्य पत्र संवेदनशील सुरक्षा वा कर्मचारी कारबाही सुरक्षित राख्न; तुरुन्त पत्र अदालत वा विपद्को समयसीमा जोगाउन; र मन्त्रिपरिषद् प्रस्ताव अर्थ–कानुनको रायसहित नीति निर्णय लिन प्रयोग गरिन्छ ।',
        ],
        [
          '२. पत्राचारका अनिवार्य अङ्ग र अनुशासन',
          'प्रत्येक पत्रमा प.सं., च.नं., स्पष्ट विषय, आधार कानुन/निर्णयको हवाला, स्पष्ट कार्यजिम्मेवारी र समयसीमा तथा अधिकृतको नाम–पदसहितको हस्ताक्षर अनिवार्य हुनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रयोजनअनुसारको आधिकारिक पत्र–ढाँचा र कानुनी उद्धरणले सरकारी कामकाजमा स्पष्टता र जवाफदेहिता ल्याउँछ ।',
    },
    rubric: [
      ['Correctly differentiated Paripatra, D.O., Gopya, Turantha, and Cabinet Prastav uses.', 'परिपत्र, अर्ध–सरकारी, गोप्य, तुरुन्त र प्रस्तावको प्रयोजन सही छुट्याइएको ।'],
      ['Included mandatory metadata (Patra/Chalani, legal basis, deadlines, signature).', 'प.सं., च.नं., कानुनी आधार, म्याद र हस्ताक्षरजस्ता अङ्ग समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4058',
    subject: 'Decision Memo Accountability',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 14–18) & Civil Service Conduct Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Lawful *Tippani* vs Oral / Marginal *Tok Aadesh*: Recording Dissent & Protecting Integrity',
      question:
        'In Nepalese offices, superiors sometimes write terse marginal orders (*Tok Aadesh*) or give oral directions overriding statutory limits. Explain the proper relationship between *Tippani*, *Tok Aadesh*, and a subordinate’s legal duty under Good Governance Act 2064.',
      introduction:
        'Silent verbal compliance exposes civil servants to personal prosecution years later when audit teams inspect the file.',
      sections: [
        [
          '1. Role of *Tippani* vs *Tok Aadesh*',
          'A *Tippani* is the structured analytical brief citing verified facts, financial balance, precedent, and exact statutory clause leading to a recommended decision; a *Tok Aadesh* is merely an administrative routing note ("inspect and submit," "take lawful action")—never a valid substitute for formal *Tippani* decisions on funds, posts, or rights.',
        ],
        [
          '2. Handling Unlawful Oral or Marginal Directives',
          'Under Good Governance Act Sec. 16–18 and Civil Service discipline norms, an officer must respectfully note statutory contradictions in writing inside the *Tippani* (*Raya*); if a competent authority still insists in writing within lawful ambiguity, record written compliance instructions before execution—never executing patently illegal orders solely on oral instructions.',
        ],
      ],
      conclusion:
        'Transparent written *Tippani* reasoning and courageous statutory *Raya* protect both public funds and honest administrators.',
    },
    ne: {
      title: 'टिप्पणी र तोक आदेशको मर्यादा: मौखिक/अवैधानिक आदेशमा प्रशासकको कानुनी दायित्व',
      question:
        'सरकारी कार्यालयमा टिप्पणी उठाउनुको सट्टा संक्षिप्त ‘तोक आदेश’ वा मौखिक निर्देशनबाट काम गर्ने दबाब आउने गर्दछ । टिप्पणी र तोक आदेशको कानुनी हैसियत र कानुनविपरीतको आदेशमा कर्मचारीको कर्तव्य लेख्नुहोस् ।',
      introduction:
        'मौखिक वा अस्पष्ट तोक आदेशका भरमा कानुन मिचेर निर्णय गर्दा पछि अख्तियार र महालेखा परीक्षणमा टिप्पणी उठाउने तथा भुक्तानी गर्ने कर्मचारी नै फस्दछन् ।',
      sections: [
        [
          '१. टिप्पणी र तोक आदेशबीचको कानुनी भिन्नता',
          'टिप्पणी तथ्य, प्रमाण, बजेट मौज्दात र ठोस कानुनी दफा विश्लेषण गरी अधिकारप्राप्त अधिकारीबाट अन्तिम निर्णय लिने औपचारिक अभिलेख हो; तोक आदेश (‘नियमानुसार गर्नू’, ‘जाँचबुझ गरी पेस गर्नू’) केवल फाइल प्रक्रिया अगाडि बढाउने टिप्पणीमात्र हो—आर्थिक वा कानुनी निर्णयको विकल्प होइन ।',
        ],
        [
          '२. अवैधानिक आदेशमा कर्मचारीको कानुनी कर्तव्य',
          'सुशासन ऐन दफा १६–१८ अनुसार मातहत कर्मचारीले प्रचलित कानुन बाझिएको विषय टिप्पणीमै स्पष्ट राय (Dissent/Legal Note) लेखेर माथि पेस गर्नुपर्दछ; लिखित निर्देशनविना मौखिक आदेशको भरमा गैरकानुनी काम गर्नु हुँदैन ।',
        ],
      ],
      conclusion:
        'तथ्यपूर्ण लिखित टिप्पणी र निर्भीक कानुनी रायले प्रशासनिक निर्णयलाई पारदर्शी र कर्मचारीलाई सुरक्षित राख्दछ ।',
    },
    rubric: [
      ['Distinguished structured statutory Tippani from procedural routing Tok Aadesh.', 'टिप्पणी र तोक आदेशको कानुनी हैसियत सही छुट्याइएको ।'],
      ['Explained written legal dissent/Raya and refusal of patently illegal oral orders.', 'लिखित राय राख्ने र मौखिक गैरकानुनी आदेश नमान्ने कर्तव्य स्पष्ट गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4059',
    subject: 'Publication & Legal Validity',
    marks: 5,
    sourceTitle: 'Interpretation of Statutes Act 2010 & Nepal Gazette Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Nepal Gazette (*Rajapatra*) Publication, Authentication & Effective-Date Compliance',
      question:
        'Why can a signed Cabinet Rule or municipal tax bylaw fail judicial scrutiny if never properly published in the Gazette (*Rajapatra*)? Explain authentication rules, Part I–V *Rajapatra* classifications, and commencement-date precision.',
      introduction:
        'Ignorance of law is no excuse only because citizens enjoy public, verifiable notice of binding laws through the official Gazette.',
      sections: [
        [
          '1. Gazette Architecture & Legal Effect',
          'Nepal’s *Rajapatra* (Department of Printing) publishes authenticated legal instruments across structured parts—Constitution/Acts, Rules/Orders, Appointments/Transfers, Treaties, and Municipal *Sthaniya Rajapatra*—marking official public promulgation without which penal or fiscal rules lack binding enforceability against citizens.',
        ],
        [
          '2. Authentication & Commencement-Date Traps',
          'Always distinguish "date of Cabinet/Assembly approval" from "date of Gazette publication" or specified future commencement dates (*Prarambha Miti*); prevent backdated Gazette uploads; and synchronize digital PDF archiving on MoLJPA’s Law Commission portal instantaneously.',
        ],
      ],
      conclusion:
        'Verified *Rajapatra* promulgation and exact effective-date drafting uphold the Rule of Law and legal certainty.',
    },
    ne: {
      title: 'नेपाल राजपत्र (Rajapatra) प्रकाशन, प्रमाणीकरण र कानुन लागु हुने मितिको वैधानिकता',
      question:
        'मन्त्रिपरिषद् वा स्थानीय सभाले निर्णय गरिसके पनि राजपत्रमा प्रकाशित नभए कानुनी मान्यता किन पाउँदैन? नेपाल राजपत्रको संरचना, प्रमाणीकरण र प्रारम्भ मिति (Effective Date) को महत्त्व लेख्नुहोस् ।',
      introduction:
        '‘कानुनको अनभिज्ञता क्षम्य हुँदैन’ भन्ने सिद्धान्त नागरिकले राजपत्रमार्फत सार्वजनिक रूपमा कानुन हेर्न पाउने अधिकारमाथि आधारित हुन्छ ।',
      sections: [
        [
          '१. राजपत्र प्रकाशन र कानुनी बाध्यकारी शक्ति',
          'मुद्रण विभागबाट प्रकाशित नेपाल राजपत्र (भाग १–५ मा संविधान, ऐन, नियम, नियुक्ति र सन्धि) तथा स्थानीय राजपत्रमार्फत कानुन सार्वजनिक घोषणा गरिन्छ; राजपत्र प्रकाशनविना कर, दण्ड वा बाध्यकारी नियम नागरिकउपर लागु गर्न मिल्दैन ।',
        ],
        [
          '२. प्रमाणीकरण र प्रारम्भ मिति (Commencement) मा सावधानी',
          'निर्णय मिति र राजपत्र प्रकाशन मितिबीचको फरक स्पष्ट राख्नुपर्दछ; भूतप्रभावी (Backdated) राजपत्र प्रकाशन रोक्ने र प्रकाशनसँगै कानुन आयोगको डिजिटल पोर्टलमा अद्यावधिक अभिलेख राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयमै र प्रामाणिक राजपत्र प्रकाशनले विधिको शासन र नागरिकको पूर्वानुमानयोग्य कानुनी सुरक्षा सुनिश्चित गर्दछ ।',
    },
    rubric: [
      ['Linked Gazette promulgation to enforceability and rule-of-law fair notice.', 'राजपत्र प्रकाशन र नागरिकउपर बाध्यकारी शक्तिबीचको सम्बन्ध स्पष्ट गरिएको ।'],
      ['Distinguished approval vs publication dates and noted local Rajapatra/archiving.', 'निर्णय मिति र प्रकाशन मितिको फरक तथा स्थानीय राजपत्र उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4060',
    subject: 'Right to Information Operations',
    marks: 10,
    sourceTitle: 'Right to Information Act 2064 (Sec. 3–10 & 27)',
    sourcePath: RTI_PDF,
    en: {
      title: 'Information Officer Desk SOP: Processing RTI Requests, Sec. 3(3) Exemptions & NIC Appeals',
      question:
        'Designated Information Officers (*Suchana Adhikari*) routinely reject citizen RTI petitions reflexively using vague "confidential" excuses—exposing themselves to fines from the National Information Commission (NIC). Detail the statutory processing SOP and lawful Sec. 3(3) balancing test.',
      introduction:
        'Secrecy is the exception, disclosure is the constitutional norm under Article 27 and the RTI Act 2064.',
      sections: [
        [
          '1. Statutory Desk Workflow & Strict Timelines',
          'Publish quarterly Proactive Disclosure (*Swatah Prakashan* Sec. 5(3)) covering 20+ mandatory categories; upon receiving an RTI request, issue immediate acknowledgment—furnishing available information immediately or within **15 days** (24 hours where life/personal liberty is at stake)—while charging only prescribed reproduction costs (zero fee if first 10 pages/discretionary waiver).',
        ],
        [
          '2. Applying Sec. 3(3) Exemptions Narrowly & Handling Appeals',
          'Information may be withheld ONLY under the 5 strict grounds in Sec. 3(3) (sovereignty/security, pending criminal investigation, economic/trade secrecy, social harmony, personal privacy)—AND always apply the **Severability & Public-Interest Override** (release redacted non-exempt parts and disclose if public interest outweighs harm). Record reasoned written refusal within 15 days notifying right to complain to the Office Chief (7-day review) and appeal to NIC (35 days), where unjustified withholding risks Rs 1,000–25,000 personal fines under Sec. 32.',
        ],
      ],
      conclusion:
        'Strong Sec. 5 proactive disclosures, 15-day tracking, and narrow redaction instead of blanket denials build fearless RTI compliance.',
    },
    ne: {
      title: 'सूचना अधिकारी कार्यविधि: सूचनाको हक (दफा ३(३) अपवाद), समयसीमा र राष्ट्रिय सूचना आयोग पुनरावेदन',
      question:
        'सूचना अधिकारीहरूले स्पष्ट कारणविना ‘गोप्य’ भनी सूचना दिन अस्वीकार गर्दा राष्ट्रिय सूचना आयोगबाट व्यक्तिगत जरिवानासमेत भोग्नुपरेको छ । सूचना माग व्यवस्थापनको कार्यविधि र दफा ३(३) को अपवाद परीक्षण लेख्नुहोस् ।',
      introduction:
        'संविधानको धारा २७ र सूचनाको हकसम्बन्धी ऐन २०६४ अनुसार ‘खुलापन नियम र गोपनीयता अपवाद’ हो ।',
      sections: [
        [
          '१. सूचना अधिकारीको अनिवार्य कार्यविधि र समयसीमा',
          'दफा ५(३) बमोजिम तीन–तीन महिनामा स्वतः प्रकाशन (Proactive Disclosure) सार्वजनिक गर्ने; निवेदन प्राप्त हुनासाथ तुरुन्त वा सामान्य अवस्थामा **१५ दिनभित्र** (जीउज्यानको सुरक्षासँग जोडिए २४ घण्टाभित्र) सूचना उपलब्ध गराउनुपर्दछ ।',
        ],
        [
          '२. दफा ३(३) को साँघुरो प्रयोग, पृथकीकरण र पुनरावेदन',
          'सार्वभौमसत्ता/सुरक्षा, अपराध अनुसन्धान, आर्थिक/व्यापारिक गोपनीयता, सामाजिक सद्भाव र व्यक्तिगत गोपनीयता गरी ५ आधारमा मात्र रोक्न सकिन्छ—त्यसमा पनि गोप्य अंश कालो मसीले छोपेर (Severability) बाँकी सूचना दिनुपर्दछ; सकारण अस्वीकार गर्दा कार्यालय प्रमुख (७ दिन) र राष्ट्रिय सूचना आयोग (३५ दिन) पुनरावेदनको बाटो खुलाउनुपर्दछ (अनधिकृत रोकेमा दफा ३२ अनुसार रु. २५ हजारसम्म जरिवाना लाग्दछ) ।',
        ],
      ],
      conclusion:
        'तीन–महिने स्वतः प्रकाशन र आंशिक गोपनीयता छोपेर सूचना दिने अभ्यासले प्रशासनिक पारदर्शिता र सूचना अधिकारीको सुरक्षा दुवै बढाउँछ ।',
    },
    rubric: [
      ['Stated 15-day / 24-hour deadlines, proactive disclosure, and 7/35-day appeals.', '१५ दिन/२४ घण्टा समयसीमा, स्वतः प्रकाशन र ७/३५ दिने पुनरावेदन सही लेखिएको ।'],
      ['Applied 5 Sec. 3(3) grounds plus severability, public interest test, and Sec. 32 penalty.', 'दफा ३(३) का ५ अपवाद, पृथकीकरण सिद्धान्त र दफा ३२ दण्ड समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4061',
    subject: 'Judicial Compliance & Contempt',
    marks: 5,
    sourceTitle: 'Constitution Art. 128 & Administration of Justice Act 2073',
    sourcePath: CONST_PDF,
    en: {
      title: 'Executing Supreme & High Court Writs Promptly Without Triggering Contempt (*Apamanana*)',
      question:
        'Ignoring or delaying court Mandamus orders exposes Secretaries, CDOs, and CAOs to Contempt of Court (*Adalatko Apamanana*) prosecution. Outline an office SOP for tracking, obeying, and reporting judicial orders accurately.',
      introduction:
        'Public agencies sometimes lose track of final court rulings amid staff transfers—turning administrative neglect into contempt convictions.',
      sections: [
        [
          '1. Zero-Delay Writ Compliance SOP',
          'Maintain a central Litigation & Writ Execution Register tracked by the Legal Unit; immediately upon receiving certified Supreme/High Court orders or Judgment Execution Directorate (*Faisala Karyanwayan Nirdeshanalaya*) notices, brief the Accounting Officer within 48 hours and initiate compliance steps (or formal legal Review/*Punarawalokan* within statutory days where legally warranted).',
        ],
        [
          '2. Filing Verified Compliance Reports (*Karyanwayan Pratibedan*)',
          'Never leave interim stays (*Antarim Aadesh*) ambiguous—halt contested tenders/transfers immediately, record objective steps in a formal *Tippani*, and submit written Compliance Reports with documentary receipts to the Court and Office of Attorney General promptly.',
        ],
      ],
      conclusion:
        'Digital litigation tracking and rapid 48-hour Accounting Officer escalation protect rule-of-law respect and shield officers from contempt.',
    },
    ne: {
      title: 'अदालती परमादेश र आदेशको शीघ्र कार्यान्वयन: अदालतको अवहेलनाबाट जोगिने कार्यविधि',
      question:
        'सर्वोच्च र उच्च अदालतका परमादेश वा अन्तरिम आदेश कार्यान्वयनमा ढिलाइ वा बेवास्ता गर्दा कर्मचारीउपर अदालतको अवहेलना मुद्दा लाग्ने गरेको छ । अदालती आदेश पालनाको कार्यालयगत कार्यविधि लेख्नुहोस् ।',
      introduction:
        'कर्मचारी सरुवा वा फाइल हराउने समस्याका कारण अदालतको फैसला समयमै कार्यान्वयन नहुँदा विधिको शासनमाथि प्रश्न उठ्दछ ।',
      sections: [
        [
          '१. अदालती आदेश दर्ता र ४८ घण्टे प्रक्रियागत कार्यविधि',
          'कार्यालयमा छुट्टै ‘मुद्दा तथा फैसला कार्यान्वयन लगत किताब’ खडा गरी कानुन शाखाबाट ट्र्याक गर्ने; अदालत वा फैसला कार्यान्वयन निर्देशनालयको पत्र आएको ४८ घण्टाभित्र कार्यालय प्रमुखसमक्ष पेस गरी कार्यान्वयन (वा कानुनी आधार भए म्यादभित्र पुनरावलोकन) प्रक्रिया थाल्नुपर्दछ ।',
        ],
        [
          '२. अन्तरिम आदेश पालना र कार्यान्वयन प्रतिवेदन दाखिला',
          'अन्तरिम आदेश आउनासाथ ठेक्का वा सरुवाजस्ता विवादित कार्य तत्काल स्थगन गरी लिखित टिप्पणीमा अभिलेख राख्ने तथा सम्पन्न कार्यको प्रमाणसहितको ‘कार्यान्वयन प्रतिवेदन’ समयमै अदालत र महान्यायाधिवक्ता कार्यालयमा पठाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'डिजिटल मुद्दा दर्ता लगत र समयबद्ध कार्यान्वयन प्रतिवेदनले न्यायिक मर्यादा र कर्मचारीको कानुनी सुरक्षा दुवै कायम गर्दछ ।',
    },
    rubric: [
      ['Outlined central writ register, 48-hour escalation, and immediate interim-stay freeze.', 'मुद्दा लगत किताब, ४८ घण्टे पेसी र अन्तरिम आदेश तत्काल पालना प्रक्रिया स्पष्ट गरिएको ।'],
      ['Included timely written Compliance Reports to courts and Attorney General.', 'अदालत र महान्यायाधिवक्ता कार्यालयमा प्रमाणसहित कार्यान्वयन प्रतिवेदन बुझाउने उपाय लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4062',
    subject: 'Government Litigation Defense',
    marks: 5,
    sourceTitle: 'Government Cases Act 2049 & National Civil Procedure Code 2074',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preparing Ironclad Written Statements (*Pratiuttar/Likhit Jawab*) With Government Attorneys',
      question:
        'The state frequently loses writ and civil suits not because laws were broken, but because ministries send late, incomplete, or copy-pasted facts to the Office of the Attorney General (OAG). How should an administrative officer prepare litigation briefs (*Likhit Jawab*)?',
      introduction:
        'Government Attorneys can only argue facts, dates, and statutory authority that the defendant ministry supplies accurately on time.',
      sections: [
        [
          '1. Synchronizing Before *Myad* (Deadline) Expiry',
          'Upon receiving a court notice, immediately calculate the exact statutory *Myad* (typically 15 days + travel extension); compile a chronological case timeline, certified copies of *Tippani*, Gazette notices, hearing minutes, and dispatch records; and coordinate with the designated Government Attorney at least 5 days before deadline.',
        ],
        [
          '2. Substantive Elements of a Strong Administrative Reply',
          'Address every paragraph of the petitioner’s claim point-by-point (avoiding blanket denials), demonstrate statutory jurisdiction (*Adhikar Chhetra*), show compliance with *Audi Alteram Partem* (hearing opportunity), attach supporting evidence indexes, and assert procedural defenses (alternate remedy, *Locus Standi*, time-bar *Hadmyad*) cleanly.',
        ],
      ],
      conclusion:
        'Chronological evidence packets and paragraph-by-paragraph statutory rebuttals transform weak defense files into winning state briefs.',
    },
    ne: {
      title: 'सरकारी मुद्दा प्रतिरक्षा र लिखित जवाफ/प्रतिउत्तर मस्यौदा: प्रमाण र म्याद व्यवस्थापन',
      question:
        'मन्त्रालय तथा कार्यालयहरूले सरकारी वकिल कार्यालयलाई समयमै पूर्ण प्रमाण र तथ्य नपठाउँदा राज्यले अदालतमा मुद्दा हार्ने गरेको छ । प्रभावकारी लिखित जवाफ (Likhit Jawab) तयार पार्ने तरिका लेख्नुहोस् ।',
      introduction:
        'सरकारी वकिलले कानुनी बहस गर्न प्रशासनिक निकायबाट घटनाको वास्तविक तथ्य, समयक्रम र प्रमाणित कागजात समयमै पाउनु अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. म्याद व्यवस्थापन र प्रमाणित अभिलेख संकलन',
          'अदालतको म्याद तामेल हुनासाथ हदम्याद गणना गरी घटनाको मितिगत समयरेखा (Chronology), प्रमाणित टिप्पणी, राजपत्र, सुनुवाइ माइन्युट र चलानी अभिलेख संकलन गरी म्याद सकिनु कम्तीमा ५ दिनअघि नै सरकारी वकिलसँग समन्वय गर्नुपर्दछ ।',
        ],
        [
          '२. लिखित जवाफका सारभूत बुँदा',
          'निवेदकको प्रत्येक जिकिरको बुँदागत खण्डन गर्ने, निर्णय गर्ने अधिकारीको कानुनी क्षेत्राधिकार (Jurisdiction) र प्राकृतिक न्यायको पालना पुष्टि गर्ने तथा हकदैया, हदम्याद र वैकल्पिक उपचारजस्ता प्रारम्भिक कानुनी प्रतिरक्षा स्पष्ट उल्लेख गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समयबद्ध प्रमाण संकलन र बुँदागत कानुनी खण्डनले सरकारी प्रतिरक्षालाई बलियो र विश्वसनीय बनाउँछ ।',
    },
    rubric: [
      ['Emphasized statutory Myad tracking, certified evidence chronology, and 5-day OAG coordination.', 'म्याद गणना, प्रमाणित अभिलेख समयरेखा र सरकारी वकिलसँग अग्रिम समन्वय लेखिएको ।'],
      ['Included point-by-point rebuttal, jurisdiction, natural justice, and procedural defenses.', 'बुँदागत खण्डन, क्षेत्राधिकार, सुनुवाइ र हदम्याद/हकदैयाजस्ता कानुनी आधार समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4063',
    subject: 'Public Liability & Risk Mitigation',
    marks: 5,
    sourceTitle: 'National Civil Code 2074 (Tort Chapter) & Public Asset Protection Rules',
    sourcePath: CONST_PDF,
    en: {
      title: 'Preventing Government Tort Liability: Road Hazards, Hospital Negligence & Evidence Preservation',
      question:
        'Under the Civil Code 2074 tort provisions and constitutional fundamental-rights compensation jurisprudence, the state faces growing compensation suits for open manholes, negligent public-hospital care, and wrongful detention. Outline preventive risk management.',
      introduction:
        'One uncovered urban storm drain or missing surgical consent chart costs citizen lives and triggers substantial public-treasury damages.',
      sections: [
        [
          '1. Proactive Hazard Elimination & SOP Compliance',
          'Enforce mandatory safety barricading, reflective signage, and safety audits on all DoR/municipal roadworks; standardize informed consent, treatment logs, and morbidity audits in public hospitals; and enforce strict arrest-memo/24-hour remand checks in policing.',
        ],
        [
          '2. Evidence Preservation & Fault Attribution',
          'Maintain time-stamped inspection checklists, contractor safety liability clauses (requiring third-party public liability insurance on public works), and contemporaneous CCTV/incident logs so legitimate victims receive swift administrative relief while culpable contractors or negligent actors bear proportionate indemnity.',
        ],
      ],
      conclusion:
        'Third-party contractor liability insurance, rigorous safety inspections, and clear medical/custodial logs protect both citizens and the Treasury.',
    },
    ne: {
      title: 'सरकारी देवानी दायित्व (Tort) र क्षतिपूर्ति जोखिम न्यूनीकरण: सुरक्षा र प्रमाण संरक्षण',
      question:
        'मुलुकी देवानी संहिता २०७४ र संवैधानिक क्षतिपूर्ति न्यायशास्त्रअनुसार खुला ढल, सडक खाल्डो, सरकारी अस्पतालको लापरबाही वा गैरकानुनी थुनामा राज्यले क्षतिपूर्ति तिर्नुपर्ने अवस्था बढेको छ । रोकथामका उपाय लेख्नुहोस् ।',
      introduction:
        'निर्माण स्थलमा सामान्य सुरक्षा घेरा वा अस्पतालमा उपचार अभिलेख नराख्दा नागरिकको ज्यान जाने र राज्यले ठुलो क्षतिपूर्ति तिर्नुपर्ने हुन्छ ।',
      sections: [
        [
          '१. कार्यस्थल सुरक्षा र मानक कार्यविधि (SOP) पालना',
          'सडक तथा ढल निर्माणमा अनिवार्य सुरक्षा बार, रात्रिकालीन रिफ्लेक्टिभ संकेत र अनुगमन राख्ने; सरकारी अस्पतालमा लिखित मञ्जुरीनामा र उपचार लग अद्यावधिक गर्ने; तथा २४ घण्टे थुनुवा र पक्राउ पुर्जी कडाइका साथ पालना गरिनुपर्दछ ।',
        ],
        [
          '२. ठेकेदार बीमा र प्रमाण संरक्षण प्रबन्ध',
          'सार्वजनिक निर्माण ठेक्कामा तेस्रो पक्ष दायित्व बीमा (Third-party Liability Insurance) अनिवार्य गर्ने, समयबद्ध निरीक्षण अभिलेख र CCTV/घटना लग सुरक्षित राख्ने तथा पीडितलाई छिटो न्याय र दोषी ठेकेदार/कर्मचारीबाट क्षतिपूर्ति भराउने प्रबन्ध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अनिवार्य सुरक्षा निरीक्षण, तेस्रो पक्ष बीमा र वैज्ञानिक अभिलेखनले नागरिक सुरक्षा र राज्यको वित्तीय दायित्व दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Linked Civil Code 2074 tort exposure to roadwork, hospital, and custody risks.', 'देवानी संहिताको टर्ट दायित्व सडक, अस्पताल र थुनुवा सुरक्षासँग जोडिएको ।'],
      ['Proposed third-party contractor insurance, safety checklists, and contemporaneous logs.', 'ठेकेदार तेस्रो पक्ष बीमा, सुरक्षा अनुगमन र अभिलेख संरक्षण सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4064',
    subject: 'Diplomatic Drafting & Protocol',
    marks: 5,
    sourceTitle: 'Vienna Convention on Diplomatic Relations 1961 & MoFA Diplomatic Manual',
    sourcePath: CONST_PDF,
    en: {
      title: 'Diplomatic Instruments: *Note Verbale* vs *Aide-Mémoire* vs *Demarche* Drafting Rules',
      question:
        'Ministry of Foreign Affairs (MoFA) and embassy officers communicate across sensitive bilateral issues using standardized diplomatic notes. Differentiate *Note Verbale*, *Aide-Mémoire*, and *Demarche*—noting tone, person, and formal closings.',
      introduction:
        'In diplomacy, whether a document speaks in the first or third person signals deliberate warmth, neutrality, or formal sovereign protest.',
      sections: [
        [
          '1. Distinguishing Key Diplomatic Notes',
          'A **Note Verbale** is an unsigned, third-person ("The Ministry of Foreign Affairs presents its compliments...") formal communication stamped/initialed for routine visas, clearances, or official requests—closing with standard courtesy ("avails itself of this opportunity... highest consideration"). An **Aide-Mémoire** is an informal, unsigned summary left behind after high-level talks as an accurate memory aid without signature/greeting. A **Demarche** is a formal diplomatic representation (oral or written) delivered to assert a firm sovereign position, protest, or urgent request.',
        ],
        [
          '2. Drafting Precision & Language Discipline',
          'Keep language calibrated, unambiguous, non-provocative, and consistent with Vienna Convention protocol—verifying bilateral treaty citations and exact formal country/office titles before dispatch.',
        ],
      ],
      conclusion:
        'Mastering *Note Verbale*, *Aide-Mémoire*, and *Demarche* conventions protects sovereign dignity and prevents diplomatic misunderstandings.',
    },
    ne: {
      title: 'कूटनीतिक पत्राचारका ढाँचा: नोट भर्बाल (Note Verbale), एड–मेमोर र डिमार्स (Demarche)',
      question:
        'परराष्ट्र मन्त्रालय र नेपाली दूतावासहरूले प्रयोग गर्ने नोट भर्बाल (Note Verbale), एड–मेमोर (Aide-Mémoire) र डिमार्स (Demarche) बीचको ढाँचा, भाषाशैली र प्रयोगको अवस्था स्पष्ट पार्नुहोस् ।',
      introduction:
        'कूटनीतिमा पत्रको औपचारिकता, तृतीय वा प्रथम पुरुषको प्रयोग र शिष्टाचार वाक्यांशले राज्यको गम्भीरता र सम्बन्धको स्तर दर्शाउँछ ।',
      sections: [
        [
          '१. तीन कूटनीतिक लिखतको स्वरूप र प्रयोजन',
          '**नोट भर्बाल** तृतीय पुरुषमा लेखिने, हस्ताक्षर नगरी कार्यालयको छाप र प्रेषकको छोटकरी हस्ताक्षर (Initial) हुने नियमित औपचारिक कूटनीतिक पत्र हो; **एड–मेमोर** उच्चस्तरीय वार्तापछि मुख्य बुँदा नबिर्सनका लागि दिइने अभिवादन–रहित संक्षिप्त स्मरणपत्र हो; र **डिमार्स** कुनै संवेदनशील मुद्दामा राज्यको कडा अडान, विरोध वा अत्यावश्यक अनुरोध प्रस्तुत गर्ने औपचारिक कूटनीतिक कदम हो ।',
        ],
        [
          '२. कूटनीतिक मस्यौदाका अनिवार्य सावधानी',
          'भियना महासन्धिअनुसार सन्तुलित र भद्र कूटनीतिक भाषा प्रयोग गर्ने, देश तथा पदको आधिकारिक नाम शुद्ध लेख्ने र द्वि–पक्षीय सन्धि–सम्झौतासँग नबाझिने गरी पत्राचार गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नोट भर्बाल, एड–मेमोर र डिमार्सको सही चयन र संयत भाषाले राष्ट्रको कूटनीतिक मर्यादा उँचो राख्दछ ।',
    },
    rubric: [
      ['Accurately separated third-person Note Verbale, summary Aide-Mémoire, and protest/position Demarche.', 'नोट भर्बाल (तृतीय पुरुष), एड–मेमोर (वार्ता सारांश) र डिमार्स (अडान/विरोध) सही छुट्याइएको ।'],
      ['Noted stamping/courtesy closings, Vienna protocol, and calibrated non-provocative phrasing.', 'छाप/शिष्टाचार वाक्यांश र सन्तुलित कूटनीतिक भाषा उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4065',
    subject: 'State Protocol & Precedence',
    marks: 5,
    sourceTitle: 'National Order of Precedence (*Maryada Kram*) & MoFA State Visit Protocol',
    sourcePath: CONST_PDF,
    en: {
      title: 'Managing State Visit Protocol, *Maryada Kram* Precedence & Flag Etiquette',
      question:
        'Protocol blunders during Head-of-State visits or diplomatic receptions embarrass host nations globally. Explain key rules of Nepal’s National Order of Precedence (*Maryada Kram*), flag placement, and bilateral ceremony coordination.',
      introduction:
        'Protocol is the visual grammar of sovereign equality; precise seating, flag positioning, and precedence prevent avoidable diplomatic friction.',
      sections: [
        [
          '1. Core *Maryada Kram* & Flag Placement Standards',
          'Adhere strictly to the Gazette-notified *Maryada Kram* (President → Vice-President → Prime Minister → Chief Justice → Speaker/Chair → former Presidents/PMs/Cabinet → constitutional chiefs/envoys) for dais seating, receiving lines, and motorcades; place the host national flag on the viewer’s left (heraldic right/place of honor) when paired bilaterally, keeping identical flag sizes and heights.',
        ],
        [
          '2. Pre-Visit Liaison & Cultural Sensitivity',
          'Run advance protocol checklists with visiting security/embassy teams (national anthems, Guard of Honor *Salamis*, dietary/religious courtesies, bilingual interpreters, gift reciprocity, and media-pool zoning) under single MoFA Chief of Protocol command.',
        ],
      ],
      conclusion:
        'Disciplined *Maryada Kram* enforcement and meticulous advance checklists ensure dignified, incident-free state diplomacy.',
    },
    ne: {
      title: 'राष्ट्रिय मर्यादाक्रम (Maryada Kram), राजकीय भ्रमण प्रोटोकल र राष्ट्रिय झण्डाको सम्मान',
      question:
        'राजकीय तथा कूटनीतिक समारोहमा मर्यादाक्रम वा झण्डा राख्ने तरिकामा हुने सामान्य त्रुटिले देशको प्रतिष्ठामा आँच आउन सक्छ । मर्यादाक्रम, झण्डा शिष्टाचार र राजकीय भ्रमण समन्वयका नियम लेख्नुहोस् ।',
      introduction:
        'प्रोटोकल सार्वभौम समानता र आतिथ्यको दृश्य भाषा हो, जसमा आसन, स्वागत र झण्डाको स्थान पूर्वनिर्धारित नियमअनुसार हुनुपर्दछ ।',
      sections: [
        [
          '१. मर्यादाक्रम र राष्ट्रिय झण्डाको मर्यादा नियम',
          'राजपत्रमा प्रकाशित राष्ट्रिय मर्यादाक्रम (राष्ट्रपति, उपराष्ट्रपति, प्रधानमन्त्री, प्रधानन्यायाधीश, सभामुख/अध्यक्ष आदि) अनुसार मञ्च, स्वागत लाइन र सवारी व्यवस्था मिलाउने; दुई देशका झण्डा राख्दा समान आकार–उचाइमा हेर्नेको बायाँ (सम्मानित दायाँ) तर्फ आयोजक राष्ट्रको झण्डा राखिन्छ ।',
        ],
        [
          '२. राजकीय भ्रमण पूर्वतयारी र एकद्वार समन्वय',
          'परराष्ट्र प्रोटोकल प्रमुखको नेतृत्वमा भ्रमणपूर्व नै राष्ट्रिय गान, सलामी, दोभाषे, खानपान/सांस्कृतिक संवेदनशीलता, उपहार आदानप्रदान र सुरक्षा–सञ्चार क्षेत्रको रिहर्सल गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'मर्यादाक्रमको कडाइ र सूक्ष्म पूर्व–रिहर्सलले राजकीय भ्रमणलाई भव्य र त्रुटिरहित बनाउँछ ।',
    },
    rubric: [
      ['Referenced Gazette Maryada Kram hierarchy and bilateral equal-height/heraldic-right flag rules.', 'राजपत्रित मर्यादाक्रम र समान आकार–उचाइ/झण्डा स्थान नियम उल्लेख गरिएको ।'],
      ['Included advance protocol checklists (anthems, interpreters, dietary, security sync).', 'राष्ट्रिय गान, दोभाषे, सांस्कृतिक संवेदनशीलता र रिहर्सल समन्वय समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4066',
    subject: 'Consular Services & Migrant Aid',
    marks: 5,
    sourceTitle: 'Department of Consular Services SOP & Foreign Employment Act 2064',
    sourcePath: GG_PDF,
    en: {
      title: 'Consular Attestation, Legalization & Deceased/Distressed Migrant Repatriation SOPs',
      question:
        'Millions of Nepalis abroad depend on Missions and the Department of Consular Services (DoCS) for document attestation, missing-worker searches, and body repatriation. Outline end-to-end digital consular SOPs.',
      introduction:
        'For families facing tragedy overseas, slow consular paperwork turns unimaginable grief into financial and bureaucratic agony.',
      sections: [
        [
          '1. Fast, Tamper-Proof Attestation & Legalization',
          'Run end-to-end online e-Consular queues integrating NID, passport, police-clearance, and university/MOFA-DoCS QR-verified digital attestations—eliminating middlemen queues at Tripureshwor and preparing Nepal’s accession/readiness toward Hague Apostille standards.',
        ],
        [
          '2. Crisis Response for Distressed & Deceased Migrants',
          'Maintain 24/7 multilingual mission hotlines; coordinate instantaneously between host-country police/hospitals, Foreign Employment Board (FEB) welfare funds, and family consent portals to waive hospital/morgue delays, verify cause-of-death insurance claims, repatriate remains respectfully, or rescue undocumented/stranded workers via Emergency Travel Documents.',
        ],
      ],
      conclusion:
        'QR-digitized attestation plus synchronized Mission–FEB–airline crisis SOPs deliver humane, dignified consular protection.',
    },
    ne: {
      title: 'कन्सुलर सेवा कार्यविधि: कागजात प्रमाणीकरण र अलपत्र/मृतक नेपाली कामदार उद्धार SOP',
      question:
        'विदेशमा रहेका लाखौँ नेपाली र तिनका परिवारले कागजात प्रमाणीकरण तथा अलपत्र वा मृतक कामदारको उद्धारमा कन्सुलर सेवा विभाग र दूतावासको भर पर्नुपर्दछ । छिटो र मानवीय कन्सुलर सेवाका कार्यविधि लेख्नुहोस् ।',
      introduction:
        'विदेशमा सङ्कट वा मृत्यु बेहोरेको परिवारका लागि झन्झटिलो कन्सुलर कागजातले मानवीय पीडा झन् गहिरो बनाउँछ ।',
      sections: [
        [
          '१. डिजिटल कन्सुलर प्रमाणीकरण र बिचौलिया अन्त्य',
          'राहदानी, नागरिकता, प्रहरी रिपोर्ट र शैक्षिक प्रमाणपत्र प्रमाणीकरणका लागि अनलाइन क्यु, QR कोडयुक्त ई–प्रमाणीकरण र हेग एपोस्टिल (Apostille) मानकतर्फ तयारी गरी त्रिपुरेश्वरको भीड र बिचौलिया हटाइनुपर्दछ ।',
        ],
        [
          '२. अलपत्र उद्धार र शव फिर्तीको २४ घण्टे मानवीय कार्यविधि',
          'दूतावासमा २४ घण्टे हेल्पलाइन, गन्तव्य मुलुकको प्रहरी/अस्पताल, वैदेशिक रोजगार बोर्डको कल्याणकारी कोष र परिवारको डिजिटल मञ्जुरीनामा तुरुन्त समन्वय गरी ट्राभल डकुमेन्ट जारी, बीमा दाबी र सम्मानजनक शव फिर्ती सुनिश्चित गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'QR ई–प्रमाणीकरण र दूतावास–बोर्ड–एयरलाइन्स द्रुत समन्वयले प्रवासी नागरिकप्रति राज्यको अभिभावकत्व पूरा गर्दछ ।',
    },
    rubric: [
      ['Detailed online QR consular attestation and Hague Apostille modernization.', 'अनलाइन क्यु, QR प्रमाणीकरण र एपोस्टिल आधुनिकीकरण उल्लेख गरिएको ।'],
      ['Mapped mission hotlines, Foreign Employment Board welfare sync, insurance, and travel docs.', 'हेल्पलाइन, वैदेशिक रोजगार बोर्ड समन्वय, बीमा र ट्राभल डकुमेन्ट प्रक्रिया समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4067',
    subject: 'Treaty & MoU Governance',
    marks: 5,
    sourceTitle: 'Nepal Treaty Act 2047 & Constitution Art. 279',
    sourcePath: CONST_PDF,
    en: {
      title: 'Vetting & Executing Bilateral MoUs Under Treaty Act 2047: Avoiding Unintended Commitments',
      question:
        'Line ministries and even local governments sometimes sign international Memoranda of Understanding (MoUs) directly without MoFA, MoF, or MoLJPA clearance. Explain statutory treaty/MoU vetting procedures under the Treaty Act 2047.',
      introduction:
        'An innocently worded MoU can accidentally create binding sovereign obligations, conflict with domestic laws, or embarrass foreign policy.',
      sections: [
        [
          '1. Statutory Distinction & Pre-Signing Inter-Ministerial Vetting',
          'Under the Treaty Act 2047 and Constitution Art. 279, foreign treaties remain an exclusive federal domain; even non-binding sectoral MoUs require mandatory Cabinet approval preceded by formal vetting from MoFA (foreign policy alignment), MoF (financial liability), and MoLJPA (consistency with Nepalese statutes).',
        ],
        [
          '2. Essential Legal Safeguards Inside MoU Texts',
          'Insert explicit non-binding intent clauses unless formal ratification applies, limit dispute resolution to amicable diplomatic consultation (never surrendering sovereign immunity to foreign commercial courts carelessly), align effective/termination dates, and lodge signed originals centrally with MoFA’s Treaty Registry.',
        ],
      ],
      conclusion:
        'Mandatory MoFA/MoF/MoLJPA vetting and centralized Treaty Registry custody ensure Nepal speaks with one coherent sovereign voice.',
    },
    ne: {
      title: 'नेपाल सन्धि ऐन २०४७ र द्वि–पक्षीय समझदारीपत्र (MoU) तर्जुमा र स्वीकृति प्रक्रिया',
      question:
        'विषयगत मन्त्रालय वा स्थानीय तहले परराष्ट्र, अर्थ र कानुन मन्त्रालयको सहमतिबिना वैदेशिक समझदारीपत्र (MoU) मा हस्ताक्षर गर्दा कूटनीतिक र कानुनी जटिलता आउने गर्दछन् । सन्धि ऐन २०४७ बमोजिमको प्रक्रिया लेख्नुहोस् ।',
      introduction:
        'कूटनीतिक र कानुनी परीक्षणविना हस्ताक्षर गरिने समझदारीपत्रले राज्यउपर अनावश्यक वित्तीय दायित्व र संवैधानिक विवाद निम्त्याउन सक्दछ ।',
      sections: [
        [
          '१. पूर्व–परीक्षण र मन्त्रिपरिषद् स्वीकृतिको अनिवार्य शृङ्खला',
          'नेपाल सन्धि ऐन २०४७ र संविधानको धारा २७९ अनुसार वैदेशिक सन्धि–सम्झौता संघको एकल अधिकार हो; कुनै पनि सरकारी निकायले विदेशी पक्षसँग MoU गर्नुअघि परराष्ट्र (कूटनीतिक), अर्थ (वित्तीय दायित्व) र कानुन मन्त्रालय (घरेलु कानुन अनुकूलता) को राय लिई मन्त्रिपरिषद्बाट स्वीकृति लिनुपर्दछ ।',
        ],
        [
          '२. MoU पाठमा राखिनुपर्ने सुरक्षा सर्त',
          'बाध्यकारी सन्धि नभए गैर–बाध्यकारी आशय स्पष्ट खुलाउने, विवाद समाधान कूटनीतिक परामर्शमा सीमित राखी सार्वभौम उन्मुक्ति नगुमाउने, अवधि–खारेजी धारा राख्ने र हस्ताक्षरित मूल प्रति परराष्ट्र मन्त्रालयको सन्धि अभिलेखमा बुझाउनुपर्दछ ।',
        ],
      ],
      conclusion:
        'त्रि–मन्त्रालय पूर्वपरीक्षण र परराष्ट्र अभिलेखनले नेपालको अन्तर्राष्ट्रिय प्रतिबद्धतामा एकरूपता र सुरक्षा कायम राख्दछ ।',
    },
    rubric: [
      ['Mandated Cabinet approval plus MoFA, MoF, and MoLJPA pre-signing vetting.', 'परराष्ट्र, अर्थ, कानुनको पूर्वराय र मन्त्रिपरिषद् स्वीकृति अनिवार्य लेखिएको ।'],
      ['Included sovereign immunity, dispute clauses, non-binding phrasing, and MoFA registry.', 'विवाद समाधान, सार्वभौम उन्मुक्ति सुरक्षा र परराष्ट्र अभिलेखन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4068',
    subject: 'Land Acquisition Administration',
    marks: 10,
    sourceTitle: 'Land Acquisition Act 2034 (Sec. 3–18)',
    sourcePath: GG_PDF,
    en: {
      title: 'Land Acquisition Act 2034 & *Mulyankan Samiti*: Delivering Fair Compensation Without Stalling Projects',
      question:
        'Highways, transmission lines, and industrial corridors frequently stall for years over land compensation disputes. Explain the statutory stages of Land Acquisition under the 2034 Act and reforms to make the CDO-chaired Compensation Determination Committee (*Mulyankan Samiti*) fair and predictable.',
      introduction:
        'Paying depressed official *Malpot* valuations triggers citizen blockades; paying arbitrary inflated rates bankrupts public projects and invites CIAA scrutiny.',
      sections: [
        [
          '1. Statutory Acquisition Process & Committee Composition',
          'Under the Land Acquisition Act 2034, the process follows: (a) Public-purpose decision & Preliminary Action Notice (Sec. 3–6); (b) Formal Acquisition Notice & claim filing (Sec. 9); (c) CDO-chaired *Mulyankan Samiti* valuation weighing current *Malpot* rates, recent neighborhood registered transactions, crop/structure/relocation losses, and project impact (Sec. 13/16); and (d) Compensation distribution/appeal to Ministry of Home Affairs (Sec. 11/18).',
        ],
        [
          '2. Making Compensation Both Fair & Audit-Defensible',
          'Publish objective multi-factor valuation weights (road width, irrigation, structure depreciation) before hearings instead of opaque bargaining; protect informal/guthi/non-titled vulnerable settlers via Social Impact Management Plans (livelihood/resettlement allowances); fast-track uncontested partial payments while disputed titles deposit cleanly in escrow; and digitize cadastral–Malpot title checks.',
        ],
      ],
      conclusion:
        'Transparent valuation criteria, social livelihood safeguards, and escrow title-dispute deposits balance citizen equity with timely infrastructure delivery.',
    },
    ne: {
      title: 'जग्गा प्राप्ति ऐन २०३४ र मुआब्जा निर्धारण समिति: न्यायोचित मुआब्जा र आयोजना सहजीकरण',
      question:
        'राजमार्ग, प्रसारण लाइन र जलविद्युत् आयोजनाहरू मुआब्जा विवादले वर्षौँ अवरुद्ध हुने गरेका छन् । जग्गा प्राप्ति ऐन २०३४ का प्रक्रिया उल्लेख गर्दै प्रजिअको अध्यक्षतामा रहने मुआब्जा निर्धारण समितिलाई निष्पक्ष र विवादरहित बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'न्यून सरकारी दररेटमा मुआब्जा दिँदा स्थानीय विरोध हुन्छ भने आधारविना अत्यधिक दर तोक्दा आयोजना लागत र भ्रष्टाचार छानबिन बढ्दछ ।',
      sections: [
        [
          '१. जग्गा प्राप्ति ऐन २०३४ का कानुनी चरण',
          'सार्वजनिक कामका लागि जग्गा लिने निर्णय र प्रारम्भिक कारबाही सूचना (दफा ३–६), दाबी–विरोध आह्वानसहितको जग्गा प्राप्ति सूचना (दफा ९), प्रजिअको अध्यक्षतामा मालपोत दर, स्थानीय चलनचल्ती मूल्य र घरटहरा/बालीनाली क्षति हेरी मुआब्जा निर्धारण (दफा १३/१६) तथा असन्तुष्टिमा गृह मन्त्रालयमा उजुरी (दफा ११/१८) को व्यवस्था छ ।',
        ],
        [
          '२. मुआब्जा निर्धारणलाई पारदर्शी र न्यायपूर्ण बनाउने सुधार',
          'सडक पहुँच, सिँचाइ र बजार मूल्य समेट्ने वस्तुपरक भारित सूत्र पूर्वघोषणा गर्ने; लालपुर्जाविहीन सुकुम्बासी/मोहीका लागि पुनर्वास र जीविकोपार्जन प्याकेज जोड्ने; निर्विवाद जग्गाधनीलाई तत्काल भुक्तानी र स्वामित्व विवादित रकम धरौटी खातामा राखी निर्माण नरोक्ने व्यवस्था गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वस्तुपरक मूल्याङ्कन मापदण्ड र स्वामित्व विवादमा धरौटी प्रबन्धले नागरिक न्याय र पूर्वाधार गति दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Mapped Sec. 3–6 preliminary, Sec. 9 notice, Sec. 13/16 CDO committee, and Sec. 11/18 appeal.', 'ऐनका दफा ३–६, ९, १३/१६ मुआब्जा समिति र ११/१८ उजुरी चरण सही लेखिएको ।'],
      ['Proposed weighted valuation formulas, resettlement plans, and disputed-title escrows.', 'भारित मूल्याङ्कन सूत्र, पुनर्वास प्याकेज र विवादित हकमा धरौटी उपाय सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4069',
    subject: 'Inter-Agency Infrastructure Clearance',
    marks: 5,
    sourceTitle: 'Forest Act 2076 (Sec. 42) & National Priority Project Coordination Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Streamlining Forest Clearance, Tree-Marking & Utility-Shifting Desks Across Ministries',
      question:
        'Even after funding and tenders finish, Nepalese highways and power lines wait 2–4 years for tree-felling approvals (*Rukh Katan*), forest-land leasing, and NEA/drinking-water pole shifting. Design an integrated Inter-Ministerial Desk SOP.',
      introduction:
        'Sequential siloed file movement between Physical Infrastructure, Forests, Energy, and Land Management wastes billions in contractor idle-time claims.',
      sections: [
        [
          '1. Diagnosing Inter-Ministerial Clearance Bottlenecks',
          'Under Forest Act Sec. 42, forest-area use requires sequential Cabinet lease approval, joint tree-counting (*Chhapan*), 1:10 compensatory plantation land handover, and DoF felling permits—repeatedly restarted when alignments shift slightly or local users object.',
        ],
        [
          '2. Single-Window Pre-Tender Clearance SOP',
          'Enforce a strict "No Tender Without 80% Right-of-Way & Tree-Clearance Initiation" rule; run joint GPS corridor surveys simultaneously by Road, Forest, and NEA engineers; allow compensatory plantation cash deposits into dedicated provincial Forest Restoration Funds when scarce flat land delays transfer; and resolve deadlocks at NPC/Cabinet Infrastructure Committees within fixed 30-day SLAs.',
        ],
      ],
      conclusion:
        'Parallel joint surveys, compensatory fund flexibility, and pre-tender clearance gates prevent costly contractor idling.',
    },
    ne: {
      title: 'अन्तर–मन्त्रालय समन्वय: वन क्षेत्र स्वीकृति, रूख कटान र युटिलिटी स्थानान्तरणको एकद्वार कार्यविधि',
      question:
        'ठेक्का लागिसकेपछि पनि रूख कटान, वन जग्गा भोगाधिकार र बिजुली/खानेपानीका पोल सार्न २–४ वर्ष लाग्ने गरेको छ । यसलाई छरितो बनाउने अन्तर–निकाय कार्यविधि (SOP) प्रस्ताव गर्नुहोस् ।',
      introduction:
        'भौतिक, वन, ऊर्जा र भूमि मन्त्रालयबीच फाइल घुम्दा ठेक्का म्याद थप र ठेकेदारको आइडल क्लेममा राज्यले ठुलो क्षति बेहोर्दछ ।',
      sections: [
        [
          '१. वन तथा युटिलिटी स्वीकृतिमा देखिने अवरोध',
          'वन ऐन दफा ४२ बमोजिम वन क्षेत्र प्रयोगका लागि मन्त्रिपरिषद् निर्णय, संयुक्त रूख छपान, १:१० बिरुवा रोपणका लागि सट्टा जग्गा प्राप्ति र कटान आदेश अलग–अलग चरणमा चल्दा आयोजना लम्बिने गर्दछन् ।',
        ],
        [
          '२. एकद्वार र बोलपत्रपूर्वको समानान्तर समन्वय SOP',
          'सडक, वन र विद्युत् प्राधिकरणका प्राविधिकबाट एकैपटक संयुक्त GPS सर्भे गर्ने, सट्टा जग्गा नपाइए वन विकास कोषमा नगद जम्मा गर्न सक्ने लचिलो प्रबन्ध गर्ने, कम्तीमा ८०% साइट/वन प्रक्रिया टुङ्गिएपछि मात्र ठेक्का खोल्ने र ३० दिने निर्णय समयसीमा तोकिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'बोलपत्रपूर्व संयुक्त सर्भे र ३० दिने एकद्वार निर्णयले पूर्वाधार आयोजनामा ठेकेदार निष्क्रिय बस्ने समस्या समाप्त गर्दछ ।',
    },
    rubric: [
      ['Identified Sec. 42 tree-marking, compensatory land, and utility-shifting delays.', 'दफा ४२ को रूख छपान, सट्टा जग्गा र पोल सार्ने समस्या स्पष्ट पहिचान गरिएको ।'],
      ['Proposed parallel joint GPS survey, restoration-fund option, and 80% pre-tender gate.', 'संयुक्त GPS सर्भे, वन कोष विकल्प र ८०% पूर्वतयारी पछि मात्र ठेक्का नियम सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4070',
    subject: 'Archives & Classified Security',
    marks: 5,
    sourceTitle: 'National Archives Act 2046 & Government Document Secrecy Rules',
    sourcePath: RTI_PDF,
    en: {
      title: 'Classifying, Storing & Declassifying Confidential Diplomatic & Cabinet Archives',
      question:
        'Without clear classification tiers and timed declassification schedules, offices either leak sensitive negotiation briefs casually or lock harmless 50-year-old historical files forever. Outline classified archive governance.',
      introduction:
        'True national security requires protecting live strategic secrets fiercely while opening settled history for scholarly and democratic accountability.',
      sections: [
        [
          '1. Tiered Classification & Custodial Controls',
          'Grade records strictly by harm level—Top Secret (*Ati-Gopya*), Secret (*Gopya*), Restricted—with designated custodian logs, sealed envelopes/encrypted access control, zero unauthorized photocopying or personal cloud uploads, and verified hand-over inventories during officer transfers.',
        ],
        [
          '2. Preventing Over-Classification & Timed Transfer to National Archives',
          'Enforce classification expiry periods (e.g., 15/25/30 years under National Archives rules) reviewed automatically unless active security risk remains, transferring historically valuable records safely to the Department of Archaeology/National Archives for microfilming and research.',
        ],
      ],
      conclusion:
        'Disciplined tiering, encrypted access logs, and sunset declassification protect live security without erasing institutional history.',
    },
    ne: {
      title: 'गोप्य कूटनीतिक तथा मन्त्रिपरिषद् अभिलेख वर्गीकरण, सुरक्षा र गोपनीयता फुकुवा (Declassification)',
      question:
        'संवेदनशील अभिलेख सुरक्षामा लापरबाही हुँदा राज्यको गोपनीयता भङ्ग हुन्छ भने अनावश्यक रूपमा सबै पुराना कागजात सधैँ गोप्य राख्दा इतिहास लुक्दछ । गोप्य अभिलेख व्यवस्थापनका मापदण्ड लेख्नुहोस् ।',
      introduction:
        'सक्रिय रणनीतिक गोपनीयताको कडा रक्षा र समय पुगेका ऐतिहासिक दस्तावेजको खुलापनबीच सन्तुलन नै आधुनिक अभिलेख प्रणाली हो ।',
      sections: [
        [
          '१. वर्गीकरण तह र संरक्षण अनुशासन',
          'क्षतिको गाम्भीर्यअनुसार अति–गोप्य, गोप्य र सीमित वर्गीकरण गरी तोकिएको अभिलेख रक्षक, सिलबन्दी/इन्क्रिप्टेड पहुँच, अनधिकृत फोटोकपी तथा निजी डिभाइसमा सार्ने प्रतिबन्ध र सरुवामा अनिवार्य बरबुझारथ गरिनुपर्दछ ।',
        ],
        [
          '२. अनावश्यक गोपनीयता अन्त्य र राष्ट्रिय अभिलेखालय हस्तान्तरण',
          'अभिलेख संरक्षण ऐन २०४६ बमोजिम १५/२५/३० वर्षको स्वचालित गोपनीयता समीक्षा अवधि तोकी समय पुगेका ऐतिहासिक तथा कूटनीतिक दस्तावेज शोधकर्ताका लागि राष्ट्रिय अभिलेखालयमा सुरक्षित हस्तान्तरण गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'वर्गीकृत संरक्षणसँगै समयावधिपछिको गोपनीयता फुकुवाले राष्ट्र सुरक्षा र ऐतिहासिक पारदर्शिता दुवै जोगाउँछ ।',
    },
    rubric: [
      ['Defined classification tiers, custodian logs, transfer handover, and zero unauthorized copying.', 'वर्गीकरण तह, रक्षक लग, बरबुझारथ र अनधिकृत प्रतिलिपि निषेध उल्लेख गरिएको ।'],
      ['Included sunset declassification review and transfer to National Archives (Act 2046).', 'समयसीमापछिको फुकुवा समीक्षा र अभिलेखालय (ऐन २०४६) हस्तान्तरण समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4071',
    subject: 'Official Notices & Citizen Communication',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Legal Notice Jurisprudence',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting Legally Bulletproof Public Notices (*Sarbajanik Suchana*)',
      question:
        'Ambiguous Public Notices (*Sarbajanik Suchana*)—missing statutory authority, unclear deadline cut-offs, or buried print circulation—frequently cause tender cancellations, missed tax amnesties, and writ reversals. State drafting essentials.',
      introduction:
        'A Public Notice is a formal legal communication to thousands of citizens simultaneously; every vague phrase multiplies grievances and lawsuits.',
      sections: [
        [
          '1. Mandatory Structural Checklist for Public Notices',
          'State: (a) Issuing authority & exact statutory/decision basis; (b) Target audience & clear plain-language Nepali/English action required; (c) Exact calendar + time cut-off (e.g., "by 17:00 on [BS/AD Date]" plus public-holiday extension rule); (d) Required documents & submission portal/counter; and (e) Exact legal consequence of non-compliance.',
        ],
        [
          '2. Accessible Publication Standards',
          'Simultaneously publish machine-readable PDFs on official websites/social portals alongside required print dailies, provide disability-accessible screen-readable text (not blurry scanned images), and archive dated publication proofs against *Myad* disputes.',
        ],
      ],
      conclusion:
        'Clear statutory citations, unambiguous BS/AD timestamps, and accessible digital archiving make Public Notices fair and legally unassailable.',
    },
    ne: {
      title: 'कानुनी रूपमा त्रुटिरहित सार्वजनिक सूचना (Sarbajanik Suchana) मस्यौदा र प्रकाशन मापदण्ड',
      question:
        'अस्पष्ट भाषा, कानुनी आधार नखुलेको वा अन्तिम समयसीमा (Cut-off) नतोकिएको सार्वजनिक सूचनाका कारण बोलपत्र रद्द हुने र मुद्दा पर्ने गरेको छ । प्रभावकारी सार्वजनिक सूचनाका अनिवार्य तत्त्व लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक सूचना राज्य र आम नागरिकबीचको कानुनी संवाद भएकाले एउटै अस्पष्ट शब्दले हजारौँ सेवाग्राहीलाई अन्याय वा विवादमा पार्न सक्दछ ।',
      sections: [
        [
          '१. सार्वजनिक सूचनाका अनिवार्य मस्यौदा बुँदा',
          'सूचनामा (क) जारी गर्ने निकाय र मूल कानुन/निर्णयको दफा, (ख) लक्षित समूह र गर्नुपर्ने कार्य सरल भाषामा, (ग) स्पष्ट गते, बार र घण्टा (सार्वजनिक बिदा परे भोलिपल्ट सार्ने नियमसहित), (घ) पेस गर्ने कागजात र स्थान/पोर्टल, तथा (ङ) पालना नगरे हुने कानुनी परिणाम स्पष्ट हुनुपर्दछ ।',
        ],
        [
          '२. पहुँचयोग्य प्रकाशन र अभिलेख सुरक्षा',
          'राष्ट्रिय दैनिकसँगै कार्यालयको वेबसाइटमा धमिलो स्क्यान तस्बिरको सट्टा स्क्रिन–रिडरमैत्री टेक्स्ट/PDF प्रकाशन गर्ने र म्याद विवाद नहोस् भनी प्रकाशन मितिको प्रमाण सुरक्षित राखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'स्पष्ट समयसीमा, कानुनी उद्धरण र पहुँचयोग्य प्रकाशनले सार्वजनिक सूचनालाई पारदर्शी र विवादमुक्त बनाउँछ ।',
    },
    rubric: [
      ['Included statutory authority, plain-language action, exact timestamp + holiday rule, and consequences.', 'कानुनी आधार, स्पष्ट कार्य, मिति–समय/बिदा नियम र परिणामजस्ता बुँदा लेखिएको ।'],
      ['Addressed machine-readable accessible digital PDFs alongside print proof archiving.', 'पहुँचयोग्य डिजिटल PDF र प्रकाशन प्रमाण अभिलेखन उल्लेख गरिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4072',
    subject: 'Service Guarantees & Redress',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 (Sec. 25–26 & Compensation Rules)',
    sourcePath: GG_PDF,
    en: {
      title: 'Making Citizen Charters (*Nagarik Wadapatra*) Enforceable: Compensation for Delay',
      question:
        'Every Nepalese government wall displays a Citizen Charter (*Nagarik Wadapatra*), yet few citizens ever receive statutory compensation (*Kshatipurti*) when officials miss promised service timelines. Explain how to turn decorative boards into enforceable service guarantees.',
      introduction:
        'A Citizen Charter without measurable time-stamps and automatic delay redress is mere wall paint.',
      sections: [
        [
          '1. Statutory Promise Under Good Governance Act 2064',
          'Sec. 25 requires every public office to display exact service steps, fees, documents, responsible officer, and maximum completion time, while Sec. 26 authorizes Citizen Charter with Compensation where unjustified staff delay inflicts citizen loss.',
        ],
        [
          '2. Operationalizing Enforceable Guarantees',
          'Issue automated digital queue-token receipts showing submission timestamps (creating undeniable proof of delay), empower Grievance Redress Officers (*Gunaso Sunne Adhikari*) to award small fixed cash/fee-waiver compensation on the spot before recovering from negligent desks, and tie charter-SLA scores directly to annual staff Performance Evaluations (*Karyasampadan Mulyankan*).',
        ],
      ],
      conclusion:
        'Timestamped digital receipts and Grievance Officer compensation authority transform Citizen Charters from wall slogans into binding citizen rights.',
    },
    ne: {
      title: 'नागरिक वडापत्रको कानुनी कार्यान्वयन र ढिलासुस्तीमा क्षतिपूर्ति (दफा २५–२६)',
      question:
        'प्रत्येक सरकारी कार्यालयमा नागरिक वडापत्र झुण्ड्याइए पनि समयमै सेवा नदिँदा नागरिकले क्षतिपूर्ति पाउने अभ्यास शून्यप्रायः छ । क्षतिपूर्तिसहितको नागरिक वडापत्रलाई व्यवहारमा कसरी कार्यान्वयन गर्ने लेख्नुहोस् ।',
      introduction:
        'सेवा दिन लाग्ने समय, शुल्क र दण्डको दायित्व प्रमाणित र कार्यान्वयन नहुँदा नागरिक वडापत्र भित्ते सजावटमा मात्र सीमित हुन्छ ।',
      sections: [
        [
          '१. सुशासन ऐन २०६४ को दफा २५–२६ को व्यवस्था',
          'दफा २५ ले सेवा प्रक्रिया, कागजात, शुल्क, जिम्मेवार अधिकारी र समयसीमा स्पष्ट उल्लेखित वडापत्र अनिवार्य गरेको छ भने दफा २६ ले मनासिव कारणविना ढिलाइ गरी सेवाग्राहीलाई मर्का परेमा क्षतिपूर्ति दिलाउने कानुनी आधार दिएको छ ।',
        ],
        [
          '२. वडापत्रलाई बाध्यकारी र कार्यान्वयनयोग्य बनाउने उपाय',
          'सेवाग्राहीले निवेदन बुझाउनासाथ समय र मिति अङ्कित डिजिटल टोकन रसिद दिने (जसले ढिलाइ स्वतः प्रमाणित गरोस्), गुनासो सुन्ने अधिकारीलाई शुल्क मिनाहा/क्षतिपूर्ति निर्णयको अधिकार दिने र SLA पालनालाई कर्मचारीको कार्यसम्पादन मूल्याङ्कनसँग जोडिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'समय–अङ्कित टोकन रसिद र कार्यसम्पादन मूल्याङ्कन आबद्धताले नागरिक वडापत्रलाई वास्तविक सेवा ग्यारेन्टीमा बदल्दछ ।',
    },
    rubric: [
      ['Cited Good Governance Act Sec. 25 Charter mandates and Sec. 26 delay compensation.', 'सुशासन ऐन दफा २५ र २६ को क्षतिपूर्तिसहितको वडापत्र प्रावधान उद्धृत गरिएको ।'],
      ['Proposed timestamped token receipts, Gunaso Officer remedies, and KPI linkage.', 'समय–अङ्कित टोकन, गुनासो अधिकारी निर्णय र कार्यसम्पादन आबद्धता सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4073',
    subject: 'INGO & Non-Profit Regulation',
    marks: 5,
    sourceTitle: 'Social Welfare Act 2049 & SWC Project Agreement Guidelines',
    sourcePath: GG_PDF,
    en: {
      title: 'Drafting & Monitoring INGO General/Project Agreements Under Social Welfare Council Rules',
      question:
        'Foreign NGOs deliver crucial health, disaster, and livelihood aid—yet risk overhead bloat, program duplication, or unmonitored local lobbying without clear agreements. Outline key safeguards when negotiating SWC General & Project Agreements.',
      introduction:
        'Clear project agreements align international solidarity with national priorities while keeping overhead lean and local partnerships accountable.',
      sections: [
        [
          '1. Two-Tier SWC Agreement Architecture',
          'Under the Social Welfare Act 2049, INGOs first sign a General Agreement with the Social Welfare Council (SWC) setting macro-presence/tax compliance, followed by tri-partite Project Agreements aligning line-ministry/Palika priorities, local NGO partner execution, and budget ceilings.',
        ],
        [
          '2. Essential Fiscal & Sovereignty Safeguards',
          'Cap administrative/expat overhead strictly (e.g., max 20% rule), prohibit INGOs from direct grassroots execution where competent local partners exist, mandate channeling aid inside MoF’s Aid Management Information System (AMIS) / local SuTRA planning, require joint annual social/financial audits, and ban covert partisan or proselytizing activities.',
        ],
      ],
      conclusion:
        'Overhead caps, AMIS budget transparency, and local-government project alignment maximize grassroots impact from INGO partnerships.',
    },
    ne: {
      title: 'समाज कल्याण परिषद् र INGO बीचको सामान्य तथा परियोजना सम्झौता मस्यौदा र अनुगमन',
      question:
        'अन्तर्राष्ट्रिय गैरसरकारी संस्था (INGO) को स्रोतलाई राष्ट्रिय प्राथमिकतामा परिचालन गर्न र प्रशासनिक खर्च (Overhead) वा दोहोरोपना रोक्न समाज कल्याण ऐन २०४९ बमोजिम परियोजना सम्झौता गर्दा ध्यान दिनुपर्ने बुँदा लेख्नुहोस् ।',
      introduction:
        'स्पष्ट परियोजना सम्झौता र बजेट पारदर्शिता नहुँदा वैदेशिक सहायता स्थानीय प्राथमिकताबाट विमुख भई प्रशासनिक खर्चमै सकिने जोखिम हुन्छ ।',
      sections: [
        [
          '१. सामान्य र परियोजना सम्झौताको दोहोरो ढाँचा',
          'समाज कल्याण ऐन २०४९ अनुसार INGO ले पहिले परिषद्सँग सामान्य सम्झौता (General Agreement) र त्यसपछि विषयगत मन्त्रालय तथा स्थानीय तहको आवश्यकताअनुरूप स्थानीय साझेदार र बजेट खुलाएर परियोजना सम्झौता गर्नुपर्दछ ।',
        ],
        [
          '२. सम्झौतामा राखिनुपर्ने वित्तीय र सुशासन सर्त',
          'प्रशासनिक खर्चमा कडा सीमा (जस्तै अधिकतम २०% भित्र), अर्थ मन्त्रालयको AMIS र पालिका योजना प्रणालीमा बजेट प्रतिवेदन (On-budget/AMIS visibility), संयुक्त सामाजिक–वित्तीय लेखापरीक्षण र धर्म परिवर्तन वा दलीय राजनीतिक हस्तक्षेपमा पूर्ण निषेध गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'प्रशासनिक खर्च सीमा, AMIS पारदर्शिता र स्थानीय तहसँगको समन्वयले INGO सहयोगलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Explained SWC General vs Project Agreement hierarchy under Social Welfare Act 2049.', 'सामान्य र परियोजना सम्झौताको तहगत संरचना स्पष्ट गरिएको ।'],
      ['Included overhead cap, AMIS reporting, local-government alignment, and joint audits.', 'प्रशासनिक खर्च सीमा, AMIS अभिलेख, स्थानीय प्राथमिकता र संयुक्त लेखापरीक्षण समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4074',
    subject: 'Public Land Protection',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028, Land Revenue Act 2034 & LGOA 2074',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Lawful Eviction of Encroached Public Land (*Sarbajanik/Ailani Jagga*) Without Procedural Error',
      question:
        'When CDOs or Mayors bulldoze structures on encroached *Ailani*, river-bank, or heritage land overnight without prior notice or cadastral verification, courts stay evictions on due-process grounds. Detail the lawful eviction procedure.',
      introduction:
        'Protecting public commons requires firm resolve executed through indisputable cadastral proof and written statutory notice—never impulsive midnight demolitions.',
      sections: [
        [
          '1. Step-by-Step Lawful Public-Land Recovery',
          'Under the Land Revenue Act 2034, Local Administration Act 2028 (Sec. 10Ga), and LGOA 2074: (a) Verify encroachment precisely via licensed Survey Officer (*Napi*) cadastral superimposition; (b) Serve formal 7–15–35-day written show-cause/vacate notices giving occupants a fair chance to produce title deeds; (c) Issue a reasoned eviction order; and (d) Execute joint municipal-police clearance with humane shelter safeguards for destitute families.',
        ],
        [
          '2. Preventing Re-Encroachment & Fraudulent Registration',
          'Cancel forged registrations via *Malpot* statutory inquiry, fence/digitally geo-tag recovered parcels inside a public *Palika* Land Bank GIS portal, and prosecute colluding officials under the Corruption Prevention Act.',
        ],
      ],
      conclusion:
        '*Napi* verification, statutory show-cause notice, and immediate GIS fencing secure public land permanently without losing court challenges.',
    },
    ne: {
      title: 'अतिक्रमित सार्वजनिक/ऐलानी जग्गा खाली गराउने कानुनी प्रक्रिया र सुरक्षा',
      question:
        'नापी प्रमाण र पूर्वसूचनाबिना डोजर चलाउँदा सार्वजनिक जग्गा खाली गराउने अभियान अदालतको आदेशले रोकिने गरेको छ । कानुनी र मानवीय प्रक्रिया पुर्‍याई सार्वजनिक जग्गा संरक्षण गर्ने विधि लेख्नुहोस् ।',
      introduction:
        'सार्वजनिक सम्पत्तिको रक्षा दृढताका साथ गर्नुपर्दछ, तर कार्यविधि र प्राकृतिक न्यायको पालना नगर्दा अतिक्रमणकारीले अदालतबाट अन्तरिम आदेश पाउँछन् ।',
      sections: [
        [
          '१. कानुनी र प्रमाणित खाली गराउने चरण',
          'मालपोत ऐन २०३४, स्थानीय प्रशासन ऐन २०२८ र स्थानीय सरकार सञ्चालन ऐन २०७४ बमोजिम (क) नापी अधिकृतबाट नक्सा सुपरइम्पोज गरी सीमा यकिन गर्ने, (ख) ७/१५/३५ दिने लिखित सूचना र प्रमाण पेस गर्ने मौका दिने, (ग) सकारण निर्णय गरी, (घ) अतिविपन्न परिवारको मानवीय विकल्प हेर्दै सुरक्षा समन्वयमा संरचना हटाउनुपर्दछ ।',
        ],
        [
          '२. पुनःअतिक्रमण रोक्ने र किर्ते दर्ता खारेजी',
          'जाली नामसारी मालपोतबाट बदर गर्ने, खाली गरिएको जग्गा तारबार र GIS पोर्टलमा ‘सार्वजनिक जग्गा बैङ्क’ भनी अभिलेख राख्ने तथा मिलोमतो गर्ने कर्मचारीउपर भ्रष्टाचार मुद्दा चलाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'नापी प्रमाण, लिखित म्याद र डिजिटल अभिलेखसहितको कारबाहीले सार्वजनिक जग्गामा स्थायी स्वामित्व सुरक्षित गर्दछ ।',
    },
    rubric: [
      ['Sequenced Napi survey verification, written show-cause notice, reasoned order, and humane eviction.', 'नापी प्रमाणीकरण, लिखित सूचना, सकारण निर्णय र मानवीय खाली गराउने चरण लेखिएको ।'],
      ['Added Malpot fraud cancellation, GIS fencing, and anti-corruption accountability.', 'किर्ते दर्ता खारेजी, तारबार/GIS अभिलेख र मिलोमतो कारबाही समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4075',
    subject: 'Quasi-Judicial Administration',
    marks: 5,
    sourceTitle: 'Local Administration Act 2028, Black Marketing Act 2032 & LGOA Sec. 47',
    sourcePath: GG_PDF,
    en: {
      title: 'Quasi-Judicial Hearings by CDOs & Local Judicial Committees: Natural Justice & Reasoned Orders',
      question:
        'Chief District Officers (CDOs), Forest/Revenue officers, and Deputy-Mayor-led Judicial Committees adjudicate thousands of quasi-judicial cases annually. Explain essential procedural rules ensuring fair trials and appellate durability.',
      introduction:
        'Executive officers exercising judicial power must shed administrative haste and wear strict impartiality.',
      sections: [
        [
          '1. Non-Negotiable Natural Justice Pillars',
          'Every quasi-judicial proceeding must strictly respect *Nemo Judex in Causa Sua* (recuse if personally/politically interested), *Audi Alteram Partem* (valid summons, opportunity to inspect evidence, cross-examine witnesses, and legal counsel access), and strict statutory jurisdictional limits (never usurping regular District Court felonies).',
        ],
        [
          '2. Writing Reasoned Orders (*Sakaran Faisala*)',
          'Record every hearing step neatly in a sequential *Misil* (case file); evaluate both parties’ evidence objectively; avoid cryptic one-line "guilty/fined" orders; and state clear findings of fact, applied legal section, penalty proportionality, and 35-day appellate notice.',
        ],
      ],
      conclusion:
        'Impartial recusal, clean *Misil* evidence logs, and well-reasoned decisions keep quasi-judicial justice credible and swift.',
    },
    ne: {
      title: 'प्रजिअ तथा न्यायिक समितिको अर्ध–न्यायिक कार्यसम्पादन: प्राकृतिक न्याय र सकारण फैसला',
      question:
        'प्रमुख जिल्ला अधिकारी, वन/राजस्व अधिकृत र स्थानीय न्यायिक समितिहरूले हजारौँ अर्ध–न्यायिक मुद्दा हेर्दछन् । ती निर्णय पुनरावेदनमा बदर नहुन के–कस्ता न्यायिक कार्यविधि र सकारण फैसलाका नियम पालना गर्नुपर्दछ लेख्नुहोस् ।',
      introduction:
        'प्रशासनिक अधिकृतले न्यायिक अधिकार प्रयोग गर्दा प्रशासनिक हतारो त्यागेर निष्पक्ष न्यायाधीशसरह कार्यविधि पालना गर्नु अनिवार्य हुन्छ ।',
      sections: [
        [
          '१. प्राकृतिक न्याय र क्षेत्राधिकारका आधारभूत नियम',
          'आफ्नो मुद्दामा आफैँ न्यायाधीश नहुने (स्वार्थ बाझिए अलग हुने), दुवै पक्षलाई रीतपूर्वक म्याद तामेली, प्रमाण अवलोकन, साक्षी बकपत्र र कानुन व्यवसायी राख्ने पूरा मौका (*Audi Alteram Partem*) दिने तथा कानुनले तोकेको क्षेत्राधिकार ननाघ्ने अनुशासन अनिवार्य छ ।',
        ],
        [
          '२. व्यवस्थित मिसिल र सकारण फैसला लेखन',
          'मिसिलमा क्रमिक रूपमा प्रत्येक आदेश र प्रमाण नत्थी गर्ने, एक–पङ्क्तिको मनोगत निर्णय नलेख्ने, तथ्यको विवेचना, लागु हुने कानुनी दफा, समानुपातिक दण्ड र पुनरावेदन लाग्ने म्याद स्पष्ट खुलाएर फैसला लेखिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'निष्पक्ष सुनुवाइ, व्यवस्थित मिसिल र तथ्य–कानुनमा आधारित सकारण फैसलाले अर्ध–न्यायिक न्यायको गरिमा जोगाउँछ ।',
    },
    rubric: [
      ['Applied Nemo Judex, Audi Alteram Partem, evidence access, and statutory jurisdiction.', 'स्वार्थ निरपेक्षता, सुनुवाइको मौका, प्रमाण पहुँच र क्षेत्राधिकार स्पष्ट गरिएको ।'],
      ['Detailed sequential Misil custody and reasoned-judgment structure with appeal notice.', 'क्रमबद्ध मिसिल र तथ्य–दफा–पुनरावेदन खुलाइएको सकारण फैसला ढाँचा लेखिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4076',
    subject: 'Electoral Neutrality & Ethics',
    marks: 5,
    sourceTitle: 'Election Commission Act 2073 & Election Code of Conduct',
    sourcePath: CSA_PDF,
    en: {
      title: 'Enforcing Election Code of Conduct Compliance Inside Ministries & Local Offices',
      question:
        'Once the Election Commission enforces the Election Code of Conduct (*Nirwachan Aachar Sanhita*), civil servants face acute pressure from ministers and local leaders over last-minute transfers, new grants, and vehicle misuse. Detail compliance safeguards.',
      introduction:
        'Impartial electoral administration protects democracy’s level playing field—and shields public servants from partisan retaliation.',
      sections: [
        [
          '1. Core Administrative Prohibitions During Code Window',
          'Immediately freeze non-essential staff transfers/deputations, new unbudgeted grant distributions, foundation-stone inaugurations, partisan vehicle/fuel diversion, and public-fund promotional ads unless written Election Commission exemption (*Sahamati*) is granted.',
        ],
        [
          '2. Resisting Political Pressure & Social Media Neutrality',
          'Record written Code-of-Conduct objections transparently inside *Tippanis* whenever superiors push prohibited schemes; remind every employee (permanent and contract) against liking, sharing, or campaigning for candidates on social media under Civil Service Conduct rules; and cooperate fully with District Election Monitoring Officers.',
        ],
      ],
      conclusion:
        'Written *Tippani* safeguards, strict vehicle/grant freezes, and personal digital neutrality uphold civil-service non-partisanship.',
    },
    ne: {
      title: 'निर्वाचन आचारसंहिता अवधिमा मन्त्रालय र स्थानीय तहमा प्रशासनिक तटस्थता र अनुपालना',
      question:
        'निर्वाचन आचारसंहिता लागु भएपछि सरुवा, नयाँ योजना वितरण र सवारी दुरुपयोगका दबाब आउने गर्दछन् । कर्मचारीतन्त्रले पालना गर्नुपर्ने आचारसंहिता नियम र दबाब प्रतिरोध गर्ने उपाय लेख्नुहोस् ।',
      introduction:
        'निष्पक्ष निर्वाचन लोकतन्त्रको प्राण हो; आचारसंहिता अवधिमा कर्मचारीतन्त्रको तटस्थताले राजनीतिक निष्पक्षता र कर्मचारी स्वयंको सुरक्षा गर्दछ ।',
      sections: [
        [
          '१. आचारसंहिता अवधिमा निषेधित प्रशासनिक कार्य',
          'निर्वाचन आयोगको पूर्वसहमतिविना कर्मचारी सरुवा–काज, बजेटबाहिरका नयाँ अनुदान वितरण, शिलान्यास/उद्घाटन, सरकारी सवारी–इन्धन दुरुपयोग र राज्यकोषबाट प्रचारमूलक विज्ञापन तत्काल रोक्का गरिनुपर्दछ ।',
        ],
        [
          '२. राजनीतिक दबाब प्रतिरोध र सामाजिक सञ्जाल अनुशासन',
          'अवैध निर्देशन आएमा टिप्पणीमै आचारसंहिताको दफा उद्धृत गरी लिखित असहमति राख्ने, करारसहित सबै कर्मचारीलाई सामाजिक सञ्जालमा दल–उम्मेदवारको प्रचार/लाइक–सेयर गर्न कडा निषेध गर्ने र अनुगमन अधिकृतलाई पूर्ण सहयोग गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'लिखित टिप्पणी अभिलेख, स्रोत रोक्का र डिजिटल तटस्थताले निर्वाचनको विश्वसनीयता र कर्मचारी निष्पक्षता जोगाउँछ ।',
    },
    rubric: [
      ['Listed transfer, new-grant, vehicle, and promo freezes absent EC written exemption.', 'आयोगको सहमतिविना सरुवा, अनुदान, सवारी र प्रचार रोक्का नियम स्पष्ट गरिएको ।'],
      ['Addressed written Tippani resistance and civil-servant social media neutrality.', 'टिप्पणीमा लिखित अडान र सामाजिक सञ्जाल तटस्थता अनुशासन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4077',
    subject: 'Inter-Ministerial Policy Coordination',
    marks: 5,
    sourceTitle: 'Government of Nepal (Allocation of Business) Rules & Cabinet Procedure',
    sourcePath: GG_PDF,
    en: {
      title: 'Accelerating Inter-Ministerial Consultations (*Rayaparamasha*) Without Sacrificing Rigor',
      question:
        'Important policy bills, *Niyamawalis*, and Cabinet proposals often sit stalled for months awaiting routine *Rayaparamasha* (inter-ministerial concurrence) from MoF, MoLJPA, or MoFAGA. Recommend reforms to speed up consultations.',
      introduction:
        'Consultation exists to prevent fiscal surprises and legal contradictions—not to turn ministries into silent bottlenecks.',
      sections: [
        [
          '1. Why *Rayaparamasha* Delays Happen',
          'Originating ministries frequently send half-baked drafts missing financial impact assessments or legal sections; conversely, receiving ministries sit on files indefinitely without binding response clocks.',
        ],
        [
          '2. Time-Bound Digital Consultation Reforms',
          'Mandate a standard Cabinet Readiness Checklist (quantified fiscal implication note + exact statutory table) before submitting drafts; deploy a shared OPMCM e-Cabinet portal enforcing a **15-day Deemed-No-Objection or Focused-Comment Clock** (escalating unresolved disputes directly to Chief Secretary’s Secretary-Level Meeting); and hold joint technical drafting workshops instead of slow ping-pong letters.',
        ],
      ],
      conclusion:
        'Pre-submission impact checklists plus a 15-day digital *Rayaparamasha* clock replace months of ping-pong letters with disciplined coordination.',
    },
    ne: {
      title: 'अन्तर–मन्त्रालय राय–परामर्श (Rayaparamasha) प्रक्रिया छरितो र गुणस्तरीय बनाउने उपाय',
      question:
        'मन्त्रिपरिषद् प्रस्ताव र नियमावलीहरू अर्थ, कानुन वा सङ्घीय मामिला मन्त्रालयको राय–परामर्शका लागि महिनौँ अड्किने गर्दछन् । गुणस्तर नघटाई राय–परामर्श तीव्र बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'राय–परामर्शको उद्देश्य वित्तीय र कानुनी त्रुटि रोक्नु हो, फाइल थन्क्याएर प्रशासनिक गति रोक्नु होइन ।',
      sections: [
        [
          '१. राय–परामर्श ढिलाइ हुनुका कारण',
          'प्रस्तावक मन्त्रालयले वित्तीय भार विश्लेषण र स्पष्ट कानुनी आधार नखुलाई अपूरो मस्यौदा पठाउनु र राय दिने निकायमा निश्चित समयसीमा र डिजिटल ट्र्याकिङ नहुनु मुख्य कमजोरी हुन् ।',
        ],
        [
          '२. समयबद्ध डिजिटल राय–परामर्श सुधार',
          'मस्यौदा पठाउनुअघि नै अनिवार्य वित्तीय प्रभाव र कानुनी तुलनात्मक तालिका (Checklist) पूरा गर्ने, ई–क्याबिनेट प्रणालीमा **१५ दिने राय समयसीमा** तोकी समयमै नटुङ्गिए मुख्यसचिवको सचिव बैठकमा स्वचालित एजेन्डा जाने र चिठी साटासाटको सट्टा संयुक्त मस्यौदा कार्यशाला गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अधूरो फाइल रोक्ने पूर्व–चेकलिस्ट र १५ दिने डिजिटल घडीले अन्तर–मन्त्रालय समन्वयलाई चुस्त बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed incomplete originating drafts and open-ended receiving queues.', 'अपूर्ण मस्यौदा र समयसीमाविहीन फाइल थन्काइ पहिचान गरिएको ।'],
      ['Proposed fiscal/legal checklists, 15-day e-Cabinet clock, and joint drafting workshops.', 'वित्तीय/कानुनी चेकलिस्ट, १५ दिने ई–क्याबिनेट घडी र संयुक्त कार्यशाला सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4078',
    subject: 'Regulatory Licensing Integrity',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Doing Business Reform Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Standardizing Statutory Licensing & Renewals: Ending Discretionary "Missing Document" Delays',
      question:
        'Citizens applying for industrial permits, pharmacy licenses, or vehicle renewals often face shifting unwritten requirements—asked for one more letter on every visit. How can agencies standardize licensing checklists fairly?',
      introduction:
        'Discretionary piecemeal objections (*Kagaz Pugena*) breed fatigue, queues, and rent-seeking across regulatory counters.',
      sections: [
        [
          '1. Locked Single-Pass Completeness Checklists',
          'Publish an exhaustive, legally locked Document Checklist per license type on portal and counter; mandate a **One-Time Deficiency Memo** within 3 working days listing EVERY missing item at once (prohibiting officers from inventing fresh objections on the second visit).',
        ],
        [
          '2. Risk-Tiered & Deemed-Approval Modernization',
          'Shift low-risk renewals from annual physical stamp queues to multi-year auto-renewals upon digital fee payment and self-declaration; enforce online status tracking with timestamped SLAs; and implement risk-based post-registration inspections rather than blocking honest startups upfront.',
        ],
      ],
      conclusion:
        'One-time deficiency memos, auto-renewals for low-risk trades, and transparent e-portals eliminate arbitrary licensing friction.',
    },
    ne: {
      title: 'सरकारी इजाजतपत्र (Licensing) र नवीकरणमा मानकीकरण: ‘कागज पुगेन’ भनी झुलाउने प्रवृत्ति अन्त्य',
      question:
        'उद्योग दर्ता, फार्मेसी इजाजत वा नवीकरणमा प्रत्येक पटक नयाँ कागजात मागेर सेवाग्राही झुलाउने गुनासो व्याप्त छ । इजाजत तथा नवीकरण प्रक्रियालाई मानकीकृत र अनुमानयोग्य बनाउने उपाय लेख्नुहोस् ।',
      introduction:
        'कागजपत्र सूचीमा अस्पष्टता र पटक–पटक फरक कैफियत देखाउने कार्यशैलीले सेवा लागत, ढिलासुस्ती र भ्रष्टाचार बढाउँछ ।',
      sections: [
        [
          '१. एकीकृत चेकलिस्ट र एकपटकमात्र कैफियत (One-Time Deficiency) नियम',
          'प्रत्येक सेवाका लागि आवश्यक कागजातको कानुनी रूपमा स्थिर चेकलिस्ट पोर्टल र काउन्टरमा राख्ने तथा फाइल दर्ता भएको ३ कार्यदिनभित्र नपुग सबै कागजात **एकैपटक लिखित रूपमा** माग गर्नुपर्ने (दोस्रो भेटमा नयाँ सर्त थप्न नपाइने) नियम लागु गरिनुपर्दछ ।',
        ],
        [
          '२. जोखिममा आधारित र स्वचालित नवीकरण सुधार',
          'कम जोखिमका व्यवसायमा वार्षिक भौतिक लाइनको सट्टा अनलाइन राजस्व र स्वघोषणामा बहु–वर्षीय स्वचालित नवीकरण, डिजिटल ट्र्याकिङ SLA र इजाजतपछिको जोखिम–आधारित अनुगमन प्रणाली अपनाइनुपर्दछ ।',
        ],
      ],
      conclusion:
        'एकपटक मात्र लिखित कैफियत नियम र अनलाइन स्वचालित नवीकरणले इजाजत प्रक्रियालाई पारदर्शी र व्यवसायमैत्री बनाउँछ ।',
    },
    rubric: [
      ['Proposed locked checklists and one-time written deficiency memos banning drip-feed objections.', 'स्थिर चेकलिस्ट र एकैपटक लिखित कैफियत नियम प्रस्तुत गरिएको ।'],
      ['Recommended multi-year online auto-renewals and risk-based post-approval checks.', 'बहु–वर्षीय अनलाइन नवीकरण र जोखिममा आधारित अनुगमन सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4079',
    subject: 'Sub-National Legal Drafting',
    marks: 5,
    sourceTitle: 'Constitution Art. 226 & Local Government Operation Act 2074 (Sec. 102)',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Legal Vetting of Municipal Bylaws (*Sthaniya Ain/Niyam*) Against Federal & Provincial Statutes',
      question:
        'Under Art. 226 and LGOA Sec. 102, 753 Local Assemblies enact local laws—yet many pass void bylaws exceeding Schedule-8 competence, imposing unconstitutional transit taxes, or copying model templates blindly. Design a practical local legal-vetting mechanism.',
      introduction:
        'Local legislative autonomy flourishes when municipalities draft enforceable bylaws tailored to local reality within constitutional guardrails.',
      sections: [
        [
          '1. Common Defects in Local Bylaws',
          'Copy-pasting MoFAGA model templates without local context, imposing criminal imprisonment (exclusively federal/court domain under Art. 57/Schedule-5), duplicating provincial taxes, or skipping Assembly *Bidhayika Samiti* public consultation.',
        ],
        [
          '2. Institutional Legal-Vetting Safeguards',
          'Pair a shared cluster Legal Officer across rural municipalities with Provincial Law Ministry helpdesks (advisory vetting—not top-down veto); mandate a Constitutional Competence & Harmonization Checklist prior to Assembly passage; and upload every enacted local law onto a unified searchable National Municipal Law Portal.',
        ],
      ],
      conclusion:
        'Advisory provincial legal helpdesks, cluster drafters, and public municipal law portals build constitutionally sound local legislation.',
    },
    ne: {
      title: 'स्थानीय तहका कानुन (ऐन/नियम) को संवैधानिक परीक्षण र प्राविधिक सहजीकरण',
      question:
        '७५३ स्थानीय तहले संविधानको धारा २२६ र स्थानीय सरकार सञ्चालन ऐन दफा १०२ बमोजिम बनाउने स्थानीय कानुनहरू कतिपय अवस्थामा संघीय–प्रादेशिक कानुनसँग बाझिने वा हचुवामा नक्कल गरिने समस्या छ । सुधार उपाय लेख्नुहोस् ।',
      introduction:
        'स्थानीय विधायिकी स्वायत्तताको सार्थकता संवैधानिक सीमाभित्र स्थानीय आवश्यकताअनुसार कार्यान्वयनयोग्य कानुन निर्माणमा निर्भर गर्दछ ।',
      sections: [
        [
          '१. स्थानीय कानुन निर्माणमा देखिने प्रमुख कमजोरी',
          'सङ्घीय मामिला मन्त्रालयको नमुना कानुन स्थानीय परिस्थिति नहेरी जस्ताको तस्तै सार्नु, अनुसूची–८ बाहिर गएर फौजदारी कैद/अधिकार क्षेत्र तोक्नु, दोहोरो कर राख्नु र विधायन समितिमा सरोकारवाला छलफल नहुनु मुख्य त्रुटि हुन् ।',
        ],
        [
          '२. व्यावहारिक कानुनी परीक्षण र सहजीकरण संयन्त्र',
          'साना गाउँपालिकामा क्लस्टर कानुनी सल्लाहकार व्यवस्था गर्ने, प्रदेश कानुन मन्त्रालयबाट हस्तक्षेप नगरी ‘सल्लाहकारी प्राविधिक हेल्पडेस्क’ उपलब्ध गराउने, सभाअघि संवैधानिक क्षेत्राधिकार चेकलिस्ट भर्ने र सबै स्थानीय कानुन एकीकृत डिजिटल पोर्टलमा प्रकाशन गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'क्लस्टर कानुनी विज्ञ, प्रदेश हेल्पडेस्क र एकीकृत डिजिटल अभिलेखले स्थानीय कानुनलाई संविधानसम्मत र गुणस्तरीय बनाउँछ ।',
    },
    rubric: [
      ['Diagnosed Schedule-8 overreach, criminal-penalty errors, and blind template copying.', 'अनुसूची–८ अतिक्रमण, कैद दण्ड र नमुना कानुन अन्धो नक्कल समस्या पहिचान गरिएको ।'],
      ['Proposed cluster legal officers, non-coercive provincial helpdesks, and central law portal.', 'क्लस्टर कानुनी सल्लाहकार, सल्लाहकारी प्रदेश हेल्पडेस्क र डिजिटल पोर्टल सुझाइएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4080',
    subject: 'Ombudsman & Oversight Response',
    marks: 5,
    sourceTitle: 'CIAA Act 2048 & National Human Rights Commission Act 2068',
    sourcePath: CORR_PDF,
    en: {
      title: 'Responding Professionally & Promptly to CIAA, NHRC & Vigilance Center Show-Cause Notices',
      question:
        'Delaying files or submitting evasive explanations when CIAA, NHRC, or the National Vigilance Center seeks clarification escalates routine inquiries into personal obstruction penalties. Outline a disciplined oversight response SOP.',
      introduction:
        'Cooperating promptly with independent constitutional watchdogs separates honest administrative errors from willful concealment.',
      sections: [
        [
          '1. Immediate File Freeze & Certified Submission SOP',
          'Never alter, backdate, or destroy any queried record upon receiving a CIAA/NHRC/NVC notice (tampering constitutes an independent offense); immediately secure, paginate, and certify photocopy bundles with an internal custodian receipt, logging exact receipt and dispatch timestamps.',
        ],
        [
          '2. Objective Factual Briefs & Systemic Corrective Action',
          'Submit precise factual chronologies backed by exact *Tippani*, contract clauses, and lab/measurement logs within the stated deadline (seeking written extension honestly only if archival retrieval warrants it), and act proactively on systemic CIAA *Sujhav* or NHRC recommendations rather than defending broken procedures.',
        ],
      ],
      conclusion:
        'Zero-tamper evidence preservation, prompt factual replies, and proactive system fixes uphold institutional integrity before oversight bodies.',
    },
    ne: {
      title: 'अख्तियार, मानव अधिकार आयोग र सतर्कता केन्द्रको पत्राचार तथा छानबिनमा जवाफदेही कार्यविधि',
      question:
        'अख्तियार दुरुपयोग अनुसन्धान आयोग, राष्ट्रिय मानव अधिकार आयोग वा सतर्कता केन्द्रबाट स्पष्टीकरण/कागजात माग हुँदा ढिलाइ गर्ने वा टालटुले जवाफ पठाउने प्रवृत्ति जोखिमपूर्ण हुन्छ । संवैधानिक निकायको पत्राचार सम्बोधन कार्यविधि लेख्नुहोस् ।',
      introduction:
        'स्वतन्त्र निगरानी निकायसँगको पारदर्शी र समयबद्ध सहकार्यले असल नियतको प्रशासनिक त्रुटि र बदनियतपूर्ण ढाकछोपबीच स्पष्ट रेखा कोर्दछ ।',
      sections: [
        [
          '१. अभिलेख सुरक्षा र प्रमाणित कागजात पेसी कार्यविधि',
          'निगरानी निकायको पत्र प्राप्त हुनासाथ सम्बन्धित सक्कल मिसिल तत्काल सुरक्षित (Freeze) गरी पाना क्रमाङ्कनसहित प्रमाणित प्रतिलिपि पठाउनुपर्दछ—कागजात सच्याउने, मिति सार्ने वा लुकाउने कार्य आफैँमा छुट्टै अपराध ठहरिन्छ ।',
        ],
        [
          '२. वस्तुपरक लिखित स्पष्टीकरण र प्रणालीगत सुधार',
          'तथ्यपूर्ण समयरेखा, कानुनी दफा र प्राविधिक परीक्षण प्रमाणसहित तोकिएको समयसीमाभित्रै स्पष्ट जवाफ पेस गर्ने तथा आयोगका प्रणालीगत सुधार सुझावलाई प्रतिरक्षात्मक नभई संस्थागत सुधारका रूपमा तत्काल लागु गरिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'अभिलेखको निश्छल सुरक्षा, समयबद्ध तथ्यपूर्ण जवाफ र प्रणालीगत सुधारले संस्थागत विश्वसनीयता र इमानदार कर्मचारीको रक्षा गर्दछ ।',
    },
    rubric: [
      ['Mandated immediate original-file preservation against tampering/backdating plus pagination.', 'मिसिल सुरक्षित राख्ने, सच्याउन/लुकाउन नपाइने र पाना क्रमाङ्कन नियम लेखिएको ।'],
      ['Stressed deadline-bound evidence briefs and constructive adoption of systemic recommendations.', 'समयबद्ध प्रमाणिक जवाफ र प्रणालीगत सुधार सुझाव कार्यान्वयन समेटिएको ।'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4081',
    subject: 'Committee Governance & Action Tracking',
    marks: 5,
    sourceTitle: 'Good Governance Act 2064 & Office Operation Standards',
    sourcePath: GG_PDF,
    en: {
      title: 'Writing Enforceable Meeting Minutes (*Baithak Pustika*) & Action-Tracker Accountability',
      question:
        'Nepalese ministries and local executives hold endless meetings whose vague minutes ("to coordinate appropriately") produce zero follow-through. Design a results-based Minutes and Action-Tracker discipline.',
      introduction:
        'Meetings consume expensive leadership hours; without assigned owners and deadlines inside the minutes, decisions evaporate before the room clears.',
      sections: [
        [
          '1. Converting Vague Consensus Into Binding Decisions',
          'Circulate concise decision-brief agendas 48 hours ahead; draft resolutions on the spot avoiding passive ambiguity—specifying **Who** (named designation), **What** (quantified deliverable/legal action), **By When** (exact BS/AD date), and **Budget/Authority Source**—collecting attendee signatures at meeting close rather than chasing desks weeks later.',
        ],
        [
          '2. Action-Tracker Audit at Next Meeting',
          'Open every recurring committee session by reviewing an Action-Taken Matrix (Green/Amber/Red) of prior minutes first, escalating stalled inter-agency items cleanly rather than re-debating identical problems.',
        ],
      ],
      conclusion:
        'Owner-tagged minutes signed at table close plus mandatory prior-action reviews turn meetings from talk shops into execution engines.',
    },
    ne: {
      title: 'प्रभावकारी बैठक व्यवस्थापन, निर्णय पुस्तिका (Baithak Pustika) र कार्यान्वयन अनुगमन',
      question:
        'सरकारी कार्यालयमा थुप्रै बैठक बसे पनि ‘आवश्यक समन्वय गर्ने’ जस्ता अस्पष्ट निर्णयले कार्यान्वयन शून्य हुने गरेको छ । नतिजामुखी बैठक माइन्युट र कार्यप्रगति ट्र्याकिङ प्रणाली लेख्नुहोस् ।',
      introduction:
        'स्पष्ट जिम्मेवारी र समयसीमा नतोकिएको निर्णय पुस्तिका केवल चिया–खाजा खर्चको प्रमाण मात्र बन्दछ ।',
      sections: [
        [
          '१. स्पष्ट र कार्यान्वयनयोग्य निर्णय लेखन नियम',
          'बैठकभन्दा ४८ घण्टाअगावै एजेन्डा पठाउने; निर्णयमा ‘गर्ने/गराउने’ जस्ता गोलमटोल भाषा त्यागी **कसले** (पद/निकाय), **के** (ठोस कार्य), **कहिलेसम्म** (निश्चित मिति) र **बजेट/कानुनी आधार** स्पष्ट लेखी बैठकको अन्त्यमै हस्ताक्षर प्रमाणित गरिनुपर्दछ ।',
        ],
        [
          '२. निर्णय कार्यान्वयन ट्र्याकर (Action Tracker) अभ्यास',
          'हरेक नयाँ बैठकको पहिलो एजेन्डा अघिल्ला निर्णयको कार्यान्वयन समीक्षा (सम्पन्न/जारी/अड्किएको) राखी अड्किएका विषय माथिल्लो तहमा पठाउने पद्धति बसालिनुपर्दछ ।',
        ],
      ],
      conclusion:
        'जिम्मेवार व्यक्ति–मिति तोकिएको तत्काल हस्ताक्षरित माइन्युट र अघिल्ला निर्णयको नियमित समीक्षाले बैठकलाई परिणाममुखी बनाउँछ ।',
    },
    rubric: [
      ['Mandated 48-hour agendas, Who/What/When/Budget specificity, and table-close signatures.', '४८ घण्टे एजेन्डा, को–के–कहिले–बजेट स्पष्टता र तत्काल हस्ताक्षर नियम लेखिएको ।'],
      ['Included recurring opening review of Action-Taken Matrix for prior decisions.', 'अघिल्ला निर्णयको कार्यान्वयन समीक्षा तालिका पहिलो एजेन्डा बनाउने उपाय समेटिएको ।'],
    ],
  }),
];
