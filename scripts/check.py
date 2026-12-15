"""Check generated pages and ensure image metadata stays private."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import struct
root=Path(__file__).resolve().parent.parent
pages=list(root.glob('**/*.html'))
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.refs=[]; self.ids=set(); self.h1=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='h1': self.h1+=1
        if 'id' in a:
            assert a['id'] not in self.ids, f'Duplicate id {a["id"]}'
            self.ids.add(a['id'])
        if tag=='img': assert a.get('alt') is not None, 'Image missing alt'
        for key in ('src','href'):
            if key in a: self.refs.append(a[key])
parsed={}
for p in pages:
    parser=Page(); parser.feed(p.read_text()); parsed[p.resolve()]=parser
    assert parser.h1==1, f'{p}: expected one h1'
    assert '{base}' not in p.read_text()
for p,parser in parsed.items():
    for ref in parser.refs:
        url=urlsplit(ref)
        if url.scheme or url.netloc: continue
        target=(p.parent/unquote(url.path)).resolve() if url.path else p
        if target.is_dir(): target=target/'index.html'
        assert target.exists(),f'{p}: broken link {ref}'
        if url.fragment and target in parsed:
            assert url.fragment in parsed[target].ids,f'{p}: missing fragment {ref}'
for p in (root/'assets/images').glob('*.jpg'):
    data=p.read_bytes(); i=2
    assert data[:2]==b'\xff\xd8'
    while i<len(data):
        marker=data[i+1]
        if marker in (0xda,0xd9): break
        assert marker not in (0xe1,0xed,0xfe),f'Metadata in {p.name}'
        size=int.from_bytes(data[i+2:i+4],'big'); i+=size+2
for p in (root/'assets/images').glob('*.png'):
    data=p.read_bytes(); i=8
    while i<len(data):
        size=struct.unpack('>I',data[i:i+4])[0]; kind=data[i+4:i+8]
        assert kind not in (b'eXIf',b'tEXt',b'zTXt',b'iTXt'),f'Metadata in {p.name}'
        i+=size+12
print(f'PASS: {len(pages)} pages, local links, fragments, image alt text, and metadata checks.')
