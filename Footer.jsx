function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-xl mb-4">AutoLeaseHub</h3>
            <p className="text-sm">India's leading vehicle leasing and financing platform</p>
            <p className="text-sm mt-2">Corporate Office: Gurgaon, Haryana - 122001</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/vehicles" className="hover:text-primary">Available Vehicles</a></li>
              <li><a href="/leasing" className="hover:text-primary">Leasing Plans</a></li>
              <li><a href="/financing" className="hover:text-primary">Financing Options</a></li>
              <li><a href="/calculators" className="hover:text-primary">EMI Calculator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/contact" className="hover:text-primary">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary">FAQ</a></li>
              <li><a href="#" className="hover:text-primary">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3">Contact Info</h4>
            <ul className="space-y-2 text-sm">
              <li>📞 +91 7000716018</li>
              <li>✉️ support@autoleasehub.com</li>
              <li>🕐 Mon-Sat: 9AM - 7PM</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm">
          <p>&copy; 2024 AutoLeaseHub. All rights reserved. | Vehicle Leasing & Financing Platform</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer