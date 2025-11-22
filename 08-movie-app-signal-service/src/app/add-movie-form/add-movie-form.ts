import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie.model';
import { CommonModule } from '@angular/common';
import { MovieService } from '../service/movie.service';

@Component({
  selector: 'app-add-movie-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-movie-form.html',
  styleUrls: ['./add-movie-form.css']
})
export class AddMovieFormComponent {
  movieService = inject(MovieService);

  title = '';
  year!: number;
  actors = '';
  movieImgUrl = '';

  addMovie() {
    if (!this.title || !this.year || !this.actors || !this.movieImgUrl) {
      alert('Please fill all fields!');
      return;
    }

    const newMovie: Omit<Movie, 'id'> = {
      title: this.title,
      year: this.year,
      actors: this.actors.split(',').map(a => a.trim()),
      movieImgUrl: this.movieImgUrl
    };

    this.movieService.add(newMovie);

    // Reset form
    this.title = '';
    this.year = 0;
    this.actors = '';
    this.movieImgUrl = '';
  }
}
