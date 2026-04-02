import { Field, ID, InputType } from '@nestjs/graphql';
import { CharacterGender, CharacterStatus } from './character.enums';

@InputType()
export class CreateCharacterInput {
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
}

@InputType()
export class UpdateCharacterInput {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  image?: string;

  @Field(() => CharacterStatus, { nullable: true })
  status?: CharacterStatus;

  @Field(() => CharacterGender, { nullable: true })
  gender?: CharacterGender;

  @Field({ nullable: true })
  description?: string;
}
