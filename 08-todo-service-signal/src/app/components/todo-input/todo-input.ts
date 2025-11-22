import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-input',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css'
})
export class TodoInput {
@Output() addEmitter = new EventEmitter<string>();

//Dependency Injection of TodoService
constructor(private todoService: TodoService) {}
  title = '';
  
  onAdd() {
    const tempTitle = this.title.trim();
    if(!tempTitle) return;

    this.todoService.add(tempTitle);
    this.title = '';
    
   
  }
}
