import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bolt,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  CircuitBoard,
  Clock3,
  Factory,
  House,
  Menu,
  MessageCircle,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from 'lucide-react';

const whatsappLink = `https://wa.me/556999553777?text=${encodeURIComponent(
  'Olá! Gostaria de solicitar uma avaliação com a ARKSEG.',
)}`;
const assetPath = (assetName: string) => `${import.meta.env.BASE_URL}${assetName}`;

const navItems = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Como atuamos', href: '#processo' },
  { label: 'Sobre a ARKSEG', href: '#sobre' },
  { label: 'Dúvidas', href: '#duvidas' },
];

type ServiceSlide = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  points: string[];
};

const serviceSlides: ServiceSlide[] = [
  {
    eyebrow: 'Elétrica residencial',
    title: 'Conforto que começa pela segurança.',
    description:
      'Instalações bem dimensionadas para sua casa funcionar com mais proteção, organização e tranquilidade.',
    image:
      'https://images.pexels.com/photos/27928762/pexels-photo-27928762.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Eletricista profissional trabalhando em um quadro de disjuntores interno.',
    points: ['Instalações e reparos', 'Quadros elétricos', 'Iluminação e tomadas'],
  },
  {
    eyebrow: 'Elétrica industrial',
    title: 'Performance para sua operação.',
    description:
      'Soluções elétricas pensadas para reduzir riscos, manter a produtividade e preparar sua estrutura para crescer.',
    image:
      'https://images.pexels.com/photos/17842843/pexels-photo-17842843.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Técnico avaliando um painel de controle elétrico industrial.',
    points: ['Painéis e comandos', 'Manutenção preventiva', 'Adequações técnicas'],
  },
  {
    eyebrow: 'Sistemas de segurança',
    title: 'Visibilidade para proteger o que importa.',
    description:
      'Tecnologia de monitoramento integrada ao seu espaço para acompanhar entradas, rotinas e pontos críticos.',
    image:
      'https://images.pexels.com/photos/14319099/pexels-photo-14319099.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Profissional fazendo manutenção em um painel de controle e segurança.',
    points: ['Câmeras e monitoramento', 'Controle de acesso', 'Planejamento de cobertura'],
  },
  {
    eyebrow: 'Manutenção especializada',
    title: 'Diagnóstico preciso, resposta objetiva.',
    description:
      'A equipe identifica a origem do problema e indica o caminho mais seguro para recuperar seu sistema.',
    image:
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Mão de eletricista organizando fios coloridos em um quadro elétrico.',
    points: ['Inspeção técnica', 'Correção de falhas', 'Orientação de uso'],
  },
];

const serviceCards = [
  {
    icon: House,
    number: '01',
    title: 'Elétrica residencial',
    description: 'Instalações confiáveis para casas, condomínios e reformas.',
  },
  {
    icon: Factory,
    number: '02',
    title: 'Elétrica industrial',
    description: 'Projetos e manutenção para manter sua operação em movimento.',
  },
  {
    icon: Camera,
    number: '03',
    title: 'Sistemas de segurança',
    description: 'Monitoramento inteligente para ampliar sua percepção e controle.',
  },
];

const differentiators = [
  'Avaliação clara antes de qualquer intervenção',
  'Execução organizada e atenção aos detalhes',
  'Soluções dimensionadas para a sua realidade',
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % serviceSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + serviceSlides.length) % serviceSlides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % serviceSlides.length);
  };

  const activeService = serviceSlides[activeSlide];

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className={`site-header ${menuOpen ? 'is-open' : ''}`}>
        <div className="container header-inner">
          <a className="brand-mark" href="#inicio" aria-label="ARKSEG, voltar ao início">
            <img src={assetPath('Logotipo_futurista_cromado_ARKSEG.png')} alt="ARKSEG" width="184" height="60" />
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-contact" href={whatsappLink} target="_blank" rel="noreferrer">
            <MessageCircle size={17} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        <nav id="mobile-navigation" className="mobile-nav" aria-label="Navegação móvel">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          ))}
          <a className="mobile-contact" href={whatsappLink} target="_blank" rel="noreferrer">
            <MessageCircle size={17} aria-hidden="true" />
            Falar no WhatsApp
          </a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="hero-section" id="inicio">
          <div className="hero-grid" aria-hidden="true" />
          <div className="electric-line electric-line-one" aria-hidden="true" />
          <div className="electric-line electric-line-two" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Elétrica & segurança
              </div>
              <h1>
                Energia precisa.
                <span>Proteção real.</span>
              </h1>
              <p>
                Projetamos, instalamos e cuidamos da estrutura que mantém sua casa,
                sua empresa e sua operação em movimento.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer">
                  Solicitar avaliação
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
                <a className="text-link" href="#servicos">
                  Conhecer soluções
                  <ChevronRight size={17} aria-hidden="true" />
                </a>
              </div>
              <div className="hero-proof" aria-label="Diferenciais da ARKSEG">
                <div className="proof-item">
                  <ShieldCheck size={19} aria-hidden="true" />
                  <span>Segurança em primeiro lugar</span>
                </div>
                <div className="proof-item">
                  <Sparkles size={19} aria-hidden="true" />
                  <span>Precisão em cada detalhe</span>
                </div>
              </div>
            </div>

            <div className="hero-emblem" aria-hidden="true">
              <div className="emblem-orbit emblem-orbit-one" />
              <div className="emblem-orbit emblem-orbit-two" />
              <div className="emblem-glow" />
              <img
                src={assetPath('Emblema_Prateado_de_Fita_Entrelacada.png')}
                alt=""
                width="560"
                height="560"
                fetchPriority="high"
              />
              <div className="hero-floating-card">
                <Zap size={17} aria-hidden="true" />
                <span>
                  Sistemas<br />
                  conectados
                </span>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#servicos">
            <span>Explore a ARKSEG</span>
            <span className="scroll-line" aria-hidden="true" />
          </a>
        </section>

        <section className="metrics-strip" aria-label="Áreas de atuação">
          <div className="container metrics-inner">
            <div className="metric-item">
              <Bolt size={20} aria-hidden="true" />
              <strong>Elétrica</strong>
              <span>residencial & industrial</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <ShieldCheck size={20} aria-hidden="true" />
              <strong>Segurança</strong>
              <span>monitoramento inteligente</span>
            </div>
            <div className="metric-divider" aria-hidden="true" />
            <div className="metric-item">
              <Clock3 size={20} aria-hidden="true" />
              <strong>Atendimento</strong>
              <span>fale direto com a equipe</span>
            </div>
          </div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="container">
            <div className="section-heading section-heading-split">
              <div>
                <span className="section-kicker">O que fazemos</span>
                <h2>Infraestrutura para viver, produzir e proteger.</h2>
              </div>
              <p>
                Da primeira avaliação à manutenção, a ARKSEG entrega clareza técnica e
                cuidado em cada etapa.
              </p>
            </div>

            <div className="service-cards">
              {serviceCards.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.number}>
                    <div className="service-card-top">
                      <span className="service-number">{service.number}</span>
                      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a href="#carrossel-servicos">
                      Ver aplicação
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>

            <div
              className="service-showcase"
              id="carrossel-servicos"
              role="region"
              aria-roledescription="carrossel"
              aria-label="Galeria de serviços da ARKSEG"
            >
              <div className="showcase-media">
                <img
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.alt}
                  width="940"
                  height="650"
                  loading="lazy"
                />
                <div className="showcase-overlay" aria-hidden="true" />
                <div className="showcase-label">
                  <span className="status-dot" />
                  Projetado para durar
                </div>
                <div className="showcase-counter" aria-live="polite">
                  <strong>{String(activeSlide + 1).padStart(2, '0')}</strong>
                  <span>/ {String(serviceSlides.length).padStart(2, '0')}</span>
                </div>
                <div className="carousel-controls">
                  <button type="button" onClick={showPreviousSlide} aria-label="Serviço anterior">
                    <ChevronLeft size={19} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={showNextSlide} aria-label="Próximo serviço">
                    <ChevronRight size={19} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsPaused((paused) => !paused)}
                    aria-label={isPaused ? 'Reproduzir carrossel' : 'Pausar carrossel'}
                    aria-pressed={isPaused}
                  >
                    {isPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <div className="showcase-copy" aria-live="polite">
                <span className="section-kicker">{activeService.eyebrow}</span>
                <h2>{activeService.title}</h2>
                <p>{activeService.description}</p>
                <ul className="check-list">
                  {activeService.points.map((point) => (
                    <li key={point}>
                      <CircleCheck size={17} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <a className="button button-dark" href={whatsappLink} target="_blank" rel="noreferrer">
                  Falar sobre meu projeto
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="carousel-dots" aria-label="Selecionar serviço">
              {serviceSlides.map((slide, index) => (
                <button
                  type="button"
                  key={slide.eyebrow}
                  className={activeSlide === index ? 'is-active' : ''}
                  onClick={() => goToSlide(index)}
                  aria-label={`Ver ${slide.eyebrow}`}
                  aria-current={activeSlide === index ? 'true' : undefined}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="processo">
          <div className="container process-layout">
            <div className="process-intro">
              <span className="section-kicker">Como atuamos</span>
              <h2>Seu projeto com mais clareza do início ao fim.</h2>
              <p>
                Menos improviso, mais previsibilidade. A gente transforma sua necessidade
                em uma solução bem orientada e pronta para funcionar.
              </p>
              <a className="text-link dark-link" href={whatsappLink} target="_blank" rel="noreferrer">
                Conversar com a equipe
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="process-steps">
              <div className="process-step">
                <span>01</span>
                <div>
                  <h3>Entendemos o cenário</h3>
                  <p>Você conta o que precisa, e a equipe identifica prioridades e riscos.</p>
                </div>
              </div>
              <div className="process-step">
                <span>02</span>
                <div>
                  <h3>Desenhamos o caminho</h3>
                  <p>Indicamos a solução adequada, com escopo objetivo e orientação clara.</p>
                </div>
              </div>
              <div className="process-step">
                <span>03</span>
                <div>
                  <h3>Colocamos para funcionar</h3>
                  <p>Executamos com organização, cuidado e atenção à segurança do ambiente.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section about-section" id="sobre">
          <div className="container about-layout">
            <div className="about-visual">
              <div className="about-grid" aria-hidden="true" />
              <img src={assetPath('Logo_metalico_futurista_ARKSEG.png')} alt="" width="760" height="760" loading="lazy" />
              <div className="about-stamp">
                <CircuitBoard size={21} aria-hidden="true" />
                <span>Engenharia<br />com propósito</span>
              </div>
            </div>
            <div className="about-copy">
              <span className="section-kicker">Por que ARKSEG</span>
              <h2>Quando a técnica encontra o cuidado.</h2>
              <p>
                A ARKSEG nasceu para entregar soluções elétricas e de segurança que fazem
                sentido no mundo real: seguras, organizadas e preparadas para a rotina.
              </p>
              <ul className="differentiator-list">
                {differentiators.map((differentiator) => (
                  <li key={differentiator}>
                    <span><Check size={15} aria-hidden="true" /></span>
                    {differentiator}
                  </li>
                ))}
              </ul>
              <div className="about-note">
                <Wrench size={18} aria-hidden="true" />
                <span>Do diagnóstico à entrega, cada decisão tem um motivo técnico.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="container faq-layout">
            <div className="faq-heading">
              <span className="section-kicker">Dúvidas frequentes</span>
              <h2>O que você precisa saber antes de começar.</h2>
              <p>Se a sua dúvida não estiver aqui, fale diretamente com a ARKSEG.</p>
            </div>
            <div className="faq-list">
              <details open>
                <summary>Quais serviços a ARKSEG realiza?</summary>
                <p>
                  A ARKSEG atende elétrica residencial, elétrica industrial e sistemas de
                  segurança, incluindo instalações, adequações, manutenção e monitoramento.
                </p>
              </details>
              <details>
                <summary>Como solicito uma avaliação?</summary>
                <p>
                  Clique em qualquer botão de WhatsApp da página e envie uma mensagem com
                  o que você precisa. A equipe orienta os próximos passos.
                </p>
              </details>
              <details>
                <summary>Vocês atendem projetos residenciais e industriais?</summary>
                <p>
                  Sim. O atendimento pode começar por uma necessidade residencial, comercial
                  ou industrial. A solução é definida a partir do cenário de cada projeto.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="contact-section">
          <div className="container contact-inner">
            <div>
              <span className="section-kicker">Vamos conversar</span>
              <h2>Seu próximo projeto começa com uma boa avaliação.</h2>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={whatsappLink} target="_blank" rel="noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                Chamar no WhatsApp
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a className="phone-link" href="tel:+556999553777">
                <Phone size={17} aria-hidden="true" />
                +55 69 9955-3777
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand-mark" href="#inicio" aria-label="ARKSEG, voltar ao início">
            <img src={assetPath('Logotipo_futurista_cromado_ARKSEG.png')} alt="ARKSEG" width="164" height="54" loading="lazy" />
          </a>
          <p>Elétrica residencial, industrial & sistemas de segurança.</p>
          <span>© {new Date().getFullYear()} ARKSEG</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
