// Disabled until a publisher and consent configuration are in place.
// Reserve isolated 160x600 slots outside the app, never overlay controls.
if (document.body.dataset.sideAds === 'on' && matchMedia('(min-width:1440px)').matches && !['/kit','/saved'].includes(location.pathname.replace(/\/$/,''))) {
  for (const side of ['left','right']) {
    const rail=document.createElement('aside');
    rail.className='ad-rail '+side;
    rail.setAttribute('aria-label','Advertisements');
    rail.textContent='Advertisements';
    const slot=document.createElement('div');
    slot.id='ad-'+side;
    rail.append(slot);
    document.body.append(rail);
  }
}
