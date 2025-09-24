import './App.css'
import React, { useState, useEffect } from 'react';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

const UserSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      if (query.trim().length === 0) {
        setUsers([]);
        return;
      }

      setLoading(true);
      setErrorMsg('');

      try {
        const response = await fetch(`https://dummyjson.com/users/search?q=${query}`);
        if (!response.ok) throw new Error('Erro ao buscar usuários');

        const data = await response.json();
        setUsers(data.users || []);
      } catch (error: unknown) {
        if (error instanceof Error) {
          setErrorMsg(error.message);
        } else {
          setErrorMsg('Erro inesperado');
        }
      } finally {
        setLoading(false);
      }
    };

    const delay = setTimeout(fetchUsers, 500); // debounce de 500ms
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="search-container">
      <h2>Buscar Usuários</h2>
      <input
        type="text"
        placeholder="Digite um nome..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Buscando...</p>}
      {errorMsg && <p className="error">{errorMsg}</p>}

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <img src={user.image} alt={`${user.firstName} ${user.lastName}`} />
            <div>
              <strong>{user.firstName} {user.lastName}</strong>
              <p>{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserSearch;
