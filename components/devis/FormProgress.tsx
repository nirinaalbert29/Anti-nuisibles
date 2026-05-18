'use client'

interface Props {
  currentStep: number
  totalSteps: number
  labels: string[]
}

export default function FormProgress({ currentStep, totalSteps, labels }: Props) {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        {labels.map((label, i) => {
          const step = i + 1
          const done = step < currentStep
          const active = step === currentStep
          return (
            <div key={i} className="flex flex-col items-center flex-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300
                  ${done ? 'bg-green-600 text-white' : active ? 'bg-green-700 text-white ring-4 ring-green-200' : 'bg-gray-200 text-gray-500'}`}
                aria-current={active ? 'step' : undefined}
              >
                {done ? '✓' : step}
              </div>
              <span className={`mt-1.5 text-xs font-medium hidden sm:block ${active ? 'text-green-700' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
          )
        })}
      </div>
      <div className="relative h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 bg-green-600 rounded-full transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          role="progressbar"
          aria-valuenow={currentStep}
          aria-valuemin={1}
          aria-valuemax={totalSteps}
        />
      </div>
    </div>
  )
}
