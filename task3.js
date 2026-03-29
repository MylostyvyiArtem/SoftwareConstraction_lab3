class Shape {
    constructor(render) {
        this.render = render;
    }
    draw() {}
}

class Circle extends Shape {
    constructor(render) {
        super(render);
    }
    draw() {
        this.render.renderShape("Circle");
    }
}
class Triangle extends Shape {
    constructor(render) {
        super(render);
    }
    draw() {
        this.render.renderShape("Triangle");
    }
}
class Square extends Shape {
    constructor(render) {
        super(render);
    }
    draw() {
        this.render.renderShape("Square");
    }
}


class VectorRenderer {
    renderShape(shapeName) {
        console.log(`Drawing ${shapeName} as lines (vector)`);
    }
}

class RasterRenderer {
    renderShape(shapeName) {
        console.log(`Drawing ${shapeName} as pixels`);
    }
}

console.log("Тестування патерну Моста");

const vectorRender = new VectorRenderer();
const rasterRender = new RasterRenderer();

const rasterTriangle = new Triangle(rasterRender);
rasterTriangle.draw();

const vectorSquare = new Square(vectorRender);
vectorSquare.draw();

const vectorTriangle = new Triangle(vectorRender);
vectorTriangle.draw();