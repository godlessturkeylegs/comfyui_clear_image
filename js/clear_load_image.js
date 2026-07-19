import { app } from "../../scripts/app.js";

function isLoadImageNode(node) {
    return node?.comfyClass === "LoadImage" || node?.type === "LoadImage";
}

function findImageWidget(node) {
    if (!Array.isArray(node?.widgets)) return null;

    return (
        node.widgets.find((widget) => widget?.name === "image") ??
        node.widgets.find((widget) => widget?.type === "combo")
    );
}

function clearLoadImage(node) {
    const imageWidget = findImageWidget(node);

    if (imageWidget) {
        imageWidget.value = "";

        // Notify anything listening for widget changes.
        if (typeof imageWidget.callback === "function") {
            try {
                imageWidget.callback("", app.canvas, node, [0, 0], {});
            } catch (error) {
                console.debug(
                    "[Clear Load Image] Widget callback could not be called:",
                    error
                );
            }
        }
    }

    // The canvas preview is held here by Load Image.
    node.imgs = [];
    node.imageIndex = null;
    node.animatedImages = false;

    // Clear newer frontend preview/output state when these APIs exist.
    try {
        app.nodeOutputs?.delete?.(node.id);
    } catch (_) {}

    try {
        app.nodePreviewImages?.delete?.(node.id);
    } catch (_) {}

    node.setDirtyCanvas?.(true, true);
    app.graph?.setDirtyCanvas?.(true, true);

    // Record the workflow change for undo/history where supported.
    app.graph?.change?.();
}

app.registerExtension({
    name: "JT.ClearLoadImage",

    getNodeMenuItems(node) {
        if (!isLoadImageNode(node)) return [];

        return [
            null,
            {
                content: "Clear Image",
                callback: () => clearLoadImage(node),
            },
        ];
    },
});
