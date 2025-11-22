import { Component, signal } from '@angular/core';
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
  private nextId = 1;
  todos = signal<Todo[]>([]);

  onAddTodo(title: string) {
    const newTodo: Todo = {
      id: this.nextId++,
      title,
      done: false
    };
    this.todos.update(todos => [...todos, newTodo]);
    console.log(this.todos());
  }


  onRemoveTodo(id: number) {
    this.todos.update(todos => todos.filter(todo => todo.id !== id));
  }

  onToggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }
}
