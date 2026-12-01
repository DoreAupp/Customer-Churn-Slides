"""Rebuild deck data from saved Jupyter outputs. Requires beautifulsoup4 and Pillow."""
import base64
import json
from io import BytesIO
from pathlib import Path
from bs4 import BeautifulSoup
from PIL import Image

root = Path(__file__).resolve().parents[1]
cells = json.loads((root / "references/Customer_Churn_Changed.ipynb").read_text())["cells"]
assets = root / "src/assets/charts"

def table(cell, output=0):
    html = "".join(cells[cell]["outputs"][output]["data"]["text/html"])
    soup = BeautifulSoup(html, "html.parser")
    return [[e.get_text(strip=True) for e in row.find_all(["td", "th"])]
            for row in soup.select("tbody tr")]

def module(name, **data):
    content = "// Extracted from executed notebook tables by scripts/extract_notebook.py.\n"
    for key, value in data.items():
        content += f"export const {key} = " + json.dumps(value, ensure_ascii=False, indent=2) + ";\n"
    (root / f"src/data/{name}.js").write_text(content)

def figure(cell):
    output = next(o for o in cells[cell]["outputs"] if "image/png" in o.get("data", {}))
    return Image.open(BytesIO(base64.b64decode(output["data"]["image/png"])))

for cell, name in [(61,"engagement"),(63,"abandonment"),(65,"spending"),(67,"mobile"),
                   (76,"correlations"),(130,"variance"),(141,"matrix"),(143,"roc")]:
    figure(cell).save(assets / f"{name}.png")

# Reuse individual panels of the notebook's four-column, five-row histogram figure.
img = figure(30)
print("Histogram sheet", img.size)
# Panel boundaries follow the title and axes in the saved figure.
w,h=img.size
for idx,name in [(2,"login"),(5,"cart"),(13,"calls")]:
    x,y=idx%4,idx//4
    img.crop((x*w//4, 68+y*350, (x+1)*w//4, 417+y*350)).save(assets/f"hist-{name}.png")
img=figure(33)
img.crop((0,27,img.width,img.height)).save(assets/"hist-order.png")
img=figure(41)
w,h=img.size
img.crop((2*w//3,h//7,w,2*h//7)).save(assets/"box-cart.png")

groups={}
for j in range(1,8,2):
    feature="".join(cells[50]["outputs"][j-1]["text"]).strip().split(" vs")[0]
    groups[feature]=table(50,j)
intervals={}
for j in range(1,38,2):
    feature="".join(cells[45]["outputs"][j-1]["text"]).strip().split(" vs")[0]
    intervals[feature]=table(45,j)
module("datasetSummary",missing=table(13),target=[["No churn",35320],["Churn",14354]])
module("edaResults",categories=groups,intervals=intervals,rates=table(70,1),counts=table(70,2),
       correlations=table(78),overlap=table(80),groupMedians=sum([table(c) for c in [61,63,65,67]],[]))
module("modelResults",models=table(134),evaluation=table(139))
