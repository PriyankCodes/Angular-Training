import { Component, signal } from '@angular/core';
import { TodoList } from './components/todo-list/todo-list';
import { TodoInput } from './components/todo-input/todo-input';

@Component({
  selector: 'app-root',
  imports: [ TodoInput, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('08-todo-service-signal');
}
