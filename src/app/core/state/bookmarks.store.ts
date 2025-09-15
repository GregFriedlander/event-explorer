// app/core/state/bookmarks.store.ts
import { computed, effect, model } from '@angular/core';
import { signalStore, withState, withMethods, patchState, withComputed } from '@ngrx/signals';

interface BookmarksState {
  ids: Set<string>;
}

export const BookmarksStore = signalStore(
  { providedIn: 'root' },
  withState<BookmarksState>({ ids: new Set<string>() }),
  withComputed((store) => ({
    list: computed(() => store.ids()),
  })),

  withMethods((store) => ({
    // Immutable update of the Set to trigger change detection
    set(id: string, value: boolean) {
      const next = new Set(store.ids());
      value ? next.add(id) : next.delete(id);
      patchState(store, { ids: next });
    },

    toggle(id: string) {
      (store as any).set(id, !store.ids().has(id));
    },

    // Parameterized selector -> returns a computed
    has(id: string) {
      return computed(() => store.ids().has(id));
    },

    // TODO: I don't think I need this

    // Two-way model per id for [(bookmarked)]
    // model(id: string) {
    //   const m = model<boolean>(store.ids().has(id));

    //   // service -> model
    //   effect(() => {
    //     const v = store.ids().has(id);
    //     if (m() !== v) m.set(v);
    //   });

    //   // model -> service
    //   effect(() => {
    //     const v = m();
    //     const curr = store.ids().has(id);
    //     if (v !== curr) (store as any).set(id, v);
    //   });

    //   return m;
    // },
  }))
);
