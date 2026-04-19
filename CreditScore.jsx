function CreditScore() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Check Your Credit Score for Free</h2>
        <p className="text-lg mb-4">Better credit score = Better lease terms & lower interest rates</p>
        <button className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition mb-4">
          Check Now
        </button>
        <p className="text-sm opacity-90">Rest assured, your credit score won't be impacted.</p>
        
        <div className="mt-8 inline-block bg-white/10 rounded-lg px-6 py-3">
          <span className="text-2xl font-bold">Your Score</span>
          <span className="text-3xl font-bold ml-2">765</span>
          <p className="text-sm mt-1">Good rating</p>
        </div>
      </div>
    </section>
  )
}

export default CreditScore