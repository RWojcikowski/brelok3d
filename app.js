// ══════════════════════════════════════════════════════════════════════════
//  KeyChain Studio — app.js
//  SVG → 3D Keychain / Decorative Object Generator
//  Author: 0880 PRINT LAB  |  radoslaw.wojcikowski092@gmail.com
// ══════════════════════════════════════════════════════════════════════════

import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { STLExporter } from 'three/addons/exporters/STLExporter.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 1 — i18n (Internationalization)
// ══════════════════════════════════════════════════════════════════════════

const i18n = {
  pl: {
    appTitle: 'SVG → 3D | KeyChain Studio',
    appSubtitle: 'SVG → Druk 3D',
    statusReady: 'Gotowy',
    statusGenerating: 'Generowanie...',
    statusGenerated: 'Model gotowy',
    statusLoading: 'Ładowanie...',
    statusError: 'Błąd',
    statusExporting: 'Eksport...',
    toggleTheme: 'Zmień motyw',
    toggleGrid: 'Siatka',
    toggleAxes: 'Osie układu',
    toggleWireframe: 'Widok siatki',
    resetView: 'Resetuj widok',
    dropTitle: 'Wgraj plik SVG',
    dropSubtitle: 'Przeciągnij i upuść lub kliknij',
    clearFile: 'Usuń plik',
    secDimensions: 'Wymiary i Ekstruzja',
    paramWidth: 'Szerokość (mm)',
    paramHeight: 'Wysokość (mm)',
    proportional: 'Proporcjonalne skalowanie',
    paramThickness: 'Grubość (mm)',
    paramMargin: 'Margines (mm)',
    paramResolution: 'Jakość siatki',
    qualityLow: 'Niska (szybka)',
    qualityMedium: 'Średnia',
    qualityHigh: 'Wysoka',
    bevelSettings: 'Faza (Bevel)',
    bevelEnabled: 'Włącz fazę',
    bevelThickness: 'Grubość fazy',
    bevelSize: 'Rozmiar fazy',
    bevelSegments: 'Segmenty fazy',
    secShapePreset: 'Kształt Bazowy',
    shapeFollowSVG: 'SVG',
    shapeCircle: 'Koło',
    shapeRoundedRect: 'Zaokrąglony',
    shapeRectangle: 'Prostokąt',
    shapeHexagon: 'Sześciokąt',
    cornerRadius: 'Promień narożników',
    secKeychainHole: 'Otwór Breloczka',
    holeEnabled: 'Dodaj otwór',
    holeDiameter: 'Średnica otworu',
    holeDistance: 'Odległość od krawędzi',
    holePosition: 'Pozycja otworu',
    posLeft: 'Lewo',
    posCenter: 'Środek',
    posRight: 'Prawo',
    secOutline: 'Kontur Zewnętrzny',
    outlineEnabled: 'Generuj kontur wg SVG',
    outlineOffset: 'Offset konturu',
    outlineThickness: 'Grubość konturu',
    secNFC: 'Kieszeń NFC',
    nfcWarning: '⚠ Model musi mieć min. 27×27 mm dla NFC',
    nfcEnabled: 'Dodaj kieszeń NFC',
    nfcInfo: 'Kieszeń 25×25mm, od spodu',
    nfcDepth: 'Głębokość kieszeni',
    secText: 'Wytłoczenie Tekstu',
    textBeta: '⚡ Funkcja eksperymentalna',
    textEnabled: 'Dodaj tekst',
    textContent: 'Treść tekstu',
    textSize: 'Rozmiar tekstu',
    textDepth: 'Głębokość wytłoczenia',
    textSide: 'Strona',
    sideFront: 'Przód',
    sideBack: 'Tył',
    secPresets: 'Ustawienia Wstępne',
    savePreset: 'Zapisz',
    loadPreset: 'Wczytaj',
    presetNamePlaceholder: 'Nazwa ustawień...',
    generateBtn: 'Generuj Model 3D',
    exportSTL: 'Eksportuj STL',
    footerBy: 'Stworzone przez',
    viewportDropTitle: 'Przeciągnij plik SVG tutaj',
    viewportDropSub: 'lub użyj panelu po lewej stronie',
    modelInfoTpl: '{w} × {h} × {t} mm | {poly} trójkątów',
    toastSVGLoaded: 'Plik SVG załadowany pomyślnie',
    toastInvalidSVG: 'Nieprawidłowy plik SVG',
    toastNoSVG: 'Najpierw wgraj plik SVG',
    toastGenerated: 'Model wygenerowany pomyślnie',
    toastExported: 'Plik STL wyeksportowany',
    toastPresetSaved: 'Ustawienia zapisane',
    toastPresetLoaded: 'Ustawienia wczytane',
    toastPresetNoName: 'Podaj nazwę ustawień',
    toastError: 'Wystąpił błąd: ',
    toastNFCTooSmall: 'Model za mały dla kieszeni NFC (min. 27mm)',
    toastEmptyShapes: 'Brak kształtów w SVG',
    toastFontLoading: 'Ładowanie czcionki...',
    toastFontFailed: 'Nie można załadować czcionki',
    toastTextAdded: 'Tekst dodany do modelu',
  },
  en: {
    appTitle: 'SVG → 3D | KeyChain Studio',
    appSubtitle: 'SVG → 3D Print',
    statusReady: 'Ready',
    statusGenerating: 'Generating...',
    statusGenerated: 'Model ready',
    statusLoading: 'Loading...',
    statusError: 'Error',
    statusExporting: 'Exporting...',
    toggleTheme: 'Toggle theme',
    toggleGrid: 'Grid',
    toggleAxes: 'Axes',
    toggleWireframe: 'Wireframe',
    resetView: 'Reset view',
    dropTitle: 'Upload SVG file',
    dropSubtitle: 'Drag & drop or click',
    clearFile: 'Remove file',
    secDimensions: 'Dimensions & Extrusion',
    paramWidth: 'Width (mm)',
    paramHeight: 'Height (mm)',
    proportional: 'Proportional scaling',
    paramThickness: 'Thickness (mm)',
    paramMargin: 'Margin (mm)',
    paramResolution: 'Mesh quality',
    qualityLow: 'Low (fast)',
    qualityMedium: 'Medium',
    qualityHigh: 'High',
    bevelSettings: 'Bevel',
    bevelEnabled: 'Enable bevel',
    bevelThickness: 'Bevel thickness',
    bevelSize: 'Bevel size',
    bevelSegments: 'Bevel segments',
    secShapePreset: 'Base Shape',
    shapeFollowSVG: 'SVG',
    shapeCircle: 'Circle',
    shapeRoundedRect: 'Rounded',
    shapeRectangle: 'Rectangle',
    shapeHexagon: 'Hexagon',
    cornerRadius: 'Corner radius',
    secKeychainHole: 'Keychain Hole',
    holeEnabled: 'Add hole',
    holeDiameter: 'Hole diameter',
    holeDistance: 'Distance from edge',
    holePosition: 'Hole position',
    posLeft: 'Left',
    posCenter: 'Center',
    posRight: 'Right',
    secOutline: 'Outline Border',
    outlineEnabled: 'Generate outline from SVG',
    outlineOffset: 'Outline offset',
    outlineThickness: 'Outline thickness',
    secNFC: 'NFC Tag Cavity',
    nfcWarning: '⚠ Model must be at least 27×27 mm for NFC',
    nfcEnabled: 'Add NFC cavity',
    nfcInfo: '25×25mm pocket, bottom face',
    nfcDepth: 'Pocket depth',
    secText: 'Text Embossing',
    textBeta: '⚡ Experimental feature',
    textEnabled: 'Add text',
    textContent: 'Text content',
    textSize: 'Text size',
    textDepth: 'Emboss depth',
    textSide: 'Side',
    sideFront: 'Front',
    sideBack: 'Back',
    secPresets: 'Saved Settings',
    savePreset: 'Save',
    loadPreset: 'Load',
    presetNamePlaceholder: 'Settings name...',
    generateBtn: 'Generate 3D Model',
    exportSTL: 'Export STL',
    footerBy: 'Created by',
    viewportDropTitle: 'Drop SVG file here',
    viewportDropSub: 'or use the left panel',
    modelInfoTpl: '{w} × {h} × {t} mm | {poly} triangles',
    toastSVGLoaded: 'SVG file loaded successfully',
    toastInvalidSVG: 'Invalid SVG file',
    toastNoSVG: 'Please upload an SVG file first',
    toastGenerated: 'Model generated successfully',
    toastExported: 'STL file exported',
    toastPresetSaved: 'Settings saved',
    toastPresetLoaded: 'Settings loaded',
    toastPresetNoName: 'Please enter a preset name',
    toastError: 'Error: ',
    toastNFCTooSmall: 'Model too small for NFC cavity (min. 27mm)',
    toastEmptyShapes: 'No shapes found in SVG',
    toastFontLoading: 'Loading font...',
    toastFontFailed: 'Cannot load font',
    toastTextAdded: 'Text added to model',
  }
};

let currentLang = 'pl';
const t = (key) => (i18n[currentLang][key] !== undefined ? i18n[currentLang][key] : key);

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 2 — Global State
// ══════════════════════════════════════════════════════════════════════════

/** @type {THREE.Scene} */ let scene;
/** @type {THREE.PerspectiveCamera} */ let camera;
/** @type {THREE.WebGLRenderer} */ let renderer;
/** @type {OrbitControls} */ let controls;
/** @type {THREE.Group} */ let modelGroup;
/** @type {THREE.GridHelper} */ let gridHelper;
/** @type {THREE.AxesHelper} */ let axesHelper;
/** @type {THREE.Mesh} */ let wireframeMesh;

let svgRawText = '';
let svgData = null;
let currentFileName = 'model';
let currentGeometry = null;
let cachedFont = null;
let showGrid = true;
let showAxes = true;
let showWireframe = false;

/** Application settings object */
const settings = {
  width: 50,
  height: 50,
  thickness: 3,
  margin: 2,
  proportional: true,
  resolution: 'medium',
  bevelEnabled: false,
  bevelThickness: 0.3,
  bevelSize: 0.2,
  bevelSegments: 3,
  shapePreset: 'svg',
  cornerRadius: 3,
  holeEnabled: false,
  holeDiameter: 4,
  holeDistance: 3,
  holePosition: 'center',
  outlineEnabled: false,
  outlineOffset: 2,
  outlineThickness: 3,
  nfcEnabled: false,
  nfcDepth: 1,
  textEnabled: false,
  textContent: '',
  textSize: 6,
  textDepth: 0.5,
  textSide: 'front',
};

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 3 — Three.js Scene Management
// ══════════════════════════════════════════════════════════════════════════

function initScene() {
  const canvas = document.getElementById('viewport');

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f172a);

  // Camera
  camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 2000);
  camera.position.set(0, -80, 60);
  camera.up.set(0, 0, 1);
  camera.lookAt(0, 0, 0);

  // Renderer
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.2);
  dirLight1.position.set(50, 30, 80);
  dirLight1.castShadow = true;
  dirLight1.shadow.mapSize.set(1024, 1024);
  scene.add(dirLight1);

  const dirLight2 = new THREE.DirectionalLight(0x88ccff, 0.4);
  dirLight2.position.set(-40, -20, 30);
  scene.add(dirLight2);

  const hemiLight = new THREE.HemisphereLight(0x334466, 0x0f172a, 0.3);
  scene.add(hemiLight);

  // Grid helper (100mm × 100mm)
  gridHelper = new THREE.GridHelper(100, 10, 0x334155, 0x243047);
  gridHelper.rotation.x = Math.PI / 2;
  gridHelper.position.z = -0.1;
  scene.add(gridHelper);

  // Axes helper (20mm)
  axesHelper = new THREE.AxesHelper(20);
  scene.add(axesHelper);

  // Model group
  modelGroup = new THREE.Group();
  scene.add(modelGroup);

  // Controls
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.screenSpacePanning = false;
  controls.minDistance = 5;
  controls.maxDistance = 600;
  controls.maxPolarAngle = Math.PI;

  // Start animation loop
  animate();

  // Handle resize
  window.addEventListener('resize', onWindowResize);
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

function onWindowResize() {
  const container = document.getElementById('viewport-container');
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

/** Fit camera to model bounding box */
function fitCameraToModel(geometry) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const center = new THREE.Vector3();
  box.getCenter(center);
  const size = new THREE.Vector3();
  box.getSize(size);

  const maxDim = Math.max(size.x, size.y, size.z);
  const fov = camera.fov * (Math.PI / 180);
  let dist = Math.abs(maxDim / Math.sin(fov / 2)) * 0.7;
  dist = Math.max(dist, 30);

  camera.position.set(center.x, center.y - dist * 1.2, center.z + dist * 0.8);
  camera.up.set(0, 0, 1);
  camera.lookAt(center);
  controls.target.copy(center);
  controls.update();
}

/** Toggle scene helpers */
function setGridVisible(v) {
  gridHelper.visible = v;
  document.getElementById('toggleGridBtn').classList.toggle('active', v);
}

function setAxesVisible(v) {
  axesHelper.visible = v;
  document.getElementById('toggleAxesBtn').classList.toggle('active', v);
}

function setWireframe(v) {
  showWireframe = v;
  if (wireframeMesh) wireframeMesh.visible = v;
  document.getElementById('wireframeBtn').classList.toggle('active', v);
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 4 — SVG Processing
// ══════════════════════════════════════════════════════════════════════════

/** Load and parse SVG from File object */
function loadSVGFile(file) {
  if (!file || !file.name.toLowerCase().endsWith('.svg')) {
    showToast('error', t('toastInvalidSVG'));
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    const text = e.target.result;
    if (!text.includes('<svg') && !text.includes('<?xml')) {
      showToast('error', t('toastInvalidSVG'));
      return;
    }
    svgRawText = text;
    currentFileName = file.name.replace(/\.svg$/i, '');
    parseSVGText(text);
  };
  reader.onerror = () => showToast('error', t('toastInvalidSVG'));
  reader.readAsText(file);
}

/** Parse SVG text using Three.js SVGLoader */
function parseSVGText(svgText) {
  setStatus('working', t('statusLoading'));
  try {
    const loader = new SVGLoader();
    svgData = loader.parse(svgText);

    if (!svgData.paths || svgData.paths.length === 0) {
      showToast('warning', t('toastEmptyShapes'));
      setStatus('idle', t('statusReady'));
      return;
    }

    // Show file info
    const fileInfo = document.getElementById('fileInfo');
    document.getElementById('fileName').textContent = currentFileName + '.svg';
    fileInfo.classList.remove('hidden');
    const dropZone = document.getElementById('dropZone');
    dropZone.classList.add('has-file');
    dropZone.querySelector('.drop-icon').style.display = 'none';
    dropZone.querySelector('.drop-title').style.display = 'none';
    dropZone.querySelector('.drop-subtitle').style.display = 'none';

    // Hide viewport overlay
    document.getElementById('viewportDropOverlay').style.opacity = '0';
    document.getElementById('viewportDropOverlay').style.pointerEvents = 'none';
    document.getElementById('viewportToolbar').classList.remove('hidden');

    // Auto-update NFC eligibility
    updateNFCEligibility();

    setStatus('ok', t('statusReady'));
    showToast('success', t('toastSVGLoaded'));

    // Auto-generate preview
    setTimeout(generateModel, 100);
  } catch (err) {
    console.error('SVG parse error:', err);
    showToast('error', t('toastInvalidSVG') + ': ' + err.message);
    setStatus('error', t('statusError'));
  }
}

/** Get curve segments based on quality setting */
function getCurveSegments() {
  switch (settings.resolution) {
    case 'low': return 12;
    case 'high': return 64;
    default: return 32; // medium
  }
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 5 — Shape Utilities
// ══════════════════════════════════════════════════════════════════════════

/**
 * Extract all shapes from SVGLoader data.
 * Returns array of THREE.Shape in SVG pixel coordinates.
 */
function extractSVGShapes() {
  if (!svgData) return [];
  const shapes = [];
  for (const path of svgData.paths) {
    try {
      const pathShapes = SVGLoader.createShapes(path);
      shapes.push(...pathShapes);
    } catch (e) {
      console.warn('Shape creation failed for path:', e);
    }
  }
  return shapes;
}

/**
 * Compute bounding box of an array of THREE.Shape (in SVG coords).
 */
function computeShapesBBox(shapes) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const seg = getCurveSegments();

  for (const shape of shapes) {
    for (const p of shape.getPoints(seg)) {
      minX = Math.min(minX, p.x); minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y);
    }
    for (const hole of (shape.holes || [])) {
      for (const p of hole.getPoints(seg)) {
        minX = Math.min(minX, p.x); minY = Math.min(minY, p.y);
        maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y);
      }
    }
  }
  if (!isFinite(minX)) return { minX: 0, minY: 0, maxX: 10, maxY: 10, width: 10, height: 10 };
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

/**
 * Transform an array of shapes from SVG pixels to mm.
 * Applies centering + scaling + Y-flip.
 *
 * @param {THREE.Shape[]} shapes  - Input shapes in SVG px
 * @param {object} bbox           - Bounding box of input shapes
 * @param {number} targetW        - Desired width in mm
 * @param {number} targetH        - Desired height in mm (used when !proportional)
 * @param {boolean} proportional  - Maintain aspect ratio
 * @returns {THREE.Shape[]}
 */
function transformShapesToMM(shapes, bbox, targetW, targetH, proportional) {
  const svgW = bbox.width;
  const svgH = bbox.height;
  if (svgW === 0 || svgH === 0) return shapes;

  let scaleX, scaleY;
  if (proportional) {
    const uniformScale = Math.min(targetW / svgW, targetH / svgH);
    scaleX = uniformScale;
    scaleY = uniformScale;
  } else {
    scaleX = targetW / svgW;
    scaleY = targetH / svgH;
  }

  const cx = (bbox.minX + bbox.maxX) / 2;
  const cy = (bbox.minY + bbox.maxY) / 2;
  const seg = getCurveSegments();

  const tp = (p) => new THREE.Vector2(
    (p.x - cx) * scaleX,
    -(p.y - cy) * scaleY  // Flip Y for Three.js coordinate system
  );

  return shapes.map((shape) => {
    const pts = shape.getPoints(seg).map(tp);
    const newShape = new THREE.Shape(pts);
    for (const hole of (shape.holes || [])) {
      const holePts = hole.getPoints(seg).map(tp);
      if (holePts.length >= 3) {
        newShape.holes.push(new THREE.Path(holePts));
      }
    }
    return newShape;
  });
}

/**
 * Create a preset base shape in mm, centered at origin.
 */
function createPresetShape(type, w, h, cornerR = 3) {
  const hw = w / 2, hh = h / 2;
  const shape = new THREE.Shape();

  switch (type) {
    case 'circle': {
      const r = Math.min(hw, hh);
      shape.absarc(0, 0, r, 0, Math.PI * 2, false);
      break;
    }
    case 'roundedrect': {
      const r = Math.min(cornerR, hw * 0.9, hh * 0.9);
      shape.moveTo(-hw + r, -hh);
      shape.lineTo(hw - r, -hh);
      shape.absarc(hw - r, -hh + r, r, -Math.PI / 2, 0, false);
      shape.lineTo(hw, hh - r);
      shape.absarc(hw - r, hh - r, r, 0, Math.PI / 2, false);
      shape.lineTo(-hw + r, hh);
      shape.absarc(-hw + r, hh - r, r, Math.PI / 2, Math.PI, false);
      shape.lineTo(-hw, -hh + r);
      shape.absarc(-hw + r, -hh + r, r, Math.PI, Math.PI * 1.5, false);
      break;
    }
    case 'rectangle': {
      shape.moveTo(-hw, -hh);
      shape.lineTo(hw, -hh);
      shape.lineTo(hw, hh);
      shape.lineTo(-hw, hh);
      shape.closePath();
      break;
    }
    case 'hexagon': {
      const r = Math.min(hw, hh);
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const x = r * Math.cos(angle), y = r * Math.sin(angle);
        i === 0 ? shape.moveTo(x, y) : shape.lineTo(x, y);
      }
      shape.closePath();
      break;
    }
    default: // fallback to rounded rect
      return createPresetShape('roundedrect', w, h, cornerR);
  }
  return shape;
}

/**
 * Create a circle path for use as a hole.
 */
function createCircleHole(cx, cy, r, segments = 32) {
  const path = new THREE.Path();
  path.absarc(cx, cy, r, 0, Math.PI * 2, true); // true = clockwise = hole
  return path;
}

/**
 * Compute the keychain hole center in mm (after transform to mm).
 * The bounding box is in mm, centered at origin.
 */
function computeHoleCenter(bboxMM, position, distFromEdge) {
  const topY = bboxMM.maxY;
  const cx = bboxMM.minX + bboxMM.width / 2;
  const y = topY - distFromEdge;
  let x;
  switch (position) {
    case 'left':  x = bboxMM.minX + distFromEdge; break;
    case 'right': x = bboxMM.maxX - distFromEdge; break;
    default:      x = cx; // center
  }
  return { x, y };
}

/**
 * Add a keychain hole to the shape that contains the target point.
 * If no shape contains it, it's added to the largest shape.
 */
function addKeychainHoleToShapes(shapes, bboxMM) {
  const { holeDiameter, holeDistance, holePosition } = settings;
  const r = holeDiameter / 2;
  const hCenter = computeHoleCenter(bboxMM, holePosition, holeDistance);
  const holePoint = new THREE.Vector2(hCenter.x, hCenter.y);

  // Find the shape that contains the hole center
  let targetShape = null;
  for (const shape of shapes) {
    if (shape.containsPoint(holePoint)) {
      targetShape = shape;
      break;
    }
  }

  // Fallback: use first shape
  if (!targetShape && shapes.length > 0) targetShape = shapes[0];
  if (!targetShape) return;

  targetShape.holes.push(createCircleHole(hCenter.x, hCenter.y, r));
}

/**
 * Expand shape outward (simple radial offset from centroid).
 * Returns a new THREE.Shape scaled by (1 + offset / avgRadius).
 */
function expandShape(shape, offsetMM) {
  const pts = shape.getPoints(64);
  if (pts.length === 0) return shape;

  // Compute centroid
  let cx = 0, cy = 0;
  for (const p of pts) { cx += p.x; cy += p.y; }
  cx /= pts.length; cy /= pts.length;

  // Average radius
  let avgR = 0;
  for (const p of pts) avgR += Math.hypot(p.x - cx, p.y - cy);
  avgR /= pts.length;
  if (avgR === 0) return shape;

  const scaleFactor = (avgR + offsetMM) / avgR;

  const expandedPts = pts.map(p => new THREE.Vector2(
    cx + (p.x - cx) * scaleFactor,
    cy + (p.y - cy) * scaleFactor
  ));
  return new THREE.Shape(expandedPts);
}

/**
 * Compute bounding box of pre-transformed shapes (in mm).
 */
function computeMMShapesBBox(shapes) {
  return computeShapesBBox(shapes); // Same logic, already in mm
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 6 — Model Generation
// ══════════════════════════════════════════════════════════════════════════

/**
 * Main model generation function.
 * Reads all settings, builds geometry, updates scene.
 */
async function generateModel() {
  if (!svgData) { showToast('warning', t('toastNoSVG')); return; }

  setStatus('working', t('statusGenerating'));
  document.getElementById('generateBtn').disabled = true;

  // Let the UI update
  await new Promise(r => setTimeout(r, 20));

  try {
    const geo = buildModelGeometry();
    if (!geo) throw new Error('Geometry build failed');

    // Add text if enabled
    let finalGeo = geo;
    if (settings.textEnabled && settings.textContent.trim()) {
      const textGeo = await buildTextGeometry(geo);
      if (textGeo) {
        finalGeo = BufferGeometryUtils.mergeGeometries([geo, textGeo]);
        finalGeo.computeVertexNormals();
      }
    }

    finalGeo.computeVertexNormals();
    currentGeometry = finalGeo;

    // Update scene
    updateSceneModel(finalGeo);
    fitCameraToModel(finalGeo);

    // Update model info
    const triCount = finalGeo.index
      ? finalGeo.index.count / 3
      : finalGeo.attributes.position.count / 3;
    updateModelInfo(finalGeo, Math.round(triCount));

    document.getElementById('exportBtn').disabled = false;
    document.getElementById('modelInfoOverlay').classList.remove('hidden');

    setStatus('ok', t('statusGenerated'));
    showToast('success', t('toastGenerated'));
  } catch (err) {
    console.error('Generation error:', err);
    showToast('error', t('toastError') + err.message);
    setStatus('error', t('statusError'));
  } finally {
    document.getElementById('generateBtn').disabled = false;
  }
}

/**
 * Build the complete model geometry based on current settings.
 * @returns {THREE.BufferGeometry|null}
 */
function buildModelGeometry() {
  // 1. Extract SVG shapes
  const rawShapes = extractSVGShapes();
  if (!rawShapes.length) { showToast('warning', t('toastEmptyShapes')); return null; }

  // 2. Compute SVG bounding box
  const svgBBox = computeShapesBBox(rawShapes);
  if (svgBBox.width === 0 || svgBBox.height === 0) return null;

  // 3. Determine target dimensions
  const targetW = settings.width;
  const targetH = settings.height;

  // 4. Transform shapes to mm
  const mmShapes = transformShapesToMM(rawShapes, svgBBox, targetW, targetH, settings.proportional);
  if (!mmShapes.length) return null;

  // 5. Compute mm bounding box (for hole placement etc.)
  const mmBBox = computeMMShapesBBox(mmShapes);

  // 6. Build geometry based on shape preset
  const { shapePreset } = settings;
  let geometries = [];

  if (shapePreset === 'svg') {
    // ─── Follow SVG Contour ───
    let shapesToExtrude = mmShapes;

    // Outline offset: create expanded base shape
    if (settings.outlineEnabled) {
      const outlineShapes = mmShapes.map(s => expandShape(s, settings.outlineOffset));
      const outlineGeos = extrudeShapes(outlineShapes, settings.outlineThickness, false);
      geometries.push(...outlineGeos);

      // Raise the SVG shapes on top of the outline
      const svgGeos = extrudeShapes(mmShapes, settings.outlineThickness + 0.8, false);
      geometries.push(...svgGeos);
    } else {
      // Add keychain hole
      if (settings.holeEnabled) {
        addKeychainHoleToShapes(shapesToExtrude, mmBBox);
      }
      // NFC cavity
      if (settings.nfcEnabled && isNFCSizeOk(mmBBox)) {
        geometries.push(...buildNFCGeometry(shapesToExtrude, mmBBox));
      } else {
        geometries.push(...extrudeShapes(shapesToExtrude, settings.thickness, true));
      }
    }

  } else {
    // ─── Preset Base Shape ───
    const actualW = mmBBox.width;
    const actualH = mmBBox.height;
    const baseW = actualW + settings.margin * 2;
    const baseH = actualH + settings.margin * 2;
    const baseShape = createPresetShape(shapePreset, baseW, baseH, settings.cornerRadius);

    // Add keychain hole to preset shape
    if (settings.holeEnabled) {
      const baseBBox = {
        minX: -baseW / 2, maxX: baseW / 2,
        minY: -baseH / 2, maxY: baseH / 2,
        width: baseW, height: baseH
      };
      const r = settings.holeDiameter / 2;
      const hCenter = computeHoleCenter(baseBBox, settings.holePosition, settings.holeDistance);
      baseShape.holes.push(createCircleHole(hCenter.x, hCenter.y, r));
    }

    // NFC cavity or regular extrusion
    if (settings.nfcEnabled && isNFCSizeOk({ width: baseW, height: baseH })) {
      geometries.push(...buildNFCGeometry([baseShape], { width: baseW, height: baseH }));
    } else {
      geometries.push(...extrudeShapes([baseShape], settings.thickness, false));
    }

    // Emboss SVG design on top
    const embossDepth = 0.8;
    const embossShapes = mmShapes;
    const embossGeos = extrudeShapes(embossShapes, embossDepth, false);
    // Position emboss on top face
    embossGeos.forEach(g => g.translate(0, 0, settings.thickness));
    geometries.push(...embossGeos);
  }

  if (!geometries.length) return null;

  // Merge all geometries
  let merged;
  if (geometries.length === 1) {
    merged = geometries[0];
  } else {
    merged = BufferGeometryUtils.mergeGeometries(geometries);
  }

  if (!merged) return null;
  merged.computeVertexNormals();
  return merged;
}

/**
 * Extrude an array of shapes and return array of BufferGeometries.
 */
function extrudeShapes(shapes, depth, useBevel) {
  const extrudeSettings = {
    depth,
    bevelEnabled: useBevel && settings.bevelEnabled,
    bevelThickness: settings.bevelThickness,
    bevelSize: settings.bevelSize,
    bevelSegments: settings.bevelSegments,
    curveSegments: getCurveSegments(),
  };

  const geos = [];
  for (const shape of shapes) {
    try {
      const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      geos.push(geo);
    } catch (e) {
      console.warn('ExtrudeGeometry failed for shape:', e);
    }
  }
  return geos;
}

/**
 * Check if model is large enough for NFC pocket.
 */
function isNFCSizeOk(bboxMM) {
  const minSize = 27; // 25mm NFC + 1mm wall on each side
  return bboxMM.width >= minSize && bboxMM.height >= minSize;
}

/**
 * Build NFC cavity geometry using two-layer approach (no CSG needed).
 * Bottom 1mm has an NFC hole; rest is solid.
 *
 * @param {THREE.Shape[]} shapes  - Shapes to extrude (outer shape)
 * @param {object} bbox           - Bounding box in mm
 * @returns {THREE.BufferGeometry[]}
 */
function buildNFCGeometry(shapes, bbox) {
  const NFC_W = 25, NFC_H = 25;
  const nfcD = settings.nfcDepth;
  const totalT = settings.thickness;
  const geos = [];

  // Create NFC hole shape
  const nfcHolePath = createCircleHole(0, 0, 0); // placeholder, we'll create a rect path
  const nfcRectHole = new THREE.Path();
  nfcRectHole.moveTo(-NFC_W / 2, -NFC_H / 2);
  nfcRectHole.lineTo( NFC_W / 2, -NFC_H / 2);
  nfcRectHole.lineTo( NFC_W / 2,  NFC_H / 2);
  nfcRectHole.lineTo(-NFC_W / 2,  NFC_H / 2);
  nfcRectHole.closePath();

  // Bottom layer: shapes with NFC hole
  const bottomShapes = shapes.map(s => {
    // Clone shape points
    const pts = s.getPoints(getCurveSegments());
    const newShape = new THREE.Shape(pts);
    // Copy original holes
    for (const h of (s.holes || [])) {
      newShape.holes.push(new THREE.Path(h.getPoints(getCurveSegments())));
    }
    // Add NFC hole
    newShape.holes.push(nfcRectHole);
    return newShape;
  });

  const bottomGeos = extrudeShapes(bottomShapes, nfcD, false);
  geos.push(...bottomGeos);

  // Top layer: full shapes (solid), raised by nfcDepth
  const topGeos = extrudeShapes(shapes, totalT - nfcD, true);
  topGeos.forEach(g => g.translate(0, 0, nfcD));
  geos.push(...topGeos);

  return geos;
}

/**
 * Build text geometry using Three.js TextGeometry.
 * @param {THREE.BufferGeometry} modelGeo - Reference geometry for positioning
 */
async function buildTextGeometry(modelGeo) {
  const { textContent, textSize, textDepth, textSide } = settings;
  if (!textContent.trim()) return null;

  try {
    const font = await loadFont();
    if (!font) return null;

    const textGeo = new TextGeometry(textContent, {
      font,
      size: textSize,
      depth: textDepth,
      curveSegments: 6,
      bevelEnabled: false,
    });
    textGeo.computeBoundingBox();
    const textW = textGeo.boundingBox.max.x - textGeo.boundingBox.min.x;
    const textH = textGeo.boundingBox.max.y - textGeo.boundingBox.min.y;

    modelGeo.computeBoundingBox();
    const modelBox = modelGeo.boundingBox;
    const modelW = modelBox.max.x - modelBox.min.x;
    const modelT = modelBox.max.z - modelBox.min.z;

    const tx = -textW / 2;
    const ty = -textH / 2;
    const tz = textSide === 'back' ? -textDepth : modelT;

    textGeo.translate(tx, ty, tz);
    return textGeo;
  } catch (err) {
    console.warn('Text geometry error:', err);
    return null;
  }
}

/** Load and cache the Three.js helvetiker font */
async function loadFont() {
  if (cachedFont) return cachedFont;
  return new Promise((resolve) => {
    const loader = new FontLoader();
    loader.load(
      'https://unpkg.com/three@0.160.0/examples/fonts/helvetiker_bold.typeface.json',
      (font) => { cachedFont = font; resolve(font); },
      undefined,
      () => { console.warn('Font load failed'); resolve(null); }
    );
  });
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 7 — Scene Update
// ══════════════════════════════════════════════════════════════════════════

function updateSceneModel(geometry) {
  // Remove existing model
  while (modelGroup.children.length > 0) {
    const child = modelGroup.children[0];
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
    modelGroup.remove(child);
  }
  wireframeMesh = null;

  // Create material
  const material = new THREE.MeshStandardMaterial({
    color: 0x90caf9,
    roughness: 0.35,
    metalness: 0.12,
    envMapIntensity: 0.8,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  modelGroup.add(mesh);

  // Wireframe overlay
  const wfMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    opacity: 0.15,
    transparent: true,
  });
  wireframeMesh = new THREE.Mesh(geometry, wfMat);
  wireframeMesh.visible = showWireframe;
  modelGroup.add(wireframeMesh);

  // Update grid size to match model
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const maxDim = Math.max(
    box.max.x - box.min.x,
    box.max.y - box.min.y
  );
  updateGridSize(maxDim);
}

function updateGridSize(modelSize) {
  scene.remove(gridHelper);
  const gridSize = Math.max(100, Math.ceil(modelSize / 10) * 10 * 2);
  const divisions = Math.max(10, Math.ceil(gridSize / 10));
  gridHelper = new THREE.GridHelper(gridSize, divisions, 0x334155, 0x1e2d42);
  gridHelper.rotation.x = Math.PI / 2;
  gridHelper.position.z = -0.1;
  gridHelper.visible = showGrid;
  scene.add(gridHelper);
}

function updateModelInfo(geometry, triCount) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox;
  const w = (box.max.x - box.min.x).toFixed(1);
  const h = (box.max.y - box.min.y).toFixed(1);
  const d = (box.max.z - box.min.z).toFixed(1);

  const infoEl = document.getElementById('modelInfoText');
  infoEl.textContent = t('modelInfoTpl')
    .replace('{w}', w).replace('{h}', h)
    .replace('{t}', d).replace('{poly}', triCount.toLocaleString());

  document.getElementById('footerPolyCount').textContent =
    `${triCount.toLocaleString()} ${currentLang === 'pl' ? 'trójkątów' : 'triangles'}`;
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 8 — STL Export
// ══════════════════════════════════════════════════════════════════════════

function exportSTL() {
  if (!currentGeometry) { showToast('warning', t('toastNoSVG')); return; }

  setStatus('working', t('statusExporting'));

  try {
    const exporter = new STLExporter();

    // Create a temporary mesh for export
    const exportMesh = new THREE.Mesh(currentGeometry, new THREE.MeshStandardMaterial());
    const stlBinary = exporter.parse(exportMesh, { binary: true });

    // Trigger download
    const blob = new Blob([stlBinary], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${currentFileName}_keychain.stl`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatus('ok', t('statusGenerated'));
    showToast('success', t('toastExported'));
  } catch (err) {
    console.error('STL export error:', err);
    showToast('error', t('toastError') + err.message);
    setStatus('error', t('statusError'));
  }
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 9 — UI Management
// ══════════════════════════════════════════════════════════════════════════

/** Update all i18n text in the DOM */
function updateI18n() {
  document.documentElement.lang = currentLang;
  document.title = t('appTitle');

  // data-i18n attributes
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  // data-i18n-placeholder
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });

  // data-i18n-title
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.getAttribute('data-i18n-title'));
  });
}

/** Set status indicator */
function setStatus(type, text) {
  const dot = document.getElementById('statusIndicator');
  const label = document.getElementById('statusText');
  dot.className = 'status-dot ' + type;
  label.textContent = text;
}

/** Show a toast notification */
function showToast(type, message) {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ'}</span>
    <span class="toast-msg">${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

/** Toggle section expand/collapse */
function initSectionToggles() {
  document.querySelectorAll('.section-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const body = document.getElementById(targetId);
      if (!body) return;
      const isOpen = body.classList.contains('open');
      body.classList.toggle('open', !isOpen);
      btn.classList.toggle('expanded', !isOpen);
      btn.classList.toggle('collapsed', isOpen);
    });
  });
}

/** Set up the file drop zone */
function initDropZone() {
  const dropZone = document.getElementById('dropZone');
  const fileInput = document.getElementById('fileInput');

  dropZone.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('keydown', e => { if (e.key === 'Enter') fileInput.click(); });
  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) loadSVGFile(e.target.files[0]);
  });

  dropZone.addEventListener('dragover', e => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });
  dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
  dropZone.addEventListener('drop', e => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const f = e.dataTransfer.files[0];
    if (f) loadSVGFile(f);
  });

  // Viewport drop zone
  const vpContainer = document.getElementById('viewport-container');
  vpContainer.addEventListener('dragover', e => {
    e.preventDefault();
    document.body.classList.add('dragging-file');
  });
  vpContainer.addEventListener('dragleave', () => document.body.classList.remove('dragging-file'));
  vpContainer.addEventListener('drop', e => {
    e.preventDefault();
    document.body.classList.remove('dragging-file');
    const f = e.dataTransfer.files[0];
    if (f) loadSVGFile(f);
  });

  // Clear file
  document.getElementById('clearFile').addEventListener('click', e => {
    e.stopPropagation();
    clearSVG();
  });
}

function clearSVG() {
  svgData = null;
  svgRawText = '';
  currentFileName = 'model';
  currentGeometry = null;

  const dropZone = document.getElementById('dropZone');
  dropZone.classList.remove('has-file');
  dropZone.querySelector('.drop-icon').style.display = '';
  dropZone.querySelector('.drop-title').style.display = '';
  dropZone.querySelector('.drop-subtitle').style.display = '';
  document.getElementById('fileInfo').classList.add('hidden');
  document.getElementById('fileInput').value = '';

  document.getElementById('viewportDropOverlay').style.opacity = '';
  document.getElementById('viewportDropOverlay').style.pointerEvents = '';
  document.getElementById('viewportToolbar').classList.add('hidden');
  document.getElementById('modelInfoOverlay').classList.add('hidden');
  document.getElementById('exportBtn').disabled = true;

  // Clear scene
  while (modelGroup.children.length > 0) {
    const child = modelGroup.children[0];
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
    modelGroup.remove(child);
  }
  wireframeMesh = null;

  setStatus('idle', t('statusReady'));
}

/** Bind all sidebar controls to settings and auto-regeneration */
function initControls() {
  // Numeric inputs
  const bindNum = (id, key, min, max) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = settings[key];
    el.addEventListener('input', () => {
      let v = parseFloat(el.value) || 0;
      v = Math.max(min, Math.min(max, v));
      settings[key] = v;
      if (key === 'width' && settings.proportional && svgData) {
        autoAdjustHeight();
      }
      updateNFCEligibility();
    });
  };

  bindNum('paramWidth', 'width', 5, 200);
  bindNum('paramHeight', 'height', 5, 200);
  bindNum('paramThickness', 'thickness', 1, 20);
  bindNum('paramMargin', 'margin', 0, 20);
  bindNum('bevelThickness', 'bevelThickness', 0.1, 3);
  bindNum('bevelSize', 'bevelSize', 0.1, 3);
  bindNum('bevelSegments', 'bevelSegments', 1, 8);
  bindNum('cornerRadius', 'cornerRadius', 0, 20);
  bindNum('holeDiameter', 'holeDiameter', 1, 10);
  bindNum('holeDistance', 'holeDistance', 1, 15);
  bindNum('outlineOffset', 'outlineOffset', 0.5, 10);
  bindNum('outlineThickness', 'outlineThickness', 1, 20);
  bindNum('nfcDepth', 'nfcDepth', 0.5, 3);
  bindNum('textSize', 'textSize', 2, 20);
  bindNum('textDepth', 'textDepth', 0.2, 2);

  // Checkboxes
  const bindChk = (id, key, onChangeCallback) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.checked = settings[key];
    el.addEventListener('change', () => {
      settings[key] = el.checked;
      if (onChangeCallback) onChangeCallback(el.checked);
    });
  };

  bindChk('proportional', 'proportional');
  bindChk('bevelEnabled', 'bevelEnabled', (v) => {
    document.getElementById('bevelParams').classList.toggle('hidden', !v);
  });
  bindChk('holeEnabled', 'holeEnabled', (v) => {
    document.getElementById('holeParams').classList.toggle('hidden', !v);
  });
  bindChk('outlineEnabled', 'outlineEnabled', (v) => {
    document.getElementById('outlineParams').classList.toggle('hidden', !v);
  });
  bindChk('nfcEnabled', 'nfcEnabled', (v) => {
    document.getElementById('nfcParams').classList.toggle('hidden', !v);
    updateNFCEligibility();
  });
  bindChk('textEnabled', 'textEnabled', (v) => {
    document.getElementById('textParams').classList.toggle('hidden', !v);
  });

  // Select
  const resEl = document.getElementById('paramResolution');
  resEl.value = settings.resolution;
  resEl.addEventListener('change', () => { settings.resolution = resEl.value; });

  // Text input
  const txtEl = document.getElementById('textContent');
  txtEl.addEventListener('input', () => { settings.textContent = txtEl.value; });

  // Shape preset buttons
  document.querySelectorAll('.shape-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shape-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      settings.shapePreset = btn.getAttribute('data-shape');
      const showCornerR = ['roundedrect', 'rectangle'].includes(settings.shapePreset);
      document.getElementById('shapeOptions').classList.toggle('hidden', !showCornerR);
    });
  });

  // Hole position segment buttons
  document.querySelectorAll('[data-pos]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pos]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      settings.holePosition = btn.getAttribute('data-pos');
    });
  });

  // Text side buttons
  document.querySelectorAll('[data-side]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-side]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      settings.textSide = btn.getAttribute('data-side');
    });
  });
}

function autoAdjustHeight() {
  if (!svgData) return;
  const rawShapes = extractSVGShapes();
  if (!rawShapes.length) return;
  const bbox = computeShapesBBox(rawShapes);
  if (bbox.height === 0 || bbox.width === 0) return;
  const ratio = bbox.height / bbox.width;
  const newH = Math.round(settings.width * ratio * 10) / 10;
  settings.height = newH;
  const el = document.getElementById('paramHeight');
  if (el) el.value = newH;
}

function updateNFCEligibility() {
  const eligible = settings.width >= 27 && settings.height >= 27;
  const warningEl = document.getElementById('nfcWarning');
  const nfcCheck = document.getElementById('nfcEnabled');

  warningEl.classList.toggle('hidden', eligible);
  if (!eligible && nfcCheck.checked) {
    nfcCheck.checked = false;
    settings.nfcEnabled = false;
    document.getElementById('nfcParams').classList.add('hidden');
  }
}

/** Viewport toolbar buttons */
function initViewportToolbar() {
  document.getElementById('resetViewBtn').addEventListener('click', () => {
    if (currentGeometry) {
      fitCameraToModel(currentGeometry);
    } else {
      camera.position.set(0, -80, 60);
      camera.lookAt(0, 0, 0);
      controls.target.set(0, 0, 0);
      controls.update();
    }
  });

  document.getElementById('toggleGridBtn').addEventListener('click', () => {
    showGrid = !showGrid;
    setGridVisible(showGrid);
  });

  document.getElementById('toggleAxesBtn').addEventListener('click', () => {
    showAxes = !showAxes;
    setAxesVisible(showAxes);
  });

  document.getElementById('wireframeBtn').addEventListener('click', () => {
    setWireframe(!showWireframe);
  });
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 10 — Preset Management
// ══════════════════════════════════════════════════════════════════════════

const PRESETS_KEY = 'kcs_presets';

function getSettingsSnapshot() {
  return { ...settings };
}

function applySettingsSnapshot(snap) {
  Object.assign(settings, snap);

  // Update UI inputs
  const fields = [
    ['paramWidth', 'width'], ['paramHeight', 'height'],
    ['paramThickness', 'thickness'], ['paramMargin', 'margin'],
    ['bevelThickness', 'bevelThickness'], ['bevelSize', 'bevelSize'],
    ['bevelSegments', 'bevelSegments'], ['cornerRadius', 'cornerRadius'],
    ['holeDiameter', 'holeDiameter'], ['holeDistance', 'holeDistance'],
    ['outlineOffset', 'outlineOffset'], ['outlineThickness', 'outlineThickness'],
    ['nfcDepth', 'nfcDepth'], ['textSize', 'textSize'], ['textDepth', 'textDepth'],
    ['textContent', 'textContent'],
  ];
  fields.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.value = settings[key];
  });

  const chkFields = [
    ['proportional', 'proportional'], ['bevelEnabled', 'bevelEnabled'],
    ['holeEnabled', 'holeEnabled'], ['outlineEnabled', 'outlineEnabled'],
    ['nfcEnabled', 'nfcEnabled'], ['textEnabled', 'textEnabled'],
  ];
  chkFields.forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el) el.checked = settings[key];
  });

  // Toggle dependent panels
  document.getElementById('bevelParams').classList.toggle('hidden', !settings.bevelEnabled);
  document.getElementById('holeParams').classList.toggle('hidden', !settings.holeEnabled);
  document.getElementById('outlineParams').classList.toggle('hidden', !settings.outlineEnabled);
  document.getElementById('nfcParams').classList.toggle('hidden', !settings.nfcEnabled);
  document.getElementById('textParams').classList.toggle('hidden', !settings.textEnabled);

  // Resolution
  const resEl = document.getElementById('paramResolution');
  if (resEl) resEl.value = settings.resolution;

  // Shape preset
  document.querySelectorAll('.shape-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-shape') === settings.shapePreset);
  });

  updateNFCEligibility();
}

function savePreset() {
  const nameEl = document.getElementById('presetName');
  const name = nameEl.value.trim();
  if (!name) { showToast('warning', t('toastPresetNoName')); return; }

  const presets = loadAllPresets();
  presets[name] = getSettingsSnapshot();
  localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));

  nameEl.value = '';
  renderPresetsList();
  showToast('success', t('toastPresetSaved') + ': ' + name);
}

function loadAllPresets() {
  try {
    return JSON.parse(localStorage.getItem(PRESETS_KEY) || '{}');
  } catch { return {}; }
}

function deletePreset(name) {
  const presets = loadAllPresets();
  delete presets[name];
  localStorage.setItem(PRESETS_KEY, JSON.stringify(presets));
  renderPresetsList();
}

function renderPresetsList() {
  const list = document.getElementById('presetsList');
  const presets = loadAllPresets();
  list.innerHTML = '';

  Object.keys(presets).forEach(name => {
    const item = document.createElement('div');
    item.className = 'preset-item';
    item.innerHTML = `
      <span class="preset-item-name">${name}</span>
      <button class="preset-delete" title="Delete">✕</button>
    `;
    item.querySelector('.preset-item-name').addEventListener('click', () => {
      applySettingsSnapshot(presets[name]);
      showToast('info', t('toastPresetLoaded') + ': ' + name);
    });
    item.querySelector('.preset-delete').addEventListener('click', () => {
      deletePreset(name);
    });
    list.appendChild(item);
  });
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 11 — Language & Theme
// ══════════════════════════════════════════════════════════════════════════

function setLanguage(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });
  updateI18n();
}

let isDarkTheme = true;

function toggleTheme() {
  isDarkTheme = !isDarkTheme;
  document.body.classList.toggle('theme-dark', isDarkTheme);
  document.body.classList.toggle('theme-light', !isDarkTheme);
  if (scene) {
    scene.background = new THREE.Color(isDarkTheme ? 0x0f172a : 0xf0f4f8);
  }
  localStorage.setItem('kcs_theme', isDarkTheme ? 'dark' : 'light');
}

function initTheme() {
  const saved = localStorage.getItem('kcs_theme');
  if (saved === 'light') toggleTheme();
}

// ══════════════════════════════════════════════════════════════════════════
//  SECTION 12 — Main Initialization
// ══════════════════════════════════════════════════════════════════════════

function init() {
  // Scene
  initScene();

  // Theme
  initTheme();

  // i18n
  updateI18n();

  // UI sections
  initSectionToggles();
  initDropZone();
  initControls();
  initViewportToolbar();

  // Generate button
  document.getElementById('generateBtn').addEventListener('click', () => generateModel());

  // Export button
  document.getElementById('exportBtn').addEventListener('click', () => exportSTL());

  // Language switcher
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang')));
  });

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', toggleTheme);

  // Preset management
  document.getElementById('savePreset').addEventListener('click', savePreset);
  renderPresetsList();

  // Global drag-over for body
  document.body.addEventListener('dragover', e => e.preventDefault());
  document.body.addEventListener('drop', e => e.preventDefault());

  // Open "Dimensions" section by default
  const dimHeader = document.querySelector('[data-target="sec-dims"]');
  if (dimHeader) dimHeader.click();

  // Set default shape preset
  document.querySelector('[data-shape="svg"]')?.classList.add('active');

  console.log('%c🔷 KeyChain Studio Ready', 'color:#38bdf8;font-size:14px;font-weight:bold');
  console.log('%c0880 PRINT LAB — radoslaw.wojcikowski092@gmail.com', 'color:#94a3b8;font-size:11px');
}

// ─────────────────────────────────────────────────────────────────────────
// Bootstrap
// ─────────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);
