#!/bin/sh
# Package an existing portable ARM64 Trixie stage without modifying it.
set -eu
if [ "$#" -ne 2 ]; then
  echo "Usage: $0 STAGE OUTPUT_DIRECTORY" >&2; exit 2
fi
project=$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)
stage=$(CDPATH= cd -- "$1" && pwd)
mkdir -p "$2"
output=$(CDPATH= cd -- "$2" && pwd)
test "$(dpkg --print-architecture)" = arm64 || { echo 'Requires an ARM64 Trixie build environment.' >&2; exit 1; }
. /etc/os-release
test "${VERSION_CODENAME:-}" = trixie || { echo 'Requires Debian/Raspberry Pi OS Trixie.' >&2; exit 1; }
python3 - "$stage/rx3-build.json" <<'PY'
import json, sys
with open(sys.argv[1]) as f:
    info = json.load(f)
if info['architecture'] != 'aarch64' or info.get('pi_profile') != 'off':
    raise SystemExit('The stage must use the portable ARM64 profile for both Pi 4 and Pi 5.')
if info.get('distribution', {}).get('VERSION_CODENAME') != 'trixie':
    raise SystemExit('The stage must have been built on Trixie.')
PY
version=$(cat "$project/VERSION")
temp=$(mktemp -d)
trap 'rm -rf "$temp"' EXIT HUP INT TERM
mkdir -p "$temp/package/opt/nauticmixxx" "$temp/package/DEBIAN" "$temp/package/usr/bin" \
  "$temp/package/usr/share/applications" "$temp/package/usr/share/icons/hicolor/1024x1024/apps" "$temp/debian"
cp -a "$stage/." "$temp/package/opt/nauticmixxx/"
printf '#!/bin/sh\nexec /opt/nauticmixxx/bin/nauticmixxx "$@"\n' > "$temp/package/usr/bin/nauticmixxx"
chmod 755 "$temp/package/usr/bin/nauticmixxx"
cp "$stage/share/icons/hicolor/1024x1024/apps/nauticmixxx.png" "$temp/package/usr/share/icons/hicolor/1024x1024/apps/"
cat > "$temp/package/usr/share/applications/org.nauticsoftware.NauticMixxx.desktop" <<'EOF'
[Desktop Entry]
Type=Application
Name=NauticMixxx
Comment=RX3-style DJ performance and Rekordbox USB browsing
Exec=/opt/nauticmixxx/bin/nauticmixxx
Icon=nauticmixxx
Terminal=false
Categories=AudioVideo;Audio;Mixer;
StartupWMClass=NauticMixxx
EOF
# dpkg-shlibdeps examines every shipped ELF file and fails on missing libraries.
printf 'Source: nauticmixxx\nSection: sound\nPriority: optional\nMaintainer: NauticMixxx maintainers\n\nPackage: nauticmixxx\nArchitecture: arm64\nDescription: NauticMixxx\n' > "$temp/debian/control"
find "$temp/package/opt/nauticmixxx" -type f -exec sh -c '
  for f do if [ "$(LC_ALL=C file -b "$f" | cut -c1-3)" = ELF ]; then printf "%s\n" "$f"; fi; done
' sh {} + > "$temp/elf-files"
test -s "$temp/elf-files" || { echo 'No ELF binaries found in stage.' >&2; exit 1; }
set --
while IFS= read -r binary; do set -- "$@" "$binary"; done < "$temp/elf-files"
depends=$(cd "$temp" && dpkg-shlibdeps -O "$@")
depends=${depends#shlibs:Depends=}
cat > "$temp/package/DEBIAN/control" <<EOF
Package: nauticmixxx
Version: ${version}-1
Section: sound
Priority: optional
Architecture: arm64
Maintainer: NauticMixxx maintainers
Depends: $depends, python3, qt6-qpa-plugins, qt6-svg-plugins, libqt6sql6-sqlite, libgl1-mesa-dri, fonts-open-sans
Description: NauticMixxx DJ application
 RX3-style DJ performance and Rekordbox USB browsing.
 Built for Raspberry Pi OS Trixie arm64, Pi 4 and Pi 5.
EOF
dpkg-deb --root-owner-group --build "$temp/package" "$output/nauticmixxx_${version}-1_trixie_arm64.deb"
