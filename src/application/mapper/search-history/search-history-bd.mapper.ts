import { SearchHistory } from '@prisma/client';
import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';

export class SearchHistoryDbMapper {
  static toDomain(row: SearchHistory): SearchHistoryEntity {
    return new SearchHistoryEntity({
      id: row.id,
      userId: row.user_id,
      query: row.query,
      resultsCount: row.results_count,
      searchedAt: row.searched_at,
    });
  }

  static toPersistence(entity: SearchHistoryEntity) {
    return {
      id: entity.id,
      user_id: entity.userId ?? null,
      query: entity.query.trim(),
      results_count: entity.resultsCount ?? null,
    };
  }
}
