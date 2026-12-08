import { useCallback, useState } from 'react';
import { SITE, WORKSHOP, FOUNDER, TESTIMONIALS, PROBLEMS, CATEGORIES, MYTHS, OUTCOMES, AUDIENCE, SCHEDULE, NOT_TAUGHT, INCLUDES, COMBOS, FAQS } from './data.js';
import { useReveal, useOffer, seatLine, formatINR, formatDate, waLink, pad, Logo, Icon, MobileBar, TopBar, bookable } from './shared.jsx';
import RegisterModal from './RegisterModal.jsx';

const AMINO = ['Gly', 'Ala', 'Pro', 'Lys', 'Ser', 'Val', 'Glu', 'Arg', 'Leu', 'His', 'Thr', 'Asp', 'Phe', 'Met'];

/** Decorative drifting peptide chain: amino-acid beads joined by bonds. */
// Peptide chain: beads every STEP px on a sine wave. CSS sets the rendered width (viewBox scales with it).
const STEP = 118;
const CHAIN_H = 140;
function Chain({ className = '', count = 14, offset = 0 }) {
  const w = count * STEP;
  const pos = (i) => [STEP / 2 + i * STEP, CHAIN_H / 2 + Math.sin((i + offset) * 0.9) * 30];
  return (
    <svg className={'chain ' + className} viewBox={`0 0 ${w} ${CHAIN_H}`} aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {Array.from({ length: count }).map((_, i) => {
        const [x, y] = pos(i);
        const [nx, ny] = pos(i + 1);
        const hot = (i + offset) % 5 === 2;
        return (
          <g key={i}>
            {i < count - 1 && <line x1={x} y1={y} x2={nx} y2={ny} className="bond" />}
            <circle cx={x} cy={y} r={hot ? 30 : 26} className={hot ? 'bead hot' : 'bead'} />
            <text x={x} y={y + 5} textAnchor="middle" className={hot ? 'bead-t hot' : 'bead-t'}>
              {AMINO[(i + offset) % AMINO.length]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function MythCard({ m, i }) {
  const [flip, setFlip] = useState(false);
  return (
    <div className="myth-cell" data-reveal style={{ '--d': i }}>
      <button className={'myth' + (flip ? ' flipped' : '')} onClick={() => setFlip((f) => !f)} aria-pressed={flip} aria-label={flip ? `Evidence: ${m.fact}` : `Myth: ${m.myth}. Tap to see the evidence.`}>
        <span className="myth-face myth-front">
          <span className="mono tag-myth">Claim {pad(i + 1)} · Myth</span>
          <span className="myth-text">“{m.myth}”</span>
          <span className="mono myth-hint">
            Tap to check the evidence <Icon name="arrow" size={14} />
          </span>
        </span>
        <span className="myth-face myth-back">
          <span className="mono tag-fact">
            <Icon name="check" size={14} /> What the evidence says
          </span>
          <span className="fact-text">{m.fact}</span>
          <span className="mono myth-hint">Tap to flip back</span>
        </span>
      </button>
    </div>
  );
}

function Protocol() {
  const [sel, setSel] = useState(0);
  const total = WORKSHOP.hours;
  const s = SCHEDULE[sel];
  const tLabel = (h) => `T+${Math.floor(h)}:${pad(Math.round((h % 1) * 60))}`;
  return (
    <div className="protocol" data-reveal>
      <div className="proto-axis mono" aria-hidden="true">
        {Array.from({ length: total + 1 }).map((_, i) => (
          <span key={i} style={{ left: `${(i / total) * 100}%` }}>
            {i}h
          </span>
        ))}
      </div>
      <div className="proto-bar" role="tablist" aria-label="Session blocks">
        {SCHEDULE.map((x, i) => (
          <button
            key={i}
            role="tab"
            aria-selected={i === sel}
            className={'proto-seg' + (i === sel ? ' on' : '')}
            style={{ flexGrow: x.len }}
            onClick={() => setSel(i)}
            onMouseEnter={() => setSel(i)}
          >
            <span className="mono">{tLabel(x.at)}</span>
            <b>{x.title}</b>
          </button>
        ))}
      </div>
      <div className="proto-detail" role="tabpanel" key={sel}>
        <span className="mono">
          Block {pad(sel + 1)} · {tLabel(s.at)} → {tLabel(s.at + s.len)} · {s.len * 60} min
        </span>
        <h3>{s.title}</h3>
        <p>{s.note}</p>
      </div>
    </div>
  );
}

export default function App() {
  useReveal();
  const offer = useOffer();
  const [open, setOpen] = useState(false);
  const [pkg, setPkg] = useState('single');
  // register() from a button opens the workshop; register('all-4' | 'cupping-peptide' | 'group') preselects a package.
  const register = useCallback((p) => {
    setPkg(typeof p === 'string' ? p : 'single');
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const cta = offer.soldOut ? 'Join the waitlist' : 'Reserve my seat';

  return (
    <>
      <TopBar offer={offer} onReserve={register} />
      <header className="nav">
        <a href="#top" className="brand" aria-label="FGIIT Fitness Academy home">
          <Logo size={34} />
          <span>
            <b>FGIIT</b>
            <small className="mono">Workshop {WORKSHOP.code}</small>
          </span>
        </a>
        <nav className="nav-links mono" aria-label="Sections">
          <a href="#evidence">01 Evidence</a>
          <a href="#learn">02 Objectives</a>
          <a href="#protocol">03 Session</a>
          <a href="#price">04 Fee</a>
          <a href="#faq">05 FAQ</a>
        </nav>
        <button className="btn btn-sm" onClick={register}>
          Reserve · {formatINR(offer.price)}
        </button>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <Chain className="chain-hero" count={32} offset={1} />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-tag mono" data-reveal>
                <span className="blink" /> [{WORKSHOP.code}] Science &amp; safety · {WORKSHOP.hours} hrs<span className="hide-sm"> · Surat</span>
              </p>
              <h1 data-reveal style={{ '--d': 1 }}>
                Know the science.
                <br />
                Not the <mark>hype.</mark>
              </h1>
              <p className="lead" data-reveal style={{ '--d': 2 }}>
                Peptides are everywhere on social media, and most of what's said is wrong. Get the research, the risks and the law in India, explained clearly in one afternoon.
              </p>
              <div className="hero-cta" data-reveal style={{ '--d': 3 }}>
                <button className="btn" onClick={register}>
                  {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                </button>
                <a className="btn btn-line" href={waLink()} target="_blank" rel="noreferrer">
                  <Icon name="chat" /> Ask on WhatsApp
                </a>
              </div>
              <p className="edu-chip mono" data-reveal style={{ '--d': 4 }}>
                <Icon name="shield" size={16} /> Education only · no dosing · no sourcing
              </p>
            </div>

            <figure className="specimen" data-reveal style={{ '--d': 2 }}>
              <span className="crop tl" />
              <span className="crop tr" />
              <span className="crop bl" />
              <span className="crop br" />
              <div className="spec-img">
                <img src="./poster.jpeg" alt="FGIIT Peptide & Anabolic workshop vial held in a gloved hand" width="1122" height="1402" fetchPriority="high" />              </div>
              <table className="spec-table mono">
                <tbody>
                  <tr>
                    <th>Specimen</th>
                    <td>FGIIT-{WORKSHOP.code}</td>
                    <th>Duration</th>
                    <td>{WORKSHOP.hours}h 00m</td>
                  </tr>
                  <tr>
                    <th>Batch</th>
                    <td>{formatDate(offer.batch.date, { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                    <th>Fee</th>
                    <td className="hl">{formatINR(offer.price)}</td>
                  </tr>
                </tbody>
              </table>
              <figcaption className="mono">Fig. 1 — Know what's really in the vial.</figcaption>
            </figure>
          </div>
        </section>

        {/* FACTS */}
        <section className="wrap facts mono" aria-label="Key facts">
          {[
            ['Date', formatDate(offer.batch.date)],
            ['Time', WORKSHOP.timeLabel],
            ['Duration', `${WORKSHOP.hours} hours`],
            ['Venue', SITE.address],
            ['Seats', seatLine(offer).replace('Only ', '')],
            ['Fee', formatINR(WORKSHOP.price)],
          ].map(([k, v], i) => (
            <div className="fact" key={k} data-reveal style={{ '--d': i }}>
              <small>{k}</small>
              <b>{v}</b>
            </div>
          ))}
        </section>

        {/* PROBLEM */}
        <section className="section wrap problem">
          <h2 data-reveal>
            Your clients are already asking about peptides. <span className="u">Do you have a straight answer?</span>
          </h2>
          <ol className="footnotes">
            {PROBLEMS.map((p, i) => (
              <li key={i} data-reveal style={{ '--d': i }}>
                <span className="mono">[{i + 1}]</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* CATEGORIES */}
        <section className="section cat-sec">
          <div className="wrap">
            <div className="sec-head" data-reveal>
              <span className="label mono">§ 01 · The main categories</span>
              <h2>Three groups. Very different evidence.</h2>
            </div>
            <div className="elements">
              {CATEGORIES.map((c, i) => (
                <article className="element" key={c.sym} data-reveal style={{ '--d': i }}>
                  <div className="el-top">
                    <span className="mono el-no">{c.no}</span>
                    <span className="el-sym">{c.sym}</span>
                    <span className="mono el-name">{c.name}</span>
                  </div>
                  <dl>
                    <dt className="mono">The claim</dt>
                    <dd>{c.claim}</dd>
                    <dt className="mono">What we examine</dt>
                    <dd>{c.examine}</dd>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* MYTHS */}
        <section className="section wrap" id="evidence">
          <div className="sec-head split" data-reveal>
            <div>
              <span className="label mono">§ 02 · Myth vs science</span>
              <h2>
                Four things your clients believe.
                <br />
                <span className="muted">Here's what the research says.</span>
              </h2>
            </div>
            <p className="mono small">Tap a card to flip it.</p>
          </div>
          <div className="myths">
            {MYTHS.map((m, i) => (
              <MythCard key={i} m={m} i={i} />
            ))}
          </div>
        </section>

        {/* OUTCOMES */}
        <section className="section wrap" id="learn">
          <div className="sec-head" data-reveal>
            <span className="label mono">§ 03 · Learning objectives</span>
            <h2>In four hours, you'll be able to:</h2>
          </div>
          <ol className="objectives">
            {OUTCOMES.map((o, i) => (
              <li key={o.t} data-reveal style={{ '--d': i % 2 }}>
                <span className="mono lo">LO-{pad(i + 1)}</span>
                <div>
                  <h3>{o.t}</h3>
                  <p>{o.d}</p>
                </div>
                <Icon name="check" className="lo-check" />
              </li>
            ))}
          </ol>
        </section>

        {/* AUDIENCE */}
        <section className="wrap audience-wrap">
          <div className="audience" data-reveal>
            <span className="label mono aud-label">Built for</span>
            {AUDIENCE.map((a) => (
              <div className="aud" key={a.t}>
                <h3>{a.t}</h3>
                <p>{a.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROTOCOL */}
        <section className="section wrap" id="protocol">
          <div className="sec-head split" data-reveal>
            <div>
              <span className="label mono">§ 04 · The session</span>
              <h2>
                Four focused hours. <span className="muted">No fluff.</span>
              </h2>
            </div>
            <p className="small">Small batch of {WORKSHOP.seatsTotal}, with time for every question.</p>
          </div>
          <Protocol />

          <div className="not-taught" data-reveal>
            <div>
              <span className="label mono">Not on the syllabus</span>
              <h3>We teach the science. We don't teach use.</h3>
              <p>This workshop is awareness and safety education. Anything medical stays with a doctor, and we'll show you exactly when to refer.</p>
            </div>
            <ul>
              {NOT_TAUGHT.map((x) => (
                <li key={x} className="mono">
                  <Icon name="x" size={16} /> {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FACULTY */}
        <section className="section faculty-sec">
          <div className="wrap faculty" data-reveal>
            <div className="fac-photo">
              {FOUNDER.photo ? <img src={FOUNDER.photo} alt={FOUNDER.photoAlt || FOUNDER.name} style={{ objectPosition: FOUNDER.photoPos }} loading="lazy" /> : <span aria-hidden="true">GJ</span>}
            </div>
            <div className="fac-copy">
              <span className="label mono">Faculty</span>
              {FOUNDER.quote ? <blockquote>“{FOUNDER.quote}”</blockquote> : <h2>Taught by FGIIT. Grounded in research, not trends.</h2>}
              <table className="fac-table mono">
                <tbody>
                  <tr>
                    <th>Founder</th>
                    <td>
                      {FOUNDER.name}, {FOUNDER.role.replace('Founder, ', '')}
                    </td>
                  </tr>
                  {FOUNDER.leadTrainer && (
                    <tr>
                      <th>Lead trainer</th>
                      <td>{FOUNDER.leadTrainer}</td>
                    </tr>
                  )}
                  {FOUNDER.guest && (
                    <tr>
                      <th>Guest expert</th>
                      <td>{FOUNDER.guest}</td>
                    </tr>
                  )}
                  {FOUNDER.stats.map((s) => (
                    <tr key={s.label}>
                      <th>{s.label}</th>
                      <td>{s.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {TESTIMONIALS.length > 0 && (
          <section className="section wrap">
            <div className="quotes">
              {TESTIMONIALS.map((t, i) => (
                <figure className="quote" key={i} data-reveal style={{ '--d': i }}>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption className="mono">
                    {t.name} · {t.role}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* PRICE */}
        <section className="section wrap price" id="price">
          <div className="price-copy" data-reveal>
            <span className="label mono">§ 05 · Reserve your seat</span>
            <h2>
              One afternoon. One fee.
              <br />
              <span className="muted">Everything included.</span>
            </h2>
            <ul className="incl">
              {INCLUDES.map((x) => (
                <li key={x}>
                  <Icon name="check" size={18} /> {x}
                </li>
              ))}
            </ul>
            <div className="combos">
              {COMBOS.map((c) => (
                <div key={c.name} {...bookable(() => register(c.id))}>
                  <span>{c.name}</span>
                  <i />
                  <b className="mono">{formatINR(c.price)}</b>
                  <s className="mono">{formatINR(c.was)}</s>
                </div>
              ))}
              <div {...bookable(() => register('group'))}>
                <span>Group of 3 or more</span>
                <i />
                <b className="mono">−10% each</b>
              </div>
            </div>
          </div>

          <div className="receipt mono" data-reveal style={{ '--d': 1 }}>
            <div className="r-head">
              <Logo size={28} />
              <span>
                FGIIT · {WORKSHOP.short}
                <br />
                {formatDate(offer.batch.date)} · Surat
              </span>
            </div>
            <div className="r-line">
              <span>Workshop fee</span>
              <i />
              <span>{formatINR(offer.full)}</span>
            </div>
            {offer.early && (
              <div className="r-line hl">
                <span>Early bird</span>
                <i />
                <span>−{formatINR(offer.save)}</span>
              </div>
            )}
            <div className="r-line">
              <span>Certificate &amp; notes</span>
              <i />
              <span>incl.</span>
            </div>
            <div className="r-total">
              <span>Total</span>
              <b>{formatINR(offer.price)}</b>
            </div>
            {offer.early && (
              <div className="r-count">
                <span>Early bird closes in</span>
                <b>
                  {pad(offer.cd.d)}d : {pad(offer.cd.h)}h : {pad(offer.cd.m)}m : {pad(offer.cd.s)}s
                </b>
              </div>
            )}
            <p className="r-seats">{seatLine(offer)}</p>
            <button className="btn btn-block" onClick={register}>
              {cta} <Icon name="arrow" />
            </button>
            <p className="r-fine">UPI · cards · net banking — non-refundable</p>
            <div className="barcode" aria-hidden="true" />
          </div>
        </section>

        {/* FAQ */}
        <section className="section wrap faq-sec" id="faq">
          <div className="sec-head" data-reveal>
            <span className="label mono">§ 06 · FAQ</span>
            <h2>Questions, answered.</h2>
          </div>
          <div className="faqs" data-reveal>
            {FAQS.map((f, i) => (
              <details className="faq-item" key={f.q} open={i === 0}>
                <summary>
                  <span className="mono q-no">Q.{pad(i + 1)}</span>
                  <span className="q-text">{f.q}</span>
                  <i className="faq-plus" aria-hidden="true" />
                </summary>
                <div className="faq-a">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL */}
        <section className="final">
          <div className="wrap">
            <div className="final-card" data-reveal>
              <Chain className="chain-final" count={16} offset={3} />
              <div className="final-copy">
                <span className="final-tag mono">
                  <span className="blink" /> Conclusion
                </span>
                <h2>
                  Be the trainer who <em>knows the facts.</em>
                </h2>
                <div className="hero-cta center">
                  <button className="btn" onClick={register}>
                    {cta} · {formatINR(offer.price)} <Icon name="arrow" />
                  </button>
                  <a className="btn btn-line" href={waLink()} target="_blank" rel="noreferrer">
                    <Icon name="chat" /> Ask on WhatsApp
                  </a>
                </div>
                <p className="mono final-seats">
                  <Icon name="users" size={16} /> {seatLine(offer)}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap mono">
        <span>
          © {new Date().getFullYear()} {SITE.brand} · <a href={SITE.mapsUrl}>{SITE.address}</a>
          {SITE.phone && <> · {SITE.phone}</>}
        </span>
        <nav aria-label="Legal">
          <a href={SITE.links.terms}>Terms</a>
          <a href={SITE.links.privacy}>Privacy</a>
          <a href={SITE.links.refund}>Refund policy</a>
        </nav>
      </footer>

      <MobileBar offer={offer} onRegister={register} />
      <RegisterModal open={open} onClose={close} offer={offer} initialPackage={pkg} />
    </>
  );
}
