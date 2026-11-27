using Microsoft.AspNetCore.Mvc;
using ApiGestioncursos.Models;
using ApiGestioncursos.Services;

namespace ApiGestioncursos.Controllers
{
    [ApiController]
    [Route("api/[controller]")]

    public class CursoController : ControllerBase
    {
        private readonly CursoService _cursoService;

        public CursoController(CursoService cursoService)
        {
            _cursoService = cursoService;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_cursoService.ObtenerTodos());
        }
        [HttpGet("{id}")]
        public IActionResult GetId(int id)
        {
            var curso = _cursoService.ObtenerporId(id);

            if (curso == null)
            {
                return NotFound();
            }
            return Ok(curso);
        }
        [HttpPost]
        public IActionResult Post([FromBody] Curso nuevoCurso)
        {
            var CursoCreado = _cursoService.Agregar(nuevoCurso);
            return Created("", CursoCreado);
        }
        [HttpPut("{id}")]
        public IActionResult Put(int id, [FromBody] Curso cursoActualizado)
        {
            var curso = _cursoService.Actualizar(id, cursoActualizado);

            if (curso == null)
            {
                return NotFound();
            }

            return Ok(new { mensaje = "Curso actualizado correctamente", curso = curso });
        }
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var eliminado = _cursoService.Eliminar(id);

            if (!eliminado)
            {
                return NotFound();
            }

            return Ok(new { mensaje = "Curso eliminado correctamente." });
        }
    }
}