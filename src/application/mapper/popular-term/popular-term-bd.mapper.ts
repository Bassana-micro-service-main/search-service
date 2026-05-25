import { PopularTerm } from '@prisma/client';
import { PopularTermEntity } from 'src/domain/entities/popular-term.entity';

export class PopularTermDbMapper {
  static toDomain(row: PopularTerm): PopularTermEntity {
    return new PopularTermEntity({
      term: row.term,
      hitCount: row.hit_count,
      updatedAt: row.updated_at,
    });
  }
}
