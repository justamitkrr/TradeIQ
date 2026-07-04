import { useEffect, useState } from 'react'
import './App.css'

const defaultAuthForm = {
  fullName: '',
  email: '',
  password: '',
}

const defaultTradeForm = {
  symbol: 'AAPL',
  quantity: '1',
  action: 'buy',
}

const symbols = ['AAPL', 'NVDA', 'TSLA', 'MSFT', 'AMD', 'TCS', 'RELIANCE', 'INFY', 'HDFCBANK']

const stockCatalog = [
  {
    symbol: 'AAPL',
    company: 'Apple Inc.',
    sector: 'Technology',
    industry: 'Consumer Electronics',
    price: 192.4,
    change: 1.82,
    open: 189.6,
    high: 193.2,
    low: 188.7,
    previousClose: 188.9,
    marketCap: '3.03T',
    pe: 31.4,
    pb: 46.7,
    eps: 6.13,
    dividendYield: '0.53%',
    faceValue: 1.0,
    bookValue: 4.12,
    weekHigh: 198.23,
    weekLow: 164.08,
    volume: '48.2M',
    deliveryPercent: 52.1,
    circuitLimit: '5%',
    candles: [
      { open: 188.6, high: 190.2, low: 187.8, close: 189.1 },
      { open: 189.1, high: 191.4, low: 188.3, close: 191.0 },
      { open: 191.0, high: 192.1, low: 189.9, close: 190.5 },
      { open: 190.5, high: 193.2, low: 190.1, close: 192.7 },
      { open: 192.7, high: 193.2, low: 191.7, close: 192.4 },
    ],
  },
  {
    symbol: 'TSLA',
    company: 'Tesla Inc.',
    sector: 'Automotive',
    industry: 'Electric Vehicles',
    price: 246.1,
    change: -2.34,
    open: 251.2,
    high: 252.4,
    low: 243.5,
    previousClose: 252.1,
    marketCap: '0.78T',
    pe: 63.1,
    pb: 10.7,
    eps: 3.9,
    dividendYield: '0.0%',
    faceValue: 1.0,
    bookValue: 22.96,
    weekHigh: 271.0,
    weekLow: 138.8,
    volume: '82.4M',
    deliveryPercent: 41.7,
    circuitLimit: '5%',
    candles: [
      { open: 247.4, high: 250.2, low: 245.1, close: 248.1 },
      { open: 248.1, high: 250.8, low: 246.4, close: 249.4 },
      { open: 249.4, high: 251.8, low: 245.5, close: 246.0 },
      { open: 246.0, high: 248.8, low: 243.8, close: 244.3 },
      { open: 244.3, high: 246.9, low: 243.5, close: 246.1 },
    ],
  },
  {
    symbol: 'NVDA',
    company: 'NVIDIA Corp.',
    sector: 'Technology',
    industry: 'Semiconductors',
    price: 118.9,
    change: 3.17,
    open: 114.7,
    high: 120.2,
    low: 113.8,
    previousClose: 115.2,
    marketCap: '2.91T',
    pe: 49.9,
    pb: 43.4,
    eps: 2.38,
    dividendYield: '0.03%',
    faceValue: 0.01,
    bookValue: 2.74,
    weekHigh: 126.8,
    weekLow: 75.6,
    volume: '65.5M',
    deliveryPercent: 58.6,
    circuitLimit: '5%',
    candles: [
      { open: 114.2, high: 115.7, low: 113.2, close: 114.8 },
      { open: 114.8, high: 116.9, low: 114.1, close: 115.9 },
      { open: 115.9, high: 117.2, low: 114.5, close: 116.8 },
      { open: 116.8, high: 119.8, low: 116.1, close: 118.7 },
      { open: 118.7, high: 120.2, low: 117.3, close: 118.9 },
    ],
  },
  {
    symbol: 'MSFT',
    company: 'Microsoft Corp.',
    sector: 'Technology',
    industry: 'Software',
    price: 410.7,
    change: 0.78,
    open: 407.4,
    high: 412.8,
    low: 406.7,
    previousClose: 407.5,
    marketCap: '3.05T',
    pe: 34.7,
    pb: 11.8,
    eps: 11.82,
    dividendYield: '0.72%',
    faceValue: 0.01,
    bookValue: 34.8,
    weekHigh: 420.5,
    weekLow: 353.2,
    volume: '26.8M',
    deliveryPercent: 46.2,
    circuitLimit: '5%',
    candles: [
      { open: 406.3, high: 410.1, low: 404.9, close: 408.7 },
      { open: 408.7, high: 411.7, low: 407.2, close: 410.1 },
      { open: 410.1, high: 412.4, low: 408.2, close: 411.6 },
      { open: 411.6, high: 412.8, low: 409.1, close: 410.4 },
      { open: 410.4, high: 412.8, low: 408.7, close: 410.7 },
    ],
  },
  {
    symbol: 'TCS',
    company: 'Tata Consultancy Services',
    sector: 'IT',
    industry: 'IT Services',
    price: 3834.2,
    change: 1.12,
    open: 3792.5,
    high: 3850.0,
    low: 3785.0,
    previousClose: 3790.0,
    marketCap: '14.8T',
    pe: 31.2,
    pb: 8.6,
    eps: 122.8,
    dividendYield: '1.4%',
    faceValue: 1.0,
    bookValue: 445.0,
    weekHigh: 3920.0,
    weekLow: 3368.0,
    volume: '4.2M',
    deliveryPercent: 54.2,
    circuitLimit: '5%',
    candles: [
      { open: 3790.0, high: 3815.0, low: 3780.0, close: 3804.0 },
      { open: 3804.0, high: 3830.0, low: 3798.0, close: 3820.0 },
      { open: 3820.0, high: 3845.0, low: 3810.0, close: 3832.0 },
      { open: 3832.0, high: 3850.0, low: 3812.0, close: 3842.0 },
      { open: 3842.0, high: 3850.0, low: 3825.0, close: 3834.2 },
    ],
  },
  {
    symbol: 'RELIANCE',
    company: 'Reliance Industries',
    sector: 'Energy',
    industry: 'Conglomerate',
    price: 1294.8,
    change: -0.42,
    open: 1300.0,
    high: 1306.4,
    low: 1288.0,
    previousClose: 1300.2,
    marketCap: '17.4T',
    pe: 24.5,
    pb: 2.8,
    eps: 52.8,
    dividendYield: '0.8%',
    faceValue: 10.0,
    bookValue: 462.0,
    weekHigh: 1360.0,
    weekLow: 1188.0,
    volume: '5.8M',
    deliveryPercent: 47.8,
    circuitLimit: '5%',
    candles: [
      { open: 1292.0, high: 1301.0, low: 1288.0, close: 1294.2 },
      { open: 1294.2, high: 1303.0, low: 1290.0, close: 1297.8 },
      { open: 1297.8, high: 1304.6, low: 1291.0, close: 1295.1 },
      { open: 1295.1, high: 1306.4, low: 1290.0, close: 1293.7 },
      { open: 1293.7, high: 1306.4, low: 1288.0, close: 1294.8 },
    ],
  },
]

const initialWatchlists = [
  { id: 'long-term', name: 'Long Term', color: '#8bffdc', symbols: ['AAPL', 'MSFT', 'RELIANCE'] },
  { id: 'swing', name: 'Swing', color: '#6da8ff', symbols: ['TSLA', 'NVDA', 'TCS'] },
  { id: 'intraday', name: 'Intraday', color: '#ff9aa3', symbols: ['AAPL', 'TCS', 'INFY'] },
]

function loadStoredUser() {
  if (typeof window === 'undefined') {
    return null
  }
  const saved = window.localStorage.getItem('tradeiq-user')
  return saved ? JSON.parse(saved) : null
}

function loadStoredTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  return window.localStorage.getItem('tradeiq-theme') || 'dark'
}

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

function formatPercent(value) {
  return `${Number(value || 0) >= 0 ? '+' : ''}${Number(value || 0).toFixed(2)}%`
}

function App() {
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState(defaultAuthForm)
  const [tradeForm, setTradeForm] = useState(defaultTradeForm)
  const [user, setUser] = useState(loadStoredUser)
  const [portfolio, setPortfolio] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [market, setMarket] = useState({ symbol: 'AAPL', price: 0, change: 0, volume: '1.8M' })
  const [history, setHistory] = useState([])
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [tradeLoading, setTradeLoading] = useState(false)
  const [theme, setTheme] = useState(loadStoredTheme)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL')
  const [chartType, setChartType] = useState('line')
  const [timeframe, setTimeframe] = useState('1D')
  const [watchlists, setWatchlists] = useState(initialWatchlists)
  const [activeWatchlistId, setActiveWatchlistId] = useState('long-term')
  const [watchlistNote, setWatchlistNote] = useState('Momentum setup with strong relative strength.')

  const selectedStock = stockCatalog.find((stock) => stock.symbol === selectedSymbol) || stockCatalog[0]
  const selectedHolding = portfolio?.holdings?.find((item) => item.symbol === selectedSymbol)
  const quantityValue = Number(tradeForm.quantity || 0)
  const estimatedTotal = Number(market.price || 0) * quantityValue
  const cashBalance = portfolio?.cash ?? user?.cashBalance ?? 5000
  const projectedCash = tradeForm.action === 'buy' ? cashBalance - estimatedTotal : cashBalance + estimatedTotal
  const projectedShares = Math.max(0, (selectedHolding?.quantity ?? 0) + (tradeForm.action === 'buy' ? quantityValue : -quantityValue))
  const activeWatchlist = watchlists.find((group) => group.id === activeWatchlistId) || watchlists[0]
  const filteredStocks = stockCatalog.filter((stock) => {
    const query = searchQuery.toLowerCase()
    if (!query) {
      return true
    }
    return [stock.company, stock.symbol, stock.sector, stock.industry].some((value) => value.toLowerCase().includes(query))
  })

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.dataset.theme = theme
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('tradeiq-theme', theme)
    }
  }, [theme])

  useEffect(() => {
    if (user) {
      window.localStorage.setItem('tradeiq-user', JSON.stringify(user))
      refreshDashboard(user.email, tradeForm.symbol)
    } else {
      window.localStorage.removeItem('tradeiq-user')
    }
  }, [user, tradeForm.symbol])

  useEffect(() => {
    if (!user) {
      return undefined
    }
    const timer = window.setInterval(() => {
      refreshDashboard(user.email, tradeForm.symbol)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [user, tradeForm.symbol])

  const refreshDashboard = async (email, symbol = tradeForm.symbol || 'AAPL') => {
    try {
      const [portfolioRes, quoteRes, historyRes, transactionsRes] = await Promise.all([
        fetch(`http://localhost:8000/portfolio/${encodeURIComponent(email)}`),
        fetch(`http://localhost:8000/market/quote?symbol=${symbol}`),
        fetch(`http://localhost:8000/market/history?symbol=${symbol}`),
        fetch(`http://localhost:8000/portfolio/transactions/${encodeURIComponent(email)}`),
      ])
      const portfolioData = await portfolioRes.json()
      const quoteData = await quoteRes.json()
      const historyData = await historyRes.json()
      const transactionsData = await transactionsRes.json()
      setPortfolio(portfolioData)
      setMarket(quoteData)
      setHistory(historyData.history)
      setTransactions(transactionsData.transactions || [])
    } catch (error) {
      console.error(error)
    }
  }

  const handleAuthChange = (event) => {
    const { name, value } = event.target
    setAuthForm((current) => ({ ...current, [name]: value }))
  }

  const handleTradeChange = (event) => {
    const { name, value } = event.target
    setTradeForm((current) => ({ ...current, [name]: value }))
  }

  const handleAuthSubmit = async (event) => {
    event.preventDefault()
    setIsLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch(`http://localhost:8000/auth/${authMode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: authForm.fullName,
          email: authForm.email,
          password: authForm.password,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.detail || 'Unable to authenticate.')
      }
      setUser(data.user)
      setAuthForm(defaultAuthForm)
      setStatus({
        type: 'success',
        message: authMode === 'login' ? `Welcome back, ${data.user.fullName}!` : `Your account is ready, ${data.user.fullName}.`,
      })
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Authentication failed.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleTradeSubmit = async (event) => {
    event.preventDefault()
    if (!user) {
      return
    }
    setTradeLoading(true)
    try {
      const response = await fetch('http://localhost:8000/portfolio/trade', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          symbol: tradeForm.symbol,
          quantity: Number(tradeForm.quantity),
          action: tradeForm.action,
        }),
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.detail || 'Trade failed.')
      }
      setTradeForm((current) => ({ ...current, quantity: '1' }))
      setPortfolio(data.portfolio)
      setTransactions(data.transactions || [])
      if (data.summary) {
        setMarket((current) => ({ ...current, price: data.summary.currentPrice, symbol: data.summary.symbol }))
      }
      await refreshDashboard(user.email, tradeForm.symbol)
      setStatus({ type: 'success', message: data.message })
    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Trade failed.' })
    } finally {
      setTradeLoading(false)
    }
  }

  const handleLogout = () => {
    setUser(null)
    setPortfolio(null)
    setTransactions([])
    setStatus({ type: 'info', message: 'Signed out. You can return anytime.' })
  }

  const addCurrentToWatchlist = () => {
    setWatchlists((current) =>
      current.map((group) => (group.id === activeWatchlistId ? { ...group, symbols: group.symbols.includes(selectedSymbol) ? group.symbols : [...group.symbols, selectedSymbol] } : group)),
    )
  }

  const chartPoints = selectedStock.candles.length
    ? selectedStock.candles
        .map((candle, index) => {
          const x = 16 + index * 46
          const y = 120 - ((candle.close - Math.min(...selectedStock.candles.map((item) => item.low))) / (Math.max(...selectedStock.candles.map((item) => item.high)) - Math.min(...selectedStock.candles.map((item) => item.low)) || 1)) * 90
          return `${x},${y}`
        })
        .join(' ')
    : ''

  const alerts = [
    {
      title: `${market.symbol} ${market.change >= 0 ? 'is gaining momentum' : 'needs a closer watch'}`,
      detail: `${market.change >= 0 ? '+' : ''}${market.change}% today`,
    },
    {
      title: 'Wallet balance ready',
      detail: formatMoney(portfolio?.cash ?? user?.cashBalance ?? 5000),
    },
    {
      title: `${transactions.length} recent transactions`,
      detail: 'Buy and sell activity stays in sync with your wallet.',
    },
  ]

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">T</div>
          <div>
            <h2>TradeIQ</h2>
            <p>AI-powered trading workspace</p>
          </div>
        </div>
        <nav className="topnav">
          <a href="#overview">Overview</a>
          <a href="#market">Markets</a>
          <a href="#trade-panel">Trade</a>
          <a href="#portfolio">Portfolio</a>
        </nav>
        <div className="topbar-actions">
          <div className="alert-chip">
            <span className="dot" />
            {market.symbol} • {market.change >= 0 ? '+' : ''}{market.change}%
          </div>
          <button type="button" className="theme-toggle" onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <a className="ghost-btn" href={user ? '#overview' : '#auth-panel'}>
            {user ? 'Open dashboard' : 'Open app'}
          </a>
        </div>
      </header>

      <main className="hero-grid">
        <section className="hero-copy">
          <p className="eyebrow">Built for modern traders</p>
          <h1>Turn market signals into confident moves.</h1>
          <p className="description">
            Track live opportunities, explore stock details, and place trades from one focused workspace.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href={user ? '#overview' : '#auth-panel'}>
              {user ? 'Go to dashboard' : 'Start trading'}
            </a>
            <a className="secondary-btn" href="#market">
              Explore markets
            </a>
          </div>
          <ul className="feature-list">
            <li>Search stocks</li>
            <li>Watchlists</li>
            <li>AI-style insights</li>
          </ul>
        </section>

        <section className="auth-card" id="auth-panel">
          <div className="card-header">
            <div>
              <p className="eyebrow">Secure access</p>
              <h3>{user ? 'Welcome back' : authMode === 'login' ? 'Sign in' : 'Create account'}</h3>
            </div>
            {!user && (
              <div className="toggle-row">
                <button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>
                  Login
                </button>
                <button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => setAuthMode('register')}>
                  Register
                </button>
              </div>
            )}
          </div>
          {status.message ? <div className={`status ${status.type}`}>{status.message}</div> : null}

          {!user ? (
            <form onSubmit={handleAuthSubmit} className="auth-form">
              {authMode === 'register' && (
                <label>
                  Full name
                  <input name="fullName" value={authForm.fullName} onChange={handleAuthChange} placeholder="Alex Morgan" required />
                </label>
              )}
              <label>
                Email
                <input name="email" type="email" value={authForm.email} onChange={handleAuthChange} placeholder="you@example.com" required />
              </label>
              <label>
                Password
                <input name="password" type="password" value={authForm.password} onChange={handleAuthChange} placeholder="At least 6 characters" required />
              </label>
              <button className="primary-btn full" type="submit" disabled={isLoading}>
                {isLoading ? 'Working...' : authMode === 'login' ? 'Sign in' : 'Create account'}
              </button>
              <p className="helper-text">Your account now lives in a real SQLite database.</p>
            </form>
          ) : (
            <div className="dashboard-preview">
              <div className="welcome-card">
                <p className="eyebrow">Trading profile</p>
                <h3>{user.fullName}</h3>
                <p>{user.email}</p>
                <span className="pill">{user.plan} Plan</span>
              </div>
              <div className="mini-stats">
                <div>
                  <strong>{formatMoney(portfolio?.totalValue ?? 0)}</strong>
                  <span>Portfolio value</span>
                </div>
                <div>
                  <strong>{market.change >= 0 ? '+' : ''}{market.change}%</strong>
                  <span>Live move</span>
                </div>
              </div>
              <button className="ghost-btn full" onClick={handleLogout} type="button">
                Sign out
              </button>
            </div>
          )}
        </section>
      </main>

      <section className="stats-strip">
        <div>
          <strong>Market Open</strong>
          <span>Real-time quotes</span>
        </div>
        <div>
          <strong>AI Insight</strong>
          <span>Momentum and sentiment view</span>
        </div>
        <div>
          <strong>{formatMoney(portfolio?.cash ?? user?.cashBalance ?? 5000)}</strong>
          <span>Available cash</span>
        </div>
      </section>

      {user && (
        <>
          <section className="dashboard-grid" id="overview">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Live chart</p>
                  <h3>{market.symbol} • {formatMoney(market.price)}</h3>
                </div>
                <span className={`status-pill ${market.change >= 0 ? 'positive' : 'negative'}`}>
                  {market.change >= 0 ? '+' : ''}{market.change}%
                </span>
              </div>
              <svg viewBox="0 0 260 140" className="chart" role="img" aria-label="Live stock chart">
                <line x1="12" y1="120" x2="248" y2="120" className="grid-line" />
                <line x1="12" y1="80" x2="248" y2="80" className="grid-line" />
                <line x1="12" y1="40" x2="248" y2="40" className="grid-line" />
                <polyline points={chartPoints} className="line" />
              </svg>
              <div className="chart-footer">
                <span>Volume {market.volume}</span>
                <span>Refreshing every 6s</span>
              </div>
            </article>

            <article className="panel trade-panel" id="trade-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Trade</p>
                  <h3>Place an order</h3>
                </div>
              </div>
              <form className="trade-form" onSubmit={handleTradeSubmit}>
                <label>
                  Symbol
                  <select name="symbol" value={tradeForm.symbol} onChange={handleTradeChange}>
                    {symbols.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Quantity
                  <input name="quantity" type="number" min="1" value={tradeForm.quantity} onChange={handleTradeChange} required />
                </label>
                <label>
                  Side
                  <select name="action" value={tradeForm.action} onChange={handleTradeChange}>
                    <option value="buy">Buy</option>
                    <option value="sell">Sell</option>
                  </select>
                </label>
                <div className="trade-preview">
                  <div className="preview-row">
                    <span>Current price</span>
                    <strong>{formatMoney(market.price)}</strong>
                  </div>
                  <div className="preview-row">
                    <span>Estimated total</span>
                    <strong>{formatMoney(estimatedTotal)}</strong>
                  </div>
                  <div className="preview-row">
                    <span>{tradeForm.action === 'buy' ? 'Projected cash' : 'Projected cash after sale'}</span>
                    <strong>{formatMoney(projectedCash)}</strong>
                  </div>
                  <div className="preview-row">
                    <span>{tradeForm.action === 'buy' ? 'Projected shares' : 'Remaining shares'}</span>
                    <strong>{projectedShares.toFixed(2)}</strong>
                  </div>
                </div>
                <p className="helper-text">
                  {tradeForm.action === 'buy'
                    ? `You can spend up to ${formatMoney(cashBalance)} on this order.`
                    : `You currently hold ${selectedHolding?.quantity ?? 0} shares of ${selectedSymbol}.`}
                </p>
                <button className="primary-btn full" type="submit" disabled={tradeLoading || quantityValue <= 0}>
                  {tradeLoading ? 'Placing order...' : `${tradeForm.action === 'buy' ? 'Buy' : 'Sell'} ${tradeForm.symbol}`}
                </button>
              </form>
            </article>
          </section>

          <section className="market-shell" id="market">
            <article className="panel search-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Search stocks</p>
                  <h3>Find companies by name, symbol, sector or industry</h3>
                </div>
              </div>
              <input
                className="search-input"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Try AAPL, TCS, Technology, Consumer Electronics"
              />
              <div className="search-results">
                {filteredStocks.map((stock) => (
                  <button key={stock.symbol} type="button" className={`search-item ${selectedSymbol === stock.symbol ? 'active' : ''}`} onClick={() => setSelectedSymbol(stock.symbol)}>
                    <div>
                      <strong>{stock.symbol}</strong>
                      <p>{stock.company}</p>
                    </div>
                    <span className={stock.change >= 0 ? 'positive' : 'negative'}>{formatPercent(stock.change)}</span>
                  </button>
                ))}
              </div>
            </article>

            <article className="panel detail-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Stock details</p>
                  <h3>{selectedStock.company} • {selectedStock.symbol}</h3>
                </div>
                <div className="chart-controls">
                  {['1m', '5m', '1D', '1W'].map((item) => (
                    <button key={item} type="button" className={timeframe === item ? 'active' : ''} onClick={() => setTimeframe(item)}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="stock-summary">
                <div>
                  <p className="eyebrow">Live price</p>
                  <h2>{formatMoney(selectedStock.price)}</h2>
                  <span className={selectedStock.change >= 0 ? 'positive' : 'negative'}>{formatPercent(selectedStock.change)}</span>
                </div>
                <div className="insight-pill">
                  <strong>AI prediction</strong>
                  <span>Bullish • 82% confidence</span>
                  <p>RSI oversold, MACD bullish, strong delivery volume.</p>
                </div>
              </div>
              <div className="chart-controls chart-types">
                {['line', 'area', 'candle'].map((mode) => (
                  <button key={mode} type="button" className={chartType === mode ? 'active' : ''} onClick={() => setChartType(mode)}>
                    {mode === 'candle' ? 'Candlestick' : mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </button>
                ))}
              </div>
              <svg viewBox="0 0 260 140" className="chart" role="img" aria-label="Selected stock chart">
                <line x1="12" y1="120" x2="248" y2="120" className="grid-line" />
                <line x1="12" y1="80" x2="248" y2="80" className="grid-line" />
                <line x1="12" y1="40" x2="248" y2="40" className="grid-line" />
                {chartType === 'area' ? (
                  <path d={`M ${chartPoints.split(' ').join(' L ')} L 248,120 L 16,120 Z`} className="area" />
                ) : null}
                {chartType !== 'candle' ? <polyline points={chartPoints} className="line" /> : null}
                {chartType === 'candle' ? selectedStock.candles.map((candle, index) => {
                  const x = 24 + index * 46
                  const max = Math.max(...selectedStock.candles.map((item) => item.high))
                  const min = Math.min(...selectedStock.candles.map((item) => item.low))
                  const openY = 120 - ((candle.open - min) / (max - min || 1)) * 90
                  const closeY = 120 - ((candle.close - min) / (max - min || 1)) * 90
                  const highY = 120 - ((candle.high - min) / (max - min || 1)) * 90
                  const lowY = 120 - ((candle.low - min) / (max - min || 1)) * 90
                  return (
                    <g key={`${candle.open}-${index}`}>
                      <line x1={x} y1={highY} x2={x} y2={lowY} className="candle-stick" />
                      <rect x={x - 8} y={Math.min(openY, closeY)} width="16" height={Math.max(4, Math.abs(closeY - openY))} rx="3" className="candle-body" />
                    </g>
                  )
                }) : null}
              </svg>
              <div className="metric-grid">
                <div><span>Open</span><strong>{formatMoney(selectedStock.open)}</strong></div>
                <div><span>High</span><strong>{formatMoney(selectedStock.high)}</strong></div>
                <div><span>Low</span><strong>{formatMoney(selectedStock.low)}</strong></div>
                <div><span>Prev Close</span><strong>{formatMoney(selectedStock.previousClose)}</strong></div>
                <div><span>Market Cap</span><strong>{selectedStock.marketCap}</strong></div>
                <div><span>PE</span><strong>{selectedStock.pe}</strong></div>
                <div><span>PB</span><strong>{selectedStock.pb}</strong></div>
                <div><span>Volume</span><strong>{selectedStock.volume}</strong></div>
              </div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Watchlist</p>
                  <h3>Create a focused market view</h3>
                </div>
                <button type="button" className="ghost-btn" onClick={addCurrentToWatchlist}>Add current</button>
              </div>
              <div className="watchlist-tabs">
                {watchlists.map((group) => (
                  <button key={group.id} type="button" className={group.id === activeWatchlistId ? 'active' : ''} onClick={() => setActiveWatchlistId(group.id)}>
                    {group.name}
                  </button>
                ))}
              </div>
              <div className="holdings-list">
                {activeWatchlist.symbols.map((symbol) => {
                  const stock = stockCatalog.find((item) => item.symbol === symbol)
                  if (!stock) {
                    return null
                  }
                  return (
                    <div className="watch-item" key={symbol}>
                      <div>
                        <strong>{stock.symbol}</strong>
                        <p>{stock.company}</p>
                      </div>
                      <div className="holding-meta">
                        <span>{formatMoney(stock.price)}</span>
                        <strong className={stock.change >= 0 ? 'positive' : 'negative'}>{formatPercent(stock.change)}</strong>
                      </div>
                    </div>
                  )
                })}
              </div>
              <textarea className="watch-note" value={watchlistNote} onChange={(event) => setWatchlistNote(event.target.value)} />
            </article>

            <article className="panel" id="alerts">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Signals</p>
                  <h3>Market alerts</h3>
                </div>
              </div>
              <ul className="alerts-list">
                {alerts.map((alert) => (
                  <li key={alert.title}>
                    <strong>{alert.title}</strong>
                    <span>{alert.detail}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Portfolio</p>
                  <h3>Your holdings</h3>
                </div>
              </div>
              <div className="holdings-list">
                {portfolio?.holdings?.map((holding) => (
                  <div className="watch-item" key={holding.symbol}>
                    <div>
                      <strong>{holding.symbol}</strong>
                      <p>{holding.quantity} shares • Avg {formatMoney(holding.avgPrice)}</p>
                    </div>
                    <div className="holding-meta">
                      <span>{formatMoney(holding.marketValue)}</span>
                      <strong className={holding.change >= 0 ? 'positive' : 'negative'}>{holding.change >= 0 ? '+' : ''}{holding.change}%</strong>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="content-grid" id="portfolio">
            <article className="panel transaction-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Wallet</p>
                  <h3>Transaction history</h3>
                </div>
              </div>
              <div className="transaction-list">
                {transactions.length ? (
                  transactions.map((transaction) => (
                    <div className="transaction-item" key={transaction.id}>
                      <div>
                        <strong>{transaction.symbol}</strong>
                        <p>{transaction.action.toUpperCase()} • {transaction.quantity} shares</p>
                      </div>
                      <div className="holding-meta">
                        <span>{formatMoney(transaction.totalValue)}</span>
                        <strong className={transaction.action === 'buy' ? 'negative' : 'positive'}>{transaction.action === 'buy' ? 'Bought' : 'Sold'}</strong>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="empty-state">Your latest buys and sells will appear here.</p>
                )}
              </div>
            </article>
            <article className="panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">Market pulse</p>
                  <h3>News and calendar</h3>
                </div>
              </div>
              <ul className="alerts-list">
                <li><strong>RBI policy watch</strong><span>Inflation and liquidity remain in focus.</span></li>
                <li><strong>IPO calendar</strong><span>Upcoming listings and anchor allocations.</span></li>
                <li><strong>Economic calendar</strong><span>Manufacturing, CPI and PMI updates are due this week.</span></li>
              </ul>
            </article>
          </section>
        </>
      )}
    </div>
  )
}

export default App
