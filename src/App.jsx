import React, { useState, useEffect } from 'react';
// 1. Eliminamos 'orderBy' y 'query' de las importaciones por ahora.
import { db } from './firebase';
import { collection, addDoc, serverTimestamp, onSnapshot } from 'firebase/firestore';

function App() {
  const [entry, setEntry] = useState('');
  const [stars, setStars] = useState([]);

  useEffect(() => {
    // 2. Simplificamos la consulta. Ya no usamos query() ni orderBy().
    // Simplemente escuchamos directamente a la colección.
    const unsubscribe = onSnapshot(collection(db, 'stars'), (querySnapshot) => {
      const starsArray = [];
      querySnapshot.forEach((doc) => {
        starsArray.push({ ...doc.data(), id: doc.id });
      });
      // 3. Para compensar, ordenaremos las estrellas aquí, en el código, no en la base de datos.
      // Esto no es tan eficiente para bases de datos enormes, pero es perfecto para nuestro caso.
      starsArray.sort((a, b) => b.createdAt?.toDate() - a.createdAt?.toDate());
      setStars(starsArray);
    });

    return () => unsubscribe();
  }, []);

  const handleCreateStar = async () => {
    if (entry.trim() === '') return;

    try {
      await addDoc(collection(db, 'stars'), {
        thought: entry,
        createdAt: serverTimestamp()
      });
      console.log("¡Estrella guardada en Firestore!");
      setEntry('');
    } catch (error) {
      console.error("Error al guardar la estrella: ", error);
    }
  };

  return (
    <div style={{
      backgroundColor: '#0b1a2f',
      color: '#f0f4f8',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100vh',
      padding: '2rem',
      fontFamily: 'sans-serif',
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Cosmos Interior</h1>
      
      <div style={{
        width: '100%',
        maxWidth: '600px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '3rem'
      }}>
        <textarea 
          style={{
            width: '100%',
            height: '100px',
            backgroundColor: '#1c2a4f',
            color: '#f0f4f8',
            border: '1px solid #3a4a7f',
            borderRadius: '8px',
            padding: '10px',
            fontSize: '1rem',
            marginBottom: '1rem'
          }}
          placeholder="Escribe un pensamiento para crear una estrella..."
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
        />
        <button 
          style={{
            padding: '10px 20px',
            backgroundColor: '#3a4a7f',
            color: '#f0f4f8',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            alignSelf: 'flex-end'
          }}
          onClick={handleCreateStar}
        >
          Crear Estrella
        </button>
      </div>
      
      <div style={{
        width: '100%',
        maxWidth: '600px'
      }}>
        {stars.map(star => (
          <div key={star.id} style={{
            backgroundColor: '#1c2a4f',
            border: '1px solid #3a4a7f',
            borderRadius: '8px',
            padding: '1rem 1.5rem',
            marginBottom: '1rem',
            wordWrap: 'break-word'
          }}>
            <p style={{ margin: 0, fontSize: '1.1rem' }}>{star.thought}</p>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.8rem', color: '#a0c0e0', textAlign: 'right' }}>
              {star.createdAt ? new Date(star.createdAt.toDate()).toLocaleString() : 'Creando...'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
