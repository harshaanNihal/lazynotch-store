const minute = 60000

function update(event) {
  const { now, state } = event
  let every = state.every || 45
  let due = state.due || now + every * minute
  let say
  if (event.kind === "press" && event.id === "moved") due = now + every * minute
  if (event.kind === "press" && Number(event.id)) {
    every = Number(event.id)
    due = now + every * minute
  }
  if (now >= due) {
    // Long past means the Mac was asleep, and so you were away.
    if (now - due < 10 * minute) say = "time to stand"
    due = now + every * minute
  }
  const time = new Date(due).toLocaleTimeString(event.locale, { hour: "numeric", minute: "2-digit" })
  return {
    state: { every, due },
    say,
    again: Math.ceil((due - now) / minute),
    show: [
      { text: "Next at " + time, style: "big" },
      { text: "Every " + every + " minutes", style: "note" },
      { button: "I just moved", id: "moved" },
      ...[30, 45, 60].filter(choice => choice !== every).map(choice => ({ button: "Every " + choice, id: String(choice) })),
    ],
  }
}
