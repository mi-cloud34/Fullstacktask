'use client';

import { useQueryStates, parseAsString } from 'nuqs';
import { useMemo } from 'react';
import { useGetCharacters, Character, CharacterGender, CharacterStatus } from './graphql/generated';

const statusOptions: Array<CharacterStatus | ''> = ['', 'ALIVE', 'DEAD', 'UNKNOWN'];
const genderOptions: Array<CharacterGender | ''> = ['', 'MALE', 'FEMALE', 'UNKNOWN'];

export default function Home() {
  const [query, setQuery] = useQueryStates({
    status: parseAsString.withDefault(''),
    gender: parseAsString.withDefault(''),
    search: parseAsString.withDefault(''),
  });

  const variables = useMemo(() => {
    return {
      status: (query.status as CharacterStatus) || undefined,
      gender: (query.gender as CharacterGender) || undefined,
      search: query.search || undefined,
      skip: 0,
      take: 40,
    };
  }, [query.status, query.gender, query.search]);

  const { data, isLoading, error, refetch } = useGetCharacters(variables, {
    staleTime: 1000 * 60,
    queryKey: []
  });

  const characterList: Character[] = data?.characters ?? [];

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-900">
      <section className="mx-auto w-full max-w-6xl">
        <h1 className="mb-4 text-center text-3xl font-bold text-slate-800">Karakter Galerisi</h1>

        <div className="mb-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-4">
          <select
            className="rounded border p-2"
            value={query.status}
            onChange={(e) => setQuery({ status: e.target.value })}
          >
            {statusOptions.map((option) => (
              <option key={option || 'all'} value={option}>
                {option || 'Tüm Durumlar'}
              </option>
            ))}
          </select>

          <select
            className="rounded border p-2"
            value={query.gender}
            onChange={(e) => setQuery({ gender: e.target.value })}
          >
            {genderOptions.map((option) => (
              <option key={option || 'all'} value={option}>
                {option || 'Tüm Cinsiyetler'}
              </option>
            ))}
          </select>

          <input
            className="col-span-2 rounded border p-2"
            placeholder="Ad veya açıklamada ara"
            value={query.search}
            onChange={(e) => setQuery({ search: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                refetch();
              }
            }}
          />
        </div>

        {isLoading && <p className="text-center">Yükleniyor...</p>}
        {error && <p className="text-center text-red-600">Hata: {String(error)}</p>}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {characterList.map((character) => (
            <article
              key={character.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <img src={character.image} alt={character.name} className="h-48 w-full object-cover" />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{character.name}</h2>
                <p className="mt-1 text-sm text-slate-600 line-clamp-2">{character.description}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded bg-sky-100 px-2 py-1 text-sky-800">Status: {character.status}</span>
                  <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-800">Gender: {character.gender}</span>
                </div>
              </div>
            </article>
          ))}
          {!isLoading && characterList.length === 0 && (
            <p className="col-span-full text-center py-12 text-slate-500">Filtrelerinize uyan bir sonuç yok.</p>
          )}
        </div>

        <div className="mt-8 text-center">
          <a
            href="/admin"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-6 py-3 text-white hover:bg-slate-900 transition-colors"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Yönetici Paneli
          </a>
        </div>
      </section>
    </main>
  );
}

