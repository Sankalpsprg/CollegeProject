import { useState, useEffect } from 'react';
import axios from 'axios';
import { Car } from 'lucide-react'; // Icon import

function LoanProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Backend se 'LOAN' type ke plans fetch kar rahe hain
    axios.get('http://localhost:8080/api/plans/LOAN')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition">
              <Car className="text-primary mb-2" size={32} />
              <h3 className="text-2xl font-bold text-gray-900">{product.title}</h3>
              <p className="text-primary font-bold text-xl mt-2">{product.rate} p.a.</p>
              <p className="text-gray-600 mb-4">{product.tenure}</p>
              <button className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-dark transition">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default LoanProducts;