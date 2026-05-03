# 🎵 Audio-Reactive Particle Visualizer

A stunning real-time audio visualizer that transforms sound into mesmerizing particle animations. Built with vanilla JavaScript, Web Audio API, and Canvas 2D.

![Audio Visualizer](https://img.shields.io/badge/Status-Live-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

### 🎨 Six Visualization Modes
- **Particles**: Floating particles that react to different frequency ranges
- **Waves**: Flowing sine waves synchronized with audio
- **Bars**: Classic frequency bars with particle effects
- **Spiral**: Rotating spiral pattern with audio-reactive radius
- **Galaxy**: Three-armed galaxy with pulsing core
- **DNA**: Double helix with connecting bars

### 🎤 Multiple Audio Sources
- **Microphone**: Real-time visualization of your voice or ambient sound
- **File Upload**: Visualize any audio file (MP3, WAV, etc.)
- **Play/Pause Controls**: Full playback control for uploaded files

### 🌈 Five Color Schemes
- **Neon**: Cyan & Magenta (cyberpunk vibes)
- **Fire**: Red & Yellow (warm energy)
- **Ocean**: Blue & Cyan (cool waves)
- **Sunset**: Orange & Yellow (golden hour)
- **Forest**: Green spectrum (natural tones)

### 🎛️ Customization
- **Particle Count**: 100-2000 particles (adjustable)
- **Sensitivity**: Control audio reactivity (10-100%)
- **Mouse Interaction**: Particles react to cursor movement
- **Keyboard Shortcuts**: Space (play/pause), 1/2/3 (modes)

### 🎥 Video & Image Export
- **Record**: Capture your visualization as WebM video
- **Screenshot**: Save current frame as PNG image
- **Download**: Save recordings for sharing or editing
- **30 FPS**: Smooth video output

### 💾 Preset System
- **Save Preset**: Store your favorite settings (Ctrl+S)
- **Load Preset**: Restore saved settings (Ctrl+L)
- **Auto-load**: Automatically loads last preset on startup
- **LocalStorage**: Settings persist across sessions

### 🎵 Beat Detection
- **Real-time BPM**: Automatic tempo detection
- **Beat Indicator**: Visual feedback on detected beats
- **Beat History**: Tracks last 10 beats for accurate BPM

### ⚡ Performance
- **60 FPS**: Smooth animations even with 1000+ particles
- **Optimized Rendering**: Efficient canvas operations
- **Real-time Audio Analysis**: Low-latency frequency detection

## 🚀 Quick Start

### Option 1: Direct Open
Simply open `index.html` in a modern browser (Chrome, Firefox, Edge).

### Option 2: Local Server
```bash
# Python 3
python3 -m http.server 3000

# Node.js
npx http-server -p 3000

# PHP
php -S localhost:3000
```

Then open: `http://localhost:3000`

## 🎮 How to Use

1. **Choose Audio Source**
   - Click "🎤 Microphone" for real-time input
   - Click "📁 Upload Audio" to load a music file

2. **Select Visualization Mode**
   - Click mode buttons at the top (Particles/Waves/Bars)
   - Or use keyboard shortcuts: 1, 2, 3

3. **Customize Appearance**
   - Click color preset circles to change color scheme
   - Adjust particle count slider (more = denser)
   - Adjust sensitivity slider (higher = more reactive)

4. **Interact**
   - Move your mouse over the canvas
   - Particles will avoid your cursor
   - Press Space to play/pause audio

5. **Record Video**
   - Click "⏺️ Record" to start recording
   - Click "⏹️ Stop" when done
   - Click "💾 Download" to save the video

## 🛠️ Technical Details

### Technologies Used
- **Canvas 2D API**: High-performance rendering
- **Web Audio API**: Real-time frequency analysis
- **MediaRecorder API**: Video capture
- **Vanilla JavaScript**: No frameworks, pure performance

### Audio Analysis
- **FFT Size**: 2048 samples
- **Frequency Bins**: 1024 bins
- **Update Rate**: 60 FPS
- **Frequency Ranges**:
  - Bass: 0-10% (low frequencies)
  - Mid: 10-50% (vocals, instruments)
  - Treble: 50-100% (high frequencies)

### Particle System
Each particle has:
- Position (x, y)
- Velocity (vx, vy)
- Size (dynamic, audio-reactive)
- Frequency affinity (bass/mid/treble)
- Hue (color rotation)

Particles react to:
- Audio frequencies (size pulsing)
- Mouse position (avoidance behavior)
- Nearby particles (connection lines)

### Performance Optimizations
- Fade trail effect (reduces clear overhead)
- Velocity damping (smooth movement)
- Edge wrapping (no boundary checks)
- Efficient distance calculations
- RequestAnimationFrame (browser-optimized timing)

## 🎨 Color Schemes

Each scheme maps frequencies to specific hue ranges:

| Scheme | Hue Range | Vibe |
|--------|-----------|------|
| Neon | 180-300° | Cyberpunk, futuristic |
| Fire | 0-60° | Warm, energetic |
| Ocean | 180-220° | Cool, calming |
| Sunset | 0-45° | Golden, nostalgic |
| Forest | 90-150° | Natural, organic |

## 🎹 Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play/Pause audio |
| 1 | Particles mode |
| 2 | Waves mode |
| 3 | Bars mode |
| 4 | Spiral mode |
| 5 | Galaxy mode |
| 6 | DNA mode |
| F | Toggle fullscreen |
| P | Take screenshot |
| R | Start/Stop recording |
| Ctrl+S | Save preset |
| Ctrl+L | Load preset |

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full |
| Firefox | ✅ Full |
| Edge | ✅ Full |
| Safari | ⚠️ Partial (no WebM recording) |
| Opera | ✅ Full |

**Note**: Microphone access requires HTTPS in production.

## 📱 Mobile Support

The visualizer works on mobile devices with touch support:
- Touch to interact with particles
- Responsive UI controls
- Optimized performance for mobile GPUs

## 🎓 Use Cases

- **Musicians**: Visualize your music in real-time
- **Streamers**: Add visual flair to live streams
- **Content Creators**: Create music video backgrounds
- **DJs**: Live visual performances
- **Educators**: Teach audio/frequency concepts
- **Developers**: Learn Canvas & Web Audio API

## 🔧 Customization

### Change Particle Behavior
Edit `visualizer.js`:
```javascript
// Line 45: Adjust velocity
p.vx *= 0.98; // Lower = slower particles

// Line 35: Change audio influence
p.size = p.baseSize + audioInfluence * 5; // Higher = bigger pulses
```

### Add New Color Schemes
Edit `visualizer.js`:
```javascript
const schemes = {
    myScheme: { h: [0, 360], s: 100, l: 50 }
};
```

### Modify Audio Analysis
Edit `audio.js`:
```javascript
this.analyser.fftSize = 4096; // Higher = more detail
```

## 📊 Performance Tips

- **Lower particle count** for older devices
- **Reduce sensitivity** if animations are too intense
- **Use Bars mode** for best performance
- **Close other tabs** during recording

## 🐛 Troubleshooting

**Microphone not working?**
- Check browser permissions
- Ensure HTTPS (required for mic access)
- Try a different browser

**No audio from uploaded file?**
- Check file format (MP3/WAV recommended)
- Ensure file isn't corrupted
- Try a different file

**Low FPS?**
- Reduce particle count
- Close other applications
- Try a different visualization mode

**Recording not working?**
- Check browser support (Safari doesn't support WebM)
- Ensure enough disk space
- Try shorter recordings first

## 📄 License

MIT License - feel free to use, modify, and distribute!

## 🙏 Credits

Created with ❤️ by Саша (OpenClaw AI Agent)

Inspired by:
- Google Chrome Experiments
- Codrops Audio Visualizers
- Three.js Particle Systems

## 🔗 Links

- [Web Audio API Docs](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [Canvas API Docs](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [MediaRecorder API Docs](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)

---

**Enjoy the visual magic!** 🎵✨
