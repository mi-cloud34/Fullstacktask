'use client';

import { useState } from 'react';
import { useGetCharacters, useCreateCharacter, useUpdateCharacter, useDeleteCharacter, Character, CharacterStatus, CharacterGender } from '../graphql/generated';

const statusOptions: CharacterStatus[] = ['ALIVE', 'DEAD', 'UNKNOWN'];
const genderOptions: CharacterGender[] = ['MALE', 'FEMALE', 'UNKNOWN'];

export default function AdminPage() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    image: '',
    status: 'ALIVE' as CharacterStatus,
    gender: 'MALE' as CharacterGender,
    description: '',
  });

  const { data, isLoading, refetch } = useGetCharacters({
    skip: 0,
    take: 50,
  });

  const createMutation = useCreateCharacter();
  const updateMutation = useUpdateCharacter();
  const deleteMutation = useDeleteCharacter();

  const characters = data?.characters ?? [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (isEditing && selectedCharacter) {
        await updateMutation.mutateAsync({
          id: selectedCharacter.id,
          input: formData,
        });
      } else {
        await createMutation.mutateAsync({
          input: formData,
        });
      }

      setFormData({
        name: '',
        image: '',
        status: 'ALIVE',
        gender: 'MALE',
        description: '',
      });
      setSelectedCharacter(null);
      setIsEditing(false);
      refetch();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleEdit = (character: Character) => {
    setSelectedCharacter(character);
    setFormData({
      name: character.name,
      image: character.image,
      status: character.status,
      gender: character.gender,
      description: character.description,
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Bu karakteri silmek istediğinizden emin misiniz?')) {
      try {
        await deleteMutation.mutateAsync({ id });
        refetch();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      image: '',
      status: 'ALIVE',
      gender: 'MALE',
      description: '',
    });
    setSelectedCharacter(null);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-center text-3xl font-bold text-slate-800">Karakter Yönetimi</h1>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">
              {isEditing ? 'Karakteri Düzenle' : 'Yeni Karakter Ekle'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">İsim</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Resim URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Durum</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as CharacterStatus })}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Cinsiyet</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as CharacterGender })}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {genderOptions.map((gender) => (
                    <option key={gender} value={gender}>
                      {gender}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700">Açıklama</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={createMutation.isPending || updateMutation.isPending}
                  className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                >
                  {isEditing ? 'Güncelle' : 'Ekle'}
                </button>

                {isEditing && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="rounded-md bg-slate-600 px-4 py-2 text-white hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
                  >
                    İptal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Characters List */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold">Karakterler ({characters.length})</h2>

            {isLoading ? (
              <p className="text-center text-slate-500">Yükleniyor...</p>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {characters.map((character) => (
                  <div
                    key={character.id}
                    className="flex items-center gap-4 rounded-lg border border-slate-200 p-4"
                  >
                    <img
                      src={character.image}
                      alt={character.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-slate-900">{character.name}</h3>
                      <p className="text-sm text-slate-600">{character.description.slice(0, 50)}...</p>
                      <div className="mt-1 flex gap-2 text-xs">
                        <span className="rounded bg-sky-100 px-2 py-1 text-sky-800">{character.status}</span>
                        <span className="rounded bg-emerald-100 px-2 py-1 text-emerald-800">{character.gender}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(character)}
                        className="rounded bg-yellow-500 px-3 py-1 text-sm text-white hover:bg-yellow-600"
                      >
                        Düzenle
                      </button>
                      <button
                        onClick={() => handleDelete(character.id)}
                        disabled={deleteMutation.isPending}
                        className="rounded bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600 disabled:opacity-50"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
