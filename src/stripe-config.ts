export const STRIPE_PRODUCTS = {
  boxing_session: {
    name: '1 To 1 Boxing Session',
    description: '1 hour of boxing and fitness session tailord to your personal needs.',
    price: 3000, // £30.00 in pence
    currency: 'gbp',
    mode: 'payment',
    features: [
      '1 hour personal session',
      'Boxing technique training',
      'Fitness conditioning',
      'Personalized coaching'
    ]
  },
  fitness_diet_plan: {
    name: '1 To 1 Fitness And Diet Plan (8 weeks)',
    description: '1 to 1- 8 week personalised training and diet plan tailor made to achieve your physical goals. This will include Bi Weekly check ups, form/ technique analysis (in person or online) and meal plan alterations.',
    price: 32000, // £320.00 in pence
    currency: 'gbp',
    mode: 'payment',
    features: [
      '8 week personalized plan',
      'Bi-weekly check ups',
      'Form & technique analysis',
      'Meal plan alterations',
      'In-person or online support'
    ]
  }
} as const;

export type ProductId = 'boxing_session' | 'fitness_diet_plan';