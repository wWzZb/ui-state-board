#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
site_root=${1:-_site}
template=skills/ui-state-board/assets/canvas

for product in charging yingshi; do
  board="$site_root/$product/board"
  mkdir -p "$board"
  cp "$template/index.html" "$template/canvas.css" "$template/canvas.js" "$board/"
  cp "examples/$product/board.json" "$board/"
done

cp examples/index.html "$site_root/"
cp examples/charging/index.html examples/charging/theme.css examples/charging/redemption.js "$site_root/charging/"
cp -R examples/charging/assets "$site_root/charging/"
cp examples/yingshi/studio.html "$site_root/yingshi/index.html"
cp -R examples/yingshi/app "$site_root/yingshi/"

write_redirect() {
  cat > "$1" <<HTML
<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<title>映室 · UI State Board</title>
<script>
  const target = new URL("$2", location.href);
  target.search = location.search;
  target.hash = location.hash;
  location.replace(target);
</script>
<meta http-equiv="refresh" content="0; url=$2">
<a href="$2">打开映室</a>
</html>
HTML
}

mkdir -p "$site_root/board"
write_redirect "$site_root/board/index.html" "../yingshi/board/"
write_redirect "$site_root/studio.html" "yingshi/"
