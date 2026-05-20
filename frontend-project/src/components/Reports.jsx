import React, { useEffect, useMemo, useState } from 'react';
import { deliveryService } from '../services/api';

const Reports = () => {
  const [report, setReport] = useState([]);
  const [month, setMonth] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchReport = async (selectedMonth = '') => {
    setLoading(true);
    setError('');
    try {
      const response = await deliveryService.getReport(selectedMonth);
      setReport(response.data);
    } catch (err) {
      setError('Failed to generate monthly payment report');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const totals = useMemo(() => {
    return report.reduce(
      (summary, item) => ({
        rows: summary.rows + 1,
        weight: summary.weight + Number(item.totalWeight || 0),
        amount: summary.amount + Number(item.totalAmount || 0),
      }),
      { rows: 0, weight: 0, amount: 0 }
    );
  }, [report]);

  const handleMonthChange = (event) => {
    const value = event.target.value;
    setMonth(value);
    fetchReport(value);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Monthly Farmer Payment Report</h1>
            <p className="mt-2 text-slate-600">FirstName, LastName, CropType, TotalWeight, TotalAmount and DeliveryDate.</p>
          </div>
          <div className="no-print flex flex-wrap gap-3">
            <input type="month" value={month} onChange={handleMonthChange} className="rounded-md border border-slate-300 px-3 py-2" />
            <button onClick={() => { setMonth(''); fetchReport(); }} className="rounded-md bg-slate-600 px-4 py-2 font-semibold text-white hover:bg-slate-700">
              Clear
            </button>
            <button onClick={handlePrint} className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white hover:bg-emerald-800">
              Print Report
            </button>
          </div>
        </div>

        {error && <div className="mb-4 rounded bg-red-50 p-3 text-sm text-red-700">{error}</div>}

        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Report Rows</p>
            <p className="mt-2 text-3xl font-bold text-emerald-800">{totals.rows}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Weight</p>
            <p className="mt-2 text-3xl font-bold text-emerald-800">{totals.weight.toLocaleString()} Kg</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Total Amount</p>
            <p className="mt-2 text-3xl font-bold text-emerald-800">{totals.amount.toLocaleString()} RWF</p>
          </div>
        </div>

        <section className="print-area rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4 hidden print:block">
            <h2 className="text-xl font-bold text-slate-900">Cooperative Crop Sales Management System</h2>
            <p className="text-sm text-slate-600">Monthly Farmer Payment Report {month ? `- ${month}` : ''}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-3 py-2 text-left">FirstName</th>
                  <th className="px-3 py-2 text-left">LastName</th>
                  <th className="px-3 py-2 text-left">CropType</th>
                  <th className="px-3 py-2 text-left">TotalWeight (kg)</th>
                  <th className="px-3 py-2 text-left">TotalAmount (RWF)</th>
                  <th className="px-3 py-2 text-left">DeliveryDate</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="px-3 py-6 text-center text-slate-500">Loading...</td></tr>
                ) : report.length === 0 ? (
                  <tr><td colSpan="6" className="px-3 py-6 text-center text-slate-500">No report data available</td></tr>
                ) : (
                  report.map((item, index) => (
                    <tr key={`${item.firstName}-${item.lastName}-${item.cropType}-${item.deliveryDate}-${index}`} className="border-b border-slate-100">
                      <td className="px-3 py-2">{item.firstName}</td>
                      <td className="px-3 py-2">{item.lastName}</td>
                      <td className="px-3 py-2">{item.cropType}</td>
                      <td className="px-3 py-2">{Number(item.totalWeight).toLocaleString()}</td>
                      <td className="px-3 py-2 font-semibold text-emerald-800">{Number(item.totalAmount).toLocaleString()}</td>
                      <td className="px-3 py-2">{String(item.deliveryDate).slice(0, 10)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Reports;
