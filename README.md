# Lecture Portfolio Website

A modern, responsive portfolio website built with React.js to showcase university lectures with images and notes.

## Features

- **Homepage** with user details section
- **Individual lecture pages** (12+ lectures)
- **Image galleries** for each lecture
- **Lecture notes** section
- **Modern, responsive design** with gradient themes
- **Easy customization** - edit lecture content in `src/components/LecturePage.js`

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Adding Your Personal Information

Edit `src/components/Home.js` and update the user details section with your information:
- Name
- Student ID
- University
- Semester
- Course
- Email

### Customizing Lecture Content

Edit `src/components/LecturePage.js` and modify the `lectureData` object to add content for each lecture:

```javascript
const lectureData = {
  1: {
    title: 'Lecture 1',
    date: '2024-01-15',
    description: 'Your description',
    content: 'Your lecture content...',
    images: [
      { src: '/images/lecture1-1.jpg', alt: 'Image description', caption: 'Caption' },
    ],
    notes: [
      { title: 'Key Points', content: '• Point 1\n• Point 2' },
    ],
  },
  // Add more lectures...
};
```

### Adding Images

1. Create an `images` folder in the `public` directory
2. Add your lecture images there
3. Reference them in the `lectureData` object (e.g., `/images/lecture1-1.jpg`)

### Adding More Lectures

1. Add lecture links in `src/components/Navigation.js` (lectures array)
2. Add lecture cards in `src/components/Home.js` (lectures array)
3. Add lecture data in `src/components/LecturePage.js` (lectureData object)

## Project Structure

```
src/
  components/
    Home.js          # Homepage with user details
    LecturePage.js   # Individual lecture pages
    Navigation.js    # Navigation bar
  App.js            # Main app component with routing
  index.js          # Entry point
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Technologies Used

- React.js
- React Router DOM
- CSS3 (Modern gradients and animations)

## License

This project is open source and available for personal use.

