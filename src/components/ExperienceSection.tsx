import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { EXPERIENCE } from '../data';
import { SectionHeader, ExternalArrow } from './HomeUI';

export default function ExperienceSection() {
  return (
    <section id="experience" className="portfolio-section portfolio-enter" style={{ animationDelay: '100ms' }}>
      <SectionHeader num="01" title="Experience" />
      <ol className="experience-list">
        {EXPERIENCE.map((exp) => (
          <li className="experience-entry" key={exp.company}>
            <Link className="experience-row-link" to={exp.detailPath} aria-label={`Read about my work at ${exp.company}`} />
            <span className="project-icon-frame" data-project={exp.company} style={exp.tile ? ({ '--tile': exp.tile } as CSSProperties) : undefined} aria-hidden="true">
              {exp.logo ? <span className="project-icon-image"><img src={exp.logo} alt="" width="40" height="40" loading="lazy" decoding="async" /></span> : <span className="project-monogram">{exp.company[0]}</span>}
            </span>
            <div className="experience-identity">
              <h3>{exp.url ? <a className="company-link" href={exp.url} target="_blank" rel="noopener noreferrer" aria-label={`${exp.company} website (opens in a new tab)`}>{exp.company}<ExternalArrow /></a> : exp.company}</h3>
              <span className="experience-role">{exp.role.replace(/ Intern$/, '')}</span>
            </div>
            {exp.subtitle && <p className="experience-summary">{exp.subtitle}</p>}
            <span className="experience-date">{exp.date}{/ Intern$/.test(exp.role) && <span className="experience-kind">Internship</span>}</span>
            <span className="experience-open-indicator" aria-hidden="true">↗</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
