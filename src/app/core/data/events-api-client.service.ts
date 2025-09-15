import { Injectable, Signal } from '@angular/core';
import { ApiResponse } from '../../shared/models/ticketmaster.model';
import { httpResource } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EventsApiClient {
  private readonly url = 'https://app.ticketmaster.com/discovery/v2/events.json';

  eventsResource(
    apiKey: Signal<string>,
    keyword: Signal<string>,
    zip: Signal<string>,
    pageNumber: Signal<number>,
    pageSize: Signal<number>
  ) {
    return httpResource<ApiResponse>(() => ({
      url: this.url,
      method: 'GET',
      params: {
        apikey: apiKey(),
        keyword: keyword(),
        postalCode: zip(),
        page: String(pageNumber()),
        size: String(pageSize()),
        radius: '50',
        unit: 'miles',
      },
    }));
  }
}
