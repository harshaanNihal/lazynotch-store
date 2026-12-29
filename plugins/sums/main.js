const units = {
  km: ["mi", x => x / 1.609344], mi: ["km", x => x * 1.609344], kg: ["lb", x => x / 0.45359237], lb: ["kg", x => x * 0.45359237],
  cm: ["in", x => x / 2.54], in: ["cm", x => x * 2.54], m: ["ft", x => x / 0.3048], ft: ["m", x => x * 0.3048],
  c: ["°F", x => x * 9 / 5 + 32], f: ["°C", x => (x - 32) * 5 / 9],
}

function work(text) {
  const unit = text.trim().toLowerCase().match(/^(-?[\d.]+)\s*°?\s*([a-z]+)$/)
  if (unit && units[unit[2]]) return [units[unit[2]][1](Number(unit[1])), units[unit[2]][0]]
  const sum = text.toLowerCase().replace(/,/g, "").replace(/×|x/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\^/g, "**")
    .replace(/([\d.]+)\s*%\s*of\b/g, "$1/100*").replace(/([\d.]+)\s*%/g, "($1/100)")
  // Only numbers and signs are left to run.
  if (!/^[\d.\s+\-*/()]+$/.test(sum)) return null
  try {
    const result = (0, eval)(sum)
    return Number.isFinite(result) ? [result, ""] : null
  } catch { return null }
}

function update(event) {
  let past = event.state.past || []
  let note
  if (event.kind === "press") past = []
  if (event.kind === "enter") {
    const answer = work(event.value)
    if (answer) {
      const value = Number(answer[0].toPrecision(12)).toLocaleString(event.locale, { maximumFractionDigits: 6 })
      past = [{ sum: event.value.trim(), value: (value + " " + answer[1]).trim() }, ...past].slice(0, 5)
    } else note = "That isn't a sum I know."
  }
  return {
    state: { past },
    show: [
      { field: "15% of 80, or 5 km", id: "sum" },
      ...(note ? [{ text: note, style: "note" }] : []),
      ...past.map(({ sum, value }) => ({ row: sum, value })),
      ...(past.length ? [{ button: "Clear", id: "clear" }] : []),
    ],
  }
}
