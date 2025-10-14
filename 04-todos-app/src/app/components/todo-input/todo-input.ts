import { Component, EventEmitter, Output, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-todo-input',
  imports: [FormsModule],
  templateUrl: './todo-input.html',
  styleUrl: './todo-input.css'
})
export class TodoInput {

  title: string = '';

  @Output() addEmitter = new EventEmitter<string>();

  onAdd(f: NgForm) {
    console.log(this.title);
    console.log(f.value);
    this.addEmitter.emit(this.title);
    f.resetForm();
  }
}
