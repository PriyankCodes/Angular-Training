import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Movie } from './models/movie.model';
import { MovieService } from './service/movie.service';
import { AddMovieFormComponent } from './add-movie-form/add-movie-form';
import { MovieListComponent } from './movie-list/movie-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, AddMovieFormComponent, MovieListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private movieService = inject(MovieService);
  selectedMovie = signal<Movie | null>(null);

  movies = this.movieService.movies;
  movieCount = computed(() => this.movies().length);
  hasMovies = computed(() => this.movies().length > 0);
  selectedMovieTitle = computed(() => this.selectedMovie()?.title || 'No movie selected');

  onSelectMovie(id: number) {
    const movie = this.movieService.getById(id);
    if (!movie) {
      throw new Error('Movie not found');
    }

    this.selectedMovie.set(movie);
    console.log('Movie selected:', movie.title);
  }
}


