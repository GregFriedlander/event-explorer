import { Component, computed, inject, OnInit } from '@angular/core';
import { EventCard } from '../../shared/event-card/event-card';
import { BookmarkToggle } from '../../shared/bookmark-toggle/bookmark-toggle';
import { ModalService } from '../../core/modal.sevice';
import { EventCardVM } from '../../shared/models/ticketmaster.model';
import { BookmarksStore } from '../../core/state/bookmarks.store';
import { EventsStore } from '../../core/state/events.store';
import { EventGridComponent } from '../search/ui/event-grid/event-grid.component';

@Component({
  selector: 'app-bookmarked-events',
  imports: [
    // BookmarkToggle,
    EventGridComponent,
  ],
  templateUrl: './bookmarked-events.html',
  styleUrl: './bookmarked-events.scss',
})
export class BookmarkedEvents implements OnInit {
  bookmarks = inject(BookmarksStore);
  events = inject(EventsStore);
  modal = inject(ModalService);

  // client-side sort example (optional)
  sorted = computed(() =>
    [...this.events.bookmarkedCards()].sort((a, b) =>
      (a.dates?.start?.localDate ?? '').localeCompare(b.dates?.start?.localDate ?? '')
    )
  );

  clearAll() {
    // clear by setting false for each id
    const ids = this.events.bookmarkedCards().map((e) => e.id);
    ids.forEach((id) => this.bookmarks.set(id, false));
  }

  ngOnInit(): void {
    console.log('bookmarks on bookmark page: ', this.events.bookmarkedCards());
  }

  // TODO: move this and the one in search component to a single place
  openDetails(event: EventCardVM) {
    console.log('details for: ', event);

    this.modal.openEventDetail(event);
  }
}
