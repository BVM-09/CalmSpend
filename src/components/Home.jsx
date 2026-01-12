import { useMemo, useState } from 'react'
import { getBucketName, getBucketEmoji } from '../utils/buckets'
import { shouldIntervene, createTransaction } from '../utils/regretLogic'
import { formatINR } from '../utils/currency'
import PauseModal from './PauseModal'
import FeedbackModal from './FeedbackModal'
import './Home.css'

const Home = ({ 
  buckets = {}, 
  transactions, 
  settings,
  onSpend, 
  onTransactionFeedback,
  onAddTransaction,
  onGoProfile
}) => {
  const [showPause, setShowPause] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [pendingTransaction, setPendingTransaction] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [spendAmount, setSpendAmount] = useState('')
  const [formMessage, setFormMessage] = useState('')

  const sortedBuckets = useMemo(() => {
    const order = ['food', 'fun', 'travel', 'emergency']
    if (!buckets) return []
    return order
      .filter((key) => buckets[key] !== undefined)
      .map((key) => [key, buckets[key]])
  }, [buckets])

  const handleSpendClick = (category) => {
    setSelectedCategory(category)
    setSpendAmount('')
    setFormMessage('')
  }

  const handleSpendSubmit = (e) => {
    e.preventDefault()
    const amount = parseFloat(spendAmount)
    if (amount <= 0 || !selectedCategory) return

    if (selectedCategory === 'emergency') {
      setFormMessage('Emergency stays protected for surprises.')
      return
    }

    if (amount > buckets[selectedCategory]) {
      setFormMessage('That is a little more than what is left in this bucket.')
      return
    }
    setFormMessage('')

    const transaction = createTransaction(selectedCategory, amount)
    
    // Check if intervention is needed
    if (settings.interventionsEnabled && shouldIntervene(selectedCategory, amount, transactions)) {
      setPendingTransaction(transaction)
      setShowPause(true)
    } else {
      // Direct spend
      handleConfirmSpend(transaction)
    }
  }

  const handleConfirmSpend = (transaction) => {
    onSpend(transaction.category, transaction.amount)
    onAddTransaction(transaction)
    setPendingTransaction(transaction)
    setShowFeedback(true)
    setSelectedCategory(null)
    setSpendAmount('')
  }

  const handlePauseContinue = () => {
    setShowPause(false)
    handleConfirmSpend(pendingTransaction)
  }

  const handlePauseCancel = () => {
    setShowPause(false)
    setPendingTransaction(null)
    setSelectedCategory(null)
    setSpendAmount('')
  }

  const handleFeedback = (feedback) => {
    if (pendingTransaction) {
      onTransactionFeedback(pendingTransaction.id, feedback)
    }
    setShowFeedback(false)
    setPendingTransaction(null)
  }

  if (!sortedBuckets.length) {
    return (
      <div className="home">
        <div className="home-empty">
          <p>Set up your buckets to begin.</p>
          <button className="soft-link" onClick={onGoProfile}>Go to profile</button>
        </div>
      </div>
    )
  }

  return (
    <div className="home">
      <div className="bucket-grid">
        {sortedBuckets.map(([key, value]) => (
          <div 
            key={key} 
            className={`bucket-card ${key === 'emergency' ? 'bucket-card-locked' : ''}`}
            onClick={() => key !== 'emergency' && handleSpendClick(key)}
          >
            <div className="bucket-card-emoji">{getBucketEmoji(key)}</div>
            <div className="bucket-card-name">{getBucketName(key)}</div>
            <div className="bucket-card-amount">{formatINR(value)}</div>
            {key === 'emergency' && (
              <div className="bucket-card-lock">Locked</div>
            )}
          </div>
        ))}
      </div>

      {selectedCategory && (
        <div className="spend-form-overlay" onClick={() => setSelectedCategory(null)}>
          <form className="spend-form" onClick={(e) => e.stopPropagation()} onSubmit={handleSpendSubmit}>
            <h2 className="spend-form-title">Spending from {getBucketName(selectedCategory)}</h2>
            <div className="spend-form-input-wrapper">
              <span className="spend-form-currency">₹</span>
              <input
                type="number"
                className="spend-form-input"
                value={spendAmount}
                onChange={(e) => setSpendAmount(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0.01"
                max={buckets[selectedCategory] || undefined}
                autoFocus
              />
            </div>
            <div className="spend-form-remaining">
              Remaining: {formatINR(buckets[selectedCategory] || 0)}
            </div>
            {formMessage && (
              <p className="spend-form-message">{formMessage}</p>
            )}
            <div className="spend-form-actions">
              <button 
                type="button"
                className="spend-form-cancel"
                onClick={() => setSelectedCategory(null)}
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="spend-form-submit"
                disabled={!spendAmount || parseFloat(spendAmount) <= 0}
              >
                Continue
              </button>
            </div>
          </form>
        </div>
      )}

      {showPause && (
        <PauseModal
          category={pendingTransaction?.category}
          amount={pendingTransaction?.amount}
          onContinue={handlePauseContinue}
          onCancel={handlePauseCancel}
        />
      )}

      {showFeedback && (
        <FeedbackModal
          onFeedback={handleFeedback}
        />
      )}
    </div>
  )
}

export default Home
