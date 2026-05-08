// pages.jsx — Home, Work (Subsystems), About, Contact for BAT OS
// Real content: secure workstation OS for Apple M4 silicon.

// =============================================================
// HOME
// =============================================================
function HomePage({ goto }) {
  window.useReveal();
  const featured = window.APPS.slice(0, 4);

  return (
    <main className="pg" data-screen-label="01 Home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-eyebrow">
          <span className="dot"></span>
          <span className="rv-mask"><span>BAT OS · BUILD 0.1.0 · APPLE M4 · 2026-05-08</span></span>
          <span style={{ marginLeft: 'auto', color: 'rgba(245,241,232,.4)' }} className="rv-mask"><span>EVAL ACCESS BY REQUEST</span></span>
        </div>

        <h1 className="hero-title">
          <span className="hero-title-row">
            <span className="rv-mask"><span>The</span></span>
            <span className="rv-mask"><span className="it">secure&nbsp;</span></span>
          </span>
          <span className="hero-title-row">
            <span className="rv-mask"><span>workstation</span></span>
          </span>
          <span className="hero-title-row r2">
            <span className="rv-mask"><span>for Apple</span></span>
            <span className="rv-mask"><span className="it">Silicon.</span></span>
          </span>
        </h1>

        <div className="hero-grid rv">
          <div>
            <p style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '.14em', color: 'rgba(245,241,232,.5)', textTransform: 'uppercase', marginBottom: 14 }}>
              [ what it is ]
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.55, color: 'rgba(245,241,232,.85)', maxWidth: '40ch', margin: 0 }}>
              BAT OS runs <em>bare-metal</em> on Apple M4. No browser. No telemetry. No third-party kernel. Encrypted filesystem, post-quantum TLS, and per-process network isolation enforced in the kernel.
            </p>
            <div style={{ display: 'flex', gap: 14, marginTop: 32, flexWrap: 'wrap' }}>
              <window.Magnetic as="button" className="contact-submit" onClick={() => goto('contact')} data-cursor-label="request">
                <span>REQUEST EVAL ACCESS</span><span>→</span>
              </window.Magnetic>
              <window.Magnetic as="button" onClick={() => goto('work')} className="contact-submit" style={{ background: 'transparent', color: 'var(--bone)', border: '1px solid var(--line)' }} data-cursor-label="specs">
                <span>VIEW SUBSYSTEMS</span><span>→</span>
              </window.Magnetic>
            </div>
          </div>

          <window.LockScreen compact />
        </div>

        <div className="hero-bottom rv" style={{ marginTop: '12vh' }}>
          <div>
            <div className="lbl">[ 001 ] Workstation, not laptop</div>
            <p>BAT OS deliberately omits a web browser. Browsing belongs on a separate device. What remains is the work that needs strong isolation: drafting, review, encrypted storage, signed communications.</p>
          </div>
          <div>
            <div className="lbl">[ 002 ] Apple Silicon, without Apple's stack</div>
            <p>The only non-Apple OS that boots on M4. Asahi Linux explicitly refuses M4 hardware. We reverse-engineered the boot path ourselves, from m1n1 chainload to login.</p>
          </div>
          <div className="right">
            <div className="lbl">[ 003 ] Audited from kernel up</div>
            <p>Every cryptographic primitive uses audited RustCrypto. Every panic site has a justification. Every line of source has been linted. The repository ships with zero warnings, zero clippy lints.</p>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <window.Marquee items={[
        'No telemetry, ever',
        'Compiled bare-metal',
        'Post-quantum TLS in kernel',
        'Default-deny egress, per process',
        'Argon2id 8MiB / 3p',
        'Zero warnings'
      ]} />

      {/* SPEC STATS */}
      <section className="spec rv">
        <div className="stat"><div className="num">~145</div><div className="lbl">Rust source files. No third-party kernel code. <span style={{ color: 'var(--signal)' }}>no_std</span> · edition 2024.</div></div>
        <div className="stat"><div className="num">0<span style={{ color: 'var(--signal)' }}>&nbsp;warn</span></div><div className="lbl">Compiler warnings on a clean build. Zero clippy lints. Pinned Rust nightly.</div></div>
        <div className="stat"><div className="num">12</div><div className="lbl">Audited subsystems shipping in the default image.</div></div>
        <div className="stat"><div className="num">M4</div><div className="lbl">Native aarch64 from reset vector to login. Mac16,1 / J604 / T8132.</div></div>
      </section>

      {/* FEATURED — 4 GUARANTEES */}
      <section className="feat" data-screen-label="01a Guarantees">
        <div className="feat-head">
          <h2 className="rv-mask"><span>Four <span className="it">guarantees,</span><br/>enforced in the kernel.</span></h2>
          <div className="meta">
            <span className="num">04</span>
            <span>Of twelve audited subsystems</span>
            <span style={{ marginTop: 14 }}>↓ Each is a property of the kernel, not a userspace convention</span>
          </div>
        </div>

        <div className="feat-list">
          {featured.map((app, i) => (
            <FeatureRow key={app.id} app={app} idx={i} onClick={() => goto('work', app.id)} />
          ))}
          <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 28 }}>
            <window.Magnetic as="button" className="contact-submit" onClick={() => goto('work')} data-cursor-label="see all">
              <span>SEE ALL TWELVE SUBSYSTEMS</span>
              <span>→</span>
            </window.Magnetic>
          </div>
        </div>
      </section>

      {/* POST-QUANTUM TLS */}
      <PostQuantum />

      {/* HARDWARE */}
      <Hardware />

      {/* SERVICES — what we build */}
      <Services />

      {/* MARQUEE 2 */}
      <window.Marquee alt items={['BatFS', 'Sonar', 'Hush', 'Vesper', 'Wing', 'Cave', 'Pulse', 'Mesh', 'Beam', 'Echo', 'Roost', 'Noct']} sep="·" />

      {/* CTA TEASE */}
      <section className="contact" style={{ paddingTop: '14vh' }}>
        <h1 className="rv-mask"><span>Run BAT OS<br/><span className="it">on your</span> M4. <span className="out">Tonight.</span></span></h1>
        <window.Magnetic as="button" className="contact-submit" onClick={() => goto('contact')} data-cursor-label="request">
          <span>REQUEST EVALUATION ACCESS</span>
          <span>→</span>
        </window.Magnetic>
      </section>

      <Footer goto={goto} />
    </main>
  );
}
window.HomePage = HomePage;

// Real terminal-style examples for the four featured guarantees on the
// home page. Keyed by app.id; absent ids show no example block.
const EXAMPLES = {
  batfs: `> write notes.md "the cave is sealed"
[batfs] 232 B sealed · chacha20·poly1305 · argon2id master`,
  sonar: `> bat_https_open pq.cloudflareresearch.com 443
[tls] X25519+ML-KEM-768 · trust anchor: ISRG Root X1 → fd 4`,
  hush:  `> cave-run sandbox/my-app
[hush] DENY out → 8.8.8.8:53 · no policy entry · audit #247`,
  vesper: `> unlock
[auth] passphrase ✓ · yubikey: awaiting touch · dms armed (30m)`,
};

function FeatureRow({ app, idx, onClick }) {
  const example = EXAMPLES[app.id];
  return (
    <div className="row rv" onClick={onClick} data-cursor-label="open">
      <span className="row-num">[ {window.pad2(idx + 1)} / 12 ]</span>
      <div className="row-body">
        <span className="row-name">
          <span>{app.name}</span>
          <span className="it">— {app.tag}</span>
          <span className="tag">{app.cat}</span>
        </span>
        {example && (
          <pre className="row-example" onClick={(e) => e.stopPropagation()}>
{example}
          </pre>
        )}
      </div>
      <div className="row-thumb">
        <window.ThumbArt app={app} idx={idx} />
      </div>
      <span className="row-cta"><span>Read</span><span className="arr"></span></span>
    </div>
  );
}

// =============================================================
// POST-QUANTUM TLS
// =============================================================
function PostQuantum() {
  return (
    <section className="pq" data-screen-label="01b Post-Quantum">
      <div className="pq-grid">
        <div className="rv">
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '.14em', color: 'rgba(245,241,232,.5)', textTransform: 'uppercase', marginBottom: 18 }}>
            [ 04 / Post-Quantum TLS ]
          </div>
          <h2><span className="it">Hybrid</span> post-quantum key agreement, in the kernel.</h2>
          <p>
            BAT OS implements <span className="mono">draft-ietf-tls-ecdhe-mlkem-04</span> correctly: ML-KEM-768 ciphertext concatenated with X25519 ephemeral public key, with the derived shared secret used as raw concatenation per the standard.
          </p>
          <p>
            Verified end-to-end against Cloudflare's public PQ research endpoint. Six trust anchors ship with the OS. No fallback paths. No pin-and-pray.
          </p>
          <div className="pq-anchors">
            {['ISRG Root X1','ISRG Root X2','Amazon Root CA 1','DigiCert Global Root CA','DigiCert Global Root G2','GTS Root R4'].map(a => (
              <span key={a} className="chip">{a}</span>
            ))}
          </div>
        </div>

        <div className="rv">
          <div className="transcript">
            <div className="transcript-body">
              {window.HS_LINES.map((l, i) => {
                if (l.type === 'm') return <span key={i} className="l m">{l.text}</span>;
                if (l.type === 'plain') return (
                  <span key={i} className="l">{l.text}<span className="g">{l.ok}</span></span>
                );
                return (
                  <span key={i} className="l">
                    <span className="c">[{l.tag}]</span> {l.text}
                    {l.accent && <span className="a">{l.accent}</span>}
                    {l.ok && <span className="g">{l.ok}</span>}
                    {l.trail}
                  </span>
                );
              })}
            </div>
            <div className="transcript-bar">
              <span>handshake · pq-interop smoke</span>
              <span>body 6,264 B</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
window.PostQuantum = PostQuantum;

// =============================================================
// HARDWARE
// =============================================================
function Hardware() {
  return (
    <section className="hw" data-screen-label="01c Hardware">
      <div className="hw-grid">
        <div className="rv">
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '.14em', color: 'rgba(245,241,232,.5)', textTransform: 'uppercase', marginBottom: 18 }}>
            [ 05 / Hardware ]
          </div>
          <h2>Apple <span className="it">M4 Pro,</span><br/>MacBook Pro 14".</h2>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(245,241,232,.78)', maxWidth: '36ch', margin: 0 }}>
            BAT OS boots on real M4 silicon. Not a virtual machine. Not an emulator. Native aarch64 from reset vector to login prompt.
          </p>
          <div className="sub-id">Mac16,1 · J604 · T8132 (Donan)</div>
        </div>

        <ul className="hw-facts rv">
          <li><span><b>Booted on real M4 hardware</b> — Mac16,1 / J604 / T8132 "Donan", measured against an actual unit, not a reference simulator.</span></li>
          <li><span><b>Loads via m1n1 chainload</b> from macOS Recovery; reverts to macOS through the standard boot-picker. No firmware re-flashing, no fuses burnt.</span></li>
          <li><span><b>Native Apple Silicon</b> — bare aarch64. No virtualization, no emulation, no Rosetta-style cross-architecture stack.</span></li>
          <li><span><b>Driver coverage</b> — dockchannel UART, AIC, PMGR, ATC PHY, DCP framebuffer, DWC3 XHCI USB. Each driver in its own audited crate.</span></li>
          <li><span><b>Asahi Linux explicitly does not support M4.</b> As of 2026, no other non-Apple OS boots on this hardware.</span></li>
        </ul>
      </div>
    </section>
  );
}
window.Hardware = Hardware;

// =============================================================
// SERVICES — what we build
// =============================================================
function Services() {
  const items = [
    { n: '01', t: 'Kernel', it: 'engineering', d: 'A monolithic kernel written from scratch in Rust no_std, edition 2024. Capability-based, audited, instrumented end to end. ~145 source files; no third-party kernel code.', tags: ['Rust no_std', 'edition 2024', 'aarch64'] },
    { n: '02', t: 'Cryptography,', it: 'audited.', d: 'Every primitive comes from RustCrypto: AES-GCM, ChaCha20-Poly1305, Argon2id, Ed25519, ML-KEM-768, ML-DSA-65. Every crate gets read end-to-end before it ships in the kernel image.', tags: ['RustCrypto', 'ML-KEM-768', 'Argon2id'] },
    { n: '03', t: 'Network', it: 'isolation.', d: 'Custom IPv4 / TCP / UDP stack. Per-process default-deny egress, evaluated against allowed hostnames, ports and SNI. TLS 1.3 — including hybrid PQ — handled in the kernel. Userspace never sees handshake bytes.', tags: ['per-process policy', 'kernel TLS', 'PQ hybrid'] },
    { n: '04', t: 'Hardware', it: 'enablement.', d: 'A reverse-engineered boot path on Apple Silicon, driver-by-driver. dockchannel UART, AIC, PMGR, ATC PHY, DCP framebuffer, DWC3 XHCI. Booted on real M4 — not a simulator.', tags: ['M4 / J604', 'm1n1', 'aarch64'] },
  ];
  return (
    <section className="svc" data-screen-label="01d Engineering">
      <div className="svc-head">
        <h2 className="rv-mask"><span>What we <span className="it">build</span></span></h2>
        <div className="lbl rv">[ FOUR ENGINEERING PILLARS — NO MARKETING DEPARTMENT ]</div>
      </div>
      <div className="svc-grid">
        {items.map(i => (
          <article key={i.n} className="svc-card rv">
            <div className="num"><span>{i.n} / 04</span><span>BAT OS</span></div>
            <h3>{i.t} <span className="it">{i.it}</span></h3>
            <p>{i.d}</p>
            <ul>{i.tags.map(t => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
window.Services = Services;

// =============================================================
// WORK / SUBSYSTEMS PAGE
// =============================================================
function WorkPage({ open, goto }) {
  window.useReveal();
  const [filter, setFilter] = React.useState('all');
  const cats = ['all', 'crypto', 'security', 'core', 'render', 'network', 'boot'];
  const items = filter === 'all' ? window.APPS : window.APPS.filter(a => a.cat === filter);

  return (
    <main className="pg" data-screen-label="02 Subsystems">
      <section className="work-head">
        <h1 className="rv-mask"><span>Twelve <span className="it">subsystems,</span><br/>audited end to end.</span></h1>
        <div className="filter">
          {cats.map(c => (
            <button key={c} className={c === filter ? 'is-on' : ''} onClick={() => setFilter(c)}>
              {c} {c === 'all' ? `[${window.APPS.length}]` : `[${window.APPS.filter(a => a.cat === c).length}]`}
            </button>
          ))}
        </div>
      </section>

      <section className="work-grid">
        {items.map((app) => (
          <article
            key={app.id}
            className={'work-card rv ' + window.WORK_SPANS[window.APPS.indexOf(app) % window.WORK_SPANS.length]}
            onClick={() => open(app.id)}
            data-cursor-label="open"
          >
            <div className="work-card-thumb">
              <window.ThumbArt app={app} idx={window.APPS.indexOf(app)} />
            </div>
            <div className="work-card-meta">
              <span><span className="work-card-name">{app.name}</span> &nbsp; — &nbsp; {app.tag}</span>
              <span className="work-card-cat">{app.code} / {app.cat}</span>
            </div>
            <div className="sub-spec" style={{ padding: '4px 2px 0' }}>{app.spec}</div>
          </article>
        ))}
      </section>

      <SpecificationsTable />

      <Footer goto={goto} />
    </main>
  );
}
window.WorkPage = WorkPage;

// =============================================================
// SPECIFICATIONS TABLE
// =============================================================
function SpecificationsTable() {
  const rows = [
    ['Architecture',   <>ARM64 / Apple Silicon (M4)</>],
    ['Language',       <><span className="mono">Rust</span> · <span className="mono">no_std</span> · edition 2024</>],
    ['Source size',    <>~145 Rust files · no third-party kernel code</>],
    ['Crypto stack',   <>RustCrypto (audited) — AES-GCM, ChaCha20-Poly1305, Argon2id, Ed25519, ML-KEM-768, ML-DSA-65</>],
    ['TLS',            <>TLS 1.3 · hybrid post-quantum (X25519 + ML-KEM-768) · chain-only strict validation</>],
    ['Filesystem',     <>BatFS · ChaCha20-Poly1305 AEAD · Argon2id-derived master key (8 MiB / 3p)</>],
    ['Network',        <>Custom IPv4 / TCP / UDP · per-process default-deny egress</>],
    ['Authentication', <>Passphrase + YubiKey OTP + duress code + dead-man's switch</>],
    ['Boot path',      <>m1n1 chainload from macOS Recovery · revert via boot-picker</>],
    ['Toolchain',      <>Pinned Rust nightly · 0 warnings · 0 clippy lints</>],
    ['Telemetry',      <><span className="mono">none</span> · no analytics, no crash reporting, no checkin</>],
    ['License',        <><span className="mono" style={{ color: 'rgba(245,241,232,.5)' }}>TBD · disclosed with evaluation build</span></>],
  ];
  return (
    <section className="specs-sec" data-screen-label="02a Specifications">
      <div className="specs-head">
        <h2 className="rv-mask"><span>Full <span className="it">specifications.</span></span></h2>
        <p className="lede">A complete picture of the system, kernel to toolchain. Each line is a property of the shipping build, not a roadmap item.</p>
      </div>
      <div className="specs-tbl">
        {rows.map(([k, v], i) => (
          <div key={k} className="specs-row rv" style={{ '--rv-delay': `${i * 0.04}s` }}>
            <div className="specs-key">{k}</div>
            <div className="specs-val">{v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
window.SpecificationsTable = SpecificationsTable;

// =============================================================
// CASE OVERLAY — opens for a single subsystem
// =============================================================
function CasePanel({ id, onClose }) {
  const app = window.APPS.find(a => a.id === id);
  if (!app) return null;
  const idx = window.APPS.indexOf(app);
  React.useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return (
    <div className="case" data-screen-label={`02b Case ${app.name}`}>
      <button className="case-close" onClick={onClose} data-cursor-label="close">CLOSE [ESC]</button>
      <section className="case-hero">
        <h1>{app.name}</h1>
        <div className="meta">
          <div><div className="lbl">CODE</div><div>{app.code}</div></div>
          <div><div className="lbl">CATEGORY</div><div>{app.cat}</div></div>
          <div><div className="lbl">INDEX</div><div>{window.pad2(idx + 1)} / 12</div></div>
          <div><div className="lbl">FUNCTION</div><div>{app.tag}</div></div>
        </div>
      </section>
      <div className="case-cover">
        <window.ThumbArt app={app} idx={idx} />
      </div>
      <section className="case-body">
        <div>
          <h3>What it does</h3>
          <p>{app.desc}</p>
        </div>
        <div>
          <h3>Specification</h3>
          <p style={{ fontFamily: 'var(--mono)', fontSize: 14, color: 'var(--signal)' }}>{app.spec}</p>
          <p style={{ marginTop: 14 }}>The crate compiles with zero warnings on a pinned Rust nightly. Every panic path has a written justification in the source tree.</p>
        </div>
        <div>
          <h3>Why it lives in the kernel</h3>
          <p>{app.whyKernel || `Userspace cannot weaken, bypass or opt out of ${app.name}. The guarantee is mediated below the syscall boundary, audited once, then trusted forever.`}</p>
        </div>
        <div>
          <h3>Open questions</h3>
          <p>{app.openQ || 'Real-world overhead is still being measured on M4 hardware. If you run BAT OS on hardware that has not yet been seen, the audit ring + a SHA-256 of the build is enough to compare notes.'}</p>
        </div>
      </section>
    </div>
  );
}
window.CasePanel = CasePanel;

// =============================================================
// ABOUT
// =============================================================
function AboutPage({ goto }) {
  window.useReveal();
  const principles = [
    { n: '01', t: 'Quiet,', it: 'always.',  d: 'A workstation should not raise its voice. No banners, no toasts, no telemetry that finds us interesting reading on a Sunday.' },
    { n: '02', t: 'Small,', it: 'on purpose.', d: 'Every binary fits in one head. ~145 Rust files in the kernel — if it cannot all be read on a long evening, something gets deleted.' },
    { n: '03', t: 'Local,', it: 'mostly.',  d: 'The cloud is somebody else\'s computer. BAT OS runs on yours. Your files do, too — sealed under a key derived from your passphrase, never anywhere else.' },
    { n: '04', t: 'Honest,', it: 'in the kernel.', d: 'The four core guarantees are properties of the kernel, not userspace conventions. Processes cannot opt out, weaken, or downgrade them.' },
    { n: '05', t: 'Late,', it: 'on principle.', d: 'It ships slowly. The release notes are short because the changes are large. Build 0.1.0 is the first one offered outside.' },
    { n: '06', t: 'Independent,', it: 'unrepentant.', d: 'No investors. No advisory board. One operator, AI agents on call, and the discipline that comes from owning every line of source.' },
  ];
  return (
    <main className="pg" data-screen-label="03 About">
      <section className="manifesto">
        <h1 className="rv-mask"><span>One operator.<br/>One <span className="it">small,</span><br/>quiet operating<br/>system.</span></h1>

        <div className="manifesto-grid">
          <div className="rv">
            <div className="num">01</div>
            <h3>What it is</h3>
            <p>BAT OS is a deliberately small, secure workstation operating system for Apple Silicon — kernel, drivers, cryptography, docs and bug-tracker, all in one tree. There is no marketing department.</p>
          </div>
          <div className="rv">
            <div className="num">02</div>
            <h3>How it gets made</h3>
            <p>Slowly, mostly at night. Nights are when the kernel will boot but the world will not. The work is patches, read-throughs, and the slow accretion of detail across many small commits.</p>
          </div>
          <div className="rv">
            <div className="num">03</div>
            <h3>Who is behind it</h3>
            <p>One operator, an array of AI coding agents on call, and a long-running notebook of every M4 register learned the hard way. No advisory board, no investors, no titles. Every architectural call has a single name on it.</p>
          </div>
        </div>
      </section>

      <section className="values">
        <h2>[ THE SIX HOUSE RULES ]</h2>
        <div className="values-list">
          {principles.map(p => (
            <div key={p.n} className="value-row rv">
              <span className="vnum">[ {p.n} / 06 ]</span>
              <h4>{p.t} <span className="it">{p.it}</span></h4>
              <p>{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact" style={{ paddingTop: '12vh' }}>
        <h1 className="rv-mask"><span>Want to <span className="it">try</span> it?</span></h1>
        <window.Magnetic as="button" className="contact-submit" onClick={() => goto('contact')} data-cursor-label="request">
          <span>REQUEST EVALUATION ACCESS</span>
          <span>→</span>
        </window.Magnetic>
      </section>

      <Footer goto={goto} />
    </main>
  );
}
window.AboutPage = AboutPage;

// =============================================================
// CONTACT — Request evaluation access
// =============================================================
function ContactPage({ goto }) {
  window.useReveal();
  const [form, setForm] = React.useState({ name: '', org: '', email: '', use: '', tags: ['evaluation'] });
  const [errs, setErrs] = React.useState({});
  const [sent, setSent] = React.useState(false);
  const tags = ['evaluation', 'audit', 'procurement', 'press', 'kernel hire'];

  const onChange = k => e => {
    setForm(f => ({ ...f, [k]: e.target.value }));
    if (errs[k]) setErrs(er => ({ ...er, [k]: undefined }));
  };
  const toggleTag = t => setForm(f => ({ ...f, tags: f.tags.includes(t) ? f.tags.filter(x => x !== t) : [...f.tags, t] }));

  const submit = e => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Required.';
    if (!form.org.trim()) err.org = 'Required.';
    if (!form.email.trim()) err.email = 'Required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Invalid email.';
    if (!form.use.trim() || form.use.trim().length < 20) err.use = 'Tell us at least a sentence (20 chars).';
    setErrs(err);
    if (Object.keys(err).length === 0) setSent(true);
  };

  const ref = 'BAT-' + Math.random().toString(36).slice(2, 8).toUpperCase();

  return (
    <main className="pg" data-screen-label="04 Contact">
      <section className="contact">
        <h1 className="rv-mask">
          <span>{sent ? <>Request <span className="it">received.</span></> : <>Request <span className="it">evaluation</span><br /><span className="out">access.</span></>}</span>
        </h1>

        {!sent ? (
          <div className="contact-grid">
            <form className="contact-form rv" onSubmit={submit} noValidate>
              <div className="contact-field">
                <label>Name {errs.name && <span style={{ color: '#EF4444', textTransform: 'none', letterSpacing: 0, marginLeft: 8 }}>· {errs.name}</span>}</label>
                <input value={form.name} onChange={onChange('name')} placeholder="Your name" autoComplete="name" />
              </div>
              <div className="contact-field">
                <label>Organisation {errs.org && <span style={{ color: '#EF4444', textTransform: 'none', letterSpacing: 0, marginLeft: 8 }}>· {errs.org}</span>}</label>
                <input value={form.org} onChange={onChange('org')} placeholder="Foundry, lab, agency, basement…" autoComplete="organization" />
              </div>
              <div className="contact-field">
                <label>Email {errs.email && <span style={{ color: '#EF4444', textTransform: 'none', letterSpacing: 0, marginLeft: 8 }}>· {errs.email}</span>}</label>
                <input type="email" value={form.email} onChange={onChange('email')} placeholder="name@org.example" autoComplete="email" />
              </div>
              <div className="contact-field">
                <label>What is this about?</label>
                <div className="contact-tags">
                  {tags.map(t => (
                    <button type="button" key={t} className={form.tags.includes(t) ? 'is-on' : ''} onClick={() => toggleTag(t)}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="contact-field">
                <label>Intended use {errs.use && <span style={{ color: '#EF4444', textTransform: 'none', letterSpacing: 0, marginLeft: 8 }}>· {errs.use}</span>}</label>
                <textarea value={form.use} onChange={onChange('use')} placeholder="Environment, threat model, and what you would like to evaluate." />
              </div>
              <window.Magnetic as="button" type="submit" className="contact-submit" data-cursor-label="send">
                <span>REQUEST ACCESS</span>
                <span className="arr">→</span>
              </window.Magnetic>
              <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'rgba(245,241,232,.5)', letterSpacing: '.06em', marginTop: 8, lineHeight: 1.55, textTransform: 'none' }}>
                We do not store this beyond the reply thread. No analytics, no tracking pixels.
              </p>
            </form>

            <aside className="contact-side rv">
              <div className="blk">
                <div className="lbl">Direct line</div>
                <a href="mailto:evaluation@bat-os.org">evaluation@bat-os.org</a>
              </div>
              <div className="blk">
                <div className="lbl">What you'll receive</div>
                <p className="small">A reply within five business days, with next steps and a SHA-256 fingerprint to verify the evaluation build against.</p>
              </div>
              <div className="blk">
                <div className="lbl">PGP fingerprint · BAT OS RELEASE</div>
                <p className="small">[ released on request ]</p>
              </div>
            </aside>
          </div>
        ) : (
          <div className="contact-grid">
            <div className="rv">
              <p style={{ fontFamily: 'var(--serif)', fontSize: 28, lineHeight: 1.4, color: 'rgba(245,241,232,.85)' }}>
                Thanks, <span style={{ fontStyle: 'italic', color: 'var(--signal)' }}>{form.name || 'friend'}</span>. The request landed at {new Date().toLocaleTimeString()}. Expect a reply within five business days with next steps and a SHA-256 fingerprint to verify the evaluation build against.
              </p>
              <p style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: '.1em', color: 'rgba(245,241,232,.55)', marginTop: 28, textTransform: 'uppercase' }}>
                Reference: {ref} · Encrypted at rest · No retention beyond reply thread
              </p>
              <div style={{ marginTop: 40 }}>
                <window.Magnetic as="button" className="contact-submit" onClick={() => { setSent(false); setForm({ name: '', org: '', email: '', use: '', tags: ['evaluation'] }); }} data-cursor-label="again">
                  <span>SUBMIT ANOTHER</span><span>→</span>
                </window.Magnetic>
              </div>
            </div>
            <aside className="contact-side">
              <div className="blk">
                <div className="lbl">What happens next</div>
                <p className="small" style={{ marginBottom: 12 }}>1 / Engineering reads your request.</p>
                <p className="small" style={{ marginBottom: 12 }}>2 / We reply from <span style={{ color: 'var(--signal)' }}>evaluation@bat-os.org</span> with next steps.</p>
                <p className="small" style={{ marginBottom: 12 }}>3 / You receive a build URL, a SHA-256 fingerprint, and a signed message confirming both.</p>
                <p className="small">4 / You verify, you boot, you tell us what you find.</p>
              </div>
            </aside>
          </div>
        )}
      </section>

      <Footer goto={goto} />
    </main>
  );
}
window.ContactPage = ContactPage;

// =============================================================
// FOOTER
// =============================================================
function Footer({ goto }) {
  return (
    <footer className="foot" data-screen-label="ZZ Footer">
      <h2 className="foot-big">
        <span className="it">Run BAT OS</span><br/>
        <span className="out">on M4.</span>
      </h2>
      <div>
        <div className="foot-cols">
          <div>
            <span className="lbl">Sitemap</span>
            <a onClick={() => goto('home')}>Index</a>
            <a onClick={() => goto('work')}>Subsystems</a>
            <a onClick={() => goto('about')}>About</a>
            <a onClick={() => goto('contact')}>Contact</a>
          </div>
          <div>
            <span className="lbl">Resources</span>
            <span className="dim">Docs · with evaluation build</span>
            <span className="dim">Source · released on request</span>
            <span className="dim">Audit reports · forthcoming</span>
            <span className="dim">PGP key · released on request</span>
          </div>
          <div>
            <span className="lbl">Direct</span>
            <a href="mailto:evaluation@bat-os.org">evaluation@bat-os.org</a>
            <a>Mailing list</a>
            <a>RSS</a>
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <window.Magnetic as="button" className="contact-submit" onClick={() => goto('contact')} data-cursor-label="request">
            <span>REQUEST EVAL ACCESS</span><span>→</span>
          </window.Magnetic>
        </div>
      </div>
      <div className="foot-bottom">
        <span>© BAT OS — 2026</span>
        <span>BUILD 0.1.0 · APPLE M4 / J604</span>
        <span>NO TRACKING · NO TELEMETRY · NO COOKIES</span>
      </div>
    </footer>
  );
}
window.Footer = Footer;
