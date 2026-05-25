import { IsOptional, IsUUID } from 'class-validator';
import { PaginationDto } from 'src/application/dto/common/pagination.dto';

export class ListSearchHistoryDto extends PaginationDto {
  @IsOptional()
  @IsUUID()
  userId?: string;
}
