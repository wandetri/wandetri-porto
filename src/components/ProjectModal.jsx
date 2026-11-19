import { useEffect, useRef } from 'react'
import EffectBadge from './EffectBadge'
import MediaVideo from './MediaVideo'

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
    <div ref={dialogRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-title">
      <button ref={closeRef} className="modal-close" type="button" onClick={onClose}>Close ×</button>
      <div className="modal-layout">
        <div className="modal-film">
          <MediaVideo src={project.video} poster={project.poster} className="modal-video" eager />
        </div>
        <div className="modal-copy">
          <p className="eyebrow">{project.platform} · Community Interactive Work</p>
          <h2 id="project-title">{project.title}</h2>
          <p className="modal-intro">{project.description}</p>
          <div className="modal-tag-list" aria-label="Project tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {project.badgeType && (
            <div className="modal-recognition">
              <EffectBadge
                type={project.badgeType}
                label={project.badgeLabel}
                detail={project.badgeDetail}
                expanded
              />
            </div>
          )}
          {project.note && <p className="modal-note"><span>Note</span>{project.note}</p>}
        </div>
      </div>
    </div>
  )
}

export default ProjectModal
