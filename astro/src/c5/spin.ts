// The 360° view of the product page (markup: components/c5/ProductSpin.astro).
// Nothing is downloaded before the button is pressed; then the front frame comes first, a coarse turn
// next and the rest after it, so the product can be turned while the remaining frames arrive.
type SetData = { id: string; count: number; small: string; large: string; full: string }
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
  const zoomBtn = $<HTMLButtonElement>('[data-spin-zoom]')!, outBtn = $<HTMLButtonElement>('[data-spin-out]')!
  const phone = window.matchMedia('(max-width: 640px)')
  let cur = sets[0], open = false, raf = 0
  // Enlarging: z = scale; ox, oy = where the picture's corner sits inside the view (CSS px).
  const ZOOM = 2.5, MAX = 4
  let zoomed = false, z = 1, ox = 0, oy = 0, zraf = 0
  const sharp = new Map<string, HTMLImageElement | null>()
  const side = () => Math.min(view.clientWidth, view.clientHeight)
  const clamp = () => {
    const s = side() * z, w = view.clientWidth, h = view.clientHeight
    ox = s <= w ? (w - s) / 2 : Math.min(0, Math.max(w - s, ox))
    oy = s <= h ? (h - s) / 2 : Math.min(0, Math.max(h - s, oy))
  }

  const wrap = (v: number, n: number) => ((v % n) + n) % n
  const draw = () => {
    const n = cur.data.count, want = Math.round(wrap(cur.pos, n)) % n
    let img: HTMLImageElement | null = null
    for (let d = 0; d <= n / 2 && !img; d++) img = cur.imgs[wrap(want + d, n)] ?? cur.imgs[wrap(want - d, n)] // nearest frame that has arrived
    if (zoomed && cur.imgs[want]) img = sharpen(want) ?? img
    clamp()
    const k = canvas.width / Math.max(1, view.clientWidth), s = side() * z * k
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (img) { ctx.imageSmoothingQuality = 'high'; ctx.drawImage(img, ox * k, oy * k, s, s) }
    view.setAttribute('aria-valuenow', String(Math.round((want * 360) / n)))
  }
  // The full-size picture of the angle being enlarged, fetched once it is needed.
  const sharpen = (i: number) => {
    const url = frameUrl(cur.data.full, i), have = sharp.get(url)
    if (have === undefined) {
      sharp.set(url, null)
      const img = new Image(); img.decoding = 'async'; img.src = url
      img.decode().then(() => { sharp.set(url, img); if (open && !raf) draw() }, () => sharp.delete(url))
    }
    return have
  }
  const fit = () => {
    const k = Math.min(3, window.devicePixelRatio || 1, 1800 / Math.max(1, view.clientWidth, view.clientHeight))
    const w = Math.round(view.clientWidth * k), h = Math.round(view.clientHeight * k)
    if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h }
    draw()
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0 }
  // Point of the picture (0-1) under a point of the screen.
  const under = (x: number, y: number) => { const r = view.getBoundingClientRect(), s = side() * z; return [(x - r.left - ox) / s, (y - r.top - oy) / s] }
  const keep = (u: number[], x: number, y: number) => { ox = x - u[0] * side() * z; oy = y - u[1] * side() * z } // …and back: that point stays at x, y of the view
  const mode = (v: boolean) => {
    zoomed = v
    const full = v && phone.matches // on a phone the enlarged picture takes the whole screen
    view.classList.toggle('is-zoom', v); view.classList.toggle('is-full', full); outBtn.hidden = !full
    // Behind the full screen the row keeps its label: a wider one could wrap the row and move the page.
    zoomBtn.querySelector<HTMLElement>('[data-in]')!.hidden = v && !full; zoomBtn.querySelector<HTMLElement>('[data-out]')!.hidden = !v || full
  }
  // Enlarge around a point of the screen (none: the middle of the pack), or go back to the turning view.
  const zoom = (v: boolean, x?: number, y?: number) => {
    if (v === zoomed) return
    stop(); touched = true; cancelAnimationFrame(zraf); clamp()
    const u = x === undefined || y === undefined ? [0.5, 0.52] : under(x, y), r = view.getBoundingClientRect()
    if (!v) { mode(false); z = 1; fit(); return }
    mode(true); fit()
    const full = phone.matches || x === undefined || y === undefined
    const ax = full ? view.clientWidth / 2 : x! - r.left, ay = full ? view.clientHeight / 2 : y! - r.top
    const t0 = performance.now(), ms = calm ? 0 : 320
    const step = (t: number) => {
      const k = ms ? Math.min(1, Math.max(0, (t - t0) / ms)) : 1
      z = 1 + (ZOOM - 1) * (1 - (1 - k) ** 3); keep(u, ax, ay); draw()
      if (k < 1) zraf = requestAnimationFrame(step)
    }
    step(t0)
  }
  // One slow full turn when a set is ready, so it is clear that the product turns.
  const turn = (set: Loaded) => {
    if (calm || !open || set !== cur || drag || touched) return
    stop()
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
    zoom(false); stop(); touched = false; cur = set
    setBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.spinSet === set.data.id)))
    progress(); draw(); void load(set)
  }
  const show = (v: boolean, focus = true) => {
    if (open === v) return
    zoom(false); open = v; stop()
    view.hidden = !v; tools.hidden = !v; openBtn.hidden = v
    if (stage) stage.inert = v
    if (v) { fit(); choose(cur); if (focus) view.focus({ preventScroll: true }) } else if (focus) openBtn.focus({ preventScroll: true })
  }
  openBtn.addEventListener('click', () => show(true))
  closeBtn.addEventListener('click', () => show(false))
  setBtns.forEach((b) => b.addEventListener('click', () => choose(sets.find((s) => s.data.id === b.dataset.spinSet)!)))
  document.querySelectorAll('[data-pp-thumb]').forEach((b) => b.addEventListener('click', () => show(false, false)))
  new ResizeObserver(() => { if (open) fit() }).observe(view)

  zoomBtn.addEventListener('click', () => zoom(!zoomed))
  outBtn.addEventListener('click', () => { zoom(false); view.focus({ preventScroll: true }) })

  // One finger / the mouse: turns the product (the side facing the visitor follows the finger; one stage
  // width is one full turn, and a quick release glides to a stop) or, while enlarged, moves the picture.
  // A vertical drag still scrolls the page when not enlarged (touch-action: pan-y).
  // A tap enlarges at that point and a second one goes back; two fingers pinch.
  const pts = new Map<number, { x: number; y: number }>()
  let drag = false, touched = false, x0 = 0, y0 = 0, t0 = 0, tx = 0, v = 0, moved = false, lastTap = 0
  let pinch: { d: number; z: number; u: number[] } | null = null
  const mid = () => { const [a, b] = [...pts.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) } }
  view.addEventListener('pointerdown', (e) => {
    if (e.button || pts.size > 1) return
    stop(); touched = true
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); view.setPointerCapture(e.pointerId)
    if (pts.size === 2) { cancelAnimationFrame(zraf); const m = mid(); drag = false; moved = true; clamp(); pinch = { d: m.d, z, u: under(m.x, m.y) }; return }
    drag = true; moved = false; x0 = e.clientX; y0 = e.clientY; t0 = tx = e.timeStamp; v = 0
    view.classList.add('is-drag')
  })
  view.addEventListener('pointermove', (e) => {
    const p = pts.get(e.pointerId)
    if (!p) return
    const dx = e.clientX - p.x, dy = e.clientY - p.y
    p.x = e.clientX; p.y = e.clientY
    if (pinch && pts.size === 2) {
      const m = mid(), want = pinch.z * (m.d / pinch.d)
      if (!zoomed) { if (want < 1.08) return; mode(true); fit() }
      z = Math.min(MAX, Math.max(1, want))
      const r = view.getBoundingClientRect(); keep(pinch.u, m.x - r.left, m.y - r.top); draw()
      return
    }
    if (!drag) return
    if (!moved && Math.hypot(e.clientX - x0, e.clientY - y0) > 6) { moved = true; cancelAnimationFrame(zraf) }
    if (zoomed) { if (moved) { ox += dx; oy += dy; draw() } return }
    const d = (-dx / view.clientWidth) * cur.data.count, dt = Math.max(1, e.timeStamp - tx)
    cur.pos += d; v = 0.6 * (d / dt) + 0.4 * v; tx = e.timeStamp
    draw()
  })
  const end = (e: PointerEvent) => {
    if (!pts.delete(e.pointerId)) return
    if (pinch) { // one finger may stay down and go on moving the picture
      pinch = null
      if (zoomed && z < 1.15) zoom(false)
      drag = pts.size === 1 && zoomed
      if (!drag) view.classList.remove('is-drag')
      return
    }
    if (!drag) return
    drag = false; view.classList.remove('is-drag')
    if (e.type !== 'pointerup') return
    if (!moved) {
      // the second tap of a double tap must not undo the first
      if (e.timeStamp - t0 < 500 && e.timeStamp - lastTap > 350) { lastTap = e.timeStamp; zoom(!zoomed, e.clientX, e.clientY) }
      return
    }
    if (zoomed || calm || e.timeStamp - tx > 80) return
    let last = performance.now()
    const glide = (t: number) => {
      const dt = Math.min(40, Math.max(0, t - last)); last = t
      cur.pos += v * dt; v *= Math.exp(-dt / 220); draw()
      if (Math.abs(v) > 0.002) raf = requestAnimationFrame(glide); else stop()
    }
    raf = requestAnimationFrame(glide)
  }
  view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end)
  // Keeps the browser from scrolling or zooming the whole page under an enlarged picture or a pinch.
  view.addEventListener('touchmove', (e) => { if ((zoomed || e.touches.length > 1) && e.cancelable) e.preventDefault() }, { passive: false })
  // Desktop: the mouse wheel enlarges at the pointer. One continuous turn of the wheel belongs either to the
  // page or to the picture, from its start: a page scroll that passes over the picture goes on scrolling, and
  // zooming out to the end doesn't run on into the page. Wheel down on a picture that isn't enlarged scrolls.
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 641px)')
  let wheelAt = -1e9, wheelOwn = false, aim = 1
  window.addEventListener('wheel', (e) => {
    if (!open) return
    if (e.timeStamp - wheelAt > 250) { wheelOwn = mouse.matches && view.contains(e.target as Node) && (zoomed || e.deltaY < 0); aim = z }
    wheelAt = e.timeStamp
  }, { passive: true, capture: true })
  view.addEventListener('wheel', (e) => {
    if (!wheelOwn) return
    e.preventDefault()
    if (drag || !e.deltaY || (!zoomed && e.deltaY > 0)) return
    stop(); touched = true; cancelAnimationFrame(zraf); clamp()
    if (!zoomed) { mode(true); fit(); aim = z }
    const px = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1)
    aim = Math.min(MAX, Math.max(1, aim * Math.exp(-Math.max(-150, Math.min(150, px)) * 0.0022)))
    const u = under(e.clientX, e.clientY), r = view.getBoundingClientRect(), ax = e.clientX - r.left, ay = e.clientY - r.top
    const step = () => {
      z = calm || Math.abs(aim - z) < 0.01 ? aim : z + (aim - z) * 0.25
      keep(u, ax, ay); draw()
      if (z !== aim) zraf = requestAnimationFrame(step); else if (z < 1.03) zoom(false)
    }
    step()
  }, { passive: false })
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) { if (zoomed) { zoom(false); view.focus({ preventScroll: true }) } else show(false) }
  })
  view.addEventListener('keydown', (e) => {
    const step = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? -1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? 1 : 0
    if (step) { e.preventDefault(); stop(); touched = true; cur.pos = Math.round(cur.pos) + step; draw() }
    if (e.key === 'Home') { e.preventDefault(); stop(); touched = true; cur.pos = 0; draw() }
    if (e.key === 'Enter') { e.preventDefault(); zoom(!zoomed) }
  })
}
