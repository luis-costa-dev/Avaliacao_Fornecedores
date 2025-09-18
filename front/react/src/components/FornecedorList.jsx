import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Link } from 'react-router-dom';

export function FornecedorList() {
  const [fornecedores, setFornecedores] = useState([]);

  const fetchFornecedores = async () => {
    const res = await api.get('/fornecedores');
    setFornecedores(res.data);
  };

  const deleteFornecedor = async (id) => {
    if (confirm('Deseja deletar este fornecedor?')) {
      await api.delete(`/fornecedores/${id}`);
      fetchFornecedores();
    }
  };

  useEffect(() => {
    fetchFornecedores();
  }, []);

  return (
    <div>
      <h2>Fornecedores</h2>
      <Link to="/new" className="btn btn-primary mb-2">Novo Fornecedor</Link>
      <table className="table">
        <thead>
          <tr>
            <th>Empresa</th>
            <th>CNPJ</th>
            <th>Contato</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {fornecedores.map(f => (
            <tr key={f.id}>
              <td>{f.company_name}</td>
              <td>{f.cnpj}</td>
              <td>{f.contact_name}</td>
              <td>{f.contact_email}</td>
              <td>
                <Link to={`/edit/${f.id}`} className="btn btn-sm btn-warning me-2">Editar</Link>
                <button onClick={() => deleteFornecedor(f.id)} className="btn btn-sm btn-danger">Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
