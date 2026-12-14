import sand3d as s
p=s.extrude("Moon gate",s.rect(90,90,r=16),9)
s.hole(p,54)
s.hole(p,7,on=s.grid(2,2,63,63))
s.fillet(p,1.3,edges="top")
s.export(p,"assets/seal.glb")
