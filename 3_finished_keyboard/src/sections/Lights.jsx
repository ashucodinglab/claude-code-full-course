import { CASES, LIGHTS } from '../product.js'

function Choice({ group, name, background, checked, onChange }) {
  return (
    <label className="group flex w-fit cursor-pointer items-center gap-4 pr-4 text-[18px] font-semibold">
      <input type="radio" name={group} value={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        className="m-1 size-10 rounded-md outline-offset-0 outline-white group-hover:outline-2 group-has-checked:outline-4 group-has-focus-visible:shadow-[0_0_0_7px_#05060A,0_0_0_9px_white] group-has-checked:outline-solid"
        style={{ background }}
      />
      <span className="text-white/60 group-hover:text-white group-has-checked:text-white">{name}</span>
    </label>
  )
}

export default function Lights({ light, onLight, metal, onMetal }) {
  return (
    <section id="lights" className="min-h-svh px-5 pt-[124px] pb-[170px] lg:px-10 lg:pt-[162px] lg:pb-10">
      <h2 className="title">Set the light</h2>
      <fieldset className="mt-5 grid w-fit gap-0 lg:mt-7 lg:gap-2">
        <legend className="sr-only">Light</legend>
        {LIGHTS.map((l) => (
          <Choice
            key={l.name}
            group="light"
            name={l.name}
            background={`linear-gradient(100deg, ${l.from}, ${l.to})`}
            checked={l === light}
            onChange={() => onLight(l)}
          />
        ))}
      </fieldset>
      <fieldset className="mt-3 grid w-64 gap-0 border-t border-white/20 pt-3 lg:mt-[19px] lg:gap-2 lg:pt-[22px]">
        <legend className="sr-only">Case</legend>
        {CASES.map((c) => (
          <Choice
            key={c.name}
            group="case"
            name={c.name}
            background={c.color}
            checked={c === metal}
            onChange={() => onMetal(c)}
          />
        ))}
      </fieldset>
    </section>
  )
}
