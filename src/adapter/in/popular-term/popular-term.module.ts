import { Module } from '@nestjs/common';
import { PopularTermControllerAdapter } from 'src/adapter/in/popular-term/popular-term.controller.adapter';
import { PopularTermRepositoryAdapter } from 'src/adapter/out/persistence/popular-term.repository.adapter';
import { ListPopularTermsUseCase } from 'src/application/use_case/popular-term/list-popular-terms.usecase';
import { PopularTermRepositoryPort } from 'src/domain/port/out/popular-term.repository.port';
import { PrismaModule } from 'src/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PopularTermControllerAdapter],
  providers: [
    {
      provide: PopularTermRepositoryPort,
      useClass: PopularTermRepositoryAdapter,
    },
    {
      provide: ListPopularTermsUseCase,
      useFactory: (repo: PopularTermRepositoryPort) =>
        new ListPopularTermsUseCase(repo),
      inject: [PopularTermRepositoryPort],
    },
  ],
})
export class PopularTermModule {}
