import { useState } from 'react'
import { Check, CheckCircle2, ChevronRight, ShieldCheck, Wallet, ArrowRight, Banknote } from 'lucide-react'
import { useStore } from '../store'
import { PAYOUT_METHODS, PT_TO_THB } from '../data'
import { cx, thb } from '../lib/format'
import Sheet from './Sheet'
import { PrimaryButton } from './ui'

export default function CashOutModal() {
  const { state, closeModal, cashOut, pushToast } = useStore()
  const open = state.modal?.type === 'cashout'

  const maxThb = Math.floor(state.points * PT_TO_THB)
  const [selectedMethod, setSelectedMethod] = useState(PAYOUT_METHODS[0].id)
  const [amount, setAmount] = useState(Math.min(70, maxThb))
  const [step, setStep] = useState('input') // 'input' | 'confirm' | 'success'
  const [refCode, setRefCode] = useState('')

  const activeMethod = PAYOUT_METHODS.find((m) => m.id === selectedMethod) || PAYOUT_METHODS[0]
  const requiredPts = Math.round(amount / PT_TO_THB)

  const handleConfirm = () => {
    if (amount <= 0 || amount > maxThb) return
    const ref = `RP-${Math.floor(10000 + Math.random() * 90000)}`
    setRefCode(ref)
    cashOut(amount, activeMethod.name, ref)
    setStep('success')
    pushToast({
      tone: 'eco',
      icon: 'wallet',
      title: 'Cash Out Successful',
      body: `${thb(amount)} sent to ${activeMethod.name} (${ref})`,
    })
  }

  const handleClose = () => {
    setStep('input')
    closeModal()
  }

  const presets = [20, 50, 70, maxThb].filter((v, i, a) => v > 0 && a.indexOf(v) === i && v <= maxThb)

  return (
    <Sheet
      open={open}
      onClose={handleClose}
      title={step === 'success' ? undefined : 'Cash Out Rebate'}
      subtitle={step === 'success' ? undefined : 'Convert rPET filament credits to cash'}
    >
      {step === 'input' && (
        <div className="space-y-5 pt-2">
          {/* Balance overview */}
          <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-ink-850 p-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-mist-400">Available Rebate</p>
              <p className="font-display text-[26px] font-bold text-white tabular">{thb(state.points * PT_TO_THB)}</p>
              <p className="text-[11.5px] text-eco">{state.points} points balance</p>
            </div>
            <div className="grid size-12 place-items-center rounded-2xl bg-volt/10 text-volt ring-1 ring-volt/20">
              <Banknote className="size-6" />
            </div>
          </div>

          {/* Amount selector */}
          <div className="space-y-2">
            <div className="flex justify-between text-[12px]">
              <span className="font-medium text-mist-300">Transfer Amount</span>
              <span className="font-mono text-mist-400">Costs {requiredPts} pts</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-display text-[22px] font-bold text-mist-300">฿</span>
              <input
                type="number"
                min="10"
                max={maxThb}
                value={amount || ''}
                onChange={(e) => setAmount(Math.min(maxThb, Math.max(0, Number(e.target.value))))}
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-3.5 pl-10 pr-4 font-mono text-[22px] font-bold text-white outline-none focus:border-volt/50"
                placeholder="0.00"
              />
            </div>
            {/* Quick Presets */}
            <div className="flex gap-2 pt-1">
              {presets.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setAmount(p)}
                  className={cx(
                    'flex-1 rounded-xl border py-2 font-mono text-[12px] font-semibold transition',
                    amount === p
                      ? 'border-volt bg-volt/15 text-volt'
                      : 'border-white/[0.08] bg-white/[0.02] text-mist-300 hover:border-white/20 hover:text-white',
                  )}
                >
                  {p === maxThb ? 'Max' : `฿${p}`}
                </button>
              ))}
            </div>
          </div>

          {/* Destination Payout Method */}
          <div className="space-y-2.5">
            <p className="text-[12px] font-medium text-mist-300">Transfer To</p>
            <div className="space-y-2">
              {PAYOUT_METHODS.map((m) => {
                const active = selectedMethod === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedMethod(m.id)}
                    className={cx(
                      'flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition',
                      active
                        ? 'border-volt/60 bg-volt/10 shadow-[0_0_15px_rgba(34,211,238,0.15)]'
                        : 'border-white/[0.07] bg-white/[0.02] hover:border-white/15',
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cx(
                          'grid size-10 place-items-center rounded-xl bg-gradient-to-br font-display text-[13px] font-bold text-white shadow-sm',
                          m.tint,
                        )}
                      >
                        {m.initials}
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-white">{m.name}</p>
                        <p className="font-mono text-[11px] text-mist-400">{m.detail}</p>
                      </div>
                    </div>
                    {active ? (
                      <div className="grid size-6 place-items-center rounded-full bg-volt text-ink-950">
                        <Check className="size-4" strokeWidth={3} />
                      </div>
                    ) : (
                      <ChevronRight className="size-4 text-mist-400" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* PromptPay instant disclaimer */}
          <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-[11.5px] text-mist-400">
            <ShieldCheck className="size-4 shrink-0 text-eco" />
            <span>Transfers are processed instantly via Bank of Thailand PromptPay real-time gateway with zero platform fees.</span>
          </div>

          <PrimaryButton
            id="btn-cashout-proceed"
            disabled={amount <= 0 || amount > maxThb}
            onClick={() => setStep('confirm')}
          >
            Review Transfer · {thb(amount)}
          </PrimaryButton>
        </div>
      )}

      {step === 'confirm' && (
        <div className="space-y-5 pt-2">
          <div className="text-center">
            <p className="text-[12px] uppercase tracking-wider text-mist-400">Confirm Transfer</p>
            <p className="mt-1 font-display text-[36px] font-bold text-white tabular">{thb(amount)}</p>
            <p className="text-[12.5px] text-eco">Will deduct {requiredPts} g rPET filament credits</p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-ink-850 divide-y divide-white/[0.06]">
            <div className="flex justify-between p-3.5 text-[13px]">
              <span className="text-mist-400">Destination</span>
              <span className="font-semibold text-white">{activeMethod.name}</span>
            </div>
            <div className="flex justify-between p-3.5 text-[13px]">
              <span className="text-mist-400">Account / Phone</span>
              <span className="font-mono text-white">{activeMethod.detail}</span>
            </div>
            <div className="flex justify-between p-3.5 text-[13px]">
              <span className="text-mist-400">Fee</span>
              <span className="font-semibold text-eco">฿0.00 (Free)</span>
            </div>
            <div className="flex justify-between p-3.5 text-[13px]">
              <span className="text-mist-400">Remaining Credits</span>
              <span className="font-mono text-mist-200">{state.points - requiredPts} pts</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => setStep('input')}
              className="rounded-2xl border border-white/10 bg-white/[0.04] py-3 text-[13.5px] font-semibold text-white hover:bg-white/[0.08]"
            >
              Back
            </button>
            <PrimaryButton id="btn-cashout-confirm" onClick={handleConfirm}>
              Confirm & Send
            </PrimaryButton>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="py-6 text-center space-y-5">
          <div className="mx-auto grid size-20 place-items-center rounded-full bg-gradient-to-br from-eco to-volt shadow-[0_0_40px_rgba(52,211,153,0.5)] animate-pop">
            <CheckCircle2 className="size-10 text-ink-950" strokeWidth={2.5} />
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-eco">Rebate Dispatched</p>
            <h3 className="mt-1 font-display text-[32px] font-bold text-white tabular">{thb(amount)}</h3>
            <p className="mt-1 text-[13px] text-mist-300">
              Successfully transferred to <span className="font-medium text-white">{activeMethod.name}</span>
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 text-left space-y-2">
            <div className="flex justify-between text-[12px]">
              <span className="text-mist-400">Transaction Ref</span>
              <span className="font-mono font-medium text-white">{refCode}</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-mist-400">Target</span>
              <span className="text-mist-200">{activeMethod.detail}</span>
            </div>
            <div className="flex justify-between text-[12px]">
              <span className="text-mist-400">Date & Time</span>
              <span className="text-mist-200">Just now</span>
            </div>
          </div>

          <PrimaryButton id="btn-cashout-done" onClick={handleClose}>
            Back to Wallet
          </PrimaryButton>
        </div>
      )}
    </Sheet>
  )
}
