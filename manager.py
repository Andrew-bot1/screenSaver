import ctypes
import time
import random
import subprocess
import sys
from pathlib import Path

BASE = Path(__file__).resolve().parent
IDLE_LIMIT = 300

class LASTINPUTINFO(ctypes.Structure):
    _fields_ = [
        ("cbSize", ctypes.c_uint),
        ("dwTime", ctypes.c_uint32)
    ]

def get_idle_time():
    info = LASTINPUTINFO()
    info.cbSize = ctypes.sizeof(info)

    if not ctypes.windll.user32.GetLastInputInfo(ctypes.byref(info)):
        raise RuntimeError("Failed to get idle time")

    ticks = ctypes.windll.kernel32.GetTickCount()
    return ((ticks - info.dwTime) & 0xffffffff) / 1000

def launch_screensaver():
    choice = random.randint(1, 2)

    if choice == 1:
        folder = BASE / "connect4_desktop_0player"
        electron = folder / "node_modules/electron/dist/electron.exe"

        subprocess.run([str(electron), "."], cwd=folder)

    else:
        folder = BASE / "duckSaver"

        subprocess.run(
            [sys.executable, str(folder / "openDuck.py")],
            cwd=folder
        )

while True:
    if get_idle_time() >= IDLE_LIMIT:
        launch_screensaver()

        while get_idle_time() >= IDLE_LIMIT:
            time.sleep(0.5)

    time.sleep(0.5)