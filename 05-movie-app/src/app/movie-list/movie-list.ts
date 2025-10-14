import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Movie } from '../models/movie.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieListComponent {
  @Input() movies: Movie[] = [];
  @Output() deleteMovie = new EventEmitter<number>();
  @Output() selectMovie = new EventEmitter<number>();

  onDelete(id: number) {
    this.deleteMovie.emit(id);
  }

  onSelect(id: number) {
    this.selectMovie.emit(id);
  }
}
