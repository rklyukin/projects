using Api;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<SurveyDbContext>(o => o.UseSqlite("Data Source=survey.db"));
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
    p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();
app.UseCors();

// Создаём БД и засеваем пример опроса из ТЗ (5 вопросов, шкала 1..6), если пусто.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SurveyDbContext>();
    db.Database.EnsureCreated();
    if (!db.Templates.Any())
    {
        db.Templates.Add(new Template
        {
            Name = "Оценка проекта (пример из ТЗ)",
            Description = "Демо-шаблон, шкала 1..6",
            UpdatedAt = DateTime.UtcNow,
            StructureJson = SeedData.ExampleSurveyJson
        });
        db.SaveChanges();
    }
}

app.MapGet("/api/templates", async (SurveyDbContext db) =>
    await db.Templates
        .OrderByDescending(t => t.UpdatedAt)
        .Select(t => new { t.Id, t.Name, t.Description, t.UpdatedAt })
        .ToListAsync());

app.MapGet("/api/templates/{id:int}", async (int id, SurveyDbContext db) =>
    await db.Templates.FindAsync(id) is { } t ? Results.Ok(t) : Results.NotFound());

// upsert: с Id > 0 — обновление, иначе создание
app.MapPost("/api/templates", async (Template input, SurveyDbContext db) =>
{
    Template t;
    if (input.Id > 0 && await db.Templates.FindAsync(input.Id) is { } existing)
    {
        t = existing;
    }
    else
    {
        t = new Template();
        db.Templates.Add(t);
    }
    t.Name = string.IsNullOrWhiteSpace(input.Name) ? "Без названия" : input.Name;
    t.Description = input.Description ?? "";
    t.StructureJson = string.IsNullOrWhiteSpace(input.StructureJson) ? "{}" : input.StructureJson;
    t.UpdatedAt = DateTime.UtcNow;
    await db.SaveChangesAsync();
    return Results.Ok(t);
});

// Приём ответа респондента (прохождение опроса по ссылке)
app.MapPost("/api/templates/{id:int}/responses", async (int id, SurveyResponse input, SurveyDbContext db) =>
{
    if (await db.Templates.FindAsync(id) is null) return Results.NotFound();
    var r = new SurveyResponse
    {
        TemplateId = id,
        AnswersJson = string.IsNullOrWhiteSpace(input.AnswersJson) ? "{}" : input.AnswersJson,
        SubmittedAt = DateTime.UtcNow,
    };
    db.Responses.Add(r);
    await db.SaveChangesAsync();
    return Results.Ok(new { r.Id });
});

// Просмотр ответов (задел под аналитику)
app.MapGet("/api/templates/{id:int}/responses", async (int id, SurveyDbContext db) =>
    await db.Responses.Where(r => r.TemplateId == id)
        .OrderByDescending(r => r.SubmittedAt).ToListAsync());

app.Run();
