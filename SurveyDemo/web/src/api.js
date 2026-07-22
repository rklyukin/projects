// Обёртки над fetch к бэкенду. Структура опроса хранится строкой StructureJson.

export async function loadTemplate(id) {
  const res = await fetch(`/api/templates/${id}`)
  if (!res.ok) throw new Error('Не удалось загрузить шаблон')
  const row = await res.json()
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    survey: JSON.parse(row.structureJson || '{}'),
  }
}

export async function saveTemplate(t) {
  const res = await fetch('/api/templates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      id: t.id ?? 0,
      name: t.name,
      description: t.description ?? '',
      structureJson: JSON.stringify(t.survey),
    }),
  })
  if (!res.ok) throw new Error('Не удалось сохранить шаблон')
  const row = await res.json()
  return row.id
}

export async function submitResponse(templateId, answers) {
  const res = await fetch(`/api/templates/${templateId}/responses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answersJson: JSON.stringify(answers) }),
  })
  if (!res.ok) throw new Error('Не удалось отправить ответ')
  return res.json()
}
