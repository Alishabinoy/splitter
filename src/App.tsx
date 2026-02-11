import { useMemo, useState } from 'react'

type FormState = {
  distanceKm: string
  mileageKmPerL: string
  fuelPriceInrPerL: string
  peopleCount: string
  includeOwner: boolean
  roundPerPerson: boolean
}

function toNumber(value: string): number | null {
  if (!value.trim()) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function formatInr(amount: number, fractionDigits: number): string {
  // en-IN gives familiar digit grouping for the target audience in the PRD.
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(amount)
}

export default function App() {
  const [form, setForm] = useState<FormState>({
    distanceKm: '120',
    mileageKmPerL: '40',
    fuelPriceInrPerL: '107.4',
    peopleCount: '3',
    includeOwner: true,
    roundPerPerson: true,
  })
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle')

  const distanceKm = toNumber(form.distanceKm)
  const mileageKmPerL = toNumber(form.mileageKmPerL)
  const fuelPriceInrPerL = toNumber(form.fuelPriceInrPerL)
  const peopleCountNumber = toNumber(form.peopleCount)

  const errors = useMemo(() => {
    const next: Partial<Record<keyof FormState, string>> = {}

    if (distanceKm === null || distanceKm <= 0) next.distanceKm = 'Enter a distance > 0.'
    if (mileageKmPerL === null || mileageKmPerL <= 0)
      next.mileageKmPerL = 'Enter mileage > 0 (km/l).'
    if (fuelPriceInrPerL === null || fuelPriceInrPerL <= 0)
      next.fuelPriceInrPerL = 'Enter fuel price > 0.'

    const isInt = peopleCountNumber !== null && Number.isInteger(peopleCountNumber)
    if (peopleCountNumber === null || !isInt || peopleCountNumber <= 0) {
      next.peopleCount = 'Enter a whole number of people (>= 1).'
    } else if (!form.includeOwner && peopleCountNumber < 2) {
      next.peopleCount = 'If owner is excluded, people must be at least 2.'
    }

    return next
  }, [distanceKm, fuelPriceInrPerL, form.includeOwner, mileageKmPerL, peopleCountNumber])

  const isValid = Object.keys(errors).length === 0

  const results = useMemo(() => {
    if (!isValid) return null
    if (
      distanceKm === null ||
      mileageKmPerL === null ||
      fuelPriceInrPerL === null ||
      peopleCountNumber === null
    )
      return null

    const fuelRequiredL = distanceKm / mileageKmPerL
    const totalFuelCost = fuelRequiredL * fuelPriceInrPerL
    const payers = form.includeOwner ? peopleCountNumber : peopleCountNumber - 1
    if (payers <= 0) return null

    const rawPerPerson = totalFuelCost / payers
    const perPerson = form.roundPerPerson ? Math.round(rawPerPerson) : rawPerPerson

    const summary = [
      'TRIP COST SPLIT',
      '------------------',
      `Total cost      : ${formatInr(totalFuelCost, 2)}`,
      `Distance        : ${distanceKm} km`,
      `Mileage         : ${mileageKmPerL} km/l`,
      `Fuel price      : ${formatInr(fuelPriceInrPerL, 1)} / l`,
      `People          : ${peopleCountNumber}`,
      `Split           : Each person pays ${formatInr(perPerson, form.roundPerPerson ? 0 : 2)}`,
      `Notes           : ${payers} people paying (${form.includeOwner ? 'including' : 'excluding'} owner)`,
    ].join('\n')

    return {
      fuelRequiredL,
      totalFuelCost,
      payers,
      perPerson,
      summary,
    }
  }, [
    distanceKm,
    fuelPriceInrPerL,
    form.includeOwner,
    form.roundPerPerson,
    isValid,
    mileageKmPerL,
    peopleCountNumber,
  ])

  async function copySummary() {
    setCopied('idle')
    if (!results) return
    try {
      await navigator.clipboard.writeText(results.summary)
      setCopied('ok')
      window.setTimeout(() => setCopied('idle'), 1400)
    } catch {
      try {
        const textarea = document.createElement('textarea')
        textarea.value = results.summary
        textarea.setAttribute('readonly', 'true')
        textarea.style.position = 'fixed'
        textarea.style.left = '-9999px'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        setCopied('ok')
        window.setTimeout(() => setCopied('idle'), 1400)
      } catch {
        setCopied('fail')
        window.setTimeout(() => setCopied('idle'), 1800)
      }
    }
  }

  return (
    <div className="app-shell">
      <header className="mast">
        <div className="brand">
          <div className="brandMark" aria-hidden="true">
            <span className="brandMarkDot" />
            <span className="brandMarkBar" />
          </div>
          <div className="brandText">
            <h1 className="title">Trip Fuel Split</h1>
            <p className="subtitle">Fast, fair fuel cost splitting with a WhatsApp-ready summary.</p>
          </div>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
          >
            <div className="panelHead">
              <h2 className="panelTitle">Trip Inputs</h2>
              <p className="panelHint">All values are per trip. No login. No storage.</p>
            </div>

            <label className="field">
              <span className="label">Distance (km)</span>
              <input
                className="input"
                inputMode="decimal"
                type="number"
                step="0.1"
                min="0"
                value={form.distanceKm}
                onChange={(e) => setForm((prev) => ({ ...prev, distanceKm: e.target.value }))}
                placeholder="e.g. 120"
              />
              {submitted && errors.distanceKm ? <span className="error">{errors.distanceKm}</span> : null}
            </label>

            <label className="field">
              <span className="label">Vehicle mileage (km/l)</span>
              <input
                className="input"
                inputMode="decimal"
                type="number"
                step="0.1"
                min="0"
                value={form.mileageKmPerL}
                onChange={(e) => setForm((prev) => ({ ...prev, mileageKmPerL: e.target.value }))}
                placeholder="e.g. 18"
              />
              {submitted && errors.mileageKmPerL ? (
                <span className="error">{errors.mileageKmPerL}</span>
              ) : null}
            </label>

            <label className="field">
              <span className="label">Fuel price (INR / liter)</span>
              <input
                className="input"
                inputMode="decimal"
                type="number"
                step="0.1"
                min="0"
                value={form.fuelPriceInrPerL}
                onChange={(e) => setForm((prev) => ({ ...prev, fuelPriceInrPerL: e.target.value }))}
                placeholder="e.g. 107.4"
              />
              {submitted && errors.fuelPriceInrPerL ? (
                <span className="error">{errors.fuelPriceInrPerL}</span>
              ) : null}
            </label>

            <label className="field">
              <span className="label">People in vehicle</span>
              <input
                className="input"
                inputMode="numeric"
                type="number"
                step="1"
                min="1"
                value={form.peopleCount}
                onChange={(e) => setForm((prev) => ({ ...prev, peopleCount: e.target.value }))}
                placeholder="e.g. 3"
              />
              {submitted && errors.peopleCount ? <span className="error">{errors.peopleCount}</span> : null}
            </label>

            <div className="toggles">
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={form.includeOwner}
                  onChange={(e) => setForm((prev) => ({ ...prev, includeOwner: e.target.checked }))}
                />
                <span className="toggleText">Include vehicle owner in split</span>
              </label>

              <label className="toggle">
                <input
                  type="checkbox"
                  checked={form.roundPerPerson}
                  onChange={(e) => setForm((prev) => ({ ...prev, roundPerPerson: e.target.checked }))}
                />
                <span className="toggleText">Round per person to nearest ₹1</span>
              </label>
            </div>

            <button className="cta" type="submit">
              Calculate Split
            </button>

            <p className="micro">
              Tip: you can tweak values after calculating; results update instantly once inputs are valid.
            </p>
          </form>
        </section>

        <section className="panel">
          <div className="panelHead">
            <h2 className="panelTitle">Results</h2>
            <p className="panelHint">Monospace for the math. Ready to paste anywhere.</p>
          </div>

          {submitted && results ? (
            <>
              <div className="results">
                <div className="stat">
                  <div className="statLabel">Total fuel cost</div>
                  <div className="statValue calc">{formatInr(results.totalFuelCost, 2)}</div>
                </div>
                <div className="stat highlight">
                  <div className="statLabel">Each person pays</div>
                  <div className="statValue calc">
                    {formatInr(results.perPerson, form.roundPerPerson ? 0 : 2)}
                  </div>
                </div>
                <div className="stat">
                  <div className="statLabel">Fuel required</div>
                  <div className="statValue calc">{results.fuelRequiredL.toFixed(2)} l</div>
                </div>
                <div className="stat">
                  <div className="statLabel">People paying</div>
                  <div className="statValue calc">{results.payers}</div>
                </div>
              </div>

              <div className="receiptWrap">
                <div className="receiptHead">
                  <div className="receiptTitle">Shareable Summary</div>
                  <button className="copyBtn" type="button" onClick={copySummary}>
                    {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy Summary'}
                  </button>
                </div>
                <pre className="receipt" aria-label="Shareable summary">
                  {results.summary}
                </pre>
              </div>
            </>
          ) : (
            <div className="empty">
              <p className="emptyTitle">Run a calculation to see the split.</p>
              <p className="emptyBody">
                Fill the trip details and hit <span className="calc">Calculate Split</span>. Inline validation will guide
                you if something is off.
              </p>
            </div>
          )}
        </section>
      </main>

      <footer className="foot">
        <span className="footText">Client-side only. No tracking. No storage.</span>
      </footer>
    </div>
  )
}
