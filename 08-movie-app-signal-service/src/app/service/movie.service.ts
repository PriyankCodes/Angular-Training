import { Injectable, signal, WritableSignal } from "@angular/core";
import { Movie } from "../models/movie.model";

@Injectable({
  providedIn: 'root'
})
export class MovieService{
    
    private _movies = signal<Movie[]>([] as Movie[]);
    
    movies = this._movies.asReadonly();

    private nextId = this.computeNextId(this._movies());

    computeNextId(list: Movie[]) {
        return list.length > 0 ? Math.max(...list.map(movie => movie.id)) + 1 : 1;
    }

    add(movie: Omit<Movie, 'id'>) {
        const newMovie: Movie = {
            ...movie,
            id: this.nextId++
        };
        this._movies.update(movies => [...movies, newMovie]);
        console.log("Movie Service : ",this._movies());
    }

    remove(id: number) {
        this._movies.update(list => list.filter(movie => movie.id !== id));
    }

    getById(id: number): Movie | undefined {
        return this._movies().find(movie => movie.id === id);
    }

    clearAllMovies() {
        this._movies.set([] as Movie[]);
        this.nextId = 1;
    }

}