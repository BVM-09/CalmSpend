import { useState } from 'react'
import './AmountInput.css'

const AmountInput = ({ onSubmit, initialAmount, onBack }) => {
  const [amount, setAmount] = useState(initialAmount || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    const numAmount = parseInt(amount)
    if (numAmount > 0) {
      onSubmit(numAmount)
    }
  }

  return (
    <div className="amount-input">
      <div className="amount-content">
        <h1 className="amount-title">Monthly amount</h1>
        <p className="amount-description">
          Enter your monthly budget or savings amount
        </p>
        <form onSubmit={handleSubmit} className="amount-form">
          <div className="amount-input-wrapper">
            <span className="amount-currency">₹</span>
            <input
              type="number"
              className="amount-field"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              min="1"
              autoFocus
            />
          </div>
          <div className="amount-actions">
            {onBack && (
              <button
                type="button"
                className="amount-secondary"
                onClick={onBack}
              >
                ← Back
              </button>
            )}
            <button 
              type="submit" 
              className="amount-button"
              disabled={!amount || parseInt(amount) <= 0}
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AmountInput
