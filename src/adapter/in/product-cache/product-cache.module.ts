import { Module } from '@nestjs/common';
import { ProductCacheControllerAdapter } from 'src/adapter/in/product-cache/product-cache.controller.adapter';
import { ProductSearchCacheRepositoryAdapter } from 'src/adapter/out/persistence/product-search-cache.repository.adapter';
import { DeleteProductCacheUseCase } from 'src/application/use_case/product-cache/delete-product-cache.usecase';
import { UpsertProductCacheUseCase } from 'src/application/use_case/product-cache/upsert-product-cache.usecase';
import { ProductSearchCacheRepositoryPort } from 'src/domain/port/out/product-search-cache.repository.port';
import { SearchQueryValidator } from 'src/domain/service/validators/search-query.validator';
import { PrismaModule } from 'src/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [ProductCacheControllerAdapter],
  providers: [
    SearchQueryValidator,
    {
      provide: ProductSearchCacheRepositoryPort,
      useClass: ProductSearchCacheRepositoryAdapter,
    },
    {
      provide: UpsertProductCacheUseCase,
      useFactory: (
        repo: ProductSearchCacheRepositoryPort,
        validator: SearchQueryValidator,
      ) => new UpsertProductCacheUseCase(repo, validator),
      inject: [ProductSearchCacheRepositoryPort, SearchQueryValidator],
    },
    {
      provide: DeleteProductCacheUseCase,
      useFactory: (
        repo: ProductSearchCacheRepositoryPort,
        validator: SearchQueryValidator,
      ) => new DeleteProductCacheUseCase(repo, validator),
      inject: [ProductSearchCacheRepositoryPort, SearchQueryValidator],
    },
  ],
  exports: [ProductSearchCacheRepositoryPort],
})
export class ProductCacheModule {}
