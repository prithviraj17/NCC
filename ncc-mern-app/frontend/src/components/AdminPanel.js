import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import jwt_decode from 'jwt-decode';
import { adminAPI, contentAPI, authAPI } from '../services/api';
import { hasRole } from '../services/authService';

const AdminPanel = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('content');
    const [user, setUser] = useState(null);
    const [userRole, setUserRole] = useState(null);
    const [permissions, setPermissions] = useState({});
    const [notifications, setNotifications] = useState({});
    const [contentData, setContentData] = useState({
        ncc: { title: '', content: '' }
    });
    const [members, setMembers] = useState([]);
    const [newMember, setNewMember] = useState({
        name: '',
        position: '',
        image: '',
        description: ''
    });
    // Admin management state
    const [admins, setAdmins] = useState([]);
    const [newAdmin, setNewAdmin] = useState({
        email: '',
        role: 'admin'
    });
    const [showAdminManagement, setShowAdminManagement] = useState(false);

    // Get user from token and permissions
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwt_decode(token);
                setUser(decoded);
                setUserRole(decoded.role);

                // Check if user has admin privileges to show admin management
                if (hasRole(['admin', 'superadmin'])) {
                    setShowAdminManagement(true);
                }
            } catch (error) {
                console.error('Error decoding token:', error);
                navigate('/login');
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    // Load permissions
    useEffect(() => {
        const loadPermissions = async () => {
            try {
                const response = await adminAPI.getUserPermissions();
                setPermissions(response.data);
            } catch (error) {
                console.error('Error loading permissions:', error);
            }
        };

        if (user) {
            loadPermissions();
        }
    }, [user]);

    // Load admin data
    useEffect(() => {
        const loadAdminData = async () => {
            try {
                // Load content
                const contentResponse = await contentAPI.getAllContent();
                const contentMap = {};
                contentResponse.data.forEach(item => {
                    contentMap[item.key] = { title: item.title || '', content: item.value || '' };
                });
                setContentData(contentMap);

                // Load members
                const membersResponse = await contentAPI.getContentByType('member');
                setMembers(membersResponse.data);

                // Load admins if user is admin or superadmin
                if (hasRole(['admin', 'superadmin'])) {
                    const adminsResponse = await adminAPI.getAllAdmins();
                    setAdmins(adminsResponse.data);
                }
            } catch (error) {
                console.error('Error loading admin data:', error);
            }
        };

        loadAdminData();
    }, []);

    // Load user data from API
    useEffect(() => {
        const loadUserData = async () => {
            try {
                const response = await fetch('/api/admin/data');
                const data = await response.json();

                // Set username
                document.getElementById('username').textContent = data.user.username || 'Admin';

                // Load members
                loadMembers(data.members);

                // Load content
                loadContent(data.content);

            } catch (error) {
                console.error('Error loading admin data:', error);
            }
        };

        loadUserData();
    }, []);

    // Show notification
    const showNotification = (id, message, type) => {
        setNotifications(prev => ({
            ...prev,
            [id]: { message, type }
        }));

        setTimeout(() => {
            setNotifications(prev => ({
                ...prev,
                [id]: null
            }));
        }, 3000);
    };

    // Load members function
    const loadMembers = (members) => {
        // This function is for compatibility with original HTML
        // In React, we use state to manage members
        setMembers(members);
    };

    // Load content function
    const loadContent = (content) => {
        const contentMap = {};
        content.forEach(item => {
            if (item.section === 'ncc') {
                contentMap.ncc = { title: item.title || '', content: item.content || '' };
            }
        });
        setContentData(contentMap);
    };

    // Update content
    const updateContent = async (section) => {
        const notificationId = 'nccNotification';

        const title = document.getElementById('nccTitle').value;
        const content = document.getElementById('nccContent').value;

        try {
            const response = await fetch(`/api/content/${section}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title, content })
            });

            const data = await response.json();

            if (data.success) {
                showNotification(notificationId, 'Content updated successfully!', 'success');
            } else {
                showNotification(notificationId, 'Error updating content', 'error');
            }
        } catch (error) {
            showNotification(notificationId, 'Network error', 'error');
        }
    };

    // Add member
    const addMember = async () => {
        if (!newMember.name || !newMember.position) {
            showNotification('memberNotification', 'Name and position are required', 'error');
            return;
        }

        try {
            const response = await contentAPI.createContent({
                type: 'member',
                key: `member_${Date.now()}`,
                value: newMember,
                title: newMember.name
            });

            if (response.data) {
                showNotification('memberNotification', 'Member added successfully!', 'success');
                setNewMember({ name: '', position: '', image: '', description: '' });
                // Reload members
                const membersResponse = await contentAPI.getContentByType('member');
                setMembers(membersResponse.data);
            } else {
                showNotification('memberNotification', 'Error adding member', 'error');
            }
        } catch (error) {
            showNotification('memberNotification', 'Network error', 'error');
        }
    };

    // Delete member
    const deleteMember = async (id) => {
        if (!window.confirm('Are you sure you want to delete this member?')) return;

        try {
            const response = await contentAPI.deleteContent(id);

            if (response.data) {
                // Reload members
                const membersResponse = await contentAPI.getContentByType('member');
                setMembers(membersResponse.data);
            }
        } catch (error) {
            console.error('Error deleting member:', error);
        }
    };

    // Add admin (only for super admins)
    const addAdmin = async () => {
        if (!newAdmin.email) {
            showNotification('adminNotification', 'Email is required', 'error');
            return;
        }

        try {
            const response = await adminAPI.addAdmin({
                email: newAdmin.email,
                role: newAdmin.role
            });

            if (response.data.success) {
                showNotification('adminNotification', 'Admin added successfully!', 'success');
                setNewAdmin({ email: '', role: 'admin' });
                // Reload admins
                const adminsResponse = await adminAPI.getAllAdmins();
                setAdmins(adminsResponse.data);
            } else {
                showNotification('adminNotification', response.data.message || 'Error adding admin', 'error');
            }
        } catch (error) {
            showNotification('adminNotification', error.response?.data?.message || 'Network error', 'error');
        }
    };

    // Update admin role (only for super admins)
    const updateAdminRole = async (adminId, newRole) => {
        try {
            const response = await adminAPI.updateUserRole(adminId, {
                role: newRole
            });

            if (response.data.success) {
                showNotification('adminRoleNotification', 'Admin role updated successfully!', 'success');
                // Reload admins
                const adminsResponse = await adminAPI.getAllAdmins();
                setAdmins(adminsResponse.data);
            } else {
                showNotification('adminRoleNotification', response.data.message || 'Error updating admin role', 'error');
            }
        } catch (error) {
            showNotification('adminRoleNotification', error.response?.data?.message || 'Network error', 'error');
        }
    };

    // Remove admin (only for super admins)
    const removeAdmin = async (adminId) => {
        if (!window.confirm('Are you sure you want to remove this admin?')) return;

        try {
            const response = await adminAPI.removeAdmin(adminId);

            if (response.data.success) {
                showNotification('adminRemoveNotification', 'Admin removed successfully!', 'success');
                // Reload admins
                const adminsResponse = await adminAPI.getAllAdmins();
                setAdmins(adminsResponse.data);
            } else {
                showNotification('adminRemoveNotification', response.data.message || 'Error removing admin', 'error');
            }
        } catch (error) {
            showNotification('adminRemoveNotification', error.response?.data?.message || 'Network error', 'error');
        }
    };

    // Handle logout
    const handleLogout = async () => {
        try {
            await authAPI.logout();
            localStorage.removeItem('token');
            navigate('/login');
        } catch (error) {
            console.error('Logout error:', error);
            localStorage.removeItem('token');
            navigate('/login');
        }
    };

    // Handle tab change
    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    return (
        <div className="admin-dashboard">
            <div className="header" style={{
                background: '#4682B4',
                color: 'white',
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
            }}>
                <h1>Admin Dashboard - GCT NCC</h1>
                <div className="user-info" style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem'
                }}>
                    <span>Welcome, <span id="username">{user?.name || 'Admin'}</span> ({userRole || 'User'})</span>
                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                        style={{
                            background: '#dc3545',
                            color: 'white',
                            border: 'none',
                            padding: '0.5rem 1rem',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            <div className="container" style={{
                maxWidth: '1200px',
                margin: '2rem auto',
                padding: '0 2rem'
            }}>
                <div className="tabs" style={{
                    display: 'flex',
                    marginBottom: '2rem',
                    borderBottom: '1px solid #ddd'
                }}>
                    <button
                        className={`tab ${activeTab === 'content' ? 'active' : ''}`}
                        data-tab="content"
                        onClick={() => handleTabChange('content')}
                        style={{
                            padding: '1rem 2rem',
                            cursor: 'pointer',
                            background: activeTab === 'content' ? 'white' : '#f8f9fa',
                            border: 'none',
                            borderBottom: activeTab === 'content' ? '3px solid #4682B4' : '3px solid transparent',
                            color: activeTab === 'content' ? '#4682B4' : 'inherit'
                        }}
                    >
                        Content Management
                    </button>
                    <button
                        className={`tab ${activeTab === 'members' ? 'active' : ''}`}
                        data-tab="members"
                        onClick={() => handleTabChange('members')}
                        style={{
                            padding: '1rem 2rem',
                            cursor: 'pointer',
                            background: activeTab === 'members' ? 'white' : '#f8f9fa',
                            border: 'none',
                            borderBottom: activeTab === 'members' ? '3px solid #4682B4' : '3px solid transparent',
                            color: activeTab === 'members' ? '#4682B4' : 'inherit'
                        }}
                    >
                        Members Management
                    </button>
                    {showAdminManagement && (
                        <button
                            className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
                            data-tab="admin"
                            onClick={() => handleTabChange('admin')}
                            style={{
                                padding: '1rem 2rem',
                                cursor: 'pointer',
                                background: activeTab === 'admin' ? 'white' : '#f8f9fa',
                                border: 'none',
                                borderBottom: activeTab === 'admin' ? '3px solid #4682B4' : '3px solid transparent',
                                color: activeTab === 'admin' ? '#4682B4' : 'inherit'
                            }}
                        >
                            Admin Management
                        </button>
                    )}
                </div>

                {/* Content Management Tab */}
                {activeTab === 'content' && (
                    <div id="content-tab" className="tab-content active">
                        <div className="dashboard-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '2rem',
                            marginBottom: '2rem'
                        }}>
                            <div className="card" style={{
                                background: 'white',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                            }}>
                                <h2 style={{
                                    color: '#4682B4',
                                    marginBottom: '1rem',
                                    paddingBottom: '0.5rem',
                                    borderBottom: '2px solid #4682B4'
                                }}>NCC Section Content</h2>

                                {notifications.nccNotification && (
                                    <div className={`notification ${notifications.nccNotification.type}`} style={{
                                        padding: '1rem',
                                        margin: '1rem 0',
                                        borderRadius: '5px',
                                        background: notifications.nccNotification.type === 'success' ? '#d4edda' : '#f8d7da',
                                        color: notifications.nccNotification.type === 'success' ? '#155724' : '#721c24',
                                        border: `1px solid ${notifications.nccNotification.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
                                    }}>
                                        {notifications.nccNotification.message}
                                    </div>
                                )}

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="nccTitle" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Title</label>
                                    <input
                                        type="text"
                                        id="nccTitle"
                                        placeholder="NCC Section Title"
                                        value={contentData.ncc.title}
                                        onChange={(e) => setContentData(prev => ({
                                            ...prev,
                                            ncc: { ...prev.ncc, title: e.target.value }
                                        }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="nccContent" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Content</label>
                                    <textarea
                                        id="nccContent"
                                        placeholder="NCC section content..."
                                        value={contentData.ncc.content}
                                        onChange={(e) => setContentData(prev => ({
                                            ...prev,
                                            ncc: { ...prev.ncc, content: e.target.value }
                                        }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit',
                                            minHeight: '100px',
                                            resize: 'vertical'
                                        }}
                                    />
                                </div>
                                <button
                                    className="btn"
                                    onClick={() => updateContent('ncc')}
                                    style={{
                                        background: '#4682B4',
                                        color: 'white',
                                        border: 'none',
                                        padding: '0.8rem 1.5rem',
                                        borderRadius: '5px',
                                        cursor: 'pointer',
                                        marginRight: '0.5rem',
                                        marginTop: '0.5rem'
                                    }}
                                >
                                    Update NCC Content
                                </button>
                            </div>

                            <div className="card" style={{
                                background: 'white',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                            }}>
                                <h2 style={{
                                    color: '#4682B4',
                                    marginBottom: '1rem',
                                    paddingBottom: '0.5rem',
                                    borderBottom: '2px solid #4682B4'
                                }}>Motto/Aim Section</h2>

                                {notifications.mottoNotification && (
                                    <div className={`notification ${notifications.mottoNotification.type}`} style={{
                                        padding: '1rem',
                                        margin: '1rem 0',
                                        borderRadius: '5px',
                                        background: notifications.mottoNotification.type === 'success' ? '#d4edda' : '#f8d7da',
                                        color: notifications.mottoNotification.type === 'success' ? '#155724' : '#721c24',
                                        border: `1px solid ${notifications.mottoNotification.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
                                    }}>
                                        {notifications.mottoNotification.message}
                                    </div>
                                )}

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="mottoTitle" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Title</label>
                                    <input
                                        type="text"
                                        id="mottoTitle"
                                        placeholder="Motto & Aim"
                                        value={contentData.mottoaim.title}
                                        onChange={(e) => setContentData(prev => ({
                                            ...prev,
                                            mottoaim: { ...prev.mottoaim, title: e.target.value }
                                        }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="mottoContent" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Content</label>
                                    <textarea
                                        id="mottoContent"
                                        placeholder="Motto and aim content..."
                                        value={contentData.mottoaim.content}
                                        onChange={(e) => setContentData(prev => ({
                                            ...prev,
                                            mottoaim: { ...prev.mottoaim, content: e.target.value }
                                        }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit',
                                            minHeight: '100px',
                                            resize: 'vertical'
                                        }}
                                    />
                                </div>
                                <button
                                    className="btn"
                                    onClick={() => updateContent('mottoaim')}
                                    style={{
                                        background: '#4682B4',
                                        color: 'white',
                                        border: 'none',
                                        padding: '0.8rem 1.5rem',
                                        borderRadius: '5px',
                                        cursor: 'pointer',
                                        marginRight: '0.5rem',
                                        marginTop: '0.5rem'
                                    }}
                                >
                                    Update Motto/Aim
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Members Management Tab */}
                {activeTab === 'members' && (
                    <div id="members-tab" className="tab-content active">
                        <div className="dashboard-grid" style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                            gap: '2rem',
                            marginBottom: '2rem'
                        }}>
                            <div className="card" style={{
                                background: 'white',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                            }}>
                                <h2 style={{
                                    color: '#4682B4',
                                    marginBottom: '1rem',
                                    paddingBottom: '0.5rem',
                                    borderBottom: '2px solid #4682B4'
                                }}>Add New Member</h2>

                                {notifications.memberNotification && (
                                    <div className={`notification ${notifications.memberNotification.type}`} style={{
                                        padding: '1rem',
                                        margin: '1rem 0',
                                        borderRadius: '5px',
                                        background: notifications.memberNotification.type === 'success' ? '#d4edda' : '#f8d7da',
                                        color: notifications.memberNotification.type === 'success' ? '#155724' : '#721c24',
                                        border: `1px solid ${notifications.memberNotification.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
                                    }}>
                                        {notifications.memberNotification.message}
                                    </div>
                                )}

                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="memberName" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Name</label>
                                    <input
                                        type="text"
                                        id="memberName"
                                        placeholder="Member full name"
                                        value={newMember.name}
                                        onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="memberPosition" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Position</label>
                                    <input
                                        type="text"
                                        id="memberPosition"
                                        placeholder="Member position"
                                        value={newMember.position}
                                        onChange={(e) => setNewMember(prev => ({ ...prev, position: e.target.value }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="memberImage" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Image Filename</label>
                                    <input
                                        type="text"
                                        id="memberImage"
                                        placeholder="e.g., member1.jpg"
                                        value={newMember.image}
                                        onChange={(e) => setNewMember(prev => ({ ...prev, image: e.target.value }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit'
                                        }}
                                    />
                                </div>
                                <div className="form-group" style={{ marginBottom: '1rem' }}>
                                    <label htmlFor="memberDescription" style={{
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        color: '#333',
                                        fontWeight: '500'
                                    }}>Description</label>
                                    <textarea
                                        id="memberDescription"
                                        placeholder="Member description..."
                                        value={newMember.description}
                                        onChange={(e) => setNewMember(prev => ({ ...prev, description: e.target.value }))}
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem',
                                            border: '1px solid #ddd',
                                            borderRadius: '5px',
                                            fontFamily: 'inherit',
                                            minHeight: '100px',
                                            resize: 'vertical'
                                        }}
                                    />
                                </div>
                                <button
                                    className="btn btn-success"
                                    onClick={addMember}
                                    style={{
                                        background: '#28a745',
                                        color: 'white',
                                        border: 'none',
                                        padding: '0.8rem 1.5rem',
                                        borderRadius: '5px',
                                        cursor: 'pointer',
                                        marginRight: '0.5rem',
                                        marginTop: '0.5rem'
                                    }}
                                >
                                    Add Member
                                </button>
                            </div>

                            <div className="card" style={{
                                background: 'white',
                                borderRadius: '8px',
                                padding: '1.5rem',
                                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                            }}>
                                <h2 style={{
                                    color: '#4682B4',
                                    marginBottom: '1rem',
                                    paddingBottom: '0.5rem',
                                    borderBottom: '2px solid #4682B4'
                                }}>Members List</h2>
                                <div className="members-list" id="membersList" style={{
                                    maxHeight: '400px',
                                    overflowY: 'auto'
                                }}>
                                    {members.map(member => (
                                        <div key={member._id} className="member-item" style={{
                                            background: '#f8f9fa',
                                            padding: '1rem',
                                            marginBottom: '1rem',
                                            borderRadius: '5px',
                                            borderLeft: '4px solid #4682B4'
                                        }}>
                                            <h3 style={{
                                                color: '#4682B4',
                                                marginBottom: '0.5rem'
                                            }}>{member.title}</h3>
                                            <p><strong>Position:</strong> {member.value.position || 'N/A'}</p>
                                            <p><strong>Image:</strong> {member.value.image || 'N/A'}</p>
                                            <p><strong>Description:</strong> {member.value.description || 'N/A'}</p>
                                            <button
                                                className="btn"
                                                style={{
                                                    background: '#4682B4',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '5px',
                                                    cursor: 'pointer',
                                                    marginRight: '0.5rem',
                                                    marginTop: '0.5rem'
                                                }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                className="btn btn-danger"
                                                onClick={() => deleteMember(member._id)}
                                                style={{
                                                    background: '#dc3545',
                                                    color: 'white',
                                                    border: 'none',
                                                    padding: '0.5rem 1rem',
                                                    borderRadius: '5px',
                                                    cursor: 'pointer',
                                                    marginTop: '0.5rem'
                                                }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Admin Management Tab - Only for admins and superadmins */}
                {
                    activeTab === 'admin' && showAdminManagement && (
                        <div id="admin-tab" className="tab-content active">
                            <div className="dashboard-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                                gap: '2rem',
                                marginBottom: '2rem'
                            }}>
                                <div className="card" style={{
                                    background: 'white',
                                    borderRadius: '8px',
                                    padding: '1.5rem',
                                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                                }}>
                                    <h2 style={{
                                        color: '#4682B4',
                                        marginBottom: '1rem',
                                        paddingBottom: '0.5rem',
                                        borderBottom: '2px solid #4682B4'
                                    }}>Add New Admin</h2>

                                    {notifications.adminNotification && (
                                        <div className={`notification ${notifications.adminNotification.type}`} style={{
                                            padding: '1rem',
                                            margin: '1rem 0',
                                            borderRadius: '5px',
                                            background: notifications.adminNotification.type === 'success' ? '#d4edda' : '#f8d7da',
                                            color: notifications.adminNotification.type === 'success' ? '#155724' : '#721c24',
                                            border: `1px solid ${notifications.adminNotification.type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
                                        }}>
                                            {notifications.adminNotification.message}
                                        </div>
                                    )}

                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label htmlFor="adminEmail" style={{
                                            display: 'block',
                                            marginBottom: '0.5rem',
                                            color: '#333',
                                            fontWeight: '500'
                                        }}>Email (must be @gct.ac.in)</label>
                                        <input
                                            type="email"
                                            id="adminEmail"
                                            placeholder="admin@gct.ac.in"
                                            value={newAdmin.email}
                                            onChange={(e) => setNewAdmin(prev => ({ ...prev, email: e.target.value }))}
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                border: '1px solid #ddd',
                                                borderRadius: '5px',
                                                fontFamily: 'inherit'
                                            }}
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label htmlFor="adminRole" style={{
                                            display: 'block',
                                            marginBottom: '0.5rem',
                                            color: '#333',
                                            fontWeight: '500'
                                        }}>Role</label>
                                        <select
                                            id="adminRole"
                                            value={newAdmin.role}
                                            onChange={(e) => setNewAdmin(prev => ({ ...prev, role: e.target.value }))}
                                            style={{
                                                width: '100%',
                                                padding: '0.8rem',
                                                border: '1px solid #ddd',
                                                borderRadius: '5px',
                                                fontFamily: 'inherit'
                                            }}
                                        >
                                            <option value="admin">Admin</option>
                                            <option value="superadmin">Super Admin</option>
                                        </select>
                                    </div>
                                    <button
                                        className="btn btn-success"
                                        onClick={addAdmin}
                                        style={{
                                            background: '#28a745',
                                            color: 'white',
                                            border: 'none',
                                            padding: '0.8rem 1.5rem',
                                            borderRadius: '5px',
                                            cursor: 'pointer',
                                            marginRight: '0.5rem',
                                            marginTop: '0.5rem'
                                        }}
                                    >
                                        Add Admin
                                    </button>
                                </div>

                                <div className="card" style={{
                                    background: 'white',
                                    borderRadius: '8px',
                                    padding: '1.5rem',
                                    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
                                }}>
                                    <h2 style={{
                                        color: '#4682B4',
                                        marginBottom: '1rem',
                                        paddingBottom: '0.5rem',
                                        borderBottom: '2px solid #4682B4'
                                    }}>Admins List</h2>
                                    <div className="admins-list" style={{
                                        maxHeight: '400px',
                                        overflowY: 'auto'
                                    }}>
                                        {admins.map(admin => (
                                            <div key={admin._id} className="admin-item" style={{
                                                background: '#f8f9fa',
                                                padding: '1rem',
                                                marginBottom: '1rem',
                                                borderRadius: '5px',
                                                borderLeft: '4px solid #4682B4'
                                            }}>
                                                <h3 style={{
                                                    color: '#4682B4',
                                                    marginBottom: '0.5rem'
                                                }}>{admin.email}</h3>
                                                <p><strong>Role:</strong> {admin.role}</p>
                                                <p><strong>Assigned By:</strong> {admin.assignedBy?.name || 'N/A'}</p>
                                                <p><strong>Status:</strong> {admin.isActive ? 'Active' : 'Inactive'}</p>
                                                <button
                                                    className="btn"
                                                    onClick={() => updateAdminRole(admin._id, admin.role === 'admin' ? 'superadmin' : 'admin')}
                                                    disabled={!hasRole('superadmin')}  // Only superadmin can change roles
                                                    style={{
                                                        background: hasRole('superadmin') ? '#4682B4' : '#ccc',
                                                        color: 'white',
                                                        border: 'none',
                                                        padding: '0.5rem 1rem',
                                                        borderRadius: '5px',
                                                        cursor: hasRole('superadmin') ? 'pointer' : 'not-allowed',
                                                        marginRight: '0.5rem',
                                                        marginTop: '0.5rem'
                                                    }}
                                                >
                                                    {admin.role === 'admin' ? 'Make Super Admin' : 'Make Admin'}
                                                </button>
                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() => removeAdmin(admin._id)}
                                                    disabled={!hasRole('superadmin')}  // Only superadmin can remove admins
                                                    style={{
                                                        background: hasRole('superadmin') ? '#dc3545' : '#ccc',
                                                        color: 'white',
                                                        border: 'none',
                                                        padding: '0.5rem 1rem',
                                                        borderRadius: '5px',
                                                        cursor: hasRole('superadmin') ? 'pointer' : 'not-allowed',
                                                        marginTop: '0.5rem'
                                                    }}
                                                >
                                                    {admin.isActive ? 'Deactivate' : 'Activate'}
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div >
        </div >
    );
};

export default AdminPanel;