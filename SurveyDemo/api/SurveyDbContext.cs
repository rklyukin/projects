using Microsoft.EntityFrameworkCore;

namespace Api;

public class SurveyDbContext : DbContext
{
    public SurveyDbContext(DbContextOptions<SurveyDbContext> options) : base(options) { }

    public DbSet<Template> Templates => Set<Template>();
    public DbSet<SurveyResponse> Responses => Set<SurveyResponse>();
}
