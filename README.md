# Salvadora — propuesta interactiva (Milo)

Propuesta local para el dueño de **El Salvador 4555**, Palermo Soho.  
No publicar en internet sin su autorización.

## Cómo abrir

Desde esta carpeta:

```bash
cd ~/Desktop/Milo
open Salvadora-propuesta.html
```

Si el navegador bloquea algo (raro: los datos van en `data/bundle.js`), serví en local:

```bash
cd ~/Desktop/Milo
python3 -m http.server 8765
# luego http://127.0.0.1:8765/Salvadora-propuesta.html
```

## Cómo compartir (importante)

**Google Drive no sirve para abrir el HTML con un link.**  
El preview de Drive solo carga el `.html` y no resuelve `data/bundle.js` ni `assets/` → aparece `Falta data/bundle.js`.

Opciones que sí funcionan:

1. **ZIP (recomendado para Milo)**  
   Subí `~/Desktop/Milo-Salvadora-compartir.zip` (o comprimí la carpeta Milo).  
   Pedile: *descargar → descomprimir → abrir `Salvadora-propuesta.html`*.

2. **Carpeta completa en Drive**  
   Compartí la carpeta, no el link del HTML.  
   Pedile: *Descargar → Descargar como ZIP* (no “Vista previa” del HTML).

3. **Hosting web** (si querés un link que abre en el browser)  
   Netlify Drop / GitHub Pages / similar con la carpeta entera. Drive no alcanza.

## Contenido

| Ruta | Qué es |
|------|--------|
| `Salvadora-propuesta.html` | **Abrir este archivo** — propuesta interactiva (visión → edificio → acceso → subsuelo → paquetes → rentabilidad → membresías → OPEX → mercado) |
| `data/*.json` | Fuente editable de datos |
| `data/bundle.js` | Bundle para abrir con `file://` (regenerar si editás JSON) |
| `assets/plantas/` | Planos Marzano (PNG) |
| `assets/renders/` | Renders clave de la presentación |
| `originals/` | PDFs originales Marzano |
| `Salvadora_Research_and_Project_Brief.md` | Brief de research y decisiones |

## Regenerar `bundle.js` tras editar JSON

```bash
python3 - <<'PY'
import json
from pathlib import Path
data = Path("data")
bundle = {}
for name in ["spaces","packages","synergies","prices","competitors","memberships","opex-notes"]:
    bundle[name.replace("-","_")] = json.loads((data/f"{name}.json").read_text())
(data/"bundle.js").write_text(
    "window.SALVADORA = " + json.dumps(bundle, ensure_ascii=False, indent=2) + ";\n",
    encoding="utf-8",
)
print("ok")
PY
```

## Decisiones clave en la UI

- **Frente:** Salvia = local gastronómico a la calle (no booths).
- **Trabajo:** mesas interiores (Focus / Work & Swim).
- **Subsuelo:** lounge de día / club de noche según renders — **solo eventos privados**.
- **Arriba:** Suite Milo + spa japonés fuera del público.
- **OPEX:** explorador hipotético; no es forecast.

## Origen visual

Renders y plantas: Estudio Marzano + arquitectos, presentación 01/10/2026 y láminas de plantas.
