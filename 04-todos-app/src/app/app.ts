import { Component } from '@angular/core';
import { TodoInput } from './components/todo-input/todo-input';
import { TodoList } from './components/todo-list/todo-list';
import { Todo } from './model/todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoInput, TodoList],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  todos: Todo[] = [];
  private nextId: number = 1;

  onAddTodo(title: string) {
    const newTodo: Todo = { id: this.nextId++, title, done: false };
    this.todos = [...this.todos, newTodo];
  }

  onToggleTodo(todo: Todo) {
    this.todos = this.todos.map(t =>
      t.id === todo.id ? { ...t, done: !t.done } : t
    );
  }

  onDeleteTodo(id: number) {
    const index = this.todos.findIndex(t => t.id === id);
    if (index !== -1) {
      this.todos.splice(index, 1);
    }
  }
}
