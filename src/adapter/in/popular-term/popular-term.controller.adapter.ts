import { Controller, Get, Query } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';
import { PopularTermHttpMapper } from 'src/application/mapper/popular-term/popular-term-http.mapper';
import { ListPopularTermsUseCase } from 'src/application/use_case/popular-term/list-popular-terms.usecase';

class ListPopularTermsQuery {
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 20;
}

@Controller('popular-terms')
export class PopularTermControllerAdapter {
  constructor(private readonly listPopularTerms: ListPopularTermsUseCase) {}

  @Get()
  async list(@Query() query: ListPopularTermsQuery) {
    const terms = await this.listPopularTerms.execute(query.limit ?? 20);
    return terms.map(PopularTermHttpMapper.toResponse);
  }
}
