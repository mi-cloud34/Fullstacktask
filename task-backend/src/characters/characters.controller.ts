import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { CharactersService } from './characters.service';
import { CreateCharacterInput, UpdateCharacterInput } from './character.input';
import { CharacterGender, CharacterStatus } from './character.enums';

@Controller('characters')
export class CharactersController {
  constructor(private readonly charactersService: CharactersService) {}

   @Get()
  async getAll(
    @Query('status') status?: CharacterStatus,
    @Query('gender') gender?: CharacterGender,
    @Query('search') search?: string,
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ) {
    return this.charactersService.findAll({
      status,
      gender,
      search,
      skip: +skip,
      take: +take
    });
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.charactersService.findOne(+id);
  }

  @Post()
  async create(@Body() input: CreateCharacterInput) {
    return this.charactersService.create(input);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() input: UpdateCharacterInput) {
    return this.charactersService.update(+id, input);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.charactersService.delete(+id);
  }
}