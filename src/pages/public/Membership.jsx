import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Membership() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("TCM");

  const memberships = {
    TCM: {
      title: "Trading Cum Clearing Member (TCM)",
      description:
        "TCMs shall be the Members admitted as such by the Platform who shall be entitled to trade on Platform on behalf of their constituents/clients and/or on their own account and shall also be entitled to clear and settle all such trade done by them.",
      table: [
        { criteria: "Admission Fee", value: "₹ 10,000" },
        { criteria: "Security Deposit", value: "₹ 10.00 Lakh" },
        { criteria: "Minimum Net-worth", value: "Rs. 2 Crore" },
        { criteria: "Area", value: "One in a district" },
      ],
      benefits: [
        "Trade on own & client accounts",
        "Clearing & settlement rights",
        "Access to trading tools & reports",
        "Priority support from platform",
      ],
    },
    TM: {
      title: "Trading Member (TM)",
      description:
        "TM will have the rights to trade on the platform on their own account as well as on account of clients registered with them but shall have no right to clear and settle such trades themselves. TMs will have to get affiliated with any one of PCM/STCM for clearing their trades/transactions. These are often called Broker also.",
      table: [
        { criteria: "Admission Fee", value: "₹ 10,000" },
        { criteria: "Security Deposit", value: "₹ 10.00 Lakh" },
        { criteria: "Minimum Net-worth", value: "Rs. 2 Crore" },
        { criteria: "Area", value: "Many in a district" },
      ],
      benefits: [
        "Trade for self & clients",
        "Affiliate with PCM/STCM for clearing",
        "Access to trading platform",
        "Broker support & reports",
      ],
    },
    STCM: {
      title: "Strategic Trading Cum Clearing Member (STCM)",
      description:
        "STCM registered with the Platform may, in addition to existing rights and responsibilities as TCM, shall be entitled to and liable to settle and clear the trades/transactions done by the Members affiliated with it viz. TCMs or TMs.",
      table: [
        { criteria: "Admission Fee", value: "₹ 10,000" },
        { criteria: "Security Deposit", value: "₹ 10.00 Lakh" },
        { criteria: "Minimum Net-worth", value: "Rs. 2 Crore" },
        { criteria: "Area", value: "One in a district" },
      ],
      benefits: [
        "Clearing & settlement for affiliates",
        "Full TCM rights",
        "Exclusive platform tools",
        "Strategic partner support",
      ],
    },
    PCM: {
      title: "Professional Clearing Member (PCM)",
      description:
        "PCMs shall be the Members admitted as such by the Platform who shall be entitled to clear and settle trades/transactions done by the other members of the Platform viz. TCMs or TMs affiliated with them. PCMs are not allowed to trade on the platform.",
      table: [
        { criteria: "Admission Fee", value: "₹ 10,000" },
        { criteria: "Security Deposit", value: "₹ 10.00 Lakh" },
        { criteria: "Minimum Net-worth", value: "Rs. 2 Crore" },
        { criteria: "Area", value: "Many in a district" },
      ],
      benefits: [
        "Clearing & settlement for TCMs & TMs",
        "No trading allowed",
        "Access to clearing reports",
        "Platform support",
      ],
    },
  };

  // Quick Comparison Summary
  const comparison = [
    { type: "TCM", trading: "Yes", clearing: "Yes", netWorth: "Rs.2 Cr", area: "One/district" },
    { type: "TM", trading: "Yes", clearing: "No", netWorth: "Rs.2 Cr", area: "Many/district" },
    { type: "STCM", trading: "Yes", clearing: "Yes (for affiliates)", netWorth: "Rs.2 Cr", area: "One/district" },
    { type: "PCM", trading: "No", clearing: "Yes", netWorth: "Rs.2 Cr", area: "Many/district" },
  ];

  return (
    <div className="bg-gradient-to-b from-indigo-50 to-white min-h-screen py-20 px-6">
      {/* Hero */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-bold text-indigo-600 mb-4">
          Join Our Trading Ecosystem
        </h1>
        <p className="text-lg text-slate-700">
          Choose the membership type that fits your business and get access to trading and clearing on our platform.
        </p>
      </div>

      {/* Quick Comparison Table */}
      <div className="max-w-6xl mx-auto overflow-x-auto mb-10">
        <table className="w-full text-left border border-slate-300 table-auto shadow-sm">
          <thead>
            <tr className="bg-indigo-100">
              <th className="p-2 border border-slate-300">Type</th>
              <th className="p-2 border border-slate-300">Trading</th>
              <th className="p-2 border border-slate-300">Clearing</th>
              <th className="p-2 border border-slate-300">Minimum Net-worth</th>
              <th className="p-2 border border-slate-300">Area</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-slate-50 hover:bg-slate-100 transition"}>
                <td className="p-2 border border-slate-300 font-semibold">{row.type}</td>
                <td className="p-2 border border-slate-300">{row.trading}</td>
                <td className="p-2 border border-slate-300">{row.clearing}</td>
                <td className="p-2 border border-slate-300">{row.netWorth}</td>
                <td className="p-2 border border-slate-300">{row.area}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6">
        {/* Tabs */}
        <div className="flex md:flex-col justify-center md:justify-start gap-2 mb-4 md:mb-0 md:w-1/4">
          {Object.keys(memberships).map((type) => (
            <button
              key={type}
              onClick={() => setActiveTab(type)}
              className={`px-4 py-2 rounded-lg font-semibold text-left w-full transition-transform transform hover:scale-105 ${
                activeTab === type
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "bg-white text-indigo-600 border border-indigo-600"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div
          key={activeTab}
          className="md:w-3/4 bg-white rounded-2xl shadow-lg p-6 flex flex-col transition-opacity duration-500 opacity-100"
        >
          <h3 className="text-2xl font-semibold text-indigo-600 mb-4 flex items-center gap-2">
            {memberships[activeTab].title} <span className="text-yellow-400">🏅</span>
          </h3>
          <p className="text-slate-600 mb-6">{memberships[activeTab].description}</p>

          {/* Benefits Section */}
          <div className="mb-6 grid md:grid-cols-2 gap-4">
            {memberships[activeTab].benefits.map((benefit, idx) => (
              <div key={idx} className="flex items-center gap-2 p-3 bg-indigo-50 rounded-lg shadow-sm">
                <span className="text-indigo-600">✔</span>
                <p className="text-slate-700 text-sm">{benefit}</p>
              </div>
            ))}
          </div>

          {/* Detailed Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border border-slate-300 mb-6 table-auto">
              <thead>
                <tr className="bg-indigo-100">
                  <th className="p-2 border border-slate-300">Criteria</th>
                  <th className="p-2 border border-slate-300">Particulars</th>
                </tr>
              </thead>
              <tbody>
                {memberships[activeTab].table.map((row, idx) => (
                  <tr
                    key={idx}
                    className={idx % 2 === 0 ? "bg-white" : "bg-slate-50 hover:bg-slate-100 transition"}
                  >
                    <td className="p-2 border border-slate-300">{row.criteria}</td>
                    <td className="p-2 border border-slate-300">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Apply Button */}
          <button
            onClick={() => navigate(`/apply/${activeTab.toLowerCase()}`)}
            className="mt-6 px-8 py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition shadow-lg hover:shadow-2xl mx-auto text-lg font-semibold"
          >
            Apply for {activeTab}
          </button>
        </div>
      </div>
    </div>
  );
}
