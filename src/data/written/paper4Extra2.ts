import type { WrittenQuestion } from './types';

export const PAPER_4_EXTRA_2_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-438',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Budgeting & Resource Allocation',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures & Financial Accountability Act 2076',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Zero-Based & Performance Budgeting vs Incrementalism in Nepal',
      question:
        'Nepal’s annual budgets often repeat prior-year recurrent allocations automatically ("incrementalism"), crowding out fresh development priorities. Contrast Zero-Based Budgeting (ZBB) and Performance-Based Budgeting against incrementalism and assess feasibility within LMBIS.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Incremental budgeting assumes last year’s baseline is justified forever, locking resources into obsolete offices and low-impact subsidies even under tight fiscal ceilings.',
      sections: [
        {
          heading: '1. Incrementalism vs Zero-Based & Performance Budgeting',
          points: [
            'Incrementalism: Adjusts prior-year line items upward by flat inflation/percentage—administratively easy, yet shields redundant programs and rigid recurrent bills.',
            'Zero-Based & Performance Budgeting: ZBB forces spending units to justify every rupee from zero each cycle based on necessity, while Performance Budgeting links LMBIS funds directly to measurable service outputs and outcome KPIs.',
          ],
        },
        {
          heading: '2. Pragmatic Hybrid Adoption in Nepal',
          points: [
            'Apply selective rolling ZBB reviews every 3–5 years to discretionary subsidies, boards, and foreign trips while embedding binding output KPIs inside Medium-Term Expenditure Framework (MTEF) ceilings.',
          ],
        },
      ],
      conclusion:
        'Blending selective Zero-Based expenditure reviews with MTEF performance indicators cures budget inertia without overwhelming annual preparation.',
    },
    ne: {
      title: 'शून्य–आधारित तथा कार्यसम्पादन बजेट र परम्परागत वृद्धिशील बजेटबीच तुलना',
      question:
        'नेपालको बजेट प्रणालीमा अघिल्लो वर्षकै चालु खर्चलाई निरन्तरता दिने "वृद्धिशील" (Incremental) प्रवृत्तिका कारण विकास प्राथमिकता ओझेलमा पर्ने गरेका छन् । शून्य–आधारित (ZBB) र कार्यसम्पादनमा आधारित बजेटलाई वृद्धिशील प्रणालीसँग तुलना गर्दै LMBIS भित्र यसको व्यावहारिकता मूल्याङ्कन गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'वृद्धिशील बजेटले पुराना खर्चको औचित्य परीक्षण नगरी स्वतः बजेट बढाउने हुँदा अनुत्पादक कार्यालय र छरिएका अनुदानमा स्रोत अड्किरहन्छ ।',
      sections: [
        {
          heading: '१. वृद्धिशील, शून्य–आधारित र कार्यसम्पादन बजेटको तुलना',
          points: [
            'वृद्धिशील बजेट: गत वर्षको बजेटमा निश्चित प्रतिशत थपघट गरी तयार गरिने—प्रशासनिक रूपमा सजिलो भए पनि औचित्य सकिएका कार्यक्रम हटाउन असफल ।',
            'शून्य–आधारित (ZBB) र कार्यसम्पादन बजेट: ZBB ले प्रत्येक खर्च शून्यबाटै औचित्य प्रमाणित गर्न लगाउँछ भने कार्यसम्पादन बजेटले LMBIS रकमलाई प्रत्यक्ष मापनयोग्य सेवा नतिजा र सूचकसँग जोड्दछ ।',
          ],
        },
        {
          heading: '२. नेपालमा व्यावहारिक कार्यान्वयन मोडल',
          points: [
            'प्रत्येक वर्ष सम्पूर्ण बजेट शून्यबाट नबनाई प्रत्येक ३–५ वर्षमा समिति/बोर्ड र अनुदानमा आवधिक ZBB समीक्षा गर्ने र मध्यकालीन खर्च संरचना (MTEF) भित्र बाध्यकारी नतिजा सूचक लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'आवधिक शून्य–आधारित खर्च पुनरावलोकन र मध्यकालीन कार्यसम्पादन सूचकको संयोजनले बजेट जडता तोडी नतिजामुखी खर्च प्रवर्द्धन गर्दछ ।',
    },
    rubric: [
      {
        en: 'Contrasted incremental baseline inertia against ZBB zero-justification and output-linked Performance Budgeting.',
        ne: 'वृद्धिशील जडता र शून्य–आधारित/कार्यसम्पादन बजेटको भिन्नता स्पष्ट पारिएको ।',
      },
      {
        en: 'Recommended periodic selective ZBB reviews alongside MTEF/LMBIS output KPIs.',
        ne: 'आवधिक ZBB समीक्षा र MTEF/LMBIS नतिजा सूचक सन्तुलन सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-439',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Government Asset & Inventory Management',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures & Financial Accountability Rules 2077 (PAMS)',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Public Asset Management System (PAMS), Valuation & Auction Rules',
      question:
        'Abandoned government vehicles, unrecorded land parcels, and poorly maintained equipment clutter office compounds across Nepal. Explain how the Public Asset Management System (PAMS), periodic physical verification, and timely auction (Lilaam) ensure transparent stewardship of public property.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Public financial accountability extends beyond cash spending to tracking physical assets from procurement Dakhila through lifecycle maintenance and eventual auction.',
      sections: [
        {
          heading: '1. PAMS Digital Stewardship & Verification',
          points: [
            'Centralized PAMS asset tagging: Every capital purchase (land, buildings, IT hardware, vehicles) must be entered into FCGO’s PAMS (Public Asset Management System) with unique asset codes, custodian assignment, and annual depreciation/valuation.',
            'Annual Jinsi Inspection: Independent annual physical stock verification (*Jinsi Nirikshan*) reconciles ledger balances with actual physical condition and flags missing or idle transferable items.',
          ],
        },
        {
          heading: '2. Timely Auction (Lilaam) & Inter-Office Reuse',
          points: [
            'Reallocate serviceable idle computers/furniture to under-resourced offices and promptly condemn/auction obsolete vehicles per Fiscal Accountability Rules 2077 before scrap value decays into zero.',
          ],
        },
      ],
      conclusion:
        'Disciplined PAMS barcoding and prompt annual auction stop asset rot and unlock non-tax disposal revenue.',
    },
    ne: {
      title: 'सार्वजनिक सम्पत्ति व्यवस्थापन प्रणाली (PAMS), मूल्याङ्कन र लिलाम प्रक्रिया',
      question:
        'सरकारी कार्यालय परिसरमा थुप्रिएका पुराना सवारीसाधन, अभिलेखविहीन जग्गा र मर्मत नपाएका उपकरणहरूले सार्वजनिक सम्पत्तिको क्षति गराएका छन् । PAMS प्रणाली, वार्षिक जिन्सी निरीक्षण र समयबद्ध लिलाम प्रक्रियाले सरकारी सम्पत्ति संरक्षण कसरी गर्दछन् ? स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'वित्तीय उत्तरदायित्व नगद खर्चमा मात्र सीमित नभई खरिद गरिएको जिन्सी र अचल सम्पत्तिको संरक्षण, मूल्याङ्कन र समयमै लिलाम बिक्रीसम्म विस्तार हुन्छ ।',
      sections: [
        {
          heading: '१. PAMS डिजिटल अभिलेख र जिन्सी निरीक्षण',
          points: [
            'केन्द्रीकृत PAMS दर्ता: जग्गा, भवन, सवारीसाधन र उपकरण खरिद हुनासाथ महालेखा नियन्त्रकको PAMS प्रणालीमा विशिष्ट कोड, जिम्मा लिने अधिकारी र वार्षिक ह्रासकट्टीसहित प्रविष्ट गर्नुपर्दछ ।',
            'वार्षिक जिन्सी निरीक्षण: प्रत्येक वर्ष स्वतन्त्र जिन्सी निरीक्षण प्रतिवेदनबाट भौतिक मौज्दात भिडान गरी चालु र मर्मत/लिलाम गर्नुपर्ने सामान वर्गीकरण गरिन्छ ।',
          ],
        },
        {
          heading: '२. समयमै लिलाम बिक्री र हस्तान्तरण',
          points: [
            'प्रयोगविहीन तर काम लाग्ने उपकरण आवश्यकता भएका कार्यालयमा हस्तान्तरण गर्ने र मर्मत खर्च नधान्ने पुराना सवारी–सामग्री मूल्य शून्य हुनुअगावै नियमावली २०७७ बमोजिम पारदर्शी लिलाम (Lilaam) गर्नुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'नियमित PAMS अद्यावधिक, वार्षिक निरीक्षण र समयमै गरिने लिलामले सरकारी सम्पत्तिको क्षय रोकी गैरकर राजस्व बढाउँछ ।',
    },
    rubric: [
      {
        en: 'Explained FCGO PAMS asset tagging, custodian tracking, valuation, and annual Jinsi verification.',
        ne: 'PAMS डिजिटल कोड, जिम्मेवारी अभिलेख, मूल्याङ्कन र वार्षिक जिन्सी निरीक्षण स्पष्ट पारिएको ।',
      },
      {
        en: 'Detailed idle-asset reallocation and timely Lilaam auction under Fiscal Rules 2077.',
        ne: 'प्रयोगयोग्य सामान हस्तान्तरण र मूल्य घट्नुअगावै लिलाम प्रक्रिया उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-440',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Enterprise Reform & Accounting',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Annual Performance Review of Public Enterprises (MoF)',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Corporate Governance, NFRS Compliance & Turnaround of Loss-Making Public Enterprises',
      question:
        'While a handful of Nepalese Public Enterprises (PEs) generate profits, dozens accumulate massive losses, unfunded pension liabilities, and delayed NFRS audits, becoming chronic fiscal burdens. Analyze governance failures in PEs and design a turnaround framework.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'State-Owned Enterprises (SOEs) were created to deliver strategic utilities and market stability, yet political interference and soft budget constraints have eroded many into fiscally dependent shells.',
      sections: [
        {
          heading: '1. Governance & Financial Reporting Failures',
          points: [
            'Political patronage & board weakness: Frequent CEO changes, cadre-dominated boards lacking technical expertise, and bloated unionized payrolls undermine commercial autonomy.',
            'Delayed NFRS audits & contingent liabilities: Years-late financial statements hide real operational losses, mounting inter-SOE payables, and hidden government guarantee risks.',
          ],
        },
        {
          heading: '2. Turnaround Strategy & NFRS Discipline',
          points: [
            'Meritocratic boards & performance contracts: Appoint independent experts via transparent Public Enterprise Board/selection panels, bind CEOs to quantitative KPIs, and reimburse Public Service Obligations (PSOs) explicitly via budget.',
            'Enforce NFRS & strategic restructuring: Mandate timely Nepal Financial Reporting Standards (NFRS) accrual audits (especially NFRS 15/16 disclosures), liquidate defunct non-viable PEs (such as closed textile/brick entities), and open strategic PEs to minority IPO/PPP capital.',
          ],
        },
      ],
      conclusion:
        'Separating commercial management from political patronage, enforcing timely NFRS audits, and restructuring non-viable entities turns SOEs from fiscal drains into competitive assets.',
    },
    ne: {
      title: 'सार्वजनिक संस्थानको संस्थागत सुशासन, NFRS पालना र घाटामा रहेका संस्थानको पुनरुत्थान',
      question:
        'केही नाफामूलकबाहेक दर्जनौँ सार्वजनिक संस्थान (PEs) वर्षौंको सञ्चित घाटा, पेन्सन दायित्व र ढिलो लेखापरीक्षणका कारण राज्यकोषमा भार बनेका छन् । संस्थानका व्यवस्थापकीय कमजोरी विश्लेषण गर्दै पुनरुत्थान (Turnaround) रणनीति प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'रणनीतिक सेवा र बजार सन्तुलनका लागि खोलिएका सार्वजनिक संस्थानहरू राजनीतिक हस्तक्षेप र व्यावसायिक अनुशासनको कमीले राज्यका लागि आकस्मिक वित्तीय जोखिम बनेका छन् ।',
      sections: [
        {
          heading: '१. सुशासन तथा वित्तीय प्रतिवेदनका कमजोरी',
          points: [
            'राजनीतिक नियुक्ति र व्यावसायिक स्वायत्तता अभाव: छिटोछिटो कार्यकारी प्रमुख परिवर्तन, असम्बन्धित सञ्चालक समिति र आवश्यकताभन्दा बढी कर्मचारी भारले प्रतिस्पर्धात्मक क्षमता समाप्त पार्नु ।',
            'NFRS लेखापरीक्षण ढिलाइ र लुकेको दायित्व: वर्षौंसम्म लेखापरीक्षण नहुँदा वास्तविक घाटा र सरकारी जमानीको जोखिम लुक्नु ।',
          ],
        },
        {
          heading: '२. संस्थान पुनरुत्थान र NFRS अनुशासन रणनीति',
          points: [
            'योग्यतामा आधारित सञ्चालक र कार्यसम्पादन करार: खुला प्रतिस्पर्धाबाट विज्ञ नेतृत्व छनोट गरी स्पष्ट सूचकमा आधारित कार्यसम्पादन सम्झौता गर्ने र सामाजिक दायित्व (PSO) को शोधभर्ना स्पष्ट बजेटबाट दिने ।',
            'NFRS अनिवार्यता र संरचनागत पुनर्संरचना: नेपाल वित्तीय प्रतिवेदन मान (NFRS) बमोजिम समयबद्ध लेखापरीक्षण अनिवार्य गर्ने, बन्द तथा औचित्य सकिएका संस्थान खारेज गर्ने र सम्भावना भएका संस्थानमा पीपीपी वा सर्वसाधारण शेयर जारी गर्ने ।',
          ],
        },
      ],
      conclusion:
        'राजनीतिक हस्तक्षेपमुक्त व्यावसायिक व्यवस्थापन, समयबद्ध NFRS लेखापरीक्षण र साहसिक पुनर्संरचनाले सार्वजनिक संस्थानलाई सबल बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed board patronage, overstaffing, hidden liabilities, and delayed NFRS audits.',
        ne: 'राजनीतिक नियुक्ति, अधिक कर्मचारी, लुकेको दायित्व र ढिलो NFRS लेखापरीक्षण पहिचान गरिएको ।',
      },
      {
        en: 'Recommended meritocratic CEOs with KPIs, explicit PSO subsidies, NFRS compliance, and PPP/liquidation.',
        ne: 'योग्य नेतृत्व, कार्यसम्पादन करार, NFRS पालना र खारेजी/PPP पुनर्संरचना सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-441',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Tax Disputes & Administrative Justice',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Revenue Tribunal Act 2031 & Income Tax / VAT Acts',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Administrative Tax Review, Revenue Tribunal Appeals & Taxpayer Charter',
      question:
        'Aggressive or arbitrary tax assessments often push businesses into lengthy litigation while locking up revenue. Explain Nepal’s statutory two-step tax dispute remedy—Administrative Review at IRD/Customs and appeal to the Revenue Tribunal—and highlight how a Taxpayer Charter improves voluntary compliance.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Balanced revenue administration requires both firm anti-evasion audits and accessible, impartial appeal mechanisms so compliant taxpayers are not harassed.',
      sections: [
        {
          heading: '1. Two-Tier Statutory Tax Dispute Mechanism',
          points: [
            'Administrative Review (Prashasakiya Punarabalokan): Under Income Tax Act Sec. 115 / VAT Act Sec. 31A, aggrieved taxpayers first petition the Director General of IRD (or Customs) within 30 days—depositing the statutory portion (typically one-third/25% as prescribed)—for fast internal technical correction.',
            'Revenue Tribunal Appeal (Rajaswa Nyayadhikaran): Decisions of Administrative Review can be appealed within 35 days to the quasi-judicial Revenue Tribunal (comprising Law, Revenue, and Accounts members) before reaching the Supreme Court only on questions of law.',
          ],
        },
        {
          heading: '2. Strengthening the Taxpayer Service Charter',
          points: [
            'Publish clear audit-selection criteria, enforce time-bound VAT refund timelines, provide transparent written assessment grounds, and establish dedicated Taxpayer Helpdesks to reduce litigation.',
          ],
        },
      ],
      conclusion:
        'Fair, time-bound Administrative Review and respectful Taxpayer Charter service curb litigation and strengthen voluntary tax compliance.',
    },
    ne: {
      title: 'प्रशासनिक पुनरावलोकन, राजस्व न्यायाधिकरण पुनरावेदन र करदाता बडापत्र',
      question:
        'मनोगत कर निर्धारणले एकातर्फ करदाता मर्कामा पर्ने र अर्कोतर्फ राजस्व विवाद लम्बिएर असुली रोकिने गरेको छ । आन्तरिक राजस्व/भन्सारमा हुने प्रशासनिक पुनरावलोकन र राजस्व न्यायाधिकरणमा लाग्ने पुनरावेदन प्रक्रिया स्पष्ट पार्दै करदाता बडापत्रको भूमिका उल्लेख गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'निष्पक्ष राजस्व प्रशासनका लागि कर छलीमा कडाइका साथसाथै मर्का परेका करदाताका लागि छिटो र विश्वसनीय न्यायिक उपचार प्रणाली आवश्यक हुन्छ ।',
      sections: [
        {
          heading: '१. कर विवाद समाधानका दुई तह',
          points: [
            'प्रशासनिक पुनरावलोकन: आयकर ऐन दफा ११५ र भ्याट ऐनबमोजिम कर निर्धारणमा चित्त नबुझेमा ३० दिनभित्र तोकिएको धरौटी राखी महानिर्देशकसमक्ष प्रशासनिक पुनरावलोकन निवेदन दिन सकिन्छ ।',
            'राजस्व न्यायाधिकरण पुनरावेदन: प्रशासनिक पुनरावलोकनको निर्णयविरुद्ध ३५ दिनभित्र कानुन, राजस्व र लेखा सदस्य रहेको अर्धन्यायिक राजस्व न्यायाधिकरणमा पुनरावेदन लाग्दछ (र कानुनी प्रश्नमा सर्वोच्च अदालतमा अनुमति) ।',
          ],
        },
        {
          heading: '२. करदाता सेवा बडापत्रको सुधार',
          points: [
            'पारदर्शी कर परीक्षण मापदण्ड, समयमै भ्याट फिर्ता (Refund), तर्कसङ्गत लिखित कर निर्धारण आधार र करदाता सहायता कक्षले अनावश्यक मुद्दा घटाई स्वेच्छिक कर सहभागिता बढाउँछ ।',
          ],
        },
      ],
      conclusion:
        'समयबद्ध प्रशासनिक पुनरावलोकन र सम्मानजनक करदाता सेवाले कर विवाद घटाउँदै दिगो राजस्व सङ्कलन प्रवर्द्धन गर्दछ ।',
    },
    rubric: [
      {
        en: 'Accurately explained Administrative Review (DG IRD/Customs) and Revenue Tribunal composition/appeal flow.',
        ne: 'प्रशासनिक पुनरावलोकन (महानिर्देशक) र राजस्व न्यायाधिकरण पुनरावेदन प्रक्रिया स्पष्ट पारिएको ।',
      },
      {
        en: 'Connected transparent audit criteria, prompt VAT refunds, and written grounds to voluntary compliance.',
        ne: 'पारदर्शी परीक्षण मापदण्ड, समयमै भ्याट फिर्ता र स्वेच्छिक कर सहभागिता जोडिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-442',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Criminal Justice & Prosecution Ethics',
    postTarget: 'Section Officer / Law & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Constitution Art. 158 & Criminal Procedure Code 2074',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Prosecutorial Independence, Charge-Sheet Quality & Case-Withdrawal Safeguards',
      question:
        'Under Article 158 of the Constitution, the Attorney General holds the final constitutional authority over whether to prosecute cases on behalf of the Government of Nepal. Analyze how strong charge-sheet standards and judicial checks on political case withdrawals (Mudda Firta) safeguard criminal justice integrity.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Weak police-prosecutor coordination leads to acquittals due to faulty evidence, while arbitrary executive withdrawals of criminal cases undermine victim justice and rule of law.',
      sections: [
        {
          heading: '1. Strengthening Investigation & Charge-Sheet Quality',
          points: [
            'Early prosecutor oversight: Under the National Criminal Procedure Code 2074, government attorneys must guide police investigators early on forensic integrity, digital chain-of-custody, and corroborating evidence before filing charge sheets.',
            'Objective prosecution guidelines: Decisions to prosecute or drop charges (*Mudda Nachalne*) must rely strictly on evidentiary sufficiency and public interest—shielded from political interference.',
          ],
        },
        {
          heading: '2. Checks on Political Case Withdrawals (Mudda Firta)',
          points: [
            'Enforce Sec. 116 of Criminal Procedure Code and Supreme Court precedents strictly barring withdrawal of heinous crimes (murder, rape, corruption, organized/human trafficking) and requiring reasoned judicial consent of the trial court.',
          ],
        },
      ],
      conclusion:
        'Evidence-driven prosecution and strict judicial bars against political case withdrawal protect victims and uphold equal accountability before the law.',
    },
    ne: {
      title: 'सरकारी वकिलको स्वायत्तता, अभियोगपत्र गुणस्तर र मुद्दा फिर्ता (Mudda Firta) नियन्त्रण',
      question:
        'संविधानको धारा १५८ बमोजिम नेपाल सरकारको तर्फबाट मुद्दा चलाउने वा नचलाउने अन्तिम अधिकार महान्यायाधिवक्तामा निहित छ । बलियो अभियोगपत्र मापदण्ड र राजनीतिक प्रकृतिका मुद्दा फिर्तामाथि न्यायिक नियन्त्रणले फौजदारी न्यायको निष्पक्षता कसरी जोगाउँछ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'प्रहरी अनुसन्धान र अभियोजनबीच समन्वय नहुँदा अपराधीले सफाइ पाउने तथा गम्भीर प्रकृतिका मुद्दा राजनीतिक आधारमा फिर्ता लिइँदा दण्डहीनता बढ्ने जोखिम रहन्छ ।',
      sections: [
        {
          heading: '१. अनुसन्धान र अभियोगपत्र गुणस्तर सुधार',
          points: [
            'अनुसन्धानमा सरकारी वकिलको सुरुआती मार्गदर्शन: मुलुकी फौजदारी कार्यविधि संहिता २०७४ अनुसार विधिविज्ञान, डिजिटल प्रमाण शृङ्खला (Chain of Custody) र वस्तुनिष्ठ प्रमाण यकिन गरी मात्र अभियोगपत्र दायर गर्ने ।',
            'निष्पक्ष अभियोजन मापदण्ड: मुद्दा चलाउने वा नचलाउने निर्णय राजनीतिक दबाबबाट मुक्त भई प्रमाणको पर्याप्ततामा आधारित हुनुपर्दछ ।',
          ],
        },
        {
          heading: '२. मुद्दा फिर्तामाथि कडा कानुनी बन्देज',
          points: [
            'फौजदारी कार्यविधि संहिताको दफा ११६ र सर्वोच्च अदालतका नजिरबमोजिम हत्या, बलात्कार, भ्रष्टाचार र मानव बेचबिखनजस्ता गम्भीर अपराधमा मुद्दा फिर्ता पूर्णतः निषेध गरी अन्य मुद्दामा समेत अदालतको कारणयुक्त सहमति अनिवार्य गरिनुपर्दछ ।',
          ],
        },
      ],
      conclusion:
        'प्रमाणमुखी अभियोजन र राजनीतिक मुद्दा फिर्तामाथिको कठोर न्यायिक बन्देजले पीडितको न्याय र विधिको शासन सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Linked Art. 158 prosecutorial duty to forensic/digital chain-of-custody and early police-attorney coordination.',
        ne: 'धारा १५८ बमोजिमको अभियोजन अधिकारलाई डिजिटल/विधिविज्ञान प्रमाण र प्रहरी–वकिल समन्वयसँग जोडिएको ।',
      },
      {
        en: 'Cited Criminal Procedure Code Sec. 116 bans on heinous-crime withdrawals and mandatory court consent.',
        ne: 'फौजदारी कार्यविधि संहिता दफा ११६ बमोजिम गम्भीर अपराध फिर्ता निषेध र अदालतको सहमति उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-443',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Transnational Justice & Cyber Evidence',
    postTarget: 'Section Officer / Law & Foreign',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Mutual Legal Assistance Act 2070 & Electronic Transactions Act 2063',
    sourcePath:
      'https://giwmscdnone.gov.np/media/pdf_upload/15.%20%E0%A4%B5%E0%A4%BF%E0%A4%A6%E0%A5%8D%E0%A4%AF%E0%A5%81%E0%A4%A4%E0%A5%80%E0%A4%AF%20(%E0%A4%87%E0%A4%B2%E0%A5%87%E0%A4%95%E0%A5%8D%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A5%8B%E0%A4%A8%E0%A4%BF%E0%A4%95)%20%E0%A4%95%E0%A4%BE%E0%A4%B0%E0%A5%8B%E0%A4%AC%E0%A4%BE%E0%A4%B0%20%E0%A4%90%E0%A4%A8%2C%20%E0%A5%A8%E0%A5%A6%E0%A5%AC%E0%A5%A9_jkxllj0.pdf',
    en: {
      title: 'Mutual Legal Assistance Act 2070, Extradition & Cross-Border Cyber Evidence',
      question:
        'Financial scams, crypto-laundering, human trafficking, and cyber-fraud increasingly operate across national borders, leaving domestic investigators unable to access foreign bank logs or cloud-platform data. Explain Nepal’s framework under the Mutual Legal Assistance (MLA) Act 2070 and Extradition Act 2070, and propose reforms for faster cross-border digital evidence preservation.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Modern crime recognizes no borders; recovering illicit assets parked abroad or obtaining metadata from global tech platforms depends on credible legal cooperation treaties.',
      sections: [
        {
          heading: '1. Legal Mechanism Under MLA & Extradition Acts 2070',
          points: [
            'Mutual Legal Assistance Act 2070: Enables Nepal (via the Ministry of Law, Justice and Parliamentary Affairs as Central Authority) to request and provide evidence gathering, bank record seizure, witness statements, and asset freezing based on bilateral treaties or reciprocity.',
            'Extradition Act 2070: Governs surrender of fugitives subject to "dual criminality" (offense punishable in both states by >=1 year), specialty rule, and strict non-extradition for political offenses or risk of torture/death penalty.',
          ],
        },
        {
          heading: '2. Overcoming Delays in Cross-Border Digital Evidence',
          points: [
            'Expand bilateral MLA treaties & Budapest Convention alignment: Traditional diplomatic Letters Rogatory take 12–24 months—longer than server log retention; Nepal should operationalize 24/7 cyber preservation points of contact and align domestic cyber law with Budapest Convention standards.',
            'Chain-of-custody & FIU-Nepal coordination: Train investigators in SHA-256 forensic hashing under Evidence Act Sec. 6A and deepen Egmont Group FIU-to-FIU financial intelligence sharing for rapid freezing of cross-border fraud proceeds.',
          ],
        },
      ],
      conclusion:
        'Expanding active MLA treaties, 24/7 cyber-preservation desks, and Egmont financial intelligence turns international borders from criminal shields into law-enforcement bridges.',
    },
    ne: {
      title: 'पारस्परिक कानुनी सहायता ऐन २०७०, सुपुर्दगी र सीमापार साइबर प्रमाण सङ्कलन',
      question:
        'क्रिप्टो–ठगी, मानव बेचबिखन, सम्पत्ति शुद्धीकरण र साइबर अपराध सीमापार सञ्जालबाट सञ्चालन हुँदा विदेशी बैङ्क र क्लाउड प्लेटफर्मबाट प्रमाण जुटाउन कठिन भएको छ । पारस्परिक कानुनी सहायता ऐन २०७० र सुपुर्दगी ऐन २०७० को व्यवस्था व्याख्या गर्दै छिटो डिजिटल प्रमाण संरक्षणका उपायहरू प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'अन्तरदेशीय सङ्गठित र साइबर अपराध नियन्त्रणका लागि परम्परागत कूटनीतिक पत्राचारभन्दा द्रुत पारस्परिक कानुनी सहायता र डिजिटल प्रमाण संरक्षण अपरिहार्य भएको छ ।',
      sections: [
        {
          heading: '१. पारस्परिक कानुनी सहायता र सुपुर्दगी ऐन २०७० को व्यवस्था',
          points: [
            'पारस्परिक कानुनी सहायता ऐन २०७०: कानुन, न्याय तथा संसदीय मामिला मन्त्रालय (केन्द्रीय अधिकारी) मार्फत सन्धि वा पारस्परिकताका आधारमा विदेशी बैङ्क अभिलेख, प्रमाण सङ्कलन र सम्पत्ति रोक्का सहयोग आदानप्रदान गर्ने ।',
            'सुपुर्दगी ऐन २०७०: दुवै देशमा अपराध मानिने (Dual Criminality) र कम्तीमा १ वर्ष कैद हुने कसुरमा दोषी सुपुर्दगी गर्ने तर राजनीतिक अपराध वा मृत्युदण्ड/यातना जोखिममा सुपुर्दगी नगर्ने ।',
          ],
        },
        {
          heading: '२. सीमापार डिजिटल प्रमाण संरक्षण सुधारका उपाय',
          points: [
            '२४/७ साइबर संरक्षण बिन्दु र बुडापेस्ट मापदण्ड: कूटनीतिक पत्राचारमा १–२ वर्ष लाग्ने हुँदा सर्भर डेटा मेटिनुअघि नै रोक्न २४ घण्टे सम्पर्क एकाइ बनाउने र साइबर कानुनलाई अन्तर्राष्ट्रिय मापदण्डअनुकूल बनाउने ।',
            'फरेन्सिक चेन–अफ–कस्टडी र FIU सहकार्य: प्रमाण ऐन र विद्युतीय कारोबार ऐनबमोजिम डिजिटल ह्यास प्रमाणीकरण तालिम र वित्तीय जानकारी एकाइ (FIU-Nepal) मार्फत शीघ्र अवैध रकम रोक्का गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सक्रिय द्विपक्षीय सहायता सन्धि, २४/७ डिजिटल डेटा संरक्षण र FIU गुप्तचर समन्वयले सीमापार अपराधविरुद्ध कानुनी कारबाही प्रभावकारी बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Explained Central Authority MLA mechanism, reciprocity, dual criminality, and political/human-rights bars.',
        ne: 'केन्द्रीय अधिकारी (कानुन मन्त्रालय), पारस्परिकता, दोहोरो अपराध र सुपुर्दगी बन्देज स्पष्ट पारिएको ।',
      },
      {
        en: 'Recommended 24/7 cyber data preservation, Budapest-aligned cyber updates, hashing, and FIU/Egmont links.',
        ne: '२४/७ डेटा संरक्षण बिन्दु, अन्तर्राष्ट्रिय साइबर मापदण्ड र FIU वित्तीय सूचना सहकार्य सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-444',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Transit Diplomacy & Dry-Port Logistics',
    postTarget: 'Section Officer / Foreign & Revenue',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal–India Transit Treaty & Landlocked Transit Rights',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Transit Treaties With Landlocked Neighbors & Dry-Port (ICD) Modernization',
      question:
        'Being landlocked imposes steep transport and demurrage costs on Nepal’s external trade. Evaluate Nepal’s transit rights under international law and bilateral India/China treaties, and explain how rail-linked Dry Ports (ICDs) lower import-export turnaround times.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'High logistics costs—estimated at over 15–20% of landed cargo value—erode Nepal’s export competitiveness and raise domestic consumer prices.',
      sections: [
        {
          heading: '1. Legal Right of Access & Bilateral Transit Treaties',
          points: [
            'UNCLOS 1982 & bilateral protocols: Guarantees landlocked states’ freedom of transit to the sea; recent revisions of the Nepal–India Transit Treaty expanded inland waterways (Kalughat, Sahibganj) and rail-cargo access (Kolkata, Haldia, Visakhapatnam), complemented by the Nepal–China Transit Transport Protocol opening northern seaports and land ports.',
          ],
        },
        {
          heading: '2. Dry-Port (ICD) & Seamless Corridor Modernization',
          points: [
            'ECTS & railway ICD integration: Expand Electronic Cargo Tracking System (ECTS) e-locks on rail/road containers straight from Visakhapatnam/Kolkata to Sirsiya (Birgunj), Chobhar, Bhairahawa, and Tatopani/Rasuwagadhi ICDs—eliminating port-side broker delays and demurrage.',
          ],
        },
      ],
      conclusion:
        'Operationalizing ECTS rail-linked dry ports and multi-modal inland waterways converts Nepal from landlocked to land-linked.',
    },
    ne: {
      title: 'भूपरिवेष्टित पारवहन सन्धि र सुक्खा बन्दरगाह (ICD) आधुनिकीकरण',
      question:
        'भूपरिवेष्टित अवस्थितिका कारण नेपालको वैदेशिक व्यापारमा ढुवानी र विलम्ब शुल्क (Demurrage) महँगो पर्ने गरेको छ । अन्तर्राष्ट्रिय कानुन र भारत/चीनसँगका पारवहन सन्धिको समीक्षा गर्दै रेल–आबद्ध सुक्खा बन्दरगाह (ICD) ले व्यापार लागत कसरी घटाउन सक्छन् ? स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'बन्दरगाहमा कन्टेनर अड्किने र उच्च पारवहन लागतले नेपाली निर्यातको प्रतिस्पर्धी क्षमता कमजोर र आयातित वस्तु महँगो बनाएको छ ।',
      sections: [
        {
          heading: '१. पारवहन अधिकार र द्विपक्षीय सन्धिहरू',
          points: [
            'UNCLOS १९८२ र पारवहन सन्धि: समुद्रसम्मको पहुँच भूपरिवेष्टित राष्ट्रको अधिकार हो; अद्यावधिक नेपाल–भारत पारवहन सन्धिले कोलकाता, हल्दिया र विशाखापट्टनमसँगै आन्तरिक जलमार्ग (कालुघाट/साहिबगन्ज) र निजी रेल अपरेटर खोलेको छ भने चीनसँगको पारवहन प्रोटोकलले उत्तरी बन्दरगाह पहुँच खुलाएको छ ।',
          ],
        },
        {
          heading: '२. सुक्खा बन्दरगाह (ICD) र इलेक्ट्रोनिक ट्र्याकिङ सुधार',
          points: [
            'ECTS र रेल–आबद्ध ICD: भारतीय बन्दरगाहबाटै कन्टेनरमा इलेक्ट्रोनिक कार्गो ट्र्याकिङ (ECTS) ई–लक लगाई सोझै वीरगन्ज (सिरसिया), चोभार, भैरहवा तथा तातोपानी/रसुवागढी सुक्खा बन्दरगाहमा जाँचपास गर्दा बन्दरगाह विलम्ब शुल्क समाप्त हुन्छ ।',
          ],
        },
      ],
      conclusion:
        'रेल–आबद्ध सुक्खा बन्दरगाह र ECTS डिजिटल पारवहनले नेपालको भौगोलिक सीमालाई सहज व्यापारिक पहुँचमा बदल्न सक्दछ ।',
    },
    rubric: [
      {
        en: 'Cited UNCLOS transit rights, Nepal–India waterways/rail updates, and Nepal–China transit protocol.',
        ne: 'UNCLOS अधिकार, भारतसँगको जलमार्ग/रेल विस्तार र चीन पारवहन प्रोटोकल उल्लेख गरिएको ।',
      },
      {
        en: 'Explained ECTS e-locks and rail-connected ICD clearance cutting port demurrage.',
        ne: 'ECTS ई–लक र रेल–आबद्ध सुक्खा बन्दरगाहबाट विलम्ब शुल्क घट्ने स्पष्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-445',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Infrastructure Clearance & Environmental Law',
    postTarget: 'Section Officer / Admin & Planning',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Environment Protection Act 2076 & Forest Act 2076',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Balancing Infrastructure Speed vs IEE/EIA & Forest Clearance Rigor',
      question:
        'Mega-projects in Nepal (transmission lines, highways, hydropower) routinely stall for years awaiting tree-felling approvals, forest-land compensation, and IEE/EIA clearances under the Environment Protection Act 2076. Critically examine these inter-ministerial bottlenecks and propose procedural reforms that accelerate clean infrastructure without weakening ecological safeguards.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Chronic conflict between development ministries and forestry/environment regulators traps national priority projects in years of idle debt interest while failing to stop genuinely harmful road-cutting.',
      sections: [
        {
          heading: '1. Root Causes of Clearance Bottlenecks',
          points: [
            'Sequential rather than parallel approvals: Proponents wait sequentially for scoping, ToR, public hearing, EIA approval, Cabinet forest-lease clearance, tree numbering (*Chhapan*), and compensatory plantation land purchase in distant districts.',
            'Risk-averse bureaucracy & weak baseline quality: Poor consultant EIA reports trigger repetitive back-and-forth queries, while overlapping Forest Act 2076 and Protected Area rules paralyze transmission lines.',
          ],
        },
        {
          heading: '2. Green-Channel & Science-Based Reform Framework',
          points: [
            'Time-bound One-Stop e-EIA Portal: Enforce statutory deemed-decision/escalation clocks inside MoFE, accredit vetted EIA consultants with strict penalties for copy-paste fraud, and run RoW land & forest clearance in parallel during feasibility.',
            'Compensatory Afforestation Fund & Transmission Corridors: Replace impossible 1:10 private land-purchase hunts with standardized cash deposits into a transparent Provincial Compensatory Afforestation Fund, and pre-clear shared multi-circuit transmission corridors.',
          ],
        },
      ],
      conclusion:
        'Parallel digital clearance clocks and an audited Compensatory Afforestation Fund speed up strategic green infrastructure while protecting critical habitats.',
    },
    ne: {
      title: 'विकास आयोजनाको गति र वातावरणीय/वन स्वीकृति (IEE/EIA) बीचको सन्तुलन',
      question:
        'विद्युत् प्रसारण लाइन, राजमार्ग र जलविद्युत् आयोजनाहरू रूख कटान, वन जग्गा सट्टाभर्ना र वातावरण संरक्षण ऐन २०७६ बमोजिमको IEE/EIA स्वीकृतिमा वर्षौं अड्किने गरेका छन् । यी अन्तर–मन्त्रालयगत अवरोधको समीक्षा गर्दै पर्यावरणीय सुरक्षा नखल्बल्याई स्वीकृति छिटो बनाउने सुधार प्रस्ताव गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'पूर्वाधार मन्त्रालय र वन–वातावरण निकायबीचको प्रक्रियागत टकरावले एकातर्फ राष्ट्रिय गौरवका आयोजनाको लागत दोब्बर बनाएको छ भने अर्कोतर्फ बिनाअध्ययन खनिने डोजरे सडक रोक्न सकेको छैन ।',
      sections: [
        {
          heading: '१. वन तथा वातावरणीय स्वीकृतिका अवरोध',
          points: [
            'समानान्तरको सट्टा क्रमिक ढिलासुस्ती: स्कोपिङ, ToR, सार्वजनिक सुनुवाइ, EIA स्वीकृति, मन्त्रिपरिषद् वन जग्गा प्रयोग निर्णय, रूख छपान र सट्टाभर्ना जग्गा खरिद एकपछि अर्को गर्दा वर्षौं बित्नु ।',
            'कमजोर प्रतिवेदन र दोहोरो क्षेत्राधिकार: परामर्शदाताको कमसल प्रतिवेदनले बारम्बार टिप्पणी फर्किने र निकुञ्ज/वन ऐन २०७६ का कठोर सर्तले प्रसारण लाइन अवरुद्ध हुनु ।',
          ],
        },
        {
          heading: '२. हरित च्यानल र वैज्ञानिक प्रक्रिया सुधार',
          points: [
            'समयबद्ध डिजिटल एकद्वार EIA पोर्टल: वन तथा वातावरण मन्त्रालयमा बाध्यकारी समयसीमा तोक्ने, गुणस्तरीय EIA परामर्शदाता प्रमाणीकरण गरी नक्कली प्रतिवेदनमा कालोसूची राख्ने र सम्भाव्यता चरणमै समानान्तर प्रक्रिया थाल्ने ।',
            'सट्टाभर्ना कोष र साझा प्रसारण करिडोर: दुर्गममा सट्टाभर्ना जग्गा खोज्ने अव्यावहारिक सर्तको सट्टा लेखापरीक्षण हुने वृक्षारोपण कोषमा रकम जम्मा गर्ने र साझा प्रसारण करिडोर पूर्वस्वीकृत गर्ने ।',
          ],
        },
      ],
      conclusion:
        'समयबद्ध समानान्तर डिजिटल स्वीकृति र पारदर्शी क्षतिपूरक वृक्षारोपण कोषले हरित पूर्वाधार विकास र वन संरक्षणबीच व्यावहारिक सन्तुलन कायम गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified sequential EIA-forest-cabinet delays, 1:10 land-hunt bottlenecks, and weak consultant quality.',
        ne: 'क्रमिक ढिलासुस्ती, सट्टाभर्ना जग्गा खोज्ने जटिलता र कमजोर EIA प्रतिवेदन समस्या पहिचान गरिएको ।',
      },
      {
        en: 'Proposed time-bound e-EIA clocks, consultant accountability, Afforestation Fund, and shared corridors.',
        ne: 'समयबद्ध ई–EIA, परामर्शदाता उत्तरदायित्व, वृक्षारोपण कोष र साझा करिडोर सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-446',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Disciplinary Proceedings & Natural Justice',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Civil Service Act 2049 (Secs. 59–72) & Rules 2050',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Departmental Inquiry (Bibhagiya Karbahi) & Principles of Natural Justice',
      question:
        'Many departmental disciplinary penalties imposed on civil servants are overturned by the Administrative Court or Supreme Court due to procedural defects rather than employee innocence. Detail the statutory steps of a valid Departmental Inquiry under Civil Service Act 2049 and explain how *Audi Alteram Partem* and *Nemo Judex in Causa Sua* apply.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Disciplinary authority ensures accountability in public service, yet every penalty must strictly follow constitutional fairness so justice is neither arbitrary nor quashed on technicalities.',
      sections: [
        {
          heading: '1. Statutory Steps of Departmental Inquiry (Civil Service Act 2049)',
          points: [
            'Preliminary inquiry & suspension (if warranted): Gather documentary facts; suspend (maximum 2–3 months unless criminal/special grounds) only when presence threatens evidence or office order.',
            'First & Second Show-Cause Notices: Serve exact written charges and evidence allowing reasonable defense opportunity (First Clarification); for major penalties (removal/dismissal under Sec. 59(b)), appoint an impartial Inquiry Officer, consider the inquiry report, seek Public Service Commission (PSC) mandatory consultation, and issue a Second Show-Cause Notice proposing exact penalty before final speaking order—with 35-day Administrative Court appeal notice.',
          ],
        },
        {
          heading: '2. Core Principles of Natural Justice',
          points: [
            'Audi Alteram Partem ("Hear the other side"): No employee may be condemned without specific charge disclosure, access to relied-upon documents, opportunity to submit defense/witnesses, and reasoned rebuttal.',
            'Nemo Judex in Causa Sua ("Rule against bias"): The complainant, witness, or personally aggrieved supervisor cannot act as Inquiry Officer or punishing authority; personal, pecuniary, or pre-judged bias invalidates the entire inquiry.',
          ],
        },
      ],
      conclusion:
        'Strict adherence to two-stage clarification, PSC consultation, unbiased inquiry officers, and reasoned orders ensures disciplinary accountability survives judicial scrutiny.',
    },
    ne: {
      title: 'विभागीय कारबाही प्रक्रिया र प्राकृतिक न्यायका सिद्धान्तको प्रयोग',
      question:
        'निजामती कर्मचारीमाथि गरिएका कतिपय विभागीय सजायहरू कर्मचारी निर्दोष भएर होइन, कार्यविधिगत त्रुटिका कारण प्रशासकीय वा सर्वोच्च अदालतबाट बदर हुने गरेका छन् । निजामती सेवा ऐन २०४९ बमोजिमको वैध विभागीय कारबाहीका चरणहरू उल्लेख गर्दै *Audi Alteram Partem* र *Nemo Judex in Causa Sua* कसरी लागू हुन्छन्, स्पष्ट पार्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'विभागीय कारबाही प्रशासनिक अनुशासनको मेरुदण्ड भए पनि प्राकृतिक न्याय र कानुनी कार्यविधि नपुऱ्याई गरिएको सजाय अदालतमा बदर भई दण्डहीनता बढ्दछ ।',
      sections: [
        {
          heading: '१. निजामती सेवा ऐन २०४९ बमोजिम विभागीय कारबाहीका चरण',
          points: [
            'प्रारम्भिक छानबिन र निलम्बन: तथ्य–प्रमाण सङ्कलन गरी प्रमाण नष्ट हुने वा अवरोध हुने अवस्था भए मात्र नियमानुसार निलम्बन गर्ने ।',
            'पहिलो र दोस्रो स्पष्टीकरण तथा लोक सेवा परामर्श: स्पष्ट आरोप र प्रमाण खुलाई प्रतिरक्षाको मौका (पहिलो स्पष्टीकरण) दिने; विशेष सजाय (दफा ५९(ख) बर्खास्ती) मा निष्पक्ष जाँचबुझ अधिकारी तोकी प्रतिवेदनपश्चात् लोक सेवा आयोगको अनिवार्य परामर्श र प्रस्तावित सजायसहित दोस्रो स्पष्टीकरण सोधेर कारणयुक्त अन्तिम निर्णय (३५ दिने प्रशासकीय अदालत पुनरावेदन म्यादसहित) सुनाउने ।',
          ],
        },
        {
          heading: '२. प्राकृतिक न्यायका दुई आधारभूत सिद्धान्त',
          points: [
            'Audi Alteram Partem (सुनुवाइको मौका): कसैलाई पनि आरोप र प्रमाण नदेखाई, सफाइ पेस गर्ने उचित अवसर नदिई सजाय गर्न पाइँदैन ।',
            'Nemo Judex in Causa Sua (पूर्वाग्रहविरुद्धको नियम): उजुरीकर्ता, साक्षी वा व्यक्तिगत स्वार्थ/पूर्वाग्रह जोडिएको अधिकारी आफैँ जाँचबुझ अधिकारी वा सजायकर्ता बन्न मिल्दैन ।',
          ],
        },
      ],
      conclusion:
        'दुई चरणको स्पष्टीकरण, निष्पक्ष जाँचबुझ अधिकारी, लोक सेवा आयोगको परामर्श र कारणयुक्त निर्णयले विभागीय कारबाहीलाई कानुनी रूपमा अचूक बनाउँछ ।',
    },
    rubric: [
      {
        en: 'Detailed Sec. 59–72 workflow including preliminary probe, 1st/2nd show-cause, Inquiry Officer, PSC consultation, and Administrative Court appeal.',
        ne: 'प्रारम्भिक छानबिन, १/२ स्पष्टीकरण, जाँचबुझ अधिकारी, लोक सेवा परामर्श र पुनरावेदन म्याद क्रमबद्ध राखिएको ।',
      },
      {
        en: 'Accurately applied Audi Alteram Partem (notice/evidence/defense) and Nemo Judex (bias disqualification).',
        ne: 'सुनुवाइको मौका र पूर्वाग्रहविरुद्धको सिद्धान्त प्रशासनिक सन्दर्भमा प्रस्ट पारिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-447',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Records Management & Archival Law',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Records Disposal Rules 2027 & Right to Information Act 2064',
    sourcePath: '/materials/right-to-information-act-2064.pdf',
    en: {
      title: 'Scientific Record Classification, Retention Schedules & Lawful Document Disposal',
      question:
        'Mountains of yellowing paper files occupy prime space in Nepali government offices, delaying RTI responses and risking loss of vital legal records. Explain standard file classification by retention period and the statutory procedure for lawful destruction (*Dhulyaune*) under Records Disposal Rules 2027.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Systematic records lifecycle management protects permanent historical/treaty assets while freeing offices from obsolete administrative clutter.',
      sections: [
        {
          heading: '1. Classification by Statutory Retention Period',
          points: [
            'Permanent (*Sthayi*): Laws, treaties, cabinet decisions, land ownership registries (*Moth*), citizenship logs, and court decrees—never destroyed and digitized into secure backups.',
            'Periodic (20, 10, 5, 3, or 1 year): Personnel pension files, audit/contract ledgers (retained until final Beruju clearance plus statutory years), routine correspondence, and temporary leave memos.',
          ],
        },
        {
          heading: '2. Lawful Disposal (*Dhulyaune*) & E-Archival Transition',
          points: [
            'Wait until all pending audits, Beruju, and court litigation close; obtain committee clearance, prepare an itemized destruction register approved by the Office Chief/Department, retain historical samples for the National Archives, and burn/shred safely while shifting active files to e-Office.',
          ],
        },
      ],
      conclusion:
        'Disciplined retention schedules paired with e-Office digitization safeguard institutional memory and speed up citizen RTI access.',
    },
    ne: {
      title: 'वैज्ञानिक अभिलेख वर्गीकरण, संरक्षण अवधि र कागजात धुल्याउने कानुनी प्रक्रिया',
      question:
        'सरकारी कार्यालयमा पुराना कागजातको चाङले कार्यकक्ष भरिने र सूचनाको हकअनुसार सूचना खोज्नसमेत कठिन हुने गरेको छ । कागजात धुल्याउने नियम २०२७ बमोजिम अभिलेखको वर्गीकरण र वैधानिक रूपमा कागजात धुल्याउने विधि स्पष्ट पार्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'व्यवस्थित अभिलेख व्यवस्थापनले स्थायी महत्त्वका राष्ट्रिय दस्तावेज जोगाउँदै अनावश्यक कागजी बोझ घटाएर छिटो सार्वजनिक सेवा प्रवाहमा मद्दत गर्दछ ।',
      sections: [
        {
          heading: '१. संरक्षण अवधिका आधारमा अभिलेख वर्गीकरण',
          points: [
            'स्थायी अभिलेख: ऐन–कानुन, सन्धि, मन्त्रिपरिषद् निर्णय, जग्गा मोठ/स्रेस्ता, नागरिकता दर्ता र अदालती फैसला कहिल्यै नधुल्याई सुरक्षित डिजिटल ब्याकअपसमेत राखिन्छ ।',
            'अस्थायी (२०, १०, ५, ३ वा १ वर्षे): कर्मचारी निवृत्तिभरण, ठेक्का तथा लेखापरीक्षण स्रेस्ता (बेरुजु फर्स्योटपछि), सामान्य पत्राचार र बिदा निवेदन निश्चित अवधिसम्म राखिन्छ ।',
          ],
        },
        {
          heading: '२. कागजात धुल्याउने प्रक्रिया र ई–अभिलेख',
          points: [
            'बेरुजु र मुद्दा बाँकी नरहेको यकिन गरी धुल्याउने समितिबाट लगत तयार पारी कार्यालय/विभागीय प्रमुखको स्वीकृतिमा (ऐतिहासिक नमुना राष्ट्रिय अभिलेखालयमा बुझाएर) मात्र विधिवत् जलाउने वा श्रेडिङ गर्ने तथा सक्रिय फाइल ई–अफिसमा रूपान्तरण गर्ने ।',
          ],
        },
      ],
      conclusion:
        'नियमानुसार वर्गीकृत अभिलेख संरक्षण, आवधिक धुल्याइ र डिजिटल अभिलेखनले संस्थागत स्मृति र सूचनाको हक दुवै सुदृढ पार्दछ ।',
    },
    rubric: [
      {
        en: 'Distinguished permanent records (treaties, land Moth, citizenship) from 1–20 year temporary files.',
        ne: 'स्थायी (सन्धि, मोठ, नागरिकता) र १–२० वर्षे अस्थायी अभिलेख वर्गीकरण स्पष्ट पारिएको ।',
      },
      {
        en: 'Included Beruju/court clearance check, itemized register, Archives check, approval, and e-Office.',
        ne: 'बेरुजु/मुद्दा फर्स्योट जाँच, लगत सूची, राष्ट्रिय अभिलेखालय नमुना र ई–अफिस समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-448',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Legislative Oversight & Administrative Ethics',
    postTarget: 'Section Officer / Admin & Foreign',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Constitution of Nepal 2072 & Parliamentary Rules',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Parliamentary Committee Summons & Accounting Officer Testimony Ethics',
      question:
        'Senior civil servants and Accounting Officers regularly appear before parliamentary committees such as the Public Accounts Committee (PAC) and State Affairs Committee. Explain the ethical and legal standards governing official testimony, document confidentiality, and implementation of committee directives.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Parliamentary oversight committees—the "mini-legislatures"—ensure the permanent executive remains answerable to citizens’ elected representatives for every public rupee spent.',
      sections: [
        {
          heading: '1. Standards for Accurate & Non-Partisan Testimony',
          points: [
            'Candor, verified facts & written preparation: Accounting Officers must brief truthfully using verified ministry/OAG files—never concealing audit irregularities, fabricating numbers, or shifting blame onto subordinates.',
            'Respecting political–administrative neutrality: Answer policy implementation and fiscal compliance objectively without debating partisan politics or leaking sensitive national-security/sub-judice court files inappropriately.',
          ],
        },
        {
          heading: '2. Implementing Committee Directives & Privilege',
          points: [
            'Log all formal parliamentary directives into a ministry Action-Taken Register, seek clarification politely if a directive conflicts with existing statute/sub-judice cases, and submit timely progress reports to avoid breach-of-privilege concerns.',
          ],
        },
      ],
      conclusion:
        'Fact-based, non-partisan testimony and systematic directive follow-through strengthen democratic oversight and institutional credibility.',
    },
    ne: {
      title: 'संसदीय समितिको उपस्थिति, लेखाउत्तरदायी अधिकृतको नैतिकता र निर्देशन कार्यान्वयन',
      question:
        'सार्वजनिक लेखा समिति र राज्य व्यवस्था समितिलगायत संसदीय समितिहरूमा सचिव तथा लेखाउत्तरदायी अधिकृतहरूले नियमित जवाफ दिनुपर्दछ । समितिमा प्रस्तुत गरिने साक्षी/जवाफको नैतिक मापदण्ड, गोपनीयता सन्तुलन र समिति निर्देशन कार्यान्वयनका सिद्धान्त स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'संसदीय समितिहरू कार्यपालिकालाई जनप्रतिनिधि र करदाताप्रति प्रत्यक्ष जवाफदेही बनाउने "लघु संसद्" हुन् ।',
      sections: [
        {
          heading: '१. तथ्यपरक र तटस्थ उपस्थितिको नैतिक मापदण्ड',
          points: [
            'सत्यनिष्ठा र पूर्वतयारी: लेखाउत्तरदायी अधिकृतले प्रमाणित अभिलेखका आधारमा सत्य तथ्य राख्नुपर्दछ—त्रुटि वा बेरुजु लुकाउने, गलत तथ्याङ्क दिने वा तल्लो कर्मचारीमाथि दोष पन्छाउने गर्नुहुँदैन ।',
            'तटस्थता र गोपनीयता सन्तुलन: दलीय राजनीतिक बहसमा नलागी कानुनी र प्रशासनिक तथ्य प्रस्तुत गर्ने तथा राष्ट्रिय सुरक्षा वा अदालतमा विचाराधीन विषयको कानुनी मर्यादा जोगाउने ।',
          ],
        },
        {
          heading: '२. समिति निर्देशन अभिलेखीकरण र कार्यान्वयन',
          points: [
            'समितिका निर्देशनलाई मन्त्रालयको कार्यप्रगति अभिलेखमा दर्ता गरी समयमै कार्यान्वयन प्रतिवेदन बुझाउने र कुनै निर्देशन प्रचलित ऐनसँग बाझिएमा शिष्टतापूर्वक कानुनी अस्पष्टता स्पष्ट पार्ने ।',
          ],
        },
      ],
      conclusion:
        'तथ्यमा आधारित तटस्थ जवाफदेहिता र समयबद्ध निर्देशन कार्यान्वयनले संसदीय निगरानी र प्रशासनिक विश्वसनीयता दुवै उँचो पार्दछ ।',
    },
    rubric: [
      {
        en: 'Covered truthful fact-based briefing, non-partisanship, and sub-judice/security privilege boundaries.',
        ne: 'सत्यतथ्य प्रस्तुति, दलीय तटस्थता र विचाराधीन/सुरक्षा गोपनीयता सन्तुलन उल्लेख गरिएको ।',
      },
      {
        en: 'Addressed systematic Action-Taken tracking and respectful clarification if directives conflict with statute.',
        ne: 'निर्देशन अभिलेखीकरण र कानुन बाझिए शिष्टतापूर्वक स्पष्ट पार्ने प्रक्रिया सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-449',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public Land Protection & Ethics Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Land Revenue Act 2034 & Good Governance Act 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Case Study: Resisting Political Pressure for Illegal Registration of Public/Forest Land',
      question:
        'Case: As Chief of a District Land Revenue (Malpot) Office, you receive an application backed by influential local political leaders and a forged 1978 survey recommendation seeking private Lalpurja registration of 4 hectares of riverside *Parti/Ban* (public/forest) land currently earmarked for a municipal water-supply intake. One senior leader calls warning of your immediate transfer to a remote district if you delay approval. Analyze the legal status of public land and outline your principled administrative course of action.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Encroachment and illegal privatization of public, guthi, and forest land (*Sarkari/Sarbajanik Jagga*) via forged records is a classic corruption nexus that Malpot officers have a strict statutory duty to halt.',
      sections: [
        {
          heading: '1. Legal Prohibition & Forgery Implications',
          points: [
            'Non-transferability of public/forest land: Under Section 24 of the Land Revenue Act 2034 and the Forest Act 2076, government, public, and forest lands cannot be registered in private individuals’ names; any unlawful registration is *void ab initio* and constitutes a corruption offense under Prevention of Corruption Act 2059.',
            'Duty to resist unlawful oral pressure: Civil Service Act 2049 obligates officers to obey lawful orders—never oral political intimidation inducing forgery or public-asset theft.',
          ],
        },
        {
          heading: '2. Principled, Evidence-Backed Course of Action',
          points: [
            'Verify original cadastral archives & protect chain: Cross-verify the 1978 *Fieldbook*, *Napi Naksa*, and *Moth* jointly with the Survey Office and Division Forest Office; document the forgery in a clear Tippani and reject the private claim by reasoned written order.',
            'Safeguard intake & escalate forgery: Notify the District Administration Office (CDO), municipality, and Nepal Police/CIAA with copies of the forged documents for criminal prosecution, coordinate fencing/signage of the municipal water intake, and accept any retaliatory transfer calmly knowing written refusal protects both public property and your legal integrity.',
          ],
        },
      ],
      conclusion:
        'Unwavering archival verification, reasoned written rejection, and multi-agency escalation defeat land-mafia pressure regardless of personal transfer threats.',
    },
    ne: {
      title: 'केस स्टडी: सरकारी/वन जग्गा निजी नाममा दर्ता गर्ने राजनीतिक दबाबको प्रतिरोध',
      question:
        'समस्या: जिल्ला मालपोत कार्यालय प्रमुखका रूपमा तपाईंको कार्यकक्षमा प्रभावशाली स्थानीय नेताको समर्थन र २०२८/२०३५ सालतिरको नक्कली नापी सिफारिससहित नगर खानेपानी मुहान रहेको ४ हेक्टर नदी किनारको सरकारी/वन (पर्ती) जग्गा व्यक्तिका नाममा लालपुर्जा दर्ता गरिदिन निवेदन आउँछ; एक नेताले तुरुन्त स्वीकृत नगरे दुर्गम सरुवा गराइदिने धम्की दिन्छन् । कानुनी स्थिति विश्लेषण गर्दै तपाईंको सिद्धान्तनिष्ठ प्रशासनिक कदम प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'नक्कली स्रेस्ता र राजनीतिक दबाबमा सरकारी, सार्वजनिक तथा वन जग्गा व्यक्तिमा दर्ता गर्ने भू–माफिया प्रवृत्तिको प्रतिरोध गर्नु मालपोत प्रशासकको प्रमुख कानुनी धर्म हो ।',
      sections: [
        {
          heading: '१. कानुनी निषेध र किर्ते अपराधको दायित्व',
          points: [
            'मालपोत ऐन २०३४ (दफा २४) र वन ऐन २०७६: सरकारी, सार्वजनिक र वन जग्गा कसैका नाममा दर्ता गर्न पूर्ण निषेध छ; त्यस्तो दर्ता स्वतः बदरभागी हुनुका साथै भ्रष्टाचार निवारण ऐन २०५९ अन्तर्गत गम्भीर कसुर ठहर्दछ ।',
            'गैरकानुनी मौखिक दबाब अस्वीकार: निजामती कर्मचारीले कानुनसम्मत आदेश मात्र मान्नुपर्दछ, सरुवाको त्रासले किर्ते र राज्यसम्पत्ति अपचलनमा मतियार बन्नुहुँदैन ।',
          ],
        },
        {
          heading: '२. प्रमाणमा आधारित प्रशासनिक तथा कानुनी कदम',
          points: [
            'सक्कल नापी–मोठ भिडान र कारणयुक्त अस्वीकार: नापी कार्यालय र डिभिजन वन कार्यालयसँग समन्वय गरी सक्कल फिल्डबुक, नक्सा र मोठ भिडान गरी नक्कली कागज प्रमाणित भएपछि स्पष्ट टिप्पणीसहित निवेदन लिखित रूपमा खारेज गर्ने ।',
            'अभियोजन पत्राचार र मुहान संरक्षण: किर्ते कागजातसहित प्रजिअ कार्यालय, पालिका, प्रहरी र अख्तियारमा कारबाहीका लागि पत्राचार गरी खानेपानी मुहान क्षेत्रको घेराबार समन्वय गर्ने तथा सरुवाको दबाबसँग नझुकी अभिलेख सुरक्षित राख्ने ।',
          ],
        },
      ],
      conclusion:
        'सक्कल अभिलेख भिडान, कारणयुक्त लिखित अस्वीकृति र सम्बन्धित निकायमा कारबाही सिफारिसले भू–माफिया दबाबलाई निस्तेज पार्दै सार्वजनिक सम्पत्तिको रक्षा गर्दछ ।',
    },
    rubric: [
      {
        en: 'Cited Land Revenue Act Sec. 24 voidness, Forest Act bar, and Corruption Prevention Act liability.',
        ne: 'मालपोत ऐन दफा २४ को निषेध, वन ऐन र भ्रष्टाचार निवारण ऐनको दायित्व उल्लेख गरिएको ।',
      },
      {
        en: 'Outlined joint Survey/Forest archival check, reasoned written rejection, CIAA/police forgery referral, and resisting transfer intimidation.',
        ne: 'नापी/वन सक्कल भिडान, लिखित अस्वीकार, किर्तेमा कारबाही पत्राचार र सरुवा धम्की प्रतिरोध सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-450',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Social Security Integrity Case',
    postTarget: 'Section Officer / Local & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Social Security Act 2075 & LGOA 2074',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Case Study: Detecting Phantom Beneficiaries in Municipal Social Security Allowances',
      question:
        'Case: Upon assuming office as Chief Administrative Officer (CAO) of a Hill Rural Municipality, an internal reconciliation reveals that 11% of Social Security Allowance (SSA) recipients in two remote wards have either passed away years ago or permanently migrated, yet quarterly cash/bank withdrawals still continue—with ward secretaries blaming lack of bank branches and family pressure. Diagnose the control failures and design a humane yet firm cleanup and recovery plan.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Social Security Allowances protect Nepal’s elderly, widows, and persons with disabilities, so every rupee lost to "ghost beneficiaries" steals directly from legitimate public welfare and triggers serious OAG Beruju.',
      sections: [
        {
          heading: '1. Root Control Failures Behind Ghost Allowances',
          points: [
            'Disconnected Vital Registration (VERSP-MIS): Deaths and out-migration recorded late or kept off the DoNIDCR central Social Security portal allowed expired ID cards to remain active.',
            'Cash-handover & renewal laxity: Cash distribution in unbanked wards and proxy annual renewals without biometric/physical verification enabled collusion or prolonged family non-reporting.',
          ],
        },
        {
          heading: '2. Humane Verification, Cleanup & Recovery Plan',
          points: [
            'Biometric NID camp & VERSP-MIS synchronization: Organize joint Ward Mobile Camps partnering with local bank branches and health posts (offering compassionate home visits for bedridden/disabled seniors) to verify live status via National ID biometrics and purge verified deceased/duplicate records immediately.',
            'Tiered recovery & structural prevention: Transition 100% of wards to zero-balance bank/mobile-branch accounts, suspend negligent ward-staff complicity under Civil Service/LGOA rules, recover misappropriated post-death sums through peaceful family notice (followed by statutory arrears recovery if willful fraud), and publish ward beneficiary rolls publicly.',
          ],
        },
      ],
      conclusion:
        'Compassionate doorstep verification for fragile seniors paired with 100% bank-linked VERSP-MIS cleanups eliminates ghost payments without hurting genuine beneficiaries.',
    },
    ne: {
      title: 'केस स्टडी: स्थानीय तहको सामाजिक सुरक्षा भत्तामा काल्पनिक/मृतक लाभग्राही पहिचान र असुली',
      question:
        'समस्या: एक पहाडी गाउँपालिकाको प्रमुख प्रशासकीय अधिकृत (CAO) का रूपमा हाजिर भएपछि आन्तरिक मिलान गर्दा दुई दुर्गम वडामा ११% सामाजिक सुरक्षा भत्ताग्राहीको वर्षौंअघि मृत्यु भइसकेको वा स्थायी बसाइँसराइ भइसकेको तर भत्ता निकासा भइरहेको पाइयो; वडा सचिवहरू बैङ्क नभएको र परिवारको दबाब देखाउँछन् । नियन्त्रण कमजोरी निदान गरी मानवीय तर कडा शुद्धीकरण र असुली कार्ययोजना बनाउनुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'सामाजिक सुरक्षा भत्ता असहाय तथा ज्येष्ठ नागरिकको संवैधानिक सुरक्षा भएकाले नक्कली वा मृतकका नाममा हुने चुहावटले राज्यकोष र बेरुजु दुवैमा गम्भीर असर पार्दछ ।',
      sections: [
        {
          heading: '१. काल्पनिक भत्ता चुहावटका नियन्त्रण कमजोरी',
          points: [
            'घटना दर्ता (VERSP-MIS) सँग विच्छेद: मृत्यु तथा बसाइँसराइ दर्ता समयमै प्रणालीमा अद्यावधिक नहुनु र परिचयपत्र नवीकरणमा प्रत्यक्ष/बायोमेट्रिक प्रमाणीकरण नहुनु ।',
            'नगद वितरण र मिलोमतो: बैङ्क शाखा नपुगेको बहानामा हातहातै नगद बाँडिँदा र वारेसनामामा दुरुपयोग हुँदा वर्षौंसम्म मृतकको नाम कटौती नहुनु ।',
          ],
        },
        {
          heading: '२. मानवीय प्रमाणीकरण, शुद्धीकरण र असुली कार्ययोजना',
          points: [
            'बायोमेट्रिक घुम्ती शिविर र घरदैलो सेवा: वडा र बैङ्कको संयुक्त टोली खटाई राष्ट्रिय परिचयपत्र बायोमेट्रिक प्रमाणीकरण गर्ने (अशक्त र ओछ्यान परेका ज्येष्ठ नागरिकलाई घरमै पुगी नवीकरण गर्ने) र मृतक/दोहोरो नाम तत्काल लगत कट्टा गर्ने ।',
            'शतप्रतिशत बैङ्किङ, असुली र पारदर्शिता: सबै लाभग्राहीको शून्य–मौज्दात बैङ्क खाता/शाखारहित बैङ्किङ लागू गर्ने, जानाजानी रकम बुझ्नेबाट पहिले सुसूचित फिर्ता र नमाने सरकारी बाँकी सरह असुल गर्ने, लापरबाही गर्ने कर्मचारीमाथि कारबाही गरी लाभग्राही सूची सार्वजनिक गर्ने ।',
          ],
        },
      ],
      conclusion:
        'अशक्तमैत्री घरदैलो प्रमाणीकरण, शतप्रतिशत बैङ्किङ भुक्तानी र घटना दर्ता अद्यावधिकले वास्तविक लाभग्राहीलाई सास्ती नदिई चुहावट अन्त्य गर्दछ ।',
    },
    rubric: [
      {
        en: 'Diagnosed VERSP-MIS vital-registration gap, cash-distribution risk, and lax annual biometric renewal.',
        ne: 'VERSP-MIS घटना दर्ता अन्तर, नगद वितरण जोखिम र नवीकरण लापरबाही पहिचान गरिएको ।',
      },
      {
        en: 'Proposed compassionate home-visit verification for frail seniors, 100% banking, audit recovery, and staff action.',
        ne: 'अशक्तका लागि घरदैलो प्रमाणीकरण, बैङ्क खाता अनिवार्यता, रकम असुली र कर्मचारी कारबाही सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-451',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Electoral Administration & Neutrality Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'Election Commission Act & Code of Conduct',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Case Study: Managing Polling Logistics & Code-of-Conduct Neutrality Under Intimidation',
      question:
        'Case: Deployed as Polling Officer (Matadan Adhikrit) to a remote, politically tense polling center during federal elections, you discover on polling eve that a dominant local candidate’s supporters are pressuring you to place the voting booth facing an open window for "visibility" and threatening to disrupt voting unless unlisted proxy voters are allowed without voter IDs. Analyze your legal authority and execute a secure, impartial polling-day protocol.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Secret ballot integrity is the foundation of constitutional democracy; Polling Officers serve as quasi-independent election custodians whose firmness on the ground prevents booth capture.',
      sections: [
        {
          heading: '1. Statutory Mandate & Non-Negotiable Election Principles',
          points: [
            'Secrecy of ballot & voter verification: Election directives strictly mandate visually screened secret voting compartments and mandatory verification against the Election Commission’s official Voter Roll and valid ID (Voter ID, Citizenship, Passport, License, or NID).',
            'Zero-tolerance for proxy voting or coercion: Accepting intimidated "visibility" booths or unlisted proxy voters renders polling unlawful and invites Election Commission disciplinary/criminal sanctions.',
          ],
        },
        {
          heading: '2. Secure, Impartial Polling-Day Action Plan',
          points: [
            'Pre-poll all-party consensus & compliant layout: Position the secret booth strictly facing away from windows/doors inside the perimeter in the presence of all accredited party agents, recording the sealed ballot-box inspection and booth diagram in signed minutes.',
            'Security coordination & firm lawful escalation: Brief the Nepal Police/APF outer perimeter team and Returning Officer beforehand; during polling, enforce strict one-voter-one-ID verification calmly (assisting only genuinely visually impaired/disabled voters per rule). If organized intimidation threatens booth safety, suspend polling temporarily per Election Offence rules and summon rapid mobile security backup rather than yielding secrecy.',
          ],
        },
      ],
      conclusion:
        'Transparent all-party pre-poll minutes, firm ID discipline, and timely security escalation uphold free, fair, and secret voting under intimidation.',
    },
    ne: {
      title: 'केस स्टडी: दबाब र धम्कीबीच निष्पक्ष मतदान व्यवस्थापन तथा आचारसंहिता पालना',
      question:
        'समस्या: सङ्घीय निर्वाचनमा एक संवेदनशील दुर्गम मतदान केन्द्रको मतदान अधिकृत (Polling Officer) का रूपमा खटिँदा मतदानको अघिल्लो साँझ एक प्रभावशाली उम्मेदवारका समर्थकले "कसले कता भोट हाल्यो देखिने गरी" खुला झ्यालतर्फ गोप्य कक्ष राख्न र मतदाता परिचयपत्र नभएका वारेस मतदातालाई समेत मतदान गर्न नदिए केन्द्र बिथोल्ने धम्की दिन्छन् । कानुनी अधिकार विश्लेषण गरी निष्पक्ष मतदान कार्ययोजना प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'गोप्य मतदान र वास्तविक मतदाताको पहिचान लोकतान्त्रिक निर्वाचनको प्राण हो; मतदान स्थलमा मतदान अधिकृतको दृढ र निष्पक्ष भूमिकामा बुथ कब्जा रोक्ने शक्ति निर्भर गर्दछ ।',
      sections: [
        {
          heading: '१. कानुनी अख्तियारी र सम्झौतारहित निर्वाचन सिद्धान्त',
          points: [
            'मतदानको गोपनीयता र परिचय प्रमाणीकरण: निर्वाचन ऐन र निर्देशिकाबमोजिम मतसङ्केत गर्ने स्थान पूर्ण गोप्य हुनुपर्दछ र आधिकारिक मतदाता नामावली तथा मान्य परिचयपत्र (मतदाता परिचयपत्र, नागरिकता, राहदानी, लाइसेन्स वा राष्ट्रिय परिचयपत्र) बिना मतदान गर्न पाइँदैन ।',
            'नक्कली वा वारेस मतदानमा शून्य सहनशीलता: दबाबमा गोपनीयता भङ्ग गरे वा गैरमतदाता छिराए मतदान बदर भई मतदान अधिकृतमाथिसमेत कानुनी कारबाही हुन्छ ।',
          ],
        },
        {
          heading: '२. सुरक्षित र निष्पक्ष मतदान कार्ययोजना',
          points: [
            'सर्वपक्षीय मुचुल्का र मापदण्डअनुरूप कक्ष निर्माण: सबै दल/उम्मेदवारका प्रतिनिधिको रोहवरमा झ्याल–ढोकाबाट नदेखिने स्थानमा गोप्य मतदान कक्ष स्थापना गरी मतपेटिका सिल र कक्ष नक्सासहितको लिखित मुचुल्कामा हस्ताक्षर गराउने ।',
            'सुरक्षा समन्वय र अडिग नियम पालना: मतदानअघि नै प्रहरी/सुरक्षा टोली र निर्वाचन अधिकृतलाई सम्भावित जोखिम जानकारी गराउने; केवल कानुनी रूपमा प्रमाणित मतदातालाई मात्र प्रवेश दिने (दृष्टिविहीन/अशक्तलाई नियमबमोजिम मात्र सहयोग) र जबरजस्ती अवरोध भएमा कानुनबमोजिम मतदान अस्थायी स्थगन गरी थप सुरक्षा परिचालन गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सर्वपक्षीय लिखित मुचुल्का, कडा परिचयपत्र जाँच र समयमै सुरक्षा समन्वयले दबाबका बीच पनि स्वतन्त्र र गोप्य मतदान सुनिश्चित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Upheld mandatory secret ballot screen and strict official voter-roll/ID verification rejecting proxy coercion.',
        ne: 'गोप्य मतदान कक्ष र नामावली/परिचयपत्र अनिवार्यता कायम राखी वारेस दबाब अस्वीकार गरिएको ।',
      },
      {
        en: 'Detailed all-party pre-poll signed minutes, security pre-briefing, and temporary suspension protocol if threatened.',
        ne: 'सर्वपक्षीय मुचुल्का, पूर्वसुरक्षा समन्वय र अवरोध भए मतदान स्थगन गर्ने कार्यविधि उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-452',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Disaster Logistics & Multi-Agency Crisis Case',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Case Study',
    sourceTitle: 'DRRM Act 2074 & Essential Services Operation Act 2014',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Case Study: Multi-Agency Highway Landslide Clearance & Essential Fuel Rationing',
      question:
        'Case: Continuous monsoon rains trigger three massive landslides cutting off the sole arterial highway supplying fuel, oxygen cylinders, and food grains to a provincial capital for five days. Stranded passenger buses face food shortages, local petrol pumps begin hoarding and selling diesel at triple price, and Road Division, Traffic Police, and Municipal teams blame each other for excavator delays. As Assistant CDO / Incident Commander on site, outline your unified crisis-command response.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Disaster corridors fail not from lack of equipment alone, but from fractured agency command, stranded passenger distress, and black-market panic.',
      sections: [
        {
          heading: '1. Establishing Unified Incident Command & Road Clearance',
          points: [
            'Activate DDMC Unified Command under DRRM Act 2074: End agency finger-pointing by establishing a single Incident Command Post uniting Road Division engineers, Nepali Army/APF disaster teams, Traffic Police, and local municipalities under shared radio/liaison.',
            'Requisition heavy equipment & staged convoy opening: Under Local Administration Act / DRRM emergency powers, requisition nearby idle private excavators with fuel supply guarantee for 24/7 two-way clearance shifts, prioritizing one-lane emergency passage for medical oxygen, food, and fuel tankers first.',
          ],
        },
        {
          heading: '2. Passenger Relief & Anti-Hoarding Fuel Rationing',
          points: [
            'Stranded commuter welfare: Coordinate local municipalities, Red Cross, and community kitchens for immediate shelter, clean water, ORS/first aid, and priority evacuation of pregnant women, elderly, and patients.',
            'Essential Services enforcement & rationing: Seal hoarding petrol pumps jointly with Commerce/Police teams, prosecute black-marketers under Black-Marketing Act 2032, and issue temporary coupon/quota diesel rationing strictly for ambulances, excavators, food trucks, and emergency generators until tanker convoys arrive.',
          ],
        },
      ],
      conclusion:
        'Single-point Incident Command, requisitioned 24/7 clearance machinery, compassionate commuter shelter, and strict fuel rationing stabilize life-saving supplies rapidly.',
    },
    ne: {
      title: 'केस स्टडी: राजमार्ग पहिरो अवरोध, बहु–निकाय समन्वय र अत्यावश्यक इन्धन राशनिङ',
      question:
        'समस्या: लगातारको वर्षाले तीन ठाउँमा ठूला पहिरो खसी प्रदेश राजधानी जोड्ने एकमात्र राजमार्ग ५ दिनदेखि अवरुद्ध हुँदा इन्धन, अक्सिजन र खाद्यान्न आपूर्ति रोकियो । अलपत्र यात्रु भोकै छन्, स्थानीय पेट्रोल पम्पले तीन गुणा मूल्यमा डिजेल कालोबजारी गरिरहेका छन् भने सडक डिभिजन, ट्राफिक र पालिकाबीच डोजर परिचालनमा आरोप–प्रत्यारोप छ । घटनास्थलको सहायक प्रजिअ/इन्सिडेन्ट कमान्डरका रूपमा एकीकृत सङ्कट व्यवस्थापन योजना प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'राजमार्ग विपद्‌मा उपकरण अभावभन्दा पनि निकायगत समन्वयहीनता, यात्रुको मानवीय सङ्कट र कालोबजारीले स्थितिलाई भयावह बनाउँछ ।',
      sections: [
        {
          heading: '१. एकीकृत कमान्ड र पहिरो पन्छाउने प्राथमिकता',
          points: [
            'विपद् व्यवस्थापन ऐन २०७४ बमोजिम एकीकृत कमान्ड: सडक डिभिजन, नेपाली सेना/सशस्त्र प्रहरी, ट्राफिक र पालिका समेटेर एउटै इन्सिडेन्ट कमान्ड पोस्ट गठन गरी दोषारोपण अन्त्य गर्ने ।',
            'मेसिन अधिग्रहण र २४ घण्टे क्लीयरेन्स: स्थानीय प्रशासन ऐनअनुसार वरपरका निजी स्काभेटर इन्धन सुनिश्चिततासहित २४ घण्टा परिचालन गरी एकतर्फी ट्र्याक खुल्नासाथ अक्सिजन, खाद्यान्न र इन्धन ट्याङ्करलाई प्राथमिकतामा पार गर्ने ।',
          ],
        },
        {
          heading: '२. यात्रु राहत र इन्धन कालोबजारी नियन्त्रण',
          points: [
            'अलपत्र यात्रु सहायता: स्थानीय तह र रेडक्रससँगको सहकार्यमा गर्भवती, बिरामी र ज्येष्ठ नागरिकको प्राथमिकता उद्धार तथा खाना, शुद्ध पानी र अस्थायी आश्रयको व्यवस्था गर्ने ।',
            'इन्धन राशनिङ र कालोबजारी कारबाही: कालोबजार ऐन २०३२ बमोजिम लुकाउने पम्प सिल गरी कारबाही गर्ने तथा ट्याङ्कर नआउन्जेल एम्बुलेन्स, पहिरो पन्छाउने डोजर र अत्यावश्यक ढुवानीका लागि कोटा/कुपन राशनिङ प्रणाली लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'एकीकृत कमान्ड, निजी उपकरण परिचालन, यात्रु राहत र कडा इन्धन राशनिङले राजमार्ग विपद्‌मा जनजीवन सुरक्षित गर्दछ ।',
    },
    rubric: [
      {
        en: 'Established unified Incident Command (DRRM Act) ending agency silos and prioritized medical/fuel/food convoys.',
        ne: 'एकीकृत इन्सिडेन्ट कमान्ड र अक्सिजन/खाद्यान्न/इन्धन कन्भोय प्राथमिकता स्पष्ट पारिएको ।',
      },
      {
        en: 'Covered private equipment requisition, stranded commuter care, pump sealing (Black-Marketing Act), and rationing.',
        ne: 'निजी डोजर परिचालन, यात्रु राहत, पम्प सिल कारबाही र कोटा राशनिङ समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-453',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Fiscal Discipline & Budget Execution',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Fiscal Procedures Act 2076 & Economic Survey FY 2082/83',
    sourcePath: '/materials/public-procurement-fiscal-act.pdf',
    en: {
      title: 'Ending "Ashadh Rash": Enforcing Quarterly Budget Execution & Year-End Discipline',
      question:
        'Every fiscal year, Nepal witnesses sluggish capital spending for nine months followed by a chaotic last-minute spending surge in Ashadh (June–July) known as "Ashadh Rash"—producing poor-quality blacktopping in monsoon rain and heavy Beruju. Explain statutory tools under the Fiscal Procedures Act 2076 to cure this distortion.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Concentrating 40%+ of annual capital expenditure in the final month wastes taxpayer money on washed-away monsoon works and fuels last-minute training/purchase irregularities.',
      sections: [
        {
          heading: '1. Why "Ashadh Rash" Persists',
          points: [
            'Late tender awards (Q2–Q3), slow measurement-book billing, delayed budget virement (*Rakamantar*), and fear of unspent funds lapsing into the treasury trigger frantic June billing.',
          ],
        },
        {
          heading: '2. Statutory Cures Under Fiscal Procedures Act 2076',
          points: [
            'Q1 procurement & automatic freeze rules: Enforce Bhadra/Kartik tender publication deadlines for approved projects, prohibit last-month *Rakamantar*/new non-essential purchases after mid-Jestha, and freeze CGAS/TSA non-contractual discretionary payments in the final weeks.',
            'Monthly/quarterly execution scorecards: Link Chief Accounting Officers’ and project managers’ appraisals strictly to Q1–Q3 physical milestones rather than Ashadh check-clearing.',
          ],
        },
      ],
      conclusion:
        'Early Q1 procurement locking and strict Jestha payment cutoffs eliminate wasteful monsoon spending.',
    },
    ne: {
      title: 'असारे विकास (Ashadh Rash) अन्त्य र त्रैमासिक बजेट कार्यान्वयन अनुशासन',
      question:
        'प्रत्येक आर्थिक वर्षको नौ महिना पुँजीगत खर्च सुस्त रहने र असार महिनामा हतारमा काम तथा भुक्तानी गर्ने "असारे विकास" ले गुणस्तरहीन काम र बेरुजु बढाएको छ । आर्थिक कार्यविधि तथा वित्तीय उत्तरदायित्व ऐन २०७६ बमोजिम यो विकृति अन्त्य गर्ने उपायहरू स्पष्ट पार्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'असारमा झरीमाथि गरिने कालोपत्रे र हतारको तालिम/खरिदले राज्यको विकास बजेट खेर फाल्ने र भ्रष्टाचार बढाउने गरेको छ ।',
      sections: [
        {
          heading: '१. असारे विकास दोहोरिनुका कारण',
          points: [
            'दोस्रो–तेस्रो त्रैमासिकसम्म ठेक्का नलाग्नु, समयमै नापी/बिल तयार नहुनु, ढिलो रकमान्तर र बजेट फ्रिज हुने डरले असारमा हतारिनु ।',
          ],
        },
        {
          heading: '२. आर्थिक कार्यविधि ऐन २०७६ अन्तर्गत सुधार उपाय',
          points: [
            'प्रथम त्रैमासिक खरिद र जेठपछिको भुक्तानी कडाइ: कात्तिकभित्रै ठेक्का सम्झौता अनिवार्य गर्ने, जेठ मध्यपछि रकमान्तर र अनावश्यक खरिद रोक्ने र असारको अन्तिम साता CGAS/TSA प्रणालीबाट नियमितबाहेकका भुक्तानी स्वतः बन्द गर्ने ।',
            'त्रैमासिक कार्यसम्पादन सूचक: कार्यालय प्रमुख र आयोजना प्रमुखको मूल्याङ्कन असारको खर्च प्रतिशतमा होइन, प्रथम तीन त्रैमासिकको भौतिक प्रगतिमा आधारित बनाउने ।',
          ],
        },
      ],
      conclusion:
        'पहिलो त्रैमासिकमै खरिद प्रक्रिया पूरा गर्ने र जेठपछिको रकमान्तर/भुक्तानी कडाइले गुणस्तरहीन असारे विकास अन्त्य गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified late Q2/Q3 tendering, virement delays, and fear of budget lapse behind Ashadh surges.',
        ne: 'ढिलो ठेक्का, रकमान्तर र फ्रिज हुने डरले असारे खर्च बढेको पहिचान गरिएको ।',
      },
      {
        en: 'Proposed Kartik tender locks, Jestha Rakamantar/CGAS freezes, and Q1–Q3 milestone appraisals.',
        ne: 'कात्तिक ठेक्का सीमा, जेठ रकमान्तर/CGAS रोक्का र त्रैमासिक प्रगति मूल्याङ्कन सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-454',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Public-Sector HR & Workplace Wellbeing',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Civil Service Act 2049 & Organizational Behavior',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Managing Occupational Stress, Burnout & Retention in High-Pressure Public Offices',
      question:
        'Frontline civil servants in passport, transport, land revenue, and remote municipal offices face heavy public crowds, understaffing, and fear of audit/media scrutiny—causing burnout and attrition. Analyze drivers of administrative burnout and recommend humane HR management interventions.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Compassionate, error-free citizen service is impossible when frontline staff suffer chronic emotional exhaustion and toxic workplace insecurity.',
      sections: [
        {
          heading: '1. Drivers of Burnout & Attrition',
          points: [
            'Role overload & crowd friction: Severe clerical vacancies in high-footfall desks force single clerks to handle hundreds of agitated applicants daily without ergonomic queues or queue tokens.',
            'Fear-driven compliance & erratic transfers: Arbitrary transfers and fear of criminalizing honest clerical errors under broad probes drive experienced staff out of high-risk desks.',
          ],
        },
        {
          heading: '2. Humane HR & Workplace Resilience Interventions',
          points: [
            'Ergonomic workflow & workload rotation: Introduce online pre-appointment tokens, shift-based counter relief, and transparent job rotation out of high-stress desks every 18–24 months.',
            'Supportive leadership & mental wellness: Guarantee statutory leave without stigma, run peer mentoring and stress-counseling workshops via NASC/provincial academies, and shield bonafide errors through clear SOPs.',
          ],
        },
      ],
      conclusion:
        'Predictable posting tenure, token-managed queues, and supportive leadership protect staff mental health and visibly improve citizen courtesy.',
    },
    ne: {
      title: 'सार्वजनिक सेवामा कार्यगत तनाव (Burnout) व्यवस्थापन र कर्मचारी टिकाउ रणनीति',
      question:
        'राहदानी, यातायात, मालपोत र दुर्गम स्थानीय तहमा कार्यरत अग्रपङ्क्तिका कर्मचारीहरूले अत्यधिक भिड, जनशक्ति अभाव र छानबिनको डरका कारण मानसिक थकान (Burnout) र सेवा छाड्ने प्रवृत्ति झेलिरहेका छन् । यसको कारण विश्लेषण गर्दै मानवीय मानवसंसाधन व्यवस्थापनका उपाय सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'कर्मचारी स्वयं मानसिक तनाव र असुरक्षामा रहँदा नागरिकले मुस्कानसहितको गुणस्तरीय र त्रुटिरहित सेवा पाउन असम्भव हुन्छ ।',
      sections: [
        {
          heading: '१. कार्यगत तनाव र पलायनका कारण',
          points: [
            'कार्यभार र भिडको चाप: जनशक्ति अभावमा एउटै कर्मचारीले दिनहुँ सयौँ सेवाग्राहीको गुनासो झेल्नुपर्ने र व्यवस्थित टोकन/डिजिटल पालो नहुनु ।',
            'अनिश्चित सरुवा र कानुनी भय: अस्वाभाविक सरुवा तथा सामान्य प्रक्रियागत त्रुटिमा समेत कारबाही हुने त्रासले संवेदनशील फाँटमा काम गर्न कर्मचारी हिचकिचाउनु ।',
          ],
        },
        {
          heading: '२. मानवीय मानवसंसाधन तथा कार्यस्थल सुधारका उपाय',
          points: [
            'डिजिटल टोकन र आवधिक कार्य–हस्तान्तरण: अनलाइन अग्रिम समय–टोकन, काउन्टर पालो प्रणाली र अत्यधिक चाप हुने फाँटमा १८–२४ महिनामा पारदर्शी चक्रीय सरुवा लागू गर्ने ।',
            'तालिम, बिदा र असल नियतको संरक्षण: निर्धारित बिदा उपभोगमा सहजीकरण, प्रशासनिक प्रशिक्षण प्रतिष्ठानमार्फत तनाव व्यवस्थापन परामर्श र स्पष्ट SOP बाट इमानदार कर्मचारीको संरक्षण गर्ने ।',
          ],
        },
      ],
      conclusion:
        'अनुमानयोग्य कार्यकाल, टोकन–व्यवस्थित कार्यप्रवाह र सहयोगी नेतृत्वले कर्मचारीको मनोबल र नागरिकप्रतिको व्यवहार दुवै सुधार्दछ ।',
    },
    rubric: [
      {
        en: 'Identified crowd overload, erratic transfers, and fear of criminalizing bonafide errors.',
        ne: 'भिड/कार्यभार चाप, अनिश्चित सरुवा र कारबाही भयलाई तनावको कारण देखाइएको ।',
      },
      {
        en: 'Proposed online appointment tokens, 18–24 month desk rotation, guaranteed leave, and clear SOPs.',
        ne: 'डिजिटल टोकन, चक्रीय सरुवा, बिदा उपभोग र स्पष्ट कार्यविधि संरक्षण सुझाइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-455',
    paper: 'Paper IV: Service Delivery & Case Analysis',
    subject: 'Anti-Corruption & Conflict of Interest',
    postTarget: 'Section Officer / Revenue & Admin',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Corruption Prevention Act 2059 & Good Governance Act 2064',
    sourcePath: '/materials/corruption-prevention-act-2059.pdf',
    en: {
      title: 'Conflict-of-Interest Regulation, Integrity Pacts & Post-Retirement Cooling-Off Periods',
      question:
        'Revolving-door movement between senior regulatory posts and private banks, telecoms, or contractors—alongside undisclosed family shareholdings in procurement—erodes integrity in Nepal’s public sector. Design a comprehensive Conflict-of-Interest (CoI) framework incorporating mandatory recusal, Integrity Pacts, and post-retirement cooling-off periods.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Preventing corruption before money changes hands requires closing structural conflicts of interest where public officials regulate, license, or procure from entities linked to themselves or close relatives.',
      sections: [
        {
          heading: '1. Existing Conflict-of-Interest Loopholes',
          points: [
            'Undisclosed pecuniary & kinship ties: Although Good Governance Act Sec. 18 bars deciding matters involving personal interest, Nepal lacks a unified statutory Conflict-of-Interest Act enforcing automated cross-checks of relatives’ company holdings.',
            'Revolving-door abuse: Retired senior telecom, banking, tax, or engineering regulators join private licensees or consult for bidders immediately after leaving office, monetizing insider files.',
          ],
        },
        {
          heading: '2. Three-Pillar Integrity & Cooling-Off Framework',
          points: [
            'Mandatory CoI Registry & automated recusal: Enact a standalone Conflict-of-Interest Management Act requiring annual digital disclosure of immediate family equity/directorships cross-matched with OCR/e-GP, coupled with mandatory written recusal from tenders, licensing, or audits.',
            'Integrity Pacts & 2-Year Cooling-Off Period: Embed enforceable third-party-monitored Integrity Pacts in major public procurements (blacklisting both bribe-givers and takers) and legislate a strict 2-to-3 year post-retirement cooling-off ban preventing former senior regulators/procurement chiefs from advising regulated private firms.',
          ],
        },
      ],
      conclusion:
        'Digital asset-company cross-matching, enforceable Integrity Pacts, and binding post-retirement cooling-off rules stop corruption proactively at its structural root.',
    },
    ne: {
      title: 'स्वार्थको द्वन्द्व (Conflict of Interest) नियमन, सदाचार सम्झौता र अवकाशपछिको कुलिङ–अफ अवधि',
      question:
        'नियमनकारी निकायका उच्च अधिकारीहरू अवकाशलगत्तै निजी बैङ्क, टेलिकम वा ठेकेदार कम्पनीमा जाने र खरिद निर्णयमा पारिवारिक स्वार्थ नखुलाउने प्रवृत्तिले सार्वजनिक सदाचार कमजोर बनाएको छ । अनिवार्य अलग हुने (Recusal), सदाचार सम्झौता (Integrity Pact) र कुलिङ–अफ अवधि समेटिएको स्वार्थको द्वन्द्व नियमन ढाँचा प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'भ्रष्टाचार भइसकेपछि कारबाही गर्नुभन्दा सार्वजनिक निर्णयकर्ता र निजी व्यापारिक स्वार्थबीचको संरचनागत साँठगाँठ रोक्नु नै प्रभावकारी निरोधात्मक सुशासन हो ।',
      sections: [
        {
          heading: '१. विद्यमान स्वार्थको द्वन्द्वसम्बन्धी कानुनी रिक्तता',
          points: [
            'स्वार्थ खुलासा र क्रस–चेकको अभाव: सुशासन ऐनको दफा १८ मा सामान्य रोक भए पनि परिवारको कम्पनी स्वामित्व e-GP र कम्पनी रजिस्ट्रारसँग भिडाउने एकीकृत स्वार्थको द्वन्द्व ऐनको कमी ।',
            'अवकाशपछिको "रिभल्भिङ डोर": कर, बैंकिङ, दूरसञ्चार र पूर्वाधार नियामकहरू अवकाशको भोलिपल्टै सोही क्षेत्रका निजी कम्पनी वा परामर्शदाता बन्दा गोप्य सूचनाको दुरुपयोग हुने जोखिम ।',
          ],
        },
        {
          heading: '२. तीन–स्तम्भीय सदाचार तथा कुलिङ–अफ ढाँचा',
          points: [
            'स्वार्थको द्वन्द्व पञ्जीकरण र अनिवार्य अलग हुने (Recusal): छुट्टै स्वार्थको द्वन्द्व ऐन ल्याई नजिकका नातेदारको शेयर/लगानी डिजिटल रूपमा खुलासा गर्ने र ठेक्का, लाइसेन्स वा लेखापरीक्षणमा स्वार्थ जोडिएमा लिखित रूपमै निर्णयबाट अलग हुनुपर्ने ।',
            'सदाचार सम्झौता र २–३ वर्षे कुलिङ–अफ (Cooling-Off): ठूला सार्वजनिक खरिदमा स्वतन्त्र अनुगमनसहितको Integrity Pact अनिवार्य गर्ने र उच्च नियामक अधिकारीले अवकाशपछि २–३ वर्षसम्म नियमन गरिएका निजी संस्थामा काम गर्न नपाउने कडा कानुनी बन्देज लगाउने ।',
          ],
        },
      ],
      conclusion:
        'डिजिटल स्वार्थ मिलान, बाध्यकारी सदाचार सम्झौता र अवकाशपछिको कुलिङ–अफ अवधिले निरोधात्मक सदाचारलाई संस्थागत गर्दछ ।',
    },
    rubric: [
      {
        en: 'Identified lack of unified CoI Act/OCR cross-checks and revolving-door regulatory abuse.',
        ne: 'एकीकृत स्वार्थको द्वन्द्व ऐन अभाव र अवकाशपछिको रिभल्भिङ डोर समस्या पहिचान गरिएको ।',
      },
      {
        en: 'Designed annual family equity disclosure + recusal, Integrity Pacts, and 2–3 year cooling-off bans.',
        ne: 'डिजिटल स्वार्थ खुलासा/अलग हुने, Integrity Pact र २–३ वर्षे कुलिङ–अफ अवधि प्रस्ताव गरिएको ।',
      },
    ],
  },
];
