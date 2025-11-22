import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'todo-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo-input.html',
  styleUrls: ['./todo-input.css']
})
export class TodoInput {
  @Output() addTodo = new EventEmitter<string>();
  
  todoTitle: string = '';

  onSubmit() {
    if (this.todoTitle.trim()) {
      const todoText = this.todoTitle.trim();
      console.log('Adding todo:', todoText);
      this.addTodo.emit(todoText);
      this.todoTitle = '';
    }
  }
}
