import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-binding-demo',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './binding-demo.html',
  styleUrl: './binding-demo.css'
})
export class BindingDemo {

  //String Interpolation
  name: string = "Priyank Fichadiya";

  counter: number = 0;

  max: number = 15;
  min: number = 0;

  increment() {
    if (this.counter < this.max) {
      this.counter++;
    }
  }

  decrement() {
    if (this.counter > this.min) {
      this.counter--;
    }
  }

  //Property Binding
  active: boolean = true;

  toggle() {
    this.active = !this.active;
  }

  imageUrl: string = "https://angular.io/assets/images/logos/angular/angular.png";


  //class Binding
  isActive: boolean = true;
  isValid: boolean = true;

  //Two-way Binding
  userName: string = "";

  fontSize: number = 20;
  Math = Math

  bg = "yellow"
  

}
