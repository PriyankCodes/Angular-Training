import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ContactModelForm } from '../models/contact-form.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [FormsModule,CommonModule], 
  templateUrl: './contact-form.html',
  styleUrls: ['./contact-form.css'] 
})
export class ContactForm {
  contactModel: ContactModelForm = {
    name: '',
    email: '',
    age: 0,
    message: '',
    agree: false
  };

  onFormSubmit(f: NgForm) {
    console.log("Form Values : ", f.value);
    console.log("Contact Model : ", this.contactModel);
    console.log("Form Valid : ", f.valid);
    console.table(this.contactModel);
    this.resetForm(f);
  }

  resetForm(f: NgForm) {
    f.resetForm({ name: '', email: '', age: 0, message: '', agree: false });
  }
}
