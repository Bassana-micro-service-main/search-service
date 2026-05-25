import { Body, Controller, Delete, Param, Put } from '@nestjs/common';
import { UpsertProductCacheDto } from 'src/application/dto/product-cache/upsert-product-cache.dto';
import { ProductCacheHttpMapper } from 'src/application/mapper/product-cache/product-cache-http.mapper';
import { DeleteProductCacheUseCase } from 'src/application/use_case/product-cache/delete-product-cache.usecase';
import { UpsertProductCacheUseCase } from 'src/application/use_case/product-cache/upsert-product-cache.usecase';

@Controller('product-cache')
export class ProductCacheControllerAdapter {
  constructor(
    private readonly upsertCache: UpsertProductCacheUseCase,
    private readonly deleteCache: DeleteProductCacheUseCase,
  ) {}

  @Put(':productId')
  async upsert(
    @Param('productId') productId: string,
    @Body() dto: UpsertProductCacheDto,
  ) {
    const command = ProductCacheHttpMapper.toUpsertCommand(dto);
    const result = await this.upsertCache.execute({
      productId,
      ...command,
    });
    return ProductCacheHttpMapper.toResponse(result);
  }

  @Delete(':productId')
  async delete(@Param('productId') productId: string) {
    await this.deleteCache.execute(productId);
    return { message: 'Product cache entry deleted successfully' };
  }
}
