import { Module } from '@nestjs/common';
import { SearchHistoryControllerAdapter } from 'src/adapter/in/search-history/search-history.controller.adapter';
import { SearchHistoryRepositoryAdapter } from 'src/adapter/out/persistence/search-history.repository.adapter';
import { CreateSearchHistoryUseCase } from 'src/application/use_case/search-history/create-search-history.usecase';
import { DeleteSearchHistoryUseCase } from 'src/application/use_case/search-history/delete-search-history.usecase';
import { ListSearchHistoryUseCase } from 'src/application/use_case/search-history/list-search-history.usecase';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';
import { PrismaModule } from 'src/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [SearchHistoryControllerAdapter],
  providers: [
    SearchQueryValidator,
    {
      provide: SearchHistoryRepositoryPort,
      useClass: SearchHistoryRepositoryAdapter,
    },
    {
      provide: CreateSearchHistoryUseCase,
      useFactory: (repo: SearchHistoryRepositoryPort, validator: SearchQueryValidator) =>
        new CreateSearchHistoryUseCase(repo, validator),
      inject: [SearchHistoryRepositoryPort, SearchQueryValidator],
    },
    {
      provide: ListSearchHistoryUseCase,
      useFactory: (repo: SearchHistoryRepositoryPort, validator: SearchQueryValidator) =>
        new ListSearchHistoryUseCase(repo, validator),
      inject: [SearchHistoryRepositoryPort, SearchQueryValidator],
    },
    {
      provide: DeleteSearchHistoryUseCase,
      useFactory: (repo: SearchHistoryRepositoryPort, validator: SearchQueryValidator) =>
        new DeleteSearchHistoryUseCase(repo, validator),
      inject: [SearchHistoryRepositoryPort, SearchQueryValidator],
    },
  ],
})
export class SearchHistoryModule {}
