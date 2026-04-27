// VERBATIM — vocabulary corpus
// Each entry: real American English, with definition + 2 use cases tied to actual scenarios.
// `pos`: part of speech / form. `tag`: domain. `level`: 1 easy → 4 elite.

window.VOCAB = [
  // ─── WORKPLACE / BUSINESS ────────────────────────────────────────────
  {
    term: "table",
    pos: "verb (idiom)",
    tag: "workplace",
    level: 2,
    def: "to postpone discussion of a topic to a later time",
    examples: [
      "Let's table the budget conversation until Q3 numbers come in.",
      "The board tabled the acquisition motion pending legal review."
    ]
  },
  {
    term: "circle back",
    pos: "phrasal verb",
    tag: "workplace",
    level: 1,
    def: "to return to a topic or person after a delay",
    examples: [
      "I'll circle back with you once procurement signs off.",
      "Can we circle back to the pricing question after the demo?"
    ]
  },
  {
    term: "in the weeds",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "lost in excessive operational detail; overwhelmed",
    examples: [
      "We're in the weeds on edge cases — let's zoom out to the user story.",
      "The kitchen was in the weeds by 7 PM Friday."
    ]
  },
  {
    term: "ballpark",
    pos: "noun / adjective",
    tag: "workplace",
    level: 1,
    def: "a rough estimate or approximate range",
    examples: [
      "Give me a ballpark — are we talking ten grand or a hundred?",
      "Their offer is in the ballpark, but we want a counter."
    ]
  },
  {
    term: "low-hanging fruit",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "the easiest, most accessible wins or tasks",
    examples: [
      "Fixing the checkout button is low-hanging fruit — ship it this sprint.",
      "Stop chasing low-hanging fruit and tackle the platform debt."
    ]
  },
  {
    term: "pivot",
    pos: "verb / noun",
    tag: "workplace",
    level: 2,
    def: "to fundamentally change strategic direction",
    examples: [
      "After the pilot flopped, the team pivoted from B2C to enterprise.",
      "The pivot to subscription added six months to runway."
    ]
  },
  {
    term: "red tape",
    pos: "noun (idiom)",
    tag: "workplace",
    level: 2,
    def: "excessive bureaucratic procedure; administrative friction",
    examples: [
      "Getting a permit took eight months of red tape.",
      "Compliance is necessary, but this red tape is killing throughput."
    ]
  },
  {
    term: "throw under the bus",
    pos: "idiom",
    tag: "workplace",
    level: 3,
    def: "to betray or blame someone publicly to protect yourself",
    examples: [
      "He threw the QA team under the bus during the post-mortem.",
      "Don't throw your manager under the bus in front of the VP."
    ]
  },
  {
    term: "move the needle",
    pos: "idiom",
    tag: "workplace",
    level: 3,
    def: "to produce a noticeable, measurable impact",
    examples: [
      "A 0.2% lift won't move the needle on revenue.",
      "We need a campaign that actually moves the needle this quarter."
    ]
  },
  {
    term: "boil the ocean",
    pos: "idiom",
    tag: "workplace",
    level: 3,
    def: "to attempt an impossibly broad task; to over-scope",
    examples: [
      "Don't try to boil the ocean — start with one customer segment.",
      "The proposal boils the ocean; trim it to a 90-day pilot."
    ]
  },
  {
    term: "bandwidth",
    pos: "noun (figurative)",
    tag: "workplace",
    level: 2,
    def: "available time, attention, or capacity to take on work",
    examples: [
      "I don't have bandwidth for another initiative this month.",
      "Loop in Maya — she has bandwidth this sprint."
    ]
  },
  {
    term: "align",
    pos: "verb",
    tag: "workplace",
    level: 2,
    def: "to bring people or plans into agreement",
    examples: [
      "Let's align on the launch date before we brief the agency.",
      "Sales and product still aren't aligned on the roadmap."
    ]
  },

  // ─── NEWS / POLITICS / FINANCE ───────────────────────────────────────
  {
    term: "bipartisan",
    pos: "adjective",
    tag: "politics",
    level: 2,
    def: "supported by or involving two opposing political parties",
    examples: [
      "The infrastructure bill passed with rare bipartisan support.",
      "She built a reputation as a bipartisan dealmaker in the Senate."
    ]
  },
  {
    term: "filibuster",
    pos: "noun / verb",
    tag: "politics",
    level: 3,
    def: "a prolonged speech used to delay or block a legislative vote",
    examples: [
      "He filibustered for fifteen hours to stall the confirmation.",
      "A single senator's filibuster killed the bill on Thursday."
    ]
  },
  {
    term: "gerrymander",
    pos: "verb",
    tag: "politics",
    level: 4,
    def: "to redraw electoral district boundaries to favor one party",
    examples: [
      "The map was gerrymandered to dilute urban voters.",
      "Courts struck down the gerrymandered district as unconstitutional."
    ]
  },
  {
    term: "incumbent",
    pos: "noun / adjective",
    tag: "politics",
    level: 3,
    def: "the current holder of an office or position",
    examples: [
      "The incumbent governor is up for reelection in November.",
      "Challenging an incumbent senator with high name recognition is brutal."
    ]
  },
  {
    term: "subpoena",
    pos: "noun / verb",
    tag: "politics",
    level: 3,
    def: "a legal order requiring someone to testify or produce documents",
    examples: [
      "The committee subpoenaed the CEO's emails.",
      "He was served with a subpoena Tuesday morning."
    ]
  },
  {
    term: "hawkish",
    pos: "adjective",
    tag: "politics",
    level: 3,
    def: "favoring aggressive or confrontational policy (esp. military or monetary)",
    examples: [
      "The Fed turned hawkish, signaling more rate hikes.",
      "She took a hawkish stance on China at the hearing."
    ]
  },
  {
    term: "soft landing",
    pos: "idiom",
    tag: "finance",
    level: 3,
    def: "slowing the economy enough to curb inflation without causing a recession",
    examples: [
      "Powell is still betting on a soft landing in 2026.",
      "Markets rallied on hopes of a soft landing."
    ]
  },
  {
    term: "headwind",
    pos: "noun (figurative)",
    tag: "finance",
    level: 2,
    def: "a force or condition working against progress",
    examples: [
      "Q4 faces serious FX headwinds in EMEA.",
      "Rising labor costs are a headwind for margins."
    ]
  },
  {
    term: "tailwind",
    pos: "noun (figurative)",
    tag: "finance",
    level: 2,
    def: "a force or condition that helps progress",
    examples: [
      "AI adoption is a real tailwind for our consulting arm.",
      "The weak dollar gave exporters a tailwind this quarter."
    ]
  },
  {
    term: "burn rate",
    pos: "noun",
    tag: "finance",
    level: 2,
    def: "the rate at which a company spends cash reserves",
    examples: [
      "At this burn rate, we have nine months of runway.",
      "They cut headcount to bring the burn rate down."
    ]
  },
  {
    term: "runway",
    pos: "noun (figurative)",
    tag: "finance",
    level: 2,
    def: "the months of operation a company can fund before running out of cash",
    examples: [
      "The bridge round bought us another twelve months of runway.",
      "Short runway is forcing them to raise on bad terms."
    ]
  },

  // ─── ADVANCED SINGLE WORDS ───────────────────────────────────────────
  {
    term: "salient",
    pos: "adjective",
    tag: "formal",
    level: 3,
    def: "most noticeable or important; standing out",
    examples: [
      "The salient point is that nobody on the team had been consulted.",
      "Skim the brief and pull out the three most salient risks."
    ]
  },
  {
    term: "pragmatic",
    pos: "adjective",
    tag: "formal",
    level: 2,
    def: "dealing with things sensibly and realistically rather than ideologically",
    examples: [
      "She took a pragmatic approach: ship it now, polish it later.",
      "The pragmatic choice is to settle and move on."
    ]
  },
  {
    term: "tantamount",
    pos: "adjective",
    tag: "formal",
    level: 4,
    def: "equivalent in seriousness or effect to something",
    examples: [
      "Ignoring the subpoena is tantamount to admitting guilt.",
      "Their silence was tantamount to consent."
    ]
  },
  {
    term: "corroborate",
    pos: "verb",
    tag: "formal",
    level: 3,
    def: "to confirm or support a statement with additional evidence",
    examples: [
      "Two witnesses corroborated her account of the meeting.",
      "We need server logs to corroborate the timeline."
    ]
  },
  {
    term: "ostensibly",
    pos: "adverb",
    tag: "formal",
    level: 4,
    def: "as appears or is claimed to be true, but possibly not really so",
    examples: [
      "He resigned ostensibly for health reasons — really, it was the audit.",
      "The trip was ostensibly for research but mostly for press."
    ]
  },
  {
    term: "perfunctory",
    pos: "adjective",
    tag: "formal",
    level: 4,
    def: "done with minimal effort or attention; carried out as a routine duty",
    examples: [
      "He gave the proposal a perfunctory glance and signed it.",
      "Her apology was perfunctory and convinced no one."
    ]
  },
  {
    term: "vindicate",
    pos: "verb",
    tag: "formal",
    level: 3,
    def: "to clear of blame or prove right after doubt",
    examples: [
      "The lab results vindicated his original diagnosis.",
      "Six months later, the strategy was fully vindicated by the numbers."
    ]
  },
  {
    term: "exacerbate",
    pos: "verb",
    tag: "formal",
    level: 3,
    def: "to make a problem or bad situation worse",
    examples: [
      "Rate hikes exacerbated the housing crunch.",
      "Public arguing only exacerbated the team's tension."
    ]
  },
  {
    term: "mitigate",
    pos: "verb",
    tag: "formal",
    level: 3,
    def: "to reduce the severity, seriousness, or impact of something",
    examples: [
      "The hedge was designed to mitigate currency risk.",
      "We added retries to mitigate flaky downstream services."
    ]
  },
  {
    term: "contingent",
    pos: "adjective",
    tag: "formal",
    level: 3,
    def: "dependent on the occurrence of some other event or condition",
    examples: [
      "The bonus is contingent on hitting Q4 revenue targets.",
      "Funding is contingent upon passing diligence."
    ]
  },
  {
    term: "preempt",
    pos: "verb",
    tag: "formal",
    level: 3,
    def: "to take action in advance to prevent something from happening",
    examples: [
      "She preempted the layoff rumor with a Slack post.",
      "We patched the exploit to preempt a public disclosure."
    ]
  },
  {
    term: "concede",
    pos: "verb",
    tag: "formal",
    level: 2,
    def: "to admit reluctantly that something is true or valid",
    examples: [
      "He conceded the point but kept arguing the framing.",
      "She refused to concede the election until every county reported."
    ]
  },

  // ─── COLLOQUIAL / EVERYDAY AMERICAN ──────────────────────────────────
  {
    term: "wing it",
    pos: "idiom",
    tag: "casual",
    level: 1,
    def: "to do something without preparation; improvise",
    examples: [
      "I didn't read the deck — I'm just gonna wing it.",
      "Don't wing it with the CFO; come prepared."
    ]
  },
  {
    term: "ghost",
    pos: "verb",
    tag: "casual",
    level: 1,
    def: "to suddenly cut off all communication without explanation",
    examples: [
      "The recruiter ghosted me after the third round.",
      "She ghosted the group chat for a week."
    ]
  },
  {
    term: "bail on",
    pos: "phrasal verb",
    tag: "casual",
    level: 1,
    def: "to abandon a commitment or person at the last minute",
    examples: [
      "He bailed on dinner twenty minutes before.",
      "Don't bail on the team during crunch."
    ]
  },
  {
    term: "no-brainer",
    pos: "noun",
    tag: "casual",
    level: 1,
    def: "an obvious decision requiring no thought",
    examples: [
      "At that price, it's a no-brainer.",
      "Hiring her was a no-brainer after the interview."
    ]
  },
  {
    term: "blow off",
    pos: "phrasal verb",
    tag: "casual",
    level: 2,
    def: "to ignore or skip something deliberately",
    examples: [
      "She blew off the all-hands to take a sales call.",
      "Don't blow off your one-on-ones — they matter."
    ]
  },
  {
    term: "call out",
    pos: "phrasal verb",
    tag: "casual",
    level: 2,
    def: "to publicly criticize or identify someone's behavior",
    examples: [
      "He called her out for taking credit on the deck.",
      "I'll call that out in the retro."
    ]
  },
  {
    term: "dial in",
    pos: "phrasal verb",
    tag: "casual",
    level: 2,
    def: "to fine-tune; to fully focus on something",
    examples: [
      "Give me a week to dial in the onboarding flow.",
      "Once she dialed in, the numbers turned around fast."
    ]
  },
  {
    term: "across the board",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "applying to everything or everyone equally",
    examples: [
      "We're cutting cloud costs across the board.",
      "Engagement is up across the board this month."
    ]
  },
  {
    term: "hands down",
    pos: "idiom",
    tag: "casual",
    level: 1,
    def: "without question; by a clear margin",
    examples: [
      "Hands down the best onboarding I've ever had.",
      "She's hands down the strongest negotiator on the team."
    ]
  },
  {
    term: "off the cuff",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "without preparation; spontaneously",
    examples: [
      "His off-the-cuff remark went viral by lunch.",
      "Don't answer regulators off the cuff."
    ]
  },
  {
    term: "on the fence",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "undecided between two choices",
    examples: [
      "The committee is on the fence about the rebrand.",
      "I'm on the fence — make me a case for the bigger plan."
    ]
  },
  {
    term: "throw shade",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to subtly insult or criticize someone",
    examples: [
      "She threw shade at the old design in her keynote.",
      "Stop throwing shade and just give the feedback directly."
    ]
  },
  {
    term: "spill the tea",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to share gossip or insider information",
    examples: [
      "Okay, spill the tea — what really happened with the CTO?",
      "She spilled the tea on the merger talks."
    ]
  },
  {
    term: "drop the ball",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to fail at a responsibility; to make a mistake by negligence",
    examples: [
      "Legal dropped the ball on the renewal terms.",
      "I dropped the ball — should've cc'd you Friday."
    ]
  },
  {
    term: "touch base",
    pos: "idiom",
    tag: "workplace",
    level: 1,
    def: "to make brief contact to share status",
    examples: [
      "Let's touch base Monday before the standup.",
      "I'll touch base with finance after the close."
    ]
  },
  {
    term: "hit the ground running",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "to start something quickly with full effort and effectiveness",
    examples: [
      "She hit the ground running her first week.",
      "We need someone who can hit the ground running, not learn on the job."
    ]
  },
  {
    term: "back of the envelope",
    pos: "idiom",
    tag: "workplace",
    level: 3,
    def: "rough, informal calculation, not rigorous",
    examples: [
      "Back of the envelope, that's a $4M opportunity.",
      "Show me a back-of-the-envelope before we open a model."
    ]
  },
  {
    term: "scope creep",
    pos: "noun",
    tag: "workplace",
    level: 3,
    def: "the gradual expansion of a project's requirements beyond the original plan",
    examples: [
      "Scope creep killed the original ship date.",
      "Push back on the new ask — that's scope creep."
    ]
  },
  {
    term: "post-mortem",
    pos: "noun",
    tag: "workplace",
    level: 2,
    def: "a structured review after an incident or project to identify lessons",
    examples: [
      "Schedule a post-mortem on the outage by Thursday.",
      "The post-mortem surfaced three process gaps."
    ]
  },
  {
    term: "moving the goalposts",
    pos: "idiom",
    tag: "workplace",
    level: 3,
    def: "changing the criteria for success after an effort has begun",
    examples: [
      "Stop moving the goalposts — we hit the original target.",
      "Every review they move the goalposts on promotion."
    ]
  },
  {
    term: "skin in the game",
    pos: "idiom",
    tag: "finance",
    level: 3,
    def: "personal stake or risk invested in an outcome",
    examples: [
      "I trust founders with real skin in the game.",
      "He took equity instead of cash to put skin in the game."
    ]
  },
  {
    term: "double down",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to commit harder to a strategy, especially when challenged",
    examples: [
      "Instead of apologizing, he doubled down on the claim.",
      "We're doubling down on enterprise next year."
    ]
  },
  {
    term: "cut to the chase",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to skip preliminaries and address the main point directly",
    examples: [
      "Cut to the chase — are you funding the round or not?",
      "She cut to the chase in the first thirty seconds."
    ]
  },
  {
    term: "on the back burner",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "deprioritized; postponed indefinitely",
    examples: [
      "The mobile rebuild is on the back burner until Q2.",
      "Don't let the security work go on the back burner."
    ]
  },
  {
    term: "bite the bullet",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "to do something unpleasant that you've been avoiding",
    examples: [
      "We bit the bullet and rewrote the auth layer.",
      "Bite the bullet and have the hard conversation."
    ]
  },
  {
    term: "raise the bar",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "to set a higher standard of quality or performance",
    examples: [
      "This launch raises the bar for the whole industry.",
      "Every senior hire should raise the bar, not just fill a seat."
    ]
  },
  {
    term: "hold one's own",
    pos: "idiom",
    tag: "casual",
    level: 3,
    def: "to perform competently against stronger competition or pressure",
    examples: [
      "She held her own in the room full of partners.",
      "The startup is holding its own against incumbents."
    ]
  },
  {
    term: "cold call",
    pos: "noun / verb",
    tag: "workplace",
    level: 2,
    def: "to contact someone unsolicited, typically to sell or ask",
    examples: [
      "He built the book by cold-calling CFOs every morning.",
      "A cold call landed the biggest account of the year."
    ]
  },
  {
    term: "ramp up",
    pos: "phrasal verb",
    tag: "workplace",
    level: 2,
    def: "to increase the level, amount, or intensity of something",
    examples: [
      "We're ramping up hiring before the launch.",
      "Production is ramping up to meet holiday demand."
    ]
  },
  {
    term: "off the record",
    pos: "idiom",
    tag: "politics",
    level: 2,
    def: "not for publication or public attribution",
    examples: [
      "Off the record, the deal is already dead.",
      "She'd only talk off the record about the layoffs."
    ]
  },
  {
    term: "stonewall",
    pos: "verb",
    tag: "politics",
    level: 3,
    def: "to refuse to answer or cooperate; to obstruct",
    examples: [
      "The agency stonewalled the records request for months.",
      "He stonewalled every question about the timeline."
    ]
  },
  {
    term: "walk back",
    pos: "phrasal verb",
    tag: "politics",
    level: 3,
    def: "to retract or soften a previous statement",
    examples: [
      "The press secretary walked back the comment within an hour.",
      "He had to walk back the forecast after the data revision."
    ]
  },
  {
    term: "lip service",
    pos: "idiom",
    tag: "formal",
    level: 3,
    def: "verbal support without genuine action behind it",
    examples: [
      "Leadership pays lip service to inclusion but won't fund it.",
      "Don't give me lip service — show me a budget."
    ]
  },
  {
    term: "throw cold water on",
    pos: "idiom",
    tag: "formal",
    level: 3,
    def: "to discourage or dampen enthusiasm for an idea",
    examples: [
      "Legal threw cold water on the launch date.",
      "I hate to throw cold water on this, but the math doesn't work."
    ]
  },
  {
    term: "long shot",
    pos: "idiom",
    tag: "casual",
    level: 2,
    def: "an attempt with little chance of success but a big payoff if it works",
    examples: [
      "It's a long shot, but worth the email.",
      "She took the long shot and applied to the YC batch."
    ]
  },
  {
    term: "gut check",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "a brief reassessment of confidence or commitment",
    examples: [
      "Quick gut check: are we still aligned on launching Friday?",
      "Time for a gut check on whether this hire is working out."
    ]
  },
  {
    term: "ahead of the curve",
    pos: "idiom",
    tag: "workplace",
    level: 2,
    def: "more advanced or progressive than competitors or peers",
    examples: [
      "Their security posture is ahead of the curve.",
      "Stay ahead of the curve on regulation, not behind it."
    ]
  }
];
