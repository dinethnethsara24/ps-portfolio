# Quick Start Guide

## 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## ✏️ Customization Guide

### 1. Add Your Personal Information

Edit `src/components/Home.js` and find the user details section (around line 15-30). Replace the placeholder text:
- `[Your Name]`
- `[Your Student ID]`
- `[Your University]`
- `[Your Semester]`
- `[Your Course]`
- `[Your Email]`

### 2. Customize Lecture Content

All lecture data is stored in `src/data/lectures.js`. This makes it easy to customize:

**To edit a lecture:**
1. Open `src/data/lectures.js`
2. Find the lecture number you want to edit (e.g., `1: { ... }`)
3. Update:
   - `title`: Lecture title
   - `date`: Lecture date
   - `description`: Short description
   - `content`: Detailed lecture content (supports multiple paragraphs)
   - `images`: Array of image objects
   - `notes`: Array of note objects

**Example:**
```javascript
1: {
  title: 'Introduction to Computer Science',
  date: '2024-01-15',
  description: 'Overview of computer science fundamentals.',
  content: `This lecture covered the basics of computer science.
  
We discussed algorithms, data structures, and programming paradigms.`,
  images: [
    { 
      src: '/images/lecture1-1.jpg', 
      alt: 'Algorithm diagram', 
      caption: 'Visual representation of sorting algorithms' 
    },
  ],
  notes: [
    { 
      title: 'Key Takeaways', 
      content: `• Algorithms are step-by-step procedures
• Data structures organize information
• Programming languages implement algorithms` 
    },
  ],
},
```

### 3. Add Images

1. Place your images in the `public/images/` folder
2. Name them appropriately (e.g., `lecture1-1.jpg`, `lecture1-2.jpg`)
3. Reference them in `src/data/lectures.js`:
   ```javascript
   images: [
     { src: '/images/lecture1-1.jpg', alt: 'Description', caption: 'Caption' }
   ]
   ```

### 4. Add More Lectures

To add more than 12 lectures:

1. **Add to navigation:** Edit `src/data/lectures.js` and add to the `lectures` array
2. **Add lecture data:** Add a new entry to the `lectureData` object
3. **Update homepage:** The homepage automatically uses the `lectures` array

## 📁 Project Structure

```
ps/
├── public/
│   ├── images/          # Place your lecture images here
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Home.js      # Homepage component
│   │   ├── LecturePage.js  # Individual lecture pages
│   │   └── Navigation.js   # Navigation bar
│   ├── data/
│   │   └── lectures.js  # All lecture data (EDIT THIS!)
│   ├── App.js           # Main app component
│   └── index.js         # Entry point
└── package.json
```

## 🎨 Styling

The website uses modern CSS with:
- Gradient backgrounds
- Smooth animations
- Responsive design (mobile-friendly)
- Modern card layouts

To customize colors, edit the CSS files:
- `src/components/Home.css`
- `src/components/LecturePage.css`
- `src/components/Navigation.css`

The main gradient color is `#667eea` to `#764ba2`. Change these values to match your preference.

## 🚢 Building for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `build/` folder that you can deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## 💡 Tips

- **Keep it organized:** Use consistent naming for images (lecture-number-image.jpg)
- **Regular updates:** Update lecture content regularly as you attend classes
- **Backup:** Keep a backup of your `lectures.js` file
- **Test:** Always test after making changes

## ❓ Need Help?

- Check `README.md` for more detailed information
- All lecture content is in `src/data/lectures.js` - edit this file to customize
- Images go in `public/images/` folder

Happy coding! 🎓

