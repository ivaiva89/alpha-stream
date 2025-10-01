declare global {
  type SignInFormData = {
    email: string
    password: string
  }

  type SignUpFormData = {
    fullName: string
    email: string
    password: string
    country: string
    investmentGoals: string
    riskTolerance: string
    preferredIndustry: string
  }

  type FormInputProps = {
    name: string
    label: string
    placeholder: string
    type?: string
    register: UseFormRegister
    error?: FieldError
    validation?: RegisterOptions
    disabled?: boolean
    value?: string
  }

  type Option = {
    value: string
    label: string
  }

  type SelectFieldProps = {
    name: string
    label: string
    placeholder: string
    options: readonly Option[]
    control: Control
    error?: FieldError
    required?: boolean
  }

  type FooterLinkProps = {
    text: string
    linkText: string
    href: string
  }

  type WelcomeEmailData = {
    email: string
    name: string
    intro: string
  }

  type User = {
    id: string
    name: string
    email: string
  }

  type Stock = {
    symbol: string
    name: string
    exchange: string
    type: string
  }

  type StockWithWatchlistStatus = Stock & {
    isInWatchlist: boolean
  }

  type FinnhubSearchResult = {
    symbol: string
    description: string
    displaySymbol?: string
    type: string
  }

  type FinnhubSearchResponse = {
    count: number
    result: FinnhubSearchResult[]
  }

  type QuoteData = {
    c?: number
    dp?: number
  }

  type ProfileData = {
    name?: string
    marketCapitalization?: number
  }

  type FinancialsData = {
    metric?: { [key: string]: number }
  }

  type StockWithData = {
    userId: string
    symbol: string
    company: string
    addedAt: Date
    currentPrice?: number
    changePercent?: number
    priceFormatted?: string
    changeFormatted?: string
    marketCap?: string
    peRatio?: string
  }

  type MarketNewsArticle = {
    id: number
    headline: string
    summary: string
    source: string
    url: string
    datetime: number
    category: string
    related: string
    image?: string
  }

  type RawNewsArticle = {
    id: number
    headline?: string
    summary?: string
    source?: string
    url?: string
    datetime?: number
    image?: string
    category?: string
    related?: string
  }

  type Alert = {
    id: string
    symbol: string
    company: string
    alertName: string
    currentPrice: number
    alertType: 'upper' | 'lower'
    threshold: number
    changePercent?: number
  }
}

export {}
