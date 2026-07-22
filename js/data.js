const TIMELINE = [
  {
    when: "2024/2025",
    role: "Committee Member",
    title: "Merchandise, Health & Sports Committees",
    problem:
      "Every association runs on the unglamorous work nobody applauds \u2014 logistics, procurement, coordination on event day. Someone has to be reliable enough to be trusted with it before they're trusted with anything bigger.",
    solution:
      "Served across three committees in the same session, learning how NIMELSSA actually operates beneath the surface \u2014 how events are resourced, staffed, and delivered on time.",
    impact:
      "This is where the discipline behind everything that followed was built: showing up prepared, doing the small things correctly, and treating every task as practice for the next level of responsibility.",
  },
  {
    when: "2025/2026",
    role: "Chairman",
    title: "Biomedical Webinar Series",
    problem:
      "Academic engagement outside the classroom tends to be a single yearly event that's forgotten a week later, rather than a sustained habit.",
    solution:
      "Took charge of designing the Webinar Series as a recurring platform \u2014 coordinating speakers, invitations, and structure so it functioned as an institution, not a one-off.",
    impact:
      "Learned to build a platform rather than run an event: something with a rhythm, an audience, and a reason to return next time.",
  },
  {
    when: "2025/2026",
    role: "Director of Welfare I (Clinicals)",
    title: "Welfare Committee",
    problem:
      "Welfare concerns are usually invisible until they become emergencies \u2014 students rarely have a consistent, trusted channel to raise something before it becomes serious.",
    solution:
      "Worked directly with students across levels: coordinating welfare support, sitting with concerns as they came in, and learning where the gaps in the current system actually were.",
    impact:
      "This is the seat that shaped this entire candidacy \u2014 the conviction that welfare has to be an infrastructure students can rely on, not a once-a-semester gesture.",
  },
  {
    when: "Ongoing",
    role: "Founder & President",
    title: "Lifinity Club \u2014 and Founder, Lifinity Ltd",
    problem:
      "Students are rarely given room to grow outside academics \u2014 in communication, digital skills, entrepreneurship, or wellbeing \u2014 until they're already out in the working world.",
    solution:
      "Built Lifinity Club as a space for holistic development, and Lifinity Ltd to extend that work into education, healthcare, and technology \u2014 including outreach like the SheFlows Thrive menstrual health campaign, which reached 500+ students across two schools.",
    impact:
      "Proof, at a smaller scale, of the same philosophy this manifesto is built on: that people grow best in balance, not in a single dimension.",
  },
  {
    when: "Ongoing",
    role: "Founder \u00b7 Growth Analyst",
    title: "Mind Merge Podcast \u00b7 B-TECH Energi",
    problem:
      "Ideas and honest conversation need a home outside the classroom \u2014 and leadership needs to be tested against real organizational problems, not just student politics.",
    solution:
      "Founded Mind Merge Podcast as a platform for ideas and voices, and worked as a Growth Analyst on real stakeholder mapping, KPI frameworks, and pitch development for a community energy project.",
    impact:
      "Sharpened the same muscle this campaign leans on throughout: thinking in systems, structure, and measurable outcomes \u2014 not just good intentions.",
  },
  {
    when: "2026/2027",
    role: "Presidential Candidate",
    title: "NIMELSSA, University of Ilorin Chapter",
    problem:
      "NIMELSSA has a strong foundation, but foundations only matter if someone keeps building on them with the same care and greater ambition.",
    solution:
      "Contesting for President with a Transformative Administration built on four pillars \u2014 and a leadership style shaped by every room listed above.",
    impact:
      "Not a departure from what came before. A continuation of it \u2014 carried higher.",
  },
];
const PORTFOLIO = {
  "Institutional Leadership": [
    ["Director of Welfare I (Clinicals)", "2025/2026"],
    ["Chairman, Welfare Committee", "2025/2026"],
    ["Chairman, Biomedical Webinar Series", "2025/2026"],
    ["Member, Health Committee", "2025/2026"],
    ["Member, Sport Committee", "2025/2026"],
    ["Member, Merchandise Committee", "2024/2025"],
  ],
  "Ventures & Independent Roles": [
    ["Founder", "Lifinity Ltd"],
    ["President", "Lifinity Club"],
    ["Founder", "Mind Merge Podcast"],
    ["Founder", "Logistics Educational Consult"],
    ["Fellow", "Aspire Alumni Network"],
  ],
  "Professional Experience": [
    ["Growth Analyst", "B-TECH Energi"],
    ["Education Consultant", "2021\u20132024"],
    ["Branch Manager", "CAS \u00b7 2020\u20132023"],
  ],
  Certifications: [
    ["Aspire Leadership Program", "2026"],
    ["Peer Support Counsellor", "2025"],
    ["Project Management", "2025"],
    ["Front-End Development", "2025"],
    ["Front-End Development", "2023"],
  ],
  Skills: [
    ["Leadership", ""],
    ["Communication", ""],
    ["Software Development", ""],
    ["Project Management", ""],
    ["Front-End Development", ""],
    ["Networking", ""],
    ["Team Building", ""],
  ],
};
const PILLARS = [
  {
    n: "01",
    title: "Building People",
    sub: "Excellence Beyond Academics",
    why: "A degree opens a door. Communication, digital literacy, and leadership capacity determine what happens once a student walks through it \u2014 and most of that is never taught in a lecture hall.",
    how: "Recurring, calendarized workshops (not one-off talks) in communication, research writing, and digital skills, plus a Leadership Academy that trains the next generation of committee heads before they're needed.",
    who: "Coordinated through the Academic & Welfare desks, with senior students and alumni mentoring juniors directly.",
    timeline:
      "Skills Lab calendar published within the first month; first mentorship cohort paired within the first term.",
    outcome:
      "A visible pipeline of trained, confident student leaders emerging from NIMELSSA year after year \u2014 not just at election season.",
  },
  {
    n: "02",
    title: "Building Welfare That Works",
    sub: "Welfare & Mental Wellbeing",
    why: "Students shouldn't have to reach a breaking point before their concerns are heard. A welfare system that only responds after a crisis is already too late.",
    how: "A Digital Welfare Desk for anonymous, timely reporting; a trained Peer Support Network and Mental Health Ambassadors per level; monthly check-ins; continued hostel visitations; and a simple framework for emergency response.",
    who: "Led by the Welfare Directorate, with trained peer ambassadors as the first point of contact.",
    timeline:
      "Welfare Desk live by month two; peer ambassador training completed before the first semester exams.",
    outcome:
      "Faster response times, greater trust in the system, and fewer concerns left unresolved simply because no one knew who to tell.",
  },
  {
    n: "03",
    title: "Building a Digital NIMELSSA",
    sub: "NIMELSSA Connect",
    why: "A modern association can't run on scattered WhatsApp broadcasts. Students need one digital home for opportunity, documentation, and visibility.",
    how: "A central platform \u2014 NIMELSSA Connect \u2014 housing a student directory, research repository, skills marketplace, and media hub that spotlights achievements, research, and student businesses instead of just event photos.",
    who: "Built with student developers and the PRO's media team; documentation and archive maintained as a standing responsibility, not an afterthought.",
    timeline:
      "Directory and documentation archive online in term one; skills marketplace and media hub phased in across the session.",
    outcome:
      "A digitally organized association where information, opportunity, and talent are easy to find \u2014 and easy to trust.",
  },
  {
    n: "04",
    title: "Building Opportunities",
    sub: "Innovation & Enterprise",
    why: "Ambition without access rarely becomes achievement. The Innovation Hub proved students have ideas worth investing in \u2014 that momentum shouldn't disappear after Health Week ends.",
    how: "Year-round pitch practice ahead of the Health Week showcase, mentorship pairing members with past presenters and industry contacts, and a clear pipeline from idea \u2192 workshop \u2192 pitch \u2192 potential funding, alongside corporate and alumni partnerships for internships.",
    who: "Coordinated through the Innovation Hub committee, with alumni and corporate partners engaged directly.",
    timeline:
      "Mentorship pairing begins term one; first year-round pitch cohort culminates at the next Health Week.",
    outcome:
      "Tangible opportunities \u2014 internships, mentorships, partnerships \u2014 that students can point to as direct products of their membership.",
  },
];
const TRUST_NOTE =
  "Delivery, not a pillar of its own: every commitment above is backed by quarterly scorecards, open budgeting, and a feedback channel feeding directly into decisions \u2014 so progress is judged on evidence, not promises.";
const PROJECTS = [
  {
    title: "NIMELSSA Skills Lab",
    vision:
      "A recurring, structured training series in communication, digital literacy, and professional skills \u2014 distinct from one-off workshops.",
    objectives:
      "Give every member a predictable calendar of skill-building sessions they can plan around and complete.",
    sustainability:
      "Runs on a fixed termly calendar so it survives beyond any one facilitator or executive.",
  },
  {
    title: "Leadership Academy",
    vision:
      "A structured training ground for committee members and emerging leaders.",
    objectives:
      "Ensure NIMELSSA never has a shortage of capable hands ready to serve \u2014 leadership prepared in advance, not scrambled together at election time.",
    sustainability:
      "Cohort-based, with graduates expected to help train the next intake.",
  },
  {
    title: "Research & Innovation Hub",
    vision:
      "An expansion of the existing Innovation Hub into a year-round structure.",
    objectives:
      "Pair student ideas with mentorship and pitch practice long before Health Week arrives, so the showcase becomes a culmination, not a cold start.",
    sustainability:
      "Anchored to alumni and corporate mentors who return year after year.",
  },
  {
    title: "Career Launch Series",
    vision:
      "A term-by-term series connecting students directly to internships, career talks, and industry professionals.",
    objectives:
      "Turn career readiness into a habit rather than a final-year scramble.",
    sustainability: "Built on standing partnerships, not one-time favors.",
  },
  {
    title: "NIMELSSA Connect",
    vision:
      "The digital ecosystem brought to life as a single, branded platform.",
    objectives:
      "Student directory, opportunity board, and media hub in one place.",
    sustainability:
      "Documentation-first build so a future executive can maintain it without starting over.",
  },
  {
    title: "Peer Counselling Initiative",
    vision: "A trained corps of Mental Health Ambassadors.",
    objectives:
      "Give students a first point of contact who understands their world, backed by a clear referral pathway for serious concerns.",
    sustainability:
      "Ambassadors trained and rotated each session to keep the corps active.",
  },
];
const CHAPTERS = [
  {
    id: "letter",
    n: "01",
    title: "Letter to Every NIMELSSIATE",
    quote:
      "I do not ask you to simply vote for a candidate. I ask you to invest in a philosophy.",
    body: [
      "Dear Esteemed NIMELSSIATE, I write to you not as a stranger seeking your attention, but as someone who has already worked closely on the concerns that shape your daily life in this association.",
      "Over the past session, I served as your Director of Welfare I (Clinicals) \u2014 a role that gave me proximity to your challenges, your questions, and your hopes for this association. What I learned convinced me that NIMELSSA stands at the edge of something greater than what it has already achieved.",
      "This document is not a list of promises. It is a blueprint \u2014 for building on the foundation the \u201cRedefining Administration\u201d has laid, not by replacing it, but by expanding it: through stronger systems, deeper welfare, digital innovation, and real opportunity for every member.",
      "I do not ask you to simply vote for a candidate. I ask you to invest in a philosophy: that leadership is not about occupying a position, but about building people, building systems, and building a future that outlives any single administration.",
      "I have served. I have learned. I am ready to lead \u2014 with you, and for you.",
    ],
  },
  {
    id: "story",
    n: "02",
    title: "Our Story So Far",
    quote:
      "Every administration adds a floor to the house NIMELSSA is building.",
    body: [
      "NIMELSSA, University of Ilorin Chapter, is still a young association \u2014 but one that has grown with intention.",
      "The \u201cInnovative Administration\u201d laid an early foundation. The \u201cRedefining Administration\u201d carried it forward, sustaining the Health Week, Freshers' Week, and Symposium, deepening our academic culture through the Biomedical Webinar Series, and introducing the Innovation Hub.",
      "I served within that administration as Director of Welfare I (Clinicals) \u2014 my education in leadership, not from a textbook, but from direct service.",
      "Every administration adds a floor to the house NIMELSSA is building. Some floors are stronger than others. But the house is still rising. Our task now is not to pause and admire what has been built, nor to tear it down and start over \u2014 it is to keep building, with the same care, and greater ambition.",
    ],
  },
  {
    id: "why",
    n: "03",
    title: "Why I Am Running",
    quote: "Good intentions are common. Consistent delivery is rare.",
    body: [
      "I am not running because I seek a title, or because leadership has been absent from my life. I am running because I believe NIMELSSA is ready for a more deliberate kind of leadership \u2014 one built not on charisma or promises, but on systems that outlast any single administration.",
      "My time in welfare showed me a pattern: good intentions are common, but consistent delivery is rare. Students do not need another administration that organizes memorable events and stops there.",
      "This is why I am running: not to replace what has been built, but to carry it further, with the discipline of a builder and the accountability of a servant.",
    ],
  },
  {
    id: "journey-ch",
    n: "04",
    title: "My Leadership Journey",
    quote:
      "Lasting leadership is built quietly, long before it is ever put to a vote.",
    body: [
      "Leadership, for me, has never been a single role. It has been a series of rooms I chose to walk into, each one teaching me something the last could not.",
      "It began with service on the Merchandise, Health, and Sports Committees, then chairing the Biomedical Webinar Series, then the Directorship of Welfare I (Clinicals) \u2014 the seat that taught me to hold a student's concern with the seriousness it deserved.",
      "Outside NIMELSSA, I founded Lifinity Club and Lifinity Ltd, founded the Mind Merge Podcast, and worked as an Educational Consultant and Growth Analyst \u2014 each one sharpening the ability to think in systems, not isolated activity.",
      "Each experience has pointed toward the same lesson: that lasting leadership is built quietly, through consistency, structure, and service \u2014 long before it is ever put to a vote.",
    ],
  },
  {
    id: "vision-ch",
    n: "05",
    title: "Vision for NIMELSSA",
    quote:
      "Students should not merely leave school with a degree. They should graduate equipped to compete anywhere.",
    body: [
      "My vision is simple to state, but demanding to achieve: a NIMELSSA where every member graduates not merely with a degree, but with the full range of competencies required to thrive in a world that no longer rewards academic knowledge alone.",
      "Academic excellence, yes \u2014 but also professional competence, leadership capacity, an entrepreneurial mindset, digital literacy, strong communication skills, emotional intelligence, and a professional network that extends beyond graduation day.",
      "This is the future I intend to build toward, one system and one opportunity at a time.",
    ],
  },
  {
    id: "values-ch",
    n: "06",
    title: "Core Values",
    quote:
      "These are not slogans. They are the standard by which this administration should be judged.",
    body: [
      "Service \u2014 Leadership exists to serve, not to be served.",
      "Integrity \u2014 What is promised must be delivered, and what cannot be delivered will not be promised.",
      "Systems Thinking \u2014 Good intentions fade with an administration; good systems outlive it.",
      "Inclusion \u2014 Every member, regardless of level or background, deserves to be heard, represented, and carried along.",
    ],
  },
  {
    id: "priorities",
    n: "07",
    title: "Strategic Priorities",
    quote: "Each represents a system to be built, not an event to be hosted.",
    body: [
      "Four priorities anchor this administration \u2014 see The Blueprint section above for the full detail on each: Building People, Building Welfare That Works, Building a Digital NIMELSSA, and Building Opportunities.",
      "Every priority is backed by quarterly scorecards, open budgeting, and a feedback channel \u2014 trust is earned through evidence, not asserted through rhetoric.",
    ],
  },
  {
    id: "projects-ch",
    n: "08",
    title: "Signature Projects",
    quote:
      "Will it still be running, and still be useful, three administrations from now?",
    body: [
      "Beyond the strategic priorities, this administration will be defined by a small number of flagship initiatives: NIMELSSA Skills Lab, Career Launch Series, NIMELSSA Connect, Research & Innovation Hub, Leadership Academy, and the Peer Counselling Initiative.",
      "Each is designed to outlive a single tenure and become part of NIMELSSA's permanent identity.",
    ],
  },
  {
    id: "governance",
    n: "09",
    title: "Governance Principles",
    quote:
      "Governance will be a discipline \u2014 not a formality observed only when convenient.",
    body: [
      "Inclusive Decision-Making \u2014 structured consultation, not executive assumption.",
      "Policy Continuity \u2014 documentation treated as an institutional asset.",
      "Open Communication \u2014 regular updates and honest acknowledgment of setbacks.",
      "Accountability by Design \u2014 judged on evidence, through scorecards and open budgeting.",
      "Respect for Precedent \u2014 building forward, not erasing backward.",
    ],
  },
  {
    id: "commitment",
    n: "10",
    title: "Commitment to Service",
    quote:
      "Every title fades. What remains is what was built, and who was served along the way.",
    body: [
      "If entrusted with the office of President, my leadership will be measured not by the events organized, but by the systems left standing after I am gone.",
      "I commit to being present, to being honest about what is achievable and what is delayed, and to being accountable to the same scorecards and open channels this manifesto has already promised.",
    ],
  },
  {
    id: "closing-ch",
    n: "11",
    title: "Closing Address",
    quote: "Vote Ukata Daniel James \u2014 Think. Act. Deliver.",
    body: [
      "NIMELSSA is still young, still rising, still discovering the full height of what it can be. My candidacy is a promise to keep building it \u2014 with structure where there was improvisation, systems where there were one-off efforts, and opportunity where there was only ambition.",
      "I have served. I have learned. I am ready to lead.",
      "Together, let us think with intention, act with urgency, and deliver with consistency.",
      "Vote Ukata Daniel James \u2014 Think. Act. Deliver.",
    ],
  },
  {
    id: "appendix",
    n: "12",
    title: "Appendix \u2014 Portfolio Overview",
    quote:
      "A summary of institutional service, ventures, and skills brought into this candidacy.",
    body: [
      "Institutional Roles: Chairman of the Biomedical Webinar Series; Director, Welfare Committee (2025/2026); Member, Health Committee; Member, Sport Committee; Member, Merchandise Committee (2024/2025).",
      "Ventures: Founder of Lifinity Ltd; President of Lifinity Club; Founder of the Mind Merge Podcast; Founder of Logistics Educational Consult; Fellow, Aspire Alumni Network.",
      "Professional Experience: Growth Analyst at B-TECH Energi; Education Consultant (2021\u20132024); Branch Manager, CAS (2020\u20132023).",
      "Certifications: Aspire Leadership Program (2026); Peer Support Counsellor (2025); Project Management (2025); Front-End Development (2025, 2023).",
    ],
  },
];
