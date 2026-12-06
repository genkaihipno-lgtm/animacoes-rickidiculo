import json, struct, sys, glob, os
for f in sorted(glob.glob(sys.argv[1] + "/*.glb")):
    b = open(f, "rb").read()
    ln = struct.unpack("<I", b[12:16])[0]
    j = json.loads(b[20:20+ln])
    mats = [(m.get("name"), [round(c,2) for c in m.get("pbrMetallicRoughness",{}).get("baseColorFactor",[1,1,1,1])[:3]], "tex" if "baseColorTexture" in m.get("pbrMetallicRoughness",{}) else "") for m in j.get("materials",[])]
    acc = j["accessors"]; mn=[9e9]*3; mx=[-9e9]*3
    for me in j["meshes"]:
        for pr in me["primitives"]:
            a = acc[pr["attributes"]["POSITION"]]
            mn=[min(x,y) for x,y in zip(mn,a["min"])]; mx=[max(x,y) for x,y in zip(mx,a["max"])]
    print(os.path.basename(f), "size", [round(x-y,3) for x,y in zip(mx,mn)], "min", [round(v,3) for v in mn], mats)
