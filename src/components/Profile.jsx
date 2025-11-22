import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../App';
import ProfileCard from './ProfileCard';
import axios from 'axios';

const Profile = () => {
  const { user, setUser } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    bio: '',
    profilePicture: ''
  });
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  // Load user data when component mounts
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        bio: user.bio || '',
        profilePicture: user.profilePicture || ''
      });
    }
  }, [user]);

  // Simple function to fetch users
  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/users');
      setUsers(response.data.users);
      setShowUsers(true);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Failed to load users');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        'http://localhost:5000/api/profile/update',
        formData,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      setUser(response.data.user);
      setIsEditing(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <div className="profile-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>User Profile</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      {isEditing ? (
        <div className="edit-profile-form">
          <h2>Edit Profile</h2>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label>Bio:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              className="form-input"
              rows="4"
            />
          </div>
          <div className="form-group">
            <label>Profile Picture URL:</label>
            <input
              type="text"
              name="profilePicture"
              value={formData.profilePicture}
              onChange={handleInputChange}
              className="form-input"
              placeholder="Enter image URL"
            />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleSave} className="submit-btn" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
            <button onClick={() => setIsEditing(false)} className="cancel-btn">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <button onClick={() => setIsEditing(true)} className="submit-btn">
              Edit Profile
            </button>
            <button onClick={fetchUsers} className="submit-btn" style={{backgroundColor: '#28a745'}}>
              {showUsers ? 'Refresh Users' : 'Show All Users'}
            </button>
            {showUsers && (
              <button onClick={() => setShowUsers(false)} className="cancel-btn">
                Hide Users
              </button>
            )}
          </div>
          
          {/* Profile Card */}
          <div className="profile-card-container">
            <ProfileCard 
              name={user?.name} 
              bio={user?.bio} 
              profilePicture={user?.profilePicture}
              showEditButton={false}
            />
          </div>

          {/* Simple Users Table */}
          {showUsers && (
            <div style={{ marginTop: '40px' }}>
              <h2>All Registered Users ({users.length})</h2>
              
              <table style={{ 
                width: '100%', 
                borderCollapse: 'collapse',
                marginTop: '20px',
                backgroundColor: 'white',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8f9fa' }}>
                    <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Name</th>
                    <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Email</th>
                    <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Role</th>
                    <th style={{ padding: '12px', border: '1px solid #ddd', textAlign: 'left' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id}>
                      <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.id}</td>
                      <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {user.profilePicture && (
                            <img 
                              src={user.profilePicture} 
                              alt={user.name}
                              style={{ 
                                width: '32px', 
                                height: '32px', 
                                borderRadius: '50%',
                                objectFit: 'cover'
                              }}
                            />
                          )}
                          <span>{user.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px', border: '1px solid #ddd' }}>{user.email}</td>
                      <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                        <span style={{ 
                          padding: '4px 8px', 
                          borderRadius: '12px', 
                          fontSize: '12px',
                          backgroundColor: user.role === 'admin' ? '#dc3545' : '#28a745',
                          color: 'white'
                        }}>
                          {user.role}
                        </span>
                      </td>
                      <td style={{ padding: '12px', border: '1px solid #ddd' }}>
                        {user.isActive ? '✅ Active' : '❌ Inactive'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {users.length === 0 && (
                <p style={{ textAlign: 'center', padding: '20px' }}>No users found.</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;