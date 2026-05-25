import { Module } from '@nestjs/common';
import { PopularTermModule } from './adapter/in/popular-term/popular-term.module';
import { ProductCacheModule } from './adapter/in/product-cache/product-cache.module';
import { SearchModule } from './adapter/in/search/search.module';
import { SearchHistoryModule } from './adapter/in/search-history/search-history.module';

@Module({
  imports: [
    SearchModule,
    SearchHistoryModule,
    PopularTermModule,
    ProductCacheModule,
  ],
})
export class AppModule {}
