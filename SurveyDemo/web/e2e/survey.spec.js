import { test, expect } from '@playwright/test'

// Функциональные E2E-сценарии из vision.md:
// создать/редактировать опрос в конструкторе → открыть по ссылке → пройти и отправить.

test.describe('Опросы — функциональные E2E', () => {

  test('Конструктор: добавление вопроса сразу видно в предпросмотре', async ({ page }) => {
    await page.goto('/')
    // сид-шаблон загрузился: 5 вопросов в предпросмотре
    await expect(page.locator('.col-preview .pv-q')).toHaveCount(5)

    // добавить вопрос типа «Шкала»
    await page.locator('.add-select').selectOption('scale')

    // живой предпросмотр обновился до 6 вопросов
    await expect(page.locator('.col-preview .pv-q')).toHaveCount(6)
  })

  test('Конструктор: сохранение показывает статус «Сохранено»', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.col-preview .pv-q').first()).toBeVisible()

    await page.getByRole('button', { name: 'Сохранить' }).click()

    await expect(page.locator('.status')).toContainText('Сохранено')
  })

  test('Прохождение: пустая форма показывает ошибки обязательных и не отправляется', async ({ page }) => {
    await page.goto('/survey/1')
    await expect(page.locator('.take-title')).toHaveText('Оценка проекта')

    await page.locator('.pv-submit').click()

    // подсвечены обязательные вопросы, форма осталась на месте
    await expect(page.locator('.take-q-error').first()).toBeVisible()
    await expect(page.locator('form.take')).toBeVisible()
    await expect(page.locator('.take-thanks')).toHaveCount(0)
  })

  test('Прохождение: заполнить все вопросы, отправить → экран «Спасибо»', async ({ page }) => {
    await page.goto('/survey/1')
    await expect(page.locator('.take-title')).toBeVisible()

    // обобщённо заполняем каждый вопрос в зависимости от типа поля
    const questions = page.locator('.take-q')
    const count = await questions.count()
    for (let i = 0; i < count; i++) {
      const q = questions.nth(i)
      if (await q.locator('input[type="radio"]').count() > 0) {
        await q.locator('input[type="radio"]').first().check()
      } else if (await q.locator('input[type="checkbox"]').count() > 0) {
        await q.locator('input[type="checkbox"]').first().check()
      } else if (await q.locator('textarea').count() > 0) {
        await q.locator('textarea').first().fill('Тестовый ответ')
      } else if (await q.locator('input[type="date"]').count() > 0) {
        await q.locator('input[type="date"]').first().fill('2026-07-22')
      }
    }

    await page.locator('.pv-submit').click()

    // ответ принят, показан экран благодарности
    await expect(page.locator('.take-thanks')).toBeVisible()
    await expect(page.locator('.take-thanks')).toContainText('Спасибо')
  })
})
