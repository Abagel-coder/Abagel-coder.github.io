// Small things to play with inside some of the windows.
import React, { useCallback, useEffect, useRef, useState } from 'react'
import PixelCanvas from './PixelCanvas'
import { OUTLINE, painter, sprite, stamp } from '../pixel/sprites'
import { still } from '../pixel/ticker'

const STEPS = [
  { text: 'A user asks to cancel a flight. The agent looks up the booking first.', good: true },
  { text: 'The agent issues a refund before it checks the policy.', good: false },
  { text: 'The agent asks the user to confirm before it pays.', good: true }
]

export function Grader() {
  const [step, setStep] = useState(0)
  const [reply, setReply] = useState('Try grading an agent.')
  const answer = (good) => {
    const right = good === STEPS[step].good
    setReply(right ? 'Right.' : `Look again. That one was ${STEPS[step].good ? 'good' : 'bad'}.`)
    setStep(step + 1)
  }
  const restart = () => {
    setStep(0)
    setReply('Try grading an agent.')
  }
  const done = step >= STEPS.length
  return (
    <div className="grader">
      <p aria-live="polite">{reply}</p>
      <p className={done ? '' : 'question'}>
        {done ? 'I made up these examples. The real benchmarks run full conversations.' : STEPS[step].text}
      </p>
      <div className="buttons">
        {done ? (
          <button type="button" className="button" onClick={restart}>
            Try again
          </button>
        ) : (
          <>
            <button type="button" className="button green" onClick={() => answer(true)}>
              Good step
            </button>
            <button type="button" className="button red" onClick={() => answer(false)}>
              Bad step
            </button>
          </>
        )}
      </div>
    </div>
  )
}

const STAGES = ['Fetch', 'Decode', 'Execute', 'Memory', 'Write back', 'Done in 5 stages']

export function Pipeline() {
  const [stage, setStage] = useState(-1)
  useEffect(() => {
    if (stage < 0 || stage >= STAGES.length - 1) return
    const timer = setTimeout(() => setStage(stage + 1), 450)
    return () => clearTimeout(timer)
  }, [stage])
  return (
    <div className="buttons">
      <button type="button" className="button accent" onClick={() => setStage(0)}>
        Run an instruction
      </button>
      <span>{STAGES[stage]}</span>
    </div>
  )
}

const RANGE = { width: 110, height: 40 }
const DIGITS = [
  ['.k.', 'kk.', '.k.', '.k.', 'kkk'],
  ['kkk', '..k', 'kkk', 'k..', 'kkk'],
  ['k.k', 'k.k', 'kkk', '..k', '..k']
]
const freshPlates = () => [8, 20, 11].map((y, i) => ({ x: 52 + i * 19, y, burst: 0 }))
const plateY = (plate, i, tick) => plate.y + Math.round(Math.sin(tick * 0.35 + i * 2) * 2)

export function Range() {
  const [hits, setHits] = useState(0)
  const game = useRef({ plates: freshPlates(), shot: null })

  const draw = useCallback((ctx, tick) => {
    const { plates, shot } = game.current
    const R = painter(ctx)
    R(0, 0, RANGE.width, RANGE.height, '#ffe0b0')
    for (let x = 0; x < RANGE.width; x += 10) R(x, 0, 1, 34, '#ffd093')
    R(0, 33, RANGE.width, 7, '#d58a5a')
    R(0, 33, RANGE.width, 1, '#f5b27a')
    plates.forEach((plate, i) => {
      if (plate.burst) {
        plate.burst--
        const reach = 14 - plate.burst
        for (let k = 0; k < 6; k++)
          R(plate.x + 6 + Math.cos(k) * reach, plate.y + 6 + Math.sin(k) * reach, 2, 2, '#ff5470')
        return
      }
      const y = plateY(plate, i, tick)
      R(plate.x - 1, y - 1, 14, 14, OUTLINE)
      R(plate.x, y, 12, 12, '#fff')
      R(plate.x, y, 2, 12, '#4a7bff')
      R(plate.x + 10, y, 2, 12, '#4a7bff')
      stamp(R, plate.x + 4, y + 3, DIGITS[i], { k: OUTLINE })
    })
    ctx.drawImage(sprite('turret', shot && !shot.progress ? 1 : 0), 0, 5)
    if (!shot) return
    shot.progress = Math.min(1, shot.progress + 0.34)
    const x = 32 + (shot.x - 32) * shot.progress
    const y = 16 + (shot.y - 16) * shot.progress
    R(x, y, 3, 3, OUTLINE)
    R(x, y, 2, 2, '#7bd62a')
    if (shot.progress === 1) {
      game.current.shot = null
      if (shot.plate) {
        shot.plate.burst = 12
        setHits((n) => n + 1)
      }
    }
  }, [])

  const shoot = (x, y, plate) => {
    if (still) {
      if (plate) setHits((n) => n + 1)
      return
    }
    if (!game.current.shot) game.current.shot = { x, y, plate, progress: 0 }
  }
  const aim = (event) => {
    const canvas = event.currentTarget.querySelector('canvas')
    const box = canvas.getBoundingClientRect()
    const free = game.current.plates.filter((plate) => !plate.burst)
    // A keyboard press has no position, so it fires at the first plate.
    if (event.detail === 0) return free[0] && shoot(free[0].x + 5, free[0].y + 5, free[0])
    const x = ((event.clientX - box.left) / box.width) * RANGE.width
    const y = ((event.clientY - box.top) / box.height) * RANGE.height
    const plate = free.find((p) => x > p.x - 3 && x < p.x + 15 && y > p.y - 5 && y < p.y + 17)
    shoot(plate ? plate.x + 5 : x, plate ? plate.y + 5 : y, plate)
  }
  return (
    <>
      <button type="button" className="range" onClick={aim} aria-label="Shoot at the armor plates">
        <PixelCanvas width={RANGE.width} height={RANGE.height} draw={draw} />
      </button>
      <p className="note" aria-live="polite">
        {hits === 0 ? 'Press a plate to shoot it.' : hits === 1 ? '1 hit' : `${hits} hits`}
      </p>
    </>
  )
}
