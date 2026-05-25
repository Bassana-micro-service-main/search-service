import { ResponsePopularTermDto } from 'src/application/dto/popular-term/response-popular-term.dto';
import { PopularTermEntity } from 'src/domain/entities/popular-term.entity';

export class PopularTermHttpMapper {
  static toResponse(entity: PopularTermEntity): ResponsePopularTermDto {
    return {
      term: entity.term,
      hitCount: entity.hitCount.toString(),
      updatedAt: entity.updatedAt!.toISOString(),
    };
  }
}
