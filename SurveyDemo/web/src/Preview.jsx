// Рендер опроса глазами респондента. Только отображение (ответы не сохраняются).

function ScaleRow({ q }) {
  const min = q.scaleMin ?? 1
  const max = q.scaleMax ?? 6
  const values = []
  for (let v = min; v <= max; v++) values.push(v)
  return (
    <div className="pv-scale">
      {values.map((v) => (
        <label key={v} className="pv-scale-item">
          <input type="radio" name={q.id} value={v} />
          <span>{v}</span>
        </label>
      ))}
    </div>
  )
}

function Field({ q }) {
  switch (q.type) {
    case 'radio':
      return (q.options ?? []).map((o, i) => (
        <label key={i} className="pv-opt">
          <input type="radio" name={q.id} /> {o}
        </label>
      ))
    case 'checkbox':
      return (q.options ?? []).map((o, i) => (
        <label key={i} className="pv-opt">
          <input type="checkbox" name={q.id} /> {o}
        </label>
      ))
    case 'scale':
      return <ScaleRow q={q} />
    case 'textarea':
      return <textarea className="pv-textarea" rows={3} />
    case 'date':
      return <input type="date" />
    default:
      return null
  }
}

export default function Preview({ survey }) {
  const questions = survey.questions ?? []
  return (
    <div className="pv card">
      <h3 className="pv-title">{survey.title || 'Без названия'}</h3>
      {survey.intro && <p className="pv-intro">{survey.intro}</p>}

      {questions.length === 0 && <p className="pv-empty">Добавьте вопросы в конструкторе слева.</p>}

      {questions.map((q, i) => (
        <div className="pv-q" key={q.id}>
          <div className="pv-q-text">
            {i + 1}. {q.text || <em>(без текста)</em>}
            {q.required && <span className="pv-req">*</span>}
          </div>
          {q.hint && <div className="pv-hint">{q.hint}</div>}
          <div className="pv-field"><Field q={q} /></div>
        </div>
      ))}

      {questions.length > 0 && (
        <button className="btn-primary pv-submit">{survey.submitText || 'Отправить'}</button>
      )}
    </div>
  )
}
