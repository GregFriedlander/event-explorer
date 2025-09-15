import { TestBed } from '@angular/core/testing';
import { EventsStore } from './events.store';
import { EventsApiClient } from '../data/events-api-client.service';
import { EventsApiClientStub } from '@testing';
import { provideZonelessChangeDetection } from '@angular/core';

describe('EventsStore', () => {
  let store: InstanceType<typeof EventsStore>;
  let api: EventsApiClientStub;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: EventsApiClient, useClass: EventsApiClientStub },
      ],
    });
    store = TestBed.inject(EventsStore);
    api = TestBed.inject(EventsApiClient) as unknown as EventsApiClientStub;
  });

  it('creates and exposes cards based on bookmarks', () => {
    expect(store).toBeTruthy();
    api.lastResource?.setValue({
      page: { number: 0, size: 20, totalElements: 1, totalPages: 1 },
      _embedded: { events: [{ id: '1', name: 'Test', url: '#' }] as any },
    } as any);
    const cards = store.cards();
    expect(cards.length).toBe(1);
    expect(cards[0].bookmarked).toBeFalse();
  });
});
