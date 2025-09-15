import { Component, computed, HostListener, input, output, TemplateRef } from '@angular/core';
import { EventCardVM, EventSummary } from '../models/ticketmaster.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-event-card',
  imports: [CommonModule],
  templateUrl: './event-card.html',
  styleUrl: './event-card.scss',
})
export class EventCard {
  event = input.required<EventSummary | EventCardVM>({});
  actionsTpl = input<TemplateRef<any> | undefined>(undefined);

  cardClick = output<void>(); // parent will open the modal

  open() {
    this.cardClick.emit();
  }

  // prevent page scroll on Space
  onSpace(e: Event) {
    (e as KeyboardEvent).preventDefault();
    this.open();
  }
}
