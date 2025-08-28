// src/pages/CreateUser.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../service/api';

function CreateUser() {
  const [name, setName] = useState('');
  const [kelas, setKelas] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // ✅ Kirim data ke API
      await registerUser(name, kelas);
      
      // ✅ Berhasil! Tampilkan pesan & kembali
      alert('✅ User berhasil ditambahkan!');
      navigate('/soal'); // Ganti ke halaman daftar
    } catch (error) {
      // ❌ Jika gagal
      alert('❌ Gagal masuk: ' + error.message);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Selamat datang</h2>
      
      <form onSubmit={handleSubmit}>
        <div style={{ margin: '10px 0' }}>
          Nama:
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            required 
          />
        </div>
        
        <div style={{ margin: '10px 0' }}>
          Kelas:
          <input 
            type="text" 
            value={kelas} 
            onChange={(e) => setKelas(e.target.value)} 
            required 
          />
        </div>
        
        <button type="submit">SIMPAN</button>
      </form>
    </div>
  );
}

export default CreateUser;