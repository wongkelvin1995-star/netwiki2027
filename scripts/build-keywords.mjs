// 生成 SEO-KEYWORD-CLUSTERS.csv：500 个候选关键词，10 个主题词簇（80/65/65/50/50/40/50/40/40/20）。
// 关键词由编辑整理，没有任何搜索量、竞争难度或排名数据；“关键词竞争风险”只评估站内页面互抢风险。
// 页面状态读取 SEO-URL-REGISTRY.json（需先运行 npm run build）。
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadJSON } from './lib/paths.mjs';

// [关键词, 主要URL, 搜索意图, 辅助词属性, 优先级?, 来源标记?]  来源：I = 总指令第 24 / 38 节点名；A = 作者关键词库 04 节；缺省 = 编辑候选
const C = {
  'Clash 相关': [
    ['Clash', '/clients/clash/', '导航', '核心词', 'P1', 'I'], ['Clash是什么', '/clients/clash/', '信息', '问题词'], ['Clash百科', '/clients/clash/', '信息', '核心词', 'P2', 'I'],
    ['Clash客户端', '/clients/clash/', '信息', '核心词', 'P2', 'A'], ['Clash客户端有哪些', '/clients/clash/', '比较', '问题词'], ['Clash客户端怎么选', '/clients/clash/', '比较', '问题词'],
    ['Clash内核和客户端区别', '/articles/gui-client-vs-core/', '信息', '问题词'], ['Clash核心', '/clients/mihomo/', '信息', '辅助词'], ['Clash原版', '/clients/clash/', '信息', '辅助词'],
    ['Clash原版仓库删除', '/clients/clash/', '信息', '长尾词'], ['Clash for Windows', '/clients/clash/', '导航', '历史词'], ['Clash for Windows停止更新', '/clients/clash/', '信息', '长尾词'],
    ['Clash for Windows替代', '/clients/clash/', '比较', '长尾词'], ['Clash Premium', '/clients/clash/', '信息', '历史词'], ['Clash Windows版', '/clients/clash/download/', '导航', '平台词'],
    ['Clash Mac版', '/clients/clash/download/', '导航', '平台词'], ['Clash安卓版', '/clients/clash/download/', '导航', '平台词'], ['Clash Linux版', '/clients/clash/download/', '导航', '平台词'],
    ['Clash下载', '/clients/clash/download/', '导航', '核心词', 'P1', 'I'], ['Clash官方下载', '/clients/clash/download/', '导航', '下载词'], ['Clash下载地址', '/clients/clash/download/', '导航', '下载词'],
    ['Clash安装包', '/clients/clash/download/', '导航', '下载词'], ['Clash安装包校验', '/clients/clash/download/', '信息', '长尾词'], ['Clash GitHub', '/clients/clash/download/', '导航', '下载词'],
    ['Clash Releases', '/clients/clash/releases/', '导航', '版本词'], ['Clash最新版本', '/clients/clash/releases/', '信息', '版本词', 'P2', 'I'], ['Clash更新', '/clients/clash/releases/', '信息', '版本词'],
    ['Clash预发布版', '/clients/clash/releases/', '信息', '版本词'], ['Clash Alpha版', '/clients/clash/releases/', '信息', '版本词'], ['Clash版本区别', '/clients/clash/releases/', '比较', '版本词'],
    ['Clash升级注意事项', '/clients/clash/releases/', '信息', '长尾词'], ['Clash节点', '/clients/clash/nodes/', '信息', '核心词', 'P1', 'I'], ['Clash节点是什么', '/clients/clash/nodes/', '信息', '问题词'],
    ['Clash策略组', '/clients/clash/nodes/', '信息', '辅助词'], ['Clash proxy-groups', '/clients/clash/nodes/', '信息', '配置词'], ['Clash延迟测试', '/clients/clash/nodes/', '信息', '辅助词'],
    ['Clash节点延迟', '/clients/clash/nodes/', '信息', '长尾词'], ['Clash自动选择节点', '/clients/clash/nodes/', '信息', '长尾词'], ['Clash节点超时', '/clients/clash/troubleshooting/', '故障', '故障词'],
    ['Clash订阅链接', '/clients/clash/subscription/', '信息', '核心词', 'P2', 'I'], ['Clash订阅导入', '/clients/clash/subscription/', '信息', '辅助词', 'P3', 'A'], ['Clash订阅格式', '/clients/clash/subscription/', '信息', '辅助词'],
    ['Clash proxy-providers', '/clients/clash/subscription/', '信息', '配置词'], ['Clash rule-providers', '/clients/clash/subscription/', '信息', '配置词'], ['Clash订阅更新失败', '/clients/clash/troubleshooting/', '故障', '故障词'],
    ['Clash故障排查', '/clients/clash/troubleshooting/', '故障', '核心词'], ['Clash连不上', '/clients/clash/troubleshooting/', '故障', '故障词'], ['Clash系统代理不生效', '/clients/clash/troubleshooting/', '故障', '故障词'],
    ['Clash TUN模式', '/clients/clash/troubleshooting/', '信息', '辅助词', 'P3', 'A'], ['Clash DNS设置', '/clients/clash/troubleshooting/', '信息', '配置词'], ['Clash端口冲突', '/clients/clash/troubleshooting/', '故障', '故障词'],
    ['Clash配置文件', '/network/yaml/', '信息', '配置词'], ['Clash YAML', '/network/yaml/', '信息', '配置词'], ['Clash配置格式', '/network/yaml/', '信息', '配置词'],
    ['Clash Meta', '/clients/mihomo/', '信息', '核心词', 'P2', 'I'], ['Clash Meta是什么', '/clients/mihomo/', '信息', '问题词'], ['Mihomo', '/clients/mihomo/', '导航', '核心词', 'P2', 'I'],
    ['Mihomo内核', '/clients/mihomo/', '信息', '辅助词'], ['Mihomo和Clash区别', '/clients/mihomo/', '比较', '问题词'], ['Clash Meta和Mihomo区别', '/clients/mihomo/', '比较', '问题词'],
    ['Mihomo下载', '/clients/clash/download/', '导航', '下载词'], ['Clash Verge Rev', '/clients/clash-verge-rev/', '导航', '核心词', 'P1', 'I'], ['Clash Verge', '/clients/clash-verge-rev/', '导航', '辅助词', 'P3', 'A'],
    ['Clash Verge Rev下载', '/clients/clash/download/', '导航', '下载词'], ['Clash Verge Rev教程', '/clients/clash-verge-rev/', '信息', '长尾词'], ['Clash Verge和Clash Verge Rev区别', '/clients/clash-verge-rev/', '比较', '问题词'],
    ['Clash Verge Rev Windows', '/clients/clash-verge-rev/', '信息', '平台词'], ['Clash Verge Rev Mac', '/clients/clash-verge-rev/', '信息', '平台词'], ['Clash Party', '/clients/clash-party/', '导航', '核心词'],
    ['Mihomo Party', '/clients/clash-party/', '导航', '历史词'], ['Clash Party下载', '/clients/clash/download/', '导航', '下载词'], ['FlClash', '/clients/flclash/', '导航', '核心词'],
    ['FlClash下载', '/clients/flclash/', '导航', '下载词'], ['FlClash安卓', '/clients/flclash/', '信息', '平台词'], ['Clash Windows客户端推荐', '/clients/clash/', '比较', '长尾词'],
    ['Clash Mac客户端推荐', '/clients/clash/', '比较', '长尾词'], ['Clash安卓客户端推荐', '/clients/clash/', '比较', '长尾词'], ['Clash和Shadowrocket区别', '/articles/shadowrocket-vs-clash/', '比较', '问题词'],
    ['Clash使用教程', '/clients/clash/', '信息', '长尾词', 'P3', 'A'],['Clash规则模式和全局模式的区别', '/clients/clash/nodes/', '信息', '问题词', 'P3', 'A'],
  ],
  'v2rayN 及 V2Ray': [
    ['v2rayN', '/clients/v2rayn/', '导航', '核心词', 'P1', 'I'], ['v2rayN是什么', '/clients/v2rayn/', '信息', '问题词'], ['v2rayN百科', '/clients/v2rayn/', '信息', '核心词', 'P2', 'I'],
    ['v2rayN使用教程', '/clients/v2rayn/', '信息', '长尾词', 'P3', 'A'], ['v2rayN怎么用', '/clients/v2rayn/', '信息', '问题词'], ['v2rayN支持哪些系统', '/clients/v2rayn/', '信息', '问题词'],
    ['v2rayN Mac版', '/clients/v2rayn/', '信息', '平台词'], ['v2rayN Linux版', '/clients/v2rayn/', '信息', '平台词'], ['v2rayN Windows', '/clients/v2rayn/', '信息', '平台词'],
    ['v2rayN内核', '/clients/v2rayn/', '信息', '辅助词'], ['v2rayN支持的内核', '/clients/v2rayn/', '信息', '长尾词'], ['v2rayN sing-box内核', '/clients/v2rayn/', '信息', '长尾词'],
    ['v2rayN下载', '/clients/v2rayn/download/', '导航', '核心词', 'P1', 'I'], ['v2rayN官方下载', '/clients/v2rayn/download/', '导航', '下载词'], ['v2rayN下载地址', '/clients/v2rayn/download/', '导航', '下载词'],
    ['v2rayN GitHub', '/clients/v2rayn/download/', '导航', '下载词'], ['v2rayN安装包', '/clients/v2rayn/download/', '导航', '下载词'], ['v2rayN安装包区别', '/clients/v2rayn/download/', '信息', '长尾词'],
    ['v2rayN安装包带内核', '/clients/v2rayn/download/', '信息', '长尾词'], ['v2rayN运行环境', '/clients/v2rayn/download/', '信息', '长尾词'], ['v2rayN最新版本', '/clients/v2rayn/releases/', '信息', '版本词', 'P2', 'I'],
    ['v2rayN更新', '/clients/v2rayn/releases/', '信息', '版本词'], ['v2rayN预发布版', '/clients/v2rayn/releases/', '信息', '版本词'], ['v2rayN新版本变化', '/clients/v2rayn/releases/', '信息', '版本词'],
    ['v2rayN版本区别', '/clients/v2rayn/releases/', '比较', '版本词'], ['v2rayN升级', '/clients/v2rayn/releases/', '信息', '版本词'], ['v2rayN allowInsecure', '/clients/v2rayn/releases/', '信息', '长尾词'],
    ['v2rayN订阅链接', '/clients/v2rayn/subscription/', '信息', '核心词', 'P2', 'I'], ['v2rayN订阅导入', '/clients/v2rayn/subscription/', '信息', '辅助词'], ['v2rayN订阅格式', '/clients/v2rayn/subscription/', '信息', '辅助词'],
    ['v2rayN订阅分组', '/clients/v2rayn/subscription/', '信息', '长尾词'], ['v2rayN导入Clash订阅', '/clients/v2rayn/subscription/', '信息', '长尾词'], ['v2rayN能用机场订阅吗', '/clients/v2rayn/subscription/', '信息', '问题词'],
    ['v2rayN订阅更新失败', '/clients/v2rayn/troubleshooting/', '故障', '故障词'], ['v2rayN故障排查', '/clients/v2rayn/troubleshooting/', '故障', '核心词'], ['v2rayN连不上', '/clients/v2rayn/troubleshooting/', '故障', '故障词'],
    ['v2rayN运行core失败', '/clients/v2rayn/troubleshooting/', '故障', '故障词'], ['v2rayN系统代理不生效', '/clients/v2rayn/troubleshooting/', '故障', '故障词'], ['v2rayN TUN模式', '/clients/v2rayn/troubleshooting/', '信息', '辅助词'],
    ['v2rayN DNS设置', '/clients/v2rayn/troubleshooting/', '信息', '配置词'], ['v2rayN日志', '/clients/v2rayn/troubleshooting/', '故障', '长尾词'], ['v2rayNG', '/clients/v2rayng/', '导航', '核心词', 'P2'],
    ['v2rayNG下载', '/clients/v2rayng/', '导航', '下载词'], ['v2rayNG使用教程', '/clients/v2rayng/', '信息', '长尾词', 'P3', 'A'], ['v2rayNG安卓', '/clients/v2rayng/', '信息', '平台词'],
    ['v2rayN和v2rayNG区别', '/articles/v2rayn-vs-v2rayng/', '比较', '问题词'], ['V2Ray', '/network/v2ray/', '信息', '核心词'], ['V2Ray是什么', '/network/v2ray/', '信息', '问题词'],
    ['V2Ray内核', '/network/v2ray/', '信息', '辅助词'], ['v2fly', '/network/v2ray/', '导航', '辅助词'], ['V2Ray官网', '/network/v2ray/', '导航', '辅助词'],
    ['VMess协议', '/network/v2ray/', '信息', '协议词'], ['V2Ray配置', '/network/v2ray/', '信息', '配置词'], ['V2Ray客户端', '/network/v2ray/', '信息', '辅助词'],
    ['Xray', '/network/xray/', '信息', '核心词'], ['Xray是什么', '/network/xray/', '信息', '问题词'], ['Xray-core', '/network/xray/', '导航', '辅助词'],
    ['VLESS协议', '/network/xray/', '信息', '协议词'], ['REALITY协议', '/network/xray/', '信息', '协议词'], ['Xray内核下载', '/network/xray/', '导航', '下载词'],
    ['V2Ray和Xray区别', '/articles/v2ray-vs-xray/', '比较', '问题词'], ['V2Ray和Xray哪个好', '/articles/v2ray-vs-xray/', '比较', '问题词'], ['v2rayN和Clash区别', '/articles/gui-client-vs-core/', '比较', '问题词'],
    ['v2rayN支持机场吗', '/articles/why-verify-compatibility/', '信息', '问题词'], ['v2rayN替代', '/clients/', '比较', '长尾词'],
  ],
  'Shadowrocket 及小火箭': [
    ['Shadowrocket', '/clients/shadowrocket/', '导航', '核心词', 'P1', 'I'], ['小火箭', '/clients/shadowrocket/', '导航', '核心词', 'P1', 'I'], ['Shadowrocket是什么', '/clients/shadowrocket/', '信息', '问题词'],
    ['小火箭是什么', '/clients/shadowrocket/', '信息', '问题词'], ['Shadowrocket百科', '/clients/shadowrocket/', '信息', '核心词'], ['Shadowrocket小火箭', '/clients/shadowrocket/', '导航', '核心词', 'P2', 'I'],
    ['Shadowrocket使用教程', '/clients/shadowrocket/', '信息', '长尾词', 'P3', 'A'], ['小火箭怎么用', '/clients/shadowrocket/', '信息', '问题词', 'P3', 'A'], ['小火箭使用教程', '/clients/shadowrocket/', '信息', '长尾词'],
    ['Shadowrocket功能', '/clients/shadowrocket/', '信息', '辅助词'], ['Shadowrocket规则', '/clients/shadowrocket/', '信息', '辅助词'], ['Shadowrocket配置', '/clients/shadowrocket/', '信息', '配置词'],
    ['Shadowrocket开发者', '/clients/shadowrocket/', '信息', '长尾词'], ['Shadowrocket Mac', '/clients/shadowrocket/', '信息', '平台词'], ['Shadowrocket iPad', '/clients/shadowrocket/', '信息', '平台词'],
    ['Shadowrocket下载', '/clients/shadowrocket/download/', '导航', '核心词', 'P1', 'I'], ['小火箭下载', '/clients/shadowrocket/download/', '导航', '下载词', 'P2'], ['Shadowrocket App Store', '/clients/shadowrocket/download/', '导航', '下载词'],
    ['Shadowrocket官方下载', '/clients/shadowrocket/download/', '导航', '下载词'], ['Shadowrocket价格', '/clients/shadowrocket/download/', '交易', '价格词'], ['小火箭多少钱', '/clients/shadowrocket/download/', '交易', '价格词'],
    ['Shadowrocket外区', '/clients/shadowrocket/download/', '信息', '长尾词'], ['小火箭为什么搜不到', '/clients/shadowrocket/download/', '信息', '问题词'], ['Shadowrocket家人共享', '/clients/shadowrocket/download/', '信息', '长尾词'],
    ['小火箭共享账号', '/clients/shadowrocket/download/', '信息', '风险词'], ['小火箭IPA', '/clients/shadowrocket/download/', '信息', '风险词'], ['Shadowrocket价格与版本核查', '/clients/shadowrocket/download/', '信息', '长尾词'],
    ['Shadowrocket Apple ID', '/clients/shadowrocket/download/', '信息', '风险词'], ['Shadowrocket最新版本', '/clients/shadowrocket/releases/', '信息', '版本词', 'P2', 'I'], ['小火箭最新版本', '/clients/shadowrocket/releases/', '信息', '版本词'],
    ['Shadowrocket更新', '/clients/shadowrocket/releases/', '信息', '版本词'], ['Shadowrocket更新内容', '/clients/shadowrocket/releases/', '信息', '版本词'], ['Shadowrocket版本历史', '/clients/shadowrocket/releases/', '信息', '版本词'],
    ['Shadowrocket最低系统要求', '/clients/shadowrocket/releases/', '信息', '长尾词'], ['Shadowrocket TestFlight', '/clients/shadowrocket/releases/', '信息', '长尾词'], ['小火箭订阅链接', '/clients/shadowrocket/subscription/', '信息', '核心词', 'P2', 'I'],
    ['Shadowrocket订阅链接', '/clients/shadowrocket/subscription/', '信息', '辅助词'], ['Shadowrocket订阅导入', '/clients/shadowrocket/subscription/', '信息', '辅助词'], ['Shadowrocket导入订阅', '/clients/shadowrocket/subscription/', '信息', '长尾词', 'P3', 'A'],
    ['小火箭添加订阅', '/clients/shadowrocket/subscription/', '信息', '长尾词'], ['Shadowrocket导入Clash订阅', '/clients/shadowrocket/subscription/', '信息', '长尾词'], ['Shadowrocket订阅格式', '/clients/shadowrocket/subscription/', '信息', '长尾词'],
    ['小火箭订阅更新', '/clients/shadowrocket/subscription/', '信息', '长尾词'], ['Shadowrocket故障排查', '/clients/shadowrocket/troubleshooting/', '故障', '核心词'], ['小火箭连不上', '/clients/shadowrocket/troubleshooting/', '故障', '故障词'],
    ['小火箭订阅更新失败', '/clients/shadowrocket/troubleshooting/', '故障', '故障词'], ['Shadowrocket节点超时', '/clients/shadowrocket/troubleshooting/', '故障', '故障词'], ['Shadowrocket添加VPN配置', '/clients/shadowrocket/troubleshooting/', '故障', '长尾词'],
    ['小火箭DNS', '/clients/shadowrocket/troubleshooting/', '信息', '配置词'], ['小火箭后台断开', '/clients/shadowrocket/troubleshooting/', '故障', '故障词'], ['Shadowrocket和Clash区别', '/articles/shadowrocket-vs-clash/', '比较', '问题词'],
    ['小火箭和Clash哪个好', '/articles/shadowrocket-vs-clash/', '比较', '问题词'], ['Shadowrocket和Stash区别', '/clients/shadowrocket/', '比较', '问题词'], ['Shadowrocket和Quantumult X区别', '/clients/shadowrocket/', '比较', '问题词'],
    ['Shadowrocket和Surge区别', '/clients/shadowrocket/', '比较', '问题词'], ['苹果小火箭', '/clients/shadowrocket/', '导航', '辅助词'], ['iPhone代理客户端', '/articles/apple-network-clients/', '信息', '平台词'],
    ['iOS网络客户端有哪些', '/articles/apple-network-clients/', '比较', '问题词'], ['苹果网络客户端类型', '/articles/apple-network-clients/', '信息', '核心词'], ['小火箭安装成功不能上网', '/articles/client-is-not-service/', '信息', '问题词'],
    ['小火箭需要买机场吗', '/articles/client-is-not-service/', '信息', '问题词'], ['小火箭账户安全', '/subscription/security/', '信息', '安全词'], ['小火箭订阅泄露', '/subscription/security/', '信息', '安全词'],
    ['Shadowrocket证书', '/clients/shadowrocket/', '信息', '长尾词'], ['小火箭规则配置', '/clients/shadowrocket/', '信息', '配置词', 'P3', 'A'],
  ],
  '2027 机场推荐': [
    ['2027机场推荐', '/', '交易', '核心词', 'P1', 'I'], ['机场推荐2027', '/', '交易', '核心词', 'P1', 'I'], ['2027年机场推荐', '/', '交易', '核心词'],
    ['2027机场', '/', '交易', '辅助词'], ['机场推荐', '/', '交易', '辅助词', 'P2', 'A'], ['好用的机场', '/', '交易', '长尾词', 'P3', 'A'],
    ['稳定机场推荐', '/', '交易', '长尾词', 'P3', 'A'], ['性价比机场推荐', '/', '交易', '长尾词'], ['2027机场排行榜', '/ranking/', '比较', '核心词', 'P1', 'I'],
    ['机场排行榜', '/ranking/', '比较', '辅助词', 'P2', 'A'], ['机场综合排行榜', '/ranking/', '比较', '核心词', 'P1', 'I'], ['年度机场排行榜', '/ranking/', '比较', '辅助词'],
    ['2027机场TOP12', '/ranking/', '比较', '长尾词'], ['机场编辑推荐', '/ranking/', '比较', '长尾词'], ['2026机场推荐', '/annual/2026/', '信息', '核心词', 'P2', 'I'],
    ['2026年度机场', '/annual/2026/', '信息', '辅助词'], ['2026机场年度总结', '/annual/2026/', '信息', '长尾词'], ['2026机场测速记录', '/annual/2026/', '信息', '长尾词'],
    ['机场综合评分', '/assessment/', '信息', '核心词', 'P2', 'I'], ['机场评分标准', '/assessment/', '信息', '辅助词'], ['机场综合评分怎么算', '/assessment/', '信息', '问题词'],
    ['机场评测方法', '/assessment/', '信息', '长尾词'], ['机场品牌大全', '/providers/', '导航', '核心词', 'P2', 'I'], ['机场品牌资料库', '/providers/', '导航', '辅助词'],
    ['机场列表', '/providers/', '导航', '辅助词'], ['机场筛选', '/selection/', '交易', '核心词', 'P2', 'I'], ['机场怎么选', '/selection/', '交易', '问题词', 'P3', 'A'],
    ['按预算选机场', '/selection/', '交易', '长尾词'], ['多设备机场', '/selection/', '交易', '长尾词'], ['有试用的机场', '/selection/', '交易', '长尾词'],
    ['机场价格', '/pricing/', '交易', '核心词', 'P2', 'I'], ['机场套餐价格', '/pricing/', '交易', '辅助词'], ['机场价格对比', '/pricing/', '比较', '长尾词', 'P3', 'A'],
    ['便宜机场', '/pricing/', '交易', '长尾词'], ['机场每GB价格', '/pricing/', '信息', '长尾词'], ['机场月付', '/pricing/', '交易', '长尾词'],
    ['机场不限时流量包', '/pricing/', '交易', '长尾词'], ['机场年付划算吗', '/articles/real-cost/', '信息', '问题词'], ['机场套餐真实成本', '/articles/real-cost/', '信息', '长尾词'],
    ['机场流量不结转', '/articles/real-cost/', '信息', '长尾词'], ['2027机场选购', '/articles/2027-client-checklist/', '信息', '长尾词'], ['2027机场客户端条件', '/articles/2027-client-checklist/', '信息', '长尾词'],
    ['机场客户端支持数量', '/articles/client-count-myth/', '信息', '长尾词'], ['机场专属客户端', '/articles/official-vs-third-party-client/', '信息', '长尾词'], ['机场官方客户端和第三方客户端', '/articles/official-vs-third-party-client/', '比较', '问题词'],
    ['机场测速', '/network/stable-nodes/', '信息', '辅助词', 'P3', 'A'], ['机场测速结果怎么看', '/articles/single-test-vs-stability/', '信息', '问题词', 'P3', 'A'], ['单次测速能代表稳定性吗', '/articles/single-test-vs-stability/', '信息', '问题词'],
    ['IEPL专线机场', '/network/dedicated-lines/', '信息', '长尾词', 'P3', 'A'], ['IPLC专线机场', '/network/dedicated-lines/', '信息', '长尾词', 'P3', 'A'],
  ],
  '第三方订阅链接': [
    ['第三方导入链接', '/subscription/', '信息', '核心词', 'P1', 'I'], ['机场订阅链接', '/subscription/', '信息', '核心词', 'P1', 'I'], ['订阅链接是什么', '/subscription/', '信息', '问题词', 'P3', 'A'],
    ['机场订阅是什么', '/subscription/', '信息', '问题词'], ['第三方订阅', '/subscription/', '信息', '辅助词'], ['第三方订阅链接', '/subscription/', '信息', '辅助词'],
    ['机场第三方订阅', '/subscription/', '信息', '长尾词'], ['订阅地址', '/subscription/', '信息', '辅助词'], ['机场订阅政策', '/subscription/', '信息', '长尾词'],
    ['订阅链接暂停', '/subscription/', '信息', '长尾词'], ['订阅链接和账号区别', '/subscription/', '信息', '问题词'], ['订阅设备数限制', '/subscription/', '信息', '长尾词'],
    ['订阅链接申请', '/subscription/application/', '信息', '核心词', 'P2', 'I'], ['订阅链接获取', '/subscription/application/', '信息', '长尾词'], ['机场订阅链接怎么获取', '/subscription/application/', '信息', '问题词'],
    ['联系客服获取订阅', '/subscription/application/', '信息', '长尾词'], ['订阅权限', '/subscription/application/', '信息', '辅助词'], ['机场订阅权限套餐差异', '/subscription/application/', '信息', '长尾词'],
    ['订阅链接不显示', '/subscription/application/', '信息', '问题词'], ['订阅链接安全', '/subscription/security/', '信息', '核心词', 'P2', 'I'], ['订阅链接泄露', '/subscription/security/', '信息', '安全词'],
    ['订阅链接重置', '/subscription/security/', '信息', '长尾词'], ['订阅Token', '/subscription/security/', '信息', '安全词'], ['订阅链接可以分享吗', '/subscription/security/', '信息', '问题词'],
    ['订阅转换安全吗', '/subscription/security/', '信息', '问题词'], ['订阅转换', '/subscription/formats/', '信息', '辅助词'], ['订阅格式', '/subscription/formats/', '信息', '核心词'],
    ['Clash订阅和Base64订阅区别', '/subscription/formats/', '比较', '长尾词'], ['Base64订阅', '/subscription/formats/', '信息', '长尾词'], ['订阅链接格式', '/subscription/formats/', '信息', '辅助词'],
    ['节点分享链接', '/subscription/formats/', '信息', '长尾词'], ['vmess链接', '/subscription/formats/', '信息', '长尾词'], ['sing-box订阅', '/subscription/formats/', '信息', '长尾词'],
    ['Surge托管配置', '/subscription/formats/', '信息', '长尾词'], ['Quantumult X订阅', '/subscription/formats/', '信息', '长尾词'], ['订阅更新失败', '/subscription/errors/', '故障', '核心词', 'P3', 'A'],
    ['订阅链接失效', '/subscription/errors/', '故障', '故障词'], ['订阅更新超时', '/subscription/errors/', '故障', '故障词'], ['订阅返回403', '/subscription/errors/', '故障', '故障词'],
    ['订阅返回空节点', '/subscription/errors/', '故障', '故障词'], ['订阅链接打不开', '/subscription/errors/', '故障', '故障词'], ['订阅流量用完', '/subscription/errors/', '故障', '长尾词'],
    ['订阅自动更新', '/subscription/errors/', '信息', '长尾词'], ['订阅导入失败原因', '/subscription/errors/', '故障', '长尾词'], ['订阅链接导入Clash', '/clients/clash/subscription/', '信息', '长尾词'],
    ['订阅链接导入v2rayN', '/clients/v2rayn/subscription/', '信息', '长尾词'], ['订阅链接导入小火箭', '/clients/shadowrocket/subscription/', '信息', '长尾词'], ['一个订阅多个客户端', '/compatibility/', '信息', '长尾词'],
    ['订阅兼容性', '/articles/why-verify-compatibility/', '信息', '辅助词'], ['订阅兼容性核查', '/articles/why-verify-compatibility/', '信息', '长尾词'],
  ],
  '其他客户端': [
    ['第三方客户端', '/clients/', '信息', '核心词', 'P2'], ['第三方客户端百科', '/clients/', '信息', '辅助词'], ['代理客户端有哪些', '/clients/', '比较', '问题词'],
    ['Windows代理客户端', '/clients/', '比较', '平台词', 'P3', 'A'], ['Mac代理客户端', '/clients/', '比较', '平台词', 'P3', 'A'], ['安卓代理客户端', '/clients/', '比较', '平台词', 'P3', 'A'],
    ['Linux代理客户端', '/clients/', '比较', '平台词'], ['客户端更新资讯', '/releases/', '信息', '核心词', 'P2', 'I'], ['客户端版本追踪', '/releases/', '信息', '辅助词'],
    ['客户端版本记录', '/releases/archive/', '信息', '辅助词'], ['客户端停止维护怎么办', '/releases/', '信息', '问题词'], ['Stash', '/clients/stash/', '导航', '核心词'],
    ['Stash下载', '/clients/stash/', '导航', '下载词'], ['Stash使用教程', '/clients/stash/', '信息', '长尾词', 'P3', 'A'], ['Stash Clash配置', '/clients/stash/', '信息', '长尾词'],
    ['Surge', '/clients/surge/', '导航', '核心词'], ['Surge 6', '/clients/surge/', '导航', '版本词'], ['Surge价格', '/clients/surge/', '交易', '价格词'],
    ['Surge配置教程', '/clients/surge/', '信息', '配置词', 'P3', 'A'], ['Quantumult X', '/clients/quantumult-x/', '导航', '核心词'], ['Quantumult X下载', '/clients/quantumult-x/', '导航', '下载词'],
    ['Quantumult X使用教程', '/clients/quantumult-x/', '信息', '配置词', 'P3', 'A'], ['Loon', '/clients/loon/', '导航', '核心词'], ['Loon使用教程', '/clients/loon/', '信息', '长尾词', 'P3', 'A'],
    ['Loon插件', '/clients/loon/', '信息', '长尾词'], ['Hiddify', '/clients/hiddify/', '导航', '核心词'], ['Hiddify下载', '/clients/hiddify/', '导航', '下载词'],
    ['Hiddify Next', '/clients/hiddify/', '导航', '历史词'], ['sing-box', '/clients/sing-box/', '导航', '核心词'], ['sing-box是什么', '/clients/sing-box/', '信息', '问题词'],
    ['sing-box配置', '/clients/sing-box/', '信息', '配置词'], ['sing-box使用教程', '/clients/sing-box/', '信息', '长尾词', 'P3', 'A'], ['sing-box下载', '/clients/sing-box/', '导航', '下载词'],
    ['NekoBox', '/clients/nekobox/', '导航', '核心词'], ['NekoBox停更', '/clients/nekobox/', '信息', '长尾词'], ['NekoBox替代', '/clients/nekobox/', '比较', '长尾词'],
    ['Clash Verge Rev和FlClash区别', '/clients/clash/', '比较', '问题词'], ['图形客户端和内核', '/articles/gui-client-vs-core/', '信息', '辅助词'], ['客户端和机场服务区别', '/articles/client-is-not-service/', '信息', '问题词'],
    ['第三方客户端官网', '/sources/', '导航', '长尾词'],
  ],
  '网络知识': [
    ['网络知识百科', '/network/', '信息', '核心词', 'P2', 'I'], ['网络百科', '/network/', '信息', '辅助词'], ['稳定节点', '/network/stable-nodes/', '信息', '核心词', 'P1', 'I'],
    ['稳定节点怎么判断', '/network/stable-nodes/', '信息', '问题词'], ['节点稳定性', '/network/stable-nodes/', '信息', '辅助词'], ['科学上网', '/network/internet/', '信息', '核心词', 'P2', 'I'],
    ['科学上网是什么意思', '/network/internet/', '信息', '问题词', 'P3', 'A'], ['魔法梯子', '/network/magic/', '信息', '核心词', 'P2', 'I'], ['梯子是什么意思', '/network/magic/', '信息', '问题词', 'P3', 'A'],
    ['机场是什么意思', '/network/magic/', '信息', '问题词', 'P3', 'A'], ['代理', '/network/proxy/', '信息', '核心词'], ['代理服务器是什么', '/network/proxy/', '信息', '问题词'],
    ['代理和VPN的区别', '/network/proxy/', '比较', '问题词', 'P3', 'A'], ['系统代理', '/network/proxy/', '信息', '辅助词'], ['DNS', '/network/dns/', '信息', '核心词'],
    ['DNS是什么', '/network/dns/', '信息', '问题词'], ['DNS解析', '/network/dns/', '信息', '辅助词'], ['DNS泄漏是什么', '/network/dns/', '信息', '安全词', 'P3', 'A'],
    ['DoH', '/network/dns/', '信息', '长尾词'], ['HTTPS', '/network/https/', '信息', '核心词'], ['HTTPS和代理的关系', '/network/https/', '信息', '问题词'],
    ['TLS', '/network/https/', '信息', '辅助词'], ['SNI', '/network/https/', '信息', '长尾词'], ['YAML配置', '/network/yaml/', '信息', '核心词'],
    ['YAML格式', '/network/yaml/', '信息', '辅助词'], ['YAML语法', '/network/yaml/', '信息', '长尾词'], ['网络延迟', '/network/latency/', '信息', '核心词', 'P3', 'A'],
    ['延迟是什么', '/network/latency/', '信息', '问题词'], ['网络延迟高怎么办', '/network/latency/', '故障', '问题词', 'P3', 'A'], ['RTT', '/network/latency/', '信息', '长尾词'],
    ['丢包', '/network/packet-loss/', '信息', '核心词'], ['丢包率', '/network/packet-loss/', '信息', '辅助词'], ['丢包是什么原因', '/network/packet-loss/', '信息', '问题词'],
    ['抖动', '/network/jitter/', '信息', '核心词'], ['网络抖动是什么', '/network/jitter/', '信息', '问题词'], ['延迟和丢包的区别', '/articles/latency-loss-jitter/', '比较', '问题词', 'P3', 'A'],
    ['带宽', '/network/bandwidth/', '信息', '核心词'], ['带宽和网速区别', '/network/bandwidth/', '比较', '问题词'], ['专线', '/network/dedicated-lines/', '信息', '核心词'],
    ['什么是IEPL专线', '/network/dedicated-lines/', '信息', '问题词', 'P3', 'A'], ['什么是IPLC专线', '/network/dedicated-lines/', '信息', '问题词', 'P3', 'A'], ['IEPL和IPLC的区别', '/network/dedicated-lines/', '比较', '问题词', 'P3', 'A'],
    ['BGP线路是什么意思', '/network/dedicated-lines/', '信息', '长尾词', 'P3', 'A'], ['原生IP', '/network/native-ip/', '信息', '核心词', 'P3', 'A'], ['什么是原生IP', '/network/native-ip/', '信息', '问题词', 'P3', 'A'],
    ['原生IP和广播IP的区别', '/network/native-ip/', '比较', '问题词', 'P3', 'A'], ['住宅IP', '/network/residential-ip/', '信息', '核心词'], ['家宽IP', '/network/residential-ip/', '信息', '辅助词'],
    ['住宅IP和机房IP的区别', '/articles/ip-types-compared/', '比较', '问题词', 'P3', 'A'], ['机房IP', '/articles/ip-types-compared/', '信息', '长尾词'],
  ],
  'AI 工具': [
    ['AI工具百科', '/ai/', '信息', '核心词', 'P1', 'I'], ['AI工具大全', '/ai/', '导航', '核心词', 'P2', 'I'], ['AI工具有哪些', '/ai/', '信息', '问题词'],
    ['AI助手官网', '/ai/', '导航', '长尾词'], ['ChatGPT', '/ai/chatgpt/', '导航', '核心词', 'P2', 'I'], ['ChatGPT官网', '/ai/chatgpt/', '导航', '辅助词'],
    ['ChatGPT是什么', '/ai/chatgpt/', '信息', '问题词'], ['ChatGPT价格', '/ai/chatgpt/', '交易', '价格词'], ['ChatGPT Plus', '/ai/chatgpt/', '交易', '辅助词'],
    ['Claude', '/ai/claude/', '导航', '核心词', 'P2', 'I'], ['Claude官网', '/ai/claude/', '导航', '辅助词'], ['Claude是什么', '/ai/claude/', '信息', '问题词'],
    ['Claude价格', '/ai/claude/', '交易', '价格词'], ['Anthropic', '/ai/claude/', '导航', '辅助词'], ['Gemini', '/ai/gemini/', '导航', '核心词', 'P2', 'I'],
    ['Gemini官网', '/ai/gemini/', '导航', '辅助词'], ['Gemini是什么', '/ai/gemini/', '信息', '问题词'], ['Google AI Pro', '/ai/gemini/', '交易', '辅助词'],
    ['DeepSeek', '/ai/deepseek/', '导航', '核心词', 'P2', 'I'], ['DeepSeek官网', '/ai/deepseek/', '导航', '辅助词'], ['DeepSeek API价格', '/ai/deepseek/', '交易', '价格词'],
    ['DeepSeek开源模型', '/ai/deepseek/', '信息', '长尾词'], ['DeepSeek和ChatGPT区别', '/ai/deepseek/', '比较', '问题词'], ['Grok', '/ai/grok/', '导航', '核心词'],
    ['Grok官网', '/ai/grok/', '导航', '辅助词'], ['Grok是什么', '/ai/grok/', '信息', '问题词'], ['Perplexity', '/ai/perplexity/', '导航', '核心词'],
    ['Perplexity是什么', '/ai/perplexity/', '信息', '问题词'], ['AI搜索引擎', '/ai/perplexity/', '信息', '长尾词'], ['AI工具比较', '/ai/compare/', '比较', '核心词', 'P2', 'I'],
    ['ChatGPT Claude Gemini区别', '/ai/compare/', '比较', '问题词'], ['哪个AI工具好用', '/ai/compare/', '比较', '问题词'], ['AI工具网络问题', '/ai/network-issues/', '故障', '核心词'],
    ['ChatGPT打不开', '/ai/network-issues/', '故障', '故障词'], ['Claude无法访问', '/ai/network-issues/', '故障', '故障词'], ['AI服务状态', '/ai/status/', '信息', '核心词'],
    ['ChatGPT状态', '/ai/status/', '信息', '长尾词'], ['Claude状态页', '/ai/status/', '信息', '长尾词'], ['AI工具隐私风险', '/articles/ai-privacy/', '信息', '核心词'],
    ['AI对话数据训练关闭', '/articles/ai-privacy/', '信息', '长尾词'],
  ],
  '品牌兼容性': [
    ['第三方客户端兼容性', '/compatibility/', '信息', '核心词', 'P1', 'I'], ['机场客户端兼容性', '/compatibility/', '信息', '辅助词'], ['机场客户端兼容性表', '/compatibility/', '信息', '辅助词', 'P2', 'I'],
    ['机场支持哪些客户端', '/compatibility/', '信息', '问题词'], ['机场支持Clash吗', '/compatibility/', '信息', '问题词'], ['机场支持v2rayN吗', '/compatibility/', '信息', '问题词'],
    ['机场支持小火箭吗', '/compatibility/', '信息', '问题词'], ['机场兼容性研究', '/compatibility/', '信息', '长尾词'], ['兼容性证据', '/compatibility/', '信息', '长尾词'],
    ['2026机场客户端兼容性', '/articles/2026-client-compatibility-review/', '信息', '长尾词'], ['兼容性为什么要实际核查', '/articles/why-verify-compatibility/', '信息', '问题词'],
    ['灵动云支持哪些客户端', '/providers/lingdongyun/', '信息', '品牌词', 'P3', 'A'], ['暮光加速支持哪些客户端', '/providers/muguang/', '信息', '品牌词', 'P3', 'A'], ['微风网络支持哪些客户端', '/providers/weifeng/', '信息', '品牌词', 'P3', 'A'],
    ['飞猫云支持哪些客户端', '/providers/feimaoyun/', '信息', '品牌词', 'P3', 'A'], ['大佬云支持哪些客户端', '/providers/dalaoyun/', '信息', '品牌词', 'P3', 'A'], ['FLYV支持哪些客户端', '/providers/flyv/', '信息', '品牌词', 'P3', 'A'],
    ['浪网支持哪些客户端', '/providers/langwang/', '信息', '品牌词', 'P3', 'A'], ['隐形人支持哪些客户端', '/providers/yinxingren/', '信息', '品牌词', 'P3', 'A'], ['梯子云支持哪些客户端', '/providers/tiziyun/', '信息', '品牌词', 'P3', 'A'],
    ['无忧连接支持哪些客户端', '/providers/wuyou/', '信息', '品牌词', 'P3', 'A'], ['Firefly支持哪些客户端', '/providers/firefly/', '信息', '品牌词', 'P3', 'A'], ['全球云支持哪些客户端', '/providers/quanqiuyun/', '信息', '品牌词', 'P3', 'A'],
    ['灵动云怎么样', '/providers/lingdongyun/', '信息', '品牌词', 'P3', 'A'], ['暮光加速怎么样', '/providers/muguang/', '信息', '品牌词', 'P3', 'A'], ['微风网络怎么样', '/providers/weifeng/', '信息', '品牌词', 'P3', 'A'],
    ['飞猫云怎么样', '/providers/feimaoyun/', '信息', '品牌词', 'P3', 'A'], ['大佬云怎么样', '/providers/dalaoyun/', '信息', '品牌词', 'P3', 'A'], ['FLYV机场', '/providers/flyv/', '导航', '品牌词'],
    ['浪网机场', '/providers/langwang/', '导航', '品牌词'], ['隐形人机场', '/providers/yinxingren/', '导航', '品牌词'], ['梯子云机场', '/providers/tiziyun/', '导航', '品牌词'],
    ['无忧连接机场', '/providers/wuyou/', '导航', '品牌词'], ['Firefly机场', '/providers/firefly/', '导航', '品牌词'], ['全球云机场', '/providers/quanqiuyun/', '导航', '品牌词'],
    ['灵动云订阅链接', '/providers/lingdongyun/', '信息', '品牌词'], ['梯子云Clash Verge', '/providers/tiziyun/', '信息', '品牌词'], ['机场Clash Verge Rev兼容', '/compatibility/', '信息', '长尾词'],
    ['机场sing-box订阅', '/compatibility/', '信息', '长尾词'], ['机场品牌客户端说明', '/compatibility/', '信息', '长尾词'],
  ],
  '安全与常见问题': [
    ['网络账户安全', '/security/', '信息', '核心词'], ['网络安全知识', '/security/', '信息', '辅助词'], ['免费节点风险', '/security/free-nodes/', '信息', '核心词'],
    ['免费节点安全吗', '/security/free-nodes/', '信息', '问题词'], ['付费机场和免费节点的区别', '/security/free-nodes/', '比较', '问题词', 'P3', 'A'], ['假冒客户端', '/security/fake-clients/', '信息', '核心词'],
    ['Clash安装包来源不明', '/security/fake-clients/', '信息', '长尾词'], ['假冒小火箭', '/security/fake-clients/', '信息', '长尾词'], ['如何识别假冒软件官网', '/security/fake-clients/', '信息', '问题词'],
    ['订阅泄露风险', '/security/subscription-risk/', '信息', '核心词'], ['订阅链接被盗用', '/security/subscription-risk/', '信息', '长尾词'], ['机场品牌风险', '/security/provider-risk/', '信息', '核心词'],
    ['机场风险观察', '/security/provider-risk/', '信息', '辅助词', 'P3', 'A'], ['机场停运传闻', '/security/provider-risk/', '信息', '长尾词'], ['机场还能用吗', '/security/provider-risk/', '信息', '问题词', 'P3', 'A'],
    ['机场付款安全', '/security/provider-risk/', '信息', '长尾词'], ['机场退款', '/pricing/', '信息', '长尾词'], ['机场推广返利', '/disclosure/', '信息', '长尾词'],
    ['机场推荐可信吗', '/editorial-policy/', '信息', '问题词'], ['机场资料来源', '/sources/', '信息', '长尾词'],
  ],
};
const TARGET = { 'Clash 相关': 80, 'v2rayN 及 V2Ray': 65, 'Shadowrocket 及小火箭': 65, '2027 机场推荐': 50, '第三方订阅链接': 50, '其他客户端': 40, '网络知识': 50, 'AI 工具': 40, '品牌兼容性': 40, '安全与常见问题': 20 };

const reg = loadJSON('SEO-URL-REGISTRY.json');
const plan = loadJSON('src/data/article-plan.json');
const byUrl = new Map(reg.urls.map((u) => [u.url, u]));
const anchors = loadJSON('SEO-ANCHOR-MAP.json').primary;
const norm = (s) => s.toLowerCase().replace(/\s+/g, '');
const primaryOwner = new Map(reg.urls.filter((u) => u.primaryKeyword).map((u) => [norm(u.primaryKeyword), u.url]));
const anchorOwner = new Map(Object.entries(anchors).map(([k, v]) => [norm(k), v]));

const problems = [];
const seen = new Map();
const rows = [];
for (const [cluster, list] of Object.entries(C)) {
  if (list.length !== TARGET[cluster]) problems.push(`${cluster}：${list.length} 个（目标 ${TARGET[cluster]}）`);
  for (const [kw, url, intent, attr, pri = 'P3', src] of list) {
    const k = norm(kw);
    if (seen.has(k)) problems.push(`重复关键词：${kw}（${seen.get(k)} / ${cluster}）`);
    seen.set(k, cluster);
    const page = byUrl.get(url);
    let status;
    if (!page) status = '未建页';
    else if (!page.indexable) status = 'noindex';
    else status = '已上线';
    const merged = plan.items.find((i) => i.url === url && i.status === 'merged');
    if (status === '已上线' && merged) status = '已上线（含合并选题）';
    // 站内竞争风险
    let risk = '低';
    const why = [];
    const pOwner = primaryOwner.get(k);
    const aOwner = anchorOwner.get(k);
    if (pOwner && pOwner !== url) { risk = '高'; why.push(`与 ${pOwner} 的主关键词相同`); }
    if (aOwner && aOwner !== url) { risk = '高'; why.push(`锚文本表指向 ${aOwner}`); }
    if (risk === '低') {
      const hits = reg.urls.filter((u) => u.indexable && u.url !== url && norm(u.title).includes(k) && k.length >= 4);
      if (hits.length >= 2) { risk = '中'; why.push(`另有 ${hits.length} 个页面标题包含该词`); }
    }
    if (!page) problems.push(`主要 URL 不存在：${kw} → ${url}`);
    rows.push({
      关键词: kw,
      主题: cluster,
      搜索意图: intent,
      主要URL: url,
      辅助词属性: attr,
      优先级: pri,
      数据来源: (src === 'I' ? '总指令点名；' : src === 'A' ? '作者关键词库；' : '') + '编辑整理候选，无搜索量数据',
      '关键词竞争风险（站内）': risk + (why.length ? `：${why.join('；')}` : ''),
      页面状态: status,
    });
  }
}
const cols = Object.keys(rows[0]);
const csvCell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
const csv = '﻿' + [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\r\n') + '\r\n';
writeFileSync(join(ROOT, 'SEO-KEYWORD-CLUSTERS.csv'), csv);
const count = (f) => rows.reduce((m, r) => ((m[r[f].split('：')[0]] = (m[r[f].split('：')[0]] ?? 0) + 1), m), {});
console.log(`SEO-KEYWORD-CLUSTERS.csv：${rows.length} 行`);
console.log('  主题', JSON.stringify(count('主题')));
console.log('  页面状态', JSON.stringify(count('页面状态')));
console.log('  站内竞争风险', JSON.stringify(count('关键词竞争风险（站内）')));
console.log('  优先级', JSON.stringify(count('优先级')));
if (problems.length) { console.error('问题：\n- ' + problems.join('\n- ')); process.exitCode = 1; }
