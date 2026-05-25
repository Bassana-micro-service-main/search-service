import { CodesError } from './codes.error';

export const ErrorRegistry = {
  [CodesError.DATA_INVALID]: { httpStatus: 400 },
  [CodesError.SEARCH_HISTORY_NOT_FOUND]: { httpStatus: 404 },
  [CodesError.PRODUCT_CACHE_NOT_FOUND]: { httpStatus: 404 },
} as const satisfies Record<
  (typeof CodesError)[keyof typeof CodesError],
  { httpStatus: number }
>;
