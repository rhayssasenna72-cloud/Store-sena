
const CACHE_NAME="rhstore-cache-v1"

const FILES_TO_CACHE=[
"/",
"/index.html",
"/manifest.json"
]

self.addEventListener("install",e=>{
e.waitUntil(
caches.open(CACHE_NAME)
.then(cache=>cache.addAll(FILES_TO_CACHE))
)
})

self.addEventListener("fetch",e=>{
e.respondWith(
caches.match(e.request)
.then(res=>res||fetch(e.request))
)
})

self.addEventListener("activate",e=>{
e.waitUntil(
caches.keys().then(keys=>{
return Promise.all(
keys.filter(k=>k!==CACHE_NAME)
.map(k=>caches.delete(k))
)
})
)
})
