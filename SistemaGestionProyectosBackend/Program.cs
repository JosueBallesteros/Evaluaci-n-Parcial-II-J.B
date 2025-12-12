using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// ==================== CONFIGURACIÓN ====================
var connectionString = "Server=localhost;Port=3306;Database=BaseDatosCorporativaProyectos;User=root;Password=;";
var serverVersion = new MySqlServerVersion(new Version(8, 0, 30));

builder.Services.AddDbContext<ProyectosContext>(options =>
    options.UseMySql(connectionString, serverVersion));

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// Crear base de datos automáticamente
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ProyectosContext>();
    db.Database.EnsureCreated();
}

app.UseCors("AllowAll");
app.UseSwagger();
app.UseSwaggerUI();

// ==================== ENDPOINTS CLIENTES ====================
app.MapGet("/api/clientes", async (ProyectosContext db) =>
    await db.Clientes.ToListAsync());

app.MapGet("/api/clientes/{id}", async (int id, ProyectosContext db) =>
    await db.Clientes.FindAsync(id) is Cliente cliente ? Results.Ok(cliente) : Results.NotFound());

app.MapPost("/api/clientes", async (Cliente cliente, ProyectosContext db) =>
{
    db.Clientes.Add(cliente);
    await db.SaveChangesAsync();
    return Results.Created($"/api/clientes/{cliente.Id}", cliente);
});

app.MapPut("/api/clientes/{id}", async (int id, Cliente clienteActualizado, ProyectosContext db) =>
{
    var cliente = await db.Clientes.FindAsync(id);
    if (cliente is null) return Results.NotFound();
    
    cliente.Nombre = clienteActualizado.Nombre;
    cliente.Empresa = clienteActualizado.Empresa;
    cliente.Correo = clienteActualizado.Correo;
    await db.SaveChangesAsync();
    return Results.Ok(cliente);
});

app.MapDelete("/api/clientes/{id}", async (int id, ProyectosContext db) =>
{
    var cliente = await db.Clientes.FindAsync(id);
    if (cliente is null) return Results.NotFound();
    
    db.Clientes.Remove(cliente);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// ==================== ENDPOINTS EMPLEADOS ====================
app.MapGet("/api/empleados", async (ProyectosContext db) =>
    await db.Empleados.ToListAsync());

app.MapGet("/api/empleados/{id}", async (int id, ProyectosContext db) =>
    await db.Empleados.FindAsync(id) is Empleado empleado ? Results.Ok(empleado) : Results.NotFound());

app.MapPost("/api/empleados", async (Empleado empleado, ProyectosContext db) =>
{
    db.Empleados.Add(empleado);
    await db.SaveChangesAsync();
    return Results.Created($"/api/empleados/{empleado.Id}", empleado);
});

app.MapPut("/api/empleados/{id}", async (int id, Empleado empleadoActualizado, ProyectosContext db) =>
{
    var empleado = await db.Empleados.FindAsync(id);
    if (empleado is null) return Results.NotFound();
    
    empleado.Nombre = empleadoActualizado.Nombre;
    empleado.Cargo = empleadoActualizado.Cargo;
    await db.SaveChangesAsync();
    return Results.Ok(empleado);
});

app.MapDelete("/api/empleados/{id}", async (int id, ProyectosContext db) =>
{
    var empleado = await db.Empleados.FindAsync(id);
    if (empleado is null) return Results.NotFound();
    
    db.Empleados.Remove(empleado);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// ==================== ENDPOINTS PROYECTOS ====================
app.MapGet("/api/proyectos", async (ProyectosContext db) =>
    await db.Proyectos.Include(p => p.Cliente).ToListAsync());

app.MapGet("/api/proyectos/{id}", async (int id, ProyectosContext db) =>
    await db.Proyectos.Include(p => p.Cliente).FirstOrDefaultAsync(p => p.Id == id) is Proyecto proyecto 
        ? Results.Ok(proyecto) : Results.NotFound());

app.MapPost("/api/proyectos", async (Proyecto proyecto, ProyectosContext db) =>
{
    db.Proyectos.Add(proyecto);
    await db.SaveChangesAsync();
    return Results.Created($"/api/proyectos/{proyecto.Id}", proyecto);
});

app.MapPut("/api/proyectos/{id}", async (int id, Proyecto proyectoActualizado, ProyectosContext db) =>
{
    var proyecto = await db.Proyectos.FindAsync(id);
    if (proyecto is null) return Results.NotFound();
    
    proyecto.Nombre = proyectoActualizado.Nombre;
    proyecto.FechaInicio = proyectoActualizado.FechaInicio;
    proyecto.ClienteId = proyectoActualizado.ClienteId;
    await db.SaveChangesAsync();
    return Results.Ok(proyecto);
});

app.MapDelete("/api/proyectos/{id}", async (int id, ProyectosContext db) =>
{
    var proyecto = await db.Proyectos.FindAsync(id);
    if (proyecto is null) return Results.NotFound();
    
    db.Proyectos.Remove(proyecto);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// ==================== ENDPOINTS TAREAS ====================
app.MapGet("/api/tareas", async (ProyectosContext db) =>
    await db.Tareas.Include(t => t.Proyecto).Include(t => t.Empleado).ToListAsync());

app.MapGet("/api/tareas/{id}", async (int id, ProyectosContext db) =>
    await db.Tareas.Include(t => t.Proyecto).Include(t => t.Empleado)
        .FirstOrDefaultAsync(t => t.Id == id) is Tarea tarea ? Results.Ok(tarea) : Results.NotFound());

app.MapPost("/api/tareas", async (Tarea tarea, ProyectosContext db) =>
{
    db.Tareas.Add(tarea);
    await db.SaveChangesAsync();
    return Results.Created($"/api/tareas/{tarea.Id}", tarea);
});

app.MapPut("/api/tareas/{id}", async (int id, Tarea tareaActualizada, ProyectosContext db) =>
{
    var tarea = await db.Tareas.FindAsync(id);
    if (tarea is null) return Results.NotFound();
    
    tarea.Descripcion = tareaActualizada.Descripcion;
    tarea.Estado = tareaActualizada.Estado;
    tarea.ProyectoId = tareaActualizada.ProyectoId;
    tarea.EmpleadoId = tareaActualizada.EmpleadoId;
    await db.SaveChangesAsync();
    return Results.Ok(tarea);
});

app.MapDelete("/api/tareas/{id}", async (int id, ProyectosContext db) =>
{
    var tarea = await db.Tareas.FindAsync(id);
    if (tarea is null) return Results.NotFound();
    
    db.Tareas.Remove(tarea);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

// ==================== ENDPOINT DE REPORTE ====================
app.MapGet("/api/reportes/asignaciones", async (ProyectosContext db) =>
{
    var asignaciones = await db.Tareas
        .Include(t => t.Proyecto)
        .Include(t => t.Empleado)
        .Select(t => new
        {
            NombreEmpleado = t.Empleado != null ? t.Empleado.Nombre : "",
            NombreProyecto = t.Proyecto != null ? t.Proyecto.Nombre : "",
            NombreTarea = t.Descripcion,
            EstadoTarea = t.Estado
        })
        .ToListAsync();
    
    return Results.Ok(asignaciones);
});

app.Run("http://localhost:5400");

// ==================== MODELOS (al final del archivo) ====================
public class Cliente
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Empresa { get; set; } = string.Empty;
    public string Correo { get; set; } = string.Empty;
}

public class Empleado
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string Cargo { get; set; } = string.Empty;
}

public class Proyecto
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public DateTime FechaInicio { get; set; }
    public int ClienteId { get; set; }
    public Cliente? Cliente { get; set; }
}

public class Tarea
{
    public int Id { get; set; }
    public string Descripcion { get; set; } = string.Empty;
    public string Estado { get; set; } = string.Empty;
    public int ProyectoId { get; set; }
    public Proyecto? Proyecto { get; set; }
    public int EmpleadoId { get; set; }
    public Empleado? Empleado { get; set; }
}

// ==================== DBCONTEXT ====================
public class ProyectosContext : DbContext
{
    public ProyectosContext(DbContextOptions<ProyectosContext> options) : base(options) { }
    
    public DbSet<Cliente> Clientes => Set<Cliente>();
    public DbSet<Empleado> Empleados => Set<Empleado>();
    public DbSet<Proyecto> Proyectos => Set<Proyecto>();
    public DbSet<Tarea> Tareas => Set<Tarea>();
}
