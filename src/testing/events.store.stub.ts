import { signal } from '@angular/core';
import { EventCardVM, Page } from '../app/shared/models/ticketmaster.model';

// Allow compilation in non-test TypeScript contexts
declare const jasmine: any;

// Minimal stub that mirrors the public shape of EventsStore
// Use in tests: { provide: EventsStore, useValue: new EventsStoreStub() }
export class EventsStoreStub {
  private _items = signal<any[]>([]);
  private _cards = signal<EventCardVM[]>([]);
  private _bookmarkedCards = signal<EventCardVM[]>([]);
  private _isLoading = signal<boolean>(false);
  private _pageInfo = signal<Page>({ number: 0, size: 20, totalElements: 0, totalPages: 0 });
  private _rangeLabel = signal<string>('');

  // selectors (readonly signals)
  items = this._items.asReadonly();
  cards = this._cards.asReadonly();
  bookmarkedCards = this._bookmarkedCards.asReadonly();
  pageInfo = this._pageInfo.asReadonly();
  isLoading = this._isLoading.asReadonly();
  rangeLabel = this._rangeLabel.asReadonly();

  // test helpers to control state
  setItems(v: any[]) { this._items.set(v); }
  setCards(v: EventCardVM[]) { this._cards.set(v); }
  setBookmarkedCards(v: EventCardVM[]) { this._bookmarkedCards.set(v); }
  setLoading(v: boolean) { this._isLoading.set(v); }
  setPageInfo(v: Page) { this._pageInfo.set(v); }
  setRangeLabel(v: string) { this._rangeLabel.set(v); }

  // commands (spies so tests can assert calls)
  private _spy(name: string): any {
    try {
      return typeof jasmine !== 'undefined' && jasmine?.createSpy
        ? jasmine.createSpy(name)
        : (() => undefined);
    } catch {
      return () => undefined;
    }
  }
  submitSearch = this._spy('submitSearch');
  setBookmark = this._spy('setBookmark');
  nextPage = this._spy('nextPage');
  prevPage = this._spy('prevPage');
  setPageSize = this._spy('setPageSize');
}
