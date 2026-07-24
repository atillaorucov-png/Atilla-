#!/bin/bash
# Araz saytını yerli serverdə açır (məhsul fotoları görünsün deyə)
cd "$(dirname "$0")"
echo "======================================"
echo "  Araz Supermarket — yerli server"
echo "  Brauzerdə açılır: http://localhost:8000"
echo "  Dayandırmaq üçün bu pəncərədə Ctrl+C basın"
echo "======================================"
# Brauzeri 1 saniyə sonra aç
( sleep 1; open "http://localhost:8000/index.html" ) &
# Python3 varsa onunla, yoxsa python ilə server başlat
if command -v python3 >/dev/null 2>&1; then
  python3 -m http.server 8000
else
  python -m SimpleHTTPServer 8000
fi
