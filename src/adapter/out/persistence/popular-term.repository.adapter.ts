import { Injectable } from '@nestjs/common';
import { PopularTermDbMapper } from 'src/application/mapper/popular-term/popular-term-bd.mapper';
import { PopularTermEntity } from 'src/domain/entities/popular-term.entity';
import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';
import { PrismaService } from 'src/infrastructure/database/prisma/prisma.service';

@Injectable()
export class PopularTermRepositoryAdapter implements PopularTermRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async increment(term: string): Promise<PopularTermEntity> {
    const saved = await this.prisma.popularTerm.upsert({
      where: { term },
      create: { term, hit_count: 1n },
      update: { hit_count: { increment: 1 } },
    });
    return PopularTermDbMapper.toDomain(saved);
  }

  async findTop(limit: number): Promise<PopularTermEntity[]> {
    const rows = await this.prisma.popularTerm.findMany({
      orderBy: { hit_count: 'desc' },
      take: limit,
    });
    return rows.map(PopularTermDbMapper.toDomain);
  }

  async suggest(prefix: string, limit: number): Promise<string[]> {
    const rows = await this.prisma.popularTerm.findMany({
      where: { term: { startsWith: prefix, mode: 'insensitive' } },
      orderBy: { hit_count: 'desc' },
      take: limit,
      select: { term: true },
    });
    return rows.map((r) => r.term);
  }
}
