import { CreateSearchHistoryDto } from 'src/application/dto/search-history/create-search-history.dto';
import { ListSearchHistoryDto } from 'src/application/dto/search-history/list-search-history.dto';
import { ResponseSearchHistoryDto } from 'src/application/dto/search-history/response-search-history.dto';
import { SearchHistoryEntity } from 'src/domain/entities/search-history.entity';
import { ListSearchHistoryQuery } from 'src/domain/port/out/search-history.repository.port';

export class SearchHistoryHttpMapper {
  static toCreateCommand(dto: CreateSearchHistoryDto) {
    return {
      query: dto.query,
      userId: dto.userId,
      resultsCount: dto.resultsCount,
    };
  }

  static toListQuery(dto: ListSearchHistoryDto): ListSearchHistoryQuery {
    return {
      userId: dto.userId,
      page: dto.page ?? 1,
      limit: dto.limit ?? 20,
    };
  }

  static toResponse(entity: SearchHistoryEntity): ResponseSearchHistoryDto {
    return {
      id: entity.id!,
      userId: entity.userId ?? null,
      query: entity.query,
      resultsCount: entity.resultsCount ?? null,
      searchedAt: entity.searchedAt!.toISOString(),
    };
  }
}
