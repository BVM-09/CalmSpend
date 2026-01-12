import { useEffect, useMemo, useState } from 'react'
import { calculateBuckets, getBucketName, getBucketEmoji } from '../utils/buckets'
import { formatINR } from '../utils/currency'
import './BucketSplit.css'

const editableKeys = ['food', 'fun', 'travel']

const BucketSplit = ({ monthlyAmount = 0, initialBuckets, onConfirm, onBack }) => {
  const suggestions = useMemo(() => {
    if (initialBuckets) return initialBuckets
    return calculateBuckets(monthlyAmount)
  }, [initialBuckets, monthlyAmount])

  const [editable, setEditable] = useState({
    food: suggestions.food || 0,
    fun: suggestions.fun || 0,
    travel: suggestions.travel || 0,
    emergency: suggestions.emergency || 0
  })

  useEffect(() => {
    setEditable({
      food: suggestions.food || 0,
      fun: suggestions.fun || 0,
      travel: suggestions.travel || 0,
      emergency: suggestions.emergency || 0
    })
  }, [suggestions])

  const totalEditable = editable.food + editable.fun + editable.travel
  const emergencyValue = Math.max(0, monthlyAmount - totalEditable)
  const overBudget = totalEditable > monthlyAmount
  const balanced = !overBudget

  const handleChange = (key, value) => {
    const parsed = Number(value) || 0
    setEditable((prev) => ({ ...prev, [key]: Math.max(0, parsed) }))
  }

  const handleConfirm = () => {
    if (!balanced) return
    onConfirm({ ...editable, emergency: emergencyValue })
  }

  return (
    <div className="bucket-split">
      <div className="bucket-split-content">
        <h1 className="bucket-split-title">Your buckets</h1>
        <p className="bucket-split-description">
          We proposed a split. Adjust the amounts if you like. Emergency stays locked and fills the rest.
        </p>
        <div className="bucket-list">
          {editableKeys.map((key) => (
            <div key={key} className="bucket-item">
              <div className="bucket-header">
                <span className="bucket-emoji">{getBucketEmoji(key)}</span>
                <span className="bucket-name">{getBucketName(key)}</span>
              </div>
              <div className="bucket-editable">
                <span className="bucket-currency">₹</span>
                <input
                  type="number"
                  value={editable[key]}
                  onChange={(e) => handleChange(key, e.target.value)}
                  min="0"
                />
              </div>
            </div>
          ))}
          <div className="bucket-item bucket-locked">
            <div className="bucket-header">
              <span className="bucket-emoji">{getBucketEmoji('emergency')}</span>
              <span className="bucket-name">{getBucketName('emergency')}</span>
              <span className="bucket-lock-badge">Locked</span>
            </div>
            <div className="bucket-amount">{formatINR(emergencyValue)}</div>
          </div>
        </div>
        <div className="bucket-total">
          <span>Total planned</span>
          <span className={overBudget ? 'over-budget' : ''}>
            {formatINR(totalEditable + emergencyValue)} / {formatINR(monthlyAmount)}
          </span>
        </div>
        {overBudget && (
          <div className="bucket-warning">
            A little over. Ease one of the buckets until totals match ₹{monthlyAmount.toLocaleString('en-IN')}.
          </div>
        )}
        {!overBudget && (
          <div className="bucket-subtle">Anything unassigned flows quietly into Emergency.</div>
        )}
        <div className="bucket-actions">
          {onBack && (
            <button className="bucket-secondary" onClick={onBack}>
              ← Back
            </button>
          )}
          <button 
            className="bucket-split-button"
            onClick={handleConfirm}
            disabled={!monthlyAmount || overBudget}
          >
            Save my split
          </button>
        </div>
      </div>
    </div>
  )
}

export default BucketSplit
