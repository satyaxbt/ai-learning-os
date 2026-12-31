"""Read the generated ZIPs using a second implementation. No extraction or network."""
from pathlib import Path
from zipfile import ZipFile
import json
import re
import subprocess
import sys

root = Path('public/workflow-kits')
manifest = json.loads(Path('src/workflows/index.json').read_text(encoding='utf-8'))
if '--partial' not in sys.argv:
    assert len(manifest) == 61
video_count = files = 0
with ZipFile(root/'nurailabs-2027.zip') as collection:
    assert collection.testzip() is None
    for row in manifest:
        slug = row['slug']
        with ZipFile(root/f'{slug}.zip') as z:
            names = z.namelist()
            assert len(names) == len(set(names)), slug
            assert z.testzip() is None
            assert {'README.md','WORKFLOW.md','SKILL.md','PROMPTS.md','metadata.json','preview.webp'} <= set(names)
            for n in names:
                assert not Path(n).is_absolute() and '..' not in Path(n).parts
                assert z.read(n) and collection.read(slug+'/'+n) == z.read(n), (slug, n)
                files += 1
            md = z.read('WORKFLOW.md')
            assert md == (root/f'{slug}.md').read_bytes()
            assert b'{{' not in md
            metadata = json.loads(z.read('metadata.json'))
            assert all(metadata['practical'][k].encode() in md for k in ['start','finish','proof','limit'])
            for n in names:
                if n.endswith(('.json','.txt','.md','.srt','.vtt','.csv')):
                    match = re.search(r'\b(lo|lu|gue|gua|nggak|bikin)\b',z.read(n).decode('utf-8-sig'),re.I)
                    assert not match, (slug,n,match.group(0))
            assert set(names) == set(metadata['resources'])
            assert row['title'] == metadata['title']
            assert len(metadata['diagram']) == len(metadata['workflowSteps'])
            assert z.read('preview.webp')[8:12] == b'WEBP'
            if row['video']:
                video_count += 1
                assert z.read('preview.mp4') == (root/f'{slug}.mp4').read_bytes()
                probe = subprocess.check_output(['ffprobe','-v','error','-of','json','-show_streams',str(root/f'{slug}.mp4')])
                streams = json.loads(probe)['streams']
                video = next(s for s in streams if s['codec_type']=='video')
                assert video['codec_name']=='h264' and float(video['duration']) > 0
                assert video['pix_fmt']=='yuv420p'
    assert files+1 == len(collection.namelist())
print(f"{len(manifest)} ZIPs, {files+1} entries in the collection, {video_count} H.264 previews, all CRCs and matching contents OK")
