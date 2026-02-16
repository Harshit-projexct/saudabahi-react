import { useParams, Link } from "react-router-dom";
import barley from "/src/assets/commodity_Data/barley.png";
import black_mustrd from "/src/assets/commodity_Data/black_mustrd.png";
import Maize from "/src/assets/commodity_Data/Maize.png";
import GroundnutSikai from "/src/assets/commodity_Data/Groundnut Sikai.png";
import GroundnutMill from "/src/assets/commodity_Data/Groundnut Mill.png";
import GroundnutGrading from "/src/assets/commodity_Data/Groundnut Grading.png";
import GroundnutGeneral from "/src/assets/commodity_Data/Groundnut General.png";
import GroundnutChugga from "/src/assets/commodity_Data/Groundnut Chugga.png";

export default function CommodityDetail() {
  const { slug } = useParams();

  const commoditiesData = {
    barley: {
      name: "Barley",
      symbol: "BARLEY",
      description:
        "Barley is a cereal grain derived from the annual grass Hordeum vulgare. This widely adaptable crop is popular in temperate areas where it is grown as a summer crop and tropical areas where it is sown as a winter crop. In India, it is grown in the rabi season. This cereal has many uses. It serves as major animal fodder, as a base malt for beer and certain distilled beverages, and as a component of various health foods. It is used in soups and stews, and in barley bread of various cultures.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: barley,
      pdf: "/src/assets/commodity_Data/Barley_Contract_AGTPL.pdf",
    },
    "black-mustard": {
      name: "Black Mustard",
      symbol: "MUSTARD",
      description:
        "Black Mustard is widely used in edible oil production and spice processing industries.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: black_mustrd,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },
    maize: {
      name: "Maize",
      symbol: "MAIZE",
      description:
        "Maize is a staple food crop used in animal feed and ethanol industries.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: Maize,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },
    "groundnut-sikai": {
      name: "Groundnut Sikai",
      symbol: "GROUND-SIKAI",
      description:
        "Groundnut Sikai is used in oil extraction and food processing.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: GroundnutSikai,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },

    "groundnut-mill": {
      name: "Groundnut Mill",
      symbol: "GROUND-MILL",
      description: "Groundnut processed in mills for oil and food production.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: GroundnutMill,
      pdf: "/src/assets/commodity_Data/Ground_Nut_Mill_AGTPL.pdf",
    },
    "groundnut-grading": {
      name: "Groundnut Grading",
      symbol: "GROUND-GRADE",
      description: "Groundnut categorized based on size, quality, and grade.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: GroundnutGrading,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },
    "groundnut-general": {
      name: "Groundnut General",
      symbol: "GROUND-GEN",
      description: "General category for unprocessed groundnuts.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: GroundnutGeneral,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },
    "groundnut-chugga": {
      name: "Groundnut Chugga",
      symbol: "GROUND-CHUGGA",
      description:
        "Groundnut Chugga used in local food processing and oil extraction.",
      contractSize: "10 MT",
      tickSize: "₹1",
      tradingUnit: "Metric Ton",
      image: GroundnutChugga,
      pdf: "/pdfs/Barley_Contract_AGTPL.pdf",
    },
  };

  const commodity = commoditiesData[slug];

  if (!commodity) {
    return (
      <div className="p-10 text-center text-red-500">Commodity Not Found</div>
    );
  }

  const otherCommodities = Object.entries(commoditiesData).filter(
    ([key]) => key !== slug,
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="grid md:grid-cols-3 gap-10">
        <div className="md:col-span-2 flex flex-col gap-8">
          <div className="bg-slate-100 rounded-xl p-6 flex flex-col md:flex-row gap-6 items-center">
            <img
              src={commodity.image}
              alt={commodity.name}
              className="w-60 h-60 object-cover rounded-lg"
            />
            <div>
              <h1 className="text-4xl font-bold text-slate-800 mb-3">
                {commodity.name}
              </h1>
              <p className="text-slate-500 mb-4">Symbol: {commodity.symbol}</p>
              <p className="text-slate-600 leading-relaxed">
                {commodity.description}
              </p>
            </div>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 border">
            <h2 className="text-2xl font-semibold mb-6">
              Contract Specification
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <p className="text-slate-500">Contract Size</p>
                <p className="font-semibold">{commodity.contractSize}</p>
              </div>
              <div>
                <p className="text-slate-500">Tick Size</p>
                <p className="font-semibold">{commodity.tickSize}</p>
              </div>
              <div>
                <p className="text-slate-500">Trading Unit</p>
                <p className="font-semibold">{commodity.tradingUnit}</p>
              </div>
            </div>
          </div>
          {commodity.pdf && (
            <div className="bg-white p-6 rounded-xl shadow-md border">
              <h3 className="text-lg font-semibold mb-4">Contract PDF</h3>
            
              <iframe
                src={`${commodity.pdf}#toolbar=0`}
                className="w-full border rounded-lg"
                style={{ height: "500px", maxHeight: "70vh" }}
                title={`${commodity.name} Contract PDF`}
              ></iframe>

              <a
                href={commodity.pdf}
                download
                className="mt-4 inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Download Contract PDF
              </a>
            </div>
          )}
        </div>
        <div className="md:col-span-1">
          <div className="sticky top-24 bg-white rounded-xl shadow-md border p-6">
            <h2 className="text-xl font-semibold mb-4 border-b pb-2">
              Other Commodities
            </h2>
            <div className="flex flex-col space-y-3 mt-4">
              {otherCommodities.map(([key, item]) => {
                const isActive = key === slug;
                return (
                  <Link
                    key={key}
                    to={`/commodity/${key}`}
                    className={`block px-4 py-2 rounded-lg border font-medium transition-all duration-300
                      ${
                        isActive
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                          : "text-indigo-600 border-indigo-200 hover:bg-indigo-50 hover:border-indigo-400 hover:text-indigo-800 hover:scale-105"
                      }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


