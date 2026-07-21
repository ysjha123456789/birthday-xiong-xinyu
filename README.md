# 熊欣钰的20岁生日局

这是一个微信竖屏打开的单页生日互动页面。

## 本机预览

```powershell
D:\codex\node.exe D:\项目\birthday-xiong-xinyu\server.js
```

打开 `.server-info.json` 里的 `local` 或 `lan` 地址即可。

## 发到微信

手机和电脑在同一个 Wi-Fi 时，把 `.server-info.json` 里的 `lan` 地址发到微信即可打开。
如果要发给不在同一网络的人，需要把整个 `birthday-xiong-xinyu` 文件夹上传到静态网站托管服务。

## 页面内容

- 首页：生日局开局动画
- 加成：点击翻开四张生日 buff
- 聊天彩蛋：王者邀请和补发祝福
- 任务线：点击领取生日奖励
- 结尾：吹蜡烛和20岁祝福
