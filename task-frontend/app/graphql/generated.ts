import { useQuery, useMutation, UseQueryOptions, UseMutationResult } from '@tanstack/react-query';
import { request, gql } from 'graphql-request';

export type CharacterStatus = 'ALIVE' | 'DEAD' | 'UNKNOWN';
export type CharacterGender = 'MALE' | 'FEMALE' | 'UNKNOWN';

export interface Character {
  id: number;
  name: string;
  image: string;
  status: CharacterStatus;
  gender: CharacterGender;
  description: string;
}

export interface GetCharactersQueryVariables {
  status?: CharacterStatus;
  gender?: CharacterGender;
  search?: string;
  skip?: number;
  take?: number;
}

export interface GetCharactersQueryResponse {
  characters: Character[];
}

export interface CreateCharacterMutationVariables {
  input: {
    name: string;
    image: string;
    status: CharacterStatus;
    gender: CharacterGender;
    description: string;
  };
}

export interface CreateCharacterMutationResponse {
  createCharacter: Character;
}

export interface UpdateCharacterMutationVariables {
  id: number;
  input: {
    name?: string;
    image?: string;
    status?: CharacterStatus;
    gender?: CharacterGender;
    description?: string;
  };
}

export interface UpdateCharacterMutationResponse {
  updateCharacter: Character;
}

export interface DeleteCharacterMutationVariables {
  id: number;
}

export interface DeleteCharacterMutationResponse {
  deleteCharacter: Character;
}

const GetCharactersDocument = gql`
  query GetCharacters($status: CharacterStatus, $gender: CharacterGender, $search: String, $skip: Int, $take: Int) {
    characters(status: $status, gender: $gender, search: $search, skip: $skip, take: $take) {
      id
      name
      image
      status
      gender
      description
    }
  }
`;

const CreateCharacterDocument = gql`
  mutation CreateCharacter($input: CreateCharacterInput!) {
    createCharacter(input: $input) {
      id
      name
      image
      status
      gender
      description
    }
  }
`;

const UpdateCharacterDocument = gql`
  mutation UpdateCharacter($id: Int!, $input: UpdateCharacterInput!) {
    updateCharacter(id: $id, input: $input) {
      id
      name
      image
      status
      gender
      description
    }
  }
`;

const DeleteCharacterDocument = gql`
  mutation DeleteCharacter($id: Int!) {
    deleteCharacter(id: $id) {
      id
      name
      image
      status
      gender
      description
    }
  }
`;

const endpoint = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/graphql';

export const useGetCharacters = (
  variables: GetCharactersQueryVariables,
  options?: UseQueryOptions<GetCharactersQueryResponse>,
) => {
  return useQuery<GetCharactersQueryResponse>({
    queryKey: ['GetCharacters', variables],
    queryFn: async () => {
      return request<GetCharactersQueryResponse>(endpoint, GetCharactersDocument, variables);
    },
    ...options,
  });
};

export const useCreateCharacter = () => {
  return useMutation<CreateCharacterMutationResponse, unknown, CreateCharacterMutationVariables>({
    mutationFn: async (variables) => {
      return request<CreateCharacterMutationResponse>(endpoint, CreateCharacterDocument, variables);
    },
  });
};

export const useUpdateCharacter = () => {
  return useMutation<UpdateCharacterMutationResponse, unknown, UpdateCharacterMutationVariables>({
    mutationFn: async (variables) => {
      return request<UpdateCharacterMutationResponse>(endpoint, UpdateCharacterDocument, variables);
    },
  });
};

export const useDeleteCharacter = () => {
  return useMutation<DeleteCharacterMutationResponse, unknown, DeleteCharacterMutationVariables>({
    mutationFn: async (variables) => {
      return request<DeleteCharacterMutationResponse>(endpoint, DeleteCharacterDocument, variables);
    },
  });
};
