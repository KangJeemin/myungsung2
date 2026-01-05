# Business Area Design Samples (Batch 3 - Advanced Gradients)

Here are 10 NEW design styles (numbered 21-30). Styles 5 and 10 are still in `color.md`.

## 21. Glass Neon Pulse
Combined glassmorphism with a pulsing neon border gradient.

```css
/* Base */
.circle {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(15px);
    border: 2px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
}
/* Neon Accents */
.circle-top { border-color: #00f2fe; box-shadow: 0 0 15px rgba(0, 242, 254, 0.5); }
.circle-left { border-color: #4facfe; box-shadow: 0 0 15px rgba(79, 172, 254, 0.5); }
.circle-right { border-color: #f093fb; box-shadow: 0 0 15px rgba(240, 147, 251, 0.5); }
.circle:hover { background: rgba(255, 255, 255, 0.1); transform: scale(1.05); }
.circle-label { color: white; text-shadow: 0 0 10px currentColor; }
```

## 22. Cyberpunk Fusion
Dark base with sharp, futuristic magenta and cyan gradients.

```css
/* Base */
.circle { background: #080808; border: 1px solid #333; }
/* Gradients */
.circle-top { background: linear-gradient(135deg, #ff00ff, #00ffff); }
.circle-left { background: linear-gradient(135deg, #00ffff, #ff00ff); }
.circle-right { background: linear-gradient(135deg, #7000ff, #00ffff); }
.circle:hover { filter: hue-rotate(90deg); transform: scale(1.05); }
.circle-label { color: #fff; font-weight: 900; transform: skewX(-5deg); }
```

## 23. Liquid Amber
Rich, viscous-looking orange and deep red radial gradients.

```css
/* Base */
.circle { box-shadow: 0 10px 40px rgba(124, 45, 18, 0.4); }
/* Gradients */
.circle-top { background: radial-gradient(circle at 30% 30%, #fbbf24, #92400e); }
.circle-left { background: radial-gradient(circle at 70% 30%, #f59e0b, #78350f); }
.circle-right { background: radial-gradient(circle at 50% 50%, #ea580c, #451a03); }
.circle:hover { transform: scale(1.03); filter: brightness(1.2); }
.circle-label { color: #fef3c7; text-shadow: 0 2px 4px rgba(0,0,0,0.5); }
```

## 24. Deep Sea Emerald
Vertical gradients of deep forest green and teal.

```css
/* Base */
.circle { border: 1px solid rgba(16, 185, 129, 0.2); }
/* Gradients */
.circle-top { background: linear-gradient(to bottom, #065f46, #022c22); }
.circle-left { background: linear-gradient(to bottom, #064e3b, #064e3b); }
.circle-right { background: linear-gradient(to bottom, #10b981, #064e3b); }
.circle:hover { box-shadow: 0 0 30px #10b981; }
.circle-label { color: #ecfdf5; }
```

## 25. Aurora Borealis
Soft, flowing horizontal gradients of green, purple, and blue.

```css
/* Base */
.circle { transition: all 1s ease; }
/* Gradients */
.circle-top { background: linear-gradient(to right, #00f2fe 0%, #4facfe 100%); }
.circle-left { background: linear-gradient(to right, #667eea 0%, #764ba2 100%); }
.circle-right { background: linear-gradient(to right, #b8cbb8 0%, #b8cbb8 0%, #b465da 0%, #cf6cc9 33%, #ee609c 66%, #ee609c 100%); }
.circle:hover { filter: contrast(1.5); transform: translateY(-10px); }
.circle-label { color: white; text-shadow: 0 0 15px rgba(255,255,255,0.5); }
```

## 26. Claymorphic Soft
Thick inset shadows with very soft pastel gradients.

```css
/* Base */
.circle {
    background: #f0f2f5;
    box-shadow: 20px 20px 60px #bebebe, inset 10px 10px 20px #ffffff;
    border: none;
}
/* Gradient Accents */
.circle-top { background: radial-gradient(circle at 30% 30%, #fff, #ffedd5); }
.circle-left { background: radial-gradient(circle at 30% 30%, #fff, #dcfce7); }
.circle-right { background: radial-gradient(circle at 30% 30%, #fff, #dbeafe); }
.circle:hover { box-shadow: inset 10px 10px 20px #bebebe, inset -10px -10px 20px #ffffff; }
.circle-label { color: #475569; }
```

## 27. Night Vision (Matrix)
Black base with glowing green radial "scans".

```css
/* Base */
.circle { background: #000; border: 1px solid #003b00; }
/* Gradients */
.circle-top { background: radial-gradient(circle, #00ff41 0%, #000 70%); }
.circle-left { background: radial-gradient(circle, #008f11 0%, #000 70%); }
.circle-right { background: radial-gradient(circle, #003b00 0%, #000 70%); }
.circle:hover { filter: brightness(1.5); box-shadow: 0 0 20px #00ff41; }
.circle-label { color: #00ff41; font-family: 'Courier New', monospace; text-shadow: 0 0 5px #00ff41; }
```

## 28. Golden Silk
Smooth, silky diagonal gradients of gold and brass.

```css
/* Base */
.circle { border: 1px solid #b45309; }
/* Gradients */
.circle-top { background: linear-gradient(135deg, #fde68a, #b45309); }
.circle-left { background: linear-gradient(135deg, #fbbf24, #92400e); }
.circle-right { background: linear-gradient(135deg, #d97706, #78350f); }
.circle:hover { transform: scale(1.05); filter: contrast(1.1); }
.circle-label { color: #78350f; text-shadow: 0 1px 0 rgba(255,255,255,0.5); }
```

## 29. Ultraviolet Wave
Deep purple to electric blue linear gradients.

```css
/* Base */
.circle { box-shadow: 0 10px 30px rgba(88, 28, 135, 0.4); }
/* Gradients */
.circle-top { background: linear-gradient(to top right, #3b0764, #7e22ce); }
.circle-left { background: linear-gradient(to top right, #1e1b4b, #3b82f6); }
.circle-right { background: linear-gradient(to top right, #4c1d95, #c026d3); }
.circle:hover { filter: brightness(1.3); transform: translateY(-5px); }
.circle-label { color: #f5f3ff; text-shadow: 0 0 10px #a855f7; }
```

## 30. Candy Gloss
Highly reflective, sweet-colored gradients with a white highlight tip.

```css
/* Base */
.circle { box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
/* Gradients */
.circle-top { background: radial-gradient(circle at 30% 20%, #ffffff 0%, #fb7185 40%, #be123c 100%); }
.circle-left { background: radial-gradient(circle at 30% 20%, #ffffff 0%, #60a5fa 40%, #1d4ed8 100%); }
.circle-right { background: radial-gradient(circle at 30% 20%, #ffffff 0%, #34d399 40%, #047857 100%); }
.circle:hover { transform: scale(1.1); }
.circle-label { color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.2); }
```
