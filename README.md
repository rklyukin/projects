# Конструктор опросов — демо

Демо-прототип системы опросов для оценки проектов: конструктор опросов с живым
предпросмотром, прохождение опроса по ссылке и сохранение ответов.

## Стек
- **Backend:** ASP.NET Core Minimal API (.NET 10) + EF Core + SQLite
- **Frontend:** React + Vite (react-router)
- **Тесты:** Playwright (E2E)

## Возможности
- Конструктор: добавление/редактирование/удаление вопросов, порядок ↑/↓, настройки шаблона
- Типы вопросов: одиночный/множественный выбор, шкала, открытый текст, дата
- Живой предпросмотр «глазами респондента»
- Прохождение опроса по ссылке `/survey/{id}` с валидацией обязательных
- Сохранение шаблонов и ответов в SQLite
- Корпоративная шапка

## Структура
```
SurveyDemo/
  api/    # ASP.NET Core + EF Core + SQLite
  web/    # React + Vite
  docs/   # requirements / architecture / design
vision.md        # исходные требования (ФТ)
test-cases.md    # тест-кейсы, сгенерированные из ФТ
памятка-тесты.md # памятка по уровням тестирования
```

## Запуск
```bash
# терминал 1 — backend (http://localhost:5112)
cd SurveyDemo/api
dotnet run

# терминал 2 — frontend (http://localhost:5173)
cd SurveyDemo/web
npm install
npm run dev
```
Открыть http://localhost:5173 — конструктор; ссылка на прохождение — http://localhost:5173/survey/1

## E2E-тесты
```bash
cd SurveyDemo/web
npx playwright test          # прогон
npx playwright test --headed # с видимым браузером
```
> Загрузка встроенного Chromium может быть заблокирована корпоративным SSL —
> конфиг использует системный Chrome (`channel: 'chrome'`).

---
Собрано как демо разработки с Claude Code.
