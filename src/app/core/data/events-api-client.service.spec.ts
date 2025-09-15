// TODO: Come back to this bc I don't understand how to test resources

// import { provideZonelessChangeDetection, signal, effect } from '@angular/core';
// import { TestBed } from '@angular/core/testing';
// import { provideHttpClient } from '@angular/common/http';
// import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
// import { EventsApiClient } from './events-api-client.service';
// import { ApiResponse, Page } from '../../shared/models/ticketmaster.model';

// // Runtime assertion to narrow that `page` exists
// function expectHasPage(v: ApiResponse | undefined): asserts v is ApiResponse & { page: Page } {
//   expect(v).toBeTruthy();
//   expect(v!.page).toBeTruthy();
// }

// describe(EventsApiClient.name, () => {
//   let svc: EventsApiClient;
//   let httpMock: HttpTestingController;

//   beforeEach(() => {
//     TestBed.configureTestingModule({
//       providers: [
//         provideZonelessChangeDetection(),
//         provideHttpClient(),
//         provideHttpClientTesting(),
//         EventsApiClient,
//       ],
//     });

//     svc = TestBed.inject(EventsApiClient);
//     httpMock = TestBed.inject(HttpTestingController);
//   });

//   afterEach(() => {
//     httpMock.verify();
//   });

//   it('builds the correct GET request with query params and exposes the value via signal', async () => {
//     const apiKey = signal('TEST_KEY');
//     const keyword = signal('techno');
//     const zip = signal('10001');
//     const pageNumber = signal(2);
//     const pageSize = signal(10);

//     // Create the resource inside an injection context.
//     const resource = TestBed.runInInjectionContext(() =>
//       svc.eventsResource(apiKey, keyword, zip, pageNumber, pageSize)
//     );

//     // 👇 Consume the value once to trigger the HTTP request.
//     resource.value();

//     // Let the microtask that schedules the request settle.
//     await Promise.resolve();

//     const req = httpMock.expectOne(
//       (r) =>
//         r.url.includes('/events.json') &&
//         r.params.get('apikey') === 'TEST_KEY' &&
//         r.params.get('keyword') === 'techno' &&
//         r.params.get('postalCode') === '10001' &&
//         r.params.get('page') === '2' &&
//         r.params.get('size') === '10'
//     );
//     expect(req.request.method).toBe('GET');

//     const mock: ApiResponse = {
//       page: { number: 2, size: 10, totalElements: 0, totalPages: 0 },
//       _embedded: undefined,
//       _links: undefined,
//     } as any;
//     req.flush(mock);

//     const result = resource.value();
//     expectHasPage(result);
//     expect(result.page.number).toBe(2);
//     expect(result.page.size).toBe(10);
//   });

//   it('re-fetches when a dependent signal changes (page)', async () => {
//     const apiKey = signal('KEY');
//     const keyword = signal('rock');
//     const zip = signal('02134');
//     const pageNumber = signal(0);
//     const pageSize = signal(20);

//     const resource = TestBed.runInInjectionContext(() =>
//       svc.eventsResource(apiKey, keyword, zip, pageNumber, pageSize)
//     );

//     const emissions: ApiResponse[] = [];

//     // Create a consumer so httpResource tracks the signals and re-fetches
//     TestBed.runInInjectionContext(() => {
//       effect(() => {
//         const v = resource.value(); // reading triggers fetch
//         if (v) emissions.push(v);
//       });
//     });

//     // Give the effect a microtask to run and schedule the request
//     await Promise.resolve();

//     const r1 = httpMock.expectOne(
//       (req) => req.params.get('page') === '0' && req.params.get('size') === '20'
//     );
//     r1.flush({ page: { number: 0, size: 20, totalElements: 100, totalPages: 5 } } as ApiResponse);

//     // Trigger re-fetch
//     pageNumber.set(1);

//     // Let the second request get scheduled
//     await Promise.resolve();

//     const r2 = httpMock.expectOne(
//       (req) => req.params.get('page') === '1' && req.params.get('size') === '20'
//     );
//     r2.flush({ page: { number: 1, size: 20, totalElements: 100, totalPages: 5 } } as ApiResponse);

//     expect(emissions.length).toBe(2);
//     const first = emissions[0]!;
//     const second = emissions[1]!;
//     expectHasPage(first);
//     expectHasPage(second);
//     expect(first.page.number).toBe(0);
//     expect(second.page.number).toBe(1);
//   });
// });
