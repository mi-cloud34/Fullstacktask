import { registerEnumType } from '@nestjs/graphql';

export enum CharacterStatus {
  ALIVE = 'ALIVE',
  DEAD = 'DEAD',
  UNKNOWN = 'UNKNOWN',
}

export enum CharacterGender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  UNKNOWN = 'UNKNOWN',
}

registerEnumType(CharacterStatus, {
  name: 'CharacterStatus',
  description: 'The status of a character',
});

registerEnumType(CharacterGender, {
  name: 'CharacterGender',
  description: 'The gender of a character',
});
