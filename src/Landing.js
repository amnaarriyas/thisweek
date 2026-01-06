import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#3F3F3F]">
      {/* NAV */}
      <nav className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <span className="text-lg font-semibold text-[#7B4156]">
          This Week
        </span>
        <button
          onClick={() => navigate("/app")}
          className="text-sm text-[#7B4156] opacity-70 hover:opacity-100"
        >
          Open app
        </button>
      </nav>

      {/* HERO */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-28 text-center">
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-[#7B4156]">
          A calmer way to move
          <br /> through your week
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-xl mx-auto">
          Not a to-do list.
          <br />
          Not a habit tracker.
          <br />
          Just a gentle space to decide what matters this week.
        </p>

        <div className="mt-10">
          <button
            onClick={() => navigate("/app")}
            className="px-6 py-3 rounded-xl bg-[#7B4156] text-white text-sm hover:bg-[#6A374B] transition"
          >
            Start your week
          </button>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Choose your focus",
              desc: "Add a few things you want to show up for this week.",
            },
            {
              title: "Return daily",
              desc: "See only what matters today. No noise, no pressure.",
            },
            {
              title: "Carry it forward",
              desc: "Weeks roll over gently. Nothing disappears unless you let it.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-[#7B4156] font-medium mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold text-[#7B4156]">
            Designed for continuity,
            <br /> not pressure
          </h2>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Most productivity tools push urgency.
            <br />
            This one respects rhythm.
          </p>

          <div className="mt-12 grid md:grid-cols-2 gap-6 text-left">
            {[
              "No due dates. No alarms.",
              "Weekly reset without guilt.",
              "Archive instead of delete.",
              "Progress that feels quiet.",
            ].map((line) => (
              <div
                key={line}
                className="bg-[#FAF7F5] rounded-xl p-4 text-sm"
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISUAL RHYTHM */}
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-3 gap-6">
          {["Plan", "Today", "Overview"].map((label) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-6 shadow-sm"
            >
              <span className="text-xs uppercase tracking-wide text-gray-400">
                {label}
              </span>
              <div className="mt-4 h-24 rounded-lg bg-[#EFE7EA]" />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center pb-28">
        <h3 className="text-2xl font-medium text-[#7B4156]">
          Start with one calm week
        </h3>
        <p className="mt-3 text-sm text-gray-600">
          That’s enough.
        </p>
        <button
          onClick={() => navigate("/app")}
          className="mt-6 px-6 py-3 rounded-xl bg-[#7B4156] text-white text-sm hover:bg-[#6A374B]"
        >
          Open the app
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-400 pb-8">
        Built for gentle consistency.
      </footer>
    </div>
  );
}
