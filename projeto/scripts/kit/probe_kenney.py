import http.cookiejar, sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
cj = http.cookiejar.CookieJar()
op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0 Safari/537.36"
pg = "https://kenney.nl/assets/furniture-kit"
r = op.open(urllib.request.Request(pg, headers={"User-Agent": UA}), timeout=30)
print("page", r.status, [c.name for c in cj])
hexid = "assets/furniture-kit".encode().hex()
req = urllib.request.Request("https://kenney.nl/download-link/" + hexid, headers={
    "User-Agent": UA, "Referer": pg, "Accept": "application/json", "Origin": "https://kenney.nl",
    "Sec-Fetch-Site": "same-origin", "Sec-Fetch-Mode": "cors"})
try:
    r = op.open(req, timeout=30)
    print(r.status, r.read()[:400])
except urllib.error.HTTPError as e:
    print("ERR", e.code, e.read()[:400])
