import { Field, FieldError, inputClass } from "./workbook-fields";

export function WorkbookRecommendation({ errors }: { errors: Record<string, string> }) {
  return (
    <>
      <legend className="sr-only">Ask Crown</legend>
      <p>Not sure what to choose? Tell us what your child finds difficult. We’ll email you a recommendation.</p>
      <Field id="school" label="Child’s school (optional)" maxLength={160} error={errors.school} />
      <div className="space-y-1">
        <label htmlFor="difficulty" className="block font-semibold">Your question</label>
        <p id="difficulty-hint" className="text-[15px] text-ink-muted">No child’s name needed.</p>
        <textarea id="difficulty" name="difficulty" rows={4} required maxLength={1000} className={inputClass}
          aria-invalid={!!errors.difficulty}
          aria-describedby={errors.difficulty ? "difficulty-hint difficulty-error" : "difficulty-hint"} />
        <FieldError id="difficulty-error" message={errors.difficulty} />
      </div>
    </>
  );
}
