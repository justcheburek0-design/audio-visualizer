// Help Overlay - Keyboard shortcuts and tips
class HelpOverlay {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.visible = false;
    }

    toggle() {
        this.visible = !this.visible;
    }

    draw() {
        if (!this.visible) return;

        const width = 500;
        const height = 600;
        const x = (this.canvas.width - width) / 2;
        const y = (this.canvas.height - height) / 2;

        // Semi-transparent background
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.9)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Help panel
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.95)';
        this.ctx.fillRect(x, y, width, height);

        // Border with glow
        this.ctx.strokeStyle = '#00ffff';
        this.ctx.lineWidth = 3;
        this.ctx.shadowColor = '#00ffff';
        this.ctx.shadowBlur = 20;
        this.ctx.strokeRect(x, y, width, height);
        this.ctx.shadowBlur = 0;

        // Title
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 24px monospace';
        this.ctx.fillText('🎵 AUDIO VISUALIZER - HELP', x + 20, y + 40);

        // Subtitle
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
        this.ctx.font = '14px monospace';
        this.ctx.fillText('Press H to close', x + 20, y + 65);

        // Sections
        let currentY = y + 100;

        // Keyboard Shortcuts
        this.drawSection('⌨️ KEYBOARD SHORTCUTS', x + 20, currentY);
        currentY += 30;

        const shortcuts = [
            ['Space', 'Play/Pause audio'],
            ['1-6', 'Switch visualization modes'],
            ['F', 'Toggle fullscreen'],
            ['P', 'Take screenshot'],
            ['R', 'Start/Stop recording'],
            ['D', 'Toggle demo mode'],
            ['A', 'Toggle spectrum analyzer'],
            ['M', 'Toggle performance monitor'],
            ['H', 'Toggle this help'],
            ['Ctrl+S', 'Save preset'],
            ['Ctrl+L', 'Load preset']
        ];

        shortcuts.forEach(([key, desc]) => {
            this.drawShortcut(key, desc, x + 30, currentY);
            currentY += 25;
        });

        currentY += 20;

        // Visualization Modes
        this.drawSection('🎨 VISUALIZATION MODES', x + 20, currentY);
        currentY += 30;

        const modes = [
            ['1', 'Particles - Floating particles'],
            ['2', 'Waves - Flowing sine waves'],
            ['3', 'Bars - Frequency bars'],
            ['4', 'Spiral - Rotating spiral'],
            ['5', 'Galaxy - Three-armed galaxy'],
            ['6', 'DNA - Double helix']
        ];

        modes.forEach(([key, desc]) => {
            this.drawShortcut(key, desc, x + 30, currentY);
            currentY += 25;
        });

        currentY += 20;

        // Easter Eggs
        this.drawSection('🎁 EASTER EGGS', x + 20, currentY);
        currentY += 30;

        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        this.ctx.font = '12px monospace';
        this.ctx.fillText('↑↑↓↓←→←→ - Rainbow Mode', x + 30, currentY);
        currentY += 20;
        this.ctx.fillText('Double-tap (mobile) - Change color', x + 30, currentY);

        // Close hint
        currentY = y + height - 30;
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 14px monospace';
        this.ctx.fillText('Press H or ESC to close', x + width / 2 - 100, currentY);
    }

    drawSection(title, x, y) {
        this.ctx.fillStyle = '#ff00ff';
        this.ctx.font = 'bold 16px monospace';
        this.ctx.fillText(title, x, y);
    }

    drawShortcut(key, description, x, y) {
        // Key background
        this.ctx.fillStyle = 'rgba(0, 255, 255, 0.2)';
        this.ctx.fillRect(x, y - 15, 80, 20);
        
        // Key border
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.5)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(x, y - 15, 80, 20);

        // Key text
        this.ctx.fillStyle = '#00ffff';
        this.ctx.font = 'bold 12px monospace';
        this.ctx.fillText(key, x + 5, y);

        // Description
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        this.ctx.font = '12px monospace';
        this.ctx.fillText(description, x + 90, y);
    }
}
