/* All numbers, chart series and training content for the "My work" page.
   ILLUSTRATIVE (dummy) values are flagged with  illustrative: true.
   To go live with real values: replace the numbers and set illustrative to false.
   While anything shown is illustrative, the page displays "Figures shown are illustrative." */

window.WORK_DATA = {
  why: "I run large health programmes that deliver results, win funding and build people.",

  pillars: [
    {
      id: "delivers",
      tab: "Delivers",
      claim: "I find where a health programme breaks, fix it, and the indicators move.",
      meta: "Program Director, HIV prevention, care & treatment · PEPFAR/CDC-funded · 24+ sites in Kenya, plus a 5-country programme",
      stats: [
        { value: 97, suffix: "%", label: "viral suppression", illustrative: true },
        { value: 98, suffix: "%", label: "recency testing performance", illustrative: true },
        { value: 2000, suffix: "+", label: "new HIV cases found a year", illustrative: true },
        { value: 24, suffix: "+", label: "sites under one performance system", illustrative: true }
      ],
      photos: [],
      details: [
        { h: "What the programme covers", list: ["HIV testing, index testing and recency testing", "Linkage to treatment (ART), continuity of care, viral load monitoring", "PMTCT, TB/HIV, PrEP, advanced HIV disease, cervical cancer screening"] },
        { h: "How I lead it", list: ["Weekly technical-assistance meetings and monthly site visits", "Continuous Quality Improvement on underperforming sites", "Cross-team corrective action: clinical, lab, pharmacy, M&E and community"] },
        { h: "Five countries, one programme", text: "Treatment Literacy Project across Kenya, Zambia, Nigeria, Tanzania and DR Congo: 8 sites, 40+ facilitators, 20,000+ community members a year, run on one playbook adapted to each country." },
        { h: "Research", text: "Co-Investigator on the CASCADE cervical cancer study with Emory University, built into existing HIV care." }
      ]
    },
    {
      id: "grows",
      tab: "Grows the organisation",
      claim: "I write the proposals and reports that bring in funding and keep donors' trust.",
      meta: "Grant proposals · continuation applications · donor reports · conference abstracts",
      stats: [
        { value: 8, prefix: "USD ", suffix: "M+", label: "a year in CDC funding supported", illustrative: true },
        { value: 900, prefix: "EUR ", suffix: "K+", label: "multi-country renewal, sole author", illustrative: true },
        { value: 6, suffix: "", label: "proposals led or co-written", illustrative: true },
        { value: 0, suffix: "", label: "compliance findings in three audits", illustrative: true }
      ],
      photos: [],
      details: [
        { h: "What goes into a winning proposal", list: ["Programme results and field evidence", "Performance data against donor indicators", "A realistic budget and workplan", "Lessons from learning reviews"] }
      ]
    },
    {
      id: "trains",
      tab: "Trains for real",
      claim: "I build interactive training platforms that teach, test and track people, so training changes how they work.",
      meta: "Facilitators in 5 countries · 10 technical colleges · site and regional teams",
      stats: [
        { value: 420, suffix: "+", label: "people trained through the platforms", illustrative: true },
        { value: 34, prefix: "+", suffix: " pts", label: "average score gain, pre- to post-test", illustrative: true },
        { value: 92, suffix: "%", label: "completion rate", illustrative: true },
        { value: 5, suffix: "", label: "countries", illustrative: true }
      ],
      photos: [],
      details: [
        { h: "Training I have delivered", list: ["40+ facilitators and community health workers across 5 countries", "A 12-week gender-based violence course in 10 TVET colleges, with the Nairobi County Ministry of Education", "18 colleagues from 9 departments onboarded to a new reporting system", "Weekly technical assistance that raised adherence to best practice"] }
      ]
    }
  ],

  delivers: {
    cascade: [
      { name: "Find", pct: null, display: "2,000+", unit: "new HIV cases found a year", did: "Targeted, index and recency testing, focused where new infections were being missed." },
      { name: "Link", pct: 95, display: "95%+", unit: "linked to treatment", did: "Every new diagnosis followed up within days, with weekly site reviews." },
      { name: "Monitor", pct: 95, display: "95%+", unit: "viral load coverage", did: "Sample collection and results turnaround tracked site by site." },
      { name: "Suppress", pct: 97, display: "97%+", unit: "viral suppression", did: "Adherence support and treatment optimisation on the weakest sites." }
    ],
    trends: {
      suppression: { label: "Viral suppression", unit: "%", interventionAt: 3, interventionLabel: "CQI starts",
        points: [{ q: "Q1 23", v: 82 }, { q: "Q2 23", v: 83 }, { q: "Q3 23", v: 84 }, { q: "Q4 23", v: 86 }, { q: "Q1 24", v: 90 }, { q: "Q2 24", v: 93 }, { q: "Q3 24", v: 95 }, { q: "Q4 24", v: 97 }] },
      recency: { label: "Recency testing", unit: "%", interventionAt: 2, interventionLabel: "Redesign",
        points: [{ q: "Q1 23", v: 35 }, { q: "Q2 23", v: 38 }, { q: "Q3 23", v: 52 }, { q: "Q4 23", v: 71 }, { q: "Q1 24", v: 84 }, { q: "Q2 24", v: 92 }, { q: "Q3 24", v: 96 }, { q: "Q4 24", v: 98 }] },
      linkage: { label: "Linkage to ART", unit: "%", interventionAt: 2, interventionLabel: "Follow-up system",
        points: [{ q: "Q1 23", v: 84 }, { q: "Q2 23", v: 85 }, { q: "Q3 23", v: 88 }, { q: "Q4 23", v: 91 }, { q: "Q1 24", v: 93 }, { q: "Q2 24", v: 95 }, { q: "Q3 24", v: 96 }, { q: "Q4 24", v: 96 }] },
      vlCoverage: { label: "Viral load coverage", unit: "%", interventionAt: 4, interventionLabel: "Tracking dashboard",
        points: [{ q: "Q1 23", v: 78 }, { q: "Q2 23", v: 80 }, { q: "Q3 23", v: 81 }, { q: "Q4 23", v: 83 }, { q: "Q1 24", v: 89 }, { q: "Q2 24", v: 92 }, { q: "Q3 24", v: 94 }, { q: "Q4 24", v: 95 }] }
    },
    sitesIndicator: "Viral suppression by site",
    sites: [
      { name: "Site A", before: 74, after: 94 }, { name: "Site B", before: 79, after: 96 },
      { name: "Site C", before: 81, after: 97 }, { name: "Site D", before: 85, after: 97 },
      { name: "Site E", before: 70, after: 92 }, { name: "Site F", before: 88, after: 98 }
    ],
    timeSaved: { sites: 26, depts: 9, hours: 4 }
  },

  grows: {
    funding: [
      { year: "2021", amount: 0.6, label: "DREAMS budget managed", outcome: "100% utilised, no audit findings" },
      { year: "2022", amount: 1.1, label: "Multi-country proposal", outcome: "Funded, 5 countries" },
      { year: "2023", amount: 3.4, label: "CDC continuation application", outcome: "Approved" },
      { year: "2024", amount: 5.2, label: "CDC continuation + EUR 900K renewal", outcome: "Both approved" },
      { year: "2025", amount: 8.0, label: "CDC continuation as Program Director", outcome: "Approved" },
      { year: "2026", amount: 8.4, label: "New proposals submitted (UNFPA, rapid response)", outcome: "Under review" }
    ],
    fundingUnit: "USD M a year",
    docs: [
      { type: "Proposal", who: "For a bilateral donor", title: "Keeping adolescents safe: a three-year prevention programme",
        body: [
          ["Problem", "One in three young people in the target counties has experienced violence, and fewer than half know where to report it."],
          ["What we will do", "Life-skills sessions in schools and safe spaces, trained community facilitators, and referral links to health and protection services."],
          ["Why us", "Forty years in the community, existing sites, and a track record of clean audits and on-time delivery."],
          ["Results", "100,000 young people reached; 80% able to name a reporting pathway by year two."]
        ] },
      { type: "Donor report", who: "Quarterly report to CDC", title: "Quarter 3: performance against targets",
        body: [
          ["Headline", "Viral suppression reached 97%, above the 95% target, for the second quarter running."],
          ["Gap", "Linkage dipped at two sites after staff turnover."],
          ["Action", "Peer navigators reassigned; weekly linkage review added until both sites return to target."],
          ["Next quarter", "Scale recency testing to the remaining four sites."]
        ] },
      { type: "Conference abstract", who: "International HIV conference", title: "Fixing recency testing in routine care: a quality-improvement approach",
        body: [
          ["Background", "Recency testing identifies recent infections but is often under-used in routine settings."],
          ["Methods", "Monthly CQI cycles across 24 sites: root-cause review, staff mentoring and a simple tracking dashboard."],
          ["Results", "Performance rose from 35% to 98% in eighteen months."],
          ["Conclusion", "Low-cost quality improvement can bring a new test into routine use quickly."]
        ] }
    ]
  },

  trains: {
    topic: "Bringing patients back into care",
    lesson: {
      title: "Why patients drop out, and how to bring them back",
      points: [
        "Most people who miss an appointment intend to come back. Distance, cost and stigma get in the way.",
        "Contact within 7 days of a missed visit brings back far more people than waiting a month.",
        "Ask, don't blame: the first call is about the barrier, not the missed date."
      ]
    },
    scenario: {
      prompt: "A client on treatment missed her visit 5 days ago. She answers your call and sounds hesitant. What do you say first?",
      options: [
        { text: "You missed your appointment. You need to come in today.", good: false, feedback: "This leads with blame. She may stop answering." },
        { text: "We missed you this week. Is something making it hard to come in?", good: true, feedback: "Right. It opens the door to the real barrier, which you can then solve together." },
        { text: "I'll note it in your file and we'll see you next month.", good: false, feedback: "A month is too long. The chance of bringing her back drops each week." }
      ]
    },
    quiz: [
      { q: "When should follow-up start after a missed visit?", options: ["Within 7 days", "After 30 days", "At the next scheduled visit"], answer: 0 },
      { q: "What is the main goal of the first call?", options: ["Record the missed visit", "Understand the barrier", "Remind them of the rules"], answer: 1 },
      { q: "A client says transport costs are the problem. Best next step?", options: ["Tell them to try harder", "Offer a closer pick-up point or community refill", "Close the file"], answer: 1 },
      { q: "Which result shows the training worked?", options: ["Attendance sheet signed", "More clients back in care within 30 days", "Certificates printed"], answer: 1 }
    ],
    cohort: {
      skills: [
        { name: "Early follow-up", pre: 48, post: 86 },
        { name: "Client-centred calls", pre: 41, post: 82 },
        { name: "Solving barriers", pre: 52, post: 84 },
        { name: "Recording outcomes", pre: 60, post: 91 }
      ],
      sessions: [ { label: "Pre", avg: 50 }, { label: "Mod 1", avg: 66 }, { label: "Mod 2", avg: 77 }, { label: "Post", avg: 85 }, { label: "3 months", avg: 83 } ],
      people: [
        { name: "Facilitator 01", pre: 45, post: 90 }, { name: "Facilitator 02", pre: 52, post: 88 },
        { name: "Facilitator 03", pre: 38, post: 64 }, { name: "Facilitator 04", pre: 60, post: 92 },
        { name: "Facilitator 05", pre: 55, post: 68 }, { name: "Facilitator 06", pre: 47, post: 85 }
      ],
      coachingBelow: 70
    }
  }
};
