export const CATEGORIES = {
  FOOD: 'Food',
  TRANSPORT: 'Transport',
  ENTERTAINMENT: 'Entertainment',
  SHOPPING: 'Shopping',
  BILLS: 'Bills',
  HEALTH: 'Health',
  EDUCATION: 'Education',
  OTHER: 'Other',
} as const

export const REVENUE_CATEGORIES = {
  SALARY: 'Salary',
  BUSINESS: 'Business',
  INVESTMENT: 'Investment',
  GIFT: 'Gift',
  OTHER: 'Other',
} as const

export type Category = typeof CATEGORIES[keyof typeof CATEGORIES]
export type RevenueCategory = typeof REVENUE_CATEGORIES[keyof typeof REVENUE_CATEGORIES]

export const CATEGORY_LIST = Object.values(CATEGORIES)
export const REVENUE_CATEGORY_LIST = Object.values(REVENUE_CATEGORIES)

