import { Prisma, ProductSearchCache } from '@prisma/client';
import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';

export class ProductCacheDbMapper {
  static toDomain(row: ProductSearchCache): ProductSearchCacheEntity {
    return new ProductSearchCacheEntity({
      productId: row.product_id,
      branchId: row.branch_id,
      kind: row.kind,
      name: row.name,
      description: row.description,
      category: row.category,
      price: row.price,
      currency: row.currency,
      badge: row.badge,
      ratingAvg: row.rating_avg ? Number(row.rating_avg) : null,
      attributes: row.attributes as Record<string, unknown> | null,
      isPublished: row.is_published,
      updatedAt: row.updated_at,
    });
  }

  static toPersistence(
    entity: ProductSearchCacheEntity,
  ): Prisma.ProductSearchCacheCreateInput {
    return {
      product_id: entity.productId,
      branch_id: entity.branchId ?? null,
      kind: entity.kind ?? null,
      name: entity.name,
      description: entity.description ?? null,
      category: entity.category ?? null,
      price: entity.price ?? null,
      currency: entity.currency ?? null,
      badge: entity.badge ?? null,
      rating_avg: entity.ratingAvg ?? null,
      attributes:
        entity.attributes === undefined || entity.attributes === null
          ? Prisma.DbNull
          : (entity.attributes as Prisma.InputJsonValue),
      is_published: entity.isPublished,
    };
  }
}
