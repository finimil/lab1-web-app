import React, { useState, useEffect } from 'react';
import { getPosts, createPost, updatePost, deletePost } from '../api/api';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [newPostTitle, setNewPostTitle] = useState('');

  // GET запрос - получение постов
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await getPosts();
      setPosts(response.data.slice(0, 10)); // Берём первые 10 постов
    } catch (err) {
      setError('Ошибка загрузки данных');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Загружаем посты при первом рендере
  useEffect(() => {
    fetchPosts();
  }, []);

  // POST запрос - создание нового поста
  const handleAddPost = async () => {
    if (!newPostTitle.trim()) return;
    
    try {
      const newPost = {
        title: newPostTitle,
        body: 'Содержимое поста',
        userId: 1
      };
      const response = await createPost(newPost);
      setPosts([response.data, ...posts]);
      setNewPostTitle('');
    } catch (err) {
      setError('Ошибка создания поста');
      console.error(err);
    }
  };

  // DELETE запрос - удаление поста
  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts(posts.filter(post => post.id !== id));
    } catch (err) {
      setError('Ошибка удаления поста');
      console.error(err);
    }
  };

  // PUT запрос - обновление поста
  const handleUpdate = async (id) => {
    try {
      const updatedPost = {
        id,
        title: 'Обновлённый заголовок',
        body: 'Обновлённое содержимое',
        userId: 1
      };
      await updatePost(id, updatedPost);
      setPosts(posts.map(post => 
        post.id === id ? { ...post, title: 'Обновлённый заголовок' } : post
      ));
    } catch (err) {
      setError('Ошибка обновления поста');
      console.error(err);
    }
  };

  if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red' }}>{error}</div>;

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Список постов</h1>
      
      {/* Форма добавления нового поста */}
      <div style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
        <h3>Добавить новый пост</h3>
        <input
          type="text"
          value={newPostTitle}
          onChange={(e) => setNewPostTitle(e.target.value)}
          placeholder="Введите заголовок поста"
          style={{ padding: '8px', width: '300px', marginRight: '10px' }}
        />
        <button 
          onClick={handleAddPost}
          style={{ padding: '8px 16px', cursor: 'pointer' }}
        >
          Добавить
        </button>
      </div>

      {/* Список постов */}
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {posts.map(post => (
          <li 
            key={post.id} 
            style={{ 
              padding: '15px', 
              marginBottom: '10px', 
              border: '1px solid #ccc',
              borderRadius: '5px',
              backgroundColor: '#f9f9f9'
            }}
          >
            <strong>#{post.id} - {post.title}</strong>
            <div style={{ marginTop: '10px' }}>
              <button 
                onClick={() => handleUpdate(post.id)}
                style={{ marginRight: '10px', padding: '5px 10px' }}
              >
                Редактировать
              </button>
              <button 
                onClick={() => handleDelete(post.id)}
                style={{ padding: '5px 10px', backgroundColor: '#ff4444', color: 'white', border: 'none' }}
              >
                Удалить
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Posts;