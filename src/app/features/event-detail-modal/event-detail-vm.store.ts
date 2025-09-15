import { computed, effect, signal } from '@angular/core';
import { EventCardVM, EventSummary } from '../../shared/models/ticketmaster.model';

/** Feature-scoped VM store for the Event Detail modal. */
export function createEventDetailVMStore() {
  // raw input (set by the modal)
  const event = signal<EventCardVM | EventSummary | undefined>(undefined);

  // tiny gate to let the skeleton show very briefly
  const ready = signal(false);

  // when event changes, arm a short delay -> ready = true
  effect(() => {
    const e = event();
    if (!e) {
      ready.set(false);
      return;
    }
    const t = setTimeout(() => ready.set(true), 250); // tweak 200–400ms
    return () => clearTimeout(t);
  });

  // ---- derived fields (UI values) ----
  const name = computed(() => event()?.name ?? '');
  const imageUrl = computed(() => event()?.images?.[0]?.url ?? 'assets/placeholder.png');
  const ticketsUrl = computed(() => event()?.url ?? '');

  // Combine localDate + localTime -> ISO string for DatePipe
  const isoStart = computed(() => {
    const d = event()?.dates?.start?.localDate ?? '';
    const t = event()?.dates?.start?.localTime ?? '';
    return d && t ? `${d}T${t}` : '';
  });

  const venueName = computed(() => event()?._embedded?.venues?.[0]?.name ?? '—');
  const venueCityState = computed(() => {
    const v = event()?._embedded?.venues?.[0];
    const city = v?.city?.name ?? '';
    const state = v?.state?.name ?? v?.country?.name ?? '';
    return city && state ? `${city}, ${state}` : city || state || '—';
  });

  // ---- public API ----
  return {
    // inputs
    setEvent: (e: EventCardVM | EventSummary) => event.set(e),

    // selectors
    event,
    ready,
    name,
    imageUrl,
    ticketsUrl,
    isoStart,
    venueName,
    venueCityState,
  };
}
