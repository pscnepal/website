import type { WrittenQuestion } from './types';

export const PAPER_2_EXTRA_2_QUESTIONS: WrittenQuestion[] = [
  {
    id: 'PSC-WR-237',
    paper: 'Paper II: Governance Systems',
    subject: 'Bicameral Legislature & Lawmaking',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Bicameral Parliament: Role of the National Assembly vs. House of Representatives',
      question:
        'Examine the constitutional rationale of bicameralism under Part 8 of the Constitution of Nepal, comparing the legislative, financial, and oversight powers of the National Assembly with those of the House of Representatives.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Article 83 establishes a bicameral Federal Parliament consisting of the 275-member House of Representatives (HoR) and the permanent 59-member National Assembly (Rastriya Sabha). Bicameralism balances popular majority rule against regional representation and sober legislative revision.',
      sections: [
        {
          heading: '1. Rationale & Composition of Both Houses',
          points: [
            'House of Representatives (Art. 84): Directly represents citizens (165 FPTP + 110 PR) for a 5-year term; exclusively holds executive confidence/no-confidence power.',
            'National Assembly (Art. 86): Permanent house (one-third retiring every 2 years, 6-year terms) representing all 7 provinces equally (8 members per province via electoral college + 3 presidential nominees), ensuring provincial voice and institutional continuity even if HoR is dissolved.',
          ],
        },
        {
          heading: '2. Asymmetric Powers & Legislative Rebalancing Reforms',
          points: [
            'Financial supremacy of HoR (Art. 110–111): Money Bills originate exclusively in HoR; the National Assembly must return Money Bills within 15 days and ordinary HoR-originated bills within 2 months, after which HoR can pass them unilaterally.',
            'Symmetric & special National Assembly roles: Equal voice in constitutional amendments (Art. 274), treaty ratification (Art. 279), joint impeachment/hearings, and active scrutiny via its Delegated Legislation and Public Policy committees.',
            'Reform: Deepen National Assembly legislative research, require federal ministries to respond formally to provincial-impact objections raised in the Upper House, and ensure timely parliamentary sessions.',
          ],
        },
      ],
      conclusion:
        'As a permanent chamber representing Nepal’s seven provinces, an assertive and non-partisan National Assembly enriches federal lawmaking and guards constitutional continuity.',
    },
    ne: {
      title: 'द्विसदनात्मक संसद्: राष्ट्रिय सभा र प्रतिनिधिसभाको भूमिका र शक्ति सन्तुलन',
      question:
        'नेपालको संविधानको भाग ८ बमोजिम द्विसदनात्मक संघीय संसद्को औचित्य स्पष्ट पार्दै विधायकी, वित्तीय र निगरानी अधिकारमा प्रतिनिधिसभा र राष्ट्रिय सभाबीचको तुलनात्मक विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'संविधानको धारा ८३ ले २७५ सदस्यीय प्रतिनिधिसभा र ५९ सदस्यीय स्थायी राष्ट्रिय सभासहितको द्विसदनात्मक संघीय संसद्को व्यवस्था गरेको छ । जनप्रतिनिधित्व र प्रादेशिक सन्तुलनसँगै कानुन निर्माणमा परिपक्वता ल्याउनु यसको मुख्य उद्देश्य हो ।',
      sections: [
        {
          heading: '१. दुवै सदनको संरचना र औचित्य',
          points: [
            'प्रतिनिधिसभा (धारा ८४): १६५ प्रत्यक्ष र ११० समानुपातिक सदस्यसहित ५ वर्षे कार्यकाल; सरकार गठन र विश्वास/अविश्वासको एकल थलो ।',
            'राष्ट्रिय सभा (धारा ८६): प्रत्येक प्रदेशबाट समान ८–८ जना (निर्वाचकमण्डलबाट ५६) र ३ मनोनीत गरी ६ वर्षे कार्यकालको स्थायी सदन (प्रत्येक २ वर्षमा १/३ पद रिक्त); प्रदेशहरूको प्रतिनिधित्व र निरन्तरताको ग्यारेन्टी ।',
          ],
        },
        {
          heading: '२. अधिकारको असमानता र सुदृढीकरण',
          points: [
            'अर्थ विधेयकमा प्रतिनिधिसभाको सर्वोच्चता (धारा ११०–१११): अर्थ विधेयक प्रतिनिधिसभामा मात्र पेस हुन्छ; राष्ट्रिय सभाले अर्थ विधेयक १५ दिन र अन्य विधेयक २ महिनाभित्र फिर्ता नगरेमा प्रतिनिधिसभाले पारित गर्न सक्दछ ।',
            'समान तथा विशिष्ट अधिकार: संविधान संशोधन (धारा २७४), सन्धि अनुमोदन (धारा २७९), महाभियोग, संसदीय सुनुवाइ र प्रत्यायोजित विधायन समितिमार्फत राष्ट्रिय सभाले महत्त्वपूर्ण भूमिका खेल्दछ ।',
          ],
        },
      ],
      conclusion:
        'परिपक्व समीक्षा, प्रादेशिक हितको रक्षा र प्रत्यायोजित कानुनको निगरानीमार्फत राष्ट्रिय सभाले द्विसदनात्मक लोकतन्त्रलाई सन्तुलित र प्रभावकारी बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Contrasted HoR (275, confidence power, Money Bill primacy) with National Assembly (59, permanent, equal 8/province).',
        ne: 'प्रतिनिधिसभा (२७५, विश्वास मत, अर्थ विधेयक) र राष्ट्रिय सभा (५९, स्थायी, प्रादेशिक समानता) बीच स्पष्ट तुलना गरिएको ।',
      },
      {
        en: 'Explained 15-day/2-month bill deadlines (Art. 111) alongside joint Art. 274/279 powers.',
        ne: 'धारा १११ का १५ दिने/२ महिने समयसीमा तथा धारा २७४/२७९ का साझा अधिकार उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-238',
    paper: 'Paper II: Governance Systems',
    subject: 'Executive & Head of State',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Constitutional Role of the President & Executive Advice Boundaries',
      question:
        'Clarify the constitutional status of the President of Nepal (Part 6) and discuss the legal boundary between acting on Cabinet recommendation (Article 66(2)) and exercising constitutional guardrails on bills (Article 113).',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Part 6 (Articles 61–73) defines the President as the ceremonial Head of State and symbol of national unity, rather than an active executive power center, anchoring executive responsibility in the elected Council of Ministers.',
      sections: [
        {
          heading: '1. Constitutional Role & Cabinet Advice (Articles 61 & 66)',
          points: [
            'Guardian & unity symbol (Art. 61): Elected by an electoral college of Federal Parliament and Provincial Assembly members for a 5-year term (maximum two terms).',
            'Binding Cabinet advice (Art. 66(2)): Except where explicitly authorized independently (e.g., appointing PM under Art. 76(2)-(5) conditions), presidential functions are exercised strictly upon Cabinet recommendation and consent.',
          ],
        },
        {
          heading: '2. Bill Authentication Guardrail (Article 113)',
          points: [
            '15-day return window: For non-Money Bills, the President may once return a bill with reasoned message for reconsideration within 15 days; however, if both Houses pass it again (with or without amendment), the President MUST authenticate it within 15 days.',
            'Preventing constitutional friction: Presidents must refrain from indefinite "pocket vetoes" to preserve parliamentary supremacy over legislation.',
          ],
        },
      ],
      conclusion:
        'Strict adherence to Article 66(2) Cabinet advice and Article 113 time limits keeps the Presidency dignified, impartial, and above partisan conflict.',
    },
    ne: {
      title: 'राष्ट्रपतिको संवैधानिक भूमिका र मन्त्रिपरिषद्को सिफारिस सीमा (भाग ६)',
      question:
        'नेपालको संविधानको भाग ६ बमोजिम राष्ट्रपतिको संवैधानिक हैसियत स्पष्ट पार्दै धारा ६६(२) को सिफारिस–आधारित कार्य र धारा ११३ को विधेयक प्रमाणीकरण सीमाबारे चर्चा गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'संविधानको भाग ६ (धारा ६१–७३) ले राष्ट्रपतिलाई राष्ट्राध्यक्ष र राष्ट्रिय एकताको प्रतीकका रूपमा स्थापित गर्दै कार्यकारी अधिकार निर्वाचित मन्त्रिपरिषद्मा निहित गरेको छ ।',
      sections: [
        {
          heading: '१. संवैधानिक हैसियत र मन्त्रिपरिषद्को सिफारिस (धारा ६१ र ६६)',
          points: [
            'निर्वाचन र कार्यकाल: संघीय संसद् र प्रदेश सभा सदस्यको निर्वाचकमण्डलबाट ५ वर्षका लागि निर्वाचित (अधिकतम २ कार्यकाल) ।',
            'सिफारिस बाध्यता (धारा ६६(२)): संविधानले तोकेको अवस्थामा बाहेक राष्ट्रपतिले सबै कार्य मन्त्रिपरिषद्को सिफारिस र सम्मतिबाट मात्र सम्पादन गर्नुपर्दछ ।',
          ],
        },
        {
          heading: '२. विधेयक प्रमाणीकरणको सीमा (धारा ११३)',
          points: [
            '१५ दिने पुनर्विचार अधिकार: अर्थ विधेयकबाहेकका विधेयक एक पटक सन्देशसहित १५ दिनभित्र पुनर्विचारका लागि फिर्ता पठाउन सकिने तर संसद्ले पुनः पारित गरी पठाएमा १५ दिनभित्र अनिवार्य प्रमाणीकरण गर्नुपर्ने ।',
            'निष्क्रिय भिटो (Pocket Veto) रोक्दै संसदीय विधायकी अधिकार र संवैधानिक मर्यादाको रक्षा गर्ने ।',
          ],
        },
      ],
      conclusion:
        'धारा ६६ र ११३ को स्पष्ट संवैधानिक सीमापालनाले राष्ट्रपति संस्थालाई निष्पक्ष र सम्मानित राख्दछ ।',
    },
    rubric: [
      {
        en: 'Identified ceremonial Head of State role (Art. 61) and binding Cabinet advice rule (Art. 66(2)).',
        ne: 'धारा ६१ को राष्ट्राध्यक्षको भूमिका र धारा ६६(२) को मन्त्रिपरिषद् सिफारिस नियम स्पष्ट पारिएको ।',
      },
      {
        en: 'Accurately stated Art. 113 15-day one-time return power and mandatory re-passed bill authentication.',
        ne: 'धारा ११३ को १५ दिने एकपटकको पुनर्विचार र पुनः पारित भएमा अनिवार्य प्रमाणीकरण उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-239',
    paper: 'Paper II: Governance Systems',
    subject: 'Executive Stability & Constitutional Design',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Government Stability Mechanisms (Articles 76 & 100) vs. Coalition Fragmentation',
      question:
        'Analyze the constitutional provisions engineered under Articles 76 and 100 to prevent chronic governmental instability in Nepal, and assess why frequent coalition shifts persist despite these safeguards.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Learning from pre-2072 parliamentary turmoil, Nepal’s 2072 Constitution introduced "rationalized parliamentarism"—constructive no-confidence votes, fixed cooling-off periods, and a 3% proportional representation threshold—yet coalition volatility remains an acute governance challenge.',
      sections: [
        {
          heading: '1. Constitutional Stability Mechanisms',
          points: [
            'Sequential PM formation ladder (Art. 76(1)–(5)): Requires exhausting majority, coalition, largest-party minority, and individual MP-supported majorities before any dissolution under Art. 76(7).',
            'Constructive Vote of No-Confidence & 2-Year Shield (Art. 100(4)–(5)): Bars no-confidence motions during the first two years of a PM’s tenure (or within 1 year of a defeated motion) and requires naming an alternative PM candidate.',
            'Anti-defection & 3% national threshold: Political Parties Act prevents floor-crossing without losing seats and restricts PR seats to parties winning >=3% national vote and >=1 FPTP seat.',
          ],
        },
        {
          heading: '2. Why Instability Persists & Way Forward',
          points: [
            'Withdrawal loophole (Art. 100(2)): While oppositions cannot bring a no-confidence motion for two years, a coalition partner withdrawing support triggers a mandatory 30-day Vote of Confidence under Art. 100(2)—toppling governments every few months.',
            'Mixed PR arithmetic & opportunistic alliances: Pre- and post-poll coalition switching without shared policy programs disrupts ministries and transfers senior secretaries rapidly.',
            'Reforms: Institutionalize legally binding Common Minimum Programs (CMP), debate mixed-member thresholds or executive stability reforms, and enforce minimum bureaucratic secretary tenures independent of cabinet reshuffles.',
          ],
        },
      ],
      conclusion:
        'Political stability cannot rely solely on constitutional text; principled coalition ethics, policy-based alliances, and insulated civil service tenures are vital for sustained governance.',
    },
    ne: {
      title: 'सरकारी स्थायित्वका संवैधानिक प्रबन्ध (धारा ७६ र १००) र गठबन्धन अस्थिरता',
      question:
        'नेपालको संविधानको धारा ७६ र १०० मा सरकारी स्थायित्वका लागि राखिएका संवैधानिक प्रबन्धहरूको विश्लेषण गर्दै ती व्यवस्थाका बाबजुद बारम्बार सरकार फेरबदल भइरहनुका कारण र समाधान प्रस्तुत गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'विगतको संसदीय अस्थिरताबाट पाठ सिक्दै २०७२ को संविधानले दुई वर्षसम्म अविश्वास प्रस्ताव ल्याउन नपाइने, वैकल्पिक प्रधानमन्त्री प्रस्ताव गर्नुपर्ने र ३ प्रतिशत थ्रेसहोल्डजस्ता "सुधारिएको संसदीय प्रणाली" का प्रावधान राखेको छ ।',
      sections: [
        {
          heading: '१. स्थायित्वका संवैधानिक तथा कानुनी प्रबन्धहरू',
          points: [
            'धारा ७६(१)–(५) को क्रमिक सरकार गठन प्रक्रिया: संसद् विघटन (७६(७)) अघि बहुमतका चारवटै विकल्प अनिवार्य परीक्षण गर्नुपर्ने व्यवस्था ।',
            'रचनात्मक अविश्वास र २ वर्षे सुरक्षा (धारा १००(४)–(५)): प्रधानमन्त्री नियुक्त भएको पहिलो २ वर्ष अविश्वास प्रस्ताव निषेध तथा वैकल्पिक प्रधानमन्त्रीको नाम अनिवार्य ।',
            'दल त्याग नियन्त्रण र ३% समानुपातिक थ्रेसहोल्ड: साना दलको अनावश्यक बार्गेनिङ र फ्लोर–क्रसिङ रोक्ने कानुनी उपाय ।',
          ],
        },
        {
          heading: '२. अस्थिरता कायम रहनुका कारण र सुधार',
          points: [
            'धारा १००(२) को समर्थन फिर्ता छिद्र: सत्ता साझेदार दलले समर्थन फिर्ता लिएमा ३० दिनभित्र विश्वासको मत लिनैपर्ने बाध्यताले २ वर्षे सुरक्षा निष्प्रभावी हुनु ।',
            'सिद्धान्तहीन गठबन्धन र प्रशासनिक अस्थिरता: चुनावअघि र पछि अवसरवादी गठबन्धन फेरिँदा मन्त्रालयका सचिव र नीतिहरू अस्थिर हुनु ।',
            'सुधार: साझा न्यूनतम कार्यक्रम (CMP) को कार्यान्वयन, राजनीतिक नैतिकता र सरकार फेरिए पनि निजामती सचिवको न्यूनतम कार्यकाल सुरक्षित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'संवैधानिक प्रावधानसँगै राजनीतिक दलहरूको नीतिगत इमानदारी र स्थिर कर्मचारीतन्त्रबाट मात्र दीर्घकालीन सुशासन र विकास सम्भव हुन्छ ।',
    },
    rubric: [
      {
        en: 'Explained Art. 76 ladder, Art. 100 constructive no-confidence/2-year shield, and 3% PR threshold.',
        ne: 'धारा ७६ को सरकार गठन क्रम, धारा १०० को २ वर्षे सुरक्षा/रचनात्मक अविश्वास र ३% थ्रेसहोल्ड उल्लेख गरिएको ।',
      },
      {
        en: 'Identified the Art. 100(2) coalition withdrawal trigger and recommended policy coalitions + tenure stability.',
        ne: 'धारा १००(२) को समर्थन फिर्ता छिद्र औँल्याउँदै नीतिगत गठबन्धन र प्रशासनिक स्थायित्व सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-240',
    paper: 'Paper II: Governance Systems',
    subject: 'Provincial Governance & Structure',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Nepal Parichaya: Federal Structure & Local Governance',
    sourcePath: '/materials/nepal-parichaya-federal-structure.pdf',
    en: {
      title: 'Provincial Governance Architecture: Provincial Head, Chief Minister & Assembly',
      question:
        'Explain the constitutional relationship among the Provincial Head (Pradesh Pramukh), Chief Minister, and Provincial Assembly under Parts 13–14, and assess why provincial tier legitimacy remains debated.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'As the intermediate meso-tier of Nepal’s federal architecture, the seven Provinces exercise 21 exclusive powers (Schedule 6) and manage regional infrastructure, agriculture, provincial police, and coordination with local governments.',
      sections: [
        {
          heading: '1. Constitutional Institutional Balance (Parts 13–14)',
          points: [
            'Provincial Head (Art. 163–166): Appointed by the President for 5 years as the Federation’s representative and constitutional head of the province, exercising functions on the advice of the Provincial Council of Ministers.',
            'Chief Minister & Assembly (Art. 168 & 175): Executive power rests with the Chief Minister-led Council (capped at 20% of Assembly size), accountable to a unicameral Provincial Assembly (60% FPTP, 40% PR).',
          ],
        },
        {
          heading: '2. Strengthening Provincial Relevance & Legitimacy',
          points: [
            'Address bottlenecks: Curb frequent cabinet splits, stop central party micromanagement of provincial leadership, and operationalize Provincial Police and Provincial Civil Service.',
            'Focus on meso-level value: Provinces must shift from fragmented local ward-level projects toward multi-palika roads, irrigation, technical universities, and regional health hubs.',
          ],
        },
      ],
      conclusion:
        'Delivering visible regional infrastructure and refraining from excessive ministerial portfolios are key to building citizen ownership of provinces.',
    },
    ne: {
      title: 'प्रदेश शासन संरचना: प्रदेश प्रमुख, मुख्यमन्त्री र प्रदेश सभाको सन्तुलन',
      question:
        'संविधानको भाग १३–१४ बमोजिम प्रदेश प्रमुख, मुख्यमन्त्री र प्रदेश सभाबीचको संवैधानिक सम्बन्ध स्पष्ट पार्दै प्रदेश तहको औचित्य र जनविश्वास अभिवृद्धिका उपायहरू चर्चा गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'संघीय संरचनाको मध्यम तहका रूपमा रहेका सात प्रदेशहरूले अनुसूची ६ का २१ एकल अधिकार र साझा अधिकारमार्फत क्षेत्रीय विकास र स्थानीय तहसँगको समन्वयमा भूमिका खेल्दछन् ।',
      sections: [
        {
          heading: '१. संवैधानिक सम्बन्ध (भाग १३–१४)',
          points: [
            'प्रदेश प्रमुख (धारा १६३): राष्ट्रपतिबाट ५ वर्षका लागि नियुक्त संघको प्रतिनिधि तथा प्रदेशको संवैधानिक प्रमुख; प्रदेश मन्त्रिपरिषद्को सिफारिसमा कार्य सम्पादन ।',
            'मुख्यमन्त्री र प्रदेश सभा (धारा १६८ र १७५): एकसदनात्मक प्रदेश सभा (६०% प्रत्यक्ष, ४०% समानुपातिक) प्रति उत्तरदायी मुख्यमन्त्री नेतृत्वको मन्त्रिपरिषद् (सभाको २०% भित्र सीमित) ।',
          ],
        },
        {
          heading: '२. प्रदेश तहको प्रभावकारिता अभिवृद्धि',
          points: [
            'प्रशासनिक स्वायत्तता: प्रदेश प्रहरी र प्रदेश निजामती सेवाको पूर्ण कार्यान्वयन तथा केन्द्रीय हस्तक्षेपबाट प्रादेशिक नेतृत्वलाई मुक्त राख्ने ।',
            'मझौला विकासमा केन्द्रित: स्थानीय वडास्तरका साना योजनाभन्दा बहु–पालिका जोड्ने सडक, सिँचाइ, प्रादेशिक अस्पताल र विश्वविद्यालयमा लगानी केन्द्रित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सत्ता राजनीतिको सट्टा प्रादेशिक स्तरका ठूला पूर्वाधार र सेवा प्रवाहमा नतिजा देखाउन सकेमा मात्र प्रदेश तहप्रतिको जनविश्वास सुदृढ हुन्छ ।',
    },
    rubric: [
      {
        en: 'Explained Provincial Head (5-yr Presidential appointee), Chief Minister (20% cabinet cap), and 60/40 unicameral Assembly.',
        ne: 'प्रदेश प्रमुख, मुख्यमन्त्री (२०% मन्त्री सीमा) र ६०/४० एकसदनात्मक प्रदेश सभाको सम्बन्ध स्पष्ट पारिएको ।',
      },
      {
        en: 'Recommended shifting provincial budgets toward meso-infrastructure and finalizing police/service adjustment.',
        ne: 'साना टुक्रे योजना त्यागी मझौला पूर्वाधार र प्रहरी/कर्मचारी समायोजनमा जोड दिइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-241',
    paper: 'Paper II: Governance Systems',
    subject: 'District Coordination Committee',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Local Government Operation Act, 2074 — Core PSC Provisions',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'District Coordination Committee (DCC): Mandate, Gaps & Future Role',
      question:
        'Analyze the constitutional mandate (Article 220) and LGOA 2074 functions of the District Coordination Committee (DCC), examine why it is often viewed as an underpowered tier, and propose practical ways to optimize its coordinating utility.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Replacing the executive District Development Committees (DDCs) of the pre-2072 unitary era, Article 220 of the Constitution established 77 District Assemblies and 9-member District Coordination Committees (DCCs) solely as coordinating and monitoring organs.',
      sections: [
        {
          heading: '1. Constitutional & Statutory Mandate (Art. 220 & LGOA Sec. 92)',
          points: [
            'Non-executive coordination: Coordinates among rural/urban municipalities inside the district and monitors federal, provincial, and NGO development projects.',
            'Inter-palika resource facilitation: Resolves boundary/resource disputes across local governments, monitors mines/aggregates (riverbed extraction), and coordinates disaster/capacity support.',
          ],
        },
        {
          heading: '2. Operational Weaknesses & Optimization Reforms',
          points: [
            'Authority-accountability mismatch: DCCs lack direct taxation, project execution budgets, or coercive enforcement powers to compel compliance from elected mayors/chairpersons.',
            'Structural duplication: With Provincial Coordination Councils and DAO/Chief District Officer offices operating simultaneously, DCCs often sit idle with sparse staff.',
            'Reforms: Empower DCCs formally as credible third-party monitoring & data-aggregation arms for Provincial Governments (audit follow-up, riverbed/Chure compliance, inter-palika solid-waste & ambulance pooling) or clarify functional alignment with Provincial Planning Commissions.',
          ],
        },
      ],
      conclusion:
        'Rather than restoring executive district power that would undercut municipal autonomy, equipping DCCs with technical monitoring and inter-palika service-pooling mandates maximizes constitutional harmony.',
    },
    ne: {
      title: 'जिल्ला समन्वय समिति (DCC): संवैधानिक क्षेत्राधिकार, चुनौती र सुधार',
      question:
        'संविधानको धारा २२० र स्थानीय सरकार सञ्चालन ऐन, २०७४ बमोजिम जिल्ला समन्वय समिति (DCC) को भूमिका विश्लेषण गर्दै यसलाई प्रभावकारी समन्वय र अनुगमन एकाइ बनाउने व्यावहारिक उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'विगतको कार्यकारी जिल्ला विकास समितिको सट्टा संविधानको धारा २२० ले ७७ जिल्लामा जिल्ला सभा र ९ सदस्यीय जिल्ला समन्वय समिति (DCC) लाई पालिकाहरूबीच समन्वय र अनुगमन गर्ने गैर–कार्यकारी निकायका रूपमा स्थापना गरेको छ ।',
      sections: [
        {
          heading: '१. धारा २२० र ऐन दफा ९२ बमोजिमको भूमिका',
          points: [
            'समन्वय र अनुगमन: जिल्लाभित्रका गाउँपालिका/नगरपालिका बीच समन्वय गर्ने तथा संघ, प्रदेश र गैरसरकारी संस्थाबाट सञ्चालित विकास योजनाको अनुगमन गर्ने ।',
            'प्राकृतिक स्रोत र सन्तुलन: नदीजन्य पदार्थ (ढुङ्गा, गिट्टी, बालुवा) उत्खनन अनुगमन, अन्तर–पालिका विवाद सहजीकरण र विपद् समन्वय ।',
          ],
        },
        {
          heading: '२. विद्यमान कमजोरी र भूमिका सवलीकरणका उपाय',
          points: [
            'कार्यकारी अधिकार र बजेट अभाव: प्रत्यक्ष कर, योजना कार्यान्वयन वा निर्वाचित प्रमुखलाई निर्देशन बाध्यकारी बनाउने अधिकार नहुँदा अनुगमन औपचारिकतामा सीमित रहनु ।',
            'सुधारका उपाय: स्थानीय स्वायत्ततामा हस्तक्षेप नगरी DCC लाई प्रदेश योजना आयोग र वित्त आयोगको प्राविधिक अनुगमन तथा तथ्याङ्क एकाइ बनाउने, अन्तर–पालिका साझा सेवा (फोहोर व्यवस्थापन, दमकल, एम्बुलेन्स) को संयोजन जिम्मा दिने ।',
          ],
        },
      ],
      conclusion:
        'जिल्ला समन्वय समितिलाई कार्यकारी निकाय होइन, तथ्यमा आधारित प्राविधिक अनुगमन र अन्तर–पालिका साझा सेवा संयोजकका रूपमा सुदृढ गर्नु नै व्यावहारिक विकल्प हो ।',
    },
    rubric: [
      {
        en: 'Accurately described Art. 220 (9-member DCC, non-executive coordination/monitoring under LGOA Sec. 92).',
        ne: 'धारा २२० र दफा ९२ को ९ सदस्यीय गैर–कार्यकारी समन्वय र अनुगमन भूमिका स्पष्ट पारिएको ।',
      },
      {
        en: 'Analyzed lack of coercive teeth/duplication and proposed non-intrusive technical monitoring & inter-palika pooling.',
        ne: 'बजेट/कारबाही अधिकार अभाव विश्लेषण गरी प्राविधिक अनुगमन र अन्तर–पालिका साझा सेवा संयोजन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-242',
    paper: 'Paper II: Governance Systems',
    subject: 'Local Justice & ADR',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Local Government Operation Act, 2074 — Core PSC Provisions',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Local Judicial Committees & Mediation (LGOA Sec. 47) as Grassroots ADR',
      question:
        'Differentiate between the adjudicative jurisdiction (Section 47(1)) and mediation-only jurisdiction (Section 47(2)) of a Local Judicial Committee under LGOA 2074, and suggest measures to strengthen Alternative Dispute Resolution (ADR) at the ward level.',
      marksAllocation: '3 + 2 = 5 Marks',
      introduction:
        'Article 217 of the Constitution establishes a 3-member Judicial Committee chaired by the Deputy Mayor/Vice-Chairperson in each of Nepal’s 753 local governments to bring affordable, restorative justice directly to citizens.',
      sections: [
        {
          heading: '1. Dual Statutory Jurisdiction (LGOA Section 47)',
          points: [
            'Adjudicative disputes (Sec. 47(1) — 13 matters): Committee can directly decide boundary/irrigation canal disputes, crop damage, wages, shelter/maintenance for elders, and minor nuisance (appealable to District Court within 35 days).',
            'Mediation-only disputes (Sec. 47(2) — 11 matters): Covers land boundary/encroachment (other than public land), minor assault (max 1-year jail), divorce/conjugal conflict, and defamation—where the committee facilitates compromise via Ward Mediation Centers rather than issuing coercive verdicts.',
          ],
        },
        {
          heading: '2. Strengthening Grassroots ADR',
          points: [
            'Deploy trained Legal Officers (Law Graduates) at every palika, expand certified community mediators across all 6,743 wards, and digitize case registers while ensuring strict neutrality free from political pressure.',
          ],
        },
      ],
      conclusion:
        'Empowered ward mediation centers reduce formal court congestion while preserving social harmony in local communities.',
    },
    ne: {
      title: 'स्थानीय न्यायिक समिति र मेलमिलाप प्रणाली (ऐन दफा ४७)',
      question:
        'स्थानीय सरकार सञ्चालन ऐन, २०७४ को दफा ४७(१) बमोजिमको निरूपण अधिकार र दफा ४७(२) बमोजिमको मेलमिलाप मात्र गर्नसक्ने क्षेत्राधिकारबीच भेद स्पष्ट पार्दै वडास्तरमा वैकल्पिक विवाद समाधान (ADR) बलियो बनाउने उपाय उल्लेख गर्नुहोस् ।',
      marksAllocation: '३ + २ = ५ अङ्क',
      introduction:
        'संविधानको धारा २१७ अनुसार उपप्रमुख/उपाध्यक्षको संयोजकत्वमा ७५३ वटै स्थानीय तहमा गठित ३ सदस्यीय न्यायिक समितिले गाउँघरमै सहज र मेलमिलापमुखी न्याय सेवा उपलब्ध गराउँदछ ।',
      sections: [
        {
          heading: '१. दफा ४७ का दुई भिन्न क्षेत्राधिकार',
          points: [
            'निर्णय (निरूपण) गर्नसक्ने विवाद — दफा ४७(१) (१३ विषय): आलीधुर, बाँध/कुलो, बाली नोक्सानी, ज्याला मजदुरी, ज्येष्ठ नागरिक पालनपोषण आदिमा निर्णय सुनाउने (जिल्ला अदालतमा ३५ दिनभित्र पुनरावेदन लाग्ने) ।',
            'मेलमिलापबाट मात्र टुङ्ग्याउने — दफा ४७(२) (११ विषय): सँधियार जग्गा विवाद, १ वर्षसम्म कैद हुने कुटपिट, गाली बेइज्जती, पारिवारिक/सम्बन्ध विच्छेद विवादमा निर्णय नसुनाई मेलमिलाप केन्द्रमार्फत सहमति गराउने ।',
          ],
        },
        {
          heading: '२. वडा मेलमिलाप (ADR) सुदृढीकरण',
          points: [
            'सबै पालिकामा कानुन अधिकृत र ६,७४३ वटै वडामा तालिमप्राप्त मेलमिलापकर्ता परिचालन, डिजिटल अभिलेख र राजनीतिक पूर्वाग्रहरहित निष्पक्षता सुनिश्चित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'प्रशिक्षित मेलमिलापकर्ता र कानुनी सहजीकरणले अदालतको बोझ घटाई स्थानीय सामाजिक सद्भाव जोगाउँदछ ।',
    },
    rubric: [
      {
        en: 'Distinguished Sec. 47(1) (13 adjudicative matters + 35-day District Court appeal) from Sec. 47(2) (11 mediation-only matters).',
        ne: 'दफा ४७(१) का १३ निर्णय र दफा ४७(२) का ११ मेलमिलाप विवाद तथा ३५ दिने पुनरावेदन स्पष्ट छुट्याइएको ।',
      },
      {
        en: 'Recommended legal officers, certified ward mediators, and political neutrality safeguards.',
        ne: 'कानुन अधिकृत, वडा मेलमिलापकर्ता तालिम र निष्पक्षताका उपाय समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-243',
    paper: 'Paper II: Governance Systems',
    subject: 'Public Policy Execution',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'PSC Gazetted Third Class (Section Officer) Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Public Policy Implementation Gaps in Nepal: Structural & Behavioral Remedies',
      question:
        'Nepal often produces globally admired policy frameworks on paper, yet struggles in street-level delivery. Using policy-implementation theory, analyze why public policies falter during execution in Nepal and propose an actionable delivery framework.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'As Pressman and Wildavsky famously demonstrated, the "implementation gap" arises when ambitious national goals collide with fragmented agencies, unfunded mandates, and weak frontline discretion.',
      sections: [
        {
          heading: '1. Why Sound Policies Falter in Nepal’s Execution Chain',
          points: [
            'Top-down copy-paste design: Policies drafted in Singh Durbar without street-level bureaucrat or beneficiary consultation lack local contextual fit.',
            'Unfunded mandates & budget fragmentation: Acts and five-year strategies rarely include realistic fiscal costing or MTEF allocation.',
            'Institutional turnover & multi-agency veto points: Rapid secretary/project-chief transfers and inter-ministerial turf wars (Forest vs. Energy vs. Finance) stall clearances.',
            'Weak M&E feedback loop: Monitoring tracks financial expenditure percentages rather than real citizen impact or post-implementation audits.',
          ],
        },
        {
          heading: '2. Actionable Policy Delivery Reform',
          points: [
            'Mandatory Regulatory Impact Assessment (RIA): Screen every draft bill and policy for fiscal cost, administrative capacity, and subnational readiness prior to Cabinet approval.',
            'Backward-mapping & local co-design: Involve provincial/local officers and citizen groups before finalizing execution directives.',
            'Delivery Units & outcome KPIs: Establish time-bound Prime Minister/Chief Minister Delivery Dashboards linking annual release tranches directly to verified outcome milestones.',
          ],
        },
      ],
      conclusion:
        'Closing Nepal’s implementation gap demands realistic pre-approval RIA costing, stable leadership, and backward-mapped local ownership.',
    },
    ne: {
      title: 'नेपालमा सार्वजनिक नीति कार्यान्वयन खाडल (Implementation Gap): कारण र समाधान',
      question:
        'नेपालमा कागजमा उत्कृष्ट नीतिहरू बन्ने तर तल्लो तहमा कार्यान्वयन कमजोर हुने समस्या किन देखिन्छ ? नीति कार्यान्वयनका अवरोधहरू विश्लेषण गर्दै नतिजामुखी नीति वितरण ढाँचा सुझाउनुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'कागजमा आकर्षक लक्ष्य राखिए पनि कमजोर संस्थागत समन्वय, लागत अनुमानको अभाव र अग्रपङ्क्तिको क्षमता कमीले गर्दा नीति कार्यान्वयन खाडल (Implementation Gap) सिर्जना हुन्छ ।',
      sections: [
        {
          heading: '१. नीति कार्यान्वयन कमजोर हुनाका कारणहरू',
          points: [
            'माथिबाट थोपरिने र नक्कलमुखी नीति: अग्रपङ्क्तिका कर्मचारी र सरोकारवालाको परामर्शबिना सिंहदरबारमा बनाइएका नीतिको स्थानीय सान्दर्भिकता नहुनु ।',
            'बजेट र लागत विच्छेदन (Unfunded Mandates): आवश्यक स्रोत, जनशक्ति र MTEF को जोहो नगरी महत्त्वाकाङ्क्षी नीति घोषणा गरिनु ।',
            'अन्तर–निकाय द्वन्द्व र सरुवा अस्थिरता: वन, अर्थ र भौतिक मन्त्रालयबीच समन्वय अभाव तथा आयोजना प्रमुखको छिटो–छिटो सरुवा ।',
            'नतिजा होइन खर्च केन्द्रित अनुगमन: भौतिक प्रभावभन्दा वित्तीय खर्च प्रतिशत मात्र हेर्ने कमजोर मूल्याङ्कन प्रणाली ।',
          ],
        },
        {
          heading: '२. प्रभावकारी नीति कार्यान्वयनका उपाय',
          points: [
            'अनिवार्य नियमनकारी प्रभाव मूल्याङ्कन (RIA): नीति र विधेयक स्वीकृत गर्नुअघि नै लागत, जनशक्ति र कार्यान्वयन क्षमताको परीक्षण गर्ने ।',
            'तल्लो तहको सह–निर्माण (Backward Mapping): स्थानीय तथा प्रदेश कार्यान्वयनकर्ताको सहभागितामा कार्यविधि तयार गर्ने ।',
            'डेलिभरी युनिट र नतिजामूलक अनुगमन: ड्यासबोर्ड र समयबद्ध माइलस्टोनका आधारमा बजेट निकासा र नेतृत्व मूल्याङ्कन जोड्ने ।',
          ],
        },
      ],
      conclusion:
        'यथार्थपरक लागत अनुमान (RIA), अन्तर–मन्त्रालय समन्वय र स्थानीय अपनत्वमार्फत मात्र कागजी नीतिलाई नागरिकको जीवनमा रूपान्तरण गर्न सकिन्छ ।',
    },
    rubric: [
      {
        en: 'Diagnosed top-down design, unfunded mandates, inter-agency clearance bottlenecks, and turnover.',
        ne: 'माथिबाट थोपरिने नीति, बजेटविहीन घोषणा, अन्तर–निकाय अवरोध र सरुवा अस्थिरता विश्लेषण गरिएको ।',
      },
      {
        en: 'Proposed RIA screening, backward-mapping with street-level staff, and outcome-linked delivery tracking.',
        ne: 'अनिवार्य RIA, तल्लो तहको सह–निर्माण र नतिजामूलक डेलिभरी अनुगमन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-244',
    paper: 'Paper II: Governance Systems',
    subject: 'Regulatory Governance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Good Governance (Management & Operation) Act, 2064',
    sourcePath: '/materials/good-governance-act-2064.pdf',
    en: {
      title: 'Independent Regulatory Agencies (NRB, NTA, CAAN, SEBON): Autonomy vs. Capture',
      question:
        'Why does modern governance rely on independent sector regulators such as Nepal Rastra Bank, Nepal Telecommunications Authority, and CAAN, and how can Nepal prevent regulatory capture while ensuring parliamentary accountability?',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'As the state transitions from direct service producer to market referee, specialized regulatory agencies protect consumers, ensure fair competition, and safeguard financial or aviation safety.',
      sections: [
        {
          heading: '1. Rationale for Independent Regulators',
          points: [
            'Technical expertise & policy credibility: Monetary stability (NRB), telecom spectrum/interconnection (NTA), securities oversight (SEBON), and aviation safety (CAAN) require insulation from short-term electoral cycles.',
            'Avoiding State Conflict of Interest: Especially where state enterprises (NTC, Nepal Airlines, RBB) compete with private firms, regulators must be institutionally separated from line-ministry operators.',
          ],
        },
        {
          heading: '2. Preventing Capture & Ensuring Accountability',
          points: [
            'Curbing regulatory capture & dual-hatting: Split operator vs. regulator roles (e.g., unbundling CAAN’s service-provision and safety-regulation wings), enforce strict cooling-off rules, and require transparent appointment committees.',
            'Accountability mechanisms: Mandate annual parliamentary committee scrutiny, reasoned rule-making with public consultation, and judicial review of licensing penalties.',
          ],
        },
      ],
      conclusion:
        'Separating operator-regulator conflicts and pairing board independence with parliamentary transparency builds investor confidence and consumer safety.',
    },
    ne: {
      title: 'स्वतन्त्र नियामक निकायहरू (NRB, NTA, CAAN, SEBON): स्वायत्तता र जवाफदेहिता',
      question:
        'आधुनिक शासन प्रणालीमा नेपाल राष्ट्र बैङ्क, दूरसञ्चार प्राधिकरण र नागरिक उड्डयन प्राधिकरणजस्ता स्वतन्त्र नियामक निकायको आवश्यकता किन पर्दछ ? नियामक कब्जा (Regulatory Capture) रोक्दै तिनलाई संसद्प्रति कसरी उत्तरदायी बनाउने ?',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'राज्य प्रत्यक्ष उत्पादकबाट बजारको निष्पक्ष रेफ्री बन्दै जाँदा उपभोक्ता संरक्षण, स्वच्छ प्रतिस्पर्धा र वित्तीय वा हवाई सुरक्षाका लागि प्राविधिक रूपमा स्वायत्त नियामक निकायहरू अपरिहार्य हुन्छन् ।',
      sections: [
        {
          heading: '१. स्वतन्त्र नियामक निकायको आवश्यकता',
          points: [
            'प्राविधिक विशेषज्ञता र नीतिगत विश्वसनीयता: मौद्रिक नीति (NRB), स्पेक्ट्रम/टेलिकम (NTA), पुँजी बजार (SEBON) र उड्डयन सुरक्षा (CAAN) लाई अल्पकालीन राजनीतिक दबाबबाट जोगाउनु ।',
            'स्वार्थको द्वन्द्व अन्त्य: सरकारी संस्थानहरू (NTC, NAC) र निजी क्षेत्रबीच निष्पक्ष प्रतिस्पर्धा कायम गर्न मन्त्रालयको सञ्चालन र नियमन भूमिका अलग राख्न ।',
          ],
        },
        {
          heading: '२. नियामक कब्जा नियन्त्रण र जवाफदेहिता',
          points: [
            'सेवाप्रदायक र नियामक पृथकीकरण: CAAN को विमानस्थल सञ्चालन र सुरक्षा नियमन भूमिका अलग गर्ने, तथा नियामक पदाधिकारीमाथि कुलिङ–अफ र निष्पक्ष नियुक्ति मापदण्ड लागू गर्ने ।',
            'जवाफदेहिता: संसदीय समितिमा वार्षिक कार्यसम्पादन समीक्षा, नियम बनाउँदा सार्वजनिक परामर्श र निर्णयउपर न्यायिक पुनरावलोकन सुनिश्चित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'सञ्चालन र नियमन भूमिकाको स्पष्ट विभाजन तथा संसदीय पारदर्शिताले मात्र नियामक निकायहरूलाई निष्पक्ष र भरोसालाग्दो बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Explained technical expertise, credibility, and public-private competition neutrality reasons.',
        ne: 'प्राविधिक दक्षता, नीतिगत विश्वसनीयता र निष्पक्ष प्रतिस्पर्धाका लागि नियामकको औचित्य उल्लेख गरिएको ।',
      },
      {
        en: 'Addressed operator-regulator unbundling (CAAN example), cooling-off rules, and parliamentary oversight.',
        ne: 'सेवाप्रदायक–नियामक पृथकीकरण (CAAN उदाहरण), कुलिङ–अफ र संसदीय जवाफदेहिता समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-245',
    paper: 'Paper II: Governance Systems',
    subject: 'Affirmative Action & Civil Service Inclusion',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Civil Service Act, 2049 (1993) — Core Provisions',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: '45% Civil Service Reservation (2064 Amendment): Outcomes, Debates & Way Forward',
      question:
        'Assess the socio-administrative impact of the 45% inclusive quota policy introduced by the Second Amendment (2064 BS) to the Civil Service Act 2049, and evaluate proposals regarding periodic review, target-group refinement, and capability building.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Operationalizing constitutional social justice, the 2064 BS Second Amendment to Section 7(7) of the Civil Service Act reserves 45% of open-competition vacancies (treating 45% as 100%) for Women (33%), Indigenous Nationalities (27%), Madhesi (22%), Dalit (9%), Differently-Abled (5%), and Backward Regions (4%).',
      sections: [
        {
          heading: '1. Achievements & Emerging Policy Debates',
          points: [
            'Transformative diversity gain: Tens of thousands of women and underrepresented communities entered public service, dramatically improving frontline cultural empathy, maternal-language service delivery, and symbolic legitimacy of the state.',
            'Intra-group concentration & merit debates: Critics and the National Inclusion Commission note disproportionate capture by urban elites within quota groups ("creamy layer"), multiple repeated use by the same individual across promotions, and under-representation of ultra-marginalized sub-castes and Chepang/Musahar communities.',
          ],
        },
        {
          heading: '2. Next-Generation Inclusion Reforms',
          points: [
            'Once-in-a-career cap & creamy-layer refinement: Restrict affirmative-action reservation to entry-level recruitment (or once per candidate’s career) while shifting to a needs-plus-identity vulnerability index.',
            'Pre-entry capability empowerment: Expand free provincial PSC preparation coaching, hostel scholarships, and vernacular study materials in backward/Dalit/rural belts so candidates compete robustly in both open and inclusive streams.',
            'Mandatory 10-year data audit: Publish caste-, gender-, and region-disaggregated retention and leadership-tier promotion statistics regularly.',
          ],
        },
      ],
      conclusion:
        'Refining reservation through once-in-a-career rules, poverty-adjusted targeting, and grassroots academic preparation preserves meritocracy while fulfilling social justice for the truly marginalized.',
    },
    ne: {
      title: 'निजामती सेवामा ४५% समावेशी आरक्षण: उपलब्धि, बहस र परिमार्जनको दिशा',
      question:
        'निजामती सेवा ऐन, २०४९ को दोस्रो संशोधन (२०६४) ले लागू गरेको ४५ प्रतिशत समावेशी आरक्षण नीतिको प्रभाव मूल्याङ्कन गर्दै लक्षित वर्गको वास्तविक उत्थान, पुनरावलोकन र क्षमता अभिवृद्धिसम्बन्धी सुधारका उपायहरू विश्लेषण गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'राज्य संरचनामा सीमान्तकृत समुदायको प्रतिनिधित्व सुनिश्चित गर्न निजामती सेवा ऐन, २०४९ को दफा ७(७) मा खुला प्रतियोगिताको ४५ प्रतिशत पदलाई शतप्रतिशत मानी महिला (३३%), आदिवासी जनजाति (२७%), मधेसी (२२%), दलित (९%), अपाङ्गता (५%) र पिछडिएको क्षेत्र (४%) का लागि आरक्षण गरिएको छ ।',
      sections: [
        {
          heading: '१. उपलब्धि र उठेका नीतिगत बहसहरू',
          points: [
            'प्रशासनिक विविधतामा फड्को: हजारौँ महिला र सीमान्तकृत समुदायका नागरिक प्रशासनमा प्रवेश भई मातृभाषा र सांस्कृतिक संवेदनशीलतासहितको सेवा प्रवाहमा सुधार आएको छ ।',
            'पहुँचवालाको वर्चस्व (Creamy Layer) बहस: एउटै लक्षित समूहभित्र पनि सहरी तथा सम्पन्न वर्गले बारम्बार लाभ लिँदा अति सीमान्तकृत (मुसहर, चेपाङ आदि) पछि परेको तथा एकै व्यक्तिले पटक–पटक आरक्षण प्रयोग गरेको विषयमा बहस उठेको छ ।',
          ],
        },
        {
          heading: '२. आगामी समावेशीकरण सुधारका उपाय',
          points: [
            'सेवा अवधिमा एकपटक र लक्षित सूचकाङ्क: एक व्यक्तिले करिअरमा एकपटक वा प्रवेश तहमा मात्र आरक्षण सुविधा पाउने व्यवस्था तथा पहिचानसँगै आर्थिक–सामाजिक विपन्नता सूचकाङ्क जोड्ने ।',
            'क्षमता अभिवृद्धि र पूर्वतयारी: दुर्गम, दलित र विपन्न विद्यार्थीका लागि निःशुल्क लोक सेवा तयारी कक्षा, छात्रवृत्ति र पुस्तकालय विस्तार गरी खुला प्रतिस्पर्धामा समेत सक्षम बनाउने ।',
            'आवधिक तथ्याङ्कीय पुनरावलोकन: प्रत्येक १० वर्षमा खण्डीकृत तथ्याङ्कका आधारमा आरक्षण सूची अद्यावधिक गर्ने ।',
          ],
        },
      ],
      conclusion:
        'एकपटक मात्र उपयोग, विपन्नमुखी परिमार्जन र गुणस्तरीय पूर्वतयारी तालिमले आरक्षणलाई वास्तविक सीमान्तकृत वर्गसम्म पुर्‍याउँदै प्रशासनिक योग्यता प्रणालीलाई समेत अझ बलियो बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Accurately cited 2064 Amendment Sec. 7(7) 45% breakdown (33/27/22/9/5/4) and diversity impact.',
        ne: '२०६४ को संशोधन दफा ७(७) को ४५% विभाजन (३३/२७/२२/९/५/४) र समावेशी उपलब्धि सही लेखिएको ।',
      },
      {
        en: 'Evaluated creamy-layer/repeat-use concerns and proposed one-time cap, vulnerability targeting, and coaching.',
        ne: 'तरमारा वर्ग/दोहोरिने प्रयोगको समीक्षा गरी एकपटकको सीमा, विपन्न सूचकाङ्क र पूर्वतयारी तालिम सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-246',
    paper: 'Paper II: Governance Systems',
    subject: 'Civil Service Labor Relations',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Civil Service Act, 2049 (1993) — Core Provisions',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Trade Unions in Nepal’s Civil Service: Welfare Protection vs. Politicization',
      question:
        'Evaluate the statutory role of civil service trade unions under Section 53 of the Civil Service Act 2049, contrasting healthy collective welfare advocacy with the governance risks of party-affiliated unionization.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Section 53 of the Civil Service Act 2049 grants non-gazetted civil servants (up to Gazetted Third Class / Section Officer non-office-chief levels) the right to form an Official Trade Union for collective welfare dialogue.',
      sections: [
        {
          heading: '1. Constructive Mandate vs. Partisan Distortion',
          points: [
            'Intended purpose: Safeguard occupational safety, fair allowances, professional training, and non-arbitrary transfers through structured management-staff negotiation.',
            'Distortion in practice: Multiple party-wing unions compete aggressively over transfer patronage, office postings, and disciplinary protection—eroding administrative chain of command and political neutrality.',
          ],
        },
        {
          heading: '2. Balancing Reform Measures',
          points: [
            'Enforce a single non-partisan Official Trade Union (eliminating political party wings inside ministries), limit union eligibility strictly to non-gazetted staff excluding all officer cadres, and prohibit union interference in transfers or procurement.',
          ],
        },
      ],
      conclusion:
        'Confining union activity strictly to a single non-political Official Trade Union focused on welfare preserves both employee rights and Weberian neutrality.',
    },
    ne: {
      title: 'निजामती सेवामा ट्रेड युनियन: पेसागत हकहित बनाम दलीय राजनीतीकरण',
      question:
        'निजामती सेवा ऐन, २०४९ को दफा ५३ बमोजिम ट्रेड युनियनको कानुनी भूमिका मूल्याङ्कन गर्दै दलीय भ्रातृ सङ्गठनका कारण प्रशासनिक तटस्थतामा परेको असर र सुधारका उपाय चर्चा गर्नुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'निजामती सेवा ऐन, २०४९ को दफा ५३ ले कार्यालय प्रमुखबाहेक राजपत्राङ्कित तृतीय श्रेणीसम्मका कर्मचारीलाई पेसागत हकहित संरक्षणका लागि आधिकारिक ट्रेड युनियन गठन गर्ने अधिकार प्रदान गरेको छ ।',
      sections: [
        {
          heading: '१. सकारात्मक उद्देश्य र व्यावहारिक विकृति',
          points: [
            'मूल उद्देश्य: सेवा सुरक्षा, भत्ता, तालिम र कार्यस्थलको मर्यादाका लागि व्यवस्थापनसँग सामूहिक सौदाबाजी गर्नु ।',
            'दलीय हस्तक्षेप: दलैपिच्छेका युनियनले सरुवा, बढुवा र अनुशासन कारबाहीमा अनावश्यक दबाब दिँदा प्रशासनिक आदेश शृङ्खला (Chain of Command) र राजनीतिक तटस्थता कमजोर हुनु ।',
          ],
        },
        {
          heading: '२. सन्तुलन र सुधारका उपाय',
          points: [
            'दलीय भ्रातृ युनियन खारेज गरी केवल एक गैर–राजनीतिक आधिकारिक ट्रेड युनियन मात्र राख्ने, राजपत्रअनङ्कित तहमा सीमित गर्ने र सरुवा/खरिदमा युनियन हस्तक्षेप पूर्ण निषेध गर्ने ।',
          ],
        },
      ],
      conclusion:
        'कर्मचारीको पेसागत हित सुरक्षित राख्दै प्रशासनिक तटस्थता जोगाउन एकल गैर–दलीय ट्रेड युनियन र आचारसंहिताको कडा पालना आवश्यक छ ।',
    },
    rubric: [
      {
        en: 'Cited Civil Service Act Sec. 53 and contrasted welfare collective bargaining with partisan transfer interference.',
        ne: 'दफा ५३ उल्लेख गर्दै पेसागत हकहित र दलीय सरुवा हस्तक्षेपबीचको समस्या स्पष्ट पारिएको ।',
      },
      {
        en: 'Proposed single non-partisan Official Trade Union and strict non-gazetted boundary.',
        ne: 'एकल गैर–दलीय आधिकारिक युनियन र राजपत्रअनङ्कित सीमासम्बन्धी सुधार सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-247',
    paper: 'Paper II: Governance Systems',
    subject: 'Inclusive & Participatory Budgeting',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Local Government Operation Act, 2074 — Core PSC Provisions',
    sourcePath: '/materials/local-government-operation-act-2074.pdf',
    en: {
      title: 'Participatory Budgeting, Gender-Responsive Budgeting (GRB) & Pro-Poor Governance',
      question:
        'Analyze how participatory budgeting (such as Nepal’s 7-step local planning cycle) and Gender-Responsive Budgeting (GRB) democratize public resource allocation, and examine practical barriers that reduce them to token compliance.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Budgets are not neutral accounting ledgers; they express society’s moral and political priorities. Combining participatory citizen budgeting with Gender-Responsive Budgeting (GRB) ensures marginalized women, Dalits, and rural households shape spending decisions.',
      sections: [
        {
          heading: '1. Mechanisms of Participatory & Gender-Responsive Budgeting',
          points: [
            '7-Step Local Planning Cycle (LGOA 2074): Begins at Tole/Basti settlements where women, youth, and excluded groups prioritize community projects before Ward and Palika Assembly endorsement by Ashad 10.',
            'Nepal’s 3-Tier GRB Coding: Categorizes federal/subnational programs into Directly Responsive (>50% benefit to women), Indirectly Responsive (20–50%), and Neutral (<20%), tracking participation, capacity, benefit share, employment, and time-burden reduction.',
          ],
        },
        {
          heading: '2. Tokenism Risks & Deepening Substantive Impact',
          points: [
            'Elite capture & "dozer development": Tole priorities are frequently overwritten behind closed doors by local political coalitions favoring contractors over water, maternal health, or care-economy investments.',
            'Mechanical GRB scoring: Ministries routinely misclassify generic road paving as "Indirectly Gender Responsive" without disaggregating gender outcomes.',
            'Reforms: Lock in transparent digital tracking of Basti-to-Budget traceability on palika portals, audit GRB outcome realization rather than budget-allocation codes, and guarantee binding minimum shares for care-infrastructure and Dalit/ultra-poor livelihoods.',
          ],
        },
      ],
      conclusion:
        'Moving from cosmetic budget coding to citizen-traceable digital tracking empowers excluded populations as co-authors of local development.',
    },
    ne: {
      title: 'सहभागितामूलक र लैङ्गिक उत्तरदायी बजेट (GRB): अभ्यास र सुधार',
      question:
        'नेपालको ७–चरणीय स्थानीय योजना प्रणाली र लैङ्गिक उत्तरदायी बजेट (GRB) ले सार्वजनिक स्रोत वितरणलाई कसरी लोकतान्त्रिक बनाउँदछन् ? व्यवहारमा देखिने औपचारिकतावाद (Tokenism) हटाउने उपायहरूसहित विश्लेषण गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'बजेट केवल हिसाबकिताबको दस्तावेज मात्र होइन, राज्यको प्राथमिकताको ऐना हो । सहभागितामूलक र लैङ्गिक उत्तरदायी बजेटले महिला, दलित र विपन्न नागरिकको आवाजलाई वित्तीय निर्णयसँग जोड्दछन् ।',
      sections: [
        {
          heading: '१. सहभागितामूलक र लैङ्गिक उत्तरदायी बजेटका संयन्त्र',
          points: [
            '७–चरणीय स्थानीय योजना तर्जुमा: टोल/बस्ती तहबाट प्रत्यक्ष नागरिक सहभागितामा योजना छनोट गरी असार १० भित्र सभामा पेस गर्ने कानुनी प्रक्रिया ।',
            'लैङ्गिक उत्तरदायी बजेट (GRB) वर्गीकरण: प्रत्यक्ष उत्तरदायी (>५०% लाभ), अप्रत्यक्ष उत्तरदायी (२०–५०%) र तटस्थ (<२०%) गरी ५ सूचक (सहभागिता, क्षमता, लाभ, रोजगारी, समय–बोझ न्यूनीकरण) का आधारमा मूल्याङ्कन ।',
          ],
        },
        {
          heading: '२. औपचारिकतावादका समस्या र सुधार',
          points: [
            'टोलका योजना काटिने र "डोजर विकास": बस्ती स्तरमा छानिएका खानेपानी/मातृस्वास्थ्यका योजना राजनीतिक भागबन्डामा काटिएर सडकमा मात्र बजेट थुप्रिनु ।',
            'प्राविधिक काइते कोडिङ: सामान्य सडकलाई समेत लैङ्गिक उत्तरदायी देखाएर अङ्क पुर्‍याउने तर नतिजा परीक्षण नगर्ने प्रवृत्ति ।',
            'सुधार: बस्तीदेखि बजेटसम्मको डिजिटल ट्र्याकिङ, GRB को नतिजामा आधारित लैङ्गिक लेखापरीक्षण (Gender Audit) र सीमान्तकृत जीविकोपार्जनमा बाध्यात्मक अंश तोक्ने ।',
          ],
        },
      ],
      conclusion:
        'कागजी कोडिङभन्दा वास्तविक लाभको लैङ्गिक लेखापरीक्षण र बस्ती योजनाको पारदर्शी ट्र्याकिङबाट मात्र समावेशी बजेट सार्थक बन्दछ ।',
    },
    rubric: [
      {
        en: 'Covered LGOA 7-step Tole-to-Assembly budgeting and Nepal’s 3-category/5-indicator GRB architecture.',
        ne: '७–चरणीय बस्ती योजना प्रक्रिया र GRB का ३ वर्ग तथा ५ सूचक स्पष्ट पारिएको ।',
      },
      {
        en: 'Diagnosed elite capture/cosmetic GRB coding and proposed digital traceability + outcome gender audits.',
        ne: 'योजना कटौती र कोडिङ औपचारिकतावाद विश्लेषण गरी डिजिटल ट्र्याकिङ र नतिजा अडिट सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-248',
    paper: 'Paper II: Governance Systems',
    subject: 'Anti-Corruption Safeguards',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Right to Information Act, 2064 (2007)',
    sourcePath: '/materials/right-to-information-act-2064.pdf',
    en: {
      title: 'Whistleblower & Witness Protection in Nepal’s Anti-Corruption Architecture',
      question:
        'Assess existing legal protections for whistleblowers under Nepal’s Right to Information Act 2064 (Section 29) and Prevention of Corruption Act 2059, and explain why a standalone comprehensive Whistleblower Protection Act is needed.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Insider disclosures expose hidden bribery and procurement collusion far faster than external audits. However, civil servants rarely report wrongdoing unless legally shielded from retaliatory transfers, suspension, or physical harm.',
      sections: [
        {
          heading: '1. Existing Legal Provisions & Gaps',
          points: [
            'RTI Act 2064 Sec. 29 & CIAA/Corruption Act: Sec. 29 of RTI obliges employees to report corruption and protects their identity while providing compensation/remedy via the National Information Commission if victimized; CIAA rules also pledge confidentiality.',
            'Key limitations: Protection under RTI Sec. 29 is narrowly buried inside an information statute, lacks criminal penalties against retaliating supervisors, excludes private-sector/NGO whistleblowers, and offers no physical witness-relocation protocols.',
          ],
        },
        {
          heading: '2. Imperatives for Dedicated Legislation',
          points: [
            'Enact an independent Whistleblower & Witness Protection Act featuring encrypted anonymous reporting portals, automatic freeze on retaliatory transfers for 24 months, reverse burden of proof on harassing bosses, and UNCAC Art. 32/33 compliance.',
          ],
        },
      ],
      conclusion:
        'Robust statutory immunity against administrative retaliation turns silent insiders into active defenders of public integrity.',
    },
    ne: {
      title: 'भ्रष्टाचार नियन्त्रणमा सूचनादाता (Whistleblower) र साक्षी संरक्षण',
      question:
        'सूचनाको हक ऐन, २०६४ (दफा २९) र भ्रष्टाचार निवारण प्रणालीमा सूचनादाता संरक्षणका विद्यमान व्यवस्थाको समीक्षा गर्दै पृथक तथा एकीकृत "सूचनादाता र साक्षी संरक्षण ऐन" किन आवश्यक छ ? उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'सरकारी निकायभित्रका गोप्य अनियमितता बाह्य लेखापरीक्षणभन्दा भित्री इमानदार कर्मचारी (Whistleblower) को सूचनाबाट चाँडो उजागर हुन्छन् । तर प्रतिशोधपूर्ण सरुवा वा दमनको डरले कर्मचारीहरू मौन बस्ने गर्दछन् ।',
      sections: [
        {
          heading: '१. विद्यमान कानुनी व्यवस्था र कमजोरी',
          points: [
            'सूचनाको हक ऐन, २०६४ को दफा २९: सार्वजनिक निकायमा हुने भ्रष्टाचारको सूचना दिनुपर्ने दायित्व र सूचनादाताको पहिचान गोप्य राखी हानि भए राष्ट्रिय सूचना आयोगबाट क्षतिपूर्ति दिलाउने व्यवस्था ।',
            'कानुनी अभाव: प्रतिशोध लिने हाकिममाथि कडा फौजदारी दण्ड, निजी क्षेत्रका सूचनादाताको समावेशीकरण र साक्षीको भौतिक सुरक्षा संयन्त्रको अभाव ।',
          ],
        },
        {
          heading: '२. पृथक संरक्षण ऐनको आवश्यकता',
          points: [
            'गोप्य डिजिटल उजुरी पोर्टल, सूचनादातालाई २४ महिनासम्म प्रतिशोधपूर्ण सरुवा/निलम्बनबाट स्वचालित सुरक्षा, साक्षी स्थानान्तरण कोष र UNCAC धारा ३२–३३ अनुकूलको एकीकृत ऐन तर्जुमा गर्ने ।',
          ],
        },
      ],
      conclusion:
        'प्रशासनिक प्रतिशोधविरुद्ध कठोर कानुनी कवच दिन सकेमा मात्र इमानदार कर्मचारी र नागरिकहरू भ्रष्टाचारविरुद्ध निर्धक्क बोल्न सक्दछन् ।',
    },
    rubric: [
      {
        en: 'Accurately cited RTI Act Sec. 29 whistleblower mandate/NIC remedy and its structural gaps.',
        ne: 'सूचनाको हक ऐन दफा २९ को दायित्व/क्षतिपूर्ति र विद्यमान कमजोरी उल्लेख गरिएको ।',
      },
      {
        en: 'Outlined elements of standalone Whistleblower/Witness Protection legislation (anti-retaliation, UNCAC Art. 32–33).',
        ne: 'प्रतिशोध रोकथाम, भौतिक साक्षी सुरक्षा र UNCAC अनुरूप पृथक ऐनका बुँदा समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-249',
    paper: 'Paper II: Governance Systems',
    subject: 'Network & Collaborative Governance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Sixteenth Periodic Plan of Nepal (2081/82–2085/86)',
    sourcePath: '/materials/sixteenth-plan-summary.pdf',
    en: {
      title: 'Public-Private-Community Partnerships (3P) & Civil Society in Governance',
      question:
        'Analyze how Nepal can leverage Public-Private-Community Partnerships (PPP/3P) and Civil Society Organizations (CSOs) to co-produce infrastructure and social services while safeguarding public interest against fiscal and accountability risks.',
      marksAllocation: '5 + 5 = 10 Marks',
      introduction:
        'Modern "New Public Governance" recognizes that the state alone possesses neither sufficient capital nor universal grassroots reach. Nepal’s Constitution (Art. 50(3)) and the Public-Private Partnership and Investment Act 2075 formalize cooperative collaboration across state, market, and community actors.',
      sections: [
        {
          heading: '1. Value of PPP / 3P & Civil Society Co-Production',
          points: [
            'Infrastructure & capital mobilization (PPP): Channels private capital, engineering innovation, and operational efficiency into hydropower, waste-to-energy, urban transport, and IT parks via Viability Gap Funding (VGF) and BOT/BOOT concessions.',
            'Community & CSO strengths: Nepal’s Community Forest User Groups (CFUGs), water user committees, and CSOs deliver cost-effective grassroots stewardship, social audits, and marginalized-group advocacy.',
          ],
        },
        {
          heading: '2. Fiscal Risks, Capture & Regulatory Safeguards',
          points: [
            'Contingent liability & contract asymmetry: Poorly negotiated minimum-revenue guarantees or renegotiation loopholes can burden taxpayers with hidden debt, while elite capture weakens community user groups.',
            'Governance safeguards: Ensure competitive transparent bidding via IBN/PPP centers, enforce public disclosure of concession contracts, cap fiscal contingent liabilities in the budget, and verify CSO accountability via transparent digital registries.',
          ],
        },
      ],
      conclusion:
        'Well-structured 3P contracts and transparent CSO partnerships expand public service reach without surrendering state accountability.',
    },
    ne: {
      title: 'सार्वजनिक–निजी–सामुदायिक साझेदारी (PPP/3P) र नागरिक समाजको भूमिका',
      question:
        'नेपालले पूर्वाधार निर्माण र सामाजिक सेवा प्रवाहमा सार्वजनिक–निजी–सामुदायिक साझेदारी (3P) तथा नागरिक समाजको क्षमता कसरी उपयोग गर्न सक्छ ? सम्भावित वित्तीय र जवाफदेहिताका जोखिम नियन्त्रणका उपायहरूसहित विश्लेषण गर्नुहोस् ।',
      marksAllocation: '५ + ५ = १० अङ्क',
      introduction:
        'आधुनिक नेटवर्क शासन (New Public Governance) मा राज्य एक्लैले पुँजी र सेवा वितरणको भार थेग्न नसक्ने हुँदा सरकार, निजी क्षेत्र र समुदाय/नागरिक समाजबीच सहकार्य अपरिहार्य मानिन्छ । नेपालको संविधान (धारा ५०(३)) र साझेदारी ऐन, २०७५ ले यसको कानुनी आधार तयार गरेको छ ।',
      sections: [
        {
          heading: '१. PPP/3P र नागरिक समाजको सह–उत्पादन महत्त्व',
          points: [
            'पुँजी र प्रविधि परिचालन (PPP): जलविद्युत्, फोहोर प्रशोधन, केबलकार, यातायात र आईटी पार्कजस्ता परियोजनामा निजी लगानी, प्रविधि र दक्षता भित्र्याउने (VGF र BOOT मोडेल) ।',
            'सामुदायिक र नागरिक समाज (CSO) शक्ति: नेपालका सामुदायिक वन उपभोक्ता समूह, सिँचाइ उपभोक्ता समिति र नागरिक समाजले स्थानीय स्वामित्व, सामाजिक परीक्षण र सीमान्तकृतको पैरवीमा महत्त्वपूर्ण योगदान दिन्छन् ।',
          ],
        },
        {
          heading: '२. जोखिम नियन्त्रण र सुशासनका उपाय',
          points: [
            'वित्तीय जोखिम र सम्झौता कमजोरी: अपारदर्शी न्यूनतम राजस्व ग्यारेन्टीले राज्यलाई असीमित दायित्व (Contingent Liability) थोपर्ने र उपभोक्ता समितिमा टाठाबाठाको कब्जा हुने जोखिम ।',
            'सुरक्षा उपाय: लगानी बोर्ड/PPP एकाइमार्फत खुला प्रतिस्पर्धा, सम्झौताको सार्वजनिक प्रकाशन, बजेटमा वित्तीय जोखिम सीमा निर्धारण र उपभोक्ता/नागरिक संस्थाको डिजिटल पारदर्शिता लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'पारदर्शी ठेक्का मापदण्ड र सन्तुलित जोखिम साझेदारीले मात्र PPP र सामुदायिक सहकार्यलाई जनहितकारी र दिगो बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Covered PPP/Investment Act 2075, VGF/BOOT infrastructure leverage, and CFUG/CSO community co-production.',
        ne: 'साझेदारी ऐन २०७५, पूर्वाधारमा निजी पुँजी (VGF/BOOT) र सामुदायिक/नागरिक समाजको भूमिका उल्लेख गरिएको ।',
      },
      {
        en: 'Analyzed contingent fiscal liabilities/elite capture and proposed open-contract disclosure & risk caps.',
        ne: 'वित्तीय दायित्व जोखिम र टाठाबाठाको कब्जा विश्लेषण गरी खुला सम्झौता र जोखिम सीमा सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-250',
    paper: 'Paper II: Governance Systems',
    subject: 'Disaster Governance & Federal Coordination',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Multi-Tier Disaster Governance Coordination Under DRRM Act 2074',
      question:
        'Because Disaster Risk Reduction and Management appears across Federal, Provincial, and Local constitutional schedules, explain the institutional chain established under the DRRM Act 2074 and identify coordination bottlenecks during crises.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Ranked among the most disaster-prone countries globally (earthquakes, floods, GLOFs, landslides), Nepal enacted the Disaster Risk Reduction and Management (DRRM) Act 2074 to replace reactive post-disaster relief with proactive federal risk governance.',
      sections: [
        {
          heading: '1. Four-Tier Institutional Architecture (DRRM Act 2074)',
          points: [
            'National Council (PM-chaired) & Executive Committee (Home Minister-chaired), supported operationally by NDRRMA (National Disaster Risk Reduction & Management Authority).',
            'Subnational arms: Provincial DRRM Committees (CM-chaired), District Disaster Management Committees (CDO-chaired), and Local Disaster Management Committees (Mayor/Chair-led)—marking a legal overlap with Schedule 8 local authority.',
          ],
        },
        {
          heading: '2. Crisis Bottlenecks & Way Forward',
          points: [
            'Clarify CDO vs. Mayor operational command during immediate rescue, pre-position emergency funds/warehouses at palika clusters, empower NDRRMA with unified early-warning telemetry, and shift from relief-only spending to pre-monsoon resilience.',
          ],
        },
      ],
      conclusion:
        'Pre-agreed incident command clarity among NDRRMA, District CDOs, and Local Governments saves critical lives during the "golden 72 hours" of disasters.',
    },
    ne: {
      title: 'विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४ मा तहगत समन्वय',
      question:
        'विपद् व्यवस्थापन तीनै तहको अधिकारसूचीमा रहेको सन्दर्भमा विपद् जोखिम न्यूनीकरण तथा व्यवस्थापन ऐन, २०७४ ले स्थापना गरेको संस्थागत संरचना र सङ्कटको घडीमा देखिने समन्वय समस्याहरू चर्चा गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'भूकम्प, बाढी, पहिरो र हिमताल विस्फोटजस्ता बहु–प्रकोप जोखिममा रहेको नेपालले विपद्पछिको राहतमा मात्र सीमित नभई पूर्वतयारी र जोखिम न्यूनीकरणका लागि विपद् ऐन, २०७४ लागू गरेको छ ।',
      sections: [
        {
          heading: '१. ऐन २०७४ बमोजिमको संस्थागत शृङ्खला',
          points: [
            'केन्द्रीय तह: प्रधानमन्त्रीको अध्यक्षतामा राष्ट्रिय परिषद्, गृहमन्त्रीको अध्यक्षतामा कार्यकारी समिति र प्राविधिक/कार्यकारी निकायका रूपमा NDRRMA ।',
            'प्रदेश, जिल्ला र स्थानीय तह: मुख्यमन्त्रीको नेतृत्वमा प्रदेश समिति, प्रमुख जिल्ला अधिकारी (CDO) को नेतृत्वमा जिल्ला समिति र पालिका प्रमुखको नेतृत्वमा स्थानीय विपद् समिति ।',
          ],
        },
        {
          heading: '२. समन्वय बाधा र सुधारका उपाय',
          points: [
            'जिल्ला समिति (CDO) र स्थानीय तहबीचको कमान्ड अस्पष्टता हटाई स्पष्ट Incident Command प्रणाली लागू गर्ने, पूर्वतयारी कोष र गोदाम घर विस्तार गर्ने र NDRRMA को पूर्वसूचना प्रणाली सबल बनाउने ।',
          ],
        },
      ],
      conclusion:
        'स्पष्ट विपद् कमान्ड शृङ्खला र पूर्वतयारीमुखी लगानीले विपद्को सुरुवाती संवेदनशील घडीमा मानवीय तथा भौतिक क्षति न्यून गर्दछ ।',
    },
    rubric: [
      {
        en: 'Outlined National Council, Executive Committee, NDRRMA, Provincial, District (CDO), and Local committees.',
        ne: 'राष्ट्रिय परिषद्, कार्यकारी समिति, NDRRMA र प्रदेश/जिल्ला/स्थानीय विपद् समिति संरचना उल्लेख गरिएको ।',
      },
      {
        en: 'Diagnosed CDO-Palika command friction and stressed pre-disaster early warning/resilience shifts.',
        ne: 'CDO र पालिका समन्वय विवाद औँल्याई पूर्वसूचना र पूर्वतयारीमा जोड दिइएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-251',
    paper: 'Paper II: Governance Systems',
    subject: 'National Security & Strategic Governance',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Comprehensive National Security, Border Integrity & NSC (Article 266)',
      question:
        'Explain the constitutional architecture of Nepal’s National Security Council (Article 266) and National Security Policy (Article 51(a)), and evaluate emerging non-traditional security threats including border vulnerability, cyber-warfare, and geopolitical balancing.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Modern national security extends well beyond territorial defense to encompass economic, cyber, food, energy, climate, and border security. Article 51(a) and Part 28 (Articles 266–268) establish democratic civilian control over Nepal’s security apparatus.',
      sections: [
        {
          heading: '1. Constitutional Security Governance (Articles 51(a) & 266)',
          points: [
            'National Security Council (Art. 266): Chaired by the Prime Minister with Defense, Home, Foreign Affairs, and Finance Ministers plus the Chief Secretary and Chief of Army Staff (Defense Secretary as Member-Secretary)—formulating security policy and recommending mobilization of the Nepal Army to Cabinet/President.',
            'Four security pillars (Art. 267–268): Nepal Army (territorial sovereignty & disaster response), Nepal Police (internal law/crime), Armed Police Force (border security & riot control), and National Investigation Department (strategic intelligence).',
          ],
        },
        {
          heading: '2. Addressing Non-Traditional & Strategic Challenges',
          points: [
            'Border & open-transit management: Upgrade Armed Police Force Border Outposts (BOPs), digital cross-border monitoring, and scientific boundary maintenance while preserving friendly people-to-people ties.',
            'Cyber & critical infrastructure resilience: Establish national CERT defense for banking, telecom, aviation, and power grids against state/non-state cyberattacks.',
            'Geopolitical & supply-chain diversification: Practice balanced non-aligned diplomacy ("amity with all, enmity with none"), reduce single-corridor fuel/trade vulnerability, and integrate climate/food security into national defense planning.',
          ],
        },
      ],
      conclusion:
        'Civilian-led strategic coordination through the NSC, modernized border/cyber infrastructure, and prudent non-aligned diplomacy anchor Nepal’s comprehensive national security.',
    },
    ne: {
      title: 'समग्र राष्ट्रिय सुरक्षा, सीमा व्यवस्थापन र राष्ट्रिय सुरक्षा परिषद् (धारा २६६)',
      question:
        'संविधानको धारा २६६ बमोजिम राष्ट्रिय सुरक्षा परिषद् र धारा ५१(क) को राष्ट्रिय सुरक्षा नीतिको संरचना स्पष्ट पार्दै सीमा सुरक्षा, साइबर खतरा र भूराजनीतिक सन्तुलनजस्ता समसामयिक गैर–परम्परागत सुरक्षा चुनौतीहरूको मूल्याङ्कन गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'आधुनिक राष्ट्रिय सुरक्षा सैन्य सीमा रक्षामा मात्र सीमित नभई आर्थिक, साइबर, खाद्य, ऊर्जा, जलवायु र कूटनीतिक सुरक्षासँग जोडिएको हुन्छ । संविधानको धारा ५१(क) र भाग २८ (धारा २६६–२६८) ले नागरिक सर्वोच्चतासहितको सुरक्षा प्रणाली स्थापित गरेको छ ।',
      sections: [
        {
          heading: '१. संवैधानिक सुरक्षा संरचना (धारा २६६–२६८)',
          points: [
            'राष्ट्रिय सुरक्षा परिषद् (धारा २६६): प्रधानमन्त्रीको अध्यक्षतामा रक्षा, गृह, परराष्ट्र, अर्थ मन्त्री, मुख्यसचिव र प्रधानसेनापति सदस्य रहने (रक्षा सचिव सदस्य–सचिव); राष्ट्रिय सुरक्षा नीति निर्माण र नेपाली सेना परिचालनको सिफारिस गर्ने ।',
            'चार सुरक्षा अङ्ग: नेपाली सेना (सार्वभौमसत्ता र विपद्), नेपाल प्रहरी (शान्ति सुरक्षा र अपराध अनुसन्धान), सशस्त्र प्रहरी बल (सीमा सुरक्षा र दङ्गा नियन्त्रण) तथा राष्ट्रिय अनुसन्धान विभाग (गुप्तचर सूचना) ।',
          ],
        },
        {
          heading: '२. गैर–परम्परागत र रणनीतिक चुनौतीहरूको सम्बोधन',
          points: [
            'सीमा व्यवस्थापन: सीमा सुरक्षा पोस्ट (BOP) को विस्तार, प्रविधिमैत्री सीमा निगरानी र ऐतिहासिक जनसम्बन्धमा असर नपर्ने गरी वैज्ञानिक अभिलेख र सीमा स्तम्भ संरक्षण ।',
            'साइबर र पूर्वाधार सुरक्षा: बैङ्क, दूरसञ्चार, विद्युत् र सरकारी डाटा प्रणालीको रक्षाका लागि सबल राष्ट्रिय साइबर सुरक्षा केन्द्र (CERT) निर्माण ।',
            'सन्तुलित कूटनीति र आपूर्ति विविधता: पञ्चशील र असंलग्न नीतिअनुसार दुवै छिमेकी र विश्व समुदायसँग सन्तुलन राख्दै ऊर्जा तथा व्यापार आपूर्ति विविधीकरण गर्ने ।',
          ],
        },
      ],
      conclusion:
        'नागरिक नेतृत्वको राष्ट्रिय सुरक्षा परिषद्को सक्रियता, आधुनिक साइबर/सीमा प्रविधि र विवेकपूर्ण परराष्ट्र सन्तुलन नै नेपालको दिगो सुरक्षा कवच हो ।',
    },
    rubric: [
      {
        en: 'Accurately cited Art. 266 NSC composition, civilian army-mobilization oversight, and 4 security agencies.',
        ne: 'धारा २६६ को सुरक्षा परिषद् संरचना, नागरिक नियन्त्रण र चार सुरक्षा निकाय सही उल्लेख गरिएको ।',
      },
      {
        en: 'Analyzed BOP border modernization, critical-infrastructure cyber defense, and balanced non-aligned diplomacy.',
        ne: 'BOP सीमा व्यवस्थापन, साइबर सुरक्षा र सन्तुलित असंलग्न कूटनीति समेटिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-252',
    paper: 'Paper II: Governance Systems',
    subject: 'Administrative Restructuring & Organization',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'PSC Gazetted Third Class (Section Officer) Syllabus',
    sourcePath: '/materials/psc-section-officer-syllabus.pdf',
    en: {
      title: 'Administrative Rightsizing, Span of Control & Eliminating Redundant Agencies',
      question:
        'Using classical organizational principles (Span of Control, Unity of Command, and Organizational & Management [O&M] Survey), evaluate why Nepal’s federal administration struggles to rightsize bloated central ministries and overlapping committees/boards.',
      marksAllocation: '2.5 + 2.5 = 5 Marks',
      introduction:
        'Federalization transferred major operational responsibilities to 7 provinces and 753 local governments, yet central federal bureaucracies, ministries, and ad-hoc boards (Samiti/Parishad) barely shrank—straining recurrent budgets.',
      sections: [
        {
          heading: '1. Organizational Principles vs. Structural Bloat',
          points: [
            'O&M Survey & Rightsizing: Periodic Organization and Management (O&M) surveys should precede every structural expansion; instead, political coalition demands split ministries and retain overlapping district/development boards.',
            'Span of Control & Unity of Command: Excessive vertical hierarchy slows decision-making while parallel project-implementation units blur accountability.',
          ],
        },
        {
          heading: '2. Concrete Restructuring Path',
          points: [
            'Implement Public Expenditure Review Commission / High-Level Administrative Reform Commission recommendations: merge overlapping federal departments, dissolve defunct development boards (Bikas Samitis), cap central ministries strictly within Article 76(9)’s 25-minister ceiling with lean policy wings, and redeploy surplus clerical staff to technical/local service desks.',
          ],
        },
      ],
      conclusion:
        'Disciplined O&M surveys and decisive dissolution of obsolete boards shift public funds from recurrent payroll overhead into capital infrastructure.',
    },
    ne: {
      title: 'प्रशासनिक पुनर्संरचना, O&M सर्वेक्षण र अनावश्यक निकाय खारेजी',
      question:
        'नियन्त्रणको दायरा (Span of Control), आदेशको एकता र सङ्गठन तथा व्यवस्थापन (O&M) सर्वेक्षणका आधारमा संघीयतापछि पनि नेपालको केन्द्रीय प्रशासन छरितो हुन नसक्नुका कारण र पुनर्संरचनाका उपाय उल्लेख गर्नुहोस् ।',
      marksAllocation: '२.५ + २.५ = ५ अङ्क',
      introduction:
        'संघीयताले धेरै कार्यकारी काम प्रदेश र स्थानीय तहमा सारे पनि केन्द्रीय मन्त्रालय, विभाग र विकास समितिहरूको आकार नघट्दा चालु प्रशासनिक खर्च अत्यधिक बढेको छ ।',
      sections: [
        {
          heading: '१. सङ्गठनात्मक सिद्धान्त र प्रशासनिक बोझ',
          points: [
            'O&M सर्वेक्षणको बेवास्ता: वैज्ञानिक सङ्गठन तथा व्यवस्थापन सर्वेक्षण नगरी दलीय भागबन्डा मिलाउन मन्त्रालय फुटाउने र समानान्तर बोर्ड/समिति राख्ने प्रवृत्ति ।',
            'नियन्त्रणको दायरा र आदेशको एकता: अनावश्यक तह र दोहोरो आयोजना एकाइले निर्णय ढिलो बनाउने र जवाफदेहिता छर्ने समस्या ।',
          ],
        },
        {
          heading: '२. छरितो प्रशासनका उपाय',
          points: [
            'सार्वजनिक खर्च पुनरावलोकन तथा उच्चस्तरीय प्रशासन सुधार आयोगका प्रतिवेदन लागू गरी दोहोरो विभाग गाभ्ने, कामविहीन विकास समिति खारेज गर्ने र अनावश्यक दरबन्दी प्राविधिक तथा स्थानीय सेवामा समायोजन गर्ने ।',
          ],
        },
      ],
      conclusion:
        'वस्तुनिष्ठ O&M सर्वेक्षण र अनावश्यक केन्द्रीय संरचना खारेजीले प्रशासनलाई छरितो बनाउँदै चालु खर्च घटाउँदछ ।',
    },
    rubric: [
      {
        en: 'Applied O&M survey, Span of Control, and Unity of Command principles to post-federalism central bloat.',
        ne: 'O&M सर्वेक्षण, नियन्त्रणको दायरा र आदेशको एकतालाई संघीयतापछि केन्द्रीय बोझसँग जोडिएको ।',
      },
      {
        en: 'Recommended merging overlapping departments, dissolving defunct Bikas Samitis, and redeploying staff.',
        ne: 'दोहोरो विभाग गाभ्ने, कामविहीन विकास समिति खारेज गर्ने र दरबन्दी समायोजन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-253',
    paper: 'Paper II: Governance Systems',
    subject: 'Transformative Constitutionalism',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Constitution of Nepal (2072) — Core Articles & Rights',
    sourcePath: '/materials/constitution-of-nepal-2072.pdf',
    en: {
      title: 'Transformative Constitutionalism: Bridging Directive Principles (Part 4) & Reality',
      question:
        'Explain the philosophy of Transformative Constitutionalism embedded in Nepal’s Constitution (2072) and analyze how non-justiciable Directive Principles (Part 4, Articles 49–55) still guide lawmaking, judicial interpretation, and parliamentary accountability.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Unlike purely procedural charters, Nepal’s Constitution (2072) embraces "Transformative Constitutionalism"—seeking to dismantle feudal, patriarchal, and caste hierarchies to build an egalitarian, socialism-oriented democratic republic.',
      sections: [
        {
          heading: '1. Philosophy & Architecture of Transformative Constitutionalism',
          points: [
            'Structural social reform: Combines enforceable Fundamental Rights (Part 3) with affirmative inclusion, secularism, federal decentralization, and anti-discrimination mandates (Arts. 18, 24, 38–42).',
            'State Policies & Principles (Part 4, Arts. 49–55): Charts 13 comprehensive policy directions spanning national unity, inclusive economy, ecological protection, social justice, and non-aligned diplomacy.',
          ],
        },
        {
          heading: '2. Operationalizing Non-Justiciable Part 4 Directives',
          points: [
            'Non-justiciable yet binding (Art. 55): Though courts cannot directly issue writs solely under Part 4 (Art. 55), Article 49 designates them as the fundamental guide for state governance.',
            'Three practical accountability levers: (a) Judicial interpretation—courts read socio-economic Fundamental Rights harmoniously with Part 4 environmental/labor policies; (b) Parliamentary monitoring—Article 53 mandates an annual Part 4 implementation report tabled by the Government before the Federal Parliament (Art. 54 Parliamentary Committee oversight); and (c) Budget alignment—linking MTEF and local plans explicitly to Directive Principle outcomes.',
          ],
        },
      ],
      conclusion:
        'Through harmonious judicial reading, Article 53/54 parliamentary scrutiny, and budget linkage, Directive Principles steer Nepal steadily toward its transformative constitutional promise.',
    },
    ne: {
      title: 'रूपान्तरणकारी संविधानवाद र राज्यका निर्देशक सिद्धान्तको व्यावहारिक कार्यान्वयन',
      question:
        'नेपालको संविधान (२०७२) मा अन्तर्निहित "रूपान्तरणकारी संविधानवाद" को दर्शन स्पष्ट पार्दै अदालतमा प्रश्न उठाउन नसकिने भाग ४ का निर्देशक सिद्धान्त र नीतिहरू (धारा ४९–५५) ले कानुन निर्माण, न्यायिक व्याख्या र संसदीय जवाफदेहितालाई कसरी मार्गदर्शन गर्दछन् ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'नेपालको संविधान (२०७२) केवल शासन प्रक्रियाको नियमावली मात्र होइन, सामन्ती, पितृसत्तात्मक र जातीय विभेद अन्त्य गरी समतामूलक तथा समाजवाद–उन्मुख समाज निर्माण गर्ने "रूपान्तरणकारी संविधानवाद" को दस्तावेज हो ।',
      sections: [
        {
          heading: '१. रूपान्तरणकारी संविधानवाद र भाग ४ को संरचना',
          points: [
            'सामाजिक रूपान्तरणको लक्ष्य: भाग ३ का मौलिक हकसँगै छुवाछूत अन्त्य (धारा २४), समानुपातिक समावेशिता र संघीयतामार्फत संरचनागत विभेदको अन्त्य गर्ने ।',
            '१३ क्षेत्रका राज्य नीतिहरू (धारा ५१): अर्थ, सामाजिक न्याय, वातावरण, परराष्ट्र, कृषि र सुशासनका दीर्घकालीन मार्गदर्शन ।',
          ],
        },
        {
          heading: '२. अदालती निषेधका बाबजुद धारा ४९–५५ को व्यावहारिक प्रभावकारिता',
          points: [
            'संवैधानिक मार्गदर्शन (धारा ४९ र ५५): धारा ५५ ले अदालतमा मुद्दा चलाउन नपाइने भने पनि धारा ४९ ले यिनलाई राज्य सञ्चालनको मुख्य मार्गदर्शक मानेको छ ।',
            'तीन व्यावहारिक संयन्त्र: (क) न्यायिक व्याख्यामा भाग ३ का मौलिक हकसँग जोडेर वातावरण/श्रम हक विस्तार, (ख) धारा ५३ बमोजिम सरकारले संसद्मा बुझाउने वार्षिक कार्यान्वयन प्रतिवेदनमाथि धारा ५४ को संसदीय अनुगमन, र (ग) आवधिक योजना तथा बजेटमा प्रत्यक्ष आबद्धता ।',
          ],
        },
      ],
      conclusion:
        'संसद्को धारा ५३–५४ बमोजिमको नियमित समीक्षा, न्यायिक सामञ्जस्य र बजेटरी प्रतिबद्धताबाट भाग ४ का आदर्शहरू वास्तविक रूपान्तरणमा परिणत हुन्छन् ।',
    },
    rubric: [
      {
        en: 'Defined Transformative Constitutionalism in Nepal’s post-hierarchy social-justice context.',
        ne: 'विभेद अन्त्य र समतामूलक समाज निर्माणसँग जोडेर रूपान्तरणकारी संविधानवाद स्पष्ट पारिएको ।',
      },
      {
        en: 'Explained Art. 55 non-justiciability alongside Art. 49 guidance, harmonious judicial reading, and Art. 53/54 reporting.',
        ne: 'धारा ५५ को सीमा र धारा ४९, ५३/५४ को संसदीय प्रतिवेदन तथा न्यायिक व्याख्या भूमिका उल्लेख गरिएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-254',
    paper: 'Paper II: Governance Systems',
    subject: 'Civil Service Training & Capacity',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 5,
    recommendedMinutes: 9,
    questionType: 'Short Analytical',
    sourceTitle: 'Civil Service Act, 2049 (1993) — Core Provisions',
    sourcePath: '/materials/civil-service-act-2049.pdf',
    en: {
      title: 'Modernizing Civil Service Capacity Building: NASC, LDTA & Continuous Learning',
      question:
        'Assess the current gaps in public-sector training institutions such as NASC and Provincial Training Academies, and recommend reforms to turn civil service training into a continuous competency-building system.',
      marksAllocation: '2 + 3 = 5 Marks',
      introduction:
        'Recruiting top talent through PSC is only half the task; keeping officials agile in digital governance, fiscal law, and policy analytics requires continuous professional development led by the Nepal Administrative Staff College (NASC) and Provincial/Local Development Training Academies (LDTA/PCTAs).',
      sections: [
        {
          heading: '1. Gaps in Current Training Practice',
          points: [
            'Promotion-point chasing: Employees treat short in-service courses purely as a box-ticking formality for promotion marks rather than skill mastery.',
            'Theory-heavy & supply-driven modules: Curricula lag behind modern procurement, AI/digital governance, and municipal budgeting challenges, with weak post-training impact evaluation.',
          ],
        },
        {
          heading: '2. Strategic Training Reforms',
          points: [
            'Conduct Training Needs Assessments (TNA) linked to specific job roles, deliver modular blended e-learning for remote rural palika staff, mandate post-training workplace application projects, and evaluate impact through Kirkpatrick Levels 3–4 behavioral/service metrics.',
          ],
        },
      ],
      conclusion:
        'Role-specific TNA, blended digital courses, and post-training impact audits transform training academies into true engines of administrative capability.',
    },
    ne: {
      title: 'निजामती तालिम र क्षमता विकास (NASC/LDTA): कमजोरी र आधुनिकीकरण',
      question:
        'नेपाल प्रशासनिक प्रशिक्षण प्रतिष्ठान (NASC) लगायत तालिम प्रदायक निकायका विद्यमान कमजोरीहरू औँल्याउँदै निजामती तालिमलाई निरन्तर सक्षमता विकास प्रणालीमा बदल्ने उपायहरू सुझाउनुहोस् ।',
      marksAllocation: '२ + ३ = ५ अङ्क',
      introduction:
        'लोक सेवा आयोगबाट योग्य जनशक्ति छनोट गरिसकेपछि डिजिटल शासन, वित्तीय व्यवस्थापन र नीति विश्लेषणमा दक्ष बनाइराख्न NASC र प्रादेशिक प्रशिक्षण प्रतिष्ठानहरूको निरन्तर तालिम अपरिहार्य हुन्छ ।',
      sections: [
        {
          heading: '१. तालिम प्रणालीका विद्यमान कमजोरी',
          points: [
            'बढुवाको अङ्कमुखी औपचारिकता: सीप सिक्नुभन्दा बढुवाको अङ्क जोड्नका लागि मात्र तालिम लिने प्रवृत्ति ।',
            'प्रयोगात्मक र स्थानीय सान्दर्भिकताको कमी: कार्यक्षेत्रको वास्तविक आवश्यकता (TNA) र तालिमपछिको प्रभाव मूल्याङ्कन (Impact Audit) को अभाव ।',
          ],
        },
        {
          heading: '२. आधुनिकीकरणका उपाय',
          points: [
            'पद र कार्यविवरणअनुसार Training Needs Assessment (TNA), दुर्गम पालिकाका लागि अनलाइन/हाइब्रिड लर्निङ, कार्यस्थल सुधार परियोजना र तालिमपछिको व्यवहारगत मूल्याङ्कन (Kirkpatrick Model) लागू गर्ने ।',
          ],
        },
      ],
      conclusion:
        'आवश्यकतामा आधारित पाठ्यक्रम, डिजिटल तालिम र कार्यसम्पादन मूल्याङ्कनसँगको आबद्धताले मात्र तालिमलाई प्रतिफलयुक्त बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Identified promotion-point chasing and weak TNA/impact evaluation in NASC/subnational training.',
        ne: 'बढुवा अङ्कमुखी प्रवृत्ति र TNA/प्रभाव मूल्याङ्कन अभाव औँल्याइएको ।',
      },
      {
        en: 'Recommended job-linked TNA, blended e-learning for rural staff, and workplace application evaluation.',
        ne: 'TNA, डिजिटल/हाइब्रिड तालिम र कार्यस्थल प्रभाव मूल्याङ्कन सुझाएको ।',
      },
    ],
  },
  {
    id: 'PSC-WR-255',
    paper: 'Paper II: Governance Systems',
    subject: 'Open Government & Public Trust',
    postTarget: 'Section Officer / Nayab Subba',
    marks: 10,
    recommendedMinutes: 18,
    questionType: 'Long Analytical',
    sourceTitle: 'Right to Information Act, 2064 (2007)',
    sourcePath: '/materials/right-to-information-act-2064.pdf',
    en: {
      title: 'Rebuilding Public Trust Through Open Data, Proactive Disclosure & Predictable Governance',
      question:
        'Public trust in governance institutions correlates strongly with transparency and predictability. Analyze how Nepal can transition from reactive secrecy toward Open Government Data (OGD), proactive disclosure, and algorithmic transparency in public administration.',
      marksAllocation: '4 + 6 = 10 Marks',
      introduction:
        'Citizen alienation deepens when public tenders, relief beneficiary lists, and cabinet decisions remain hidden behind bureaucratic walls. Advancing from minimum RTI compliance toward Open Government Data empowers journalists, auditors, and citizens as everyday accountability partners.',
      sections: [
        {
          heading: '1. From Administrative Secrecy to Open Government',
          points: [
            'Legacy secrecy mindset: Despite Article 27 and RTI Act 2064, outdated "Secret" stamping habits and opaque manual records hinder citizen scrutiny.',
            'Value of Open Data: Publishing budgets, procurement contracts (OCDS format), environmental impact clearances, and subsidy registries in machine-readable open formats deters collusion before money is lost.',
          ],
        },
        {
          heading: '2. Roadmap for Open, Predictable Governance in Nepal',
          points: [
            'Standardize Open Contracting & Fiscal Dashboards: Integrate SutRA, LMBIS, and PPMO e-GP portals into a unified public Open Data Portal showing contractor progress, beneficiary criteria, and variation orders in real time.',
            'Enforce Proactive Disclosure Audits (Sec. 5(3) RTI): Rank federal ministries and all 753 palikas annually on 3-monthly proactive disclosures, penalizing non-compliant Information Officers.',
            'Algorithmic & automated service transparency: As Nepal expands digital queues, welfare scoring, and automated tax risk-flagging, publish clear decision criteria and human appeal channels so automated rules never become unaccountable black boxes.',
          ],
        },
      ],
      conclusion:
        'Sunlight in machine-readable budgets, contracts, and automated rules transforms citizens from skeptical bystanders into empowered partners of Nepal’s democratic governance.',
    },
    ne: {
      title: 'खुला सरकारी तथ्याङ्क (Open Data), स्वतः प्रकाशन र जनविश्वास पुनर्निर्माण',
      question:
        'सार्वजनिक निकायमाथिको जनविश्वास पारदर्शिता र पूर्वानुमानयोग्य कार्यप्रणालीमा निर्भर हुन्छ । नेपालको प्रशासनिक गोप्यतामुखी संस्कृतिलाई खुला तथ्याङ्क (Open Data), स्वतः प्रकाशन र पारदर्शी डिजिटल निर्णयतर्फ कसरी रूपान्तरण गर्न सकिन्छ ? विश्लेषण गर्नुहोस् ।',
      marksAllocation: '४ + ६ = १० अङ्क',
      introduction:
        'बजेट, ठेक्कापट्टा, अनुदान सूची र नीतिगत निर्णयहरू अपारदर्शी हुँदा राज्य र नागरिकबीचको विश्वासको खाडल गहिरिन्छ । सूचनाको हकको न्यूनतम पालनाबाट माथि उठेर "खुला सरकार र खुला डेटा" (Open Government Data) अपनाउनु आधुनिक सुशासनको माग हो ।',
      sections: [
        {
          heading: '१. गोप्यतामुखी संस्कृतिबाट खुला सरकारतर्फ',
          points: [
            'पुरानो गोप्यता अभ्यास: धारा २७ र सूचनाको हक ऐन, २०६४ हुँदाहुँदै पनि अनावश्यक "गोप्य" छाप र कागजी अपारदर्शिता कायम रहनु ।',
            'खुला डेटाको लाभ: बजेट, सार्वजनिक खरिद (Open Contracting), वातावरणीय प्रतिवेदन र सामाजिक सुरक्षा लाभग्राही सूची मेसिनले पढ्न मिल्ने ढाँचामा सार्वजनिक गर्दा अनियमितता सुरुमै रोकिन्छ ।',
          ],
        },
        {
          heading: '२. खुला र पूर्वानुमानयोग्य शासनको मार्गचित्र',
          points: [
            'एकीकृत खुला पोर्टल: SuTRA, LMBIS र PPMO को e-GP प्रणालीलाई जोडेर ठेक्काको प्रगति, भेरिएसन र भुक्तानी वास्तविक समयमा सर्वसाधारणले हेर्न मिल्ने बनाउने ।',
            'दफा ५(३) को स्वतः प्रकाशन अडिट: तीन–तीन महिनामा २० बुँदे विवरण अद्यावधिक नगर्ने मन्त्रालय र ७५३ वटै स्थानीय तहको वार्षिक पारदर्शिता मूल्याङ्कन गर्ने ।',
            'स्वचालित प्रणालीमा मानवीय पुनरावलोकन: कर, अनुदान वा डिजिटल लाइन प्रणालीमा प्रयोग हुने सफ्टवेयर मापदण्ड स्पष्ट राखी नागरिकलाई पुनरावलोकनको हक सुरक्षित गर्ने ।',
          ],
        },
      ],
      conclusion:
        'मेसिन–पठनीय बजेट, खुला ठेक्का विवरण र समयबद्ध स्वतः प्रकाशनले राज्य र नागरिकबीचको विश्वासलाई दीर्घकालीन रूपमा मजबुत बनाउँदछ ।',
    },
    rubric: [
      {
        en: 'Contrasted legacy administrative secrecy with Open Government Data (OGD) and Open Contracting transparency.',
        ne: 'परम्परागत गोप्यता संस्कृति र खुला सरकारी डेटा/खुला ठेक्का प्रणालीबीचको रूपान्तरण स्पष्ट पारिएको ।',
      },
      {
        en: 'Proposed SuTRA/LMBIS/e-GP open integration, RTI Sec. 5(3) scoring, and transparent automated rules.',
        ne: 'SuTRA/LMBIS/e-GP एकीकरण, दफा ५(३) स्वतः प्रकाशन अडिट र डिजिटल निर्णय पारदर्शिता सुझाएको ।',
      },
    ],
  },
];
