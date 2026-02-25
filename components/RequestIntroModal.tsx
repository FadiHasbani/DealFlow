"use client";

export function RequestIntroModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background-dark/80 backdrop-blur-sm" onClick={onClose}></div>

      {/* Modal Card */}
      <div className="relative w-full max-w-[640px] flex flex-col bg-white dark:bg-[#151c2b] rounded-2xl shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border border-slate-200 dark:border-slate-800 overflow-hidden ring-1 ring-white/10">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-6 py-4">
          <h3 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Request Introduction</h3>
          <button onClick={onClose} className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined text-xl">close</span>
          </button>
        </div>
        {/* Progress Stepper */}
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">Step 1 of 3</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Investment Amount</span>
          </div>
          {/* Progress Bar Container */}
          <div className="flex h-1.5 w-full gap-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div className="h-full w-1/3 bg-primary rounded-full"></div>
            <div className="h-full w-1/3 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
            <div className="h-full w-1/3 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
          </div>
        </div>
        {/* Modal Body (Content) */}
        <div className="flex flex-col flex-1 p-6 sm:p-8">
          {/* Step Title */}
          <div className="mb-6 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Expected Investment Size</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Select the range that best matches your intended capital commitment for this deal.</p>
          </div>
          {/* Selection Cards (Radio Group) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <RadioOption value="50-100" label="Minimum" amount="AED 50k - 100k" icon="savings" />
            <RadioOption value="100-250" label="Standard" amount="AED 100k - 250k" icon="attach_money" defaultChecked />
            <RadioOption value="250-500" label="Growth" amount="AED 250k - 500k" icon="currency_exchange" />
            <RadioOption value="500plus" label="Major" amount="AED 500k+" icon="diamond" />
          </div>
          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-800">
            <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-background-dark transition-all">
              Continue
              <span className="material-symbols-outlined text-[1.125rem] leading-none">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface RadioOptionProps {
  value: string;
  label: string;
  amount: string;
  icon: string;
  defaultChecked?: boolean;
}

function RadioOption({ value, label, amount, icon, defaultChecked }: RadioOptionProps) {
  return (
    <label className="group relative flex cursor-pointer flex-col rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-4 transition-all hover:border-primary/50 dark:hover:border-primary/50 has-[:checked]:border-primary has-[:checked]:bg-primary/5 has-[:checked]:ring-1 has-[:checked]:ring-primary">
      <input className="peer sr-only" name="investment_amount" type="radio" value={value} defaultChecked={defaultChecked} />
      <div className="mb-2 flex items-center justify-between">
        <span className="material-symbols-outlined text-slate-400 group-hover:text-primary peer-checked:text-primary transition-colors">{icon}</span>
        <div className="h-4 w-4 rounded-full border border-slate-300 dark:border-slate-600 bg-transparent peer-checked:border-primary peer-checked:bg-primary transition-all"></div>
      </div>
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300">{label}</span>
      <span className="mt-1 text-lg font-bold text-slate-900 dark:text-white">{amount}</span>
    </label>
  )
}
