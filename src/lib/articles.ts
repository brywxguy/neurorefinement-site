// ============================================================
// BLOG ARTICLES — single source for /blog and /blog/[slug].
// Body format: paragraphs separated by blank lines; "## " starts a heading; lines starting
// with "- " form a list; [text](/path) is a link; **text** is bold.
// Rules: no medical claims (no diagnose/treat/cure/heal, no guarantees, no outcomes promised
// for a condition, never a replacement for medical care). Cite only verified sources.
// ============================================================

export type Reference = { text: string; url?: string }

export type Article = {
  slug: string
  title: string
  description: string
  category: string
  /** ISO date. Set to the real publish date when the article goes live. */
  date: string
  body: string
  references?: Reference[]
  related: Array<{ label: string; href: string }>
}

export const ARTICLE_AUTHOR = 'Bryan Thunstrom'
const PUBLISHED = '2026-12-10'

export const REFS = {
  hillier2015: {
    text: 'Hillier S, Worley A. The effectiveness of the Feldenkrais method: a systematic review of the evidence. Evid Based Complement Alternat Med. 2015;2015:752160. doi:10.1155/2015/752160. PMID 25949266.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25949266/',
  },
  palmer2017: {
    text: 'Palmer CF. Feldenkrais Movement Lessons Improve Older Adults’ Awareness, Comfort, and Function. Gerontol Geriatr Med. 2017;3:2333721417724014. doi:10.1177/2333721417724014. PMID 28840179.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/28840179/',
  },
  verrel2015: {
    text: 'Verrel J, Almagor E, Schumann F, Lindenberger U, Kühn S. Changes in neural resting state activity in primary and higher-order motor areas induced by a short sensorimotor intervention based on the Feldenkrais method. Front Hum Neurosci. 2015;9:232. doi:10.3389/fnhum.2015.00232. PMID 25972804.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/25972804/',
  },
  kleim2008: {
    text: 'Kleim JA, Jones TA. Principles of experience-dependent neural plasticity: implications for rehabilitation after brain damage. J Speech Lang Hear Res. 2008;51(1):S225–39. doi:10.1044/1092-4388(2008/018). PMID 18230848.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/18230848/',
  },
  nudo1996: {
    text: 'Nudo RJ, Wise BM, SiFuentes F, Milliken GW. Neural substrates for the effects of rehabilitative training on motor recovery after ischemic infarct. Science. 1996;272(5269):1791–4. doi:10.1126/science.272.5269.1791. PMID 8650578.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/8650578/',
  },
  merzenich1996: {
    text: 'Merzenich MM, Jenkins WM, Johnston P, Schreiner C, Miller SL, Tallal P. Temporal processing deficits of language-learning impaired children ameliorated by training. Science. 1996;271(5245):77–81. doi:10.1126/science.271.5245.77. PMID 8539603.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/8539603/',
  },
  langer1990: {
    text: 'Langer EJ, Chanowitz B, Palmerino M, Jacobs S, Rhodes M, Thayer P. Nonsequential development and aging. In: Alexander CN, Langer EJ, eds. Higher Stages of Human Development: Perspectives on Adult Growth. New York: Oxford University Press; 1990:114–136. (Book chapter; not peer-reviewed.)',
  },
  langer2009: {
    text: 'Langer EJ. Counterclockwise: Mindful Health and the Power of Possibility. New York: Ballantine Books; 2009.',
  },
  pagnini2019: {
    text: 'Pagnini F, Cavalera C, Volpato E, et al. Ageing as a mindset: a study protocol to rejuvenate older adults with a counterclockwise psychological intervention. BMJ Open. 2019;9(7):e030411. doi:10.1136/bmjopen-2019-030411. PMID 31289097. (Study protocol.)',
    url: 'https://pubmed.ncbi.nlm.nih.gov/31289097/',
  },
  nct03552042: {
    text: 'ClinicalTrials.gov NCT03552042. Ageing as a Mindset: A Counterclockwise Experiment to Rejuvenate Older Adults. Status: completed; no results posted when checked (December 2026).',
    url: 'https://clinicaltrials.gov/study/NCT03552042',
  },
  naserizadeh2023: {
    text: 'Naserizadeh S, Taghvaei D, Davoodi H. Determining the Effectiveness of Anat Baniel Neuro-Motor Intervention on Stereotyped Behavior and Social Interactions of Children with Autism Spectrum Disorder. Middle Eastern Journal of Disability Studies. 2023;13:156.',
    url: 'https://jdisabilstud.org/article-1-2567-en.html',
  },
} satisfies Record<string, Reference>

const FELDENKRAIS_MARKS =
  'Feldenkrais®, Feldenkrais Method®, Functional Integration® and Awareness Through Movement® are service marks of the Feldenkrais Guild® of North America. Anat Baniel Method® and NeuroMovement® are trademarks of their respective owner. NeuroRefinement is independent and not affiliated with or endorsed by them. Bryan Thunstrom is a certified Anat Baniel Method® NeuroMovement® practitioner, not a Feldenkrais practitioner.'

export const articles: Article[] = [
  {
    slug: 'chiropractic-massage-acupuncture-neuromovement',
    title: 'Chiropractic, Massage, Acupuncture… and Now Your Brain: How NeuroMovement Is Different',
    description:
      'Most hands-on care works on muscles, joints or energy pathways. NeuroMovement works on something else: how your brain organizes movement. Here is what that means, and how it fits alongside the care you already love.',
    category: 'Foundations',
    date: PUBLISHED,
    related: [
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'Start Here questionnaire', href: '/start-here' },
      { label: 'Research behind the method', href: '/research' },
    ],
    body: `Ask ten friends what they do when their back tightens up and you'll hear the same familiar list. A chiropractor. A massage therapist. An acupuncturist. Maybe a physical therapist or a yoga class. Each of these has earned its place, and each has loyal fans for good reasons.

Then someone mentions the Anat Baniel Method® NeuroMovement®, and the room goes quiet. "Neuro-what?"

That pause is exactly why I'm writing this. NeuroMovement isn't a new kind of massage or a gentler adjustment. It sits in a different category altogether, and once you see the category, it becomes much easier to understand what a lesson is, who tends to enjoy it, and how it can sit comfortably alongside everything else you already do.

## What the familiar approaches focus on

Here's a simple, respectful way to think about the big three.

- **Chiropractic** focuses on the joints, especially the spine, and on how they move and line up.
- **Massage** focuses on soft tissue: muscles, fascia and the tension held in them.
- **Acupuncture** comes from Traditional Chinese Medicine and works with specific points and pathways in the body.

Every one of these is something a skilled practitioner does to or for your tissues. You lie down, they apply their expertise, and many people walk out feeling looser, lighter or calmer. That's valuable, and I'd never tell anyone to stop doing something that helps them feel good.

## What NeuroMovement focuses on: the learner

NeuroMovement starts from a different question. Instead of asking "What's wrong with this tissue?", it asks "How is this person's brain organizing movement right now, and what new options could it discover?"

Every movement you make, from reaching for a mug to turning to look over your shoulder, is organized by your nervous system. Over the years your brain settles into habits: the way you stand, the way you breathe, the side you lean on, the muscles you brace when you're worried. Most of those habits are invisible to you. They just feel like "how I am."

A NeuroMovement lesson is designed to make those habits visible to your brain and then offer it alternatives. That's why I call it learning rather than treatment. Nothing is being fixed, cracked, kneaded or needled. Your brain is being given new information, and it does what brains love to do with new information: it learns.

## What a lesson actually looks like

In a one-on-one [Functional Synthesis lesson](/functional-synthesis), you lie fully clothed on a low, padded table. I use gentle touch and small, slow movements to help your nervous system notice how you're moving, and to suggest other possibilities. It's quiet, curious work. Movements are tiny and always inside your comfort zone. There's no stretching to the edge and no pushing through.

In a group lesson, which the method calls Transformational Movement Lessons, you follow spoken instructions lying on the floor or sitting in a chair. A moving blanket or similar flat, slightly weighted blanket (yoga mats tend to be too grippy), or a carpeted floor is just fine. Again, movements are slow and small, with lots of pauses to notice what changed.

People commonly describe feeling taller, lighter, more balanced or more "put together" afterward. Some notice they can turn their head further, breathe more fully, or stand up from a chair with less effort. Those are the kinds of changes a learning-based approach is designed to invite, because your brain has found an easier way to do something it was already doing.

## Why gentle and slow?

This is the part that surprises people the most. If you want change, shouldn't you work hard?

When it comes to learning, the answer is often no. Think about trying to hear a whisper in a noisy room. The louder the room, the harder it is to notice anything subtle. Your nervous system works in a similar way. When a movement is big, fast or effortful, your brain is busy just getting it done. When a movement is small, slow and easy, your brain has room to notice differences, and noticing differences is how it learns.

Anat Baniel built her method around this idea, along with what she calls the Nine Essentials: movement with attention, slowness, variation, subtlety, enthusiasm, flexible goals, the learning switch, imagination and dreams, and awareness. You'll feel every one of them in a lesson.

## What the research has looked at

The research on this family of methods is still growing, and I want to be honest about that. A 2015 systematic review of the Feldenkrais Method (the approach Anat Baniel's work grew from) found evidence in favor of improved balance in older adults, with single studies reporting reduced perceived effort and more comfort. The reviewers noted the effects seemed general rather than tied to any disease, which fits the idea that this is a learning process. You can read more on the [Research page](/research).

## Can you do both?

Absolutely. Many of the people I work with also see a chiropractor, get regular massage or have acupuncture. NeuroMovement isn't a replacement for any of them, and it's never a replacement for medical care. It's a different tool that works on a different layer: the brain's map of how you move.

Some people find that combination especially satisfying. The massage helps the tissue feel softer; the lesson helps the brain discover a way of moving that doesn't recreate the same tension tomorrow.

## So how do you know if it's for you?

People who tend to enjoy this work are curious about their own bodies, tired of forcing, and open to the idea that small changes can add up. Athletes, desk workers, older adults, parents of children with special needs and people living with long-standing discomfort all find their way here, often for different reasons.

The easiest way to find out is to feel it for yourself.

## Try it for yourself

Start with the [free audio lesson, The Reset](/lessons/free-intro-reset). It's free with your email and takes nothing more than a comfortable place to lie down. If you'd like a personal recommendation, take the three-minute [Start Here questionnaire](/start-here). And if you're near Carlsbad or anywhere in North County San Diego, you're welcome to book a free 20-minute intro call through the [Functional Synthesis page](/functional-synthesis#booking) so we can talk about what you're hoping for.`,
    references: [REFS.hillier2015],
  },
  {
    slug: 'feldenkrais-anat-baniel-neuromovement-connection',
    title: 'Feldenkrais, Anat Baniel and NeuroMovement: What’s the Connection?',
    description:
      'If you have searched for "Feldenkrais near me" and landed here, this is for you. A plain-language history of Moshe Feldenkrais, Anat Baniel and the Anat Baniel Method NeuroMovement, and how they relate.',
    category: 'History',
    date: PUBLISHED,
    related: [
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'About Bryan', href: '/about' },
      { label: 'Research behind the method', href: '/research' },
    ],
    body: `A surprising number of people find NeuroRefinement while searching for a Feldenkrais practitioner. That makes sense: the two approaches share a family tree. But they're not the same thing, and the names can get confusing. Here's the story, told simply.

## Moshe Feldenkrais: a physicist who studied how we move

Moshe Feldenkrais (1904–1984) was an engineer and physicist with an unusual second life as a judo pioneer. When a serious knee injury threatened his ability to walk, he set out to understand movement from the inside. He drew on physics, anatomy, psychology and his martial arts training, and he kept asking one question: how does the nervous system learn to move well?

His answer became a whole approach to learning through movement. He taught it in two forms. Group lessons, spoken aloud while students moved slowly on the floor, which he called Awareness Through Movement®. And hands-on, one-on-one lessons, which he called Functional Integration®. His book *Awareness Through Movement* (1972) is still in print and still worth reading.

The core insight was radical for its time: the way we move is learned, so it can be relearned. Not by drilling, but by attention, slowness and variation.

## Anat Baniel: one of his closest students

Anat Baniel studied and worked closely with Feldenkrais for many years, including in his work with children. She brought her own background and observations to what she learned, especially about how children and adults learn best, and over time she developed her own method: the Anat Baniel Method® NeuroMovement®.

Her method organizes the learning process around what she calls the Nine Essentials: movement with attention, slowness, variation, subtlety, enthusiasm, flexible goals, the learning switch, imagination and dreams, and awareness. She describes them in her books *Move Into Life* (2009), for adults, and *Kids Beyond Limits* (2012), for parents of children with special needs.

## So how do the names fit together?

Here is the simplest way I know to put it.

- **The Feldenkrais Method®** is Moshe Feldenkrais's approach. In the United States, the Feldenkrais Guild® of North America holds the service marks for Feldenkrais®, Feldenkrais Method®, Functional Integration® and Awareness Through Movement®, and certifies practitioners (Guild Certified Feldenkrais Practitioners).
- **The Anat Baniel Method® NeuroMovement®** is Anat Baniel's method, built on that foundation. It has its own training and certification.
- **Functional Synthesis** is the name for one-on-one, hands-on lessons in the Anat Baniel Method. It grows out of the hands-on lessons Moshe Feldenkrais developed, which he called Functional Integration®.
- **Transformational Movement Lessons (TML)** are the Anat Baniel Method's group lessons, done lying down, sitting or standing while you follow spoken guidance.

## Where I fit in

I completed the Anat Baniel Method Professional Training Program (540 hours) in 2011, training directly under Anat Baniel. I'm a certified Anat Baniel Method® NeuroMovement® practitioner. I'm not a Feldenkrais practitioner and I don't offer Functional Integration® lessons; those are taught by Guild Certified Feldenkrais Practitioners.

What I offer is Functional Synthesis, one-on-one at my home studio in Carlsbad, plus Transformational Movement Lessons. If you've been looking for a Feldenkrais-style hands-on lesson, this is a close relative: gentle, slow, curious and deeply respectful of how your nervous system learns.

## What the two approaches share

If you've had Feldenkrais lessons, much of a NeuroMovement lesson will feel familiar.

- Movements are small and slow, never forced.
- The focus is on noticing, not on "doing it right."
- Variation matters: you explore many ways of doing a movement rather than repeating one.
- The goal is learning, not fixing.

People in both traditions commonly report feeling taller, lighter and more at ease after a lesson, and noticing simple everyday movements becoming smoother.

## What the research has looked at

Most published research so far studies the Feldenkrais Method. A 2015 systematic review of 20 randomized trials found evidence in favor of improved balance in older adults, and single studies reporting reduced perceived effort and greater comfort. A 2015 brain-imaging study found that a brief, gentle hands-on intervention adapted from the method produced short-term changes in resting activity in motor areas of the brain. And a 2017 study of older adults found Feldenkrais lessons helpful for promoting balance, mobility and confidence.

Research on the Anat Baniel Method specifically is newer. A 2023 quasi-experimental study of 30 children with autism spectrum disorder, with a control group, found significantly lower stereotyped behavior and better social interaction scores after eight Anat Baniel Method sessions compared with routine rehabilitation alone. It's a small study, and more research is needed, but it's an encouraging start. The [Research page](/research) collects these and more.

## If you've had Feldenkrais lessons before

People who come to me after Feldenkrais lessons usually feel at home quickly. You'll recognize the slow pace, the pauses to notice, and the sense that nothing is being done to you. What may feel different is the emphasis Anat Baniel places on her Nine Essentials, especially enthusiasm and flexible goals, and the way a Functional Synthesis lesson follows whatever your nervous system seems most curious about that day. Bring your experience with you. It often makes the first lesson richer, because you already know how to listen to small changes.

## Why the history matters

Knowing the lineage helps you choose. If you specifically want a Guild Certified Feldenkrais Practitioner, the Guild's directory is the place to look. If you're looking for gentle, brain-based, hands-on lessons in that same spirit, NeuroMovement may be exactly what you're after.

## Feel the family resemblance

The best way to understand any of this is to experience it. Try the [free audio lesson, The Reset](/lessons/free-intro-reset), take the [Start Here questionnaire](/start-here), or book a free 20-minute intro call on the [Functional Synthesis page](/functional-synthesis#booking). I'd be glad to answer your questions about how it compares with what you've tried before.

*${FELDENKRAIS_MARKS}*`,
    references: [REFS.hillier2015, REFS.verrel2015, REFS.palmer2017, REFS.naserizadeh2023],
  },
  {
    slug: 'is-getting-old-really-about-age',
    title: 'Is Getting Old Really About Age? How to Keep Your Brain Moving Young',
    description:
      'Stiffness, shuffling, a narrowing range and shaky balance are often blamed on age. Many of these changes are not inevitable. Here is how the brain settles into fewer movement options, and how a regular lesson habit is designed to keep it learning.',
    category: 'Vitality',
    date: PUBLISHED,
    related: [
      { label: 'Classes on Zoom', href: '/classes' },
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'Free audio lesson', href: '/lessons/free-intro-reset' },
    ],
    body: `Watch someone get up from a low couch and you can usually guess their age within a decade. Not from their face, but from how they move: the rocking, the hand on the knee, the little grunt, the careful first steps.

We call that "getting old." But here's a question worth sitting with: how much of it is really about the number of birthdays, and how much is about something we can actually change?

## The quiet narrowing

Think about how a child moves. They roll, crawl, squat, twist, hang, tumble and sit in a dozen odd positions, often in a single afternoon. Their brain is constantly exploring options.

Now think about a typical adult week. We sit in the same chairs, walk on the same flat floors, reach for the same shelves and sleep on the same side. Year after year, the menu of movements we actually use gets shorter.

Your brain is efficient. Movements you don't use get less attention, and the ones you repeat become the default. Over decades, that efficiency quietly narrows your options. The neck turns a little less. The steps get a little shorter. The hips stop rotating much at all. Balance gets less practice, so it gets less reliable, and then confidence drops, so we move even less.

None of that feels like a decision. It just feels like aging. But much of what we call "getting old" (the stiffness, the shuffling, the narrowing range, the loss of balance and confidence) is partly the brain settling into fewer, more habitual movement options.

That's the hopeful part. Habits can change.

## Your brain keeps its ability to learn

For a long time, people believed the adult brain was more or less fixed. Neuroscience has overturned that idea. Learning reshapes the brain throughout life. In their widely cited review of experience-dependent neural plasticity, Kleim and Jones describe principles such as "use it or lose it" and "use it and improve it." They also note that age matters: plasticity happens more readily in younger brains. But "more readily" isn't the same as "only." Older brains keep learning too.

That's why I'm so optimistic about this work for older adults. Many of the changes we blame on age are not inevitable, and people often regain ease and range they thought were gone.

## What the research on older adults has found

The Anat Baniel Method grew out of the work of Moshe Feldenkrais, and most of the published research so far studies the Feldenkrais Method.

- A 2015 systematic review of 20 randomized trials pooled results from several studies and found evidence in favor of improved balance in ageing populations, including faster times on the Timed Up and Go test and longer functional reach.
- A 2017 controlled study of older adults (median age 76) found that attending more lessons was linked with better functional reach and better scores on a measure of everyday function, and that more people in the lesson group reported positive changes in activities that mattered to them. The author concluded the lessons were helpful for promoting balance, mobility and confidence.

These are encouraging findings, not guarantees. They fit the bigger picture: give the brain rich, varied, attentive movement, and it keeps learning.

## How NeuroMovement is designed to push back

Most exercise asks you to do more: more reps, more weight, more stretch. NeuroMovement asks you to notice more. Lessons use small, slow, varied movements with lots of attention, because that's the kind of input that helps the brain discover new options instead of repeating old ones.

In a lesson, you might explore how your pelvis, ribs and head can move together as you turn, or find out how many ways there are to shift your weight from one foot to the other. Afterward, people commonly report standing taller, walking more smoothly, turning more easily and feeling steadier on their feet.

There are two ways to bring this into your life.

- **One-on-one lessons.** In a [Functional Synthesis lesson](/functional-synthesis), I use gentle touch to help your brain feel options it can't easily find on its own. It's a powerful way to start, or to work on something specific, like getting up from the floor or turning to look behind you while driving.
- **Transformational Movement Lessons as a regular practice.** This is the part I'm most excited about. Group lessons, done lying down, sitting or standing, can become part of your week the same way walking or yoga does. They're designed to keep the brain learning, week after week.

## Building a lesson habit that sticks

The people who seem to get the most from this work aren't the ones who work hardest. They're the ones who keep showing up. Here's how to make that easy.

- **Pick a rhythm, not a resolution.** Twice a week is a lovely start. A short daily practice is even better. Choose a time that's already free, like after morning coffee.
- **Keep it short.** Ten to twenty minutes of attentive movement does more than an hour you dread. Stop while it still feels good.
- **Go slower than you think you should.** If you're straining, you're past the learning zone. Make the movement smaller and lighter.
- **Vary it.** Rotate lessons lying down, seated and standing. Variation is one of the things the brain learns from.
- **Notice before and after.** Stand up and feel how you're standing before a lesson, then again after. Those small differences keep you curious.
- **Bring it into the day.** Try a little of what you explored while you wait for the kettle, stand in line or get out of the car.
- **Pair it with what you love.** Walk, garden, dance, play pickleball. Lessons tend to make the activities you enjoy feel easier, and those activities keep you moving.
- **Book a check-in.** Every so often, a one-on-one lesson can refresh your practice and help with anything that's been nagging.

## Safety first, always

Lessons are gentle, but please check with your healthcare provider before starting any new movement practice, especially if you have a medical condition or a history of falls. This work is educational, not medical treatment, and it's meant to sit alongside the care you already receive.

## Start this week

You don't have to wait for a better age to start moving younger. Begin with the [free audio lesson, The Reset](/lessons/free-intro-reset); it's free with your email and you can do it today. If you'd like a regular group practice, the Seated Ease series meets live on Zoom on Tuesday mornings, Pacific time, for six weeks starting January 19, 2027; see [Classes](/classes) for details. And if you'd rather talk first, book a free 20-minute intro call on the [Functional Synthesis page](/functional-synthesis#booking).

Your brain is still learning. Let's give it something good to learn.`,
    references: [REFS.kleim2008, REFS.hillier2015, REFS.palmer2017],
  },
  {
    slug: 'counterclockwise-ellen-langer-how-we-age',
    title: 'Turning Back the Clock: What Ellen Langer’s Counterclockwise Study Says About How We Age',
    description:
      'In 1979, a small group of older men spent a week living as if it were 1959. The story has become famous. Here is what the study actually did, what it reported, its real limits, and what it suggests about attention, mindset and keeping the brain learning.',
    category: 'Vitality',
    date: PUBLISHED,
    related: [
      { label: 'Is Getting Old Really About Age?', href: '/blog/is-getting-old-really-about-age' },
      { label: 'Mindful reframing and the NeuroRefinement approach', href: '/about' },
      { label: 'Classes on Zoom', href: '/classes' },
    ],
    body: `Picture a quiet retreat in New England. The magazines on the coffee table are from 1959. The radio plays music from 1959. The television shows black-and-white programs from 1959. And a small group of men in their seventies and eighties have been asked to do something unusual for a week: not to remember 1959, but to live as if it were 1959 right now.

That's the outline of what has become one of the most talked-about experiments in the psychology of aging: Harvard psychologist Ellen Langer's "counterclockwise" study. You may have heard it described as proof that we can think ourselves younger. The real story is more modest, and in some ways more interesting. Let's look at it honestly.

## What the study actually did

The study was run in 1979 (some accounts say 1981) by Langer and her colleagues. It was first described in detail in a 1990 book chapter, "Nonsequential Development and Aging," in a volume Langer co-edited, *Higher Stages of Human Development*. She later told the story for a general audience in her 2009 book, *Counterclockwise: Mindful Health and the Power of Possibility*.

According to the chapter, there were 17 participants in total: nine men in the experimental group and eight in a comparison group. Both groups spent time at a retreat surrounded by reminders of 1959, and both discussed the events and culture of that time.

The difference was the frame. The experimental group was asked to talk and write in the present tense, as if 1959 were the present. The comparison group reminisced about 1959 as the past, while knowing they were living twenty years later.

Before and after the week, the researchers took a broad battery of measurements: strength, perception, cognition, hearing, vision, body measurements, gait and posture, among others.

## What it reported

The chapter reports that both groups improved on some measures, which isn't surprising for older adults spending an engaged, social week away from routine. It also reports that the experimental group showed more improvement than the comparison group on several measures, including finger flexibility, near vision in one eye, and a test of attention and processing speed called the digit symbol substitution test.

In other words, the men who were asked to step mentally into a younger version of their lives seemed, on some measures, to move and function a little more like younger men by the end of the week.

## What it didn't show

This is where honesty matters, because the study is often described as far more than it was.

- **It was a small pilot study.** Seventeen men, split into two small groups, is far too few to draw firm conclusions.
- **It wasn't a large randomized trial,** and it was never published in a peer-reviewed journal. It appeared in a book chapter and later in books.
- **The chapter reports few statistics.** It describes directions and some percentages, but not the full data you'd expect from a published trial.
- **Langer herself was cautious.** In her 1989 book *Mindfulness*, she acknowledged that many of the changes might have happened if the men had simply gone on a vacation, and that the researchers couldn't be sure what to attribute them to.

A larger, more formal replication has been planned. In 2019, researchers led by Francesco Pagnini, with Langer as a co-author, published a protocol for a counterclockwise-style study in older adults, and the trial was registered at ClinicalTrials.gov. When I checked in December 2026, the trial was listed as completed, but no results had been posted. Until results appear, the original remains an intriguing pilot, not established science.

## So why does it still matter?

Even with all those caveats, the counterclockwise story keeps resonating, and I think it's because it asks the right question. How much of what we call "old age" is fixed biology, and how much is shaped by expectations, habits and context?

That question is at the heart of Langer's broader work on mindfulness. In her sense of the word, mindfulness isn't meditation. It's the simple act of actively noticing new things, questioning the stories we tell about our limits, and staying open to possibility. When we stop assuming "this is just how it is at my age," we may start to see options we'd stopped looking for.

I find this idea genuinely useful in my own work, and I call that part of it mindful reframing. To be clear: Dr. Langer isn't affiliated with NeuroRefinement and doesn't endorse it. Her research simply shapes how I think and coach.

## Where attention meets movement

Here's the connection I see with NeuroMovement.

Much of what we call "getting old" (stiffness, shuffling, a narrowing range, less confident balance) is partly the brain settling into fewer, more habitual movement options. I wrote about that in [Is Getting Old Really About Age?](/blog/is-getting-old-really-about-age). Our expectations quietly reinforce those habits. We move less because we expect to be stiff, and then we're stiff because we move less.

The Anat Baniel Method® NeuroMovement® is designed to interrupt that loop through the body. Lessons use slow, small, varied movements and a lot of attention. Instead of telling yourself a new story, you give your brain new experiences, and new experiences are what it learns from. You notice that your ribs can soften as you turn. You discover a way of standing up that takes less effort. Each discovery is a small piece of evidence that your options aren't as fixed as you thought.

Mindful reframing and NeuroMovement come at the same goal from two directions. One changes the frame you bring to your body; the other gives your body fresh information. Together, they're designed to keep the brain learning.

## Bringing it into everyday life

You don't need a 1959 retreat to try a little of this.

- **Notice one new thing.** On your next walk, look for something you've never noticed on that route. Attention is a habit too.
- **Catch the age story.** When you hear yourself say "I'm too old for that," get curious instead: what would make it easier to try?
- **Explore, don't drill.** Take a simple movement, like turning to look behind you, and try it slowly in a few different ways.
- **Make lessons a rhythm.** A regular movement lesson, weekly or even daily, is one of the simplest ways to keep giving your brain something new to learn.

## A gentle invitation

If this way of thinking about aging appeals to you, start with the [free audio lesson, The Reset](/lessons/free-intro-reset); it's free with your email. For a regular group practice, the Seated Ease series meets live on Zoom on Tuesday mornings, Pacific time, starting January 19, 2027; see [Classes](/classes). Or book a free 20-minute intro call on the [Functional Synthesis page](/functional-synthesis#booking) and we'll talk about what you'd like to get back to.

The clock may only go one way. How we move through the years is far more open than we've been taught to believe.`,
    references: [REFS.langer1990, REFS.langer2009, REFS.pagnini2019, REFS.nct03552042],
  },
  {
    slug: 'why-forcing-through-pain-often-backfires',
    title: 'Why Forcing Through Pain Often Backfires (and What People Try Instead)',
    description:
      '"No pain, no gain" is deeply ingrained. But for many people living with long-standing discomfort, pushing harder just seems to make the body brace more. Here is a gentler way of thinking about it.',
    category: 'Living Well',
    date: PUBLISHED,
    related: [
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'About Bryan', href: '/about' },
      { label: 'Start Here questionnaire', href: '/start-here' },
    ],
    body: `For nearly two decades, persistent Lyme disease and bilateral Thoracic Outlet Syndrome were part of my daily life. I know what it's like to wake up already negotiating with your body. And for a long time, I handled it the way most of us are taught to: I pushed.

Stretch harder. Strengthen more. Grit your teeth and get through it. "No pain, no gain."

It didn't work for me. Not because I wasn't trying, but because I was trying in a way my nervous system couldn't learn from. This article is about why that happens to so many people, and what I eventually found instead. I want to be clear from the start: this is about learning and comfort, not about treating any condition, and it's never a substitute for working with your healthcare providers.

## The bracing loop

When something hurts, or when your brain expects it to hurt, your body protects itself. Muscles tighten around the area. Breathing gets shallower. You start moving around the sore spot instead of through it. That's a smart short-term response.

The trouble is what happens when it becomes long-term. Bracing becomes a habit. The habit creates more tension. The tension feels uncomfortable, which tells your brain to brace more. Many people describe feeling stuck in exactly that loop.

Now add effort. When you force a stretch or push through a painful movement, your nervous system often responds the only way it knows how: by guarding harder. You might gain a little range in the moment and lose it by the next morning. People commonly tell me some version of, "The harder I work on it, the more it fights back."

## Why the brain needs a different kind of input

Here's the shift that changed everything for me. Movement isn't only about muscles. Every movement is organized by your brain, and your brain learns best under specific conditions: slowly, with attention, with variation, and without threat.

When you strain, your brain is too busy protecting you to notice anything new. When you move slowly and gently, well inside your comfort zone, there's room to notice. You might discover that your shoulder can move with less help from your neck, or that turning your head is easier if your ribs join in. Those discoveries are learning, and learning is something your brain can keep.

That's the heart of the Anat Baniel Method® NeuroMovement®. Instead of forcing change, lessons are designed to give your brain the information it needs to find easier options on its own.

## What people commonly report

I want to be careful here, because everyone is different and I can't promise outcomes for anyone. But some experiences come up again and again after lessons.

- Feeling lighter, taller or more at ease.
- Turning or reaching further without trying harder.
- Noticing less bracing and less effort in everyday movements.
- Moving with more confidence instead of guarding.

One client wrote in a public Google review: "I highly recommend this form of movement and learning as it has helped my recovery from chronic pain." Another described an injured shoulder: "after 3 sessions, my reach improved by 4 inches and I experienced no pain." Those are their own words about their own experiences. Individual results vary.

Research on the Feldenkrais Method, which the Anat Baniel Method grew from, has looked at experiences like these. A 2015 systematic review found single studies reporting reduced perceived effort and greater comfort, and noted that the effects seemed general rather than disease-specific, which fits the idea that this is learning, not treatment.

## What a gentle lesson looks like

In a one-on-one [Functional Synthesis lesson](/functional-synthesis), you lie comfortably, fully clothed, on a low padded table. I use gentle touch to guide small, slow movements, often far away from the area that's bothering you. Sometimes the most useful lesson for a sore shoulder involves the ribs, the pelvis or even the feet, because your brain organizes movement as a whole.

You stay in charge. If anything feels uncomfortable, we change it. There's no pushing to the edge, ever.

## Small things you can try today

- **Shrink it.** Choose a movement that's easy, like turning your head, and do it at half the size, twice as slowly.
- **Pause and notice.** Rest between movements. What changed?
- **Vary it.** Try the same movement with your eyes going the other way, or while breathing out.
- **Stay well inside comfort.** If you're straining, make it smaller.
- **Stop while it feels good.** That's when your brain is most likely to keep what it learned.

## Why "where it hurts" isn't always where we work

It surprises people that a lesson for a sore shoulder might spend most of its time on the ribs, the spine or the way the pelvis shifts as you reach. Your brain doesn't move a shoulder in isolation; it organizes the whole body around every reach. When another part of you learns to share the work, the area that has been doing too much often gets a rest. Many people find that a relief, because it means we don't have to keep poking at the place that already feels guarded.

## A word about your care team

If you're living with persistent pain, please keep working with your physician and other healthcare providers. NeuroMovement is educational wellness, not medical treatment, and it's designed to sit alongside the care you already receive. Many of the people I work with see doctors, physical therapists or other practitioners too.

## A kinder way forward

If you're tired of fighting your own body, I'd love for you to feel what happens when you stop forcing. Try the [free audio lesson, The Reset](/lessons/free-intro-reset), take the three-minute [Start Here questionnaire](/start-here), or book a free 20-minute intro call on the [Functional Synthesis page](/functional-synthesis#booking). You can also read more of my own story on the [About page](/about). Not a cure, I want to be honest about that, but a different relationship with your body.`,
    references: [REFS.hillier2015],
  },
  {
    slug: 'what-happens-in-a-childs-neuromovement-lesson',
    title: 'What Happens in a Child’s NeuroMovement Lesson? A Guide for Parents',
    description:
      'If your child has special needs and someone has mentioned the Anat Baniel Method, you probably have questions. Here is what a lesson actually looks like, what you will be doing, and what parents often notice.',
    category: 'Children & Families',
    date: PUBLISHED,
    related: [
      { label: 'Children with special needs', href: '/children' },
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'Research behind the method', href: '/research' },
    ],
    body: `If you're the parent of a child with special needs, you've probably sat in more waiting rooms than you can count. You've learned new vocabularies, filled out endless forms and become an expert in your child in ways no one prepared you for.

So when someone mentions the Anat Baniel Method® NeuroMovement®, it's natural to wonder: what is this, and what would my child actually be doing? This guide is my attempt to answer the questions parents ask me most.

## A different starting point

Much of the support children receive is built around goals: sit by this age, walk by that one, practice this skill until it sticks. Those goals matter, and the professionals who work toward them do important work.

NeuroMovement starts somewhere else. Instead of focusing on what a child can't do yet, we start with what they can do and what they're curious about. Anat Baniel built her method around the idea that children's brains learn best when they're engaged, interested and not under pressure. Her book for parents, *Kids Beyond Limits*, describes this in detail.

## What a lesson looks like

Here's a typical lesson, though no two are the same.

- **You're there the whole time.** A parent or guardian is always present. Many parents sit right beside the table, and some join in.
- **Your child is comfortable.** Children lie, sit or play on a low, padded table, fully clothed. Toys, books and songs are welcome.
- **Touch is gentle.** I use slow, light touch and small movements to help your child's brain notice new possibilities: how a hip can roll, how the ribs can soften, how a hand can open.
- **We follow your child.** If they want to look at a toy, we use that. If they need a break, we take one. Sessions are often 30 to 45 minutes, sometimes shorter for little ones.
- **Nothing is forced.** There are no drills, no repetitions to get through and no pushing through resistance. If your child is upset, we change what we're doing.

From the outside, it can look surprisingly simple, almost like play. That's intentional. The method is designed to give a child's brain rich new information in a way that feels safe and interesting.

## Why gentle and slow?

A child who is straining or frustrated is busy surviving the moment. A child who is calm and curious has room to notice. Slow, small, varied movements make differences easier for the brain to detect, and noticing differences is how the brain learns.

Anat Baniel describes this through her Nine Essentials, which include movement with attention, slowness, variation, subtlety, enthusiasm and flexible goals. "Flexible goals" is a big one for parents: instead of insisting on one outcome, we stay open to whatever the child's brain is ready to discover next.

## What parents often notice

Every child is different, and I can't promise specific outcomes. But there are things parents commonly tell me.

- Their child seemed more relaxed or more present during and after a lesson.
- Their child tried a new movement or explored a familiar one in a new way.
- Their child showed more curiosity, more engagement or more interest in moving.
- They themselves learned new ways to play and move with their child at home.

Families come for many reasons. Some children have a diagnosis such as cerebral palsy or autism, and some don't have a diagnosis at all. We start with the child in front of us.

## What the research has looked at

Research on the Anat Baniel Method is still early. A 2023 quasi-experimental study in Iran followed 30 children aged 4 to 10 with autism spectrum disorder, with a control group. Children who received eight 90-minute Anat Baniel Method sessions had significantly lower stereotyped behavior scores and better social interaction scores than children who received routine rehabilitation alone. It's one small study, and more research is needed, but it's a meaningful start.

More broadly, decades of neuroscience show that the brain changes with experience. A landmark 1996 study by Michael Merzenich and colleagues found that targeted listening training helped children with language-learning impairments process sounds more effectively. Different children, different approach, but the same big idea: young brains learn from the right kind of input. You can find these studies on the [Research page](/research).

## How it fits with your child's care

NeuroMovement is educational wellness, not medical treatment, and it's never a replacement for your child's doctors, therapists or teachers. Many families use it alongside the care their child already receives. Please keep your child's healthcare providers in the loop and ask them any medical questions.

## Questions parents ask

**How young can a child start?** Children of many ages come for lessons, including infants. We adjust everything to your child.

**How many lessons will we need?** It varies. Some families come for a single lesson to see how their child responds; others come regularly or plan an intensive series. We'll talk about what makes sense for your family.

**Where are lessons?** Lessons are at my home studio in Carlsbad, serving San Diego and North County. Travel is available at my discretion for an added fee, and some families travel to Carlsbad for an intensive series.

## Let's talk

If you're wondering whether this might be a good fit for your child, I'd love to hear about them. Visit the [Children page](/children), take the [Start Here questionnaire](/start-here), or book a free 20-minute intro call through the [Functional Synthesis page](/functional-synthesis#booking). No pressure, just a conversation about your child and what you're hoping for.`,
    references: [REFS.naserizadeh2023, REFS.merzenich1996],
  },
  {
    slug: 'stroke-brain-injury-brain-capacity-to-learn',
    title: 'After a Stroke or Brain Injury: What Neuroscience Says About the Brain’s Capacity to Learn',
    description:
      'For decades, people were told the brain could not change after injury. Research has painted a far more hopeful picture. Here is what scientists have found about learning after brain injury, and where gentle, varied movement lessons can fit.',
    category: 'Neuroplasticity',
    date: PUBLISHED,
    related: [
      { label: 'Functional Synthesis lessons (1:1)', href: '/functional-synthesis' },
      { label: 'Research behind the method', href: '/research' },
      { label: 'Children with special needs', href: '/children' },
    ],
    body: `If you or someone you love has had a stroke or a brain injury, you may have heard some version of "what you regain in the first months is what you get." It's an old idea, and for many people it lands like a door closing.

The science of neuroplasticity tells a more hopeful story: the brain keeps responding to experience throughout life, including after injury. This article walks through what researchers have found, in plain language, and where gentle, varied movement lessons can fit alongside rehabilitation and medical care. It isn't medical advice, and NeuroMovement is never a replacement for your medical team.

## What neuroplasticity means

Neuroplasticity is the brain's ability to change its structure and function in response to experience. Every time you learn something, from a new phone to a new dance step, your brain reorganizes a little. That's not a special feature reserved for children; it's how brains work.

## What the research has found after injury

One of the most influential studies in this field was published in *Science* in 1996 by Randolph Nudo and colleagues. Working with adult squirrel monkeys after a small, stroke-like injury to the part of the motor cortex that controls the hand, they found that without retraining, the hand area in the surrounding healthy cortex continued to shrink. With retraining of skilled hand use, that loss was prevented, and in some cases the hand area expanded into neighboring regions. That reorganization went along with recovery of skilled hand function. The authors concluded that rehabilitative training can shape how the intact brain reorganizes after damage.

In 2008, Jeffrey Kleim and Theresa Jones published a widely cited review of ten principles of experience-dependent neural plasticity, written to help translate neuroscience into rehabilitation. Their principles include:

- **Use it or lose it.** Brain functions that aren't engaged can degrade.
- **Use it and improve it.** Training that drives a function can enhance it.
- **Specificity.** The kind of experience shapes the kind of change.
- **Repetition and intensity matter.** Change often needs sufficient practice.
- **Salience matters.** Experiences that are meaningful to the person are more likely to drive change.
- **Age matters.** Plasticity happens more readily in younger brains, though it continues across life.

They also noted that much is still unknown, and that turning these principles into the best possible care is ongoing work.

## Where gentle, varied lessons fit

This is where I want to be careful and clear. NeuroMovement doesn't replace stroke rehabilitation, physical therapy, occupational therapy, speech therapy or any part of medical care. Those are essential, and the repetition and intensity they provide are part of what research supports.

What NeuroMovement offers is a different kind of input, alongside that care. After a stroke or brain injury, the brain needs new information, not only repetitive drilling. Gentle, varied lessons are designed to give your nervous system rich new information to learn from, alongside the care you already receive.

A few of Kleim and Jones's principles line up naturally with how lessons work:

- **Attention and salience.** Lessons ask you to notice how you move, which makes the experience meaningful to the brain.
- **Variation.** Instead of one movement repeated, lessons explore many small variations, giving the brain more to compare and learn from.
- **Comfort.** Movements are small and slow, well inside what feels safe, so the nervous system isn't busy guarding.

There's also some evidence that gentle, attentive movement interventions affect the brain directly. A 2015 brain-imaging study found that a short, non-intrusive hands-on intervention adapted from the Feldenkrais Method, the approach the Anat Baniel Method grew out of, changed resting activity in motor areas of the brain, at least in the short term. That study was in healthy young adults, not people after stroke, so it shows that this kind of input engages motor regions, not that it produces any particular outcome after injury.

## What a lesson looks like

In a one-on-one [Functional Synthesis lesson](/functional-synthesis), you lie or sit comfortably, fully clothed. I use gentle touch to guide small movements, often starting with the side or area that moves most easily, and then exploring how that ease might connect to other parts of you. We go at whatever pace your nervous system is ready for. Many people find it a calm, even restful, experience.

Family members are welcome to be present, and they often pick up ideas for gentle, curious movement at home.

## What people commonly report

I can't promise outcomes, and every brain and every injury is different. People commonly tell me they feel calmer, more aware of the affected side, or more at ease moving after a lesson. Some notice everyday movements feel a little smoother. Those are the kinds of experiences this learning-based approach is designed to invite.

## Questions worth asking your team

If you're considering adding movement lessons, it's worth talking with your medical and therapy team first. Questions you might ask:

- Is there any reason gentle hands-on movement lessons wouldn't be appropriate for me right now?
- Are there positions or movements I should avoid?
- How can this fit with the exercises you've given me?

## A next step

If you'd like to explore whether lessons might be a good fit, book a free 20-minute intro call on the [Functional Synthesis page](/functional-synthesis#booking) and tell me a little about your situation. You can also start with the [free audio lesson, The Reset](/lessons/free-intro-reset), or take the [Start Here questionnaire](/start-here). Children with brain injuries are welcome too; see the [Children page](/children).

Your brain is still learning. That's not wishful thinking; it's what the research keeps finding.`,
    references: [REFS.nudo1996, REFS.kleim2008, REFS.verrel2015],
  },
]

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug)
}

export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 230))
}
