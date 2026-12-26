/* Old links keep working: the organization in the link is carried over to the new address.
   The old address's offline worker is retired on the way; saved copies are left alone, because the new address shares them. */
const go=()=>location.replace('/Task-Tracker/'+(location.pathname.endsWith('/admin.html')?'admin.html':'')+location.search+location.hash);
Promise.race([navigator.serviceWorker?.getRegistration().then(r=>r?.unregister()),new Promise(k=>setTimeout(k,1500))]).then(go,go);
