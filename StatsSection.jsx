import React, { useState, useEffect } from 'react';
import axios from 'axios';

function StatsSection() {
  const [stats, setStats] = useState({ 
    totalVehicles: 0, 
    totalApplications: 0, 
    totalBlogs: 0 
  });

  useEffect(() => {
    // Backend se data lene ke liye
    axios.get('http://localhost:8080/api/stats/overview')
      .then(res => setStats(res.data))
      .catch(err => console.error("Stats fetch error:", err));
  }, []);

  return (
    <div className="bg-primary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          
          <div>
            <h3 className="text-4xl font-bold">{stats.totalVehicles}</h3>
            <p className="text-lg opacity-80">Vehicles Available</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">{stats.totalApplications}</h3>
            <p className="text-lg opacity-80">Applications Received</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold">{stats.totalBlogs}</h3>
            <p className="text-lg opacity-80">Expert Articles</p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default StatsSection;