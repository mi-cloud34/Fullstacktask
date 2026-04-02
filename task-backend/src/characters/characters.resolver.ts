import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Character } from './character.model';
import { CharactersService } from './characters.service';
import { CharacterGender, CharacterStatus } from './character.enums';
import { CreateCharacterInput, UpdateCharacterInput } from './character.input';

@Resolver(() => Character)
export class CharactersResolver {
  constructor(private readonly charactersService: CharactersService) {}

  @Query(() => [Character], { name: 'characters' })
  async getCharacters(
    @Args('status', { type: () => CharacterStatus, nullable: true }) status?: CharacterStatus,
    @Args('gender', { type: () => CharacterGender, nullable: true }) gender?: CharacterGender,
    @Args('search', { type: () => String, nullable: true }) search?: string,
    @Args('skip', { type: () => Int, nullable: true }) skip = 0,
    @Args('take', { type: () => Int, nullable: true }) take = 20,
  ) {
    return this.charactersService.findAll({ status, gender, search, skip, take });
  }

  @Query(() => Character, { name: 'character', nullable: true })
  async getCharacter(@Args('id', { type: () => Int }) id: number) {
    return this.charactersService.findOne(id);
  }

  @Mutation(() => Character)
  async createCharacter(@Args('input') input: CreateCharacterInput) {
    return this.charactersService.create(input);
  }

  @Mutation(() => Character)
  async updateCharacter(
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateCharacterInput,
  ) {
    return this.charactersService.update(id, input);
  }

  @Mutation(() => Character)
  async deleteCharacter(@Args('id', { type: () => Int }) id: number) {
    return this.charactersService.delete(id);
  }
}
