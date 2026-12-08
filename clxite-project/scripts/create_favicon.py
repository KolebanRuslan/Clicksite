#!/usr/bin/env python3
"""Convert logo.png to favicon.ico with multiple sizes"""

from PIL import Image
from pathlib import Path

# Paths
logo_path = Path('public/images/logo.png')
favicon_path = Path('public/favicon.ico')

# Open the logo
print(f"Opening {logo_path}...")
img = Image.open(logo_path)

# Convert to RGBA if needed
if img.mode != 'RGBA':
    img = img.convert('RGBA')

# Create multiple sizes for favicon (16x16, 32x32, 48x48)
sizes = [(16, 16), (32, 32), (48, 48)]
icons = []

for size in sizes:
    print(f"Creating {size[0]}x{size[1]} icon...")
    resized = img.resize(size, Image.Resampling.LANCZOS)
    icons.append(resized)

# Save as ICO
print(f"Saving favicon to {favicon_path}...")
icons[0].save(
    favicon_path,
    format='ICO',
    sizes=sizes,
    append_images=icons[1:]
)

print(f"✓ Favicon created successfully: {favicon_path}")
print(f"  Sizes: {', '.join(f'{s[0]}x{s[1]}' for s in sizes)}")
