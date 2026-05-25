import { ApplicationError } from 'src/application/errors/application.error';
import { CodesError } from 'src/application/errors/codes.error';
import { ProductSearchCacheRepositoryPort } from 'src/domain/port/out/product-search-cache.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export class DeleteProductCacheUseCase {
  constructor(
    private readonly repository: ProductSearchCacheRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(productId: string): Promise<void> {
    this.validator.validateProductId(productId);

    const existing = await this.repository.findByProductId(productId);
    if (!existing) {
      throw new ApplicationError(CodesError.PRODUCT_CACHE_NOT_FOUND);
    }

    await this.repository.delete(productId);
  }
}
