import { Field, ID, ObjectType } from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from './character.enums';

@ObjectType()
export class Character {
  @Field(() => ID)
  id: number;

  @Field()
  name: string;

  @Field()
  image: string;

  @Field(() => CharacterStatus)
  status: CharacterStatus;

  @Field(() => CharacterGender)
  gender: CharacterGender;

  @Field()
  description: string;

  @Field()
  createdAt: Date;
}
