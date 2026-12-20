import { AnimatePresence, motion } from "framer-motion";
import { messageMotion } from "@/components/motion/motion-kit";

export const inputClass =
  "w-full rounded-sm border border-line bg-cream/40 px-4 py-2.5 text-base leading-6 text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/30";

export function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p key={message} id={id} className="text-[15px] font-medium text-destructive" {...messageMotion}>
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function Field({
  id,
  label,
  error,
  ...input
}: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-[15px] font-semibold leading-[18px] text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        className={inputClass}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}
