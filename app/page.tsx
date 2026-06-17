import Image from "next/image";

const apps = [
  {
    name: "Duma",
    label: "Aprendizagem acelerada",
    href: "https://dumaway.com",
    logo: "/logoDuma.png",
    description:
      "Plataforma virtual focada no inglês, criada para encurtar o caminho entre intenção, método e domínio prático.",
  },
  {
    name: "KlerosHub",
    label: "Estudo bíblico digital",
    href: "https://hub.kleros.app",
    logo: "/logoKh.png",
    description:
      "Produtos digitais para estudo e aprofundamento bíblico, aproximando conhecimento, rotina e formação espiritual.",
  },
  {
    name: "Kleros",
    label: "Gestão de igrejas",
    href: "https://kleros.app",
    logo: "/logoKleros.png",
    description:
      "Sistema para apoiar igrejas na organização de pessoas, processos e cuidado pastoral com clareza operacional.",
  },
  {
    name: "GlobusDei",
    label: "Network missionário",
    href: "https://globusdei.org",
    logo: "/logoGlobusdei.png",
    description:
      "Rede cristã missionária para conectar vocações, recursos e iniciativas que servem ao Reino em diferentes lugares.",
  },
];

const principles = [
  {
    title: "Tempo",
    text: "Direcionar atenção e energia para aquilo que forma pessoas e gera serviço real.",
  },
  {
    title: "Talento",
    text: "Transformar capacidade técnica em ferramentas úteis, belas e acessíveis.",
  },
  {
    title: "Tesouros",
    text: "Usar recursos com responsabilidade para servir ao próximo e glorificar a Deus.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Talanta">
          <Image
            src="/brand/logo-name.png"
            alt="Talanta"
            width={220}
            height={100}
            priority
          />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#proposito">Propósito</a>
          <a href="#aplicacoes">Aplicações</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="eyebrow">Tecnologia com Propósito</p>
          <h1>Aplicações digitais para formar pessoas e servir ao Reino.</h1>
          <p className="hero-copy">
            A Talanta cria produtos de tecnologia que conectam excelência,
            desenvolvimento pessoal e profundidade espiritual para gerar impacto
            concreto na vida de pessoas, igrejas e missões.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#aplicacoes">
              Conheça nossas aplicações
            </a>
            <a className="button secondary" href="mailto:contato@talanta.com.br">
              Fale com a Talanta
            </a>
          </div>
        </div>
        <div className="hero-panel" aria-hidden="true">
          <Image src="/brand/logo.png" alt="" width={500} height={500} priority />
          <span>Tempo</span>
          <span>Talento</span>
          <span>Tesouros</span>
        </div>
      </section>

      <section className="purpose-section" id="proposito">
        <div className="section-heading">
          <p className="eyebrow">Nosso propósito</p>
          <h2>Tecnologia que reconhece valor eterno no trabalho diário.</h2>
        </div>
        <p className="purpose-copy">
          Acreditamos que ferramentas digitais devem organizar, acelerar e
          ampliar aquilo que importa: pessoas amadurecendo, comunidades sendo
          cuidadas e recursos sendo usados para servir ao próximo e glorificar a
          Deus.
        </p>
      </section>

      <section className="principles-section" aria-label="Tempo, talento e tesouros">
        {principles.map((principle) => (
          <article className="principle" key={principle.title}>
            <span>{principle.title}</span>
            <p>{principle.text}</p>
          </article>
        ))}
      </section>

      <section className="apps-section" id="aplicacoes">
        <div className="section-heading">
          <p className="eyebrow">Aplicações ativas</p>
          <h2>Um ecossistema para aprendizagem, fé, gestão e missão.</h2>
        </div>
        <div className="apps-grid">
          {apps.map((app) => (
            <a
              className="app-card"
              href={app.href}
              key={app.name}
              target="_blank"
              rel="noreferrer"
              aria-label={`Acessar ${app.name}`}
            >
              <div>
                <p>{app.label}</p>
                <h3>{app.name}</h3>
                <div className="app-logo">
                  <Image
                    src={app.logo}
                    alt={`Logo ${app.name}`}
                    width={220}
                    height={120}
                  />
                </div>
              </div>
              <span aria-hidden="true" />
              <p>{app.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contato">
        <Image src="/brand/logo.png" alt="" width={84} height={84} />
        <p className="eyebrow">Contato</p>
        <h2>Vamos construir tecnologia que carrega propósito.</h2>
        <a className="button primary" href="mailto:contato@talanta.com.br">
          contato@talanta.com.br
        </a>
      </section>

      <footer className="site-footer">
        Talanta Tecnologia - A serviço do Reino | CNPJ 67.246.634/0001-08
      </footer>
    </main>
  );
}
