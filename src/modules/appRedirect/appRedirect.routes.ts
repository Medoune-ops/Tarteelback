import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';

const IOS_URL = 'https://apps.apple.com/us/app/tarteel/id6795987191';
const ANDROID_URL = 'https://play.google.com/store/apps/details?id=com.tarteel.sn';
const FALLBACK_URL = 'https://tarteel.sn';

function resolveStoreUrl(userAgent: string): string {
  if (/iPad|iPhone|iPod/i.test(userAgent)) return IOS_URL;
  if (/Android/i.test(userAgent)) return ANDROID_URL;
  return FALLBACK_URL;
}

/**
 * Page /app : redirige vers le store adapté au téléphone détecté via le
 * User-Agent. Redirection côté serveur (302) pour que le lien fonctionne
 * aussi depuis un QR code, un SMS ou un navigateur sans JavaScript.
 */
export async function appRedirectRoutes(app: FastifyInstance) {
  const handler = async (req: FastifyRequest, reply: FastifyReply) => {
    const userAgent = req.headers['user-agent'] ?? '';
    return reply.redirect(resolveStoreUrl(userAgent));
  };

  app.get('/app', handler);
  app.get('/app/', handler);
}
