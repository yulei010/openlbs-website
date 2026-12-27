# 静态部署说明

本仓库是纯静态站点，不需要构建步骤。将仓库根目录内容按原结构放到 HTTPS 静态站点根目录即可；官方站点当前为 `https://openlbs.zwlbs.com:8444/`。

## 目录要求

- 保持 `index.html` 位于站点根目录。
- 保持 `/en/`、`/es/`、`/hi/`、`/ar/`、`/pt/`、`/ru/`、`/ja/`、`/de/`、`/fr/` 目录及其相对页面结构。
- 保持 `assets/`、`images/` 和各页面同级目录的相对关系。
- `canonical` 与 `hreflang` 当前指向官方站点。若迁移到新的正式域名，需要统一更新页面头部、`sitemap.xml` 与 `robots.txt`。

## 表单、客服与统计

公开前端使用以下接口：

- 咨询表单：`POST /api/lead`
- 自动客服问题记录：`POST /api/question`
- 统计：`POST/GET /api/track`，以及部分页面的 `/track`

这些接口由官方站点后端提供，仓库不包含后端代码或凭据。跨域部署时，需要由接口侧维护允许的来源；官方接口当前允许的来源为 `https://yulei010.github.io`。

## GitHub Pages

GitHub Pages 没有 Node 或后端进程，只有静态文件。镜像通过 `assets/static-mirror.js` 在 `github.io` 域名下，把上述公开接口的请求转发到 `https://openlbs.zwlbs.com:8444`。该文件仅影响列表中的公开接口，不包含管理接口。

启用 Pages 时，发布来源选择当前默认分支、目录选择仓库根目录即可。仓库包含 `.nojekyll`，避免静态站点被 Jekyll 处理。

## 安全边界

- 本仓库不包含管理后台、内部数据、后端服务、服务器 IP、部署凭据或销售资料。
- 联系表单和自动客服提交的内容会进入官方生产接口，请勿在页面上提交真实车辆轨迹或个人敏感数据。
- 页面中的演示数据为合成数据；能力参数以正式商务与项目验证为准。
