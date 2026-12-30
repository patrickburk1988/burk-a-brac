// Burk-a-Brac | Copyright (C) 2026 Patrick Burk
// Licensed under the GNU General Public License v3.0 or later.

export function registerMapNoteSettings() {
    game.settings.register("burk-a-brac", "MapNotesAlwaysDisplayTextLabels", {
        config: true,
        default: true,
        hint: "BaB.MapNotesAlwaysDisplayTextLabels_Hint",
        name: "BaB.MapNotesAlwaysDisplayTextLabels",
        requiresReload: true, //MAYBE
        scope: "world",
        type: Boolean
    });
    game.settings.register("burk-a-brac", "MapNotesUseImageAspectRatio", {
        config: true,
        default: true,
        hint: "BaB.MapNotesUseImageAspectRatio_Hint",
        name: "BaB.MapNotesUseImageAspectRatio",
        requiresReload: true, //MAYBE
        scope: "world",
        type: Boolean
    });
}

export function registerMapNoteHooks() {
    Hooks.on("drawNote", applyMapNotesTweaks);
    Hooks.on("refreshNote", applyMapNotesTweaks);
}

function applyMapNotesTweaks (mapNote) {
    displayTextLabels(mapNote);
    useImageAspectRatio(mapNote);
}

function displayTextLabels (mapNote) {
    if (!mapNote || !game.settings.get("burk-a-brac", "MapNotesAlwaysDisplayTextLabels")) {
        return;
    }
    const textLabel = mapNote.tooltip;
    if (textLabel && (textLabel.text ?? "").trim()) {
        textLabel.visible = true;
    }
}

function useImageAspectRatio (mapNote) {
    if (!mapNote || !game.settings.get("burk-a-brac", "MapNotesUseImageAspectRatio")) {
        return;
    }
    const controlIcon = mapNote.controlIcon;
    const texture = controlIcon?.icon?.texture;
    if (controlIcon && texture?.valid && texture.width && texture.height) {
        const aspectRatio = texture.width / texture.height;
        if (aspectRatio >= 1) {
            controlIcon.scale.set(aspectRatio, 1);
        } else {
            controlIcon.scale.set(1, 1 / aspectRatio);
        }
    }
}

//HACK