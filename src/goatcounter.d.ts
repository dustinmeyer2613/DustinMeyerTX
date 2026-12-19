export {}

type GoatCounterPath = string | ((path: string) => string | null)

interface GoatCounterCountOptions {
  path?: GoatCounterPath
  title?: string
  referrer?: string
  event?: boolean
  no_session?: boolean
}

interface GoatCounter {
  count: (vars?: GoatCounterCountOptions) => void
  url?: (vars?: GoatCounterCountOptions) => string
  filter?: () => string | false
  bind_events?: () => void
  get_query?: (name: string) => string | undefined
  no_onload?: boolean
  no_events?: boolean
  allow_local?: boolean
  allow_frame?: boolean
  endpoint?: string
  path?: GoatCounterPath
  title?: string
  referrer?: string
  event?: boolean
}

declare global {
  interface Window {
    goatcounter?: GoatCounter
  }
}
