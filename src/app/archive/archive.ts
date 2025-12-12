import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import { TasksService } from '../tasks';
import { Task } from '../task';
import { MatIconModule } from '@angular/material/icon';
import {MatCard, MatCardContent} from '@angular/material/card';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatCardModule , MatIconModule, MatCardContent, MatCard],
  templateUrl: './archive.html',
  styleUrls: ['./archive.css']
})
export class ArchiveComponent implements OnInit {
  archivedTasks: Task[] = [];

  constructor(private tasksService: TasksService) {}

  ngOnInit(): void {
    this.loadArchive();
  }

  loadArchive(): void {
    this.tasksService.index(true).subscribe({
      next: (tasks: Task[]) => {
        this.archivedTasks = tasks.filter(task => task.archived === true);  // Filtruj zadania, które są zaarchiwizowane
      },
      error: (error: any) => {
        console.error('Error loading archive:', error);
      }
    });
  }

  delete(task: Task): void {
    if (!confirm(`Delete "${task.title}"?`)) {
      return;
    }

    this.tasksService.delete(task).subscribe({
      next: () => {
        this.loadArchive();
      },
      error: (error: any) => {
        console.error('Error deleting task:', error);
      }
    });
  }
}
