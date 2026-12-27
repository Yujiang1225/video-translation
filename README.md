# Video Translation · VT

在 YouTube 看外语视频时，把带时间轴的简体中文字幕放在手边。点一句跳回原视频，学习结束后导出带时间链接的 Markdown 笔记。

**[下载 Chrome 扩展 ZIP](https://github.com/Yujiang1225/video-translation/releases/latest/download/video-translation-chrome.zip)** · [查看发布记录](https://github.com/Yujiang1225/video-translation/releases)

<p>
  <img src="docs/panel.png" width="318" alt="当前字幕高亮并跟随视频播放">
  <img src="docs/settings.png" width="318" alt="独立设置浮窗和画面字幕">
</p>

上图使用自写示例字幕。扩展支持桌面版 Chrome 的普通 YouTube 视频页。

## 安装并读取字幕

1. 下载扩展 ZIP，解压到一个可以长期保留的文件夹。
2. 在 Chrome 地址栏打开 `chrome://extensions/`，开启「开发者模式」，点击「加载已解压的扩展程序」。
3. 选择直接包含 `manifest.json` 的目录。如果下载了整个源码仓库，选择其中的 `extension` 文件夹。
4. 在 Chrome 工具栏固定 **VT**。刷新已打开的 YouTube 视频页，点击 VT →「读取字幕」。

读取 YouTube 字幕、使用已有的中文翻译和导出笔记均不调用 DeepSeek。找不到字幕时，可先展开视频简介中的转写文稿再重试。**英语听写为实验功能**，需要 Chrome 支持本地语音识别、英语语言包以及可读取的视频音轨。

## 看视频时怎么操作

| 想做什么 | 操作 |
| --- | --- |
| 边看边读 | 当前句会加粗并跟随播放滚动。点击任意句子跳到对应时间。 |
| 回看前文 | 手动滚动会暂停跟随。点「回到当前句」恢复，播放过程中停止滚动 8 秒也会恢复。 |
| 缩小浮窗 | 点减号收成 VT 浮标。拖动 VT 移动浮标，点击展开。 |
| 只看右侧字幕 | 点面板或浮标的眼睛图标，单独隐藏 VT 画面字幕。YouTube 自带的字幕由播放器控制。 |
| 调整显示 | 拖动标题栏移动面板，拖右下角缩放，双击标题栏还原。顶部滑杆图标可以设置位置、语言、字号和背景。 |
| 保存学习记录 | 标记重要句子，点「归档学习」。在「学习库」搜索并导出完整版，带标记或摘要的记录还可导出精简版。 |

同一视频在学习库保留一条记录。笔记保存文字和原视频链接，不保存视频文件。

## 可选的 AI 翻译和总结

在「学习库」打开 DeepSeek 设置，输入**你自己的 API Key**，授权访问 `api.deepseek.com` 并保存。扩展不附带密钥。点「AI 翻译」或「AI 总结」并确认后才会将相应的字幕文本发给 DeepSeek。可在字幕设置中切换简体中文或英语。

> **费用** 由 DeepSeek 按用量计费。长视频会分批请求，翻译优先处理当前位置。停止任务后，已发出的请求仍可能计费。「测试翻译和总结」也会请求 API，最多两次。

## 数据和权限

- **YouTube** 仅在 `https://www.youtube.com/*` 注入字幕与面板脚本，读取视频页的字幕、时间和基本信息。请求 YouTube 自动翻译时，由 YouTube 提供译文。
- **本地存储** 偏好、标记、译文缓存和学习库由当前 Chrome 配置保存。密钥通过 Web Crypto 的 AES-GCM 加密，密文和不可导出的密钥保存在同一扩展的 IndexedDB。请只在可信设备上使用。
- **可选授权** DeepSeek 请求从扩展直接发往 `https://api.deepseek.com/`。可以在学习库移除已保存的密钥。请勿把密钥写进代码、截图或 GitHub 议题。
- **备份** 卸载或清理扩展数据前请先导出笔记。GitHub 发布包不包含云盘同步、飞书连接或桌面后台服务。

## 源码与第三方组件

扩展使用 Manifest V3，无需构建。加载 `extension/` 即可运行。提交问题时请附 Chrome 版本、操作步骤和脱敏后的报错信息。

繁转简使用本地打包的 [opencc-js](https://github.com/nk2028/opencc-js)。相关许可见 [MIT 许可](extension/opencc/LICENSE)、[第三方声明](extension/opencc/THIRD_PARTY_LICENSES.md) 和 [Apache 2.0 许可](extension/opencc/Apache-2.0.txt)。
