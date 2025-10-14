import { Component } from '@angular/core';
import { Movie } from './models/movie.model';
import { AddMovieFormComponent } from './add-movie-form/add-movie-form';
import { MovieListComponent } from './movie-list/movie-list';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddMovieFormComponent, MovieListComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  movies: Movie[] = [];
  selectedMovie: Movie | null = null;

  onAddMovie(movie: Movie) {
    this.movies.push(movie);
  }

  onDeleteMovie(id: number) {
    this.movies = this.movies.filter(m => m.id !== id);

    if (this.selectedMovie && this.selectedMovie.id === id) {
      this.selectedMovie = null;
    }
  }

  onSelectMovie(id: number) {
    const movie = this.movies.find(m => m.id === id);
    if (movie) {
      this.selectedMovie = movie;
    }
  }
}
