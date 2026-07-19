# ComfyUI Clear Load Image

Adds **Clear Image** to the right-click menu of ComfyUI's built-in
**Load Image** node.

## Installation

1. Extract this folder into:

   `ComfyUI/custom_nodes/ComfyUI-Clear-Load-Image`

2. Restart ComfyUI.
3. Refresh the browser with `Ctrl+F5`.
4. Right-click a **Load Image** node and choose **Clear Image**.

## Important

A cleared Load Image node has no valid file selected. Reconnect or load
another image before queuing a workflow path that still depends on it.

There are no Python dependencies.
