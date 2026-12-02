import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock3,
  Scale,
  ShieldCheck,
  Users,
} from "lucide-react";

import { siteConfig } from "@/lib/site-config";
import { WhatsAppFloat } from "@/components/whatsapp-float";

const icons = {
  scale: Scale,
  users: Users,
  briefcase: BriefcaseBusiness,
  "shield-check": ShieldCheck,
};

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#inicio" className="brand" aria-label="Josué Franco - Início">
            <span className="brand-symbol">JF</span>
            <span className="brand-text">
              <strong>JOSUÉ FRANCO</strong>
              <small>ADVOCACIA</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            {siteConfig.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contato">
            Fale com o escritório <ArrowUpRight size={16} />
          </a>
        </div>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-media" aria-hidden="true">
          <video
            className="hero-background-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/legal-team.jpg"
          >
            <source src="/media/hero-legal.mp4" type="video/mp4" />
          </video>
          <div className="hero-video-overlay" />
        </div>
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" />
              ADVOCACIA ESTRATÉGICA
            </div>

            <h1>
              Segurança jurídica.
              <br />
              <em>Confiança em cada decisão.</em>
            </h1>

            <p className="hero-description">
              Atuação jurídica com responsabilidade, visão estratégica e
              compromisso com aquilo que realmente importa.
            </p>

            <div className="hero-actions">
              <a href="#contato" className="button button-gold">
                Converse com o escritório <ArrowUpRight size={18} />
              </a>
              <a href="#sobre" className="hero-secondary">
                Conheça nossa atuação <ArrowDown size={16} />
              </a>
            </div>

            <div className="hero-note">
              <span className="hero-note-line" />
              COMPROMISSO, ÉTICA E ESTRATÉGIA
            </div>
          </div>

          <div className="hero-seal" aria-hidden="true">
            <div className="seal-circle">
              <Scale size={43} strokeWidth={1} />
              <span>JUSTIÇA</span>
              <small>ÉTICA · EQUILÍBRIO · DIREITO</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="container hero-bottom-inner">
            <span>ATUAÇÃO JURÍDICA RESPONSÁVEL</span>
            <span>ESTRATÉGIA EM CADA ETAPA</span>
            <span>RELAÇÕES BASEADAS EM CONFIANÇA</span>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad">
        <div className="container intro-grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-line" />
              NOSSA ESSÊNCIA
            </div>
            <h2 className="section-heading">
              O Direito exige conhecimento.
              <em> As pessoas exigem compromisso.</em>
            </h2>
          </div>

          <div className="intro-text">
            <p>
              Cada questão jurídica possui particularidades que merecem
              atenção. Por isso, acreditamos em uma advocacia que une análise
              cuidadosa, comunicação transparente e estratégia.
            </p>
            <a href="#sobre" className="text-link">
              Conheça nossa abordagem <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="sobre">
        <div className="container about-grid">
          <div className="portrait-frame">
            <div className="portrait-gallery">
              <img
                className="portrait-main-image"
                src="/media/lawyer-consultation.jpg"
                alt="Advogado em reunião de atendimento jurídico com clientes"
              />
              <img
                className="portrait-secondary-image"
                src="/media/legal-team.jpg"
                alt="Profissionais em reunião em ambiente jurídico"
              />
              <div className="portrait-image-label">
                <span>ATUAÇÃO JURÍDICA</span>
                <small>IMAGENS ILUSTRATIVAS</small>
              </div>
            </div>
            <div className="portrait-caption">
              <span>JOSUÉ FRANCO</span>
              <small>ADVOGADO</small>
            </div>
            <div className="portrait-corner" />
          </div>

          <div className="about-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              APRESENTAÇÃO
            </div>
            <h2 className="section-heading">
              Uma atuação pautada pela
              <em> seriedade e confiança.</em>
            </h2>
            <p>
              A advocacia começa pela escuta. Compreender cada situação,
              avaliar caminhos possíveis e orientar decisões com clareza são
              princípios essenciais de um atendimento jurídico responsável.
            </p>
            <p>
              Esta apresentação será complementada com a trajetória
              profissional, formação acadêmica e experiência de Josué Franco,
              após confirmação das informações oficiais.
            </p>

            <div className="about-points">
              <div><Check size={17} /> Atendimento individualizado</div>
              <div><Check size={17} /> Análise técnica e estratégica</div>
              <div><Check size={17} /> Comunicação transparente</div>
            </div>

            <div className="signature">
              <span>Josué Franco</span>
              <small>ADVOCACIA</small>
            </div>
          </div>
        </div>
      </section>

      <section className="practice-section section-pad" id="atuacao">
        <div className="container">
          <div className="section-topline">
            <div>
              <div className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                ÁREAS DE ATUAÇÃO
              </div>
              <h2 className="section-heading section-heading-light">
                Conhecimento jurídico
                <em> aplicado a cada desafio.</em>
              </h2>
            </div>
            <p>
              Soluções jurídicas devem considerar o contexto, os objetivos e
              as particularidades de cada caso.
            </p>
          </div>

          <div className="practice-grid">
            {siteConfig.practiceAreas.map((area) => {
              const Icon = icons[area.icon];

              return (
                <article className="practice-card" key={area.number}>
                  <div className="practice-card-top">
                    <span>{area.number}</span>
                    <Icon size={27} strokeWidth={1.35} />
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <a href="#contato" aria-label={`Consultar sobre ${area.title}`}>
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="areas-disclaimer">
            Áreas ilustrativas e sujeitas à confirmação pelo profissional antes
            da publicação definitiva.
          </p>
        </div>
      </section>

      <section className="approach-section section-pad">
        <div className="container">
          <div className="approach-heading">
            <div className="eyebrow">
              <span className="eyebrow-line" />
              NOSSO COMPROMISSO
            </div>
            <h2 className="section-heading">
              Mais do que orientação.
              <em> Clareza para decidir.</em>
            </h2>
          </div>

          <div className="approach-grid">
            <article>
              <span className="approach-icon"><Award /></span>
              <span className="approach-number">01</span>
              <h3>Responsabilidade</h3>
              <p>Seriedade e cuidado na condução de cada demanda jurídica.</p>
            </article>
            <article>
              <span className="approach-icon"><ShieldCheck /></span>
              <span className="approach-number">02</span>
              <h3>Transparência</h3>
              <p>Orientações claras para decisões conscientes e bem fundamentadas.</p>
            </article>
            <article>
              <span className="approach-icon"><Clock3 /></span>
              <span className="approach-number">03</span>
              <h3>Dedicação</h3>
              <p>Atenção às particularidades e ao contexto de cada cliente.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contato">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow eyebrow-light">
              <span className="eyebrow-line" />
              CONTATO
            </div>
            <h2 className="section-heading section-heading-light">
              Seu próximo passo começa com
              <em> uma boa conversa.</em>
            </h2>
            <p>
              Entre em contato para apresentar sua situação e verificar as
              possibilidades de atendimento.
            </p>
          </div>

          <div className="contact-panel">
            <span className="contact-panel-label">ATENDIMENTO JURÍDICO</span>
            <h3>Vamos conversar?</h3>
            <p>
              Utilize o canal de contato do escritório para solicitar
              informações sobre atendimento.
            </p>
            {siteConfig.whatsappNumber ? (
              <a
                className="button button-gold button-full"
                href={`https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Iniciar conversa <ArrowUpRight size={18} />
              </a>
            ) : (
              <a className="button button-gold button-full" href="mailto:">
                Configurar contato do escritório <ArrowUpRight size={18} />
              </a>
            )}
            <small>Informações de contato serão atualizadas após confirmação.</small>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main">
          <a href="#inicio" className="brand footer-brand">
            <span className="brand-symbol">JF</span>
            <span className="brand-text">
              <strong>JOSUÉ FRANCO</strong>
              <small>ADVOCACIA</small>
            </span>
          </a>

          <p>
            Advocacia pautada pela ética, responsabilidade e compromisso.
          </p>

          <a href="#inicio" className="back-top">
            VOLTAR AO TOPO <ChevronDown size={15} />
          </a>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Josué Franco. Todos os direitos reservados.</span>
          <span>Conteúdo institucional sujeito à validação profissional.</span>
        </div>
      </footer>

      <WhatsAppFloat />
    </main>
  );
}
