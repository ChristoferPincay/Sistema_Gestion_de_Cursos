namespace ApiGestioncursos.Models
{
    public class Curso
{
    public int Id {get; set;}
    public string Nombre {get; set;} = string.Empty;
    public string Docente {get; set;}= string.Empty;
    public bool Estado {get; set;}//Activo o Inactivo

}
}