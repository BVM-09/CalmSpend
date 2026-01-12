import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { storage } from './utils/storage'
import Welcome from './components/Welcome'
import AmountInput from './components/AmountInput'
import BucketSplit from './components/BucketSplit'
import Home from './components/Home'
import History from './components/History'
import Profile from './components/Profile'
import NavBar from './components/NavBar'
import './App.css'

const STORAGE_KEYS = {
  MONTHLY_AMOUNT: 'calmspend_monthly_amount',
  BUCKETS: 'calmspend_buckets',
  TRANSACTIONS: 'calmspend_transactions',
  SETTINGS: 'calmspend_settings',
  ONBOARDED: 'calmspend_onboarded'
}

const DEFAULT_SETTINGS = {
  interventionsEnabled: true,
  displayName: 'You'
}

const AppShell = ({
  buckets,
  monthlyAmount,
  transactions,
  settings,
  onSpend,
  onAddTransaction,
  onFeedback,
  onSettingsChange,
  onProfileSave
}) => {
  const location = useLocation()
  const navigate = useNavigate()

  const activeKey = useMemo(() => {
    if (location.pathname.startsWith('/history')) return 'history'
    if (location.pathname.startsWith('/profile')) return 'profile'
    return 'home'
  }, [location.pathname])

  const handleNavigate = (key) => {
    if (key === 'home') {
      navigate('/')
    } else {
      navigate(`/${key}`)
    }
  }

  return (
    <div className="app-shell">
      <NavBar
        active={activeKey}
        onNavigate={handleNavigate}
        displayName={settings.displayName}
      />
      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                buckets={buckets}
                transactions={transactions}
                settings={settings}
                onSpend={onSpend}
                onAddTransaction={onAddTransaction}
                onTransactionFeedback={onFeedback}
                onGoProfile={() => handleNavigate('profile')}
              />
            }
          />
          <Route
            path="/history"
            element={
              <History
                transactions={transactions}
              />
            }
          />
          <Route
            path="/profile"
            element={
              <Profile
                settings={settings}
                monthlyAmount={monthlyAmount}
                buckets={buckets}
                onSave={onProfileSave}
                onSettingsChange={onSettingsChange}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  const [stage, setStage] = useState('loading')
  const [monthlyAmount, setMonthlyAmount] = useState(null)
  const [buckets, setBuckets] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)

  useEffect(() => {
    const savedAmountRaw = storage.get(STORAGE_KEYS.MONTHLY_AMOUNT)
    const parsedAmount = savedAmountRaw !== null && savedAmountRaw !== undefined
      ? Number(savedAmountRaw)
      : null
    const savedAmount = Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : null
    const savedBucketsRaw = storage.get(STORAGE_KEYS.BUCKETS)
    const savedBuckets = savedBucketsRaw
      ? Object.keys(savedBucketsRaw).reduce((acc, key) => {
          acc[key] = Number(savedBucketsRaw[key]) || 0
          return acc
        }, {})
      : null
    const savedTransactions = storage.get(STORAGE_KEYS.TRANSACTIONS, [])
    const savedSettings = {
      ...DEFAULT_SETTINGS,
      ...storage.get(STORAGE_KEYS.SETTINGS, {})
    }
    const onboarded = storage.get(STORAGE_KEYS.ONBOARDED, false)

    setMonthlyAmount(savedAmount || null)
    setBuckets(savedBuckets || null)
    setTransactions(savedTransactions)
    setSettings(savedSettings)

    if (onboarded && savedAmount && savedBuckets) {
      setStage('app')
    } else if (savedAmount) {
      setStage('split')
    } else {
      setStage('welcome')
    }
  }, [])

  const handleAmountSubmit = (amount) => {
    setMonthlyAmount(amount)
    storage.set(STORAGE_KEYS.MONTHLY_AMOUNT, amount)
    setStage('split')
  }

  const handleBucketConfirm = (updatedBuckets) => {
    setBuckets(updatedBuckets)
    storage.set(STORAGE_KEYS.BUCKETS, updatedBuckets)
    storage.set(STORAGE_KEYS.ONBOARDED, true)
    setStage('app')
  }

  const handleSpend = (category, amount) => {
    if (!buckets) return
    const updated = { ...buckets, [category]: Math.max(0, buckets[category] - amount) }
    setBuckets(updated)
    storage.set(STORAGE_KEYS.BUCKETS, updated)
  }

  const handleAddTransaction = (transaction) => {
    const updatedTransactions = [...transactions, transaction]
    setTransactions(updatedTransactions)
    storage.set(STORAGE_KEYS.TRANSACTIONS, updatedTransactions)
  }

  const handleTransactionFeedback = (transactionId, feedback) => {
    const updatedTransactions = transactions.map((t) =>
      t.id === transactionId ? { ...t, feedback } : t
    )
    setTransactions(updatedTransactions)
    storage.set(STORAGE_KEYS.TRANSACTIONS, updatedTransactions)
  }

  const handleSettingsChange = (nextSettings) => {
    const merged = { ...settings, ...nextSettings }
    setSettings(merged)
    storage.set(STORAGE_KEYS.SETTINGS, merged)
  }

  const handleProfileSave = ({ displayName, monthlyAmount: amount, buckets: updatedBuckets }) => {
    handleSettingsChange({ displayName })
    if (amount) {
      setMonthlyAmount(amount)
      storage.set(STORAGE_KEYS.MONTHLY_AMOUNT, amount)
    }
    if (updatedBuckets) {
      setBuckets(updatedBuckets)
      storage.set(STORAGE_KEYS.BUCKETS, updatedBuckets)
    }
    storage.set(STORAGE_KEYS.ONBOARDED, true)
  }

  if (stage === 'loading') {
    return <div className="app app-loading">...</div>
  }

  if (stage === 'welcome') {
    return (
      <div className="app">
        <Welcome onContinue={() => setStage('amount')} />
      </div>
    )
  }

  if (stage === 'amount') {
    return (
      <div className="app">
        <AmountInput
          onSubmit={handleAmountSubmit}
          initialAmount={monthlyAmount}
          onBack={() => setStage('welcome')}
        />
      </div>
    )
  }

  if (stage === 'split') {
    return (
      <div className="app">
        <BucketSplit
          monthlyAmount={monthlyAmount}
          initialBuckets={buckets}
          onConfirm={handleBucketConfirm}
          onBack={() => setStage('amount')}
        />
      </div>
    )
  }

  if (!monthlyAmount || !buckets) {
    return (
      <div className="app app-loading">
        <p className="soft-text">We need a monthly amount and buckets to continue.</p>
        <button className="soft-link" onClick={() => setStage('amount')}>Start over</button>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <AppShell
        buckets={buckets}
        monthlyAmount={monthlyAmount}
        transactions={transactions}
        settings={settings}
        onSpend={handleSpend}
        onAddTransaction={handleAddTransaction}
        onFeedback={handleTransactionFeedback}
        onSettingsChange={handleSettingsChange}
        onProfileSave={handleProfileSave}
      />
    </BrowserRouter>
  )
}

export default App
