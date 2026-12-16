import React from "react";

export default function Payment() {
  return (
    <section className="container mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        USA Bank Details
      </h1>

      {/* Citi Bank Card */}
      <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-8 mb-8 flex flex-col md:flex-row items-center md:items-start gap-8">
        <div className="w-full md:w-1/3 flex justify-center items-center py-4">
          {/* Citi Logo SVG */}
          <svg
            viewBox="35 0 150 85"
            className="w-60 md:w-72 h-auto"
            aria-label="Citi Bank"
          >
            <path
              d="M95 26 C115 4, 155 4, 175 26"
              fill="none"
              stroke="#EE1B22"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <text
              x="110"
              y="72"
              textAnchor="middle"
              fontFamily="Arial, Helvetica, sans-serif"
              fontWeight="700"
              fontSize="62"
              fill="#003B70"
              letterSpacing="-1"
            >
              citi
            </text>
          </svg>
        </div>
        <div className="w-full md:w-2/3 space-y-2 text-gray-700">
          <h2 className="text-xl font-bold text-gray-900 mb-2">CITI BANK</h2>
          <p>
            <span className="font-semibold">BANK NAME:</span> CITI BANK
          </p>
          <p>
            <span className="font-semibold">Account name :</span> Tic Innovative Inc
          </p>
          <p>
            <span className="font-semibold">Account number:</span> 6879224714
          </p>
          <p>
            <span className="font-semibold">Routing Number:</span> 021000089
          </p>
          <p>
            <span className="font-semibold">Address.</span> 184-04 Hillside
            Avenue ,Jamaica, Ny,11432
          </p>
        </div>
      </div>

      {/* Other Payment Methods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Zelle */}
        <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-6 flex items-center gap-4">
          <div className="w-24 h-12 rounded-md bg-[#6D1ED4] flex items-center justify-center shrink-0">
            <span className="text-white font-extrabold text-xl tracking-tight">
              Zelle
            </span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Zelle</h3>
            <p className="text-gray-600">azharflex5@gmail.com</p>
          </div>
        </div>

        {/* Wise */}
        <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-6 flex items-center gap-4">
          <div className="w-24 h-12 rounded-md bg-[#9FE870] flex items-center justify-center shrink-0">
            <span className="text-[#163300] font-black text-xl tracking-tight">
              WISE
            </span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Wise</h3>
            <p className="text-gray-600">accounts@ticonsultancy.co.uk</p>
          </div>
        </div>

        {/* Payoneer */}
        <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-6 flex items-center gap-4">
          <div className="w-24 h-12 rounded-md bg-gray-50 border border-gray-200 flex items-center justify-center gap-1.5 shrink-0 px-2">
            <span className="w-4 h-4 rounded-full border-4 border-[#FF4800] inline-block shrink-0" />
            <span className="text-gray-900 font-bold text-xs tracking-tight">
              Payoneer
            </span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Payoneer</h3>
            <p className="text-gray-600">ticinnovative69@gmail.com</p>
          </div>
        </div>

        {/* Paypal */}
        <div className="bg-white shadow-sm border border-gray-100 rounded-lg p-6 flex items-center gap-4">
          <div className="w-24 h-12 rounded-md bg-[#003087] flex items-center justify-center shrink-0">
            <span className="font-extrabold italic text-base tracking-tight">
              <span className="text-white">Pay</span>
              <span className="text-[#0079C1]">Pal</span>
            </span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Paypal</h3>
            <p className="text-gray-600">mdazharu915@gmail.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}
