import { Test, TestingModule } from '@nestjs/testing';
import { AruService } from './aru.service';
import { PrismaService } from '../prisma.service';

describe('AruService', () => {
  let service: AruService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AruService,
        {
          provide: PrismaService,
          useValue: {
            aru: {
              findMany: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<AruService>(AruService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
