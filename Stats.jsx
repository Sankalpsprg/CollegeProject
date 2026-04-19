import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Stats = () => {
  // 1. Pehle stats zero rakhenge
  const [stats, setStats] = useState({ 
    totalVehicles: 0, 
    totalApplications: 0, 
    totalBlogs: 0 
  });

  // 2. Backend se asli numbers mangwayenge
  useEffect(() => {
    axios.get('http://localhost:8080/api/stats/overview')
      .then(res => {
        setStats(res.data); // Backend se jo HashMap aaya wo yahan set ho jayega
      })
      .catch(err => console.log("Stats load nahi huye: ", err));
  }, []);

  return (
    <div className="bg-blue-600 text-white py-10 my-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        
        {/* Card 1: Total Vehicles */}
        <div className="p-4">
          <h3 className="text-5xl font-extrabold">{stats.totalVehicles}</h3>
          <p className="text-xl mt-2 font-medium">Vehicles in Fleet</p>
        </div>

        {/* Card 2: Total Applications (Leads) */}
        <div className="p-4 border-l border-r border-blue-400">
          <h3 className="text-5xl font-extrabold">{stats.totalApplications}</h3>
          <p className="text-xl mt-2 font-medium">Happy Customers</p>
        </div>

        {/* Card 3: Total Blogs */}
        <div className="p-4">
          <h3 className="text-5xl font-extrabold">{stats.totalBlogs}</h3>
          <p className="text-xl mt-2 font-medium">Financial Guides</p>
        </div>

      </div>
    </div>
  );
};

export default Stats; 