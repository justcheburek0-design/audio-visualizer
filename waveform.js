// Waveform Preview - Shows audio waveform in real-time
class WaveformPreview {
    constructor(canvas, audioEngine) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.audioEngine = audioEngine;
        this.history = [];
        this.maxHistory = 200;
    }

    update() {
        if (!this.audioEngine) return;

        const avg = this.audioEngine.getAverageFrequency();
        this.history.push(avg);

        if (this.history.length > this.maxHistory) {
            this.history.shift();
        }
    }

    draw() {
        const width = 200;
        const height = 60;
        const x = 10;
        const y = this.canvas.height - height - 10;

        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(x, y, width, height);

        // Border
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.3)';
        this.ctx.strokeRect(x, y, width, height);

        // Waveform
        this.ctx.beginPath();
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.lineWidth = 2;

        const step = width / this.maxHistory;
        
        for (let i = 0; i < this.history.length; i++) {
            const value = this.history[i] / 255;
            const px = x + i * step;
            const py = y + height - (value * height);

            if (i === 0) {
                this.ctx.moveTo(px, py);
            } else {
                this.ctx.lineTo(px, py);
            }
        }

        this.ctx.stroke();

        // Label
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = '10px monospace';
        this.ctx.fillText('WAVEFORM', x + 5, y + 12);
    }
}
