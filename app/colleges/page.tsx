import { Header, Footer, CTA } from '@/app/site';
import { Experience } from '@/app/experience';
import { CohortBoard, FacultyPanel, OutcomeBand, ReputationPanel, StoryHero, StoryRow, VennBridge } from '@/app/story';
import { absoluteUrl } from '@/lib/site-config';

export const metadata = {
  title: 'For colleges and placement teams | Pathwisse',
  description: 'See cohort readiness months before placement season, give faculty their time back, bring industry access to campus, and improve the placement numbers you are measured on.',
  alternates: { canonical: absoluteUrl('/colleges') },
};

const stories: { eyebrow: string; scenario: string; pain: string; solution: string; points: string[]; art: React.ReactNode }[] = [
  {
    eyebrow: 'VISIBILITY & CONTROL',
    scenario: 'It is November. Twelve recruiters arrive in January. Nobody can tell you who is ready.',
    pain: 'The placement cell has attendance. Departments have marks. Two faculty maintain their own spreadsheets that nobody else can read. None of it answers the only question that matters right now: which of these four hundred students can clear a technical round next month?',
    solution: 'One real-time dashboard for progress, engagement, and skill gaps across the entire batch. Filter by branch, by target role, by readiness band — and see the students who need support while there are still weeks to give it.',
    points: ['One system instead of scattered spreadsheets', 'Readiness by branch, role and cohort', 'Support targeted before the season, not after'],
    art: <CohortBoard />,
  },
  {
    eyebrow: 'FACULTY SUPPORT',
    scenario: 'Your best professor is spending Sunday building an assessment sheet.',
    pain: 'Someone who should be teaching is instead writing question banks, chasing submissions on WhatsApp, and hand-updating a tracker. The skill-tracking work grows every semester, and it quietly comes out of teaching time.',
    solution: 'Ready-made assessment tools, teaching content, and research support, mapped to the same roadmaps students follow. Faculty stop building infrastructure from scratch and get the administrative half of the job back.',
    points: ['Role-mapped assessments, ready to assign', 'Submissions and progress tracked automatically', 'Faculty time returns to teaching'],
    art: <FacultyPanel />,
  },
  {
    eyebrow: 'INDUSTRY CONNECT',
    scenario: 'Every college promises industry exposure. Very few have the relationships.',
    pain: 'Building and maintaining corporate relationships is a full-time job nobody on campus has time for. Guest lecture requests go unanswered, the same three companies visit every year, and students graduate having never spoken to someone doing the work they are training for.',
    solution: 'Access to mentors and industry professionals without your college having to build and maintain that network itself. Live project opportunities with companies are arranged through Pathwisse — and the college gets the credit without doing the outreach.',
    points: ['Mentor access at institutional level', 'Real company briefs as live student projects', 'No corporate relationship management on your side'],
    art: <VennBridge />,
  },
  {
    eyebrow: 'REPUTATION & COMPETITIVE POSITION',
    scenario: 'Next year’s admissions are decided by this year’s placement number.',
    pain: 'Parents compare placement percentages before they compare anything else. NAAC and NBA scoring counts them. The college down the road prints theirs on a billboard. And the number rarely reflects what your students are actually capable of.',
    solution: 'Better preparation and earlier intervention feed directly into the statistics you are measured on — and give you a visible, defensible "industry-ready" claim to use in your own admissions marketing.',
    points: ['Feeds placement statistics, rankings and NAAC/NBA evidence', 'An industry-ready claim you can actually substantiate', 'A competitive position built on readiness, not adjectives'],
    art: <ReputationPanel />,
  },
];

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <StoryHero
          eyebrow="FOR COLLEGES & PLACEMENT TEAMS"
          title="Placement season should not be a surprise."
          blurb="See readiness across every batch months before recruiters arrive — and still have time to do something about it. One system for visibility, faculty support, industry access and the numbers you are measured on."
          cta="Request a demo"
          href="/colleges/request-demo"
          note="Built around how placement cells actually work: cohorts, branches, faculty workload and season deadlines."
        >
          <Experience kind="college" />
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
          eyebrow="WHAT CHANGES IN ONE SEMESTER"
          title="From placement-season panic to continuous readiness."
          items={[
            ['You can see the batch', 'Readiness, gaps and engagement in one place, continuously.'],
            ['You can act in time', 'Interventions land while the semester can still absorb them.'],
            ['Faculty get time back', 'Assessment and tracking stop being manual work.'],
            ['Students arrive prepared', 'Recruiters meet evidence, not just a résumé and a CGPA.'],
          ]}
        />
        <CTA title="See what your next batch actually looks like." cta="Request a demo" href="/colleges/request-demo" />
      </main>
      <Footer />
    </>
  );
}
