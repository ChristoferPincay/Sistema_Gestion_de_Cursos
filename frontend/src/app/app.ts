import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { Header } from './header/header';
import { CourseList } from './course-list/course-list';
import { CourseForm } from './course-form/course-form';
import { Footer } from './footer/footer';

interface Curso{
   id: number;
   nombre: string; 
   docente: string;
   estado: boolean;
}

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [Header, CourseList, CourseForm, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly api = '/api/curso';
  @ViewChild(CourseForm) private formulario?: CourseForm;
  cursos = signal<Curso[]>([]);
  error = signal('');

  ngOnInit() {
    this.http.get<Curso[]>(this.api).subscribe({
      next: (cursos) => { this.cursos.set(cursos); this.error.set(''); },
      error: () => { this.error.set('No se pudo cargar la lista de cursos. Comprueba que la API esté en ejecución.'); },
    });
  }

  agregarNuevaCurso(curso: Omit<Curso, 'id'>) {
    this.http.post<Curso>(this.api, curso).subscribe({
      next: (creado) => {
        this.cursos.update(cursos => [...cursos, creado]);
        this.formulario?.limpiar();
        this.error.set('');
      },
      error: () => { this.error.set('No se pudo agregar el curso. Inténtalo de nuevo.'); },
    });
  }

  eliminarCurso(id: number) {
    this.http.delete(`${this.api}/${id}`).subscribe({
      next: () => {
        this.cursos.update(cursos => cursos.filter(curso => curso.id !== id));
        this.error.set('');
      },
      error: () => { this.error.set('No se pudo eliminar el curso. Inténtalo de nuevo.'); },
    });
  }

  cambiarEstado(curso: Curso) {
    this.http.put<{ mensaje: string; curso: Curso }>(`${this.api}/${curso.id}`, { ...curso, estado: !curso.estado }).subscribe({
      next: ({ curso: actualizado }) => {
        this.cursos.update(cursos => cursos.map(item => item.id === actualizado.id ? actualizado : item));
        this.error.set('');
      },
      error: () => { this.error.set('No se pudo cambiar el estado. Inténtalo de nuevo.'); },
    });
  }
}
