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

  name = '';
  yearOfRelease!: number;
  actors = '';
  movieImgUrl = '';

  addMovie() {
    if (!this.name || !this.yearOfRelease || !this.actors || !this.movieImgUrl) {
      alert('Please fill all fields!');
      return;
    }

    const newMovie: Movie = {
      id: Date.now(),
      name: this.name,
      yearOfRelease: this.yearOfRelease,
      actors: this.actors.split(',').map(a => a.trim()),
      movieImgUrl: this.movieImgUrl
    };

    this.movieAdded.emit(newMovie);

    // Reset form
    this.name = '';
    this.yearOfRelease = 0;
    this.actors = '';
    this.movieImgUrl = '';
  }
}
