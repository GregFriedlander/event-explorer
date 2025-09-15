// pagination.store.spec.ts
import { TestBed } from '@angular/core/testing';
import { PaginationStore } from './pagination.store';
import { provideZonelessChangeDetection } from '@angular/core';

// Optional helper you can reuse in other specs:
type StoreInstance<TCtor> = TCtor extends abstract new (...a: any) => infer R ? R : never;

describe('PaginationStore', () => {
  let store: InstanceType<typeof PaginationStore>; // 👈 instance type

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });

    // Provided in root, so we can inject directly
    store = TestBed.inject(PaginationStore);
  });

  it('sets size and moves pages within bounds', () => {
    expect(store).toBeTruthy();

    store.setTotals(100, 5);
    store.setSize(10);
    expect(store.pageInfo().size).toBe(10);

    store.setPage(1);
    expect(store.pageInfo().number).toBe(1);

    store.next();
    expect(store.pageInfo().number).toBe(2);

    store.prev();
    expect(store.pageInfo().number).toBe(1);
  });
});
