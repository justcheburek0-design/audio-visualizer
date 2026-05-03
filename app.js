// Main Application Logic
const canvas = document.getElementById('visualizer');
const visualizer = new Visualizer(canvas);
const audioEngine = new AudioEngine();
const recorder = new VideoRecorder(canvas);
const waveform = new WaveformPreview(canvas, audioEngine);
const spectrum = new SpectrumAnalyzer(canvas, audioEngine);
const perfMonitor = new PerformanceMonitor(canvas);
const helpOverlay = new HelpOverlay(canvas);

let animationId = null;
let fpsCounter = 0;
let lastFpsUpdate = Date.now();
let recordedBlob = null;

// Easter egg - Rainbow mode
let keySequence = [];
const secretCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
let rainbowMode = false;

// Demo mode
let demoMode = false;
let demoModeInterval = null;
const demoModes = ['particles', 'waves', 'bars', 'spiral', 'galaxy', 'dna'];
let currentDemoIndex = 0;

// UI Elements
const micBtn = document.getElementById('micBtn');
const fileInput = document.getElementById('fileInput');
const playPauseBtn = document.getElementById('playPauseBtn');
const recordBtn = document.getElementById('recordBtn');
const downloadBtn = document.getElementById('downloadBtn');
const particleSlider = document.getElementById('particleSlider');
const sensitivitySlider = document.getElementById('sensitivitySlider');
const modeBtns = document.querySelectorAll('.mode-btn');
const colorBtns = document.querySelectorAll('.color-btn');
const fpsDisplay = document.getElementById('fps');
const audioStatus = document.getElementById('audioStatus');
const particleCountDisplay = document.getElementById('particleCount');
const sensitivityDisplay = document.getElementById('sensitivity');
const bpmDisplay = document.getElementById('bpm');
const beatDisplay = document.getElementById('beat');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const savePresetBtn = document.getElementById('savePresetBtn');
const loadPresetBtn = document.getElementById('loadPresetBtn');
const screenshotBtn = document.getElementById('screenshotBtn');
const demoModeBtn = document.getElementById('demoModeBtn');
const helpBtn = document.getElementById('helpBtn');

// Mode Selection
modeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        modeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        visualizer.setMode(btn.dataset.mode);
    });
});

// Color Selection
colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        visualizer.setColorScheme(btn.dataset.color);
    });
});

// Microphone
micBtn.addEventListener('click', async () => {
    const success = await audioEngine.initMicrophone();
    if (success) {
        audioStatus.textContent = 'Microphone active';
        micBtn.disabled = true;
        startAnimation();
    } else {
        alert('Microphone access denied. Please allow microphone access.');
    }
});

// File Upload
fileInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const success = await audioEngine.initAudioFile(file);
    if (success) {
        audioStatus.textContent = file.name;
        playPauseBtn.disabled = false;
        playPauseBtn.textContent = '▶️ Play';
        startAnimation();
    } else {
        alert('Error loading audio file.');
    }
});

// Play/Pause
playPauseBtn.addEventListener('click', () => {
    if (audioEngine.isPlaying) {
        audioEngine.pause();
        playPauseBtn.textContent = '▶️ Play';
    } else {
        audioEngine.play();
        playPauseBtn.textContent = '⏸️ Pause';
    }
});

// Record
recordBtn.addEventListener('click', async () => {
    if (recorder.isRecording) {
        recordBtn.textContent = '⏺️ Record';
        recordBtn.classList.remove('recording');
        
        recordedBlob = await recorder.stop();
        
        if (recordedBlob) {
            downloadBtn.style.display = 'inline-block';
        }
    } else {
        recorder.start();
        recordBtn.textContent = '⏹️ Stop';
        recordBtn.classList.add('recording');
        downloadBtn.style.display = 'none';
    }
});

// Download
downloadBtn.addEventListener('click', () => {
    if (recordedBlob) {
        recorder.download(recordedBlob);
    }
});

// Particle Count Slider
particleSlider.addEventListener('input', (e) => {
    const count = parseInt(e.target.value);
    particleCountDisplay.textContent = count;
    visualizer.setParticleCount(count);
});

// Sensitivity Slider
sensitivitySlider.addEventListener('input', (e) => {
    const sensitivity = parseInt(e.target.value);
    sensitivityDisplay.textContent = sensitivity;
    visualizer.sensitivity = sensitivity;
});

// Fullscreen Button
fullscreenBtn.addEventListener('click', () => {
    toggleFullscreen();
});

// Save Preset
savePresetBtn.addEventListener('click', () => {
    const preset = {
        mode: visualizer.mode,
        colorScheme: visualizer.colorScheme,
        particleCount: visualizer.particleCount,
        sensitivity: visualizer.sensitivity
    };
    
    localStorage.setItem('audioVisualizerPreset', JSON.stringify(preset));
    
    savePresetBtn.textContent = '✅ Saved!';
    setTimeout(() => {
        savePresetBtn.textContent = '💾 Save';
    }, 1000);
});

// Load Preset
loadPresetBtn.addEventListener('click', () => {
    const presetData = localStorage.getItem('audioVisualizerPreset');
    
    if (!presetData) {
        alert('No preset saved yet!');
        return;
    }
    
    const preset = JSON.parse(presetData);
    
    visualizer.setMode(preset.mode);
    visualizer.setColorScheme(preset.colorScheme);
    visualizer.setParticleCount(preset.particleCount);
    visualizer.sensitivity = preset.sensitivity;
    
    modeBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.mode === preset.mode);
    });
    
    particleSlider.value = preset.particleCount;
    particleCountDisplay.textContent = preset.particleCount;
    
    sensitivitySlider.value = preset.sensitivity;
    sensitivityDisplay.textContent = preset.sensitivity;
    
    loadPresetBtn.textContent = '✅ Loaded!';
    setTimeout(() => {
        loadPresetBtn.textContent = '📂 Load';
    }, 1000);
});

// Screenshot
screenshotBtn.addEventListener('click', () => {
    canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `audio-visualizer-${Date.now()}.png`;
        a.click();
        URL.revokeObjectURL(url);
        
        screenshotBtn.textContent = '✅ Saved!';
        setTimeout(() => {
            screenshotBtn.textContent = '📷 Screenshot';
        }, 1000);
    });
});

// Demo Mode
demoModeBtn.addEventListener('click', () => {
    demoMode = !demoMode;
    
    if (demoMode) {
        demoModeBtn.textContent = '⏸️ Stop Demo';
        demoModeBtn.style.background = 'rgba(255, 165, 0, 0.3)';
        
        // Change mode every 10 seconds
        demoModeInterval = setInterval(() => {
            currentDemoIndex = (currentDemoIndex + 1) % demoModes.length;
            const mode = demoModes[currentDemoIndex];
            visualizer.setMode(mode);
            
            // Update UI
            modeBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.mode === mode);
            });
            
            // Also cycle color schemes
            const schemes = ['neon', 'fire', 'ocean', 'sunset', 'forest'];
            const schemeIndex = currentDemoIndex % schemes.length;
            visualizer.setColorScheme(schemes[schemeIndex]);
        }, 10000);
    } else {
        demoModeBtn.textContent = '🎬 Demo';
        demoModeBtn.style.background = '';
        
        if (demoModeInterval) {
            clearInterval(demoModeInterval);
            demoModeInterval = null;
        }
    }
});

// Keyboard Shortcuts
document.addEventListener('keydown', (e) => {
    // Easter egg detection
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        keySequence.push(e.code);
        if (keySequence.length > secretCode.length) {
            keySequence.shift();
        }
        
        if (JSON.stringify(keySequence) === JSON.stringify(secretCode)) {
            rainbowMode = !rainbowMode;
            keySequence = [];
            
            if (rainbowMode) {
                audioStatus.textContent = '🌈 RAINBOW MODE ACTIVATED!';
                setTimeout(() => {
                    audioStatus.textContent = audioEngine.isPlaying ? 'Playing' : 'No input';
                }, 2000);
            }
        }
    }
    
    if (e.code === 'Space') {
        e.preventDefault();
        if (audioEngine.audioElement) {
            playPauseBtn.click();
        }
    } else if (e.code === 'Digit1') {
        modeBtns[0].click();
    } else if (e.code === 'Digit2') {
        modeBtns[1].click();
    } else if (e.code === 'Digit3') {
        modeBtns[2].click();
    } else if (e.code === 'Digit4') {
        modeBtns[3].click();
    } else if (e.code === 'Digit5') {
        modeBtns[4].click();
    } else if (e.code === 'Digit6') {
        modeBtns[5].click();
    } else if (e.code === 'KeyF') {
        e.preventDefault();
        toggleFullscreen();
    } else if (e.code === 'KeyS' && e.ctrlKey) {
        e.preventDefault();
        savePresetBtn.click();
    } else if (e.code === 'KeyL' && e.ctrlKey) {
        e.preventDefault();
        loadPresetBtn.click();
    } else if (e.code === 'KeyP') {
        e.preventDefault();
        screenshotBtn.click();
    } else if (e.code === 'KeyR' && !e.ctrlKey) {
        e.preventDefault();
        recordBtn.click();
    } else if (e.code === 'KeyD') {
        e.preventDefault();
        demoModeBtn.click();
    } else if (e.code === 'KeyA') {
        e.preventDefault();
        spectrum.toggle();
    } else if (e.code === 'KeyM') {
        e.preventDefault();
        perfMonitor.toggle();
    } else if (e.code === 'KeyH' || e.code === 'Escape') {
        e.preventDefault();
        helpOverlay.toggle();
    }
});

// Help Button
helpBtn.addEventListener('click', () => {
    helpOverlay.toggle();
});

// Fullscreen toggle
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Animation Loop
function animate() {
    animationId = requestAnimationFrame(animate);

    perfMonitor.update();

    visualizer.update(audioEngine);
    visualizer.draw(audioEngine);

    // Rainbow mode effect
    if (rainbowMode) {
        const hue = (Date.now() * 0.1) % 360;
        visualizer.colorScheme = 'neon';
        
        // Add rainbow overlay
        const gradient = visualizer.ctx.createLinearGradient(0, 0, visualizer.width, visualizer.height);
        gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.1)`);
        gradient.addColorStop(0.5, `hsla(${(hue + 120) % 360}, 100%, 50%, 0.1)`);
        gradient.addColorStop(1, `hsla(${(hue + 240) % 360}, 100%, 50%, 0.1)`);
        
        visualizer.ctx.fillStyle = gradient;
        visualizer.ctx.fillRect(0, 0, visualizer.width, visualizer.height);
    }

    // Update and draw waveform
    waveform.update();
    waveform.draw();

    // Draw spectrum analyzer
    spectrum.draw();

    // Draw performance monitor
    perfMonitor.draw();

    // Draw help overlay (on top of everything)
    helpOverlay.draw();

    // Beat detection
    if (audioEngine.detectBeat()) {
        beatDisplay.textContent = '🔴';
        setTimeout(() => beatDisplay.textContent = '--', 100);
    }

    // Update BPM
    const bpm = audioEngine.getBPM();
    if (bpm > 0) {
        bpmDisplay.textContent = bpm;
    }

    // FPS Counter
    fpsCounter++;
    const now = Date.now();
    if (now - lastFpsUpdate >= 1000) {
        fpsDisplay.textContent = fpsCounter;
        fpsCounter = 0;
        lastFpsUpdate = now;
    }
}

function startAnimation() {
    if (!animationId) {
        animate();
    }
}

// Start with demo particles (no audio)
startAnimation();

// Auto-load preset if exists
window.addEventListener('load', () => {
    const presetData = localStorage.getItem('audioVisualizerPreset');
    if (presetData) {
        try {
            const preset = JSON.parse(presetData);
            
            visualizer.setMode(preset.mode);
            visualizer.setColorScheme(preset.colorScheme);
            visualizer.setParticleCount(preset.particleCount);
            visualizer.sensitivity = preset.sensitivity;
            
            modeBtns.forEach(btn => {
                btn.classList.toggle('active', btn.dataset.mode === preset.mode);
            });
            
            particleSlider.value = preset.particleCount;
            particleCountDisplay.textContent = preset.particleCount;
            
            sensitivitySlider.value = preset.sensitivity;
            sensitivityDisplay.textContent = preset.sensitivity;
        } catch (e) {
            console.error('Failed to load preset:', e);
        }
    }
});
