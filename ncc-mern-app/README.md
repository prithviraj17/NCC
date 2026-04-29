# NCC Website - MERN Stack Application

This is a complete MERN stack conversion of the existing NCC website, preserving all original HTML, CSS, and JavaScript while adding dynamic functionality through a robust backend with Google OAuth authentication and role-based access control.

## Features

- **Preserved Original Code**: All existing HTML structure, CSS styling, and JavaScript functionality maintained
- **Google OAuth Authentication**: Secure login with @gct.ac.in domain restriction
- **Role-based Access Control**: Super Admin, Admin, Editor, Viewer roles
- **Dynamic Content Management**: Admin panel to update text, images, notices, events, and member details
- **File Upload System**: Cloudinary integration for image management
- **Responsive Design**: Maintains original responsive layout

## Tech Stack

- **Frontend**: React, React Router DOM, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Passport.js with Google OAuth Strategy
- **File Storage**: Cloudinary
- **Security**: JWT tokens, bcrypt for hashing

## Folder Structure

```
ncc-mern-app/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── contentController.js
│   │   ├── adminController.js
│   │   └── uploadController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── adminMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Content.js
│   │   ├── Notice.js
│   │   └── Admin.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contentRoutes.js
│   │   ├── adminRoutes.js
│   │   └── uploadRoutes.js
│   ├── config/
│   │   ├── db.js
│   │   └── passport.js
│   ├── utils/
│   │   └── cloudinary.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── AdminPanel.js
│   │   │   └── ProtectedRoute.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
└── README.md
```

## Environment Variables

Create a `.env` file in the backend directory with the following:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/ncc_db

# JWT
JWT_SECRET=your_jwt_secret_here

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
FRONTEND_URL=http://localhost:3000

# Session
SESSION_SECRET=your_session_secret

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

## Installation

1. Clone the repository
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Running the Application

1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```
2. In a new terminal, start the frontend:
   ```bash
   cd frontend
   npm start
   ```

## How Original Code is Preserved

1. **HTML Structure**: The original HTML from `index.html`, `login.html`, and `admin.html` is wrapped within React components while maintaining the exact same structure, classes, and IDs.

2. **CSS Styling**: The original `style.css` is imported and applied to the React components, preserving all visual styling.

3. **JavaScript Functionality**: All original JavaScript functionality from `script.js` is maintained in the Home component, ensuring smooth scrolling, animations, and interactive elements work as before.

4. **Images and Assets**: All original images and assets are referenced in the same way, maintaining the visual identity of the website.

## Authentication Flow

1. Visitors access the public-facing website with dynamic content loaded from the backend
2. Admins access the login page and authenticate using Google OAuth
3. Only emails ending with @gct.ac.in are allowed to proceed
4. Upon successful authentication, JWT tokens are issued
5. Admins gain access to the admin panel based on their assigned roles

## Role-based Permissions

- **Super Admin**: Can manage other admins, assign roles, and perform all admin functions
- **Admin**: Can manage content, members, and perform most administrative tasks
- **Editor**: Can update content and manage some website elements
- **Viewer**: Can only view admin panel but not make changes

## API Endpoints

### Authentication
- `GET /api/auth/google` - Initiate Google OAuth
- `GET /api/auth/google/callback` - Handle OAuth callback
- `GET /api/auth/profile` - Get current user profile
- `POST /api/auth/logout` - Logout user

### Content Management
- `GET /api/content` - Get all content
- `GET /api/content/:id` - Get content by ID
- `GET /api/content/type/:type` - Get content by type
- `GET /api/content/key/:key` - Get content by key
- `POST /api/content` - Create new content
- `PUT /api/content/:id` - Update content
- `DELETE /api/content/:id` - Delete content

### Admin Management
- `GET /api/admin/users` - Get all admins
- `POST /api/admin/users` - Add new admin
- `PUT /api/admin/users/:id` - Update admin
- `DELETE /api/admin/users/:id` - Remove admin
- `PUT /api/admin/role/:id` - Update user role
- `GET /api/admin/permissions` - Get user permissions

### File Upload
- `POST /api/upload/image` - Upload single image
- `POST /api/upload/images` - Upload multiple images
- `DELETE /api/upload/image/:publicId` - Delete image

## Admin Panel Features

1. **Content Management**: Update NCC section content, motto/aim section, and other dynamic content
2. **Members Management**: Add, edit, and remove member information
3. **Admin Management**: For Super Admins only - manage other admins and their roles
4. **Role-based Access**: Different features available based on user role

## Database Models

### User Model
- googleId
- email
- name
- picture
- role (viewer, editor, admin, superadmin)
- isActive

### Content Model
- type (text, image, notice, event, member, achievement)
- key
- value
- title
- description
- imageUrl
- createdBy
- updatedBy

### Admin Model
- email
- assignedBy
- role (admin, superadmin)
- isActive
- assignedAt

## Security Features

1. **Domain Verification**: Only @gct.ac.in emails allowed
2. **JWT Tokens**: Secure session management
3. **Role-based Access**: Different permissions for different roles
4. **Input Validation**: All inputs are validated and sanitized
5. **Rate Limiting**: Prevents abuse of the system

## Deployment

1. Set up MongoDB Atlas for production database
2. Configure Google OAuth credentials for your domain
3. Set up Cloudinary for production image storage
4. Deploy backend to a cloud provider (Heroku, AWS, etc.)
5. Build and deploy frontend to a static hosting service (Netlify, Vercel, etc.)

## Testing the Application

1. **Public Access**: Visit the homepage to see the dynamic content loaded from the backend
2. **Admin Login**: Go to `/login` and use Google OAuth with a @gct.ac.in email
3. **Admin Panel**: Access `/admin` to manage content and members
4. **Role Testing**: Test different user roles to ensure proper permissions
5. **Content Updates**: Verify that changes in the admin panel reflect on the public site

## Future Enhancements

- Real-time notifications for content updates
- Advanced analytics dashboard
- Mobile app compatibility improvements
- Enhanced image gallery with lightbox functionality
- Newsletter subscription management
- Event calendar integration
- Social media integration

## Troubleshooting

- If Google OAuth doesn't work, ensure your domain is registered with Google Console
- If images don't upload, verify Cloudinary credentials
- If content doesn't update, check database connections
- For styling issues, ensure original CSS is properly imported