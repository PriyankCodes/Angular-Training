import { Component } from '@angular/core';
import { Products, productsData } from '../model/products.model';
import { CommonModule } from '@angular/common';
import { Student, studentsData } from '../model/student.model';
@Component({
  selector: 'app-directive',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './directive.html',
  styleUrl: './directive.css'
})
export class DirectiveDemo {
  products: Products[] = productsData;

  students: Student[] = studentsData;

  get grandTotal(): number {
    return this.products.reduce((total, product) => total + product.stock * product.price, 0);
  }

}
