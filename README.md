# Video Translation · VT

在 **YouTube 或哔哩哔哩** 边看视频边读字幕。点一句就能回到对应画面，学习结束后可导出带时间链接的 Markdown 笔记。没有字幕时，可在支持的电脑上用普通话或英语离线听写。

**[下载 Chrome 扩展 ZIP](https://github.com/Yujiang1225/video-translation/releases/latest/download/video-translation-chrome.zip)** · [查看发布记录](https://github.com/Yujiang1225/video-translation/releases)

<p>
  <img src="docs/panel.png" width="318" alt="当前字幕高亮并跟随视频播放">
  <img src="docs/settings.png" width="318" alt="独立设置浮窗和画面字幕">
</p>

上图使用自写示例字幕。支持桌面版 Chrome 的 YouTube 普通视频页和哔哩哔哩 `/video/` 下的 BV、av 普通视频页。

## 在新电脑安装

1. **下载并解压**　[下载扩展 ZIP](https://github.com/Yujiang1225/video-translation/releases/latest/download/video-translation-chrome.zip)，完整解压到长期保留的本地文件夹，例如 Windows 的 `D:\Apps\VideoTranslation`。保留其中的 `opencc` 子目录。
2. **加载扩展**　在 Chrome 地址栏输入 `chrome://extensions/`，开启右上角「开发者模式」，点击「加载已解压的扩展程序」。选择直接包含 `manifest.json` 的文件夹。若下载的是 [GitHub 源码](https://github.com/Yujiang1225/video-translation/archive/refs/heads/main.zip)，则选择解压后的 `extension` 子目录。
3. **固定并试用**　核对扩展名称为 Video Translation，版本为 0.3.1。在 Chrome 工具栏的拼图菜单固定 VT，刷新已打开的视频页，点 VT →「读取字幕」。点击一句检查能否跳转到对应画面。
4. **按需配置**　读取已有字幕和导出笔记无需 API Key。换电脑后，听写语言包和 DeepSeek 密钥需按需重新配置，学习库不会自动迁移。请在原电脑先导出需要的笔记。

**更新旧版**　先导出重要笔记。将新版本解压到原来的扩展文件夹，覆盖同名文件，避免多套一层目录。在 `chrome://extensions/` 点击 VT 卡片的重新加载按钮，按提示确认新增的 B 站网站访问权限，再刷新视频页。请保留原安装目录，卸载会清除扩展数据。

## 读取字幕和听写

- **哔哩哔哩**　选好分 P 后读取。VT 检查视频、分 P 和字幕时长，能读到当前中文 CC 时还会核对片段。若提示不匹配，等正片加载、开启播放器的中文字幕后重试。只能看到播放器字幕时，可点「跟录播放器 CC 字幕」。请先抽查内容再归档。
- **YouTube**　读取失败时，先展开视频简介里的转写文稿再试。若 VT 没出现，请确认打开了普通视频页并刷新。
- **没有字幕**　从需要记录的位置播放，点声波图标「听写」。B 站默认普通话，YouTube 默认英语，可在字幕设置切换。首次出现提示时点「安装语言包」，装好后再点听写。语言包由 Chrome 管理，扩展无法指定安装盘。语音识别在设备上运行，不上传音频，不调用 DeepSeek。
- **听写限制**　需要 Chrome 支持所选语言的本地识别，且播放器允许读取音轨。只记录实际播放并识别到的片段，不会补齐跳过的内容。跳转后需重新开启听写。已确认的句子自动保存，停止时尚未确认的末句会标注「待核对」。跟录和听写都无法直接识别画面里的文字。

## 看视频时怎么操作

| 想做什么 | 操作 |
| --- | --- |
| 边看边读 | 当前句会加粗并跟随播放滚动。点击任意句子跳到对应时间。 |
| 回看前文 | 手动滚动会暂停跟随。点「回到当前句」恢复，播放过程中停止滚动 8 秒也会恢复。 |
| 缩小浮窗 | 点减号收成 VT 浮标。拖动 VT 移动浮标，点击展开。 |
| 只看右侧字幕 | 点面板或浮标的眼睛图标，单独隐藏 VT 画面字幕。网站自带的字幕由播放器控制。 |
| 调整显示 | 拖动标题栏移动面板，拖右下角缩放，双击标题栏还原。顶部滑杆图标可以设置位置、语言、字号和背景。 |
| 保存学习记录 | 标记重要句子，点「归档学习」。在「学习库」搜索并导出完整版，带标记或摘要的记录还可导出精简版。 |

同一视频在学习库保留一条记录，B 站各分 P 分开保存。笔记保存文字和原视频链接，不保存视频文件。

## 可选的 AI 翻译和总结

在「学习库」打开 DeepSeek 设置，输入**你自己的 API Key**，授权访问 `api.deepseek.com` 并保存。扩展不附带密钥。点「AI 翻译」或「AI 总结」并确认后才会将相应的字幕文本发给 DeepSeek。可在字幕设置中切换简体中文或英语。

> **费用** 由 DeepSeek 按用量计费。长视频会分批请求，翻译优先处理当前位置。停止任务后，已发出的请求仍可能计费。「测试翻译和总结」也会请求 API，最多两次。

## 数据和权限

- **YouTube** 仅在 `https://www.youtube.com/*` 注入字幕与面板脚本，读取视频页的字幕、时间和基本信息。请求 YouTube 自动翻译时，由 YouTube 提供译文。
- **哔哩哔哩** 仅在 `https://www.bilibili.com/video/*` 加载，使用当前页面和 B 站播放器接口读取视频信息与字幕，部分字幕需要站内登录。
- **本地存储** 偏好、标记、译文缓存和学习库由当前 Chrome 配置保存。密钥通过 Web Crypto 的 AES-GCM 加密，密文和不可导出的密钥保存在同一扩展的 IndexedDB。请只在可信设备上使用。
- **可选授权** DeepSeek 请求从扩展直接发往 `https://api.deepseek.com/`。可以在学习库移除已保存的密钥。请勿把密钥写进代码、截图或 GitHub 议题。
- **备份** 卸载或清理扩展数据前请先导出笔记。GitHub 发布包不包含云盘同步、飞书连接或桌面后台服务。

## 源码与第三方组件

扩展使用 Manifest V3，无需构建。加载 `extension/` 即可运行。提交问题时请附 Chrome 版本、操作步骤和脱敏后的报错信息。

繁转简使用本地打包的 [opencc-js](https://github.com/nk2028/opencc-js)。相关许可见 [MIT 许可](extension/opencc/LICENSE)、[第三方声明](extension/opencc/THIRD_PARTY_LICENSES.md) 和 [Apache 2.0 许可](extension/opencc/Apache-2.0.txt)。
