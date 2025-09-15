import { Component, effect, HostListener, inject, input, output } from '@angular/core';
import { EventCardVM, EventSummary } from '../../shared/models/ticketmaster.model';
import { BookmarkToggle } from '../../shared/bookmark-toggle/bookmark-toggle';
import { CommonModule, DatePipe } from '@angular/common';
import { BookmarksStore } from '../../core/state/bookmarks.store';
import { createEventDetailVMStore } from './event-detail-vm.store';

@Component({
  selector: 'app-event-detail-modal',
  imports: [BookmarkToggle, CommonModule, DatePipe],
  templateUrl: './event-detail-modal.html',
  styleUrl: './event-detail-modal.scss',
})
export class EventDetailModalComponent {
  private bookmarks = inject(BookmarksStore);

  // accept either VM or raw summary
  event = input.required<EventCardVM | EventSummary>();
  close = output<void>();

  // feature-scoped VM store
  vm = createEventDetailVMStore();

  constructor() {
    // push input into the store
    effect(() => {
      const e = this.event();
      if (e) this.vm.setEvent(e);
    });
  }

  isBookmarked = (id: string) => this.bookmarks.has(id)();
  setBookmark(id: string, value: boolean) {
    this.bookmarks.set(id, value);
  }

  @HostListener('document:keydown.escape') onEsc() {
    this.onClose();
  }
  onClose() {
    this.close.emit();
  }
}
