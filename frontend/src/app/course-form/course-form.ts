import { Component,EventEmitter,Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface NuevoCurso {
  nombre: string;
  docente: string;
  estado: boolean;
}

@Component({
  selector: 'app-course-form',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './course-form.html',
  styleUrl: './course-form.css',
})
export class CourseForm {
  @Output() cursoAgregada = new EventEmitter<NuevoCurso>();
  nombre = '';
  docente = '';
  agregarCurso(){
    const nuevaCurso={
      nombre: this.nombre,
      docente: this.docente,
      estado:false,
   };
   this.cursoAgregada.emit(nuevaCurso);
  }

  limpiar() {
   this.nombre='';
   this.docente='';
}
}
