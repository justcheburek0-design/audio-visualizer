# Contributing to Audio-Reactive Particle Visualizer

Thank you for your interest in contributing! This project was built in under 30 minutes as a Daily Project Challenge, but we welcome improvements and new features.

## 🚀 Quick Start

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone https://github.com/yourusername/audio-visualizer.git
   cd audio-visualizer
   ```
3. **Start local server**
   ```bash
   python3 -m http.server 3000
   ```
4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🎯 Areas for Contribution

### High Priority
- [ ] WebGL renderer for better performance
- [ ] More visualization modes (Tunnel, Matrix, Fireworks, Kaleidoscope)
- [ ] GIF export functionality
- [ ] Custom color scheme creator
- [ ] Mobile optimization improvements

### Medium Priority
- [ ] Audio effects (Reverb, Echo, Distortion)
- [ ] MIDI controller support
- [ ] Playlist support
- [ ] Social sharing integration
- [ ] Theme customization

### Low Priority
- [ ] VR/AR mode
- [ ] Cloud preset storage
- [ ] Collaborative sessions
- [ ] Plugin system
- [ ] Spotify integration

## 📝 Code Style

### JavaScript
- Use ES6+ features
- Prefer `const` over `let`
- Use arrow functions where appropriate
- Keep functions small and focused
- Add comments for complex logic

### CSS
- Use meaningful class names
- Group related properties
- Use CSS variables for colors
- Mobile-first approach

### HTML
- Semantic HTML5 elements
- Accessible markup (ARIA labels)
- Keep structure clean and organized

## 🧪 Testing

Before submitting a PR:

1. **Test all visualization modes**
   - Particles, Waves, Bars, Spiral, Galaxy, DNA

2. **Test audio sources**
   - Microphone input
   - File upload (MP3, WAV)
   - Play/Pause controls

3. **Test features**
   - Beat detection
   - Spectrum analyzer
   - Performance monitor
   - Recording/Screenshot
   - Preset save/load
   - Demo mode

4. **Test keyboard shortcuts**
   - All 15 shortcuts should work
   - No conflicts with browser shortcuts

5. **Test on multiple browsers**
   - Chrome
   - Firefox
   - Edge
   - Safari (if possible)

6. **Test mobile**
   - Touch interaction
   - Double-tap gesture
   - Responsive UI

## 🐛 Bug Reports

When reporting bugs, please include:

- **Browser & Version**: Chrome 120, Firefox 115, etc.
- **Operating System**: Windows 11, macOS 14, etc.
- **Steps to Reproduce**: Clear, numbered steps
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Screenshots/Videos**: If applicable
- **Console Errors**: Open DevTools and check console

### Bug Report Template

```markdown
**Browser**: Chrome 120
**OS**: Windows 11
**Steps**:
1. Open visualizer
2. Click microphone button
3. ...

**Expected**: Microphone should activate
**Actual**: Error message appears
**Console**: [paste error here]
```

## ✨ Feature Requests

When requesting features, please include:

- **Use Case**: Why is this feature needed?
- **Description**: What should it do?
- **Examples**: Similar features in other apps
- **Priority**: High/Medium/Low
- **Willing to Implement**: Yes/No

## 🔀 Pull Request Process

1. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

2. **Make your changes**
   - Follow code style guidelines
   - Add comments where needed
   - Keep commits focused and atomic

3. **Test thoroughly**
   - Test all affected features
   - Check for console errors
   - Verify mobile compatibility

4. **Update documentation**
   - Update README.md if needed
   - Update CHANGELOG.md
   - Add JSDoc comments for new functions

5. **Commit with clear messages**
   ```bash
   git commit -m "feat: add kaleidoscope visualization mode"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Clear title describing the change
   - Detailed description of what changed
   - Link to related issues
   - Screenshots/videos if UI changed

### Commit Message Format

Use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting)
- `refactor:` Code refactoring
- `perf:` Performance improvements
- `test:` Adding tests
- `chore:` Maintenance tasks

Examples:
```
feat: add kaleidoscope visualization mode
fix: spectrum analyzer not showing on mobile
docs: update keyboard shortcuts in README
perf: optimize particle rendering loop
```

## 🎨 Adding New Visualization Modes

To add a new visualization mode:

1. **Add mode button in HTML**
   ```html
   <button class="mode-btn" data-mode="mymode">My Mode</button>
   ```

2. **Add draw method in visualizer.js**
   ```javascript
   drawMyMode(audioEngine) {
       if (!audioEngine) return;
       const data = audioEngine.getFrequencyData();
       // Your visualization logic here
   }
   ```

3. **Add to draw() switch**
   ```javascript
   } else if (this.mode === 'mymode') {
       this.drawMyMode(audioEngine);
   }
   ```

4. **Add keyboard shortcut**
   ```javascript
   } else if (e.code === 'Digit7') {
       modeBtns[6].click();
   }
   ```

5. **Update help overlay**
   Add to modes array in `help.js`

6. **Update README**
   Document the new mode

## 🔧 Project Structure

```
audio-visualizer/
├── index.html          # Main HTML structure
├── styles.css          # All styling
├── app.js             # Main application logic
├── audio.js           # Web Audio API handler
├── visualizer.js      # Particle system & rendering
├── waveform.js        # Waveform preview
├── spectrum.js        # Spectrum analyzer
├── performance.js     # Performance monitor
├── help.js            # Help overlay
├── recorder.js        # Video recording
├── README.md          # Documentation
├── CHANGELOG.md       # Version history
├── CONTRIBUTING.md    # This file
└── LICENSE            # MIT License
```

## 📚 Resources

### Web Audio API
- [MDN Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Web Audio API Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_Web_Audio_API)

### Canvas API
- [MDN Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial)

### MediaRecorder API
- [MDN MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)

## 💬 Communication

- **Issues**: For bugs and feature requests
- **Pull Requests**: For code contributions
- **Discussions**: For questions and ideas

## 🙏 Recognition

Contributors will be added to the README.md credits section.

## ❓ Questions?

If you have questions about contributing, feel free to:
- Open an issue with the `question` label
- Check existing issues for similar questions

---

**Thank you for contributing!** 🎵✨

Built with ❤️ by the community
