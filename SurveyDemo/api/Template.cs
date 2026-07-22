namespace Api;

public class Template
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    // Структура опроса (настройки + вопросы) хранится как JSON — просто для демо и совпадает
    // с требованием экспорта в JSON.
    public string StructureJson { get; set; } = "{}";
    public DateTime UpdatedAt { get; set; }
}
