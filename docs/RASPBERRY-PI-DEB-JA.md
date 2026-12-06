# Raspberry Pi OS Trixie へのインストール

対象は Raspberry Pi 4 / 5 と、デスクトップ付き Raspberry Pi OS 13 Trixie の **64-bit** 版です。Bookworm、32-bit OS、Lite 版は対象外です。インターネット接続が必要です。

配布された `.deb` ファイルをダウンロードし、そのフォルダーでターミナルを開き、ファイル名を補完して次を実行します。

```sh
sudo apt install ./nauticmixxx_*_trixie_arm64.deb
```

依存パッケージがインストールされたら、アプリケーションメニューから NauticMixxx を起動します。端末からは `nauticmixxx` でも起動できます。

削除するときは `sudo apt remove nauticmixxx` を実行します。設定やライブラリはユーザーの `~/.config/NauticMixxx` に保存され、パッケージの削除や更新では消去しません。バンドルされたコントローラー設定の更新時には元ファイルのバックアップを残します。

Pi の画面・音声機器・コントローラーの組み合わせごとに、実際の音声出力、USB 楽曲の読み込み、操作、長時間再生を試してから本番で使用してください。

## ビルドする人向け

Trixie ARM64 上で `scripts/build-mixxx-rx3-linux.sh` を CPU プロファイルを指定せず実行し、生成された stage を次のようにパッケージ化します。`dpkg-dev` と `file` が必要です。

```sh
sh packaging/linux/build-trixie-deb.sh "build/test-candidate/$(cat VERSION)-linux-aarch64/stage" build/deb
```

配布には、そのバイナリに対応する完全なソース、パッチ、ビルド手順、ライセンスと第三者の表示も添えてください。
