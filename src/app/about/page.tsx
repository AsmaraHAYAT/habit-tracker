export default function About() {
  return (
    <div className="max-w-3xl mx-auto p-8 text-center">
      <h2 className="text-3xl font-semibold text-green-600 mb-4">About This App</h2>
      <p className="text-gray-700 leading-relaxed">
        Positive Habit Tracker helps you build consistency by tracking your small daily actions.
        Whether it’s meditation, exercise, or gratitude journaling — each step counts toward a
        better you.
      </p>
      <img
        src="/healthy.jpg"
        alt="Healthy lifestyle"
        className="rounded-2xl shadow-lg w-full h-72 object-cover mt-6"
      />
    </div>
  );
}
