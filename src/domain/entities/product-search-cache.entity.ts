export interface ProductSearchCacheProps {
  productId: string;
  branchId?: string | null;
  kind?: string | null;
  name: string;
  description?: string | null;
  category?: string | null;
  price?: bigint | null;
  currency?: string | null;
  badge?: string | null;
  ratingAvg?: number | null;
  attributes?: Record<string, unknown> | null;
  isPublished: boolean;
  readonly updatedAt?: Date;
}

export class ProductSearchCacheEntity {
  constructor(private readonly props: ProductSearchCacheProps) {}

  get productId(): string {
    return this.props.productId;
  }

  get branchId(): string | null | undefined {
    return this.props.branchId;
  }

  get kind(): string | null | undefined {
    return this.props.kind;
  }

  get name(): string {
    return this.props.name;
  }

  get description(): string | null | undefined {
    return this.props.description;
  }

  get category(): string | null | undefined {
    return this.props.category;
  }

  get price(): bigint | null | undefined {
    return this.props.price;
  }

  get currency(): string | null | undefined {
    return this.props.currency;
  }

  get badge(): string | null | undefined {
    return this.props.badge;
  }

  get ratingAvg(): number | null | undefined {
    return this.props.ratingAvg;
  }

  get attributes(): Record<string, unknown> | null | undefined {
    return this.props.attributes;
  }

  get isPublished(): boolean {
    return this.props.isPublished;
  }

  get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  update(updates: Partial<ProductSearchCacheProps>): ProductSearchCacheEntity {
    Object.assign(this.props, updates);
    return this;
  }
}
