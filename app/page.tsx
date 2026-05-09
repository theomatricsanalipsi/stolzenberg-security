export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="w-full min-h-screen">
        <div className="bg-white overflow-hidden min-h-screen flex flex-col">
          {/* Header */}
          <div className="bg-linear-to-br from-slate-50 to-blue-50 border-b border-blue-200 px-8 lg:px-16 py-10 lg:py-10 relative">
            {/* Subtle decorative element */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full opacity-20 transform translate-x-16 -translate-y-16"></div>

            <div className="relative z-10">
              <div>
                <h1 className="text-2xl lg:text-4xl font-semibold text-slate-800 mb-2 tracking-tight">
                  STOLZENBERG SECURITY ADVICE
                </h1>
                <h2 className="text-lg lg:text-xl text-blue-700 font-medium mb-3">
                  ΜΟΝΟΠΡΟΣΩΠΗ ΙΚΕ
                </h2>
              </div>
            </div>
          </div>

          {/* Company Information */}
          <div className="px-8 lg:px-16 py-8 grow">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-blue-200 pb-2">
                  Στοιχεία Επικοινωνίας
                </h2>
                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <svg
                      className="w-5 h-5 text-blue-600 mt-0.5 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <div>
                      <p className="font-medium text-gray-800">Διεύθυνση:</p>
                      <p className="text-gray-600">ΚΑΤΩ ΠΛΑΤΑΝΙΤΗΣ 0 ΤΚ:30020 ΑΝΤΙΡΡΙΟ</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal Information */}
              <div>
                <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-blue-200 pb-2">
                  Νομικά Στοιχεία
                </h2>
                <div className="space-y-3">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">ΑΦΜ</p>
                    <p className="text-lg font-semibold text-gray-800">
                      803265415
                    </p>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm font-medium text-gray-600">
                      Αριθμός Γ.Ε.ΜΗ.
                    </p>
                    <p className="text-lg font-semibold text-gray-800">
                      193379312000
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="mt-10">
              <h2 className="text-xl font-semibold text-gray-800 mb-6 border-b-2 border-blue-200 pb-2">
                Δραστηριότητες
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-center mb-3">
                    <svg
                      className="w-6 h-6 text-blue-600 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h-2V5zm2 4h-2v2h2V9z" clipRule="evenodd" />
                    </svg>
                    <h3 className="font-semibold text-blue-800">
                      ΥΠΗΡΕΣΙΕΣ ΠΑΡΟΧΗΣ ΙΔΙΩΤΙΚΗΣ ΠΡΟΣΤΑΣΙΑΣ
                    </h3>
                  </div>
                  <p className="text-gray-700 text-sm">
                    ΥΠΗΡΕΣΙΕΣ ΠΑΡΟΧΗΣ ΙΔΙΩΤΙΚΗΣ ΠΡΟΣΤΑΣΙΑΣ
                  </p>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-center mb-3">
                    <svg
                      className="w-6 h-6 text-green-600 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                    <h3 className="font-semibold text-green-800">ΑΛΛΕΣ ΥΠΗΡΕΣΙΕΣ ΑΣΦΑΛΕΙΑΣ Π.Δ.Κ.Α.</h3>
                  </div>
                  <p className="text-gray-700 text-sm">
                    ΑΛΛΕΣ ΥΠΗΡΕΣΙΕΣ ΑΣΦΑΛΕΙΑΣ Π.Δ.Κ.Α.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-8 lg:px-16 py-4 text-center text-gray-600">
            <p className="text-sm">
              © {new Date().getFullYear()} STOLZENBERG SECURITY ADVICE ΜΟΝΟΠΡΟΣΩΠΗ ΙΚΕ - Όλα τα δικαιώματα κατοχυρωμένα
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
