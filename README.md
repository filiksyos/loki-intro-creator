# 🎬 LOKI Intro Creator

https://github.com/user-attachments/assets/d84ee27d-a159-4237-9bbf-fb606338aa30

Create stunning Loki-style animated intros with rapidly switching fonts! Enter any 4-letter word and watch it transform with the iconic glitchy font-switching effect from the Loki series.

## ✨ Features

- 🔤 **Custom Input**: Enter any 4-letter word
- 🎨 **26+ Epic Fonts**: Including Marvel, Harry Potter, Game of Thrones, Naruto, One Piece, Spider-Man, Among Us, and more!
- ⚡ **Adjustable Speed**: Control animation speed from 100ms to 2000ms
- 💫 **Glowing Effects**: Beautiful text-shadow animations
- 📱 **Responsive Design**: Works on all devices
- 🎯 **Simple Interface**: Clean, modern UI

## 🚀 Demo

Simply open `index.html` in your browser and:
1. Enter a 4-letter word (e.g., "LOKI", "HERO", "EPIC")
2. Click "Create Intro" or press Enter
3. Watch the magic happen! ✨

## 🎮 How to Use

1. **Enter Your Word**: Type any 4-letter word in the input field
2. **Adjust Speed**: Use the slider to control how fast fonts switch
3. **Create**: Click the button to generate your intro
4. **Enjoy**: Watch each letter independently cycle through epic fonts!

## 🎨 Font Collection

This project includes 26+ custom fonts:
- Marvel
- Harry Potter
- Game of Thrones
- Naruto (Ninja)
- One Piece
- Spider-Man
- Spongebob
- Among Us
- Power Rangers
- Genshin Impact
- Death Font
- Old English
- And many more!

## 🛠️ Technology

- **Pure HTML/CSS/JavaScript** - No frameworks needed!
- **Custom @font-face declarations** - All fonts loaded via CDN
- **Real-time animation** - Using setInterval for smooth font switching
- **Responsive design** - Flexbox and media queries

## 📝 Customization

### Change Animation Speed
Use the slider in the UI or modify the default in `app.js`:
```javascript
let currentSpeed = 900; // Change to your preferred speed in milliseconds
```

### Add More Fonts
1. Add the font file to your project
2. Add @font-face declaration in `style.css`
3. Add font name to the `fonts` array in `app.js`

### Modify Letter Size
Edit the `.para` class in `style.css`:
```css
.para {
  font-size: 15vh; /* Adjust this value */
}
```

## 🎯 Future Enhancements

- Support for longer words
- Video export functionality
- More font collections (Sci-Fi, Horror, etc.)
- Color customization
- Background effects
- Sound effects

## 📜 Credits

Based on the original concept by [kunalmaurya-17-24/sparkel_god](https://github.com/kunalmaurya-17-24/sparkel_god)

Enhanced with:
- Custom input functionality
- Speed controls
- Modern UI/UX
- Responsive design

## 📄 License

Free to use for personal and commercial projects.

---

**Made with ❤️ for all Loki fans!** 🐍✨
