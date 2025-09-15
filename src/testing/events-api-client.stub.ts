import { signal, Signal } from '@angular/core';
import { ApiResponse } from '../app/shared/models/ticketmaster.model';

// Minimal resource-like interface our app uses
export interface EventsResourceStub {
  isLoading(): boolean;
  hasValue(): boolean;
  value(): ApiResponse | undefined;
  // test helpers
  setLoading(v: boolean): void;
  setValue(v: ApiResponse | undefined): void;
}

export class EventsApiClientStub {
  // keep last created resource for tests to control
  lastResource?: EventsResourceStub;

  eventsResource(
    _apiKey: Signal<string>,
    _keyword: Signal<string>,
    _zip: Signal<string>,
    _pageNumber: Signal<number>,
    _pageSize: Signal<number>
  ): EventsResourceStub {
    const _loading = signal<boolean>(false);
    const _value = signal<ApiResponse | undefined>(undefined);

    const resource: EventsResourceStub = {
      isLoading: () => _loading(),
      hasValue: () => _value() != null,
      value: () => _value(),
      setLoading: (v: boolean) => _loading.set(v),
      setValue: (v: ApiResponse | undefined) => _value.set(v),
    };

    this.lastResource = resource;
    return resource;
  }
}

