#!/bin/bash
# Prepara o ambiente para gerar vídeos CineK (rodar dentro de gerador/)
set -e
npm install --silent --no-audit --no-fund
# binário do ffmpeg-static (o npm novo pode pular o script de instalação)
[ -x node_modules/ffmpeg-static/ffmpeg ] || node node_modules/ffmpeg-static/install.js || true
command -v ffmpeg >/dev/null || [ -x node_modules/ffmpeg-static/ffmpeg ] || { echo "ffmpeg ausente"; exit 1; }
# voz reserva (Piper), usada só se a voz da Microsoft não responder
python3 -m pip install -q piper-tts numpy 2>/dev/null || pip install -q piper-tts numpy 2>/dev/null || python3 -m pip install -q --break-system-packages piper-tts numpy || true
python3 -c "import piper" 2>/dev/null && echo "voz Piper ok" || echo "AVISO: piper não importou no python3"
mkdir -p voices
for f in pt_BR-faber-medium.onnx pt_BR-faber-medium.onnx.json; do
  [ -f voices/$f ] || curl -sSL -o voices/$f "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/$f" || true
done
echo "ambiente pronto"
