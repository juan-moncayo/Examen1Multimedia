#!/bin/bash
# Descarga el HDRI venice_sunset 1k desde Polyhaven
# Ejecutar desde la raíz del proyecto: bash scripts/download-hdri.sh

DEST="public/assets/venice_sunset_1k.hdr"
URL="https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/venice_sunset_1k.hdr"

echo "Descargando $URL ..."
curl -L -o "$DEST" "$URL"
echo "Guardado en $DEST"
