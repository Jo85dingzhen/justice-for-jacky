/* 各城市群聊（审核通过后才放进来）
   每条格式：
   {city:'boston', type:'wechat', name:'波士顿 12/12 悼念群', url:'', qr:'assets/qr/boston-1.png',
    added:'2026-12-09', expires:'2026-12-16', by:'主办方 XX 协会', note:'进群请备注城市'}
   type 可选：wechat（微信群，填 qr 图片，二维码 7 天过期，务必写 expires）、whatsapp、telegram、discord、line、signal、contact（主办方邮箱/官网/社媒，填 url）
   city 要和 data.js 里 CITIES 的 id 一致。不要收录来路不明、要求付款或索要个人信息的群。 */
window.GROUPS=[
 {city:'newcastle',type:'telegram',name:'In Memory of Jacky-20 Dec Newcastle',url:'https://t.me/+i5nYipHHpKAwMjg0',added:'2026-12-16'}
];
