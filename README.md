# Fullstack Task (NestJS + Next.js)

## Backend (NestJS + Prisma + GraphQL)

1. `cd task-backend`
2. `npm install`
3. `npx prisma generate`
4. `npx prisma migrate dev --name init --preview-feature` (or `npm run prisma:migrate`)
5. `npm run prisma:seed`
6. `npm run start:dev`

- GraphQL endpoint: `http://localhost:3000/graphql`
- query:
  ```graphql
  query GetCharacters($status: CharacterStatus, $gender: CharacterGender, $search: String, $skip: Int, $take: Int) {
    characters(status: $status, gender: $gender, search: $search, skip: $skip, take: $take) {
      id name image status gender description
    }
  }
  ```

## Frontend (Next.js + React Query + nuqs + GraphQL Codegen)

1. `cd task-frontend`
2. `npm install`
3. `npm run codegen` (GraphQL code generation)
4. `npm run dev`

- Uygulama: `http://localhost:3001` (varsayılan port 3000 olabilir, backend çakışmasını önlemek için `PORT=3001 npm run dev` veya `package.json` `dev` çalıştırın)

## Notlar
- Backend filtering ve arama sorguları sunucuda yapılır.
- Frontend filtreler URL parametrelerini `nuqs` ile senkronize eder.
