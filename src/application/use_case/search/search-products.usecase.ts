import { PaginatedResponse } from 'src/domain/entities/paginated-response.entity';
import { ProductSearchCacheEntity } from 'src/domain/entities/product-search-cache.entity';
import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';
import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';
import { ProductSearchCacheRepositoryPort } from 'src/domain/port/out/product-search-cache.repository.port';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export interface SearchProductsCommand {
  q: string;
  kind?: string;
  category?: string;
  userId?: string;
  page: number;
  limit: number;
}

export class SearchProductsUseCase {
  constructor(
    private readonly productCacheRepo: ProductSearchCacheRepositoryPort,
    private readonly searchHistoryRepo: SearchHistoryRepositoryPort,
    private readonly popularTermRepo: PopularTermRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(
    command: SearchProductsCommand,
  ): Promise<PaginatedResponse<ProductSearchCacheEntity>> {
    this.validator.validateQuery(command.q);
    this.validator.validateOptionalUserId(command.userId);
    this.validator.validateOptionalKind(command.kind);

    const { data, total } = await this.productCacheRepo.search({
      q: command.q.trim(),
      kind: command.kind,
      category: command.category,
      page: command.page,
      limit: command.limit,
    });

    const normalizedTerm = this.validator.normalizeTerm(command.q);
    await this.popularTermRepo.increment(normalizedTerm);

    await this.searchHistoryRepo.save(
      new SearchHistoryEntity({
        userId: command.userId ?? null,
        query: command.q.trim(),
        resultsCount: total,
      }),
    );

    const totalPages = Math.ceil(total / command.limit) || 0;

    return {
      data,
      total,
      page: command.page,
      limit: command.limit,
      totalPages,
    };
  }
}
