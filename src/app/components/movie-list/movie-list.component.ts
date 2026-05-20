import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})

export class MovieListComponent implements OnInit {

  movies: Movie[] = [];

  constructor(
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {

    this.movieService.getMovies().subscribe({

      next: (data) => {
        this.movies = data;
      },

      error: (error) => {
        console.error(error);
      }

    });

  }

  deleteMovie(id: number): void {

    if (confirm('¿Seguro que deseas eliminar esta película?')) {

      this.movieService.deleteMovie(id).subscribe({

        next: () => {

          this.movies = this.movies.filter(
            movie => movie.id !== id
          );

          alert('Película eliminada correctamente');

        },

        error: (error) => {

          console.error(error);

          alert('Error al eliminar la película');

        }

      });

    }

  }

}