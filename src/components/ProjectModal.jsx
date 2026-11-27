import { useEffect, useRef } from 'react'

// The full clip with its details, on demand: a native <dialog> (focus held inside, Esc closes, focus returns).
function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog ref={dialogRef} className="clip" aria-labelledby="clip-h" onClose={onClose} onClick={(event) => event.target === event.currentTarget && onClose()}>
      {project && (
        <div className="clip__in">
          <div className="frame frame--photo clip__frame">
            <video className="frame__img" src={project.video} poster={project.poster} controls autoPlay muted loop playsInline />
          </div>
          <div className="clip__text">
            <p className="t-label muted">{project.platform}</p>
            <h2 id="clip-h">{project.title}</h2>
            <p>{project.description}</p>
            {project.badgeDetail && <p>{project.badgeDetail}.</p>}
            {project.note && <p className="muted">{project.note}</p>}
            <button className="btn btn--secondary" type="button" onClick={onClose}>Close the clip</button>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ProjectModal
