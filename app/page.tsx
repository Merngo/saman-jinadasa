import Image from 'next/image';
import { AskLink } from '@/components/AskLink';
import { ContactForm } from '@/components/ContactForm';
import { Drawing } from '@/components/Drawing';
import { GearTrain } from '@/components/GearTrain';
import { Nav } from '@/components/Nav';
import portrait from '@/assets/portrait.jpg';
import singing from '@/assets/music-portrait.jpg';
import { contact, education, experience, hero, music, projects, services, siteUrl, steps } from '@/content/site';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: contact.name,
  url: siteUrl,
  jobTitle: 'Mechanical Engineer and Independent Consultant',
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Peradeniya' },
  sameAs: [contact.linkedin],
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div id="top" />
      <Nav />
      <main id="main">
        <section className="hero">
          <div className="wrap hero-in">
            <div className="hero-copy">
              <h1>{hero.title}</h1>
              <p className="lead">{hero.intro}</p>
              <div className="actions">
                <a className="btn" href={contact.whatsapp} target="_blank" rel="noopener">Message on WhatsApp</a>
                <a className="btn btn-line" href="#services">See how he can help</a>
              </div>
              <div className="who">
                <Image src={portrait} alt="Portrait of Jayanath Saman Jinadasa" width={96} height={96} priority />
                <p><strong>{contact.name}</strong><br />Mechanical engineer, independent consultant</p>
              </div>
            </div>
            <figure>
              <GearTrain />
              <figcaption>{hero.caption}</figcaption>
            </figure>
          </div>
        </section>

        <section className="section wrap" id="services">
          <h2>Start with the problem</h2>
          <div className="problems">
            {services.map((s, i) => (
              <details key={s.name} name="problem" open={i === 0}>
                <summary><h3>{s.problem}</h3></summary>
                <div className="answer">
                  <div>
                    <h4>{s.name}</h4>
                    <p>{s.body}</p>
                    <AskLink service={s.name} />
                  </div>
                  <div>
                    <h4>What you get</h4>
                    <ul>{s.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                    <p className="audience">For {s.audience.charAt(0).toLowerCase() + s.audience.slice(1)}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <div className="paper">
          <section className="section wrap" id="approach">
            <h2>How he works</h2>
            <ol className="steps">
              {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.body}</p></li>)}
            </ol>
          </section>

          <section className="section wrap experience" id="experience">
            <div className="intro">
              <h2>He has done the job, and managed it</h2>
              <p>Decades in sugar processing, shipping, workshops and ship repair, in Sri Lanka and Bahrain. So the advice comes from someone who has had to live with the result.</p>
            </div>
            <ul className="ledger">
              {experience.map((e) => (
                <li key={e.role} className="rise">
                  <div><h3>{e.role}</h3><p>{e.place}</p></div>
                  <p>{e.value}</p>
                </li>
              ))}
              <li className="rise"><div><h3>{education}</h3></div><p><a href={contact.linkedin} target="_blank" rel="noopener">See the full history on LinkedIn</a></p></li>
            </ul>
          </section>
        </div>

        <section className="section wrap" id="projects">
          <div className="intro">
            <h2>What the work looks like</h2>
            {projects.some((p) => p.sample) && <p>Examples of typical assignments. Projects marked “Sample” are illustrations, not real clients.</p>}
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.title} className="rise">
                <Drawing name={p.drawing} />
                <p className="tags"><span>{p.service}</span>{p.sample && <span className="sample">Sample</span>}</p>
                <h3>{p.title}</h3>
                <dl>
                  <div><dt>Situation</dt><dd>{p.situation}</dd></div>
                  <div><dt>Work</dt><dd>{p.work}</dd></div>
                  <div><dt>Delivered</dt><dd>{p.delivered}</dd></div>
                </dl>
              </article>
            ))}
          </div>
        </section>

        <section className="music" id="music">
          <div className="wrap music-in">
            <Image src={singing} alt="Jayanath singing into a handheld microphone" />
            <div>
              <h2>{music.title}</h2>
              <p>{music.body}</p>
              <ul>{music.tracks.map((t) => <li key={t.title}><span>{t.title}</span><span lang="si">{t.sinhala}</span></li>)}</ul>
              <a href={music.link} target="_blank" rel="noopener">Listen to the album on YouTube</a>
            </div>
          </div>
        </section>

        <section className="section wrap contact" id="contact">
          <div>
            <h2>Tell him what keeps going wrong</h2>
            <p className="lead">A few lines are enough. You don’t need a finished brief.</p>
            <dl>
              <div><dt>WhatsApp</dt><dd><a href={contact.whatsapp} target="_blank" rel="noopener">{contact.phone}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
              <div><dt>Location</dt><dd>{contact.location}</dd></div>
            </dl>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer>
        <div className="wrap">
          <p>© 2026 {contact.name}</p>
          <p><a href={contact.linkedin} target="_blank" rel="noopener">LinkedIn</a><a href={music.link} target="_blank" rel="noopener">YouTube</a><a href={`mailto:${contact.email}`}>Email</a></p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
    </>
  );
}
