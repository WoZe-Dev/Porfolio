const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_IP = 8;
// L'adresse IP peut être falsifiée en contournant Cloudflare : ce plafond compte toutes les adresses ensemble
const MAX_TOTAL = 30;

interface Attempt {
  ip: string;
  time: number;
}

// En mémoire : le site tourne dans un seul processus. Un redémarrage remet les compteurs à zéro
let attempts: Attempt[] = [];

/**
 * Compte une tentative avant la vérification du mot de passe, pour que des envois simultanés
 * ne passent pas entre les mailles. Renvoie false si la limite est atteinte.
 */
export function startAttempt(ip: string, now = Date.now()): boolean {
  attempts = attempts.filter((attempt) => now - attempt.time < WINDOW_MS);
  const fromIp = attempts.filter((attempt) => attempt.ip === ip).length;
  if (fromIp >= MAX_PER_IP || attempts.length >= MAX_TOTAL) return false;

  attempts.push({ ip, time: now });
  return true;
}

/** Connexion réussie : les échecs de cette adresse sont oubliés */
export function clearAttempts(ip: string): void {
  attempts = attempts.filter((attempt) => attempt.ip !== ip);
}
