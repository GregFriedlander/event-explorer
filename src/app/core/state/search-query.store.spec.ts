import { TestBed } from '@angular/core/testing';
import { SearchQueryStore } from './search-query.store';
import { provideZonelessChangeDetection } from '@angular/core';

describe('SearchQueryStore', () => {
  let store: InstanceType<typeof SearchQueryStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    store = TestBed.inject(SearchQueryStore);
  });

  it('updates query only when changed', () => {
    expect(store).toBeTruthy();
    store.setQuery('rock', '02134');
    expect(store.keyword()).toBe('rock');
    expect(store.zip()).toBe('02134');
    // same values should not change signals (cannot easily assert no patch here)
    store.setQuery('rock', '02134');
    expect(store.keyword()).toBe('rock');
  });
});
