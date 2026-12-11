// Public endpoint is a temporary HTTPS tunnel. Office previews keep their own API.
(() => {
 const base='https://honors-usage-bomb-armor.trycloudflare.com'; // Set only after the public API passes verification.
 const publicSite=location.hostname==='saebok.github.io';
 window.SaebokAPI={ready:!publicSite||Boolean(base),endpoint(path){
  if(publicSite)return base+path;
  if(['localhost','127.0.0.1'].includes(location.hostname)&&location.port==='8000')return location.protocol+'//'+location.hostname+':8001'+path;
  return path;
 }};
})();
