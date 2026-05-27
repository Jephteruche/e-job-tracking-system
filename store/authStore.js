import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { onAuthChange, signOut } from '@/lib/auth';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,        // Firebase user object
      profile: null,     // Firestore profile document
      loading: true,     // initial auth check in progress
      initialized: false,

      setAuth: ({ user, profile }) => set({ user, profile, loading: false, initialized: true }),
      clearAuth: () => set({ user: null, profile: null, loading: false }),
      setLoading: (loading) => set({ loading }),

      logout: async () => {
        await signOut();
        set({ user: null, profile: null });
      },

      // Call once on app mount to subscribe to Firebase auth state
      init: () => {
        if (get().initialized) return;
        const unsubscribe = onAuthChange((authData) => {
          if (authData) {
            set({ user: authData.user, profile: authData.profile, loading: false, initialized: true });
          } else {
            set({ user: null, profile: null, loading: false, initialized: true });
          }
        });
        return unsubscribe;
      },
    }),
    {
      name: 'ejob-auth',
      partialize: (state) => ({ profile: state.profile }), // only persist profile
    }
  )
);

export default useAuthStore;
