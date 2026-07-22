import { useEffect, useState } from 'react'
import AppHeader from './AppHeader.jsx'
import Constructor from './Constructor.jsx'
import Preview from './Preview.jsx'
import { loadTemplate, saveTemplate } from './api.js'

const TEMPLATE_ID = 1 // демо работает с одним сид-шаблоном

export default function ConstructorPage() {
  const [template, setTemplate] = useState(null)
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    loadTemplate(TEMPLATE_ID)
      .then(setTemplate)
      .catch((e) => setStatus('Ошибка загрузки: ' + e.message))
  }, [])

  async function handleSave() {
    setStatus('Сохранение…')
    try {
      await saveTemplate(template)
      setStatus('Сохранено ✓ ' + new Date().toLocaleTimeString())
    } catch (e) {
      setStatus('Ошибка: ' + e.message)
    }
  }

  function copyLink() {
    const url = `${window.location.origin}/survey/${TEMPLATE_ID}`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!template) {
    return <div className="loading">{status || 'Загрузка…'}</div>
  }

  const surveyUrl = `${window.location.origin}/survey/${TEMPLATE_ID}`
  const setSurvey = (survey) => setTemplate({ ...template, survey })

  return (
    <div className="app">
      <AppHeader />
      <div className="subbar">
        <input
          className="tpl-name"
          value={template.name}
          onChange={(e) => setTemplate({ ...template, name: e.target.value })}
        />
        <div className="toolbar-right">
          <span className="status">{status}</span>
          <a className="link-open" href={surveyUrl} target="_blank" rel="noreferrer">Открыть опрос ↗</a>
          <button className="btn-ghost" onClick={copyLink}>{copied ? 'Скопировано ✓' : 'Копировать ссылку'}</button>
          <button className="btn-primary" onClick={handleSave}>Сохранить</button>
        </div>
      </div>
      <main className="columns">
        <section className="col col-editor">
          <h2>Конструктор</h2>
          <Constructor survey={template.survey} onChange={setSurvey} />
        </section>
        <section className="col col-preview">
          <h2>Предпросмотр</h2>
          <Preview survey={template.survey} />
        </section>
      </main>
    </div>
  )
}
