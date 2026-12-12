import { useCallback, useState } from 'react';
import { SITE, WORKSHOP, FOUNDER, TESTIMONIALS, SESSION_PHOTOS, PROBLEMS, CATEGORIES, MYTHS, OUTCOMES, AUDIENCE, SCHEDULE, NOT_TAUGHT, INCLUDES, COMBOS, FAQS } from './data.js';
import { useReveal, useOffer, seatLine, formatINR, formatDate, waLink, pad, Faq, Logo, Icon, MobileBar, TopBar, bookable } from './shared.jsx';
import RegisterModal from './RegisterModal.jsx';
import SiteFooter from './SiteFooter.jsx';

/* Live peptide and anabolic science: real academy photography,
   a compact editorial syllabus, and a two-hour classroom schedule. */

const NOTE_LABELS = ['Online', 'Products', 'Trust'];
const AUD_ICONS = ['users', 'spark', 'book', 'shield'];

/** Hand-drawn style underline under the italic accent in the hero. */
function Squiggle() {
  return (
    <svg className="squiggle" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 12 C 40 3, 70 17, 110 9 S 180 3, 220 10 S 280 14, 297 6" />
    </svg>
  );
}

export default function App() {
  useReveal();
  const offer = useOffer();
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState('single');
  // register() opens the single workshop; register('cupping-peptide' | 'all-4' | 'group') preselects a bundle.
  const register = useCallback((p) => {
    setPkg(typeof p === 'string' ? p : 'single');
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const cta = offer.noBatches ? 'New dates coming soon' : offer.soldOut ? 'Join the waitlist' : 'Save my seat';
  const tLabel = (h) => `${Math.floor(h)}:${pad(Math.round((h % 1) * 60))}`;

  const facts = [
    ['calendar', 'Date', formatDate(offer.batch.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })],
    ['clock', 'Time', WORKSHOP.timeLabel],
    ['pin', 'Venue', SITE.address],
    ['users', 'Batch', `${WORKSHOP.seatsTotal} seats`],
    ['rupee', offer.early ? 'Early bird fee' : 'Fee', formatINR(offer.price)],
  ];

  return (
    <>
      <TopBar offer={offer} onReserve={register} />
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" className="brand" aria-label="FGIIT Fitness Academy home">
            <Logo size={36} />
            <span>
              <b>FGIIT</b>
              <small>Fitness Academy</small>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#live-sessions">Live experience</a>
            <a href="#categories">Categories</a>
            <a href="#evidence">Myth vs science</a>
            <a href="#learn">What you learn</a>
            <a href="#session">The session</a>
            <a href="#certificate">Certificate</a>
            <a href="#price">Price</a>
          </nav>
          <button className="btn btn-sm" onClick={register}>
            {cta} · {formatINR(offer.price)}
          </button>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero-mist" aria-hidden="true">
            <img src="./hero-molecule.jpg" alt="" width="1600" height="900" />
          </div>
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="chips" data-reveal>
                <span className="chip chip-lime chip-live"><i aria-hidden="true" /> Live · In person</span>
                <span className="chip">
                  {WORKSHOP.hours} hrs · Surat
                </span>
              </p>
              <h1 data-reveal style={{ '--d': 1 }}>
                Peptides &amp; Anabolic Science.
                <span className="serif-line">
                  <em>Learn it live.</em>
                  <Squiggle />
                </span>
              </h1>
              <p className="lead" data-reveal style={{ '--d': 2 }}>
                Two focused hours with FGIIT. Understand the names, examine the evidence and ask your questions face to face — with a room full of people who take fitness science seriously.
              </p>
              <ul className="hero-highlights" data-reveal style={{ '--d': 2 }}>
                <li><Icon name="clock" size={15} /> {WORKSHOP.hours} focused hours</li>
                <li><Icon name="users" size={15} /> {WORKSHOP.seatsTotal}-seat classroom</li>
                <li><Icon name="chat" size={15} /> Live faculty Q&amp;A</li>
              </ul>
              <div className="cta-row" data-reveal style={{ '--d': 3 }}>
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-soft" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <p className="hero-note" data-reveal style={{ '--d': 4 }}>
                <svg viewBox="0 0 40 20" aria-hidden="true">
                  <path d="M2 4 C 12 16, 24 16, 36 8 M30 4 L37 8 L31 13" />
                </svg>
                <em>Education only — no dosing, no sourcing</em>
              </p>
            </div>

            <div className="hero-visual live-visual" data-reveal style={{ '--d': 2 }}>
              <figure className="live-portrait">
                <img src="./peptide-hero.png" alt="Peptide and anabolic workshop vial held in a gloved hand beside a science note and workshop manual" width="1199" height="1312" fetchPriority="high" />
                <span className="photo-tag"><i aria-hidden="true" /> Inside FGIIT</span>
                <figcaption>
                  <span>In the room. In the conversation.</span>
                  <b>Where science<br />gets a straight answer.</b>
                </figcaption>
              </figure>
              <div className="live-photo-foot">
                <span><b>Surat</b>FGIIT Academy</span>
                <span><b>{WORKSHOP.hours} hours</b>Live learning</span>
                <a href="#live-sessions" aria-label="See the FGIIT classroom and students"><Icon name="arrow" size={20} /></a>
              </div>
            </div>
          </div>

          <div className="wrap">
            <dl className="facts" data-reveal style={{ '--d': 3 }}>
              {facts.map(([ico, k, v]) => (
                <div key={k}>
                  <span className="f-ico" aria-hidden="true">
                    <Icon name={ico} size={17} />
                  </span>
                  <span>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </span>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section wrap live-section" id="live-sessions">
          <div className="live-intro" data-reveal>
            <div>
              <span className="kicker">The FGIIT experience</span>
              <h2>Real classrooms.<br /><em className="serif">Real conversations.</em></h2>
            </div>
            <p>Step into our academy, learn face to face, and bring the questions you never get to ask in a social media comment.</p>
          </div>
          <div className="session-gallery">
            {SESSION_PHOTOS.map((photo, i) => (
              <figure className="session-photo" key={photo.src} data-reveal style={{ '--d': i }}>
                <div className="session-photo-image" style={{ '--photo-zoom': photo.zoom || 1 }}>
                  <img src={photo.src} alt={photo.alt} width={photo.width || (i === 0 ? 2340 : i === 1 ? 4096 : 695)} height={photo.height || (i === 0 ? 3120 : i === 1 ? 2304 : 477)} style={{ objectPosition: photo.position }} loading="lazy" />
                </div>
                <figcaption><span>{photo.label}</span><p>{photo.caption}</p></figcaption>
              </figure>
            ))}
          </div>
          <p className="gallery-note">A glimpse of FGIIT teaching and student life. Photos from previous academy sessions.</p>
        </section>

        {/* PROBLEM */}
        <section className="section wrap problem">
          <div className="problem-head" data-reveal>
            <h2>
              Your clients are already asking. <em className="serif">Do you have a straight answer?</em>
            </h2>
          </div>
          <div className="notes">
            {PROBLEMS.map((p, i) => (
              <div className="note" key={i} data-reveal style={{ '--d': i }}>
                <em className="note-label">{NOTE_LABELS[i] || `Note ${i + 1}`}</em>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section band" id="categories">
          <div className="wrap">
            <div className="sec-head center" data-reveal>
              <span className="kicker">The three categories</span>
              <h2>
                Three groups. <em className="serif">Very different evidence.</em>
              </h2>
              <p>What each one claims, and what we actually examine in the room.</p>
            </div>
            <div className="cats">
              {CATEGORIES.map((c, i) => (
                <article className="cat" key={c.sym} data-reveal style={{ '--d': i }}>
                  <span className="cat-sym" aria-hidden="true">
                    {c.sym}
                  </span>
                  <span className="cat-no">Category {c.no}</span>
                  <h3>{c.name.replace(/(^|\s)([a-z])/g, (_, s, ch) => s + ch.toUpperCase())}</h3>
                  <div className="cat-claim">
                    <em>The claim</em>
                    <p>{c.claim}</p>
                  </div>
                  <div className="cat-exam">
                    <em>What we examine</em>
                    <p>{c.examine}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MYTH → EVIDENCE */}
        <section className="section wrap" id="evidence">
          <div className="sec-head center" data-reveal>
            <span className="kicker">Myth vs science</span>
            <h2>
              Four things clients believe. <em className="serif">What research says.</em>
            </h2>
          </div>
          <div className="myths">
            {MYTHS.map((m, i) => (
              <article className="myth" key={i} data-reveal style={{ '--d': i % 2 }}>
                <div className="myth-head">
                  <em className="myth-label">Myth {pad(i + 1)}</em>
                  <p className="myth-text">“{m.myth}”</p>
                </div>
                <span className="myth-arrow" aria-hidden="true">
                  <Icon name="arrow" size={16} />
                </span>
                <div className="myth-fact">
                  <em className="fact-label">
                    <Icon name="check" size={14} /> The evidence
                  </em>
                  <p>{m.fact}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="section wrap" id="learn">
          <div className="split-head" data-reveal>
            <div>
              <span className="kicker">What you walk out with</span>
              <h2>
                In {WORKSHOP.hours === 2 ? 'two' : WORKSHOP.hours} hours, <em className="serif">you'll be able to</em>
              </h2>
            </div>
            <p>Plain-language science you can explain to a client the very next day.</p>
          </div>
          <ol className="outcomes">
            {OUTCOMES.map((o, i) => (
              <li key={o.t} data-reveal style={{ '--d': i % 3 }}>
                <em className="o-no">No. {i + 1}</em>
                <h3>{o.t}</h3>
                <p>{o.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* AUDIENCE */}
        <section className="section band">
          <div className="wrap">
            <div className="sec-head center" data-reveal>
              <span className="kicker">Built for</span>
              <h2>
                Anyone who gets asked <em className="serif">“should I take this?”</em>
              </h2>
            </div>
            <ul className="audience">
              {AUDIENCE.map((a, i) => (
                <li key={a.t} data-reveal style={{ '--d': i }}>
                  <span className="aud-ico" aria-hidden="true">
                    <Icon name={AUD_ICONS[i % AUD_ICONS.length]} size={22} />
                  </span>
                  <h3>{a.t}</h3>
                  <p>{a.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* SESSION PROTOCOL */}
        <section className="section wrap" id="session">
          <div className="sheet" data-reveal>
            <span className="sheet-pin" aria-hidden="true" />
            <div className="sheet-head">
              <span className="kicker">Your live session</span>
              <h2>
                Session <em className="serif">protocol</em>
              </h2>
              <p>
                {WORKSHOP.hours} focused hours · In person · {WORKSHOP.seatsTotal} seats · {WORKSHOP.timeLabel}
              </p>
            </div>
            <ol className="protocol">
              {SCHEDULE.map((s, i) => (
                <li key={s.title}>
                  <em className="p-mod">Module {i + 1}</em>
                  <div className="p-body">
                    <b>{s.title}</b>
                    <span>{s.note}</span>
                  </div>
                  <span className="p-time">
                    {tLabel(s.at)}
                    <small>{Math.round(s.len * 60)} min</small>
                  </span>
                </li>
              ))}
            </ol>
            <div className="scope">
              <div>
                <em className="scope-label">Not on the syllabus</em>
                <p>We teach the science, not use. Anything medical stays with a doctor — and you'll learn exactly when to refer.</p>
              </div>
              <ul>
                {NOT_TAUGHT.map((x) => (
                  <li key={x}>
                    <Icon name="x" size={13} /> {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FACULTY */}
        <section className="section wrap">
          <div className="faculty" data-reveal>
            <div className="fac-photo">
              {FOUNDER.photo ? <img src={FOUNDER.photo} alt={FOUNDER.photoAlt || FOUNDER.name} style={{ objectPosition: FOUNDER.photoPos }} loading="lazy" /> : <span aria-hidden="true">GJ</span>}
            </div>
            <div className="fac-copy">
              <span className="kicker">Learn from FGIIT</span>
              {FOUNDER.quote ? (
                <blockquote>“{FOUNDER.quote}”</blockquote>
              ) : (
                <h2>
                  Grounded in research, <em className="serif">not trends.</em>
                </h2>
              )}
              <p className="fac-name">
                <b>{FOUNDER.name}</b> · {FOUNDER.role}
              </p>
              {FOUNDER.leadTrainer && <p className="fac-extra">Lead trainer: {FOUNDER.leadTrainer}</p>}
              {FOUNDER.guest && <p className="fac-extra">Guest expert: {FOUNDER.guest}</p>}
            </div>
          </div>
          {TESTIMONIALS.length > 0 && (
            <div className="quotes">
              {TESTIMONIALS.map((t, i) => (
                <figure className="quote" key={i} data-reveal style={{ '--d': i }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    {t.name} · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>

        {/* CERTIFICATE */}
        <section className="section wrap certificate-section" id="certificate" aria-labelledby="certificate-title">
          <div className="certificate-copy" data-reveal>
            <span className="kicker">FGIIT certification</span>
            <h2 id="certificate-title">A closer look at <em className="serif">our certificates.</em></h2>
            <p>A glimpse of FGIIT certification, with a graduate holding a masterclass certificate.</p>
            <p className="certificate-note"><Icon name="cert" size={22} /><span>Your {WORKSHOP.hours}-hour Peptide &amp; Anabolic Science workshop includes an FGIIT Certificate of Participation.</span></p>
          </div>
          <figure className="certificate-preview" data-reveal style={{ '--d': 1 }}>
            <img src="./masterclass-certificate-graduate.png" alt="An FGIIT graduate holding an Anabolic Androgenic Steroids Masterclass certificate" width="1500" height="1500" loading="lazy" decoding="async" />
          </figure>
        </section>

        {/* PRICE */}
        <section className="section wrap price" id="price">
          <div className="price-copy" data-reveal>
            <span className="kicker">Reserve your seat</span>
            <h2>
              Two hours. A clearer perspective. <em className="serif">Everything included.</em>
            </h2>
            <em className="incl-label">In your kit</em>
            <ul className="includes">
              {INCLUDES.map((x) => (
                <li key={x}>
                  <span className="tick" aria-hidden="true">
                    <Icon name="check" size={13} />
                  </span>
                  {x}
                </li>
              ))}
            </ul>
            <div className="deals">
              {COMBOS.map((c) => (
                <div className="deal" key={c.name} {...bookable(() => register(c.id))}>
                  {c.name} <b>{formatINR(c.price)}</b> <s>{formatINR(c.was)}</s>
                </div>
              ))}
              <div className="deal" {...bookable(() => register('group'))}>
                3 or more friends <b>10% off each</b>
              </div>
            </div>
          </div>

          <div className="slip" data-reveal style={{ '--d': 1 }}>
            <em className="slip-label">Your seat</em>
            <h3>{WORKSHOP.name}</h3>
            <p className="slip-meta">
              {formatDate(offer.batch.date)} · {WORKSHOP.hours}-hour live workshop · Surat
            </p>
            <div className="slip-price">
              <b>{formatINR(offer.price)}</b>
              {offer.early && (
                <>
                  <s>{formatINR(offer.full)}</s>
                  <span className="save">Save {formatINR(offer.save)}</span>
                </>
              )}
            </div>
            {offer.early ? (
              <div className="slip-clock">
                <small>Early bird ends in</small>
                <div>
                  {[
                    ['d', 'days'],
                    ['h', 'hrs'],
                    ['m', 'min'],
                    ['s', 'sec'],
                  ].map(([k, l]) => (
                    <span key={k}>
                      <b>{pad(offer.cd[k])}</b>
                      <i>{l}</i>
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="slip-note">Early bird has closed for this batch.</p>
            )}
            <p className="slip-seats">
              <Icon name="users" size={15} /> {seatLine(offer)}
            </p>
            <button className="btn btn-block" onClick={register}>
              {cta} <Icon name="arrow" />
            </button>
            <p className="slip-fine">UPI, cards and net banking · Non-refundable</p>
          </div>
        </section>

        {/* FAQ */}
        <section className="section wrap faq-sec" id="faq">
          <div className="sec-head center" data-reveal>
            <span className="kicker">FAQ</span>
            <h2>
              Questions, <em className="serif">answered.</em>
            </h2>
          </div>
          <div className="faqs" data-reveal>
            {FAQS.map((f, i) => (
              <Faq key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
            ))}
          </div>
        </section>

        {/* FINAL */}
        <section className="final-sec">
          <div className="wrap">
            <div className="final" data-reveal>
              <h2>
                Be the trainer who
                <em className="serif">knows the facts.</em>
              </h2>
              <div className="cta-row center">
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-soft" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <p className="final-note">{seatLine(offer)}</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />

      <MobileBar offer={offer} onRegister={register} />
      <RegisterModal open={open} onClose={close} offer={offer} initialPackage={pkg} />
    </>
  );
}
