#!/usr/bin/env python3
"""Prepara los assets de la tienda AURA: redimensiona y comprime las fotos
descargadas en ./image-search y deja una copia ligera en ./assets/img.
Uso: python3 tools/preparar-assets.py
"""
import os
import shutil
from PIL import Image, ImageOps

SRC = "image-search"
OUT = "assets/img"
FONTS = "assets/fonts"


def process(src_name, out_name, max_side=1000, quality=85, ratio=None):
    src = os.path.join(SRC, src_name)
    if not os.path.exists(src):
        print("  ! falta", src_name)
        return None
    img = Image.open(src)
    img = ImageOps.exif_transpose(img)
    img = img.convert("RGB")
    if ratio:
        w, h = img.size
        target = ratio
        cur = w / h
        if cur > target:  # demasiado ancha -> recorta lados
            nw = int(h * target)
            x = (w - nw) // 2
            img = img.crop((x, 0, x + nw, h))
        else:  # demasiado alta -> recorta arriba/abajo
            nh = int(w / target)
            y = (h - nh) // 2
            img = img.crop((0, y, w, y + nh))
    w, h = img.size
    scale = min(1.0, max_side / max(w, h))
    if scale < 1.0:
        img = img.resize((round(w * scale), round(h * scale)), Image.LANCZOS)
    dst = os.path.join(OUT, out_name)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    img.save(dst, "JPEG", quality=quality, optimize=True, progressive=True)
    return dst


# (origen, destino)
MAP = {
    # ===== Mujer: sets de chándal / conjuntos (sudadera o chaqueta + pantalón) =====
    "oysho-conjunto-deportivo-mujer-sudadera--2.jpg": "set-modal.jpg",
    "oysho-conjunto-deportivo-mujer-sudadera--5.jpg": "set-modal-2.jpg",
    "oysho-conjunto-deportivo-mujer-sudadera--3.jpg": "set-modal-3.jpg",
    "oysho-conjunto-deportivo-mujer-sudadera--4.jpg": "set-canalé.jpg",
    "set-dos-piezas-mujer-sudadera-cropped-pa-5.jpg": "set-crop-albaricoque.jpg",
    "set-dos-piezas-mujer-sudadera-cropped-pa-2.jpg": "set-crop-albaricoque-2.jpg",
    "set-dos-piezas-mujer-sudadera-cropped-pa-3.jpg": "set-crop-blanco.jpg",
    "set-dos-piezas-mujer-sudadera-cropped-pa-4.jpg": "set-crop-rojo.jpg",
    "set-deportivo-burdeos-mujer-sudadera-pan-1.png": "set-burdeos.jpg",
    "set-deportivo-burdeos-mujer-sudadera-pan-4.jpg": "set-burdeos-2.jpg",
    "conjunto-chandal-mujer-marron-sudadera-p-1.jpg": "set-marron.jpg",
    "conjunto-chandal-mujer-marron-sudadera-p-3.jpg": "set-marron-2.jpg",
    "conjunto-chandal-mujer-marron-sudadera-p-4.jpg": "set-marron-3.jpg",
    "set-deportivo-verde-oscuro-mujer-sudader-3.jpg": "set-verde.jpg",
    "set-deportivo-verde-oscuro-mujer-sudader-2.jpg": "set-verde-2.jpg",
    "set-deportivo-verde-oscuro-mujer-sudader-5.jpg": "set-verde-3.jpg",
    "set-chandal-mujer-lila-sudadera-cropped--1.jpg": "set-lila.jpg",
    "set-chandal-mujer-lila-sudadera-cropped--5.jpg": "set-lila-2.jpg",
    "set-deportivo-amarillo-pastel-mujer-suda-2.webp": "set-amarillo.jpg",
    "set-deportivo-amarillo-pastel-mujer-suda-1.jpg": "set-amarillo-2.jpg",
    "conjunto-chandal-mujer-sudadera-capucha--5.jpg": "set-gris.jpg",
    "conjunto-chandal-mujer-sudadera-capucha--4.jpg": "set-negro-wide.jpg",
    "conjunto-chandal-mujer-sudadera-capucha--1.jpg": "set-perla.jpg",
    # ===== Mujer: sets de entrenamiento (top + legging/short) =====
    "mujer-set-deportivo-leggings-top-rosa-pa-1.jpg": "set-aurora.jpg",
    "mujer-set-deportivo-leggings-top-rosa-pa-2.jpg": "set-aurora-2.jpg",
    "mujer-set-deportivo-leggings-top-rosa-pa-5.jpg": "set-aurora-3.jpg",
    "mujer-set-deportivo-leggings-top-rosa-pa-4.jpg": "set-rosalie.jpg",
    "mujer-set-deportivo-leggings-top-rosa-pa-3.jpg": "set-rosalie-2.jpg",
    "set-deportivo-dos-piezas-mujer-lila-lava-5.jpg": "set-nebula.jpg",
    "set-deportivo-dos-piezas-mujer-lila-lava-3.jpg": "set-nebula-2.jpg",
    "set-deportivo-dos-piezas-mujer-lila-lava-4.jpg": "set-nebula-3.jpg",
    "conjunto-deportivo-mujer-verde-menta-pas-5.webp": "set-menta.jpg",
    "conjunto-deportivo-mujer-verde-menta-pas-1.webp": "set-menta-2.jpg",
    # ===== Mujer: leggins y pantalones =====
    "leggings-deportivos-mujer-beige-tonos-ti-4.jpg": "legging-aura.jpg",
    "leggings-marron-chocolate-deportivos-muj-1.jpg": "legging-cacao.jpg",
    "leggings-marron-chocolate-deportivos-muj-2.jpg": "legging-cacao-2.jpg",
    "leggings-marron-chocolate-deportivos-muj-5.jpg": "legging-cacao-3.jpg",
    "leggings-deportivos-mujer-negros-cintura-4.jpg": "legging-noir.jpg",
    "leggings-deportivos-mujer-negros-cintura-2.jpg": "legging-noir-2.jpg",
    "leggings-bota-ancha-mujer-yoga-flared-un-1.jpg": "legging-flare-noir.jpg",
    "leggings-bota-ancha-mujer-yoga-flared-un-2.jpg": "legging-flare-noir-2.jpg",
    "flare-leggings-mujer-beige-marron-alta-c-2.jpg": "legging-flare-arena.jpg",
    "leggings-bota-recta-mujer-deporte-straig-2.jpg": "legging-recto-rosa.jpg",
    "pantalon-chandal-mujer-pierna-ancha-unic-1.jpg": "pantalon-ancho-beige.jpg",
    "pantalon-chandal-mujer-pierna-ancha-unic-5.jpg": "pantalon-ancho-beige-2.jpg",
    "pantalon-wide-leg-deportivo-mujer-verde--4.jpg": "pantalon-ancho-verde.jpg",
    "pantalon-wide-leg-deportivo-mujer-verde--2.jpg": "pantalon-ancho-beige-3.jpg",
    "conjunto-chandal-mujer-marron-sudadera-p-5.jpg": "pantalon-ancho-marron.jpg",
    # ===== Mujer: shorts =====
    "shorts-deportivos-mujer-ciclismo-pastel-3.jpg": "short-ciclista.jpg",
    "shorts-deportivos-mujer-ciclismo-pastel-1.jpg": "short-ciclista-2.jpg",
    "shorts-deportivos-mujer-ciclismo-pastel-5.jpg": "short-pulse.jpg",
    "shorts-deportivos-mujer-ciclismo-pastel-4.jpg": "short-noir.jpg",
    "shorts-mujer-algodon-corto-basico-liso-p-2.jpg": "short-algodon.jpg",
    "shorts-mujer-algodon-corto-basico-liso-p-3.jpg": "short-lino.jpg",
    "shorts-mujer-deporte-algodon-liso-cintur-1.jpg": "short-gym.jpg",
    "shorts-mujer-deporte-algodon-liso-cintur-4.jpg": "short-gym-2.jpg",
    "shorts-deportivos-mujer-algodon-cintura--5.jpg": "short-biker.jpg",
    "shorts-deportivos-mujer-algodon-cintura--3.jpg": "short-biker-2.jpg",
    # ===== Mujer: tops =====
    "sujetador-deportivo-mujer-rosa-pastel-el-3.jpg": "top-rosette.jpg",
    "sujetador-deportivo-mujer-rosa-pastel-el-1.jpg": "top-rosette-2.jpg",
    "sujetador-deportivo-mujer-rosa-pastel-el-2.jpg": "top-rosette-3.jpg",
    "top-deportivo-mujer-elegante-lila-pastel-2.jpg": "top-loto.jpg",
    "top-deportivo-mujer-blanco-elegante-gym--3.jpg": "top-niebla.jpg",
    "top-deportivo-mujer-blanco-elegante-gym--4.jpg": "top-niebla-2.jpg",
    "ribbed-seamless-set-mujer-rosa-pastel-si-3.jpg": "top-seamless.jpg",
    "top-deportivo-mujer-elegante-lila-pastel-3.jpg": "enterizo-loto.jpg",
    # ===== Mujer: sudaderas y chaquetas =====
    "sudadera-oversize-mujer-crema-beige-moda-1.jpg": "sudadera-nube.jpg",
    "sudadera-oversize-mujer-crema-beige-moda-3.jpg": "sudadera-nube-2.jpg",
    "sudadera-oversize-mujer-rosa-palido-crem-1.jpg": "sudadera-polvo.jpg",
    "sudadera-oversize-mujer-rosa-palido-crem-3.jpg": "sudadera-polvo-2.jpg",
    "chaqueta-deportiva-mujer-negra-elegante--2.jpg": "chaqueta-noir.jpg",
    "chaqueta-deportiva-mujer-negra-elegante--1.jpg": "chaqueta-noir-2.jpg",
    "chaqueta-running-mujer-rosa-claro-transp-2.jpg": "chaqueta-alba.jpg",
    "chaqueta-running-mujer-rosa-claro-transp-3.webp": "chaqueta-cortavientos.jpg",
    # ===== Hombre =====
    "set-hombre-gym-dos-piezas-chandal-deport-1.jpg": "set-urbano.jpg",
    "set-hombre-gym-dos-piezas-chandal-deport-4.jpg": "set-urbano-2.jpg",
    "ropa-deportiva-hombre-chandal-sudadera-b-1.jpg": "chandal-classic.jpg",
    "ropa-deportiva-hombre-chandal-sudadera-b-3.jpg": "chandal-classic-2.jpg",
    "set-hombre-chandal-sudadera-pantalon-uni-2.jpg": "chandal-gris.jpg",
    "oysho-chandal-hombre-conjunto-sudadera-p-5.jpg": "chandal-oysho-h.jpg",
    "oysho-chandal-hombre-conjunto-sudadera-p-2.jpg": "chandal-oysho-h-2.jpg",
    "conjunto-deportivo-hombre-sudadera-panta-1.jpg": "set-hombre-negro.jpg",
    "conjunto-deportivo-hombre-sudadera-panta-2.jpg": "set-hombre-negro-2.jpg",
    "conjunto-deportivo-hombre-sudadera-panta-5.jpg": "set-hombre-negro-3.jpg",
    "camiseta-deportiva-hombre-beige-oversize-2.jpg": "camiseta-arena.jpg",
    "camiseta-deportiva-hombre-beige-oversize-1.jpg": "camiseta-arena-2.jpg",
    "pantalon-jogger-hombre-negro-chandal-gym-1.jpg": "jogger-noir.jpg",
    "pantalon-jogger-hombre-negro-chandal-gym-2.jpg": "jogger-noir-2.jpg",
    "shorts-hombre-deportivos-running-negro-b-3.jpg": "short-arena-h.jpg",
    "shorts-hombre-algodon-liso-unicolor-cort-5.jpg": "short-lino-h.jpg",
    "sudadera-hombre-negra-capucha-oversize-s-1.jpg": "sudadera-noir-h.jpg",
    "sudadera-hombre-negra-capucha-oversize-s-2.jpg": "sudadera-noir-h-2.jpg",
    # ===== Accesorios =====
    "esterilla-yoga-enrollable-gruesa-unicolo-1.webp": "esterilla.jpg",
    "esterilla-yoga-enrollable-gruesa-unicolo-3.webp": "esterilla-2.jpg",
    "esterilla-yoga-enrollable-gruesa-unicolo-4.jpg": "esterilla-3.jpg",
    "bolso-gym-deportivo-bolsa-gimnasio-2.jpg": "bolso-gym.jpg",
    "bolso-gym-deportivo-bolsa-gimnasio-5.jpg": "bolso-gym-2.jpg",
    "bolso-gym-deportivo-bolsa-gimnasio-3.jpg": "bolso-gym-3.jpg",
    "gorra-deportiva-mujer-unicolor-b-sica-4.webp": "gorra.jpg",
    "gorra-deportiva-mujer-unicolor-b-sica-5.webp": "gorra-2.jpg",
    "gafas-lentes-deportivas-running-mujer-1.jpg": "lentes.jpg",
    "gafas-lentes-deportivas-running-mujer-2.jpg": "lentes-2.jpg",
    "gafas-lentes-deportivas-running-mujer-4.jpg": "lentes-3.jpg",
    "ligas-de-resistencia-fitness-set-colores-1.jpg": "ligas.jpg",
    "ligas-de-resistencia-fitness-set-colores-2.jpg": "ligas-2.jpg",
    "ligas-de-resistencia-fitness-set-colores-3.jpg": "ligas-3.jpg",
    "botella-agua-deportiva-acero-gym-5.jpg": "botella.jpg",
    "botella-agua-deportiva-acero-gym-2.jpg": "botella-2.jpg",
}

BANNERS = {
    "oysho-conjunto-deportivo-mujer-sudadera--2.jpg": ("hero.jpg", 16 / 9, 1920),
    "set-deportivo-dos-piezas-mujer-lila-lava-5.jpg": ("banner-sets.jpg", 21 / 9, 1600),
    "mujer-set-deportivo-leggings-top-rosa-pa-1.jpg": ("banner-mujer.jpg", 4 / 5, 1200),
    "conjunto-deportivo-hombre-sudadera-panta-1.jpg": ("banner-hombre.jpg", 4 / 5, 1200),
    "oysho-conjunto-deportivo-mujer-sudadera--3.jpg": ("banner-chandal.jpg", 21 / 9, 1600),
    "leggings-deportivos-mujer-beige-tonos-ti-4.jpg": ("editorial.jpg", 3 / 2, 1600),
    "set-deportivo-burdeos-mujer-sudadera-pan-1.png": ("look-burdeos.jpg", 4 / 5, 1000),
    "sudadera-oversize-mujer-crema-beige-moda-3.jpg": ("look-crema.jpg", 4 / 5, 1000),
    "shorts-deportivos-mujer-ciclismo-pastel-5.jpg": ("look-short.jpg", 4 / 5, 1000),
}

FONT_FILES = {
    "cormorant-garamond": [300, 400, 500, 600, 700],
    "jost": [300, 400, 500, 600],
}


def main():
    total = 0
    print("Procesando productos...")
    for src, dst in MAP.items():
        out = process(src, dst)
        if out:
            total += os.path.getsize(out) // 1024
    print("Procesando banners...")
    for src, (dst, ratio, size) in BANNERS.items():
        out = process(src, dst, max_side=size, quality=84, ratio=ratio)
        if out:
            total += os.path.getsize(out) // 1024
    print("Copiando fuentes...")
    os.makedirs(FONTS, exist_ok=True)
    for family, weights in FONT_FILES.items():
        for w in weights:
            f = f"node_modules/@fontsource/{family}/files/{family}-latin-{w}-normal.woff2"
            if os.path.exists(f):
                shutil.copy(f, os.path.join(FONTS, f"{family}-{w}.woff2"))
            else:
                print("  ! falta fuente", f)
        italic = f"node_modules/@fontsource/{family}/files/{family}-latin-400-italic.woff2"
        if os.path.exists(italic):
            shutil.copy(italic, os.path.join(FONTS, f"{family}-400-italic.woff2"))
    print(f"Listo. {len(MAP)} productos, {len(BANNERS)} banners. ~{total} KB en {OUT}")


if __name__ == "__main__":
    main()
