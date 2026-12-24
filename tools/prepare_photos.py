"""Prepare your own photos for the invitation.

Usage (needs Python 3 and Pillow:  pip install pillow):
    python tools/prepare_photos.py photo1.jpg photo2.jpg photo3.jpg

It writes assets/photos/photo1.jpg, photo2.jpg ... (resized for phones)
and assets/photos/hero.jpg (a soft, blurred copy of the FIRST photo used
behind the names). Then list the photos in config.js.
The couple should be near the middle of the first photo.
"""
import sys, pathlib
from PIL import Image, ImageFilter, ImageOps
out = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'photos'
out.mkdir(parents=True, exist_ok=True)
if len(sys.argv) < 2: sys.exit(__doc__)
for n, f in enumerate(sys.argv[1:], 1):
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    big = im.copy(); big.thumbnail((1200, 1600)); big.save(out / f'photo{n}.jpg', quality=82)
    if n == 1:
        w, h = im.size; tw = min(w, int(h * 450 / 800)); x = (w - tw) // 2
        im.crop((x, 0, x + tw, h)).resize((450, 800), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3.2)).save(out / 'hero.jpg', quality=78)
    print('wrote photo%d.jpg' % n)
print('wrote hero.jpg')
