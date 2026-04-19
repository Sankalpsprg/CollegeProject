import { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign } from 'lucide-react';

function FinancingOptions() {
  const [plans, setPlans] = useState([]);

  useEffect(() => {
    // API call for 'LOAN' type plans
    axios.get('http://localhost:8080/api/plans/LOAN')
      .then(res => setPlans(res.data))
      .catch(err => console.error("Plan fetch error: ", err));
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Vehicle Financing Options</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((option) => (
            <div key={option.id} className="bg-gray-50 rounded-lg p-6 text-center hover:shadow-md transition">
              <DollarSign className="text-primary mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-2">{option.title}</h3>
              <div className="space-y-2 mt-4">
                <p className="text-2xl font-bold text-primary">{option.rate}</p>
                <p className="text-sm text-gray-600">Interest Rate</p>
                <p className="text-sm font-semibold">{option.tenure}</p>
                <p className="text-sm text-gray-600">{option.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default FinancingOptions;