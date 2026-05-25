export interface PopularTermProps {
  term: string;
  hitCount: bigint;
  readonly updatedAt?: Date;
}

export class PopularTermEntity {
  constructor(private readonly props: PopularTermProps) {}

  get term(): string {
    return this.props.term;
  }

  get hitCount(): bigint {
    return this.props.hitCount;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }
}
