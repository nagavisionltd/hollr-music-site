
import os
import requests
import base64

WHM_TOKEN = "unrecord:05TD5C3VKIQ72MY0BBH8H9G6P2ZB87SO"
HOST = "cloud789.thundercloud.uk"
USER = "hollrmusic"
BASE_URL = f"https://{HOST}:2087/json-api/cpanel"

def upload_bridge():
    headers = {"Authorization": f"whm {WHM_TOKEN}"}
    with open("hollr-music-site/extract_bridge.php", "r") as f:
        content = f.read()
    
    params = {
        "api.version": 1,
        "user": USER,
        "cpanel_jsonapi_apiversion": 3,
        "cpanel_jsonapi_module": "Fileman",
        "cpanel_jsonapi_func": "save_file_content",
        "dir": "/home/hollrmusic/public_html",
        "file": "extract_bridge.php",
        "content": content
    }
    r = requests.post(BASE_URL, headers=headers, data=params)
    return r.json()

def trigger_deployment():
    with open("hollr_deploy.zip", "rb") as f:
        zip_data = base64.b64encode(f.read()).decode()
    
    print("Uploading zip data...")
    r = requests.post("https://hollrmusic.com/extract_bridge.php", data={"data": zip_data})
    print(f"Server response: {r.text}")

if __name__ == "__main__":
    print("Uploading bridge...")
    res = upload_bridge()
    if res.get("result", {}).get("status") == 1:
        trigger_deployment()
    else:
        print(f"Bridge upload failed: {res}")
