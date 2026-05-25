import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { SearchHistoryDbMapper } from 'src/application/mapper/search-history/search-history-bd.mapper';
import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';
import {
  ListSearchHistoryQuery,
  SearchHistoryRepositoryPort,
} from 'src/domain/port/out/search-history.repository.port';
import { PrismaService } from 'src/infrastructure/database/prisma/prisma.service';

@Injectable()
export class SearchHistoryRepositoryAdapter implements SearchHistoryRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async save(entity: SearchHistoryEntity): Promise<SearchHistoryEntity> {
    const data = SearchHistoryDbMapper.toPersistence(entity);
    const saved = await this.prisma.searchHistory.create({ data });
    return SearchHistoryDbMapper.toDomain(saved);
  }

  async findById(id: string): Promise<SearchHistoryEntity | null> {
    const row = await this.prisma.searchHistory.findUnique({ where: { id } });
    return row ? SearchHistoryDbMapper.toDomain(row) : null;
  }

  async findWithPagination(
    query: ListSearchHistoryQuery,
  ): Promise<{ data: SearchHistoryEntity[]; total: number }> {
    const where: Prisma.SearchHistoryWhereInput = {};
    if (query.userId) {
      where.user_id = query.userId;
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.searchHistory.findMany({
        where,
        skip: (query.page - 1) * query.limit,
        take: query.limit,
        orderBy: { searched_at: 'desc' },
      }),
      this.prisma.searchHistory.count({ where }),
    ]);

    return {
      data: data.map(SearchHistoryDbMapper.toDomain),
      total,
    };
  }

  async delete(id: string): Promise<void> {
    await this.prisma.searchHistory.delete({ where: { id } });
  }

  async suggestQueries(prefix: string, limit: number): Promise<string[]> {
    const rows = await this.prisma.$queryRaw<{ query: string }[]>`
      SELECT DISTINCT query
      FROM search_history
      WHERE query ILIKE ${prefix + '%'}
         OR query % ${prefix}
      ORDER BY query
      LIMIT ${limit}
    `;
    return rows.map((r) => r.query);
  }
}
