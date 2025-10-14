import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Todo } from '../../model/todo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.html',
  styleUrls: ['./todo-list.css']
})
export class TodoList {
  @Input() todos: Todo[] = [];
  @Output() toggleEmitter = new EventEmitter<Todo>();
  @Output() deleteEmitter = new EventEmitter<number>();

  toggleDone(todo: Todo) {
    this.toggleEmitter.emit(todo); 
  }

  deleteTodo(id: number) {
    this.deleteEmitter.emit(id); 
  }
}
