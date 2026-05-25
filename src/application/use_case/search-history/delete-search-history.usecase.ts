import { ApplicationError } from 'src/application/errors/application.error';
import { CodesError } from 'src/application/errors/codes.error';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export class DeleteSearchHistoryUseCase {
  constructor(
    private readonly repository: SearchHistoryRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(id: string): Promise<void> {
    this.validator.validateHistoryId(id);

    const existing = await this.repository.findById(id);
    if (!existing) {
      throw new ApplicationError(CodesError.SEARCH_HISTORY_NOT_FOUND);
    }

    await this.repository.delete(id);
  }
}
