"""Convert the perspective gameplay capture from film.js into offline production inputs.
No checkpoints, network, training or inference. Requires NumPy, FFmpeg."""
from pathlib import Path
import json,shutil,subprocess
import numpy as np
log=json.load(open('frames/log.json'))
out=Path('production')
out.mkdir(exist_ok=True)
def sub(name):
 d=out/name
 d.mkdir(exist_ok=True,parents=True)
 return d
def ff(*args):
 subprocess.run(['ffmpeg','-loglevel','error','-y',*map(str,args)],check=True)
n=len(log)
assert n==49
camera=np.array([a['matrix'] for a in log]).reshape(n,4,4).transpose(0,2,1)@np.diag([1,-1,-1,1])
camera=camera.astype('float32')
f=240/np.tan(np.pi/6)
k=np.repeat(np.array([[[f,0,416],[0,f,240],[0,0,1]]],dtype='float32'),n,axis=0)
caption='A red-scarfed wizard crosses a circular moonlit stone arena lined with gold crystal pillars.'
d=sub('lyra2')
ff('-i','frames/0.jpg',d/'first_frame.png')
np.savez(d/'trajectory.npz',w2c=np.linalg.inv(camera),intrinsics=k,image_height=480,image_width=832)
(d/'captions.json').write_text(json.dumps({'0':caption}))
assert np.allclose(np.load(d/'trajectory.npz')['w2c']@camera,np.eye(4),atol=1e-5)
d=sub('lingbot-v2')
shutil.copy('frames/0.jpg',d/'image.jpg')
np.save(d/'poses.npy',camera)
np.save(d/'intrinsics.npy',k[:,[0,1,0,1],[0,1,2,2]])
# Forward-only camera. Neutral auxiliary controls, independent from the player input log.
np.save(d/'wasd_action.npy',np.tile([1,0,0,0],(n,1)).astype('int32'))
np.save(d/'action.npy',np.zeros((n,4),dtype='int32'))
d=sub('yume/jpg')
shutil.copy('frames/0.jpg',d/'moon.jpg')
(d.parent/'caption.txt').write_text(caption+'\n')
controls=[]
for a,b in zip(camera,camera[1:]):
 x,y,z=(np.linalg.inv(a)@b)[:3,3]
 controls.append(''.join(v for v,t in zip('WSDA',[z,-z,x,-x]) if t>.0001))
assert set(controls)=={'W'}
(d.parent/'camera-controls.json').write_text(json.dumps(controls))
sub('worldplay').joinpath('pose.txt').write_text('w-12\n')
sub('gamecraft').joinpath('args.txt').write_text('--image-path lyra2/first_frame.png --prompt "'+caption+'" --action-list w --action-speed-list 0.2\n')
sub('longlive').joinpath('prompts.txt').write_text(caption+'\nThe mage blinks ahead, leaving a translucent turquoise double behind.\nThe mage raises a shield and casts a circular shock wave.\n')
sub('hunyuanworld').joinpath('panogen.txt').write_text('python3 demo_panogen.py --prompt "" --image_path lyra2/first_frame.png --output_path moon-panorama\n')
ff('-framerate',15,'-i','frames/%d.jpg','-pix_fmt','yuv420p','-crf',16,sub('matrix-game')/'lowpoly.mp4')
ff('-i',out/'matrix-game/lowpoly.mp4','-vf','fps=24','-pix_fmt','yuv420p','-crf',16,sub('helios')/'input.mp4')
d=sub('diamond')
np.savez_compressed(d/'episode.npz',actions=np.array([[1,a['action']['fire'],a['action']['blink'],a['action']['nova']] for a in log],dtype='uint8'),hp=[a['hp'] for a in log],kills=[a['kills'] for a in log])
shutil.copy('frames/log.json',out/'capture.json')
print(n,'frames, poses and action records verified')
