import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);
  
  // 3-Step Interactive Section State
  const [quizStep, setQuizStep] = useState(1);
  const [quizData, setQuizData] = useState({ goal: '', level: '', support: '' });

  const quizConfig = {
    1: {
      question: "Qual è il tuo obiettivo principale?",
      key: 'goal',
      options: [
        "Dimagrire",
        "Tonificare",
        "Aumentare massa",
        "Ripartire da zero",
        "Migliorare forza e postura"
      ]
    },
    2: {
      question: "Da che livello parti oggi?",
      key: 'level',
      options: [
        "Mai allenato / riparto da zero",
        "Mi alleno ogni tanto",
        "Mi alleno già ma non vedo risultati",
        "Sono costante ma voglio un metodo migliore"
      ]
    },
    3: {
      question: "Che tipo di supporto cerchi?",
      key: 'support',
      options: [
        "Allenamento 1:1 in presenza",
        "Percorso continuativo",
        "Consulenza iniziale",
        "Supporto completo con monitoraggio"
      ]
    }
  };

  const handleQuizSelection = (value) => {
    const currentKey = quizConfig[quizStep].key;
    setQuizData(prev => ({ ...prev, [currentKey]: value }));
    
    // Move to next step or finish
    setTimeout(() => {
      if (quizStep < 3) {
        setQuizStep(prev => prev + 1);
      } else {
        setQuizStep(4); // 4 = Result Screen
      }
    }, 300);
  };

  const getWhatsAppLink = () => {
    const phone = "393331234567";
    const text = `Ciao, vorrei informazioni per un percorso di personal training.\n\nObiettivo principale: ${quizData.goal}\nLivello attuale: ${quizData.level}\nSupporto che cerco: ${quizData.support}\n\nVorrei capire quale percorso potrebbe essere più adatto a me.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  };

  const resetQuiz = () => {
    setQuizData({ goal: '', level: '', support: '' });
    setQuizStep(1);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [theme]);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <>
      {/* 1. HEADER */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container header-wrapper">
          <div className="logo">TRAINER<span className="text-accent">LUCA</span></div>
          <nav className="nav-links">
            <a href="#chi-sono">Filosofia</a>
            <a href="#servizi">Servizi</a>
            <a href="#percorsi">Percorsi</a>
            <button className="theme-toggle" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
            <a href="#contatti" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>Prenota Consulenza Gratuita</a>
          </nav>
        </div>
      </header>

      {/* MOBILE STICKY CTA */}
      <div className={`mobile-sticky-cta ${scrolled ? 'visible' : ''}`}>
        <a href="https://wa.me/393331234567" target="_blank" rel="noreferrer" className="btn btn-primary btn-block">Scrivimi su WhatsApp</a>
      </div>

      {/* 2. HERO SECTION */}
      <section className="hero">
        <img src="/trainer_portrait_dark.png" alt="Luca - Premium Personal Trainer" className="hero-bg-img" />
        <div className="hero-overlay"></div>
        <div className="container hero-content reveal">
          <h1 className="heading-massive">
            Smetti di allenarti a caso.<br />
            <span className="text-accent">Inizia con un metodo.</span>
          </h1>
          <p className="body-large" style={{ margin: '2rem 0', color: 'var(--text-primary)' }}>
            Non ti serve più motivazione. Ti serve una direzione. Allenamenti personalizzati in presenza, supporto reale e un percorso costruito sui tuoi obiettivi.
          </p>
          <div className="hero-actions">
            <a href="#contatti" className="btn btn-primary">Prenota una consulenza gratuita</a>
            <a href="https://wa.me/393331234567" target="_blank" rel="noreferrer" className="btn btn-outline">Scrivimi su WhatsApp</a>
          </div>
          <div className="hero-trust reveal delay-2">
            <div className="hero-trust-item">Allenamenti in Presenza</div>
            <div className="hero-trust-item">Percorsi su Misura</div>
            <div className="hero-trust-item">Supporto Costante</div>
          </div>
        </div>
      </section>

      {/* 3. PROBLEM SECTION */}
      <section className="section bg-surface">
        <div className="container">
          <h2 className="heading-section reveal">
            Il problema non è la motivazione.<br />
            <span className="text-accent" style={{ fontSize: '0.7em' }}>È allenarsi senza metodo.</span>
          </h2>
          <div className="grid grid-4" style={{ marginTop: '5rem' }}>
            <div className="problem-card reveal">
              <div className="problem-num">01</div>
              <h3>Allenamenti Casuali</h3>
              <p className="text-secondary" style={{ marginTop: '1rem' }}>Saltare da un macchinario all'altro senza progressione logica dei carichi o focus sul cedimento muscolare.</p>
            </div>
            <div className="problem-card reveal delay-1">
              <div className="problem-num">02</div>
              <h3>Nessuna Continuità</h3>
              <p className="text-secondary" style={{ marginTop: '1rem' }}>Iniziare a settembre, mollare a novembre. Senza un appuntamento fisso, la costanza svanisce.</p>
            </div>
            <div className="problem-card reveal delay-2">
              <div className="problem-num">03</div>
              <h3>Risultati Lenti</h3>
              <p className="text-secondary" style={{ marginTop: '1rem' }}>Mesi di abbonamenti pagati per vedere allo specchio sempre la stessa identica forma fisica.</p>
            </div>
            <div className="problem-card reveal delay-3">
              <div className="problem-num">04</div>
              <h3>Nessuna Guida Vera</h3>
              <p className="text-secondary" style={{ marginTop: '1rem' }}>Eseguire gli esercizi in modo errato, limitando lo stimolo e rischiando infiammazioni articolari croniche.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider"></div>

      {/* 4. ABOUT / CHI SONO */}
      <section id="chi-sono" className="section">
        <div className="container about-grid">
          <div className="about-content reveal">
            <h2 className="heading-section">
              La macchina perfetta <span className="text-accent">sei tu.</span>
            </h2>
            <p className="body-large" style={{ marginBottom: '2rem' }}>
              Credo nell'allenamento intenso, pesante e logico. Non ti farò saltare sui tappetini o fare circuiti inutili se il tuo obiettivo è costruire un fisico d'acciaio o dimagrire seriamente.
            </p>
            <p className="body-large">
              Il lavoro in presenza fa tutta la differenza del mondo. Essere lì per spingerti a fare l'ultima ripetizione, correggere il setup del tuo squat al millimetro. Questo è il vero coaching.
            </p>
            <div className="grid grid-2 stat-grid" style={{ marginTop: '4rem', borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
              <div>
                <div className="stat-number">100%</div>
                <div className="stat-label">Lavoro in Sala Pesi</div>
              </div>
              <div>
                <div className="stat-number">0</div>
                <div className="stat-label">Schede Prestampate</div>
              </div>
            </div>
          </div>
          <div className="about-images reveal delay-1">
            <img src="/fitness_lifestyle.png" alt="Trainer nel gym" style={{ width: '80%' }} />
            <img src="/trainer_spotting.png" alt="Spotting" style={{ width: '80%', alignSelf: 'flex-end' }} />
          </div>
        </div>
      </section>

      {/* 5. FOR WHO IT'S FOR */}
      <section className="section bg-surface">
        <div className="container">
          <h2 className="heading-section reveal">Questo percorso è per te <span className="text-accent">se...</span></h2>
          <div className="grid grid-3 who-grid" style={{ marginTop: '4rem' }}>
            {[
              "Parti da zero e hai bisogno di imparare",
              "Vuoi dimagrire in modo definitivo",
              "Vuoi tonificarti e compattarti",
              "Vuoi aumentare la massa muscolare",
              "Ti alleni ma non hai risultati estetici",
              "Cerchi disciplina, costanza e un sergente"
            ].map((text, i) => (
              <div key={i} className="who-card reveal" style={{ transitionDelay: `${(i%3) * 0.1}s` }}>
                <h3 className="text-accent">0{i+1}</h3>
                <p className="body-large" style={{ color: 'var(--text-primary)', fontSize: '1.25rem' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. SERVICES */}
      <section id="servizi" className="section" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'flex-start', gap: '6rem' }}>
            <div className="reveal">
              <h2 className="heading-section" style={{ position: 'sticky', top: '150px' }}>Il Focus sul <br /><span className="text-accent">Lavoro Live</span></h2>
              <img src="/workout_detail.png" alt="Dettaglio Bilanciere" style={{ marginTop: '4rem', filter: 'grayscale(50%)' }} />
            </div>
            <div className="services-list reveal delay-1">
              {[
                { title: "Personal Training 1:1", desc: "La base di tutto. Allenamento dal vivo." },
                { title: "Ricomposizione Corporea", desc: "Abbattere il grasso, mantenere il muscolo." },
                { title: "Dimagrimento", desc: "Perdita di peso intelligente e sostenibile." },
                { title: "Tonificazione", desc: "Densità muscolare per un fisico compatto." },
                { title: "Aumento Massa Muscolare", desc: "Ipertrofia mirata e pompaggio muscolare." },
                { title: "Supporto Alimentare Base", desc: "Macronutrienti e sostenibilità." },
                { title: "Monitoraggio Progressi", desc: "Tracciamento carichi e misure corporee." }
              ].map((srv, i) => (
                <div key={i} className="service-item">
                  <div>
                    <h3>{srv.title}</h3>
                    <span>{srv.desc}</span>
                  </div>
                  <div style={{ fontSize: '2rem', color: 'var(--text-muted)' }}>→</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. BENEFITS */}
      <section className="section bg-surface">
        <div className="container">
          <div className="text-center reveal" style={{ marginBottom: '6rem' }}>
            <h2 className="heading-section">Non solo allenamenti.<br /><span className="text-accent">Un percorso guidato.</span></h2>
          </div>
          <div className="grid grid-3 benefits-grid">
            <div className="benefit-item reveal">
              <h4>Metodo Personalizzato</h4>
              <p className="text-secondary">Tutto calibrato sulla tua biometria e tolleranza al volume di lavoro.</p>
            </div>
            <div className="benefit-item reveal delay-1">
              <h4>Controllo e Costanza</h4>
              <p className="text-secondary">Mai più scuse per saltare gli allenamenti. Io ti aspetto.</p>
            </div>
            <div className="benefit-item reveal delay-2">
              <h4>Tecnica Corretta</h4>
              <p className="text-secondary">Esecuzioni perfette. Imparerai la biomeccanica per zero infortuni.</p>
            </div>
            <div className="benefit-item reveal">
              <h4>Progressi Monitorati</h4>
              <p className="text-secondary">Tracciamo carichi, serie e ripetizioni per forzare l'adattamento fisico.</p>
            </div>
            <div className="benefit-item reveal delay-1">
              <h4>Supporto Vero</h4>
              <p className="text-secondary">Supporto umano, dubbi fugati all'istante, e qualcuno che crede in te.</p>
            </div>
            <div className="benefit-item reveal delay-2">
              <h4>Più Fiducia nei Risultati</h4>
              <p className="text-secondary">Vedere il proprio corpo cambiare dona un'energia pazzesca anche fuori dalla palestra.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW IT WORKS */}
      <section className="section">
        <div className="container grid grid-2" style={{ gap: '6rem' }}>
          <div className="reveal">
            <img src="/gym_atmosphere.png" alt="Gym Vibe" style={{ height: '100%', minHeight: '600px', objectFit: 'cover' }} />
          </div>
          <div className="steps-container reveal delay-1">
            <h2 className="heading-section" style={{ marginBottom: '4rem' }}>Come <span className="text-accent">Iniziamo</span></h2>
            {[
              { title: "Primo Contatto", desc: "Scrivimi senza impegno." },
              { title: "Consulenza Iniziale", desc: "Analizziamo i tuoi obiettivi e il punto di partenza." },
              { title: "Piano Personalizzato", desc: "Strutturo il tuo percorso su misura." },
              { title: "Inizio del Percorso", desc: "Sudore, pesi e risultati dal vivo." }
            ].map((step, i) => (
              <div key={i} className="step-row">
                <div className="step-number-huge">0{i+1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p className="text-secondary">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. 3-STEP INTERACTIVE GOAL SELECTOR */}
      <section className="section interactive-section">
        <div className="container">
          <div className="text-center reveal" style={{ marginBottom: '4rem' }}>
            <h2 className="heading-section">Trova il percorso <span className="text-accent">più adatto a te</span></h2>
            <p className="body-large" style={{ margin: '0 auto' }}>Rispondi a 3 domande e ti preparo il messaggio giusto da inviarmi su WhatsApp.</p>
          </div>

          <div className="quiz-wrapper reveal delay-1">
            {quizStep <= 3 ? (
              <div className="quiz-step" key={quizStep}>
                <div className="quiz-progress">
                  <span className="progress-text">Step {quizStep} di 3</span>
                  <div className="progress-line">
                    <div className="progress-fill" style={{ width: `${(quizStep / 3) * 100}%` }}></div>
                  </div>
                </div>

                <h3 className="quiz-question">{quizConfig[quizStep].question}</h3>
                
                <div className="quiz-options-grid">
                  {quizConfig[quizStep].options.map((option, i) => (
                    <button 
                      key={i} 
                      className={`quiz-option ${quizData[quizConfig[quizStep].key] === option ? 'selected' : ''}`}
                      onClick={() => handleQuizSelection(option)}
                    >
                      {option}
                      {quizData[quizConfig[quizStep].key] === option && <span>✓</span>}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="quiz-result quiz-step" key="result">
                <h3>Il percorso giusto parte da qui.</h3>
                <div className="quiz-result-card">
                  <p className="body-large" style={{ color: 'var(--text-primary)' }}>
                    In base alle tue risposte, il primo passo migliore è una consulenza iniziale per capire obiettivo, livello di partenza e percorso più adatto.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                  <a href={getWhatsAppLink()} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '1.5rem 3rem' }}>
                    Scrivimi su WhatsApp
                  </a>
                  <button className="btn btn-outline" onClick={resetQuiz} style={{ padding: '1.5rem 3rem' }}>
                    Torna alle domande
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 10. PERCORSI */}
      <section id="percorsi" className="section bg-surface">
        <div className="container">
          <h2 className="heading-section text-center reveal" style={{ marginBottom: '6rem' }}>I Miei <span className="text-accent">Percorsi</span></h2>
          <div className="grid grid-3">
            <div className="path-card reveal">
              <h3>Start</h3>
              <p className="text-secondary" style={{ marginBottom: '2rem' }}>Ideale per chi inizia o vuole rimettersi in moto. Impara la tecnica corretta ed evita gli infortuni fin dal primo giorno.</p>
              <ul className="path-features">
                <li><span className="text-accent">■</span> Valutazione Biomeccanica iniziale</li>
                <li><span className="text-accent">■</span> 8 Sedute di Personal Training Live</li>
                <li><span className="text-accent">■</span> Impostazione tecnica base</li>
              </ul>
              <a href="#contatti" className="btn btn-outline btn-block">Richiedi Info</a>
            </div>

            <div className="path-card highlight reveal delay-1">
              <div style={{ color: 'var(--accent)', fontWeight: 900, marginBottom: '1rem', letterSpacing: '0.1em' }}>IL PIÙ SCELTO</div>
              <h3>Trasformazione</h3>
              <p className="text-secondary" style={{ marginBottom: '2rem' }}>Il pacchetto completo per risultati estetici e performanti profondi e duraturi. Impegno totale.</p>
              <ul className="path-features">
                <li><span className="text-accent">■</span> Analisi Corporea Mensile</li>
                <li><span className="text-accent">■</span> 24 Sedute di Personal Training Live</li>
                <li><span className="text-accent">■</span> Programmazione avanzata</li>
                <li><span className="text-accent">■</span> Reperibilità costante</li>
              </ul>
              <a href="#contatti" className="btn btn-primary btn-block">Prenota una consulenza gratuita</a>
            </div>

            <div className="path-card reveal delay-2">
              <h3>Costanza</h3>
              <p className="text-secondary" style={{ marginBottom: '2rem' }}>Per mantenere il ritmo alto. Ideale se hai già le basi ma tendi a perderti senza una guida che ti spinga oltre il limite.</p>
              <ul className="path-features">
                <li><span className="text-accent">■</span> 12 Sedute di Personal Training Live</li>
                <li><span className="text-accent">■</span> Tracciamento Carichi costante</li>
                <li><span className="text-accent">■</span> Modifica Scheda periodica</li>
              </ul>
              <a href="#contatti" className="btn btn-outline btn-block">Scrivimi su WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* IMAGE BREAK */}
      <section className="image-break-section">
        <picture>
          <source media="(min-width: 769px)" srcSet="/inizia2.png" />
          <img src="/inizia.png" alt="Inizia il tuo percorso" className="image-break-img reveal" />
        </picture>
      </section>

      {/* 11. TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <h2 className="heading-section reveal">Storie di <span className="text-accent">Successo</span></h2>
          <div className="grid grid-3" style={{ marginTop: '4rem' }}>
            <div className="test-card reveal">
              <div style={{ color: 'var(--accent)', fontSize: '2rem', marginBottom: '1rem' }}>★★★★★</div>
              <p className="test-quote">"Ho finalmente trovato costanza. Avere qualcuno che ti aspetta in sala pesi non ti lascia scampo. Risultati pazzeschi."</p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <strong style={{ display: 'block', fontSize: '1.2rem' }}>Andrea V.</strong>
                <span className="text-accent" style={{ fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 700 }}>+5kg Massa Muscolare</span>
              </div>
            </div>
            <div className="test-card reveal delay-1">
              <div style={{ color: 'var(--accent)', fontSize: '2rem', marginBottom: '1rem' }}>★★★★★</div>
              <p className="test-quote">"Mi ha aiutato a capire come allenarmi davvero. Zero chiacchiere, molta sostanza. I miei dolori alla schiena sono spariti."</p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <strong style={{ display: 'block', fontSize: '1.2rem' }}>Silvia G.</strong>
                <span className="text-accent" style={{ fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 700 }}>Migliorata Postura e Forza</span>
              </div>
            </div>
            <div className="test-card reveal delay-2">
              <div style={{ color: 'var(--accent)', fontSize: '2rem', marginBottom: '1rem' }}>★★★★★</div>
              <p className="test-quote">"Percorso chiaro, supporto reale e risultati visibili. Le sedute sono durissime ma ti cambiano fisicamente e mentalmente."</p>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                <strong style={{ display: 'block', fontSize: '1.2rem' }}>Matteo B.</strong>
                <span className="text-accent" style={{ fontSize: '0.9rem', textTransform: 'uppercase', fontWeight: 700 }}>-8% Massa Grassa</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="section bg-surface">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 className="heading-section text-center reveal" style={{ marginBottom: '4rem' }}>FAQ</h2>
          <div className="faq-wrap reveal delay-1">
            {[
              {q: "Posso iniziare anche se parto da zero?", a: "Sì. Il percorso è strutturato per insegnarti la tecnica base senza farti male, imparerai a muoverti in modo sicuro."},
              {q: "Gli allenamenti sono in presenza?", a: "Sì, il mio focus è 100% sul lavoro live in palestra per garantirti la migliore esecuzione, intensità e correzione istantanea."},
              {q: "Dove si svolgono le sedute?", a: "In strutture attrezzate e premium in centro città, in un ambiente focalizzato sui risultati."},
              {q: "Devo seguire una dieta?", a: "Ti fornirò linee guida nutrizionali sostenibili e pratiche per massimizzare i risultati, senza imposizioni drastiche."},
              {q: "Come scelgo il percorso giusto?", a: "Non devi deciderlo da solo. La consulenza iniziale serve esattamente a mappare il tuo punto di partenza e stabilire il percorso migliore."},
              {q: "Posso fare una consulenza prima di decidere?", a: "Assolutamente sì. La prima consulenza è conoscitiva, gratuita e fondamentale per allinearci."}
            ].map((faq, i) => (
              <div key={i} className={`faq-item ${activeFaq === i ? 'active' : ''}`} onClick={() => toggleFaq(i)}>
                <div className="faq-q">{faq.q} <span>{activeFaq === i ? '−' : '+'}</span></div>
                <div className="faq-a">{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FINAL CTA */}
      <section className="final-cta reveal">
        <img src="/hero_trainer.png" alt="Workout" className="final-bg" />
        <div className="container final-content">
          <h2 className="heading-massive" style={{ marginBottom: '2rem' }}>Pronto a smettere <br/>di <span className="text-accent">improvvisare?</span></h2>
          <p className="body-large" style={{ margin: '0 auto 4rem auto', color: '#fff' }}>Prenota una consulenza gratuita e capiamo insieme il percorso più adatto a te.</p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#contatti" className="btn btn-primary" style={{ padding: '1.5rem 3.5rem' }}>Prenota una consulenza gratuita</a>
            <a href="https://wa.me/393331234567" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '1.5rem 3.5rem', color: '#fff', borderColor: '#fff' }}>Scrivimi su WhatsApp</a>
          </div>
        </div>
      </section>

      {/* 14. FOOTER */}
      <footer id="contatti" className="footer">
        <div className="container grid grid-3 reveal">
          <div>
            <div className="logo" style={{ marginBottom: '1.5rem' }}>TRAINER<span className="text-accent">LUCA</span></div>
            <p className="text-secondary">Premium Personal Training in presenza. Allenamenti mirati, tecnica corretta e monitoraggio continuo per la tua trasformazione fisica definitiva.</p>
          </div>
          <div>
            <h4>Contattami</h4>
            <ul>
              <li><a href="mailto:info@trainerluca.it" className="text-secondary">info@trainerluca.it</a></li>
              <li><a href="tel:+393331234567" className="text-secondary">+39 333 123 4567</a></li>
              <li><a href="https://wa.me/393331234567" className="text-accent" style={{ fontWeight: 'bold' }}>Scrivimi su WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <h4>Navigazione</h4>
            <ul>
              <li><a href="#chi-sono" className="text-secondary">Chi Sono</a></li>
              <li><a href="#servizi" className="text-secondary">Servizi Live</a></li>
              <li><a href="#percorsi" className="text-secondary">I Percorsi</a></li>
              <li><a href="#" className="text-secondary">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
