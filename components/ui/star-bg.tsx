"use client"

import { useEffect, useRef } from "react"

export function StarBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    type Star = {
      x: number
      y: number
      size: number
      twinkleSpeed: number
      twinklePhase: number
      baseAlpha: number
      tint: "white" | "mint" | "pink" | "lime"
      sparkleThreshold: number
    }

    type ShootingStar = {
      x: number
      y: number
      vx: number
      vy: number
      life: number
      maxLife: number
      length: number
      width: number
    }

    const randomInRange = (min: number, max: number) => min + Math.random() * (max - min)
    const nextShootDelay = () => randomInRange(5, 16)

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const width = window.innerWidth
      const height = Math.max(window.innerHeight, document.documentElement.scrollHeight)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const buildStars = () => {
      const sceneHeight = Math.max(window.innerHeight, document.documentElement.scrollHeight)
      const starCount = Math.max(1000, Math.floor((window.innerWidth * sceneHeight) / 1800))
      const nextStars: Star[] = []

      for (let i = 0; i < starCount; i++) {
        nextStars.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * sceneHeight,
          size: Math.random() * 2 + 0.45,
          twinkleSpeed: Math.random() * 3.2 + 0.7,
          twinklePhase: Math.random() * Math.PI * 2,
          baseAlpha: Math.random() * 0.42 + 0.38,
          tint:
            Math.random() > 0.985
              ? "pink"
              : Math.random() > 0.92
                ? "mint"
                : Math.random() > 0.84
                  ? "lime"
                  : "white",
          sparkleThreshold: randomInRange(0.9, 0.97),
        })
      }

      return nextStars
    }

    let stars: Star[] = buildStars()

    const tintColor = (tint: Star["tint"], alpha: number) => {
      if (tint === "pink") return `rgba(255, 170, 230, ${alpha})`
      if (tint === "mint") return `rgba(165, 255, 245, ${alpha})`
      if (tint === "lime") return `rgba(178, 248, 3, ${alpha})`
      return `rgba(255, 255, 255, ${alpha})`
    }

    let shootingStar: ShootingStar | null = null
    let nextShootingStarAt = performance.now() * 0.001 + nextShootDelay()

    let frame: number
    const draw = () => {
      const now = performance.now() * 0.001
      const sceneHeight = Math.max(window.innerHeight, document.documentElement.scrollHeight)
      ctx.clearRect(0, 0, window.innerWidth, sceneHeight)
      const time = now

      for (const star of stars) {
        const shimmer = 0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.twinklePhase)
        const alpha = Math.min(1, star.baseAlpha + shimmer * 0.55)
        const cx = star.x + star.size / 2
        const cy = star.y + star.size / 2

        ctx.shadowBlur = 0
        ctx.fillStyle = tintColor(star.tint, alpha)
        ctx.fillRect(Math.round(star.x), Math.round(star.y), star.size, star.size)

        ctx.beginPath()
        ctx.shadowBlur = 10 + shimmer * 12
        ctx.shadowColor = tintColor(star.tint, alpha * 0.8)
        ctx.fillStyle = tintColor(star.tint, 0.12 + shimmer * 0.1)
        ctx.arc(cx, cy, star.size * (1.2 + shimmer * 0.8), 0, Math.PI * 2)
        ctx.fill()

        if (shimmer > star.sparkleThreshold && star.size > 1.1) {
          const arm = star.size * (1.5 + shimmer)
          ctx.shadowBlur = 0
          ctx.strokeStyle = tintColor(star.tint, 0.5 + shimmer * 0.4)
          ctx.lineWidth = 1
          ctx.beginPath()
          ctx.moveTo(cx - arm, cy)
          ctx.lineTo(cx + arm, cy)
          ctx.moveTo(cx, cy - arm)
          ctx.lineTo(cx, cy + arm)
          if (star.size > 1.6) {
            const diag = arm * 0.6
            ctx.moveTo(cx - diag, cy - diag)
            ctx.lineTo(cx + diag, cy + diag)
            ctx.moveTo(cx + diag, cy - diag)
            ctx.lineTo(cx - diag, cy + diag)
          }
          ctx.stroke()
        }
      }

      if (!shootingStar && now >= nextShootingStarAt) {
        const startX = randomInRange(-260, -60)
        const startY = randomInRange(-140, Math.max(50, window.innerHeight * 0.18))
        const endX = randomInRange(window.innerWidth + 100, window.innerWidth + 280)
        const endY = randomInRange(window.innerHeight * 0.5, Math.min(sceneHeight + 140, window.innerHeight + 320))
        const travelSeconds = randomInRange(1.1, 1.7)
        const vx = (endX - startX) / (travelSeconds * 60)
        const vy = (endY - startY) / (travelSeconds * 60)

        shootingStar = {
          x: startX,
          y: startY,
          vx,
          vy,
          life: 0,
          maxLife: travelSeconds,
          length: randomInRange(140, 230),
          width: randomInRange(2.5, 4),
        }
      }

      if (shootingStar) {
        shootingStar.life += 1 / 60
        shootingStar.x += shootingStar.vx
        shootingStar.y += shootingStar.vy

        const lifeProgress = shootingStar.life / shootingStar.maxLife
        const headAlpha = Math.max(0, 1 - lifeProgress)
        const dx = shootingStar.vx
        const dy = shootingStar.vy
        const speed = Math.hypot(dx, dy) || 1
        const ux = dx / speed
        const uy = dy / speed
        const tailX = shootingStar.x - ux * shootingStar.length
        const tailY = shootingStar.y - uy * shootingStar.length

        const gradient = ctx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY)
        gradient.addColorStop(0, `rgba(255, 255, 255, ${headAlpha})`)
        gradient.addColorStop(0.25, `rgba(170, 255, 245, ${headAlpha * 0.7})`)
        gradient.addColorStop(0.65, `rgba(178, 248, 3, ${headAlpha * 0.45})`)
        gradient.addColorStop(1, "rgba(255, 170, 230, 0)")

        ctx.shadowBlur = 14
        ctx.shadowColor = `rgba(255, 255, 255, ${headAlpha * 0.9})`
        ctx.strokeStyle = gradient
        ctx.lineWidth = shootingStar.width
        ctx.beginPath()
        ctx.moveTo(shootingStar.x, shootingStar.y)
        ctx.lineTo(tailX, tailY)
        ctx.stroke()

        ctx.shadowBlur = 18
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, headAlpha + 0.2)})`
        ctx.beginPath()
        ctx.arc(shootingStar.x, shootingStar.y, 3.2, 0, Math.PI * 2)
        ctx.fill()

        const isOut =
          shootingStar.x < -shootingStar.length ||
          shootingStar.y > sceneHeight + shootingStar.length ||
          lifeProgress >= 1

        if (isOut) {
          shootingStar = null
          nextShootingStarAt = now + nextShootDelay()
        }
      }

      ctx.shadowBlur = 0
      frame = requestAnimationFrame(draw)
    }
    draw()

    const handleResize = () => {
      resize()
      stars = buildStars()
    }

    window.addEventListener("resize", handleResize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
