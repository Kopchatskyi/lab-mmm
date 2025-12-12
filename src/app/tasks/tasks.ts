import {Component, OnInit} from '@angular/core';
import { Task } from '../task';
import {TasksService} from '../tasks';
import {FormsModule} from '@angular/forms';
import {forkJoin} from 'rxjs';
import {DatePipe} from '@angular/common';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
import {MatCard, MatCardContent,MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-tasks',
  imports: [
    FormsModule,
    DatePipe,
    MatIconModule,
    MatButtonModule,
    MatCheckboxModule,
    MatInputModule,
    MatFormFieldModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCardContent,
    MatCardModule,
    MatCard
  ],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})

export class Tasks implements OnInit {
  tasks: Task[] = [];
  newTask: Task = {
    title: '',
    completed: false,
    archived: false,
    deadline: undefined
  };
  isProcessing: boolean = false;
  constructor(private tasksService: TasksService) {}
  ngOnInit(): void {
    this.tasksService.index().subscribe((tasks) =>{
      this.tasks = tasks;
    })
  }
  //sprawdzamy czy mozna dodac zadanie
  canAddTask(): boolean {
    const title = this.newTask.title;
    return title ? title.trim().length > 0 : false;
  }
  addTask(): void {
    if (!this.canAddTask() || this.isProcessing) {
      return;
    }
    this.isProcessing = true;

    //reset
    this.tasksService.post(this.newTask).subscribe({
      next: () => {
        this.newTask = {
          title: '',
          completed: false,
          archived: false,
          deadline: undefined
        };
        this.isProcessing = false;
        this.ngOnInit();
      },
      error: (error) => {
        console.error('error:', error);
        this.isProcessing = false;
      }
    });
  }

  handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      next: () => {
        console.log('success');
      },
      error: (err) => {
        alert(err);
        this.ngOnInit();
      }
    });
  }

  canArchiveCompleted(): boolean {
    return this.tasks.some(task => task.completed === true);
  }

  archiveCompleted(): void {
    if (!this.canArchiveCompleted()) {
      return;
    }

    const completedTasks = this.tasks.filter(task => task.completed === true);

    if (!confirm(`Archive ${completedTasks.length} tasks?`)) {
      return;
    }

    const updates = completedTasks.map(task => {
      const updated = { ...task, archived: true };
      return this.tasksService.put(updated);
    });

    forkJoin(updates).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (err) => {
        console.error('Error:', err);
        this.ngOnInit();
      }
    });
  }
}
