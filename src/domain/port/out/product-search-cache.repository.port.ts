import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';

export interface SearchProductsQuery {
  q?: string;
  kind?: string;
  category?: string;
  page: number;
  limit: number;
}

export abstract class ProductSearchCacheRepositoryPort {
  abstract save(entity: ProductSearchCacheEntity): Promise<ProductSearchCacheEntity>;
  abstract findByProductId(productId: string): Promise<ProductSearchCacheEntity | null>;
  abstract delete(productId: string): Promise<void>;
  abstract search(
    query: SearchProductsQuery,
  ): Promise<{ data: ProductSearchCacheEntity[]; total: number }>;
}
