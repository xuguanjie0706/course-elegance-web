#!/usr/bin/env python3
"""
将 course-elegance-web 中所有 Figma MCP 临时资源下载并上传到阿里云 OSS，
并生成 src/assets/figma-assets.ts 统一资源清单。

用法（在项目根目录 course-elegance-web 下）:
  python3 scripts/migrate-figma-to-oss.py

依赖 ai-course-platform 的 .venv（含 oss2、httpx、python-dotenv）。
"""
from __future__ import annotations

import io
import json
import mimetypes
import re
import sys
from pathlib import Path

import httpx
import oss2
from dotenv import dotenv_values

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
OUT_TS = SRC / "assets" / "figma-assets.ts"
MAP_JSON = ROOT / "scripts" / "figma-oss-map.json"
OSS_PREFIX = "course-elegance-web/figma"

ENV_PATH = ROOT.parents[1] / "ai-course-platform" / ".env"
if not ENV_PATH.exists():
    ENV_PATH = ROOT.parent / "ai-course-platform" / ".env"

FIGMA_URL = re.compile(r"https://www\.figma\.com/api/mcp/asset/([a-f0-9-]+)")
NAME_PATTERN = re.compile(
    r"(?:export\s+)?(?:const|let)\s+([A-Z_a-z][\w]*)\s*=\s*['\"]https://www\.figma\.com/api/mcp/asset/([a-f0-9-]+)['\"]",
    re.M,
)

EXT_BY_CT = {
    "image/svg+xml": ".svg",
    "image/png": ".png",
    "image/jpeg": ".jpg",
    "image/webp": ".webp",
    "image/gif": ".gif",
}


def load_env() -> dict[str, str]:
    cfg = dotenv_values(ENV_PATH)
    required = ["OSS_ACCESS_KEY_ID", "OSS_ACCESS_KEY_SECRET", "OSS_ENDPOINT", "OSS_BUCKET_NAME"]
    missing = [k for k in required if not cfg.get(k)]
    if missing:
        sys.exit(f"缺少 OSS 配置: {missing}（读取 {ENV_PATH}）")
    return cfg


def collect_assets() -> dict[str, set[str]]:
    assets: dict[str, set[str]] = {}
    for f in list(SRC.rglob("*.ts")) + list(SRC.rglob("*.tsx")):
        if f.resolve() == OUT_TS.resolve():
            continue
        text = f.read_text()
        for m in NAME_PATTERN.finditer(text):
            assets.setdefault(m.group(2), set()).add(m.group(1))
        for uid in FIGMA_URL.findall(text):
            assets.setdefault(uid, set())
    return assets


def pick_export_name(uid: str, names: set[str]) -> str:
    if not names:
        return f"asset_{uid.replace('-', '_')}"
    if len(names) == 1:
        return next(iter(names))
    # 命名冲突：优先较短、无前缀重复的
    return sorted(names, key=lambda n: (len(n), n))[0]


def upload_all(cfg: dict[str, str], assets: dict[str, set[str]]) -> dict[str, str]:
    auth = oss2.Auth(cfg["OSS_ACCESS_KEY_ID"], cfg["OSS_ACCESS_KEY_SECRET"])
    bucket = oss2.Bucket(auth, cfg["OSS_ENDPOINT"].rstrip("/"), cfg["OSS_BUCKET_NAME"])
    endpoint = cfg["OSS_ENDPOINT"].rstrip("/")
    bucket_name = cfg["OSS_BUCKET_NAME"]
    # 必须使用三级域名（虚拟主机）风格，path-style 会被 Bucket 策略拒绝
    if "aliyuncs.com" in endpoint and not endpoint.startswith(f"https://{bucket_name}."):
        host = endpoint.replace("https://", "").replace("http://", "")
        public_base = f"https://{bucket_name}.{host}/{OSS_PREFIX}"
    else:
        public_base = f"{endpoint}/{OSS_PREFIX}"

    mapping: dict[str, str] = {}
    client = httpx.Client(timeout=60.0, follow_redirects=True)

    for i, uid in enumerate(sorted(assets), 1):
        figma_url = f"https://www.figma.com/api/mcp/asset/{uid}"
        print(f"[{i}/{len(assets)}] 下载 {uid} ...", end=" ", flush=True)
        resp = client.get(figma_url)
        if resp.status_code != 200:
            print(f"FAIL HTTP {resp.status_code}")
            continue

        ct = resp.headers.get("content-type", "application/octet-stream").split(";")[0].strip()
        ext = EXT_BY_CT.get(ct) or mimetypes.guess_extension(ct) or ".bin"
        key = f"{OSS_PREFIX}/{uid}{ext}"

        bucket.put_object(key, io.BytesIO(resp.content), headers={"Content-Type": ct})
        oss_url = f"{public_base}/{uid}{ext}"
        mapping[uid] = oss_url
        print(f"OK -> {uid}{ext} ({len(resp.content)} bytes)")

    client.close()
    return mapping


def generate_ts(assets: dict[str, set[str]], mapping: dict[str, str]) -> str:
    lines = [
        "/**",
        " * figma-assets.ts — course-elegance-web 全部 Figma 导出资源（阿里云 OSS 托管）",
        " *",
        " * 【这个文件是干什么的】",
        " * 从 Figma 设计稿通过 MCP 导出的图片/SVG 资源，原先使用 figma.com/api/mcp/asset",
        " * 临时链接（会过期、无 CORS）。现已统一上传到 OSS Bucket `junzhisjz`，",
        " * 由本文件集中导出，供全站组件 import 使用。",
        " *",
        " * OSS 路径: course-elegance-web/figma/{asset-id}.{svg|png|...}",
        " * 重新迁移: python3 scripts/migrate-figma-to-oss.py",
        " *",
        " * 注意: 不要在此文件外硬编码 Figma/OSS 资源 URL。",
        " */",
        "",
        f"export const FIGMA_OSS_BASE =",
        f"  'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma' as const",
        "",
        "/** asset-id → OSS 完整 URL */",
        "export const FIGMA_ASSET_URLS = {",
    ]

    export_names: dict[str, str] = {}
    for uid in sorted(assets):
        url = mapping.get(uid)
        if not url:
            continue
        names = assets[uid]
        alias = ", ".join(sorted(names)) if names else "-"
        lines.append(f"  /** {alias} */")
        lines.append(f"  '{uid}': '{url}',")

    lines.extend(["} as const", "", "export type FigmaAssetId = keyof typeof FIGMA_ASSET_URLS", ""])

    # 具名导出（兼容现有 import 习惯）
    lines.append("// ── 具名导出（按代码中原 const 名） ──")
    used_names: set[str] = set()
    for uid in sorted(assets):
        url = mapping.get(uid)
        if not url:
            continue
        name = pick_export_name(uid, assets[uid])
        if name in used_names:
            name = f"{name}_{uid[:8].replace('-', '')}"
        used_names.add(name)
        export_names[name] = url
        lines.append(f"export const {name} = FIGMA_ASSET_URLS['{uid}']")

    lines.append("")
    lines.append("/** 按 Figma asset-id 取 OSS URL */")
    lines.append("export function figmaAssetUrl(id: FigmaAssetId): string {")
    lines.append("  return FIGMA_ASSET_URLS[id]")
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def replace_in_sources(mapping: dict[str, str]) -> int:
    count = 0
    for f in list(SRC.rglob("*.ts")) + list(SRC.rglob("*.tsx")):
        if f.resolve() == OUT_TS.resolve():
            continue
        text = f.read_text()
        new = text
        for uid, url in mapping.items():
            figma_url = f"https://www.figma.com/api/mcp/asset/{uid}"
            if figma_url in new:
                new = new.replace(figma_url, url)
                count += new.count(url) - text.count(url) if False else 1
        # accurate replace count
        replaced = 0
        for uid, url in mapping.items():
            figma_url = f"https://www.figma.com/api/mcp/asset/{uid}"
            n = text.count(figma_url)
            if n:
                text = text.replace(figma_url, url)
                replaced += n
        if replaced:
            f.write_text(text)
            count += replaced
    return count


def main() -> None:
    cfg = load_env()
    assets = collect_assets()
    print(f"共 {len(assets)} 个唯一 Figma 资源")

    mapping = upload_all(cfg, assets)
    print(f"上传成功 {len(mapping)}/{len(assets)}")

    MAP_JSON.write_text(json.dumps(mapping, indent=2, ensure_ascii=False))
    OUT_TS.parent.mkdir(parents=True, exist_ok=True)
    OUT_TS.write_text(generate_ts(assets, mapping))
    print(f"已生成 {OUT_TS.relative_to(ROOT)}")

    replaced = replace_in_sources(mapping)
    print(f"已替换源码中 {replaced} 处 Figma URL")


if __name__ == "__main__":
    main()
