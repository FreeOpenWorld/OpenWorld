import bpy, math
bpy.ops.wm.read_factory_settings(use_empty=True)
# a simple figure: skinned column with 3 bones, two actions (Idle, Walk) and, apart from it, a turning cube
bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.25, depth=2, location=(0,0,1)); body=bpy.context.object
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.subdivide(number_cuts=6); bpy.ops.object.mode_set(mode='OBJECT')
m=bpy.data.materials.new('skin'); m.use_nodes=True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.8,.3,.1,1); body.data.materials.append(m)
bpy.ops.object.armature_add(location=(0,0,0)); arm=bpy.context.object; bpy.ops.object.mode_set(mode='EDIT'); eb=arm.data.edit_bones; b=eb[0]; b.name='a'; b.head=(0,0,0); b.tail=(0,0,.7)
c=eb.new('b'); c.head=(0,0,.7); c.tail=(0,0,1.4); c.parent=b; d=eb.new('c'); d.head=(0,0,1.4); d.tail=(0,0,2); d.parent=c; bpy.ops.object.mode_set(mode='OBJECT')
body.select_set(True); arm.select_set(True); bpy.context.view_layer.objects.active=arm; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
def act(name, ang, n):
    a=bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action=a
    for f,s in ((1,0),(n//2,1),(n,0)):
        for bn in ('b','c'):
            p=arm.pose.bones[bn]; p.rotation_mode='QUATERNION'; p.rotation_quaternion=(math.cos(ang*s/2),math.sin(ang*s/2),0,0); p.keyframe_insert('rotation_quaternion',frame=f)
    t=arm.animation_data.nla_tracks.new(); t.name=name; t.strips.new(name,1,a); arm.animation_data.action=None
act('Idle',.2,48); act('Walk',1.2,24)
bpy.ops.mesh.primitive_cube_add(size=.6, location=(1.4,0,.3)); cube=bpy.context.object; m2=bpy.data.materials.new('c'); m2.use_nodes=True; m2.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.1,.3,.8,1); cube.data.materials.append(m2)
a=bpy.data.actions.new('Walk.cube'); cube.animation_data_create(); cube.animation_data.action=a
for f,z in ((1,0),(24,math.pi)): cube.rotation_euler=(0,0,z); cube.keyframe_insert('rotation_euler',frame=f)
t=cube.animation_data.nla_tracks.new(); t.name='Walk'; t.strips.new('Walk',1,a); cube.animation_data.action=None
bpy.ops.export_scene.gltf(filepath='synthetic-rig.glb', export_format='GLB', export_animation_mode='NLA_TRACKS')
