import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-movie-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-movie-form.html',
  styleUrls: ['./add-movie-form.css']
})
export class AddMovieFormComponent {
  @Output() movieAdded = new EventEmitter<Movie>();

  title = '';
  year!: number;
  actors = '';
  movieImgUrl = '';

  addMovie() {
    if (!this.title || !this.year || !this.actors || !this.movieImgUrl) {
      alert('Please fill all fields!');
      return;
    }

    const newMovie: Movie = {
      id: 0,
      title: this.title,
      year: this.year,
      actors: this.actors.split(',').map(a => a.trim()),
      movieImgUrl: this.movieImgUrl
    };

    this.movieAdded.emit(newMovie);

    // Reset form
    this.title = '';
    this.year = 0;
    this.actors = '';
    this.movieImgUrl = '';
  }
}
