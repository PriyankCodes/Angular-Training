import { Component, Output, EventEmitter, inject } from '@angular/core';
import { Movie } from '../models/movie.model';
import { CommonModule } from '@angular/common';
import { MovieService } from '../service/movie.service';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieListComponent {
  movieService = inject(MovieService);
  @Output() selectMovie = new EventEmitter<number>();

  movies = this.movieService.movies;

  onDelete(id: number) {
    this.movieService.remove(id);
  }

  onSelect(id: number) {
    this.selectMovie.emit(id);
  }
}
