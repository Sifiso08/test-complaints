"use client";

import { useState } from "react";

export default function Home() {
  const [category, setCategory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const categories = [
    {
      name: "Movies",
      icon: "🎬",
      description: "Complaints about cinemas, films and movie services.",
    },
    {
      name: "Banks",
      icon: "🏦",
      description: "Complaints about banking services and transactions.",
    },
    {
      name: "Restaurants",
      icon: "🍽️",
      description: "Complaints about food, service and restaurants.",
    },
  ];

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
            {categories.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setCategory(item.name);
                  setSubmitted(false);
                }}
                className={`text-left border rounded-lg p-5 transition hover:shadow-md hover:border-blue-600 ${
                  category === item.name
                    ? "border-blue-600 bg-blue-50 ring-2 ring-blue-200"
                    : "border-gray-300"
                }`}
              >
                <h3 className="font-bold text-lg">
                  {item.icon} {item.name}
                </h3>

                <p className="text-sm text-gray-600 mt-2">
                  {item.description}
                </p>
              </button>
            ))}
          </div>

          {category && (
            <div className="mt-8 border-t pt-6">
              <h2 className="text-2xl font-bold mb-4">
                {category} Complaint Form
              </h2>

              {submitted ? (
                <div className="bg-green-50 border border-green-300 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-green-800">
                    Form completed successfully!
                  </h3>

                  <p className="mt-2 text-green-700">
                    Your complaint form has been completed.
                    Database submission will be connected
                    in the next development step.
                  </p>

                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setCategory("");
                    }}
                    className="mt-4 bg-blue-900 text-white px-5 py-2 rounded-lg hover:bg-blue-800"
                  >
                    Submit Another Complaint
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-4"
                >
                  <div>
                    <label className="block font-medium mb-1">
                      Your Full Name
                    </label>

                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 rounded-lg p-3"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">
                      Email Address
                    </label>

                    <input
                      type="email"
                      required
                      className="w-full border border-gray-300 rounded-lg p-3"
                      placeholder="Enter your email address"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">
                      Name of Business or Organisation
                    </label>

                    <input
                      type="text"
                      required
                      className="w-full border border-gray-300 rounded-lg p-3"
                      placeholder="Where did the problem occur?"
                    />
                  </div>

                  <div>
                    <label className="block font-medium mb-1">
                      Complaint Description
                    </label>

                    <textarea
                      required
                      rows={5}
                      className="w-full border border-gray-300 rounded-lg p-3"
                      placeholder="Explain what happened..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
                  >
                    Complete Complaint Form
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            <h3 className="text-xl font-semibold">
              Help us improve services
            </h3>

            <p className="text-gray-600 mt-2">
              This portal allows users to submit complaints,
              track issues and share feedback.
            </p>

            <p className="mt-4 text-sm text-blue-800">
              Database storage and complaint tracking
              will be connected in the next development step.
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