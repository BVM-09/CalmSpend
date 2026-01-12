// Bucket allocation logic

const DEFAULT_SPLIT = {
  food: 0.30,    // 30%
  fun: 0.25,     // 25%
  travel: 0.25,  // 25%
  emergency: 0.20 // 20% (locked)
};

export const calculateBuckets = (monthlyAmount) => {
  return {
    food: Math.round(monthlyAmount * DEFAULT_SPLIT.food),
    fun: Math.round(monthlyAmount * DEFAULT_SPLIT.fun),
    travel: Math.round(monthlyAmount * DEFAULT_SPLIT.travel),
    emergency: Math.round(monthlyAmount * DEFAULT_SPLIT.emergency)
  };
};

export const getBucketName = (key) => {
  const names = {
    food: 'Food',
    fun: 'Fun',
    travel: 'Travel',
    emergency: 'Emergency'
  };
  return names[key] || key;
};

export const getBucketEmoji = (key) => {
  const emojis = {
    food: '🍽️',
    fun: '🎨',
    travel: '✈️',
    emergency: '🛡️'
  };
  return emojis[key] || '💰';
};
