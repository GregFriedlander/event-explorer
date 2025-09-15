import { Injectable } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';

export interface SearchQueryState {
  keyword: string;
  zip: string;
}

export const initialSearchQueryState: SearchQueryState = { keyword: '', zip: '02134' };

export const SearchQueryStore = signalStore(
  { providedIn: 'root' },
  withState<SearchQueryState>(initialSearchQueryState),
  withMethods((store) => ({
    setQuery(keyword: string, zip: string) {
      const k = keyword.trim(),
        z = zip.trim();
      if (k !== store.keyword() || z !== store.zip()) {
        patchState(store, { keyword: k, zip: z });
      }
    },
    reset() {
      patchState(store, { keyword: '', zip: '' });
    },
  }))
);
