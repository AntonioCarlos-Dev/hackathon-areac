using backend.Data;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RegistroController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Injetando o banco de dados
        public RegistroController(AppDbContext context)
        {
            _context = context;
        }

        // Rota para LER os dados
        [HttpGet]
        public IActionResult Get()
        {
            var registros = _context.Registros.ToList();
            return Ok(registros);
        }

        // Rota para SALVAR um dado novo
        [HttpPost]
        public IActionResult Post([FromBody] Registro novoRegistro)
        {
            _context.Registros.Add(novoRegistro);
            _context.SaveChanges(); // Salva fisicamente no arquivo .db

            return Ok(novoRegistro);
        }
    }
}