#!/bin/sh
# pack.sh <outDir> <final.mp4>: mux rendered picture + soundtrack, YouTube loudness
ffmpeg -v error -y -i "$1/video.mp4" -i "$1/audio.wav" -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.5,aresample=48000,alimiter=limit=0.63:level=false -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$2"
