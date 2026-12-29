// Pin the selector to the exact target matrix used for this preview.
const revision = 'ab7e8c129735ca389bc574adce800067762cf339';
const repository = 'Jammersmurph/SVC-VC-Link';
const version = '0.3.0';
const platform = document.querySelector('#platform');
const game = document.querySelector('#game');

function configure(targets) {
  const pluginVersions = targets.bukkit.plugin;
  function update() {
    const plugin = !!pluginVersions[platform.value];
    const loader = plugin ? 'bukkit' : platform.value;
    let key = loader;
    if (loader === 'fabric') {
      const [mapping, group] = Object.entries(targets.fabric).find(([, versions]) => versions.includes(game.value));
      key = `fabric-${group[0]}-${mapping === 'legacy' ? 'and' : 'to'}-${group.at(-1)}`;
    }
    const file = `SVC-VC-Link-${key}-${version}.jar`;
    const base = `https://github.com/${repository}/releases/download/dev-${revision.slice(0, 12)}`;
    const java = game.value.startsWith('26.') ? '25' : '21';
    document.querySelector('#requirement').textContent = plugin
      ? `${file} goes in plugins/. Use Java ${java} and the Bukkit edition of Simple Voice Chat.`
      : `${file} goes in mods/. Use Java ${java}.${loader === 'fabric' ? ' Add Fabric API.' : ''}${game.value.startsWith('26.4') ? ' Experimental build.' : ''}`;
    document.querySelector('#jar').href = `${base}/${file}`;
    document.querySelector('#checksum').href = `${base}/SHA256SUMS`;
  }
  function changePlatform() {
    const previous = game.value || '1.21.1';
    const target = targets[platform.value];
    const versions = (pluginVersions[platform.value] || Object.values(target).flat()).slice().reverse();
    game.disabled = versions.length === 1;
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
