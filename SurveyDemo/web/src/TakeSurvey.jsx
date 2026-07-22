import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import AppHeader from './AppHeader.jsx'
import { loadTemplate, submitResponse } from './api.js'

export default function TakeSurvey() {
  const { id } = useParams()
  const [template, setTemplate] = useState(null)
  const [answers, setAnswers] = useState({})
  const [errors, setErrors] = useState({})
  const [loadError, setLoadError] = useState('')
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)

  useEffect(() => {
    loadTemplate(id)
      .then(setTemplate)
      .catch((e) => setLoadError(e.message))
  }, [id])

  if (loadError) return <><AppHeader /><div className="take-wrap"><div className="card take">Опрос не найден: {loadError}</div></div></>
  if (!template) return <><AppHeader /><div className="loading">Загрузка опроса…</div></>

  const survey = template.survey
  const questions = survey.questions ?? []

  const setAnswer = (qid, value) => {
    setAnswers((a) => ({ ...a, [qid]: value }))
    setErrors((e) => ({ ...e, [qid]: undefined }))
  }

  const toggleCheckbox = (qid, option) => {
    setAnswers((a) => {
      const cur = Array.isArray(a[qid]) ? a[qid] : []
      const next = cur.includes(option) ? cur.filter((o) => o !== option) : [...cur, option]
      return { ...a, [qid]: next }
    })
    setErrors((e) => ({ ...e, [qid]: undefined }))
  }

  const isEmpty = (v) => v === undefined || v === '' || (Array.isArray(v) && v.length === 0)

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = {}
    for (const q of questions) {
      if (q.required && isEmpty(answers[q.id])) errs[q.id] = 'Обязательный вопрос'
    }
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setSending(true)
    try {
      await submitResponse(id, answers)
      setDone(true)
    } catch (err) {
      setErrors({ _form: err.message })
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <>
        <AppHeader />
        <div className="take-wrap">
          <div className="card take take-thanks">
            <div className="thanks-check">✓</div>
            <p>{survey.thanksText || 'Спасибо за ваш ответ!'}</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
    <AppHeader />
    <div className="take-wrap">
      <form className="card take" onSubmit={handleSubmit}>
        <h1 className="take-title">{survey.title || 'Опрос'}</h1>
        {survey.intro && <p className="take-intro">{survey.intro}</p>}

        {questions.map((q, i) => (
          <div className={'take-q' + (errors[q.id] ? ' take-q-error' : '')} key={q.id}>
            <div className="take-q-text">
              {i + 1}. {q.text || <em>(без текста)</em>}
              {q.required && <span className="pv-req">*</span>}
            </div>
            {q.hint && <div className="pv-hint">{q.hint}</div>}
            <div className="take-field">
              {q.type === 'radio' && (q.options ?? []).map((o, k) => (
                <label key={k} className="pv-opt">
                  <input type="radio" name={q.id} checked={answers[q.id] === o}
                    onChange={() => setAnswer(q.id, o)} /> {o}
                </label>
              ))}
              {q.type === 'checkbox' && (q.options ?? []).map((o, k) => (
                <label key={k} className="pv-opt">
                  <input type="checkbox" checked={Array.isArray(answers[q.id]) && answers[q.id].includes(o)}
                    onChange={() => toggleCheckbox(q.id, o)} /> {o}
                </label>
              ))}
              {q.type === 'scale' && (
                <div className="pv-scale">
                  {scaleValues(q).map((v) => (
                    <label key={v} className="pv-scale-item">
                      <input type="radio" name={q.id} checked={answers[q.id] === v}
                        onChange={() => setAnswer(q.id, v)} />
                      <span>{v}</span>
                    </label>
                  ))}
                </div>
              )}
              {q.type === 'textarea' && (
                <textarea className="pv-textarea" rows={3} value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)} />
              )}
              {q.type === 'date' && (
                <input type="date" value={answers[q.id] ?? ''}
                  onChange={(e) => setAnswer(q.id, e.target.value)} />
              )}
            </div>
            {errors[q.id] && <div className="take-err">{errors[q.id]}</div>}
          </div>
        ))}

        {errors._form && <div className="take-err">{errors._form}</div>}
        <button className="btn-primary pv-submit" type="submit" disabled={sending}>
          {sending ? 'Отправка…' : (survey.submitText || 'Отправить')}
        </button>
      </form>
    </div>
    </>
  )
}

function scaleValues(q) {
  const min = q.scaleMin ?? 1
  const max = q.scaleMax ?? 6
  const vals = []
  for (let v = min; v <= max; v++) vals.push(v)
  return vals
}
