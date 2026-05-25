import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export interface CreateSearchHistoryCommand {
  query: string;
  userId?: string;
  resultsCount?: number;
}

export class CreateSearchHistoryUseCase {
  constructor(
    private readonly repository: SearchHistoryRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(command: CreateSearchHistoryCommand): Promise<SearchHistoryEntity> {
    this.validator.validateQuery(command.query);
    this.validator.validateOptionalUserId(command.userId);

    return this.repository.save(
      new SearchHistoryEntity({
        userId: command.userId ?? null,
        query: command.query.trim(),
        resultsCount: command.resultsCount ?? null,
      }),
    );
  }
}
