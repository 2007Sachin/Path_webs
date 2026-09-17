import { Header, Footer, CTA, APP, Dashboard } from '@/app/site';
import { OpportunityList, OutcomeBand, ProofCard, ReadinessPanel, RoadmapPath, RolePicker, StoryHero, StoryRow } from '@/app/story';
import { absoluteUrl } from '@/lib/site-config';

export const metadata = {
  title: 'For students: know what to do next | Pathwisse',
  description: 'Find a direction that fits, follow a structured roadmap, build proof employers trust, and know where you stand before placement season.',
  alternates: { canonical: absoluteUrl('/students') },
};

const stories: { eyebrow: string; scenario: string; pain: string; solution: string; points: string[]; art: React.ReactNode }[] = [
  {
    eyebrow: 'FINDING A DIRECTION',
    scenario: 'It is third year and everyone seems to have a plan except you.',
    pain: 'Your friends are saying data science, product, consulting. You picked this branch four years ago because of a rank, not because anyone asked what you are good at. Every roadmap on the internet assumes you already know the destination.',
    solution: 'Career Voice is a conversation, not a personality quiz. You talk through what you enjoy, what you are actually good at, and what you are worried about. You leave with two or three directions that genuinely fit — and the reasoning behind each one, so you can argue with it.',
    points: ['Compare roles side by side, not in the abstract', 'See the real starting point for each direction', 'Pick one next step instead of twenty tabs'],
    art: <RolePicker />,
  },
  {
    eyebrow: 'LEARNING THAT GOES SOMEWHERE',
    scenario: 'You have finished three courses and still cannot build anything on your own.',
    pain: 'There are certificates in your drive and a folder of half-finished tutorials. But the moment someone says "build this from scratch", you do not know where to start. The courses taught topics. Nobody taught you the order, or when you are done.',
    solution: 'The AI LMS turns your chosen role into a roadmap: which skills, in what order, what to practise, and the project that proves each one. You always know the next thing to do and why it matters for the role you picked.',
    points: ['Skills sequenced for a real role, not a syllabus', 'Practice attached to every concept', 'A project milestone that closes each phase'],
    art: <RoadmapPath />,
  },
  {
    eyebrow: 'PROOF INSTEAD OF CLAIMS',
    scenario: 'Your resume says "proficient in SQL". The interviewer asks you to prove it.',
    pain: 'Every resume in the stack looks the same: same tools, same adjectives, same course names. Recruiters cannot tell the difference between you and the next person, so they fall back on CGPA and college tier — the two things you can no longer change.',
    solution: 'Every Pathwisse project captures the problem you solved, the decisions you made, what broke, and what you would do differently. That becomes a skill passport someone can actually inspect — evidence rather than adjectives, and a much better story in the interview.',
    points: ['Your reasoning is visible, not just the output', 'Answers the "tell me about this project" question for you', 'Something a recruiter can check instead of trust'],
    art: <ProofCard />,
  },
  {
    eyebrow: 'KNOWING WHERE YOU STAND',
    scenario: 'Placement season is four months away and nobody will tell you if you are ready.',
    pain: 'You feel behind, but you cannot tell whether you are actually behind or just anxious. There is no scoreboard — only rumours about who got shortlisted and a growing sense that everyone else figured something out that you missed.',
    solution: 'A readiness view for the role you are targeting: what is already strong, what is missing, and the single next action that moves the number. You stop guessing, and you find out while there is still time to do something about it.',
    points: ['Readiness broken down, not one vague score', 'Gaps named early enough to fix', 'One clear next action, always'],
    art: <ReadinessPanel />,
  },
  {
    eyebrow: 'APPLYING WITH CONTEXT',
    scenario: 'You applied to forty companies. You heard back from two.',
    pain: 'The applications went out with the same generic resume, to roles chosen mostly by whether the form was open. There was no way to tell which openings actually matched what you can do — so you sprayed, and hoped.',
    solution: 'Opportunities are matched against what you have actually demonstrated, and your resume is generated from that same verified work. You apply to fewer roles with a stronger case, instead of more roles with a weaker one.',
    points: ['Roles matched to demonstrated skills', 'A resume built from real project evidence', 'Apply with context, not volume'],
    art: <OpportunityList />,
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <StoryHero
          eyebrow="FOR STUDENTS"
          title="You don't need more courses. You need proof."
          blurb="Pathwisse takes you from “I don't know what to do” to “here is what I can do, and here is the evidence.” One direction, one roadmap, and work you can show."
          cta="Start on Pathwisse"
          href={APP}
          note="Free to start. No placement guarantees — just a clearer path and evidence you own."
        >
          <Dashboard />
        </StoryHero>
        {stories.map((story, index) => (
          <StoryRow
            key={story.scenario}
            index={index}
            eyebrow={story.eyebrow}
            scenario={story.scenario}
            pain={story.pain}
            solution={story.solution}
            points={story.points}
          >
            {story.art}
          </StoryRow>
        ))}
        <OutcomeBand
          eyebrow="WHAT CHANGES"
          title="By the time placement season arrives."
          items={[
            ['You know the role', 'A direction you can explain, not one you fell into.'],
            ['You have the skills', 'Built in the order the role actually needs them.'],
            ['You have the proof', 'Projects that show your reasoning, not just your output.'],
            ['You know your gaps', 'Named early, while there is still time to close them.'],
          ]}
        />
        <CTA title="Start with one direction. Build the proof from there." />
      </main>
      <Footer />
    </>
  );
}
