import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { PROCESS_STEPS } from '../../data/process'
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

function ProcessStep({ step, index, total, progress, prefersReducedMotion }) {
  const threshold = total > 1 ? index / (total - 1) : 0
  const start = index === 0 ? 0 : Math.max(0, threshold - 0.1)
  const end = index === 0 ? 0.06 : Math.min(1, threshold + 0.02)

  const badgeBg = useTransform(progress, [start, end], ['#0A0A0C', '#D4FF3F'])
  const badgeBorder = useTransform(
    progress,
    [start, end],
    ['rgba(255, 255, 255, 0.22)', '#D4FF3F']
  )
  const badgeColor = useTransform(progress, [start, end], ['#9A9AA6', '#0A0A0C'])
  const badgeGlowOpacity = useTransform(progress, [start, end], [0, 1])
  const cardBorder = useTransform(
    progress,
    [start, end],
    ['rgba(255, 255, 255, 0.10)', 'rgba(212, 255, 63, 0.34)']
  )

  return (
    <motion.li
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.55,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: EASE_EDITORIAL,
      }}
      className="relative"
    >
      {prefersReducedMotion ? (
        <span
          aria-hidden="true"
          className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-lime bg-lime text-[11px] font-bold text-ink sm:-left-12 sm:h-8 sm:w-8 sm:text-xs"
        >
          {step.number}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="absolute -left-8 top-1.5 flex h-6 w-6 items-center justify-center sm:-left-12 sm:h-8 sm:w-8"
        >
          <motion.span
            style={{ opacity: badgeGlowOpacity }}
            className="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_24px_rgba(212,255,63,0.5)]"
          />
          <motion.span
            style={{
              backgroundColor: badgeBg,
              borderColor: badgeBorder,
              color: badgeColor,
            }}
            className="relative flex h-full w-full items-center justify-center rounded-full border text-[11px] font-bold sm:text-xs"
          >
            {step.number}
          </motion.span>
        </span>
      )}

      <motion.div
        style={prefersReducedMotion ? undefined : { borderColor: cardBorder }}
        className="surface-editorial rounded-2xl border border-white/10 p-6 sm:p-8"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-fg sm:text-2xl">
            {step.title}
          </h3>
          <span className="rounded-full border border-white/10 bg-ink/80 px-3 py-1 text-xs font-medium text-lime">
            {step.duration}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {step.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {step.outputs.map((output) => (
            <span
              key={output}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-fg/85"
            >
              {output}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.li>
  )
}

export default function Process() {
  const timelineRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 72%', 'end 58%'],
  })

  const rawProgress = useTransform(scrollYProgress, [0, 1], [0, 1])
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 260,
    damping: 38,
    restDelta: 0.001,
  })

  return (
    <section
      id="process"
      className="scroll-mt-24 relative overflow-hidden border-t border-white/10 py-24 md:py-32"
    >
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-12 h-80 w-80 rounded-full opacity-[0.06] blur-[110px]"
        style={{
          background: 'radial-gradient(circle, #D4FF3F 0%, rgba(212, 255, 63, 0) 70%)',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="How We Work"
              title="Structured sprints with zero black boxes."
              description="Every engagement runs on clear weekly milestones, transparent async updates, and direct collaboration with the people designing and building your work."
            />
          </div>

          <div ref={timelineRef} className="relative pl-8 sm:pl-12 lg:col-span-7">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
            />
            {prefersReducedMotion ? (
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-3 w-px bg-lime sm:left-4"
              />
            ) : (
              <motion.div
                aria-hidden="true"
                style={{ scaleY: smoothProgress }}
                className="absolute top-2 bottom-2 left-3 w-px origin-top bg-lime will-change-transform sm:left-4"
              />
            )}

            <ol className="space-y-12">
              {PROCESS_STEPS.map((step, index) => (
                <ProcessStep
                  key={step.number}
                  step={step}
                  index={index}
                  total={PROCESS_STEPS.length}
                  progress={smoothProgress}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
