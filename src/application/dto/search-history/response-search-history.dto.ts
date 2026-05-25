export class ResponseSearchHistoryDto {
  id!: string;
  userId?: string | null;
  query!: string;
  resultsCount?: number | null;
  searchedAt!: string;
}
