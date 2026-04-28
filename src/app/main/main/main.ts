import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgModel, } from '@angular/forms';

@Component({
  selector: 'app-main',
  imports: [FormsModule,CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  title: string = '';
  project: string = '';
  tasks: any[] = [];

  // Add Task
  addTask() {
    if (this.title && this.project) {
      this.tasks.push({
        title: this.title,
        project: this.project,
        completed: false,
      });

      // Clear inputs
      this.title = '';
      this.project = '';
    }
  }

  // Delete Task
  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }

  // Edit Task
  editTask(index: number) {
    const task = this.tasks[index];

    this.title = task.title;
    this.project = task.project;

    // remove old task
    this.tasks.splice(index, 1);
  }
}
