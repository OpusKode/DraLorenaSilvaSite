// Dra. Lorena Silva — site institucional de fisioterapia para escoliose
// Cinza editorial sofisticado com acento bronze.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tone": "light",
  "accent": "#a48867",
  "typography": "editorial",
  "density": "regular",
  "heroStyle": "split"
}/*EDITMODE-END*/;

// ── Ícones (linha fina, geométricos) ────────────────────────────────────
const Icon = {
  Spine: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4c-3 4-3 7 0 11s3 7 0 11 0 7 0 11" />
      <path d="M16 8h12M14 14h16M16 20h12M14 26h16M16 32h12M18 38h8" />
    </svg>
  ),
  Posture: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="10" r="4" />
      <path d="M22 14v14M14 20l8-2 8 2M16 38l6-10 6 10" />
    </svg>
  ),
  Hands: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 22c0-4 2-6 4-6v10M30 22c0-4-2-6-4-6v10" />
      <path d="M18 16v-4c0-1.5 1-2.5 2-2.5s2 1 2 2.5v4M22 16v-5c0-1.5 1-2.5 2-2.5s2 1 2 2.5v5" />
      <path d="M14 26c0 6 4 10 8 10s8-4 8-10" />
    </svg>
  ),
  Breathing: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="14" />
      <path d="M22 8v28M14 14c4 2 12 2 16 0M14 30c4-2 12-2 16 0" />
    </svg>
  ),
  Pilates: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="14" cy="20" r="3" />
      <path d="M17 20h14M14 23v8M11 31h6" />
      <path d="M28 20l4-6M28 20l4 6" />
    </svg>
  ),
  Eval: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="8" width="24" height="28" />
      <path d="M16 16h12M16 22h12M16 28h8" />
    </svg>
  ),
  Pin: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  Phone: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Mail: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 7l10 7 10-7" />
    </svg>
  ),
  Clock: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Whatsapp: () => (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413"/></svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
    </svg>
  ),
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  Brace: () => (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 6c-3 4-3 7 0 11s3 7 0 11 0 7 0 11" />
      <path d="M14 12c0 8-2 14-2 18s2 8 10 8 10-4 10-8-2-10-2-18" />
      <path d="M14 18h16M14 26h16" />
    </svg>
  ),
};

// ── Dados ────────────────────────────────────────────────────────────────
const TREATMENTS = [
  { num: "01", icon: "Spine", title: "Tratamento de Escoliose",
    desc: "Programa clínico individualizado para o tratamento conservador da escoliose, baseado em métodos cientificamente validados e adaptado a cada tipo de curva, idade e estilo de vida.",
    tag: "Especialidade principal", feature: true },
  { num: "02", icon: "Brace", title: "Colete 3D",
    desc: "Confecção e acompanhamento de coletes ortopédicos personalizados em tecnologia tridimensional. Maior conforto, melhor adesão e resultados superiores na correção da curva.",
    tag: "Tecnologia exclusiva", feature: true },
  { num: "03", icon: "Eval", title: "Avaliação postural completa",
    desc: "Análise tridimensional da coluna, fotogrametria e exame funcional para mapear a curvatura e desenhar, junto com você, o caminho de tratamento.",
    tag: "Sessão inicial" },
  { num: "04", icon: "Posture", title: "Reeducação postural",
    desc: "Cadeias musculares trabalhadas em conjunto para devolver simetria, alinhamento e consciência corporal duradoura no dia a dia.",
    tag: "Apoio terapêutico" },
  { num: "05", icon: "Hands", title: "Terapia manual",
    desc: "Técnicas de mobilização articular e tecidos moles para alívio de dores associadas à escoliose e ganho de mobilidade vertebral.",
    tag: "Alívio de sintomas" },
  { num: "06", icon: "Breathing", title: "Reeducação respiratória",
    desc: "Padrões respiratórios específicos que expandem o tórax e auxiliam na correção tridimensional da curva escoliótica.",
    tag: "Complementar" },
];

const METHOD = [
  { n: "I", t: "Diagnóstico funcional", d: "Avaliação detalhada com medidas, fotos e análise de exames de imagem." },
  { n: "II", t: "Plano individualizado", d: "Protocolo desenhado para o seu tipo de curva, idade e objetivos clínicos." },
  { n: "III", t: "Tratamento ativo", d: "Sessões presenciais com técnica especializada e exercícios prescritos." },
  { n: "IV", t: "Acompanhamento contínuo", d: "Reavaliações periódicas para ajustar o plano e consolidar resultados." },
];

const FAQS = [
  { q: "Em quanto tempo verei resultados no tratamento?",
    a: "Os primeiros sinais de melhora — alívio de dores e maior consciência corporal — costumam aparecer em 4 a 8 semanas. Mudanças estruturais na curva e na postura são avaliadas a cada 3 a 6 meses, com reavaliações fotogramétricas comparativas. Cada caso, porém, tem seu próprio ritmo e a constância do paciente é decisiva." },
  { q: "O tratamento substitui o uso de colete ortopédico?",
    a: "Em curvas moderadas, o tratamento conservador especializado pode ser eficaz isoladamente. Em curvas mais acentuadas, ele complementa o uso do colete prescrito pelo ortopedista, potencializando os resultados. A decisão é sempre conjunta entre fisioterapeuta, ortopedista, paciente e família." },
  { q: "A partir de que idade posso iniciar o tratamento?",
    a: "Atendo crianças a partir de 6 anos, adolescentes e adultos. Quanto mais cedo a escoliose é identificada e tratada, melhores os resultados — mas adultos também se beneficiam significativamente, com redução de dor, ganho de mobilidade e estabilização da curva." },
  { q: "Preciso ter um diagnóstico médico antes da primeira consulta?",
    a: "É recomendável trazer um exame de imagem recente (raio-x panorâmico de coluna em pé). Caso ainda não tenha, podemos iniciar com a avaliação funcional e indicar o exame, que será essencial para a construção do plano de tratamento." },
  { q: "Qual a frequência ideal das sessões?",
    a: "Tipicamente uma a duas sessões semanais de fisioterapia especializada, complementadas por exercícios prescritos para casa. A frequência exata é definida no plano individual conforme tipo e estágio da curva." },
  { q: "Atendem por convênio?",
    a: "O atendimento é particular, com possibilidade de emissão de nota fiscal para reembolso junto ao seu plano de saúde. Consulte as condições do seu convênio." },
];

// ── App ─────────────────────────────────────────────────────────────────
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState(0);
  const [submitted, setSubmitted] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // reveal on scroll
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  // build classNames from tweaks
  const themeCls = `theme-${t.tone === "deep" ? "deep" : t.tone === "stone" ? "stone" : "light"}`;
  const typeCls = t.typography === "sans" ? "type-sans" : t.typography === "serif" ? "type-serif" : "";
  const densityCls = `density-${t.density}`;

  React.useEffect(() => {
    document.documentElement.style.setProperty("--accent", t.accent);
    // derive deep accent
    const deep = darken(t.accent, 0.18);
    const soft = lighten(t.accent, 0.18);
    document.documentElement.style.setProperty("--accent-deep", deep);
    document.documentElement.style.setProperty("--accent-soft", soft);
  }, [t.accent]);

  return (
    <div className={`${themeCls} ${typeCls} ${densityCls}`}>
      <Nav scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu open={menuOpen} close={close} />
      <main>
        <Hero variant={t.heroStyle} />
        <hr className="divider" />
        <About />
        <HowItWorks />
        <Treatments />
        <Location />
        <Faq open={openFaq} setOpen={setOpenFaq} />
        <Contact submitted={submitted} setSubmitted={setSubmitted} />
      </main>
      <Footer />
      <a href="https://wa.me/5591980876011?text=Olá%20Dra.%20Lorena,%20gostaria%20de%20agendar%20uma%20avaliação."
         className="whatsapp-fab" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
        <Icon.Whatsapp />
      </a>
      <TweaksPanel title="Tweaks">
        <TweakSection label="Aparência">
          <TweakRadio label="Tom de cinza" value={t.tone}
                      options={["light", "stone", "deep"]}
                      onChange={(v) => setTweak("tone", v)} />
          <TweakColor label="Acento" value={t.accent}
                      options={["#a48867", "#7a8a78", "#5a6770", "#8c7a90", "#3d3f43"]}
                      onChange={(v) => setTweak("accent", v)} />
        </TweakSection>
        <TweakSection label="Tipografia">
          <TweakRadio label="Estilo" value={t.typography}
                      options={[{ value: "editorial", label: "Editorial" },
                                { value: "sans", label: "Sans" },
                                { value: "serif", label: "Serif" }]}
                      onChange={(v) => setTweak("typography", v)} />
        </TweakSection>
        <TweakSection label="Layout">
          <TweakRadio label="Densidade" value={t.density}
                      options={[{ value: "compact", label: "Compacto" },
                                { value: "regular", label: "Regular" },
                                { value: "spacious", label: "Amplo" }]}
                      onChange={(v) => setTweak("density", v)} />
          <TweakSelect label="Estilo do Hero" value={t.heroStyle}
                       options={[{ value: "split", label: "Editorial · 2 colunas" },
                                 { value: "text-led", label: "Texto em destaque" },
                                 { value: "fullbleed", label: "Centralizado" }]}
                       onChange={(v) => setTweak("heroStyle", v)} />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

// ── helpers cor ──────────────────────────────────────────────────────────
function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const x = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  return [parseInt(x.slice(0,2),16), parseInt(x.slice(2,4),16), parseInt(x.slice(4,6),16)];
}
function rgbToHex([r,g,b]) {
  return "#" + [r,g,b].map(n => Math.max(0,Math.min(255,Math.round(n))).toString(16).padStart(2,"0")).join("");
}
function darken(hex, amt) {
  const [r,g,b] = hexToRgb(hex);
  return rgbToHex([r*(1-amt), g*(1-amt), b*(1-amt)]);
}
function lighten(hex, amt) {
  const [r,g,b] = hexToRgb(hex);
  return rgbToHex([r+(255-r)*amt, g+(255-g)*amt, b+(255-b)*amt]);
}

// ── Nav ──────────────────────────────────────────────────────────────────
function Nav({ scrolled, menuOpen, setMenuOpen }) {
  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="brand">
        <span className="brand-mark">Lorena Silva</span>
        <span className="brand-meta">Fisioterapia · CREFITO</span>
      </a>
      <nav>
        <ul className="nav-links">
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#metodo">Como funciona</a></li>
          <li><a href="#tratamentos">Tratamentos</a></li>
          <li><a href="#localizacao">Localização</a></li>
          <li><a href="#faq">Perguntas</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
      <a href="#contato" className="btn btn-primary nav-cta">
        Agendar avaliação <span className="arrow">→</span>
      </a>
      <button className={`menu-toggle ${menuOpen ? "open" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        <span></span>
      </button>
    </header>
  );
}

function MobileMenu({ open, close }) {
  return (
    <div className={`mobile-menu ${open ? "open" : ""}`}>
      <ul>
        <li><a href="#sobre" onClick={close}>Sobre</a></li>
        <li><a href="#metodo" onClick={close}>Como funciona</a></li>
        <li><a href="#tratamentos" onClick={close}>Tratamentos</a></li>
        <li><a href="#localizacao" onClick={close}>Localização</a></li>
        <li><a href="#faq" onClick={close}>Perguntas</a></li>
        <li><a href="#contato" onClick={close}>Contato</a></li>
      </ul>
      <a href="#contato" className="btn btn-primary mobile-cta" onClick={close}>
        Agendar avaliação <span className="arrow">→</span>
      </a>
    </div>
  );
}

// ── Hero ─────────────────────────────────────────────────────────────────
function Hero({ variant }) {
  return (
    <section id="home" className={`hero style-${variant}`}>
      <div className="container">
        <div className="hero-grid">
          <div className="hero-text reveal">
            <div className="hero-name-stamp">
              <span className="hn-pre">Dra.</span>
              <span className="hn-name">Lorena Silva</span>
              <span className="hn-meta">Fisioterapia especializada em escoliose</span>
            </div>
            <h1 className="hero-title">
              Descobriu a escoliose<br />
              em você ou em alguém<br />
              <span className="accent-line italic">da sua família?</span>
            </h1>
            <p className="hero-lede">
              Você está no lugar certo. Há mais de 6 anos cuido,
              exclusivamente, de pessoas com escoliose — com avaliação
              detalhada, tratamento individualizado e colete 3D quando indicado.
            </p>
            <div className="hero-cta">
              <a href="#contato" className="btn btn-primary">
                Agendar avaliação <span className="arrow">→</span>
              </a>
              <a href="#sobre" className="btn btn-ghost">
                Conhecer a Dra. Lorena
              </a>
            </div>
            <a href="#sobre" className="hero-scroll-cue" aria-label="Continuar lendo">
              <span>Continue</span>
              <span className="hero-scroll-line"></span>
            </a>
          </div>
          <div className="hero-portrait-wrap reveal delay-1">
            <div className="hero-portrait-frame"></div>
            <img className="hero-portrait" src="assets/dra-lorena.jpeg"
                 alt="Dra. Lorena Silva, fisioterapeuta especialista em escoliose" />
            <div className="hero-portrait-tag">
              <small>Dra. Lorena Silva</small>
              Fisioterapeuta especialista em escoliose
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Tratamentos ──────────────────────────────────────────────────────────
function Treatments() {
  return (
    <section id="tratamentos" className="treatments">
      <div className="container">
        <div className="section-head">
          <div className="reveal">
            <p className="eyebrow">Tratamentos</p>
            <h2 className="h-section">
              Protocolos <span className="italic">específicos</span> para cada curva.
            </h2>
          </div>
          <p className="lede reveal delay-1">
            Cada coluna é única. Por isso, o tratamento começa por uma
            avaliação detalhada e segue com a combinação de técnicas mais
            indicada para o seu caso — sem fórmulas prontas.
          </p>
        </div>
        <div className="treatments-grid reveal">
          {TREATMENTS.map((tr, i) => {
            const I = Icon[tr.icon];
            return (
              <article key={i} className={`treatment ${tr.feature ? "feature" : ""}`}>
                <span className="treatment-num">{tr.num}</span>
                <div className="treatment-icon"><I /></div>
                <h3 className="treatment-title">{tr.title}</h3>
                <p className="treatment-desc">{tr.desc}</p>
                <span className="treatment-tag">{tr.tag}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Pillars: 4 etapas ────────────────────────────────────────────────────
function Pillars() {
  const items = [
    { n: "01", t: "Avaliação", d: "Detalhada e individual." },
    { n: "02", t: "Tratamento", d: "Fisioterapêutico específico." },
    { n: "03", t: "Colete 3D", d: "Quando indicado." },
    { n: "04", t: "Resultado", d: "Acompanhado de perto." },
  ];
  return (
    <section className="pillars">
      <div className="container">
        <div className="pillars-grid reveal">
          {items.map((p, i) => (
            <div key={i} className="pillar">
              <span className="pillar-num">{p.n}</span>
              <h3 className="pillar-title">{p.t}</h3>
              <p className="pillar-desc">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Sobre / "Prazer, Dra. Lorena Silva" ──────────────────────────────────
function About() {
  return (
    <section id="sobre" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrap reveal">
            <img className="about-image" src="assets/dra-lorena-consultorio.jpeg"
                 alt="Dra. Lorena Silva no consultório" />
            <div className="about-image-tag">
              <small>No consultório</small>
              Apresentando um <span className="italic">colete 3D</span> personalizado
            </div>
          </div>
          <div className="reveal delay-1">
            <p className="eyebrow">Prazer</p>
            <h2 className="h-section">
              Dra. <span className="italic">Lorena</span><br />Silva
            </h2>
            <div className="about-text">
              <p>
                Desde que me formei em fisioterapia, meu objetivo sempre foi
                <strong> trazer o melhor tratamento para pessoas com escoliose.</strong>
              </p>
              <p>
                Minha vivência com pacientes com escoliose me faz buscar
                sempre estar atualizada — para trazer o melhor resultado e
                frear essa doença tão silenciosa.
              </p>
              <p>
                Há mais de seis anos trabalho <strong>exclusivamente</strong> com
                pessoas com escoliose. Você está no lugar certo.
              </p>
            </div>
            <div className="about-cta">
              <a href="#contato" className="btn btn-primary">
                Quero agendar uma avaliação <span className="arrow">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Como funciona o tratamento ───────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: "I", t: "Avaliação detalhada",
      d: "O tratamento começa com uma avaliação detalhada, onde coleto todos os dados possíveis sobre você. É nela que me baseio para construir o seu plano de tratamento." },
    { n: "II", t: "Plano individualizado",
      d: "O plano é desenhado conforme aquilo que mais precisa ser corrigido nos achados da avaliação. Cada coluna é única — e o caminho de tratamento também." },
    { n: "III", t: "Exercícios específicos",
      d: "Exercícios destinados a cada tipo de curva, focados nas assimetrias, buscando o melhor alinhamento possível da coluna e, consequentemente, a estética corporal." },
    { n: "IV", t: "Colete 3D, quando indicado",
      d: "O colete é essencial para auxiliar na correção da curva, principalmente em pacientes com curvas moderadas a graves no estirão do crescimento." },
    { n: "V", t: "Acompanhamento contínuo",
      d: "O acompanhamento regular requer compromisso. Os exercícios passados ajudam a manter a consciência corporal no dia a dia — avisando o cérebro que a nova maneira de se corrigir está acontecendo." },
  ];
  return (
    <section id="metodo" className="how">
      <div className="container">
        <div className="section-head">
          <div className="reveal">
            <p className="eyebrow">Como funciona</p>
            <h2 className="h-section">
              O tratamento, <span className="italic">passo a passo.</span>
            </h2>
          </div>
          <div className="reveal delay-1">
            <p className="lede">
              O tratamento conservador da escoliose envolve técnicas específicas com
              exercícios fisioterapêuticos individualizados. O objetivo é
              <strong> estabilizar a progressão da curva</strong>, aliviar os
              sintomas associados e ajudar a manter a melhor postura possível.
            </p>
          </div>
        </div>
        <ol className="how-list reveal">
          {steps.map((s, i) => (
            <li key={i}>
              <div className="how-num">{s.n}</div>
              <div>
                <h3 className="how-title">{s.t}</h3>
                <p className="how-desc">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="how-note reveal">
          <p>
            <strong>Em casos graves</strong>, a intervenção cirúrgica se faz
            necessária. Por isso o tratamento deve ser sempre individualizado,
            de acordo com a gravidade e o avanço da doença.
          </p>
        </div>
      </div>
    </section>
  );
}

// ── Localização ──────────────────────────────────────────────────────────
function Location() {
  // Mapa: usando OpenStreetMap embed (não requer API key) — placeholder de localização
  // Coordenadas aproximadas: Tv. Conselheiro Furtado, 2865 · Cremação · Belém–PA
  const mapSrc = "https://www.openstreetmap.org/export/embed.html?bbox=-48.4920%2C-1.4670%2C-48.4720%2C-1.4530&layer=mapnik&marker=-1.4600%2C-48.4820";
  return (
    <section id="localizacao" className="location">
      <div className="container">
        <div className="section-head">
          <div className="reveal">
            <p className="eyebrow">Onde nos encontrar</p>
            <h2 className="h-section">
              Um espaço <span className="italic">acolhedor</span><br />para o seu cuidado.
            </h2>
          </div>
          <p className="lede reveal delay-1">
            O consultório foi pensado para que cada sessão seja vivida com
            calma e privacidade. Atendimento com hora marcada, sem espera.
          </p>
        </div>
        <div className="location-grid">
          <div className="location-info reveal">
            <div className="location-block">
              <h4>Endereço</h4>
              <p>Tv. Conselheiro Furtado, 2865<br />Ed. Síntese 21 · Sala 1902<br />Cremação · Belém — PA</p>
              <p className="secondary">CEP 66063-060</p>
            </div>
            <div className="location-block">
              <h4>Horários de atendimento</h4>
              <p>Segunda a sexta · 08h — 19h<br />Sábados · 08h — 13h</p>
              <p className="secondary">Atendimento exclusivamente com agendamento prévio.</p>
            </div>
            <div className="location-block">
              <h4>Como chegar</h4>
              <p>Edifício comercial no coração de Belém, com fácil acesso pelo bairro da Cremação.</p>
              <p className="secondary">Estacionamento disponível no edifício.</p>
            </div>
          </div>
          <div className="map-wrap reveal delay-1">
            <iframe src={mapSrc} loading="lazy" title="Mapa do consultório"></iframe>
            <div className="map-overlay">
              <Icon.Pin />
              <span>Consultório · Cremação, Belém</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQ ──────────────────────────────────────────────────────────────────
function Faq({ open, setOpen }) {
  return (
    <section id="faq">
      <div className="container">
        <div className="faq-grid">
          <div className="reveal">
            <p className="eyebrow">Perguntas frequentes</p>
            <h2 className="h-section">
              Antes da<br /><span className="italic">primeira sessão.</span>
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Reunimos as dúvidas mais comuns. Se a sua não estiver aqui,
              fale conosco — responderemos com atenção.
            </p>
          </div>
          <div className="faq-list reveal delay-1">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className={`faq-item ${isOpen ? "open" : ""}`}>
                  <button className="faq-q" onClick={() => setOpen(isOpen ? -1 : i)}
                          aria-expanded={isOpen}>
                    <span>{f.q}</span>
                    <span className="faq-icon" aria-hidden="true"></span>
                  </button>
                  <div className="faq-a">
                    <div className="faq-a-inner">{f.a}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Contato ──────────────────────────────────────────────────────────────
function Contact({ submitted, setSubmitted }) {
  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 8000);
    e.target.reset();
  };
  return (
    <section id="contato" className="contact">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <p className="eyebrow">Contato</p>
            <h2 className="h-section">
              Vamos cuidar<br />da sua coluna<br /><span className="italic">juntas.</span>
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Preencha o formulário ao lado ou fale diretamente. O retorno
              acontece em até 1 dia útil, sempre por uma pessoa real.
            </p>
            <ul className="contact-list">
              <li>
                <a href="https://wa.me/5591980876011" target="_blank" rel="noopener noreferrer" style={{display:"contents"}}>
                  <Icon.Phone />
                  <div>
                    <strong>WhatsApp</strong>
                    <span>(91) 98087-6011</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/dralorenasilva" target="_blank" rel="noopener noreferrer" style={{display:"contents"}}>
                  <Icon.Instagram />
                  <div>
                    <strong>Instagram</strong>
                    <span>@dralorenasilva</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/dralorenasilva" target="_blank" rel="noopener noreferrer" style={{display:"contents"}}>
                  <Icon.Facebook />
                  <div>
                    <strong>Facebook</strong>
                    <span>/dralorenasilva</span>
                  </div>
                </a>
              </li>
              <li>
                <Icon.Clock />
                <div>
                  <strong>Atendimento</strong>
                  <span>Seg–Sex 8h–19h · Sáb 8h–13h</span>
                </div>
              </li>
            </ul>
          </div>
          <form className="form reveal delay-1" onSubmit={onSubmit}>
            <div className={`form-success ${submitted ? "show" : ""}`}>
              ✓ Mensagem enviada. Entraremos em contato em até 1 dia útil.
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Nome</label>
                <input type="text" name="name" required placeholder="Seu nome completo" />
              </div>
              <div className="field">
                <label>Telefone</label>
                <input type="tel" name="phone" required placeholder="(11) 9 0000-0000" />
              </div>
              <div className="field full">
                <label>E-mail</label>
                <input type="email" name="email" required placeholder="seu@email.com" />
              </div>
              <div className="field">
                <label>Idade</label>
                <input type="text" name="age" placeholder="Ex.: 34 anos" />
              </div>
              <div className="field">
                <label>Tratamento de interesse</label>
                <select name="treatment" defaultValue="">
                  <option value="" disabled>Selecione</option>
                  <option>Avaliação inicial</option>
                  <option>Tratamento de Escoliose</option>
                  <option>Colete 3D</option>
                  <option>Reeducação postural</option>
                  <option>Outro / não sei ainda</option>
                </select>
              </div>
              <div className="field full">
                <label>Mensagem</label>
                <textarea name="message" rows="3" placeholder="Conte um pouco sobre seu caso, sintomas e expectativas."></textarea>
              </div>
            </div>
            <div className="form-actions">
              <p className="form-note">Seus dados são tratados com sigilo profissional, conforme LGPD e código de ética da fisioterapia.</p>
              <button type="submit" className="btn btn-primary">
                Enviar mensagem <span className="arrow">→</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="brand">
              <span className="brand-mark">Lorena Silva</span>
              <span className="brand-meta">Fisioterapia · CREFITO</span>
            </a>
            <p style={{ marginTop: "1.25rem", maxWidth: "32ch", color: "var(--ink-400)" }}>
              Fisioterapia especializada no tratamento conservador da
              escoliose, com método clínico individualizado.
            </p>
          </div>
          <div>
            <h5>Site</h5>
            <ul>
              <li><a href="#tratamentos">Tratamentos</a></li>
              <li><a href="#metodo">Método</a></li>
              <li><a href="#localizacao">Localização</a></li>
              <li><a href="#faq">Perguntas</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>
          <div>
            <h5>Contato</h5>
            <ul>
              <li><a href="https://wa.me/5591980876011" target="_blank" rel="noopener noreferrer">(91) 98087-6011 · WhatsApp</a></li>
              <li><a href="https://www.instagram.com/dralorenasilva" target="_blank" rel="noopener noreferrer">@dralorenasilva</a></li>
              <li><a href="https://www.facebook.com/dralorenasilva" target="_blank" rel="noopener noreferrer">/dralorenasilva</a></li>
              <li>Tv. Conselheiro Furtado, 2865</li>
              <li>Ed. Síntese 21 · Sala 1902</li>
              <li>Cremação · Belém — PA</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Dra. Lorena Silva — Fisioterapia. Todos os direitos reservados.</span>
          <span>CREFITO 0/00000-F</span>
        </div>
      </div>
    </footer>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
