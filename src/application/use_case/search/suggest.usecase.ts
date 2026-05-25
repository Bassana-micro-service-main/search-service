import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';

export interface SuggestCommand {
  q: string;
  limit: number;
}

export class SuggestUseCase {
  constructor(
    private readonly popularTermRepo: PopularTermRepositoryPort,
    private readonly searchHistoryRepo: SearchHistoryRepositoryPort,
    private readonly validator: SearchQueryValidator,
  ) {}

  async execute(command: SuggestCommand): Promise<{ suggestions: string[] }> {
    const prefix = command.q.trim();
    if (!prefix) {
      return { suggestions: [] };
    }

    const normalized = this.validator.normalizeTerm(prefix);

    const [fromPopular, fromHistory] = await Promise.all([
      this.popularTermRepo.suggest(normalized, command.limit),
      this.searchHistoryRepo.suggestQueries(normalized, command.limit),
    ]);

    const seen = new Set<string>();
    const suggestions: string[] = [];

    for (const term of [...fromPopular, ...fromHistory]) {
      const key = term.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        suggestions.push(term);
      }
      if (suggestions.length >= command.limit) {
        break;
      }
    }

    return { suggestions };
  }
}
