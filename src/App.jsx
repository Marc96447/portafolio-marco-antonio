import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Code2, Database, Download, FileText, FolderOpen, Gamepad2, Menu, Volume2, VolumeX, Wrench, X } from 'lucide-react';
import ProjectCard from './components/ProjectCard';
import ProjectModal from './components/ProjectModal';
import { projectsData } from './data/projects';
import { assetUrl } from './utils/assets';
import './App.css';

let audioContext;
function playUiSound(enabled, type = 'select') {
  if (!enabled || typeof window === 'undefined') return;
  audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(type === 'toggle' ? 520 : 360, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(type === 'toggle' ? 720 : 480, audioContext.currentTime + .08);
  gain.gain.setValueAtTime(.035, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .11);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + .12);
}

const icon = (name) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}`;

const languages = [
  ['HTML', icon('html5/html5-original.svg')], ['CSS', icon('css3/css3-original.svg')],
  ['JavaScript', icon('javascript/javascript-original.svg')], ['React', icon('react/react-original.svg')],
  ['Python', icon('python/python-original.svg')], ['C++', icon('cplusplus/cplusplus-original.svg')],
  ['C#', icon('csharp/csharp-original.svg')], ['SQLite', icon('sqlite/sqlite-original.svg')],
];

const databases = [
  ['MongoDB', icon('mongodb/mongodb-original.svg')], ['Supabase', icon('supabase/supabase-original.svg')],
  ['PostgreSQL', icon('postgresql/postgresql-original.svg')], ['Firebase', icon('firebase/firebase-original.svg')],
];

const tools = [
  ['Unity', icon('unity/unity-original.svg')], ['Unreal Engine', icon('unrealengine/unrealengine-original.svg')],
  ['Blender', icon('blender/blender-original.svg')], ['Visual Studio Code', icon('vscode/vscode-original.svg')],
  ['Anaconda', icon('anaconda/anaconda-original.svg')], ['Google Colab', 'https://upload.wikimedia.org/wikipedia/commons/d/d0/Google_Colaboratory_SVG_Logo.svg'],
];

function SkillSection({ id, eyebrow, title, description, items, icon: Icon }) {
  return (
    <section id={id} className="section shell">
      <motion.div className="section-heading" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="eyebrow"><Icon size={15} /> {eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </motion.div>
      <div className="skills-grid">
        {items.map(([name, image], index) => (
          <motion.article className="skill-card" key={name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .045 }}>
            <div className="skill-icon"><img src={image} alt={`Logotipo de ${name}`} /></div>
            <span>{name}</span>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('portfolio-sound') !== 'off');
  const closeMenu = () => setMenuOpen(false);
  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    localStorage.setItem('portfolio-sound', next ? 'on' : 'off');
    playUiSound(next, 'toggle');
  };
  const openProject = (project) => { playUiSound(soundEnabled); setSelectedProject(project); };

  return (
    <div className="site">
      <header className="navbar">
        <a className="brand" href="#inicio" onClick={closeMenu}><span>MA</span> Marco Antonio</a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menú">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#sobre-mi" onClick={closeMenu}>Sobre mí</a>
          <a href="#habilidades" onClick={closeMenu}>Habilidades</a>
          <a href="#proyectos" onClick={closeMenu}>Proyectos</a>
          <a href="#cv" onClick={closeMenu}>CV</a>
        </nav>
        <button className="sound-toggle" onClick={toggleSound} aria-label={soundEnabled ? 'Desactivar sonidos' : 'Activar sonidos'} title={soundEnabled ? 'Sonidos activados' : 'Sonidos desactivados'}>
          {soundEnabled ? <Volume2 /> : <VolumeX />}<span>{soundEnabled ? 'Sonido' : 'Silencio'}</span>
        </button>
      </header>

      <main>
        <section id="inicio" className="hero-section shell">
          <motion.div className="hero-copy" initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .7 }}>
            <span className="availability"><i /> Disponible para crear</span>
            <p className="kicker">DESARROLLADOR · ARTISTA 3D · MODDER</p>
            <h1>Hola, soy<br /><span>Marco Antonio</span></h1>
            <p className="hero-description">Creo experiencias digitales donde el código, el diseño y los mundos 3D se encuentran.</p>
            <div className="hero-actions">
              <a className="button primary" href="#proyectos">Ver mis proyectos <ArrowDown size={18} /></a>
              <a className="button secondary" href="#sobre-mi">Conocerme</a>
            </div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="profile-frame"><img src={assetUrl('/foto-perfil.jpg')} alt="Marco Antonio" /></div>
            <span className="float-tag tag-one">GAME DEV</span><span className="float-tag tag-two">3D</span>
          </motion.div>
        </section>

        <section id="sobre-mi" className="about-section">
          <div className="shell about-grid">
            <div className="section-heading"><span className="eyebrow">01 · SOBRE MÍ</span><h2>Ideas que se convierten<br />en experiencias.</h2></div>
            <div className="about-copy">
              <p>Soy <strong>Marco Antonio</strong>, desarrollador y creador digital interesado en los videojuegos, la programación, el modelado 3D y las experiencias interactivas.</p>
              <p>Me gusta combinar herramientas y tecnologías para construir proyectos funcionales, experimentar con nuevas ideas y seguir aprendiendo en cada proceso.</p>
              <div className="quick-facts"><span><Code2 /> Desarrollo</span><span><Gamepad2 /> Videojuegos</span><span><FolderOpen /> Arte 3D</span></div>
            </div>
          </div>
        </section>

        <section id="cv" className="cv-section shell">
          <motion.div className="cv-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="cv-icon"><FileText /></div>
            <div className="cv-copy">
              <span className="eyebrow">PERFIL PROFESIONAL</span>
              <h2>¿Quieres conocer más sobre mi experiencia?</h2>
              <p>Consulta mi formación, habilidades técnicas y proyectos principales en una versión breve y preparada para reclutamiento.</p>
            </div>
            <a className="button primary cv-download" href={assetUrl('/documentos/CV_Marco_Antonio_Ruvalcaba.pdf')} download="CV_Marco_Antonio_Ruvalcaba.pdf">
              <Download size={18} /> Descargar mi CV
            </a>
          </motion.div>
        </section>

        <div id="habilidades">
          <SkillSection id="lenguajes" eyebrow="02 · TECNOLOGÍAS" title="Lenguajes de programación" description="Tecnologías que utilizo para dar forma a proyectos web, aplicaciones y videojuegos." items={languages} icon={Code2} />
          <SkillSection id="bases-datos" eyebrow="03 · DATOS" title="Bases de datos" description="Servicios y motores con los que organizo, almaceno y conecto información." items={databases} icon={Database} />
          <SkillSection id="herramientas" eyebrow="04 · FLUJO DE TRABAJO" title="Software y herramientas" description="Mi entorno para programar, modelar, animar y desarrollar experiencias interactivas." items={tools} icon={Wrench} />
        </div>

        <section id="proyectos" className="projects-section">
          <div className="shell">
            <div className="section-heading projects-heading"><span className="eyebrow"><FolderOpen size={15} /> 05 · PORTAFOLIO</span><h2>Mis proyectos</h2><p>Una selección de trabajos de desarrollo, producción 3D y experimentación visual.</p></div>
            <div className="projects-grid">{projectsData.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onClick={() => openProject(project)} />)}</div>
          </div>
        </section>
      </main>

      <footer><div className="shell"><span className="brand"><span>MA</span> Marco Antonio</span><p>Diseñado y desarrollado con creatividad y código.</p><a href="#inicio">Volver arriba ↑</a></div></footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
