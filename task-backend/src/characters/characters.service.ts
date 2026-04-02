import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CharacterGender, CharacterStatus } from './character.enums';

interface CharacterQuery {
  status?: CharacterStatus;
  gender?: CharacterGender;
  search?: string;
  skip?: number;
  take?: number;
}

interface CreateCharacterInput {
  name: string;
  image: string;
  status: CharacterStatus;
  gender: CharacterGender;
  description: string;
}

interface UpdateCharacterInput {
  name?: string;
  image?: string;
  status?: CharacterStatus;
  gender?: CharacterGender;
  description?: string;
}

@Injectable()
export class CharactersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: CharacterQuery) {
    const where: any = {};

    if (query.status) {
      where.status = query.status;
    }
    if (query.gender) {
      where.gender = query.gender;
    }
    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.character.findMany({
      where,
      skip: query.skip ?? 0,
      take: query.take ?? 20,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    return this.prisma.character.findUnique({
      where: { id },
    });
  }

  async create(data: CreateCharacterInput) {
    return this.prisma.character.create({
      data,
    });
  }

  async update(id: number, data: UpdateCharacterInput) {
    return this.prisma.character.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return this.prisma.character.delete({
      where: { id },
    });
  }
}
