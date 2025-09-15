import { Routes } from '@angular/router';
import { Search } from './features/search/search';
import { BookmarkedEvents } from './features/bookmarked-events/bookmarked-events';

export const routes: Routes = [
  {
    path: '',
    component: Search,
  },
  {
    path: 'bookmarks',
    loadComponent: () =>
      import('./features/bookmarked-events/bookmarked-events').then((m) => m.BookmarkedEvents),
  },
];
