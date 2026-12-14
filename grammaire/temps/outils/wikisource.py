"""Lecture de pages Wikisource (fr) pour vérifier les citations des lots TEMPS.
Usage : python3 wikisource.py extraire "Page" "début" "fin"   |   python3 wikisource.py chercher "phrase exacte"
Les pages lues sont gardées en cache dans /tmp/ws-cache (une requête par seconde au plus)."""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from html import unescape

UA = "MBFTempsVerif/1.0 (verification de citations pour exercices de grammaire)"
CACHE = "/tmp/ws-cache"
API = "https://fr.wikisource.org/w/api.php?"
_dernier = [0.0]


def _render(page):
    """Page rendue (action=render) : moins limitée que l’API."""
    url = "https://fr.wikisource.org/wiki/" + urllib.parse.quote(page.replace(" ", "_"), safe="/") + "?action=render"
    for essai in range(5):
        attente = 3.0 - (time.time() - _dernier[0])
        if attente > 0:
            time.sleep(attente)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
                _dernier[0] = time.time()
                return r.read().decode("utf-8")
        except urllib.error.HTTPError as e:
            _dernier[0] = time.time()
            if e.code == 404:
                return None
            time.sleep(20 * (essai + 1))
        except Exception:
            time.sleep(10)
    raise RuntimeError("Wikisource injoignable : " + url)


def _get(params):
    attente = 1.0 - (time.time() - _dernier[0])
    if attente > 0:
        time.sleep(attente)
    url = API + urllib.parse.urlencode(dict(params, format="json", maxlag=5))
    for essai in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=30) as r:
                _dernier[0] = time.time()
                return json.loads(r.read().decode("utf-8"))
        except Exception:
            time.sleep(3 * (essai + 1))
    raise RuntimeError("Wikisource injoignable : " + url)


def html_vers_texte(html):
    """Texte de la page : styles, appels de note et numéros de page retirés ; retours à la ligne gardés."""
    h = re.sub(r"(?is)<(style|script)\b.*?</\1>", "", html)
    h = re.sub(r"(?is)(<abbr\b[^>]*>[^<]*)<sup\b[^>]*>(.*?)</sup>", r"\1\2", h)  # Mme, Mlle…
    h = re.sub(r"(?is)<sup\b.*?</sup>", "", h)  # appels de note
    h = re.sub(r'(?is)<span[^>]*class="[^"]*(?:mw-editsection|ws-noexport)[^"]*"[^>]*>.*?</span>', "", h)
    h = re.sub(r"(?i)<br\s*/?>", "\n", h)
    h = re.sub(r"(?i)</(p|div|li|dd|tr|h[1-6])>", "\n", h)
    h = re.sub(r"(?s)<[^>]+>", "", h)
    return unescape(h)


def texte(page):
    os.makedirs(CACHE, exist_ok=True)
    f = os.path.join(CACHE, re.sub(r"[^\w]+", "_", page) + ".txt")
    if os.path.exists(f):
        return open(f, encoding="utf-8").read()
    html = _render(page)
    if html is None:
        return None
    t = html_vers_texte(html).replace(" ", " ").replace(" ", " ").replace("﻿", "")
    t = re.sub(r"[ \t]+", " ", t)
    t = re.sub(r" *\n *", "\n", t)
    t = re.sub(r"\n+", "\n", t)
    open(f, "w", encoding="utf-8").write(t)
    return t


def extraire(page, debut, fin, ci=False):
    t = texte(page)
    if t is None:
        return "PAGE? " + page
    T = t.lower() if ci else t
    i = T.find(debut.lower() if ci else debut)
    if i < 0:
        return "ABSENT " + debut
    j = T.find(fin.lower() if ci else fin, i)
    if j < 0:
        return "FIN ABSENTE " + fin
    return t[i:j + len(fin)].replace("\n", " / ")


def chercher(phrase, n=8):
    r = _get({"action": "query", "list": "search", "srsearch": f'"{phrase}"', "srlimit": n})
    return [x["title"] for x in r["query"]["search"]]


def nz(s):
    return re.sub(r"\s+", " ", re.sub(r"[/\n]", " ", s.replace("﻿", ""))).strip()


def verifier(page, affiche):
    """Chaque segment (coupes « […] ») doit figurer tel quel dans la page. Renvoie la liste des écarts."""
    t = texte(page)
    if t is None:
        return ["PAGE? " + page]
    P, ecarts = nz(t), []
    for seg in affiche.split("[…]"):
        seg = re.sub(r"^[\s.,;:]+|[\s.,;:]+$", "", nz(seg))
        if len(seg) >= 3 and seg not in P:
            k = len(seg)
            while k > 10 and seg[:k] not in P:
                k -= 5
            ecarts.append(seg[max(0, k - 30):k + 40])
    return ecarts


if __name__ == "__main__":
    if sys.argv[1] == "chercher":
        print(chercher(sys.argv[2]))
    else:
        print(extraire(sys.argv[2], sys.argv[3], sys.argv[4], len(sys.argv) > 5))
