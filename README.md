# OpenLBS 官网公开镜像与源码

OpenLBS 是 **LBS 底座、GPS 底座、北斗底座平台**。本仓库是 openLBS 官网的公开静态站点，包含 17 个公开页面、10 种语言、页面样式、脚本与公开展示资源。

- 官方站点：<https://openlbs.zwlbs.com:8444/>
- GitHub Pages 镜像：<https://yulei010.github.io/openlbs-website/>
- 定位：面向系统集成商、终端厂商、行业软件商的车联网底座平台，覆盖协议接入、实时监控、视频、对讲调度、报警、工单、合同与计费结算。

## 页面

- 首页 `/`
- 行业方案：`/solutions/forklift.html`、`official.html`、`ptt.html`、`energy.html`、`monitor.html`、`partner.html`
- 需求洞察：`/insights/index.html`、`gps-beidou-procurement-2026.html`、`official-vehicle-procurement-2026.html`、`voice-dispatch-procurement-2026.html`、`what-is-lbs-gps-beidou-base-platform.html`
- 需求核对清单：`/resources/index.html`、`platform-selection-checklist.html`、`terminal-protocol-checklist.html`、`private-deployment-checklist.html`、`api-integration-checklist.html`

## 语言

与 OpenLBS 平台保持一致的语言列表和顺序：

| 顺序 | 代码 | 语言 | 目录 |
| --- | --- | --- | --- |
| 1 | `zh-CN` | 简体中文 | `/` |
| 2 | `en-US` | English | `/en/` |
| 3 | `es-ES` | Español | `/es/` |
| 4 | `hi-IN` | हिन्दी | `/hi/` |
| 5 | `ar-SA` | العربية（RTL） | `/ar/` |
| 6 | `pt-BR` | Português | `/pt/` |
| 7 | `ru-RU` | Русский | `/ru/` |
| 8 | `ja-JP` | 日本語 | `/ja/` |
| 9 | `de-DE` | Deutsch | `/de/` |
| 10 | `fr-FR` | Français | `/fr/` |

中文是源语言。非中文页面为机器翻译生成，供浏览和初步理解；涉及产品能力、交付范围、报价与合作条款时，以中文版本和正式商务沟通为准。各页面已声明 `canonical` 与 `hreflang`，阿拉伯语页面使用 `dir="rtl"`。

## 目录

```text
index.html                 首页（中文）
solutions/                 行业方案与合作伙伴页
insights/                  需求洞察文章与列表
resources/                 需求核对清单、选型/接入/部署/API 清单
en/ es/ hi/ ar/ pt/ ru/ ja/ de/ fr/  其他语言版本
assets/                    样式、访问统计、自动客服与知识库脚本
images/                    公开页面展示图片
docs/                      多语言与部署说明
assets/static-mirror.js    GitHub Pages 公开接口转发脚本
```

## GitHub Pages 镜像

GitHub Pages 只托管静态文件。仓库中的 `assets/static-mirror.js` 会在 `github.io` 域名下，把公开接口请求：

- `/api/lead`
- `/api/question`
- `/api/track`
- `/track`

转发到 `https://openlbs.zwlbs.com:8444`。生产站点允许 `https://yulei010.github.io` 来源访问上述公开接口。页面、图片、样式和本地脚本使用相对路径，能够在 GitHub Pages 的项目路径下正常加载；公开接口请求由上述脚本转发到官方站点。

## 本地预览

```bash
python3 -m http.server 8080
# http://127.0.0.1:8080/ 或 http://127.0.0.1:8080/en/
```

本地静态预览可以检查布局与文案；表单提交、自动客服和访问统计依赖生产接口及 CORS 来源，本地地址可能无法完成请求。

## 公开范围

本仓库只包含官网公开静态页面与公开展示资源，不包含：

- 管理后台（`admin/`）
- 线索、目标客户库、咨询记录等任何内部数据
- 后端服务、服务器配置、部署凭证
- 内部获客资料、销售流程与服务账号

仓库未附加开源许可证；用于 OpenLBS 官网公开镜像与源码展示。

## 联系

- 电话：400-1515-400
- 邮箱：yulei010@163.com

部署与多语言细节见 [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) 与 [`docs/LOCALIZATION.md`](docs/LOCALIZATION.md)。
