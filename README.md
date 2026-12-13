# 还梁杰财公道 · Justice for Jacky Liang

梁杰财（Jie Cai "Jacky" Liang）案的全球动员信息汇总网站：12/12「全国 Jacky Liang 日」各城市集会的时间地点、群聊，以及筹款、请愿和各方表态。每条信息都附来源，未经证实的会标出来。

网址：https://justiceforjackyliang.com

## 文件

| 文件 | 内容 |
|---|---|
| `index.html` | 页面和交互（地球地图、城市详情、表格），一般不用改 |
| `data/data.js` | 所有资料：案情、活动、城市坐标、筹款、请愿、人物等 |
| `data/groups.js` | 审核通过的群聊 |
| `data/world.js` | 地球地图的陆地和国界数据 |
| `assets/qr/` | 微信群二维码图片 |

## 群聊和更正（维护者）

网站上不公开任何联系方式（不开放 GitHub 提交，也不放邮箱）。维护者从公开渠道找到群聊或更正信息后：

1. 核实：出处是不是公开的、群主是不是主办方或社区团体、有没有收费或索要个人信息。更正信息要有可靠来源链接。
2. 通过的话：
   - 微信群：把二维码图片存到 `assets/qr/城市id-序号.png`。
   - 在 `data/groups.js` 里加一条，例如：
     ```js
     {city:'boston', type:'wechat', name:'波士顿 12/12 悼念群', qr:'assets/qr/boston-1.png',
      added:'2026-12-09', expires:'2026-12-16', by:'XX 协会', note:'进群请备注城市'},
     ```
   - `city` 用 `data/data.js` 里 `CITIES` 或 `PLACES` 的 `id`。
   - 活动更正改 `data/data.js`，中文和 `en` 英文都要改。
3. 提交、推送，GitHub Pages 一两分钟后自动更新。
4. 微信群码 7 天过期，过期后页面会自动提示；有新码就替换图片、改 `expires`。

## 本地预览

```bash
python3 -m http.server 8791
```

然后打开 http://localhost:8791
