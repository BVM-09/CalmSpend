// Rule-based regret detection logic
// Simple, explainable patterns - no ML

const BUCKETS = {
  FOOD: 'food',
  FUN: 'fun',
  TRAVEL: 'travel',
  EMERGENCY: 'emergency'
};

// Get current hour (0-23)
const getCurrentHour = () => new Date().getHours();

// Check if it's late night (10 PM - 2 AM)
const isLateNight = () => {
  const hour = getCurrentHour();
  return hour >= 22 || hour < 2;
};

// Check if it's weekend
const isWeekend = () => {
  const day = new Date().getDay();
  return day === 0 || day === 6;
};

// Calculate regret likelihood based on patterns
export const calculateRegretLikelihood = (category, amount, transactions) => {
  if (!transactions || transactions.length === 0) {
    return 0;
  }

  let score = 0;
  const recentTransactions = transactions.slice(-10); // Last 10 transactions
  
  // Pattern 1: Late night food purchases with previous regrets
  if (category === BUCKETS.FOOD && isLateNight()) {
    const lateNightFoodRegrets = recentTransactions.filter(t => 
      t.category === BUCKETS.FOOD && 
      t.hour >= 22 && 
      t.feedback === 'regret'
    ).length;
    
    if (lateNightFoodRegrets >= 2) {
      score += 40;
    } else if (lateNightFoodRegrets >= 1) {
      score += 20;
    }
  }

  // Pattern 2: Repeated regrets in same category
  const categoryRegrets = recentTransactions.filter(t => 
    t.category === category && 
    t.feedback === 'regret'
  ).length;
  
  if (categoryRegrets >= 3) {
    score += 30;
  } else if (categoryRegrets >= 2) {
    score += 15;
  }

  // Pattern 3: Large amount relative to remaining budget
  // This would need bucket data, so we'll keep it simple for now
  if (amount > 100) {
    score += 10;
  }

  // Pattern 4: Weekend impulse spending
  if (isWeekend() && category === BUCKETS.FUN) {
    const weekendFunRegrets = recentTransactions.filter(t => 
      t.category === BUCKETS.FUN && 
      (t.dayOfWeek === 0 || t.dayOfWeek === 6) && 
      t.feedback === 'regret'
    ).length;
    
    if (weekendFunRegrets >= 2) {
      score += 25;
    }
  }

  // Cap at 100
  return Math.min(score, 100);
};

// Determine if intervention is needed (threshold: 30%)
export const shouldIntervene = (category, amount, transactions) => {
  const likelihood = calculateRegretLikelihood(category, amount, transactions);
  return likelihood >= 30;
};

// Store transaction with context
export const createTransaction = (category, amount, feedback = null) => {
  return {
    id: Date.now(),
    category,
    amount,
    feedback, // 'worth' or 'regret'
    timestamp: new Date().toISOString(),
    hour: getCurrentHour(),
    dayOfWeek: new Date().getDay()
  };
};
