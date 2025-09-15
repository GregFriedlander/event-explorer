import { CommonModule } from '@angular/common';
import { Component, ContentChild, input, output, TemplateRef } from '@angular/core';
import { EventCard } from '../../../../shared/event-card/event-card';

@Component({
  selector: 'app-event-grid',
  imports: [CommonModule, EventCard],
  templateUrl: './event-grid.component.html',
  styleUrl: './event-grid.component.scss',
})
export class EventGridComponent {
  events = input.required<any[]>();
  loading = input<boolean>(false);
  // how many skeletons to show while loading
  skeletonCount = input<number>(8);

  openDetails = output<any>();
  @ContentChild(TemplateRef) actionsTpl?: TemplateRef<any>;

  // helper to create N placeholders
  get placeholders(): number[] {
    return Array.from({ length: this.skeletonCount() }, (_, i) => i);
  }
}
