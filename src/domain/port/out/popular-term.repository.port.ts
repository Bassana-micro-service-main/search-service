import { PopularTermEntity } from 'src/domain/entities/popular-term.entity';

export abstract class PopularTermRepositoryPort {
  abstract increment(term: string): Promise<PopularTermEntity>;
  abstract findTop(limit: number): Promise<PopularTermEntity[]>;
  abstract suggest(prefix: string, limit: number): Promise<string[]>;
}
