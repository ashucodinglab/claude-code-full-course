import Field from '../Field.jsx'
import { STATUSES } from './orderData.js'

/** The search field, and the status choice next to it. */
export default function SearchBar({ text, onText, status, onStatus }) {
  return (
    <div role="search" className="mt-4 flex items-end gap-3">
      <div className="min-w-0 flex-1">
        <Field
          label="Search"
          name="search"
          type="search"
          autoComplete="off"
          placeholder="Name, email, number"
          value={text}
          onChange={(e) => onText(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="status-filter" className="block leading-5 font-semibold">
          Status
        </label>
        <select
          id="status-filter"
          value={status}
          onChange={(e) => onStatus(e.target.value)}
          className="mt-2 h-[50px] w-[110px] cursor-pointer rounded-md border border-white/40 bg-ash px-3 text-base lg:w-[160px]"
        >
          {['all', ...STATUSES].map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}
