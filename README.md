# BorrowBox

A modern digital platform connecting college students to lend and borrow items seamlessly.

## Features

- **User Authentication**: Login and Register functionality
- **Item Management**: Add, browse, and manage items
- **Price Negotiation**: Interactive negotiation system to adjust prices
- **Modern UI**: Clean, responsive design with smooth animations
- **Search & Filter**: Find items by category and search terms

## Technologies Used

- HTML5
- CSS3 (with animations)
- JavaScript (Vanilla)
- Node.js & Express (for deployment)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. Navigate to the project directory:
```bash
cd BorrowBox
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and visit:
```
http://localhost:3000
```

## Project Structure

```
BorrowBox/
├── index.html          # Homepage
├── browse.html         # Browse items page
├── login.html          # Login page
├── register.html       # Registration page
├── my-items.html       # User's items page
├── styles.css          # All styles and animations
├── script.js           # All JavaScript functionality
├── server.js           # Express server
├── package.json        # Project dependencies
└── README.md          # This file
```

## Features Explained

### Negotiation System
- Click on any item to view details
- Use the negotiation controls to increase or decrease the price
- Enter an amount and click "Increase" or "Decrease"
- Click "Reset" to return to the original price
- Contact the owner with your negotiated price

### User Management
- Register with your college email
- Login to access personalized features
- View and manage your listed items

## Deployment

This project is ready for deployment on platforms like:
- Heroku
- Vercel
- Netlify
- Any Node.js hosting service

### Deployment Steps

1. **Heroku**:
   - Create a Heroku app
   - Set up Node.js buildpack
   - Deploy using Git or Heroku CLI

2. **Vercel/Netlify**:
   - Connect your repository
   - Set build command: `npm install`
   - Set start command: `npm start`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- Real-time messaging between users
- Payment integration
- Rating and review system
- Image upload functionality
- Email notifications

## License

MIT License - feel free to use this project for learning and development.

## Contact

For questions or suggestions, please open an issue in the repository.

