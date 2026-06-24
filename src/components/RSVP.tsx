import { useRef, useState, useEffect, lazy, Suspense, type FormEvent } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { useCounter } from '../hooks/useCounter'
import { fadeUp, staggerContainer, inViewOptions } from '../lib/animations'
import Container from './ui/Container'
import SectionHeader from './ui/SectionHeader'
import GoldFrame from './ui/GoldFrame'

const BallroomSeatMap3D = lazy(() => import('./BallroomSeatMap3D'))

interface FormData {
  fullName: string
  jobTitle: string
  email: string
  phone: string
  guests: number
  selectedSeats: string[]
  dietary: string[]
  specialRequests: string
  terms: boolean
}

interface FormErrors {
  fullName?: string
  jobTitle?: string
  email?: string
  seats?: string
  terms?: string
}

const TOTAL_SEATS = 500
const FILLED_SEATS = 347

export default function RSVP() {
  const ref = useRef(null)
  const isInView = useInView(ref, inViewOptions)
  const seatsRemaining = useCounter(TOTAL_SEATS - FILLED_SEATS, isInView, 2000)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const [form, setForm] = useState<FormData>({
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    guests: 1,
    selectedSeats: [],
    dietary: [],
    specialRequests: '',
    terms: false,
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const saved = localStorage.getItem('nexus-rsvp')
    if (saved) setSubmitted(true)
  }, [])

  const validate = (): FormErrors => {
    const errs: FormErrors = {}
    if (!form.fullName.trim()) errs.fullName = 'Full name is required'
    if (!form.jobTitle.trim()) errs.jobTitle = 'Job title is required'
    if (!form.email.trim()) {
      errs.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Invalid email address'
    }
    if (form.selectedSeats.length !== form.guests) {
      errs.seats = `Please select exactly ${form.guests} seat${form.guests > 1 ? 's' : ''} on the floor plan`
    }
    if (!form.terms) errs.terms = 'You must agree to the terms'
    return errs
  }

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validate())
  }

  const handleGuestsChange = (guests: number) => {
    setForm((prev) => ({
      ...prev,
      guests,
      selectedSeats: prev.selectedSeats.slice(0, guests),
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    setTouched({ fullName: true, jobTitle: true, email: true, seats: true, terms: true })
    if (Object.keys(errs).length > 0) return

    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    localStorage.setItem('nexus-rsvp', JSON.stringify(form))
    setLoading(false)
    setSubmitted(true)
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000)
  }

  const toggleDietary = (item: string) => {
    setForm((prev) => ({
      ...prev,
      dietary: prev.dietary.includes(item)
        ? prev.dietary.filter((d) => d !== item)
        : [...prev.dietary, item],
    }))
  }

  const inputClass = (field: keyof FormErrors) => {
    if (!touched[field]) return ''
    return errors[field] ? 'input-invalid' : 'input-valid'
  }

  const progressPercent = (FILLED_SEATS / TOTAL_SEATS) * 100

  return (
    <section id="rsvp" ref={ref} className="section bg-charcoal relative overflow-hidden isolate">
      {showConfetti &&
        Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="confetti-particle absolute w-2 h-2 bg-gold rounded-sm"
            style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 2}s` }}
          />
        ))}

      <Container className="!max-w-4xl">
        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          <div className="text-center mb-10 sm:mb-12">
            <SectionHeader
              title="SECURE YOUR SEAT"
              subtitle="Attendance is by invitation only. Seats are strictly limited to 500 guests."
            />

            <motion.div variants={fadeUp}>
              <GoldFrame className="p-4 max-w-sm mx-auto">
                <div className="flex justify-between text-[10px] sm:text-xs tracking-widest text-white/50 mb-2">
                  <span>{FILLED_SEATS} / {TOTAL_SEATS} filled</span>
                  <span className="text-gold">{seatsRemaining} remaining</span>
                </div>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-gold to-gold-light"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${progressPercent}%` } : { width: 0 }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                  />
                </div>
              </GoldFrame>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <GoldFrame className="py-12 sm:py-16 px-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-7 h-7 sm:w-8 sm:h-8 text-gold" />
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-gold mb-4">You&apos;re on the list!</h3>
                  <p className="font-body text-sm sm:text-base text-white/60">
                    A personalized digital invitation will arrive within 24 hours.
                  </p>
                </GoldFrame>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                variants={fadeUp}
                onSubmit={handleSubmit}
                className="relative space-y-6"
              >
                {/* Ballroom seat map — full width */}
                <GoldFrame className="p-4 sm:p-6 md:p-8 shadow-[0_0_40px_rgba(201,168,76,0.06)]">
                  <div className="mb-5">
                    <label className="font-body text-xs tracking-widest text-white/50 mb-2 block">
                      Number of Guests
                    </label>
                    <div className="flex gap-3 max-w-xs">
                      {[1, 2].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => handleGuestsChange(n)}
                          className={`flex-1 py-2.5 text-sm tracking-widest border transition-all duration-300 ${
                            form.guests === n
                              ? 'border-gold bg-gold/10 text-gold'
                              : 'border-white/10 text-white/50 hover:border-gold/30'
                          }`}
                        >
                          {n} Guest{n > 1 ? 's' : ''}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Suspense
                    fallback={
                      <div className="flex items-center justify-center py-20">
                        <div className="w-10 h-10 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                      </div>
                    }
                  >
                    <BallroomSeatMap3D
                      guestCount={form.guests}
                      selectedSeats={form.selectedSeats}
                      onSelectionChange={(ids) => {
                        setForm((prev) => ({ ...prev, selectedSeats: ids }))
                        if (touched.seats) setErrors(validate())
                      }}
                      error={touched.seats ? errors.seats : undefined}
                    />
                  </Suspense>
                </GoldFrame>

                {/* Personal details */}
                <GoldFrame className="p-5 sm:p-8 md:p-10 shadow-[0_0_30px_rgba(201,168,76,0.05)]">
                  <p className="font-body text-xs tracking-[0.25em] text-gold/60 uppercase mb-5 sm:mb-6">
                    Guest Details
                  </p>

                  <div className="space-y-5 sm:space-y-6">
                    <div className="floating-label-group">
                      <input
                        type="text"
                        placeholder=" "
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        onBlur={() => handleBlur('fullName')}
                        className={inputClass('fullName')}
                      />
                      <label>Full Name *</label>
                      {touched.fullName && errors.fullName && (
                        <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div className="floating-label-group">
                      <input
                        type="text"
                        placeholder=" "
                        value={form.jobTitle}
                        onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                        onBlur={() => handleBlur('jobTitle')}
                        className={inputClass('jobTitle')}
                      />
                      <label>Job Title & Company *</label>
                      {touched.jobTitle && errors.jobTitle && (
                        <p className="text-red-400 text-xs mt-1">{errors.jobTitle}</p>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-5 sm:gap-6">
                      <div className="floating-label-group">
                        <input
                          type="email"
                          placeholder=" "
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          onBlur={() => handleBlur('email')}
                          className={inputClass('email')}
                        />
                        <label>Email Address *</label>
                        {touched.email && errors.email && (
                          <p className="text-red-400 text-xs mt-1">{errors.email}</p>
                        )}
                      </div>

                      <div className="floating-label-group">
                        <input
                          type="tel"
                          placeholder=" "
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        />
                        <label>Phone Number</label>
                      </div>
                    </div>

                    <div>
                      <label className="font-body text-xs tracking-widest text-white/50 mb-3 block">
                        Dietary Requirements
                      </label>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                        {['Standard', 'Vegetarian', 'Vegan', 'Halal', 'Gluten-Free'].map((d) => (
                          <label key={d} className="flex items-center gap-2.5 cursor-pointer text-sm text-white/70 min-h-[36px]">
                            <input
                              type="checkbox"
                              checked={form.dietary.includes(d)}
                              onChange={() => toggleDietary(d)}
                              className="accent-gold w-4 h-4 flex-shrink-0"
                            />
                            <span>{d}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="floating-label-group">
                      <textarea
                        placeholder=" "
                        rows={3}
                        value={form.specialRequests}
                        onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                      />
                      <label>Special Requests</label>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.terms}
                        onChange={(e) => setForm({ ...form, terms: e.target.checked })}
                        onBlur={() => handleBlur('terms')}
                        className="accent-gold mt-1 flex-shrink-0"
                      />
                      <span className="text-sm text-white/60">
                        I agree to the Event Terms and Privacy Policy
                      </span>
                    </label>
                    {touched.terms && errors.terms && (
                      <p className="text-red-400 text-xs -mt-3">{errors.terms}</p>
                    )}

                    <button
                      type="submit"
                      disabled={loading || form.selectedSeats.length !== form.guests}
                      className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-40"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : form.selectedSeats.length === form.guests ? (
                        `CONFIRM SEAT${form.guests > 1 ? 'S' : ''} · ${form.selectedSeats.map((id) => id.split('-')[0]).join(', ')}`
                      ) : (
                        `SELECT ${form.guests} SEAT${form.guests > 1 ? 'S' : ''} TO CONTINUE`
                      )}
                    </button>
                  </div>
                </GoldFrame>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  )
}
