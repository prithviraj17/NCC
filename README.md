# GCT NCC Dynamic Website

A dynamic content management system for the Government College of Technology NCC website.

## Features

### 🎯 Content Management System (CMS)
- **Admin Dashboard** - Easy-to-use interface for managing website content
- **Member Management** - Add, edit, and delete NCC members
- **Content Updates** - Modify NCC section and motto/aim content without coding
- **User Authentication** - Secure admin login system

### 📱 Responsive Design
- Mobile-friendly interface
- Horizontal scrolling member grid
- Clean, professional layout

### 🔧 Technical Features
- **Node.js/Express** backend server
- **SQLite** database for content storage
- **Session-based authentication**
- **RESTful API** endpoints
- **Static file serving**

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the server:**
```bash
npm start
```

3. **Access the website:**
- Main site: http://localhost:3000
- Admin panel: http://localhost:3000/admin
- Login page: http://localhost:3000/login

### Default Admin Credentials
- **Username:** admin
- **Password:** admin123

## Usage

### Admin Panel Features

#### Content Management Tab
- Update NCC section content and title
- Modify motto and aim section
- Real-time content preview

#### Members Management Tab
- Add new members with full details
- Edit existing member information
- Delete members from the database
- View complete members list

### Member Information Fields
- **Name** - Full member name
- **Position** - Rank/title
- **Image** - Image filename (should match files in project)
- **Description** - Member details/bio

## Project Structure

```
web/
├── server.js          # Main server file
├── admin.html         # Admin dashboard
├── login.html         # Admin login page
├── index.html         # Main website
├── style.css          # Stylesheet
├── script.js          # Client-side JavaScript
├── package.json       # Node.js dependencies
├── ncc.db            # SQLite database (created automatically)
└── [member images]    # Image files
```

## API Endpoints

### Public Endpoints
- `GET /` - Main website
- `GET /api/members` - Get all members
- `GET /api/content/:section` - Get content for specific section

### Admin Endpoints
- `POST /login` - Admin login
- `POST /logout` - Admin logout
- `GET /admin` - Admin dashboard
- `GET /api/admin/data` - Get admin data
- `POST /api/content/:section` - Update content
- `POST /api/members` - Add new member
- `POST /api/members/:id` - Update member
- `DELETE /api/members/:id` - Delete member

## Security Features

- **Password hashing** using bcrypt
- **Session management** for authentication
- **Protected admin routes**
- **Input validation** on server-side

## Customization

### Adding New Content Sections
1. Add new section to database schema
2. Create corresponding API endpoints
3. Add UI elements in admin panel
4. Update frontend to display new content

### Styling
- Modify `style.css` for visual changes
- Admin panel uses inline styles for easy customization
- Responsive design works on all devices

## Troubleshooting

### Common Issues

1. **Database connection errors:**
   - Ensure SQLite3 is properly installed
   - Check file permissions for database file

2. **Login issues:**
   - Verify default credentials
   - Check server console for error messages

3. **Content not updating:**
   - Refresh the page after updates
   - Check browser console for JavaScript errors

### Development Notes

- Database file (`ncc.db`) is created automatically on first run
- Default members are inserted on database initialization
- All content changes are saved to the database
- Images should be placed in the project root directory

## Future Enhancements

- User registration system
- Event management calendar
- Photo gallery management
- Contact form submissions
- Analytics dashboard
- Multi-user admin system
- Content versioning
- Backup/restore functionality

## Support

For issues or questions, please check the server console logs for detailed error messages.
=======
# NCC
>>>>>>> 4b759f163ecfd3692bddfec2ae721a274d3c3bae
