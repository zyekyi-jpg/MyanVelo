const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const res = path.join(root, 'android', 'app', 'src', 'main', 'res');
const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
for (const [density, size] of Object.entries(densities)) {
  const dir = path.join(res, `mipmap-${density}`);
  fs.mkdirSync(dir, { recursive: true });
  const source = path.join(root, 'android-icons', `ic_launcher_${density}.png`);
  for (const name of ['ic_launcher.png', 'ic_launcher_round.png']) fs.copyFileSync(source, path.join(dir, name));
}
const drawable = path.join(res, 'drawable');
const values = path.join(res, 'values');
const adaptive = path.join(res, 'mipmap-anydpi-v26');
fs.mkdirSync(drawable, { recursive: true });
fs.mkdirSync(values, { recursive: true });
fs.mkdirSync(adaptive, { recursive: true });
fs.copyFileSync(path.join(root, 'android-icons', 'ic_launcher_foreground.png'), path.join(drawable, 'ic_launcher_foreground.png'));
fs.writeFileSync(path.join(values, 'myanvelo_colors.xml'), '<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="myanvelo_launcher_bg">#08183b</color></resources>\n');
const xml = '<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/myanvelo_launcher_bg"/><foreground android:drawable="@drawable/ic_launcher_foreground"/></adaptive-icon>\n';
fs.writeFileSync(path.join(adaptive, 'ic_launcher.xml'), xml);
fs.writeFileSync(path.join(adaptive, 'ic_launcher_round.xml'), xml);
console.log('Applied MYANVELO launcher icons.');
