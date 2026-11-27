import { renderToString } from 'react-dom/server'
import { Portfolio } from './App'

// Prerenders the homepage at build time (scripts/generate-blog-pages.mjs writes it into dist/index.html),
// so the page's own HTML holds the finished markup and the client hydrates it.
export const renderHome = () => renderToString(<Portfolio />)
