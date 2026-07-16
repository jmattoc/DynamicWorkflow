import { AppProviders } from './providers/AppProviders'
import { AppRouter } from '../routes/AppRouter'

/**
 * Punto de entrada visual de SDU ADMIN.
 */
function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  )
}

export default App
