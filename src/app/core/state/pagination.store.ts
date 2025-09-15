import { computed } from '@angular/core';
import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';

export interface PaginationState {
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export const PaginationStore = signalStore(
  { providedIn: 'root' },
  withState<PaginationState>({ pageNumber: 0, pageSize: 20, totalElements: 0, totalPages: 0 }),
  withComputed((store) => {
    const pageInfo = computed(() => ({
      number: store.pageNumber(),
      size: store.pageSize(),
      totalElements: store.totalElements(),
      totalPages: store.totalPages(),
    }));
    const rangeLabel = computed(() => {
      const p = pageInfo();
      const start = p.totalElements ? p.number * p.size + 1 : 0;
      const end = Math.min((p.number + 1) * p.size, p.totalElements || 0);
      return p.totalElements ? `Showing ${start}–${end} of ${p.totalElements}` : '';
    });

    return { pageInfo, rangeLabel };
  }),
  withMethods((store) => {
    function setTotals(totalElements: number, totalPages: number) {
      patchState(store, { totalElements, totalPages });
    }

    function setPage(n: number) {
      const max = store.totalPages() - 1;
      if (n < 0 || (max >= 0 && n > max)) return;
      patchState(store, { pageNumber: n });
    }

    function next() {
      setPage(store.pageNumber() + 1);
    }
    function prev() {
      setPage(store.pageNumber() - 1);
    }

    function setSize(size: number) {
      if (size <= 0) return;
      patchState(store, { pageSize: size, pageNumber: 0 });
    }

    return { setTotals, setPage, next, prev, setSize };
  })
);
