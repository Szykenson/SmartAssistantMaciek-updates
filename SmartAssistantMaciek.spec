# -*- mode: python ; coding: utf-8 -*-


a = Analysis(
    ['C:\\Maciek\\app.py'],
    pathex=[],
    binaries=[],
    datas=[('C:\\Maciek\\index.html', '.'), ('C:\\Maciek\\app.bundle.js', '.'), ('C:\\Maciek\\app_icon.ico', '.'), ('C:\\Maciek\\app_icon.png', '.'), ('C:\\Maciek\\vendor', 'vendor')],
    hiddenimports=[],
    hookspath=[],
    hooksconfig={},
    runtime_hooks=[],
    excludes=[],
    noarchive=False,
    optimize=0,
)
pyz = PYZ(a.pure)

exe = EXE(
    pyz,
    a.scripts,
    [],
    exclude_binaries=True,
    name='SmartAssistantMaciek',
    debug=False,
    bootloader_ignore_signals=False,
    strip=False,
    upx=True,
    console=False,
    disable_windowed_traceback=False,
    argv_emulation=False,
    target_arch=None,
    codesign_identity=None,
    entitlements_file=None,
    version='C:\\Maciek\\version_info.txt',
    icon=['C:\\Maciek\\app_icon.ico'],
)
coll = COLLECT(
    exe,
    a.binaries,
    a.datas,
    strip=False,
    upx=True,
    upx_exclude=[],
    name='SmartAssistantMaciek',
)
