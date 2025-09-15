// Testing stub for ModalService
// Mirrors the public API used in app code

// Allow compilation when Jasmine types aren’t present
declare const jasmine: any;

export class ModalServiceStub {
  private _spy(name: string): any {
    try {
      return typeof jasmine !== 'undefined' && jasmine?.createSpy
        ? jasmine.createSpy(name)
        : (() => undefined);
    } catch {
      return () => undefined;
    }
  }

  // Components only call this; they don't use the return
  openEventDetail = this._spy('openEventDetail');
}

