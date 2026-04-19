import { Shield, Clock, ThumbsUp, Headphones, FileCheck, Gift } from 'lucide-react'

const benefits = [
  { icon: Shield, title: "Insurance Included", desc: "Comprehensive coverage for all leased vehicles" },
  { icon: Clock, title: "Quick Delivery", desc: "Get your vehicle within 48 hours of approval" },
  { icon: ThumbsUp, title: "No Hidden Charges", desc: "Transparent pricing with zero processing fee" },
  { icon: Headphones, title: "24/7 Support", desc: "Round-the-clock customer assistance" },
  { icon: FileCheck, title: "Minimal Paperwork", desc: "100% digital KYC process" },
  { icon: Gift, title: "Free Annual Service", desc: "Complimentary maintenance package" }
]

function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Why Choose AutoLeaseHub?</h2>
          <p className="text-gray-600 text-lg">India's most trusted vehicle leasing platform</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="text-center group">
              <div className="bg-red-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition">
                <benefit.icon className="text-primary group-hover:text-white transition" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs