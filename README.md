# Apartamento La Hacienda — Landing page

Landing de una sola página para vender el apartamento remodelado en La Hacienda, Cali. Sitio estático (HTML + CSS puro + JS vanilla), sin frameworks, sin backend y sin paso de build.

## El concepto

La página no es una ficha técnica: es **una visita guiada**. Tras la portada viene el **tour 3D de Matterport embebido** (arriba, como gancho principal), y luego "el recorrido" — una galería numerada (01 → 07) con la sala como foto destacada apaisada y las demás en cuadrícula (2 columnas en móvil, 3 en desktop), cada una con su número, nombre y una micro-nota. Compacta y volcada a la imagen. Los datos duros (alcoba de servicio, depósito, parqueaderos) van integrados donde corresponden, no en tablas de íconos.

La paleta sale de los muebles de las fotos: **turquesa** (las sillas de la sala) y **naranja** (el sofá del estar) sobre papel cálido y tinta. Tipografía: **Bricolage Grotesque** (display) + **Instrument Sans** (texto), vía Google Fonts. Sin logos ni marca: la única identidad es el apartamento.

## Estructura

```
web/
├── index.html            ← toda la página (una sola URL)
├── css/styles.css        ← todo el diseño (CSS puro, custom properties)
├── js/main.js             ← reveal on scroll, lightbox, año del footer (~60 líneas)
├── assets/img/            ← fotos optimizadas (JPEG, 3 tamaños por foto para srcset)
├── assets/icons/          ← favicon neutro (punto naranja) + apple-touch-icon
└── README.md               ← este archivo
```

Las fotos originales sin procesar están en `../originals/` (no hacen falta para desplegar).

## Cómo verlo en local

```bash
cd web
python3 -m http.server 8080
# abre http://localhost:8080
```

No abras `index.html` con doble clic (`file://`) — usa siempre un servidor local.

## Datos ya configurados

- **Publicado en**: https://kansoft4.github.io/apartamento-la-hacienda/ (GitHub Pages, rama `main`, raíz). El canonical, Open Graph y JSON-LD ya apuntan a esa URL.

- **WhatsApp**: `573107638296` (Sally) en los 5 llamados a la acción — barra superior, portada, banda del tour, cierre y botón flotante. Si cambia, busca `573107638296` en `index.html`.
- **Contacto visible**: "Te atiende Sally · +57 310 763 8296" en el cierre.
- **Tour 3D**: Matterport `ePz9Rm7s9eg` embebido en la banda del tour. Para cambiarlo, reemplaza el `?m=` del `<iframe>` en `index.html`. (No usa `play=1` a propósito: muestra la portada con botón de reproducir y no consume datos hasta que lo tocan.)

## Placeholders pendientes

| Placeholder | Dónde | Qué poner |
|---|---|---|
| `[UBICACIÓN/MAPA]` | Comentario sobre el iframe de Google Maps | Ajusta el `q=` con la dirección exacta cuando se autorice |
| `[PUNTOS_DE_REFERENCIA]` | Comentario en "El barrio" | Opcional: 2-3 referencias reales cercanas |

Tip: `grep -rn "UBICACIÓN/MAPA\|PUNTOS_DE_REFERENCIA" .`

## Nota sobre caché

Los enlaces a `css/styles.css` y `js/main.js` llevan `?v=N`. Si editas esos archivos y no ves los cambios, sube el número (`?v=6`, etc.) en `index.html` para forzar que el navegador recargue la versión nueva.

## Despliegue

Ya está desplegado en GitHub Pages (repo `Kansoft4/apartamento-la-hacienda`, rama `main`, raíz): cada `git push` a `main` republica el sitio solo. Si algún día se muda a dominio propio o a Netlify/Vercel, actualiza el canonical/OG en `index.html` con la URL nueva.

## Notas técnicas

- **Sin frameworks**: CSS propio (~350 líneas) y JS mínimo. La única dependencia externa es [GLightbox](https://biati-digital.github.io/glightbox/) (`glightbox@3`, versión fijada en jsDelivr) para ampliar las fotos con teclado + swipe.
- **Portada visible sin JS**: anima con CSS puro (`.enter`); el resto usa `data-reveal` + IntersectionObserver con fallback `<noscript>`.
- **La cinta de amenidades** (piscina · gimnasio · sauna…) es una marquesina CSS que se pausa con `prefers-reduced-motion`.
- **Contraste AA**: el turquesa y el naranja tienen variantes oscuras (`--teal-deep`, `--orange-deep`) para texto pequeño; los tonos vivos solo se usan en display grande. Foco de teclado con doble anillo.
- **Imágenes**: 3 tamaños por foto (480/900/1600px) con `srcset` + `loading="lazy"`; la portada carga con `fetchpriority="high"`. Las 7 fotos son reales, verticales, sin stock.
- **Datos estructurados**: JSON-LD `RealEstateListing` con `Apartment` (área, alcobas, baños, amenidades) y `Offer` en COP.
- **Ojo al editar CSS**: `.recorrido-head` convive con `.wrap` — usa `padding-block`, no el shorthand `padding` (le borraría el padding lateral).
