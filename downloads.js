// Pin the selector to the exact target matrix used for this preview.
const revision = 'fffaf57012b9ca9e31c3dc9a9ae9fe6eea43f43f';
const repository = 'Jammersmurph/SVC-VC-Link';
const version = '0.3.0';
const platform = document.querySelector('#platform');
const game = document.querySelector('#game');

function configure(targets) {
  function update() {
    const loader = targets.bukkit.plugin.includes(platform.value) ? 'bukkit' : platform.value;
    const plugin = !!targets[loader].plugin;
    const key = plugin ? loader : `${loader}-${game.value}`;
    const file = `SVC-VC-Link-${key}-${version}.jar`;
    const url = `https://github.com/${repository}/releases/download/v${version}-${key}/${file}`;
    const java = game.value.startsWith('26.') ? '25' : '21';
    document.querySelector('#requirement').textContent = plugin
      ? `${file} goes in plugins/. Check the version table for your server.`
      : `${file} goes in mods/. Use Java ${java}.${loader === 'fabric' ? ' Add Fabric API.' : ''}${game.value.startsWith('26.4') ? ' Experimental build.' : ''}`;
    document.querySelector('#jar').href = url;
    document.querySelector('#checksum').href = url + '.sha256';
  }
  function changePlatform() {
    const previous = game.value || '1.21.1';
    const target = targets[platform.value];
    const plugin = !target || !!target.plugin;
    game.disabled = plugin;
    const versions = plugin ? ['All supported versions'] : Object.values(target).flat().reverse();
    game.replaceChildren(...versions.map(v => new Option(v, v)));
    game.value = versions.includes(previous) ? previous : versions[0];
    update();
  }
  platform.addEventListener('change', changePlatform);
  game.addEventListener('change', update);
  changePlatform();
  document.querySelector('#picker').hidden = false;
  document.querySelector('#fallback').hidden = true;
}

fetch(`https://raw.githubusercontent.com/${repository}/${revision}/minecraft/targets.json`)
  .then(response => response.json())
  .then(configure)
  .catch(() => { document.querySelector('#fallback').hidden = false; });
