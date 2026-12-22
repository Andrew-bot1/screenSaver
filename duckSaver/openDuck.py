import webbrowser
import pyautogui
import pygetwindow as gw
from screeninfo import get_monitors
import time
import ctypes

class LASTINPUTINFO(ctypes.Structure):
    _fields_ = [
        ("cbSize", ctypes.c_uint),
        ("dwTime", ctypes.c_uint32)
    ]

def get_last_input():
    info = LASTINPUTINFO()
    info.cbSize = ctypes.sizeof(info)

    if not ctypes.windll.user32.GetLastInputInfo(ctypes.byref(info)):
        raise RuntimeError("Failed to get input information")

    return info.dwTime
url = "https://www.youtube.com/watch?v=mQJ6q1ZCzsg"

monitor = max(get_monitors(), key=lambda m: m.x)

existing_windows = gw.getAllWindows()

webbrowser.open_new(url)
time.sleep(1)

windows = [
    w for w in gw.getWindowsWithTitle("YouTube")
    if w not in existing_windows
]

if windows:
    window = windows[0]

    window.restore()
    time.sleep(1)

    window.resizeTo(800, 600)
    window.moveTo(monitor.x + 50, monitor.y + 50)
    time.sleep(1)

    window.maximize()
    window.activate()
    time.sleep(1)

    pyautogui.press("f")
    
    time.sleep(1)

    last_input = get_last_input()

    while get_last_input() == last_input:
        time.sleep(0.1)

    window.close()

else:
    print("New YouTube window not found")

print(monitor)