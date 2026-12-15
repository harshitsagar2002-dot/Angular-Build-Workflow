import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-build-workflow');
  protected readonly count = signal(0);
  protected readonly newTask = signal('');
  protected readonly tasks = signal<string[]>([
    'Install dependencies',
    'Build Angular app',
    'Run unit tests',
  ]);

  protected increment(): void {
    this.count.update((value) => value + 1);
  }

  protected decrement(): void {
    this.count.update((value) => value - 1);
  }

  protected reset(): void {
    this.count.set(0);
  }

  protected addTask(): void {
    const task = this.newTask().trim();
    if (!task) {
      return;
    }
    this.tasks.update((list) => [...list, task]);
    this.newTask.set('');
  }

  protected removeTask(index: number): void {
    this.tasks.update((list) => list.filter((_, i) => i !== index));
  }
}
