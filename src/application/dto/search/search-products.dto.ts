import { IsEnum, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
import { PaginationDto } from 'src/application/dto/common/pagination.dto';
import { ProductKindEnum } from 'src/domain/enums/product-kind.enum';

export class SearchProductsDto extends PaginationDto {
  @IsString()
  @MaxLength(200)
  q!: string;

  @IsOptional()
  @IsEnum(ProductKindEnum)
  kind?: ProductKindEnum;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  category?: string;

  @IsOptional()
  @IsUUID()
  userId?: string;
}
