import React from 'react';
import { Country, University } from './types';

// Provide a helper to load local sample images from `data_img` using Vite's glob API.
// We return an async function because the non-eager glob returns async loaders.
export const getSampleImages = async (): Promise<string[]> => {
  // Use Vite's glob with query to return asset URLs. Use import: 'default' to get the URL string.
  // @ts-ignore
  const modules = import.meta.glob('./data_img/*.{jpg,jpeg,png}', { query: '?url', import: 'default' }) as Record<string, () => Promise<string>>;
  const entries = Object.entries(modules).sort(([a], [b]) => a.localeCompare(b));
  const results: string[] = [];
  for (const [, loader] of entries) {
    try {
      // loader returns a promise resolving to the asset URL
      const url = await loader();
      results.push(url as string);
    } catch (err) {
      // ignore failed loads
    }
  }
  return results;
};

export const UNIVERSITY_DATA: Record<Country, University> = {
  VIETNAM: {
    name: 'HCM University of Technology and Education',
    vietnameseName: 'TRƯỜNG ĐẠI HỌC SƯ PHẠM KỸ THUẬT TP. HCM',
    logo: '', // Not used for this complex layout
    logos: {
      hcmute: `data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMjgiIGZpbGw9IiMwMDVENUIiLz4KPHBhdGggZD0iTTMyIDQwQzM2LjQxODMgNDAgNDAgMzYuNDE4MyA0MCAzMkMzMi40NDY3IDMyIDMyIDMyLjQ0NjcgMzIgMzJWMzEuOTM3NkMyNy45NDkgMzEuNzAyNCAyNC4yOTc2IDI4LjA1MSAyNCAyNEwyMy41IDIzLjVDMjMuNzAyNCAyNy45NDkgMjcuNDk5IDMxLjQ5OSA_MiAzMS45Mzc2VjMyQzMyIDMyLjQ0NjcgMzEuNTUyMyAzMiAzMS4wNjI0IDMySDMwLjVDMzAuMjM0NSAzNi4yMDkgMzAuNjE0NSA0MCAzMiA0MFoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik00MCAzMkM0MC4yNjU1IDMyIDQwLjUgMzEuNzY1NSA0MC41IDMxLjVDNDAuMjAyNCAyNy4wNTEgMzYuNTAxIDIzLjUwMSAzMiAyMy4wNjI0VjIyLjVDMzEuNTUyMyAyMi41IDMyIDIyLjk0NjcgMzIgMjMuNDM3NlYzMkM0MCAzMiA0MCAzMiA0MCAzMloiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0zMS45Mzc1IDI0QzM2LjUwMSAyNC4yOTc2IDQwIDI3Ljk0OSAzMiAzMS45Mzc1VjMySDQwQzM1LjgwNzYgMjQuNzM4MyAzMS45Mzc1IDI0IDMxLjkzNzUgMjRaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMzIgMTZMMzIgMjBDMzIgMjAgMzggMjIgNDAgMjZMMzIgMjVMMzIgMjZMMjQgMjZMMzAgMjJMMzIgMjBMMzIgMTZaIiBmaWxsPSIjRkZDRTAwIi8+Cjwvc3ZnPgo=`,
    },
    subtitle: 'THẺ SINH VIÊN',
    themeColor: '#00509E',
  },
};

export const COUNTRIES: { id: Country; name: string; flag: string; }[] = [
  { id: 'VIETNAM', name: 'Vietnam', flag: '🇻🇳' },
];