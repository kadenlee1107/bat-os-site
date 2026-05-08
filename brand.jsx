// brand.jsx — shared building blocks for the BAT OS site
// Cursor, Marquee, Magnetic, Reveal, ASCII art generator, project data.

// =============================================================
// PROJECTS / APPS DATA
// =============================================================
// Real subsystems of BAT OS — kernel components, drivers, guarantees.
// Each `example` is a 2-line terminal-output snippet shown in the
// thumbnail in place of the old unicode glyph — concrete behavior,
// not decoration.
const APPS = [
  { id: 'batfs',    name: 'BatFS',    tag: 'encrypted filesystem', cat: 'crypto',  code: 'fs/batfs',   spec: 'ChaCha20-Poly1305 AEAD · 4 KiB blocks',
    example: '> write notes.md "..."\n[batfs] 232 B sealed · chacha20·poly1305',
    desc: 'Every block on disk is sealed with ChaCha20-Poly1305. The master key is derived from your passphrase via Argon2id at 8 MiB / 3 passes — six orders of magnitude harder to brute-force than legacy SHA-based KDFs.',
    whyKernel: 'Encryption that lives in userspace can be skipped by any process with a file descriptor. BatFS seals every block at the syscall boundary; a process never sees plaintext on disk.',
    openQ: 'Block-level overhead on hot paths is still being profiled. If you stress BatFS in your environment, the audit ring records every read and write — send the ring dump and we can measure together.' },
  { id: 'sonar',    name: 'Sonar',    tag: 'kernel TLS',            cat: 'crypto',  code: 'net/tls',    spec: 'TLS 1.3 · X25519 + ML-KEM-768',
    example: '> bat_https_open pq.cloudflareresearch.com\n[tls] X25519+ML-KEM-768 · ISRG X1 → fd 4',
    desc: 'A TLS 1.3 stack that lives inside the kernel. Processes get a plaintext file descriptor; the kernel does the handshake — including hybrid post-quantum key agreement — and chain validation. No process can ship broken TLS.',
    whyKernel: 'TLS in userspace means every process gets to ship its own broken cipher suite. Sonar runs the handshake — including PQ key agreement and chain validation — once, in the kernel; processes get a plaintext fd they cannot downgrade.',
    openQ: 'ML-KEM-768 was finalized late, and handshake timing across slow uplinks is still being tracked. If you hit a peer that picks unusual groups, the kernel logs the negotiation — share the transcript.' },
  { id: 'hush',     name: 'Hush',     tag: 'per-process egress',    cat: 'security', code: 'net/policy', spec: 'default-deny · per-PID hostname/SNI/port',
    example: '> cave-run sandbox/my-app\n[hush] DENY out → 8.8.8.8:53 · audit #247',
    desc: 'Every network call is evaluated against a per-process policy: allowed hostnames, allowed ports, allowed SNI. A process with no policy entry cannot reach the network. Every denial is audit-logged.',
    whyKernel: 'A userspace firewall is a process with privileges, which means a process with bugs. Hush evaluates every connect() against the calling process\'s policy below the syscall — there is no userspace to bypass.',
    openQ: 'Policy authoring is currently a flat TOML file per process. A richer DSL is on the table; real-world policies, however ugly, would shape what we end up shipping.' },
  { id: 'vesper',   name: 'Vesper',   tag: 'authentication',        cat: 'security', code: 'auth/depth', spec: 'passphrase + YubiKey + duress + dms',
    example: '> unlock\n[auth] passphrase ✓ · yubikey: awaiting touch',
    desc: 'Argon2id-stretched passphrase, a YubiKey OTP, a configurable duress code that wipes derived keys on entry, and a dead-man\'s-switch timer that auto-locks the workstation after a configurable interval. No silent recovery paths.',
    whyKernel: 'Authentication has to be the one thing nothing else can fake. Vesper is the only subsystem allowed to derive the master key, and it does so once at unlock; every other subsystem reads from a sealed handle.',
    openQ: 'The duress code path wipes derived keys on entry but leaves on-disk ciphertext. Whether to also overwrite — and how aggressively — is configurable; the right default is still being gathered.' },
  { id: 'wing',     name: 'Wing',     tag: 'DCP compositor',        cat: 'render',  code: 'gfx/dcp',    spec: 'framebuffer 3024×1964 @ 120 Hz',
    example: '[dcp] framebuffer attached\n3024 × 1964 @ 120 Hz · sRGB',
    desc: 'A reverse-engineered driver for Apple\'s Display Co-Processor. Native pixel pipeline at 120 Hz on the MacBook Pro 14" panel, with no Apple userspace in the loop.',
    whyKernel: 'The display is also the lock screen. Compositing in userspace means a screenshot daemon is one bug away from leaking the auth field. Wing renders the framebuffer in the kernel directly to the DCP.',
    openQ: '120 Hz is verified on the M4 panel. Whether the 60 Hz LPM saves enough power to be worth the mode-switch cost is still being tuned on real hardware.' },
  { id: 'cave',     name: 'Cave',     tag: 'shell · tty',           cat: 'core',    code: 'shell/cave', spec: 'dockchannel UART · POSIX-ish',
    example: 'bat_os > help\nbat_os > _',
    desc: 'A small shell that thinks in caverns instead of pipelines. Talks to the host over Apple\'s dockchannel UART. Scripts are signed; history is stored encrypted under your master key.',
    whyKernel: 'The shell is the operator\'s interface to the kernel. Calling out to a userspace REPL means the operator\'s session lives outside the trust boundary they came in through. Cave is part of the kernel image; its history is sealed under the same master key as BatFS.',
    openQ: 'Scriptability is currently signed shell scripts only. Whether to add a small typed config language is open; the bias is toward fewer moving parts.' },
  { id: 'pulse',    name: 'Pulse',    tag: 'power manager',         cat: 'core',    code: 'pmgr',       spec: '12 power domains · per-clock gating',
    example: '[pmgr] 12 domains init\nATC0/1/2/3 · CPU · DCP · NPU · SEP · …',
    desc: 'A clock and power domain controller for Apple Silicon. Twelve domains, individually gated. Boot energy draw measured to the milliwatt; runtime telemetry stays on the device.',
    whyKernel: 'Power-domain control is privileged hardware. A misconfigured user-mode PMGR can brick the boot path. Pulse owns the 12 domains end-to-end and refuses to expose enable/disable to anything outside the kernel.',
    openQ: '11 of 12 PMGR domain IDs are confirmed from real-M4 boot dumps. One ATC variant on M4 still does not match the published table — confirm against your unit, or send the boot log.' },
  { id: 'mesh',     name: 'Mesh',     tag: 'network stack',         cat: 'network', code: 'net/mesh',   spec: 'custom IPv4 · TCP · UDP',
    example: '[net] virtio-net up\nMAC 52:54:00:12:34:56 · 1 Gbps full',
    desc: 'A from-scratch IPv4 / TCP / UDP stack written in Rust no_std. No third-party kernel code. Every packet is policed by Hush before it leaves the box.',
    whyKernel: 'An IP stack is also a state machine that talks to the network. Outsourcing the state machine to a third-party crate means trusting six dependency trees. Mesh is bare Rust no_std, audited line-by-line, with every packet policed by Hush before it leaves the box.',
    openQ: 'TCP retransmit timing is intentionally conservative — losing a millisecond is preferable to retransmitting too eagerly. Whether to add window scaling for high-RTT paths is still being measured.' },
  { id: 'beam',     name: 'Beam',     tag: 'm1n1 chainload',        cat: 'boot',    code: 'boot/m1n1',  spec: 'macOS Recovery → kernel',
    example: '[boot] m1n1 chainload ok\n→ kernel_main_apple · stage1',
    desc: 'BAT OS boots via m1n1 chainload from macOS Recovery. The standard boot-picker still owns the choice; reverting to macOS is a reboot away. No firmware re-flashing, no fuses burnt.',
    whyKernel: 'The boot path determines what "kernel" means. Beam loads via m1n1 from macOS Recovery; the standard boot-picker still owns the choice. No firmware re-flashing, no fuses burnt, no tampering with the secure-enclave attestation.',
    openQ: 'Currently chainloading only on Mac16,1 (J604 / T8132). Other M-series boards ship slightly different DCP versions — if you have a different unit, the boot transcript is what we need.' },
  { id: 'echo',     name: 'Echo',     tag: 'audit ring',            cat: 'security', code: 'security/audit', spec: '1024-entry ring · encrypted at rest',
    example: '[audit] #247 deny\nout → 8.8.8.8:53 · cave my-app',
    desc: 'An append-only ring buffer that records every security-relevant event — denied egress, key derivations, signature failures, lock transitions. 1024 entries deep, sealed under the same master key as BatFS, never sent off the device.',
    whyKernel: 'An audit log that lives in a file is just a file — modifiable by anything that can write that file. Echo is a kernel ring; entries are appended, never overwritten in place, and sealed under the master key. The kernel is the only writer.',
    openQ: '1024 entries is enough for a session but not a deployment. Spillover semantics — overwrite vs. seal-and-rotate — are still being decided. Tell us which one your operations want.' },
  { id: 'roost',    name: 'Roost',    tag: 'driver subsystem',      cat: 'core',    code: 'drv',        spec: 'AIC · ATC PHY · DWC3 XHCI',
    example: '[drv] aic · pmgr · atc-phy\ndcp · dwc3 · xhci · 0 warnings',
    desc: 'The driver tree. Apple Interrupt Controller, ATC PHY, DCP framebuffer, DWC3 XHCI USB. Each driver is its own crate, audited, and shipped with zero warnings.',
    whyKernel: 'Drivers are the one place the kernel touches hardware directly. Putting them outside the kernel image means another trust boundary to verify. Roost ships every driver in the same crate tree, audited on the same nightly, with zero clippy warnings.',
    openQ: 'DCP is reverse-engineered, not licensed. Apple may revise the protocol on a future macOS release; the protocol notes live alongside the driver source so divergence is visible at every commit.' },
  { id: 'noct',     name: 'Noct',     tag: 'lock daemon',           cat: 'security', code: 'auth/dms',   spec: 'dead-man\'s-switch · configurable',
    example: '[dms] armed · 30m idle\nlock pending in 28m · session #4',
    desc: 'A small daemon that watches activity and re-locks the system after a configurable interval of silence. Pairs with Vesper\'s duress code; together they make a workstation that fails closed.',
    whyKernel: 'A lock daemon outside the kernel is a process that can be killed. Noct is a kernel timer; nothing in userspace can stop, suspend or rearm it. The dead-man\'s switch fires on hardware time, not on a setTimeout.',
    openQ: 'Default DMS interval is 30 minutes. Whether to make this longer for kiosks or shorter for sensitive ops is environment-specific — share what your threat model expects.' },
];
window.APPS = APPS;

// span pattern for the work grid (12 items, 12-col grid)
const WORK_SPANS = ['span-7','span-5','span-4','span-4','span-4','span-6','span-3','span-3','span-5','span-7','span-4','span-4'];
window.WORK_SPANS = WORK_SPANS;

// =============================================================
// CUSTOM CURSOR
// =============================================================
function Cursor() {
  const dotRef = React.useRef(null);
  const lblRef = React.useRef(null);
  const target = React.useRef({ x: -100, y: -100 });
  const pos = React.useRef({ x: -100, y: -100 });
  const [label, setLabel] = React.useState('');
  const labelRef = React.useRef('');

  React.useEffect(() => {
    let raf;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22;
      pos.current.y += (target.current.y - pos.current.y) * 0.22;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%,-50%)`;
      }
      if (lblRef.current) {
        lblRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y + 50}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    const onMove = e => { target.current.x = e.clientX; target.current.y = e.clientY; };

    const onOver = e => {
      const t = e.target;
      if (!t || !t.closest) return;
      const cls = dotRef.current?.classList;
      if (!cls) return;
      cls.remove('is-hover','is-text','is-drag');
      let lbl = '';
      if (t.closest('[data-cursor-label]')) {
        lbl = t.closest('[data-cursor-label]').getAttribute('data-cursor-label') || '';
      }
      if (t.closest('[data-cursor="drag"]')) cls.add('is-drag');
      else if (t.closest('input, textarea, [contenteditable]')) cls.add('is-text');
      else if (t.closest('a, button, .row, .work-card, .nav-list button, [data-mag], .contact-tags button')) cls.add('is-hover');
      if (lbl !== labelRef.current) {
        labelRef.current = lbl;
        setLabel(lbl);
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <React.Fragment>
      <div ref={dotRef} className="cursor"></div>
      <div ref={lblRef} className={'cursor-label' + (label ? ' is-on' : '')}>{label}</div>
    </React.Fragment>
  );
}
window.Cursor = Cursor;

// =============================================================
// MAGNETIC HOVER
// =============================================================
function Magnetic({ children, strength = 0.35, className = '', as: Tag = 'span', ...rest }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = e => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate(${dx}px, ${dy}px)`;
    };
    const onLeave = () => { el.style.transform = 'translate(0,0)'; };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);
  return <Tag ref={ref} data-mag="" className={'mag ' + className} style={{ transition: 'transform .35s cubic-bezier(.2,.8,.2,1)' }} {...rest}>{children}</Tag>;
}
window.Magnetic = Magnetic;

// =============================================================
// REVEAL ON SCROLL
// =============================================================
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll('.rv, .rv-mask');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  });
}
window.useReveal = useReveal;

// =============================================================
// MARQUEE
// =============================================================
function Marquee({ items, alt = false, sep }) {
  // Default separator is a small inline bat logo. Pass a string to
  // override (e.g. sep="·" for a quieter row).
  const seq = [...items, ...items];
  const renderSep = () => sep != null ? sep : <window.BatMark size={56} />;
  return (
    <div className={'marquee' + (alt ? ' alt' : '')}>
      <div className="marquee-track">
        {seq.map((it, i) => (
          <React.Fragment key={i}>
            <span>{it}</span>
            <span className="star">{renderSep()}</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
window.Marquee = Marquee;

// =============================================================
// ASCII ART for thumb variant "ascii"
// =============================================================
function asciiFor(name) {
  const base = [
    "·  ·  ✺  ·  ·  ·  ·  ✺  ·  ·",
    "·  ✺  ·  ·  ✺  ✺  ·  ·  ·  ✺",
    "·  ·  ·  ▒▒▒▒▒  ·  ·  ✺  ·  ·",
    "·  ·  ▒▒░░░░░▒▒  ·  ·  ·  ·  ·",
    "·  ·  ▒░░░██░░░▒  ·  ·  ✺  ·  ·",
    "·  ·  ▒▒░░░░░▒▒  ·  ·  ·  ·  ·",
    "·  ·  ·  ▒▒▒▒▒  ·  ·  ·  ✺  ·",
    "·  ✺  ·  ·  ·  ·  ✺  ·  ·  ·",
    name.toUpperCase().padEnd(20, ' '),
  ];
  return base.join('\n');
}
window.asciiFor = asciiFor;

// =============================================================
// THUMB ART
// =============================================================
// =============================================================
// PER-APP MINI-UI MOCKUPS
// Each render is what that subsystem's actual UI looks like —
// scaled to fit the thumbnail. Sourced from the JSX in
// docs/design/{lock-screen,desktop-shell,apps-*}/.
// =============================================================
const UI_MOCKUPS = {
  batfs: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">VAULT</span>
        <span className="m">CHACHA20·POLY1305 + MERKLE</span>
      </div>
      <div className="ui-body">
        <div className="ui-row"><span className="cy">[ENC]</span><span className="ink">kernel_main.rs</span><span className="r">12.4 KiB</span></div>
        <div className="ui-row sel"><span className="cy">[ENC]</span><span className="ink">boot.log</span><span className="r">4 218 B</span></div>
        <div className="ui-row"><span className="cy">[ENC]</span><span className="ink">audit.ring</span><span className="r">1.0 MiB</span></div>
        <div className="ui-row"><span className="am">[RAW]</span><span className="ink">scratch.txt</span><span className="r">208 B</span></div>
        <div className="ui-row"><span className="cy">[ENC]</span><span className="ink">research.cave</span><span className="r">184 KiB</span></div>
      </div>
      <div className="ui-foot"><span>MERKLE c4e3 d7a2…</span><span className="g">VERIFIED</span></div>
    </div>
  ),
  sonar: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">TLS · KERNEL</span>
        <span className="m">pq.cloudflareresearch.com</span>
      </div>
      <div className="ui-body code">
        <div><span className="cy">[tls]</span> ClientHello · groups: <span className="cy">X25519MLKEM768</span></div>
        <div><span className="cy">[tls]</span> ServerHello · <span className="cy">X25519+ML-KEM-768</span></div>
        <div><span className="cy">[tls]</span> ML-KEM-768 decap <span className="g">ok</span> (1088 B ct)</div>
        <div><span className="cy">[tls]</span> X25519 ECDH <span className="g">ok</span></div>
        <div><span className="cy">[tls]</span> chain · trust: <span className="cy">ISRG Root X1</span></div>
        <div><span className="cy">[tls]</span> CertificateVerify <span className="g">ok</span></div>
      </div>
      <div className="ui-foot"><span className="g">PASS hybrid-pq-handshake-ok</span></div>
    </div>
  ),
  hush: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">FIREWALL</span>
        <span className="m red">DENY ALL</span>
      </div>
      <div className="ui-body">
        <div className="ui-kv"><span className="k">POLICY</span><span className="v r">DENY ALL · default-drop</span></div>
        <div className="ui-kv"><span className="k">MODE</span><span className="v">ALLOWLIST</span></div>
        <div className="ui-kv"><span className="k">ALLOWED</span><span className="v g">8 421</span></div>
        <div className="ui-kv"><span className="k">BLOCKED</span><span className="v r">142</span></div>
        <div className="ui-kv"><span className="k">LAST DROP</span><span className="v">IN 22 ← 10.0.2.99</span></div>
      </div>
    </div>
  ),
  vesper: () => (
    <div className="ui-panel mini-lock">
      <div className="ui-pills">
        <span className="ui-pillet"><span className="lab">ENC</span><span className="g">CHACHA20</span></span>
        <span className="ui-pillet"><span className="lab">KDF</span><span className="g">ARGON2ID</span></span>
        <span className="ui-pillet"><span className="lab">DMS</span><span className="g">ARMED</span></span>
      </div>
      <div className="mini-lock-center">
        <div className="mini-lock-glyph"><window.BatMark size={36} /></div>
        <div className="mini-lock-wm">BAT_OS<span className="ul"></span></div>
        <div className="mini-lock-field">
          <span className="prefix">▌</span>
          <span className="dots"><span></span><span></span><span></span><span></span><span></span><span></span></span>
          <span className="cursor"></span>
        </div>
        <div className="mini-lock-helper">↵ AUTH · ⌃C CLEAR · F1 RECOVERY</div>
      </div>
    </div>
  ),
  wing: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">DCP · COMPOSITOR</span>
        <span className="m g">attached</span>
      </div>
      <div className="ui-body">
        <div className="ui-kv"><span className="k">FRAMEBUFFER</span><span className="v">3024 × 1964</span></div>
        <div className="ui-kv"><span className="k">REFRESH</span><span className="v cy">120 Hz</span></div>
        <div className="ui-kv"><span className="k">COLOR</span><span className="v">sRGB · 10-bit</span></div>
        <div className="ui-kv"><span className="k">PIPELINE</span><span className="v g">native · no Apple userspace</span></div>
      </div>
    </div>
  ),
  cave: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">CAVE · TTY</span>
        <span className="m">dockchannel UART</span>
      </div>
      <div className="ui-body code">
        <div><span className="cy">bat_os &gt;</span> caves</div>
        <div className="dim">  kernel    <span className="g">RUN</span>   NET DSP FS</div>
        <div className="dim">  research  <span className="g">RUN</span>   NET RAW</div>
        <div className="dim">  sandbox   <span className="am">STP</span>   FS</div>
        <div><span className="cy">bat_os &gt;</span> unlock</div>
        <div className="dim">  [auth] passphrase ✓ · dms 30m</div>
        <div><span className="cy">bat_os &gt;</span> <span className="cur"></span></div>
      </div>
    </div>
  ),
  pulse: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">PMGR · POWER DOMAINS</span>
        <span className="m">12 / 12</span>
      </div>
      <div className="ui-body grid12">
        {['CPU','DCP','NPU','SEP','ATC0','ATC1','ATC2','ATC3','UART','XHCI','AIC','PCIE'].map((n, i) => (
          <div key={n} className={'cell ' + (i < 9 ? 'on' : 'idle')}>
            <span className="dot"></span><span>{n}</span>
          </div>
        ))}
      </div>
      <div className="ui-foot"><span>9 active · 3 idle · 0 fault</span><span className="g">milliwatt-measured</span></div>
    </div>
  ),
  mesh: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">INTERFACE</span>
        <span className="m g">LINK UP</span>
      </div>
      <div className="ui-body">
        <div className="ui-kv"><span className="k">LINK</span><span className="v g">UP · 1 Gbps full</span></div>
        <div className="ui-kv"><span className="k">MAC</span><span className="v">52:54:00:12:34:56</span></div>
        <div className="ui-kv"><span className="k">IPv4</span><span className="v cy">10.0.2.15 / 24</span></div>
        <div className="ui-kv"><span className="k">GW</span><span className="v">10.0.2.2</span></div>
        <div className="ui-kv"><span className="k">DNS</span><span className="v">10.0.2.3 (DoH)</span></div>
      </div>
    </div>
  ),
  beam: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">BOOT LOG</span>
        <span className="m">m1n1 → kernel</span>
      </div>
      <div className="ui-body code small">
        <div><span className="cy">[boot]</span> m1n1 chainload ok · entered kernel</div>
        <div><span className="cy">[aic ]</span> apple interrupt controller online <span className="g">ok</span></div>
        <div><span className="cy">[pmgr]</span> 12 domains · per-clock gating <span className="g">ok</span></div>
        <div><span className="cy">[dcp ]</span> framebuffer 3024×1964 @ 120 Hz <span className="g">ok</span></div>
        <div><span className="cy">[net ]</span> virtio-net up · default-deny <span className="cy">isolated</span></div>
        <div><span className="cy">[fs  ]</span> batfs sealed chacha20·poly1305 <span className="g">sealed</span></div>
        <div><span className="cy">[tls ]</span> trust anchors loaded (6) · ml-kem-768</div>
      </div>
    </div>
  ),
  echo: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">AUDIT RING</span>
        <span className="m">247 / 1024 · sealed</span>
      </div>
      <div className="ui-body code small">
        <div><span className="dim">#247</span> <span className="r">DENY</span> out 8.8.8.8:53 · cave my-app</div>
        <div><span className="dim">#246</span> <span className="g">AUTH</span> passphrase · session #4</div>
        <div><span className="dim">#245</span> <span className="cy">DERIV</span> argon2id 8 MiB / 3p</div>
        <div><span className="dim">#244</span> <span className="g">SEAL</span> batfs / boot.log</div>
        <div><span className="dim">#243</span> <span className="cy">TLS</span> ml-kem-768 · ISRG X1</div>
        <div><span className="dim">#242</span> <span className="g">VRFY</span> firmware sig · ok</div>
      </div>
    </div>
  ),
  roost: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">DRIVER TREE</span>
        <span className="m">crates · 0 warnings</span>
      </div>
      <div className="ui-body code">
        <div><span className="cy">drv/</span></div>
        <div>  <span className="ink">aic</span>           <span className="dim">apple interrupt ctrl</span></div>
        <div>  <span className="ink">pmgr</span>          <span className="dim">power · 12 domains</span></div>
        <div>  <span className="ink">atc-phy</span>       <span className="dim">USB-C PHY tunables</span></div>
        <div>  <span className="ink">dcp</span>           <span className="dim">display co-processor</span></div>
        <div>  <span className="ink">dwc3-xhci</span>     <span className="dim">USB host stack</span></div>
        <div>  <span className="ink">dockchannel</span>   <span className="dim">UART · debug i/o</span></div>
      </div>
    </div>
  ),
  noct: () => (
    <div className="ui-panel">
      <div className="ui-head">
        <span className="t">DEAD-MAN'S SWITCH</span>
        <span className="m g">ARMED</span>
      </div>
      <div className="ui-body">
        <div className="dms-clock">28<span className="unit">m</span>14<span className="unit">s</span></div>
        <div className="ui-kv"><span className="k">INTERVAL</span><span className="v">30m · idle since boot</span></div>
        <div className="ui-kv"><span className="k">TRIGGER</span><span className="v">re-lock + audit #N</span></div>
        <div className="ui-kv"><span className="k">SESSION</span><span className="v">#4 · started 14:22:08</span></div>
      </div>
    </div>
  ),
};
window.UI_MOCKUPS = UI_MOCKUPS;

function ThumbArt({ app, idx }) {
  const Mockup = UI_MOCKUPS[app.id];
  return (
    <div className={'art' + (Mockup ? ' has-mockup' : '')}>
      <div className="grid"></div>
      <div className="stripes"></div>
      {Mockup ? <Mockup /> : <pre className="art-example">{app.example || ''}</pre>}
      <pre className="art-ascii">{asciiFor(app.name)}</pre>
      <div className="label">
        <span>{String(idx + 1).padStart(2, '0')} / {app.name.toUpperCase()}</span>
        <span>{app.year}</span>
      </div>
    </div>
  );
}
window.ThumbArt = ThumbArt;

// =============================================================
// CLOCK
// =============================================================
function Clock() {
  const [t, setT] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setT(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const fmt = n => String(n).padStart(2, '0');
  return <span className="nav-clock">{fmt(t.getUTCHours())}:{fmt(t.getUTCMinutes())}:{fmt(t.getUTCSeconds())} UTC</span>;
}
window.Clock = Clock;

// =============================================================
// AUDIO TICK — simulated soundtrack toggle (silent — just visual)
// =============================================================
function SoundToggle({ on, onClick }) {
  return (
    <button className={'sound-tog' + (on ? '' : ' is-off')} onClick={onClick} data-cursor-label={on ? 'mute' : 'unmute'}>
      <span className="bars"><i></i><i></i><i></i></span>
      <span>{on ? 'sound on' : 'sound off'}</span>
    </button>
  );
}
window.SoundToggle = SoundToggle;

// =============================================================
// BAT GLYPH MARK
// =============================================================
function BatMark({ size = 22 }) {
  // Source: docs/design/lock-screen/bat-glyph.jsx — same polygons as the
  // hero lock screen, simplified to four shapes (no finger-bones / nodes
  // since it renders ~22px tall in the nav).
  const h = Math.round((size * 72) / 120);
  return (
    <svg viewBox="0 0 120 72" width={size} height={h} aria-hidden>
      <g fill="currentColor">
        {/* left wing */}
        <polygon points="60,22 54,18 44,14 32,10 18,8 6,14 2,24 10,28 4,34 14,38 8,46 22,46 18,54 32,50 30,58 44,52 46,58 56,50 58,42" />
        {/* right wing */}
        <polygon points="60,22 66,18 76,14 88,10 102,8 114,14 118,24 110,28 116,34 106,38 112,46 98,46 102,54 88,50 90,58 76,52 74,58 64,50 62,42" />
        {/* head + ears */}
        <polygon points="54,18 54,8 57,14 60,4 63,14 66,8 66,18" />
        {/* torso */}
        <polygon points="54,18 66,18 64,38 60,46 56,38" />
      </g>
    </svg>
  );
}
window.BatMark = BatMark;

// =============================================================
// LOCK SCREEN — accurate port of the real BAT OS lock screen
// (source: docs/design/lock-screen/{specs,lock-screen,bat-glyph}.jsx)
// 1280×800 native; aspect-ratio CSS scales it inside the hero column.
// =============================================================
function LockScreen({ compact = false }) {
  return (
    <div className={'lock-screen' + (compact ? ' compact' : '')} aria-label="BAT OS lock screen">
      <span className="lk-corner tl" aria-hidden="true"></span>
      <span className="lk-corner tr" aria-hidden="true"></span>
      <span className="lk-corner bl" aria-hidden="true"></span>
      <span className="lk-corner br" aria-hidden="true"></span>

      <div className="lk-status">
        <div className="lk-pills">
          <div className="lk-pill"><span className="lab">ENCRYPTED</span><span className="val">CHACHA20·POLY1305</span></div>
          <div className="lk-pill"><span className="lab">SECURE BOOT</span><span className="val">OK</span></div>
          <div className="lk-pill"><span className="lab">KDF</span><span className="val">ARGON2ID</span></div>
          <div className="lk-pill amber"><span className="lab">NET</span><span className="val">DEFAULT-DENY</span></div>
        </div>
        <div className="lk-meta">
          <span><span className="lab">HOST</span><span className="val">m4-batos</span></span>
          <span><span className="lab">KERNEL</span><span className="val">bat 0.1.0</span></span>
          <span><span className="lab">ARCH</span><span className="val">aarch64 / m4</span></span>
        </div>
      </div>

      <div className="lk-hairline" aria-hidden="true"></div>

      <div className="lk-center">
        <div className="lk-glyph" aria-hidden="true">
          <window.BatMark size={96} />
        </div>
        <div className="lk-wordmark">BAT_OS<span className="ul" aria-hidden="true"></span></div>
        <div className="lk-version">aarch64<span className="sep">·</span>m4<span className="sep">·</span>build 0.1.0<span className="sep">·</span>2026-05-08</div>

        <div className="lk-flabel">
          <span className="tag">[auth]</span>
          <span>passphrase</span>
          <span className="meta">argon2id · 64 MB · t=3</span>
        </div>
        <div className="lk-field">
          <span className="prefix">▌</span>
          <span className="dots">
            <span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span>
          </span>
          <span className="cursor" aria-hidden="true"></span>
          <span className="attempts">3 ATTEMPTS</span>
        </div>
        <div className="lk-helper">
          <span>↵ AUTHENTICATE</span>
          <span>⌃C CLEAR</span>
          <span>F1 RECOVERY</span>
        </div>
      </div>

      <div className="lk-bootlog" aria-hidden="true">
        <div className="ln"><span className="tag">[boot]</span><span>m1n1 chainload → kernel</span></div>
        <div className="ln"><span className="tag green">[gic ]</span><span>gicv3 routed · 32 + 224 spi</span></div>
        <div className="ln"><span className="tag green">[fs  ]</span><span>batfs sealed · chacha20·poly1305</span></div>
        <div className="ln"><span className="tag green">[tls ]</span><span>trust anchors loaded (6)</span></div>
      </div>
      <div className="lk-clock" aria-hidden="true">
        <div className="time">14:22:08</div>
        <div>2026-05-08</div>
      </div>
    </div>
  );
}
window.LockScreen = LockScreen;

// =============================================================
// HANDSHAKE TRANSCRIPT — for Post-Quantum TLS section
// =============================================================
const HS_LINES = [
  { type: 'm', text: '# tls handshake — pq.cloudflareresearch.com' },
  { tag: 'tls', text: 'ClientHello sent · groups: ', accent: 'X25519MLKEM768, X25519' },
  { tag: 'tls', text: 'ServerHello · selected ',     accent: 'X25519+ML-KEM-768 hybrid' },
  { tag: 'tls', text: 'ML-KEM-768 decap ',           ok: 'ok',  trail: ' (1088 B ct, 32 B ss)' },
  { tag: 'tls', text: 'X25519 ECDH ',                ok: 'ok',  trail: ' · shared secret derived' },
  { tag: 'tls', text: 'EncryptedExtensions parsed' },
  { tag: 'tls', text: 'Certificate chain (3) · trust anchor: ', accent: 'ISRG Root X1' },
  { tag: 'tls', text: 'CertificateVerify ',          ok: 'ok',  trail: ' · ecdsa_secp384r1' },
  { tag: 'tls', text: 'Finished · session keys installed' },
  { type: 'm', text: '--' },
  { tag: 'pq-interop', text: '', ok: 'PASS', trail: ' hybrid-pq-handshake-ok' },
  { type: 'plain', text: 'https://pq.cloudflareresearch.com → ', ok: '200 OK' },
];
window.HS_LINES = HS_LINES;

// =============================================================
// UTIL
// =============================================================
function pad2(n) { return String(n).padStart(2, '0'); }
window.pad2 = pad2;
