import { Component, input, model, OnInit } from '@angular/core';

@Component({
  selector: 'app-bookmark-toggle',
  imports: [],
  templateUrl: './bookmark-toggle.html',
  styleUrl: './bookmark-toggle.scss',
})
export class BookmarkToggle {
  bookmarked = model<boolean>(false);

  toggle() {
    this.bookmarked.set(!this.bookmarked());
  }
}
