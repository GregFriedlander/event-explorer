import { TestBed } from '@angular/core/testing';
import { BookmarksStore } from './bookmarks.store';
import { provideZonelessChangeDetection } from '@angular/core';

describe('BookmarksStore', () => {
  let store: InstanceType<typeof BookmarksStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    store = TestBed.inject(BookmarksStore);
  });

  it('creates and toggles ids immutably', () => {
    expect(store).toBeTruthy();
    const before = store.list();
    store.set('x', true);
    const after = store.list();
    expect(before).not.toBe(after);
    expect(store.has('x')()).toBeTrue();
  });
});
