---
title: "Cours Tailwind CSS"
subtitle: "Tailwind CSS"
tags: []
category: ""
published: true
publishDate: "2026-04-17T12:00:00.000Z"
---

# 📚 Cours simplifié : SASS & Tailwind CSS

## 🧩 Introduction
Ce cours présente deux outils essentiels en CSS :
- **SASS** : un préprocesseur CSS
- **Tailwind CSS** : un framework CSS basé sur des classes utilitaires

---

# 🟣 PARTIE 1 : SASS

## 🔹 Qu'est-ce que SASS ?
SASS est un préprocesseur CSS qui permet :
- d'utiliser des variables
- d'écrire du code plus structuré
- de réutiliser du code (mixins)

---

## ⚙️ Installation
```bash
npm install -g sass
sass --watch input.scss output.css
```

---

## 🆚 SASS vs SCSS
- `.sass` → indentation
- `.scss` → syntaxe CSS classique ✅

---

## 📦 Imbrication
```scss
body {
  margin: 0;
  h1 {
    text-transform: uppercase;
  }
}
```

---

## 🎨 Variables
```scss
$main-color: red;

.button {
  color: $main-color;
}
```

---

## 🔁 Mixins
```scss
@mixin center {
  display: flex;
  justify-content: center;
}

.container {
  @include center;
}
```

---

## 🔄 Boucles
```scss
@for $i from 1 through 3 {
  .p-#{$i} {
    padding: $i * 10px;
  }
}
```

---

## 🔀 Conditions
```scss
@if $theme == light {
  background: white;
} @else {
  background: black;
}
```

---

## 🧠 Fonctions
```scss
@function rem($px) {
  @return $px / 16 * 1rem;
}
```

---

## 🏗️ BEM
- `.block`
- `.block__element`
- `.block--modifier`

---

# 🔵 PARTIE 2 : TAILWIND CSS

## 🔹 Présentation
Framework basé sur des classes utilitaires :

```html
<div class="p-4 bg-blue-500 text-white"></div>
```

---

## ⚙️ Installation
```bash
npm install tailwindcss @tailwindcss/vite
```

```css
@import "tailwindcss";
```

---

## 🧱 Utility Classes
- `p-4`
- `text-sm`
- `bg-red-500`

---

## 📱 Responsive
```html
<div class="md:flex"></div>
```

---

## 🌙 Dark mode
```html
<div class="dark:bg-black"></div>
```

---

## 🎯 Variants
```html
<button class="hover:bg-blue-500"></button>
```

---

## 👥 Group
```html
<div class="group">
  <span class="group-hover:text-red-500">Hover</span>
</div>
```

---

## 🎨 Customisation
```css
@theme {
  --color-primary: red;
}
```

---

## ⚠️ @apply
```css
.btn {
  @apply bg-blue-500 text-white;
}
```

---

# ⚖️ Comparaison

## SASS
+ Structuré
+ Puissant

## Tailwind
+ Rapide
+ Flexible

---

# 🧪 Conclusion
👉 SASS = structure  
👉 Tailwind = rapidité  
👉 Les deux = combo parfait 🚀
