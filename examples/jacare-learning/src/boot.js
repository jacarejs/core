import '@fortawesome/fontawesome-free/css/fontawesome.min.css'
import '@fortawesome/fontawesome-free/css/solid.min.css'
import './app.css'
import { nav } from './nav.js'
import { restoreSpaPath } from './app-base.js'
import './bags/progress.js'

let disposeDevtools = null
if (import.meta.env.DEV) {
  const { connectJacareDevtools } = await import('@jacare/devtools')
  disposeDevtools = connectJacareDevtools({ scope: false })
}

const root = document.getElementById('app')
if (!root) throw new Error('Missing #app')

restoreSpaPath()

let dispose = nav.attach(root)

if (import.meta.hot) {
  import.meta.hot.accept()
  import.meta.hot.dispose(() => {
    disposeDevtools?.()
    disposeDevtools = null
    dispose?.()
    dispose = null
  })
}
