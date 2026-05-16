import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AcademicApiService } from '../../../services/academic-api.service';
import { TaskView } from '../../../models/task.model';

@Component({
  selector: 'app-route-detail-page',
  imports: [RouterLink],
  templateUrl: './route-detail.page.html',
})
export class RouteDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly academicApi = inject(AcademicApiService);

  readonly routeId = computed(() => this.route.snapshot.paramMap.get('id') ?? 'sin-id');
  readonly parsedId = computed<number | null>(() => {
    const value = this.routeId();
    const id = Number(value);

    return Number.isInteger(id) && id > 0 ? id : null;
  });

  task: TaskView | null = null;
  errorMessage = '';

  constructor() {
    this.loadTask();
  }

  private loadTask(): void {
    const id = this.parsedId();

    if (id === null) {
      this.errorMessage = 'Id de ruta invalido.';
      return;
    }

    this.academicApi.getTaskById(id).subscribe({
      next: (task) => {
        this.task = task;
        this.errorMessage = '';
      },
      error: (error: unknown) => {
        this.task = null;
        if (error instanceof Error) {
          this.errorMessage = error.message;
        } else {
          this.errorMessage = 'No se pudo cargar la tarea.';
        }
      },
    });
  }
}
