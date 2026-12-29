// https://open-meteo.com/en/docs: the codes of the "weather_code" field.
const skies = [
  [0, "Clear", "sun.max"], [2, "Some cloud", "cloud.sun"], [3, "Cloudy", "cloud"], [48, "Fog", "cloud.fog"],
  [57, "Drizzle", "cloud.drizzle"], [67, "Rain", "cloud.rain"], [77, "Snow", "cloud.snow"], [82, "Showers", "cloud.heavyrain"],
  [86, "Snow showers", "cloud.snow"], [99, "Thunderstorm", "cloud.bolt.rain"],
]
const sky = code => skies.find(([upTo]) => code <= upTo) || [0, "Unknown", "questionmark"]

function update(event) {
  let place = event.state.place
  if (event.kind === "press" && event.id === "change") place = null
  let note = "Type a town, then press Return."
  if (event.kind === "enter") {
    const url = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + encodeURIComponent(event.value)
    const found = (JSON.parse(get(url)).results || [])[0]
    if (found) place = { name: found.name, country: found.country || "", at: [found.latitude, found.longitude] }
    else note = "No town called " + event.value + " was found."
  }
  if (!place) return { state: {}, show: [{ field: "Your town", id: "town" }, { text: note, style: "note" }] }

  const [latitude, longitude] = place.at
  const data = JSON.parse(get("https://api.open-meteo.com/v1/forecast?timezone=auto&forecast_days=4&latitude=" + latitude + "&longitude=" + longitude
    + "&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min"
    + (event.metric ? "" : "&temperature_unit=fahrenheit")))
  const days = data.daily.time.slice(1).map((date, i) => ({
    row: new Date(date + "T12:00:00Z").toLocaleDateString(event.locale, { weekday: "long", timeZone: "UTC" }),
    value: Math.round(data.daily.temperature_2m_min[i + 1]) + "° to " + Math.round(data.daily.temperature_2m_max[i + 1]) + "°",
    symbol: sky(data.daily.weather_code[i + 1])[2],
  }))
  return {
    state: { place },
    again: 30,
    show: [
      { text: Math.round(data.current.temperature_2m) + "° " + sky(data.current.weather_code)[1], style: "big" },
      { text: [place.name, place.country].filter(Boolean).join(", "), style: "note" },
      ...days,
      { button: "Change town", id: "change" },
    ],
  }
}
