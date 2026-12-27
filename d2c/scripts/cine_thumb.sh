#!/usr/bin/env bash
# scripts/cine_thumb.sh c03 [frame]  → public/cine/c03/thumb.webp (used in the chat bubble and in the "more reels" row)
set -e; cd "$(dirname "$0")/.."; f="${2:-20}"
[ -f "public/cine/$1/thumb.webp" ] || python3 -c "from PIL import Image; Image.new('RGB',(360,640),(18,8,64)).save('public/cine/$1/thumb.webp')"
node scripts/cine.mjs thumb "$1" "$f" "out/$1_thumb.png"
python3 -c "from PIL import Image; Image.open('out/$1_thumb.png').convert('RGB').resize((360,640), Image.LANCZOS).save('public/cine/$1/thumb.webp', quality=88)"
