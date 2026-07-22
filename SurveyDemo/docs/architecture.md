# Архитектура — Конструктор опросов (демо-прототип)

## Стек
- **Backend:** ASP.NET Core Minimal API (.NET 10), EF Core + **SQLite** (локальный файл `survey.db`).
- **Frontend:** React + Vite (JS), dev-сервер с прокси на API.
- Всё локально, без облака/интеграций. Стек согласован для демо; продакшн-версия будет расширяться.

## Схема папок
```
SurveyDemo/
  docs/
    requirements.md      # выжимка ТЗ
    architecture.md      # этот файл
    design.md            # UI/компоненты
  api/                   # ASP.NET Core minimal API
    Program.cs           # DI, EF, endpoints, seed, CORS
    Template.cs          # сущность
    SurveyDbContext.cs   # DbContext (DbSet<Template>)
    api.csproj
    survey.db            # SQLite (создаётся при первом запуске)
  web/                   # Vite React
    vite.config.js       # proxy /api -> http://localhost:<port>
    src/
      api.js             # обёртки fetch (loadTemplate, saveTemplate, submitResponse)
      main.jsx           # BrowserRouter
      App.jsx            # роуты: "/" -> ConstructorPage, "/survey/:id" -> TakeSurvey
      AppHeader.jsx      # корпоративная шапка «Группа Лента» (единая на всех страницах)
      Logo.jsx           # SVG-логотип «Группа Лента» (кольцо-росток + текст)
      ConstructorPage.jsx# шапка + светлая под-панель (имя/сохранить/ссылка) + конструктор|предпросмотр
      Constructor.jsx    # редактор: настройки шаблона + список QuestionEditor
      QuestionEditor.jsx # один вопрос
      Preview.jsx        # статичный рендер глазами респондента
      TakeSurvey.jsx     # ИНТЕРАКТИВНОЕ прохождение по ссылке + отправка ответа
```

## Модель данных (backend)
Шаблон хранится «толстой» строкой: метаданные + структура опроса как JSON. Это упрощает демо
(не надо нормализовать вопросы/варианты в таблицы) и совпадает с требованием экспорта в JSON.

```csharp
class Template {
    int    Id { get; set; }
    string Name { get; set; }            // название шаблона (обязательное)
    string Description { get; set; }     // опционально
    string StructureJson { get; set; }   // JSON: { survey settings + questions[] }
    DateTime UpdatedAt { get; set; }
}
```

`StructureJson` десериализуется в объект:
```jsonc
{
  "title": "Оценка проекта",
  "intro": "Вступительный текст (может содержать {{project_key}})",
  "submitText": "Отправить",
  "thanksText": "Спасибо за ответ!",
  "questions": [
    {
      "id": "q1",
      "type": "radio" | "checkbox" | "scale" | "textarea" | "date",
      "text": "Текст вопроса",
      "hint": "Подсказка под вопросом (опц.)",
      "required": true,
      "options": ["Вариант 1", "Вариант 2"],   // для radio/checkbox
      "scaleMin": 1, "scaleMax": 6              // для scale
    }
  ]
}
```

## API (эндпоинты)
| Метод | Путь | Назначение |
|-------|------|-----------|
| GET   | `/api/templates`                  | список шаблонов (Id, Name, UpdatedAt) |
| GET   | `/api/templates/{id}`             | один шаблон целиком (со StructureJson) |
| POST  | `/api/templates`                  | upsert: если есть Id — обновить, иначе создать; вернуть шаблон |
| POST  | `/api/templates/{id}/responses`   | приём ответа респондента (прохождение по ссылке) |
| GET   | `/api/templates/{id}/responses`   | список ответов по шаблону (задел под аналитику) |

Вторая сущность — `SurveyResponse { Id, TemplateId, AnswersJson, SubmittedAt }` (DbSet `Responses`).
`AnswersJson` — карта `id вопроса -> значение` (строка/число/массив для checkbox).

- CORS открыт для dev-порта Vite.
- При старте — `EnsureCreated()` + сид примера из ТЗ (5 вопросов, шкала 1..6), если таблица пуста.

## Поток данных
1. Фронт при загрузке зовёт `GET /api/templates/1` → получает сид-шаблон → рисует конструктор.
2. Пользователь редактирует → состояние React (единый объект `template`).
3. `Constructor` и `Preview` читают один и тот же объект → предпросмотр «живой».
4. Кнопка «Сохранить» → `POST /api/templates` со StructureJson → SQLite. Перезагрузка страницы
   подтягивает сохранённое (проверка persist).

## Запуск
```powershell
# терминал 1
cd SurveyDemo/api ; dotnet run
# терминал 2
cd SurveyDemo/web ; npm install ; npm run dev
```
Открыть URL, который печатает Vite (обычно http://localhost:5173).
