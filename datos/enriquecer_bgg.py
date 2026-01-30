#python enriquecer_bgg.py juegos.csv juegos_con_imagenes.csv
import time
import pandas as pd
import requests
from lxml import etree

BGG_API = "https://api.geekdo.com/xmlapi2/thing"

session = requests.Session()
session.headers.update({
    "User-Agent": "AlbertoLudoteca/1.0 (personal use)"
})

def get_image_url(bgg_id: str) -> str:
    r = session.get(BGG_API, params={"id": bgg_id}, timeout=30)
    r.raise_for_status()

    root = etree.fromstring(r.content)
    image = root.findtext(".//image")
    return image.strip() if image else ""

def main(input_csv: str, output_csv: str):
    df = pd.read_csv(input_csv)

    if "Imagen_URL" not in df.columns:
        df["Imagen_URL"] = ""

    for i, row in df.iterrows():
        bgg_id = str(row.get("BGG_ID", "")).strip()
        if not bgg_id:
            continue

        try:
            img = get_image_url(bgg_id)
            if img:
                df.at[i, "Imagen_URL"] = img
                print(f"OK {bgg_id}")
            else:
                print(f"SIN IMAGEN {bgg_id}")

        except Exception as e:
            print(f"ERROR {bgg_id}: {e}")

        time.sleep(5)  # ritmo seguro

    df.to_csv(output_csv, index=False)
    print("Archivo generado:", output_csv)

if __name__ == "__main__":
    main("juegos.csv", "juegos_con_imagenes.csv")
