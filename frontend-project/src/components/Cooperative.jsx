import React, { useEffect, useState } from 'react';
import { cooperativeService } from '../services/api';

const emptyForm = {
  cooperativeCode: '',
  cooperativeName: '',
  district: '',
  chairperson: '',
  pricePerKg: '',
  handlingFee: '',
};

const Cooperative = () => {
  const [cooperatives, setCooperatives] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchCooperatives = async () => {
    try {
      const response = await cooperativeService.getAll();
      setCooperatives(response.data);
    } catch (err) {
      setError('Failed to load cooperatives');
    }
  };

  useEffect(() => {
    fetchCooperatives();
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
      await cooperativeService.create(formData);
      setStatus('Cooperative added successfully');
      setFormData(emptyForm);
      fetchCooperatives();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add cooperative');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Cooperative Management</h1>

        <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">Add Cooperative</h2>
            {error && <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            {status && <div className="mb-4 rounded bg-emerald-50 p-3 text-sm text-emerald-700">{status}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <input name="cooperativeCode" value={formData.cooperativeCode} onChange={handleChange} required placeholder="Code e.g. TZM" maxLength="10" className="w-full rounded-md border border-slate-300 px-3 py-2 uppercase" />
              <input name="cooperativeName" value={formData.cooperativeName} onChange={handleChange} required placeholder="Cooperative name" className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <input name="district" value={formData.district} onChange={handleChange} required placeholder="District" className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <input name="chairperson" value={formData.chairperson} onChange={handleChange} required placeholder="Chairperson" className="w-full rounded-md border border-slate-300 px-3 py-2" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input type="number" name="pricePerKg" value={formData.pricePerKg} onChange={handleChange} required placeholder="Price/Kg" className="rounded-md border border-slate-300 px-3 py-2" />
                <input type="number" name="handlingFee" value={formData.handlingFee} onChange={handleChange} required placeholder="Handling fee" className="rounded-md border border-slate-300 px-3 py-2" />
              </div>
              <button disabled={loading} className="w-full rounded-md bg-emerald-700 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400">
                {loading ? 'Saving...' : 'Save Cooperative'}
              </button>
            </form>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">Cooperatives</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {cooperatives.map((cooperative) => (
                <article key={cooperative.cooperativeCode} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-slate-900">{cooperative.cooperativeName}</h3>
                      <p className="text-sm text-slate-500">{cooperative.cooperativeCode} | {cooperative.district}</p>
                    </div>
                    <span className="rounded bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-800">{cooperative.pricePerKg} RWF/Kg</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">Chairperson: {cooperative.chairperson}</p>
                  <p className="text-sm text-slate-600">Handling fee: {cooperative.handlingFee} RWF</p>
                </article>
              ))}
              {cooperatives.length === 0 && <p className="text-slate-500">No cooperatives recorded</p>}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default Cooperative;
