import { TYPE_LABELS } from './Constructor.jsx'

// Смена типа: сбрасываем несовместимые поля.
function adaptToType(question, type) {
  const q = { ...question, type }
  if (type === 'radio' || type === 'checkbox') {
    q.options = question.options ?? ['Вариант 1', 'Вариант 2']
    delete q.scaleMin; delete q.scaleMax
  } else if (type === 'scale') {
    q.scaleMin = question.scaleMin ?? 1
    q.scaleMax = question.scaleMax ?? 6
    delete q.options
  } else {
    delete q.options; delete q.scaleMin; delete q.scaleMax
  }
  return q
}

export default function QuestionEditor({ question: q, index, total, onUpdate, onRemove, onMove }) {
  const options = q.options ?? []

  const setOption = (i, value) =>
    onUpdate({ options: options.map((o, k) => (k === i ? value : o)) })
  const addOption = () => onUpdate({ options: [...options, `Вариант ${options.length + 1}`] })
  const removeOption = (i) => onUpdate({ options: options.filter((_, k) => k !== i) })

  return (
    <div className="card question">
      <div className="q-head">
        <span className="q-num">Вопрос {index + 1}</span>
        <select value={q.type} onChange={(e) => onUpdate(adaptToType(q, e.target.value))}>
          {Object.entries(TYPE_LABELS).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
        <div className="q-actions">
          <button disabled={index === 0} onClick={() => onMove(-1)} title="Вверх">↑</button>
          <button disabled={index === total - 1} onClick={() => onMove(1)} title="Вниз">↓</button>
          <button className="btn-danger" onClick={onRemove} title="Удалить">✕</button>
        </div>
      </div>

      <textarea
        className="q-text"
        rows={2}
        placeholder="Текст вопроса"
        value={q.text}
        onChange={(e) => onUpdate({ text: e.target.value })}
      />
      <input
        className="q-hint"
        placeholder="Подсказка (необязательно)"
        value={q.hint ?? ''}
        onChange={(e) => onUpdate({ hint: e.target.value })}
      />

      {(q.type === 'radio' || q.type === 'checkbox') && (
        <div className="options">
          {options.map((o, i) => (
            <div className="option-row" key={i}>
              <input value={o} onChange={(e) => setOption(i, e.target.value)} />
              <button className="btn-danger" onClick={() => removeOption(i)}>✕</button>
            </div>
          ))}
          <button className="btn-link" onClick={addOption}>+ вариант</button>
        </div>
      )}

      {q.type === 'scale' && (
        <div className="scale-cfg">
          <label>от <input type="number" value={q.scaleMin}
            onChange={(e) => onUpdate({ scaleMin: Number(e.target.value) })} /></label>
          <label>до <input type="number" value={q.scaleMax}
            onChange={(e) => onUpdate({ scaleMax: Number(e.target.value) })} /></label>
        </div>
      )}

      <label className="req">
        <input type="checkbox" checked={!!q.required}
          onChange={(e) => onUpdate({ required: e.target.checked })} />
        Обязательный вопрос
      </label>
    </div>
  )
}
