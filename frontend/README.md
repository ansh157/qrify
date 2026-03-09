# Qrify Frontend

A React-based frontend for the Qrify QR code generation and management application.

## Features

- **User Authentication**: Sign up and login functionality
- **QR Code Generation**: Generate QR codes for URLs, text, emails, and phone numbers
- **QR Code Management**: View all generated QR codes with scan counts
- **QR Code Actions**: Download QR codes and copy short links
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory (if not already present):
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   └── PrivateRoute.js      # Protected route wrapper
├── pages/
│   ├── AuthPage.js          # Login/Signup page
│   ├── Dashboard.js         # QR generation page
│   └── MyQRs.js            # View all QRs page
├── utils/
│   ├── api.js              # Axios instance with auth interceptor
│   └── token.js            # Token management functions
├── App.js                  # Main app component
└── index.js                # Entry point
```

## API Endpoints Used

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/qr/generate` - Generate QR code
- `GET /api/qr/myqrs` - Get user's QR codes

## Technologies

- React 18
- React Router v6
- Axios
- CSS3

## Usage

1. **Sign Up**: Create a new account with name, email, and password
2. **Generate QR**:
   - Select QR type (URL, Text, Email, Phone)
   - Enter the data
   - Click "Generate QR Code"
   - Download or copy the short link
3. **View QRs**: Navigate to "My QRs" to see all generated codes with scan counts

## Notes

- Token is stored in localStorage for persistence
- Unauthorized requests (401) automatically redirect to login
- Short links redirect through `http://localhost:5000/r/:shortId`
