// Audio Engine - Web Audio API Handler
class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.analyser = null;
        this.dataArray = null;
        this.bufferLength = 0;
        this.source = null;
        this.audioElement = null;
        this.stream = null;
        this.isPlaying = false;
        
        // Beat detection
        this.beatThreshold = 1.3;
        this.beatDecay = 0.98;
        this.beatValue = 0;
        this.lastBeatTime = 0;
        this.beatHistory = [];
    }

    async initMicrophone() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 2048;
            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);

            this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            this.source = this.audioContext.createMediaStreamSource(this.stream);
            this.source.connect(this.analyser);
            
            this.isPlaying = true;
            return true;
        } catch (error) {
            console.error('Microphone access denied:', error);
            return false;
        }
    }

    async initAudioFile(file) {
        try {
            if (this.audioContext) {
                await this.audioContext.close();
            }

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.analyser = this.audioContext.createAnalyser();
            this.analyser.fftSize = 2048;
            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);

            // Create audio element
            this.audioElement = new Audio();
            this.audioElement.src = URL.createObjectURL(file);
            
            this.source = this.audioContext.createMediaElementSource(this.audioElement);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioContext.destination);

            return true;
        } catch (error) {
            console.error('Error loading audio file:', error);
            return false;
        }
    }

    play() {
        if (this.audioElement) {
            this.audioElement.play();
            this.isPlaying = true;
        }
    }

    pause() {
        if (this.audioElement) {
            this.audioElement.pause();
            this.isPlaying = false;
        }
    }

    getFrequencyData() {
        if (this.analyser) {
            this.analyser.getByteFrequencyData(this.dataArray);
            return this.dataArray;
        }
        return null;
    }

    getAverageFrequency() {
        const data = this.getFrequencyData();
        if (!data) return 0;
        
        const sum = data.reduce((a, b) => a + b, 0);
        return sum / data.length;
    }

    getBassFrequency() {
        const data = this.getFrequencyData();
        if (!data) return 0;
        
        // Bass range: first 10% of frequencies
        const bassRange = Math.floor(this.bufferLength * 0.1);
        const bassData = data.slice(0, bassRange);
        const sum = bassData.reduce((a, b) => a + b, 0);
        return sum / bassRange;
    }

    getMidFrequency() {
        const data = this.getFrequencyData();
        if (!data) return 0;
        
        // Mid range: 10-50% of frequencies
        const start = Math.floor(this.bufferLength * 0.1);
        const end = Math.floor(this.bufferLength * 0.5);
        const midData = data.slice(start, end);
        const sum = midData.reduce((a, b) => a + b, 0);
        return sum / midData.length;
    }

    getTrebleFrequency() {
        const data = this.getFrequencyData();
        if (!data) return 0;
        
        // Treble range: last 50% of frequencies
        const start = Math.floor(this.bufferLength * 0.5);
        const trebleData = data.slice(start);
        const sum = trebleData.reduce((a, b) => a + b, 0);
        return sum / trebleData.length;
    }

    detectBeat() {
        const bass = this.getBassFrequency();
        const now = Date.now();
        
        // Decay previous beat
        this.beatValue *= this.beatDecay;
        
        // Detect new beat
        if (bass > this.beatThreshold * 100 && now - this.lastBeatTime > 200) {
            this.beatValue = 1;
            this.lastBeatTime = now;
            this.beatHistory.push(now);
            
            // Keep only last 10 beats
            if (this.beatHistory.length > 10) {
                this.beatHistory.shift();
            }
            
            return true;
        }
        
        return false;
    }
    
    getBPM() {
        if (this.beatHistory.length < 2) return 0;
        
        const intervals = [];
        for (let i = 1; i < this.beatHistory.length; i++) {
            intervals.push(this.beatHistory[i] - this.beatHistory[i - 1]);
        }
        
        const avgInterval = intervals.reduce((a, b) => a + b, 0) / intervals.length;
        return Math.round(60000 / avgInterval);
    }

    stop() {
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
        }
        if (this.audioElement) {
            this.audioElement.pause();
            this.audioElement.src = '';
        }
        if (this.audioContext) {
            this.audioContext.close();
        }
        this.isPlaying = false;
    }
}
