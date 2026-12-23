// Refuses to run inside someone else's page, then starts the player.
if(self!==top)document.body.textContent='Open Murmur directly to use it.';else boot();
