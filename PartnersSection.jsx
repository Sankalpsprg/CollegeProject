const partners = ["Maruti Suzuki", "Hyundai", "Tata Motors", "Mahindra", "Honda", "Toyota", "Kia", "Royal Enfield"]
const financialPartners = ["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Bajaj Finance"]

function PartnersSection() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-center mb-8">Our Automotive Partners</h2>
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {partners.map((partner, idx) => (
            <div key={idx} className="text-gray-700 font-medium text-lg">{partner}</div>
          ))}
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-8">Financing Partners</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {financialPartners.map((partner, idx) => (
            <div key={idx} className="text-primary font-bold text-xl">{partner}</div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default PartnersSection