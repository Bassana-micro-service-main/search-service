import { Module } from '@nestjs/common';
import { SearchControllerAdapter } from 'src/adapter/in/search/search.controller.adapter';
import { PopularTermRepositoryAdapter } from 'src/adapter/out/persistence/popular-term.repository.adapter';
import { ProductSearchCacheRepositoryAdapter } from 'src/adapter/out/persistence/product-search-cache.repository.adapter';
import { SearchHistoryRepositoryAdapter } from 'src/adapter/out/persistence/search-history.repository.adapter';
import { SearchProductsUseCase } from 'src/application/use_case/search/search-products.usecase';
import { SuggestUseCase } from 'src/application/use_case/search/suggest.usecase';
import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';
import { ProductSearchCacheRepositoryPort } from 'src/domain/port/out/product-search-cache.repository.port';
import { SearchHistoryRepositoryPort } from 'src/domain/port/out/search-history.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';
import { PrismaModule } from 'src/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [SearchControllerAdapter],
  providers: [
    SearchQueryValidator,
    {
      provide: SearchHistoryRepositoryPort,
      useClass: SearchHistoryRepositoryAdapter,
    },
    {
      provide: PopularTermRepositoryPort,
      useClass: PopularTermRepositoryAdapter,
    },
    {
      provide: ProductSearchCacheRepositoryPort,
      useClass: ProductSearchCacheRepositoryAdapter,
    },
    {
      provide: SearchProductsUseCase,
      useFactory: (
        productRepo: ProductSearchCacheRepositoryPort,
        historyRepo: SearchHistoryRepositoryPort,
        popularRepo: PopularTermRepositoryPort,
        validator: SearchQueryValidator,
      ) =>
        new SearchProductsUseCase(
          productRepo,
          historyRepo,
          popularRepo,
          validator,
        ),
      inject: [
        ProductSearchCacheRepositoryPort,
        SearchHistoryRepositoryPort,
        PopularTermRepositoryPort,
        SearchQueryValidator,
      ],
    },
    {
      provide: SuggestUseCase,
      useFactory: (
        popularRepo: PopularTermRepositoryPort,
        historyRepo: SearchHistoryRepositoryPort,
        validator: SearchQueryValidator,
      ) => new SuggestUseCase(popularRepo, historyRepo, validator),
      inject: [
        PopularTermRepositoryPort,
        SearchHistoryRepositoryPort,
        SearchQueryValidator,
      ],
    },
  ],
})
export class SearchModule {}
