const Dashboard = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">User Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Continue Watching</h2>
          <p className="text-gray-400">Pick up where you left off.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Your Watchlist</h2>
          <p className="text-gray-400">Movies you've saved for later.</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold mb-2">Recommendations</h2>
          <p className="text-gray-400">Based on your viewing history.</p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
