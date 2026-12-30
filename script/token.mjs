// Burk-a-Brac | Copyright (C) 2026 Patrick Burk
// Licensed under the GNU General Public License v3.0 or later.

export function registerTokenSettings() {
    game.settings.register("burk-a-brac", "TokensSyncNamesWithActors", {
        config: true,
        default: true,
        hint: "BaB.TokensSyncNamesWithActors_Hint",
        name: "BaB.TokensSyncNamesWithActors",
        scope: "world",
        type: Boolean
    });
}

export function registerTokenHooks() {
    Hooks.on("preUpdateActor", renamePrototype);
    Hooks.on("updateActor", renamePlacedTokens);
}

function renamePlacedTokens (actor, changed, options, userId) {
    if (!game.settings.get("burk-a-brac", "TokensSyncNamesWithActors") || changed.name === undefined || userId !== game.user.id) {
        return;
    }
    const oldName = options.burkabrac?.[actor.id];
    for (const token of actor.getDependentTokens({ concreteOnly: true, linked: true })) {
        if (token.name === oldName) {
            token.update({ name: changed.name });
        }
    }
}

function renamePrototype (actor, changed, options) {
    if (!game.settings.get("burk-a-brac", "TokensSyncNamesWithActors") || changed.name === undefined || changed.name === actor.name) {
        return;
    }
    options.burkabrac ??= {};
    options.burkabrac[actor.id] = actor.name;
    if (actor.isToken || foundry.utils.hasProperty(changed, "prototypeToken.name")) {
        return;
    }
    if (actor.prototypeToken.name === actor.name) {
        foundry.utils.setProperty(changed, "prototypeToken.name", changed.name);
    }
}

//HACK