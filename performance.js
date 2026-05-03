// Performance Monitor - Detailed performance statistics
class PerformanceMonitor {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.visible = false;
        
        this.frameCount = 0;
        this.lastTime = performance.now();
        this.fps = 60;
        this.frameTime = 0;
        this.minFps = 60;
        this.maxFps = 60;
        
        this.history = {
            fps: [],
            frameTime: []
        };
        this.maxHistory = 60;
    }

    toggle() {
        this.visible = !this.visible;
        if (this.visible) {
            this.reset();
        }
    }

    reset() {
        this.minFps = 60;
        this.maxFps = 60;
        this.history.fps = [];
        this.history.frameTime = [];
    }

    update() {
        const now = performance.now();
        this.frameTime = now - this.lastTime;
        this.lastTime = now;
        
        this.frameCount++;
        
        // Calculate FPS
        this.fps = Math.round(1000 / this.frameTime);
        
        // Track min/max
        if (this.fps < this.minFps) this.minFps = this.fps;
        if (this.fps > this.maxFps) this.maxFps = this.fps;
        
        // Update history
        this.history.fps.push(this.fps);
        this.history.frameTime.push(this.frameTime);
        
        if (this.history.fps.length > this.maxHistory) {
            this.history.fps.shift();
            this.history.frameTime.shift();
        }
    }

    draw() {
        if (!this.visible) return;

        const width = 300;
        const height = 250;
        const x = 10;
        const y = 10;

        // Background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        this.ctx.fillRect(x, y, width, height);

        // Border
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        this.ctx.lineWidth = 2;
        this.ctx.strokeRect(x, y, width, height);

        // Title
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 14px monospace';
        this.ctx.fillText('⚡ PERFORMANCE MONITOR', x + 10, y + 20);

        let currentY = y + 45;

        // Current FPS
        this.drawStat('FPS', this.fps.toString(), this.getFpsColor(this.fps), x + 10, currentY);
        currentY += 25;

        // Frame time
        this.drawStat('Frame Time', `${this.frameTime.toFixed(2)}ms`, this.getFrameTimeColor(this.frameTime), x + 10, currentY);
        currentY += 25;

        // Min/Max FPS
        this.drawStat('Min FPS', this.minFps.toString(), '#ff6b6b', x + 10, currentY);
        currentY += 25;
        
        this.drawStat('Max FPS', this.maxFps.toString(), '#51cf66', x + 10, currentY);
        currentY += 25;

        // Average FPS
        const avgFps = Math.round(this.history.fps.reduce((a, b) => a + b, 0) / this.history.fps.length);
        this.drawStat('Avg FPS', avgFps.toString(), this.getFpsColor(avgFps), x + 10, currentY);
        currentY += 25;

        // Frame count
        this.drawStat('Frames', this.frameCount.toString(), 'rgba(255, 255, 255, 0.7)', x + 10, currentY);
        currentY += 30;

        // FPS Graph
        this.drawGraph(x + 10, currentY, width - 20, 60);

        // Instructions
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.font = '10px monospace';
        this.ctx.fillText('Press M to toggle', x + 10, y + height - 10);
    }

    drawStat(label, value, color, x, y) {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.font = '12px monospace';
        this.ctx.fillText(label + ':', x, y);

        this.ctx.fillStyle = color;
        this.ctx.font = 'bold 12px monospace';
        this.ctx.fillText(value, x + 120, y);
    }

    drawGraph(x, y, width, height) {
        // Graph background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(x, y, width, height);

        // Graph border
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x, y, width, height);

        // 60 FPS reference line
        const refY = y + height - (60 / 120) * height;
        this.ctx.strokeStyle = 'rgba(0, 255, 0, 0.3)';
        this.ctx.beginPath();
        this.ctx.moveTo(x, refY);
        this.ctx.lineTo(x + width, refY);
        this.ctx.stroke();

        // FPS line
        if (this.history.fps.length > 1) {
            this.ctx.beginPath();
            this.ctx.strokeStyle = '#00ffff';
            this.ctx.lineWidth = 2;

            const step = width / this.maxHistory;

            for (let i = 0; i < this.history.fps.length; i++) {
                const fps = Math.min(this.history.fps[i], 120);
                const px = x + i * step;
                const py = y + height - (fps / 120) * height;

                if (i === 0) {
                    this.ctx.moveTo(px, py);
                } else {
                    this.ctx.lineTo(px, py);
                }
            }

            this.ctx.stroke();
        }

        // Labels
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        this.ctx.font = '9px monospace';
        this.ctx.fillText('120', x + 2, y + 10);
        this.ctx.fillText('60', x + 2, y + height / 2 + 3);
        this.ctx.fillText('0', x + 2, y + height - 2);
    }

    getFpsColor(fps) {
        if (fps >= 55) return '#51cf66'; // Green
        if (fps >= 30) return '#ffd93d'; // Yellow
        return '#ff6b6b'; // Red
    }

    getFrameTimeColor(ms) {
        if (ms <= 16.67) return '#51cf66'; // Green (60 FPS)
        if (ms <= 33.33) return '#ffd93d'; // Yellow (30 FPS)
        return '#ff6b6b'; // Red
    }
}
