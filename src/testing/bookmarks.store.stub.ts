import { computed, signal } from '@angular/core';

// Allow compilation in non-test TypeScript contexts
declare const jasmine: any;

// Mirrors the public API of BookmarksStore
export class BookmarksStoreStub {
  private _ids = signal<Set<string>>(new Set());

  // selectors
  list = this._ids.asReadonly(); // returns Set<string>
  has(id: string) {
    return computed(() => this._ids().has(id));
  }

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
  set = this._spy('set');
  toggle = this._spy('toggle');

  // test helpers to control state directly
  setIds(v: Iterable<string> | Set<string>) {
    this._ids.set(new Set(v as any));
  }
  addId(id: string) {
    const next = new Set(this._ids());
    next.add(id);
    this._ids.set(next);
  }
  removeId(id: string) {
    const next = new Set(this._ids());
    next.delete(id);
    this._ids.set(next);
  }
  clearIds() {
    this._ids.set(new Set());
  }
}

