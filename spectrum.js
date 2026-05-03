// Audio Spectrum Analyzer - Visual frequency display
class SpectrumAnalyzer {
    constructor(canvas, audioEngine) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.audioEngine = audioEngine;
        this.visible = false;
    }

    toggle() {
        this.visible = !this.visible;
    }

    draw() {
        if (!this.visible || !this.audioEngine) return;

        const data = this.audioEngine.getFrequencyData();
        if (!data) return;

        const width = 300;
        const height = 150;
        const x = this.canvas.width - width - 10;
        const y = this.canvas.height - height - 10;

        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        this.ctx.fillRect(x, y, width, height);

        // Border
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, width, height);

        // Title
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 12px monospace';
        this.ctx.fillText('SPECTRUM ANALYZER', x + 10, y + 20);

        // Frequency labels
        this.ctx.font = '10px monospace';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.fillText('BASS', x + 10, y + height - 10);
        this.ctx.fillText('MID', x + width / 2 - 15, y + height - 10);
        this.ctx.fillText('TREBLE', x + width - 50, y + height - 10);

        // Draw spectrum bars
        const barCount = 64;
        const barWidth = (width - 20) / barCount;
        const maxBarHeight = height - 50;

        for (let i = 0; i < barCount; i++) {
            const dataIndex = Math.floor((i / barCount) * data.length);
            const value = data[dataIndex] / 255;
            const barHeight = value * maxBarHeight;

            const bx = x + 10 + i * barWidth;
            const by = y + 30 + maxBarHeight - barHeight;

            // Color based on frequency range
            let hue;
            if (i < barCount * 0.2) {
                hue = 0; // Red for bass
            } else if (i < barCount * 0.6) {
                hue = 120; // Green for mid
            } else {
                hue = 240; // Blue for treble
            }

            const gradient = this.ctx.createLinearGradient(bx, by, bx, by + barHeight);
            gradient.addColorStop(0, `hsla(${hue}, 100%, 50%, 0.8)`);
            gradient.addColorStop(1, `hsla(${hue}, 100%, 30%, 0.4)`);

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(bx, by, barWidth - 1, barHeight);

            // Peak indicator
            if (value > 0.8) {
                this.ctx.fillStyle = '#fff';
                this.ctx.fillRect(bx, by - 3, barWidth - 1, 2);
            }
        }

        // Frequency range indicators
        const bass = this.audioEngine.getBassFrequency() / 255;
        const mid = this.audioEngine.getMidFrequency() / 255;
        const treble = this.audioEngine.getTrebleFrequency() / 255;

        this.ctx.font = 'bold 10px monospace';
        
        // Bass meter
        this.ctx.fillStyle = `rgba(255, 0, 0, ${bass})`;
        this.ctx.fillRect(x + 10, y + height - 25, 60 * bass, 8);
        this.ctx.strokeStyle = 'rgba(255, 0, 0, 0.5)';
        this.ctx.strokeRect(x + 10, y + height - 25, 60, 8);

        // Mid meter
        this.ctx.fillStyle = `rgba(0, 255, 0, ${mid})`;
        this.ctx.fillRect(x + width / 2 - 30, y + height - 25, 60 * mid, 8);
        this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.5)';
        this.ctx.strokeRect(x + width / 2 - 30, y + height - 25, 60, 8);

        // Treble meter
        this.ctx.fillStyle = `rgba(0, 100, 255, ${treble})`;
        this.ctx.fillRect(x + width - 70, y + height - 25, 60 * treble, 8);
        this.ctx.strokeStyle = 'rgba(0, 100, 255, 0.5)';
        this.ctx.strokeRect(x + width - 70, y + height - 25, 60, 8);
    }
}
