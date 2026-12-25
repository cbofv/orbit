#!/bin/sh
# Render Orbit's mark on the launcher background. Maskable icons keep the
# full ring within the central safe circle on Android.
set -eu
cd "$(dirname "$0")/.."
render() {
  {
    echo '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">'
    echo '  <rect width="512" height="512" fill="#0b1120"/>'
    echo "  <g transform=\"translate(256 256) scale($1) translate(-16 -16)\">"
    sed '1d;$d' icon.svg
    echo '  </g>'
    echo '</svg>'
  } > icon-app.svg
}
export_png() {
  inkscape icon-app.svg --export-filename="$1" --export-width="$2" --export-height="$2"
}
render 13
export_png icon-maskable-512.png 512
render 15
export_png icon-512.png 512
export_png icon-192.png 192
export_png apple-touch-icon.png 180
