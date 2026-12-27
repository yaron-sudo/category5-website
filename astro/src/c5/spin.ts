// The 360° view of the product page (markup: components/c5/ProductSpin.astro).
// Nothing is downloaded before the button is pressed; then the front frame comes first, a coarse turn
// next and the rest after it, so the product can be turned while the remaining frames arrive.
type SetData = { id: string; count: number; small: string; large: string }
type Loaded = { data: SetData; imgs: Array<HTMLImageElement | null>; done: number; started: boolean; pos: number }

export function initSpin(root: HTMLElement, frameUrl = (tpl: string, n: number) => tpl.replace('{n}', String(n).padStart(2, '0'))) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)
  const view = $('[data-spin-view]')!, canvas = $<HTMLCanvasElement>('[data-spin-canvas]')!, bar = $('[data-spin-bar]')!
  const openBtn = $<HTMLButtonElement>('[data-spin-open]')!, closeBtn = $<HTMLButtonElement>('[data-spin-close]')!, tools = $('[data-spin-tools]')!
  const setBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-spin-set]')]
  const stage = $('[data-pp-stage]')
  const ctx = canvas.getContext('2d')!
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const sets: Loaded[] = (JSON.parse(root.dataset.spin!) as SetData[]).map((data) => ({ data, imgs: Array(data.count).fill(null), done: 0, started: false, pos: 0 }))
  let cur = sets[0], open = false, raf = 0, intro = false

  const wrap = (v: number, n: number) => ((v % n) + n) % n
  const draw = () => {
    const n = cur.data.count, want = Math.round(wrap(cur.pos, n)) % n
    let img: HTMLImageElement | null = null
    for (let d = 0; d <= n / 2 && !img; d++) img = cur.imgs[wrap(want + d, n)] ?? cur.imgs[wrap(want - d, n)] // nearest frame that has arrived
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (img) ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    view.setAttribute('aria-valuenow', String(Math.round((want * 360) / n)))
  }
  const fit = () => {
    const px = Math.min(1200, Math.round(view.clientWidth * Math.min(3, window.devicePixelRatio || 1)))
    if (px && canvas.width !== px) canvas.width = canvas.height = px
    draw()
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; intro = false }
  // One slow full turn when a set is ready, so it is clear that the product turns.
  const turn = (set: Loaded) => {
    if (calm || !open || set !== cur || drag || touched) return
    stop(); intro = true
    const from = cur.pos, t0 = performance.now(), ms = 2600
    const step = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      cur.pos = from + e * cur.data.count; draw()
      if (k < 1) raf = requestAnimationFrame(step); else { cur.pos = from; stop() }
    }
    raf = requestAnimationFrame(step)
  }
  const load = async (set: Loaded) => {
    if (set.started) return
    set.started = true
    const n = set.data.count, tpl = view.clientWidth * (window.devicePixelRatio || 1) > 1300 || view.clientWidth > 600 ? set.data.large : set.data.small
    const order = [...new Set([0, ...[4, 2, 1].flatMap((s) => Array.from({ length: Math.ceil(n / s) }, (_, i) => i * s))])]
    const one = async (i: number) => {
      const img = new Image(); img.decoding = 'async'; img.src = frameUrl(tpl, i)
      try { await img.decode(); set.imgs[i] = img } catch { /* a missing frame: the nearest one is shown */ }
      set.done++
      if (set === cur) { progress(); if (!raf) draw() }
    }
    await one(order.shift()!)
    await Promise.all(Array.from({ length: 6 }, async () => { while (order.length) await one(order.shift()!) }))
    if (!set.imgs.some(Boolean)) { set.started = false; set.done = 0 } // offline: the next press tries again
    else turn(set)
  }
  const progress = () => { const k = cur.done / cur.data.count; bar.style.transform = `scaleX(${k})`; bar.style.opacity = k < 1 ? '1' : '0' }
  const choose = (set: Loaded) => {
    stop(); touched = false; cur = set
    setBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.spinSet === set.data.id)))
    progress(); draw(); void load(set)
  }
  const show = (v: boolean, focus = true) => {
    if (open === v) return
    open = v; stop()
    view.hidden = !v; tools.hidden = !v; openBtn.hidden = v
    if (stage) stage.inert = v
    if (v) { fit(); choose(cur); if (focus) view.focus({ preventScroll: true }) } else if (focus) openBtn.focus({ preventScroll: true })
  }
  openBtn.addEventListener('click', () => show(true))
  closeBtn.addEventListener('click', () => show(false))
  setBtns.forEach((b) => b.addEventListener('click', () => choose(sets.find((s) => s.data.id === b.dataset.spinSet)!)))
  document.querySelectorAll('[data-pp-thumb]').forEach((b) => b.addEventListener('click', () => show(false, false)))
  new ResizeObserver(() => { if (open) fit() }).observe(view)

  // Drag: the side facing the visitor follows the finger; one stage width is one full turn. A vertical
  // drag still scrolls the page (touch-action: pan-y). A quick release lets it glide to a stop.
  let drag = false, touched = false, id = -1, x = 0, tx = 0, v = 0
  view.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button) return
    stop(); drag = true; touched = true; id = e.pointerId; x = e.clientX; tx = e.timeStamp; v = 0
    view.setPointerCapture(id); view.classList.add('is-drag')
  })
  view.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== id) return
    const d = (-(e.clientX - x) / view.clientWidth) * cur.data.count, dt = Math.max(1, e.timeStamp - tx)
    cur.pos += d; v = 0.6 * (d / dt) + 0.4 * v; x = e.clientX; tx = e.timeStamp
    draw()
  })
  const end = (e: PointerEvent) => {
    if (!drag || e.pointerId !== id) return
    drag = false; view.classList.remove('is-drag')
    if (calm || e.type !== 'pointerup' || e.timeStamp - tx > 80) return
    let last = performance.now()
    const glide = (t: number) => {
      const dt = Math.min(40, Math.max(0, t - last)); last = t
      cur.pos += v * dt; v *= Math.exp(-dt / 220); draw()
      if (Math.abs(v) > 0.002) raf = requestAnimationFrame(glide); else stop()
    }
    raf = requestAnimationFrame(glide)
  }
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end)
  view.addEventListener('keydown', (e) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? -1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? 1 : 0
    if (step) { e.preventDefault(); stop(); touched = true; cur.pos = Math.round(cur.pos) + step; draw() }
    if (e.key === 'Home') { e.preventDefault(); stop(); touched = true; cur.pos = 0; draw() }
    if (e.key === 'Escape') show(false)
  })
}
