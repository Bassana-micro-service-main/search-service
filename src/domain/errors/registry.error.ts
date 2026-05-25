import { CodesError } from './codes.error';

export const ErrorRegistry = {
  [CodesError.QUERY_REQUIRED]: { httpStatus: 400 },
  [CodesError.QUERY_TOO_LONG]: { httpStatus: 400 },
  [CodesError.TERM_REQUIRED]: { httpStatus: 400 },
  [CodesError.TERM_TOO_LONG]: { httpStatus: 400 },
  [CodesError.USER_ID_INVALID]: { httpStatus: 400 },
  [CodesError.PRODUCT_ID_INVALID]: { httpStatus: 400 },
  [CodesError.ID_INVALID]: { httpStatus: 400 },
  [CodesError.KIND_INVALID]: { httpStatus: 400 },
  [CodesError.NAME_REQUIRED]: { httpStatus: 400 },
} as const satisfies Record<
  (typeof CodesError)[keyof typeof CodesError],
  { httpStatus: number }
>;
