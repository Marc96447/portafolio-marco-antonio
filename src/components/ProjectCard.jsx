import { motion } from 'framer-motion';
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { assetUrl } from '../utils/assets';

export default function ProjectCard({ project, onClick, index }) {
  return (
    <motion.button className="project-card" onClick={onClick} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }} whileHover={{ y: -7 }}>
      <div className="project-cover" style={{ '--project-color': project.color }}>
        <img src={project.media.find((item) => !item.endsWith('.mp4')) ? assetUrl(project.media.find((item) => !item.endsWith('.mp4'))) : ''} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
        <div className="cover-placeholder"><ImageIcon /><span>{project.category}</span></div>
        <span className="media-count">{project.media.length} {project.media.length === 1 ? 'archivo' : 'archivos'}</span>
      </div>
      <div className="project-content"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.shortDesc}</p><div><span>{project.tools}</span><ArrowUpRight /></div></div>
    </motion.button>
  );
}
