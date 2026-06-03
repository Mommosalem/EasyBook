export default function BekraftelsePage() {
  return (
    <div className="max-w-lg mx-auto px-6 py-24 text-center">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Bokning mottagen!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">
          Tack för din bokning! Vi har tagit emot din förfrågan och återkommer med bekräftelse så snart som möjligt.
        </p>
        <a
          href="/"
          className="bg-indigo-600 text-white font-semibold px-8 py-3 rounded-xl hover:bg-indigo-700 transition-colors"
        >
          Tillbaka till startsidan
        </a>
      </div>
    </div>
  );
}
