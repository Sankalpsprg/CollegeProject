import { Car, Truck, Bike, Settings, Shield, Wrench } from 'lucide-react'

const leasingOptions = [
  {
    icon: Car,
    title: "Personal Vehicle Lease",
    description: "Lease cars, SUVs, and luxury vehicles",
    features: ["EMI starting at ₹9,999/month", "Free maintenance included", "24/7 roadside assistance", "Option to buy at end"],
    popular: true
  },
  {
    icon: Truck,
    title: "Commercial Fleet Lease",
    description: "For businesses and fleet operators",
    features: ["Bulk discounts available", "Customizable terms", "Insurance included", "Free vehicle branding"],
    popular: false
  },
  {
    icon: Bike,
    title: "Two-Wheeler Lease",
    description: "Bikes & scooters for daily commute",
    features: ["EMI starting at ₹2,999/month", "Helmet included", "Free servicing for 1 year", "Easy return policy"],
    popular: false
  },
  {
    icon: Settings,
    title: "EV Vehicle Lease",
    description: "Eco-friendly electric vehicles",
    features: ["Subsidized interest rates", "Free charging station", "Battery warranty included", "Tax benefits available"],
    popular: true
  }
]

function LeasingOptions() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Vehicle Leasing Options</h2>
          <p className="text-gray-600 text-lg">Choose from our wide range of leasing plans</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {leasingOptions.map((option, idx) => (
            <div key={idx} className={`bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition relative ${option.popular ? 'border-2 border-primary' : ''}`}>
              {option.popular && (
                <span className="absolute top-0 right-0 bg-primary text-white px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm">
                  Popular
                </span>
              )}
              <option.icon className="text-primary mb-4" size={40} />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{option.title}</h3>
              <p className="text-gray-600 mb-4">{option.description}</p>
              <ul className="space-y-2 mb-6">
                {option.features.map((feature, i) => (
                  <li key={i} className="text-gray-700 text-sm flex items-center">
                    <span className="text-primary mr-2">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-dark transition">
                Get Quote
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LeasingOptions