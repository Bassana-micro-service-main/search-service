import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { CreateSearchHistoryDto } from 'src/application/dto/search-history/create-search-history.dto';
import { ListSearchHistoryDto } from 'src/application/dto/search-history/list-search-history.dto';
import { PaginatedResponseMapper } from 'src/application/mapper/paginate/paginated-response.mapper.dto';
import { SearchHistoryHttpMapper } from 'src/application/mapper/search-history/search-history-http.mapper';
import { CreateSearchHistoryUseCase } from 'src/application/use_case/search-history/create-search-history.usecase';
import { DeleteSearchHistoryUseCase } from 'src/application/use_case/search-history/delete-search-history.usecase';
import { ListSearchHistoryUseCase } from 'src/application/use_case/search-history/list-search-history.usecase';

@Controller('search-history')
export class SearchHistoryControllerAdapter {
  constructor(
    private readonly createHistory: CreateSearchHistoryUseCase,
    private readonly listHistory: ListSearchHistoryUseCase,
    private readonly deleteHistory: DeleteSearchHistoryUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateSearchHistoryDto) {
    const result = await this.createHistory.execute(
      SearchHistoryHttpMapper.toCreateCommand(dto),
    );
    return SearchHistoryHttpMapper.toResponse(result);
  }

  @Get()
  async list(@Query() dto: ListSearchHistoryDto) {
    const result = await this.listHistory.execute(
      SearchHistoryHttpMapper.toListQuery(dto),
    );
    return PaginatedResponseMapper.toPaginatedDto(
      result,
      SearchHistoryHttpMapper.toResponse,
    );
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteHistory.execute(id);
    return { message: 'Search history entry deleted successfully' };
  }
}
