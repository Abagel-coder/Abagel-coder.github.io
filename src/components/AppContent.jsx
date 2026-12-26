import React from 'react'
import Icon from './Icon'
import { Grader, Pipeline, Range } from './activities'
import { profile } from '../data/apps'

const ACTIVITIES = { grader: Grader, pipeline: Pipeline, range: Range }

export default function AppContent({ app }) {
  const Activity = ACTIVITIES[app.activity]
  return (
    <div className="window-text">
      <div className="app-head">
        <Icon name={app.icon} animate="idle" />
        <div>
          <h2>{app.title}</h2>
          {app.meta && <p>{app.meta}</p>}
        </div>
      </div>
      {app.sections?.map((section, i) => (
        <div className="app-section" key={section.heading || i}>
          {section.heading && <h3>{section.heading}</h3>}
          {section.points && (
            <ul className="points">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          {section.tags && (
            <ul className="tags">
              {section.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
      {app.contact && (
        <ul className="points contact">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
        </ul>
      )}
      {app.repo && (
        <div className="buttons">
          <a className="button accent" href={app.repo} target="_blank" rel="noopener noreferrer">
            See the code
          </a>
        </div>
      )}
      {Activity && <Activity />}
      {app.image && <img className="shot" src={app.image.src} alt={app.image.alt} />}
    </div>
  )
}
