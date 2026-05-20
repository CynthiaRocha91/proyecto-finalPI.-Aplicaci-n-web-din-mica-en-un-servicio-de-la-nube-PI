import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-edit',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './movie-edit.component.html',
  styleUrls: ['./movie-edit.component.scss']
})
export class MovieEditComponent implements OnInit {

  id!: number;

  movie: Movie = {
    title: '',
    year: new Date().getFullYear(),
    synopsis: '',
    cover: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getMovie(this.id).subscribe({
      next: (data) => {
        this.movie = data;
      },
      error: (error) => {
        console.error(error);
        alert('Error al cargar película');
      }
    });
  }

  updateMovie(): void {
    this.movieService.updateMovie(this.id, this.movie).subscribe({
      next: () => {
        alert('Película actualizada correctamente');
        this.router.navigate(['/movies']);
      },
      error: (error) => {
        console.error(error);
        alert('Error al actualizar película');
      }
    });
  }
}