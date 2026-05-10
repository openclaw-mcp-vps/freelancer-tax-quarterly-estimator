export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Freelancers &amp; Independent Contractors
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Stop Guessing Your{" "}
          <span className="text-[#58a6ff]">Quarterly Taxes</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          FreelanceTax calculates your exact quarterly estimated tax payments based on your income and expenses — with built-in 1099 tracking so you never get surprised by the IRS again.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors duration-200"
          >
            Start Free Trial — $29/mo
          </a>
          <span className="text-[#8b949e] text-sm">No credit card required for 7-day trial</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          {[
            { stat: "$0", label: "IRS Penalties Paid" },
            { stat: "4x", label: "Quarterly Deadlines Tracked" },
            { stat: "100%", label: "Accurate Estimates" }
          ].map((item) => (
            <div key={item.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-extrabold text-[#58a6ff] mb-1">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-[#161b22] border-y border-[#30363d] py-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: "📊", title: "Smart Tax Engine", desc: "Calculates SE tax, federal, and state estimates from your actual income and deductions." },
            { icon: "🧾", title: "1099 Tracker", desc: "Log every client payment and generate ready-to-file 1099 summaries in seconds." },
            { icon: "📅", title: "Deadline Alerts", desc: "Never miss April, June, September, or January deadlines with automated reminders." }
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-3">
              <span className="text-4xl">{f.icon}</span>
              <h3 className="text-white font-bold text-lg">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-3">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">Everything you need to stay compliant — one flat price.</p>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] font-bold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$29</div>
          <div className="text-[#8b949e] mb-6">/month · cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited income & expense entries",
              "Quarterly tax estimate calculator",
              "1099 form tracking & export",
              "All 4 quarterly deadline reminders",
              "Self-employment tax breakdown",
              "Priority email support"
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feat}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors duration-200"
          >
            Get Started Now
          </a>
          <p className="text-[#8b949e] text-xs mt-4">7-day free trial · Secured by Lemon Squeezy</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: "Who is FreelanceTax designed for?",
              a: "FreelanceTax is built for independent contractors, consultants, and freelancers earning $20,000 or more per year who need to make quarterly estimated tax payments to the IRS."
            },
            {
              q: "How accurate are the quarterly estimates?",
              a: "Our tax engine uses current IRS self-employment tax rates, federal income tax brackets, and your actual income and deductible expenses to produce highly accurate estimates — typically within 1-2% of your actual liability."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. You can cancel at any time directly from your billing portal powered by Lemon Squeezy. You'll retain access until the end of your current billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} FreelanceTax. Not a licensed tax advisor. Consult a CPA for personalized advice.</p>
      </footer>
    </main>
  );
}
