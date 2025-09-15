import { provideZonelessChangeDetection } from '@angular/core';

import { ModalService } from '../app/core/modal.sevice';
import { EventsApiClient } from '../app/core/data/events-api-client.service';
import { BookmarksStore } from '../app/core/state/bookmarks.store';
import { EventsStore } from '../app/core/state/events.store';
import { PaginationStore } from '../app/core/state/pagination.store';
import { SearchQueryStore } from '../app/core/state/search-query.store';
import { BookmarksStoreStub } from './bookmarks.store.stub';
import { EventsStoreStub } from './events.store.stub';
import { PaginationStoreStub } from './pagination.store.stub';
import { SearchQueryStoreStub } from './search-query.store.stub';
import { ModalServiceStub } from './modal.service.stub';
import { EventsApiClientStub } from './events-api-client.stub';

export function provideCoreStoreStubs() {
  return [
    provideZonelessChangeDetection(),
    { provide: EventsApiClient, useClass: EventsApiClientStub },
    { provide: EventsStore, useClass: EventsStoreStub },
    { provide: PaginationStore, useClass: PaginationStoreStub },
    { provide: SearchQueryStore, useClass: SearchQueryStoreStub },
    { provide: BookmarksStore, useClass: BookmarksStoreStub },
    { provide: ModalService, useClass: ModalServiceStub },
  ];
}
