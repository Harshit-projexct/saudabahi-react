import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";
import { useEffect, useState } from "react";
import "./Home.css";
import tech5 from "../../assets/tech5.png";
import slider1 from "../../assets/Header-slider1.jfif";
import slider2 from "../../assets/Header-slider2.jfif";
import slider3 from "../../assets/Header-slider3.jfif";

export default function Home() {
  const navigate = useNavigate();
  const [brokerCount, setBrokerCount] = useState(0);
  const [memberCount, setMemberCount] = useState(0);

  useEffect(() => {
    let brokerStart = 0;
    const brokerEnd = 350;
    let memberStart = 0;
    const memberEnd = 40;

    const duration = 2000;
    const stepTime = 20;

    const brokerStep = brokerEnd / (duration / stepTime);
    const memberStep = memberEnd / (duration / stepTime);

    const timer = setInterval(() => {
      brokerStart += brokerStep;
      memberStart += memberStep;

      if (brokerStart >= brokerEnd) brokerStart = brokerEnd;
      if (memberStart >= memberEnd) memberStart = memberEnd;

      setBrokerCount(Math.floor(brokerStart));
      setMemberCount(Math.floor(memberStart));

      if (brokerStart === brokerEnd && memberStart === memberEnd) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-50 font-sans">
      <section className="relative">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          loop
        >
          {[
            {
              img: slider1,
              title: "Smart Commodity Trading",
              desc: "Trade commodities with full transparency and control.",
            },
            {
              img: slider2,
              title: "Secure Risk Management",
              desc: "Advanced tools to manage risk and exposure safely.",
            },
            {
              img: slider3,
              title: "Real-Time Deal Tracking",
              desc: "Monitor every transaction instantly in real time.",
            },
          ].map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-[520px]">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-indigo-900/60 to-black/60 flex flex-col justify-center items-center text-center px-6">
                  <h1 className="text-4xl md:text-6xl font-bold text-white">
                    {slide.title}
                  </h1>
                  <p className="mt-6 text-slate-200 max-w-2xl text-lg">
                    {slide.desc}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Real-Time Limits",
              desc: "Monitor broker & member trading limits instantly.",
              icon: "📊",
            },
            {
              title: "Transparent Transactions",
              desc: "Track every trade with full visibility and reporting.",
              icon: "🔍",
            },
            {
              title: "Secure Settlement",
              desc: "Safe and compliant clearing & settlement process.",
              icon: "🔒",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-10 bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600 text-2xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-4 text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-indigo-600 mb-6">
            Membership Benefits
          </h2>

          <div className="grid md:grid-cols-4 gap-8 mt-12">
            {[
              {
                type: "TCM",
                desc: "Trading Cum Clearing Member (TCM) can trade on their own account as well as on behalf of clients, along with full clearing and settlement rights on the platform.",
              },
              {
                type: "TM",
                desc: "Trading Member (TM) is authorized to execute trades for self and clients while affiliating with a Clearing Member for settlement services.",
              },
              {
                type: "STCM",
                desc: "Self Trading Cum Clearing Member (STCM) enjoys full trading rights along with clearing and settlement facilities for affiliated Trading Members.",
              },
              {
                type: "PCM",
                desc: "Professional Clearing Member (PCM) provides clearing and settlement services for other members but does not engage in trading activities directly.",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-indigo-50 p-6 rounded-2xl shadow-md hover:shadow-xl transition flex flex-col"
              >
                <h3 className="text-2xl font-semibold text-indigo-600 mb-4">
                  {item.type}
                </h3>
                <p className="text-slate-700 flex-grow">{item.desc}</p>

                <button
                  onClick={() =>
                    navigate(`/membership#${item.type.toLowerCase()}`)
                  }
                  className="mt-6 px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 cursor-pointer transition shadow"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 text-center">
          <div>
            <h2 className="text-6xl font-bold mb-4">{brokerCount}+</h2>
            <p className="text-xl text-indigo-100">
              Active Brokers Trading on Our Platform
            </p>
          </div>

          <div>
            <h2 className="text-6xl font-bold mb-4">{memberCount}+</h2>
            <p className="text-xl text-indigo-100">Now Active Members</p>
          </div>
        </div>
      </section>

      {/* <section className="py-15 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-indigo-600 mb-16">
            Voices of Our Trading Partners
          </h2>

          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            grabCursor
          >
            {[
              {
                text: "This platform increased my trading efficiency.",
                name: "Rahul Sharma",
                role: "TCM Broker",
              },
              {
                text: "Real-time reporting and transparency are top-notch.",
                name: "Anita Mehta",
                role: "TM Broker",
              },
              {
                text: "Secure, reliable, and compliant system for commodity trading.",
                name: "Vikram Singh",
                role: "STCM Broker",
              },
            ].map((review, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center pb-20">
                  <div className="relative bg-white max-w-2xl mt-10 p-12 pb-20 rounded-[2.5rem] shadow-xl overflow-visible">
                    <img
                      src={tech5}
                      alt={review.name}
                      className="absolute left-1/2 -top-5 -translate-x-1/2
                                 w-20 h-20 rounded-full border-4 border-white
                                 shadow-lg bg-white"
                    />
                    <div className="flex justify-center text-yellow-400 text-2xl mb-6 mt-5">
                      ★★★★★
                    </div>

                    <p className="italic text-slate-700 text-xl leading-relaxed text-center mb-8">
                      “{review.text}”
                    </p>

                    <p className="font-semibold text-indigo-600 text-lg text-center">
                      {review.name}
                    </p>
                    <p className="text-base text-slate-500 text-center">
                      {review.role}
                    </p>

                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section> */}
      <section className="py-15 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-5xl md:text-6xl font-bold text-indigo-600 mb-16">
            Voices of Our Trading Partners
          </h2>

          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            grabCursor
          >
            {[
              {
                text: "This platform increased my trading efficiency.",
                name: "Rahul Sharma",
                role: "TCM Broker",
                img: tech5, 
              },
              {
                text: "Real-time reporting and transparency are top-notch.",
                name: "Anita Mehta",
                role: "TM Broker",
                img: tech5, 
              },
              {
                text: "Secure, reliable, and compliant system for commodity trading.",
                name: "Vikram Singh",
                role: "STCM Broker", 
                img: tech5, 
              },
            ].map((review, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center pb-20">
                  <div className="relative bg-white max-w-2xl mt-10 p-12 pb-20 rounded-[2.5rem] shadow-xl overflow-visible">
                    <img
                      src={review.img} 
                      alt={review.name}
                      className="absolute left-1/2 -top-5 -translate-x-1/2
                           w-20 h-20 rounded-full border-4 border-white
                           shadow-lg bg-white"
                    />
                    <div className="flex justify-center text-yellow-400 text-2xl mb-6 mt-5">
                      ★★★★★
                    </div>

                    <p className="italic text-slate-700 text-xl leading-relaxed text-center mb-8">
                      “{review.text}”
                    </p>

                    <p className="font-semibold text-indigo-600 text-lg text-center">
                      {review.name}
                    </p>
                    <p className="text-base text-slate-500 text-center">
                      {review.role}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-950 text-center text-white">
        <h2 className="text-5xl font-bold mb-6">Ready to Start Trading?</h2>
        <p className="text-slate-300 max-w-2xl mx-auto mb-10">
          Join today and experience secure, transparent commodity trading.
        </p>
        <button
          onClick={() => navigate("/register")}
          className="px-10 py-4 bg-white text-indigo-700 font-semibold rounded-2xl hover:bg-slate-200 transition shadow-lg"
        >
          Get Started Now
        </button>
      </section>
    </div>
  );
}
