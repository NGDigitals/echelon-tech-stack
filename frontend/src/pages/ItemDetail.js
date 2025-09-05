import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/items/${id}`)
      .then((res) => {
        return res.ok ? res.json() : Promise.reject(res)
      })
      .then(json => {
        setItem(json);
      })
      .catch((err) => {
        navigate('/')
      });
  }, [id, navigate]);

  if (!item) return <p className='loading'>Loading...</p>;

  return (
    <div className='item-detail' data-testid="item-detail">
      <h2>{item.name}</h2>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Price:</strong> ${item.price}</p>
    </div>
  );
}

export default ItemDetail;