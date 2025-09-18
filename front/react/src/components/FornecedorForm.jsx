import { useState, useEffect } from 'react';

export function FornecedorForm({ onSubmit, initialData = {} }) {
  const [form, setForm] = useState({
    company_name: '',
    cnpj: '',
    contact_name: '',
    contact_email: '',
    ...initialData,
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-2">
        <label>Empresa</label>
        <input name="company_name" className="form-control" value={form.company_name} onChange={handleChange} />
      </div>
      <div className="mb-2">
        <label>CNPJ</label>
        <input name="cnpj" className="form-control" value={form.cnpj} onChange={handleChange} />
      </div>
      <div className="mb-2">
        <label>Nome do Contato</label>
        <input name="contact_name" className="form-control" value={form.contact_name} onChange={handleChange} />
      </div>
      <div className="mb-2">
        <label>Email do Contato</label>
        <input name="contact_email" className="form-control" value={form.contact_email} onChange={handleChange} />
      </div>
      <button className="btn btn-success">Salvar</button>
    </form>
  );
}
