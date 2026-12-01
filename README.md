# Microsoft TTS

Microsoft TTS 是 Manggo 的语音插件，通过 Microsoft Edge「大声朗读」在线合成语音。添加服务后即可使用默认设置，无需 API Key。

## 安装

需要 Manggo 1.3.10 及以上版本。使用插件需要 Manggo Pro。

1. 从 [GitHub Releases](https://github.com/Pylogmon/manggo-plugin-microsoft-tts/releases) 下载 `manggo-plugin-microsoft-tts.mplugin`，在 Manggo 的「插件管理」中安装。
2. 到「语音服务」添加 **Microsoft TTS**。保留默认设置即可试听。
3. 要让 Manggo 默认用它朗读，把 **Microsoft TTS** 拖到语音服务列表最前面。

## 语言和发音人

- 插件支持 **77 个语言标签**。清单使用 Manggo 文档中的标签，并将其映射到 Edge「大声朗读」发音人目录中的语言代码。 [Manggo 语言文档](https://github.com/Pylogmon/manggo-plugin/blob/main/docs/languages.md) · [Edge 发音人目录](https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/voices/list?trustedclienttoken=6A5AA1D4EAFF4E9FB37E23D68491D6F4)
- 可按语言选择发音人，巴西和欧洲葡萄牙语各有独立设置。升级后会保留已有的发音人选择。
- Manggo 没有传入语言时（例如用划词快捷键朗读），插件按文字粗略判断，不能可靠区分共享同一书写系统的语言。可在「未指定语言时使用」中选定语言；这不会覆盖 Manggo 已传入的语言。
- 语速、音量可调 ±50%，音调可调 ±50 Hz。MP3 默认音质为 24 kHz / 48 kbps。

### 支持的语言

| 语言 | Manggo 代码 | Edge 代码 |
| --- | --- | --- |
| 南非荷兰语 | `af-ZA` | `af-ZA` |
| 阿姆哈拉语 | `am-ET` | `am-ET` |
| 阿拉伯语 | `ar-Arab` | `ar-SA` |
| 埃及阿拉伯语 | `arz-EG` | `ar-EG` |
| 阿塞拜疆语 | `az-AZ` | `az-AZ` |
| 保加利亚语 | `bg-BG` | `bg-BG` |
| 孟加拉语 | `bn-BD` | `bn-BD` |
| 波斯尼亚语 | `bs-BA` | `bs-BA` |
| 加泰罗尼亚语 | `ca-ES` | `ca-ES` |
| 捷克语 | `cs-CZ` | `cs-CZ` |
| 威尔士语 | `cy-GB` | `cy-GB` |
| 丹麦语 | `da-DK` | `da-DK` |
| 德语 | `de-DE` | `de-DE` |
| 希腊语 | `el-GR` | `el-GR` |
| 英语（美国） | `en-US` | `en-US` |
| 西班牙语 | `es-ES` | `es-ES` |
| 爱沙尼亚语 | `et-EE` | `et-EE` |
| 波斯语 | `fa-IR` | `fa-IR` |
| 芬兰语 | `fi-FI` | `fi-FI` |
| 法语 | `fr-FR` | `fr-FR` |
| 爱尔兰语 | `ga-IE` | `ga-IE` |
| 加利西亚语 | `gl-ES` | `gl-ES` |
| 古吉拉特语 | `gu-IN` | `gu-IN` |
| 希伯来语 | `he-IL` | `he-IL` |
| 印地语 | `hi-IN` | `hi-IN` |
| 克罗地亚语 | `hr-HR` | `hr-HR` |
| 匈牙利语 | `hu-HU` | `hu-HU` |
| 印度尼西亚语 | `id-ID` | `id-ID` |
| 冰岛语 | `is-IS` | `is-IS` |
| 意大利语 | `it-IT` | `it-IT` |
| 日语 | `ja-JP` | `ja-JP` |
| 爪哇语 | `jv-ID` | `jv-ID` |
| 格鲁吉亚语 | `ka-GE` | `ka-GE` |
| 哈萨克语 | `kk-KZ` | `kk-KZ` |
| 高棉语 | `km-KH` | `km-KH` |
| 卡纳达语 | `kn-IN` | `kn-IN` |
| 韩语 | `ko-KR` | `ko-KR` |
| 老挝语 | `lo-LA` | `lo-LA` |
| 立陶宛语 | `lt-LT` | `lt-LT` |
| 拉脱维亚语 | `lv-LV` | `lv-LV` |
| 马其顿语 | `mk-MK` | `mk-MK` |
| 马拉雅拉姆语 | `ml-IN` | `ml-IN` |
| 蒙古语 | `mn-Cyrl` | `mn-MN` |
| 马拉地语 | `mr-IN` | `mr-IN` |
| 马来语 | `ms-MY` | `ms-MY` |
| 马耳他语 | `mt-MT` | `mt-MT` |
| 缅甸语 | `my-MM` | `my-MM` |
| 书面挪威语 | `nb-NO` | `nb-NO` |
| 尼泊尔语 | `ne-NP` | `ne-NP` |
| 荷兰语 | `nl-NL` | `nl-NL` |
| 波兰语 | `pl-PL` | `pl-PL` |
| 普什图语 | `ps-AF` | `ps-AF` |
| 葡萄牙语（巴西） | `pt-BR` | `pt-BR` |
| 葡萄牙语（葡萄牙） | `pt-PT` | `pt-PT` |
| 罗马尼亚语 | `ro-RO` | `ro-RO` |
| 俄语 | `ru-RU` | `ru-RU` |
| 僧伽罗语 | `si-LK` | `si-LK` |
| 斯洛伐克语 | `sk-SK` | `sk-SK` |
| 斯洛文尼亚语 | `sl-SI` | `sl-SI` |
| 索马里语 | `so-SO` | `so-SO` |
| 阿尔巴尼亚语 | `sq-AL` | `sq-AL` |
| 塞尔维亚语 | `sr-Cyrl` | `sr-RS` |
| 巽他语 | `su-ID` | `su-ID` |
| 瑞典语 | `sv-SE` | `sv-SE` |
| 斯瓦希里语 | `sw-TZ` | `sw-TZ` |
| 泰米尔语 | `ta-IN` | `ta-IN` |
| 泰卢固语 | `te-IN` | `te-IN` |
| 泰语 | `th-TH` | `th-TH` |
| 菲律宾语 | `tl-PH` | `fil-PH` |
| 土耳其语 | `tr-TR` | `tr-TR` |
| 乌克兰语 | `uk-UA` | `uk-UA` |
| 乌尔都语 | `ur-PK` | `ur-PK` |
| 乌兹别克语 | `uz-UZ` | `uz-UZ` |
| 越南语 | `vi-VN` | `vi-VN` |
| 粤语 | `yue-Hant` | `zh-HK` |
| 简体中文 | `zh-Hans` | `zh-CN` |
| 繁体中文 | `zh-Hant` | `zh-TW` |

## 参考

- [Manggo 原生插件开发指南](https://github.com/Pylogmon/manggo-plugin)
- [edge-tts 语音列表用法](https://github.com/rany2/edge-tts#usage)

- [Edge 大声朗读连接协议更新](https://github.com/rany2/edge-tts/pull/492)
- [Edge 大声朗读地址迁移记录](https://github.com/readest/readest/pull/6722)
