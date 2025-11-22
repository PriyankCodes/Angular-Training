import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../model/todo.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'todo-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css']
})
export class TodoList {
  @Input() todos: Todo[] = [];
  @Output() toggleTodo = new EventEmitter<number>();
  @Output() deleteTodo = new EventEmitter<number>();

  onToggle(todo: Todo) {
    this.toggleTodo.emit(todo.id);
  }

  onDelete(id: number) {
    this.deleteTodo.emit(id);
  }
}