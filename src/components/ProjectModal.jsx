import { useEffect, useRef } from 'react'
import LoopVideo from './LoopVideo'
import { badgeIcon } from './VideoCard'

function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      // Keep keyboard focus inside the dialog.
      const focusable = [...dialogRef.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')]
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      previousFocus?.focus?.()
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div className="p-modal" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div ref={dialogRef} className="p-modal-card" role="dialog" aria-modal="true" aria-labelledby="project-title">
        <button ref={closeRef} className="p-btn p-btn--paper p-modal-close" type="button" onClick={onClose}>Close ✕</button>
        <div className="p-modal-screen" style={{ background: project.tone }}>
          <LoopVideo src={project.video} poster={project.poster} label={`${project.title} preview`} />
        </div>
        <div className="p-modal-copy">
          <span className="p-chip" style={{ background: project.tone }}>{project.platform}</span>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
          <div className="p-effect-tags" aria-label="Project tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {project.badgeType && (
            <div className="p-modal-award">
              <span aria-hidden="true">{badgeIcon[project.badgeType]}</span>
              <div>{project.badgeDetail}</div>
            </div>
          )}
          {project.note && <p className="p-modal-note">Note: {project.note}</p>}
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
