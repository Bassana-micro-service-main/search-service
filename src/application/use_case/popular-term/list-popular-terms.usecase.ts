import { PopularTermEntity } from 'src/domain/entities/popular-term.entity';
import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';

export class ListPopularTermsUseCase {
  constructor(private readonly repository: PopularTermRepositoryPort) {}

  async execute(limit: number): Promise<PopularTermEntity[]> {
    return this.repository.findTop(limit);
  }
}
