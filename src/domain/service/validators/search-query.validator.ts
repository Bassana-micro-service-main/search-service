import { BusinessError } from 'src/domain/errors/business.error';
import { CodesError } from 'src/domain/errors/codes.error';
import { ProductKindEnum } from 'src/domain/enums/product-kind.enum';
import { Utils } from 'src/lib/utils.commons';

export class SearchQueryValidator {
  validateQuery(query: string): void {
    const trimmed = query?.trim();
    if (!trimmed) {
      throw new BusinessError(CodesError.QUERY_REQUIRED);
    }
    if (trimmed.length > 200) {
      throw new BusinessError(CodesError.QUERY_TOO_LONG);
    }
  }

  validateOptionalUserId(userId?: string | null): void {
    if (userId && !Utils.uuidRegex.test(userId)) {
      throw new BusinessError(CodesError.USER_ID_INVALID);
    }
  }

  validateOptionalKind(kind?: string): void {
    if (
      kind &&
      !Object.values(ProductKindEnum).includes(kind as ProductKindEnum)
    ) {
      throw new BusinessError(CodesError.KIND_INVALID);
    }
  }

  validateProductId(productId: string): void {
    if (!Utils.uuidRegex.test(productId)) {
      throw new BusinessError(CodesError.PRODUCT_ID_INVALID);
    }
  }

  validateHistoryId(id: string): void {
    if (!Utils.uuidRegex.test(id)) {
      throw new BusinessError(CodesError.ID_INVALID);
    }
  }

  normalizeTerm(term: string): string {
    const normalized = term.trim().toLowerCase();
    if (!normalized) {
      throw new BusinessError(CodesError.TERM_REQUIRED);
    }
    if (normalized.length > 120) {
      throw new BusinessError(CodesError.TERM_TOO_LONG);
    }
    return normalized;
  }
}
