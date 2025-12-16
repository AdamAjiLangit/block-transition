(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/providers/TransitionProvider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TransitionProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$transition$2d$router$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-transition-router/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const BLOCK_SIZE = 60;
function TransitionProvider({ children }) {
    _s();
    const transitionGridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const blocksRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const createTransitionGrid = ()=>{
        if (!transitionGridRef.current) return;
        const container = transitionGridRef.current;
        container.innerHTML = "";
        blocksRef.current = [];
        const gridWidth = window.innerWidth;
        const gridHeight = window.innerHeight;
        const columns = Math.ceil(gridWidth / BLOCK_SIZE);
        const rows = Math.ceil(gridHeight / BLOCK_SIZE) + 1;
        const offsetX = (gridWidth - columns * BLOCK_SIZE) / 2;
        const offsetY = (gridHeight - rows * BLOCK_SIZE) / 2;
        for(let row = 0; row < rows; row++){
            for(let col = 0; col < columns; col++){
                const block = document.createElement("div");
                block.className = "transition-block";
                block.style.cssText = `
          width: ${BLOCK_SIZE}px;
          height: ${BLOCK_SIZE}px;
          left: ${col * BLOCK_SIZE + offsetX}px;
          top: ${row * BLOCK_SIZE + offsetY}px;
        `;
                container.appendChild(block);
                blocksRef.current.push(block);
            }
        }
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(blocksRef.current, {
            opacity: 0
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "TransitionProvider.useEffect": ()=>{
            createTransitionGrid();
            window.addEventListener("resize", createTransitionGrid);
            return ({
                "TransitionProvider.useEffect": ()=>window.removeEventListener("resize", createTransitionGrid)
            })["TransitionProvider.useEffect"];
        }
    }["TransitionProvider.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$transition$2d$router$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TransitionRouter"], {
        auto: true,
        leave: (next)=>{
            const tween = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(blocksRef.current, {
                opacity: 1,
                duration: 0.05,
                ease: "power2.inOut",
                stagger: {
                    amount: 0.5,
                    from: "random"
                },
                onComplete: next
            });
            return ()=>tween.kill();
        },
        enter: (next)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].set(blocksRef.current, {
                opacity: 1
            });
            const tween = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(blocksRef.current, {
                opacity: 0,
                duration: 0.05,
                delay: 0.3,
                ease: "power2.inOut",
                stagger: {
                    amount: 0.5,
                    from: "random"
                },
                onComplete: next
            });
            return ()=>tween.kill();
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: transitionGridRef,
                className: "transition-grid"
            }, void 0, false, {
                fileName: "[project]/src/providers/TransitionProvider.jsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/src/providers/TransitionProvider.jsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_s(TransitionProvider, "U/JvSiOdBXqtIFWvwwBsli8v7/o=");
_c = TransitionProvider;
var _c;
__turbopack_context__.k.register(_c, "TransitionProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_providers_TransitionProvider_jsx_b4428b71._.js.map