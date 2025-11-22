import { Component, signal, computed } from '@angular/core';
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
  movies = signal<Movie[]>([]);
  selectedMovie = signal<Movie | null>(null);


  movieCount = computed(() => this.movies().length);
  hasMovies = computed(() => this.movies().length > 0);
  selectedMovieTitle = computed(() => this.selectedMovie()?.title || 'No movie selected');

  onAddMovie(movie: Movie) {
    const newMovie: Movie = {
      ...movie,
      id: this.generateId()
    };

    this.movies.update(movies => [...movies, newMovie]);
    console.log('Movie added successfully:', newMovie);

  }

  onDeleteMovie(id: number) {

      this.movies.update(movies => movies.filter(m => m.id !== id));

      if (this.selectedMovie()?.id === id) {
        this.selectedMovie.set(null);
      }


  }

  onSelectMovie(id: number) {

      const movie = this.movies().find(m => m.id === id);
      if (!movie) {
        throw new Error('Movie not found');
      }

      this.selectedMovie.set(movie);
      console.log('Movie selected:', movie.title);

  }

  private generateId(): number {
    const existingIds = this.movies().map(m => m.id);
    return existingIds.length > 0 ? Math.max(...existingIds) + 1 : 1;
  }
}
