import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react'
import { initialQuoteState } from '../mock/quoteMockData'
import type { QuoteState } from '../types/quote.types'
import { quoteReducer } from './quoteReducer'
import type { QuoteAction } from './quoteTypes'

const STORAGE_KEY = 'humana.quote.poc.state.v1'

interface QuoteContextValue {
  state: QuoteState
  dispatch: Dispatch<QuoteAction>
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

function parseStoredState(value: string | null): QuoteState | null {
  if (!value) {
    return null
  }

  try {
    const parsed = JSON.parse(value) as QuoteState
    if (!parsed.quoteData?.quoteId) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

function getInitialState(): QuoteState {
  if (typeof window === 'undefined') {
    return initialQuoteState
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY)
  const storedState = parseStoredState(storedValue)
  return storedState ?? initialQuoteState
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(quoteReducer, undefined, getInitialState)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const value = useMemo(
    () => ({
      state,
      dispatch,
    }),
    [state],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuoteContext() {
  const context = useContext(QuoteContext)
  if (!context) {
    throw new Error('useQuoteContext must be used inside QuoteProvider')
  }
  return context
}

export function useQuoteState() {
  return useQuoteContext().state
}

export function useQuoteDispatch() {
  return useQuoteContext().dispatch
}
