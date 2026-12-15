"""Remove JPEG metadata and PNG ancillary metadata from web copies only."""
from pathlib import Path
import struct
for path in Path('assets/images').glob('*.jpg'):
    data = path.read_bytes()
    assert data[:2] == b'\xff\xd8'
    out = bytearray(data[:2]); i = 2
    while i < len(data):
        assert data[i] == 255
        marker = data[i + 1]
        if marker in (0xda, 0xd9):
            out.extend(data[i:]); break
        length = int.from_bytes(data[i+2:i+4], 'big')
        if marker not in (0xe1, 0xed, 0xfe):
            out.extend(data[i:i+2+length])
        i += 2 + length
    path.write_bytes(out)
for path in Path('assets/images').glob('*.png'):
    data=path.read_bytes(); out=bytearray(data[:8]); i=8
    while i<len(data):
        size=struct.unpack('>I',data[i:i+4])[0]; kind=data[i+4:i+8]
        if kind not in (b'eXIf',b'tEXt',b'zTXt',b'iTXt',b'tIME'):
            out.extend(data[i:i+size+12])
        i+=size+12
    path.write_bytes(out)
print('Removed EXIF, XMP, IPTC and text metadata from web images.')
