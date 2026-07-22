namespace Api;

// Ответ респондента на опрос. Ответы хранятся как JSON (id вопроса -> значение).
public class SurveyResponse
{
    public int Id { get; set; }
    public int TemplateId { get; set; }
    public string AnswersJson { get; set; } = "{}";
    public DateTime SubmittedAt { get; set; }
}
