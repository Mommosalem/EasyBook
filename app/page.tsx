export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-black text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-6">Boka din tid med EasyBook</h1>
        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto">
          Välj tjänst, datum och tid så bekräftar vi din bokning så snart som möjligt.
        </p>
        <a
          href="/boka"
          className="bg-white text-black font-semibold px-8 py-4 rounded-xl text-lg hover:bg-gray-100 transition-colors shadow-lg"
        >
          Boka nu
        </a>
      </section>

      {/* Hur det fungerar */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">Hur det fungerar</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { step: "1", title: "Välj tjänst", desc: "Beskriv vad du vill boka så hjälper vi dig." },
            { step: "2", title: "Välj datum och tid", desc: "Hitta en tid som passar dig i kalendern." },
            { step: "3", title: "Bekräftelse", desc: "Du får en bekräftelse från oss efter genomförd bokning." },
          ].map((item) => (
            <div key={item.step} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
              <div className="w-12 h-12 bg-black text-white font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black py-16 text-center px-6">
        <h2 className="text-3xl font-bold text-white mb-4">Redo att boka?</h2>
        <p className="text-gray-400 mb-8">Det tar bara 2 minuter.</p>
        <a
          href="/boka"
          className="bg-white text-black font-semibold px-8 py-4 rounded-xl text-lg hover:bg-gray-100 transition-colors"
        >
          Boka din tid
        </a>
      </section>
    </div>
  );
}
