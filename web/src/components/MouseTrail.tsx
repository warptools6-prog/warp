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

    let isRunning = false
    let lastX = -1000
    let lastY = -1000

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Add new point only if mouse moved
      const dx = mouse.current.x - lastX
      const dy = mouse.current.y - lastY
      if (mouse.current.x > 0 && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) {
        points.current.push({ x: mouse.current.x, y: mouse.current.y, age: 0 })
        lastX = mouse.current.x
        lastY = mouse.current.y
      }

      // Age points in-place to avoid array re-allocation per frame
      const currentPoints = points.current
      let writeIdx = 0
      for (let i = 0; i < currentPoints.length; i++) {
        currentPoints[i].age += 1
        if (currentPoints[i].age < TRAIL_LENGTH) {
          currentPoints[writeIdx++] = currentPoints[i]
        }
      }
      currentPoints.length = writeIdx

      if (currentPoints.length < 2) {
        if (currentPoints.length === 0) {
          isRunning = false
          return
        }
      }

      // Smooth pulse
      pulse.current += PULSE_SPEED
      const pulseVal = 0.6 + Math.sin(pulse.current) * 0.4

      ctx.save()
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      // Render glow line without ctx.filter (prevents Skia CPU/GPU memory leak in Chrome)
      for (let i = 1; i < currentPoints.length; i++) {
        const p0 = currentPoints[i - 1]
        const p1 = currentPoints[i]
        const progress = 1 - p1.age / TRAIL_LENGTH
        const alpha = progress * pulseVal

        // Soft outer stroke
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.strokeStyle = `rgba(220, 38, 38, ${alpha * 0.18})`
        ctx.lineWidth = 6
        ctx.stroke()

        // Main sharp stroke
        ctx.beginPath()
        ctx.moveTo(p0.x, p0.y)
        ctx.lineTo(p1.x, p1.y)
        ctx.strokeStyle = `rgba(250, 68, 68, ${alpha * 0.75})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // Cursor dot
      const last = currentPoints[currentPoints.length - 1]
      if (last) {
        ctx.beginPath()
        ctx.arc(last.x, last.y, 3, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(250, 68, 68, ${pulseVal})`
        ctx.fill()
      }

      ctx.restore()
      rafId.current = requestAnimationFrame(draw)
    }

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true
        rafId.current = requestAnimationFrame(draw)
      }
    }

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      startLoop()
    }
    window.addEventListener("mousemove", onMove)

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
