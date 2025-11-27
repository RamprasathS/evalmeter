#!/bin/bash

# Convert MP4 demo to optimized GIF starting from 1:20
# Duration: 30 seconds from start time

echo "🎬 Converting demo video to GIF..."
echo "Start time: 1 minute 20 seconds"
echo "Duration: 30 seconds"
echo ""

# Check if ffmpeg is installed
if ! command -v ffmpeg &> /dev/null; then
    echo "❌ ffmpeg is not installed. Please install it first:"
    echo "   macOS: brew install ffmpeg"
    echo "   Ubuntu: sudo apt-get install ffmpeg"
    exit 1
fi

# Convert MP4 to GIF with high quality
# -ss 00:01:20 = start at 1 minute 20 seconds
# -t 30 = duration of 30 seconds
# fps=10 = 10 frames per second (smooth, reasonable size)
# scale=1000:-1 = width 1000px, height auto
# palettegen/paletteuse = better color quality

echo "Step 1: Generating color palette..."
ffmpeg -ss 00:01:20 -t 30 -i demo/evalmeter-demo.mp4 \
  -vf "fps=10,scale=1000:-1:flags=lanczos,palettegen" \
  -y /tmp/palette.png

echo ""
echo "Step 2: Creating GIF with optimized colors..."
ffmpeg -ss 00:01:20 -t 30 -i demo/evalmeter-demo.mp4 \
  -i /tmp/palette.png \
  -filter_complex "fps=10,scale=1000:-1:flags=lanczos[x];[x][1:v]paletteuse" \
  -y demo/evalmeter-demo.gif

# Check if gifsicle is available for further optimization
if command -v gifsicle &> /dev/null; then
    echo ""
    echo "Step 3: Optimizing GIF with gifsicle..."
    gifsicle -O3 --colors 256 demo/evalmeter-demo.gif -o demo/evalmeter-demo-optimized.gif
    mv demo/evalmeter-demo-optimized.gif demo/evalmeter-demo.gif
    echo "✅ GIF optimized!"
else
    echo ""
    echo "⚠️  gifsicle not found. Skipping optimization."
    echo "   Install for better compression: brew install gifsicle"
fi

# Get file size
SIZE=$(du -h demo/evalmeter-demo.gif | cut -f1)

echo ""
echo "✅ Conversion complete!"
echo "📁 Output: demo/evalmeter-demo.gif"
echo "📊 Size: $SIZE"
echo ""
echo "Next steps:"
echo "1. Check the GIF: open demo/evalmeter-demo.gif"
echo "2. If too large (>10MB), reduce duration or scale"
echo "3. Commit to git: git add demo/evalmeter-demo.gif"
