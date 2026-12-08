#!/usr/bin/env python3
"""Convert logo.png to favicon.svg"""

from PIL import Image
import base64
from pathlib import Path

# Paths
logo_path = Path('public/images/logo.png')
favicon_path = Path('public/favicon.svg')

print(f"Opening {logo_path}...")
img = Image.open(logo_path)

# Convert image to base64
import io
buffer = io.BytesIO()
img.save(buffer, format='PNG')
img_base64 = base64.b64encode(buffer.getvalue()).decode('utf-8')

# Create SVG with embedded PNG
svg_content = f'''<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
     width="{img.width}" height="{img.height}" viewBox="0 0 {img.width} {img.height}">
  <image width="{img.width}" height="{img.height}" 
         xlink:href="data:image/png;base64,{img_base64}"/>
</svg>'''

# Save SVG
print(f"Saving favicon to {favicon_path}...")
favicon_path.write_text(svg_content, encoding='utf-8')

print(f"✓ Favicon SVG created successfully: {favicon_path}")
print(f"  Original size: {img.width}x{img.height}")
print(f"  File size: {favicon_path.stat().st_size} bytes")
