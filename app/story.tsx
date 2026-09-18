import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';

export function StoryHero({ eyebrow, title, blurb, cta, href, note, children }: {
  eyebrow: string; title: string; blurb: string; cta: string; href: string; note?: string; children: React.ReactNode;
}) {
  return (
    <section className="story-hero">
      <div className="story-hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="orange-line" />{eyebrow}</div>
        <h1>{title}</h1>
        <p>{blurb}</p>
        <div className="button-row"><a className="button" href={href}>{cta} <ArrowRight size={16} /></a><a className="text-link" href="#story-1">See how it works <ArrowUpRight size={16} /></a></div>
        {note && <div className="hero-note"><span className="tiny-check"><Check size={11} /></span>{note}</div>}
      </div>
      <div className="story-hero-art">{children}</div>
    </section>
  );
}

export function CharacterHero({ eyebrow, title, blurb, cta, href, image, alt }: {
  eyebrow: string; title: string; blurb: string; cta: string; href: string; image: string; alt: string;
}) {
  return (
    <section className="char-hero">
      <img src={image} alt={alt} width={1600} height={900} />
      <div className="char-hero-copy">
        <span className="char-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{blurb}</p>
        <div className="button-row"><a className="button" href={href}>{cta} <ArrowRight size={16} /></a><a className="char-link" href="#story-1">See how it works <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  );
}

export function StoryRow({ index, eyebrow, scenario, pain, solution, points, children }: {
  index: number; eyebrow: string; scenario: string; pain: string; solution: string; points: string[]; children: React.ReactNode;
}) {
  return (
    <section className={index % 2 === 0 ? 'story-row' : 'story-row flip'} id={'story-' + (index + 1)}>
      <div className="story-text">
        <span className="story-index">{String(index + 1).padStart(2, '0')}</span>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{scenario}</h2>
        <p className="story-pain">{pain}</p>
        <div className="story-solution">
          <span className="solution-label">How Pathwisse helps</span>
          <p>{solution}</p>
          <ul>{points.map((point) => <li key={point}><Check size={14} />{point}</li>)}</ul>
        </div>
      </div>
      <div className="story-art">{children}</div>
    </section>
  );
}

export function OutcomeBand({ eyebrow, title, items }: { eyebrow: string; title: string; items: [string, string][] }) {
  return (
    <section className="outcome-band">
      <div className="outcome-head"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2></div>
      <div className="outcome-grid">
        {items.map(([label, text], i) => (
          <div key={label}><span className="outcome-num">{String(i + 1).padStart(2, '0')}</span><b>{label}</b><p>{text}</p></div>
        ))}
      </div>
    </section>
  );
}

function Mock({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <div className="mock">
      <div className="mock-head"><span className="eyebrow">{label}</span><h3>{title}</h3></div>
      {children}
      <span className="mock-foot">Illustrative product concept · Sample data</span>
    </div>
  );
}

export function RolePicker() {
  return (
    <Mock label="CAREER VOICE" title="Choose a roadmap that fits you.">
      <div className="mock-prompt">“I like solving problems with data, but I don&apos;t want to code all day.”</div>
      {[['Data Analyst', 'Strong fit', '86%', true], ['Business Analyst', 'Good fit', '74%', false], ['AI Engineer', 'Stretch fit', '52%', false]].map(([role, tag, score, active]) => (
        <div className={active ? 'role-row active' : 'role-row'} key={role as string}>
          <div><b>{role as string}</b><small>{tag as string}</small></div><span className="role-score">{score as string}</span>
        </div>
      ))}
    </Mock>
  );
}

export function RoadmapPath() {
  return (
    <Mock label="AI LMS" title="Your roadmap to Data Analyst.">
      {[['Data foundations', 'Completed', 'done'], ['SQL & databases', '6 of 8 topics', 'live'], ['Visualization', 'Up next', ''], ['Analytics project', 'Locked', '']].map(([title, status, state], i) => (
        <div className="path-row" key={title as string}>
          <span className={'path-dot ' + (state as string)}>{state === 'done' ? <Check size={12} /> : String(i + 1).padStart(2, '0')}</span>
          <div><b>{title as string}</b><small>{status as string}</small></div>
        </div>
      ))}
      <div className="mock-bar"><span style={{ width: '46%' }} /></div>
    </Mock>
  );
}

export function ProofCard() {
  return (
    <Mock label="SKILL PASSPORT" title="Customer insights dashboard">
      <div className="proof-lines">
        {[['The problem', 'Support tickets spiked 3 weeks running. Nobody knew which product area.'], ['The decision', 'Joined ticket logs to release history instead of guessing from tags.'], ['What broke', 'First query double-counted reopened tickets. Fixed with a window function.']].map(([label, text]) => (
          <div key={label}><small>{label}</small><p>{text}</p></div>
        ))}
      </div>
      <div className="proof-tags"><span><Check size={12} />Work inspectable</span><span><Check size={12} />Decisions explained</span></div>
    </Mock>
  );
}

export function ReadinessPanel() {
  return (
    <Mock label="READINESS" title="Are you ready for the role you want?">
      <div className="ready-top">
        <div className="ready-ring"><strong>72<span>%</span></strong></div>
        <div className="ready-side"><b>Data Analyst</b><small>Building momentum</small><span className="ready-pill">4 months to season</span></div>
      </div>
      {[['Skills evidence', 'Strong', 'ok'], ['Project depth', 'Strong', 'ok'], ['Interview practice', 'Needs work', 'gap'], ['Communication', 'Needs work', 'gap']].map(([label, value, state]) => (
        <div className="ready-row" key={label as string}><span>{label as string}</span><b className={state as string}>{value as string}</b></div>
      ))}
    </Mock>
  );
}

export function OpportunityList() {
  return (
    <Mock label="OPPORTUNITIES" title="Roles matched to what you can prove.">
      {[['Junior Data Analyst', 'Matched on SQL + dashboards', '3 of 4 signals'], ['Analytics Associate', 'Matched on project evidence', '4 of 4 signals'], ['Business Analyst Intern', 'Matched on case practice', '3 of 4 signals']].map(([role, why, match]) => (
        <div className="opp-row" key={role as string}>
          <div><b>{role as string}</b><small>{why as string}</small></div><span className="opp-match">{match as string}</span>
        </div>
      ))}
      <div className="opp-resume"><span><Check size={13} /></span><div><b>Resume generated from verified work</b><small>Projects, skills and readiness — no invented claims.</small></div></div>
    </Mock>
  );
}

export function CohortBoard() {
  return (
    <Mock label="PLACEMENT INTELLIGENCE" title="Who is ready. Who needs support.">
      <div className="cohort-stats">
        {[['412', 'In batch'], ['143', 'Ready now'], ['186', 'Close'], ['83', 'At risk']].map(([n, l]) => (
          <div key={l}><strong>{n}</strong><small>{l}</small></div>
        ))}
      </div>
      <div className="cohort-split"><span className="seg ok" style={{ width: '35%' }} /><span className="seg mid" style={{ width: '45%' }} /><span className="seg low" style={{ width: '20%' }} /></div>
      {[['CSE · Data roles', 'SQL practice', '38 students'], ['ECE · Dev roles', 'Project depth', '29 students'], ['MBA · BA roles', 'Case narrative', '22 students']].map(([group, gap, count]) => (
        <div className="cohort-row" key={group}><div><b>{group}</b><small>Priority gap: {gap}</small></div><span>{count}</span></div>
      ))}
    </Mock>
  );
}

export function FacultyPanel() {
  return (
    <Mock label="FACULTY SUPPORT" title="Stop building assessments from scratch.">
      {[['Assessment bank', 'Role-mapped question sets, ready to assign'], ['Teaching content', 'Session plans aligned to the roadmap'], ['Auto-tracked submissions', 'No chasing, no manual sheet updates']].map(([title, text]) => (
        <div className="faculty-row" key={title}><span><Check size={13} /></span><div><b>{title}</b><small>{text}</small></div></div>
      ))}
      <div className="faculty-note"><b>Faculty time goes back to teaching</b><small>Skill tracking runs in the background instead of on a Sunday.</small></div>
    </Mock>
  );
}

export function VennBridge() {
  return (
    <Mock label="INDUSTRY CONNECT" title="The network you don&apos;t have to build.">
      <svg viewBox="0 0 340 200" className="venn" role="img" aria-label="Pathwisse sits between your college and industry mentors and companies">
        <circle cx="125" cy="100" r="78" fill="#2458ae" fillOpacity="0.10" stroke="#2458ae" strokeOpacity="0.45" />
        <circle cx="215" cy="100" r="78" fill="#ec883d" fillOpacity="0.10" stroke="#ec883d" strokeOpacity="0.5" />
        <text x="72" y="96" className="venn-label">Your</text>
        <text x="72" y="112" className="venn-label">college</text>
        <text x="256" y="96" className="venn-label">Industry</text>
        <text x="256" y="112" className="venn-label">mentors</text>
        <text x="170" y="94" className="venn-mid">Pathwisse</text>
        <text x="170" y="110" className="venn-sub">the bridge</text>
      </svg>
      {[['Mentor access', 'Industry professionals, without maintaining the relationships yourself'], ['Live projects', 'Real company briefs, arranged through Pathwisse'], ['Your credit', 'The college gets the outcome without doing the outreach']].map(([title, text]) => (
        <div className="faculty-row" key={title}><span><Check size={13} /></span><div><b>{title}</b><small>{text}</small></div></div>
      ))}
    </Mock>
  );
}

export function ReputationPanel() {
  return (
    <Mock label="REPUTATION" title="The number parents compare you on.">
      <div className="rep-grid">
        {[['Placement rate', 'Feeds admissions marketing'], ['NAAC / NBA scoring', 'Employability evidence on record'], ['Recruiter confidence', 'Verified readiness, not claims'], ['Industry-ready claim', 'Something you can actually show']].map(([label, text]) => (
          <div key={label}><b>{label}</b><small>{text}</small></div>
        ))}
      </div>
      <div className="rep-note">Outcomes depend on cohort effort and recruiter demand. Pathwisse improves visibility and preparation — it does not guarantee placement numbers.</div>
    </Mock>
  );
}
