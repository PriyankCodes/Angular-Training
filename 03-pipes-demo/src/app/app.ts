import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MeterToKmPipe } from './pipes/meter-to-km-pipe';
import { HoverColor } from './directives/hover-color';

@Component({
  selector: 'app-root',
  imports: [CommonModule,MeterToKmPipe, HoverColor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name: string = 'Priyank Fichadiya';

  val: number = 123.456789;

  score: number = 0.9876;

  price: number = 2345.45;

  today: Date = new Date();

  names: string[] = ['Priyank', 'Devang', 'Dharmik', 'Vivek', 'Tirth'];

  user: any = { name: 'Priyank', age: 21, email: 'priyank@example.com' };

  gender: 'male' | 'female' | 'other' = 'male';
  genderMap = { 
    male: 'Hello, Sir!', 
    female: 'Hello, Madam!', 
    other: 'Hello, there!' 
  };

  messages=0;
  messageMap = { 
    '=0': 'No new messages', 
    '=1': 'One new message', 
    'other': '# new messages' 
  };

  meters: number = 1123.45;
}
