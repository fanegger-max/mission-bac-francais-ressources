import { rechercher, localiser } from "./recherche.mjs";

// Aucune dépendance DOM : utilisable dans les parcours et les exercices.
export function creerGlossaire({ base = new URL("./", import.meta.url), fetcher = globalThis.fetch } = {}) {
  const racine = new URL(String(base));
  if (!racine.pathname.endsWith("/")) racine.pathname += "/";
  async function lire(fichier) {
    const reponse = await fetcher(new URL(fichier, racine));
    if (!reponse.ok) throw new Error("Glossaire indisponible : " + reponse.status);
    return reponse.json();
  }
  async function index() {
    const data = await lire("index.json");
    if (data.version !== 2 || !Array.isArray(data.entrees)) throw new Error("Index lexical incompatible");
    return data;
  }
  async function fiche(id, options = {}) {
    const entree = localiser(await index(), id, options);
    if (!entree) return null;
    if (!/^entrees\/[a-z0-9-]+\.json$/.test(entree.fichier)) throw new Error("Chemin lexical invalide");
    const lot = await lire(entree.fichier);
    if (!Array.isArray(lot)) throw new Error("Lot lexical incompatible");
    const resultat = lot.find(e => e.id === id);
    if (!resultat) throw new Error("Fiche absente de son lot : " + id);
    if (!options.brouillons && resultat.statut !== "valide") return null;
    return resultat;
  }
  return Object.freeze({
    rechercher: async (requete, options = {}) => rechercher(await index(), requete, options),
    localiser: async (id, options = {}) => localiser(await index(), id, options),
    fiche
  });
}
