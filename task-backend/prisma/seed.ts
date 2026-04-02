import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const characters = [
    {
      name: 'Rick Sanchez',
      image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
      status: 'ALIVE',
      gender: 'MALE',
      description: 'A genius scientist who turns himself into a pickle.',
    },
    {
      name: 'Morty Smith',
      image: 'https://rickandmortyapi.com/api/character/avatar/2.jpeg',
      status: 'ALIVE',
      gender: 'MALE',
      description: 'Rick\'s anxious, insecure teenage grandson.',
    },
    {
      name: 'Summer Smith',
      image: 'https://rickandmortyapi.com/api/character/avatar/3.jpeg',
      status: 'ALIVE',
      gender: 'FEMALE',
      description: 'Rick\'s granddaughter, often dragged into adventures.',
    },
    {
      name: 'Jerry Smith',
      image: 'https://rickandmortyapi.com/api/character/avatar/4.jpeg',
      status: 'ALIVE',
      gender: 'MALE',
      description: 'Morty\'s father, an average man.',
    },
    {
      name: 'Beth Smith',
      image: 'https://rickandmortyapi.com/api/character/avatar/5.jpeg',
      status: 'ALIVE',
      gender: 'FEMALE',
      description: 'Morty\'s mother, a veterinary surgeon.',
    },
    {
      name: 'Mr. Poopy Butthole',
      image: 'https://rickandmortyapi.com/api/character/avatar/8.jpeg',
      status: 'ALIVE',
      gender: 'MALE',
      description: 'A mysterious character who appears to be a family friend.',
    },
    {
      name: 'Birdperson',
      image: 'https://rickandmortyapi.com/api/character/avatar/11.jpeg',
      status: 'DEAD',
      gender: 'MALE',
      description: 'Rick\'s alien best friend who joins the adventures.',
    },
    {
      name: 'Squanchy',
      image: 'https://rickandmortyapi.com/api/character/avatar/12.jpeg',
      status: 'ALIVE',
      gender: 'MALE',
      description: 'A feline humanoid who speaks fluent Squanchese.',
    },
    {
      name: 'Jessica',
      image: 'https://rickandmortyapi.com/api/character/avatar/14.jpeg',
      status: 'ALIVE',
      gender: 'FEMALE',
      description: 'The popular girl at Morty\'s school.',
    },
    {
      name: 'Abradolf Lincler',
      image: 'https://rickandmortyapi.com/api/character/avatar/18.jpeg',
      status: 'UNKNOWN',
      gender: 'MALE',
      description: 'A mysterious humanoid clone experiment.',
    },
  ];

  await prisma.character.deleteMany();
  for (const character of characters) {
    await prisma.character.create({ data: character });
  }
  console.log('Seed data created: ' + characters.length + ' characters');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
