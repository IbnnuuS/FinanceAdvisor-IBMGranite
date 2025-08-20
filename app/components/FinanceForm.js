"use client";
import React, { useState } from 'react';

const initialState = {
  pemasukan: '',
  makanan: '',
  transportasi: '',
  hiburan: '',
  lain: '',
  tabungan: '',
  investasi: '',
  tujuan: '',
};

export default function FinanceForm({ onSubmit }) {
  const [form, setForm] = useState(initialState);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

return (
    <form className="p-4 border rounded bg-light" onSubmit={handleSubmit}>
        <h4>Input Data Keuangan Bulanan</h4>
        <div className="mb-3">
            <label className="fw-bold">Pemasukan (per bulan)</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="pemasukan" className="form-control" value={form.pemasukan} onChange={handleChange} required />
            </div>
        </div>
        <hr />
        <h5 className="mt-3 mb-2">Pengeluaran</h5>
        <div className="mb-2">
            <label>Makanan</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="makanan" className="form-control" value={form.makanan} onChange={handleChange} required />
            </div>
        </div>
        <div className="mb-2">
            <label>Transportasi</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="transportasi" className="form-control" value={form.transportasi} onChange={handleChange} required />
            </div>
        </div>
        <div className="mb-2">
            <label>Hiburan</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="hiburan" className="form-control" value={form.hiburan} onChange={handleChange} required />
            </div>
        </div>
        <div className="mb-2">
            <label>Lain-lain</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="lain" className="form-control" value={form.lain} onChange={handleChange} required />
            </div>
        </div>
        <hr />
        <h5 className="mt-3 mb-2">Tabungan & Investasi</h5>
        <div className="mb-2">
            <label>Total Tabungan</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="tabungan" className="form-control" value={form.tabungan} onChange={handleChange} required />
            </div>
        </div>
        <div className="mb-2">
            <label>Investasi</label>
            <div className="input-group">
                <span className="input-group-text">Rp.</span>
                <input type="number" name="investasi" className="form-control" value={form.investasi} onChange={handleChange} />
            </div>
        </div>
        <div className="mb-2">
            <label>Tujuan Finansial (opsional)</label>
            <input type="text" name="tujuan" className="form-control" value={form.tujuan} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary mt-2">Analyze / Generate Insight</button>
    </form>
);
}
