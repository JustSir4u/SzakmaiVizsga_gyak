import { Test, TestingModule } from '@nestjs/testing';
import { AruController } from './aru.controller';
import { AruService } from './aru.service';
import { PrismaService } from '../prisma.service';

describe('AruController', () => {
  let controller: AruController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AruController],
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

    controller = module.get<AruController>(AruController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
