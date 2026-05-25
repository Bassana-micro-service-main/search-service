export interface SearchHistoryProps {
  readonly id?: string;
  userId?: string | null;
  query: string;
  resultsCount?: number | null;
  readonly searchedAt?: Date;
}

export class SearchHistoryEntity {
  constructor(private readonly props: SearchHistoryProps) {}

  get id(): string | undefined {
    return this.props.id;
  }

  get userId(): string | null | undefined {
    return this.props.userId;
  }

  get query(): string {
    return this.props.query;
  }

  get resultsCount(): number | null | undefined {
    return this.props.resultsCount;
  }

  get searchedAt(): Date | undefined {
    return this.props.searchedAt;
  }
}
