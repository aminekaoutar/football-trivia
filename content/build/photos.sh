#!/bin/sh
# Rebuild everything that depends on photos. Usage: photos.sh <data folder> <compiled face tool>
set -e; H=$(dirname "$0"); mkdir -p "$1/faces" "$1/wide"
"$2" "$1/raw" "$1/faces" 120 2.1 > "$1/face.txt" & "$2" "$1/raw" "$1/wide" 460 3.8 > "$1/wide.txt"; wait
python3 "$H/lineups.py" "$1" "$1/faces" | tail -2; python3 "$H/pics.py" "$1" "$1/wide" "$1/wide.txt"; python3 "$H/questions.py" "$1" | head -1
