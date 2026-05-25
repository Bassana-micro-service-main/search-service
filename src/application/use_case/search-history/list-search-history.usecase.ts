import { PaginatedResponse } from 'src/domain/entities/paginated-response.entity';
import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';
import {
  ListSearchHistoryQuery,
  SearchHistoryRepositoryPort,
} from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export class ListSearchHistoryUseCase {
  constructor(
    private readonly repository: SearchHistoryRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(
    query: ListSearchHistoryQuery,
  ): Promise<PaginatedResponse<SearchHistoryEntity>> {
    this.validator.validateOptionalUserId(query.userId);

    const { data, total } = await this.repository.findWithPagination(query);
    const totalPages = Math.ceil(total / query.limit) || 0;

    return {
      data,
      total,
      page: query.page,
      limit: query.limit,
      totalPages,
    };
  }
}
