"""Check packaged assets against the current release before distributing a build."""
from pathlib import Path
import zipfile, hashlib, json
root=Path(__file__).resolve().parent
project=root.parent
files=['index.html']+[p.name for p in project.glob('models-*.js')]
for sheet in json.loads((project/'sheets.json').read_text()):
    files.extend((sheet['src'],sheet['thumb']))
assert len(set(files))==len(files) and len(files)>=310
def digest(raw):
    return hashlib.sha256(raw).digest()
checks={p:digest((project/p).read_bytes()) for p in files}
for path in ['www','ios/App/App/public','android/app/src/main/assets/public']:
    for name,value in checks.items():
        assert digest((root/path/name).read_bytes())==value,(path,name)
    print(path,len(files),'matching files')
for target,prefix in [('apk/debug/app-debug.apk','assets/public/'),('bundle/release/app-release.aab','base/assets/public/')]:
    with zipfile.ZipFile(root/'android/app/build/outputs'/target) as build:
        for name,value in checks.items():
            assert digest(build.read(prefix+name))==value,(target,name)
        print(target,len(files),'matching files')
