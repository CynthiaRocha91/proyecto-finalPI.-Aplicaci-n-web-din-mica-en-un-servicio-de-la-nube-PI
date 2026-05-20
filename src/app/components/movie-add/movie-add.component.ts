import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-add',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './movie-add.component.html',
  styleUrls: ['./movie-add.component.scss']
})

export class MovieAddComponent {

  movie: Movie = {
    title: '',
    year: new Date().getFullYear(),
    synopsis: '',
    cover: ''
  };

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  saveMovie(): void {

    this.movieService.addMovie(this.movie).subscribe({

      next: () => {

        alert('Película agregada correctamente');

        this.router.navigate(['/movies']);

      },

      error: (error) => {

        console.error(error);

        alert('Error al agregar película');

      }

    });

  }

}