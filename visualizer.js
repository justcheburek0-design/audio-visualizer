// Visualizer - Particle System & Rendering
class Visualizer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.mode = 'particles';
        this.colorScheme = 'neon';
        this.particleCount = 500;
        this.sensitivity = 50;
        this.mouse = { x: 0, y: 0 };
        
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Mouse tracking
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });
        
        // Touch support
        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const touch = e.touches[0];
            this.mouse.x = touch.clientX - rect.left;
            this.mouse.y = touch.clientY - rect.top;
        });
        
        // Double tap to change color scheme
        let lastTap = 0;
        canvas.addEventListener('touchend', (e) => {
            const now = Date.now();
            if (now - lastTap < 300) {
                // Double tap detected
                const schemes = ['neon', 'fire', 'ocean', 'sunset', 'forest'];
                const currentIndex = schemes.indexOf(this.colorScheme);
                const nextIndex = (currentIndex + 1) % schemes.length;
                this.setColorScheme(schemes[nextIndex]);
            }
            lastTap = now;
        });
        
        this.initParticles();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.width = this.canvas.width;
        this.height = this.canvas.height;
    }

    initParticles() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                size: Math.random() * 3 + 1,
                baseSize: Math.random() * 3 + 1,
                frequency: Math.floor(Math.random() * 3), // 0=bass, 1=mid, 2=treble
                hue: Math.random() * 360
            });
        }
    }

    setParticleCount(count) {
        this.particleCount = count;
        this.initParticles();
    }

    setMode(mode) {
        this.mode = mode;
    }

    setColorScheme(scheme) {
        this.colorScheme = scheme;
    }

    getColor(hue, alpha = 1) {
        const schemes = {
            neon: { h: [180, 300], s: 100, l: 50 },
            fire: { h: [0, 60], s: 100, l: 50 },
            ocean: { h: [180, 220], s: 100, l: 50 },
            sunset: { h: [0, 45], s: 100, l: 60 },
            forest: { h: [90, 150], s: 100, l: 50 }
        };

        const scheme = schemes[this.colorScheme] || schemes.neon;
        const h = scheme.h[0] + (hue / 360) * (scheme.h[1] - scheme.h[0]);
        return `hsla(${h}, ${scheme.s}%, ${scheme.l}%, ${alpha})`;
    }

    update(audioEngine) {
        if (!audioEngine) return;

        const bass = audioEngine.getBassFrequency() / 255;
        const mid = audioEngine.getMidFrequency() / 255;
        const treble = audioEngine.getTrebleFrequency() / 255;
        const avg = audioEngine.getAverageFrequency() / 255;

        const sensitivity = this.sensitivity / 50;

        this.particles.forEach(p => {
            // Audio reactivity based on frequency
            let audioInfluence = 0;
            if (p.frequency === 0) audioInfluence = bass;
            else if (p.frequency === 1) audioInfluence = mid;
            else audioInfluence = treble;

            // Size pulsing
            p.size = p.baseSize + audioInfluence * 5 * sensitivity;

            // Mouse interaction
            const dx = this.mouse.x - p.x;
            const dy = this.mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 100) {
                const force = (100 - dist) / 100;
                p.vx -= (dx / dist) * force * 0.5;
                p.vy -= (dy / dist) * force * 0.5;
            }

            // Audio push
            p.vx += (Math.random() - 0.5) * audioInfluence * sensitivity;
            p.vy += (Math.random() - 0.5) * audioInfluence * sensitivity;

            // Velocity damping
            p.vx *= 0.98;
            p.vy *= 0.98;

            // Update position
            p.x += p.vx;
            p.y += p.vy;

            // Wrap around edges
            if (p.x < 0) p.x = this.width;
            if (p.x > this.width) p.x = 0;
            if (p.y < 0) p.y = this.height;
            if (p.y > this.height) p.y = 0;

            // Update hue
            p.hue = (p.hue + audioInfluence * 2) % 360;
        });
    }

    draw(audioEngine) {
        // Clear with fade effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.width, this.height);

        if (this.mode === 'particles') {
            this.drawParticles();
        } else if (this.mode === 'waves') {
            this.drawWaves(audioEngine);
        } else if (this.mode === 'bars') {
            this.drawBars(audioEngine);
        }
    }

    drawParticles() {
        this.particles.forEach(p => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            
            const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
            gradient.addColorStop(0, this.getColor(p.hue, 0.8));
            gradient.addColorStop(1, this.getColor(p.hue, 0));
            
            this.ctx.fillStyle = gradient;
            this.ctx.fill();

            // Connect nearby particles
            this.particles.forEach(p2 => {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = this.getColor(p.hue, (100 - dist) / 100 * 0.2);
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });
    }

    drawWaves(audioEngine) {
        if (!audioEngine) return;

        const data = audioEngine.getFrequencyData();
        if (!data) return;

        const sliceWidth = this.width / data.length;
        
        for (let i = 0; i < 3; i++) {
            this.ctx.beginPath();
            this.ctx.lineWidth = 2;
            
            let x = 0;
            for (let j = 0; j < data.length; j++) {
                const v = data[j] / 255;
                const y = this.height / 2 + Math.sin(j * 0.05 + Date.now() * 0.001 * (i + 1)) * v * 200 * (this.sensitivity / 50);

                if (j === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }

                x += sliceWidth;
            }

            this.ctx.strokeStyle = this.getColor(i * 120, 0.6);
            this.ctx.stroke();
        }
    }

    drawBars(audioEngine) {
        if (!audioEngine) return;

        const data = audioEngine.getFrequencyData();
        if (!data) return;

        const barCount = 64;
        const barWidth = this.width / barCount;
        const step = Math.floor(data.length / barCount);

        for (let i = 0; i < barCount; i++) {
            const value = data[i * step] / 255;
            const barHeight = value * this.height * 0.8 * (this.sensitivity / 50);
            const x = i * barWidth;
            const y = this.height - barHeight;

            // Draw bar
            const gradient = this.ctx.createLinearGradient(x, y, x, this.height);
            gradient.addColorStop(0, this.getColor((i / barCount) * 360, 0.8));
            gradient.addColorStop(1, this.getColor((i / barCount) * 360, 0.2));

            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(x, y, barWidth - 2, barHeight);

            // Add particles on top of bars
            if (value > 0.3) {
                for (let j = 0; j < 3; j++) {
                    const px = x + barWidth / 2 + (Math.random() - 0.5) * barWidth;
                    const py = y - Math.random() * 20;
                    
                    this.ctx.beginPath();
                    this.ctx.arc(px, py, 2, 0, Math.PI * 2);
                    this.ctx.fillStyle = this.getColor((i / barCount) * 360, 0.8);
                    this.ctx.fill();
                }
            }
        }
    }

    drawSpiral(audioEngine) {
        if (!audioEngine) return;

        const data = audioEngine.getFrequencyData();
        if (!data) return;

        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const maxRadius = Math.min(this.width, this.height) / 2;

        this.ctx.beginPath();
        
        for (let i = 0; i < data.length; i++) {
            const value = data[i] / 255;
            const angle = (i / data.length) * Math.PI * 8 + Date.now() * 0.001;
            const radius = (i / data.length) * maxRadius * (1 + value * (this.sensitivity / 50));
            
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
            
            // Draw particles along spiral
            if (i % 10 === 0 && value > 0.3) {
                this.ctx.save();
                this.ctx.beginPath();
                this.ctx.arc(x, y, 3 + value * 5, 0, Math.PI * 2);
                this.ctx.fillStyle = this.getColor((i / data.length) * 360, 0.8);
                this.ctx.fill();
                this.ctx.restore();
            }
        }

        this.ctx.strokeStyle = this.getColor(Date.now() * 0.1 % 360, 0.6);
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    drawGalaxy(audioEngine) {
        if (!audioEngine) return;

        const data = audioEngine.getFrequencyData();
        if (!data) return;

        const centerX = this.width / 2;
        const centerY = this.height / 2;
        const bass = audioEngine.getBassFrequency() / 255;

        // Draw rotating arms
        for (let arm = 0; arm < 3; arm++) {
            const armAngle = (arm / 3) * Math.PI * 2 + Date.now() * 0.0005;
            
            for (let i = 0; i < 100; i++) {
                const t = i / 100;
                const radius = t * Math.min(this.width, this.height) / 2;
                const angle = armAngle + t * Math.PI * 4;
                
                const dataIndex = Math.floor(t * data.length);
                const value = data[dataIndex] / 255;
                
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;
                
                const size = 2 + value * 8 * (this.sensitivity / 50) + bass * 5;
                
                this.ctx.beginPath();
                this.ctx.arc(x, y, size, 0, Math.PI * 2);
                
                const gradient = this.ctx.createRadialGradient(x, y, 0, x, y, size);
                gradient.addColorStop(0, this.getColor((t * 360 + arm * 120) % 360, 0.8));
                gradient.addColorStop(1, this.getColor((t * 360 + arm * 120) % 360, 0));
                
                this.ctx.fillStyle = gradient;
                this.ctx.fill();
            }
        }

        // Draw center core
        const coreSize = 20 + bass * 30;
        const coreGradient = this.ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, coreSize);
        coreGradient.addColorStop(0, this.getColor(0, 1));
        coreGradient.addColorStop(1, this.getColor(0, 0));
        
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, coreSize, 0, Math.PI * 2);
        this.ctx.fillStyle = coreGradient;
        this.ctx.fill();
    }

    drawDNA(audioEngine) {
        if (!audioEngine) return;

        const data = audioEngine.getFrequencyData();
        if (!data) return;

        const segments = 50;
        const spacing = this.width / segments;
        const amplitude = this.height / 4;
        const time = Date.now() * 0.001;

        // Draw two helixes
        for (let helix = 0; helix < 2; helix++) {
            this.ctx.beginPath();
            
            for (let i = 0; i < segments; i++) {
                const x = i * spacing;
                const dataIndex = Math.floor((i / segments) * data.length);
                const value = data[dataIndex] / 255;
                
                const offset = helix * Math.PI;
                const y = this.height / 2 + Math.sin(i * 0.3 + time + offset) * amplitude * (1 + value * (this.sensitivity / 50));
                
                if (i === 0) {
                    this.ctx.moveTo(x, y);
                } else {
                    this.ctx.lineTo(x, y);
                }
            }
            
            this.ctx.strokeStyle = this.getColor(helix * 180, 0.8);
            this.ctx.lineWidth = 3;
            this.ctx.stroke();
        }

        // Draw connecting bars
        for (let i = 0; i < segments; i += 2) {
            const x = i * spacing;
            const dataIndex = Math.floor((i / segments) * data.length);
            const value = data[dataIndex] / 255;
            
            const y1 = this.height / 2 + Math.sin(i * 0.3 + time) * amplitude * (1 + value * (this.sensitivity / 50));
            const y2 = this.height / 2 + Math.sin(i * 0.3 + time + Math.PI) * amplitude * (1 + value * (this.sensitivity / 50));
            
            this.ctx.beginPath();
            this.ctx.moveTo(x, y1);
            this.ctx.lineTo(x, y2);
            this.ctx.strokeStyle = this.getColor((i / segments) * 360, 0.5);
            this.ctx.lineWidth = 2;
            this.ctx.stroke();
            
            // Draw nodes
            if (value > 0.3) {
                this.ctx.beginPath();
                this.ctx.arc(x, y1, 4, 0, Math.PI * 2);
                this.ctx.fillStyle = this.getColor((i / segments) * 360, 0.8);
                this.ctx.fill();
                
                this.ctx.beginPath();
                this.ctx.arc(x, y2, 4, 0, Math.PI * 2);
                this.ctx.fillStyle = this.getColor((i / segments) * 360 + 180, 0.8);
                this.ctx.fill();
            }
        }
    }
}
