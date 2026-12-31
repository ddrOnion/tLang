// Station-local coordinates in metres. The tabletop is y = 0.
export function exhibit(T, index, color, root) {
  const ink = '#203849', slate = '#456173', cream = '#fff3d9'
  const wood = '#bc784c', coral = '#ef6c4b', gold = '#ffbe51', mint = '#57d8bc'
  const materials = new Map()
  const cube = new T.BoxGeometry()
  const disc = new T.CylinderGeometry(1, 1, 1, 24)
  const sphere = new T.IcosahedronGeometry(1, 1)
  const animations = []

  function place(parent, object, x, y, z) {
    object.position.set(x, y, z)
    parent.add(object)
    return object
  }
  function group(parent, x, y, z) {
    return place(parent, new T.Group(), x, y, z)
  }
  function solid(parent, shape, paint, x, y, z, w, h, d) {
    if (!materials.has(paint)) {
      materials.set(paint, new T.MeshStandardMaterial({color: paint, roughness: 0.68}))
    }
    const obj = place(parent, new T.Mesh(shape, materials.get(paint)), x, y, z)
    obj.scale.set(w, h, d)
    obj.castShadow = obj.receiveShadow = true
    return obj
  }
  function box(parent, paint, x, y, z, w, h, d) {
    return solid(parent, cube, paint, x, y, z, w, h, d)
  }
  function wheel(parent, paint, x, y, z, radius, depth) {
    const obj = solid(parent, disc, paint, x, y, z, radius, depth, radius)
    obj.rotation.x = Math.PI / 2
    return obj
  }
  function node(parent, paint, x, y, z, r) {
    return solid(parent, sphere, paint, x, y, z, r, r, r)
  }
  function label(parent, text, x, y, z, w, h, bg = ink, fg = cream) {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = Math.round(512 * h / w)
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = fg
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = 'bold ' + Math.floor(canvas.height * 0.68) + 'px "Microsoft JhengHei", sans-serif'
    ctx.fillText(text, 256, canvas.height / 2, 476)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({map}))
    return place(parent, face, x, y, z)
  }
  function book(parent, x, y, z, paint, h = 0.57) {
    box(parent, paint, x, y + h / 2, z, 0.14, h, 0.38)
    box(parent, cream, x, y + h - 0.01, z - 0.01, 0.11, 0.024, 0.33)
    box(parent, gold, x, y + h * 0.75, z + 0.19, 0.11, 0.026, 0.009)
  }
  function page(parent, x, y, z, paint) {
    const sheet = group(parent, x, y, z)
    box(sheet, cream, 0, 0, 0, 0.47, 0.61, 0.02)
    box(sheet, paint, -0.085, 0.203, 0.016, 0.2, 0.065, 0.01)
    for (let i = 0; i < 5; i++) {
      const width = [0.36, 0.28, 0.32, 0.36, 0.18][i]
      box(sheet, slate, width / 2 - 0.18, 0.09 - i * 0.076, 0.016, width, 0.023, 0.01)
    }
    return sheet
  }

  if (index === 0) {
    // Transcript passes through a line scanner, flanked by speaker files.
    box(root, ink, 0, 0.15, 0, 1, 0.30, 0.65)
    box(root, color, 0, 0.30, 0, 1.02, 0.09, 0.68)
    box(root, slate, 0, 0.59, -0.17, 0.61, 0.72, 0.095)
    page(root, 0, 0.635, -0.11, color)
    const scan = box(root, mint, 0, 0.6, -0.07, 0.54, 0.033, 0.03)
    animations.push(t => scan.position.y = 0.635 + 0.263 * Math.sin(t * 2))
    label(root, 'A  ▸  ?  ◂  A', 0, 0.16, 0.328, 0.65, 0.14)
    for (const s of [-1, 1]) {
      const x = s * 0.81
      box(root, wood, x, 0.145, 0, 0.49, 0.29, 0.59)
      for (let j = 0; j < 4; j++) {
        box(root, j % 2 ? cream : gold, x, 0.29 + 0.025 * j, 0.16 - j * 0.12, 0.44, 0.39, 0.046)
      }
      label(root, s < 0 ? '場次一 A' : '場次二 A', x, 0.15, 0.30, 0.41, 0.14, slate)
    }
  } else if (index === 1) {
    for (const side of [-1, 1]) {
      const x = side * 0.59
      box(root, wood, x, 0.058, 0, 0.97, 0.116, 0.65)
      for (let j = 0; j < 6; j++) {
        book(root, x + (j - 2.5) * 0.15, 0.116, 0, [color, ink, coral, mint][(j + side + 1) % 4], 0.58 + 0.09 * (j % 3))
      }
      label(root, side < 0 ? '近緣語言' : '目標語言', x, 0.315, 0.202, 0.77, 0.155)
    }
    const token = group(root, 0, 0.5, 0.35)
    box(token, gold, 0, 0, 0, 0.32, 0.21, 0.04)
    label(token, 'Aa', 0, 0, 0.025, 0.31, 0.2, gold, ink)
    animations.push(t => {
      token.position.x = -.59 * Math.cos((t-2) * Math.PI / 4)
      token.position.y = 0.56 + 0.12 * Math.sin((t-2)*Math.PI/4)**2
    })
  } else if (index === 2) {
    box(root, wood, 0, 0.48, -0.11, 1.85, 0.96, 0.45)
    box(root, ink, 0, 0.48, 0.12, 1.76, 0.86, 0.055)
    for (const s of [-1, 1]) {
      const reel = group(root, s * 0.44, 0.60, 0.19)
      wheel(reel, cream, 0, 0, 0, 0.31, 0.08)
      wheel(reel, color, 0, 0, 0.05, 0.075, 0.054)
      for (let j = 0; j < 3; j++) {
        const a = j * Math.PI * 2 / 3
        wheel(reel, slate, 0.178 * Math.cos(a), 0.178 * Math.sin(a), 0.043, 0.076, 0.012)
      }
      animations.push(t => reel.rotation.z = -t * (1.3 + s * 0.22))
    }
    box(root, coral, 0, 0.28, 0.159, 0.9, 0.023, 0.014)
    for (let i = 0; i < 17; i++) {
      const bar = box(root, i > 13 ? gold : mint, (i - 8) * 0.063, 0.164, 0.165, 0.04, 0.10, 0.022)
      animations.push(t => bar.scale.y = 0.02 + 0.13 * Math.abs(Math.cos(6 * t + i * 1.45)))
    }
    for (const x of [-0.72, 0.72]) wheel(root, gold, x, 0.164, 0.19, 0.076, 0.095)
  } else if (index === 3) {
    box(root, slate, 0, 0.5, -0.14, 1.78, 1, 0.11)
    box(root, ink, 0, 0.5, -0.08, 1.70, 0.91, 0.03)
    for (let i = 0; i < 22; i++) {
      const x = 0.71 * Math.sin(i * 12.2)
      const y = 0.52 + 0.33 * Math.cos(i * 11.2)
      node(root, [cream, mint, gold, coral][i % 4], x, y, -0.033, 0.038)
    }
    const lens = group(root, 0, 0.54, 0.13)
    const ring = new T.Mesh(new T.TorusGeometry(0.24, 0.036, 8, 32), materials.get(gold))
    lens.add(ring)
    box(lens, wood, 0.255, -0.255, 0, 0.081, 0.30, 0.085).rotation.z = Math.PI / 4
    animations.push(t => {
      lens.position.x = -.46 * Math.tanh(Math.sin(t * Math.PI / 4)*3)
      lens.position.y = 0.52 + 0.04 * Math.sin(t * Math.PI/4)
    })
    for (const x of [-1, 1]) book(root, x, 0, 0.08, color)
  } else if (index === 4) {
    box(root, wood, 0, 0.49, -0.10, 1.93, 0.98, 0.095)
    box(root, '#215453', 0, 0.49, -0.04, 1.85, 0.90, 0.04)
    label(root, 'hold 住＝暫緩？', 0, 0.794, -0.016, 1.44, 0.218, '#215453')
    for (let i = 0; i < 4; i++) {
      const x = (i - 1.5) * 0.415
      wheel(root, cream, x, 0.545, 0.002, 0.084, 0.032)
      box(root, cream, x, 0.39, 0, 0.016, 0.148, 0.018)
      if (i === 3) {
        const result = group(root, x, 0.22, 0.038)
        box(result, coral, 0, 0, 0, 0.32, 0.16, 0.06)
        label(result, '反例', 0, 0, 0.035, 0.308, 0.15, coral, ink)
        animations.push(t => result.rotation.z = 0.17 * Math.sin(3 * t))
      } else {
        box(root, mint, x, 0.224, 0.023, 0.157, 0.157, 0.06)
      }
    }
    box(root, wood, 0, 0.04, 0.096, 2, 0.08, 0.26)
  } else if (index === 5) {
    box(root, slate, 0, 0.145, 0, 2.12, 0.29, 0.72)
    box(root, ink, 0, 0.30, 0, 2.16, 0.07, 0.75)
    for (let i = 0; i < 5; i++) {
      const packet = group(root, 0, 0.41, 0)
      box(packet, cream, 0, 0, 0, 0.28, 0.14, 0.42)
      const stub = box(packet, coral, 0, 0, 0.216, 0.18, 0.072, 0.019)
      animations.push(t => {
        packet.position.x = ((t * 0.42 + i * 0.39) % 1.95) - 0.975
        stub.material = materials.get(packet.position.x > 0 ? mint : coral)
      })
    }
    for (const z of [-0.35, 0.35]) box(root, color, 0, 0.57, z, 0.15, 0.50, 0.08)
    box(root, color, 0, 0.84, 0, 0.23, 0.12, 0.84)
    box(root, mint, 0, 0.76, 0, 0.043, 0.046, 0.69)
    for (let j = -3; j <= 3; j++) wheel(root, cream, 0.28 * j, 0.145, 0.37, 0.071, 0.035)
  } else if (index === 6) {
    const names = ['辨識', '理解', '生成']
    for (let i = 0; i < names.length; i++) {
      const x = (i - 1) * 0.71
      const paint = [mint, gold, coral][i]
      box(root, ink, x, 0.12, 0, 0.65, 0.24, 0.69)
      label(root, names[i], x, 0.125, 0.348, 0.55, 0.178)
      box(root, slate, x, 0.616, -0.09, 0.54, 0.75, 0.18)
      label(root, ['hold', '暫緩', '先等等'][i], x, 0.855, 0.005, 0.52, 0.19, slate)
      // A scanning cursor, not a measured score.
      const cursor = group(root, x, 0.51, 0.076)
      box(cursor, paint, 0, 0, 0, 0.48, 0.052, 0.066)
      for (let j = 0; j < 4; j++) box(root, cream, x, 0.329 + j * 0.118, 0.011, 0.32, 0.025, 0.015)
      animations.push(t => cursor.position.y = 0.516 + 0.19 * Math.sin(2.1 * t - i * 1.5))
    }
  } else if (index === 7) {
    for (const side of [-1, 1]) {
      const x = side * 0.574
      box(root, ink, x, 0.116, 0, 0.975, 0.232, 0.77)
      label(root, side < 0 ? 'Few-shot' : 'RAG', x, 0.12, 0.39, 0.79, 0.178)
    }
    for (let i = 0; i < 3; i++) {
      const card = page(root, -0.56 + (i - 1) * 0.188, 0.586, i * 0.084, [gold, mint, coral][i])
      card.rotation.z = (1 - i) * 0.23
      animations.push(t => card.position.y = 0.59 + 0.036 * Math.sin(t * 2 + i * 2))
    }
    for (let i = 0; i < 5; i++) {
      const bookRoot = group(root, 0.267 + i * 0.15, 0.233, 0)
      book(bookRoot, 0, 0, -0.065, [wood, color, coral, slate, mint][i], 0.60)
      animations.push(t => bookRoot.position.z = 0.24 * Math.max(0, Math.cos(t * 1.4 - i * Math.PI * 0.4)) ** 8)
    }
  } else if (index === 8) {
    for (const side of [-1, 1]) {
      const x = side * 0.507
      box(root, ink, x, 0.503, 0, 0.94, 1.006, 0.77)
      label(root, side < 0 ? 'LoRA · SFT' : 'CPT', x, 0.864, 0.389, 0.812, 0.182, ink, side < 0 ? mint : gold)
      for (let i = 0; i < 4; i++) {
        const y = 0.129 + i * 0.177
        box(root, slate, x, y, 0.397, 0.823, 0.149, 0.068)
        wheel(root, i === 3 ? gold : mint, x - 0.311, y, 0.446, 0.034, 0.027)
        box(root, ink, x + 0.076, y, 0.432, 0.546, 0.078, 0.01)
        const light = box(root, side < 0 ? mint : gold, x, y, 0.444, 0.136, 0.054, 0.01)
        animations.push(t => light.position.x = x + 0.076 + 0.192 * Math.sin(3 * t + i + side))
      }
    }
  }
  return t => {
    for (const animate of animations) animate(t)
  }
}
