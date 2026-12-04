import { p4Q } from './writtenFactory';
import type { WrittenQuestion } from './types';

const FIN_PDF = '/materials/public-procurement-fiscal-act.pdf';
const GG_PDF = '/materials/good-governance-act-2064.pdf';
const CORR_PDF = '/materials/corruption-prevention-act-2059.pdf';
const LGOA_PDF = '/materials/local-government-operation-act-2074.pdf';
const CSA_PDF = '/materials/civil-service-act-2049.pdf';
const CONST_PDF = '/materials/constitution-of-nepal-2072.pdf';
const HERITAGE_PDF = '/materials/nepal-parichaya-culture-heritage.pdf';
const GEO_PDF = '/materials/nepal-parichaya-geography.pdf';

export const PAPER_4_BATCH_N_QUESTIONS: WrittenQuestion[] = [
  p4Q({
    id: 'PSC-WR-4416',
    questionType: 'Case Study',
    subject: 'Emergency Procurement Case Analysis',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 66 & Rules — Emergency Procurement',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Emergency Cholera Cold-Box Procurement Under Cartel Price Pressure',
      question:
        'Following a sudden monsoon cholera outbreak across three riverine wards, the District Health Office needs 120 vaccine/ORS cold-boxes urgently within 48 hours. Under Section 66 emergency rules, only one local supplier offers delivery within 48 hours—but quotes 45% above last year’s provincial framework rate. As Health Office Chief, analyze the legal, ethical, and operational course of action.',
      introduction:
        'Emergency Section 66 flexibility unlocks speed to save lives, yet does not authorize passive acceptance of exploitative crisis profiteering.',
      sections: [
        [
          '1. Conflict & Statutory Risk Diagnosis',
          '**Life-Safety Urgency vs Treasury Stewardship**: Delaying 15 days for open bidding costs human lives, whereas signing a 45%-inflated monopoly quote blindly invites OAG *Beruju* and CIAA inquiry under Section 66 abuse.',
        ],
        [
          '2. Structured Action Plan',
          '**Parallel Rapid Market Sounding (6-Hour Window)**: Immediately telephone-poll neighboring Provincial Health Logistics Depots (for inter-office emergency borrowing first) and 3+ pre-qualified national importers simultaneously to break the local monopoly.',
          '**Split Emergency Order + Audited Cost Benchmark**: Procure *only* the minimum 48-hour immediate threshold (e.g., 35 boxes) at negotiated NOC/framework-benchmarked pricing backed by a written Price-Reasonableness Memo signed jointly with DTCO/CDO observers, while floating an accelerated sealed tender for the balance.',
          '**Post-Emergency 15-Day Disclosure**: Publish itemized unit rates and depot borrowing records on the district portal transparently.',
        ],
      ],
      conclusion:
        'Depot borrowing, minimum-quantity split buying, and verified regional price benchmarks save lives cleanly without rewarding crisis gouging.',
    },
    ne: {
      title: 'घटना अध्ययन: हैजा महामारीका बेला खरिद ऐन दफा ६६ र कार्टेल महँगो दरको व्यवस्थापन',
      question:
        'तीन वटा तटीय वडामा अचानक हैजा फैलिएपछि स्वास्थ्य कार्यालयलाई ४८ घण्टाभित्र १२० थान कोल्ड-बक्स आवश्यक परेको छ । दफा ६६ अन्तर्गत तत्काल दिन सक्ने एउटै स्थानीय आपूर्तिकर्ताले गत वर्षको दरभन्दा ४५ प्रतिशत महँगो मूल्य मागेको छ । कार्यालय प्रमुखका रूपमा कानुनी तथा व्यावहारिक निर्णय प्रक्रिया विश्लेषण गर्नुहोस् ।',
      introduction:
        'विपद्कालीन दफा ६६ ले जीवनरक्षाका लागि छिटो खरिदको बाटो खोल्छ, तर संकटको मौकामा हुने अस्वाभाविक मूल्य शोषण स्वीकार गर्ने छुट दिँदैन ।',
      sections: [
        [
          '१. द्वन्द्व र कानुनी जोखिम विश्लेषण',
          '**मानवीय हतारो र वित्तीय मितव्ययिता**: १५ दिन नियमित बोलपत्र कुर्दा ज्यान जाने जोखिम छ भने ४५ प्रतिशत महँगो दर स्वीकार गर्दा महालेखा बेरुजु र अख्तियार छानबिनको खतरा हुन्छ ।',
        ],
        [
          '२. चरणबद्ध समाधान कार्ययोजना',
          '**६-घण्टे अन्तर-निकाय सापटी र राष्ट्रिय दर सोधपुछ**: पहिले प्रादेशिक स्वास्थ्य आपूर्ति गोदामबाट आकस्मिक सापटी माग्दै एकैसाथ ३ भन्दा बढी राष्ट्रिय आपूर्तिकर्तासँग कोटेसन बुझेर स्थानीय एकाधिकार तोड्नुपर्छ ।',
          '**न्यूनतम तत्काल खरिद र बाँकीमा द्रुत प्रतिस्पर्धा**: ४८ घण्टालाई अपरिहार्य न्यूनतम परिमाण (जस्तै: ३५ थान) मात्र प्रजिअ र कोलेनिका प्रतिनिधिको रोहवरमा दर मोलमोलाइ गरी किनेर बाँकीका लागि छोटो अवधिको प्रतिस्पर्धा गर्नुपर्छ ।',
          '**१५ दिनभित्र सार्वजनिक अभिलेख**: संकटकालीन खरिदको औचित्य र दर तुलना कार्यालयको वेबसाइटमा सार्वजनिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सापटी खोजी, न्यूनतम तत्काल खरिद विभाजन र बहुपक्षीय दर तुलनाले जीवनरक्षा र सार्वजनिक कोष दुवैको रक्षा गर्छ ।',
    },
    rubric: [
      ['Breaks local cartel by sourcing provincial reserve stock and national quotes', 'प्रदेश भण्डार सापटी र राष्ट्रिय दर बुझेर स्थानीय सिन्डिकेट तोडेको'],
      ['Limits emergency direct buy to immediate 48-hour minimum quantity under PPA Sec. 66', 'तत्काल ४८ घण्टाको न्यूनतम परिमाण मात्र खरिद ऐन दफा ६६ बमोजिम किनेको'],
      ['Publishes justification and rate-comparison minutes within 15 days', 'खरिद औचित्य र दर तुलना मुचुल्का १५ दिनभित्र सार्वजनिक गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4417',
    questionType: 'Case Study',
    subject: 'Fiscal Discipline & Treasury Ethics',
    marks: 10,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Act 2076 Sec. 24–27',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Ashadh 28 Pressure to Prepay Undelivered Solar Streetlights to Prevent Grant Lapse',
      question:
        'On Ashadh 28, two days before fiscal year-end, the Municipal Mayor and Ward Chairs instruct the Chief Administrative Officer (CAO) and Accounts Chief to release full Rs. 85 lakh payment for solar streetlights that are still stuck at Birgunj Customs—arguing the conditional provincial grant will otherwise lapse. What should the CAO and Accounts Chief do?',
      introduction:
        'Fiscal year-end "grant-lapse panic" is Nepal’s primary driver of fictitious *Dakhila* vouchers and criminal misappropriation.',
      sections: [
        [
          '1. Statutory Violations Identified',
          '**Prohibition Against Advance Payment Without Physical Receipt**: Signing fake store acceptance (*Dakhila*) or paying unverified bills inside FPFAA 2076 violates Section 24 and constitutes document forgery (*Likhat Kirte*) and corruption under Act 2059.',
        ],
        [
          '2. Lawful Course of Action',
          '**Issue Written Statutory Refusal Note**: Record a clear respectful written memo to the Executive explaining that TSA/SuTRA locks prohibit paying goods not physically inspected at the municipal store.',
          '**Honest Account Closure & Re-Appropriation Protocol**: Surrender unspent conditional funds lawfully back into the Treasury while submitting a documented carryover/re-budgeting request to the Province citing customs transit documentation.',
          '**Protect Supplier Contract Timeline via Force-Majeure/Extension Rules**: Process an appropriate contractual delivery extension rather than falsifying store ledgers.',
        ],
      ],
      conclusion:
        'Standing firm against fake Ashadh 28 *Dakhila* entries protects officers from criminal prosecution and preserves treasury integrity.',
    },
    ne: {
      title: 'घटना अध्ययन: असार २८ मा भन्सारमै अड्किएको सोलार बत्तीको भुक्तानी ‘फ्रिज जोगाउन’ निकासा गर्ने दबाब',
      question:
        'आर्थिक वर्ष सकिन दुई दिन बाँकी छँदा नगरप्रमुखले वीरगन्ज भन्सारमै अड्किएको रु. ८५ लाखको सोलार बत्तीको पूरा भुक्तानी असार २८ मै दिन अन्यथा सशर्त अनुदान फ्रिज हुने भन्दै प्रमुख प्रशासकीय अधिकृत र लेखा प्रमुखलाई दबाब दिनुभएको छ । के निर्णय लिनुहुन्छ ?',
      introduction:
        '‘बजेट फ्रिज हुने’ डर देखाएर असार मसान्तमा सामान नआउँदै गरिने भुक्तानी नक्कली दाखिला र भ्रष्टाचारको प्रमुख जड हो ।',
      sections: [
        [
          '१. कानुनी उल्लङ्घन पहिचान',
          '**भौतिक दाखिलाबिना भुक्तानी निषेध**: मालसामान स्टोरमा प्राप्त भई प्राविधिक जाँचपास नभई भुक्तानी दिनु आर्थिक कार्यविधि ऐन २०७६ को उल्लङ्घन, सरकारी लिखत कीर्ते र भ्रष्टाचार निवारण ऐनबमोजिम फौजदारी कसुर ठहरिन्छ ।',
        ],
        [
          '२. कानुनसम्मत कार्यदिशा',
          '**लिखित कानुनी असहमति टिप्पणी**: नगरप्रमुखसमक्ष शिष्ट तर स्पष्ट लिखित टिप्पणी पेश गरी भौतिक प्राप्तिबिना सूत्र (SuTRA) बाट भुक्तानी दिन कानुनले नमिल्ने जानकारी गराउनुपर्छ ।',
          '**इमानदार फिर्ता र आगामी वर्ष पुनः विनियोजन**: खर्च नभएको अनुदान नियमसंगत रूपमा प्रदेश कोषमा फिर्ता पठाई भन्सार अवरोधको प्रमाणसहित आगामी वर्ष पुनः बजेट माग गर्नुपर्छ ।',
          '**ठेक्का म्याद थप व्यवस्थापन**: नक्कली बिल पास गर्नुको सट्टा आपूर्तिकर्तालाई नियमबमोजिम म्याद थप प्रक्रियामा लैजानुपर्छ ।',
        ],
      ],
      conclusion:
        'असार मसान्तको नक्कली दाखिला दबाब अस्वीकार गरी कानुनी बाटो रोज्नु नै प्रशासकको व्यावसायिक सुरक्षा र वित्तीय अनुशासन हो ।',
    },
    rubric: [
      ['Refuses payment for undelivered goods under Financial Procedures Act Sec. 24–27', 'सामान दाखिला नभई भुक्तानी दिन आर्थिक कार्यविधि ऐन दफा २४–२७ बमोजिम अस्वीकार गरेको'],
      ['Distinguishes legitimate budgetary surrender from unlawful fake Kaam Sampanna', 'बजेट फ्रिज हुनु र नक्कली कार्य-सम्पन्न बनाई भुक्तानी गर्नु बीचको कानुनी भेद देखाएको'],
      ['Issues formal treasury dissent and triggers customs verification/carry-over notice', 'लिखित कोष असहमति र भन्सार जाँच वा बहुवर्षीय दायित्व सार्ने प्रक्रिया अपनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4418',
    questionType: 'Case Study',
    subject: 'Public Hospital Governance',
    marks: 10,
    sourceTitle: 'Hospital Pharmacy Operation Guidelines 2072 & Supreme Court Directives',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Hospital Development Committee Pressured to Retain Private Commercial Pharmacy Inside Campus',
      question:
        'Supreme Court orders and Ministry directives mandate every public hospital to operate an in-house subsidized hospital pharmacy, yet local politicians on the Hospital Development Committee push to renew a lucrative private medical shop lease inside the Emergency block—claiming the public pharmacy lacks stock. Resolve this governance conflict.',
      introduction:
        'Private commercial pharmacies inside public hospital gates routinely steer indigent patients away from free essential drugs toward expensive branded alternatives.',
      sections: [
        [
          '1. Core Policy & Ethical Conflicts',
          '**Contempt of Court Risk & Conflict of Interest**: Renewing a private lease inside public hospital premises contravenes binding Supreme Court directives and signals improper commercial patronage.',
        ],
        [
          '2. Actionable Execution Strategy',
          '**Enforce Mandatory Lease Non-Renewal Notice**: Issue a formal written legal compliance brief citing Supreme Court directives and Ministry Circulars to end the private shop’s campus lease upon expiration cleanly.',
          '**Fix In-House Pharmacy Revolving-Fund Stockouts**: Solve the underlying excuse immediately—use the hospital’s dedicated Hospital Pharmacy Revolving Fund (*Ghumti Kosh*) with framework rate contracts and barcode inventory alerts so 98 essential medicines stay stocked 24/7 at fair wholesale-plus-capped prices.',
          '**Audit Physician Prescription Patterns**: Enforce generic-name prescribing inside OPD clinics so doctors stop steering patients outside.',
        ],
      ],
      conclusion:
        'Fixing revolving-fund procurement while terminating private campus leases fulfills both judicial mandates and indigent patient rights.',
    },
    ne: {
      title: 'घटना अध्ययन: सरकारी अस्पताल परिसरभित्रै निजी औषधि पसलको ठेक्का निरन्तरता दिने राजनीतिक दबाब',
      question:
        'सर्वोच्च अदालत र स्वास्थ्य मन्त्रालयको निर्देशनले अस्पताल आफैँले सहुलियत फार्मेसी चलाउनुपर्ने भने पनि अस्पताल विकास समितिका पदाधिकारीले सरकारी फार्मेसीमा औषधि नभएको बहाना बनाई आकस्मिक कक्षछेउकै निजी मेडिकल पसलको भाडा नवीकरण गर्न दबाब दिएका छन् । समाधान प्रस्तुत गर्नुहोस् ।',
      introduction:
        'अस्पताल परिसरभित्र निजी फार्मेसी राख्दा विपन्न बिरामीलाई निःशुल्क वा सस्तो औषधिबाट वञ्चित गरी महँगा ब्रान्डेड औषधि भिडाइने स्वार्थ-द्वन्द्व सिर्जना हुन्छ ।',
      sections: [
        [
          '१. कानुनी र नैतिक द्वन्द्व',
          '**अदालतको अवहेलना र स्वार्थ-द्वन्द्व**: सरकारी अस्पतालभित्र निजी फार्मेसी चलाउनु सर्वोच्च अदालतको आदेशविपरीत तथा जनस्वास्थ्य सेवामाथिको व्यापारिक कब्जा हो ।',
        ],
        [
          '२. व्यावहारिक सुधार कार्ययोजना',
          '**निजी ठेक्का अनिवार्य अन्त्य**: विकास समितिलाई अदालत र मन्त्रालयको बाध्यकारी परिपत्र लिखित रूपमा राखी म्याद सकिनासाथ निजी पसलको सम्झौता नवीकरण नगर्ने निर्णय लिनुपर्छ ।',
          '**अस्पताल फार्मेसी घुम्ती कोष सुदृढीकरण**: औषधि अभावको बहाना समाप्त पार्न फार्मेसीको घुम्ती कोष र फ्रेमवर्क दर सम्झौतामार्फत ९८ प्रकारका अत्यावश्यक औषधि २४ घण्टै उपलब्ध गराउनुपर्छ ।',
          '**जेनेरिक प्रेस्क्रिप्सन लेखापरीक्षण**: चिकित्सकले ओपिडीमा महँगो ब्रान्ड नलेखी जेनेरिक नाममै औषधि लेख्ने नियम कडाइ गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'घुम्ती कोष सुदृढीकरणसँगै निजी फार्मेसीको परिसर बहाल हटाउँदा अदालतको सम्मान र बिरामीको सस्तो उपचार हक दुवै पूरा हुन्छ ।',
    },
    rubric: [
      ['Enforces open pharmacy operation and bans third-party subletting or lockouts', 'सरकारी अस्पताल फार्मेसी निर्देशिकाअनुसार खुला प्रतिस्पर्धा र निजी तालाबन्दी रोकेको'],
      ['Maintains essential medicine continuity through emergency provincial pharmacy supply', 'आकस्मिक प्रदेश आपूर्तिबाट अस्पताल बिरामीलाई निःशुल्क/सुपथ औषधि निरन्तर राखेको'],
      ['Executes peaceful police-witnessed premises recovery and blacklist action', 'प्रहरी रोहवरमा कक्ष खाली गराई दोषी ठेकेदारमाथि कालोसूची कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4419',
    questionType: 'Case Study',
    subject: 'Conflict of Interest & Local Procurement',
    marks: 10,
    sourceTitle: 'Corruption Prevention Act 2059 & LGOA 2074 Upabhokta Samiti Rules',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Discovering Sister-in-Law’s Firm Hired as Machine Sub-Contractor by *Upabhokta Samiti*',
      question:
        'While reviewing a Rs. 28 lakh irrigation intake executed by a local Users’ Committee (*Upabhokta Samiti*), the Municipal Accounts Officer notices that the Rs. 11 lakh excavator rental invoice comes from a heavy-equipment firm owned by the Municipal Engineer’s sister-in-law (*Buhari/Sali*). How should the CAO handle verification and payment?',
      introduction:
        'Even where an *Upabhokta Samiti* sits between the office and an equipment supplier, concealed relative commercial deals destroy procurement impartiality.',
      sections: [
        [
          '1. Integrity & Rules Breach Assessment',
          '**Heavy-Equipment Rule Violation + Conflict of Interest**: Under LGOA/PPMO *Upabhokta Samiti* rules, Users’ Committees are barred from deploying heavy machinery/contractors beyond strict technical exceptions—and an Engineer certifying measurement books (*Naapi Kitab*) for his own close relative’s rented excavator breaches Conflict-of-Interest and Prevention of Corruption norms.',
        ],
        [
          '2. Decisive Administrative Remedy',
          '**Freeze Invoice & Recuse Engineer Immediately**: Halt payment on the machine-rental portion and immediately remove the Engineer from technical measurement supervision.',
          '**Independent Third-Party Measurement & Rate Audit**: Assign an uninvolved District/Provincial Engineer to inspect physical site quality, verify whether heavy machine deployment held prior Assembly/Executive technical clearance, and cap machine hours strictly at district-approved norms.',
          '**Disciplinary Referral on Non-Disclosure**: File a formal explanation inquiry against the Engineer for failing to declare his familial link beforehand.',
        ],
      ],
      conclusion:
        'Immediate Engineer recusal, independent measurement re-verification, and non-disclosure inquiry preserve *Upabhokta Samiti* accountability.',
    },
    ne: {
      title: 'घटना अध्ययन: उपभोक्ता समितिको काममा पालिका इन्जिनियरकै नातेदारको डोजर प्रयोग भएको खुलासा',
      question:
        'रु. २८ लाखको सिँचाइ इन्टेक उपभोक्ता समितिको बिल जाँच्दा रु. ११ लाखको स्काभेटर भाडा बिल पालिकाकै इन्जिनियरको नजिकको नातेदार (बुहारी/साली) को फर्मबाट आएको लेखा अधिकृतले पत्ता लगायो । प्रमुख प्रशासकीय अधिकृतले के कदम चाल्नुपर्छ ?',
      introduction:
        'उपभोक्ता समितिको आडमा कर्मचारीकै नातेदारको मेसिन प्रयोग हुनु र त्यही कर्मचारीले नापी किताब प्रमाणित गर्नु गम्भीर स्वार्थ-द्वन्द्व र नियम उल्लङ्घन हो ।',
      sections: [
        [
          '१. नियम र नैतिकताको उल्लङ्घन पहिचान',
          '**हेभी मेसिन नियम र स्वार्थ-द्वन्द्व**: उपभोक्ता समितिबाट ठेकेदार वा हेभी मेसिन प्रयोग गर्न नपाइने प्रावधान तथा नातेदार संलग्न फर्मको काम सोही इन्जिनियरले नापजाँच गर्नु भ्रष्टाचार निवारण र सुशासन ऐनविपरीत हो ।',
        ],
        [
          '२. तत्काल प्रशासनिक उपचार',
          '**भुक्तानी रोक्का र इन्जिनियर अलग्याइ**: मेसिन भाडासम्बन्धी भुक्तानी तुरुन्त रोकी सम्बन्धित इन्जिनियरलाई नापजाँच र मूल्याङ्कन प्रक्रियाबाट अलग गर्नुपर्छ ।',
          '**स्वतन्त्र प्राविधिक पुनःनापजाँच**: अन्य तटस्थ प्राविधिकबाट निर्माणको गुणस्तर, पूर्वस्वीकृत मेसिन आवश्यकता र जिल्ला दररेटअनुसार वास्तविक कामको पुनः मूल्याङ्कन गराउनुपर्छ ।',
          '**स्पष्टीकरण र विभागीय कारबाही**: स्वार्थ-द्वन्द्व घोषणा नगरी नापजाँच गरेकोमा इन्जिनियरसँग स्पष्टीकरण लिई विभागीय कारबाही अघि बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'इन्जिनियरलाई अलग राखी स्वतन्त्र पुनःनापजाँच र स्पष्टीकरण कारबाही गर्नाले उपभोक्ता समिति प्रणालीको दुरुपयोग रोकिन्छ ।',
    },
    rubric: [
      ['Declares conflict of interest under PPA Sec. 62 and Good Governance Act Sec. 18', 'खरिद ऐन दफा ६२ र सुशासन ऐन दफा १८ बमोजिम स्वार्थको द्वन्द्व घोषणा गरेको'],
      ['Prohibits heavy machinery subcontracting inside labor-intensive Upabhokta Samiti works', 'श्रममूलक उपभोक्ता समिति कार्यमा नातेदारको मेसिन र ठेक्का प्रवेश रोकेको'],
      ['Reassigns supervision/measurement verification to independent Palika technical officers', 'नापजाँच र प्राविधिक मूल्याङ्कन निष्पक्ष वैकल्पिक प्राविधिकलाई सुम्पेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4420',
    questionType: 'Case Study',
    subject: 'Customs & Diplomatic Law Dilemma',
    marks: 10,
    sourceTitle: 'Vienna Convention on Diplomatic Relations Art. 27 & 36 & Customs Act 2064',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Customs Officer Pressured Over Unsealed Crates Claimed as "Diplomatic Bag" by Honorary Consul',
      question:
        'At Tribhuvan Airport Cargo Customs, a local driver for an Honorary Consul arrives to collect six heavy unmarked wooden crates claiming "Diplomatic Bag Immunity" without MOFA customs exemption letters or official diplomatic seals—insisting urgent VIP pressure forbids scanning. What must the Customs Officer do?',
      introduction:
        'Confusing *Honorary Consuls* with career diplomats or bypassing Vienna Convention seal requirements opens dangerous smuggling loopholes.',
      sections: [
        [
          '1. Legal Distinctions Under Vienna Conventions',
          '**Article 27 Seal Requirement & Honorary Consul Limits**: Genuine Diplomatic Bags (VCDR Art. 27) must bear visible external official Ministry/Embassy seals and contain strictly diplomatic documents/articles for official use. Moreover, under the Vienna Convention on Consular Relations (Art. 58/62), **Honorary Consuls do NOT enjoy unrestricted personal/cargo diplomatic immunity** for ordinary commercial imports.',
        ],
        [
          '2. Lawful Border Protocol',
          '**Polite Holding & Non-Invasive X-Ray Check**: Courteously halt immediate exit without damaging seals, explaining standard Customs Act requirements while verifying MOFA Protocol Division authorization.',
          '**Joint MOFA-Verified Inspection**: Under Section 50/VCCR Art. 50(3) procedures, require a formal MOFA Protocol verification; if unsealed/unauthorized cargo lacks diplomatic status, conduct transparent X-ray and physical examination in the presence of consignee representative and Police/Customs witnesses.',
        ],
      ],
      conclusion:
        'Enforcing visible VCDR seal rules and checking MOFA status respects true diplomacy while blocking Honorary Consul smuggling abuse.',
    },
    ne: {
      title: 'घटना अध्ययन: मानार्थ वाणिज्यदूतका नाममा सिलबन्दी नभएका बाकस ‘कूटनीतिक थैली’ भन्दै भन्सार छुट माग',
      question:
        'विमानस्थल भन्सारमा एक मानार्थ वाणिज्यदूत (Honorary Consul) का चालकले आधिकारिक कूटनीतिक सिल वा परराष्ट्र मन्त्रालयको छुट पत्रबिनाका छ वटा ठूला काठका बाकस ‘कूटनीतिक थैली’ भएकाले स्क्यान नगरी छोड्न दबाब दिन्छन् । भन्सार अधिकृतले के गर्नुपर्छ ?',
      introduction:
        'भियना अभिसन्धिअनुसार वास्तविक कूटनीतिक थैलीको विशेषाधिकार र मानार्थ वाणिज्यदूतको सीमित सुविधाबीच स्पष्ट कानुनी भिन्नता छ ।',
      sections: [
        [
          '१. भियना अभिसन्धिअन्तर्गत कानुनी स्पष्टता',
          '**धारा २७ र मानार्थ वाणिज्यदूतको सीमा**: वास्तविक कूटनीतिक थैलीमा बाहिरै देखिने सरकारी सिल र कूटनीतिक कागजात चिह्न हुनैपर्छ । भियना कन्सुलर अभिसन्धिअनुसार स्थानीय मानार्थ वाणिज्यदूतले व्यक्तिगत वा सामान्य व्यापारिक आयातमा असीमित भन्सार उन्मुक्ति पाउँदैनन् ।',
        ],
        [
          '२. नाकामा अपनाउने कूटनीतिक तथा भन्सार कार्यविधि',
          '**शिष्टाचारपूर्वक रोक्का र परराष्ट्र रुजु**: बाकस नतोडी शिष्ट भाषामा भन्सार प्रक्रिया बुझाउँदै तत्काल परराष्ट्र मन्त्रालयको शिष्टाचार महाशाखासँग कूटनीतिक दर्जा र छुट पत्रबारे रुजु गर्नुपर्छ ।',
          '**प्रतिनिधिको रोहवरमा एक्स-रे तथा भौतिक जाँच**: परराष्ट्रबाट आधिकारिक कूटनीतिक थैली प्रमाणित नभएमा प्रतिनिधि र साक्षीको उपस्थितिमा एक्स-रे तथा भौतिक जाँचपास गरी नियमानुसार भन्सार प्रक्रिया चलाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'भियना अभिसन्धिको सिल नियम र परराष्ट्र रुजु पालनाले साँचो कूटनीतिक मर्यादा जोगाउँदै भन्सार तस्करी रोक्छ ।',
    },
    rubric: [
      ['Applies Vienna Convention Art. 27 & Art. 58 separating career pouches from honorary parcels', 'भियना महासन्धि धारा २७ र ५८ अनुसार अवैतनिक र स्थायी कूटनीतिक थैली छुट्याएको'],
      ['Demands MoFA/Consular verification and non-intrusive X-ray screening in witness presence', 'परराष्ट्र प्रमाणीकरण र साक्षी रोहवरमा एक्स-रे स्क्रिनिङ तथा भन्सार जाँच गराएको'],
      ['Preserves diplomatic courtesy while enforcing anti-smuggling customs seizure rules', 'कूटनीतिक मर्यादा जोगाई गैरकानुनी मालसामानमा भन्सार जफत प्रक्रिया चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4421',
    questionType: 'Case Study',
    subject: 'VAT Refund & Forensic Tax Audit',
    marks: 10,
    sourceTitle: 'Value Added Tax Act 2052 Sec. 17 & 24 — Bogus Input Credit',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: VAT Refund Auditor Finding Exporter’s Key Supplier Dissolved Two Days After Crore Invoice',
      question:
        'A garment exporter submits a statutory Rs. 45 lakh zero-rated VAT refund claim complete with customs export declarations, yet cross-checking CBMS shows its top raw-fabric supplier filed zero VAT returns and deregistered two days after issuing Rs. 3.2 crore in purchase bills. Decide the legal and audit pathway.',
      introduction:
        'Zero-rated export relief encourages foreign exchange earnings, but treasury refunds cannot cash out fictitious upstream VAT credits never paid to the state.',
      sections: [
        [
          '1. Fraud & Verification Diagnosis',
          '**Missing-Trader Credit Risk vs Genuine Export**: Even though the physical export exited customs, paying input VAT refunds on bills issued by a vanished "Missing Trader" drains the Consolidated Fund.',
        ],
        [
          '2. Statutory Audit Action Steps',
          '**Segregate Undisputed vs Tainted Invoices**: Process undisputed legitimate utility/verified vendor VAT portions timely while freezing *only* the Rs. 41.6 lakh credit tied to the dissolved shell supplier under Section 24 audit hold.',
          '**Demand Banking Payment & VCTS Proof**: Under Section 17/21 and Supreme Court VAT precedents, issue a 15-day audit notice requiring verifiable account-payee bank settlement trails, VCTS transport manifests, and factory stock-consumption logs proving genuine fabric delivery.',
          '**Joint Revenue Leakage Investigation**: Refer the dissolved shell promoter’s NID/PAN cluster to Department of Revenue Investigation (DRI) while disallowing bogus credits plus statutory penalties if collusion surfaces.',
        ],
      ],
      conclusion:
        'Segregating verified claims while auditing bank/VCTS delivery proofs safeguards exporters without subsidizing missing-trader carousels.',
    },
    ne: {
      title: 'घटना अध्ययन: भ्याट फिर्ता परीक्षणमा आपूर्तिकर्ता करोडको बिल काटेर दुई दिनमै खारेज भएको फेला पर्दा',
      question:
        'एक निर्यातकर्ताले भन्सार निकासी प्रमाणसहित रु. ४५ लाख भ्याट फिर्ता दाबी गर्दा मुख्य कपडा आपूर्तिकर्ताले रु. ३.२ करोडको बिल काटेको दुई दिनमै कर नतिरी फर्म बन्द गरेको देखियो । कर अधिकृतको कानुनी कदम के हुनुपर्छ ?',
      introduction:
        'निर्यात प्रवर्द्धनका लागि शून्य-दरको भ्याट फिर्ता सुविधाले राज्यकोषमा जम्मा नै नभएको नक्कली क्रेडिट नगदमा भुक्तानी दिन मिल्दैन ।',
      sections: [
        [
          '१. जोखिम र कानुनी पहिचान',
          '**मिसिङ ट्रेडर जोखिम**: भौतिक सामान निर्यात भए पनि आपूर्तिकर्ता कर नतिरी गायब हुनु नक्कली इनपुट ट्याक्स क्रेडिट (ITC) चक्रको स्पष्ट संकेत हो ।',
        ],
        [
          '२. कर परीक्षण तथा कानुनी कारबाही',
          '**निर्विवाद र संदिग्ध दाबी अलग्याउने**: अन्य प्रमाणित आपूर्तिकर्ताको हिस्सा समयमै प्रक्रिया गरी विघटित शेल फर्मको बिलसम्बन्धी हिस्सा मात्र दफा २४ बमोजिम परीक्षणका लागि रोक्नुपर्छ ।',
          '**बैंकिङ भुक्तानी र VCTS ढुवानी प्रमाण माग**: निर्यातकर्तालाई १५-दिने सूचना दिई एकाउन्ट-पेयी बैंक भुक्तानी, VCTS मालवाहक चलानी र गोदाम खपत अभिलेख प्रमाणित गर्न लगाउनुपर्छ ।',
          '**राजस्व अनुसन्धान प्रेषण**: मिलेमतो वा नक्कली बिल पुष्टि भए क्रेडिट अस्वीकृत गरी जरिवानासहित फर्म सञ्चालकमाथि राजस्व चुहावट अनुसन्धानमा पठाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'विवादित र निर्विवाद बिल अलग्याई बैंकिङ–ढुवानी प्रमाण परीक्षण गर्नाले इमानदार निर्यात र राज्यकोष दुवैको सुरक्षा हुन्छ ।',
    },
    rubric: [
      ['Cross-checks IRD ASYCUDA customs imports, VAT return filings, and bank payments', 'भन्सार आसिकुडा आयात, मूल्य अभिवृद्धि कर विवरण र बैंक भुक्तानी भिडाएको'],
      ['Freezes suspicious VAT refund claim and detects shell/missing-trader invoices', 'शङ्कास्पद भ्याट फिर्ता रोक्का गरी नक्कली बिल (Missing Trader) पत्ता लगाएको'],
      ['Initiates Sec. 102 tax reassessment, penalty recovery, and Revenue Investigation referral', 'दफा १०२ बमोजिम कर निर्धारण, जरिवाना असुली र राजस्व अनुसन्धानमा पठाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4422',
    questionType: 'Case Study',
    subject: 'Tax Recovery & Political Independence',
    marks: 10,
    sourceTitle: 'Income Tax Act 2058 Sec. 104–111 & Excise Act — Recovery Enforcement',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Tax Chief Pressured to Defer Statutory Recovery Against Politically Connected Distillery',
      question:
        'All appellate remedies (IRD Administrative Review and Revenue Tribunal) have expired on a Rs. 14 crore overdue excise-and-income-tax assessment owed by a prominent businessman’s distillery. Just as the IRO Chief prepares bank-account and customs freeze orders, an influential ministry aide calls requesting a "verbal 6-month stay." How should the Chief respond?',
      introduction:
        'Selective forbearance on finalized tax arrears violates equal enforcement under law and exposes tax officials to audit and corruption liability.',
      sections: [
        [
          '1. Statutory Obligation Assessment',
          '**Zero Executive Power to Grant Verbal Stays**: Once statutory appeals expire without a valid Court Stay Order, Section 104–110 of the Income Tax Act places an unconditional legal duty upon the Tax Officer to recover finalized public revenue.',
        ],
        [
          '2. Principled Operational Execution',
          '**Politely Refuse Verbal Instructions**: Thank the caller respectfully while stating that revenue attachment freezes can halt *only* upon an official Court Stay or lawful Cabinet/Taxpayer Installment Schedule deposited formally in writing.',
          '**Offer Statutory Installment Window Only Upon Collateral**: Serve immediate final 7-day Recovery Warning plus **NRB Bank Account Lien & Customs Export/Import Lock**, informing the taxpayer openly of the lawful statutory **Installment Facility (with partial upfront cash + bank guarantee)** rather than illegal backroom deferral.',
          '**Log Call Reference in Confidential *Tippani***: Maintain written file traceability protecting civil service neutrality.',
        ],
      ],
      conclusion:
        'Executing bank liens firmly while offering only transparent collateral-backed installments upholds tax equality against political pressure.',
    },
    ne: {
      title: 'घटना अध्ययन: राजनीतिक पहुँच भएको डिस्टिलरीको १४ करोड कर बक्यौता असुली रोक्न मौखिक दबाब',
      question:
        'पुनरावलोकन र राजस्व न्यायाधिकरणको म्यादसमेत गुज्रिसकेको एक डिस्टिलरीको रु. १४ करोड कर तथा अन्तःशुल्क बक्यौता असुल्न बैंक खाता र भन्सार रोक्का गर्न लाग्दा मन्त्रालयका एक प्रभावशाली व्यक्तिले ६ महिना रोक्न मौखिक फोन गर्छन् । कर प्रमुखले के गर्नुपर्छ ?',
      introduction:
        'कानुनी उपचार सकिएर अन्तिम भइसकेको कर बक्यौता मौखिक दबाबमा रोक्नु कानुनी समानताको उल्लङ्घन र कर्मचारीका लागि बेरुजु तथा अख्तियार जोखिम हो ।',
      sections: [
        [
          '१. कानुनी कर्तव्यको स्पष्टता',
          '**मौखिक स्थगन अमान्य**: अदालतको अन्तरिम आदेशबिना अन्तिम भएको राजस्व असुली रोक्ने अधिकार प्रशासनिक अधिकृत वा मन्त्रालयको मौखिक आदेशलाई हुँदैन ।',
        ],
        [
          '२. दृढ तर कानुनी विकल्पसहितको कदम',
          '**शिष्टतापूर्वक मौखिक आदेश अस्वीकार**: अदालतको आदेश वा कानुनसम्मत लिखित किस्ताबन्दी प्रक्रियाबिना रोक्का नरोकिने स्पष्ट र मर्यादित जवाफ दिनुपर्छ ।',
          '**बैंक–भन्सार रोक्का र कानुनी किस्ता सुविधा**: बैंक खाता तथा निकासी–पैठारी रोक्का पत्र जारी गर्दै व्यवसायीलाई अवैध सहुलियत होइन, **नगद अग्रिम किस्ता र बैंक जमानतसहितको कानुनी किस्ताबन्दी सुविधा** प्रयोग गर्न सूचित गर्नुपर्छ ।',
          '**अभिलेख सुरक्षित**: दबाबको विषय र लिइएको कानुनी कदम लिखित टिप्पणीमा अभिलेखबद्ध गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बैंक रोक्कासँगै पारदर्शी बैंक-जमानतयुक्त किस्ताबन्दी विकल्प दिनु नै कर प्रशासनको निष्पक्षता र व्यावसायिक सुरक्षा हो ।',
    },
    rubric: [
      ['Rejects extra-statutory verbal stay orders and demands formal appeal/court stay', 'गैरकानुनी मौखिक रोक्का अस्वीकार गरी औपचारिक पुनरावेदन वा अदालत आदेश मागेको'],
      ['Documents written file note recording verbal pressure to protect statutory independence', 'मौन दबाबको लिखित टिप्पणी फाइलमा सुरक्षित राखी कर अधिकृतको स्वायत्तता जोगाएको'],
      ['Enforces statutory bank/customs lien and installment options strictly under Excise Act', 'अन्तःशुल्क ऐनबमोजिम बैंक रोक्का र कानुनी किस्ताबन्दी विकल्प मात्र लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4423',
    questionType: 'Case Study',
    subject: 'Municipal Contract Renegotiation Ethics',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 & LGOA 2074 — Lease Performance',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Bus-Park Lease Contractor Refuses Toilet Upkeep & Demands Fee Waiver Over Past Losses',
      question:
        'A contractor managing the municipal bus park’s parking and shop stalls owes Rs. 32 lakh in overdue quarterly lease installments and has left public toilets locked and filthy—demanding a 40% fee waiver citing inflation and past Covid slowdowns. Decide the municipal course of action.',
      introduction:
        'Yielding to unsubstantiated retrospective rent waivers sets a fatal moral hazard across every municipal lease while punishing citizens via locked toilets.',
      sections: [
        [
          '1. Contract & Statutory Limits Diagnosis',
          '**Prohibition of Unilateral Executive Waivers**: Neither Mayors nor CAOs may waive finalized public contract receivables outside narrow Assembly-ratified *force majeure* statutes strictly tied to lockdown closure dates already compensated years prior.',
        ],
        [
          '2. Enforcement & Service Continuity Steps',
          '**Restore Public Sanitation Within 48 Hours**: Issue a 48-hour cure notice; if unheeded, deploy municipal sanitation staff immediately to unlock and clean toilets—charging cleaning costs straight against the contractor’s Performance Security.',
          '**Invoke Bank Guarantee & Statutory Recovery Notice**: Issue a 15-day final demand for the Rs. 32 lakh arrears, encashing the bank guarantee before initiating contract termination and PPMO blacklisting.',
          '**Transition to Direct Digital Collections**: Re-tender stalls transparently or move daily parking to municipal digital POS stewards.',
        ],
      ],
      conclusion:
        'Separating emergency toilet reopening from strict bank-guarantee enforcement protects commuters and municipal revenues cleanly.',
    },
    ne: {
      title: 'घटना अध्ययन: बसपार्क ठेकेदारद्वारा शौचालय बन्द र पुरानो घाटा देखाई बहाल मिनाहा माग',
      question:
        'नगर बसपार्कको ठेक्का लिएका ठेकेदारले रु. ३२ लाख त्रैमासिक किस्ता नतिरी सार्वजनिक शौचालयसमेत ताला लगाएर फोहोर छोडेका छन् र विगतको घाटा देखाउँदै ४० प्रतिशत बहाल छुट मागेका छन् । नगरपालिकाले के कदम चाल्नुपर्छ ?',
      introduction:
        'सम्झौता भइसकेको राजस्वमा हचुवा छुट दिँदा सबै ठेकेदारले म्याद गुजार्ने नजिर बस्छ र यात्रुहरू आधारभूत सरसफाइबाट वञ्चित हुन्छन् ।',
      sections: [
        [
          '१. कानुनी सीमा विश्लेषण',
          '**कार्यकारी छुटको निषेध**: पुरानो काबुबाहिरको परिस्थितिभन्दा बाहिर गएर हालको बक्यौतामा एकतर्फी मिनाहा दिने अधिकार प्रमुख प्रशासकीय अधिकृत वा नगरप्रमुखलाई हुँदैन ।',
        ],
        [
          '२. तत्काल कार्यान्वयन कदम',
          '**४८ घण्टाभित्र शौचालय सुचारु**: ४८-घण्टे अल्टिमेटम दिई नखुलाए नगरकै सफाइकर्मी खटाएर शौचालय सफा गरी सो खर्च ठेकेदारको धरौटीबाट कट्टा गर्नुपर्छ ।',
          '**बैंक जमानत जफत र ठेक्का खारेजी**: १५-दिने अन्तिम सूचना दिई रु. ३२ लाख असुल नभए बैंक जमानत जफत गरी ठेक्का तोड्ने र कालोसूचीमा पठाउने प्रक्रिया थाल्नुपर्छ ।',
          '**डिजिटल प्रत्यक्ष संकलनमा रूपान्तरण**: आगामी दिनमा पार्किङ र स्टल शुल्क डिजिटल पीओएस वा प्रत्यक्ष नगर बहालमा लैजानुपर्छ ।',
        ],
      ],
      conclusion:
        'यात्रु सेवा तत्काल सुचारु गरी धरौटी तथा बैंक जमानत जफत गर्नु नै कानुनी अनुशासन र जनहितको सही मार्ग हो ।',
    },
    rubric: [
      ['Treats locking public bus-park toilets as breach of essential public service & contract', 'सार्वजनिक बसपार्क शौचालय तालाबन्दीलाई अत्यावश्यक सेवा र ठेक्का उल्लङ्घन ठहर गरेको'],
      ['Separates passenger sanitation continuity from disputed rent-waiver arbitration', 'यात्रु सरसफाइ सुचारु राख्दै भाडा छुट विवादलाई छुट्टै कानुनी सुनुवाइमा राखेको'],
      ['Restores municipal access using emergency maintenance and forfeits performance bond', 'नगरपालिकाले तत्काल शौचालय खोली धरौटी कट्टा र जरिवाना कारबाही गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4424',
    questionType: 'Case Study',
    subject: 'Quasi-Judicial & Human Rights Ethics',
    marks: 10,
    sourceTitle: 'Constitution Art. 20/38, Muluki Criminal Code & LGOA Sec. 47',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Ward & *Nyayik Samiti* Members Coercing Rape Survivor’s Family Into Financial *Milapatra*',
      question:
        'The Legal Officer attached to a Municipal Judicial Committee (*Nyayik Samiti*) learns that the Deputy Mayor and a Ward Chair are holding a closed-room mediation urging a 16-year-old sexual-assault survivor’s impoverished parents to accept Rs. 3 lakh cash from a wealthy perpetrator’s family and refrain from filing a Police FIR. What must the Legal Officer and CAO do immediately?',
      introduction:
        'Forcibly mediating non-compoundable felony sexual crimes is itself a punishable criminal obstruction of justice under Nepal’s Muluki Criminal Code.',
      sections: [
        [
          '1. Grave Legal & Constitutional Violations',
          '**Total Lack of Jurisdiction + Felony Abetment**: Statutory rape/sexual assault lies **100% outside LGOA Section 47**; coercing *Milapatra* in heinous crimes constitutes criminal abetment/obstruction under Muluki Criminal Code & Human Rights laws.',
        ],
        [
          '2. Urgent Protective Intervention',
          '**Halt Mediation Instantly on Record**: Enter the meeting politely with written statutory notice stating clearly that Section 47 prohibits mediation of non-compoundable criminal offenses and recording refusal to validate any *Milapatra* deed.',
          '**Immediate Police, OCMC & Child-Protection Referral**: Escort the minor and family safely to the District Police Women & Children Service Center and Hospital OCMC for immediate medical-forensic evidence preservation and trauma shelter.',
          '**Report Political Coercion to Attorney & CDO**: Notify the District Government Attorney and CDO confidentially regarding unlawful interference.',
        ],
      ],
      conclusion:
        'Stopping unlawful felony *Milapatra* immediately and securing OCMC/Police protection upholds constitutional justice above political deference.',
    },
    ne: {
      title: 'घटना अध्ययन: न्यायिक समिति र वडाध्यक्षद्वारा १६-वर्षे बलात्कार पीडित परिवारलाई पैसामा ‘मिलापत्र’ दबाब',
      question:
        'पालिकाका कानुन अधिकृतले उपप्रमुख र वडाध्यक्षले बन्द कोठामा १६-वर्षे यौन हिंसा पीडित बालिकाका गरिब अभिभावकलाई रु. ३ लाख लिएर प्रहरीमा नजान दबाबमूलक मिलापत्र गराउँदै गरेको थाहा पाउनुभयो । कानुन अधिकृत र प्रमुख प्रशासकीय अधिकृतले के गर्नुपर्छ ?',
      introduction:
        'फौजदारी जघन्य अपराधमा मेलमिलाप गराउनु न्यायिक समितिको क्षेत्राधिकारबाहिरको मात्र होइन, मुलुकी अपराध संहिताअनुसार दण्डनीय कसुरसमेत हो ।',
      sections: [
        [
          '१. गम्भीर कानुनी कसुरको पहिचान',
          '**क्षेत्राधिकारशून्य र दण्डनीय कार्य**: बलात्कार वा बाल यौन दुव्र्यवहार लोजोआ दफा ४७ भित्रै नपर्ने सरकारवादी फौजदारी मुद्दा हो; यसमा मिलापत्र गराउनु न्याय अवरोध र मतियार कसुर मानिन्छ ।',
        ],
        [
          '२. तत्काल उद्धार र कानुनी कदम',
          '**मिलापत्र तत्काल अस्वीकार र अभिलेख**: लिखित कानुनी रायसहित यस्तो मिलापत्र गैरकानुनी हुने स्पष्ट जानकारी दिई पालिकाको छाप वा दर्ता दिन अस्वीकार गर्नुपर्छ ।',
          '**प्रहरी, ओसीएमसी र बाल संरक्षणमा प्रेषण**: पीडित बालिका र परिवारलाई तत्काल जिल्ला प्रहरीको महिला–बालबालिका सेवा केन्द्र र अस्पतालको OCMC मा सुरक्षित पुर्‍याई प्रमाण संकलन र आश्रय दिलाउनुपर्छ ।',
          '**सरकारी वकिल र प्रजिअलाई गोप्य प्रतिवेदन**: दबाबमूलक मिलापत्रको प्रयासबारे जिल्ला सरकारी वकिल र प्रजिअसमक्ष लिखित प्रतिवेदन दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'गैरकानुनी मिलापत्र तुरुन्त रोकेर पीडितलाई प्रहरी तथा ओसीएमसी संरक्षणमा पुर्‍याउनु नै प्रशासनिक र संवैधानिक कर्तव्य हो ।',
    },
    rubric: [
      ['Identifies statutory jurisdictional bar of Nyayik Samiti over heinous criminal offenses', 'जघन्य फौजदारी कसुरमा न्यायिक समितिलाई मिलापत्रको क्षेत्राधिकार नहुने स्पष्ट पारेको'],
      ['Declares coerced Milapatra void ab initio and ensures immediate police/FIR referral', 'दबाबमा गराइएको मिलापत्र शून्य ठहर गरी तत्काल प्रहरी जाहेरी र सुरक्षा व्यवस्था गरेको'],
      ['Protects survivor anonymity, OCMC care, and initiates misconduct inquiry against facilitators', 'पीडित गोपनीयता, ओसीएमसी उपचार र मिलापत्र लाद्नेमाथि कानुनी कारबाही चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4425',
    questionType: 'Case Study',
    subject: 'Civil Rights & Municipal Tax Ethics',
    marks: 10,
    sourceTitle: 'National ID & Civil Registration Act 2076 & Constitution Art. 16/25',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Ward Chair Blocking Widow’s Death Registration Certificate Over Unpaid Land Tax Arrears',
      question:
        'A grieving widow seeks her late husband’s Vital Death Registration Certificate to access her statutory single-woman social security allowance and bank family account, but the Ward Chair refuses signature until she pays Rs. 18,000 in 8-year-old ancestral property-tax arrears. Decide the lawful administrative action.',
      introduction:
        'Linking fundamental vital-status rights (birth/death certificates) as hostages for municipal tax collection breaches both Civil Registration law and natural justice.',
      sections: [
        [
          '1. Legal Error & Human Rights Impact',
          '**Unlawful Conditionality on Statutory Vital Rights**: Under the National ID & Civil Registration Act 2076, vital event registration is an unconditional public duty separate from fiscal land-tax enforcement.',
        ],
        [
          '2. Corrective Administrative Solution',
          '**Direct CAO / Local Registrar Statutory Issuance**: Under Section 4/21 of the Civil Registration Act, instruct the Ward Secretary (*Local Registrar*) in writing that tax arrears cannot halt vital registration, issuing the Death Certificate immediately within 24 hours.',
          '**Decoupled Compassionate Tax Installment**: Separately invite the widow later to clear municipal tax dues through Assembly-approved indigent waiver or manageable multi-year installments once her social security pension begins.',
        ],
      ],
      conclusion:
        'Decoupling vital registration from municipal tax recovery delivers instant social protection while resolving property arrears compassionately.',
    },
    ne: {
      title: 'घटना अध्ययन: जग्गाको पुरानो कर नतिरेको निहुँमा वडाध्यक्षद्वारा विधवा महिलाको मृत्युदर्ता प्रमाणपत्र रोक्का',
      question:
        'सामाजिक सुरक्षा भत्ता र बैंक खाता सञ्चालनका लागि पतिको मृत्युदर्ता लिन आएकी एकल महिलालाई वडाध्यक्षले ८ वर्षदेखिको रु. १८ हजार सम्पत्ति कर नतिरेसम्म मृत्युदर्तामा सही नगर्ने अडान लिनुभएको छ । प्रमुख प्रशासकीय अधिकृतले के निर्णय लिनुपर्छ ?',
      introduction:
        'नागरिकको आधारभूत व्यक्तिगत घटना दर्ता (जन्म, मृत्यु) लाई कर असुलीको बन्धक बनाउनु पञ्जीकरण ऐन र मानवीय संवेदनशीलताविपरीत हो ।',
      sections: [
        [
          '१. कानुनी त्रुटिको पहिचान',
          '**असम्बद्ध सर्तको अवैधता**: राष्ट्रिय परिचयपत्र तथा पञ्जीकरण ऐन २०७६ बमोजिम घटना दर्ता अविच्छिन्न नागरिक हक हो, जसलाई कर बक्यौतासँग जोडेर रोक्न मिल्दैन ।',
        ],
        [
          '२. तत्काल समाधान र मानवीय कर व्यवस्थापन',
          '**पञ्जीकाधिकारीमार्फत २४ घण्टे प्रमाणपत्र जारी**: ऐनले स्थानीय पञ्जीकाधिकारी (वडा सचिव) लाई दिएको स्वतन्त्र अधिकार प्रयोग गरी कर बक्यौताकै कारण मृत्युदर्ता नरोक्न लिखित निर्देशन दिई तत्काल प्रमाणपत्र उपलब्ध गराउनुपर्छ ।',
          '**पृथक सहुलियत वा किस्ताबन्दी कर समाधान**: सामाजिक सुरक्षा भत्ता सुरु भएपछि नगर सभाको विपन्न सहुलियत वा सहज किस्ताबन्दीमार्फत बक्यौता कर मिलान गर्ने बाटो देखाइदिनुपर्छ ।',
        ],
      ],
      conclusion:
        'घटना दर्तालाई कर असुलीबाट अलग राखी २४ घण्टामै मृत्युदर्ता दिलाउँदा कानुनको पालना र असहाय नागरिकको सामाजिक सुरक्षा सुनिश्चित हुन्छ ।',
    },
    rubric: [
      ['Prohibits conditioning vital-event registration on unrelated property tax arrears', 'जन्म/मृत्यु दर्ताजस्तो मौलिक नागरिक अभिलेखलाई जग्गा कर बक्यौतासँग जोड्न निषेध गरेको'],
      ['Orders immediate Ward issuance under Civil Registration Act 2076 statutory timeline', 'राष्ट्रिय परिचयपत्र तथा पञ्जीकरण ऐन २०७६ बमोजिम तत्काल मृत्यु दर्ता जारी गराएको'],
      ['Uses lawful tax recovery procedures separately without penalizing grieving widow’s pension rights', 'एकल महिला भत्ता हक नरोकी कर असुलीको छुट्टै कानुनी प्रक्रिया अपनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4426',
    questionType: 'Case Study',
    subject: 'Civil Service Neutrality & Recruitment Law',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049, Provincial PSC Act & Administrative Law',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Provincial Secretary Pressured Verbally to Cancel Merit Waitlist to Favor Contract Loyalists',
      question:
        'Just as a Provincial Ministry prepares to appoint top-ranked technical candidates from a Provincial Public Service Commission (PPSC) merit waitlist, the Minister verbally instructs the Secretary to freeze appointments and convert existing partisan *Karar* staff instead. How should the Secretary respond?',
      introduction:
        'Subverting constitutional PSC meritocracy for irregular *Karar* absorption collapses administrative integrity and invites immediate Supreme Court invalidation.',
      sections: [
        [
          '1. Constitutional & Statutory Boundaries',
          '**Article 243/244 Merit Mandate**: Permanent civil posts cannot legally bypass PPSC merit recommendations, nor can an executive Minister arbitrarily freeze statutory PPSC appointment timelines.',
        ],
        [
          '2. Courteous & Resolute Secretary Action Plan',
          '**Request Written Cabinet Reason + Record Statutory Advice**: Politely inform the Minister that freezing a valid PPSC waitlist requires formal legal grounds; submit a formal written *Tippani* citing Constitution Article 244 and PPSC statutory deadlines (typically 35 days to appoint).',
          '**Proceed With Lawful Appointment Orders**: Unless legally stayed by a competent Court, issue PPSC-recommended appointment letters timely while addressing displaced *Karar* workers lawfully via transparent severance or open-competition transition support.',
        ],
      ],
      conclusion:
        'Citing Article 244 merit duties in a respectful written *Tippani* shields the Secretary and upholds constitutional PPSC recruitment.',
    },
    ne: {
      title: 'घटना अध्ययन: प्रदेश लोकसेवाको योग्यता सूची रद्द गरी पार्टीगत करार कर्मचारी राख्न मन्त्रीको मौखिक आदेश',
      question:
        'प्रदेश लोकसेवा आयोगको योग्यता सूची (Merit List) बाट प्राविधिक कर्मचारीलाई नियुक्तिपत्र दिनै लाग्दा विभागीय मन्त्रीले मौखिक रूपमा नियुक्ति रोकी हाल कार्यरत करार कर्मचारीलाई निरन्तरता दिन सचिवलाई निर्देशन दिनुहुन्छ । सचिवले के गर्नुपर्छ ?',
      introduction:
        'संवैधानिक लोकसेवा योग्यता प्रणाली रोकेर करार कर्मचारीलाई पजनी गर्नु संविधानविपरीत र अदालतबाट तत्काल बदर हुने कार्य हो ।',
      sections: [
        [
          '१. संवैधानिक सीमा विश्लेषण',
          '**धारा २४३/२४४ को बाध्यता**: स्थायी दरबन्दीमा लोकसेवा आयोगको सिफारिस छल्ने वा तजबिजीमा रोक्ने अधिकार कार्यकारिणी मन्त्रीलाई हुँदैन ।',
        ],
        [
          '२. सचिवको मर्यादित तथा कानुनी कदम',
          '**संवैधानिक व्यवस्थासहित लिखित राय**: मन्त्रीसमक्ष शिष्टतापूर्वक मौखिक आदेशले संवैधानिक सिफारिस नरोकिने र ३५ दिनभित्र नियुक्ति दिनुपर्ने कानुनी बाध्यता लिखित टिप्पणीमा पेश गर्नुपर्छ ।',
          '**नियुक्ति प्रक्रिया सम्पन्न र करार व्यवस्थापन**: अदालतको रोक आदेश नभएसम्म लोकसेवा सिफारिसअनुसार नियुक्तिपत्र दिँदै पुराना करार कर्मचारीलाई कानुनसम्मत सुविधासहित ससम्मान बिदाइ वा खुला प्रतिस्पर्धामा प्रोत्साहन गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'लिखित कानुनी टिप्पणीमार्फत मौखिक हस्तक्षेप अस्वीकार गरी लोकसेवा सिफारिस कार्यान्वयन गर्नु नै सचिवको संवैधानिक निष्ठा हो ।',
    },
    rubric: [
      ['Defends constitutional independence of Public Service Commission against ministerial interference', 'संवैधानिक लोक सेवा आयोगको निष्पक्षता र वैकल्पिक सूचीमा राजनीतिक हस्तक्षेप अस्वीकार गरेको'],
      ['Submits polite written note citing PSC Act merit-rank binding rules', 'लोक सेवा ऐनको योग्यताक्रम बाध्यकारी हुने आधारसहित मर्यादित लिखित टिप्पणी पेस गरेको'],
      ['Protects waitlist candidates’ legitimate expectation and seeks AG/Cabinet review if ordered', 'प्रतीक्षा सूचीका उम्मेदवारको वैध अपेक्षा जोगाई आवश्यक परे संवैधानिक परामर्श लिएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4427',
    questionType: 'Case Study',
    subject: 'Local Capital Planning & Resource Allocation',
    marks: 10,
    sourceTitle: 'LGOA 2074 Sec. 24 & Budget Fragmentation (Tukre Yojana) Reform',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Rural Municipal Executive Deadlocked Over Splitting Capital Budget Into 25 Non-Viable Pieces',
      question:
        'During budget drafting (*Asar 10*), Ward Chairs threaten to boycott the *Gaunpalika* Assembly unless the Rs. 2.5 crore capital pool is carved equally into 25 tiny Rs. 1–2 lakh *Tukre Yojanas* (graveyard fences, personal trail spurs) instead of funding an essential all-weather bridge and clean drinking-water scheme. How should the CAO mediate constructively?',
      introduction:
        'Equalizing political fragmentation (*Damasahi*) across dozens of 1-lakh dirt tracks destroys transformational infrastructure while breeding *Upabhokta* waste.',
      sections: [
        [
          '1. Diagnostic Balance: Technical Viability vs Ward Equity',
          '**Bridge vs Fragmentation Trade-Off**: Show clearly how Rs. 2 lakh earth cuts wash out every monsoon whereas pooling two multi-year strategic projects lifts five wards simultaneously.',
        ],
        [
          '2. Constructive Budget Compromise Model',
          '**70:30 Strategic-to-Ward Allocation Formula**: Propose an Assembly-backed rule allocating **70% of Capital Budget** to multi-ward "Pride Infrastructure" (the bridge & regional WASH) passed via transparent NPV/population scoring, and **30% for Ward Maintenance Windows** subject to strict minimum project size thresholds (e.g., >= Rs. 5 lakh) aligned with the LGOA 7-Step Planning Process.',
          '**Multi-Year Rolling Equity Guarantee**: Lock written 3-year rolling infrastructure commitments for skipped Wards so every Ward sees tangible flagship capital work within the electoral cycle.',
        ],
      ],
      conclusion:
        'A 70:30 Pride-Project compact with 3-year Ward rotation resolves assembly deadlocks while stopping wasteful *Tukre Yojana* erosion.',
    },
    ne: {
      title: 'घटना अध्ययन: पुँजीगत बजेट २५ वटा साना ‘टुक्रे योजना’ मा बाँड्ने कि मुख्य पुलमा लगाउने गाउँ कार्यपालिकाको गतिरोध',
      question:
        'असार १० को बजेट निर्माणमा वडाध्यक्षहरूले सबैको चित्त बुझाउन रु. २.५ करोड बजेट २५ वटा रु. १–२ लाखे टुक्रे योजनामा नबाँडे गाउँ सभा बहिष्कार गर्ने चेतावनी दिएका छन्, जबकि मुख्य पुल र खानेपानी अधुरै छ । प्रमुख प्रशासकीय अधिकृतले कसरी मध्यस्थता गर्ने ?',
      introduction:
        'दामासाहीमा छरिने स-साना टुक्रे योजना हरेक बर्खामा बगेर खेर जान्छन्, जसले स्थानीय सरकारको दीर्घकालीन पुँजी निर्माण रोकिदिन्छ ।',
      sections: [
        [
          '१. प्राविधिक सन्तुलन र राजनीतिक सहमति चुनौती',
          '**दुरुपयोग vs रूपान्तरण**: २-लाखे माटे बाटोले स्थायी प्रतिफल नदिने यथार्थ तथ्याङ्कसहित सबै वडाको सन्तुलित विकासको सूत्र खोज्नुपर्छ ।',
        ],
        [
          '२. ७०:३० सहकार्यमूलक बजेट समाधान सूत्र',
          '**७०% गौरव आयोजना, ३०% वडा मर्मत कोष**: कुल पुँजीगत बजेटको ७० प्रतिशत बहु-वडा प्रभावित गर्ने मुख्य पुल र खानेपानीमा राखी ३० प्रतिशत वडास्तरीय अत्यावश्यक मर्मतमा (तर न्यूनतम रु. ५ लाख सीमा तोकेर) विनियोजन गर्ने प्रस्ताव लैजानुपर्छ ।',
          '**तीन-वर्षे चक्रीय ग्यारेन्टी**: यस वर्ष मुख्य योजना नपरेका वडामा आगामी दुई वर्षभित्र ठूला आयोजना पर्ने **त्रि-वर्षे आवधिक प्रतिबद्धता** सभाबाटै पारित गराउँदा सबै वडाध्यक्ष सहमत हुन्छन् ।',
        ],
      ],
      conclusion:
        '७०:३० बाँडफाँड र त्रि-वर्षे चक्रीय योजना प्रतिबद्धताले सभाको गतिरोध तोड्दै टुक्रे योजनाको बर्बादी नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Rejects deliberate contract splitting (*Tukre Yojana*) evading competitive bidding under PPA Sec. 8(2)', 'प्रतिस्पर्धा छल्न योजना टुक्र्याउने (टुक्रे योजना) कार्यलाई खरिद ऐन दफा ८(२) विपरीत ठहर गरेको'],
      ['Consolidates clustered ward allocations into unified e-GP multi-lot packages', 'एकै प्रकृतिका वडा योजनालाई एकीकृत ई-जीपी ठेक्का प्याकेजमा रूपान्तरण गरेको'],
      ['Records written CAO statutory objection blocking unlawful direct awards', 'गैरकानुनी टुक्रे वितरण रोक्न प्रमुख प्रशासकीय अधिकृतको लिखित कानुनी राय राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4428',
    questionType: 'Case Study',
    subject: 'Public Order, Crisis Mediation & Road Justice',
    marks: 10,
    sourceTitle: 'Local Administration Act 2028, Motor Vehicles Act 2049 & Crisis Negotiation',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: CDO Resolving Angry Highway Blockade After Unlicensed Tipper Kills Two Schoolchildren',
      question:
        'At 8:45 AM, a speeding quarry tipper kills two students outside a highway school, sparking a 500-person angry blockade burning tires, trapping ambulances, and demanding the CDO sign an illegal cash-extortion order forcing Rs. 50 lakh immediate payout from the crusher association before lifting bodies. Manage this volatile crisis.',
      introduction:
        'Mob justice threatens rule of law and ambulance lives, yet insensitive police baton-charges against bereaved parents ignite wider riots.',
      sections: [
        [
          '1. Immediate De-Escalation & Life-Safety Priorities',
          '**Preserve Evidence & Clear Ambulance Corridor First**: Deploy unarmed Police mediators alongside respected local school principals and Ward Chairs to establish a respectful negotiation tent, securing safe passage for trapped emergency ambulances immediately.',
          '**Refuse Coercive Extra-Legal *Chakka-Jam* Cash Deals**: Firmly uphold law—explaining why CDOs cannot force unverified Rs. 50 lakh extortion checks outside Motor Vehicles Act third-party insurance & court liability—while arresting the fleeing driver and impounding the tipper.',
        ],
        [
          '2. Swift Lawful Relief & Structural Highway Fixes',
          'Process statutory **Immediate Funeral & Motor-Vehicle Third-Party Death Compensation (Rs. 5 lakh+)** within 48 hours via insurance/owner escrow, seal the illegal unlicensed tipper fleet/quarry, and order concrete **School-Zone Speed Breakers & Timed Daytime Tipper Bans** signed visibly on site.',
        ],
      ],
      conclusion:
        'Empathetic dialogue, strict driver prosecution, 48-hour statutory insurance relief, and immediate tipper-timing bans clear highways peacefully.',
    },
    ne: {
      title: 'घटना अध्ययन: लाइसेन्सविहीन टिपरको ठक्करबाट दुई विद्यार्थीको मृत्युपछि आक्रोशित राजमार्ग अवरोध व्यवस्थापन',
      question:
        'बिहान ८:४५ बजे विद्यालयअगाडि तीव्र गतिको टिपरले दुई विद्यार्थीको ज्यान लिएपछि आक्रोशित ५०० स्थानीयले टायर बालेर राजमार्ग र एम्बुलेन्स रोकी क्रसर संघबाट रु. ५० लाख नगद नतिराएसम्म शव नउठाउने अडान राखेका छन् । प्रजिअले यो संकट कसरी सुल्झाउने ?',
      introduction:
        'शोकसन्तप्त अभिभावकमाथि बल प्रयोग गर्दा झडप चर्कन्छ भने सडकमा गैरकानुनी रकम तोक्दा दण्डहीनता र अराजकताको गलत नजिर बस्छ ।',
      sections: [
        [
          '१. तत्काल तनाव न्यूनीकरण र एम्बुलेन्स निकास',
          '**संवेदनशील संवाद र एम्बुलेन्स मार्ग**: प्रधानाध्यापक र वडाध्यक्षको साथमा शोकसन्तप्त परिवारप्रति समवेदना राख्दै फसेका एम्बुलेन्स र बिरामीका गाडीलाई तत्काल बाटो खुलाउन लगाउनुपर्छ ।',
          '**गैरकानुनी नगद बार्गेनिङ अस्वीकार**: सडकबाट रु. ५० लाख तोक्ने गैरकानुनी कार्य नगरी फरार चालक पक्राउ र सवारी/क्रसर मालिकमाथि सवारी ज्यान मुद्दा तत्काल दर्ता भएको प्रमाण देखाउनुपर्छ ।',
        ],
        [
          '२. ४८-घण्टे वैधानिक क्षतिपूर्ति र संरचनागत सुरक्षा',
          'सवारी तथा यातायात ऐनबमोजिम किरिया खर्च र **तेस्रो-पक्ष बीमा क्षतिपूर्ति ४८ घण्टाभित्रै उपलब्ध** गराउने प्रतिबद्धतासँगै विद्यालय क्षेत्रमा स्पीड-ब्रेकर र दिउँसो टिपर चलाउन प्रतिबन्धको लिखित निर्णय गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'संवेदनशील संवाद, चालकमाथि कडा मुद्दा, द्रुत वैधानिक क्षतिपूर्ति र दिउँसो टिपर निषेधले राजमार्ग अवरोध शान्तिपूर्ण रूपमा खुलाउँछ ।',
    },
    rubric: [
      ['Secures highway clearance, emergency medical aid, and immediate arrest of driver/owner', 'राजमार्ग अवरोध खुलाउँदै घाइते उपचार र चालक/सञ्चालक पक्राउ सुनिश्चित गरेको'],
      ['Seals illegal quarry immediately under LGOA & Mines Act and initiates prosecution', 'अवैध खानी तत्काल सिल गरी स्थानीय सरकार तथा खानी ऐनअनुसार मुद्दा चलाएको'],
      ['Delivers statutory victim compensation and institutionalizes school-zone tipper time bans', 'पीडित परिवारलाई राहत र विद्यालय समयमा टिपर प्रवेश निषेध कार्यविधि लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4429',
    questionType: 'Case Study',
    subject: 'Cadastral Integrity & Wetland Protection',
    marks: 10,
    sourceTitle: 'Land Revenue Act 2034 Sec. 24 & Wetlands / Lake Conservation Directives',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: Survey (*Napi*) Officer Pressured by Resort Developer to Shift Lake-Buffer Cadastral Boundary',
      question:
        'A luxury lakeside resort owner claims receding seasonal waterlines turned 4 *Ropanis* of wetland setback along a protected lake into his private registered plot—pressuring the District Survey (*Napi*) Officer to endorse a revised map trace excluding public lake-buffer status so he can obtain a Rs. 10 crore bank mortgage. What must the Officer do?',
      introduction:
        'Seasonal drought retreat never converts public riverbed or wetland buffers (*Simsar/Tal*) into private mortgageable real estate.',
      sections: [
        [
          '1. Statutory & Judicial Wetland Protection Rules',
          '**Public *Parti/Tal* Ownership Presumption**: Under Land Revenue Act Section 24 and Supreme Court lake-conservation rulings (e.g., Phewa conservation precedents), submerged or seasonal high-water-mark lakeside beds belong inalienably to the public state.',
        ],
        [
          '2. Lawful Survey Enforcement',
          '**Refuse Trace Alteration & Anchor to 2032/2035 Original Cadastral Sheets**: Document formally in *Napi* records that boundaries remain fixed to the High-Water Monsoon Level verified on historical base cadastral maps—never shifting inward with dry-season droughts.',
          '**Notify Municipality, Bank & CIAA Regarding Illegal Buffer Encroachment**: Issue a formal *Malpot Rokka* caution flagging the disputed 4-*Ropani* strip as protected public wetland buffer so banks cannot issue public-depositor loans against public lakebeds.',
        ],
      ],
      conclusion:
        'Anchoring traces to historical high-water survey baselines and flagging *Malpot Rokka* protects public wetlands from luxury mortgage capture.',
    },
    ne: {
      title: 'घटना अध्ययन: ताल किनारको सिमसार बफर-जोनलाई निजी नक्सामा सार्न नापी अधिकृतमाथि रिसोर्ट व्यवसायीको दबाब',
      question:
        'हिउँदमा ताल सुकेर निस्किएको ४ रोपनी सिमसार क्षेत्रलाई आफ्नो लालपुर्जाभित्र पारी रु. १० करोड बैंक ऋण निकाल्न एक रिसोर्ट मालिकले नापी अधिकृतलाई ट्रेस नक्सा सच्याउन दबाब दिएका छन् । नापी अधिकृतले के कदम चाल्नुपर्छ ?',
      introduction:
        'ताल वा नदीको पानी घटेकै आधारमा सार्वजनिक सिमसार र बफर-जोन जग्गा निजी स्वामित्व वा बैंक धितो बन्न सक्दैन ।',
      sections: [
        [
          '१. कानुनी र न्यायिक नजीर स्पष्टता',
          '**सार्वजनिक ताल–सिमसार संरक्षण**: मालपोत ऐनको दफा २४ र सर्वोच्च अदालतको ताल संरक्षण नजीरबमोजिम उच्च जलसतहभित्रको भूभाग सार्वजनिक सम्पत्ति हो ।',
        ],
        [
          '२. नापी अधिकृतको दृढ कानुनी निर्णय',
          '**मूल नापी आधारमा स्थिर सीमाङ्कन**: हिउँदको घट्दो पानी होइन, ऐतिहासिक मूल नापी र बर्खाको उच्च जलसतहकै आधारमा सिमाना यथावत् रहने लिखित निर्णय गरी नक्सा सच्याउन अस्वीकार गर्नुपर्छ ।',
          '**मालपोत रोक्का र बैंक/पालिकालाई सतर्कता सूचना**: विवादित ४ रोपनी क्षेत्र सार्वजनिक सिमसार बफरमा पर्ने सूचना मालपोत र नगरपालिकालाई पठाई अनधिकृत बैंक धितो रोक्नुपर्छ ।',
        ],
      ],
      conclusion:
        'ऐतिहासिक मूल नक्सामा अडिग रही मालपोत रोक्का सूचना पठाउँदा सार्वजनिक ताल र सिमसार क्षेत्र निजी कब्जाबाट जोगिन्छ ।',
    },
    rubric: [
      ['Cross-verifies historical cadastral survey sheets, satellite imagery, and wetland records', 'ऐतिहासिक नापी नक्सा, भू-उपग्रह चित्र र सिमसार अभिलेख भिडाई अतिक्रमण प्रमाणित गरेको'],
      ['Orders immediate stop-work under Wetland/Environment protection and cancels altered map trace', 'सिमसार संरक्षण कानुनअनुसार निर्माण तत्काल रोकी नक्कली नक्सा संशोधन बदर गरेको'],
      ['Recommends departmental/CIAA action against complicit survey officials', 'मिलीमतो गर्ने नापी तथा प्रशासनिक कर्मचारीमाथि विभागीय र अख्तियार कारबाही सिफारिस गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4430',
    questionType: 'Case Study',
    subject: 'Infrastructure Regulation & Explosive Safety',
    marks: 10,
    sourceTitle: 'Explosives Act 2018 & CDO Industrial Blasting Supervision',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Quarry Inspector Finds Blasting Permits Expired While Highway Tunnel Contractor Threatens Stoppage',
      question:
        'During an inspection of a strategic national highway tunnel project, the District Quarry/Security Inspector finds the contractor’s Nepali Army–supervised explosive detonator storage license expired 45 days ago and blast vibration logs exceed village house limits—while the contractor warns pausing blasting will trigger Rs. 15 lakh/day claim delays. Decide the CDO’s action.',
      introduction:
        'Strategic highway urgency never excuses unlicensed explosive magazines or endangering hillside villages with uncontrolled blast tremors.',
      sections: [
        [
          '1. Life-Safety & Explosives Act Imperatives',
          '**Zero-Tolerance on Unlicensed Magazines**: Under the Explosives Act 2018, operating expired detonator magazines risks catastrophic blasts and fatal collapses in fragile Mahabharat hills.',
        ],
        [
          '2. Coordinated Legal & Engineering Resolution',
          '**Temporarily Seal Explosive Use—Not Entire Civil Site**: Freeze explosive detonation immediately while permitting non-blasting mucking, shotcrete support, and concrete portal works to continue without stalling the site.',
          '**48-Hour Fast-Track Renewal + Controlled Blast Audit**: Direct the contractor to submit overdue Nepali Army/Ministry of Home Affairs renewal clearances within 48 hours alongside reducing charge-weight per delay (micro-blasting) verified by seismograph monitors protecting nearby houses—while rejecting invalid contractor idling claims caused by the contractor’s own expired license.',
        ],
      ],
      conclusion:
        'Halting illegal blasting while preserving non-blast civil works enforces Explosives Act safety without gifting negligent contractors idling claims.',
    },
    ne: {
      title: 'घटना अध्ययन: सुरुङ ठेकेदारको विस्फोटक अनुमतिपत्र म्याद सकिएको र काम रोकेमा दैनिक १५ लाख क्षतिपूर्ति दाबी चेतावनी',
      question:
        'राष्ट्रिय राजमार्ग सुरुङ आयोजना निरीक्षणमा विस्फोटक पदार्थ भण्डारण इजाजत ४५ दिनअघि नै सकिएको र कम्पनले नजिकका घर चर्किएको भेटियो, तर विस्फोट रोकेमा ठेकेदारले दैनिक रु. १५ लाख क्षतिपूर्ति दाबी गर्ने चेतावनी दिएको छ । प्रजिअले के निर्णय लिने ?',
      introduction:
        'राष्ट्रिय गौरवको आयोजनाको हतारोका नाममा म्याद गुज्रिएको विस्फोटक पदार्थ चलाउन वा गाउँका घर भत्किने कम्पनलाई छुट दिन मिल्दैन ।',
      sections: [
        [
          '१. विस्फोटक ऐन २०१८ र जनसुरक्षाको प्राथमिकता',
          '**इजाजतबिना विस्फोट निषेध**: म्याद नाघेको विस्फोटक भण्डारण सञ्चालन गर्नु गम्भीर सुरक्षा खतरा र कानुनी कसुर हो ।',
        ],
        [
          '२. सन्तुलित कानुनी तथा प्राविधिक समाधान',
          '**विस्फोट मात्र रोक्ने, अन्य सिभिल काम सुचारु**: विस्फोटक प्रयोग तत्काल रोकी सटक्रिट, माटो हटाउने र पोर्टल ढलानको काम चालु राख्न निर्देशन दिनुपर्छ ।',
          '**फास्ट-ट्र्याक नवीकरण र सिस्मोग्राफ नियन्त्रण**: सेना र गृह मन्त्रालयबाट इजाजत नवीकरण र घर नजोगिने कम्पन घटाउन माइक्रो-ब्लास्टिङ लागू गराउनुपर्छ; ठेकेदारकै इजाजत नवीकरण कमजोरीले काम रोकिएको हुँदा क्षतिपूर्ति दाबी अस्वीकार गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'इजाजत नवीकरण नभएसम्म विस्फोट रोकी अन्य काम सुचारु राख्दा जनसुरक्षासँगै राज्यको अनावश्यक क्षतिपूर्ति दायित्वसमेत जोगिन्छ ।',
    },
    rubric: [
      ['Separates regulatory blasting-permit compliance from commercial Extension-of-Time claims', 'विस्फोटक पदार्थ अनुमतिपत्र नवीकरण दायित्व र म्याद थप दाबीलाई अलग मूल्याङ्कन गरेको'],
      ['Audits contractor timely application logs vs CDO/Home/Army security clearance delays', 'ठेकेदारले समयमै निवेदन दिए/नदिएको र सुरक्षा निकायको ढिलाइको तथ्यपरक विश्लेषण गरेको'],
      ['Grants EOT without extra prolongation payment if delay is concurrent/neutral, or penalizes contractor negligence', 'गम्भीर लापरवाही भए हर्जाना लगाउने र प्रशासनिक ढिलाइ भए लागत-रहित म्याद थप निर्णय गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4431',
    questionType: 'Case Study',
    subject: 'School Grant Integrity & Gender Justice',
    marks: 10,
    sourceTitle: 'FPFAA 2076 Sec. 24 — Conditional Grants & Municipal Education Oversight',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Public School Principal Diverting Girls’ Free Sanitary Pad Grant to Paint School Gates',
      question:
        'During an inspection of a rural secondary school, the Municipal Education Officer discovers that the Rs. 1.6 lakh federal conditional grant earmarked strictly for adolescent girls’ free sanitary pads (*Nishulka Sanitary Pad*) was diverted by the Principal and SMC Chair to repaint exterior campus gates before a VIP visit. Determine the corrective action.',
      introduction:
        'Diverting targeted menstrual-health conditional grants harms adolescent girls’ school attendance and constitutes unlawful grant virement (*Rakamanatar*).',
      sections: [
        [
          '1. Conditional Grant & Dignity Breach',
          '**Prohibited *Rakamanatar* Violation**: Under FPFAA and Ministry of Education Sanitary Pad Distribution Guidelines, conditional earmarked grants cannot be repurposed for cosmetic civil paintwork without donor/federal authority—and leaves girls missing classes during menstruation.',
        ],
        [
          '2. Restitution & Governance Enforcement',
          '**Book Personal *Beruju* & Restore Within 15 Days**: Treat the diverted Rs. 1.6 lakh as unauthorized expenditure recoverable from school internal non-grant revenue or Principal/SMC accountability within 15 days so sanitary-pad stocks refill immediately.',
          '**Empower Girl-Student Club Monitoring**: Require public noticeboards and School Female Teacher–Girl Student Club joint sign-offs on quarterly pad distribution registers.',
        ],
      ],
      conclusion:
        'Swift restitution of diverted pad funds and student-club supply sign-offs safeguard adolescent girls’ health and conditional grant discipline.',
    },
    ne: {
      title: 'घटना अध्ययन: किशोरीको निःशुल्क स्यानिटरी प्याड अनुदान प्रधानाध्यापकद्वारा विद्यालयको गेट रङ्ग्याउन खर्च',
      question:
        'गाउँपालिकाको अनुगमनमा एक माध्यमिक विद्यालयका प्रधानाध्यापक र विव्यस अध्यक्षले किशोरीहरूका लागि आएको रु. १.६ लाखको निःशुल्क स्यानिटरी प्याड सशर्त अनुदान भीआईपी आउने निहुँमा विद्यालयको गेट रङ्ग्याउन खर्च गरेको भेटियो । के कारबाही गर्नुपर्छ ?',
      introduction:
        'लक्षित सशर्त अनुदान अनधिकृत शीर्षकमा खर्च गर्नु (रकमान्तर) वित्तीय अनुशासनहीनता मात्र होइन, छात्राको नियमित विद्यालय उपस्थितिमाथिको अवरोध हो ।',
      sections: [
        [
          '१. वित्तीय तथा लैङ्गिक न्याय उल्लङ्घन',
          '**सशर्त अनुदान रकमान्तर निषेध**: आर्थिक कार्यविधि ऐन र शिक्षा निर्देशिकाअनुसार स्यानिटरी प्याडको सशर्त रकम अन्य सौन्दर्यीकरण काममा खर्च गर्न पूर्णतः वर्जित छ ।',
        ],
        [
          '२. शोधभर्ना र छात्रा सहभागितामूलक सुधार',
          '**१५ दिनभित्र कोष फिर्ता र बेरुजु**: अनधिकृत खर्च गरिएको रकम विद्यालयको आन्तरिक स्रोत वा जिम्मेवार पदाधिकारीबाट १५ दिनभित्र असुलउपर गरी तत्काल गुणस्तरीय प्याड खरिद गराउनुपर्छ ।',
          '**छात्रा क्लब र महिला शिक्षकको संयुक्त अभिलेख**: प्रत्येक त्रैमासिकमा प्याड वितरण अभिलेखमा फोकल महिला शिक्षक र छात्रा प्रतिनिधि समूहको प्रमाणित हस्ताक्षर अनिवार्य गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'दुरुपयोग भएको रकमको तत्काल शोधभर्ना र छात्रा-समूह अनुगमनले किशोरी स्वास्थ्य र सशर्त अनुदान अनुशासन दुवै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Identifies unauthorized virement of conditional federal sanitary-pad grants as fiscal misuse', 'सशर्त संघीय सेनिटरी प्याड अनुदान रङ्गरोगनमा रकमान्तर गर्नुलाई आर्थिक अनियमितता ठहर गरेको'],
      ['Orders immediate restoration of menstrual hygiene stock from school internal funds', 'विद्यालयको आन्तरिक स्रोतबाट तत्काल सेनिटरी प्याड भण्डारण र वितरण सुचारु गराएको'],
      ['Issues formal recovery/show-cause notice and links SMC audit compliance to grants', 'प्रधानाध्यापकमाथि असुली तथा स्पष्टीकरण कारबाही गरी विद्यालय अनुदान सर्त कडा बनाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4432',
    questionType: 'Case Study',
    subject: 'Hospital Leadership & Crisis Mediation',
    marks: 10,
    sourceTitle: 'Essential Services Operation Act 2014 & Clinical Governance SOP',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: District Hospital Medical Superintendent Facing Surgeon Walkout Over Equipment Fault Dispute',
      question:
        'Following a difficult emergency appendectomy complication, junior residents and surgeons stage an abrupt morning OPD/OT walkout blaming the Medical Superintendent (MS) for an uncalibrated electro-cautery machine, while 60 rural outpatients and a laboring mother wait outside Emergency. How should the MS resolve this immediately?',
      introduction:
        'Patient lives in Emergency and Maternity wards cannot become hostages during internal clinical-equipment or management disputes.',
      sections: [
        [
          '1. Dual Priority: Life-Saving Care First + Non-Defensive Root-Cause Fix',
          '**Unconditional Emergency/Maternity Continuity**: Invoke medical ethics and Essential Services duties politely in person with striking doctors—securing immediate Emergency and C-section coverage within 20 minutes while deploying standby clinical leads.',
          '**Withdraw Punitive Rhetoric, Establish Technical Fact-Finding**: De-escalate tension by immediately calling an impartial Biomedical Engineer to test and red-tag/replace the suspect cautery unit on the spot rather than defending store logs blindly.',
        ],
        [
          '2. Institutional Clinical Safety Compact',
          'Set up a joint **Biomedical Calibration Calendar & Monthly MS–Clinician Safety Roundtable** so equipment complaints reach repair queues 24 hours *before* risking operations.',
        ],
      ],
      conclusion:
        'Immediate Emergency stabilization paired with rapid biomedical cautery testing resolves walkouts constructively while protecting patient safety.',
    },
    ne: {
      title: 'घटना अध्ययन: उपकरण खराबीको विवादमा जिल्ला अस्पतालका शल्यचिकित्सकहरूको ओपिडी/अपरेसन बहिष्कार',
      question:
        'आकस्मिक शल्यक्रियामा जटिलता आएपछि अपरेसन मेसिन (Cautery) को खराबीको दोष मेडिकल सुपरिटेन्डेन्ट (MS) लाई लगाउँदै चिकित्सकहरूले बिहान ओपिडी र अपरेसन थिएटर बहिष्कार गर्दा ६० बिरामी र एक सुत्केरी आमा बाहिर छटपटाइरहेका छन् । मेसुले तत्काल के गर्नुपर्छ ?',
      introduction:
        'व्यवस्थापन र उपकरणसम्बन्धी आन्तरिक विवादका कारण आकस्मिक तथा प्रसूति सेवा रोकिनु चिकित्सा नैतिकता र अत्यावश्यक सेवा ऐनविपरीत हो ।',
      sections: [
        [
          '१. जीवनरक्षा प्राथमिकता र गैर-रक्षात्मक प्राविधिक समाधान',
          '**२० मिनेटभित्र आकस्मिक तथा प्रसूति सेवा सुचारु**: आन्दोलनरत चिकित्सकसँग प्रत्यक्ष संवाद गरी बिरामीको ज्यान र प्रसूति शल्यक्रियालाई तत्काल अलग राखी सेवा सुचारु गराउनुपर्छ ।',
          '**मेसिनको तत्काल बायोमेडिकल परीक्षण**: भण्डार कागजको बचाउ नगरी तुरुन्तै बायोमेडिकल इन्जिनियर बोलाई शंकास्पद मेसिन परीक्षण गरी रातो ट्याग वा वैकल्पिक मेसिन जडान गर्नुपर्छ ।',
        ],
        [
          '२. दीर्घकालीन क्लिनिकल सुरक्षा संयन्त्र',
          'अस्पतालमा **मासिक बायोमेडिकल क्यालिब्रेसन तालिका र मेसु–चिकित्सक संयुक्त सुरक्षा बैठक** राख्दा भविष्यमा सेवा अवरोध नआउँदै उपकरण मर्मत हुन्छ ।',
        ],
      ],
      conclusion:
        'आकस्मिक उपचार तत्काल सुचारु गर्दै मेसिनको निष्पक्ष बायोमेडिकल परीक्षण गर्दा चिकित्सकको विश्वास र बिरामीको ज्यान दुवै जोगिन्छ ।',
    },
    rubric: [
      ['Suspends use of defective medical equipment immediately prioritizing patient safety', 'बिरामीको ज्यान सुरक्षालाई प्राथमिकता दिई त्रुटिपूर्ण उपकरण तत्काल प्रयोग रोकेको'],
      ['Engages surgeons constructively while arranging backup OT equipment within hours', 'शल्यचिकित्सकसँग संवाद गरी घण्टौँमै वैकल्पिक ओटी उपकरण व्यवस्थापन गरेको'],
      ['Triggers biomedical testing, vendor warranty replacement, and procurement corruption probe', 'बायोमेडिकल जाँच, आपूर्तिकर्ताबाट निःशुल्क प्रतिस्थापन र खरिद अनियमितता छानबिन गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4433',
    questionType: 'Case Study',
    subject: 'Forest Resource Governance Ethics',
    marks: 10,
    sourceTitle: 'Forest Act 2076 & Community Forest Governance Guidelines',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: Community Forest Chair Caught Selling High-Grade *Sal* Quietly Below Auction Reserve',
      question:
        'Villagers submit a petition to the Divisional Forest Officer (DFO) alleging their Community Forest User Group (CFUG) Chairperson skipped a transparent public auction and quietly sold 1,200 cu.ft. of felled *Sal* timber to a town sawmill at half the district royalty rate—threatening forest blockade if permits issue. Decide the DFO’s action.',
      introduction:
        'Community forestry succeeds only when CFUG committees remain transparent to ordinary member households rather than captured by timber middlemen.',
      sections: [
        [
          '1. Statutory Oversight Authority of the DFO',
          '**Hold *Chhodpurji* Release Immediately**: Under Forest Act 2076 and CFUG Operating Guidelines, external commercial timber sales *must* satisfy member household surplus rules and open competitive notice—never secret below-floor executive deals.',
        ],
        [
          '2. Corrective & Participatory Remedy',
          '**Audit Depot Logs & Void Non-Competitive Sale**: Freeze depot release permits (*Chhodpurji*) instantly, audit felled log volumes against approved Annual Operational Plan quotas, and invalidate the unapproved private sale contract.',
          '**Convene Witnessed General Assembly (*Aam Sabha*)**: Facilitate an open CFUG *Aam Sabha* overseen by Forest Rangers and Ward representatives to verify poor-household domestic timber quotas first and re-auction genuine surplus transparently via public notice.',
          '**Prosecute Insider Embezzlement If Cash Misappropriated**: Audit bank passbooks and refer verified misappropriation to CIAA/Forest Tribunals.',
        ],
      ],
      conclusion:
        'Freezing *Chhodpurji* dispatches and restoring *Aam Sabha* open auctions protect community forest wealth for ordinary households.',
    },
    ne: {
      title: 'घटना अध्ययन: सामुदायिक वन अध्यक्षद्वारा लिलामी प्रक्रिया छली सस्तोमा साल काठ स-मिललाई बिक्री',
      question:
        'सामुदायिक वनका अध्यक्षले खुला लिलामी नगरी जिल्ला दरभन्दा आधा सस्तोमा १२०० घनफिट साल काठ सहरको स-मिललाई सुटुक्क बेचेको उजुरी उपभोक्ताले डिभिजन वन अधिकृत (DFO) समक्ष दिई निकासी रोक्ने चेतावनी दिएका छन् । डिफओले के कदम चाल्ने ?',
      introduction:
        'उपभोक्ताको साझा सम्पत्ति मानिने सामुदायिक वनको काठ गोप्य रूपमा सस्तोमा बेचिनु वन ऐन र सामुदायिक सुशासनको गम्भीर उल्लङ्घन हो ।',
      sections: [
        [
          '१. निकासी रोक्का र वैधानिक जाँच',
          '**छोडपुर्जी तत्काल रोक्का**: वन कार्ययोजना र सामुदायिक वन मार्गदर्शनविपरीत प्रतिस्पर्धा छली गरिएको बिक्रीमा डिपो निकासी अनुमति (छोडपुर्जी) तुरुन्त रोक्नुपर्छ ।',
        ],
        [
          '२. उपभोक्ता केन्द्रित सुधारात्मक कारबाही',
          '**गोप्य बिक्री बदर र डिपो नापजाँच**: अपारदर्शी निजी सम्झौता अमान्य घोषित गरी डिपोको काठ परिमाण र कार्ययोजना कोटा रुजु गर्नुपर्छ ।',
          '**वन रक्षकको रोहवरमा आमसभा र पुनः लिलामी**: स्थानीय विपन्न उपभोक्ताको आन्तरिक माग पूरा गरेपछि मात्र बाँकी काठ **सार्वजनिक सूचनामार्फत खुला प्रतिस्पर्धा** बाट बिक्री गराउनुपर्छ ।',
          '**कोष हिनामिना भए मुद्दा प्रेषण**: बैंक खाता र रसिद जाँच्दा अनियमितता भेटिए अख्तियार वा वन कसुरमा कारबाही अगाडि बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'छोडपुर्जी रोक्का, गोप्य सम्झौता खारेजी र आमसभाबाट खुला लिलामी गर्दा सामुदायिक वनको सम्पत्ति वास्तविक उपभोक्तामा सुरक्षित रहन्छ ।',
    },
    rubric: [
      ['Halts secret timber auction lacking CFUG General Assembly approval and DFO floor prices', 'आमसभा स्वीकृति र डिभिजन वन न्यूनतम दरविना गरिएको गोप्य काठ बिक्री तत्काल रोकेको'],
      ['Seizes timber under Forest Act 2076 and verifies hammer Tancha & depot stock registers', 'वन ऐन २०७६ बमोजिम काठ रोक्का गरी टाँचा र घाटगद्दी अभिलेख रुजु गरेको'],
      ['Initiates criminal forest-offense prosecution and dissolves collusive executive committee', 'सङ्गलनकर्तामाथि वन मुद्दा र मिलेमतो गर्ने कार्यसमिति विघटन कारबाही अगाडि बढाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4434',
    questionType: 'Case Study',
    subject: 'Engineering Integrity & Liability',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 59 & Corruption Prevention Act Sec. 8',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Municipal Engineer Pressured to Sign Completion Certificate for Flood-Damaged Gabion Wall',
      question:
        'A week before contractor final retention release, an early summer storm undermines 40 meters of a newly built riverbank gabion retaining wall—exposing shallow missing apron foundations and undersized boulders hidden beneath concrete capping. Politicians urge the Engineer to sign *Kaam Sampanna* citing "natural disaster." What must the Engineer do?',
      introduction:
        'Attributing structural construction defects to "Act of God" storms conceals lethal engineering fraud that threatens entire riverside neighborhoods.',
      sections: [
        [
          '1. Forensic Technical & Criminal Distinction',
          '**Structural Defect vs *Force Majeure***: Genuine *Force Majeure* requires an extraordinary calamity exceeding design flood parameters *despite* full BOQ compliance—never shallow foundations or missing wire aprons.',
        ],
        [
          '2. Lawful Engineering Action',
          '**Issue Formal Defect Rectification Notice (Not *Kaam Sampanna*)**: Document exposed undersized boulders and missing apron depth with geo-tagged photos and third-party lab notes, formally rejecting final completion clearance.',
          '**Enforce Free Contractor Reconstruction Under DLP/Retention**: Direct the contractor under Defect Liability clauses to excavate and rebuild the defective 40-meter stretch plus hidden foundation checks along remaining sections entirely at contractor expense within 21 days—or encash retention/performance bonds immediately.',
          '**Protect Whistleblowing Integrity**: Log written inspection facts cleanly inside GIOMS and notify OAG/CAO formally.',
        ],
      ],
      conclusion:
        'Refusing false completion certificates and enforcing contractor-funded reconstruction preserves lives and shields engineers from CIAA liability.',
    },
    ne: {
      title: 'घटना अध्ययन: निर्माण सम्पन्न प्रमाणपत्रअघि नै भत्किएको ग्याबियन पर्खाललाई ‘प्राकृतिक विपद्’ भनी सही गर्न दबाब',
      question:
        'अन्तिम भुक्तानी र सम्पन्न प्रमाणपत्र दिनु एक साताअघि नै सामान्य बाढीले ४० मिटर ग्याबियन पर्खाल बगाउँदा जगको गहिराइ कम र साना ढुङ्गा हालेको भेटियो, तर जनप्रतिनिधिले प्राकृतिक प्रकोप देखाएर ‘काम सम्पन्न’ लेखिदिन इन्जिनियरलाई दबाब दिएका छन् । इन्जिनियरले के गर्नुपर्छ ?',
      introduction:
        'डिजाइन र इस्टिमेटविपरीत कमजोर जग हालेर बनेको संरचना सामान्य वर्षामा भत्किनु प्राकृतिक विपद् होइन, निर्माण त्रुटि र भ्रष्टाचार हो ।',
      sections: [
        [
          '१. प्राविधिक त्रुटि र काबुबाहिरको परिस्थितिबीच भेद',
          '**निर्माण कमजोरी बनाम विपद्**: सम्पूर्ण इस्टिमेटअनुसार बनेको संरचना असामान्य महाविपद्मा भत्किए मात्र काबुबाहिरको परिस्थिति मानिन्छ; जग नखनी बनाइएको कमसल पर्खाल ठेकेदारकै दोष हो ।',
        ],
        [
          '२. इन्जिनियरको कानुनसम्मत कदम',
          '**सम्पन्न प्रमाणपत्र अस्वीकार र जियो-ट्याग प्रमाण**: भत्किएको जग र साना ढुङ्गाको फोटो मुचुल्कासहित लिखित रूपमा काम सम्पन्न प्रमाणित गर्न अस्वीकार गर्नुपर्छ ।',
          '**ठेकेदारकै खर्चमा २१-दिने पुनर्निर्माण आदेश**: त्रुटि सच्याउने दायित्वअन्तर्गत ठेकेदारकै खर्चमा ४० मिटर र बाँकी खण्डको जग परीक्षणसहित पुनर्निर्माण गराउनुपर्छ, नमानेमा धरौटी जफत गर्नुपर्छ ।',
          '**अभिलेख सुरक्षा**: प्राविधिक प्रतिवेदन कार्यालय प्रमुख र जिओम्समा औपचारिक दर्ता गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'कमसल कामको सम्पन्न प्रमाणपत्र अस्वीकार गरी ठेकेदारकै खर्चमा पुनर्निर्माण गराउनु इन्जिनियरको पेशागत धर्म र कानुनी सुरक्षा हो ।',
    },
    rubric: [
      ['Refuses fraudulent Kaam Sampanna sign-off on failed or unmeasured flood-damaged works', 'बाढीले बगाएको र नापजाँच नभएको संरचनामा नक्कली कार्य-सम्पन्न हस्ताक्षर गर्न अस्वीकार गरेको'],
      ['Conducts joint forensic engineering audit distinguishing Act of God from sub-standard gabion wire', 'दैवी विपद् वा कमसल जाली निर्माणको कारण छुट्याउन स्वतन्त्र प्राविधिक परीक्षण गराएको'],
      ['Applies contract defects-liability/insurance clauses rather than falsifying completion certificates', 'कार्य-सम्पन्न कीर्ते नगरी ठेक्का त्रुटि सच्याउने र बीमा दाबी प्रक्रिया लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4435',
    questionType: 'Case Study',
    subject: 'Treasury *Peski* & Transfer Ethics',
    marks: 10,
    sourceTitle: 'Financial Procedures & Fiscal Accountability Rules — *Peski* & *Ramana*',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Internal Auditor Flags Five Years of Unadjusted Fuel *Peski* Held by Transferring Driver',
      question:
        'While preparing clearance (*Ramana*) for the former CDO’s long-serving personal driver who is transferring to a central ministry, the Accounts Chief uncovers Rs. 2.8 lakh in unadjusted cash fuel/repair *Peski* advances dating back four years—mostly lacking pump VAT bills. The outgoing CDO requests clearing *Ramana* verbally anyway. Resolve this cleanly.',
      introduction:
        'Issuing unconditional *Ramana* transfer clearances without settling personal *Peski* converts recoverable advances into lifelong OAG *Beruju* against the Accounts Chief.',
      sections: [
        [
          '1. Statutory *Peski* & Transfer Clearance Rules',
          '**Mandatory *Barabujharath* & Zero-Peski Gate**: Under FPFAA rules, transferring staff cannot receive unconditional salary/transfer clearance carrying unresolved personal cash advances unless legally deducted or transferred formally with recipient acceptance.',
        ],
        [
          '2. Fair & Rule-Bound Resolution',
          '**7-Day Genuine Receipt Reconstruction Audit**: Give the driver 7 days to furnish legitimate past workshop/NOC pump slips or written *Kaj* tour logs endorsed by then-authorized officers.',
          '**Payroll Deduction or Formal Receiving-Office *Peski* Transfer**: Recover unverified personal cash balances directly via **Monthly Salary Installment Deduction (max 25%–33% pay rule)** or endorse exact certified *Peski* liability cleanly onto the *Ramana* transfer ledger (*Darta*) so the receiving Ministry accounts office deducts balances lawfully rather than erasing them silently.',
        ],
      ],
      conclusion:
        'Endorsing unresolved *Peski* balances transparently onto *Ramana* records—or staging payroll recovery—upholds fairness without creating silent *Beruju*.',
    },
    ne: {
      title: 'घटना अध्ययन: सरुवा हुन लागेका चालकको नाममा ४ वर्षदेखिको रु. २.८ लाख फर्स्योट नभएको इन्धन पेश्की',
      question:
        'प्रमुख जिल्ला अधिकारीको गाडी चलाउने चालकको मन्त्रालय सरुवा रमाना बनाउँदा लेखा प्रमुखले चार वर्षदेखिको भ्याट बिल नभएको रु. २.८ लाख इन्धन तथा मर्मत पेश्की बाँकी रहेको भेट्टाउँछन्, तर निवर्तमान अधिकारीले रमाना रोक्न नपर्ने मौखिक आग्रह गर्छन् । कसरी समाधान गर्ने ?',
      introduction:
        'पेश्की फर्स्योट नगरी रमाना दिँदा पछि असुलउपर बेरुजुको व्यक्तिगत दायित्व लेखा प्रमुख र कार्यालय प्रमुखमाथि सर्ने कानुनी जोखिम हुन्छ ।',
      sections: [
        [
          '१. आर्थिक कार्यविधि र रमाना नियम',
          '**शून्य-पेश्की वा दायित्व हस्तान्तरण सर्त**: पेश्की बाँकी राखी मौखिक भरमा बिनासर्त रमाना दिनु वित्तीय नियमविपरीत हो ।',
        ],
        [
          '२. न्यायोचित र कानुनी समाधान',
          '**७-दिने प्रमाण संकलन मौका**: चालकलाई ७ दिनभित्र आधिकारिक काज भ्रमण र वैध पम्प/ग्यारेज रसिद पेश गरी वास्तविक खर्च फर्स्योट गर्ने अवसर दिनुपर्छ ।',
          '**तलब कट्टी वा रमानामै पेश्की दायित्व उल्लेख**: प्रमाणित हुन नसकेको रकम एकैपटक रमाना नरोकी मासिक तलबबाट किस्तामा कट्टा हुने गरी वा **रमाना पत्रमै बाँकी पेश्की रकम स्पष्ट लेखेर जाने कार्यालयमा दायित्व सारी** असुली सुनिश्चित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'साँचो बिल मिलानको अवसर र रमाना पत्रमै पेश्की दायित्व अंकित गर्ने विधिले कर्मचारी सरुवा र सरकारी कोष असुली दुवै सन्तुलित बनाउँछ ।',
    },
    rubric: [
      ['Withholds clean Barabujharath/Ramana transfer clearance until overdue fuel Peski is settled', '४ वर्ष पुरानो इन्धन पेस्की फर्स्योट नभएसम्म रमाना र क्लियरेन्स रोक्का गरेको'],
      ['Cross-checks vehicle logbooks, repair bills, and unauthorized superior-officer directives', 'सवारी लगबुक, मर्मत बिल र पूर्वप्रमुखको मौखिक आदेशको तथ्यगत छानबिन गरेको'],
      ['Initiates salary-deduction Peski recovery and audits fleet fuel controls district-wide', 'तलब कट्टीबाट सरकारी बाँकी असुल गरी जिल्लाभर इन्धन नियन्त्रण प्रणाली सुधारेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4436',
    questionType: 'Case Study',
    subject: 'Labor Crisis & Industrial Peace',
    marks: 10,
    sourceTitle: 'Labor Act 2074 Sec. 116–146 — Collective Bargaining & Layoffs',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Labor Office Handling Midnight Factory-Machinery Lockout Panic & 400 Workers’ Protest',
      question:
        'Rumors spread at dawn that a financially stressed garment factory owner is quietly trucking knitting machines away to evade three months of unpaid wages and SSF dues—prompting 400 workers to barricade the industrial estate gate and threaten arson. As Labor & Employment Office Head, manage this crisis.',
      introduction:
        'Unlawful midnight asset stripping triggers justified worker panic that can rapidly escalate into industrial arson unless state mediation intervenes swiftly.',
      sections: [
        [
          '1. Immediate Asset Protection & Peace-Keeping',
          '**Freeze Machinery Removal Pending Wage Audit**: Arrive on site within 30 minutes with Industrial Security/Nepal Police to temporarily halt any unnotified machinery exit under Labor Act wage-priority protections—calming workers visibly without force.',
        ],
        [
          '2. Tripartite Statutory Wage & Liquidation Mediation',
          '**Convene Same-Day Tripartite Bargaining Table**: Bring owners, registered union reps, and District Administration together to verify audited 3-month wage + SSF arrears cleanly.',
          '**Structured Repayment Escrow or Legal Closure Track**: Secure a legally binding **Bank Escrow / Inventory Sale Lien** guaranteeing 100% worker back-wages first before any restructuring/layoff under Labor Act Sec. 145 severance mandates.',
        ],
      ],
      conclusion:
        'Rapid asset-exit freezes paired with same-day tripartite wage escrow negotiations prevent factory arson while defending workers’ earned dues.',
    },
    ne: {
      title: 'घटना अध्ययन: ३ महिनाको तलब नतिरी राति गार्मेन्ट मेसिन सार्न खोजेको हल्लापछि ४०० श्रमिकको उद्योग घेराउ',
      question:
        'आर्थिक संकटमा परेको गार्मेन्ट उद्योगका मालिकले ३ महिनाको तलब र सामाजिक सुरक्षा कोष नतिरी राति मेसिन बाहिर सार्न लागेको हल्लापछि ४०० मजदुरले औद्योगिक क्षेत्रको गेट थुनी आगजनीको चेतावनी दिएका छन् । श्रम कार्यालय प्रमुखले के कदम चाल्नुपर्छ ?',
      introduction:
        'श्रमिकको ज्याला र उपदान सुरक्षित नगरी उद्योगको मेसिन सार्ने प्रयासले वैध मजदुर आक्रोशलाई हिंसात्मक उद्योग आगजनीमा बदल्न सक्छ ।',
      sections: [
        [
          '१. तत्काल मेसिन सुरक्षा र शान्ति कायम',
          '**मेसिन निकासी अस्थायी रोक्का**: ३० मिनेटमै प्रहरीसहित कार्यस्थल पुगी श्रम ऐनको ज्याला प्राथमिकता अधिकारअनुसार तलब हिसाब नभएसम्म मेसिन सार्न नदिने आश्वासन दिई भीड शान्त पार्नुपर्छ ।',
        ],
        [
          '२. सोही दिन त्रिपक्षीय वार्ता र एस्क्रो ग्यारेन्टी',
          '**मालिक–मजदुर–प्रशासन त्रिपक्षीय बैठक**: सोही दिन ३ महिनाको बाँकी तलब र कोष रकम यकिन गर्नुपर्छ ।',
          '**सम्पत्ति धितो तथा बैंक एस्क्रो सम्झौता**: मेसिन वा मौज्दात बिक्री गर्दा पहिलो हकमा शतप्रतिशत श्रमिक तलब र श्रम ऐन दफा १४५ बमोजिमको विदाइ सुविधा एस्क्रो खाताबाट भुक्तानी हुने बाध्यकारी लिखत गराउनुपर्छ ।',
        ],
      ],
      conclusion:
        'मेसिन निकासी रोक्का र सोही दिनको त्रिपक्षीय ज्याला एस्क्रो सहमतिले औद्योगिक हिंसा रोकी श्रमिकको पारिश्रमिक सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Deploys APF/Police swiftly to prevent unlawful midnight machinery asset stripping during labor dispute', 'श्रम विवादबीच मध्यरातमा मेसिनरी सार्न र कारखाना कब्जा रोक्न तत्काल सुरक्षा परिचालन गरेको'],
      ['Convenes tripartite Labor Office mediation covering unpaid wages and lawful closure notice', 'बक्यौता ज्याला र कानुनी प्रक्रियाबारे श्रम कार्यालयमार्फत त्रिपक्षीय वार्ता थालेको'],
      ['Protects both workers’ statutory dues and lawful secured-creditor property rights', 'मजदुरको कानुनी पारिश्रमिक हक र वैध ऋणदाताको सम्पत्ति सुरक्षा सन्तुलित राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4437',
    questionType: 'Case Study',
    subject: 'Land Registration & Vulnerable Elder Protection',
    marks: 10,
    sourceTitle: 'Land Revenue Act 2034 & National Civil Code — Fraudulent Deeds',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: *Malpot* Officer Detecting Elderly Widow’s Thumbprint on Blank Deed Sheet Brought by Nephew',
      question:
        'A nephew arrives at a *Malpot* (Land Revenue) registration counter supporting his frail 82-year-old mute/illiterate aunt, presenting a pre-printed *Rajinama* sale deed claiming she wishes to transfer her entire Rs. 1.2 crore homestead to him for Rs. 5 lakh cash—while the trembling woman shakes her head nervously when asked about payment. What must the *Malpot* Officer do?',
      introduction:
        'Land Revenue officers serve as statutory quasi-judicial gatekeepers protecting vulnerable elders against coercive family property dispossession.',
      sections: [
        [
          '1. Fiduciary & Legal Red Flags',
          '**Absent Informed Consent & Gross Undervaluation**: Under the Civil Code and Land Revenue Rules, registration requires voluntary, lucid, uncoerced personal consent and verified receipt of consideration—never hesitant thumbprints under relative pressure.',
        ],
        [
          '2. Protective Frontline Action Plan',
          '**Separate Nephew From Aunt in Private Verification Room**: Politely excuse the nephew and *Lekhapadhi* writer outside; call a female staffer/sign-language assistant to ask gently in private whether she truly intends giving away her lifelong shelter.',
          '**Halt Registration & Notify Ward/Judicial Committee**: Refuse *Sanakhat* deed attestation immediately on documented lack of free consent, retain a precautionary note inside the PAM parcel record (*Rokka*) against quick re-attempts elsewhere, and alert her Ward Women’s Cell regarding potential elder financial abuse.',
        ],
      ],
      conclusion:
        'Private consent verification outside manipulative relatives stops coerced *Rajinama* dispossession and safeguards vulnerable elders.',
    },
    ne: {
      title: 'घटना अध्ययन: ८२-वर्षे अशक्त हजुरआमालाई भतिजाले खाली जग्गा पास (राजीनामा) मा औँठाछाप लगाउन ल्याउँदा',
      question:
        'मालपोत कार्यालयमा भतिजाले कमजोर ८२-वर्षे निरक्षर फुपू/हजुरआमालाई बोकेर रु. १.२ करोडको घरजग्गा रु. ५ लाखमा राजीनामा पास गर्न ल्याउँछन्, तर सनाखत सोध्दा वृद्धाले काम्दै पैसा नपाएको र डर मानेको संकेत गर्छिन् । मालपोत अधिकृतले के गर्नुपर्छ ?',
      introduction:
        'मालपोत अधिकृत केवल औँठाछाप गन्ने लिपिक होइनन्; अशक्त र वृद्धवृद्धाको सम्पत्ति सुरक्षाको अन्तिम कानुनी द्वारपाल हुन् ।',
      sections: [
        [
          '१. कानुनी र मानवीय रातो संकेत',
          '**स्वतन्त्र मञ्जुरी र मूल्य भुक्तानीको अभाव**: मुलुकी देवानी संहिता र मालपोत नियमअनुसार दबाब, डर वा भ्रममा पारिएको सनाखत र अस्वाभाविक न्यून मूल्यको राजीनामा कानुनी रूपमा अमान्य हुन्छ ।',
        ],
        [
          '२. संरक्षणात्मक कार्यविधि',
          '**नातेदारबाहिर राखी एकान्त सनाखत सोधपुछ**: भतिजा र लेखापढीलाई कोठाबाहिर पठाई महिला कर्मचारीको सहायताले एक्लै प्रेमपूर्वक घरजग्गा बेच्ने वास्तविक इच्छा र पैसा बुझे/नबुझेको सोध्नुपर्छ ।',
          '**रजिस्ट्रेसन अस्वीकार र वडा सुरक्षा समन्वय**: स्वतन्त्र मञ्जुरी नदेखिए तत्काल लिखत पास रोकी स्रेस्तामा सतर्कता नोट (रोक्का संकेत) राख्दै ज्येष्ठ नागरिक संरक्षणका लागि वडा महिला सेललाई सूचित गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'नातेदारबाट अलग राखी गरिने संवेदनशील एकान्त सनाखत जाँचले असहाय वृद्धवृद्धालाई घरबारविहीन बनाउने पारिवारिक ठगी रोक्छ ।',
    },
    rubric: [
      ['Halts Malpot deed registration immediately when free, informed consent is doubtful', 'निःशुल्क र सचेत मञ्जुरीमा शङ्का हुनासाथ मालपोत लिखत पास प्रक्रिया तत्काल रोकेको'],
      ['Conducts private sign-language interpreter interview separating widow from coercing relative', 'दबाब दिने नातेदारलाई बाहिर राखी दोभाषेमार्फत एकल महिलाको वास्तविक इच्छा बुझेको'],
      ['Documents video-witnessed safeguard notes and alerts elder-protection/legal-aid bodies', 'साक्षीसहितको अभिलेख राखी ज्येष्ठ नागरिक संरक्षण र निःशुल्क कानुनी सहायता समन्वय गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4438',
    questionType: 'Case Study',
    subject: 'Electoral Integrity & Silence-Period Ethics',
    marks: 10,
    sourceTitle: 'Election (Offence & Punishment) Act 2073 & Election Code of Conduct',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Election Returning Officer Confronting Deepfake Audio Smear During 48-Hour Silence Window',
      question:
        'Twelve hours before parliamentary polling begins (inside the strict 48-hour *Maun Awadhi* silence period), a fake AI-cloned audio clip impersonating a leading female/Dalit candidate promising illegal religious conversions goes viral via boosted local pages—threatening booth violence. As Returning Officer & CDO, act swiftly.',
      introduction:
        'Synthetic deepfake disinformation during the final hours before voting can derail fair elections unless countered rapidly through verified election-commission channels.',
      sections: [
        [
          '1. Immediate Disinformation Containment',
          '**Urgent Press Verification & Cyber Bureau Takedown**: Convene an immediate District Election Code Monitoring Cell notice with Cyber Bureau/PTA coordination to verify the audio’s synthetic origin swiftly, flag pages breaching *Maun Awadhi* paid ads under Election Offence Act penalties, and issue a neutral joint official fact-check bulletin clarifying electoral disinformation laws.',
        ],
        [
          '2. Booth Protection & Impartial Prosecution',
          '**Targeted Sensitive-Booth Deployment**: Reinforce vulnerable community booths with neutral APF/Police teams assuring intimidated minority voters safe passage.',
          '**Preserve Digital Attribution Trails**: Direct Cyber Bureau to subpoena boosted-ad payment accounts for criminal Election Offence prosecution—maintaining scrupulous neutrality without endorsing any candidate.',
        ],
      ],
      conclusion:
        'Swift Cyber Bureau takedowns, neutral official disinformation alerts, and targeted booth protection defend electoral fairness during *Maun Awadhi*.',
    },
    ne: {
      title: 'घटना अध्ययन: मतदानको १२ घण्टाअघि मौन अवधिमा उम्मेदवारको नक्कली एआई अडियो भाइरल हुँदा',
      question:
        'मतदान सुरु हुनु १२ घण्टाअगावै मौन अवधिका बेला एक महिला/दलित उम्मेदवारको आवाज नक्कल गरिएको नक्कली एआई अडियो बुस्ट गरी सामाजिक सञ्जालमा भाइरल बनाइँदा मतदान केन्द्रमा झडप हुने स्थिति छ । निर्वाचन अधिकृत र प्रजिअले के कदम चाल्ने ?',
      introduction:
        'मौन अवधिमा फैलाइने प्रविधिजन्य भ्रामक सूचनाले मतदाताको स्वतन्त्र निर्णय प्रभावित पार्ने र साम्प्रदायिक तनाव भड्काउने गम्भीर जोखिम हुन्छ ।',
      sections: [
        [
          '१. भ्रामक सामग्री नियन्त्रण र तटस्थ तथ्य-जाँच',
          '**साइबर ब्युरो समन्वय र मौन अवधि कारबाही**: तत्काल आचारसंहिता अनुगमन समिति बसी साइबर ब्युरोमार्फत बुस्ट गरिएको नक्कली अडियो हटाउन पहल गर्दै निर्वाचन कसुर ऐनअनुसार गैरकानुनी प्रचार नगर्न तटस्थ आधिकारिक सतर्कता सूचना निकाल्नुपर्छ ।',
        ],
        [
          '२. मतदान केन्द्र सुरक्षा र डिजिटल अभियोजन',
          '**संवेदनशील बुथमा थप सुरक्षा**: त्रासमा परेका अल्पसंख्यक र महिला मतदाता सुरक्षित मतदानमा आउन सक्ने गरी अतिरिक्त सुरक्षा गस्ती खटाउनुपर्छ ।',
          '**पेमेन्ट र आईपी प्रमाण संकलन**: कुनै उम्मेदवारको पक्ष नलिई नक्कली अडियो बुस्ट गर्ने खाता र भुक्तानीकर्ता पहिचान गरी निर्वाचन कसुरमा फौजदारी कारबाही अघि बढाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'द्रुत साइबर हटाउ, तटस्थ आधिकारिक सूचना र सुरक्षित मतदान केन्द्र व्यवस्थापनले मौन अवधिको डिजिटल षड्यन्त्र निष्प्रभावी बनाउँछ ।',
    },
    rubric: [
      ['Coordinates Election Commission cyber cell & Police Cyber Bureau for deepfake takedown', 'निर्वाचन आयोग साइबर एकाइ र प्रहरी साइबर ब्युरोमार्फत डीपफेक सामग्री तत्काल हटाएको'],
      ['Issues rapid official factual clarification preserving Maun Awadhi strict neutrality', 'मौन अवधिको तटस्थता भङ्ग नगरी आधिकारिक तथ्य-खण्डन सार्वजनिक गरेको'],
      ['Prosecutes digital election code violation under Election Offenses Act & ETA 2063', 'निर्वाचन कसुर तथा सजाय ऐन र विद्युतीय कारोबार ऐनअनुसार दोषीमाथि मुद्दा चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4439',
    questionType: 'Case Study',
    subject: 'Livestock Quarantine & Festival Pressure',
    marks: 10,
    sourceTitle: 'Animal Health & Livestock Services Act 2055 & Quarantine Rules',
    sourcePath: GG_PDF,
    en: {
      title: 'Case Study: Quarantine Vet Pressured to Clear Foot-and-Mouth Infected Buffalo Convoy Before Urban Fair',
      question:
        'Four days before a huge municipal festival market, border livestock quarantine vets detect acute Foot-and-Mouth Disease (FMD / *Khoret*) blisters in 45 imported buffaloes—yet traders and local leaders demand instant clearance warning of massive meat shortages and political protests. Decide the quarantine officer’s action.',
      introduction:
        'Clearing contagious livestock through checkpoints sparks catastrophic nationwide dairy and draft-ox epidemics harming thousands of smallholder farmers.',
      sections: [
        [
          '1. Biosecurity Imperative Under Livestock Act',
          '**Mandatory Isolation Over Commercial Convenience**: Under the Animal Health & Livestock Services Act 2055, releasing clinically FMD-infected animals is strictly illegal and threatens rural livelihoods across entire provinces.',
        ],
        [
          '2. Firm Scientific & De-Escalating Execution',
          '**Enforce Immediate Segregated Quarantine & Veterinary Lab Confirmation**: Isolate the infected convoy inside designated border holding pens with immediate Police perimeter support while taking epithelial/serum swabs for rapid confirmation.',
          '**Divert Healthy Clean Stock & Compensate/Educate Traders**: Release *only* strictly separated, healthy vaccinated herds holding verified health certificates after disinfection footbaths—while treating recoverable animals or humanely condemning severe infectious stock transparently to protect domestic cattle.',
        ],
      ],
      conclusion:
        'Holding FMD-positive convoys strictly in quarantine while fast-tracking verified healthy supplies balances festival market supply with rural biosecurity.',
    },
    ne: {
      title: 'घटना अध्ययन: चाडपर्व बजारअघि खोरेत (FMD) संक्रमित राँगा–भैँसीलाई सीमा क्वारेन्टिनबाट पास गर्न दबाब',
      question:
        'ठूलो सहरी चाडपर्वको चार दिनअघि सीमा पशु क्वारेन्टिनका पशु चिकित्सकले ४५ वटा आयातित राँगा–भैँसीमा संक्रामक खोरेत (FMD) रोग फेला पार्छन्, तर व्यापारी र स्थानीय नेताले मासु अभाव हुने भन्दै तत्काल छोड्न दबाब दिएका छन् । क्वारेन्टिन अधिकृतले के गर्नुपर्छ ?',
      introduction:
        'संक्रामक पशु रोगलाई भित्र्याउँदा देशभरका हजारौँ साना किसानका दुधालु गाई–भैँसीमा महामारी फैलिने अपूरणीय कृषि क्षति हुन्छ ।',
      sections: [
        [
          '१. पशु स्वास्थ्य जैविक सुरक्षाको प्राथमिकता',
          '**व्यापारिक सुविधाभन्दा रोग नियन्त्रण ठूलो**: पशु स्वास्थ्य तथा पशु सेवा ऐन २०५५ अनुसार संक्रामक रोग प्रमाणित पशु छोड्नु पूर्णतः गैरकानुनी र राष्ट्रव्यापी कृषि जोखिम हो ।',
        ],
        [
          '२. वैज्ञानिक तथा व्यावहारिक व्यवस्थापन',
          '**तत्काल अलग क्वारेन्टिन र नमुना परीक्षण**: प्रहरी सुरक्षासहित संक्रमित ४५ वटालाई अलग्गै सुरक्षित क्वारेन्टिन खोरमा राखी तत्काल प्रयोगशाला परीक्षण गर्नुपर्छ ।',
          '**स्वस्थ पशु मात्र सहजीकरण**: संक्रमण नदेखिएका, खोप र स्वास्थ्य प्रमाणपत्र भएका अन्य स्वस्थ पशुलाई मात्र निःसंक्रमण गरी बजार पठाउन सहजीकरण गर्दै व्यापारीलाई कानुनी मापदण्ड स्पष्ट पार्नुपर्छ ।',
        ],
      ],
      conclusion:
        'संक्रमित पशुलाई कडा क्वारेन्टिनमा राखी स्वस्थ प्रमाणित आपूर्तिलाई मात्र सहजीकरण गर्नाले बजार र ग्रामीण पशुधन दुवै जोगिन्छन् ।',
    },
    rubric: [
      ['Enforces strict Animal Health & Livestock Services Act quarantine holding on infected stock', 'पशु स्वास्थ्य ऐनअनुसार संक्रमित राँगा-भैँसीमा कडा क्वारेन्टिन र ढुवानी निषेध लागू गरेको'],
      ['Prevents FMD epidemic spillover into local dairy herds despite festive meat price pressure', 'चाडपर्वको दबाबबीच पनि स्थानीय दुग्ध पशुमा खोरेत महामारी फैलिन नदिन प्राथमिकता दिएको'],
      ['Facilitates certified disease-free import corridors and veterinary compensation/testing', 'रोगमुक्त प्रमाणित आपूर्ति मार्ग सहजीकरण गरी पशु परीक्षण र राहत समन्वय गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4440',
    questionType: 'Case Study',
    subject: 'Identity Fraud & Passport Security',
    marks: 10,
    sourceTitle: 'Passport Act 2076 Sec. 21 & Biometric Integrity Controls',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: Passport Desk Catches Twin Brother Impersonation for Deported Travel-Banned Migrant',
      question:
        'At a District Administration e-Passport Enrollment desk, biometric AFIS iris/fingerprint alerts flag an applicant submitting under a clean younger twin brother’s citizenship card—revealing the physical person standing at the camera is actually an older twin facing an active foreign criminal deportation and Immigration travel ban. Handle this cleanly.',
      introduction:
        'Biometric de-duplication exists specifically to catch sibling lookalike impersonation that undermines sovereign passport credibility globally.',
      sections: [
        [
          '1. Criminal Offense & Security Protocol',
          '**Passport Act Sec. 21 Impersonation Attempt**: Submitting another citizen’s identity to obtain an e-Passport is a non-bailable/serious statutory offense endangering Nepal’s international passport trust rating.',
        ],
        [
          '2. Lawful Detention & Forensic Documentation',
          '**Quietly Preserve Live Capture & Detain Suspect**: Without tipping off waiting brokers outside, instruct the operator silently to save the live photograph, AFIS biometric mismatch log, and submitted citizenship dossier while summoning District Police inside the enrollment cabin.',
          '**Investigate Sibling Consent vs Fraud Theft**: Detain the impersonator under Passport Act Sec. 21 & Citizenship forgery inquiries, verifying separately whether the twin brother colluded or had his citizenship stolen—alerting Immigration blacklist registries instantly.',
        ],
      ],
      conclusion:
        'Silent AFIS log preservation paired with immediate Police custody and Passport Act Sec. 21 prosecution preserves national travel-document integrity.',
    },
    ne: {
      title: 'घटना अध्ययन: यात्रा प्रतिबन्धित दाइले जुम्ल्याहा भाइको नागरिकताबाट ई-राहदानी लिन खोज्दा बायोमेट्रिकले समात्दा',
      question:
        'ई-राहदानी बायोमेट्रिक डेस्कमा आँखा र औँठाछाप (AFIS) जाँच गर्दा एक व्यक्ति विदेशबाट डिपोर्ट भई यात्रा प्रतिबन्ध लागेका दाजु भएको तर जुम्ल्याहा भाइको नागरिकतामा राहदानी बनाउन उभिएको पत्ता लाग्यो । अधिकारीले के कदम चाल्नुपर्छ ?',
      introduction:
        'नेपाली राहदानीको अन्तर्राष्ट्रिय विश्वसनीयता जोगाउन जाली पहिचान र जुम्ल्याहा अनुहारको दुरुपयोग रोक्ने बायोमेट्रिक प्रणाली कडाइका साथ कार्यान्वयन हुनुपर्छ ।',
      sections: [
        [
          '१. कानुनी कसुर पहिचान',
          '**राहदानी ऐन २०७६ दफा २१ को कसुर**: अर्काको नागरिकता प्रयोग गरी झूटो विवरणमा राहदानी लिन खोज्नु गम्भीर फौजदारी अपराध हो ।',
        ],
        [
          '२. तत्काल सुरक्षा र कानुनी कारबाही',
          '**शान्तपूर्वक प्रमाण सुरक्षा र प्रहरी नियन्त्रण**: बाहिर रहेका दलालले थाहा नपाउने गरी लाइभ फोटो, AFIS मिलान लग र पेश गरिएका कागजात सुरक्षित गरी कोठाभित्रैबाट प्रहरी बोलाई व्यक्ति नियन्त्रणमा लिनुपर्छ ।',
          '**भाइको संलग्नता जाँच र अध्यागमन सतर्कता**: राहदानी ऐनबमोजिम मुद्दा चलाउँदै जुम्ल्याहा भाइको सहमति वा कागजात चोरीबारे छानबिन गरी अध्यागमन कालोसूची अद्यावधिक गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'बायोमेट्रिक प्रमाण संरक्षण र राहदानी ऐन दफा २१ बमोजिमको तत्काल कारबाहीले राष्ट्रिय राहदानी प्रणालीको साख सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Freezes passport issuance immediately upon AFIS 1:N biometric collision alert', 'AFIS बायोमेट्रिक टकराव देखिनासाथ राहदानी जारी प्रक्रिया तत्काल रोक्का गरेको'],
      ['Separates identical twins through independent DNA/citizenship/family-witness verification', 'जुम्ल्याहा भाइको पहिचान यकिन गर्न नागरिकता मूल अभिलेख र साक्षी प्रमाणीकरण गरेको'],
      ['Refers criminal impersonation fraud under Passport Act & Criminal Code for prosecution', 'राहदानी ऐन र मुलुकी अपराध संहिताअनुसार कीर्ते तथा प्रतिरूपण कसुरमा प्रहरी बुझाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4441',
    questionType: 'Case Study',
    subject: 'Administrative Law vs Political Retaliation',
    marks: 10,
    sourceTitle: 'Local Government Operation Act 2074 Sec. 39 & Good Governance Act',
    sourcePath: LGOA_PDF,
    en: {
      title: 'Case Study: Mayor Orders Night Demolition of Political Rival’s Tea Shed Without 35-Day Notice',
      question:
        'At 9:00 PM, an angry Mayor summons the Municipal Police Chief and CAO demanding immediate bulldozer demolition of an opposition party leader’s roadside corrugated tea shed—claiming it sits 2 feet inside public setback, though zero prior 35-day removal notice was issued and neighboring friendly shops remain untouched. What must the CAO and Municipal Police do?',
      introduction:
        'Selective nighttime demolitions without notice breach constitutional property/due-process guarantees and convert Municipal Police into partisan tools.',
      sections: [
        [
          '1. Constitutional & Statutory Irregularities',
          '**Lack of Natural Justice & Arbitrary Discrimination**: Under Constitution Art. 18/25 and LGOA public-land clearance rules, demolitions require verified survey measurement, uniform non-discriminatory application, and written statutory advance cure notices.',
        ],
        [
          '2. Principled Administrative Refusal & Lawful Remedy',
          '**Politely Refuse Unlawful Night Demolition Order**: Inform the Mayor firmly in writing that Municipal Police and hired equipment cannot legally demolish structures at night without formal *Napi* survey marking and expired 35-day notices—warning personally of High Court contempt/damages liability.',
          '**Execute Impartial Corridor-Wide Survey Drive**: Propose an unbiased **Entire-Road Corridor Survey** serving uniform 35-day public notices to *every* encroaching shop equally regardless of party affiliation.',
        ],
      ],
      conclusion:
        'Refusing partisan midnight bulldozing and initiating uniform corridor-wide 35-day notices preserves public footpaths lawfully and fairly.',
    },
    ne: {
      title: 'घटना अध्ययन: ३५-दिने सूचना र नापजाँचबिना राति विपक्षी नेताको चिया टहरोमा डोजर चलाउने मेयरको आदेश',
      question:
        'राति ९ बजे नगरप्रमुखले अन्य दलका एक स्थानीय नेताको सडकछेउको टिनको टहरो सार्वजनिक मापदण्डभित्र परेको भन्दै ३५-दिने पूर्वसूचना र नापीबिना तत्काल डोजर चलाउन नगर प्रहरी र प्रमुख प्रशासकीय अधिकृतलाई आदेश दिनुभयो, जबकि नजिकका अन्य पसलमा छोइएको छैन । के निर्णय लिनुहुन्छ ?',
      introduction:
        'पूर्वाग्रही र सूचनाविहीन रात्रिकालीन डोजर कारबाही कानुनी शासन, समानताको हक र प्राकृतिक न्यायको सिद्धान्तविपरीत छ ।',
      sections: [
        [
          '१. कानुनी त्रुटि र विभेद पहिचान',
          '**प्राकृतिक न्याय र समानता उल्लङ्घन**: संविधानको धारा १८/२५ र लोजोआबमोजिम संरचना हटाउन नापी प्रमाण, भेदभावरहित समान मापदण्ड र लिखित म्याद सूचना अनिवार्य हुन्छ ।',
        ],
        [
          '२. कानुनसम्मत अडान र निष्पक्ष विकल्प',
          '**अवैध रात्रि आदेश लिखित अस्वीकार**: प्रचलित कानुन र म्याद तामेलीबिना राति डोजर चलाउँदा अदालतबाट क्षतिपूर्ति र कारबाही हुने स्पष्ट जानकारी दिई नगर प्रहरी परिचालन रोक्नुपर्छ ।',
          '**सडक कोरिडोरभरि समान नापी र ३५-दिने सूचना**: कुनै दल विशेषलाई नताकी पूरै सडक खण्डको निष्पक्ष नापजाँच गरी अतिक्रमण गर्ने **सबै पसललाई समान रूपमा ३५-दिने सार्वजनिक सूचना** जारी गर्ने कार्ययोजना पेश गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'रात्रिकालीन प्रतिशोधपूर्ण डोजर रोकी कोरिडोरभरि समान नापी तथा ३५-दिने सूचना लागू गर्दा सडक सुरक्षा र कानुनी निष्पक्षता दुवै कायम रहन्छ ।',
    },
    rubric: [
      ['Refuses unlawful midnight demolition order violating LGOA 35-day notice and natural justice', '३५-दिने कानुनी सूचना र सुनुवाइको मौका नदिई राति डोजर चलाउने आदेश अस्वीकार गरेको'],
      ['Protects targeted vendor from selective political vendetta via rule-of-law file minutes', 'राजनीतिक प्रतिशोधको सट्टा कानुनी समानता कायम राख्दै लिखित फाइल टिप्पणी लेखेको'],
      ['Offers uniform municipal street-encroachment notice & relocation plan for all violators', 'सबै अतिक्रमणकारीलाई एकरूप कानुनी म्याद र वैकल्पिक व्यवस्थापन कार्ययोजना प्रस्ताव गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4442',
    questionType: 'Case Study',
    subject: 'Public Concession Oversight',
    marks: 10,
    sourceTitle: 'Roads Board Act 2058 & Highway Toll Concession Compliance',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Highway Toll-Plaza Contractor Overcharging Cash Rates After Smart-Tag Expiry Deadline',
      question:
        'A contracted highway toll operator failed to deploy promised digital FASTag/QR toll booths past its 6-month contract deadline, yet continues charging trucks arbitrary extra Rs. 200 "cash surcharges" without machine-printed receipts—sparking daily driver brawls. Decide the DoR / Roads Board enforcement action.',
      introduction:
        'Concessionaires collecting unreceipted cash premiums abuse public infrastructure monopolies at truckers’ and consumers’ expense.',
      sections: [
        [
          '1. Breach of Concession & Consumer Law',
          '**Unauthorized Overcharging + SLA Default**: Collecting above Gazette-published toll schedules and failing digital receipting violates both the Roads Board contract and Consumer Protection Act.',
        ],
        [
          '2. Enforcement & Passenger Relief Measures',
          '**Open Free-Pass Boom Barriers During Audit Cure**: Enforce a strict rule ("No Digital/Printed Receipt, No Toll")—directing Highway Police to lift boom gates temporarily for free passage at contractor cost whenever lanes lack working receipt printers or charge excess fees.',
          '**Impose Daily Liquidated Damages & Encash Security**: Deduct daily LD penalties under the contract, refund documented driver overcharges, and terminate/re-bid to compliant digital operators if QR/RFID gates remain non-operational after a 15-day final cure notice.',
        ],
      ],
      conclusion:
        '"No Receipt, Free Passage" gate rules paired with contractual LD penalties stop toll-plaza extortion immediately.',
    },
    ne: {
      title: 'घटना अध्ययन: डिजिटल गेट म्याद गुजार्दै राजमार्ग टोल नाकामा रसिदबिना ट्रक चालकसँग अतिरिक्त नगद असुली',
      question:
        'राजमार्ग टोल संकलन ठेकेदारले ६ महिनाभित्र जडान गर्ने कबुल गरेको डिजिटल क्यूआर/आरएफआईडी गेट नराखी रसिदबिना नै ट्रकहरूसँग मनपरी रु. २०० अतिरिक्त शुल्क असुल्दा दैनिक चालक र कर्मचारीबीच झगडा हुने गरेको छ । सडक बोर्डले के कारबाही गर्ने ?',
      introduction:
        'राजपत्रित दरभन्दा बढी र रसिदबिना असुलिने टोल शुल्क यातायात व्यवसायीमाथिको लुट र ठेक्का सर्तको गम्भीर उल्लङ्घन हो ।',
      sections: [
        [
          '१. ठेक्का तथा उपभोक्ता कानुन उल्लङ्घन',
          '**अनधिकृत शुल्क असुली**: प्रकाशित दरभन्दा बढी रकम लिनु र डिजिटल/छापिएको रसिद नदिनु ठेक्का र उपभोक्ता संरक्षण ऐनविपरीत हो ।',
        ],
        [
          '२. तत्काल हस्तक्षेप र दण्डात्मक उपाय',
          '**‘रसिद छैन, शुल्क छैन’ नियम र गेट खुला**: ट्राफिक प्रहरीको समन्वयमा प्रिन्टेड वा डिजिटल रसिद मेसिन नचलेसम्म र अतिरिक्त शुल्क असुल पाइएमा बुम ब्यारियर उठाएर निःशुल्क गाडी पास गराउनुपर्छ ।',
          '**दैनिक हर्जाना र ठेक्का खारेजी**: सम्झौताबमोजिम दैनिक पूर्वनिर्धारित क्षतिपूर्ति (LD) कट्टा गरी १५ दिनभित्र डिजिटल गेट सञ्चालनमा नल्याए धरौटी जफत गरेर ठेक्का रद्द गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        '‘रसिदबिना निःशुल्क निकास’ नियम र ठेक्का हर्जानाले टोल नाकाको अनियमित असुली तत्कालै नियन्त्रण गर्छ ।',
    },
    rubric: [
      ['Halts unauthorized cash surcharge immediately under Public Roads & Toll Concession rules', 'ठेक्का म्याद र स्मार्ट-ट्याग नियमविपरीत असुलिएको अतिरिक्त नगद शुल्क तत्काल रोकेको'],
      ['Audits electronic toll logs vs cash receipts and orders passenger surcharge refunds', 'डिजिटल लग र नगद रसिद भिडाई अवैध असुली रकम जफत र यात्रु क्षतिपूर्ति प्रक्रिया थालेको'],
      ['Applies contractual liquidated damages for delayed smart-tag rollout without excusing monopoly', 'स्मार्ट-ट्याग ढिलाइमा ठेक्का हर्जाना लगाई यात्रु ठगीमा कारबाही सुनिश्चित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4443',
    questionType: 'Case Study',
    subject: 'Education Administration & Student Rights',
    marks: 10,
    sourceTitle: 'Constitution Art. 31, Essential Services & Local Education Governance',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Teacher Association Holding SEE Internal Practical Marks Upload Hostage Over Unpaid Arrears',
      question:
        'Four days before the National Examinations Board (NEB) shuts the portal for uploading Grade 10 SEE internal/practical marks, a municipal teachers’ union locks school computer rooms protesting a 2-month delayed federal conditional salary transfer—putting 1,400 students’ board results at risk. Resolve this crisis.',
      introduction:
        'Children’s constitutional Right to Education (Art. 31) and exam futures can never be used as bargaining leverage over payroll processing delays.',
      sections: [
        [
          '1. Balancing Legitimate Teacher Pay vs Student Exam Rights',
          '**Separate Payroll Bottleneck From Child Harm**: Delayed teacher salaries deserve urgent municipal/treasury attention, yet withholding NEB student mark uploads breaches child rights and professional teaching ethics.',
        ],
        [
          '2. Urgent De-Escalation & Dual-Track Action',
          '**Emergency SuTRA Advance Bridging & Portal Escalation**: Convene union leaders immediately alongside the DTCO Chief—verifying exact federal conditional-grant arrival timelines or releasing lawful temporary municipal internal-reserve salary bridge loans, while requesting a 72-hour NEB contingency upload buffer if needed.',
          '**Protect Upload Duty as Essential Exam Service**: Issue a clear respectful notice assigning Headmasters and Municipal IT officers to upload finalized marks securely from the Education Unit if union locks persist—without penalizing innocent 10th-graders.',
        ],
      ],
      conclusion:
        'Bridging urgent salary bottlenecks constructively while ensuring alternative IT mark uploads protects all 1,400 SEE candidates cleanly.',
    },
    ne: {
      title: 'घटना अध्ययन: तलब निकासा ढिलाइको विरोधमा शिक्षक संघद्वारा एसईई प्रयोगात्मक अङ्क अपलोड रोक्का',
      question:
        'राष्ट्रिय परीक्षा बोर्ड (NEB) को पोर्टलमा कक्षा १० (SEE) को प्रयोगात्मक अङ्क चढाउने म्याद सकिन ४ दिन बाँकी छँदा संघीय तलब अनुदान २ महिना ढिला आएको विरोधमा शिक्षक संगठनले विद्यालयका कम्प्युटर कक्ष तालाबन्दी गरी १,४०० विद्यार्थीको नतिजा जोखिममा पारेका छन् । कसरी सुल्झाउने ?',
      introduction:
        'शिक्षकको समयमै तलब पाउने हक जायज भए पनि बालबालिकाको संविधानप्रदत्त शिक्षा र परीक्षाको भविष्यलाई बार्गेनिङको हतियार बनाउन मिल्दैन ।',
      sections: [
        [
          '१. समस्याको सन्तुलित पहिचान',
          '**तलब समस्या र विद्यार्थी अधिकार पृथकीकरण**: कोष तथा निकासा ढिलाइ समाधान गरिनुपर्छ, तर विद्यार्थीको बोर्ड परीक्षा अङ्क रोक्नु बालअधिकार र शिक्षक आचारसंहिताविपरीत हो ।',
        ],
        [
          '२. तत्काल समाधान र वैकल्पिक अपलोड उपाय',
          '**कोलेनिका समन्वय र आन्तरिक कोषबाट अस्थायी निकासा**: तत्काल शिक्षक प्रतिनिधि र कोलेनिका प्रमुखसँग बैठक बसी संघीय अनुदान आउने दिन यकिन गर्ने वा पालिकाको आन्तरिक कोषबाट तलब सापटी मिलाएर ताला खोल्न सहमत गराउनुपर्छ ।',
          '**वैकल्पिक डिजिटल अपलोड सुनिश्चितता**: ताला नखुले प्रधानाध्यापक र पालिका शिक्षा शाखाबाट प्रमाणित प्रयोगात्मक अङ्क सुरक्षित रूपमा अपलोड गरी १,४०० विद्यार्थीको भविष्य जोगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'आन्तरिक तलब सहजीकरण संवाद र वैकल्पिक अपलोड सुनिश्चितताले शिक्षकको मर्का र विद्यार्थीको एसईई नतिजा दुवै सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Separates teachers’ legitimate service-law grievances from illegal SEE student-hostage tactics', 'शिक्षकका पेसागत माग र निर्दोष विद्यार्थीको SEE भविष्य बन्धक बनाउने कार्यलाई अलग गरेको'],
      ['Directs NEB/EDCU to mobilize headteachers/local officers for timely practical upload', 'शिक्षा विकास एकाइ र प्रअमार्फत समयमै प्रयोगात्मक अङ्क अपलोड वैकल्पिक व्यवस्था गरेको'],
      ['Initiates Education Act disciplinary warning while opening formal ministry dialogue channels', 'शिक्षा ऐनअनुसार अनुशासनात्मक चेतावनी दिँदै औपचारिक वार्ताको ढोका खुला राखेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4444',
    questionType: 'Case Study',
    subject: 'SOE Procurement & Nepotism Prevention',
    marks: 10,
    sourceTitle: 'Public Procurement Act 2063 Sec. 8 & Corruption Prevention Act 2059',
    sourcePath: CORR_PDF,
    en: {
      title: 'Case Study: SOE Procurement Chief Pressured to Split IT Cybersecurity Audit to Hire Former Boss’s Firm',
      question:
        'A public bank/telecom enterprise needs an enterprise cybersecurity penetration audit estimated at Rs. 18 lakh. The General Manager asks the IT Procurement Chief to split it into four Rs. 4.5 lakh direct single-source contracts awarded without competition to a newly founded startup owned by his recently retired mentor. How should the Chief respond?',
      introduction:
        'Splitting critical cybersecurity procurements below tender thresholds degrades security quality and exposes staff to Section 8 PPA and CIAA prosecution.',
      sections: [
        [
          '1. Statutory & Cybersecurity Failures',
          '**Illegal Package Splitting + Conflict of Interest + Technical Vulnerability**: Under PPA Section 8(2), splitting interdependent scopes to dodge competitive EoI/RFP violates law, while hiring an unvetted mentor startup risks national telecom/banking security leaks.',
        ],
        [
          '2. Constructive Professional Refusal',
          '**Write Formal Procurement Advisory Memo**: Submit a respectful written memo to the GM and Board Audit Committee citing PPA Sec. 8(2) prohibition on package splitting and NRB/NTA cybersecurity licensing mandates (e.g., ISO-27001/CREST certified auditors).',
          '**Propose Fast-Track 15-Day National Competitive RFP**: Offer an accelerated single-package competitive RFP under standard consultancy rules so qualified independent cybersecurity firms bid fairly within three weeks.',
        ],
      ],
      conclusion:
        'Reporting package-splitting prohibitions to the Audit Committee while offering a rapid 15-day competitive RFP ensures secure, lawful compliance.',
    },
    ne: {
      title: 'घटना अध्ययन: पूर्वप्रमुखको नयाँ फर्मलाई दिन १८ लाखको साइबर सुरक्षा अडिट ४ टुक्रामा बाँड्न दबाब',
      question:
        'एक सार्वजनिक संस्थान/बैंकको रु. १८ लाखको साइबर सुरक्षा परीक्षण काम प्रतिस्पर्धा छल्न हालै अवकाशप्राप्त पूर्व-हाकिमको नयाँ फर्मलाई सोझै दिन महाप्रबन्धकले ४.५ लाखका चार टुक्रामा बाँड्न खरिद प्रमुखलाई निर्देशन दिनुभयो । खरिद प्रमुखले के गर्नुपर्छ ?',
      introduction:
        'खरिद सीमा छल्न काम टुक्र्याउनु सार्वजनिक खरिद ऐन दफा ८(२) विपरीत तथा संस्थाको संवेदनशील साइबर सुरक्षाका लागि आत्मघाती कदम हो ।',
      sections: [
        [
          '१. कानुनी र सुरक्षागत गम्भीरता',
          '**टुक्र्याउने निषेध र स्वार्थ-द्वन्द्व**: एउटै प्रकृतिको साइबर अडिट चार भागमा बाँड्नु अवैध हुनुका साथै योग्यता र प्रमाणपत्र (ISO-27001) नजाँची काम दिँदा डाटा चोरीको जोखिम बढ्छ ।',
        ],
        [
          '२. व्यावसायिक अडान र द्रुत विकल्प',
          '**लेखापरीक्षण समितिसमक्ष लिखित राय**: महाप्रबन्धक र सञ्चालक समितिको लेखापरीक्षण समितिसमक्ष खरिद ऐन दफा ८(२) र नियामकको सुरक्षा मापदण्ड उद्धृत गरी टुक्र्याउन नसकिने लिखित नोट पेश गर्नुपर्छ ।',
          '**१५-दिने द्रुत प्रतिस्पर्धात्मक आरएफपी (RFP)**: एउटै प्याकेजमा छोटो अवधिको प्रतिस्पर्धात्मक प्रस्ताव मागेर तीन सातामै योग्य र स्वतन्त्र साइबर अडिट फर्म छान्ने बाटो देखाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'लेखापरीक्षण समितिमा लिखित राय राख्दै द्रुत प्रतिस्पर्धात्मक आरएफपी प्रस्ताव गर्नाले संस्थाको साइबर सुरक्षा र कानुनी निष्ठता दुवै जोगिन्छ ।',
    },
    rubric: [
      ['Flags deliberate contract splitting of Rs. 1.8M audit into direct-award pieces as unlawful', '१८ लाखको साइबर अडिटलाई टुक्र्याएर सोझै खरिद गर्न खोज्नुलाई खरिद ऐन विपरीत ठहर गरेको'],
      ['Blocks cooling-off & conflict-of-interest breach favoring recently retired insider mentor', 'भर्खरै अवकाशप्राप्त पूर्वहाकिमलाई लाभ पुर्‍याउने स्वार्थको द्वन्द्व र कूलिङ-अफ उल्लङ्घन रोकेको'],
      ['Mandates open competitive technical RFP evaluation under PPA & PPR thresholds', 'खरिद ऐन तथा नियमावलीको सीमाअनुसार खुला प्रतिस्पर्धात्मक प्राविधिक बोलपत्र आह्वान गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4445',
    questionType: 'Case Study',
    subject: 'Agricultural Grant Integrity',
    marks: 10,
    sourceTitle: 'FPFAA 2076 & Provincial Agricultural Subsidy Guidelines',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: Apple Cold-Storage 50% Capital Grant Captured by Urban Speculator Instead of Highland Farmers',
      question:
        'A provincial agro-ministry receives applications for a Rs. 2 crore 50% matching capital grant to build an apple cold-storage facility. Post-selection field checks reveal the top-scored applicant—an urban trader claiming cooperative endorsement—actually intends registering the subsidized warehouse next to a highway town for commercial beer/potato speculation rather than highland apple growers. Act before signing.',
      introduction:
        'Elite subsidy capture by urban traders wearing "cooperative badges" has discredited agricultural grants across Nepal’s provinces.',
      sections: [
        [
          '1. Verification & Purpose-Deviation Risk',
          '**Fictitious Farmer Alignment**: Granting Rs. 1 crore taxpayer funds to a speculator miles away from apple orchards violates grant objectives and wastes scarce agricultural capital.',
        ],
        [
          '2. Pre-Contract Gatekeeping & Redesign',
          '**Cancel Selection Before Signing Grant Deed**: Under evaluation re-verification rules, disqualify the applicant immediately upon false site/membership declarations—before releasing any first installment.',
          '**Lock Cooperative Equity & Geographic Orchards Mandate**: Re-float the grant restricting eligibility strictly to active highland Apple Producer Cooperatives sitting within mapped production zones, placing a **10-Year *Malpot* Non-Alienation Lien** barring commercial conversion plus staggered output-verified reimbursements.',
        ],
      ],
      conclusion:
        'Pre-contract site verification, orchard-zone siting rules, and 10-year *Malpot* liens keep agricultural subsidies with genuine highland farmers.',
    },
    ne: {
      title: 'घटना अध्ययन: स्याउ किसानका लागि आएको ५०% शीतभण्डार अनुदान सहरी व्यापारीले हात पार्न लाग्दा',
      question:
        'प्रदेश कृषि मन्त्रालयको रु. २ करोडको स्याउ शीतभण्डार (५०% अनुदान) कार्यक्रममा छनोट भएको एक फर्मले स्याउ बगैँचा क्षेत्रभन्दा टाढा राजमार्गको सहरमा व्यावसायिक गोदाम बनाउने नियत राखेको स्थलगत जाँचमा खुल्यो । सम्झौताअघि के कदम चाल्नुपर्छ ?',
      introduction:
        'किसानको आवरणमा सहरका व्यापारीले कृषि अनुदान कब्जा गर्ने प्रवृत्तिले राज्यको अनुदान नीतिलाई बदनाम बनाएको छ ।',
      sections: [
        [
          '१. उद्देश्य विचलन पहिचान',
          '**नक्कली कृषि आबद्धता**: स्याउ उत्पादन क्षेत्रबाहिर बन्ने गोदाममा रु. १ करोड सरकारी अनुदान दिनु कार्यक्रमको मूल उद्देश्यविपरीत हुन्छ ।',
        ],
        [
          '२. सम्झौताअघिको रोक्का र संरचनागत सुधार',
          '**सम्झौताअगावै छनोट रद्द**: झूटो विवरण र स्थान पेश गरेको आधारमा पहिलो किस्ता निकासा वा सम्झौता गर्नुअघि नै उक्त छनोट खारेज गर्नुपर्छ ।',
          '**उत्पादन क्षेत्र र १०-वर्षे मालपोत रोक्का सर्त**: वास्तविक स्याउ उत्पादक सहकारी र उत्पादन पकेट क्षेत्रमै मात्र बन्ने गरी पुनः आवेदन माग्दै अनुदानको जग्गा–भवन **१० वर्षसम्म अन्य व्यापारमा बेच्न वा मोड्ने नपाइने मालपोत रोक्का** र प्रगति-आधारित शोधभर्ना राख्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सम्झौताअघिको स्थलगत जाँच, उत्पादन पकेट सर्त र १०-वर्षे मालपोत रोक्काले कृषि अनुदान वास्तविक किसानसम्मै पुर्‍याउँछ ।',
    },
    rubric: [
      ['Rejects elite urban speculator shell-cooperative bid lacking real highland farmer equity', 'वास्तविक हिमाली किसानको स्वामित्व नभएको सहरिया बिचौलिया समूहको प्रस्ताव खारेज गरेको'],
      ['Restructures subsidy eligibility verifying land/orchard production & farmer shareholding rolls', 'जग्गा/बगैँचा उत्पादन र किसान सेयरधनी अभिलेख रुजु गरी वास्तविक किसानलाई प्राथमिकता दिएको'],
      ['Installs milestone disbursement linked to cold-room temperature telemetry & smallholder crates', 'चिस्यान केन्द्र क्षमता र साना किसानको भण्डारण कोटामा आधारित किस्ताबन्दी लागू गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4446',
    questionType: 'Case Study',
    subject: 'Right to Water & Anti-Discrimination',
    marks: 10,
    sourceTitle: 'Constitution Art. 24 (Untouchability Ban) & Art. 35(4) (Right to Safe Water)',
    sourcePath: CONST_PDF,
    en: {
      title: 'Case Study: Water-User Committee Threatening Shutoff of Dalit Settlement Pipeline Over Disputed Dues',
      question:
        'During peak May dry heat, an upper-caste dominated *Khanepani Upabhokta Samiti* threatens closing the main distribution valve supplying a 45-household Dalit settlement claiming Rs. 60,000 in disputed collective arrears—while leaving wealthy hotel connections intact despite larger unpaid bills. As Rural Municipality CAO, intervene lawfully.',
      introduction:
        'Discriminatory water shutoffs against marginalized settlements violate both Article 35(4) fundamental clean-water rights and Article 24 caste non-discrimination guarantees.',
      sections: [
        [
          '1. Constitutional & Statutory Violations',
          '**Selective Water Cutoff & Collective Punishment**: Punishing 45 Dalit families for unverified collective arrears while sparing hotel defaulters constitutes unlawful discrimination and human-rights denial.',
        ],
        [
          '2. Lawful Intervention Steps',
          '**Prohibit Main-Valve Closure Immediately**: Issue a formal Municipal Directive under LGOA & Water Utility bylaws forbidding blanket community shutoffs—directing the Samiti to keep taps running.',
          '**Audit All Defaulters Equally & Install Individual Meters**: Deploy municipal WASH technicians to audit *every* delinquent user equally (starting with commercial hotels), split collective lines into individual household meters, and settle genuine indigent household arrears cleanly via Municipal Social-Inclusion Relief Grants.',
        ],
      ],
      conclusion:
        'Halting discriminatory valve shutoffs, auditing commercial defaulters equally, and funding individual meters uphold constitutional water equality.',
    },
    ne: {
      title: 'घटना अध्ययन: बक्यौताको निहुँमा खानेपानी समितिले दलित बस्तीको मुख्य पानी लाइन बन्द गर्ने चेतावनी दिँदा',
      question:
        'सुक्खा जेठको गर्मीमा एक खानेपानी उपभोक्ता समितिले धेरै बक्यौता भएका ठूला होटलको धारा नकाटी रु. ६० हजार सामूहिक विवाद देखाएर ४५ घर दलित बस्तीको मुख्य भल्भ बन्द गर्ने चेतावनी दिएको छ । गाउँपालिकाका प्रमुख प्रशासकीय अधिकृतले के हस्तक्षेप गर्नुपर्छ ?',
      introduction:
        'आधारभूत स्वच्छ पिउने पानीको हक (धारा ३५(४)) र छुवाछूत तथा विभेदविरुद्धको हक (धारा २४) माथि कुनै समितिले विभेदकारी प्रतिबन्ध लगाउन पाउँदैन ।',
      sections: [
        [
          '१. संवैधानिक तथा कानुनी उल्लङ्घन',
          '**विभेदकारी सामूहिक दण्ड**: ठूला होटलको बक्यौता जोगाएर सीमान्तकृत बस्तीको सामूहिक धारा काट्नु गैरकानुनी विभेद र मानव अधिकार हनन हो ।',
        ],
        [
          '२. तत्काल हस्तक्षेप र दीर्घकालीन समाधान',
          '**मुख्य भल्भ बन्द गर्न तत्काल निषेध**: लोजोआ र खानेपानी कार्यविधिअन्तर्गत बस्तीको पानी रोक्न नपाइने लिखित आदेश जारी गरी आपूर्ति सुचारु राख्नुपर्छ ।',
          '**समान बक्यौता जाँच र व्यक्तिगत मिटर**: सबै होटल र ठूला उपभोक्ताको बक्यौता समान रूपले असुल गर्दै दलित बस्तीमा सामूहिक ट्यापको सट्टा **व्यक्तिगत मिटर र पालिकाको विपन्न सहुलियत कोष** बाट पुराना विवाद मिलान गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'सामूहिक पानी बन्द रोकी समान बक्यौता असुली र व्यक्तिगत मिटर जडान गर्नाले संवैधानिक समानता र जल-न्याय कायम हुन्छ ।',
    },
    rubric: [
      ['Restores drinking water supply immediately treating Dalit-ward cutoff as grave constitutional crime', 'दलित बस्तीको पानी रोक्ने कार्यलाई गम्भीर संवैधानिक अपराध मानी तत्काल धारा खुलाएको'],
      ['Files criminal complaint under Caste-Based Discrimination & Untouchability Act 2068', 'जातीय भेदभाव तथा छुवाछुत कसुर ऐन २०६८ बमोजिम दोषीविरुद्ध प्रहरी जाहेरी र पक्राउ गराएको'],
      ['Dissolves discriminatory user committee and enforces inclusive water-board governance', 'विभेदकारी उपभोक्ता समिति विघटन गरी समावेशी खानेपानी व्यवस्थापन पुनर्गठन गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4447',
    questionType: 'Case Study',
    subject: 'Civil Service Integrity & Whistleblowing',
    marks: 10,
    sourceTitle: 'Civil Service Act 2049, Corruption Prevention Act & RTI Act Sec. 29',
    sourcePath: CSA_PDF,
    en: {
      title: 'Case Study: Probationary *Nayab Subba* Witnessing Senior Clerk Backdating *Darta* Register',
      question:
        'Two months into probation, a newly recruited *Nayab Subba* at a District Office notices his supervising Senior Clerk erasing a blank reserved line inside the manual *Darta* register to backdate a disqualified firm’s bid appeal before the 7-day standstill window—warning the probationer to "stay quiet if he wants his probation confirmed." What should the probationer do?',
      introduction:
        'Testing newly inducted civil servants through complicity in *Darta* forgery strikes at administrative ethics when young officers feel most vulnerable.',
      sections: [
        [
          '1. Statutory Offense & Victimless Silence Trap',
          '**Public Document Forgery (*Sarkari Kagaj Kirte*)**: Backdating official *Darta* entries is a felony under Muluki Criminal Code and Corruption Prevention Act; passive silence risks making the probationer a complicit witness.',
        ],
        [
          '2. Safe, Strategic & Lawful Action Path',
          '**Quietly Document Contradictory Facts Without Open Brawl**: Note exact register page lines, scan/photograph digital GIOMS timestamps or surrounding serial entries discreetly without physical confrontation.',
          '**Escalate Confidentially Under RTI Sec. 29 / Head of Office**: Report the facts directly in a sealed confidential memo to the Chief District Officer / Head of Office (and CIAA/National Vigilance Center if the Head itself appears complicit), invoking **Whistleblower Protection under RTI Act Sec. 29** protecting probation fairness.',
          '**Push Structural Migration to Timestamped GIOMS**: Recommend locking manual *Darta* books permanently in favor of immutable GIOMS electronic registration.',
        ],
      ],
      conclusion:
        'Discreet evidence preservation and confidential escalation to the Office Head or CIAA protect both public procurement integrity and the probationer’s career.',
    },
    ne: {
      title: 'घटना अध्ययन: परीक्षणकालमा रहेका नायब सुब्बाले वरिष्ठ खरिदार/अधिकृतद्वारा दर्ता मिति सच्याएको देख्दा',
      question:
        'परीक्षणकाल (Probation) को दोस्रो महिनामा रहेका एक नयाँ नायब सुब्बाले वरिष्ठ कर्मचारीले खाली राखिएको दर्ता लाइनमा मिति पछाडि सारेर एक फर्मको उजुरी वैध बनाउँदै गरेको र ‘स्थायी हुन मन भए चुप लाग्न’ धम्की दिएको भोगे । ती सुब्बाले के गर्नुपर्छ ?',
      introduction:
        'दर्ता–चलानी मिति सच्याउनु सरकारी लिखत कीर्ते र भ्रष्टाचार कसुर हो; डर वा जागिरको लोभमा मौन बस्दा नयाँ कर्मचारीसमेत मतियार बन्ने खतरा हुन्छ ।',
      sections: [
        [
          '१. कसुर र परीक्षणकालको दबाब विश्लेषण',
          '**सरकारी लिखत कीर्ते**: दर्ता मिति पछाडि सारेर म्याद गुज्रेको निवेदन भित्र्याउनु फौजदारी र भ्रष्टाचार कसुर हो, जसले निष्पक्ष खरिद प्रक्रिया भत्काउँछ ।',
        ],
        [
          '२. सुरक्षित र कानुनसम्मत कदम',
          '**विवाद नगरी गोप्य प्रमाण अभिलेख**: सिधै झगडा नगरी वरपरका दर्ता क्रमसंख्या र डिजिटल समय अभिलेखको तथ्य गोप्य रूपमा सुरक्षित राख्नुपर्छ ।',
          '**कार्यालय प्रमुख वा अख्तियारमा गोप्य प्रतिवेदन**: सूचनाको हक ऐन दफा २९ को **सुराकी संरक्षण** अन्तर्गत कार्यालय प्रमुख (प्रजिअ) वा प्रमुखसमेत संलग्न भए अख्तियार/सतर्कता केन्द्रमा गोप्य लिखित जानकारी दिनुपर्छ ।',
          '**जिओम्स प्रणालीको वकालत**: म्यानुअल दर्ता ढड्डा बन्द गरी समय सच्याउन नमिल्ने डिजिटल GIOMS दर्ता लागू गर्न सुझाव दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'गोप्य प्रमाण संकलन र दफा २९ को संरक्षणअन्तर्गत उच्च वा निगरानी निकायमा प्रतिवेदन गर्दा इमानदार कर्मचारी र संस्थागत निष्ठा दुवै जोगिन्छन् ।',
    },
    rubric: [
      ['Refuses to backdate Darta entry citing Civil Service Act oath and Forgery prohibitions', 'निजामती सेवा आचरण र कीर्ते निषेध कानुनअनुसार दर्ता मिति सच्याउन स्पष्ट अस्वीकार गरेको'],
      ['Records chronological gap/refusal inside register remarks and seals untouched Darta log', 'दर्ता किताबमा वास्तविक समय र क्रमसङ्ख्या सुरक्षित राखी डिजिटल/भौतिक अभिलेख जोगाएको'],
      ['Reports coercion confidentially to CAO/Oversight while securing whistleblower protection', 'दबाबको गोप्य उजुरी माथिल्लो निकायमा पठाई नवनियुक्त कर्मचारीको सुरक्षा सुनिश्चित गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4448',
    questionType: 'Case Study',
    subject: 'Cultural Heritage & Urban Enforcement',
    marks: 10,
    sourceTitle: 'Ancient Monument Preservation Act 2013 & UNESCO Conservation Rules',
    sourcePath: HERITAGE_PDF,
    en: {
      title: 'Case Study: Heritage Engineer Halting Concrete Elevator Shaft Drilled Into Protected Malla-Era Wall',
      question:
        'During an inspection inside a World Heritage Monument Zone, a Municipal/Department of Archaeology (DoA) Heritage Engineer discovers a boutique heritage-hotel owner drilling deep steel rebar for an exterior concrete elevator shaft straight into a 17th-century Malla-era load-bearing lime-mortar courtyard wall using a questionable Ward "minor repair" pass. Act decisively.',
      introduction:
        'Irreversible concrete drilling into historic lime-mortar brickwork shatters structural authenticity and risks UNESCO World Heritage delisting.',
      sections: [
        [
          '1. Jurisdictional Supremacy of Ancient Monument Act',
          '**Invalid Ward Repair Permit**: Ward Chairs possess zero statutory authority under Ancient Monument Preservation Act 2013 Section 12 to permit structural RCC alterations inside protected Monument Zones without DoA architectural clearance.',
        ],
        [
          '2. Immediate Preservation Enforcement',
          '**Issue Immediate Stop-Work & Tool-Seizure Seal**: Halt drilling on the spot jointly with Municipal Police, photographing exposed historic masonry damage and issuing a formal Section 12 DoA Show-Cause & Suspension Notice.',
          '**Mandate Reversible Lime-Surkhi Structural Restoration**: Require the owner at personal expense—under certified DoA conservation architects—to dismantle the concrete anchorings carefully and stabilize the wall using traditional *Surkhi-Chuna* mortar rather than modern Portland cement.',
        ],
      ],
      conclusion:
        'Immediate stop-work seals and conservation-architect lime-mortar restoration defend irreplaceable Malla architecture cleanly.',
    },
    ne: {
      title: 'घटना अध्ययन: मल्लकालीन संरक्षित भित्तामा लिफ्ट बनाउन कंक्रिट ड्रिलिङ तत्काल रोक्ने सम्पदा इन्जिनियरको कदम',
      question:
        'विश्व सम्पदा क्षेत्रभित्र एक बुटिक होटल मालिकले वडाको सामान्य ‘मर्मत अनुमति’ देखाई १७औँ शताब्दीको मल्लकालीन चुना-सुर्की भित्तामा लिफ्ट बनाउन फलामे रड र कंक्रिट ड्रिल गरिरहेको सम्पदा इन्जिनियरले भेटे । के कारबाही गर्नुपर्छ ?',
      introduction:
        'ऐतिहासिक चुना-सुर्की संरचनामा सिमेन्ट र फलामे ड्रिलिङ गर्दा सम्पदाको मौलिकता सदाका लागि नष्ट भई युनेस्को सूचीबाट हट्ने खतरा हुन्छ ।',
      sections: [
        [
          '१. कानुनी क्षेत्राधिकारको स्पष्टता',
          '**वडा मर्मत पत्र अमान्य**: प्राचीन स्मारक संरक्षण ऐन २०१३ को दफा १२ अनुसार पुरातत्व विभागको स्वीकृतिबिना संरक्षित क्षेत्रमा संरचनागत फेरबदल गर्ने अनुमति वडाले दिनै सक्दैन ।',
        ],
        [
          '२. तत्काल संरक्षण र पुनर्निर्माण आदेश',
          '**तत्काल काम रोक्का र उपकरण जफत**: नगर प्रहरीको सहयोगमा तत्काल ड्रिलिङ रोकी क्षतिको फोटो मुचुल्का र दफा १२ को कारबाही सूचना थमाउनुपर्छ ।',
          '**परम्परागत सुर्की–चुनाबाटै मर्मत दायित्व**: धनीकै खर्चमा पुरातत्वका संरक्षण वास्तुविद्को निगरानीमा कंक्रिट रड हटाई परम्परागत **सुर्की–चुना र इँटा** प्रयोग गरेरै भित्ता यथावत् बनाउने आदेश दिनुपर्छ ।',
        ],
      ],
      conclusion:
        'तत्काल काम रोक्का र परम्परागत प्रविधिबाटै क्षति मर्मत गराउने निर्णयले अमूल्य मल्लकालीन सम्पदा र विश्व सम्पदा दर्जा सुरक्षित गर्छ ।',
    },
    rubric: [
      ['Issues immediate emergency stop-work order under Ancient Monument Preservation Act 2013', 'प्राचीन स्मारक संरक्षण ऐन २०१३ अनुसार ऐतिहासिक पर्खाल खन्ने कार्य तत्काल रोकेको'],
      ['Calls DoA structural/archaeological inspection assessing damage & revoking non-compliant permits', 'पुरातत्त्व विभागको प्राविधिक निरीक्षणबाट क्षति मूल्याङ्कन र अवैध नक्सा स्वीकृति खारेज गरेको'],
      ['Enforces lime-mortar heritage restoration penalties and blacklists negligent hoteliers', 'सुर्की-चुना प्रविधिबाट सम्पदा पुनर्निर्माण खर्च असुली र दोषीमाथि कानुनी मुद्दा चलाएको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4449',
    questionType: 'Case Study',
    subject: 'Rural Conflict Mediation & Irrigation Law',
    marks: 10,
    sourceTitle: 'Water Resources Act 2049 & Local Administration Act 2028',
    sourcePath: GEO_PDF,
    en: {
      title: 'Case Study: CDO Resolving Violent Upstream–Downstream Canal Gate Clash During Paddy Transplanting',
      question:
        'Severe June drought delays monsoon paddy (*Asar Ropai*) across two Tarai rural municipalities sharing a single community irrigation canal. Armed youths from the upstream village lock the regulator gate completely with concrete blocks—leaving 600 downstream farmers watching paddy seedlings wither and threatening a violent march on the headworks at dawn. Mediate and enforce peace.',
      introduction:
        'Water scarcity clashes turn lethal quickly unless District Security pairs immediate preventive headworks custody with science-based rotational *Warabandi* schedules.',
      sections: [
        [
          '1. Preventive Security & Legal Priority',
          '**Secure Headworks Immediately Without Bias**: Deploy neutral Armed Police Force/Nepal Police guards to the regulator gate overnight preventing dawn clashes while invoking Water Resources Act Section 7 equitable water priority.',
        ],
        [
          '2. Hydrological Rotational Solution (*Warabandi*)',
          '**Convene Joint *Palika*–Irrigation Engineer Mediation**: Bring both upstream and downstream *Kulo/Irrigation* Water-User Chairs together with the District Irrigation Engineer to calculate exact canal discharge (liters/sec).',
          '**Enforce Transparent Timed *Warabandi* Roster**: Institute a police-witnessed **72-Hour Upstream / 72-Hour Downstream Rotational Gate Schedule** monitored jointly by representatives from *both* villages—alongside emergency municipal solar/diesel tubewell relief for tail-end nurseries.',
        ],
      ],
      conclusion:
        'Neutral overnight gate security paired with engineer-verified *Warabandi* rotation schedules prevents bloodshed and saves both villages’ paddy crops.',
    },
    ne: {
      title: 'घटना अध्ययन: रोपाइँको सुक्खायाममा माथिल्लो र तल्लो गाउँबीच सिँचाइ नहरको ढोका बन्द विवाद समाधान',
      question:
        'असारको रोपाइँका बेला खडेरी परेपछि एउटै नहर प्रयोग गर्ने माथिल्लो गाउँका युवाले ढोका ढुङ्गाले थुनिदिँदा तल्लो गाउँका ६०० किसानको ब्याड सुकेको छ र भोलि बिहानै भाला–लाठीसहित नहरमा आक्रमण गर्ने तयारी छ । प्रजिअले यो द्वन्द्व कसरी समाधान गर्ने ?',
      introduction:
        'सिँचाइ पानीको विवाद समयमै वैज्ञानिक आलोपालो प्रणालीबाट नसुल्झाउँदा ग्रामीण समुदायबीच भयावह हिंसा भड्किने खतरा हुन्छ ।',
      sections: [
        [
          '१. रात्रिकालीन तटस्थ सुरक्षा र कानुनी प्राथमिकता',
          '**मुहानमा तत्काल निष्पक्ष प्रहरी परिचालन**: राति नै मुहानमा प्रहरी र सशस्त्र खटाई बिहानी झडप रोक्दै जलस्रोत ऐन दफा ७ को समन्यायिक पानी वितरण नियम लागू गर्नुपर्छ ।',
        ],
        [
          '२. प्राविधिक आलोपालो प्रणाली (Warabandi) र वार्ता',
          '**दुवै पालिका र सिँचाइ इन्जिनियरको संयुक्त बैठक**: दुवै गाउँका जल उपभोक्ता अध्यक्ष र इन्जिनियर राखी नहरको वास्तविक पानी प्रवाह मापन गर्नुपर्छ ।',
          '**७२-घण्टे आलोपालो र दुवै पक्षको साक्षी निगरानी**: सुरक्षाकर्मी र दुवै गाउँका प्रतिनिधिको रोहवरमा **७२ घण्टा माथिल्लो र ७२ घण्टा तल्लो गाउँमा पानी छोड्ने तालिका** तथा पुछारका किसानलाई वैकल्पिक बोरिङ पम्प सहजीकरण गर्नुपर्छ ।',
        ],
      ],
      conclusion:
        'मुहानमा निष्पक्ष सुरक्षा र इन्जिनियर-प्रमाणित ७२-घण्टे आलोपालो वितरणले रक्तपात रोकी दुवै गाउँको धान खेती बचाउँछ ।',
    },
    rubric: [
      ['Separates warring upstream-downstream crowds with police cordon before convening joint talks', 'प्रहरी सुरक्षा घेराबाट झडप रोकी उपल्लो र तल्लो तटीय किसानबीच संयुक्त संवाद चलाएको'],
      ['Establishes scientific rotational water-sharing (*Palo*) schedule calibrated to canal discharge', 'नहरको पानी बहावअनुसार वैज्ञानिक आलोपालो (पालो) वितरण तालिका तत्काल लागू गरेको'],
      ['Deploys municipal/security joint gatekeepers and coordinates drought crop-loss relief', 'गेट सुरक्षामा संयुक्त निगरानी राखी खडेरी प्रभावित किसानलाई वैकल्पिक राहत समन्वय गरेको'],
    ],
  }),
  p4Q({
    id: 'PSC-WR-4450',
    questionType: 'Case Study',
    subject: 'Treasury Ethics & Electoral Neutrality',
    marks: 10,
    sourceTitle: 'FPFAA 2076 Sec. 24, Constitution Art. 247 & Election Code of Conduct',
    sourcePath: FIN_PDF,
    en: {
      title: 'Case Study: DTCO Chief Pressured by Cabinet Aide to Release Unbudgeted Pre-Election Relief Cash',
      question:
        'Ten days before national House elections under an active Election Code of Conduct, an official from the Chief Minister’s Secretariat phones the District Treasury Comptroller Office (DTCO) Chief demanding immediate TSA release of Rs. 90 lakh under a newly invented "special constituency flood-compensation list" lacking LMBIS appropriation codes or Election Commission prior exemption. Decide the DTCO Chief’s action.',
      introduction:
        'Treasury comptrollers act as constitutional circuit-breakers stopping unauthorized pre-election partisan cash handouts out of the Consolidated Fund.',
      sections: [
        [
          '1. Double Legal Barrier Diagnosis',
          '**No LMBIS Appropriation + Election Code Violation**: Releasing unbudgeted discretionary relief cash within 10 days of voting violates *both* Constitution Art. 119/204 (no payment without Appropriation Act authority) and Election Commission Code of Conduct bans on pre-poll voter inducements.',
        ],
        [
          '2. Firm Treasury Action Steps',
          '**Enforce Automated CGAS/TSA System Lock**: Inform the caller politely that DTCOs are strictly barred from generating disbursement tokens outside valid LMBIS budget line items and verified ministry *Akhtiyari* approvals.',
          '**Require Written Appropriation & Election Commission Clearance**: Issue a brief respectful note clarifying that even legitimate urgent calamity payments during elections require valid approved budget heads plus written Election Commission waiver—protecting the DTCO Chief from personal *Beruju* and EC censure.',
        ],
      ],
      conclusion:
        'Enforcing LMBIS appropriation locks and Election Commission clearance rules protects the Consolidated Fund from pre-election cash raiding.',
    },
    ne: {
      title: 'घटना अध्ययन: निर्वाचनको १० दिनअघि बजेट कोड र आयोग अनुमतिबिना रु. ९० लाख निकासा गर्न कोलेनिका प्रमुखमाथि दबाब',
      question:
        'निर्वाचन आचारसंहिता लागू भएकै बेला मतदानको १० दिनअघि मुख्यमन्त्रीको सचिवालयबाट एक पदाधिकारीले कोलेनिका प्रमुखलाई फोन गरी LMBIS बजेट कोड र निर्वाचन आयोगको सहमतिबिनै ‘विशेष राहत सूची’ को रु. ९० लाख तत्काल TSA बाट निकासा दिन दबाब दिएका छन् । के निर्णय लिनुहुन्छ ?',
      introduction:
        'कोष तथा लेखा नियन्त्रक कार्यालय (DTCO) सञ्चित कोषबाट निर्वाचनको मुखमा हुने अनधिकृत नगद वितरण रोक्ने प्रमुख संवैधानिक द्वारपाल हो ।',
      sections: [
        [
          '१. दोहोरो संवैधानिक तथा कानुनी अवरोध',
          '**बजेट र आचारसंहिता उल्लङ्घन**: विनियोजन ऐन र अख्तियारीबिना कोष खर्च गर्नु संविधानको धारा ११९/२०४ को उल्लङ्घन हो भने मतदानअघि नयाँ नगद बाँड्नु निर्वाचन आचारसंहिताविपरीत हो ।',
        ],
        [
          '२. कोलेनिका प्रमुखको दृढ कदम',
          '**सिगास/टीएसए प्रणालीगत बन्देज स्पष्ट पार्ने**: स्वीकृत बजेट उपशीर्षक र अख्तियारीबिना प्रणालीबाटै निकासा आदेश बन्न नसक्ने शिष्ट तर अटल जवाफ दिनुपर्छ ।',
          '**लिखित आदेश र निर्वाचन आयोग स्वीकृति अनिवार्य**: साँचो विपद् राहत नै भए पनि वैध बजेट शीर्षक र **निर्वाचन आयोगको लिखित पूर्वसहमति** आए मात्र नियमानुसार प्रक्रिया अघि बढ्ने स्पष्ट राखी सरकारी कोष जोगाउनुपर्छ ।',
        ],
      ],
      conclusion:
        'विनियोजन अख्तियारी र निर्वाचन आयोगको सहमतिबिनाको निकासा रोक्नु नै कोलेनिका प्रमुखको संवैधानिक निष्ठता र बेरुजु सुरक्षा हो ।',
    },
    rubric: [
      ['Blocks unbudgeted cash distribution violating Election Code of Conduct and Fiscal Act', 'निर्वाचन आचारसंहिता र आर्थिक कार्यविधि ऐनविपरीतको गैरबजेटरी नगद वितरण रोकेको'],
      ['Provides lawful District Disaster Fund alternative strictly for verified life-saving relief only', 'वास्तविक पीडितका लागि प्रमाणित र पारदर्शी विपद् कोषबाट मात्र मानवीय सहायता प्रस्ताव गरेको'],
      ['Records written treasury compliance objection protecting DTCO against audit/CIAA liability', 'लिखित कोष कानुनी असहमति राखी लेखापरीक्षण र अख्तियारको दायित्वबाट जोगिएको'],
    ],
  }),
];
