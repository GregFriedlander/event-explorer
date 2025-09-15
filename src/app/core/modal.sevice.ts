// core/modal.service.ts
import {
  ComponentRef,
  EnvironmentInjector,
  createComponent,
  inputBinding,
  outputBinding,
  inject,
  Injectable,
  ApplicationRef,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import type { EventCardVM, EventSummary } from '../shared/models/ticketmaster.model';
import { EventDetailModalComponent } from '../features/event-detail-modal/event-detail-modal';

@Injectable({ providedIn: 'root' })
export class ModalService {
  private readonly env = inject(EnvironmentInjector);
  private readonly appRef = inject(ApplicationRef);
  private readonly doc: Document = inject(DOCUMENT);

  openEventDetail(event: EventCardVM | EventSummary): {
    ref: ComponentRef<EventDetailModalComponent>;
    close: () => void;
  } {
    // host element for the overlay
    const host = this.doc.createElement('div');
    this.doc.body.appendChild(host);

    // (optional) lock scroll while modal is open
    const prevFocus = this.doc.activeElement as HTMLElement | null;
    this.doc.body.classList.add('overflow-hidden');

    // create the component
    const ref: ComponentRef<EventDetailModalComponent> = createComponent(
      EventDetailModalComponent,
      {
        environmentInjector: this.env,
        hostElement: host,
        bindings: [
          // pass the full event object you already have
          inputBinding('event', () => event),
          // wire the close output to destroy logic
          outputBinding('close', () => this.close(ref, host, prevFocus)),
        ],
      }
    );

    this.appRef.attachView(ref.hostView);

    // 🔴 IMPORTANT: ensure first render sees bound inputs
    ref.changeDetectorRef.detectChanges();

    // return handle for manual close if you need it
    return {
      ref,
      close: () => this.close(ref, host, prevFocus),
    };
  }

  private close(
    ref: ComponentRef<EventDetailModalComponent>,
    host: HTMLElement,
    prevFocus: HTMLElement | null
  ) {
    this.appRef.detachView(ref.hostView);
    ref?.destroy();
    host.remove();
    this.doc.body.classList.remove('overflow-hidden');
    // restore focus on next microtask for safety
    queueMicrotask(() => prevFocus?.focus());
  }
}
