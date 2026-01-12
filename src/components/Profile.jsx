import { useEffect, useMemo, useState } from 'react'
import { getBucketName } from '../utils/buckets'
import { formatINR } from '../utils/currency'
import './Profile.css'

const Profile = ({ settings, monthlyAmount, buckets, onSave, onSettingsChange }) => {
  const initialBuckets = useMemo(() => ({
    food: buckets?.food || 0,
    fun: buckets?.fun || 0,
    travel: buckets?.travel || 0,
    emergency: buckets?.emergency || 0,
  }), [buckets])

  const [displayName, setDisplayName] = useState(settings.displayName || 'You')
  const [amount, setAmount] = useState(monthlyAmount || 0)
  const [editableBuckets, setEditableBuckets] = useState(initialBuckets)

  useEffect(() => {
    setAmount(monthlyAmount || 0)
    setEditableBuckets(initialBuckets)
  }, [monthlyAmount, initialBuckets])

  const totalPlanned = Object.values(editableBuckets).reduce((sum, v) => sum + (Number(v) || 0), 0)
  const diff = (amount || 0) - totalPlanned
  const balanced = diff === 0

  const rebalance = (draft, baseAmount = amount) => {
    const nonEmergency = (draft.food || 0) + (draft.fun || 0) + (draft.travel || 0)
    return {
      ...draft,
      emergency: Math.max(0, (baseAmount || 0) - nonEmergency)
    }
  }

  const handleBucketChange = (key, value) => {
    const parsed = Math.max(0, Number(value) || 0)
    setEditableBuckets((prev) => rebalance({ ...prev, [key]: parsed }))
  }

  const handleAmountChange = (value) => {
    const parsed = Number(value) || 0
    setAmount(parsed)
    setEditableBuckets((prev) => rebalance(prev, parsed))
  }

  const autoBalance = () => {
    setEditableBuckets((prev) => rebalance(prev))
  }

  const handleSave = () => {
    if (!balanced || amount <= 0) return
    onSave({
      displayName: displayName?.trim() || 'You',
      monthlyAmount: amount,
      buckets: editableBuckets,
    })
  }

  return (
    <div className="profile">
      <div className="profile-header">
        <h1 className="profile-title">Profile</h1>
        <p className="profile-subtitle">Adjust your baseline. We'll handle the rest.</p>
      </div>

      <div className="profile-card">
        <label className="profile-label">Name</label>
        <input
          className="profile-input"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Your name"
        />
      </div>

      <div className="profile-card">
        <div className="profile-row">
          <div>
            <label className="profile-label">Monthly amount</label>
            <p className="profile-help">Anchors every gentle pause.</p>
          </div>
          <div className="profile-amount-input">
            <span className="profile-currency">₹</span>
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => handleAmountChange(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="profile-card">
        <div className="profile-row header">
          <div>
            <label className="profile-label">Buckets</label>
            <p className="profile-help">Shift amounts to match your month.</p>
          </div>
          <button className="profile-link" onClick={autoBalance}>Auto-balance</button>
        </div>

        <div className="profile-buckets">
          {Object.keys(editableBuckets).map((key) => (
            <div key={key} className="profile-bucket">
              <div className="profile-bucket-name">
                {getBucketName(key)} {key === 'emergency' && <span className="profile-pill">Locked</span>}
              </div>
              <div className="profile-amount-input">
                <span className="profile-currency">₹</span>
                <input
                  type="number"
                  min="0"
                  value={editableBuckets[key]}
                  onChange={(e) => handleBucketChange(key, e.target.value)}
                  disabled={key === 'emergency'}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="profile-total">
          <span>Total planned</span>
          <span className={!balanced ? 'profile-total-warning' : ''}>
            {formatINR(totalPlanned)} / {formatINR(amount || 0)}
          </span>
        </div>
        {!balanced && (
          <p className="profile-warning">
            Gently adjust a bucket so the total matches. {diff > 0 ? `${formatINR(diff)} unplanned.` : `${formatINR(Math.abs(diff))} over.`}
          </p>
        )}
      </div>

      <div className="profile-card">
        <label className="profile-label">Gentle pauses</label>
        <p className="profile-help">We only speak up when patterns repeat.</p>
        <label className="profile-toggle">
          <input
            type="checkbox"
            checked={settings.interventionsEnabled}
            onChange={(e) => onSettingsChange?.({ interventionsEnabled: e.target.checked })}
          />
          <span>Enabled</span>
        </label>
      </div>

      <button 
        className="profile-save"
        onClick={handleSave}
        disabled={!balanced || amount <= 0}
      >
        Save profile
      </button>
    </div>
  )
}

export default Profile
