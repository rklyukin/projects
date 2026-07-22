import QuestionEditor from './QuestionEditor.jsx'

const TYPE_LABELS = {
  radio: 'Одиночный выбор',
  checkbox: 'Множественный выбор',
  scale: 'Шкала',
  textarea: 'Открытый текст',
  date: 'Дата',
}

function newQuestion(type) {
  const q = {
    id: 'q_' + Date.now(),
    type,
    text: '',
    hint: '',
    required: false,
  }
  if (type === 'radio' || type === 'checkbox') q.options = ['Вариант 1', 'Вариант 2']
  if (type === 'scale') { q.scaleMin = 1; q.scaleMax = 6 }
  return q
}

export default function Constructor({ survey, onChange }) {
  const questions = survey.questions ?? []

  const setField = (field, value) => onChange({ ...survey, [field]: value })

  const updateQuestion = (id, patch) =>
    onChange({ ...survey, questions: questions.map((q) => (q.id === id ? { ...q, ...patch } : q)) })

  const removeQuestion = (id) =>
    onChange({ ...survey, questions: questions.filter((q) => q.id !== id) })

  const moveQuestion = (id, dir) => {
    const i = questions.findIndex((q) => q.id === id)
    const j = i + dir
    if (i < 0 || j < 0 || j >= questions.length) return
    const copy = [...questions]
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
    onChange({ ...survey, questions: copy })
  }

  const addQuestion = (e) => {
    const type = e.target.value
    if (!type) return
    onChange({ ...survey, questions: [...questions, newQuestion(type)] })
    e.target.value = ''
  }

  return (
    <div>
      <div className="card settings">
        <label>Заголовок опроса
          <input value={survey.title ?? ''} onChange={(e) => setField('title', e.target.value)} />
        </label>
        <label>Вступительный текст
          <textarea rows={2} value={survey.intro ?? ''} onChange={(e) => setField('intro', e.target.value)} />
        </label>
        <label>Текст кнопки отправки
          <input value={survey.submitText ?? ''} onChange={(e) => setField('submitText', e.target.value)} />
        </label>
        <label>Сообщение после отправки
          <input value={survey.thanksText ?? ''} onChange={(e) => setField('thanksText', e.target.value)} />
        </label>
      </div>

      {questions.map((q, idx) => (
        <QuestionEditor
          key={q.id}
          index={idx}
          total={questions.length}
          question={q}
          onUpdate={(patch) => updateQuestion(q.id, patch)}
          onRemove={() => removeQuestion(q.id)}
          onMove={(dir) => moveQuestion(q.id, dir)}
        />
      ))}

      <div className="add-row">
        <select className="add-select" defaultValue="" onChange={addQuestion}>
          <option value="" disabled>+ Добавить вопрос…</option>
          {Object.entries(TYPE_LABELS).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export { TYPE_LABELS }
