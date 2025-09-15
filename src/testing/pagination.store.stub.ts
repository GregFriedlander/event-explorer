import { computed, signal } from '@angular/core';
import { Page } from '../app/shared/models/ticketmaster.model';

// Allow compilation in non-test TypeScript contexts
declare const jasmine: any;

// Mirrors the public API of PaginationStore
export class PaginationStoreStub {
  // state signals
  private _pageNumber = signal<number>(0);
  private _pageSize = signal<number>(20);
  private _totalElements = signal<number>(0);
  private _totalPages = signal<number>(0);

  // exposed selectors
  pageNumber = this._pageNumber.asReadonly();
  pageSize = this._pageSize.asReadonly();
  totalElements = this._totalElements.asReadonly();
  totalPages = this._totalPages.asReadonly();

  pageInfo = computed<Page>(() => ({
    number: this._pageNumber(),
    size: this._pageSize(),
    totalElements: this._totalElements(),
    totalPages: this._totalPages(),
  }));

  rangeLabel = computed<string>(() => {
    const p = this.pageInfo();
    const start = p.totalElements ? p.number * p.size + 1 : 0;
    const end = Math.min((p.number + 1) * p.size, p.totalElements || 0);
    return p.totalElements ? `Showing ${start}–${end} of ${p.totalElements}` : '';
  });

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
  setTotals = this._spy('setTotals');
  setPage = this._spy('setPage');
  next = this._spy('next');
  prev = this._spy('prev');
  setSize = this._spy('setSize');

  // test helpers to control state directly
  setPageNumber(n: number) { this._pageNumber.set(n); }
  setPageSize(n: number) { this._pageSize.set(n); }
  setTotalElements(n: number) { this._totalElements.set(n); }
  setTotalPages(n: number) { this._totalPages.set(n); }
  setAll(p: Partial<Page>) {
    if (p.number !== undefined) this._pageNumber.set(p.number);
    if (p.size !== undefined) this._pageSize.set(p.size);
    if (p.totalElements !== undefined) this._totalElements.set(p.totalElements);
    if (p.totalPages !== undefined) this._totalPages.set(p.totalPages);
  }
}

