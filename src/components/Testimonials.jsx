function Testimonials() {
  return (
    <>
      <div id='testimonials' className="bg-indigo-800 m-5 md:m-20 rounded-2xl p-10">

        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-white">
            Testimonials
          </h1>

          <p className="text-gray-300 mt-4">
            What people say about my work
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:scale-105 transition duration-300">
            <p className="text-slate-600 italic">
              "His problem-solving
              skills and dedication towards web development are impressive."
            </p>

            <div className="mt-6">
              <h2 className="text-xl font-bold text-indigo-700">
                Dhrub Sah
              </h2>

              <p className="text-gray-500 text-sm">
                Teammate
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:scale-105 transition duration-300">
            <p className="text-slate-600 italic">
              "Great understanding of MERN stack and DSA concepts.
              Always brings creative ideas into projects."
            </p>

            <div className="mt-6">
              <h2 className="text-xl font-bold text-indigo-700">
                Aman Das
              </h2>

              <p className="text-gray-500 text-sm">
                Project Partner
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:scale-105 transition duration-300">
            <p className="text-slate-600 italic">
              "Very passionate about coding and continuously improving.
              Strong competitive programming mindset."
            </p>

            <div className="mt-6">
              <h2 className="text-xl font-bold text-indigo-700">
                Bivas Sen
              </h2>

              <p className="text-gray-500 text-sm">
                Teacher
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Testimonials;