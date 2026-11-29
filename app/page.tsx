export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-blue-900 text-white p-6">
        <h1 className="text-3xl font-bold">
          Public Complaints Portal
        </h1>

        <p className="mt-2">
          Your voice matters. Report problems and share your experiences.
        </p>
      </header>

      <section className="max-w-4xl mx-auto p-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-2xl font-bold mb-3">
            Submit a Complaint
          </h2>

          <p className="text-gray-600 mb-6">
            Choose a category to get started.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-5">
              <h3 className="font-bold text-lg">🎬 Movies</h3>
              <p className="text-sm text-gray-600 mt-2">
                Complaints about cinemas, films and movie services.
              </p>
            </div>

            <div className="border rounded-lg p-5">
              <h3 className="font-bold text-lg">🏦 Banks</h3>
              <p className="text-sm text-gray-600 mt-2">
                Complaints about banking services and transactions.
              </p>
            </div>

            <div className="border rounded-lg p-5">
              <h3 className="font-bold text-lg">🍽️ Restaurants</h3>
              <p className="text-sm text-gray-600 mt-2">
                Complaints about food, service and restaurants.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t pt-6">
            <h3 className="text-xl font-semibold">
              Help us improve services
            </h3>

            <p className="text-gray-600 mt-2">
              This portal will allow users to submit complaints,
              track issues and share feedback.
            </p>

            <p className="mt-4 text-sm text-blue-800">
              Complaint submission and database connection
              will be activated in the next development step.
            </p>
          </div>
        </div>
      </section>

      <footer className="text-center text-gray-500 p-6">
        Public Complaints Portal
      </footer>
    </main>
  );
}
