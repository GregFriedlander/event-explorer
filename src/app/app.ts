import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Search } from './features/search/search';
import { NavigationHeader } from './shared/navigation-header/navigation-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavigationHeader],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('event-explorer');
}
