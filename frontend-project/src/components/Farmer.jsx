import React, { useEffect, useState } from 'react';
import { cooperativeService, farmerService } from '../services/api';

const emptyForm = {
  firstName: '',
  lastName: '',
  telephone: '',
  village: '',
  membershipDate: '',
  cooperativeCode: '',
};

const Farmer = () => {
  const [farmers, setFarmers] = useState([]);
  const [cooperatives, setCooperatives] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [farmerRes, cooperativeRes] = await Promise.all([
        farmerService.getAll(),
        cooperativeService.getAll(),
      ]);
      setFarmers(farmerRes.data);
      setCooperatives(cooperativeRes.data);
    } catch (err) {
      setError('Failed to load farmer data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');

    try {
      await farmerService.create(formData);
      setStatus('Farmer added successfully');
      setFormData(emptyForm);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add farmer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Farmer Management</h1>

        <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">Add Farmer</h2>
            {error && <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            {status && <div className="mb-4 rounded bg-emerald-50 p-3 text-sm text-emerald-700">{status}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="First name" className="rounded-md border border-slate-300 px-3 py-2" />
                <input name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="Last name" className="rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <input name="telephone" value={formData.telephone} onChange={handleChange} required placeholder="Telephone" className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <input name="village" value={formData.village} onChange={handleChange} required placeholder="Village" className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <input type="date" name="membershipDate" value={formData.membershipDate} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <select name="cooperativeCode" value={formData.cooperativeCode} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2">
                <option value="">Select cooperative</option>
                {cooperatives.map((cooperative) => (
                  <option key={cooperative.cooperativeCode} value={cooperative.cooperativeCode}>
                    {cooperative.cooperativeCode} - {cooperative.cooperativeName}
                  </option>
                ))}
              </select>
              <button disabled={loading} className="w-full rounded-md bg-emerald-700 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400">
                {loading ? 'Saving...' : 'Save Farmer'}
              </button>
            </form>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">Registered Farmers</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-3 py-2 text-left">No.</th>
                    <th className="px-3 py-2 text-left">Name</th>
                    <th className="px-3 py-2 text-left">Telephone</th>
                    <th className="px-3 py-2 text-left">Village</th>
                    <th className="px-3 py-2 text-left">Membership</th>
                    <th className="px-3 py-2 text-left">Cooperative</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map((farmer) => (
                    <tr key={farmer.farmerID} className="border-b border-slate-100">
                      <td className="px-3 py-2">{farmer.farmerID}</td>
                      <td className="px-3 py-2 font-medium">{farmer.firstName} {farmer.lastName}</td>
                      <td className="px-3 py-2">{farmer.telephone}</td>
                      <td className="px-3 py-2">{farmer.village}</td>
                      <td className="px-3 py-2">{String(farmer.membershipDate).slice(0, 10)}</td>
                      <td className="px-3 py-2">{farmer.cooperativeName}</td>
                    </tr>
                  ))}
                  {farmers.length === 0 && (
                    <tr><td colSpan="6" className="px-3 py-6 text-center text-slate-500">No farmers recorded</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Farmer;
