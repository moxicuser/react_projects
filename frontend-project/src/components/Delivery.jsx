import React, { useEffect, useMemo, useState } from 'react';
import { cooperativeService, deliveryService, farmerService } from '../services/api';

const emptyForm = {
  farmerID: '',
  cooperativeCode: '',
  cropType: 'Maize',
  weightKg: '',
  pricePerKg: '',
  deliveryDate: '',
};

const Delivery = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [cooperatives, setCooperatives] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedCooperative = useMemo(
    () => cooperatives.find((cooperative) => cooperative.cooperativeCode === formData.cooperativeCode),
    [cooperatives, formData.cooperativeCode]
  );

  const totalAmount = Number(formData.weightKg || 0) * Number(formData.pricePerKg || 0);

  const fetchData = async () => {
    try {
      const [deliveryRes, farmerRes, cooperativeRes] = await Promise.all([
        deliveryService.getAll(),
        farmerService.getAll(),
        cooperativeService.getAll(),
      ]);
      setDeliveries(deliveryRes.data);
      setFarmers(farmerRes.data);
      setCooperatives(cooperativeRes.data);
    } catch (err) {
      setError('Failed to load delivery data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      const next = { ...prev, [name]: value };
      if (name === 'farmerID') {
        const farmer = farmers.find((item) => String(item.farmerID) === String(value));
        if (farmer) {
          const cooperative = cooperatives.find((item) => item.cooperativeCode === farmer.cooperativeCode);
          next.cooperativeCode = farmer.cooperativeCode;
          next.pricePerKg = cooperative?.pricePerKg || '';
        }
      }
      if (name === 'cooperativeCode') {
        const cooperative = cooperatives.find((item) => item.cooperativeCode === value);
        next.pricePerKg = cooperative?.pricePerKg || '';
      }
      return next;
    });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');

    try {
      if (editingId) {
        await deliveryService.update(editingId, formData);
        setStatus('Delivery updated successfully');
      } else {
        await deliveryService.create(formData);
        setStatus('Delivery recorded successfully');
      }
      resetForm();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save delivery');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (delivery) => {
    setEditingId(delivery.deliveryID);
    setFormData({
      farmerID: delivery.farmerID,
      cooperativeCode: delivery.cooperativeCode,
      cropType: delivery.cropType,
      weightKg: delivery.weightKg,
      pricePerKg: delivery.pricePerKg,
      deliveryDate: String(delivery.deliveryDate).slice(0, 10),
    });
  };

  const handleDelete = async (deliveryID) => {
    if (!window.confirm('Delete this delivery record?')) return;
    setError('');
    setStatus('');

    try {
      await deliveryService.delete(deliveryID);
      setStatus('Delivery deleted successfully');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete delivery');
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-6 text-3xl font-bold text-slate-900">Delivery Management</h1>

        <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">{editingId ? 'Update Delivery' : 'Record Delivery'}</h2>
            {error && <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            {status && <div className="mb-4 rounded bg-emerald-50 p-3 text-sm text-emerald-700">{status}</div>}

            <form onSubmit={handleSubmit} className="space-y-4">
              <select name="farmerID" value={formData.farmerID} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2">
                <option value="">Select farmer</option>
                {farmers.map((farmer) => (
                  <option key={farmer.farmerID} value={farmer.farmerID}>
                    {farmer.farmerID} - {farmer.firstName} {farmer.lastName}
                  </option>
                ))}
              </select>

              <select name="cooperativeCode" value={formData.cooperativeCode} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2">
                <option value="">Select cooperative</option>
                {cooperatives.map((cooperative) => (
                  <option key={cooperative.cooperativeCode} value={cooperative.cooperativeCode}>
                    {cooperative.cooperativeCode} - {cooperative.cooperativeName}
                  </option>
                ))}
              </select>

              <select name="cropType" value={formData.cropType} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2">
                <option>Maize</option>
                <option>Beans</option>
                <option>Irish Potatoes</option>
              </select>

              <div className="grid gap-4 sm:grid-cols-2">
                <input type="number" step="0.01" name="weightKg" value={formData.weightKg} onChange={handleChange} required placeholder="Weight Kg" className="rounded-md border border-slate-300 px-3 py-2" />
                <input type="number" step="0.01" name="pricePerKg" value={formData.pricePerKg} onChange={handleChange} required placeholder="Price/Kg" className="rounded-md border border-slate-300 px-3 py-2" />
              </div>

              <input type="date" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} required className="w-full rounded-md border border-slate-300 px-3 py-2" />

              <div className="rounded-md bg-slate-100 p-3 text-sm text-slate-700">
                <p>Handling fee: {selectedCooperative?.handlingFee || 0} RWF</p>
                <p className="font-bold text-emerald-900">Total amount: {totalAmount.toLocaleString()} RWF</p>
              </div>

              <div className="flex gap-3">
                <button disabled={loading} className="flex-1 rounded-md bg-emerald-700 py-2 font-semibold text-white hover:bg-emerald-800 disabled:bg-slate-400">
                  {loading ? 'Saving...' : editingId ? 'Update' : 'Record'}
                </button>
                {editingId && (
                  <button type="button" onClick={resetForm} className="flex-1 rounded-md bg-slate-500 py-2 font-semibold text-white hover:bg-slate-600">
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 text-lg font-bold text-emerald-900">Deliveries</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="px-3 py-2 text-left">ID</th>
                    <th className="px-3 py-2 text-left">Farmer</th>
                    <th className="px-3 py-2 text-left">Crop</th>
                    <th className="px-3 py-2 text-left">Weight</th>
                    <th className="px-3 py-2 text-left">Amount</th>
                    <th className="px-3 py-2 text-left">Date</th>
                    <th className="px-3 py-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveries.map((delivery) => (
                    <tr key={delivery.deliveryID} className="border-b border-slate-100">
                      <td className="px-3 py-2">{delivery.deliveryID}</td>
                      <td className="px-3 py-2 font-medium">{delivery.firstName} {delivery.lastName}</td>
                      <td className="px-3 py-2">{delivery.cropType}</td>
                      <td className="px-3 py-2">{delivery.weightKg} Kg</td>
                      <td className="px-3 py-2">{Number(delivery.totalAmount).toLocaleString()} RWF</td>
                      <td className="px-3 py-2">{String(delivery.deliveryDate).slice(0, 10)}</td>
                      <td className="px-3 py-2">
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(delivery)} className="rounded bg-amber-500 px-2 py-1 text-xs font-semibold text-white">Edit</button>
                          <button onClick={() => handleDelete(delivery.deliveryID)} className="rounded bg-red-600 px-2 py-1 text-xs font-semibold text-white">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {deliveries.length === 0 && (
                    <tr><td colSpan="7" className="px-3 py-6 text-center text-slate-500">No deliveries recorded</td></tr>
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

export default Delivery;
