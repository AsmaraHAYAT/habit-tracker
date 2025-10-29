export default function Contact() {
  return (
    <div className="max-w-xl mx-auto p-8 text-center">
      <h2 className="text-3xl font-semibold text-green-600 mb-4">Contact Us</h2>
      <p className="text-gray-700 mb-6">
        Got suggestions or feedback? We’d love to hear from you!
      </p>

      <form className="flex flex-col space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border rounded-lg p-3 focus:outline-green-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border rounded-lg p-3 focus:outline-green-500"
        />
        <textarea
          placeholder="Your Message"
          className="border rounded-lg p-3 h-32 focus:outline-green-500"
        ></textarea>
        <button
          type="submit"
          className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
