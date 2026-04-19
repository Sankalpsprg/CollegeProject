import { useState, useEffect } from 'react';
import axios from 'axios';

function FeaturedVehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
   
    axios.get('http://localhost:8080/api/vehicles')
      .then(res => {
        setVehicles(res.data);
      })
      .catch(err => {
        console.error("Backend connect nahi ho pa raha: ", err);
      });
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Featured Vehicles</h2>
          <button className="text-primary font-semibold hover:underline">View All →</button>
        </div>
        <p className="text-gray-600 mb-8">Most popular vehicles with special leasing offers</p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="bg-white rounded-lg p-6 hover:shadow-lg transition">
              <div className="text-6xl mb-4">{vehicle.image}</div>
              <h3 className="text-xl font-bold mb-1">{vehicle.name}</h3>
              <p className="text-gray-600 text-sm mb-3">{vehicle.type}</p>
              <div className="flex justify-between items-center mb-4">
                <span className="text-2xl font-bold text-primary">{vehicle.price}</span>
                <span className="text-sm text-gray-600">{vehicle.emi}</span>
              </div>
              <button className="w-full bg-primary text-white py-2 rounded-md hover:bg-primary-dark transition">
                Lease Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedVehicles;