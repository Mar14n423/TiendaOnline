
# Biba — Plantilla de Tienda Estática

Plantilla limpia y minimalista (HTML/CSS/JS puros) inspirada en la demo de “Bolsas llenas de color”. Está pensada para que puedas **editar fácilmente**, publicar en GitHub Pages y extender a tu gusto.

## Estructura

```
biba-template/
├─ index.html              # Home con grid de productos y carrito lateral
├─ product.html            # Página de producto
├─ assets/
│  ├─ css/styles.css       # Estilos (ligeros, responsivos)
│  ├─ js/app.js            # Lógica de carrito (localStorage)
│  └─ img/                 # Imágenes de ejemplo (SVG)
└─ README.md
```

## Características

- Navegación superior con enlaces y botón de **Carrito** con **contador**.
- **Carrito lateral (drawer)** con añadir/quitar, cantidades y total estimado (persistencia en `localStorage`).
- **Página de producto** con selector de cantidad, código de promoción (campo demostrativo) y total dinámico.
- Diseño responsive y fácil de tematizar desde `assets/css/styles.css`.

## Personalización rápida

1. **Colores y tipografía:** edita variables CSS en `:root` dentro de `assets/css/styles.css`.
2. **Productos:** duplica tarjetas en `index.html`. Cambia `data-add` (id, title, price, image).
3. **Imágenes:** reemplaza los SVG en `assets/img/` por tus fotos (mismo nombre o actualiza rutas).
4. **Textos:** “Biba” es de ejemplo, cámbialo sin problema.

## Cómo publicar en GitHub Pages

1. Crea un repositorio (por ejemplo `biba-template`).
2. Sube todo el contenido de esta carpeta (no la carpeta contenedora si la hay).
3. En **Settings → Pages**, selecciona **Source: Deploy from a branch**, **Branch: main**, **/ (root)**.
4. Guarda. Tu sitio quedará disponible en `https://tu-usuario.github.io/biba-template`.

## Extensiones sugeridas

- Conectar un backend o servicio de checkout real (Stripe, Mercado Pago, etc.).
- Generar página de **carrito** propiamente dicha y **checkout**.
- Añadir variantes, inventario y comentarios.

> Nota: Esta plantilla es totalmente estática para que tengas control total. No depende de archivos generados por Wix ni de su JS.
