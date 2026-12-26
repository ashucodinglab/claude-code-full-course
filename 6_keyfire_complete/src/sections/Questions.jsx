const QUESTIONS = [
  ['Is this a real shop?', 'No. It is a demo shop: orders are test orders, and there is no payment.'],
  [
    'Where is my test order saved?',
    'In our database at Supabase: your name, email, light, case, amount, price and the time of the order.',
  ],
  [
    'Can I change the light later?',
    'Yes, you can pick another light on this page at any time. A test order you have already placed keeps the light it was placed with.',
  ],
]

export default function Questions() {
  return (
    <section id="questions" className="min-h-svh lg:pt-[134px]">
      {/* The keyboard stays where it is for the order. On a phone this block has a solid background and covers it. */}
      <div data-solid className="min-h-[inherit] bg-ash px-5 pt-[124px] pb-10 lg:min-h-0 lg:ml-[63.2%] lg:w-[30%] lg:bg-transparent lg:p-0 lg:pb-10">
        <h2 className="title">Questions</h2>
        <ul className="mt-6">
          {QUESTIONS.map(([question, answer]) => (
            <li key={question} className="border-t border-white/20 py-5">
              <h3 className="text-[18px] font-semibold">{question}</h3>
              <p className="mt-2 text-white/75">{answer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
