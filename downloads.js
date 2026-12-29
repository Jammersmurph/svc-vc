// Pin the selector to the exact target matrix used for this preview.
const revision = 'fffaf57012b9ca9e31c3dc9a9ae9fe6eea43f43f';
const repository = 'Jammersmurph/SVC-VC-Link';
const version = '0.3.0';
const platform = document.querySelector('#platform');
const game = document.querySelector('#game');
// The same plugin JAR spans multiple server releases. Only list available builds.
const pluginVersions = {
  paper: ['1.18.2','1.19.2','1.19.4','1.20.1','1.20.4','1.20.5','1.20.6','1.21','1.21.1','1.21.3','1.21.4','1.21.5','1.21.6','1.21.7','1.21.8','1.21.9','1.21.10','1.21.11','26.1.1','26.1.2','26.2','26.3'],
  purpur: ['1.18.2','1.19.4','1.20.1','1.20.6','1.21','1.21.1','1.21.3','1.21.4','1.21.5','1.21.6','1.21.7','1.21.8','1.21.9','1.21.10','1.21.11','26.1.2','26.2','26.3'],
  spigot: ['1.21.1'],
  folia: ['1.20.6','1.21.4','1.21.5','1.21.6','1.21.8','1.21.11','26.1.2','26.2','26.3']
};

function configure(targets) {
  function update() {
    const loader = targets.bukkit.plugin.includes(platform.value) ? 'bukkit' : platform.value;
    const plugin = !!targets[loader].plugin;
    const key = plugin ? loader : `${loader}-${game.value}`;
    const file = `SVC-VC-Link-${key}-${version}.jar`;
    const url = `https://github.com/${repository}/releases/download/v${version}-${key}/${file}`;
    const java = game.value.startsWith('26.') ? '25' : '21';
    document.querySelector('#requirement').textContent = plugin
      ? `${file} goes in plugins/. Use Java ${java} and the Bukkit edition of Simple Voice Chat.`
      : `${file} goes in mods/. Use Java ${java}.${loader === 'fabric' ? ' Add Fabric API.' : ''}${game.value.startsWith('26.4') ? ' Experimental build.' : ''}`;
    document.querySelector('#jar').href = url;
    document.querySelector('#checksum').href = url + '.sha256';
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
