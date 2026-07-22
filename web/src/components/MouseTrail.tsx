"use client"

import { useEffect, useRef } from "react"

type Point = { x: number; y: number; age: number }

const TRAIL_LENGTH = 80
const PULSE_SPEED = 0.04

export default function MouseTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const points = useRef<Point[]>([])
  const mouse = useRef({ x: -1000, y: -1000 })
  const pulse = useRef(0)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener("mousemove", onMove)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Adiciona ponto novo
      if (mouse.current.x > 0) {
        points.current.push({ x: mouse.current.x, y: mouse.current.y, age: 0 })
      }

      // Envelhece e limita trail
      points.current = points.current
        .map((p) => ({ ...p, age: p.age + 1 }))
        .filter((p) => p.age < TRAIL_LENGTH)

      if (points.current.length < 2) {
        rafId.current = requestAnimationFrame(draw)
        return
      }

      // Pulse suave
      pulse.current += PULSE_SPEED
      const pulseVal = 0.6 + Math.sin(pulse.current) * 0.4

      // Desenha a linha
      ctx.save()
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      for (let i = 1; i < points.current.length; i++) {
        const p0 = points.current[i - 1]
        const p1 = points.current[i]
        const progress = 1 - p1.age / TRAIL_LENGTH
        const alpha = progress * pulseVal

        // Glow externo
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.strokeStyle = `rgba(220, 38, 38, ${alpha * 0.15})`
        ctx.lineWidth = 8
        ctx.filter = "blur(6px)"
        ctx.stroke()

        // Linha principal
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.strokeStyle = `rgba(250, 68, 68, ${alpha * 0.7})`
        ctx.lineWidth = 1.5
        ctx.filter = "none"
        ctx.stroke()
      }

      // Ponto no cursor
      const last = points.current[points.current.length - 1]
      if (last) {
        ctx.beginPath()
        ctx.arc(last.x, last.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(250, 68, 68, ${pulseVal})`
        ctx.shadowColor = "rgba(220, 38, 38, 0.8)"
        ctx.shadowBlur = 12
        ctx.fill()
        ctx.shadowBlur = 0
      }

      ctx.restore()
      rafId.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(rafId.current)
      window.removeEventListener("resize", resize)
      window.removeEventListener("mousemove", onMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  )
}
