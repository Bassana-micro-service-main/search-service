import { Injectable } from '@nestjs/common';
import { ProductSearchCache } from '@prisma/client';
import { ProductCacheDbMapper } from 'src/application/mapper/product-cache/product-cache-bd.mapper';
import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';
import {
  ProductSearchCacheRepositoryPort,
  SearchProductsQuery,
} from 'src/domain/port/out/product-search-cache.repository.port';
import { PrismaService } from 'src/infrastructure/database/prisma/prisma.service';

@Injectable()
export class ProductSearchCacheRepositoryAdapter
  implements ProductSearchCacheRepositoryPort
{
  constructor(private readonly prisma: PrismaService) {}

  async save(entity: ProductSearchCacheEntity): Promise<ProductSearchCacheEntity> {
    const data = ProductCacheDbMapper.toPersistence(entity);
    const saved = await this.prisma.productSearchCache.upsert({
      where: { product_id: entity.productId },
      create: data,
      update: {
        branch_id: data.branch_id,
        kind: data.kind,
        name: data.name,
        description: data.description,
        category: data.category,
        price: data.price,
        currency: data.currency,
        badge: data.badge,
        rating_avg: data.rating_avg,
        attributes: data.attributes,
        is_published: data.is_published,
      },
    });
    return ProductCacheDbMapper.toDomain(saved);
  }

  async findByProductId(
    productId: string,
  ): Promise<ProductSearchCacheEntity | null> {
    const row = await this.prisma.productSearchCache.findUnique({
      where: { product_id: productId },
    });
    return row ? ProductCacheDbMapper.toDomain(row) : null;
  }

  async delete(productId: string): Promise<void> {
    await this.prisma.productSearchCache.delete({
      where: { product_id: productId },
    });
  }

  async search(
    query: SearchProductsQuery,
  ): Promise<{ data: ProductSearchCacheEntity[]; total: number }> {
    const offset = (query.page - 1) * query.limit;
    const q = query.q?.trim() || null;
    const kind = query.kind ?? null;
    const category = query.category ? `%${query.category}%` : null;

    type SearchRow = ProductSearchCache & { full_count: bigint };

    const rows = await this.prisma.$queryRaw<SearchRow[]>`
      SELECT
        product_id,
        branch_id,
        kind,
        name,
        description,
        category,
        price,
        currency,
        badge,
        rating_avg,
        attributes,
        is_published,
        updated_at,
        COUNT(*) OVER()::bigint AS full_count
      FROM product_search_cache
      WHERE is_published = true
        AND (${kind}::text IS NULL OR kind = ${kind})
        AND (${category}::text IS NULL OR category ILIKE ${category})
        AND (
          ${q}::text IS NULL
          OR name % ${q}
          OR similarity(name, ${q}) > 0.2
          OR name ILIKE ${'%' + (q ?? '') + '%'}
        )
      ORDER BY
        CASE WHEN ${q}::text IS NOT NULL THEN similarity(name, ${q}) ELSE 0 END DESC,
        updated_at DESC
      LIMIT ${query.limit}
      OFFSET ${offset}
    `;

    const total = rows.length > 0 ? Number(rows[0].full_count) : 0;
    const data = rows.map((row) => ProductCacheDbMapper.toDomain(row));

    return { data, total };
  }
}
