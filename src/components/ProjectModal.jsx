import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export default function ProjectModal({ project, onClose }) {
  const [active, setActive] = useState(0);
  useEffect(() => { setActive(0); document.body.style.overflow = project ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [project]);
  useEffect(() => { const key = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key); }, [onClose]);
  if (!project) return null;
  const current = project.media[active];
  const isVideo = /\.(mp4|webm|mkv)$/i.test(current);
  const move = (direction) => setActive((active + direction + project.media.length) % project.media.length);

  return <AnimatePresence><motion.div className="modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
    <button className="modal-backdrop" onClick={onClose} aria-label="Cerrar" />
    <motion.div className="modal-panel" initial={{ opacity: 0, scale: .94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }}>
      <button className="modal-close" onClick={onClose} aria-label="Cerrar"><X /></button>
      <div className="modal-media" style={{ '--project-color': project.color }}>
        {isVideo ? <video key={current} src={assetUrl(current)} controls playsInline preload="metadata" onError={(e) => { e.currentTarget.style.display = 'none'; }} /> : <img src={assetUrl(current)} alt={`${project.title}, elemento ${active + 1}`} onError={(e) => e.currentTarget.classList.add('missing')} />}
        <div className="missing-media"><ImageIcon /><strong>Agrega aquí tu {isVideo ? 'video' : 'imagen'}</strong><span>{current}</span></div>
        {project.media.length > 1 && <><button className="media-nav previous" onClick={() => move(-1)}><ChevronLeft /></button><button className="media-nav next" onClick={() => move(1)}><ChevronRight /></button></>}
        <span className="media-position">{active + 1} / {project.media.length}</span>
      </div>
      <div className="modal-copy"><span className="project-category">{project.category}</span><h2>{project.title}</h2><p>{project.description}</p><div className="modal-tools"><span>Herramientas</span><strong>{project.tools}</strong></div>
        <div className="thumbnails">{project.media.map((media, i) => <button className={i === active ? 'active' : ''} key={media} onClick={() => setActive(i)}>{i + 1}<small>{/\.(mp4|webm|mkv)$/i.test(media) ? 'Video' : 'Imagen'}</small></button>)}</div>
      </div>
    </motion.div>
  </motion.div></AnimatePresence>;
}
