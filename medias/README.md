# Catalogue vidéo et audio

`index.json` est la source de référence (VID.04B). `catalogue.csv` sert à la consultation.

Les applications ne doivent proposer que les ressources dont `eligible_prototype` vaut `true` et `statut_indexation` vaut `active`. Dédoublonner par `youtube_id`. Conserver les ancres `pages_wordpress` et distinguer `Lecture audio` de `Vidéo`. Les exclusions et reports ne doivent pas être réactivés automatiquement. Les niveaux sont indicatifs. La lecture effective des médias reste à vérifier.
