export const CodesError = {
  DATA_INVALID: 'DATA_INVALID',
  SEARCH_HISTORY_NOT_FOUND: 'SEARCH_HISTORY_NOT_FOUND',
  PRODUCT_CACHE_NOT_FOUND: 'PRODUCT_CACHE_NOT_FOUND',
} as const;

export type CodesError = (typeof CodesError)[keyof typeof CodesError];
