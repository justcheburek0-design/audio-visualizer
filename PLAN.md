# Audio-Reactive Particle Visualizer - Project Plan

## 🎯 Goal
Create a stunning WebGL particle visualizer that reacts to audio in real-time with multiple visualization modes and video export capability.

## 🏗️ Architecture

### Core Technologies
- **Canvas 2D** (simpler than WebGL for MVP, faster development)
- **Web Audio API** (frequency analysis)
- **MediaRecorder API** (video export)
- **Vanilla JS** (no frameworks, pure performance)

### File Structure
```
/audio-visualizer/
├── index.html          # Main page
├── styles.css          # Styling
├── app.js             # Main application logic
├── audio.js           # Web Audio API handler
├── visualizer.js      # Particle system & rendering
├── recorder.js        # Video export
└── README.md          # Documentation
```

## 🎨 Features (MVP - 3 hours)

### Core Features
1. **Audio Input**
   - Microphone access
   - File upload (MP3, WAV)
   - Real-time frequency analysis

2. **Visualization Modes** (3 modes)
   - **Particles**: Floating particles react to bass/treble
   - **Waves**: Sine wave visualization
   - **Bars**: Classic frequency bars with particles

3. **Interactivity**
   - Mouse interaction (particles follow cursor)
   - Click to change colors
   - Keyboard shortcuts (space = pause, 1/2/3 = modes)

4. **Customization**
   - Color schemes (5 presets)
   - Particle count slider
   - Sensitivity slider

5. **Export**
   - Record canvas to WebM video
   - Download button

### UI Components
- Top bar: Mode selector, color picker, settings
- Center: Canvas (fullscreen)
- Bottom bar: Audio controls, record button
- Side panel: Sliders for customization

## 🎨 Design
- **Dark theme** (black background)
- **Neon colors** (cyan, magenta, yellow)
- **Glassmorphism** UI elements
- **Smooth animations** (60 FPS target)

## 📊 Technical Details

### Particle System
```javascript
class Particle {
  x, y          // Position
  vx, vy        // Velocity
  size          // Radius
  color         // RGB
  frequency     // Which frequency band affects it
}
```

### Audio Analysis
- FFT size: 2048
- Frequency bins: 128
- Update rate: 60 FPS
- Bass range: 0-100 Hz
- Mid range: 100-2000 Hz
- Treble range: 2000+ Hz

### Performance Targets
- 60 FPS with 1000 particles
- < 100ms audio latency
- Smooth recording at 30 FPS

## 🚀 Development Timeline

**00:26 - 00:41 (15 min)** - Planning ✅
**00:41 - 01:11 (30 min)** - Audio engine + basic canvas
**01:11 - 02:11 (60 min)** - Particle system + 3 visualization modes
**02:11 - 02:41 (30 min)** - UI, controls, interactivity
**02:41 - 03:11 (30 min)** - Video export, polish, testing
**03:11 - 03:26 (15 min)** - README, final touches

## 🎯 Success Criteria

**Innovation (8/10):**
- Audio-reactive particles are common, but combination with video export and multiple modes is unique

**Usefulness (9/10):**
- Musicians, streamers, content creators can use it
- No installation needed (web-based)

**Implementation (8/10):**
- Clean code, good performance
- Proper audio analysis

**UX/UI (9/10):**
- Beautiful visuals
- Intuitive controls
- Responsive design

**WOW Factor (9/10):**
- Real-time particle magic
- Smooth animations
- Video export capability

**Target Score: 8.6/10** 🎯

## 🔧 Technical Challenges

1. **Performance**: 1000+ particles at 60 FPS
   - Solution: Use requestAnimationFrame, optimize rendering

2. **Audio Sync**: Keep visuals in sync with audio
   - Solution: Use AudioContext.currentTime

3. **Video Export**: Record canvas without lag
   - Solution: MediaRecorder with lower FPS (30)

4. **Browser Compatibility**: Different audio APIs
   - Solution: Feature detection, fallbacks

## 📝 Notes

- Keep it simple - Canvas 2D is faster to develop than WebGL
- Focus on smooth animations over complex effects
- Test with different audio sources (music, voice, ambient)
- Mobile support is bonus, desktop first
