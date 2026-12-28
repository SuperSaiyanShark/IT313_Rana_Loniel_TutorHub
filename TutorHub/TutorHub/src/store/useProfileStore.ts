import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileState = {
  photosByUser: Record<string, string>;
  setPhotoUri: (userId: string, uri: string | null) => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      photosByUser: {},
      setPhotoUri: (userId, uri) =>
        set((state) => {
          const next = { ...state.photosByUser };
          if (uri) {
            next[userId] = uri;
          } else {
            delete next[userId];
          }
          return { photosByUser: next };
        }),
    }),
    {
      name: 'tutorhub:profile:v1',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);