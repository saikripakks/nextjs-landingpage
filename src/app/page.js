export default function Home() {
  
  return (
    <>
      {/* Hero Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center bg-gray-50 px-5">
        <h1 className="text-5xl font-bold mb-5">
          Build Fast Apps with Next.js 🚀
        </h1>

        <p className="text-xl text-gray-600 mb-8">
          Learning modern full-stack development
        </p>

        <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300">
          Get Started
        </button>
      </section>

      {/* Info Section */}
      <section className="max-w-7xl mx-auto py-20 px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-2xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold mb-3">
              Fast Performance
            </h2>

            <p className="text-gray-600">
              Next.js optimizes your application for lightning-fast loading.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-2xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold mb-3">
              SEO Friendly
            </h2>

            <p className="text-gray-600">
              Improve your Google rankings using server-side rendering.
            </p>
          </div>

          <div className="bg-white shadow-lg rounded-lg p-8 hover:shadow-2xl hover:scale-105 transition duration-300">
            <h2 className="text-2xl font-bold mb-3">
              Full Stack Ready
            </h2>

            <p className="text-gray-600">
              Build frontend and backend together using Next.js App Router.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}