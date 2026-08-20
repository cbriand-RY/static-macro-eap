import {doc, p, text} from "@atlaskit/adf-utils/builders";

function staticRender(payload) {
    console.debug("Received macro payload :>> ", JSON.stringify(payload, null, 2));

    const macroResponse = {
        renderedMacros: payload.macros?.map((macro) => buildStaticMacroResponse(macro)),
    };

    console.debug("macroResponse :>> ", JSON.stringify(macroResponse, null, 2));

    return macroResponse;
}

export {staticRender}

const buildStaticMacroResponse = (macro) => {
    const value = JSON.stringify(doc(p(text("Hello world"))));

    return {
        localId: macro.localId,
        contentType: "adf",
        value: value,
        cache: {
            ttlSeconds: 0,
        },
    };
};