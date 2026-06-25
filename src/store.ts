import { create } from 'zustand';
import { Policy } from './types';
import { fetchPolicies } from './api';

interface PolicyState {
  policies: Policy[];
  isLoading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  setPage: (page: number) => void;
  loadPolicies: () => Promise<void>;
}

export const usePolicyStore = create<PolicyState>((set) => ({
  policies: [],
  isLoading: false,
  error: null,
  page: 1,
  pageSize: 3,
  setPage: (page) => set({ page }),
  loadPolicies: async () => {
    set({ isLoading: true, error: null });
    try {
      const policies = await fetchPolicies();
      const activeSorted = policies
        .filter((policy) => policy.status === 'Active')
        .sort((a, b) => a.policyStart.localeCompare(b.policyStart));
      set({ policies: activeSorted });
    } catch (error) {
      set({ error: 'Unable to load policies. Please try again.', policies: [] });
    } finally {
      set({ isLoading: false });
    }
  },
}));
