/** A labelled input, with its error below it. */
export default function Field({ label, error, ...input }) {
  return (
    <div className="mt-[18px]">
      <label htmlFor={input.name} className="block leading-5 font-semibold">
        {label}
      </label>
      <input
        id={input.name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${input.name}-error` : undefined}
        className="mt-2 h-[50px] w-full rounded-md border border-white/40 bg-black/40 px-4 text-base outline-offset-0 aria-invalid:border-[#FF7A59]"
        {...input}
      />
      {error && (
        <p id={`${input.name}-error`} className="mt-1.5 text-sm text-[#FF9A80]">
          {error}
        </p>
      )}
    </div>
  )
}
