<template>
    <div class="liquid">
        <svg width="0" height="0" style="position: fixed; left: -9999px; top: -9999px">
            <defs>
                <filter
                    id="liquid_glass_filter"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                    filterUnits="objectBoundingBox">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.003"
                        numOctaves="2"
                        seed="7"
                        result="noise" />
                    <feGaussianBlur in="noise" stdDeviation="1.2" result="map" />
                    <feDisplacementMap
                        in="SourceGraphic"
                        in2="map"
                        scale="110"
                        xChannelSelector="R"
                        yChannelSelector="G" />
                </filter>
            </defs>
        </svg>
        <slot></slot>
    </div>
</template>

<style scope>
.liquid {
    /* 真正的液態關鍵：先模糊、再用 SVG 位移地圖扭曲背景 */
    backdrop-filter: blur(2px) url(#liquid_glass_filter);

    /* 用 box-shadow 取代邊框，營造厚度與光暈 */
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.45),
        inset 0 -1px 0 rgba(255, 255, 255, 0.18),
        inset 6px 6px 16px rgba(255, 255, 255, 0.12),
        0 10px 28px rgba(0, 0, 0, 0.35);

    background: rgba(141, 141, 141, 0.1);
    /*     mask: linear-gradient(90deg, transparent, #000); */
    color: white;
    text-shadow: 0px 0px 4px rgba(0, 0, 0, 0.3);
    border: none;
}
/* Fallback：若瀏覽器不支援 backdrop-filter，就用柔和漸層墊底 */
@supports not (backdrop-filter: blur(2px)) {
    .liquid {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.04));
    }
}
</style>
