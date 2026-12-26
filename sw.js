/* Retires the offline copy of the old address. Saved copies are left alone: the new address shares them. */
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(registration.unregister()));
