const { useState, useMemo } = React;

const App = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [selectedArtifact, setSelectedArtifact] = useState(null);

  const artifacts = [
    {
      id: 1,
      title: "Terracotta Seal from Mohenjo-daro",
      period: "Indus Valley Civilization",
      year: "2600–1900 BCE",
      image: "terracota.webp",
      materials: "Terracotta (fired clay)",
      dimensions: "Approximately 2×2 cm",
      origin: "Mohenjo-daro, Sindh, Pakistan",
      description: "This seal features a bull with a mysterious script above it, representing one of the most intriguing artifacts of the Indus Valley Civilization. The craftsmanship demonstrates advanced techniques in miniature sculpture and stamp-making, indicating a sophisticated urban culture.",
      historicalContext: "The Indus Valley Civilization (c. 2600–1900 BCE) was one of the world's earliest urban cultures, rivaling contemporary Egyptian and Mesopotamian civilizations in sophistication.",
      significance: "These seals likely served commercial, religious, or administrative purposes. The undeciphered Indus script remains one of archaeology's greatest mysteries.",
      references: ["Wheeler, R.E.M. 'The Indus Civilization' (1968)", "Marshall, J. 'Mohenjo-daro and the Indus Civilization' (1931)"]
    },
    {
      id: 2,
      title: "Ashokan Pillar Capital — Lion",
      period: "Maurya Period",
      year: "3rd century BCE",
      image: "ashokan pillar.webp",
      materials: "Polished stone (sandstone)",
      dimensions: "Capital height: ~2.1 meters",
      origin: "Sarnath, Uttar Pradesh, India",
      description: "The iconic lion capital features four lions facing cardinal directions, symbolizing royal power and the Buddha's teachings. The base includes a dharma chakra (wheel of law) and four animals, exemplifying the height of Mauryan stone-working.",
      historicalContext: "Created under Emperor Ashoka (c. 268–232 BCE), a major patron of Buddhism who erected pillars across his empire to disseminate Buddhist teachings and administrative edicts.",
      significance: "This motif became India's national emblem. It represents a watershed moment when Indian art achieved classical refinement and conceptual depth.",
      references: ["Thapar, R. 'Ashoka and the Decline of the Mauryas' (1961)", "Coomaraswamy, A.K. 'History of Indian and Indonesian Art' (1927)"]
    },
    {
      id: 3,
      title: "Gupta-era Buddha Head",
      period: "Gupta Period",
      year: "5th–6th century CE",
      image: "gupta.webp",
      materials: "Red sandstone",
      dimensions: "Height: ~30 cm",
      origin: "Sarnath, Uttar Pradesh, India",
      description: "This serene Buddha head exemplifies Gupta classical ideals: perfectly proportioned features, meditative expression, and refined sculptural technique. The naturalistic modeling of the face and the gentle smile reflect an artist's complete understanding of human anatomy.",
      historicalContext: "The Gupta Period (c. 320–550 CE) is regarded as the classical age of Indian civilization, marked by artistic excellence, philosophical sophistication, and patronage of the arts.",
      significance: "Gupta Buddha sculptures set the standard for Buddhist art across Asia. The idealized proportions influenced artists in Central Asia, China, and Southeast Asia for centuries.",
      references: ["Huntington, S. & Huntington, J.C. 'Art of Ancient India' (1985)", "Mitra, D. 'Buddhist Monuments of Bengal' (1971)"]
    },
    {
      id: 4,
      title: "Chola Bronze — Nataraja",
      period: "Chola Dynasty",
      year: "10th–12th century CE",
      image: "chola.webp",
      materials: "Bronze (lost-wax casting)",
      dimensions: "Height: ~70 cm (varies)",
      origin: "Tamil Nadu, South India",
      description: "Shiva as Nataraja (Lord of Dance) embodies the cosmos in motion. The four-armed figure balances cosmic harmony in a graceful pose; one leg raised, the other anchored, with flames of destruction and creation surrounding the form.",
      historicalContext: "The Chola Dynasty (c. 850–1250 CE) dominated South India and created masterpieces that merged Hindu philosophy with artistic brilliance. Chola bronze-casting reached an unparalleled peak.",
      significance: "The Nataraja symbolizes the cyclical nature of creation and destruction in Hindu cosmology. This icon has become a universal symbol of Indian art, recognized worldwide.",
      references: ["Burt, J. 'The History of Indian Sculpture' (1992)", "Coolidge, R. 'The Art of the Indian Potter' (1956)"]
    },
    {
      id: 5,
      title: "Mughal Miniature — Court Scene",
      period: "Mughal Period",
      year: "16th–18th century CE",
      image: "mughal.webp",
      materials: "Pigments on paper (with gold leaf)",
      dimensions: "Approximately 20×25 cm",
      origin: "Mughal imperial workshops, India",
      description: "This exquisite miniature painting depicts a court scene with intricate detail, rich colors, and Persian-influenced composition. The artist employed lapis lazuli, gold, and ultra-marine pigments to create luminous surfaces.",
      historicalContext: "Mughal emperors (1526–1857) blended Persian, Central Asian, and Hindu artistic traditions. Royal workshops in Delhi, Agra, and Lahore produced paintings of extraordinary refinement.",
      significance: "Mughal miniatures demonstrate the fusion of Islamic and Indian aesthetics. They influenced European Orientalism and remain highly prized by collectors worldwide.",
      references: ["Welch, S.C. 'Imperial Mughal Painting' (1978)", "Binney III, E. 'Indian Miniature Paintings' (1973)"]
    },
    {
      id: 6,
      title: "Modern Indian Master — Raja Ravi Varma",
      period: "20th Century — Contemporary",
      year: "Late 19th to early 20th century",
      image: "raja ravi.webp",
      materials: "Oil on canvas",
      dimensions: "Approximately 100×150 cm",
      origin: "Kerala, India",
      description: "Raja Ravi Varma pioneered a distinctive blend of Western academic realism and Indian mythological themes. His works bridged tradition and modernity, making classical subjects accessible to a broad audience.",
      historicalContext: "The late 19th and early 20th centuries witnessed India's cultural renaissance. Artists like Ravi Varma modernized Indian themes without abandoning their essence.",
      significance: "Ravi Varma's style inspired countless artists across India and influenced popular religious imagery. His works democratized 'high art' through lithographic reproduction.",
      references: ["Nochlin, L. 'The Politics of Vision' (1989)", "Mitter, P. 'Art and Nationalism in Colonial India' (1994)"]
    }
  ];

  const periods = useMemo(() => {
    return Array.from(new Set(artifacts.map(a => a.period)));
  }, []);

  const filtered = useMemo(() => {
    return selectedPeriod === 'all' 
      ? artifacts 
      : artifacts.filter(a => a.period === selectedPeriod);
  }, [selectedPeriod]);

  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach(item => {
      if (!groups[item.period]) groups[item.period] = [];
      groups[item.period].push(item);
    });
    return groups;
  }, [filtered]);

  return (
    <>
      <Header periods={periods} selectedPeriod={selectedPeriod} onPeriodChange={setSelectedPeriod} />
      <main className="timeline-main">
        <Timeline grouped={grouped} onSelectArtifact={setSelectedArtifact} />
      </main>
      {selectedArtifact && (
        <Modal artifact={selectedArtifact} onClose={() => setSelectedArtifact(null)} />
      )}
    </>
  );
};

const Header = ({ periods, selectedPeriod, onPeriodChange }) => (
  <header className="site-header">
    <div className="header-hero">
      <div className="hero-content">
        <h1 className="title">Indian Art Through Time</h1>
        <p className="subtitle">Explore masterpieces spanning 4,500 years of civilization</p>
      </div>
      <div className="filter-group">
        <label>Filter by Period</label>
        <select value={selectedPeriod} onChange={(e) => onPeriodChange(e.target.value)}>
          <option value="all">All Periods</option>
          {periods.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  </header>
);

const Timeline = ({ grouped, onSelectArtifact }) => (
  <div className="timeline-container">
    {Object.keys(grouped).map(period => (
      <section key={period} className="period-section">
        <h2 className="period-label">{period}</h2>
        <div className="cards-grid">
          {grouped[period].map(artifact => (
            <ArtifactCard
              key={artifact.id}
              artifact={artifact}
              onClick={() => onSelectArtifact(artifact)}
            />
          ))}
        </div>
      </section>
    ))}
  </div>
);

const ArtifactCard = ({ artifact, onClick }) => (
  <div className="artifact-card" onClick={onClick}>
    <div className="card-image-wrapper">
      <img src={artifact.image} alt={artifact.title} className="card-image" />
      <div className="card-overlay"></div>
    </div>
    <div className="card-content">
      <h3 className="card-title">{artifact.title}</h3>
      <p className="card-period">{artifact.period}</p>
      <p className="card-year">{artifact.year}</p>
      <button className="card-btn">View Details →</button>
    </div>
  </div>
);

const Modal = ({ artifact, onClose }) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}>✕</button>
      
      <div className="modal-body">
        <div className="modal-image-section">
          <img src={artifact.image} alt={artifact.title} className="modal-image" />
        </div>
        
        <div className="modal-info">
          <h2 className="modal-title">{artifact.title}</h2>
          <div className="modal-meta">
            <span className="meta-badge">{artifact.period}</span>
            <span className="meta-badge">{artifact.year}</span>
          </div>

          <div className="info-grid">
            <div className="info-item">
              <h4>Materials</h4>
              <p>{artifact.materials}</p>
            </div>
            <div className="info-item">
              <h4>Dimensions</h4>
              <p>{artifact.dimensions}</p>
            </div>
            <div className="info-item">
              <h4>Origin</h4>
              <p>{artifact.origin}</p>
            </div>
          </div>

          <section className="modal-section">
            <h3>Description</h3>
            <p>{artifact.description}</p>
          </section>

          <section className="modal-section">
            <h3>Historical Context</h3>
            <p>{artifact.historicalContext}</p>
          </section>

          <section className="modal-section">
            <h3>Significance</h3>
            <p>{artifact.significance}</p>
          </section>

          <section className="modal-section">
            <h3>References</h3>
            <ul className="references-list">
              {artifact.references.map((ref, idx) => (
                <li key={idx}>{ref}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
