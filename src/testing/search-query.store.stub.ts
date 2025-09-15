import { signal } from '@angular/core';

// Allow compilation in non-test TypeScript contexts
declare const jasmine: any;

// Mirrors the public API of SearchQueryStore
export class SearchQueryStoreStub {
  private _keyword = signal<string>('');
  private _zip = signal<string>('');

  // selectors
  keyword = this._keyword.asReadonly();
  zip = this._zip.asReadonly();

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
  setQuery = this._spy('setQuery');
  reset = this._spy('reset');

  // test helpers to control state directly
  setKeyword(v: string) { this._keyword.set(v); }
  setZip(v: string) { this._zip.set(v); }
}

