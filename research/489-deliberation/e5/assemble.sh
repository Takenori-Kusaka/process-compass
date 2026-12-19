#!/bin/bash
# 頁を組み立てる。リポジトリの根で動かす
E=research/489-deliberation/e5; node $E/build.mjs > tmp/table.md && cat $E/head.md tmp/table.md $E/tail.md > src/content/docs/phase5-implementation/ds-930-map.md
