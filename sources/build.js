const fs=require('fs'),r=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const js=['data.js','board.js','ill.js','camp.js','how.js','sims.js','adult.js','app.js'].map(r).join('\n').replace(/^if ?\(typeof module.*$/gm,'').replace(/<\/script/g,'<\\/script');
fs.writeFileSync(process.argv[2],`<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Répare Ohm – le jeu pour débuter avec Arduino</title><meta name="claude:search" content="Jeu éducatif en français pour débuter avec Arduino dès 11 ans, sans aucune connaissance. On répare Ohm, un robot en panne, en 38 étapes : préparations en images, montages pas à pas façon notice de briques, programmes à compléter, simulations, quiz et étoiles. Repères quand un adulte est requis. Fond vert circuit imprimé, carte des missions en pastilles cuivrées. Tutoriel électronique, kit Uno R3, programmation pour enfants."><style>${r('style.css')}</style></head>
<body><header class="top"><div><button class="lnk" id="hm" style="text-decoration:none"><b>Répare Ohm</b></button><span class="sp"></span><span class="score" id="score"></span><button class="lnk" id="pa">Pour les adultes</button></div></header><main id="app"></main>
<script>
${js}
</script></body></html>`);
