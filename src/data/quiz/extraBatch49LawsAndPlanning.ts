import type { QuizQuestion } from '../../types/assessment';

export const EXTRA_BATCH49_LAWS_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-LAW-1116',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Press & Expression',
    topicId: 'LAW-CON',
    topic: 'Freedom of Opinion (`Art. 17(2)(a)`) & Right to Communication (`Art. 19` — No Pre-Censorship)',
    subtopicId: 'LAW-CON-114',
    subtopic: 'Ban on Prior Restraint, Press Closure Protection & Reasonable Statutory Restrictions',
    question:
      'Under **Article 19 (*Right to Communication*)** read with **Article 17(2)(a)** of the Constitution of Nepal, what vital institutional protections shield **newspapers, digital portals, and broadcasters** from arbitrary executive suppression?',
    questionNe:
      'नेपालको संविधानको **धारा १९ (सञ्चारको हक)** र **धारा १७(२)(क)** ले **पत्रपत्रिका, डिजिटल पोर्टल र प्रसारण माध्यम** लाई कार्यपालिकाको स्वेच्छाचारी नियन्त्रणबाट जोगाउन के–के संवैधानिक सुरक्षा प्रदान गरेका छन्?',
    options: [
      {
        key: 'A',
        text: '**No prior censorship (`पूर्व–प्रतिबन्ध नलगाइने`)** of news/editorial publication or broadcasting; **no seizure/confiscation (`जफत नहुने`)** of printing press/equipment merely for publishing content; and **no cancellation of press/broadcasting registration**—subject only to narrowly tailored **reasonable legal restrictions** (`sovereignty, territorial integrity, nationality, harmonious ethnic relations, public decency/morality, contempt of court, incitement to offense, or defamation`)',
        textNe: 'कुनै समाचार वा सम्पादकीय प्रकाशन/प्रसारण गर्नुअघि **पूर्व–प्रतिबन्ध (`Pre-censorship`) लगाउन नपाइने**, कुनै सामग्री प्रकाशन गरेकै कारण **छापाखाना वा उपकरण जफत नगरिने**, तथा **पत्रपत्रिका वा प्रसारण संस्थाको दर्ता खारेज नगरिने** ग्यारेन्टी छ (*सार्वभौमसत्ता, अखण्डता, सामाजिक सद्भाव, सार्वजनिक शिष्टाचार/नैतिकता, अदालतको अवहेलना, मानहानि वा अपराध दुरुत्साहन रोक्न कानुनद्वारा मनासिब प्रतिबन्ध बाहेक*)',
      },
      {
        key: 'B',
        text: 'Ministry of Communication may shut down any daily newspaper permanently without statutory trial',
        textNe: 'सञ्चार मन्त्रालयले सुनुवाइबिना कुनै पनि दैनिक पत्रिका सधैँका लागि बन्द गर्न पाउँछ',
      },
      {
        key: 'C',
        text: 'All news editorials must first obtain written police clearance 48 hours before printing',
        textNe: 'प्रत्येक समाचार छाप्नु ४८ घण्टाअघि प्रहरीको लिखित अनुमति अनिवार्य छ',
      },
      {
        key: 'D',
        text: 'Article 19 protects radio stations only and excludes printed newspapers and internet portals',
        textNe: 'धारा १९ ले रेडियो मात्र समेट्छ, पत्रपत्रिका र अनलाइन माध्यम समेट्दैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Notice the **Emergency Non-Derogable Shield (`Art. 273(10)`)**: during a proclaimed State of Emergency, fundamental rights like `Art. 17(2)` and `Art. 19` may be restricted, **EXCEPT** core non-derogable rights—**`Art. 16` (Dignity), `20(1/2/4/5/6/7/9)`, `21`, `22`, `24`, `29`, `38(3)`, `39(2/3)`, `40(2)`, `42`, `43`, `45`, and `46` (Habeas Corpus)**—which can NEVER be suspended!',
    explanationNe:
      'धारा १९ का तीन मुख्य कवच: (१) **पूर्व–प्रतिबन्ध निषेध**, (२) **प्रकाशन वा प्रसारण बन्द वा दर्ता खारेज नहुने**, र (३) **सञ्चार उपकरण जफत नहुने**; यद्यपि राष्ट्रहित, अदालतको अवहेलना र मानहानिमा कानुनी सीमा रहन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 17, 19 & 273(10)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1117',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Property & Women',
    topicId: 'LAW-CON',
    topic: 'Right to Property (`Art. 25`) & Rights of Women (`Art. 38`) — Expropriation vs Affirmative Representation',
    subtopicId: 'LAW-CON-115',
    subtopic: 'Public-Interest Acquisition With Compensation & Reproductive, Lineage and Violence-Free Guarantees',
    question:
      'Which matching of constitutional safeguards under **Article 25 (*Right to Property*)** and **Article 38 (*Rights of Women*)** of the Constitution of Nepal is **100% accurate**?',
    questionNe:
      'नेपालको संविधानको **धारा २५ (सम्पत्तिको हक)** र **धारा ३८ (महिलाको हक)** अन्तर्गतका संवैधानिक व्यवस्थाबारे कुन विवरण **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Article 25 bars the State from ever acquiring private land for highways even with full market compensation',
        textNe: 'धारा २५ ले राजमार्ग निर्माणका लागि समेत क्षतिपूर्ति दिएर जग्गा अधिग्रहण गर्न राज्यलाई रोक लगाउँछ',
      },
      {
        key: 'B',
        text: 'Article 38 restricts women exclusively to domestic employment and denies property rights',
        textNe: 'धारा ३८ ले महिलालाई पारिवारिक सम्पत्ति र सार्वजनिक निकायको सहभागिताबाट वञ्चित गर्दछ',
      },
      {
        key: 'C',
        text: 'State land reforms require compensating landowners solely after 50 years with zero valuation',
        textNe: 'भूमिसुधारका लागि राज्यले जग्गा लिँदा ५० वर्षपछि मात्र मूल्यहीन कागज दिने व्यवस्था छ',
      },
      {
        key: 'D',
        text: '**Article 25** empowers citizens to acquire, own, sell, and enjoy property (*while permitting taxation & progressive land reform*), and bars private property requisition **except for public interest (`सार्वजनिक हित`) with legally determined compensation (`क्षतिपूर्ति`)**; **Article 38** guarantees women **equal lineage rights (`समान वंशीय हक`)**, **safe motherhood & reproductive health**, **criminalization of physical/mental/sexual/traditional violence**, **proportional inclusive state participation**, and **equal right in property & family affairs**',
        textNe: '**धारा २५** ले सम्पत्तिको आर्जन, भोग, बेचबिखनको हक दिँदै **सार्वजनिक हितका लागि कानुनबमोजिम क्षतिपूर्ति दिएर बाहेक** राज्यले निजी सम्पत्ति अधिग्रहण गर्न नपाउने (*भूमि सुधार बाहेक*) सुनिश्चित गर्छ; र **धारा ३८** ले महिलालाई **लैङ्गिक भेदभावबिना समान वंशीय हक, सुरक्षित मातृत्व तथा प्रजनन स्वास्थ्य, हिंसाविरुद्ध दण्ड र क्षतिपूर्ति, राज्यका सबै निकायमा समानुपातिक समावेशी सहभागिता, तथा सम्पत्ति र पारिवारिक मामिलामा दम्पतीको समान हक** प्रत्याभूत गर्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Note **Article 25(4) Proviso**: Even progressive **scientific land reform (`वैज्ञानिक भूमिसुधार`)** targeting agricultural productivity/social justice is constitutionally shielded so landlords cannot nullify ceiling reforms—paired with fair statutory compensation in **Land Acquisition Act 2034** for public infrastructure!',
    explanationNe:
      'धारा २५(४) ले सार्वजनिक हित, वैज्ञानिक भूमिसुधार र करका विषयमा राज्यलाई नियमनको अधिकार सुरक्षित राख्दै **स्वेच्छाचारी जफत (`Confiscation`)** बाट निजी सम्पत्ति जोगाएको छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 25 & 38',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1118',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Vulnerable Groups',
    topicId: 'LAW-CON',
    topic: 'Rights of Children (`Art. 39`), Senior Citizens (`Art. 41`) & Social Justice (`Art. 42`)',
    subtopicId: 'LAW-CON-116',
    subtopic: 'Ban on Child Labor/Military Use, Juvenile Justice & Proportional Inclusion Groups',
    question:
      'Under **Articles 39, 41, and 42** of the Constitution of Nepal, which group of protections applies to **Children**, **Senior Citizens**, and **Social Justice (`सामाजिक न्याय`)**?',
    questionNe:
      'नेपालको संविधानका **धारा ३९, ४१ र ४२** अन्तर्गत क्रमशः **बालबालिका, ज्येष्ठ नागरिक र सामाजिक न्याय** का हकबारे कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Children aged 12 may lawfully be recruited into armed combat or hazardous factory shifts under Art. 39',
        textNe: 'धारा ३९ ले १२ वर्षका बालबालिकालाई जोखिमपूर्ण कारखाना र सशस्त्र द्वन्द्वमा भर्ती गर्न अनुमति दिन्छ',
      },
      {
        key: 'B',
        text: '**Article 39** secures a child’s **name/birth registration, education, health, child-friendly justice (`बालमैत्री न्याय`), and bans child marriage, hazardous child labor, armed recruitment, and corporal/mental torture** (*with State compensation from perpetrators*); **Article 41** grants **Senior Citizens** special State protection & social security; and **Article 42** entitles socially backward groups (*including indigenous, Dalit, Madhesi, Tharu, Muslim, minority, marginalized, disabled, gender/sexual minorities, farmers, laborers, youth, conflict victims*) to **participate in State bodies on the principle of proportional inclusion (`समानुपातिक समावेशी सिद्धान्त`)**',
        textNe: '**धारा ३९** ले बालबालिकाको पहिचान/जन्मदर्ता, शिक्षा–स्वास्थ्य, **बालमैत्री न्याय**, तथा **बालविवाह, जोखिमपूर्ण श्रम, सेना/प्रहरीमा प्रयोग र यातना निषेध** (*पीडकबाट क्षतिपूर्तिसहित*) गर्दछ; **धारा ४१** ले **ज्येष्ठ नागरिक** लाई राज्यबाट विशेष संरक्षण र सामाजिक सुरक्षा हक दिन्छ; र **धारा ४२** ले पिछडिएका वर्ग/समुदायलाई **समानुपातिक समावेशी सिद्धान्तका आधारमा राज्यका निकायमा सहभागिता** र सहिद/द्वन्द्वपीडित परिवारलाई विशेष अवसर प्रदान गर्दछ',
      },
      {
        key: 'C',
        text: 'Article 42 forbids disabled citizens and sexual/gender minorities from holding public employment',
        textNe: 'धारा ४२ ले अपाङ्गता भएका र लैङ्गिक अल्पसङ्ख्यकलाई सरकारी सेवामा निषेध गर्दछ',
      },
      {
        key: 'D',
        text: 'Senior citizens under Article 41 are stripped of voting rights after age 70',
        textNe: 'धारा ४१ अनुसार ७० वर्ष नाघेका ज्येष्ठ नागरिकको मताधिकार खोसिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'High-yield detail in **Art. 42**: Nepal was one of South Asia’s constitutional pioneers explicitly naming **Gender and Sexual Minorities (`लैङ्गिक तथा यौनिक अल्पसङ्ख्यक`)** inside **Articles 12, 18, and 42**! Note also **Art. 39(10)** protects helpless/orphaned/street children under special State guardianship.',
    explanationNe:
      'नेपालको संविधान दक्षिण एसियामै **धारा १२, १८ र ४२** मार्फत **लैङ्गिक तथा यौनिक अल्पसङ्ख्यक** का हक स्पष्ट रूपमा समेट्ने अग्रणी संविधान हो।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 39, 41 & 42',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1119',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Appointments',
    topicId: 'LAW-CON',
    topic: 'Constitutional Council (`Art. 284`) Composition & Parliamentary Hearing Committee (`Art. 292`)',
    subtopicId: 'LAW-CON-117',
    subtopic: 'Six-Member Apex Nominating Body, `45`-Day Before Vacancy Rule & 15-Member Joint Hearing',
    question:
      'Under **Articles 284 and 292 of the Constitution of Nepal**, who comprises the **Constitutional Council (`संवैधानिक परिषद्`)**, and which nominees must pass a **Parliamentary Hearing (`संसदीय सुनुवाइ`)** before Presidential appointment?',
    questionNe:
      'नेपालको संविधानको **धारा २८४ र २९२** बमोजिम **संवैधानिक परिषद्** मा को–को सदस्य रहन्छन् र राष्ट्रपतिबाट नियुक्त हुनुअघि **संसदीय सुनुवाइ** कुन–कुन पदमा अनिवार्य हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Constitutional Council consists solely of the Cabinet Ministers without the Judiciary or Opposition Leader',
        textNe: 'संवैधानिक परिषद्‌मा प्रधानन्यायाधीश र विपक्षी दलको नेताविना केवल मन्त्रीहरू मात्र रहन्छन्',
      },
      {
        key: 'B',
        text: 'Parliamentary Hearing is required for every local ward secretary and school teacher',
        textNe: 'प्रत्येक वडा सचिव र विद्यालय शिक्षकको नियुक्तिका लागि संसदीय सुनुवाइ अनिवार्य छ',
      },
      {
        key: 'C',
        text: '**Constitutional Council (`Art. 284`)** has **6 members**: **Prime Minister (Chair)**, **Chief Justice**, **Speaker of HoR**, **Chair of National Assembly**, **Leader of the Principal Opposition Party in HoR**, and **Deputy Speaker of HoR** (*recommends CJ and Constitutional Body Chiefs/Members, normally 1 month prior to vacancy*); and under **Article 292**, a **15-member Joint Parliamentary Committee** (*12 HoR + 3 NA*) holds hearings for **Chief Justice, Supreme Court Justices, Judicial Council Members, Constitutional Body Chiefs/Members, and Ambassadors**',
        textNe: '**संवैधानिक परिषद् (`धारा २८४`)** मा **६ सदस्य**: **प्रधानमन्त्री (अध्यक्ष)**, **प्रधानन्यायाधीश**, **प्रतिनिधि सभाका सभामुख**, **राष्ट्रिय सभाका अध्यक्ष**, **प्रमुख प्रतिपक्षी दलको नेता** र **प्रतिनिधि सभाका उपसभामुख** रहन्छन्; अनि **धारा २९२** बमोजिम **१५ सदस्यीय संयुक्त संसदीय सुनुवाइ समिति** (*१२ प्रतिनिधि सभा + ३ राष्ट्रिय सभा*) मा **प्रधानन्यायाधीश, सर्वोच्चका न्यायाधीश, न्याय परिषद् सदस्य, संवैधानिक निकायका प्रमुख/पदाधिकारी र राजदूत** को सुनुवाइ अनिवार्य हुन्छ',
      },
      {
        key: 'D',
        text: 'The President sits as Chairperson of the Constitutional Council and casts two tie-breaking votes',
        textNe: 'राष्ट्रपति संवैधानिक परिषद्को अध्यक्ष भई निर्णायक मत खसाल्छन्',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield PSC trap: **Supreme Court Justices** are recommended by the **Judicial Council (`Art. 153`)** (NOT Constitutional Council!), yet they STILL undergo **Parliamentary Hearing (`Art. 292`)**! Conversely, the **Chief Justice** is recommended by the **Constitutional Council (`Art. 284`)** from among SC Justices with ≥3 years service (*and also passes Parliamentary Hearing!*). Also notice **1-month (`1 महिना`)** prior recommendation rule in Art. 284(3) vs **45-day** rejection rule!',
    explanationNe:
      'महत्त्वपूर्ण परीक्षा भेद: **सर्वोच्च अदालतका न्यायाधीश** लाई न्याय परिषद्ले सिफारिस गर्छ (संवैधानिक परिषद्ले होइन), तर **संसदीय सुनुवाइ** चाहिँ प्रधानन्यायाधीश र न्यायाधीश दुवैमा हुन्छ; अनि **महान्यायाधिवक्ता (`धारा १५७`)** को संसदीय सुनुवाइ हुँदैन!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 284 & 292',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1120',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Law — Attorney General',
    topicId: 'LAW-CON',
    topic: 'Attorney General of Nepal (`Part 12`, Arts. 157–161) — Chief Legal Advisor & Prosecutorial Control',
    subtopicId: 'LAW-CON-118',
    subtopic: 'Pleasure Tenure, Exclusive Decision to Prosecute/Withdraw State Cases & Parliamentary Speaking Right',
    question:
      'Under **Part 12 (Articles 157–161)** of the Constitution of Nepal, which combination accurately describes the appointment, authority, and constitutional privileges of the **Attorney General (`महान्यायाधिवक्ता`)**?',
    questionNe:
      'नेपालको संविधानको **भाग १२ (धारा १५७–१६१)** बमोजिम **महान्यायाधिवक्ता** को नियुक्ति, अधिकार र विशेषाधिकारसम्बन्धी कुन विवरण **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Appointed by the **President on the Prime Minister’s recommendation**, holding office **at the Prime Minister’s pleasure (`प्रधानमन्त्रीले चाहेसम्म`)** with **Supreme Court Justice eligibility**; serves as **Chief Legal Advisor to the Government**, **exclusively decides whether to initiate or withdraw criminal prosecutions on behalf of Nepal (`Art. 158(2)`)**, may appear in any Nepali court, and holds the **right to attend and address Federal Parliament/committees—but WITHOUT the right to vote (`Art. 159`)**',
        textNe: '**प्रधानमन्त्रीको सिफारिसमा राष्ट्रपतिबाट नियुक्त** भई **प्रधानमन्त्रीले चाहेसम्म (`Pleasure`)** पदमा रहने (*सर्वोच्च अदालतको न्यायाधीशसरह योग्यता*); नेपाल सरकारको **मुख्य कानुनी सल्लाहकार** का रूपमा सरकारवादी मुद्दा चलाउने/नचलाउने अन्तिम निर्णय गर्ने (**धारा १५८(२)**), जुनसुकै अदालतमा बहस गर्न पाउने र **सङ्घीय संसद्/समितिमा उपस्थित भई राय राख्न पाउने तर मतदान गर्न नपाउने (`धारा १५९`)** विशेषाधिकार रहन्छ',
      },
      {
        key: 'B',
        text: 'Serves a fixed 6-year term removable solely by 2/3 impeachment and votes in Cabinet/Parliament',
        textNe: '६ वर्षे स्थिर कार्यकाल रही महाभियोगबाट मात्र हट्ने र संसद्‌मा मतदान समेत गर्न पाउने पद हो',
      },
      {
        key: 'C',
        text: 'Must undergo Parliamentary Hearing under Art. 292 and works strictly under High Court registrars',
        textNe: 'महान्यायाधिवक्ताको संसदीय सुनुवाइ अनिवार्य छ र उच्च अदालत रजिस्ट्रार मातहत रहन्छन्',
      },
      {
        key: 'D',
        text: 'Has zero authority over provincial Chief Attorneys or criminal prosecution policies',
        textNe: 'मुख्य न्यायाधिवक्ता वा फौजदारी अभियोजन नीतिमा महान्यायाधिवक्ताको कुनै संलग्नता हुँदैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Contrast **Attorney General (`Art. 157`)** with **Chief Attorney (`मुख्य न्यायाधिवक्ता`, Art. 160)** at Provincial level: Chief Attorney is appointed by the **Provincial Governor on Chief Minister’s recommendation** (`High Court Judge eligibility`), serves at the **CM’s pleasure**, and addresses the Provincial Assembly without voting rights (*analogous to AG federally!*).',
    explanationNe:
      'प्रदेश तहमा **मुख्य न्यायाधिवक्ता (`धारा १६०`)** मुख्यमन्त्रीको सिफारिसमा प्रदेश प्रमुखबाट नियुक्त हुन्छन् (उच्च अदालतको न्यायाधीश योग्यता) र प्रदेश सभामा बोल्न पाउँछन् तर मतदान गर्न पाउँदैनन्!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Articles 157–161',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1121',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Local Governance & Justice',
    topicId: 'LAW-LOC',
    topic: 'Local Judicial Committee (`न्यायिक समिति`, Art. 217 + `LGOA 2074` Sec. 47) — Composition & Twofold Jurisdiction',
    subtopicId: 'LAW-LOC-25',
    subtopic: 'Deputy Mayor/Vice-Chair + 2 Assembly Members; Section 47(1) Adjudication vs 47(2) Mediation Only',
    question:
      'Under **Article 217 of the Constitution** and **Section 47 of the Local Government Operation Act 2074 BS (`स्थानीय सरकार सञ्चालन ऐन`)**, how is the **3-member Judicial Committee (`न्यायिक समिति`)** structured and its **two-tier jurisdiction** split?',
    questionNe:
      'संविधानको **धारा २१७** र **स्थानीय सरकार सञ्चालन ऐन, २०७४ (दफा ४७)** बमोजिम **३ सदस्यीय न्यायिक समिति** को गठन र दुई प्रकारको क्षेत्राधिकार कसरी विभाजन गरिएको छ?',
    options: [
      {
        key: 'A',
        text: 'Chaired by the Mayor with power to impose life imprisonment for murder and treason',
        textNe: 'मेयरको अध्यक्षतामा गठन भई ज्यान र राजद्रोह मुद्दामा जन्मकैद सजाय दिन पाउँछ',
      },
      {
        key: 'B',
        text: 'Consists strictly of 3 Supreme Court justices appointed permanently to each Rural Municipality',
        textNe: 'प्रत्येक गाउँपालिकामा सर्वोच्च अदालतका ३ स्थायी न्यायाधीशहरू रहन्छन्',
      },
      {
        key: 'C',
        text: 'Judicial Committee decisions can never be appealed to the District Court under any statute',
        textNe: 'न्यायिक समितिको निर्णयविरुद्ध जिल्ला अदालतमा पुनरावेदन कहिल्यै लाग्दैन',
      },
      {
        key: 'D',
        text: 'Chaired by the **Deputy Mayor / Rural Municipality Vice-Chair** plus **2 members elected by the Municipal/Rural Assembly from among its members**; under **Sec. 47(1)** it may **adjudicate (`निरूपण`)** 13 minor local disputes (*boundary/canal/crops, minor wages, senior citizen maintenance, house rent, etc.*), whereas under **Sec. 47(2)** (*land encroachment, divorce/family disputes, up to 1-year jail slander/assault, ≤NPR 2.5M contractual disputes*), it may act **STRICTLY via Mediation (`मेलमिलाप मात्र`)**—with **35-day appeal to the District Court** (`Sec. 51`)',
        textNe: '**नगर उपप्रमुख / गाउँपालिका उपाध्यक्षको संयोजकत्वमा सभाबाट निर्वाचित २ सदस्य** सहित ३ सदस्यीय हुन्छ; **दफा ४७(१)** का १३ प्रकारका साना स्थानीय विवादमा **निर्णय/निरूपण** गर्न पाउँछ, तर **दफा ४७(२)** (*जग्गा मिचिएको, पति–पत्नी विवाद, १ वर्षसम्म कैद हुने गाली–कुटपिट, २५ लाखसम्मको बिगो*) मा **केवल मेलमिलापको माध्यमबाट मात्र** विवाद निरूपण गर्न पाउँछ—र निर्णयमा चित्त नबुझे **३५ दिनभित्र जिल्ला अदालतमा पुनरावेदन (`दफा ५१`)** लाग्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Huge practical PSC distinction: Under **Sec. 47(2)** (*e.g., divorce/spousal conflict, ≤1 yr criminal hurt, ≤NPR 2.5M civil claims*), the Judicial Committee **CANNOT impose a binding judgment if mediation fails**—it must forward/advise parties to the **District Court**! Appeal window against Sec. 47(1) rulings = **`35 days` to District Court**.',
    explanationNe:
      'महत्त्वपूर्ण सूक्ष्म भेद: **दफा ४७(१)** मा मात्र निर्णय गर्न पाइन्छ; **दफा ४७(२)** का विवादमा **मेलमिलाप नभए निर्णय सुनाउन मिल्दैन** (अदालत जान पठाउनुपर्छ)! निर्णयविरुद्ध **३५ दिनभित्र जिल्ला अदालत** मा पुनरावेदन लाग्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution Art. 217 & Local Government Operation Act 2074 (Secs. 46–54)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1122',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Constitutional Finance',
    topicId: 'LAW-CON',
    topic: 'Federal Financial Procedures (`Part 10`, Arts. 115–125) — Contingency Fund, Vote on Account & Vote of Credit',
    subtopicId: 'LAW-CON-119',
    subtopic: 'Distinguishing `Art. 121` Supplementary, `Art. 122` Vote on Account (`1/3`), `Art. 123` Vote of Credit & `Art. 124` Contingency',
    question:
      'Under **Part 10 (*Federal Financial Procedures*, Articles 121–124)** of the Constitution of Nepal, which distinction among **Supplementary Estimates**, **Vote on Account (`पेश्की खर्च`)**, **Vote of Credit (`उधारो खर्च`)**, and the **Contingency Fund (`आकस्मिक कोष`)** is **100% accurate**?',
    questionNe:
      'नेपालको संविधानको **भाग १० (सङ्घीय आर्थिक कार्यप्रणाली — धारा १२१–१२४)** बमोजिम **पूरक अनुमान, पेश्की खर्च, उधारो खर्च र आकस्मिक कोष** बीचको कुन भेद **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Vote on Account allows spending 100% of the annual budget without presenting an Appropriation Bill',
        textNe: 'पेश्की खर्चले विनियोजन विधेयक पेश नगरीकनै वार्षिक बजेटको १००% खर्च गर्न दिन्छ',
      },
      {
        key: 'B',
        text: '**Supplementary Estimate (`Art. 121`)** covers shortfalls or new unanticipated services mid-year; **Vote on Account (`पेश्की खर्च`, Art. 122)** lets Parliament authorize **up to `one-third (1/3)` of estimated expenditure** for a fiscal year while the Appropriation Bill is still under debate; **Vote of Credit (`उधारो खर्च`, Art. 123)** allows urgent spending **without itemized breakdown** during **national emergency/war/calamity**; and the **Federal Contingency Fund (`Art. 124`)** finances unforeseen emergencies subject to prompt parliamentary reimbursement',
        textNe: '**पूरक अनुमान (`धारा १२१`)** चालु वर्षमा रकम अपुग भए वा नयाँ खर्च आवश्यक परे पेश हुन्छ; **पेश्की खर्च (`धारा १२२`)** विनियोजन विधेयक विचाराधीन छँदै अनुमानित व्ययको **एक–तिहाइ (`१/३`) मा नबढ्ने गरी** खर्च चलाउन पारित गरिन्छ; **उधारो खर्च (`धारा १२३`)** राष्ट्रिय सङ्कट/युद्ध/प्राकृतिक प्रकोपमा **विवरण नखुलाई** एकमुष्ट पारित हुन्छ; र **आकस्मिक कोष (`धारा १२४`)** बाट आकस्मिक कार्यमा खर्च गरी पछि संसद्‌बाट शोधभर्ना गरिन्छ',
      },
      {
        key: 'C',
        text: 'Vote of Credit can be spent secretly forever without any statutory Act of Parliament',
        textNe: 'उधारो खर्चका लागि संसद्‌बाट कहिल्यै ऐन पारित गर्नुपर्दैन',
      },
      {
        key: 'D',
        text: 'Budget Day under Article 119(3) falls on Asar 32 every fiscal year',
        textNe: 'धारा ११९(३) अनुसार सङ्घीय बजेट प्रत्येक वर्ष असार ३२ गते पेश गरिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Know the **3 Constitutional Budget Dates**: **Federal Budget (`Art. 119(3)`)** = **Jestha 15**; **Provincial Budget (`IGFA`)** = **Asar 1**; **Local Budget (`IGFA`)** = **Asar 10**! And notice **Article 115 (`No taxation except in accordance with law`)** plus **Consolidated Fund (`Art. 116`)**!',
    explanationNe:
      'तीन तहको बजेट पेश हुने मिति: **सङ्घ** = **जेठ १५ (`धारा ११९(३)`)**, **प्रदेश** = **असार १**, र **स्थानीय तह** = **असार १०**! अनि धारा **११५** ले कानुनबमोजिम बाहेक कर लगाउन र ऋण लिन निषेध गरेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (2072 BS), Part 10 (Articles 115–125)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1123',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Family Law — Civil Code 2074',
    topicId: 'LAW-CIV',
    topic: 'Marriage (`Age 20`, Void vs Voidable) & Gender-Equal Divorce Grounds (`Civil Code 2074`, Part 3)',
    subtopicId: 'LAW-CIV-48',
    subtopic: 'Statutory 20-Year Minimum Age, Husband’s New Direct Divorce Right (`Sec. 94`) & Alimony/Partition',
    question:
      'Under **Part 3 (*Family Law*) of the National Civil Code 2074 BS**, which statement accurately reflects **marriage validity (`Secs. 70–74`)** and **divorce equality (`Secs. 93–99`)**?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४ (भाग ३ — पारिवारिक कानुन)** बमोजिम **विवाहको वैधता (`दफा ७०–७४`)** र **सम्बन्धविच्छेद (`दफा ९३–९९`)** सम्बन्धी कुन व्यवस्था **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Minimum marriage age is 16 for women and 18 for men with parental signature',
        textNe: 'अभिभावकको मन्जुरीमा महिलाको १६ वर्ष र पुरुषको १८ वर्षमा विवाह वैध हुन्छ',
      },
      {
        key: 'B',
        text: 'Husbands remain strictly forbidden from ever filing directly for divorce at the District Court',
        textNe: 'पतिको तर्फबाट सिधै जिल्ला अदालतमा सम्बन्धविच्छेदको मुद्दा दायर गर्न अझै पूर्ण प्रतिबन्ध छ',
      },
      {
        key: 'C',
        text: 'Minimum marriage age is **20 years for BOTH men and women (`Sec. 70`)**; **bigamous or prohibited-kinship marriages (`Sec. 72`) are void ab initio (`स्वतः बदर`)**, whereas lack of consent/HIV/incurable mental illness (`Sec. 73`) makes a marriage **voidable (`बदर गराउन सकिने`)**; and for the first time, **Sec. 94 grants husbands direct judicial divorce rights** (*parallel to wives’ **Sec. 95** on desertion `3+ yrs`, cruelty, mental/physical torture, adultery*) alongside **mandatory 1-year court reconciliation delay** (`Sec. 97–98`) unless mutual consent exists',
        textNe: 'विवाहका लागि **महिला र पुरुष दुवैको न्यूनतम उमेर २० वर्ष (`दफा ७०`)** तोकिएको छ; **बहुविवाह र हाडनाता विवाह स्वतः बदर (`Void`, दफा ७२)** हुन्छन् भने मन्जुरी नभएको वा रोग लुकाइएको विवाह **बदर गराउन सकिने (`Voidable`, दफा ७३)** हुन्छ; अनि **दफा ९४** ले पहिलो पटक **पतिलाई समेत सिधै अदालतमा सम्बन्धविच्छेद माग्ने हक** (*३ वर्ष अलग बसेमा, घरनिकाला/कुटपिट वा परस्त्री–परपुरुष गमन*) प्रदान गरेको छ (*सहमतिबाहेक मिलापत्रका लागि **१ वर्ष** कुर्नुपर्ने `दफा ९८`*)',
      },
      {
        key: 'D',
        text: 'Child marriage creates valid property inheritance automatically without criminal offense',
        textNe: 'बालविवाह फौजदारी कसुर नभई स्वतः वैध विवाह मानिन्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Important nuance in **Sec. 95 vs Sec. 94**: Wives (`Sec. 95`) have **marital rape (`वैवाहिक बलात्कार`)** (*conviction or proven crime*) as a specific divorce ground (and wives are entitled to partition share **before** divorce unless divorce stems from her own desertion/adultery/cruelty under **Sec. 99(6)**!). Note **Sec. 98**: Court tries reconciliation for up to **1 year** before decreeing contested divorce!',
    explanationNe:
      'महत्त्वपूर्ण दफा भेद: **दफा ९९(६)** अनुसार पत्नीकै कारण (*३ वर्ष अलग बसेको, पतिलाई यातना/अंगभंग वा परपुरुष गमन*) सम्बन्धविच्छेद भएमा पतिले पत्नीलाई अंश दिन बाध्य हुँदैनन्; अन्यथा अंशबन्डा वा मासिक/एकमुष्ट मानाचामल व्यवस्था हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Civil Code 2074 BS, Part 3 (Marriage & Divorce, Secs. 67–103)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1124',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Civil Law — Succession & Adoption',
    topicId: 'LAW-CIV',
    topic: 'National Civil Code 2074 — Intestate Succession (`अपुताली`, Secs. 237–250) & Adoption Rules (`Sec. 169–192`)',
    subtopicId: 'LAW-CIV-49',
    subtopic: 'Order of Heirs, Daughter-Equals-Son Parity, 25-Year Age Gap in Adoption & Escheat to Local Level',
    question:
      'Under **National Civil Code 2074 BS**, how do **Intestate Succession (`अपुताली`)** and **Adoption (`धर्मपुत्र/धर्मपुत्री`)** protect equal family rights and state escheat?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४** बमोजिम **अपुताली (`Succession`, दफा २३७–२५०)** र **धर्मपुत्र/धर्मपुत्री (`Adoption`, दफा १६९–१९२)** सम्बन्धी कुन व्यवस्था **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Under **Sec. 239**, **surviving spouse, son, daughter, and widow daughter-in-law** (*living jointly*) stand in **first priority equally without excluding married daughters**; if NO relatives within statutory degrees survive, **escheat vests in the Local Level (`स्थानीय तह`)** (`Sec. 249`); and for **Adoption**, the adoptee must be **≤14 years** and the adopter must differ in age by **at least `25 years`**',
        textNe: '**दफा २३९** अनुसार अपुताली हकमा **जीवित पति/पत्नी, छोरा, छोरी** (*विवाहित छोरीसमेत भेदभावबिना!*) **समान प्रथम प्राथमिकता** मा पर्दछन्; कुनै हकवाला नभएमा अपुताली सम्पत्ति **सम्बन्धित स्थानीय तहको** हुन्छ (`दफा २४९`); र **धर्मपुत्र/धर्मपुत्री** ग्रहण गर्न धर्मपुत्र/पुत्री हुने बालबालिकाको उमेर **१४ वर्ष ननाघेको** तथा ग्रहण गर्ने र हुनेबीच **कम्तीमा `२५ वर्ष` को उमेर फरक** हुनुपर्दछ',
      },
      {
        key: 'B',
        text: 'Any 20-year-old adult can adopt a 19-year-old friend with only a 1-year age gap',
        textNe: '२० वर्षको व्यक्तिले १९ वर्षको साथीलाई १ वर्षको उमेर फरकमै धर्मपुत्र राख्न पाउँछ',
      },
      {
        key: 'C',
        text: 'Unclaimed intestate estates transfer automatically to foreign embassies rather than Local Levels',
        textNe: 'हकवाला नभएको अपुताली सम्पत्ति स्थानीय तहको सट्टा विदेशी दूतावासमा जान्छ',
      },
      {
        key: 'D',
        text: 'Parents possessing both biological sons and daughters can adopt unlimited non-orphan children indiscriminately',
        textNe: 'आफ्नै छोराछोरी भएकाले समेत जतिसुकै धर्मपुत्र–पुत्री राख्न पाउने असीमित छुट छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'National Civil Code 2074 (**Sec. 239**) places spouse, son, and daughter—married or unmarried—on equal footing in intestate succession (`अपुताली`). Unclaimed estates vest in the **Local Level (`Sec. 249`)**, and adoption requires at least a **`25-year` age gap** with an adoptee aged **14 or below** (`Sec. 172`).',
    explanationNe:
      'देवानी संहिता **दफा २३९** ले विवाहित वा अविवाहित सबै छोरा–छोरी र पति–पत्नीलाई समान अपुताली हक दिएको छ; हकवाला नभए **स्थानीय तह (`दफा २४९`)** मा जान्छ र धर्मपुत्रमा न्यूनतम **`२५ वर्ष` उमेर फरक** (`१४` वर्षमुनिको बालबालिका) चाहिन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'National Civil Code 2074 BS, Chapters on Adoption & Succession',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1125',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Contract Law — Remedies',
    topicId: 'LAW-CIV',
    topic: 'Contract Breach Remedies (`Specific Performance`, `Damages`, `Quantum Meruit`) & `Indemnity`/`Guarantee`',
    subtopicId: 'LAW-CIV-50',
    subtopic: 'Hadley v. Baxendale Foreseeability (`Sec. 537`), Primary vs Secondary Guarantee Liability',
    question:
      'Under **Part 5 (*Contract Law*) of the National Civil Code 2074 BS**, how do **Damages (`क्षतिपूर्ति`)**, **Specific Performance (`यथावत परिपालना`)**, and **Contracts of Indemnity (`क्षतिपूर्तिको करार`) vs Guarantee (`जमानत`)** operate?',
    questionNe:
      '**मुलुकी देवानी संहिता, २०७४ (करार कानुन)** अन्तर्गत **क्षतिपूर्ति (`Damages`)**, **यथावत परिपालना (`Specific Performance`)** र **क्षतिपूर्ति करार (`Indemnity`) तथा जमानत (`Guarantee`)** बीच के कानुनी भिन्नता छ?',
    options: [
      {
        key: 'A',
        text: 'Remote, unforeseeable speculative losses must always be paid by a breaching vendor even without notice',
        textNe: 'करार गर्दा अनुमानै गर्न नसकिने सुदूर र काल्पनिक क्षति समेत पीडकले अनिवार्य तिर्नुपर्दछ',
      },
      {
        key: 'B',
        text: 'Specific performance is routinely ordered to force an unwilling singer to perform personal service contracts',
        textNe: 'कुनै कलाकारलाई मन नलागी नलागी गीत गाउन बाध्य पार्न यथावत परिपालना आदेश जारी गरिन्छ',
      },
      {
        key: 'C',
        text: 'In a Contract of Guarantee, there are only 2 parties and the surety holds primary liability before default',
        textNe: 'जमानत करारमा जम्मा २ पक्ष हुन्छन् र ऋणीले नतिर्दै जमानीकर्ताको प्राथमिक दायित्व रहन्छ',
      },
      {
        key: 'D',
        text: 'Damages cover **direct, natural, and reasonably foreseeable loss (`Sec. 537`, excluding remote/indirect loss)** unless pre-agreed as genuine **liquidated damages**; **Specific Performance (`Sec. 538`)** is ordered where money cannot adequately compensate (*e.g. unique land, NEVER personal service*); **Indemnity (`2` parties)** creates **primary liability** to make good loss, whereas **Guarantee (`3` parties**: Creditor, Principal Debtor, Surety) creates **co-extensive secondary liability** triggered upon the Principal Debtor’s default',
        textNe: '**दफा ५३७** अनुसार करार भङ्गको क्षतिपूर्तिमा **प्रत्यक्ष, स्वाभाविक र पूर्वानुमानयोग्य हानि मात्र** भरिन्छ (*अप्रत्यक्ष/सुदूर हानि होइन*); नगद क्षतिपूर्ति पर्याप्त नहुने (*जस्तै अचल जग्गा, तर व्यक्तिगत सेवा करारमा होइन*) मा **यथावत परिपालना (`दफा ५३८`)** आदेश हुन्छ; अनि **क्षतिपूर्ति करार (`Indemnity`, २ पक्ष)** मा **प्राथमिक दायित्व** र **जमानत करार (`Guarantee`, ३ पक्ष)** मा मुख्य ऋणीले नतिरेपछि मात्र **सहायक (`Secondary`) दायित्व** उत्पन्न हुन्छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **Limitation Period for Contract Breach (`Sec. 544`)**: **`2 years`** from the date the breach/cause of action occurred! And **Subrogation (`Sec. 566`)**: once the **Surety** pays the creditor in full, the Surety steps into the creditor’s legal shoes to recover from the Principal Debtor.',
    explanationNe:
      'करार भङ्गको मुद्दा दायर गर्ने हदम्याद (**दफा ५४४**) = कारण उत्पन्न भएको मितिले **`२ वर्ष`**! साथै जमानीकर्ता (`Surety`) ले ऋण तिरिदिएपछि साहुको सट्टामा ऊ ऋणीबाट असुल्न हकदार (**Subrogation**) हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'National Civil Code 2074 BS, Part 5 (Contract Breach, Indemnity & Guarantee)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1126',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Criminal Law — General Defenses',
    topicId: 'LAW-CRM',
    topic: 'National Penal Code 2074 (`Secs. 12–30`) — General Exceptions & Private Defense Limits',
    subtopicId: 'LAW-CRM-47',
    subtopic: 'Mistake of Fact vs Ignorance of Law, Child Age (`10 yrs`), Insanity & Proportional Private Defense',
    question:
      'Under **Chapter 2 (*General Principles / Exceptions*, Sections 12–30)** of the **National Penal Code 2074 BS**, which statement accurately distinguishes **criminal defenses and exemptions**?',
    questionNe:
      '**मुलुकी अपराध संहिता, २०७४ (परिच्छेद २ — दफा १२–३०)** बमोजिम फौजदारी दायित्वबाट छुट वा बचाउ पाउने **सामान्य अपवादहरू (`General Defenses`)** बारे कुन भनाइ **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Ignorance of statutory law is an absolute defense freeing every accused from criminal prosecution',
        textNe: '“मलाई कानुन थाहा थिएन” भनी अज्ञानता देखाएमा सबै अपराधबाट पूर्ण सफाइ पाइन्छ',
      },
      {
        key: 'B',
        text: '**Mistake of fact (`तथ्यको भूल`)** committed in good faith excuses criminal liability, whereas **ignorance of law (`कानुनको अनभिज्ञता`) is NO excuse** (*Ignorantia juris non excusat*); acts of a **child below `10 years` (`Sec. 13`)** or a **person of unsound mind incapable of knowing nature/wrongfulness (`Sec. 14`, M’Naghten rule)** are not crimes; **voluntary intoxication** is NO defense unless forcibly administered without knowledge; and **Private Defense (`Sec. 24–26`)** must be **strictly proportional and immediately necessary**, permitting death only against imminent threat of death/grievous hurt/rape/abduction/robbery',
        textNe: 'असल नियतको **तथ्यको भूल** माफ हुन्छ तर **कानुनको अनभिज्ञता माफ हुँदैन (`दफा १२`)**; **`१० वर्ष` मुनिको बालबालिका (`दफा १३`)** वा मानसिक अस्वस्थताले कामको प्रकृति र गलतपन नबुझ्ने व्यक्ति (`दफा १४`) को कार्य कसुर मानिँदैन; स्वेच्छिक नशाको बहाना चल्दैन; र **निजी रक्षा (`दफा २४–२६`)** तत्काल आवश्यकता र **आनुपातिक** हुनुपर्छ (ज्यान/गम्भीर अङ्गभङ्ग/जबर्जस्ती करणी/अपहरण/डाँका जस्ता गम्भीर खतरामा बाहेक ज्यान लिन पाइँदैन)',
      },
      {
        key: 'C',
        text: 'Children aged 9 years receive mandatory life imprisonment under Section 13',
        textNe: 'दफा १३ अनुसार ९ वर्षका बालकलाई अनिवार्य जन्मकैद हुन्छ',
      },
      {
        key: 'D',
        text: 'Private defense authorizes shooting an unarmed neighbor 5 days after a verbal argument ended',
        textNe: 'निजी रक्षाले मौखिक झगडा सकिएको ५ दिनपछि निहत्था छिमेकीमाथि गोली हान्न अनुमति दिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Check **Juvenile Criminal Responsibility Tiers in Nepal (`Penal Code Sec. 13` + `Children Act 2075 Sec. 36`)**: **`< 10 years`** = completely exempt (*no criminal liability*); **`10–14 years`** = admonition/counseling or max `6 months` in juvenile reform home (`for jail-eligible crimes`); **`14–16 years`** = up to **half (`1/2`)** adult sentence; **`16–18 years`** = up to **two-thirds (`2/3`)** adult sentence!',
    explanationNe:
      'बाल कसुरदार सजाय स्ल्याब (**बालबालिका ऐन २०७५ दफा ३६**): **`< १० वर्ष`** = दायित्व शून्य; **`१०–१४ वर्ष`** = सम्झाइबुझाइ वा बढीमा ६ महिना सुधार गृह; **`१४–१६ वर्ष`** = वयस्क सजायको **आधा (`१/२`)**; र **`१६–१८ वर्ष`** = वयस्क सजायको **दुई–तिहाइ (`२/३`)**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'National Penal Code 2074 BS (Secs. 12–30) & Act Relating to Children 2075 (Sec. 36)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1127',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Criminal Justice & Victim Rights',
    topicId: 'LAW-CRM',
    topic: 'Victim Protection, In-Camera Hearings (`बन्द इजलास`) & Crime Victim Relief Fund (`2075 Act`)',
    subtopicId: 'LAW-CRM-48',
    subtopic: 'Closed-Door Trials for Sexual/Juvenile/Trafficking Cases & Restorative Victim Compensation',
    question:
      'Reinforcing **Article 21 (*Right of Victim of Crime*)** through the **Crime Victim Protection Act 2075 BS** and **Criminal Procedure Code 2074**, which safeguards shield vulnerable victims during criminal trials?',
    questionNe:
      'संविधानको **धारा २१ (अपराध पीडितको हक)**, **अपराध पीडित संरक्षण ऐन, २०७५** र फौजदारी कार्यविधि संहिताले संवेदनशील पीडितको न्याय र सुरक्षाका लागि के–कस्ता व्यवस्था गरेका छन्?',
    options: [
      {
        key: 'A',
        text: 'All rape and juvenile trials must be live-streamed on national television revealing the victim’s full name',
        textNe: 'जबर्जस्ती करणी र बालबालिका मुद्दा पीडितको नामसहित राष्ट्रिय टेलिभिजनबाट प्रत्यक्ष प्रसारण अनिवार्य छ',
      },
      {
        key: 'B',
        text: 'Victims are barred from receiving any information about bail hearings or offender release dates',
        textNe: 'पीडितलाई अभियुक्तको थुनछेक वा कैदमुक्त भएको जानकारी दिन कानुनी निषेध छ',
      },
      {
        key: 'C',
        text: 'Mandatory **In-Camera Hearing (`बन्द इजलास`)** and strict **identity/privacy confidentiality** in **sexual assault, human trafficking, juvenile, and domestic-violence cases**; the **right to receive investigation/bail/hearing updates**, submit a **Victim Impact Statement**, obtain **interim treatment/counseling & perpetrator-paid compensation**, and access the **Victim Relief Fund (`पीडित राहत कोष`)** (*funded partly by a `2–4%` surcharge on offender fines!*)',
        textNe: 'जबर्जस्ती करणी, मानव बेचबिखन, बालबालिका र घरेलु हिंसाका मुद्दामा अनिवार्य **बन्द इजलास (`In-Camera Hearing`)** तथा पीडितको **गोपनीयता संरक्षण**; अनुसन्धान, थुनछेक र पेशीको **पूर्वजानकारी पाउने हक**; **पीडित प्रभाव प्रतिवेदन (`Victim Impact Statement`)**; अन्तरिम उपचार/परामर्श तथा **पीडकबाट क्षतिपूर्ति र पीडित राहत कोष** (*अपराध जरिवानाको थप शुल्कबाट समेत जम्मा हुने*) बाट राहत पाउने व्यवस्था छ',
      },
      {
        key: 'D',
        text: 'Crime Victim Protection Act permits courts to fine acquitted victims for reporting crimes',
        textNe: 'मुद्दा ठहर नभएमा उजुरी गर्ने पीडितलाई नै उल्टै जेल सजाय गरिने व्यवस्था छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield landmark shift: **Article 21** elevates **Right of Victim of Crime** to a full **Fundamental Right**—ending decades where criminal trials treated the victim merely as a passive prosecution witness (`साक्षी मात्र`), and establishing **Continuous Hearing (`निरन्तर सुनुवाइ`)** for heinous/sexual offenses!',
    explanationNe:
      'संविधानको **धारा २१** ले अपराध पीडितलाई केवल साक्षीमा सीमित नराखी **प्रभावकारी मौलिक हकवाला** को स्थान दिएको छ र गम्भीर कसुरमा **निरन्तर सुनुवाइ** समेत लागू हुन्छ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Crime Victim Protection Act 2075 BS & Constitution Art. 21',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1128',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Transnational Criminal Law',
    topicId: 'LAW-INT',
    topic: 'Extradition Act 2070 (`सुपुर्दगी ऐन`) & Mutual Legal Assistance Act 2070 (`MLA`)',
    subtopicId: 'LAW-INT-33',
    subtopic: 'Dual Criminality, Specialty Principle & Non-Extradition of Nationals / Political Offenders / Death Penalty',
    question:
      'Under Nepal’s **Extradition Act 2070 BS** and **Mutual Legal Assistance (`MLA`) Act 2070 BS**, on which universal international-law conditions must Nepal **refuse** a foreign state’s extradition request?',
    questionNe:
      'नेपालको **सुपुर्दगी ऐन, २०७०** र **पारस्परिक कानुनी सहायता ऐन, २०७०** बमोजिम कुन–कुन अन्तर्राष्ट्रिय कानुनी आधारमा नेपालले विदेशी राष्ट्रको सुपुर्दगी अनुरोध **अस्वीकार** गर्नुपर्दछ?',
    options: [
      {
        key: 'A',
        text: 'If the act fails **Dual Criminality** (*not an offense carrying ≥1 year jail under BOTH countries’ laws*), if it is a **political offense** (*excluding terrorism/hijacking/war crimes*), if the person is a **Nepali citizen** (*absent explicit treaty clause permitting national surrender*), if **Double Jeopardy (`ne bis in idem`)** applies, or if the person faces **torture, political persecution, or the Death Penalty** (*unless the requesting state gives binding assurance not to carry out execution*)',
        textNe: '**दोहोरो अपराधीकरण (`Dual Criminality`)** पूरा नभएमा (*दुवै देशको कानुनमा कम्तीमा १ वर्ष कैद हुने कसुर नभए*), **राजनीतिक प्रकृतिको कसुर** भएमा (*आतङ्कवाद/अपहरण बाहेक*), मागिएको व्यक्ति **नेपाली नागरिक** भएमा (*सन्धिमा स्पष्ट बाहेक*), **दोहोरो सजाय (`Double Jeopardy`)** हुने भएमा, वा यातना/राजनीतिक पूर्वाग्रह वा **मृत्युदण्डको जोखिम** रहेमा (*मृत्युदण्ड नदिने विश्वसनीय प्रत्याभूति बाहेक*) सुपुर्दगी अस्वीकार गरिन्छ',
      },
      {
        key: 'B',
        text: 'Extradition forces Nepal to surrender its own citizens for peaceful criticism of foreign taxes',
        textNe: 'विदेशी कर नीतिको शान्तिपूर्ण आलोचना गरेबापत पनि नेपाली नागरिक सुपुर्दगी गर्न अनिवार्य छ',
      },
      {
        key: 'C',
        text: 'Under the Specialty Principle, a foreign state may secretly execute an extradited fugitive for unrelated uncharged crimes',
        textNe: 'विशिष्टता सिद्धान्तअनुसार सुपुर्दगी गरिएको व्यक्तिमाथि अन्य जस्तोसुकै नखुलाइएका मुद्दा चलाउन पाइन्छ',
      },
      {
        key: 'D',
        text: 'Mutual Legal Assistance allows foreign police to conduct unilateral armed raids inside Nepal without Central Authority approval',
        textNe: 'पारस्परिक कानुनी सहायताले विदेशी प्रहरीलाई नेपाल सरकारको अनुमतिबिनै हतियारसहित छापा मार्न दिन्छ',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Check **Option C inverse**: The **Rule of Specialty** (`विशिष्टताको सिद्धान्त`) mandates that the receiving state may prosecute the extradited person **ONLY for the specific crime(s) listed in the extradition order**! Also remember **`Aut Dedere Aut Judicare`** (*either extradite or prosecute domestically—vital when a state declines to extradite its own citizen!*).',
    explanationNe:
      '**विशिष्टता सिद्धान्त (`Specialty`)** अनुसार सुपुर्दगी जुन कसुरका लागि गरिएको हो सोही कसुरमा मात्र मुद्दा चलाउन पाइन्छ; र आफ्नै नागरिक नपठाउँदा **`Aut Dedere Aut Judicare`** (*सुपुर्दगी गर वा स्वदेशमै अभियोजन गर*) सिद्धान्त लागू हुन्छ।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Extradition Act 2070 BS & Mutual Legal Assistance Act 2070 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1129',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Citizenship Law',
    topicId: 'LAW-CON',
    topic: 'Constitutional Citizenship Architecture (`Part 2`, Arts. 10–14) & NRN Citizenship Scope (`Art. 14`)',
    subtopicId: 'LAW-CON-120',
    subtopic: 'Descent (`वंशज`), Birth-Based Descendants (`2080 Amendment`), Naturalized & NRN Non-Political Rights',
    question:
      'Under **Part 2 (`Articles 10–14`)** of the Constitution of Nepal and the **Nepal Citizenship (First Amendment) Act 2080 BS**, which rule accurately governs **Non-Resident Nepali (`NRN`) Citizenship (`Art. 14`)** vs **Descent Citizenship (`Art. 11`)**?',
    questionNe:
      'नेपालको संविधानको **भाग २ (धारा १०–१४)** र **नेपाल नागरिकता ऐन (पहिलो संशोधन, २०८०)** बमोजिम **गैरआवासीय नेपाली (`NRN`) नागरिकता (`धारा १४`)** र **वंशजको नागरिकता (`धारा ११`)** बारे कुन व्यवस्था **सही** छ?',
    options: [
      {
        key: 'A',
        text: 'NRN Citizenship under Article 14 grants immediate eligibility to run for Prime Minister, President, and Chief Justice',
        textNe: 'धारा १४ को NRN नागरिकताले प्रधानमन्त्री, राष्ट्रपति र प्रधानन्यायाधीश पदमा उम्मेदवार बन्ने अधिकार दिन्छ',
      },
      {
        key: 'B',
        text: 'Children born to Nepali mothers whose father is untraceable are permanently barred from citizenship by descent',
        textNe: 'बाबुको ठेगाना नखुलेका नेपाली आमाका सन्तानले वंशजको नागरिकता कहिल्यै पाउँदैनन्',
      },
      {
        key: 'C',
        text: 'Article 10 allows every Nepali to retain unlimited dual political citizenship in both the USA and Nepal with voting rights',
        textNe: 'धारा १० ले अमेरिका र नेपाल दुवै देशमा दोहोरो राजनीतिक मताधिकारसहितको नागरिकता राख्न दिन्छ',
      },
      {
        key: 'D',
        text: 'Under **Art. 11 & the 2080 Amendment**, children born in Nepal to a Nepali mother (`father untraceable`), or whose **father or mother obtained birth-based (`जन्मसिद्ध`) citizenship before Ashwin 3, 2072**, obtain **citizenship by descent (`वंशज`)**; meanwhile **NRN Citizenship (`Art. 14`)** is granted to persons of Nepali origin holding foreign citizenship outside SAARC (*subject to residing/ancestry ties*) conferring **economic, social, and cultural rights (`आर्थिक, सामाजिक र सांस्कृतिक अधिकार मात्र`)**—**WITHOUT political or voting rights (`राजनीतिक अधिकार नहुने`)**',
        textNe: '**धारा ११ र २०८० को संशोधन** अनुसार बाबुको ठेगाना नखुलेका नेपाली आमाका सन्तान वा **२०७२ असोज ३ अघि जन्मसिद्ध नागरिकता** पाएका बाबु/आमाका सन्तानले **वंशजको नागरिकता** पाउँछन्; उता सार्कबाहिरका विदेशी नागरिकता लिएका नेपाली मूलका व्यक्तिलाई **धारा १४** बमोजिम **गैरआवासीय नेपाली (`NRN`) नागरिकता** दिइन्छ जसले **आर्थिक, सामाजिक र सांस्कृतिक अधिकार मात्र** प्रदान गर्छ तर **राजनीतिक/मतदान अधिकार दिँदैन**',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Notice the strict **constitutional distinction on naturalized (`अङ्गीकृत`) vs descent (`वंशज`) officeholding (`Art. 289`)**: Top constitutional offices (*President, VP, PM, CJ, Parliament Speaker/NA Chair, Provincial Governor, CM, Provincial Speaker, Security Chiefs*) require **citizenship by descent (`वंशज`)** (*though naturalized citizens with 10+ yrs residence / birth-citizens with 5+ yrs may access other posts under Art. 289(2)*!).',
    explanationNe:
      '**धारा २८९** अनुसार राष्ट्रपति, उपराष्ट्रपति, प्रधानमन्त्री, प्रधानन्यायाधीश, सभामुख, अध्यक्ष, प्रदेश प्रमुख, मुख्यमन्त्री र सुरक्षा निकाय प्रमुख बन्न **वंशजको नागरिकता** अनिवार्य हुन्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Constitution of Nepal (Arts. 10–14, 289) & Nepal Citizenship Act (Amended 2080 BS)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1130',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Fiscal & Tax Law',
    topicId: 'LAW-TAX',
    topic: 'Income Tax Act 2058 (`आयकर ऐन`) — `183`-Day Residency Rule, Worldwide Income & Self-Assessment',
    subtopicId: 'LAW-TAX-25',
    subtopic: 'Taxing Residents on Worldwide Income vs Non-Residents on Nepal-Source Income Only',
    question:
      'Under Nepal’s **Income Tax Act 2058 BS (`आयकर ऐन, २०५८`)**, how is **“Resident Person” (`बासिन्दा व्यक्ति`, Sec. 2(ka Nga))** determined for individuals, and how does tax scope differ from a **Non-Resident**?',
    questionNe:
      '**आयकर ऐन, २०५८** बमोजिम प्राकृतिक व्यक्तिलाई **“बासिन्दा व्यक्ति” (`Resident Person`)** मानिने आधार र बासिन्दा तथा गैर–बासिन्दाको कर लाग्ने दायराबीच के भिन्नता छ?',
    options: [
      {
        key: 'A',
        text: 'Only foreign diplomats visiting Kathmandu for 2 days qualify as Nepali tax residents',
        textNe: 'काठमाडौँमा २ दिन भ्रमण गर्ने विदेशी कूटनीतिज्ञ मात्र बासिन्दा करदाता मानिन्छन्',
      },
      {
        key: 'B',
        text: 'An individual whose habitual abode is in Nepal OR who stays in Nepal for **`183 days or more` during any consecutive 365-day period** (*or is a GoN employee posted abroad*) is a **Resident**, taxed on **worldwide income (`विश्वभरको आय`)** (*with foreign tax credit*); a **Non-Resident** is taxed **solely on income having a source in Nepal (`नेपालमा स्रोत भएको आय मात्र`)** under a modern **Self-Assessment System (`स्वयं कर निर्धारण`)**',
        textNe: 'नेपालमा सामान्य बसोबास स्थान रहेको वा लगातार ३६५ दिनको अवधिमा **कम्तीमा `१८३ दिन` वा सोभन्दा बढी** नेपालमा बसोबास गरेको (*वा विदेशमा खटिएको सरकारी कर्मचारी*) व्यक्ति **बासिन्दा** मानिन्छ र निजको **विश्वभरबाट प्राप्त आयमा** (*विदेशी कर मिलानसहित*) कर लाग्छ; तर **गैर–बासिन्दा** लाई **नेपालमा स्रोत भएको आयमा मात्र** स्वयं कर निर्धारण प्रणालीअन्तर्गत कर लाग्दछ',
      },
      {
        key: 'C',
        text: 'Residents pay tax only on income earned inside Lalitpur while foreign-earned income is never reported',
        textNe: 'बासिन्दा व्यक्तिलाई ललितपुरभित्रको आयमा मात्र कर लाग्दछ',
      },
      {
        key: 'D',
        text: 'Income Tax Act 2058 abolished self-assessment in favor of arbitrary cash estimates by ward clerks',
        textNe: 'आयकर ऐन २०५८ ले स्वयं कर निर्धारण हटाई वडा सचिवको अनुमानित कर लागू गरेको छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Key administrative tax rule: Under **Self-Assessment (`स्वयं कर निर्धारण`, Sec. 99)**, taxpayers file returns within **3 months of fiscal year end (`by Ashwin end`, extendable up to `3 months` to Poush end!)**; **IRD** may conduct **Amended Assessment (`संशोधित कर निर्धारण`)** within **`4 years`** (*unlimited for fraud!*), and disputes move through **Administrative Review (`IRD DG` — `30 days`) → Revenue Tribunal (`राजस्व न्यायाधिकरण` — `35 days`)**!',
    explanationNe:
      'आयकर प्रक्रिया समयसीमा: आय विवरण **असोज मसान्तभित्र** (म्याद थप पुस मसान्तसम्म); संशोधित कर निर्धारण सामान्यतः **`४ वर्ष`** भित्र; र पुनरावेदन: **आन्तरिक राजस्व विभाग महानिर्देशक (`३० दिन`, प्रशासकीय पुनरावलोकन)** → **राजस्व न्यायाधिकरण (`३५ दिन`)**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Income Tax Act 2058 BS, Sections 2, 6, 96, 99, 101 & 115',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1131',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Cyber & Foreign Exchange Law',
    topicId: 'LAW-ECO',
    topic: 'Electronic Transactions Act 2063 (`Digital Signatures`, `OCA` & `Sec. 47` Reform Debate) & `FERA 2019`',
    subtopicId: 'LAW-ECO-47',
    subtopic: 'Legal Equivalence of Digital Signatures (`PKI`), Certifying Authorities & NRB FX Controls',
    question:
      'What statutory objectives govern Nepal’s **Electronic Transactions Act 2063 BS (`विद्युतीय कारोबार ऐन`)** and **Foreign Exchange (Regulation) Act 2019 BS (`FERA`)**?',
    questionNe:
      'नेपालको **विद्युतीय कारोबार ऐन, २०६३** र **विदेशी विनिमय (नियमित गर्ने) ऐन, २०१९** का प्रमुख कानुनी उद्देश्य र व्यवस्था कुन हुन्?',
    options: [
      {
        key: 'A',
        text: 'ETA 2063 declares all digital records and electronic contracts legally inadmissible in Nepali courts',
        textNe: 'विद्युतीय कारोबार ऐन २०६३ ले डिजिटल अभिलेख र ई–करारलाई अदालतमा अमान्य घोषणा गर्दछ',
      },
      {
        key: 'B',
        text: 'FERA 2019 bans Nepal Rastra Bank from licensing banks to handle foreign currency or export remittances',
        textNe: 'विदेशी विनिमय ऐन २०१९ ले राष्ट्र बैंकलाई विदेशी मुद्रा इजाजतपत्र दिन निषेध गर्दछ',
      },
      {
        key: 'C',
        text: '**ETA 2063** grants **legal recognition to electronic records, e-contracts, and PKI Digital Signatures** overseen by the **Office of the Controller of Certification (`OCA`)**, while also defining cyber offenses (*hacking, source-code theft, unauthorized access, and the controversial **Sec. 47** on electronic defamation/improper publication*); meanwhile **FERA 2019** empowers **Nepal Rastra Bank** to license and regulate all foreign currency transactions, exchange rates, and **criminalize unlicensed FX dealing / Hundi / crypto-FX violations**',
        textNe: '**विद्युतीय कारोबार ऐन, २०६३** ले प्रमाणीकरण नियन्त्रकको कार्यालय (**`OCA`**) मार्फत **डिजिटल हस्ताक्षर (`PKI`), विद्युतीय अभिलेख र ई–करारलाई कानुनी मान्यता** दिँदै साइबर कसुर (*ह्याकिङ, अनधिकृत पहुँच र विवादास्पद **दफा ४७***) दण्डनीय बनाउँछ; उता **विदेशी विनिमय ऐन, २०१९** ले **नेपाल राष्ट्र बैंक** लाई इजाजतपत्र दिन तथा **इजाजतबिना विदेशी मुद्रा कारोबार/हुण्डी** मा कडा नियन्त्रण र कारबाही गर्ने अधिकार दिन्छ',
      },
      {
        key: 'D',
        text: 'Office of the Controller of Certification (`OCA`) inspects paper passports at Tribhuvan Airport',
        textNe: 'प्रमाणीकरण नियन्त्रकको कार्यालय (`OCA`) ले विमानस्थलमा कागजी राहदानी जाँच गर्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Policy/Constitutional critique often asked in PSC: **Section 47 of ETA 2063** (*up to `5 years` jail / `NPR 100k` fine for publishing content contrary to "public morality/decency" online*) is widely criticized by jurists for **chilling speech (`Art. 17/19`)** and overlapping with Penal Code defamation (`3-month` limit), prompting the **Cyber Security Policy & proposed Information Technology & Cybersecurity Bill**!',
    explanationNe:
      'अभिव्यक्ति स्वतन्त्रता र **दफा ४७** बहस: विद्युतीय माध्यममा लेखिएकै आधारमा **दफा ४७** को फराकिलो प्रयोगले **धारा १७ र १९** मा चिसो प्रभाव पारेको भन्दै नयाँ सूचना प्रविधि तथा साइबर सुरक्षा विधेयकमार्फत सुधारको प्रयास भइरहेको छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Electronic Transactions Act 2063 BS & Foreign Exchange (Regulation) Act 2019 BS',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1132',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Intellectual Property Law',
    topicId: 'LAW-ECO',
    topic: 'Patent, Design and Trademark Act 2022 BS (`PDTA`) vs Copyright Act 2059 BS — Protection Durations',
    subtopicId: 'LAW-ECO-48',
    subtopic: 'Comparing `7+7+7 = 21 yrs` Patent, `5+5+5 = 15 yrs` Design, `7 yrs` Renewable Trademark & `Life+50` Copyright',
    question:
      'Under Nepal’s **Patent, Design and Trademark Act 2022 BS** (*administered by the Department of Industry*) and **Copyright Act 2059 BS** (*administered by Nepal Copyright Registrar’s Office*), which protection durations are **100% accurate**?',
    questionNe:
      'नेपालको **पेटेन्ट, डिजाइन र ट्रेडमार्क ऐन, २०२२** र **प्रतिलिपि अधिकार ऐन, २०५९** बमोजिम बौद्धिक सम्पत्तिको संरक्षण अवधिबारे कुन विवरण **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: '**Patent**: initial **7 years**, renewable **twice** for 7 years each (**max `21 years` total**); **Industrial Design**: initial **5 years**, renewable **twice** for 5 years each (**max `15 years` total**); **Trademark**: **7 years** per registration, **indefinitely renewable** (`7 years` each time if continuously used); and **Copyright**: **Author’s lifetime + `50 years`** (*`50 years` from publication for joint/corporate/anonymous works*)',
        textNe: '**पेटेन्ट (`Patent`)**: सुरुमा **७ वर्ष** र दुई पटक ७–७ वर्ष नवीकरण भई **अधिकतम `२१ वर्ष`**; **डिजाइन (`Design`)**: सुरुमा **५ वर्ष** र दुई पटक ५–५ वर्ष नवीकरण भई **अधिकतम `१५ वर्ष`**; **ट्रेडमार्क (`Trademark`)**: प्रत्येक पटक **७ वर्ष** र **निरन्तर असीमित पटक नवीकरण योग्य**; अनि **प्रतिलिपि अधिकार (`Copyright`)**: स्रष्टाको **जीवनकाल + मृत्यु भएको मितिले `५० वर्ष`** (*संस्थागत/बेनामी सिर्जनामा प्रकाशनको ५० वर्ष*)',
      },
      {
        key: 'B',
        text: 'Patents last forever without renewal while Trademarks expire permanently after 2 years',
        textNe: 'पेटेन्ट सधैँका लागि स्थायी रहन्छ र ट्रेडमार्क २ वर्षपछि कहिल्यै नवीकरण हुँदैन',
      },
      {
        key: 'C',
        text: 'Copyright expires immediately 5 years after book publication while the author is still alive',
        textNe: 'लेखक जीवित छँदै पुस्तक छापिएको ५ वर्षमै प्रतिलिपि अधिकार समाप्त हुन्छ',
      },
      {
        key: 'D',
        text: 'Nepal is neither a member of WIPO nor the WTO TRIPS Agreement',
        textNe: 'नेपाल न WIPO को न त WTO को TRIPS सम्झौताको नै सदस्य हो',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Quick IP Memory Table (`21 – 15 – Forever – Life+50`): **Patent** (`7+7+7 = 21 yrs` → falls into public domain!), **Design** (`5+5+5 = 15 yrs`), **Trademark** (`7 yrs`, infinite renewals!), **Copyright** (`Life + 50 yrs`, *no mandatory registration required to exist under Berne/2059 Act, though optional registration aids proof!*). Note Nepal IS a **WIPO (`1997`)**, **Paris Convention**, and **WTO TRIPS (`2004`)** member!',
    explanationNe:
      'बौद्धिक सम्पत्ति अवधि सूत्र (`२१ – १५ – अनन्त – जीवन+५०`): **पेटेन्ट** `७+७+७ = २१ वर्ष`, **डिजाइन** `५+५+५ = १५ वर्ष`, **ट्रेडमार्क** `७–७ वर्ष सधैँ नवीकरण`, र **प्रतिलिपि अधिकार** `जीवनकाल + ५० वर्ष` (दर्ता अनिवार्य नभए पनि प्रमाणका लागि सहयोगी)!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Patent, Design & Trademark Act 2022 BS (Secs. 8, 14, 18) & Copyright Act 2059 BS (Sec. 14)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1133',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Administrative Law',
    topicId: 'LAW-ADM',
    topic: 'Delegated Legislation (`प्रत्यायोजित विधायन`) — Substantive/Procedural `Ultra Vires` & Parliamentary Control',
    subtopicId: 'LAW-ADM-35',
    subtopic: 'Why Executive Rules Cannot Exceed Parent Act Mandate, Tax Without Law, or Retrospect Unlawfully',
    question:
      'In **Administrative Law**, why is **Delegated Legislation** (*Rules, Bylaws, Directives issued by Ministries/Bodies*) subject to strict **Judicial (`Ultra Vires`)** and **Parliamentary Scrutiny**?',
    questionNe:
      '**प्रशासनिक कानुन** मा मन्त्रालय/निकायहरूले बनाउने **प्रत्यायोजित विधायन** (*नियमावली, विनियमावली, निर्देशिका*) माथि किन कडा **न्यायिक (`Ultra Vires`)** र **संसदीय नियन्त्रण** आवश्यक हुन्छ?',
    options: [
      {
        key: 'A',
        text: 'Because delegated rules automatically outrank the Constitution and repeal parent Acts of Parliament',
        textNe: 'किनकि नियमावलीले स्वतः संविधान र मूल ऐनलाई समेत खारेज गर्न सक्दछ',
      },
      {
        key: 'B',
        text: 'Because Nepal’s Parliament is barred from having any Delegated Legislation Committee',
        textNe: 'किनकि नेपालको संसद्‌मा प्रत्यायोजित व्यवस्थापन समिति गठन गर्नै निषेध छ',
      },
      {
        key: 'C',
        text: 'Because executive rules can freely impose brand-new criminal penalties and income taxes without statutory authority',
        textNe: 'किनकि नियमावलीले ऐनको अधिकारबिनै नयाँ कर र फौजदारी कैद तोक्न सक्दछ',
      },
      {
        key: 'D',
        text: 'While essential for technical detail and flexibility, delegated rules are strictly subordinate: under **Substantive `Ultra Vires`**, any rule **exceeding the parent Act’s boundary**, violating the **Constitution**, **creating unauthorized taxes/crimes**, or operating **retrospectively without express statutory permission** is **void**; under **Procedural `Ultra Vires`**, failure to follow mandatory **publication (`Nepal Gazette`), consultation, or tabling** invalidates it—monitored by the **National Assembly’s Delegated Legislation and Government Assurance Committee** and **Supreme Court judicial review (`Art. 133`)**',
        textNe: 'प्राविधिक लचकताका लागि आवश्यक भए पनि प्रत्यायोजित कानुन मूल ऐनमातहत रहन्छ: **सारवान् `Ultra Vires`** अनुसार मूल ऐनको सीमा नाघ्ने, संविधानसँग बाझिने, **ऐनबिना कर वा फौजदारी सजाय तोक्ने** वा अनुमतिबिना **भूतलक्षी प्रभाव** राख्ने नियम अमान्य हुन्छ; **कार्यविधिगत `Ultra Vires`** ले **राजपत्र प्रकाशन वा परामर्श** जस्ता प्रक्रिया मिचेमा बदर हुन्छ—जसको अनुगमन **राष्ट्रिय सभाको प्रत्यायोजित व्यवस्थापन समिति** र **सर्वोच्च अदालत (`धारा १३३`)** ले गर्दछन्',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Remember **Excessive Delegation (`Delegatus Non Potest Delegare`)**: Essential legislative policy belongs solely to Parliament (**Constitution Art. 109**); the executive cannot sub-delegate core rule-making unless expressly permitted by the parent Act! Note Nepal’s **Interpretation of Statutes Act 2010** & **Gazette publication** rule.',
    explanationNe:
      'मूलभूत कानुनी सिद्धान्त **`Delegatus Non Potest Delegare`**: संसद्‌ले मूल नीति बनाउने सारभूत अधिकार प्रत्यायोजन गर्न मिल्दैन र प्रत्यायोजित अधिकार पाएको निकायले ऐनको अनुमतिबिना पुनः अरूलाई उप–प्रत्यायोजन गर्न पाउँदैन!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Wade & Forsyth / De Smith — Administrative Law (Delegated Legislation & Ultra Vires)',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1134',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Public International Law',
    topicId: 'LAW-INT',
    topic: 'Statehood (`Montevideo 1933`: Constitutive vs Declaratory) & Diplomatic Immunity (`Vienna Convention 1961`)',
    subtopicId: 'LAW-INT-34',
    subtopic: 'Four Statehood Criteria, Embassy Inviolability (`Art. 22`) & `Persona Non Grata` (`Art. 9`)',
    question:
      'Which matching of **Public International Law doctrines** under the **1933 Montevideo Convention** and the **1961 Vienna Convention on Diplomatic Relations (`VCDR`)** is **100% accurate**?',
    questionNe:
      '**१९३३ को मोन्टेभिडियो महासन्धि (राज्यको मान्यता)** र **१९६१ को कूटनीतिक सम्बन्धसम्बन्धी भिएना महासन्धि (`VCDR`)** का सिद्धान्तबारे कुन विवरण **शतप्रतिशत सही** छ?',
    options: [
      {
        key: 'A',
        text: 'Host-state police can raid a foreign ambassador’s embassy building without consent whenever they suspect tax evasion',
        textNe: 'कुनै विदेशी राजदूतावासमा आयकर शङ्का लागेमा स्थानीय प्रहरीले अनुमतिबिनै छापा मार्न पाउँछ',
      },
      {
        key: 'B',
        text: '**Montevideo Art. 1** defines **4 Statehood criteria** (*Permanent Population, Defined Territory, Government, Capacity to enter into relations with other States*), where the **Declaratory Theory** (*recognition merely acknowledges existing statehood*) prevails over Constitutive Theory; under **VCDR 1961**, embassy premises (`Art. 22`) and diplomatic bags (`Art. 27`) are **inviolable**, diplomats hold criminal immunity (`Art. 31`), and the receiving state’s sole remedy for misconduct without trial is declaring the diplomat **`Persona Non Grata` (`Art. 9`, requiring recall)**',
        textNe: '**मोन्टेभिडियो महासन्धि धारा १** ले राज्यका **४ तत्त्व** (*स्थायी जनसङ्ख्या, निश्चित भूभाग, सरकार, अन्तर्राष्ट्रिय सम्बन्ध राख्ने क्षमता*) तोक्दै मान्यतालाई **घोषणात्मक (`Declaratory`)** मान्दछ; र **भिएना महासन्धि १९६१** अनुसार दूतावास परिसर (`धारा २२`) र कूटनीतिक थैली (`धारा २७`) **अन्योलङ्घनीय (`Inviolable`)** हुन्छन्, राजदूतलाई फौजदारी उन्मुक्ति (`धारा ३१`) रहन्छ र गल्ती भएमा आतिथेय राष्ट्रको मुख्य उपाय **`Persona Non Grata` (`अवाञ्छित व्यक्ति`, धारा ९)** घोषणा गरी फिर्ता पठाउनु हो',
      },
      {
        key: 'C',
        text: 'Diplomatic immunity grants foreign ambassadors lifetime exemption from prosecution even in their own sending home country',
        textNe: 'कूटनीतिक उन्मुक्तिले राजदूतलाई आफ्नै पठाउने स्वदेशको अदालतबाट समेत आजीवन उन्मुक्ति दिन्छ',
      },
      {
        key: 'D',
        text: 'Receiving states must provide written judicial trial verdicts before declaring any foreign attaché Persona Non Grata',
        textNe: 'कुनै विदेशी कूटनीतिज्ञलाई `Persona Non Grata` घोषणा गर्न पहिले अदालतको फैसला हुनैपर्दछ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Watch **Option C & D traps**: (1) **Art. 31(4) VCDR** explicitly states immunity in the receiving state **does NOT exempt a diplomat from the jurisdiction of their OWN Sending State** (plus the Sending State can **waive immunity under Art. 32**!); (2) Under **Art. 9**, a receiving state may declare `Persona Non Grata` **at any time without having to explain its decision**!',
    explanationNe:
      'महत्त्वपूर्ण सूक्ष्मता: कूटनीतिक उन्मुक्तिले पठाउने देश (**Sending State**) को अदालतबाट जोगाउँदैन (`धारा ३१(४)`) र पठाउने देशले उन्मुक्ति फिर्ता (**Waive**, धारा ३२) लिन सक्छ; अनि **`Persona Non Grata` (`धारा ९`)** घोषणा गर्न कारण खुलाउनु समेत अनिवार्य हुँदैन!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Montevideo Convention 1933 (Art. 1) & Vienna Convention on Diplomatic Relations 1961',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
  {
    id: 'PSC-LAW-1135',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: 'Jurisprudence',
    topicId: 'LAW-JUR',
    topic: 'Ronald Dworkin’s *Law as Integrity* (Rules vs Principles) & Critical/Feminist Jurisprudence',
    subtopicId: 'LAW-JUR-26',
    subtopic: 'Why Judges Apply Moral Principles in "Hard Cases" (`Riggs v. Palmer`) & Structural Bias Critique',
    question:
      'How did **Ronald Dworkin** challenge **H.L.A. Hart’s Legal Positivism** (*Rule of Recognition*), and what core critique do **Critical Legal Studies (`CLS`) and Feminist Jurisprudence** raise?',
    questionNe:
      '**रोनाल्ड डोर्किन (Ronald Dworkin)** ले **H.L.A. हार्ट** को कानुनी प्रत्यक्षवादमाथि के चुनौती दिए, र **आलोचनात्मक कानुनी अध्ययन (`CLS`) तथा नारीवादी न्यायशास्त्र** ले परम्परागत कानुनमाथि के मुख्य आलोचना गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Dworkin claimed judges should flip coins in hard cases because legal principles never exist inside a legal system',
        textNe: 'डोर्किनले जटिल मुद्दामा कानुनी सिद्धान्त नहुने भएकाले सिक्का उफारेर फैसला गर्नुपर्ने बताए',
      },
      {
        key: 'B',
        text: 'Feminist jurisprudence asserts that all historical statutes were drafted solely to privilege marginalized women',
        textNe: 'नारीवादी न्यायशास्त्रले ऐतिहासिक कानुन सधैँ महिलाको विशेषाधिकारका लागि मात्र बनेको दाबी गर्दछ',
      },
      {
        key: 'C',
        text: '**Dworkin** (*"Taking Rights Seriously"*, *"Law’s Empire"*) argued law comprises **Principles (`weight/dimension`, e.g. *"No man shall profit from his own wrong"* in `Riggs v. Palmer`)** alongside all-or-nothing **Rules**, so in **"Hard Cases"** ideal judge **"Hercules"** discovers the single **Right Answer (`Law as Integrity`)** rather than exercising unchecked legislative discretion; meanwhile **CLS & Feminist Jurisprudence** expose that **"neutral formal equality"** masks entrenched **patriarchal, racial, and economic power hierarchies** (*"law is politics"*)',
        textNe: '**डोर्किन** (*"Law’s Empire"*) ले कानुनमा स्पष्ट नियम (**Rules**) मात्र होइन तौल/भार राख्ने नैतिक **सिद्धान्तहरू (`Principles` — जस्तै `Riggs v. Palmer` मा *"कसैले आफ्नै गल्तीबाट लाभ लिन पाउँदैन"*)** समेत निहित रहने हुँदा जटिल मुद्दा (**Hard Cases**) मा न्यायाधीश (**Hercules**) ले स्वेच्छाचारी होइन **अखण्डता (`Law as Integrity`)** बाट “एक मात्र सही उत्तर” खोज्नुपर्छ भने; उता **`CLS` र नारीवादी न्यायशास्त्र** ले कानुनको कथित तटस्थताभित्र लुकेको **शक्ति, वर्ग र पितृसत्तात्मक संरचनागत पक्षपात** उजागर गर्दछन्',
      },
      {
        key: 'D',
        text: 'CLS advocates enforcing Austin’s sovereign command theory blindly without any social critique',
        textNe: 'आलोचनात्मक कानुनी अध्ययन (`CLS`) ले सामाजिक आलोचनाबिनै अस्टिनको आदेश सिद्धान्तलाई समर्थन गर्छ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Contrast **Hart vs Dworkin** cleanly: **Hart** = When rules run out (`penumbra of doubt`), judges act like deputy legislators exercising **strong discretion**; **Dworkin** = Even in hard cases, **Rights (`"Rights as Trumps"`) & Principles** already bind judges to interpret the community’s legal practice in its **best moral light (`Fit + Justification`)**!',
    explanationNe:
      '**हार्ट बनाम डोर्किन**: हार्टअनुसार नियम स्पष्ट नहुँदा न्यायाधीशले स्वविवेकले नयाँ नियम बनाउँछन्; तर डोर्किनअनुसार **सिद्धान्त (`Principles`) र मौलिक हक (`Rights as Trumps`)** पहिल्यै कानुनी प्रणालीभित्रै विद्यमान रहन्छन्।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Ronald Dworkin (Taking Rights Seriously / Law’s Empire) & Jurisprudence Schools',
    sourcePath: '/materials/constitution-laws-digest.pdf',
  },
];

export const EXTRA_BATCH49_PLANNING_AND_IQ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'PSC-PLN-1206',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Microeconomics — Production & Cost',
    topicId: 'PLN-ECO',
    topic: 'Cost Curves (`MC`, `ATC`, `AVC`), Law of Variable Proportions & Competitive Short-Run Shut-Down (`P < AVC`)',
    subtopicId: 'PLN-ECO-83',
    subtopic: 'Why `MC` Intersects `AVC` & `ATC` at Their Minimums & Why Fixed Costs Are Sunk in Short Run',
    question:
      'In competitive microeconomics, why must the **Marginal Cost (`MC`) curve** intersect **Average Variable Cost (`AVC`)** and **Average Total Cost (`ATC`)** strictly at their **minimum points**, and when does a loss-making firm continue operating in the short run?',
    questionNe:
      'सूक्ष्म अर्थशास्त्रमा **सीमान्त लागत (`MC`) वक्र** ले **औसत परिवर्तनशील लागत (`AVC`)** र **औसत कुल लागत (`ATC`)** वक्रलाई तिनको **न्यूनतम बिन्दुमै** किन काट्दछ, र अल्पकालमा नोक्सानी व्यहोर्दा पनि फर्मले कहिले उत्पादन जारी राख्दछ?',
    options: [
      {
        key: 'A',
        text: 'Because `MC` intersects `ATC` at `ATC`’s maximum peak, and firms shut down immediately whenever `P < ATC`',
        textNe: '`MC` ले `ATC` लाई अधिकतम शिखरमा काट्छ र `P < ATC` हुनासाथ फर्म तुरुन्त बन्द हुन्छ',
      },
      {
        key: 'B',
        text: 'Average Fixed Cost (`AFC`) climbs steeply upward to infinity as output grows larger',
        textNe: 'उत्पादन मात्रा बढ्दै जाँदा औसत स्थिर लागत (`AFC`) अनन्ततर्फ उकालो लाग्दछ',
      },
      {
        key: 'C',
        text: 'Returns to Scale govern the short run with fixed capital whereas Law of Variable Proportions governs the long run',
        textNe: 'पैमानाको प्रतिफल (`Returns to Scale`) अल्पकालमा र परिवर्तनशील अनुपातको नियम दीर्घकालमा लागू हुन्छ',
      },
      {
        key: 'D',
        text: 'Mathematically, whenever **`MC < AC`**, adding one unit **pulls the average down**, and whenever **`MC > AC`**, it **pulls the average up**—forcing `MC = AVC` and `MC = ATC` **strictly at their lowest minimums**; in the short run, **Fixed Costs (`FC`) are sunk**, so as long as **`P ≥ AVC`**, revenue covers all variable costs and chips away at fixed costs—the firm **shuts down ONLY if `P < AVC_min`**',
        textNe: 'गणितीय रूपमा **`MC < AC`** हुँदा औसत लागत ओरालो लाग्छ र **`MC > AC`** हुँदा उकालो लाग्छ—जसले गर्दा **`MC` ले `AVC` र `ATC` लाई ठीक तिनका न्यूनतम बिन्दुमा** काट्दछ; अल्पकालमा स्थिर लागत (`FC`) डुबिसकेको (`Sunk`) हुने हुँदा **`P ≥ AVC`** रहुन्जेल फर्मले उत्पादन चालु राख्छ र **`P < AVC_min`** भएमा मात्र **सट–डाउन (`Shut-down`)** गर्दछ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Contrast **Shut-Down Point (`P < AVC_min`, short run)** vs **Break-Even Point (`P = ATC_min`, zero economic profit!)**: between `AVC_min < P < ATC_min`, the firm earns **negative economic profit** *yet loses LESS money by operating than by shutting down (since shutting down loses ALL fixed costs!)*—making `MC` above `AVC_min` the competitive firm’s **short-run supply curve**!',
    explanationNe:
      'सूक्ष्म भेद: **`P = ATC_min`** = **Break-Even बिन्दु** (शून्य आर्थिक नाफा); तर **`AVC_min ≤ P < ATC_min`** बीचमा घाटा भए पनि स्थिर लागतको केही अंश उठ्ने भएकाले फर्मले उत्पादन **जारी राख्दछ** र **`P < AVC_min`** मा मात्र बन्द गर्छ।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Varian / Mankiw — Intermediate Microeconomics (Cost & Competitive Supply)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1207',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Microeconomics — Oligopoly & Game Theory',
    topicId: 'PLN-ECO',
    topic: 'Oligopoly Models — Sweezy Kinked Demand Curve (`Price Rigidity`) & Prisoner’s Dilemma (`Nash Equilibrium`)',
    subtopicId: 'PLN-ECO-84',
    subtopic: 'Why Rivals Match Price Cuts But Ignore Price Hikes & Discontinuous `MR` Gap',
    question:
      'In **Paul Sweezy’s Kinked Demand Curve Oligopoly Model**, why do oligopolistic prices remain **sticky/rigid** even when marginal costs shift modestly, and how does **Prisoner’s Dilemma** explain cartel instability?',
    questionNe:
      '**पल स्विजी (Paul Sweezy)** को **मोडिएको माग वक्र (`Kinked Demand Curve`)** अल्पधिकार मोडलमा सीमान्त लागत थोरै फेरिँदा पनि मूल्य किन **स्थिर (`Sticky`)** रहन्छ, र **Prisoner’s Dilemma** ले कार्टेल अस्थिरतालाई कसरी व्याख्या गर्छ?',
    options: [
      {
        key: 'A',
        text: 'Rivals always immediately match price increases upward while ignoring any price cuts',
        textNe: 'प्रतिस्पर्धीहरूले सधैँ मूल्य वृद्धिमा साथ दिन्छन् तर मूल्य कटौतीलाई बेवास्ता गर्छन्',
      },
      {
        key: 'B',
        text: 'Under **Sweezy’s kink**, rivals **ignore a firm’s price hike** (*elastic upper segment: massive customer loss*) but **promptly match price cuts** (*inelastic lower segment: tiny sales gain*), creating a **vertical discontinuity gap in Marginal Revenue (`MR`)** so `MC` shifts inside the gap leave equilibrium price unchanged; meanwhile, **Prisoner’s Dilemma** shows cheating (*cutting price/expanding quota*) is each cartel member’s **dominant strategy**, yielding a suboptimal **Nash Equilibrium**',
        textNe: 'स्विजी मोडलमा एउटा फर्मले **मूल्य बढाउँदा प्रतिस्पर्धीले नबढाउने** (*माथिल्लो भाग लोचदार — ग्राहक गुम्ने*) तर **मूल्य घटाउँदा सबैले घटाइहाल्ने** (*तल्लो भाग बेलोचदार*) अपेक्षाका कारण **सीमान्त आम्दानी (`MR`) मा ठाडो खाली अन्तराल (`Gap`)** बन्छ र `MC` सो अन्तरभित्र सर्दा मूल्य स्थिर रहन्छ; उता **Prisoner’s Dilemma** मा सम्झौता तोडेर गोप्य लाभ लिनु नै प्रत्येक फर्मको **प्रभावी रणनीति** बन्दा **कार्टेल अस्थिर** हुन्छ',
      },
      {
        key: 'C',
        text: 'Nash Equilibrium always maximizes total joint cartel profits when firms cheat simultaneously',
        textNe: 'सबै फर्मले एकसाथ सम्झौता उल्लङ्घन गर्दा न्यास सन्तुलनले कार्टेलको अधिकतम संयुक्त नाफा दिलाउँछ',
      },
      {
        key: 'D',
        text: 'Oligopoly features thousands of tiny price-taking firms selling strictly homogeneous wheat',
        textNe: 'अल्पधिकार बजारमा हजारौँ साना मूल्य–स्वीकारकर्ता फर्महरू मात्र रहन्छन्',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Compare the **4 Classic Oligopoly Models**: **Cournot** (*firms compete simultaneously on **Quantity*** → output between monopoly & competition); **Bertrand** (*firms compete on **Price** with identical goods* → `P = MC` paradox!); **Stackelberg** (*sequential Leader–Follower quantity*); **Sweezy** (*kinked demand price rigidity*)!',
    explanationNe:
      '४ अल्पधिकार मोडल तुलना: **कुर्नो (`Cournot`)** = परिमाण प्रतिस्पर्धा; **बर्ट्रान्ड (`Bertrand`)** = मूल्य प्रतिस्पर्धा (`P = MC`); **स्टाकेलबर्ग** = नेतृत्व–अनुयायी; **स्विजी** = मोडिएको माग वक्र मूल्य स्थिरता!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'Koutsoyiannis / Varian — Oligopoly & Game Theory',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1208',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Monetary Economics',
    topicId: 'PLN-ECO',
    topic: 'NRB Monetary Instruments (`CRR`, `SLR`, `Bank Rate`, `Repo/Reverse Repo` `IRC`) & Money Multiplier',
    subtopicId: 'PLN-ECO-85',
    subtopic: 'Interest Rate Corridor (`Standing Liquidity Facility` Upper Bound vs `Deposit Collection` Lower Bound)',
    question:
      'In **Nepal Rastra Bank’s (NRB)** monetary policy framework, how do the **Interest Rate Corridor (`IRC`)**, **Cash Reserve Ratio (`CRR`)**, and **Open Market Operations (`Repo / Reverse Repo`)** regulate banking liquidity and credit?',
    questionNe:
      '**नेपाल राष्ट्र बैंक** को मौद्रिक नीति सञ्चालन ढाँचामा **ब्याजदर करिडोर (`IRC`)**, **अनिवार्य नगद अनुपात (`CRR`)** र **खुला बजार कारोबार (`Repo / Reverse Repo`)** ले तरलता तथा कर्जा प्रवाहलाई कसरी नियमन गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'Raising CRR injects huge free liquidity into banks while Reverse Repo lends emergency cash out to banks',
        textNe: 'CRR बढाउँदा बैंकमा तरलता थपिन्छ र रिभर्स रिपोले बैंकलाई आपतकालीन कर्जा प्रवाह गर्दछ',
      },
      {
        key: 'B',
        text: 'Money Multiplier equals `CRR × SLR`, so raising reserve requirements expands money supply infinitely',
        textNe: 'मुद्रा गुणक `CRR × SLR` बराबर हुने हुँदा CRR बढाउँदा मुद्रा प्रदाय अनन्त बढ्दछ',
      },
      {
        key: 'C',
        text: 'Within NRB’s **Interest Rate Corridor (`IRC`)**, the **Bank Rate / Standing Liquidity Facility (`SLF`)** sets the **upper ceiling** and **Standing Deposit Facility (`SDF`) / Deposit Collection** sets the **lower floor** around the central **Policy Rate (`Repo Rate`)** to anchor short-term interbank rates; **`Repo` injects liquidity** (*NRB buys securities temporarily*), **`Reverse Repo` / NRB Bond absorbs excess liquidity**, and **raising `CRR`** shrinks the **Money Multiplier** (`m = (1+c)/(c+r)`) to curb inflation/credit overheating',
        textNe: 'राष्ट्र बैंकको **ब्याजदर करिडोर (`IRC`)** मा **बैंक दर / स्थायी तरलता सुविधा (`SLF`)** ले **माथिल्लो सीमा** र **स्थायी निक्षेप सुविधा (`SDF`)** ले **तल्लो सीमा** तय गरी नीतिगत दर (**Policy Rate**) वरिपरि अन्तरबैंक ब्याजदर राख्छन्; **`Repo`** ले बजारमा **तरलता पठाउँछ**, **`Reverse Repo`** ले **अधिक तरलता प्रशोचन** गर्छ, र **`CRR` बढाउँदा मुद्रा गुणक घटेर** मुद्रास्फीति तथा अधिक कर्जा विस्तार नियन्त्रण हुन्छ',
      },
      {
        key: 'D',
        text: 'SLR (`Statutory Liquidity Ratio`) requires banks to lend 100% of deposits into speculative stock trading',
        textNe: 'SLR ले बैंकको शतप्रतिशत निक्षेप सेयर बजारमा लगानी गर्न अनिवार्य गर्दछ',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'High-yield NRB operational distinction: **`Repo`** = *Central bank injects cash (repurchase agreement)* vs **`Reverse Repo` / `Deposit Collection Auction`** = *Central bank mops up surplus bank cash*! And compare **Quantitative Tools** (`CRR, SLR, Bank Rate, OMO`) vs **Qualitative/Selective Tools** (`LTV Loan-to-Value cap on margin/real-estate, Margin requirements, Sectoral directed lending to agriculture/energy/MSMEs`)!',
    explanationNe:
      'प्रमुख भेद: **`Repo`** = तरलता प्रवाह गर्ने, **`Reverse Repo`** = अधिक तरलता तान्ने! अनि **परिमाणात्मक उपकरण** (`CRR, SLR, OMO, Bank Rate`) र **गुणात्मक उपकरण** (`लक्षित कर्जा सीमा, मार्जिन, LTV अनुपात`)।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nepal Rastra Bank — Monetary Policy Framework & Interest Rate Corridor',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1209',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Macroeconomics — Inflation',
    topicId: 'PLN-ECO',
    topic: 'Demand-Pull vs Cost-Push vs Structural Inflation, Stagflation & Core vs Headline CPI',
    subtopicId: 'PLN-ECO-86',
    subtopic: 'Why Central Banks Strip Volatile Food & Energy (`Core CPI`) & Supply-Shock Stagflation',
    question:
      'How do **Cost-Push / Supply-Shock Inflation (`Stagflation`)** differ from **Demand-Pull Inflation**, and why do central banks monitor **Core Inflation** alongside **Headline CPI**?',
    questionNe:
      '**लागत–प्रेरित मुद्रास्फीति (`Cost-Push / Stagflation`)** र **माग–प्रेरित मुद्रास्फीति (`Demand-Pull`)** बीच के भिन्नता छ, र केन्द्रीय बैंकहरूले **शीर्षक (`Headline`) CPI** सँगै **आधारभूत (`Core`) मुद्रास्फीति** किन मापन गर्दछन्?',
    options: [
      {
        key: 'A',
        text: '**Demand-Pull (`"too much money chasing too few goods"`)** raises BOTH inflation and real output (`AD` shifts right), whereas **Cost-Push / Adverse Supply Shocks** (*rising oil/fertilizer import prices, wage shocks, drought*) shift **`SRAS` left**, generating **Stagflation (`rising inflation + falling output/jobs`)** where monetary tightening alone hurts growth; **Core Inflation excludes volatile food & energy prices** to reveal persistent underlying price trends without overreacting to temporary monsoon/crop spikes',
        textNe: '**माग–प्रेरित** मुद्रास्फीतिमा (`AD` दायाँ सर्दा) मूल्यसँगै उत्पादन र रोजगारी पनि बढ्दछन्; तर **लागत–प्रेरित / आपूर्ति आघात** (*इन्धन/मल मूल्य वृद्धि, खडेरी*) ले `SRAS` बायाँ सार्दा **उच्च मूल्यवृद्धि र आर्थिक शिथिलता सँगै आउने `Stagflation`** उत्पन्न हुन्छ जहाँ ब्याजदर बढाउँदा मन्दी झन् गहिरिन सक्छ; र अस्थायी तरकारी/इन्धन झट्काबाट अलग्याई दीर्घकालीन मूल्य प्रवृत्ति हेर्न **खाद्य र ऊर्जा हटाएको `Core Inflation`** मापन गरिन्छ',
      },
      {
        key: 'B',
        text: 'Core Inflation includes exclusively fresh seasonal tomatoes and diesel fuel while excluding housing and services',
        textNe: 'Core Inflation ले आवास र सेवा हटाई केवल मौसमी गोलभेँडा र डिजेलको मूल्य मात्र मापन गर्दछ',
      },
      {
        key: 'C',
        text: 'Stagflation combines ultra-rapid GDP boom with 10% deflation and zero unemployment',
        textNe: 'स्ट्यागफ्लेसन भन्नाले तीव्र आर्थिक वृद्धि, शून्य बेरोजगारी र मुद्रा सङ्कुचनको अवस्था हो',
      },
      {
        key: 'D',
        text: 'Nepal’s CPI inflation is driven solely by domestic gold mining without any imported Indian price pass-through',
        textNe: 'नेपालको मुद्रास्फीतिमा भारतीय आयातित मूल्य र आपूर्ति अवरोधको कुनै प्रभाव नै हुँदैन',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **Creeping (`<3%`), Walking (`3–10%`), Running (`10–20%+`), and Hyperinflation (`>50%/month`, Cagan threshold)**! Also note Nepal’s **pegged exchange rate (`1 INR = 1.60 NPR`)** anchors credibility yet transmits **Indian food/fuel price shocks** rapidly into Nepal’s CPI.',
    explanationNe:
      'मुद्रास्फीतिका तह: **घस्रने (`<३%`), हिँड्ने (`३–१०%`), दौडने (`१०–२०%+`) र अति–मुद्रास्फीति (`Hyperinflation`)**; नेपालमा भारतसँगको स्थिर विनिमय दर (`१ भारु = १.६० नेरु`) ले भारतीय मूल्यवृद्धि चाँडै सर्दछ।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Blanchard — Macroeconomics (Inflation, Supply Shocks & Core CPI)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1210',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Development Indicators',
    topicId: 'PLN-DEV',
    topic: 'UNDP `HDI` (3 Dimensions / 4 Indicators) vs Global/Nepal `MPI` (`10` Deprivation Indicators)',
    subtopicId: 'PLN-DEV-32',
    subtopic: 'Geometric Mean Aggregation (`HDI`, Post-2010) vs Alkire–Foster Dual-Cutoff (`MPI`, `k = 1/3`)',
    question:
      'How do the **Human Development Index (`HDI`)** and the **Multidimensional Poverty Index (`MPI`)** complement each other in measuring national well-being across Nepal?',
    questionNe:
      'राष्ट्रिय विकास र कल्याण मापन गर्न **मानव विकास सूचकाङ्क (`HDI`)** र **बहुआयामिक गरिबी सूचकाङ्क (`MPI`)** ले कसरी फरक–फरक तर पूरक चित्र प्रस्तुत गर्दछन्?',
    options: [
      {
        key: 'A',
        text: 'HDI uses arithmetic averages of military spending only while MPI measures household stock portfolios',
        textNe: 'HDI ले सैन्य खर्चको औसत र MPI ले घरपरिवारको सेयर पोर्टफोलियो मात्र नाप्दछ',
      },
      {
        key: 'B',
        text: 'Both HDI and MPI ignore education, child mortality, and sanitation completely',
        textNe: 'HDI र MPI दुवैले शिक्षा, बाल मृत्युदर र सरसफाइ सूचकहरू पूर्णतः उपेक्षा गर्दछन्',
      },
      {
        key: 'C',
        text: 'Nepal’s National MPI exceeds 85% across Kathmandu Valley while HDI stands below 0.15',
        textNe: 'नेपालको बहुआयामिक गरिबी ८५% भन्दा माथि र HDI ०.१५ भन्दा तल रहेको छ',
      },
      {
        key: 'D',
        text: '**`HDI`** (*UNDP, Geometric Mean of **3 dimensions & 4 indicators**: Health [Life Expectancy], Education [Mean & Expected Years of Schooling], Standard of Living [GNI per capita PPP]*) tracks **average achievement**; whereas **`MPI`** (*Alkire–Foster method, **3 identical dimensions via 10 household indicators** — Health [`nutrition, child mortality`], Education [`years of schooling, attendance`], Living Standards [`cooking fuel, sanitation, drinking water, electricity, housing, assets`]* — classifying a household as MPI-poor if weighted deprivations **`≥ 33.3% (1/3)`**) tracks **overlapping acute deprivations** (*Nepal National MPI = **`17.4%`**, 2021 report*)',
        textNe: '**`HDI`** (*३ आयाम, ४ सूचक: औसत आयु, विद्यालय जाने औसत र अपेक्षित वर्ष, क्रयशक्ति समता प्रतिव्यक्ति `GNI` — ज्यामितीय मध्यमान*) ले राष्ट्रको **औसत प्रगति** नाप्छ; तर **`MPI`** (*अल्कायर–फोस्टर विधि: उही ३ आयामभित्र **१० घरेलु सूचक** — पोषण, बालमृत्यु, शिक्षा, खाना पकाउने इन्धन, शौचालय, खानेपानी, बिजुली, आवास, सम्पत्ति — जसमा **कम्तीमा ३३.३% भारित वञ्चिति** भए गरिब मानिन्छ*) ले **एकसाथ खप्टिएको गरिबीको गहिराइ** देखाउँछ (*नेपालको MPI = `१७.४%`*)',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'High-yield HDI/MPI facts for Nepal: **HDI (`2023/24 HDR`, 2022 data)** = **`0.601`** (*Medium Human Development*, rank `146th` — check `0.601–0.622` HDR 2023/24/25 progression!); **HDI post-2010** switched from Arithmetic Mean to **Geometric Mean `(I_Health × I_Edu × I_Inc)^(1/3)`** so low health cannot be masked by high GDP! **Nepal MPI (`2021` report)** = **`17.4%`** (down sharply from `30.1%` in `2014`!).',
    explanationNe:
      'स्मरणीय तथ्य: सन् २०१० पछि HDI ले अङ्कगणितीयको साटो **ज्यामितीय मध्यमान (`Geometric Mean`)** अपनाएको हो; नेपालको `HDI ≈ ०.६०१` (मध्यम स्तर) र **राष्ट्रिय MPI (`२०२१` प्रतिवेदन) = `१७.४%`** छ!',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'UNDP Human Development Report & NPC/OPHI Nepal MPI Report',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1211',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Public Administration Theory',
    topicId: 'PLN-ADM',
    topic: 'Woodrow Wilson’s *Politics–Administration Dichotomy* (`1887`) vs *New Public Administration* (`Minnowbrook 1968`)',
    subtopicId: 'PLN-ADM-33',
    subtopic: 'From Value-Neutral Efficiency Execution to Proactive Social Equity (`Dwight Waldo`, `George Frederickson`)',
    question:
      'How did **New Public Administration (`Minnowbrook I, 1968`)** associated with **Dwight Waldo and H. George Frederickson** overturn **Woodrow Wilson’s (`1887`) classical Politics–Administration Dichotomy**?',
    questionNe:
      '**ड्वाइट वाल्डो र एच. जर्ज फ्रेडरिकसन** सँग सम्बन्धित **नवीन लोक प्रशासन (`New Public Administration — Minnowbrook 1968`)** ले **वुडरो विल्सन (१८८७)** को शास्त्रीय **राजनीति–प्रशासन द्विभाजन (`Dichotomy`)** लाई कसरी अस्वीकार गर्‍यो?',
    options: [
      {
        key: 'A',
        text: 'New Public Administration insisted civil servants must hide inside closed rooms and reject all social equity goals',
        textNe: 'नवीन लोक प्रशासनले कर्मचारीले सामाजिक समता पूर्णतः त्यागेर केवल फाइल मात्र सार्नुपर्ने बतायो',
      },
      {
        key: 'B',
        text: 'While **Wilson (`1887`, *"The Study of Administration"*)** framed administration as a **value-neutral, business-like science of efficiency** strictly separate from policy politics, **Minnowbrook (`1968`) New Public Administration** declared administrators **cannot be value-neutral**—recentering public administration around **4 pillars: Relevance, Values, Social Equity (`सामाजिक समता`), and Change**, actively advocating for disadvantaged citizens in policy formulation and delivery',
        textNe: '**विल्सन (`१८८७`)** ले प्रशासनलाई राजनीतिबाट अलग **मूल्य–तटस्थ र कार्यदक्षतामुखी व्यावसायिक विज्ञान** मान्नुभयो; तर **सन् १९६८ को मिन्नोब्रुक सम्मेलन (नवीन लोक प्रशासन)** ले प्रशासन मूल्य–तटस्थ रहन नसक्ने घोषणा गर्दै **प्रासङ्गिकता (`Relevance`), मूल्यमान्यता (`Values`), सामाजिक समता (`Social Equity`) र परिवर्तन (`Change`)** लाई केन्द्रमा राखी पछाडि पारिएका वर्गको पक्षपोषण गर्नुपर्ने तर्क गर्‍यो',
      },
      {
        key: 'C',
        text: 'Woodrow Wilson founded New Public Management in 1995 advocating total privatization of police',
        textNe: 'वुडरो विल्सनले सन् १९९५ मा प्रहरी निजीकरणसहितको नवीन सार्वजनिक व्यवस्थापन सुरु गरे',
      },
      {
        key: 'D',
        text: 'Minnowbrook 1968 abolished all municipal public welfare programs across the United States',
        textNe: 'मिन्नोब्रुक १९६८ ले सबै सामाजिक कल्याणकारी कार्यक्रम खारेज गरिदियो',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Trace the **5 Eras of Public Administration**: (1) **Politics–Admin Dichotomy** (`Wilson 1887 / Goodnow`); (2) **Principles of Admin** (`Gulick/Urwick POSDCORB, Fayol`); (3) **Admin as Political Science / Behavioral** (`Waldo, Simon`); (4) **New Public Admin (`NPA` 1968)** (*Social Equity!*); (5) **New Public Management (`NPM` 1990s — Osborne & Gaebler, 3Es Market)** → **New Public Service (`NPS` — Denhardt, Citizenship!)**.',
    explanationNe:
      'लोक प्रशासनका युग क्रम: **द्विभाजन (१८८७–१९२६)** → **सिद्धान्त (१९२७–३७)** → **राजनीति/व्यवहार (१९४७–६७)** → **नवीन लोक प्रशासन `NPA` (१९६८, सामाजिक समता!)** → **`NPM` (१९९०, बजार)** → **`NPS` (नागरिक सेवा)**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'Nicholas Henry / Dwight Waldo — Evolution of Public Administration',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1212',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Classical Management Principles',
    topicId: 'PLN-MGT',
    topic: 'Gulick’s `POSDCORB` & Fayol’s `Scalar Chain` (`Gangplank`) + `Unity of Command` vs Taylor',
    subtopicId: 'PLN-MGT-32',
    subtopic: 'Breaking Rigid Vertical Bottlenecks via Fayol’s Horizontal Bridge & One-Boss Rule',
    question:
      'In classical management theory, what does **Luther Gulick’s acronym `POSDCORB`** stand for, and how do **Henri Fayol’s “Gangplank (`पुल / सिँढी पुल`)”** and **Unity of Command** differ from **F.W. Taylor’s Functional Foremanship**?',
    questionNe:
      'शास्त्रीय व्यवस्थापन सिद्धान्तमा **लुथर गुलिकको `POSDCORB`** ले के जनाउँछ, र **हेनरी फेयोलको “ग्याङप्ल्याङ्क (`Gangplank`)”** तथा **आदेशको एकता (`Unity of Command`)** कसरी **टेयलरको फंक्सनल फोरम्यानसिप** भन्दा फरक छन्?',
    options: [
      {
        key: 'A',
        text: 'POSDCORB forbids budgeting and reporting while Gangplank requires waiting 6 months for CEO approval',
        textNe: 'POSDCORB ले बजेट र प्रतिवेदन निषेध गर्छ र ग्याङप्ल्याङ्कले सीईओ स्वीकृति कुर्न बाध्य पार्छ',
      },
      {
        key: 'B',
        text: 'Taylor advocated strict Unity of Command where every worker obeys only 1 boss',
        textNe: 'टेयलरले प्रत्येक श्रमिकले केवल १ मालिकको मात्र आदेश मान्ने नियममा जोड दिए',
      },
      {
        key: 'C',
        text: '**`POSDCORB`** = **P**lanning, **O**rganizing, **S**taffing, **D**irecting, **Co**ordinating, **R**eporting, **B**udgeting; **Fayol’s `Gangplank`** lets **same-level peers across departments communicate horizontally directly** (with supervisor consent) to bypass slow **Scalar Chain** vertical delays; and **Fayol’s `Unity of Command`** (*one employee receives orders from **only one superior***) directly contrasts with **Taylor’s `Functional Foremanship`** (*one worker receives instructions from **8 specialized bosses** — 4 planning + 4 execution*)',
        textNe: '**`POSDCORB`** = योजना (**P**lanning), सङ्गठन (**O**rganizing), कर्मचारी व्यवस्था (**S**taffing), निर्देशन (**D**irecting), समन्वय (**Co**ordinating), प्रतिवेदन (**R**eporting), बजेट (**B**udgeting); फेयोलको **ग्याङप्ल्याङ्क** ले माथिल्लो सोपान शृङ्खला (`Scalar Chain`) नचढी **समान तहका अधिकृतबीच सिधा क्षितिजीय समन्वय** गर्न दिन्छ; र **फेयोलको आदेशको एकता (*१ कर्मचारी = १ हाकिम*)** टेयलरको **`Functional Foremanship` (*१ श्रमिकलाई ८ विशेषज्ञ बोस*)** को ठीक विपरीत छ',
      },
      {
        key: 'D',
        text: 'Esprit de Corps means dividing teams deliberately into hostile competing factions',
        textNe: 'Esprit de Corps भन्नाले कर्मचारीलाई झगडालु गुटमा विभाजन गर्नु हो',
      },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Favorite PSC contrast (**Fayol vs Taylor**): **Fayol** = Top-level general management (`14 Principles`, strictly **1 boss per worker**); **Taylor** = Shop-floor Scientific Management (`4+4 = 8` **Functional Foremen** sacrificing Unity of Command for technical specialization!). Also remember **Gulick’s 4 Bases of Departmentalization (`4 Ps`)**: **Purpose, Process, Persons/Clientele, Place**!',
    explanationNe:
      'फेयोल बनाम टेयलर: **फेयोल** = उच्च प्रशासन (१४ सिद्धान्त, १ बोस = *आदेशको एकता*); **टेयलर** = कार्यशाला (८ फोरम्यान = *आदेशको एकता भङ्ग*); अनि गुलिकको **४ `P` विभागीकरण**: *Purpose, Process, Persons, Place*!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Gulick & Urwick (Papers on the Science of Administration) & Fayol / Taylor',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1213',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Strategic Management',
    topicId: 'PLN-MGT',
    topic: '`SWOT` Internal/External Matrix, Porter’s Five Forces & Kaplan–Norton Balanced Scorecard (`BSC`)',
    subtopicId: 'PLN-MGT-33',
    subtopic: 'Distinguishing Controllable Internal (`S/W`) From Uncontrollable External (`O/T`) & Four `BSC` Perspectives',
    question:
      'In public-sector strategic planning, how do **`SWOT Analysis`** and **Kaplan & Norton’s Balanced Scorecard (`BSC`)** guard organizations against narrow financial tunnel vision?',
    questionNe:
      'सार्वजनिक क्षेत्रको रणनीतिक योजनामा **`SWOT` विश्लेषण** र **क्याप्लान तथा नोर्टनको सन्तुलित स्कोरकार्ड (`Balanced Scorecard`)** ले संस्थालाई एकाङ्गी वित्तीय सोचबाट कसरी जोगाउँछन्?',
    options: [
      {
        key: 'A',
        text: '**`SWOT`** pairs **internal controllable attributes (`Strengths & Weaknesses`)** against **external environmental forces (`Opportunities & Threats`)** (*e.g., leveraging S to capture O via `SO` maxi–maxi strategy*); while the **Balanced Scorecard (`BSC`)** balances lagging financial indicators with **4 holistic perspectives**: **(1) Financial/Stewardship, (2) Customer/Citizen Stakeholder, (3) Internal Business Processes, and (4) Learning & Growth (`human capital/IT`)**',
        textNe: '**`SWOT`** ले संस्थाभित्रका नियन्त्रणयोग्य **सबल पक्ष र दुर्बल पक्ष (`S/W`)** लाई बाह्य परिवेशका **अवसर र चुनौती (`O/T`)** सँग दाँजेर रणनीति बनाउँछ; अनि **सन्तुलित स्कोरकार्ड (`BSC`)** ले केवल वित्तीय नाफा/खर्चमा मात्र सीमित नरही **(१) वित्तीय/स्रोत, (२) ग्राहक/नागरिक, (३) आन्तरिक कार्यप्रक्रिया, र (४) सिकाइ तथा वृद्धि (`जनशक्ति/प्रविधि`)** गरी चारै आयाम सन्तुलनमा मूल्याङ्कन गर्दछ',
      },
      {
        key: 'B',
        text: 'Opportunities and Threats are purely internal staffing flaws inside a ministry’s HR unit',
        textNe: 'अवसर (`O`) र चुनौती (`T`) मन्त्रालयको आन्तरिक कर्मचारी कमजोरी मात्र हुन्',
      },
      {
        key: 'C',
        text: 'Balanced Scorecard measures exclusively quarterly stock share prices and bans citizen satisfaction surveys',
        textNe: 'सन्तुलित स्कोरकार्डले केवल त्रैमासिक सेयर मूल्य नाप्दछ र नागरिक सन्तुष्टि सर्वेक्षण निषेध गर्दछ',
      },
      {
        key: 'D',
        text: 'Porter’s Five Forces ignore threat of new entrants and bargaining power of buyers/suppliers completely',
        textNe: 'पोर्टरको पाँच शक्ति मोडलमा नयाँ प्रतिस्पर्धीको प्रवेश र क्रेताको मोलमोलाइ शक्ति पर्दैनन्',
      },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Remember **External Environmental Scan (`PESTEL`)** = **P**olitical, **E**conomic, **S**ocial, **T**echnological, **E**nvironmental, **L**egal (which feeds directly into the **O & T** halves of SWOT!); and **TOWS Matrix** matches them into `SO`, `ST`, `WO`, `WT` actionable strategies!',
    explanationNe:
      'आन्तरिक पक्ष = `S` र `W`; बाह्य पक्ष = `O` र `T` (जसको विश्लेषण **`PESTEL`** बाट गरिन्छ)! अनि `BSC` का ४ खम्बा: **Financial, Customer, Internal Process, Learning & Growth**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Kaplan & Norton (Balanced Scorecard) & Mintzberg / Porter Strategic Planning',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1214',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Project Monitoring & EVM',
    topicId: 'PLN-DEV',
    topic: 'Earned Value Management (`EVM`) — `PV`, `EV`, `AC`, `CPI` (`EV/AC`) & `SPI` (`EV/PV`)',
    subtopicId: 'PLN-DEV-33',
    subtopic: 'Diagnosing Cost Overrun vs Schedule Delay Simultaneously (`CPI = 0.80, SPI = 0.75`)',
    question:
      'A provincial road project has **Planned Value (`PV`) = NPR 80 million** at Month 6, **Earned Value (`EV`) = NPR 60 million** (physical work completed), and **Actual Cost (`AC`) = NPR 75 million** paid out. What do **`CPI` and `SPI`** reveal about project health?',
    questionNe:
      'कुनै प्रादेशिक सडक आयोजनामा ६ महिनामा **नियोजित मूल्य (`PV`) = रु. ८ करोड**, **अर्जित भौतिक कार्यमूल्य (`EV`) = रु. ६ करोड**, र **वास्तविक खर्च (`AC`) = रु. ७.५ करोड** भएमा **`CPI` र `SPI`** ले आयोजनाको अवस्था कस्तो देखाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'Ahead of schedule and under budget (`CPI = 1.25`, `SPI = 1.33`)',
        textNe: 'समयअगावै र बजेटभन्दा सस्तो (`CPI = १.२५`, `SPI = १.३३`)',
      },
      {
        key: 'B',
        text: 'On schedule and exactly on budget (`CPI = 1.00`, `SPI = 1.00`)',
        textNe: 'ठ्याक्कै समयमा र बजेटअनुसारै (`CPI = १.००`, `SPI = १.००`)',
      },
      {
        key: 'C',
        text: 'Under budget by NPR 5 million (`AC < PV`), proving the project has zero cost overrun',
        textNe: 'खर्च `AC` (`७.५`) नियोजित `PV` (`८`) भन्दा कम भएकाले आयोजना नाफामा र कम लागतमा छ',
      },
      {
        key: 'D',
        text: '**Over budget (`Cost Variance = EV − AC = −15M`, `CPI = 60/75 = 0.80 < 1`)** AND **Behind schedule (`Schedule Variance = EV − PV = −20M`, `SPI = 60/80 = 0.75 < 1`)** — earning only NPR 0.80 of physical road per NPR 1.00 spent',
        textNe: '**बजेटभन्दा महँगो (`Cost Variance = EV − AC = −१.५ करोड`, `CPI = ६०/७५ = ०.८० < १`)** र **निर्धारित समयतालिकाभन्दा ढिलो (`Schedule Variance = EV − PV = −२ करोड`, `SPI = ६०/८० = ०.७५ < १`)** — अर्थात् प्रति १ रुपैयाँ खर्चमा ८० पैसा बराबरको मात्र भौतिक काम भएको छ',
      },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Spot **Option C’s deadly PFM trap**! Comparing `AC` (`75M`) to `PV` (`80M`) makes a project *look* "under budget" only because work stopped—comparing **`EV` (`60M`) to `AC` (`75M`)** exposes the real **`NPR 15M` cost overrun**! Golden EVM rules: **`> 1` = Good** (`CPI = EV/AC`, `SPI = EV/PV`); **`< 1` = Bad**!',
    explanationNe:
      'महत्त्वपूर्ण लेखा सचेतना (**Option C जाल**): `AC < PV` हुँदैमा खर्च बचेको मानिँदैन; **भौतिक प्रगति (`EV`) लाई `AC` र `PV` सँग दाँज्दा** मात्र वास्तविक लागत अधिक र समय ढिलाइ देखिन्छ! (**`CPI, SPI > १`** = राम्रो, **`< १`** = समस्याग्रस्त)।',
    difficulty: 'Hard',
    marks: 1,
    sourceTitle: 'PMI PMBOK Guide — Earned Value Management (`PV, EV, AC, CPI, SPI`)',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1215',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Governance & Accountability',
    topicId: 'PLN-ADM',
    topic: 'Klitgaard Corruption Formula (`C = M + D − A`), Social Audit, Public Hearing & Citizen Charter',
    subtopicId: 'PLN-ADM-34',
    subtopic: 'Curtailing Monopoly (`M`) + Unchecked Discretion (`D`) While Boosting Accountability (`A`)',
    question:
      'Applying **Robert Klitgaard’s governance formula (`Corruption = Monopoly + Discretion − Accountability`)** alongside Nepal’s **Good Governance Act 2064 BS**, how do **Citizen Charters (`नागरिक वडापत्र`)**, **Public Hearings (`सार्वजनिक सुनुवाइ`)**, and **Social Audits (`सामाजिक परीक्षण`)** reduce administrative corruption?',
    questionNe:
      '**रोबर्ट क्लिटगार्ड** को भ्रष्टाचार सूत्र (**`Corruption = Monopoly + Discretion − Accountability`**) र नेपालको **सुशासन ऐन, २०६४** अनुसार **नागरिक वडापत्र, सार्वजनिक सुनुवाइ र सामाजिक परीक्षण** ले प्रशासनिक भ्रष्टाचार कसरी घटाउँछन्?',
    options: [
      {
        key: 'A',
        text: 'By maximizing officials’ secret arbitrary discretion (`D`) and eliminating citizen access to budgets',
        textNe: 'अधिकारीको गोप्य तजबिजी अधिकार (`D`) अधिकतम बनाएर र बजेट सूचना लुकाएर',
      },
      {
        key: 'B',
        text: '**Citizen Charters** (`Art. 25` Good Governance Act, with **Compensation Citizen Charter**) remove opaque discretion (`D`) by publicly fixing required documents, fees, timelines & responsible officers; **Public Hearings & Social Audits** strengthen **horizontal/social accountability (`A`)** by letting beneficiaries question project expenditures, quality, and service delays directly in open public forums',
        textNe: '**नागरिक वडापत्र** (*र क्षतिपूर्तिसहितको नागरिक वडापत्र*) ले आवश्यक कागजात, शुल्क, समयसीमा र जिम्मेवार अधिकारी सार्वजनिक गरी अपारदर्शी **तजबिजी (`Discretion`) घटाउँछ**; अनि **सार्वजनिक सुनुवाइ र सामाजिक परीक्षण** ले लाभग्राही नागरिकलाई खुला मञ्चमा बजेट, गुणस्तर र ढिलासुस्तीमाथि प्रश्न सोध्ने अवसर दिई **जवाफदेहिता (`Accountability`) बलियो** बनाउँछन्',
      },
      {
        key: 'C',
        text: 'Citizen Charters grant government clerks legal monopoly (`M`) to charge arbitrary extra fees at counters',
        textNe: 'नागरिक वडापत्रले कर्मचारीलाई काउन्टरमा मनपरी अतिरिक्त दस्तुर उठाउने एकाधिकार दिन्छ',
      },
      {
        key: 'D',
        text: 'Social Audit replaces all financial audits by the Office of the Auditor General',
        textNe: 'सामाजिक परीक्षणले महालेखा परीक्षकको संवैधानिक लेखापरीक्षणलाई खारेज गरिदिन्छ',
      },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Remember **Good Governance (Management and Operation) Act 2064 BS** tools: **Citizen Charter (`Sec. 25`)**, **Compensation-based Citizen Charter (`क्षतिपूर्तिसहितको वडापत्र`)**, **Public Hearing (`Sec. 30`)**, **Spokesperson (`प्रवक्ता`)**, **Grievance Box / Hello Sarkar**, and **E-Procurement (`e-GP`)** (which breaks **Monopoly + Discretion** simultaneously!).',
    explanationNe:
      'सुशासन ऐन २०६४ का औजार: **नागरिक वडापत्र (`दफा २५`)**, **सार्वजनिक सुनुवाइ (`दफा ३०`)**, **प्रवक्ता**, **गुनासो पेटिका/हेल्लो सरकार**, र **`e-GP` विद्युतीय खरिद** (जसले एकाधिकार `M` र तजबिज `D` दुवै घटाउँछ)!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'Robert Klitgaard (Controlling Corruption) & Good Governance Act 2064 BS',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1216',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Partnership — Time-Weighted Capital Ratio Profit Sharing',
    subtopicId: 'PLN-IQ-95',
    subtopic: 'Computing Partner B’s Share When Joining 4 Months After Start of a 12-Month Venture',
    question:
      '**A** starts an enterprise by investing **`NPR 45,000`**. After **`4 months`**, **B** joins the business with **`NPR 60,000`**. At the end of **`1 year` (`12 months`)**, the total annual profit is **`NPR 51,000`**. What is **B’s exact share of the profit**?',
    questionNe:
      '**A** ले **`रु. ४५,०००`** लगानी गरी एउटा व्यवसाय सुरु गर्यो। **`४ महिनापछि`** **B** **`रु. ६०,०००`** लगानीसहित साझेदार बन्यो। **`१ वर्ष (१२ महिना)`** को अन्त्यमा कुल **`रु. ५१,०००`** नाफा भएमा **B को नाफा हिस्सा** कति होला?',
    options: [
      { key: 'A', text: 'NPR 27,000', textNe: 'रु. २७,०००' },
      { key: 'B', text: 'NPR 25,500', textNe: 'रु. २५,५००' },
      { key: 'C', text: '**NPR 24,000**', textNe: '**रु. २४,०००**' },
      { key: 'D', text: 'NPR 21,000', textNe: 'रु. २१,०००' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Profit ratio = `Capital × Duration`: **A** = `45,000 × 12 = 540,000`; **B** (active for `12 − 4 = 8` months) = `60,000 × 8 = 480,000`. Ratio `A : B = 540 : 480 = 9 : 8`. Total parts = `9 + 8 = 17`. Therefore **B’s share** = `51,000 × (8 / 17) = 3,000 × 8` = **`NPR 24,000`** (`A = 27,000`; check `27k + 24k = 51k`).',
    explanationNe:
      'लगानी × समय: `A = ४५,००० × १२ = ५,४०,०००`; `B = ६०,००० × (१२ − ४ = ८) = ४,८०,०००`। अनुपात `A : B = ९ : ८` (जम्मा `१७` भाग)। त्यसैले **B को हिस्सा** = `५१,००० × (८/१७) = ३,००० × ८ = रु. २४,०००`।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Partnership Ratios',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1217',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Percentages — Election Votes With Abstention and Invalid Ballots',
    subtopicId: 'PLN-IQ-96',
    subtopic: 'Back-Calculating Total Registered Voters From Winning Margin of Valid Ballots',
    question:
      'In a two-candidate election, **`10%`** of registered voters did not cast their votes, and **`10%`** of the votes cast were declared invalid. The winning candidate secured **`54%` of the valid votes** and won by a majority of **`1,620` votes**. How many **registered voters** were on the roll?',
    questionNe:
      'दुई उम्मेदवारबीचको निर्वाचनमा मतदाता नामावलीका **`१०%`** ले मतदान गरेनन् र खसेका मतमध्ये **`१०%`** मत बदर भए। विजयी उम्मेदवारले **सदर मतको `५४%`** प्राप्त गरी **`१,६२०` मतान्तरले** विजय हासिल गरेमा जम्मा **दर्ता मतदाता सङ्ख्या** कति थियो?',
    options: [
      { key: 'A', text: '**25,000 voters**', textNe: '**२५,००० मतदाता**' },
      { key: 'B', text: '20,250 voters', textNe: '२०,२५० मतदाता' },
      { key: 'C', text: '22,500 voters', textNe: '२२,५०० मतदाता' },
      { key: 'D', text: '30,000 voters', textNe: '३०,००० मतदाता' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Let registered voters = `V`. Cast votes = `0.90 V`. Valid votes = `0.90 × (0.90 V) = 0.81 V`. Winner gets `54%` of valid, Loser gets `46%` of valid → Winning margin = `(54% − 46%) = 8%` of valid votes! Equation: `0.08 × 0.81 V = 1,620` → `0.0648 V = 1,620` → `V = 1,620 / 0.0648` = **`25,000` voters**! (*Check: `25,000` → cast `22,500` → valid `20,250` → `54% − 46% = 8%` of `20,250 = 1,620`!*).',
    explanationNe:
      'कुल मतदाता `V` मानौँ → खसेको `०.९० V` → सदर `०.९० × ०.९० V = ०.८१ V`। जित्ने `५४%` र हार्ने `४६%` → मतान्तर सदर मतको **`८%`**! तसर्थ `०.०८ × ०.८१ V = १,६२०` → `V = १,६२० ÷ ०.०६४८ = २५,०००`!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Election Percentage Problems',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1218',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Time & Work — Relative Work Efficiency Ratio',
    subtopicId: 'PLN-IQ-97',
    subtopic: 'Computing Individual Completion Days When `P` Is `50%` More Efficient Than `Q`',
    question:
      '**P** is **`50%` more efficient** than **Q**. Working together, **P and Q** finish a filing assignment in **`12 days`**. How many days will **Q alone** take to complete the entire assignment?',
    questionNe:
      '**P** को कार्यदक्षता **Q** भन्दा **`५०%` बढी** छ। दुवै मिलेर एउटा कार्य **`१२ दिन`** मा पूरा गर्दछन् भने **Q एक्लैले** सोही कार्य पूरा गर्न कति दिन लगाउला?',
    options: [
      { key: 'A', text: '18 days', textNe: '१८ दिन' },
      { key: 'B', text: '20 days', textNe: '२० दिन' },
      { key: 'C', text: '24 days', textNe: '२४ दिन' },
      { key: 'D', text: '**30 days**', textNe: '**३० दिन**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Assign unit efficiency rates: Let `Q = 2` units/day → `P` (`50%` more) = `3` units/day. Combined rate = `2 + 3 = 5` units/day. Total workload = `5 × 12 = 60` units. Time for **Q alone** = `60 ÷ 2` = **`30 days`** (`P` alone takes `60 ÷ 3 = 20 days`; check `1/20 + 1/30 = 5/60 = 1/12`!).',
    explanationNe:
      'दक्षता एकाइ: `Q = २` इकाइ/दिन → `P` (`५०%` बढी) = `३` इकाइ/दिन। संयुक्त गति = `५` इकाइ/दिन। कुल काम = `५ × १२ = ६०` इकाइ। अतः **Q एक्लैले** लिने समय = **`६० ÷ २ = ३० दिन`**।',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Efficiency & Time-Work',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1219',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Compound vs Simple Interest — Back-Solving Annual Rate From `2`-Year Difference',
    subtopicId: 'PLN-IQ-98',
    subtopic: 'Using `CI − SI = P·(R/100)²` on `NPR 12,500` With `NPR 80` Gap',
    question:
      'On a principal of **`NPR 12,500`**, the difference between **Compound Interest** (compounded annually) and **Simple Interest** for **`2 years`** at the same annual rate is **`NPR 80`**. Find the **annual rate of interest (`R%`)**.',
    questionNe:
      '**`रु. १२,५००`** मूलधनमा समान वार्षिक ब्याजदरले **`२ वर्ष`** मा हुने **चक्रवृद्धि ब्याज (`CI`)** र **साधारण ब्याज (`SI`)** बीचको अन्तर **`रु. ८०`** छ भने **वार्षिक ब्याजदर (`R%`)** पत्ता लगाउनुहोस्।',
    options: [
      { key: 'A', text: '6% p.a.', textNe: '६% वार्षिक' },
      { key: 'B', text: '**8% p.a.**', textNe: '**८% वार्षिक**' },
      { key: 'C', text: '10% p.a.', textNe: '१०% वार्षिक' },
      { key: 'D', text: '12% p.a.', textNe: '१२% वार्षिक' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      '2-Year difference shortcut: **`CI − SI = P × (R / 100)²`**. Substitute: `80 = 12,500 × (R / 100)²` → `(R / 100)² = 80 / 12,500 = 8 / 1,250 = 4 / 625`. Taking positive square root: `R / 100 = 2 / 25` → **`R = 8%`**! Quick verification: 1st-year interest = `8% of 12,500 = 1,000`; 2nd-year interest-on-interest = `8% of 1,000 = 80`. Exact!',
    explanationNe:
      '२ वर्षको सूत्र: **`CI − SI = P × (R/१००)²`** → `८० = १२,५०० × (R/१००)²` → `(R/१००)² = ४/६२५` → `R/१०० = २/२५` → **`R = ८%`**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Compound Interest Rate Problems',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1220',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Logical & Quantitative Reasoning (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Clock Angle Mechanics — Finding Exact Overlap (`0°` Coincidence) Time Between `4` and `5`',
    subtopicId: 'PLN-IQ-99',
    subtopic: 'Closing `120°` Head-Start at `5.5°/min` Relative Speed (`240/11 min`)',
    question:
      'At what exact time between **`4:00` and `5:00`** do the **hour hand and minute hand** of a standard analog clock **coincide (`0°` overlap)**?',
    questionNe:
      'एउटा मानक घडीमा **`४:००` र `५:००` बजेको बीचमा** घण्टा सुई र मिनेट सुई ठ्याक्कै कुन समयमा **एकै ठाउँमा खप्टिन्छन् (`0°` कोण)**?',
    options: [
      { key: 'A', text: '4 : 20', textNe: '४ : २०' },
      { key: 'B', text: '4 : 22 ⁵⁄₁₁', textNe: '४ : २२ ⁵⁄₁₁' },
      { key: 'C', text: '**4 : 21 ⁹⁄₁₁**', textNe: '**४ : २१ ⁹⁄₁₁**' },
      { key: 'D', text: '4 : 24', textNe: '४ : २४' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'At `4:00`, the hour hand is `4 × 30° = 120°` ahead of the minute hand. Relative angular speed = `6° − 0.5° = 5.5° = 11/2° per minute`. Minutes required for minute hand to catch up = `120 ÷ (11/2) = 240 / 11` = **`21 ⁹⁄₁₁` minutes past `4:00`** (equivalently `(60 × H) / 11` formula for `H = 4`).',
    explanationNe:
      '४:०० बजे घण्टा सुई `१२०°` अगाडि हुन्छ; सापेक्ष गति `५.५°/मिनेट` (`११/२°`)। खप्टिने समय = `(६० × ४) ÷ ११ = २४०/११ = २१ ⁹⁄₁₁ मिनेट`, अर्थात् **`४ : २१ ⁹⁄₁₁`**!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Analytical Reasoning — Clock Hand Coincidence Formula',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1221',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Logical & Numerical Reasoning (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Number Matrix Puzzle — Difference of Squares (`a² − b²`)',
    subtopicId: 'PLN-IQ-100',
    subtopic: 'Deducing Row Operation `[6,4→20]`, `[9,5→56]` to Solve `[8,3→?]`',
    question:
      'Study the horizontal row relationship in the `3 × 3` number matrix below and find the **missing value (`?`)**:\nRow 1: **`6 | 4 | 20`**\nRow 2: **`9 | 5 | 56`**\nRow 3: **`8 | 3 | ?`**',
    questionNe:
      'तलको `३ × ३` सङ्ख्या तालिकामा प्रत्येक पङ्क्ति (**Row**) को नियम पहिल्याई **खाली स्थान (`?`)** को मान पत्ता लगाउनुहोस्:\nपङ्क्ति १: **`६ | ४ | २०`**\nपङ्क्ति २: **`९ | ५ | ५६`**\nपङ्क्ति ३: **`८ | ३ | ?`**',
    options: [
      { key: 'A', text: '**55**', textNe: '**५५**' },
      { key: 'B', text: '45', textNe: '४५' },
      { key: 'C', text: '73', textNe: '७३' },
      { key: 'D', text: '24', textNe: '२४' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Row rule: **`Col 3 = (Col 1)² − (Col 2)²`** (*equivalently `(a + b)(a − b)`*). Verify: Row 1: `6² − 4² = 36 − 16 = 20`; Row 2: `9² − 5² = 81 − 25 = 56`; therefore Row 3: `8² − 3² = 64 − 9` = **`55`**!',
    explanationNe:
      'पङ्क्ति नियम: **`तेस्रो स्तम्भ = (पहिलो)² − (दोस्रो)²`**। जाँच: `६² − ४² = २०`, `९² − ५² = ५६`, त्यसैले `८² − ३² = ६४ − ९ = ५५`!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Non-Verbal & Matrix Reasoning',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1222',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Combinatorics — Committee Formation With `"At Least 2"` Inclusion Constraint',
    subtopicId: 'PLN-IQ-101',
    subtopic: 'Selecting `4` Members From `5` Men & `4` Women With At Least `2` Women',
    question:
      'A `4`-member evaluation committee is to be formed from **`5` men** and **`4` women**. In how many distinct ways can the committee be chosen so that it includes **at least `2` women**?',
    questionNe:
      '**`५` जना पुरुष** र **`४` जना महिला** मध्येबाट **`४` सदस्यीय मूल्याङ्कन समिति** छनोट गर्दा कम्तीमा **`२` जना महिला** पर्ने गरी **जम्मा कति तरिकाले** समिति गठन गर्न सकिन्छ?',
    options: [
      { key: 'A', text: '60 ways', textNe: '६० तरिका' },
      { key: 'B', text: '126 ways', textNe: '१२६ तरिका' },
      { key: 'C', text: '75 ways', textNe: '७५ तरिका' },
      { key: 'D', text: '**81 ways**', textNe: '**८१ तरिका**' },
    ],
    correct_options: ['D'],
    is_multi_select: false,
    explanation:
      'Sum valid `(Women, Men)` combinations: (1) `2W + 2M`: `C(4,2) × C(5,2) = 6 × 10 = 60`; (2) `3W + 1M`: `C(4,3) × C(5,1) = 4 × 5 = 20`; (3) `4W + 0M`: `C(4,4) × C(5,0) = 1 × 1 = 1`. Total = `60 + 20 + 1` = **`81` ways**! (*Complement check: Total `C(9,4) = 126` minus `0W+4M (5)` minus `1W+3M (40)` = `126 − 45 = 81`!*).',
    explanationNe:
      'अवस्थाहरू: `(२ महिला, २ पुरुष) = ६ × १० = ६०`; `(३ महिला, १ पुरुष) = ४ × ५ = २०`; `(४ महिला, ० पुरुष) = १ × १ = १`। जम्मा = **`६० + २० + १ = ८१` तरिका**।',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Permutations & Combinations',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1223',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Quantitative Aptitude (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Boats & Streams — Computing Still-Water Boat Speed and River Current',
    subtopicId: 'PLN-IQ-102',
    subtopic: 'Solving Downstream (`8 km/h`) and Upstream (`6 km/h`) Rates Across a `48 km` Stretch',
    question:
      'A motorboat takes **`6 hours`** to travel **`48 km` downstream** along a river and **`8 hours`** to travel the exact same **`48 km` upstream**. What are the **boat’s speed in still water** and the **speed of the river current**?',
    questionNe:
      'एउटा मोटरबोटलाई नदीको बहावको दिशा (**Downstream**) मा **`४८ किमि`** जान **`६ घण्टा`** लाग्छ र सोही **`४८ किमि`** विपरीत दिशा (**Upstream**) फर्कन **`८ घण्टा`** लाग्छ। **स्थिर पानीमा बोटको गति** र **नदीको प्रवाह गति** कति–कति होला?',
    options: [
      { key: 'A', text: 'Still water = `6 km/h`, Current = `2 km/h`', textNe: 'स्थिर पानी = `६ किमि/घण्टा`, प्रवाह = `२ किमि/घण्टा`' },
      { key: 'B', text: '**Still water = `7 km/h`, Current = `1 km/h`**', textNe: '**स्थिर पानी = `७ किमि/घण्टा`, प्रवाह = `१ किमि/घण्टा`**' },
      { key: 'C', text: 'Still water = `8 km/h`, Current = `2 km/h`', textNe: 'स्थिर पानी = `८ किमि/घण्टा`, प्रवाह = `२ किमि/घण्टा`' },
      { key: 'D', text: 'Still water = `14 km/h`, Current = `2 km/h`', textNe: 'स्थिर पानी = `१४ किमि/घण्टा`, प्रवाह = `२ किमि/घण्टा`' },
    ],
    correct_options: ['B'],
    is_multi_select: false,
    explanation:
      'Downstream speed `u = 48 ÷ 6 = 8 km/h`. Upstream speed `v = 48 ÷ 8 = 6 km/h`. Speed in still water `B = (u + v) / 2 = (8 + 6) / 2` = **`7 km/h`**; Current speed `C = (u − v) / 2 = (8 − 6) / 2` = **`1 km/h`**! Verify: `7+1=8` (`48/8=6h`) & `7−1=6` (`48/6=8h`).',
    explanationNe:
      'बहावसँगै `u = ४८/६ = ८ किमि/घण्टा`, विपरीत `v = ४८/८ = ६ किमि/घण्टा`। स्थिर पानीमा गति = `(८+६)/२ = ७ किमि/घण्टा`, र पानीको प्रवाह = `(८−६)/२ = १ किमि/घण्टा`!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Quantitative Reasoning — Boats & Streams',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1224',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Logical & Verbal Reasoning (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Coded Blood Relations (`K # L $ M @ N`)',
    subtopicId: 'PLN-IQ-103',
    subtopic: 'Tracing Symbol-Encoded Family Tree Across Three Generations',
    question:
      'Given the family code rules: **`X @ Y`** means *X is the mother of Y*; **`X # Y`** means *X is the father of Y*; and **`X $ Y`** means *X is the sister of Y*. In the expression **`K # L $ M @ N`**, how is **`K` related to `N`**?',
    questionNe:
      'यदि **`X @ Y`** को अर्थ *X, Y को आमा हुन्*, **`X # Y`** को अर्थ *X, Y को बुबा हुन्*, र **`X $ Y`** को अर्थ *X, Y की बहिनी हुन्* भने **`K # L $ M @ N`** मा **`K`, `N` को को पर्दछन्**?',
    options: [
      { key: 'A', text: 'Paternal Uncle (Father’s Brother)', textNe: 'काका (बुबाको भाइ)' },
      { key: 'B', text: 'Maternal Uncle (Mother’s Brother)', textNe: 'मामा' },
      { key: 'C', text: '**Maternal Grandfather (Mother’s Father)**', textNe: '**मावली हजुरबुबा (आमाको बुबा)**' },
      { key: 'D', text: 'Brother-in-law', textNe: 'साला / जेठान' },
    ],
    correct_options: ['C'],
    is_multi_select: false,
    explanation:
      'Step-by-step tree decode: `K # L` → **K is father of L** (male); `L $ M` → **L is sister of M** (*so K is also father of M*); `M @ N` → **M is mother of N** (female). Therefore **K is the father of N’s mother M** = **`Maternal Grandfather` (`मावली हजुरबुबा`)**!',
    explanationNe:
      'चरणबद्ध विश्लेषण: `K # L` (K, L को बुबा); `L $ M` (L, M की बहिनी → अर्थात् K, M का पनि बुबा); `M @ N` (M, N की आमा)। तसर्थ **K, N की आमा (M) का बुबा = मावली हजुरबुबा** पर्दछन्!',
    difficulty: 'Easy',
    marks: 1,
    sourceTitle: 'PSC Analytical Reasoning — Coded Blood Relations',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
  {
    id: 'PSC-PLN-1225',
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Planning & IQ',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & III: Economics, Planning, Management & IQ',
    subject: 'Logical Reasoning (IQ)',
    topicId: 'PLN-IQ',
    topic: 'Categorical Syllogism — Negative Conversion & Disjointness (`All + Some + No`)',
    subtopicId: 'PLN-IQ-104',
    subtopic: 'Deriving Necessary Truth `"Some Analysts Are Not Clerks"` Without Over-Claiming',
    question:
      '**Statements**:\n1. *All Engineers are Analysts.*\n2. *Some Analysts are Managers.*\n3. *No Manager is a Clerk.*\n\n**Conclusions**:\nI. *Some Clerks are Engineers.*\nII. *Some Analysts are NOT Clerks.*\nWhich conclusion(s) logically and necessarily follow?',
    questionNe:
      '**कथनहरू**:\n१. *सबै इन्जिनियर विश्लेषक (Analysts) हुन्।*\n२. *केही विश्लेषक प्रबन्धक (Managers) हुन्।*\n३. *कुनै पनि प्रबन्धक खरिदार (Clerk) होइनन्।*\n\n**निष्कर्षहरू**:\nI. *केही खरिदार इन्जिनियर हुन्।*\nII. *केही विश्लेषक खरिदार होइनन्।*\nकुन निष्कर्ष तार्किक रूपमा **अनिवार्य रूपले** निस्कन्छ?',
    options: [
      { key: 'A', text: '**Only Conclusion II follows**', textNe: '**निष्कर्ष II मात्र अनुसरण हुन्छ**' },
      { key: 'B', text: 'Only Conclusion I follows', textNe: 'निष्कर्ष I मात्र अनुसरण हुन्छ' },
      { key: 'C', text: 'Both Conclusions I and II follow', textNe: 'दुवै निष्कर्ष I र II अनुसरण हुन्छन्' },
      { key: 'D', text: 'Neither Conclusion I nor II follows', textNe: 'दुवै निष्कर्ष अनुसरण हुँदैनन्' },
    ],
    correct_options: ['A'],
    is_multi_select: false,
    explanation:
      'Venn check: (I) No premise connects Clerks positively to Engineers (*Clerks and Engineers can be completely disjoint!* → **I fails**). (II) Statement 2 ensures there exist **Analysts who are Managers**, and Statement 3 dictates **NO Manager is a Clerk**—so those specific Manager-Analysts can **never** be Clerks → **Conclusion II (*Some Analysts are NOT Clerks*) necessarily follows**!',
    explanationNe:
      'भेन्न चित्र परीक्षण: (I) खरिदार र इन्जिनियरबीच कुनै सकारात्मक सम्बन्ध नदेखिएकोले I अनिवार्य होइन; (II) **केही विश्लेषक प्रबन्धक हुन्** र **कुनै पनि प्रबन्धक खरिदार होइनन्** भन्ने कथनबाट ती प्रबन्धक–विश्लेषक कहिल्यै खरिदार नहुने पक्का भएकाले **निष्कर्ष II मात्र सत्य** हुन्छ!',
    difficulty: 'Medium',
    marks: 1,
    sourceTitle: 'PSC Deductive Logic — Categorical Syllogisms',
    sourcePath: '/materials/planning-and-iq-notes.pdf',
  },
];
