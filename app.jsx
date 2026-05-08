// app.jsx — entry point: routing, tweaks, sound state, page transitions

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "motion": 1,
  "dark": true,
  "accent": "#22D3EE",
  "font": "Instrument Serif",
  "density": "regular",
  "thumb": "art",
  "cursor": "custom"
}/*EDITMODE-END*/;

// BAT_OS palette: cyan (primary) · green · amber · mid · ink
const ACCENT_OPTIONS = ['#22D3EE', '#22C55E', '#F59E0B', '#9CA3AF', '#E5E7EB'];
const FONT_OPTIONS = ['Instrument Serif', 'DM Serif Display', 'Cormorant Garamond', 'Newsreader'];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [route, setRoute] = React.useState(() => (location.hash.replace('#', '') || 'home'));
  const [openCase, setOpenCase] = React.useState(null);
  const [wipe, setWipe] = React.useState(null);   // {label} during transition
  const [sound, setSound] = React.useState(false);

  // apply tweaks to document
  React.useEffect(() => {
    document.body.dataset.theme = t.dark ? 'dark' : 'light';
    document.body.dataset.density = t.density;
    document.body.dataset.thumb = t.thumb;
    document.body.dataset.cursor = t.cursor;
    document.documentElement.style.setProperty('--motion', String(t.motion));
    document.documentElement.style.setProperty('--signal', t.accent);
    document.documentElement.style.setProperty('--serif', `"${t.font}", "Times New Roman", serif`);
  }, [t]);

  const goto = (r, caseId = null) => {
    if (r === route && !caseId) return;
    if (caseId) { setRoute(r); setOpenCase(caseId); return; }
    // wipe transition
    const labels = { home: 'Home', work: 'Apps', about: 'Manifesto', contact: 'Whisper' };
    setWipe({ label: labels[r] || r });
    setTimeout(() => {
      setRoute(r);
      setOpenCase(null);
      window.scrollTo(0, 0);
      location.hash = r;
      setWipe({ label: labels[r] || r, out: true });
      setTimeout(() => setWipe(null), 560);
    }, 540);
  };

  React.useEffect(() => {
    const onHash = () => {
      const r = location.hash.replace('#', '') || 'home';
      if (r !== route) setRoute(r);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [route]);

  return (
    <div className="shell">
      <window.Cursor />

      <Nav route={route} goto={goto} sound={sound} setSound={setSound} />

      {route === 'home' && <window.HomePage goto={goto} sound={sound} setSound={setSound} />}
      {route === 'work' && <window.WorkPage open={(id) => setOpenCase(id)} goto={goto} />}
      {route === 'about' && <window.AboutPage goto={goto} />}
      {route === 'contact' && <window.ContactPage goto={goto} />}

      {openCase && <window.CasePanel id={openCase} onClose={() => setOpenCase(null)} />}

      {wipe && (
        <div className={'pg-wipe ' + (wipe.out ? 'out' : 'in')}>
          <div className="pg-wipe-label">{wipe.label}</div>
        </div>
      )}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Theme" />
        <TweakToggle label="Dark mode" value={t.dark} onChange={v => setTweak('dark', v)} />
        <TweakColor  label="Accent"   value={t.accent} options={ACCENT_OPTIONS} onChange={v => setTweak('accent', v)} />

        <TweakSection label="Type" />
        <TweakSelect label="Headline font" value={t.font} options={FONT_OPTIONS} onChange={v => setTweak('font', v)} />

        <TweakSection label="Layout" />
        <TweakRadio  label="Density" value={t.density} options={['compact', 'regular', 'comfy']} onChange={v => setTweak('density', v)} />
        <TweakRadio  label="Thumb style" value={t.thumb} options={['art','photo','ascii']} onChange={v => setTweak('thumb', v)} />

        <TweakSection label="Motion + cursor" />
        <TweakSlider label="Motion intensity" value={t.motion} min={0} max={1.5} step={0.05} onChange={v => setTweak('motion', v)} />
        <TweakRadio  label="Cursor" value={t.cursor} options={['custom','dot','crosshair','native']} onChange={v => setTweak('cursor', v)} />
      </TweaksPanel>
    </div>
  );
}

function Nav({ route, goto, sound, setSound }) {
  const items = [
    { id: 'home',    label: 'Index' },
    { id: 'work',    label: 'Apps' },
    { id: 'about',   label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <nav className="nav">
      <div className="nav-brand" onClick={() => goto('home')} style={{ cursor: 'pointer' }} data-cursor-label="home">
        <span className="nav-brand-mark"><window.BatMark /></span>
        <span>BAT OS<span style={{ color: 'rgba(245,241,232,.45)', marginLeft: 8 }}>v0.1 · vesper</span></span>
      </div>
      <div className="nav-list">
        {items.map(it => (
          <window.Magnetic key={it.id} as="button" onClick={() => goto(it.id)} className={route === it.id ? 'is-active' : ''}>
            <span style={{ display: 'inline-block', width: 14, color: 'rgba(245,241,232,.4)' }}>0{items.indexOf(it) + 1}</span>
            {it.label}
          </window.Magnetic>
        ))}
      </div>
      <div className="nav-meta">
        <window.Clock />
        <window.SoundToggle on={sound} onClick={() => setSound(s => !s)} />
      </div>
    </nav>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
