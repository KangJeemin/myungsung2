## 5. Midnight Aurora (Dark Neon)
Dark bases with bright, glowing gradient accents.

```css
/* Base */
.circle {
    background: #020617; /* Dark Base */
    border: 2px solid transparent; /* Prepare for clip */
    box-shadow: 0 0 25px rgba(0,0,0,0.8);
}
/* Gradient Borders/Fill simulated */
.circle-top { background: radial-gradient(circle at top left, #3b82f6, #020617 70%); border-top: 2px solid #3b82f6; }
.circle-left { background: radial-gradient(circle at bottom left, #10b981, #020617 70%); border-left: 2px solid #10b981; }
.circle-right { background: radial-gradient(circle at bottom right, #8b5cf6, #020617 70%); border-right: 2px solid #8b5cf6; }
.circle:hover { background: #0f172a; }
.circle-label { color: white; text-shadow: 0 0 8px currentColor; }
```


## 10. Deep Space (Dark Indigo/Black)
Very dark gradients with subtle star-like hints.

```css
/* Base */
.circle {
    box-shadow: 0 20px 60px rgba(0,0,0,0.6);
    border: 1px solid rgba(99, 102, 241, 0.3);
}
/* Gradients */
.circle-top { background: radial-gradient(circle at 30% 30%, #4338ca, #1e1b4b); }
.circle-left { background: radial-gradient(circle at 70% 30%, #3730a3, #020617); }
.circle-right { background: radial-gradient(circle at 50% 50%, #312e81, #000000); }
.circle:hover { border-color: #818cf8; transform: translateY(-5px); }
.circle-label { color: white; text-shadow: 0 0 15px rgba(129, 140, 248, 0.8); }
```
## 13. Frozen Glass (Ice Theme)
Crisp, cold white and light blue gradients with a sharp glass feel.

```css
/* Base */
.circle {
    background: linear-gradient(135deg, rgba(255,255,255,0.4), rgba(255,255,255,0.1));
    border: 1px solid #e0f2fe;
    backdrop-filter: blur(20px);
}
/* Individual Glows */
.circle-top { box-shadow: 0 0 20px rgba(186, 230, 253, 0.5); }
.circle-left { box-shadow: 0 0 20px rgba(125, 211, 252, 0.5); }
.circle-right { box-shadow: 0 0 20px rgba(56, 189, 248, 0.5); }
.circle:hover { background: rgba(255,255,255,0.5); }
.circle-label { color: #0369a1; text-shadow: 0 0 10px white; }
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