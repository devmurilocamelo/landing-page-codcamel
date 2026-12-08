import React from "react";

function App() {
  return (
    <div className="app">
      

      {/* Header */}
      <header className="header">
        <div className="container nav">
          <div className="brand">
            {/* Camel + Honey SVG Logo */}
            <svg className="logo" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-label="CodCamel logo">
              {/* Camel silhouette */}
              <path d="M10 40c2-8 6-12 12-12 4 0 7 2 10 5 3-4 7-5 12-5 7 0 10 5 10 12v6H10v-6z" fill="url(#goldGrad)"/>
              {/* Neck + head */}
              <path d="M32 23c2 0 3 2 4 4l2 4h-6l-2-3c-1-2 0-5 2-5z" fill="url(#goldGrad)"/>
              {/* Honey drop */}
              <path d="M50 18c3 0 5 2 5 5 0 6-5 8-5 12 0-4-5-6-5-12 0-3 2-5 5-5z" fill="#ffdf6e" opacity="0.9"/>
              {/* Eye dot */}
              <circle cx="37.5" cy="27.5" r="1.1" fill="#1a1a1a"/>
              {/* Glow */}
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#d4af37"/>
                  <stop offset="100%" stopColor="#ffdf6e"/>
                </linearGradient>
              </defs>
            </svg>
            <div className="brand-name">Cod<span>Camel</span></div>
          </div>
          <button className="cta" onClick={() => document.getElementById('contato').scrollIntoView({behavior:'smooth'})}>Contato</button>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="grid-bg" aria-hidden="true"></div>
        <div className="glow" aria-hidden="true"></div>
        <div className="container hero-inner">
          <h1 className="headline">Soluções sob medida com IA para grandes, médios e pequenos negócios</h1>
          <p className="sub">Automatize processos, reduza custos e ganhe vantagem competitiva com sistemas personalizados, integrações sólidas e modelos de IA aplicados ao seu contexto.</p>
          <div style={{display:'flex',gap:12,justifyContent:'center'}}>
            <button className="cta" onClick={() => document.getElementById('demo').scrollIntoView({behavior:'smooth'})}>💡 Quero conhecer</button>
            <button className="cta" style={{background:'transparent',color:'var(--gold)',border:'1px solid rgba(212,175,55,.35)'}} onClick={() => document.getElementById('servicos').scrollIntoView({behavior:'smooth'})}>Ver serviços</button>
          </div>
        </div>
      </section>

      {/* Sobre / KPIs */}
      <section className="section" id="servicos">
        <div className="container">
          <h2 className="title">Sistemas para todos os portes</h2>
          <p className="sub">Criamos soluções escaláveis e seguras alinhadas ao tamanho do seu negócio, com arquitetura moderna e integrações de IA.</p>
          <div className="kpis" style={{marginTop:22}}>
            <div className="chip">⚡ Agilidade<span>Processos otimizados</span></div>
            <div className="chip">🤖 IA Integrada<span>Modelos sob medida</span></div>
            <div className="chip">📈 Escalabilidade<span>Cresça sem travar</span></div>
            <div className="chip">🔒 Segurança<span>LGPD & melhores práticas</span></div>
          </div>
        </div>
      </section>

      {/* Benefícios por porte */}
      <section className="section">
        <div className="container cards">
          <article className="card">
            <h3>Pequenos Negócios</h3>
            <p>Implantação rápida, baixo custo de manutenção e automações que economizam seu tempo no dia a dia.</p>
          </article>
          <article className="card">
            <h3>Médios Negócios</h3>
            <p>Orquestração de processos, integrações com ERPs/CRMs e análise assistida por IA para escalar com previsibilidade.</p>
          </article>
          <article className="card">
            <h3>Grandes Empresas</h3>
            <p>Arquitetura distribuída, observabilidade e modelos de IA avançados (RAG, previsão, detecção de anomalias) sob compliance.</p>
          </article>
        </div>
      </section>

      {/* Casos de uso */}
      <section className="section">
        <div className="container">
          <h2 className="title">Casos de uso</h2>
          <div className="usecases">
            <div className="case">Loja de roupas → Controle de estoque com previsão por IA</div>
            <div className="case">Clínica → Agendamentos inteligentes e triagem automática</div>
            <div className="case">Indústria → Monitoramento em tempo real e manutenção preditiva</div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section cta-band" id="demo">
        <div className="container" style={{textAlign:'center'}}>
          <h2 className="title">Pronto para transformar o seu negócio?</h2>
          <p className="sub">Solicite uma demonstração e veja como a CodCamel aplica IA no seu contexto com segurança e performance.</p>
          <button className="cta" onClick={() => document.getElementById('contato').scrollIntoView({behavior:'smooth'})}>🚀 Solicitar demonstração</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contato">
        <div className="container">
          <p><strong>CodCamel</strong> — Sistemas sob medida com integração de IA</p>
          <p style={{marginTop:8,fontSize:14}}>contato@codcamel.com • +55 (00) 00000-0000</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
