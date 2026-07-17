using backend.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// 1. Configurando o Banco SQLite para salvar na própria pasta do projeto
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=banco_hackathon.db"));

// 2. Liberando o CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("Livre", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
    });
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 3. Criar o banco de dados automaticamente ao rodar!
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

// 4. Configurações de inicialização
app.UseSwagger();
app.UseSwaggerUI(); // Swagger até em produção!

app.UseCors("Livre");
app.UseAuthorization();
app.MapControllers();

app.Run();