import { useMemo, useState } from 'react'
import './App.css'

const QUESTIONS = [
  {
    id: 'q1',
    type: 'single',
    text: 'Which language runs in a web browser?',
    options: ['Java', 'C', 'Python', 'JavaScript'],
    answer: 3,
  },
  {
    id: 'q2',
    type: 'multi',
    text: 'Which of the following are React hooks?',
    options: ['useState', 'useEffect', 'useClass', 'useMemo'],
    answer: [0, 1, 3],
  },
  {
    id: 'q3',
    type: 'text',
    text: 'Fill in the blank: Vite is a fast ___ tool for modern web projects.',
    placeholder: 'your answer',
    normalize: true,
    answerText: 'build',
  },
  {
    id: 'q4',
    type: 'single',
    text: 'What does JSX compile to?',
    options: ['HTML', 'JavaScript', 'CSS', 'JSON'],
    answer: 1,
  },
]

function computeScore(questions, userAnswers) {
  let score = 0
  for (const q of questions) {
    const userAnswer = userAnswers[q.id]
    if (q.type === 'single') {
      if (typeof userAnswer === 'number' && userAnswer === q.answer) score += 1
    } else if (q.type === 'multi') {
      const correct = Array.isArray(userAnswer)
        && userAnswer.length === q.answer.length
        && [...userAnswer].sort().every((v, i) => v === [...q.answer].sort()[i])
      if (correct) score += 1
    } else if (q.type === 'text') {
      if (typeof userAnswer === 'string') {
        const ua = q.normalize ? userAnswer.trim().toLowerCase() : userAnswer.trim()
        const ca = q.normalize ? q.answerText.trim().toLowerCase() : q.answerText.trim()
        if (ua === ca) score += 1
      }
    }
  }
  return score
}

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)

  const current = QUESTIONS[currentIndex]
  const total = QUESTIONS.length
  const score = useMemo(() => computeScore(QUESTIONS, answers), [answers])

  function selectSingle(optionIndex) {
    setAnswers(prev => ({ ...prev, [current.id]: optionIndex }))
  }

  function toggleMulti(optionIndex) {
    setAnswers(prev => {
      const existing = Array.isArray(prev[current.id]) ? prev[current.id] : []
      const has = existing.includes(optionIndex)
      const next = has ? existing.filter(i => i !== optionIndex) : [...existing, optionIndex]
      return { ...prev, [current.id]: next }
    })
  }

  function setText(value) {
    setAnswers(prev => ({ ...prev, [current.id]: value }))
  }

  function next() {
    if (currentIndex < total - 1) setCurrentIndex(currentIndex + 1)
    else setFinished(true)
  }

  function prev() {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1)
  }

  function resetQuiz() {
    setAnswers({})
    setCurrentIndex(0)
    setFinished(false)
  }

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Quiz Game</h1>

      {finished ? (
        <div className="results">
          <h2>Your Score</h2>
          <div className="score">{score} / {total}</div>
          <button className="primary" onClick={resetQuiz}>Play Again</button>
          <div className="review">
            {QUESTIONS.map((q, idx) => {
              const user = answers[q.id]
              const correct = q.type === 'text' ? q.answerText : q.answer
              const isCorrect = computeScore([q], { [q.id]: user }) === 1
              return (
                <div key={q.id} className={`review-item ${isCorrect ? 'correct' : 'wrong'}`}>
                  <div className="q-head">Q{idx + 1}. {q.text}</div>
                  <div className="q-your">Your answer: {renderUserAnswer(q, user)}</div>
                  <div className="q-correct">Correct: {renderCorrectAnswer(q)}</div>
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="question-card">
          <div className="progress">Question {currentIndex + 1} of {total}</div>
          <h2 className="question-text">{current.text}</h2>

          {current.type === 'single' && (
            <div className="options">
              {current.options.map((opt, i) => (
                <button
                  key={i}
                  className={`option ${answers[current.id] === i ? 'selected' : ''}`}
                  onClick={() => selectSingle(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {current.type === 'multi' && (
            <div className="options">
              {current.options.map((opt, i) => {
                const selected = Array.isArray(answers[current.id]) && answers[current.id].includes(i)
                return (
                  <button
                    key={i}
                    className={`option ${selected ? 'selected' : ''}`}
                    onClick={() => toggleMulti(i)}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          )}

          {current.type === 'text' && (
            <div className="text-answer">
              <input
                type="text"
                placeholder={current.placeholder || 'Type your answer'}
                value={(answers[current.id] || '')}
                onChange={(e) => setText(e.target.value)}
              />
            </div>
          )}

          <div className="controls">
            <button onClick={prev} disabled={currentIndex === 0}>Back</button>
            <button className="primary" onClick={next}>{currentIndex === total - 1 ? 'Finish' : 'Next'}</button>
          </div>
        </div>
      )}
    </div>
  )
}

function renderUserAnswer(q, user) {
  if (q.type === 'single') return typeof user === 'number' ? q.options[user] ?? '—' : '—'
  if (q.type === 'multi') return Array.isArray(user) && user.length > 0 ? user.map(i => q.options[i]).join(', ') : '—'
  if (q.type === 'text') return user ? String(user) : '—'
  return '—'
}

function renderCorrectAnswer(q) {
  if (q.type === 'single') return q.options[q.answer]
  if (q.type === 'multi') return q.answer.map(i => q.options[i]).join(', ')
  if (q.type === 'text') return q.answerText
  return ''
}

export default App
