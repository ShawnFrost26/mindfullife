export type ArticlePillar =
  | "Relationship Alignment"
  | "Child Development & Parent Support"
  | "Caregiver Resilience"
  | "Workplace Well-being"
  | "Individual Resilience";

export type ArticleReviewStatus =
  | "Idea"
  | "Draft"
  | "Clinical review"
  | "Approved"
  | "Published"
  | "Needs update";

export interface ArticleReference {
  title: string;
  source?: string;
  url?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleRecord {
  slug: string;
  title: string;
  summary: string;
  pillar: ArticlePillar;
  audience: string;
  readerQuestion: string;
  intro: string;
  /** Structured editorial sections rendered as full published articles. */
  sections: ArticleSection[];
  /** Legacy outline / topic summary kept for content portability. */
  outline: string[];
  /** Flat body paragraphs (optional when sections are used). */
  body: string[];
  takeaways: string[];
  safetyNote: string;
  relatedService: {
    label: string;
    href: string;
  };
  authorName: string | null;
  reviewStatus: ArticleReviewStatus;
  reviewedBy: string | null;
  reviewedAt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  references: ArticleReference[];
  disclaimer: string;
  featured?: boolean;
}

const GENERAL_DISCLAIMER =
  "This article is shared for general educational and informational purposes. It encourages thoughtful reflection and informed next steps and is complemented by individual professional assessment whenever personalised care is helpful.";

/**
 * Decoupled local content source containing all 10 published articles
 * grounded in docs/25-article-starters.md.
 *
 * Replace this module inside lib/articles.ts with a headless CMS (e.g., Sanity
 * or Storyblok) without modifying page or UI components.
 *
 * Note: References include only verified official portals or plain guidance;
 * no fabricated journal citations or unverified personal reviewer claims are listed.
 */
export const localArticleRecords: ArticleRecord[] = [
  // 1. Relationship Alignment — Featured
  {
    slug: "conversations-to-have-before-marriage",
    title: "Conversations to Have Before Marriage",
    summary:
      "A practical guide covering expectations, family relationships, finances, boundaries and shared values before marriage.",
    pillar: "Relationship Alignment",
    audience: "Engaged couples",
    readerQuestion: "What topics can couples discuss before marriage?",
    intro:
      "Preparing for marriage involves far more than planning a ceremony. Taking unhurried time to explore everyday expectations, family dynamics and shared values helps couples enter married life with openness, curiosity and greater mutual understanding.",
    sections: [
      {
        heading: "Start with everyday expectations",
        paragraphs: [
          "Most couples share broad hopes about love and partnership, yet everyday life is shaped by smaller assumptions—how mornings unfold, how household tasks are shared, what quality time looks like, and how much solitude each person enjoys.",
          "Talking about these ordinary rhythms before marriage helps bring unspoken preferences into the open while the conversation feels relaxed and collaborative.",
        ],
      },
      {
        heading: "Family relationships, roles and boundaries",
        paragraphs: [
          "In many Indian families, marriage brings two wider family systems closer together. Discussing living arrangements, frequency of visits, festival traditions, expectations around caregiving for parents, and how decisions will be made as a couple creates clarity for everyone involved.",
          "Healthy boundaries are rooted in respect—honouring family bonds while nurturing a clear sense of partnership together.",
        ],
      },
      {
        heading: "Finances and shared responsibilities",
        paragraphs: [
          "Money carries both practical and emotional meaning. Openly exploring saving habits, financial commitments, career transitions, shared expenses and individual autonomy reduces surprises later.",
          "There is no single right arrangement; what matters is agreeing on a transparent approach that feels fair and sustainable for both partners.",
        ],
      },
      {
        heading: "Future hopes, conflict styles and repair",
        paragraphs: [
          "Every couple disagrees at times. Discussing views on children, relocation, personal growth, and how each person naturally responds to stress helps you recognise what calms tension and restores connection.",
          "Simple questions to take into your next conversation include: 'How do you like to reset after a long day?', 'What family traditions feel most meaningful to you?', and 'When we disagree, what helps you feel heard?'",
        ],
      },
    ],
    outline: [
      "Expectations and priorities for everyday life",
      "Family relationships, living arrangements and roles",
      "Finances and shared responsibilities",
      "Views on children and future caregiving",
      "Personal boundaries, conflict styles and repair",
      "Shared values and practical questions to take into a conversation",
    ],
    body: [],
    takeaways: [
      "Approach pre-marital conversations as an opportunity to understand each other, not as a test to pass.",
      "Clarifying family roles, finances and boundaries early reduces unspoken assumptions.",
      "Curiosity, kindness and willingness to repair matter more than agreeing on every detail.",
    ],
    safetyNote:
      "Pre-marital conversations support thoughtful preparation and mutual understanding rather than predicting compatibility.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
    featured: true,
  },

  // 2. Relationship Alignment
  {
    slug: "listening-during-a-difficult-conversation",
    title: "Listening During a Difficult Conversation",
    summary:
      "A thoughtful guide exploring attentive listening, clarifying questions, taking calm pauses and building safe conversations.",
    pillar: "Relationship Alignment",
    audience: "Couples",
    readerQuestion: "How can partners listen more thoughtfully when a conversation becomes tense?",
    intro:
      "When emotions run high, it is natural to focus on preparing a reply instead of hearing what the other person is trying to express. Small shifts in pacing and curiosity can turn tense moments into opportunities for genuine understanding.",
    sections: [
      {
        heading: "Listening to understand, not just to reply",
        paragraphs: [
          "During a disagreement, our minds often jump straight to explaining our side or correcting a detail. Yet feeling genuinely heard usually eases defensiveness far faster than winning an argument.",
          "Try setting aside the urge to solve immediately. Give your full attention for a few uninterrupted minutes so your partner can finish sharing what matters to them.",
        ],
      },
      {
        heading: "Reflect back what you heard",
        paragraphs: [
          "A simple summary in your own words—such as 'It sounds like you felt stretched thin this week and wanted more check-in time'—signals care and catches misunderstandings early.",
          "Follow up with gentle, clarifying questions rather than assumptions: 'Did I capture that right?' or 'What part felt heaviest for you?'",
        ],
      },
      {
        heading: "Take a calm pause when needed",
        paragraphs: [
          "When voices rise or thoughts feel overwhelmed, continuing immediately rarely brings clarity. Agreeing on a respectful pause—say twenty minutes for a walk, water or quiet breathing—gives both nervous systems space to settle.",
          "What makes a pause reassuring is always naming when you will return: 'I want to hear this properly. Can we revisit it after dinner?'",
        ],
      },
      {
        heading: "Keeping conversations safe and respectful",
        paragraphs: [
          "Meaningful communication rests on mutual respect and emotional safety. Conversations work best when both partners feel free to share openly, pause when needed and seek extra individual support whenever tension feels heavy or hard to navigate alone.",
        ],
      },
    ],
    outline: [
      "Listening to understand versus preparing a reply",
      "Reflecting back what you heard in plain language",
      "Asking calm, clarifying questions",
      "Taking a structured pause when either partner feels overwhelmed",
      "Revisiting the topic at an agreed time",
      "Building emotionally safe conversations",
    ],
    body: [],
    takeaways: [
      "Slowing down to reflect back what you heard helps both partners feel respected.",
      "Agreeing on a calm pause—and a time to return—keeps conversations constructive.",
      "Mutual respect and safety form the foundation of healthy dialogue.",
    ],
    safetyNote:
      "Healthy communication thrives in a safe, respectful environment; individual support can always be sought when needed.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 3. Relationship Alignment
  {
    slug: "positive-parenting-without-perfection",
    title: "Positive Parenting Without the Pressure to Be Perfect",
    summary:
      "A warm guide focusing on connection, age-appropriate expectations, everyday routines and repairing after tense family moments.",
    pillar: "Relationship Alignment",
    audience: "Parents and caregivers",
    readerQuestion: "How can parents build supportive routines without striving for perfection?",
    intro:
      "Parenting carries plenty of unspoken expectations—from school milestones to well-meaning advice around us. Positive parenting centres on steady connection, realistic routines and kind repair rather than unrealistic perfection.",
    sections: [
      {
        heading: "Connection comes before correction",
        paragraphs: [
          "Children learn calm regulation and problem-solving best inside warm, predictable relationships. Even brief, undivided moments—sharing a snack, reading together or listening after school—build a sense of security that carries into tougher moments.",
          "Before guiding a behaviour, pausing to notice what your child may be feeling (tired, hungry, frustrated or overwhelmed) helps shape a calmer response.",
        ],
      },
      {
        heading: "Age-appropriate expectations and simple routines",
        paragraphs: [
          "Expectations work best when matched to a child's age, temperament and everyday capacity. Clear, predictable routines for mornings, homework, play and bedtime reduce repeated friction because children know what comes next.",
          "Involving children in small choices—which book to read or whether to pack their bag before or after dinner—encourages confidence and cooperation.",
        ],
      },
      {
        heading: "Repair matters more than perfection",
        paragraphs: [
          "Every parent has tiring days and imperfect reactions. Coming back calmly to acknowledge a tense moment—'I was rushed earlier and raised my voice; let's try that again'—models accountability, empathy and emotional honesty.",
          "Over time, consistent repair teaches children that relationships can weather misunderstandings with warmth.",
        ],
      },
      {
        heading: "Drawing on steady support networks",
        paragraphs: [
          "Raising children was never meant to be a solo effort. Sharing everyday load with a partner, trusted family or community—and reaching out for parent guidance when questions feel bigger—helps parents stay grounded and hopeful.",
        ],
      },
    ],
    outline: [
      "Building connection in everyday moments",
      "Setting clear, age-appropriate expectations",
      "Creating predictable, supportive family routines",
      "Emotion coaching and calm responses",
      "Repairing connection after difficult moments or conflict",
      "Drawing on practical support networks",
    ],
    body: [],
    takeaways: [
      "Connection and calm repair matter far more than getting every interaction right.",
      "Expectations and routines work best when tailored to each child's age and pace.",
      "Lean on supportive networks and practical parent guidance whenever it helps.",
    ],
    safetyNote:
      "Every child and family context is unique; adapt everyday approaches to age, temperament and individual needs.",
    relatedService: {
      label: "Couples & Parenting",
      href: "/support/couples-parenting",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 4. Child Development & Parent Support
  {
    slug: "when-a-parent-has-questions-about-adhd",
    title: "When a Parent Has Questions About ADHD: Understanding the Next Steps",
    summary:
      "A clear, reassuring guide for parents exploring questions about attention and activity and the value of qualified assessment.",
    pillar: "Child Development & Parent Support",
    audience: "Parents",
    readerQuestion: "What should parents consider when they have questions about attention or activity in their child?",
    intro:
      "Noticing ongoing questions around attention, focus, restlessness or planning can leave parents wondering what to do next. Understanding attention thoughtfully—and knowing how qualified specialists help—brings calm direction instead of guesswork.",
    sections: [
      {
        heading: "Attention and activity look different in every child",
        paragraphs: [
          "Children develop focus, impulse control and organisation at their own pace. Differences in attention or energy can show up as daydreaming during lessons, shifting quickly between activities, finding multi-step instructions tricky, or feeling extra restless after a long day.",
          "Behaviour is always shaped by context—sleep, routines, emotional transitions, school environment and individual learning style all play a part.",
        ],
      },
      {
        heading: "Why individual assessment matters",
        paragraphs: [
          "Online checklists can raise curiosity, yet they capture only a small snapshot. A thorough, individual assessment conducted by an appropriately qualified professional looks at development over time across home and school settings—bringing clarity, nuance and strengths-based recommendations.",
          "Depending on your child's needs and local options, families often collaborate with a paediatrician, developmental paediatrician, child and adolescent mental health professional, clinical psychologist, occupational therapist or special educator.",
        ],
      },
      {
        heading: "Preparing thoughtful questions ahead of a consultation",
        paragraphs: [
          "Keeping a few calm notes over a couple of weeks can make appointments much more productive. Consider noting which situations feel easiest for your child, which transitions feel harder, how sleep and energy look, and any feedback teachers have shared.",
          "Bring curiosity rather than pressure: your goal is simply to understand how your child learns and what supports them best.",
        ],
      },
      {
        heading: "Focusing on strengths alongside support",
        paragraphs: [
          "While exploring next steps, continue noticing your child's curiosity, humour, creativity and effort. Clear routines, breaking tasks into small steps and partnering warmly with school create an encouraging environment where children feel valued.",
        ],
      },
    ],
    outline: [
      "General, accessible explanation of ADHD",
      "Different ways attention and activity can appear across settings",
      "Why a proper individual assessment matters",
      "Which qualified professionals may be involved in assessment and support",
      "How parents can prepare thoughtful questions ahead of appointments",
      "Focusing on strengths-based everyday support",
    ],
    body: [],
    takeaways: [
      "Attention and activity differences appear uniquely across children, ages and environments.",
      "An individual assessment by a qualified specialist brings clarity far beyond online checklists.",
      "Calm everyday observations help make school and specialist conversations productive.",
    ],
    safetyNote:
      "Always pair general educational reading with qualified individual assessment for diagnostic clarity.",
    relatedService: {
      label: "Child Development & Parent Support",
      href: "/support/child-development",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 5. Child Development & Parent Support
  {
    slug: "supporting-child-needs-and-parent-wellbeing",
    title: "Supporting a Child's Needs While Caring for Your Own Well-being",
    summary:
      "A compassionate guide for parents navigating developmental or behavioural needs while nurturing their own steadiness and support.",
    pillar: "Child Development & Parent Support",
    audience: "Parents of children with developmental or behavioural needs",
    readerQuestion: "How can parents support a child thoughtfully while also caring for themselves?",
    intro:
      "Supporting a child who experiences parts of everyday life differently often involves extra planning, advocacy and emotional energy. Caring for your own steadiness is one of the most supportive gifts you can offer your whole family.",
    sections: [
      {
        heading: "Making space for mixed feelings",
        paragraphs: [
          "Parents frequently carry hope, pride, curiosity and uncertainty all at the same time. Acknowledging that some weeks feel full—with compassion rather than self-criticism—helps lighten the quiet pressure many families carry.",
        ],
      },
      {
        heading: "Simplifying routines at home",
        paragraphs: [
          "Predictable, gentle routines free up energy for both children and adults. Visual reminders, calm transition cues and choosing one small priority at a time often work better than trying to overhaul everything at once.",
          "Celebrating small wins—a calmer morning, a kind moment between siblings, a smoother homework start—keeps encouragement front and centre.",
        ],
      },
      {
        heading: "Collaborative conversations with school",
        paragraphs: [
          "Partnering with teachers works best as a shared team effort. Share what helps your child feel settled at home, ask what teachers observe during the day, and agree on one or two simple adjustments to revisit together after a few weeks.",
        ],
      },
      {
        heading: "Sharing the load and asking for support",
        paragraphs: [
          "Wherever possible, divide appointments, follow-ups and everyday routines across partners or trusted family members. Even short pauses for rest, connection with a friend, or structured parent guidance help replenish the energy that thoughtful parenting draws upon.",
        ],
      },
    ],
    outline: [
      "Acknowledging uncertainty and mixed feelings with compassion",
      "Building practical, predictable family routines",
      "Approaching school conversations constructively",
      "Sharing caregiving responsibilities across the household",
      "Seeking parent or specialist support when helpful",
    ],
    body: [],
    takeaways: [
      "Mixed feelings and uncertainty are natural experiences for caring families.",
      "Predictable routines and collaborative school conversations ease daily pressure.",
      "Parent well-being sustains warm, responsive care over the long term.",
    ],
    safetyNote:
      "Parent guidance supports families alongside individual specialist care whenever tailored assessment helps.",
    relatedService: {
      label: "Child Development & Parent Support",
      href: "/support/child-development",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 6. Caregiver Resilience
  {
    slug: "dementia-caregiving-everyday-communication",
    title: "Dementia Caregiving: Small Ways to Make Everyday Communication Easier",
    summary:
      "A gentle guide to person-centred communication, dignity and collaborating with a loved one's treating clinician.",
    pillar: "Caregiver Resilience",
    audience: "Family caregivers",
    readerQuestion: "What gentle communication principles may help when caring for someone living with dementia?",
    intro:
      "Changes in memory and language can reshape everyday conversations for both families and a person living with dementia. Calm, person-centred communication keeps dignity, warmth and connection at the heart of daily care.",
    sections: [
      {
        heading: "Lead with warmth and presence",
        paragraphs: [
          "Even when words become harder to follow, tone of voice, facial expression and gentle eye contact continue to convey reassurance and respect. Approach from the front, use the person's name and offer a warm smile before speaking.",
        ],
      },
      {
        heading: "Create a calmer surrounding space",
        paragraphs: [
          "Background noise from television, traffic or overlapping family conversations can make processing words tiring. Stepping into a quieter corner, lowering distractions and keeping one conversation going at a time often helps interactions feel easier.",
        ],
      },
      {
        heading: "Use clear sentences and unhurried pacing",
        paragraphs: [
          "Short, everyday sentences focused on one idea at a time are easier to follow than rapid multi-part questions. After speaking, pause patiently to allow extra time for your loved one to respond in their own way.",
          "Visual cues—gently showing a cup of tea or pointing towards a favourite chair—often communicate kindness and clarity alongside words.",
        ],
      },
      {
        heading: "Partner with the treating healthcare team",
        paragraphs: [
          "Because every person living with dementia experiences unique changes over time, keep brief notes on new patterns in communication, sleep or mood. Sharing these observations with the person's treating physician, neurologist or geriatric team supports timely, individualised care.",
        ],
      },
    ],
    outline: [
      "Person-centred communication that respects dignity",
      "Reducing background noise and distractions",
      "Using clear, simple sentences and a calm pace",
      "Allowing extra time to listen and respond",
      "Noting and discussing changes with the person's treating clinician",
    ],
    body: [],
    takeaways: [
      "Calm surroundings, warmth and unhurried pacing preserve dignity in everyday moments.",
      "Adapt communication gently to the individual person rather than rigid rules.",
      "Share noticeable or sudden changes promptly with the person's treating clinician.",
    ],
    safetyNote:
      "General communication guidance complements ongoing medical care from the person's treating healthcare team.",
    relatedService: {
      label: "Caregivers & Family Support",
      href: "/support/caregivers-family",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 7. Caregiver Resilience
  {
    slug: "caregiver-fatigue-why-your-wellbeing-matters",
    title: "Caregiver Fatigue: Why Your Well-being Matters Too",
    summary:
      "A compassionate guide exploring the emotional load of caregiving, sharing responsibilities, respite and supportive care.",
    pillar: "Caregiver Resilience",
    audience: "Family caregivers",
    readerQuestion: "How can family caregivers recognise strain and protect their own sustainability?",
    intro:
      "Caring for a loved one can be deeply meaningful and genuinely exhausting at the same time. Looking after your own rest and emotional steadiness is a vital part of caring sustainably over the long term.",
    sections: [
      {
        heading: "Honouring the weight you carry",
        paragraphs: [
          "Caregiving often weaves together physical tasks, appointments, household decisions and quiet emotional worry. Feeling tired, stretched thin or frustrated reflects how much you have been carrying—it reflects your humanity, not a lack of love.",
        ],
      },
      {
        heading: "Noticing gentle signals for extra support",
        paragraphs: [
          "Early signals of caregiver fatigue can include disrupted sleep, irritability, difficulty focusing on your own tasks, feeling isolated from friends, or putting off your own health check-ups.",
          "Noticing these cues early invites compassionate adjustments before exhaustion deepens.",
        ],
      },
      {
        heading: "Sharing responsibilities realistically",
        paragraphs: [
          "In many households, care gradually falls onto one primary person. Holding a calm family conversation to list concrete tasks—groceries, pharmacy runs, accompanying appointments, or sitting together for an evening—makes it easier for relatives to step into clear, manageable roles.",
        ],
      },
      {
        heading: "Building respite and support into your routine",
        paragraphs: [
          "Even brief planned pauses—an hour for a walk, meeting a friend, joining a caregiver support group, or speaking with a professional—help restore patience and perspective. Exploring local respite resources and keeping connected with healthcare teams strengthens the circle of care around both you and your loved one.",
        ],
      },
    ],
    outline: [
      "Recognising the ongoing emotional and physical load of caregiving",
      "Common signals that additional support may be helpful",
      "Sharing responsibilities realistically within a family",
      "Exploring respite options and practical support networks",
      "Knowing when to seek professional support",
    ],
    body: [],
    takeaways: [
      "Seeking rest and support is a meaningful way to care sustainably.",
      "Breaking caregiving into specific, shared tasks helps relatives contribute reliably.",
      "Professional and community support networks strengthen care for the whole family.",
    ],
    safetyNote:
      "Always pair general caregiver education with timely professional care whenever strain feels persistent.",
    relatedService: {
      label: "Caregivers & Family Support",
      href: "/support/caregivers-family",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 8. Workplace Well-being
  {
    slug: "work-stress-difficulty-switching-off",
    title: "Work Stress and the Difficulty of Switching Off",
    summary:
      "A practical guide exploring workload boundaries, transition rituals, realistic recovery time and supportive next steps.",
    pillar: "Workplace Well-being",
    audience: "Professionals",
    readerQuestion: "Why can it feel so difficult to disconnect from work, and what small shifts may help?",
    intro:
      "Even after a laptop closes, attention and mental momentum often keep running into evenings and weekends. Gentle boundaries and small transition cues can help mark the shift from workday demands to genuine rest.",
    sections: [
      {
        heading: "Why blurred boundaries linger",
        paragraphs: [
          "Hybrid work, mobile messaging and overlapping time zones blur the physical lines that once separated office and home. Unfinished to-do lists also keep the mind looping, trying to remember details for tomorrow.",
        ],
      },
      {
        heading: "Create a small shutdown ritual",
        paragraphs: [
          "A five-minute closing routine gives your mind permission to pause. Try jotting down your top two priorities for tomorrow, closing open tabs, silencing non-urgent notifications and writing a clear stopping time when possible.",
          "Physical cues reinforce the shift—stepping outside for a short walk, changing into comfortable clothes, playing music or sharing tea with family.",
        ],
      },
      {
        heading: "Think in realistic recovery windows",
        paragraphs: [
          "Restful recovery works best in small, repeatable moments woven through real schedules rather than waiting solely for rare long holidays. Ten quiet minutes between meetings, stepping away from screens during lunch, or protecting one offline hour each evening builds steadier energy.",
        ],
      },
      {
        heading: "Open conversations around capacity",
        paragraphs: [
          "When workload feels consistently unsustainable, calm conversations with managers or teammates about priorities, timelines and focus time can help rebalance demands. And whenever ongoing pressure affects sleep, mood or everyday enjoyment, speaking with a qualified professional adds grounded support.",
        ],
      },
    ],
    outline: [
      "Workload pressures and blurred work-home boundaries",
      "Small transition rituals between work mode and personal time",
      "Approaching recovery realistically in busy schedules",
      "Constructive communication around capacity and expectations",
      "Recognising when further professional support may help",
    ],
    body: [],
    takeaways: [
      "Small transition cues help your mind mark the shift from work to personal time.",
      "Realistic, everyday recovery moments fit busy schedules better than rare resets.",
      "Ongoing stress that affects sleep or daily life benefits from added support.",
    ],
    safetyNote:
      "Personal habits support recovery best alongside healthy workplace conversations and professional care when needed.",
    relatedService: {
      label: "Professional Stress & Burnout",
      href: "/support/workplace-wellbeing",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 9. Workplace Well-being
  {
    slug: "burnout-awareness-work-related-exhaustion",
    title: "Burnout Awareness: Understanding Work-related Exhaustion",
    summary:
      "A clear, balanced guide distinguishing everyday tiredness from persistent work-related strain and exploring sustainable responses.",
    pillar: "Workplace Well-being",
    audience: "Professionals and managers",
    readerQuestion: "How is burnout understood thoughtfully, and how does it differ from ordinary tiredness?",
    intro:
      "The word burnout is widely used, yet thoughtful definitions matter. Recognising persistent work-related strain with care—looking at both workplace contributors and personal recovery—helps professionals and teams respond constructively.",
    sections: [
      {
        heading: "Ordinary tiredness versus persistent work-related strain",
        paragraphs: [
          "After an intense project or demanding week, tiredness usually eases with rest, sleep and a lighter weekend. Persistent work-related exhaustion feels heavier—energy stays depleted even after breaks, work feels increasingly draining, and focus or sense of connection gradually narrows.",
          "In international health frameworks, burnout is understood specifically as an occupational phenomenon tied to chronic, unmanaged workplace stress rather than a personal shortcoming.",
        ],
      },
      {
        heading: "Look at workplace contributors, not just individual effort",
        paragraphs: [
          "High sustained workload, unclear expectations, limited autonomy, inadequate recognition and weak recovery norms all contribute to strain. Meaningful responses look at how work is organised alongside personal coping habits.",
        ],
      },
      {
        heading: "Constructive ways professionals and teams can respond",
        paragraphs: [
          "For individuals, naming capacity honestly, protecting recovery windows and reconnecting with restorative activities outside work are grounded starting points. For managers and teams, predictable expectations, respect for offline hours and psychological safety make a lasting difference.",
        ],
      },
      {
        heading: "Partnering with clinical care when helpful",
        paragraphs: [
          "Because persistent exhaustion can overlap with physical or mental health concerns, consulting a qualified medical or mental health professional brings individualised perspective and appropriate care whenever daily life feels affected.",
        ],
      },
    ],
    outline: [
      "Careful definition grounded in authoritative references",
      "Distinguishing everyday tiredness from persistent work-related strain",
      "Workplace contributors alongside individual context",
      "Individual and organisational ways to respond thoughtfully",
      "When professional medical or mental health assessment is appropriate",
    ],
    body: [],
    takeaways: [
      "Burnout reflects chronic workplace stress—not a personal weakness.",
      "Effective responses combine individual recovery habits with supportive team practices.",
      "Qualified clinical review brings individual clarity whenever exhaustion persists.",
    ],
    safetyNote:
      "General education encourages awareness and constructive action alongside professional medical assessment when needed.",
    relatedService: {
      label: "Professional Stress & Burnout",
      href: "/support/workplace-wellbeing",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },

  // 10. Individual Resilience
  {
    slug: "building-a-personal-support-routine",
    title: "Building a Personal Support Routine That Fits Real Life",
    summary:
      "A grounded guide on starting small with realistic routines, rest, social connection and steady everyday resilience.",
    pillar: "Individual Resilience",
    audience: "Adults balancing several responsibilities",
    readerQuestion: "How can adults build simple, sustainable support routines amid full schedules?",
    intro:
      "Well-being advice often assumes unlimited free time. A truly supportive routine bends gently around real responsibilities—starting small with habits that replenish your energy rather than adding another task to your list.",
    sections: [
      {
        heading: "Start smaller than feels ambitious",
        paragraphs: [
          "Lasting habits rarely come from dramatic Monday overhauls. Choose one steady anchor—five quiet minutes with morning tea, a ten-minute evening stretch, or stepping into daylight after lunch—that feels genuinely doable even on busy days.",
        ],
      },
      {
        heading: "Protect everyday rest and sleep rhythms",
        paragraphs: [
          "Steady sleep times, dimming bright screens before bed, hydrating well and gentle movement provide the physical base for emotional steadiness. Aim for progress and kindness rather than rigid perfection.",
        ],
      },
      {
        heading: "Stay connected with trusted people",
        paragraphs: [
          "Resilience grows in connection. A brief check-in call with a friend, laughing with family or joining a shared interest group reminds you that you carry life's responsibilities inside a wider circle of care.",
        ],
      },
      {
        heading: "Notice when extra support can help",
        paragraphs: [
          "Daily routines are wonderful foundations—and sometimes life calls for more than self-guided habits. Reaching out to a trusted professional when transitions feel heavy or stress lingers is a thoughtful step towards lasting well-being.",
        ],
      },
    ],
    outline: [
      "Starting small with realistic, repeatable habits",
      "Designing routines that bend around real responsibilities",
      "Staying connected with trusted social support",
      "General education on sleep and everyday rest",
      "Quiet reflection and noticing early signs of strain",
      "Partnering with professional support when helpful",
    ],
    body: [],
    takeaways: [
      "Small, repeatable anchors are easier to sustain than ambitious overhauls.",
      "Everyday rest and trusted social connection form the base of steady resilience.",
      "Professional support complements daily routines whenever life feels especially full.",
    ],
    safetyNote:
      "Personal routines support daily wellness alongside qualified care whenever deeper guidance helps.",
    relatedService: {
      label: "Individual Wellness",
      href: "/support/individual-wellness",
    },
    authorName: "Mindful Life Editorial",
    reviewStatus: "Published",
    reviewedBy: null,
    reviewedAt: null,
    publishedAt: "December 2026",
    updatedAt: null,
    references: [],
    disclaimer: GENERAL_DISCLAIMER,
  },
];
