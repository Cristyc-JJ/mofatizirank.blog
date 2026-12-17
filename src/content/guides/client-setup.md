---
title: "魔法上网客户端配置教程：Clash Verge Rev、Shadowrocket 与 sing-box"
description: "手把手说明 Windows、macOS、iOS 与 Android 主流第三方代理客户端的订阅导入、规则分流与 TUN 模式基础设置。"
category: "客户端教程"
pubDate: "2026-12-06"
updatedDate: "2026-12-17"
keywords: ["魔法上网", "Clash Verge Rev", "Shadowrocket", "科学上网工具"]
summary: "梳理桌面端与移动端通用客户端的安全下载渠道、一键订阅导入步骤及常见分流规则设置。"
---

## 一、主流桌面端与移动端客户端选择

在购买支持标准协议（Shadowsocks、Trojan、VLESS、Hysteria 2）的机场后，通常无需下载来路不明的“定制破解客户端”，直接使用开源或主流商店发布的第三方通用客户端即可：

- **Windows / macOS / Linux**：推荐使用基于 Mihomo 内核的 **Clash Verge Rev** 或 **FlClash**；习惯 V2Ray 生态的用户可使用 **v2rayN**。
- **iOS / iPadOS**：App Store 美区等外区账号可下载 **Shadowrocket**（俗称小火箭）或 **sing-box**。
- **Android**：可使用 **Clash Meta for Android**、**FlClash** 或 **v2rayNG**。

## 二、标准导入与启用流程

1. 登录所选机场官网面板（如 [边缘节点](/brands/bianyuan-jiedian/) 或 [光年梯](/brands/guangnianti/)），找到“仪表盘”或“一键订阅”按钮，复制通用订阅链接。
2. 打开客户端的“订阅 / Profiles”页面，粘贴订阅链接并点击更新，等待节点列表拉取完成。
3. 在“代理 / Proxies”分组中，建议选择**规则模式（Rule）**而非全局模式（Global），这样国内网站直连、海外服务走代理，既节省流量又保持国内应用访问速度。
4. 打开**系统代理（System Proxy）**；若需要让终端命令行、桌面游戏或不支持系统代理的软件生效，再开启 **TUN 模式**。

## 三、AI 工具（ChatGPT / Claude）节点选择提示

使用主流 AI 对话与编程工具时，建议优先切换至**日本、新加坡、美国或台湾**节点。部分香港地区 IP 段常被主流 AI 服务商限制，切换节点地区后刷新浏览器缓存即可恢复正常。
