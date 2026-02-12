import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as faceShape from "../utils/face_shape.js";
import * as eyeShape from "../utils/eye_shape.js";
import * as hairLines from "../utils/hair_lines.js";
import * as mouthShape from "../utils/mouth_shape.js";

function randomFromInterval(min, max) {
  // min and max included
  return Math.random() * (max - min) + min;
}

const hairColors = [
  "rgb(0, 0, 0)", // Black
  "rgb(44, 34, 43)", // Dark Brown
  "rgb(80, 68, 68)", // Medium Brown
  "rgb(167, 133, 106)", // Light Brown
  "rgb(220, 208, 186)", // Blond
  "rgb(233, 236, 239)", // Platinum Blond
  "rgb(165, 42, 42)", // Red
  "rgb(145, 85, 61)", // Auburn
  "rgb(128, 128, 128)", // Grey
  "rgb(185, 55, 55)", // Fire
  "rgb(255, 192, 203)", // Pastel Pink
  "rgb(255, 105, 180)", // Bright Pink
  "rgb(230, 230, 250)", // Lavender
  "rgb(64, 224, 208)", // Turquoise
  "rgb(0, 191, 255)", // Bright Blue
  "rgb(148, 0, 211)", // Deep Purple
  "rgb(50, 205, 50)", // Lime Green
  "rgb(255, 165, 0)", // Vivid Orange
  "rgb(220, 20, 60)", // Crimson Red
  "rgb(192, 192, 192)", // Silver
  "rgb(255, 215, 0)", // Gold
  "rgb(255, 255, 255)", // White
  "rgb(124, 252, 0)", // Lawn Green
  "rgb(127, 255, 0)", // Chartreuse
  "rgb(0, 255, 127)", // Spring Green
  "rgb(72, 209, 204)", // Medium Turquoise
  "rgb(0, 255, 255)", // Cyan
  "rgb(0, 206, 209)", // Dark Turquoise
  "rgb(32, 178, 170)", // Light Sea Green
  "rgb(95, 158, 160)", // Cadet Blue
  "rgb(70, 130, 180)", // Steel Blue
  "rgb(176, 196, 222)", // Light Steel Blue
  "rgb(30, 144, 255)", // Dodger Blue
  "rgb(135, 206, 235)", // Sky Blue
  "rgb(0, 0, 139)", // Dark Blue
  "rgb(138, 43, 226)", // Blue Violet
  "rgb(75, 0, 130)", // Indigo
  "rgb(139, 0, 139)", // Dark Magenta
  "rgb(153, 50, 204)", // Dark Orchid
  "rgb(186, 85, 211)", // Medium Orchid
  "rgb(218, 112, 214)", // Orchid
  "rgb(221, 160, 221)", // Plum
  "rgb(238, 130, 238)", // Violet
  "rgb(255, 0, 255)", // Magenta
  "rgb(216, 191, 216)", // Thistle
  "rgb(255, 20, 147)", // Deep Pink
  "rgb(255, 69, 0)", // Orange Red
  "rgb(255, 140, 0)", // Dark Orange
  "rgb(255, 165, 0)", // Orange
  "rgb(250, 128, 114)", // Salmon
  "rgb(233, 150, 122)", // Dark Salmon
  "rgb(240, 128, 128)", // Light Coral
  "rgb(205, 92, 92)", // Indian Red
  "rgb(255, 99, 71)", // Tomato
  "rgb(255, 160, 122)", // Light Salmon
  "rgb(220, 20, 60)", // Crimson
  "rgb(139, 0, 0)", // Dark Red
  "rgb(178, 34, 34)", // Fire Brick
  "rgb(250, 235, 215)", // Antique White
  "rgb(255, 239, 213)", // Papaya Whip
  "rgb(255, 235, 205)", // Blanched Almond
  "rgb(255, 222, 173)", // Navajo White
  "rgb(245, 245, 220)", // Beige
  "rgb(255, 228, 196)", // Bisque
  "rgb(255, 218, 185)", // Peach Puff
  "rgb(244, 164, 96)", // Sandy Brown
  "rgb(210, 180, 140)", // Tan
  "rgb(222, 184, 135)", // Burly Wood
  "rgb(250, 250, 210)", // Light Goldenrod Yellow
  "rgb(255, 250, 205)", // Lemon Chiffon
  "rgb(255, 245, 238)", // Sea Shell
  "rgb(253, 245, 230)", // Old Lace
  "rgb(255, 228, 225)", // Misty Rose
  "rgb(255, 240, 245)", // Lavender Blush
  "rgb(250, 240, 230)", // Linen
  "rgb(255, 228, 181)", // Moccasin
  "rgb(255, 250, 250)", // Snow
  "rgb(240, 255, 255)", // Azure
  "rgb(240, 255, 240)", // Honeydew
  "rgb(245, 245, 245)", // White Smoke
  "rgb(245, 255, 250)", // Mint Cream
  "rgb(240, 248, 255)", // Alice Blue
  "rgb(240, 248, 255)", // Ghost White
  "rgb(248, 248, 255)", // Ghost White
  "rgb(255, 250, 240)", // Floral White
  "rgb(253, 245, 230)", // Old Lace
];

const backgroundColors = [
  "rgb(245, 245, 220)", // Soft Beige
  "rgb(176, 224, 230)", // Pale Blue
  "rgb(211, 211, 211)", // Light Grey
  "rgb(152, 251, 152)", // Pastel Green
  "rgb(255, 253, 208)", // Cream
  "rgb(230, 230, 250)", // Muted Lavender
  "rgb(188, 143, 143)", // Dusty Rose
  "rgb(135, 206, 235)", // Sky Blue
  "rgb(245, 255, 250)", // Mint Cream
  "rgb(245, 222, 179)", // Wheat
  "rgb(47, 79, 79)", // Dark Slate Gray
  "rgb(72, 61, 139)", // Dark Slate Blue
  "rgb(60, 20, 20)", // Dark Brown
  "rgb(25, 25, 112)", // Midnight Blue
  "rgb(139, 0, 0)", // Dark Red
  "rgb(85, 107, 47)", // Olive Drab
  "rgb(128, 0, 128)", // Purple
  "rgb(0, 100, 0)", // Dark Green
  "rgb(0, 0, 139)", // Dark Blue
  "rgb(105, 105, 105)", // Dim Gray
  "rgb(240, 128, 128)", // Light Coral
  "rgb(255, 160, 122)", // Light Salmon
  "rgb(255, 218, 185)", // Peach Puff
  "rgb(255, 228, 196)", // Bisque
  "rgb(255, 222, 173)", // Navajo White
  "rgb(255, 250, 205)", // Lemon Chiffon
  "rgb(250, 250, 210)", // Light Goldenrod Yellow
  "rgb(255, 239, 213)", // Papaya Whip
  "rgb(255, 245, 238)", // Sea Shell
  "rgb(255, 248, 220)", // Cornsilk
  "rgb(255, 255, 240)", // Ivory
  "rgb(240, 255, 240)", // Honeydew
  "rgb(240, 255, 255)", // Azure
  "rgb(240, 248, 255)", // Alice Blue
  "rgb(248, 248, 255)", // Ghost White
  "rgb(255, 250, 250)", // Snow
  "rgb(255, 240, 245)", // Lavender Blush
  "rgb(255, 228, 225)", // Misty Rose
  "rgb(230, 230, 250)", // Lavender
  "rgb(216, 191, 216)", // Thistle
  "rgb(221, 160, 221)", // Plum
  "rgb(238, 130, 238)", // Violet
  "rgb(218, 112, 214)", // Orchid
  "rgb(186, 85, 211)", // Medium Orchid
  "rgb(147, 112, 219)", // Medium Purple
  "rgb(138, 43, 226)", // Blue Violet
  "rgb(148, 0, 211)", // Dark Violet
  "rgb(153, 50, 204)", // Dark Orchid
  "rgb(139, 69, 19)", // Saddle Brown
  "rgb(160, 82, 45)", // Sienna
  "rgb(210, 105, 30)", // Chocolate
  "rgb(205, 133, 63)", // Peru
  "rgb(244, 164, 96)", // Sandy Brown
  "rgb(222, 184, 135)", // Burly Wood
  "rgb(255, 250, 240)", // Floral White
  "rgb(253, 245, 230)", // Old Lace
  "rgb(250, 240, 230)", // Linen
];

const FaceGenerator = () => {
  const [state, setState] = useState({
    faceScale: 1.8,
    computedFacePoints: [],
    eyeRightUpper: [],
    eyeRightLower: [],
    eyeRightCountour: [],
    eyeLeftUpper: [],
    eyeLeftLower: [],
    eyeLeftCountour: [],
    faceHeight: 0,
    faceWidth: 0,
    center: [0, 0],
    distanceBetweenEyes: 0,
    leftEyeOffsetX: 0,
    leftEyeOffsetY: 0,
    rightEyeOffsetX: 0,
    rightEyeOffsetY: 0,
    eyeHeightOffset: 0,
    leftEyeCenter: [0, 0],
    rightEyeCenter: [0, 0],
    rightPupilShiftX: 0,
    rightPupilShiftY: 0,
    leftPupilShiftX: 0,
    leftPupilShiftY: 0,
    rightNoseCenterX: 0,
    rightNoseCenterY: 0,
    leftNoseCenterX: 0,
    leftNoseCenterY: 0,
    hairs: [],
    haventSleptForDays: false,
    hairColor: "black",
    dyeColorOffset: "50%",
    mouthPoints: [],
    bgColor: "white",
    hasPointNose: false,
  });

  const svgRef = useRef(null);

  const generateFace = useCallback(() => {
    const faceScale = 1.5 + Math.random() * 0.6;
    const haventSleptForDays = Math.random() > 0.8;
    
    let faceResults = faceShape.generateFaceCountourPoints();
    const computedFacePoints = faceResults.face;
    const faceHeight = faceResults.height;
    const faceWidth = faceResults.width;
    const center = faceResults.center;

    let eyes = eyeShape.generateBothEyes(faceWidth / 2);
    let left = eyes.left;
    let right = eyes.right;

    const eyeRightUpper = right.upper;
    const eyeRightLower = right.lower;
    const eyeRightCountour = right.upper
      .slice(10, 90)
      .concat(right.lower.slice(10, 90).reverse());
    
    const eyeLeftUpper = left.upper;
    const eyeLeftLower = left.lower;
    const eyeLeftCountour = left.upper
      .slice(10, 90)
      .concat(left.lower.slice(10, 90).reverse());

    const distanceBetweenEyes = randomFromInterval(
      faceWidth / 4.5,
      faceWidth / 4,
    );
    const eyeHeightOffset = randomFromInterval(
      faceHeight / 8,
      faceHeight / 6,
    );
    const leftEyeOffsetX = randomFromInterval(
      -faceWidth / 20,
      faceWidth / 10,
    );
    const leftEyeOffsetY = randomFromInterval(
      -faceHeight / 50,
      faceHeight / 50,
    );
    const rightEyeOffsetX = randomFromInterval(
      -faceWidth / 20,
      faceWidth / 10,
    );
    const rightEyeOffsetY = randomFromInterval(
      -faceHeight / 50,
      faceHeight / 50,
    );
    const leftEyeCenter = left.center[0];
    const rightEyeCenter = right.center[0];
    const leftPupilShiftX = randomFromInterval(
      -faceWidth / 20,
      faceWidth / 20,
    );

    // Pupil shifts logic from Vue code
    let leftInd0 = Math.floor(randomFromInterval(10, left.upper.length - 10));
    let rightInd0 = Math.floor(randomFromInterval(10, right.upper.length - 10));
    let leftInd1 = Math.floor(randomFromInterval(10, left.lower.length - 10));
    let rightInd1 = Math.floor(randomFromInterval(10, right.lower.length - 10));

    let leftPupilShiftY = (left.upper[leftInd0][1] + left.lower[leftInd1][1]) / 2;
    let rightPupilShiftX = randomFromInterval(-faceWidth / 20, faceWidth / 20);
    let rightPupilShiftY = (right.upper[rightInd0][1] + right.lower[rightInd1][1]) / 2;

    const rightNoseCenterX = distanceBetweenEyes / 2 + rightEyeOffsetX / 2;
    const rightNoseCenterY = -eyeHeightOffset * 1.2 + rightEyeOffsetY;
    const leftNoseCenterX = -distanceBetweenEyes / 2 + leftEyeOffsetX / 2;
    const leftNoseCenterY = -eyeHeightOffset * 1.2 + leftEyeOffsetY;

    // Hairs
    let hairRandom = Math.random();
    let hairs = [];
    if (hairRandom < 0.3) {
      hairs = hairLines.generateHairLines0(computedFacePoints);
    } else if (hairRandom < 0.6) {
      hairs = hairLines.generateHairLines1(computedFacePoints);
    } else if (hairRandom < 0.8) {
      hairs = hairLines.generateHairLines2(computedFacePoints);
    } else {
      hairs = hairLines.generateHairLines3(computedFacePoints);
    }

    // Mouth
    let mouthRandom = Math.random();
    let mouthPoints = [];
    if (mouthRandom < 0.3) {
      mouthPoints = mouthShape.generateMouthShape0(
        computedFacePoints,
        faceHeight,
        faceWidth,
      );
    } else if (mouthRandom < 0.6) {
      mouthPoints = mouthShape.generateMouthShape1(
        computedFacePoints,
        faceHeight,
        faceWidth,
      );
    } else {
      mouthPoints = mouthShape.generateMouthShape2(
        computedFacePoints,
        faceHeight,
        faceWidth,
      );
    }

    const hairColor = hairColors[Math.floor(Math.random() * hairColors.length)];
    const dyeColorOffset = Math.floor(Math.random() * 100) + "%";
    const bgColor = backgroundColors[Math.floor(Math.random() * backgroundColors.length)];
    const hasPointNose = Math.random() > 0.5;

    setState({
      faceScale,
      haventSleptForDays,
      computedFacePoints,
      faceHeight,
      faceWidth,
      center,
      eyeRightUpper,
      eyeRightLower,
      eyeRightCountour,
      eyeLeftUpper,
      eyeLeftLower,
      eyeLeftCountour,
      distanceBetweenEyes,
      eyeHeightOffset,
      leftEyeOffsetX,
      leftEyeOffsetY,
      rightEyeOffsetX,
      rightEyeOffsetY,
      leftEyeCenter,
      rightEyeCenter,
      leftPupilShiftX,
      leftPupilShiftY,
      rightPupilShiftX,
      rightPupilShiftY,
      rightNoseCenterX,
      rightNoseCenterY,
      leftNoseCenterX,
      leftNoseCenterY,
      hairs,
      mouthPoints,
      hairColor,
      dyeColorOffset,
      bgColor,
      hasPointNose,
    });
  }, []);

  useEffect(() => {
    generateFace();
  }, [generateFace]);

  const downloadSVGAsPNG = () => {
    const svgElement = svgRef.current;
    if (!svgElement) return;

    const canvas = document.createElement("canvas");
    canvas.width = 1000;
    canvas.height = 1000;
    const ctx = canvas.getContext("2d");
    const data = new XMLSerializer().serializeToString(svgElement);
    const img = new Image();
    const svgBlob = new Blob([data], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
      ctx.drawImage(img, 0, 0, 1000, 1000);
      URL.revokeObjectURL(url);
      const imgURI = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");
      const evt = new MouseEvent("click", {
        view: window,
        bubbles: false,
        cancelable: true,
      });
      const a = document.createElement("a");
      a.setAttribute("download", "ugly-avatar.png");
      a.setAttribute("href", imgURI);
      a.setAttribute("target", "_blank");
      a.dispatchEvent(evt);
    };
    img.src = url;
  };

  const pointsToString = (points) => points.map(p => p.join(',')).join(' ');
  const pointsToObjString = (points) => points.map(p => `${p.x},${p.y}`).join(' ');

  // Gradient IDs need to be unique if multiple instances, but for now global is fine
  const randomHairIndex1 = Math.floor(Math.random() * 10);
  const randomHairIndex2 = Math.floor(Math.random() * hairColors.length);
  const randomHairIndex3 = Math.floor(Math.random() * hairColors.length);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-indigo-50 p-4 font-['Comic_Neue']">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-3xl font-bold text-indigo-900 mb-6 font-['Baloo_2']">Ugly Avatar Generator</h1>
        
        <div className="relative w-full max-w-[500px] aspect-square bg-white rounded-lg overflow-hidden border-4 border-indigo-100 mb-8 shadow-inner">
          <svg
            ref={svgRef}
            viewBox="-100 -100 200 200"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full"
            id="face-svg"
          >
            <defs>
              <clipPath id="leftEyeClipPath">
                <polyline points={pointsToString(state.eyeLeftCountour)} />
              </clipPath>
              <clipPath id="rightEyeClipPath">
                <polyline points={pointsToString(state.eyeRightCountour)} />
              </clipPath>

              <filter id="fuzzy">
                <feTurbulence
                  id="turbulence"
                  baseFrequency="0.05"
                  numOctaves="3"
                  type="turbulence"
                  result="noise"
                />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
              </filter>
              <linearGradient id="rainbowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop
                  offset="0%"
                  style={{
                    stopColor: hairColors[randomHairIndex1],
                    stopOpacity: 1
                  }}
                />
                <stop
                  offset={state.dyeColorOffset}
                  style={{
                    stopColor: hairColors[randomHairIndex2],
                    stopOpacity: 1
                  }}
                />
                <stop
                  offset="100%"
                  style={{
                    stopColor: hairColors[randomHairIndex3],
                    stopOpacity: 1
                  }}
                />
              </linearGradient>
            </defs>
            <title>That's an ugly face</title>
            <desc>CREATED BY XUAN TANG, PORTED BY MIDASGAO</desc>
            <rect
              x="-100"
              y="-100"
              width="100%"
              height="100%"
              fill={state.bgColor}
            />
            <polyline
              id="faceContour"
              points={pointsToString(state.computedFacePoints)}
              fill="#ffc9a9"
              stroke="black"
              strokeWidth={3.0 / state.faceScale}
              strokeLinejoin="round"
              filter="url(#fuzzy)"
            />

            <g
              transform={`translate(${state.center[0] + state.distanceBetweenEyes + state.rightEyeOffsetX} ${-(-state.center[1] + state.eyeHeightOffset + state.rightEyeOffsetY)})`}
            >
              <polyline
                id="rightCountour"
                points={pointsToString(state.eyeRightCountour)}
                fill="white"
                stroke="white"
                strokeWidth={0.0 / state.faceScale}
                strokeLinejoin="round"
                filter="url(#fuzzy)"
              />
            </g>
            <g
              transform={`translate(${-(state.center[0] + state.distanceBetweenEyes + state.leftEyeOffsetX)} ${-(-state.center[1] + state.eyeHeightOffset + state.leftEyeOffsetY)})`}
            >
              <polyline
                id="leftCountour"
                points={pointsToString(state.eyeLeftCountour)}
                fill="white"
                stroke="white"
                strokeWidth={0.0 / state.faceScale}
                strokeLinejoin="round"
                filter="url(#fuzzy)"
              />
            </g>
            <g
              transform={`translate(${state.center[0] + state.distanceBetweenEyes + state.rightEyeOffsetX} ${-(-state.center[1] + state.eyeHeightOffset + state.rightEyeOffsetY)})`}
            >
              <polyline
                id="rightUpper"
                points={pointsToString(state.eyeRightUpper)}
                fill="none"
                stroke="black"
                strokeWidth={(state.haventSleptForDays ? 5.0 : 3.0) / state.faceScale}
                strokeLinejoin="round"
                strokeLinecap="round"
                filter="url(#fuzzy)"
              />
              <polyline
                id="rightLower"
                points={pointsToString(state.eyeRightLower)}
                fill="none"
                stroke="black"
                strokeWidth={(state.haventSleptForDays ? 5.0 : 3.0) / state.faceScale}
                strokeLinejoin="round"
                strokeLinecap="round"
                filter="url(#fuzzy)"
              />
              {[...Array(10)].map((_, i) => (
                <circle
                  key={i}
                  r={Math.random() * 2 + 3.0}
                  cx={state.rightPupilShiftX + Math.random() * 5 - 2.5}
                  cy={state.rightPupilShiftY + Math.random() * 5 - 2.5}
                  stroke="black"
                  fill="none"
                  strokeWidth={1.0 + Math.random() * 0.5}
                  filter="url(#fuzzy)"
                  clipPath="url(#rightEyeClipPath)"
                />
              ))}
            </g>
            <g
              transform={`translate(${-(state.center[0] + state.distanceBetweenEyes + state.leftEyeOffsetX)} ${-(-state.center[1] + state.eyeHeightOffset + state.leftEyeOffsetY)})`}
            >
              <polyline
                id="leftUpper"
                points={pointsToString(state.eyeLeftUpper)}
                fill="none"
                stroke="black"
                strokeWidth={(state.haventSleptForDays ? 5.0 : 3.0) / state.faceScale}
                strokeLinejoin="round"
                filter="url(#fuzzy)"
              />
              <polyline
                id="leftLower"
                points={pointsToString(state.eyeLeftLower)}
                fill="none"
                stroke="black"
                strokeWidth={(state.haventSleptForDays ? 5.0 : 3.0) / state.faceScale}
                strokeLinejoin="round"
                filter="url(#fuzzy)"
              />
              {[...Array(10)].map((_, i) => (
                <circle
                  key={i}
                  r={Math.random() * 2 + 3.0}
                  cx={state.leftPupilShiftX + Math.random() * 5 - 2.5}
                  cy={state.leftPupilShiftY + Math.random() * 5 - 2.5}
                  stroke="black"
                  fill="none"
                  strokeWidth={1.0 + Math.random() * 0.5}
                  filter="url(#fuzzy)"
                  clipPath="url(#leftEyeClipPath)"
                />
              ))}
            </g>
            <g id="hairs">
              {state.hairs.map((hair, index) => {
                  // hair is array of points (array of [x,y] or object {x,y})
                  // Check structure from hair_lines.js
                  // generateHairLines0 returns array of array of points [[x,y], [x,y]]
                  // generateHairLines1 returns array of array of points [{x,y}, {x,y}] ? No wait computeBezierCurve returns [x,y]
                  // computeBezierCurve returns array of [x,y].
                  // So hair is array of [x,y].
                  return (
                    <polyline
                        key={index}
                        points={pointsToString(hair)}
                        fill="none"
                        stroke={state.hairColor}
                        strokeWidth={0.5 + Math.random() * 2.5}
                        strokeLinejoin="round"
                        filter="url(#fuzzy)"
                    />
                  )
              })}
            </g>
            {state.hasPointNose ? (
              <g id="pointNose">
                <g id="rightNose">
                  {[...Array(10)].map((_, i) => (
                    <circle
                      key={i}
                      r={Math.random() * 2 + 1.0}
                      cx={state.rightNoseCenterX + Math.random() * 4 - 2}
                      cy={state.rightNoseCenterY + Math.random() * 4 - 2}
                      stroke="black"
                      fill="none"
                      strokeWidth={1.0 + Math.random() * 0.5}
                      filter="url(#fuzzy)"
                    />
                  ))}
                </g>
                <g id="leftNose">
                  {[...Array(10)].map((_, i) => (
                    <circle
                      key={i}
                      r={Math.random() * 2 + 1.0}
                      cx={state.leftNoseCenterX + Math.random() * 4 - 2}
                      cy={state.leftNoseCenterY + Math.random() * 4 - 2}
                      stroke="black"
                      fill="none"
                      strokeWidth={1.0 + Math.random() * 0.5}
                      filter="url(#fuzzy)"
                    />
                  ))}
                </g>
              </g>
            ) : (
              <g id="lineNose">
                <path
                  d={`M ${state.leftNoseCenterX} ${state.leftNoseCenterY}, Q${state.rightNoseCenterX} ${state.rightNoseCenterY * 1.5},${(state.leftNoseCenterX + state.rightNoseCenterX) / 2} ${-state.eyeHeightOffset * 0.2}`}
                  fill="none"
                  stroke="black"
                  strokeWidth={2.5 + Math.random() * 1.0}
                  strokeLinejoin="round"
                  filter="url(#fuzzy)"
                ></path>
              </g>
            )}
            <g id="mouth">
              <polyline
                points={pointsToString(state.mouthPoints)}
                fill="rgb(215,127,140)"
                stroke="black"
                strokeWidth={2.7 + Math.random() * 0.5}
                strokeLinejoin="round"
                filter="url(#fuzzy)"
              />
            </g>
          </svg>
        </div>

        <div className="flex gap-4 w-full justify-center">
          <button
            onClick={generateFace}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg transition-colors duration-200 shadow-lg flex-1 max-w-[200px] cursor-pointer"
          >
            换一个
          </button>
          <button
            onClick={downloadSVGAsPNG}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-lg transition-colors duration-200 shadow-lg flex-1 max-w-[200px] cursor-pointer"
          >
            下载图片
          </button>
        </div>
        
        <div className="mt-8 text-center text-gray-500 text-sm">
            <p>Designed by MidasGao</p>
            <p className="mt-1 text-xs text-gray-400">Original algorithm by txstc55</p>
            <p className="mt-1">{new Date().toISOString().split('T')[0]}</p>
        </div>
      </div>
    </div>
  );
};

export default FaceGenerator;
