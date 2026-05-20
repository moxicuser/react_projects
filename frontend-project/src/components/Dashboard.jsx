import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const features = [
    { title: 'Farmer', description: 'Register member farmers and their cooperative membership details.', path: '/dashboard/farmer' },
    { title: 'Cooperative', description: 'Add cooperative profiles with crop price and handling fee details.', path: '/dashboard/cooperative' },
    { title: 'Delivery', description: 'Record, retrieve, update, and delete farmer crop deliveries.', path: '/dashboard/delivery' },
    { title: 'Reports', description: 'Generate the monthly farmer payment report by crop and delivery date.', path: '/dashboard/reports' },
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Cooperative Crop Sales Management System</h1>
          <p className="mt-2 text-slate-600">Tuzamurane Farmers Cooperative delivery and payment management.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <button
              key={feature.title}
              onClick={() => navigate(feature.path)}
              className="rounded-lg border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
            >
              <h2 className="text-xl font-bold text-emerald-900">{feature.title}</h2>
              <p className="mt-3 min-h-16 text-sm leading-6 text-slate-600">{feature.description}</p>
              <span className="mt-6 inline-block text-sm font-semibold text-emerald-700">Open {feature.title}</span>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
