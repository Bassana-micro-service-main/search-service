import { Controller, Get, Query } from '@nestjs/common';
import { SearchProductsDto } from 'src/application/dto/search/search-products.dto';
import { SuggestDto } from 'src/application/dto/search/suggest.dto';
import { PaginatedResponseMapper } from 'src/application/mapper/paginate/paginated-response.mapper.dto';
import { ProductCacheHttpMapper } from 'src/application/mapper/product-cache/product-cache-http.mapper';
import { SearchProductsUseCase } from 'src/application/use_case/search/search-products.usecase';
import { SuggestUseCase } from 'src/application/use_case/search/suggest.usecase';

@Controller('search')
export class SearchControllerAdapter {
  constructor(
    private readonly searchProducts: SearchProductsUseCase,
    private readonly suggest: SuggestUseCase,
  ) {}

  @Get('suggest')
  async autocomplete(@Query() dto: SuggestDto) {
    return this.suggest.execute({
      q: dto.q,
      limit: dto.limit ?? 10,
    });
  }

  @Get()
  async search(@Query() dto: SearchProductsDto) {
    const result = await this.searchProducts.execute({
      q: dto.q,
      kind: dto.kind,
      category: dto.category,
      userId: dto.userId,
      page: dto.page ?? 1,
      limit: dto.limit ?? 20,
    });

    return PaginatedResponseMapper.toPaginatedDto(
      result,
      ProductCacheHttpMapper.toResponse,
    );
  }
}
