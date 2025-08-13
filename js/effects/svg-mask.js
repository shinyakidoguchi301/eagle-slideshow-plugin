
let svgDefsAdded = false;

export function setupSVGMaskEffect(imageElement, shape = 'circle') {
    const svgNS = "http://www.w3.org/2000/svg";

    if (!svgDefsAdded) {
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("width", "0");
        svg.setAttribute("height", "0");

        const defs = document.createElementNS(svgNS, "defs");
        const mask = document.createElementNS(svgNS, "mask");
        mask.setAttribute("id", "dynamic-mask");

        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("width", "100%");
        rect.setAttribute("height", "100%");
        rect.setAttribute("fill", "white");
        mask.appendChild(rect);

        let shapeElement;
        if (shape === 'circle') {
            shapeElement = document.createElementNS(svgNS, "circle");
            shapeElement.setAttribute("cx", "50%");
            shapeElement.setAttribute("cy", "50%");
            shapeElement.setAttribute("r", "0");
        } else if (shape === 'rect') {
            shapeElement = document.createElementNS(svgNS, "rect");
            shapeElement.setAttribute("x", "25%");
            shapeElement.setAttribute("y", "25%");
            shapeElement.setAttribute("width", "0");
            shapeElement.setAttribute("height", "0");
        }

        if (shapeElement) {
            shapeElement.setAttribute("fill", "black");

            const animate = document.createElementNS(svgNS, "animate");
            animate.setAttribute("attributeName", shape === 'circle' ? "r" : "width");
            animate.setAttribute("from", "0");
            animate.setAttribute("to", shape === 'circle' ? "500" : "50%");
            animate.setAttribute("dur", "2s");
            animate.setAttribute("fill", "freeze");

            shapeElement.appendChild(animate);
            mask.appendChild(shapeElement);
        }

        defs.appendChild(mask);
        svg.appendChild(defs);
        document.body.appendChild(svg);
        svgDefsAdded = true;
    }

    imageElement.style.mask = "url(#dynamic-mask)";
    imageElement.style.webkitMask = "url(#dynamic-mask)";
}
