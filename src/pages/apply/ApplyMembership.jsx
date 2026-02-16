import { useParams } from "react-router-dom";
import { useState } from "react";

export default function ApplyMembership() {
  const { type } = useParams();
  const membershipType = type?.toUpperCase();

  const [partnersCount, setPartnersCount] = useState(0);
  const [partners, setPartners] = useState([]);

  const handlePartnerChange = (index, field, value) => {
    const updated = [...partners];
    updated[index] = { ...updated[index], [field]: value };
    setPartners(updated);
  };

  const handlePartnersCount = (count) => {
    setPartnersCount(count);
    setPartners(Array.from({ length: count }, () => ({ pan: "", file: null })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 py-20 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-3xl p-10">

        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
          Apply for {membershipType} Membership
        </h2>

        <form className="space-y-6">

          {/* Firm Name */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Firm Name
            </label>
            <input
              type="text"
              placeholder="Enter Firm Name"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            />
          </div>

          {/* Constitution */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Constitution
            </label>
            <select
              className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              required
            >
              <option value="">Select Constitution</option>
              <option>Individual</option>
              <option>Proprietorship</option>
              <option>Partnership</option>
              <option>Private Limited</option>
            </select>
          </div>

          {/* Firm PAN */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Firm PAN
            </label>
            <input
              type="text"
              placeholder="ABCDE1234F"
              pattern="[A-Z]{5}[0-9]{4}[A-Z]"
              className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none uppercase"
              required
            />
          </div>

          {/* Number of Partners */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Number of Partners
            </label>
            <input
              type="number"
              min="0"
              onChange={(e) => handlePartnersCount(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          </div>

          {/* Dynamic Partners */}
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-indigo-50 border border-indigo-200 rounded-2xl p-6 space-y-4"
            >
              <h4 className="font-semibold text-indigo-700">
                Partner {index + 1}
              </h4>

              <input
                type="text"
                placeholder="Partner PAN (Optional)"
                className="w-full border border-slate-300 rounded-xl px-4 py-3"
                onChange={(e) =>
                  handlePartnerChange(index, "pan", e.target.value)
                }
              />

              <div className="border-2 border-dashed border-indigo-400 rounded-xl p-4 text-center bg-white">
                <label className="cursor-pointer text-indigo-600 font-medium">
                  Upload PAN Document
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) =>
                      handlePartnerChange(index, "file", e.target.files[0])
                    }
                  />
                </label>

                {partner.file && (
                  <p className="mt-2 text-sm text-green-600">
                    {partner.file.name}
                  </p>
                )}
              </div>
            </div>
          ))}

          {/* CKYC */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Aadhaar / CKYC
            </label>
            <input type="file" required />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
