'use client'

import { useState } from 'react'
import type { Answer } from '@/lib/real-estate'

/** Sample questions a property manager might ask; picking one shows the example answer. */
export function PropertyAnswers({ answers }: { answers: Answer[] }) {
  const [active, setActive] = useState(0)
  const answer = answers[active]
  return (
    <div className="ask">
      <div className="ask-questions" role="group" aria-label="Example questions">
        {answers.map((a, i) => (
          <button key={a.topic} type="button" aria-pressed={i === active} aria-controls="ask-answer" onClick={() => setActive(i)}>
            <small>{a.topic}</small>
            {a.question}
          </button>
        ))}
      </div>
      <div className="mock ask-answer" id="ask-answer" aria-live="polite">
        <div className="mock-top">
          <span>Kazi property assistant</span>
          <span>Example</span>
        </div>
        <div className="bubble kazi">{answer.question}</div>
        <div className="bubble them">{answer.summary}</div>
        <table className="mock-table">
          <thead>
            <tr>
              {answer.columns.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {answer.rows.map((r) => (
              <tr key={r[0]}>
                {r.map((cell, i) => (
                  <td key={answer.columns[i]}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
