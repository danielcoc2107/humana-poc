import { AppRouter } from './app/router/AppRouter'
import { QuoteProvider } from './features/quote/store/QuoteContext'

function App() {
  return (
    <QuoteProvider>
      <AppRouter />
    </QuoteProvider>
  )
}

export default App
