using ApiGestioncursos.Models;
using Microsoft.AspNetCore.Http.HttpResults;

namespace ApiGestioncursos.Services
{
    public class CursoService
    {
        private readonly List<Curso> cursos = new List<Curso>
        {
            new Curso { Id = 1,Nombre="DAWA", Docente="Barba",
            Estado=true},
            new Curso {Id= 2 , Nombre="BD", Docente="Sarmiento",
            Estado=false},
            new Curso {Id= 3 , Nombre="POO", Docente="Nuñez",
            Estado=true}
        };

        public List<Curso> ObtenerTodos()
        {
            return cursos;
        }//Metodo GET
        public Curso? ObtenerporId(int id)
        {
            return cursos.FirstOrDefault(l => l.Id == id);
        }//Metodo GET ID

        //POST
        public Curso Agregar(Curso nuevoCurso)
        {
            nuevoCurso.Id = cursos.Count == 0 ? 1 : cursos.Max(curso => curso.Id) + 1;
            cursos.Add(nuevoCurso);
            return nuevoCurso;
        }

        // PUT
        public Curso? Actualizar(int id, Curso cursoActualizado)
        {
            var curso = cursos.FirstOrDefault(i => i.Id == id);

            if (curso == null)
            {
                return null;
            }

            curso.Nombre = cursoActualizado.Nombre;
            curso.Docente = cursoActualizado.Docente;
            curso.Estado = cursoActualizado.Estado;
            return curso;
        }
        //DELETE
        public bool Eliminar(int id)
        {
            var curso = cursos.FirstOrDefault(c => c.Id == id);

            if (curso == null)
            {
                return false;
            }

            cursos.Remove(curso);
            return true;
        }
    }

}
