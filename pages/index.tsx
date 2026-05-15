import Head from 'next/head'

export default function CreativeCornerWebsite() {
  const programs = [
    {
      title: "Sand Art Classes",
      desc: "Creative sensory art sessions where kids explore color blending, patterns, and hands-on artistic expression through engaging sand art activities.",
      age: "Ages 5+",
    },
    {
      title: "Embroidery Basics",
      desc: "Beginner-friendly embroidery lessons that build patience, fine motor skills, focus, and creativity through guided stitching projects.",
      age: "Ages 7+",
    },
    {
      title: "Henna / Mehndi Art",
      desc: "Fun and safe beginner-friendly mehndi design practice where kids explore traditional art in a creative way.",
      age: "Ages 8+",
    },
    {
      title: "Painting & Craft",
      desc: "Painting, coloring, DIY crafts, and themed creative projects that build imagination and artistic confidence.",
      age: "Ages 5+",
    },
  ];

  const pricing = [
    {
      name: "Drop-In Class",
      price: "$30",
      detail: "Single flexible class for beginners",
    },
    {
      name: "20 Class Program",
      price: "$350",
      detail: "Best value structured learning program",
    },
    {
      name: "Summer Camp",
      price: "Open",
      detail: "Weekly creative summer camp experience",
    },
  ];

  const testimonials = [
    {
      name: "Parent Feedback",
      text: "My child absolutely loves the art classes. Very creative and engaging environment!",
    },
    {
      name: "Happy Student",
      text: "I learned embroidery and sand art. It is so much fun!",
    },
  ];

  return (
    <>
      <Head>
        <title>Artistic Creative Corner - Kids Art Classes</title>
        <meta name="description" content="Fun, engaging art classes for kids including sand art, embroidery, mehndi, painting in Pitt Meadows & Port Coquitlam." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-yellow-50 text-gray-800">

        {/* HERO */}
        <section className="px-6 py-20 md:px-20 text-center">
          <p className="uppercase tracking-[5px] text-pink-500 font-semibold mb-4">
            Artistic Creative Corner
          </p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Where Kids Creativity Comes Alive 🎨
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Fun, engaging, and hands-on art classes for kids including sand art,
            embroidery, mehndi, painting, and creative summer camps in Pitt Meadows & Port Coquitlam.
          </p>

          <div className="flex justify-center flex-wrap gap-4">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-2xl shadow-lg font-medium transition">
              Register Now
            </button>
            <button className="border border-pink-400 text-pink-600 px-6 py-3 rounded-2xl hover:bg-pink-50 transition">
              View Programs
            </button>
          </div>
        </section>

        {/* ABOUT BRAND */}
        <section className="px-6 md:px-20 py-16 bg-white text-center">
          <h2 className="text-4xl font-bold mb-6">About Our Creative Studio</h2>
          <p className="text-gray-600 max-w-4xl mx-auto leading-relaxed">
            We are a home-based creative learning studio focused on building confidence,
            creativity, and focus in children through hands-on artistic experiences.
            Every class is designed to be fun, supportive, and skill-building.
          </p>
        </section>

        {/* PROGRAMS */}
        <section className="px-6 md:px-20 py-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Our Programs</h2>
            <p className="text-gray-600">Choose from creative learning experiences</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programs.map((item, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition">
                <div className="text-2xl mb-4">🎨</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-3">{item.desc}</p>
                <span className="text-sm bg-pink-50 text-pink-600 px-3 py-1 rounded-full">
                  {item.age}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="px-6 md:px-20 py-16 bg-pink-50 text-center">
          <h2 className="text-4xl font-bold mb-8">Why Parents Choose Us</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow">
              Safe & friendly environment
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              Small batch personalized learning
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              Skill + creativity development
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="px-6 md:px-20 py-16">
          <h2 className="text-4xl font-bold text-center mb-10">Pricing Plans</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg text-center">
                <h3 className="text-2xl font-bold mb-3">{plan.name}</h3>
                <div className="text-4xl text-pink-500 font-bold mb-3">{plan.price}</div>
                <p className="text-gray-600 mb-5">{plan.detail}</p>
                <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-2xl transition">
                  Enroll
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="px-6 md:px-20 py-16 bg-white">
          <h2 className="text-4xl font-bold text-center mb-10">What Parents Say</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-pink-50 p-6 rounded-2xl">
                <p className="text-gray-700 mb-2">&quot;{t.text}&quot;</p>
                <p className="font-bold text-pink-600">- {t.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SUMMER CAMP CTA */}
        <section className="px-6 md:px-20 py-16 text-center bg-gradient-to-r from-pink-400 to-orange-300 text-white">
          <h2 className="text-4xl font-bold mb-4">Summer Camp Registration Open</h2>
          <p className="mb-6">Fun creative learning for kids during summer break</p>
          <button className="bg-white hover:bg-gray-100 text-pink-600 px-6 py-3 rounded-2xl font-bold transition">
            Register Now
          </button>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-white px-6 md:px-20 py-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-3">Artistic Creative Corner</h3>
              <p className="text-gray-400">Creative art classes for kids in Pitt Meadows & Port Coquitlam.</p>
            </div>

            <div>
              <h4 className="font-bold mb-3">Contact</h4>
              <p>📍 Pitt Meadows, BC</p>
              <p>📸 Instagram: @impri_the_artist</p>
              <p>✉️ impritheartist@gmail.com</p>
            </div>

            <div>
              <h4 className="font-bold mb-3">Programs</h4>
              <p>Sand Art • Embroidery • Mehndi • Painting • Camps</p>
            </div>
          </div>

          <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-4">
            © 2026 Artistic Creative Corner
          </div>
        </footer>

      </div>
    </>
  );
}
