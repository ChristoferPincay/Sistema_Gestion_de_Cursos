import { Component,Input,input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Curso{
   id: number;
   nombre: string; 
   docente: string;
   estado: boolean;
}

@Component({
  selector: 'app-course-list',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
  @Input() cursos:Curso[]=[];
  @Output() eliminar = new EventEmitter<number>();
  @Output() estadoCambiado = new EventEmitter<Curso>();
    eliminarCurso(id: number) {
    this.eliminar.emit(id);
  }
    cambiarEstado(curso: Curso) {
    this.estadoCambiado.emit(curso);
  }

}
