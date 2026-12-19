---
effect: 4
revisions:
  - date: "2026/12/19"
    description: 校准 ACDM 前置条件与凭证说明
    editor:
      - 2352
  - date: "2026/12/17"
    description: 初版
    editor:
      - 2352
---

# ApocPlugin 使用教程

## 1. 简介

ApocPlugin 是 APOC 技术团队为 EuroScope 开发的插件，面向 APOC 联飞活动。

安装后，EuroScope 可以直接使用 APOC 的数据服务，管制员还可以在管制端接入 ACDM 队列，在离场列表中查看机组序号、放行方式与状态，并完成放行、未到等操作。

## 2. 功能概览

| 功能          | 说明                                                               |
|---------------|--------------------------------------------------------------------|
| 数据注入      | 将 EuroScope 的 VATSIM 登录认证与 METAR 请求转发到 APOC 服务       |
| ACDM 队列联动 | 在离场列表显示排队序号、放行方式与状态，并直接完成放行、未到等操作 |
| 滑行路线监控  | 在雷达地面显示预计滑行路线并提示偏离，目前为实验功能               |

ACDM 的完整操作步骤、离场列表配置与状态说明，请阅读 [ACDM 使用教程 第五章 EuroScope 插件](./acdm.md#_5-euroscope-插件)。

## 3. 安装与加载

### 3.1 准备

- 已安装的 EuroScope
- `ApocPlugin.dll`，请从管制群内或者[下载站](https://file.apocfly.com/ApocPlugin)获取
- 如需使用 ACDM，账号需具备管制员资格且未被暂停，并已报名本场活动的管制席位；建议使用 ApocPlugin 1.6.0 及以上版本

### 3.2 加载插件

1. 关闭 EuroScope。
2. 将 `ApocPlugin.dll` 放入一个具有写入权限的目录，并记住该位置。
3. 打开 EuroScope 的插件设置，加载该目录中的 `ApocPlugin.dll`。
4. 启动 EuroScope。消息区出现 `Plugin ready and hook finish, no error` 即表示插件加载成功。

插件首次运行后，会在 DLL 所在目录生成 `ApocPlugin.ini` 与 `ApocPlugin.log`。  
请不要在首次运行后移动 DLL，否则插件会转向新目录重新生成配置，原有配置和 ACDM 登录凭证不会跟随迁移。  
升级时，关闭 EuroScope 后直接替换 DLL 即可，原目录中的配置文件可以继续使用。

## 4. 数据注入

数据注入默认开启，不需要额外操作。

- **登录认证**：EuroScope 发起 VATSIM 登录认证时，插件会把认证请求交给 APOC 服务处理。该功能没有开关，不使用 APOC 服务时请卸载本插件。
- **METAR**：EuroScope 查询 METAR 时，插件会把 VATSIM 气象数据源切换为 APOC 气象服务。

如果 METAR 数据源出现异常，可以在 `ApocPlugin.ini` 的 `[acdm]` 段中设置 `metar_override=0`，然后重启 EuroScope。

## 5. 使用 ACDM

### 5.1 配对

1. 在管制操作台右上角点击`插件配对`，再点击`生成配对码`，获得 6 位数字配对码。
2. 在 EuroScope 底部命令输入行输入：

```
.apoc acdm pair 817298
```

将 `817298` 替换为实际配对码，并去掉数字之间的空格。配对码 10 分钟内有效，只能使用一次，重新生成后旧码立即失效。

3. 消息区依次出现 `ACDM: ACDM pairing...` 与 `ACDM: ACDM paired`，表示配对成功。

配对成功后，插件会加密保存登录凭证，并自动连接实时队列。  
凭证绑定账号，不绑定单个活动，在有效期内可以跨活动使用；凭证失效或被撤销时会提示 `ACDM token expired, pair again`，重新生成配对码并配对即可。同一账号同时只能有一台插件在线。

### 5.2 列表项与操作

插件提供以下 EuroScope 列表项与功能，需要在离场列表中手动添加：

| 名称                        | 用途                                                                      |
|-----------------------------|---------------------------------------------------------------------------|
| `ApocPlugin / ACDM SEQ`     | 显示队列字母与两位序号，例如 `A01`                                        |
| `ApocPlugin / ACDM MTH`     | 显示放行方式，`VOC` 表示语音，`PDC` 与 `DCL` 分别表示对应的数据链放行方式 |
| `ApocPlugin / ACDM STS`     | 显示排队状态                                                              |
| `ApocPlugin / ACDM Current` | 对当前选中航班的操作菜单                                                  |
| `ApocPlugin / ACDM Queue`   | 队列操作菜单                                                              |

离场列表的添加步骤见 [ACDM 使用教程 5.2 配置离场列表列](./acdm.md#_5-2-配置离场列表列)，状态与颜色说明见 [5.4 状态与颜色说明](./acdm.md#_5-4-状态与颜色说明)。

## 6. 命令

插件的 ACDM 命令均以 `.apoc acdm` 开头，也可以简写为 `.acdm`，例如 `.apoc acdm status` 可以输入为 `.acdm status`。

| 命令                       | 说明                                                |
|----------------------------|-----------------------------------------------------|
| `.apoc acdm status`        | 显示当前状态、活动 ID、队列条目数量及实时连接状态   |
| `.apoc acdm config`        | 显示配置文件路径、服务地址、凭证是否已配置及活动 ID |
| `.apoc acdm pair <配对码>` | 使用 6 位配对码完成配对                             |
| `.apoc acdm reload`        | 重新读取 `ApocPlugin.ini` 中的配置                  |
| `.apoc acdm logout`        | 清除已保存的登录凭证                                |
| `.apoc acdm help`          | 显示命令帮助                                        |

命令的执行结果会同时显示在 EuroScope 消息区并写入 `ApocPlugin.log`。

## 7. 配置文件与日志

`ApocPlugin.ini` 位于 DLL 同目录。普通使用无需修改，以下是 `[acdm]` 段中常用的配置项：

| 配置项           | 默认值                     | 说明                                                   |
|------------------|----------------------------|--------------------------------------------------------|
| `base_url`       | `https://acdm.apocfly.com` | ACDM 服务地址                                          |
| `event_id`       | 空                         | 活动 ID，留空或 `0` 表示自动查询当前活动               |
| `token_enc`      | 空                         | 配对成功后由插件写入，请勿手工修改                     |
| `acdm_enabled`   | `1`                        | 是否启用 ACDM，设为 `0` 后不再注册 ACDM 的列表项与命令 |
| `queue_colors`   | `1`                        | 是否按队列为 `ACDM SEQ` 着色，设为 `0` 后跟随默认颜色  |
| `metar_override` | `1`                        | 是否启用 METAR 数据注入，设为 `0` 后恢复原数据源       |
| `no_proxy`       | `0`                        | 设为 `1` 时绕过系统代理连接 APOC 服务                  |

修改配置后重启 EuroScope 即可生效。`token_enc` 使用 Windows DPAPI 加密，与当前 Windows 用户和计算机绑定；更换计算机或
Windows 用户后需要重新配对。

运行日志位于 DLL 同目录的 `ApocPlugin.log`。插件无法加载、数据注入异常或 ACDM 连接失败时，可以先查看日志中的错误信息。

## 8. 滑行路线监控

滑行路线监控目前处于开发阶段，默认构建不包含该功能。启用滑行功能的测试版会显示预计滑行路线，并在机组偏离路线时给出告警。该功能需要单独使用滑行版构建，实验命令与相关说明请以对应版本的发布说明为准。
