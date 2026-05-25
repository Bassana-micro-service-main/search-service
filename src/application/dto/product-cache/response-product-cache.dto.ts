export class ResponseProductCacheDto {
  productId!: string;
  branchId?: string | null;
  kind?: string | null;
  name!: string;
  description?: string | null;
  category?: string | null;
  price?: string | null;
  currency?: string | null;
  badge?: string | null;
  ratingAvg?: number | null;
  attributes?: Record<string, unknown> | null;
  isPublished!: boolean;
  updatedAt!: string;
}
