
import React from "react";

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white shadow-md rounded-2xl p-8 flex flex-col gap-6">
            <h2 className="text-xl font-semibold mb-6 text-gray-700">
              Get in Touch
            </h2>

            <div className="space-y-4 text-gray-600">
              <p>
                <strong>Address:</strong>
                <br />
                Apna Godam Technologies Private Limited,
                <br />
                Plot No 16, Sector 9, First Floor, Vidhyadhar Nagar,
                <br />
                Jaipur 302039
              </p>

              <p>
                <strong>Phone:</strong>
                <br />
                +91 7733901154
              </p>

              <p>
                <strong>Email:</strong>
                <br />
                contact@saudabahi.com
              </p>
            </div>

            <div className="mt-4 w-full h-64">

            

              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2958.612192164554!2d75.77888817544152!3d26.970360076612824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db2499a1def69%3A0x227bfe707295013!2sApna%20Godam!5e1!3m2!1sen!2sin!4v1770903134853!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="rounded-xl border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-white shadow-md rounded-2xl p-8">
            <h2 className="text-xl font-semibold mb-6 text-gray-700">
              Send Us a Message
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              ></textarea>

              <button
                type="submit"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition w-full"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
