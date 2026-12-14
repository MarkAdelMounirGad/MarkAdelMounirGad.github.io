/* All numbers, chart series and training content for the "My work" page.
   ILLUSTRATIVE (dummy) values are flagged with  illustrative: true.
   To go live with real values: replace the numbers and set illustrative to false.
   While anything shown is illustrative, the page displays "Figures shown are illustrative." */

window.WORK_DATA = {
  why: "I run large health programmes that deliver results, win funding and build people.",

  /* Small labels, titles and buttons. Use **bold** and ==red== for emphasis anywhere. */
  ui: {
    sectionLabel: "Portfolio",
    sectionTitle: "What I do",
    illustrativeNote: "",
    moreDetail: "More detail",
    backToContact: "Back to contact details",
    cascadeTitle: "Walk the HIV cascade: tap each step",
    cascadeDid: "What I did:",
    trendTitle: "See indicators move after my interventions",
    trendHint: "Tap a point to see its value.",
    trendBefore: "before",
    trendAfter: "after",
    sitesShowAfter: "Show after my changes",
    sitesShowBefore: "Show before",
    timeTitle: "Reporting time saved by the digital system I built",
    timeSites: "Sites visited",
    timeDepts: "Departments reporting",
    timeHours: "Hours to write up each visit",
    timeManual: "On paper",
    timeAuto: "With my system",
    timeAutoValue: "< 1 minute",
    timeNote: "About {days} working days handed back to the teams for each full round of visits.",
    fundingTitle: "Funding behind the proposals I wrote or led ({unit})",
    fundingHint: "Tap a year to see what was written and what it won.",
    trainTitle: "Results from one of my training platforms: the supervisor's view",
    skillsTitle: "Skill scores: pre-test (marker) to post-test (gold bar)",
    sessionsTitle: "Group average across the programme, including a check 3 months later"
  },

  pillars: [
    {
      id: "delivers",
      tab: "KPIs",
      claim: "I identify health ==programme bottlenecks== and fix them to achieve the target KPIs.",
      highlight: { boxed: false, label: "Major achievement", title: "Co-Investigator, CASCADE cervical cancer study", text: "Research with Emory University on HPV testing and early detection of cervical cancer among women living with HIV, built into existing HIV care. Partners include NCI/NIH, University of Wisconsin–Madison, University of Washington and Fred Hutch." },
      meta: "Program Director, HIV prevention, care & treatment · CDC/PEPFAR-funded · 26 sites in Nairobi and Vihiga, Kenya",
      stats: [
        { value: 97, suffix: "%", label: "viral suppression", illustrative: false },
        { value: 98, suffix: "%", label: "recency testing performance", illustrative: false },
        { value: 2000, suffix: "+", label: "new HIV cases found a year", illustrative: false },
        { value: 26, suffix: "", label: "sites under one performance system", illustrative: false }
      ],
      photos: [],
      details: [
        { h: "What the programme covers", list: ["HIV testing, index testing and recency testing", "Linkage to treatment (ART), continuity of care, viral load monitoring", "PMTCT, TB/HIV, PrEP, advanced HIV disease, cervical cancer screening"] },
        { h: "How I lead it", list: ["Weekly technical-assistance mechanisms", "Continuous Quality Improvement on underperforming processes", "Cross-team corrective action: clinical, lab, pharmacy, M&E and community"] },
        { h: "Five countries, one programme", text: "Treatment Literacy Project across Kenya, Zambia, Nigeria, Tanzania and DR Congo: 8 sites, 40+ facilitators, 20,000 community members a year, run on one playbook adapted to each country." }
      ]
    },
    {
      id: "grows",
      tab: "Grows the organisation",
      claim: "**Writing the abstracts and proposals** that keep donors' trust and bring in funding.",
      meta: "Conference abstracts · Continuation applications · Grant proposals · Donor reports",
      stats: [
        { value: 8, prefix: "USD ", suffix: "M+", label: "annual CDC award: I led the continuation applications and budgets", illustrative: false },
        { value: 855, prefix: "EUR ", suffix: "K", label: "5-country renewal for a 3-year cycle, sole author", illustrative: false },
        { value: 6, suffix: "", label: "proposals led or co-written", illustrative: false },
        { value: 0, suffix: "", label: "compliance findings in three audits", illustrative: false }
      ],
      photos: [],
      details: [
        { h: "What goes into a winning proposal", list: ["Programme results and field evidence", "Performance data against donor indicators", "A realistic budget and workplan", "Lessons from learning reviews"] }
      ]
    },
    {
      id: "trains",
      tab: "Trains for real",
      claim: "Repetitive trainings for staff usually lose their effect with time.",
      sub: "I build interactive training platforms that teach, test and track people, so training changes how they work.",
      meta: "",
      stats: [
        { value: 420, suffix: "+", label: "people trained through the platforms", illustrative: false },
        { value: 34, prefix: "+", suffix: " pts", label: "average score gain, pre- to post-test", illustrative: false },
        { value: 92, suffix: "%", label: "completion rate", illustrative: false },
        { value: 5, suffix: "", label: "countries", illustrative: false }
      ],
      photos: [],
      details: []
    },
    {
      id: "journey",
      tab: "My journey",
      claim: "From pharmacist in Cairo to programme leader across Africa",
      meta: "",
      stats: [],
      photos: [],
      details: []
    }
  ],

  delivers: {
    cascade: [
      { name: "Find", pct: null, display: "2,000+", unit: "new HIV cases found a year", did: "Targeted, index and recency testing, focused on new-infection **hotspots** that were being missed." },
      { name: "Link", pct: 95, display: "95%+", unit: "linked to treatment", did: "A **same-day linkage process**, with every new diagnosis followed up within days and weekly site reviews." },
      { name: "Monitor", pct: 95, display: "95%+", unit: "viral load coverage", did: "Priority-population sample collection and a fast-track results mechanism to reduce turnaround time." },
      { name: "Suppress", pct: 97, display: "97%+", unit: "viral suppression", did: "**Enhanced adherence sessions** and treatment optimisation for clients with adverse drug reactions or treatment failure." }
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
    sitesIndicator: "Viral suppression on the weakest sites, before and after (site names hidden for confidentiality)",
    sites: [
      { name: "Site A", before: 74, after: 94 }, { name: "Site B", before: 79, after: 96 },
      { name: "Site C", before: 81, after: 97 }, { name: "Site D", before: 85, after: 97 },
      { name: "Site E", before: 70, after: 92 }, { name: "Site F", before: 88, after: 98 }
    ],
    timeSaved: { sites: 26, depts: 9, hours: 4 }
  },

  grows: {
    funding: [
      { year: "2021", amount: 1.1, label: "DREAMS budget managed", outcome: "100% utilised, no audit findings" },
      { year: "2022", amount: 1.1, label: "Multi-country proposal", outcome: "Funded, 5 countries" },
      { year: "2023", amount: 3.4, label: "CDC continuation application", outcome: "Approved" },
      { year: "2024", amount: 5.2, label: "CDC continuation + EUR 855K renewal", outcome: "Both approved" },
      { year: "2025", amount: 8.0, label: "CDC continuation as Program Director", outcome: "Approved" },
      { year: "2026", amount: 8.4, label: "New proposals submitted (UNFPA, rapid response)", outcome: "Under review" }
    ],
    fundingUnit: "USD M a year"

  },

  trains: {
    cohort: {
      skills: [
        { name: "Accurate HIV risk assessment", about: "Helps counsellors screen clients accurately for risk factors for acquiring HIV.", pre: 48, post: 86 },
        { name: "Gender-based violence guidelines", about: "Trains first responders and health workers on GBV reporting and legal procedures.", pre: 41, post: 82 },
        { name: "Data completeness and accuracy", about: "Trains and refreshes staff on complete and accurate data entry into systems.", pre: 52, post: 84 },
        { name: "DREAMS layering guidelines", about: "Guidance on giving adolescent girls and young women layered, age-appropriate DREAMS services to reduce HIV risk.", pre: 60, post: 91 }
      ],
      sessions: [ { label: "Pre", avg: 50 }, { label: "Mod 1", avg: 66 }, { label: "Mod 2", avg: 77 }, { label: "Post", avg: 85 }, { label: "3 months", avg: 83 } ],
      sessionsNote: "Frequent, tailored refresher training on a digital platform helped people retain information longer than traditional one-time general training."
    }
  }
};
