import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';

export interface ListSearchHistoryQuery {
  userId?: string;
  page: number;
  limit: number;
}

export abstract class SearchHistoryRepositoryPort {
  abstract save(entity: SearchHistoryEntity): Promise<SearchHistoryEntity>;
  abstract findById(id: string): Promise<SearchHistoryEntity | null>;
  abstract findWithPagination(
    query: ListSearchHistoryQuery,
  ): Promise<{ data: SearchHistoryEntity[]; total: number }>;
  abstract delete(id: string): Promise<void>;
  abstract suggestQueries(prefix: string, limit: number): Promise<string[]>;
}
