// À compléter avec une IA générative, selon les étapes du sujet.
// v = [niveau normalisé, fréquence dominante normalisée, 8 fractions d'énergie].
function distance(a,b){
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const diff = a[i] - b[i];
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

function classify(samples,v,k,maxDistance){
  if (samples.length < k) {
    throw new Error("Nombre d'exemples insuffisant par rapport à k.");
  }

  // Association de chaque exemple à sa distance sans muter le tableau initial
  const scored = samples.map(sample => ({
    label: sample.label,
    d: distance(sample.v, v)
  }));

  // Tri par ordre croissant de distance
  scored.sort((x, y) => x.d - y.d);

  // Sélection des k plus proches voisins et décompte des votes
  const neighbors = scored.slice(0, k);
  const votes = [0, 0, 0];
  for (const neighbor of neighbors) {
    votes[neighbor.label]++;
  }

  // Distance du voisin le plus proche
  const d = neighbors[0].d;

  // Vérification des conditions de rejet et de majorité stricte
  let label = -1;
  if (d <= maxDistance) {
    const majorityThreshold = k / 2;
    for (let c = 0; c < 3; c++) {
      if (votes[c] > majorityThreshold) {
        label = c;
        break;
      }
    }
  }

  return { label, votes, d };
}
