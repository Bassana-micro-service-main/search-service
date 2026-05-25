import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';
import { BusinessError } from 'src/domain/errors/business.error';
import { CodesError } from 'src/domain/errors/codes.error';
import { ProductSearchCacheRepositoryPort } from 'src/domain/port/out/product-search-cache.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export interface UpsertProductCacheCommand {
  productId: string;
  branchId?: string;
  kind?: string;
  name: string;
  description?: string;
  category?: string;
  price?: bigint;
  currency?: string;
  badge?: string;
  ratingAvg?: number;
  attributes?: Record<string, unknown>;
  isPublished: boolean;
}

export class UpsertProductCacheUseCase {
  constructor(
    private readonly repository: ProductSearchCacheRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(
    command: UpsertProductCacheCommand,
  ): Promise<ProductSearchCacheEntity> {
    this.validator.validateProductId(command.productId);
    this.validator.validateOptionalKind(command.kind);

    if (!command.name?.trim()) {
      throw new BusinessError(CodesError.NAME_REQUIRED);
    }

    const entity = new ProductSearchCacheEntity({
      productId: command.productId,
      branchId: command.branchId ?? null,
      kind: command.kind ?? null,
      name: command.name.trim(),
      description: command.description ?? null,
      category: command.category ?? null,
      price: command.price ?? null,
      currency: command.currency ?? null,
      badge: command.badge ?? null,
      ratingAvg: command.ratingAvg ?? null,
      attributes: command.attributes ?? null,
      isPublished: command.isPublished,
    });

    return this.repository.save(entity);
  }
}
