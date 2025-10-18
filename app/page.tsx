export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-sky-100 to-sky-300 text-gray-800">
      <h1 className="text-5xl font-bold mb-6">Explore the World with Us 🌍</h1>
      <p className="text-lg text-center max-w-md">
        Discover stunning destinations, travel tips, and experiences that inspire your next adventure.
      </p>
      <button className="mt-8 bg-sky-600 text-white px-5 py-3 rounded-xl hover:bg-sky-700 transition">
        Start Exploring
      </button>
    </main>
  )
}
