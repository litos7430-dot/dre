// Avisos de DRE: solo muestra lo que llega y abre la página al tocarlo. No guarda nada.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => { let t = 'Tienes un aviso.'; try { t = String(e.data.json().t).slice(0, 900); } catch {} e.waitUntil(self.registration.showNotification('DRE', { body: t, icon: 'icono-192.png', lang: 'es' })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => { const v = (await self.clients.matchAll({ type: 'window' })).find(c => new URL(c.url).pathname.startsWith(new URL(self.registration.scope).pathname)); return v ? v.focus() : self.clients.openWindow('./'); })()); });