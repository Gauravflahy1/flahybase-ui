'use client';
import React, { useEffect, useState } from 'react';
import p5 from 'p5';
import ReactP5Wrapper from './P5Wrapper';
import { useDeviceType } from '../hooks/useDeviceType';

const HalvorsenAttractorComponent = () => {
  const [isSmallDevice, , isLargeDevice] = useDeviceType();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.p5 = p5;
      import('p5.easycam')
        .then(() => setIsClient(true))
        .catch(err => console.error(err));
    }
  }, []);

  const sketch = (p) => {
    let points = [];
    let attractor;
    const NUM_POINTS = 2000; 
    let h = 0.01;
    let font;

    p.preload = () => {
      font = p.loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceSansPro-Regular.otf');
    };

    class HalvorsenAttractor {
      constructor() {
        this.a = 1.89;
        this.x = -1.48;
        this.y = -1.51;
        this.z = 2.04;
        this.scale = isSmallDevice ? 12 : isLargeDevice ? 17 : 16; // smaller to fit screen
      }

      generatePoint(x, y, z) {
        const nx = -this.a * x - 4 * y - 4 * z - y * y;
        const ny = -this.a * y - 4 * z - 4 * x - z * z;
        const nz = -this.a * z - 4 * x - 4 * y - x * x;
        return { x: x + h * nx, y: y + h * ny, z: z + h * nz };
      }
    }

    class CenterText {
      constructor(text) { this.text = text; }
      display() {
        p.push();
        p.resetMatrix();
        p.textFont(font);
        p.textSize(24);
        p.textAlign(p.CENTER, p.CENTER);
        p.fill(0);
        p.text(this.text, p.width / 2, p.height / 2);
        p.pop();
      }
    }

    let centerText;

    function initSketch() {
      points = [];
      let point = { x: attractor.x, y: attractor.y, z: attractor.z };
      for (let i = 0; i < NUM_POINTS; i++) {
        point = attractor.generatePoint(point.x, point.y, point.z);
        points.push(p.createVector(point.x * attractor.scale, point.y * attractor.scale, point.z * attractor.scale));
      }

      centerText = new CenterText("TCGATGGGAATCTGTTG");
    }

    p.setup = () => {
      attractor = new HalvorsenAttractor();
      p.createCanvas(p.windowWidth, p.windowHeight, p.WEBGL);
      p.pixelDensity(isSmallDevice ? 1 : 2);
      initSketch();
    };

    p.draw = () => {
      //p.background(255);

      // Rotate scene slightly for a better 3D view
      p.rotateX(-0.5);
      p.rotateY(p.PI / 2 + 0.5);

      p.stroke(0);
      p.noFill();
      p.beginShape(p.LINE_STRIP);
      points.forEach(v => p.vertex(v.x, v.y, v.z));
      p.endShape();

      if (centerText) centerText.display();
    };

    p.windowResized = () => p.resizeCanvas(p.windowWidth, p.windowHeight);
  };

  if (!isClient) return null;
  return <ReactP5Wrapper sketch={sketch} />;
};

export default HalvorsenAttractorComponent;
