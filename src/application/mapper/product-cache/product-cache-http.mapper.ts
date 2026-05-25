import { UpsertProductCacheDto } from 'src/application/dto/product-cache/upsert-product-cache.dto';
import { ResponseProductCacheDto } from 'src/application/dto/product-cache/response-product-cache.dto';
import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';

export class ProductCacheHttpMapper {
  static toUpsertCommand(dto: UpsertProductCacheDto) {
    return {
      branchId: dto.branchId,
      kind: dto.kind,
      name: dto.name,
      description: dto.description,
      category: dto.category,
      price: dto.price != null ? BigInt(dto.price) : undefined,
      currency: dto.currency,
      badge: dto.badge,
      ratingAvg: dto.ratingAvg,
      attributes: dto.attributes,
      isPublished: dto.isPublished ?? true,
    };
  }

  static toResponse(entity: ProductSearchCacheEntity): ResponseProductCacheDto {
    return {
      productId: entity.productId,
      branchId: entity.branchId ?? null,
      kind: entity.kind ?? null,
      name: entity.name,
      description: entity.description ?? null,
      category: entity.category ?? null,
      price: entity.price != null ? entity.price.toString() : null,
      currency: entity.currency ?? null,
      badge: entity.badge ?? null,
      ratingAvg: entity.ratingAvg ?? null,
      attributes: entity.attributes ?? null,
      isPublished: entity.isPublished,
      updatedAt: entity.updatedAt!.toISOString(),
    };
  }
}
