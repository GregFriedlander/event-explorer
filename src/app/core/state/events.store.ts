import { computed, effect, inject, signal } from '@angular/core';
import { signalStore, withMethods } from '@ngrx/signals';
import { SearchQueryStore } from './search-query.store';
import { PaginationStore } from './pagination.store';
import { BookmarksStore } from './bookmarks.store';
import { EventsApiClient } from '../data/events-api-client.service';
import { EventCardVM } from '../../shared/models/ticketmaster.model';

export const EventsStore = signalStore(
  { providedIn: 'root' },
  withMethods((store) => {
    const client = inject(EventsApiClient);
    const query = inject(SearchQueryStore);
    const page = inject(PaginationStore);
    const bm = inject(BookmarksStore);

    const apiKey = signal('JNPYMmObgc4jsMqbyJiJ8RCUdH7lmw0w');

    const resource = client.eventsResource(
      apiKey,
      query.keyword,
      query.zip,
      page.pageNumber,
      page.pageSize
    );

    const isLoading = computed(() => resource.isLoading());

    const items = computed(() =>
      resource.hasValue() ? resource.value()._embedded?.events ?? [] : []
    );

    const cards = computed<EventCardVM[]>(() => {
      const ids = bm.list();
      return items().map((e: any) => ({ ...e, bookmarked: ids.has(e.id) }));
    });

    const bookmarkedCards = computed(() => cards().filter((c) => c.bookmarked));

    // Sync totals into pagination
    effect(() => {
      if (resource.hasValue()) {
        const p = resource.value().page ?? { totalElements: 0, totalPages: 0 };
        page.setTotals(p.totalElements ?? 0, p.totalPages ?? 0);
      }
    });

    return {
      // selectors
      items,
      cards,
      bookmarkedCards,
      pageInfo: page.pageInfo,
      isLoading,
      rangeLabel: (page as any).rangeLabel,
      // commands
      submitSearch(keyword: string, zip: string) {
        query.setQuery(keyword, zip);
        page.setPage(0);
      },
      setBookmark(id: string, v: boolean) {
        bm.set(id, v);
      },
      // bookmarkModel: (id: string) => bm.model(id),
      nextPage: () => page.next(),
      prevPage: () => page.prev(),
      setPageSize: (n: number) => page.setSize(n),
    };
  })
);
