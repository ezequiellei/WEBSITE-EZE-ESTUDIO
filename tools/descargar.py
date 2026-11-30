import json, os, time, urllib.request
W = "https://static.wixstatic.com/media/"
ids = json.load(open("tools/ids.json"))
os.makedirs("out/assets/img/m", exist_ok=True); os.makedirs("out/assets/img/recortes", exist_ok=True)
def get(url, path):
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            data = urllib.request.urlopen(req, timeout=60).read()
            open(path, "wb").write(data); return len(data)
        except Exception as e:
            print("reintento", url, e); time.sleep(2)
    raise SystemExit("FALLÓ " + url)
total = 0
for id in ids:
    name = id.replace("~mv2", "")
    total += get(f"{W}{id}/v1/fit/w_2000,h_2000,q_90/{id}", f"out/assets/img/{name}")
    total += get(f"{W}{id}/v1/fit/w_1000,h_1000,q_85/{id}", f"out/assets/img/m/{name}")
    total += get(f"{W}{id}", f"out/originales/{name}") if False else 0
# logo recortado (como lo usa el home)
logo = "fe9095_ba149efbbac740ac82e559b04f6768d2~mv2.png"
get(f"{W}{logo}/v1/crop/x_372,y_371,w_917,h_909/fit/w_900,h_900,q_90/{logo}", "out/assets/img/recortes/" + logo.replace("~mv2", ""))
print("listo", len(ids), "imágenes,", round(total / 1e6, 1), "MB")
