import { Component, computed, effect, inject, signal } from '@angular/core';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { EventCardVM, EventSummary } from '../../shared/models/ticketmaster.model';
import { BookmarkToggle } from '../../shared/bookmark-toggle/bookmark-toggle';
import { ModalService } from '../../core/modal.sevice';
import { EventsStore } from '../../core/state/events.store';
import { SearchQueryStore } from '../../core/state/search-query.store';
import { PaginationStore } from '../../core/state/pagination.store';
import { BookmarksStore } from '../../core/state/bookmarks.store';
import { EventGridComponent } from './ui/event-grid/event-grid.component';
import { PaginationControlsComponent } from './ui/pagination-controls/pagination-controls.component';
import { ResultsHeaderComponent } from './ui/results-header/results-header.component';
import { SearchFormComponent } from './ui/search-form/search-form.component';

@Component({
  selector: 'app-search',
  imports: [
    ReactiveFormsModule,
    CommonModule,
    BookmarkToggle,
    SearchFormComponent,
    ResultsHeaderComponent,
    PaginationControlsComponent,
    EventGridComponent,
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  events = inject(EventsStore);
  pagination = inject(PaginationStore);
  searchQuery = inject(SearchQueryStore);
  bookmarks = inject(BookmarksStore);
  private modal = inject(ModalService);

  openDetails(event: EventCardVM | any) {
    this.modal.openEventDetail(event);
  }

  allEvents = this.events.cards;

  constructor() {
    effect(() => {
      console.log('all events', this.allEvents());
    });
  }
}
