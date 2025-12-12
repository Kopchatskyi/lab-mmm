import { Routes } from '@angular/router';
import { Tasks } from './tasks/tasks';
import { ArchiveComponent } from './archive/archive';

export const routes: Routes = [
  { path: 'tasks', component: Tasks },
  { path: 'archive', component: ArchiveComponent },
  { path: '', redirectTo: '/tasks', pathMatch: 'full' }
];
