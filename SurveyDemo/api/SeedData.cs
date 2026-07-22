namespace Api;

// Пример опроса из vision.md (5 вопросов, шкала 1..6).
public static class SeedData
{
    public const string ExampleSurveyJson = """
    {
      "title": "Оценка проекта",
      "intro": "Пожалуйста, оцените проект по шкале от 1 до 6.",
      "submitText": "Отправить",
      "thanksText": "Спасибо за ваш ответ!",
      "questions": [
        {
          "id": "q1",
          "type": "radio",
          "text": "Выберите из списка кто вы",
          "hint": "",
          "required": true,
          "options": ["РП от ИТ", "РП от Бизнеса", "Бизнес-подразделение", "ИТ-подразделение"]
        },
        {
          "id": "q2",
          "type": "scale",
          "text": "Я удовлетворён текущим результатом и работой РП / команды",
          "hint": "",
          "required": true,
          "scaleMin": 1,
          "scaleMax": 6
        },
        {
          "id": "q3",
          "type": "scale",
          "text": "Взаимодействие ИТ и бизнеса я оцениваю как партнёрское",
          "hint": "",
          "required": true,
          "scaleMin": 1,
          "scaleMax": 6
        },
        {
          "id": "q4",
          "type": "scale",
          "text": "Границы и рамки проекта были определены верно, сроки соблюдались",
          "hint": "",
          "required": true,
          "scaleMin": 1,
          "scaleMax": 6
        },
        {
          "id": "q5",
          "type": "scale",
          "text": "Проблемы решались быстро и эффективно по мере их возникновения",
          "hint": "",
          "required": true,
          "scaleMin": 1,
          "scaleMax": 6
        }
      ]
    }
    """;
}
