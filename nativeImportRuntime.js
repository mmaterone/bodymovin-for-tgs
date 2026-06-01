(function () {
  var ROUTE_IMPORT = 6;
  var ROUTE_COMPS = 0;
  var stylesInjected = false;
  var currentHost = null;
  var currentUnmount = null;
  var csInterface = null;
  var extensionLoaderPromise = null;
  var activeToken = '';
  var gradientAlertBuffer = [];
  var gradientAlertListenerBound = false;

  function getCSInterface() {
    if (!csInterface) {
      csInterface = new CSInterface();
    }
    return csInterface;
  }

  function getExtensionPath() {
    return getCSInterface().getSystemPath(SystemPath.EXTENSION);
  }

  function ensureGradientAlertListener() {
    if (gradientAlertListenerBound) {
      return;
    }
    gradientAlertListenerBound = true;
    getCSInterface().addEventListener('bm:alert', function (ev) {
      if (!ev || !ev.data) {
        return;
      }
      try {
        var data = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
        if (data && data.kind === 'gradient_import_failed' && data.gradientAlert) {
          gradientAlertBuffer.push(data.gradientAlert);
        }
      } catch (error) {
      }
    });
  }

  function ensureExtensionLoader() {
    ensureGradientAlertListener();
    if (!extensionLoaderPromise) {
      extensionLoaderPromise = new Promise(function (resolve) {
        var loaded = false;
        function done() {
          if (loaded) {
            return;
          }
          loaded = true;
          window.removeEventListener('focus', init);
          window.removeEventListener('click', init);
          window.removeEventListener('mousedown', init);
          window.removeEventListener('mouseenter', init);
          window.removeEventListener('mouseover', init);
          window.removeEventListener('mousemove', init);
          resolve();
        }
        function init() {
          var script = '$.evalFile("' + getExtensionPath().replace(/\\/g, '/') + '/jsx/initializer.jsx")';
          getCSInterface().evalScript(script, function () {
            done();
          });
        }
        window.addEventListener('focus', init);
        window.addEventListener('click', init);
        window.addEventListener('mousedown', init);
        window.addEventListener('mouseenter', init);
        window.addEventListener('mouseover', init);
        window.addEventListener('mousemove', init);
        init();
      });
    }
    return extensionLoaderPromise;
  }

  function injectStyles() {
    if (stylesInjected) {
      return;
    }
    stylesInjected = true;
    var style = document.createElement('style');
    style.textContent = [
      '.tg-native-import{width:100%;height:100%;padding:10px;background:#474747;color:#fff;box-sizing:border-box;display:flex;flex-direction:column;}',
      '.tg-native-import__header{width:100%;margin-bottom:10px;flex:0 0 auto;}',
      '.tg-native-import__tabs{display:flex;align-items:center;gap:18px;flex-wrap:wrap;font-size:12px;margin-bottom:10px;}',
      '.tg-native-import__tab{color:#bfbfbf;cursor:pointer;line-height:1.2;}',
      '.tg-native-import__tab--active{color:#5caddd;}',
      '.tg-native-import__controls{width:100%;min-height:50px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;}',
      '.tg-native-import__header-spacer{flex:1 1 auto;}',
      '.tg-native-import__separator{width:100%;height:1px;background:#595959;margin-top:20px;margin-bottom:20px;flex:0 0 auto;}',
      '.tg-native-import__body{flex:1 1 auto;background:transparent;padding:0;overflow:auto;}',
      '.tg-native-import__title{font-size:18px;font-weight:700;margin-bottom:12px;}',
      '.tg-native-import__row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px;}',
      '.tg-native-import__input{flex:1 1 320px;min-width:220px;background:#333;border:2px solid #595959;border-radius:6px;color:#eee;padding:8px 10px;box-sizing:border-box;}',
      '.tg-native-import__button{border-radius:3px;padding:8px 16px;font-size:12px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:80px;}',
      '.tg-native-import__button--green{background:#5caddd;color:#ffffff;border:0;}',
      '.tg-native-import__button--gray{background:#444444;border:1px solid #bfbfbf;color:#bfbfbf;}',
      '.tg-native-import__button:disabled{opacity:.5;cursor:default;}',
      '.tg-native-import__card{border:1px solid #595959;padding:12px;margin-top:10px;line-height:1.5;background:rgba(0,0,0,0.12);}',
      '.tg-native-import__muted{color:#ddd;font-size:13px;line-height:1.5;}',
      '.tg-native-import__alerts{margin-top:14px;display:flex;flex-direction:column;gap:10px;}',
      '.tg-native-import__alert{border:1px solid #999;padding:10px;background:rgba(255,255,255,0.03);}',
      '.tg-native-import__alert-title{font-weight:700;margin-bottom:6px;}',
      '.tg-native-import__mono{font-family:Menlo,Monaco,monospace;font-size:11px;white-space:pre-wrap;}',
      '.tg-native-import__link{color:#00B743;text-decoration:none;}',
      '.tg-native-import__pending{font-size:13px;line-height:1.6;}',
      '.tg-native-import__list{margin:8px 0 0 18px;padding:0;}',
      '.tg-native-import__list li{margin-bottom:4px;}'
    ].join('');
    document.head.appendChild(style);
  }

  function createButton(text, className, onClick) {
    var button = document.createElement('button');
    button.className = className;
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', onClick);
    return button;
  }

  function createTab(text, active, onClick) {
    var tab = document.createElement('div');
    tab.className = active ? 'tg-native-import__tab tg-native-import__tab--active' : 'tg-native-import__tab';
    tab.textContent = text;
    tab.addEventListener('click', onClick);
    return tab;
  }

  function createNode(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined && text !== null) {
      node.textContent = text;
    }
    return node;
  }

  function random(len) {
    var sequence = 'abcdefghijklmnoqrstuvwxyz1234567890';
    var returnString = '';
    var i;
    for (i = 0; i < (len || 10); i += 1) {
      returnString += sequence.charAt(Math.floor(Math.random() * sequence.length));
    }
    return returnString;
  }

  function getSeparator() {
    var info = getCSInterface().getOSInformation();
    return info.indexOf('Windows') >= 0 ? '\\' : '/';
  }

  function dirname(path) {
    var sep = getSeparator();
    var normalized = String(path || '');
    var index = normalized.lastIndexOf(sep);
    if (index === -1) {
      return '';
    }
    return normalized.substring(0, index);
  }

  function escapeRegex(text) {
    return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function joinPath() {
    var sep = getSeparator();
    var sepPattern = escapeRegex(sep);
    var out = '';
    var i;
    for (i = 0; i < arguments.length; i += 1) {
      var part = String(arguments[i] || '');
      if (!part) {
        continue;
      }
      if (!out) {
        out = part.replace(new RegExp(sepPattern + '+$'), '');
      } else {
        out = out.replace(new RegExp(sepPattern + '+$'), '') + sep + part.replace(new RegExp('^' + sepPattern + '+'), '');
      }
    }
    return out;
  }

  function encodeURIComponentSafe(value) {
    return encodeURIComponent(value === undefined || value === null ? '' : String(value));
  }

  function normalizePickedPath(value) {
    var path = value;
    if (path && typeof path === 'object') {
      path = path.fsName || path.absoluteURI || path.path || '';
    }
    path = String(path || '');
    if (path.indexOf('file://') === 0) {
      path = decodeURI(path.replace(/^file:\/\//, ''));
      if (getSeparator() === '\\' && path.charAt(0) === '/') {
        path = path.substr(1);
      }
    }
    return path;
  }

  function hasGzipMagic(bytes) {
    return bytes && bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;
  }

  function decodeBufferToJson(buffer) {
    var text = buffer.toString('utf8');
    var jsonData = JSON.parse(text);
    if (jsonData.v || jsonData.version) {
      return jsonData;
    }
    throw new Error('Decoded file is not a Lottie JSON');
  }

  function getPropertyDimension(prop) {
    var keyframes;
    if (!prop) {
      return null;
    }
    if (prop.s) {
      if (prop.z !== undefined) {
        return 3;
      }
      return 2;
    }
    if (Array.isArray(prop.k)) {
      if (typeof prop.k[0] === 'number') {
        return prop.k.length >= 3 ? 3 : 2;
      }
      keyframes = prop.k;
      if (keyframes.length && keyframes[0] && Array.isArray(keyframes[0].s)) {
        return keyframes[0].s.length >= 3 ? 3 : 2;
      }
    }
    return null;
  }

  function makeStaticProp(value) {
    return { a: 0, k: value };
  }

  function normalizeLayerTransform(layer) {
    var ks = layer.ks = layer.ks || {};
    var dimension = getPropertyDimension(ks.p) || getPropertyDimension(ks.a) || (layer.ddd === 1 ? 3 : 2);
    if (!ks.p) {
      ks.p = makeStaticProp(dimension === 3 ? [0, 0, 0] : [0, 0]);
    }
    if (!ks.a) {
      ks.a = makeStaticProp(dimension === 3 ? [0, 0, 0] : [0, 0]);
    }
    if (!ks.s) {
      ks.s = makeStaticProp(dimension === 3 ? [100, 100, 100] : [100, 100]);
    }
    if (!ks.r && !ks.rx && !ks.ry && !ks.rz) {
      ks.r = makeStaticProp(0);
    }
    if (!ks.o) {
      ks.o = makeStaticProp(100);
    }
  }

  function normalizeAnimationData(animationData) {
    var visitedAssets = {};
    function visitLayers(layers) {
      var i;
      var layer;
      var refAsset;
      for (i = 0; i < (layers || []).length; i += 1) {
        layer = layers[i];
        if (!layer) {
          continue;
        }
        normalizeLayerTransform(layer);
        if (layer.ty === 0 && layer.refId && animationData.assets) {
          refAsset = animationData.assets.find(function (asset) {
            return asset.id === layer.refId && asset.layers;
          });
          if (refAsset && !visitedAssets[refAsset.id]) {
            visitedAssets[refAsset.id] = true;
            visitLayers(refAsset.layers);
          }
        }
      }
    }
    visitLayers(animationData.layers);
    (animationData.assets || []).forEach(function (asset) {
      if (asset.layers && !visitedAssets[asset.id]) {
        visitedAssets[asset.id] = true;
        visitLayers(asset.layers);
      }
    });
    return animationData;
  }

  function loadAnimationDataFromPath(path) {
    return new Promise(function (resolve, reject) {
      var normalizedPath = normalizePickedPath(path);
      try {
        var bytes = window.__fs.readFileSync(normalizedPath);
        if (hasGzipMagic(bytes)) {
          resolve(normalizeAnimationData(decodeBufferToJson(window.__zlib.gunzipSync(bytes))));
          return;
        }
        resolve(normalizeAnimationData(decodeBufferToJson(bytes)));
        return;
      } catch (nodeErr) {
      }
      try {
        var result = window.cep.fs.readFile(normalizedPath);
        if (result.err === 0) {
          var jsonData = JSON.parse(result.data);
          if (jsonData.v || jsonData.version) {
            resolve(normalizeAnimationData(jsonData));
            return;
          }
        }
      } catch (cepErr) {
      }
      reject(new Error('Failed to load Lottie/TGS file'));
    });
  }

  function hexToRgb(hex) {
    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }

  function hexToRgbAsNormalizedArray(hex) {
    var color = hexToRgb(hex);
    return [color.r / 255, color.g / 255, color.b / 255];
  }

  var frameRate = 0;
  function setFrameRate(value) {
    frameRate = value;
  }
  function getFrameRate() {
    return frameRate;
  }

  var alertStore = [];
  var compStack = [];
  var currentLayerName = '';
  function resetAlerts() {
    alertStore.length = 0;
    compStack.length = 0;
    currentLayerName = '';
  }
  function addAlert(message) {
    var alertData = {};
    var key;
    for (key in message) {
      if (Object.prototype.hasOwnProperty.call(message, key)) {
        alertData[key] = message[key];
      }
    }
    alertData.layer = currentLayerName;
    alertData.comp = compStack.length ? compStack[compStack.length - 1] : '';
    alertStore.push(alertData);
  }
  function getAlerts() {
    return alertStore.slice();
  }
  function setLayer(name) {
    currentLayerName = name || '';
  }
  function pushComp(name) {
    compStack.push(name || '');
  }
  function popComp() {
    compStack.pop();
  }

  function getGradientKeyframes(gradientKeys) {
    if (typeof gradientKeys[0] === 'number') {
      return [{ s: gradientKeys }];
    }
    return gradientKeys;
  }

  function buildGradientKeyframes(gradientData) {
    var totalPositions = gradientData.p;
    var colors = [];
    var alphas = [];
    var keyframes = getGradientKeyframes(gradientData.k.k);
    keyframes.forEach(function (gradient) {
      var gradientValue = gradient.s;
      var hasAlpha = gradientValue.length / 4 !== totalPositions;
      var colorList = [];
      var alphaList = [];
      var count = 0;
      var index = 0;
      while (count < totalPositions) {
        index = count * 4;
        colorList.push({
          p: Math.round(100 * gradientValue[index + 0] * 100) / 100,
          r: Math.round(gradientValue[index + 1] * 255 * 100) / 100,
          g: Math.round(gradientValue[index + 2] * 255 * 100) / 100,
          b: Math.round(gradientValue[index + 3] * 255 * 100) / 100
        });
        count += 1;
      }
      colors.push(colorList);
      if (hasAlpha) {
        count = 0;
        while (count < (gradientValue.length - totalPositions * 4) / 2) {
          index = totalPositions * 4 + count * 2;
          alphaList.push({
            p: Math.round(100 * gradientValue[index + 0] * 100) / 100,
            a: Math.round(gradientValue[index + 1] * 100 * 100) / 100
          });
          count += 1;
        }
        alphas.push(alphaList);
      }
    });
    return { colors: colors, alphas: alphas };
  }

  function gradientAlert(layerData) {
    return {
      type: 'gradient',
      message: 'Gradient data can\'t be imported. You will need to fill it manually.',
      colorData: buildGradientKeyframes(layerData.g)
    };
  }

  var commandQueue = [];
  var onUpdate = function () {};
  var onEnd = function () {};
  var commandTimeout = null;
  var commandPrefix = '$.__bodymovin.bm_lottieImporter.';
  var commandTimeouts = {
    createFolder: 50,
    createComp: 50,
    createSolid: 50,
    createNull: 50,
    createShapeLayer: 50,
    addComposition: 50,
    setLayerStartTime: 50,
    setLayerStretch: 50,
    setLayerInPoint: 50,
    setLayerOutPoint: 50,
    setLayerParent: 50,
    reset: 1,
    setFrameRate: 1,
    createMask: 50,
    setElementKey: 50,
    setElementTemporalKeyAtIndex: 50,
    setElementPropertyValue: 50,
    setElementPropertyExpression: 50,
    createShapeGroup: 50,
    createRectangle: 50,
    createFill: 50,
    createStroke: 50,
    createStrokeDashProperty: 50,
    createEllipse: 50,
    createStar: 50,
    createShape: 50,
    createRepeater: 50,
    createRoundedCorners: 50,
    createTrimPath: 50,
    createGradientFill: 50,
    createGradientStroke: 50,
    assignIdToProp: 50,
    setInterpolationTypeAtKey: 50,
    setSpatialTangentsAtKey: 50,
    importFile: 50,
    addFootageToMainFolder: 50,
    setTextDocumentValue: 50,
    setTextDocumentValueAtTime: 50,
    createTextLayer: 50,
    addImageLayer: 50,
    separateDimensions: 50,
    setTrackMatte: 50,
    setCompWorkArea: 50,
    setElementAsDisabled: 50
  };

  function getCommandTimeout(name) {
    return commandTimeouts[name] || 50;
  }

  function evalScript(command) {
    return new Promise(function (resolve) {
      getCSInterface().evalScript(command, function (result) {
        resolve(result);
      });
    });
  }

  function sendRawCommand(name, args) {
    var command = commandPrefix + name + '(';
    var i;
    for (i = 0; i < args.length; i += 1) {
      var arg = args[i];
      if (typeof arg === 'string') {
        command += '"' + arg + '"';
      } else if (typeof arg === 'object') {
        command += JSON.stringify(arg);
      } else {
        command += arg;
      }
      if (i !== args.length - 1) {
        command += ',';
      }
    }
    command += ')';
    return evalScript(command);
  }

  function flushNextCommand() {
    commandTimeout = null;
    if (commandQueue.length) {
      var nextCommand = commandQueue.shift();
      sendRawCommand(nextCommand.name, nextCommand.arguments);
      if (nextCommand.name !== 'reset') {
        onUpdate(commandQueue.length);
      }
      commandTimeout = setTimeout(flushNextCommand, getCommandTimeout(nextCommand.name));
    } else {
      onEnd();
    }
  }

  function sendCommand(name, args) {
    commandQueue.push({ name: name, arguments: args || [] });
    if (commandTimeout === null) {
      flushNextCommand();
    }
  }

  function registerUpdate(handler) {
    onUpdate = handler;
  }

  function registerEnd(handler) {
    onEnd = handler;
  }

  function clearCommands() {
    commandQueue.length = 0;
    onUpdate = function () {};
    onEnd = function () {};
    clearTimeout(commandTimeout);
    commandTimeout = null;
  }

  function formatProperty(property) {
    if (Array.isArray(property) && typeof property[0] === 'object' && 'i' in property[0]) {
      return property[0];
    }
    return property;
  }

  function addKeyframes(keyframes, propertyName, elementId) {
    keyframes.forEach(function (keyframe, index) {
      var value = 's' in keyframe ? keyframe.s : keyframes[index - 1].e;
      sendCommand('setElementKey', [propertyName, keyframe.t, formatProperty(value), elementId]);
    });
    var inSpeeds = [];
    var inInfluences = [];
    var outSpeeds = [];
    var outInfluences = [];
    var totalDimensions = keyframes[0].i ? Array.isArray(keyframes[0].i.x) ? keyframes[0].i.x.length : 1 : keyframes[0].s.length;
    keyframes.forEach(function (keyframe, index) {
      if (keyframe.i && keyframe.o && index < keyframes.length - 1) {
        outSpeeds[index] = [];
        outInfluences[index] = [];
        inSpeeds[index + 1] = [];
        inInfluences[index + 1] = [];
        var inX = Array.isArray(keyframe.i.x) ? keyframe.i.x : [keyframe.i.x];
        inX.forEach(function (arrayElement, dimension) {
          var nextValue = 'e' in keyframe ? keyframe.e : keyframes[index + 1].s;
          var inXDimension = Array.isArray(keyframe.i.x) ? keyframe.i.x[dimension] : keyframe.i.x;
          var inYDimension = Array.isArray(keyframe.i.y) ? keyframe.i.y[dimension] : keyframe.i.y;
          var outXDimension = Array.isArray(keyframe.o.x) ? keyframe.o.x[dimension] : keyframe.o.x;
          var outYDimension = Array.isArray(keyframe.o.y) ? keyframe.o.y[dimension] : keyframe.o.y;
          var nextKeyframe = keyframes[index + 1];
          var keyInInfluence = (inXDimension - 1) * -100;
          var lastKeyOutInfluence = outXDimension * 100;
          var duration = (nextKeyframe.t - keyframe.t) / getFrameRate();
          var yNormal = nextValue[dimension] - keyframe.s[dimension];
          var bezierInY = -(inYDimension - 1) * yNormal / duration;
          var bezierY = outYDimension * yNormal / duration;
          var lastKeyOutSpeed = bezierY / lastKeyOutInfluence * 100;
          var keyInSpeed = bezierInY / keyInInfluence * 100;
          outSpeeds[index].push(lastKeyOutSpeed);
          outInfluences[index].push(lastKeyOutInfluence);
          inSpeeds[index + 1].push(keyInSpeed);
          inInfluences[index + 1].push(keyInInfluence);
        });
      }
    });
    var fillingArray = [];
    var i;
    for (i = 0; i < totalDimensions; i += 1) {
      fillingArray.push(1);
    }
    inSpeeds[0] = fillingArray;
    inInfluences[0] = fillingArray;
    outSpeeds.push(fillingArray);
    outInfluences.push(fillingArray);
    inSpeeds.forEach(function (easing, index) {
      sendCommand('setElementTemporalKeyAtIndex', [propertyName, index + 1, inInfluences[index], inSpeeds[index], outInfluences[index], outSpeeds[index], elementId]);
    });
    keyframes.forEach(function (keyframe, index) {
      if (keyframe.h) {
        sendCommand('setInterpolationTypeAtKey', [propertyName, index + 1, elementId, 3]);
      }
      if (keyframe.to || index > 0 && keyframes[index - 1].to) {
        var outTangents = index === keyframes.length - 1 ? keyframes[index - 1].to.map(function () { return 0; }) : keyframe.to;
        var inTangents = index === 0 ? keyframe.ti.map(function () { return 0; }) : keyframes[index - 1].ti;
        sendCommand('setSpatialTangentsAtKey', [propertyName, index + 1, inTangents, outTangents, elementId]);
      }
    });
  }

  function formatExpression(expression) {
    return encodeURIComponent(String(expression || '')
      .replace(/\$bm_sum/g, 'add')
      .replace(/\$bm_sub/g, 'sub')
      .replace(/\$bm_mul/g, 'mul')
      .replace(/\$bm_div/g, 'div')
      .replace(/\$bm_mod/g, 'mod')
      .replace(/ sum\(/g, ' add('));
  }

  function processProperty(propertyName, propertyData, elementId, defaultValue) {
    if (typeof propertyData === 'number' || typeof propertyData === 'string') {
      sendCommand('setElementPropertyValue', [propertyName, propertyData, elementId]);
    } else if (propertyData) {
      if ('k' in propertyData) {
        if (typeof propertyData.k === 'number' || !Array.isArray(propertyData.k)) {
          if (defaultValue !== propertyData.k) {
            sendCommand('setElementPropertyValue', [propertyName, formatProperty(propertyData.k), elementId]);
          }
        } else if (Array.isArray(propertyData.k) && typeof propertyData.k[0] === 'number') {
          var differentIndex = propertyData.k.findIndex(function (value, index) {
            return defaultValue === undefined || defaultValue[index] !== value;
          });
          if (differentIndex !== -1) {
            sendCommand('setElementPropertyValue', [propertyName, propertyData.k, elementId]);
          }
        } else {
          addKeyframes(propertyData.k, propertyName, elementId);
        }
      }
      if ('x' in propertyData) {
        sendCommand('setElementPropertyExpression', [propertyName, formatExpression(propertyData.x), elementId]);
      }
    }
  }

  function processTransform(transformData, elementId) {
    var transformId = random(10);
    sendCommand('assignIdToProp', ['transform', transformId, elementId]);
    if (transformData.p) {
      if (transformData.p.s) {
        sendCommand('separateDimensions', [elementId]);
        processProperty('ADBE Position_0', transformData.p.x, transformId);
        processProperty('ADBE Position_1', transformData.p.y, transformId);
        if (transformData.p.z) {
          processProperty('ADBE Position_2', transformData.p.z, transformId);
        }
      } else {
        processProperty('Position', transformData.p, transformId);
      }
    }
    if (transformData.r) {
      processProperty('Rotation', transformData.r, transformId, 0);
    }
    if (transformData.rx) {
      processProperty('ADBE Rotate X', transformData.rx, transformId, 0);
    }
    if (transformData.ry) {
      processProperty('ADBE Rotate Y', transformData.ry, transformId, 0);
    }
    if (transformData.rz) {
      processProperty('ADBE Rotate Z', transformData.rz, transformId, 0);
    }
    if (transformData.s) {
      processProperty('Scale', transformData.s, transformId, [100, 100]);
    }
    if (transformData.a) {
      processProperty('Anchor Point', transformData.a, transformId);
    }
    if (transformData.o) {
      processProperty('Opacity', transformData.o, transformId);
    }
    if (transformData.so) {
      processProperty('Start Opacity', transformData.so, transformId);
    }
    if (transformData.eo) {
      processProperty('End Opacity', transformData.eo, transformId);
    }
    if (transformData.sk) {
      processProperty('Skew', transformData.sk, transformId, 0);
    }
    if (transformData.sa) {
      processProperty('Skew Axis', transformData.sa, transformId, 0);
    }
  }

  function processMasks(masks, elementId) {
    if (masks && masks.length) {
      masks.forEach(function (mask) {
        var maskId = random(10);
        sendCommand('createMask', [maskId, elementId, mask.mode, mask.inv]);
        processProperty('Mask Opacity', mask.o, maskId, 100);
        processProperty('Mask Expansion', mask.x, maskId, 0);
        if (mask.f) {
          processProperty('Mask Feather', mask.f, maskId, 0);
        }
        processProperty('maskShape', mask.pt, maskId, null);
      });
    }
  }

  function processText(textData, layerId) {
    var textDocumentData = 'k' in textData.d ? textData.d.k : [{ s: textData.d }];
    sendCommand('assignIdToProp', ['Source Text', random(10), layerId]);
    if (textDocumentData.length === 1) {
      var textDocumentValue = textDocumentData[0].s;
      sendCommand('setTextDocumentValue', [layerId, encodeURIComponentSafe(textDocumentValue.t), textDocumentValue.s, encodeURIComponentSafe(textDocumentValue.f), textDocumentValue.fc, textDocumentValue.tr, textDocumentValue.j, textDocumentValue.ls || 0]);
    } else {
      textDocumentData.forEach(function (textDocument) {
        var textDocumentValue = textDocument.s;
        sendCommand('setTextDocumentValueAtTime', [layerId, textDocument.t, encodeURIComponentSafe(textDocumentValue.t), textDocumentValue.s, encodeURIComponentSafe(textDocumentValue.f), textDocumentValue.fc, textDocumentValue.tr, textDocumentValue.j, textDocumentValue.ls || 0]);
      });
    }
  }

  function writeNameIfPresent(name, id) {
    if (name !== undefined && name !== null && name !== '') {
      processProperty('name', encodeURIComponentSafe(name), id);
    }
  }

  function getAnimatedGradientSurfaceStartFrame(surfaceNode) {
    if (!surfaceNode || surfaceNode.a !== 1 || !surfaceNode.k || !surfaceNode.k.length) {
      return null;
    }
    return Number(surfaceNode.k[0].t);
  }

  function collectGradientAnimatedStartFrames(gradientNode) {
    var frames = [];
    var dashNames = ['d', 'g', 'o'];
    var value;
    var dashEntry;
    var dashIndex;
    var entryIndex;
    if (!gradientNode) {
      return frames;
    }
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.s);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.e);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.o);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.h);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.a);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.w);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = getAnimatedGradientSurfaceStartFrame(gradientNode.ml);
    if (value !== null && value !== undefined) frames.push(Number(value));
    value = gradientNode.g && gradientNode.g.k ? getAnimatedGradientSurfaceStartFrame(gradientNode.g.k) : null;
    if (value !== null && value !== undefined) frames.push(Number(value));
    if (gradientNode.d && gradientNode.d.length) {
      for (dashIndex = 0; dashIndex < dashNames.length; dashIndex += 1) {
        dashEntry = null;
        for (entryIndex = 0; entryIndex < gradientNode.d.length; entryIndex += 1) {
          if (gradientNode.d[entryIndex] && gradientNode.d[entryIndex].n === dashNames[dashIndex]) {
            dashEntry = gradientNode.d[entryIndex];
            break;
          }
        }
        value = dashEntry && dashEntry.v ? getAnimatedGradientSurfaceStartFrame(dashEntry.v) : null;
        if (value !== null && value !== undefined) frames.push(Number(value));
      }
    }
    return frames;
  }

  function scanLayerForGradientImportPolicy(shapes) {
    var forceStandardPath = false;
    var hasAnimatedGradient = false;
    function visitShapes(items) {
      var index;
      for (index = 0; index < (items || []).length; index += 1) {
        var shape = items[index];
        if (!shape) continue;
        if (shape.ty === 'gf' || shape.ty === 'gs') {
          var frames = collectGradientAnimatedStartFrames(shape);
          if (frames.length) {
            hasAnimatedGradient = true;
            var frameIndex;
            for (frameIndex = 0; frameIndex < frames.length; frameIndex += 1) {
              if (Number(frames[frameIndex]) === 0) {
                forceStandardPath = true;
                return;
              }
            }
          }
        }
        if (shape.ty === 'gr' && shape.it && shape.it.length) {
          visitShapes(shape.it);
          if (forceStandardPath) {
            return;
          }
        }
      }
    }
    visitShapes(shapes || []);
    return { forceStandardPath: forceStandardPath, hasAnimatedGradient: hasAnimatedGradient };
  }

  function buildImportShapeOrder(shapes) {
    var ordered = [];
    var run = [];
    var runType = null;
    var index;
    function flushRun() {
      var runIndex;
      for (runIndex = 0; runIndex < run.length; runIndex += 1) {
        ordered.push(run[runIndex]);
      }
      run = [];
      runType = null;
    }
    for (index = 0; index < shapes.length; index += 1) {
      if (runType === null || shapes[index].ty === runType) {
        runType = runType || shapes[index].ty;
        run.push(shapes[index]);
      } else {
        flushRun();
        runType = shapes[index].ty;
        run.push(shapes[index]);
      }
    }
    flushRun();
    return ordered;
  }

  function processShape(layerData, layerId) {
    var gradientImportPolicy = scanLayerForGradientImportPolicy(layerData.shapes);

    function processCommonProperties(data, id) {
      if (data.hd === true) {
        sendCommand('setElementAsDisabled', [id]);
      }
    }

    function processStrokeDashes(dashes, strokeId) {
      if (!dashes || !dashes.length) {
        return;
      }
      dashes.forEach(function (dashEntry) {
        var dashId;
        var dashType;
        if (!dashEntry || !dashEntry.v) {
          return;
        }
        dashType = dashEntry.n === 'g' ? 'g' : dashEntry.n === 'o' ? 'o' : 'd';
        dashId = random(10);
        sendCommand('createStrokeDashProperty', [dashId, strokeId, dashType]);
        processProperty('__self__', dashEntry.v, dashId);
      });
    }

    function iterateShapes(shapes, parentId, localPolicy) {
      buildImportShapeOrder(shapes).forEach(function (shape) {
        var id;
        if (shape.ty === 'gr') {
          id = random(10);
          sendCommand('createShapeGroup', [id, parentId]);
          writeNameIfPresent(shape.nm, id);
          iterateShapes(shape.it, id, localPolicy);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'tr') {
          processTransform(shape, parentId);
        } else if (shape.ty === 'rc') {
          id = random(10);
          sendCommand('createRectangle', [id, parentId]);
          processProperty('Size', shape.s, id, [100, 100]);
          processProperty('Position', shape.p, id, [0, 0]);
          processProperty('Roundness', shape.r, id, 0);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'fl') {
          id = random(10);
          sendCommand('createFill', [id, parentId]);
          processProperty('Color', shape.c, id);
          processProperty('Opacity', shape.o, id, 100);
          processProperty('Fill Rule', shape.r, id);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'st') {
          id = random(10);
          sendCommand('createStroke', [id, parentId]);
          processProperty('Color', shape.c, id);
          processProperty('Opacity', shape.o, id, 100);
          processProperty('Stroke Width', shape.w, id, 1);
          processProperty('Line Cap', shape.lc, id, 1);
          processProperty('Line Join', shape.lj, id, 1);
          if (shape.lj === 1) {
            processProperty('Miter Limit', shape.ml, id, 4);
          }
          processStrokeDashes(shape.d, id);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'el') {
          id = random(10);
          sendCommand('createEllipse', [id, parentId]);
          processProperty('Shape Direction', shape.d, id);
          processProperty('Size', shape.s, id, [100, 100]);
          processProperty('Position', shape.p, id, [0, 0]);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'sr') {
          id = random(10);
          sendCommand('createStar', [id, parentId]);
          processProperty('Type', shape.sy, id, 1);
          processProperty('Shape Direction', shape.d, id, 1);
          processProperty('Points', shape.pt, id, 5);
          processProperty('Position', shape.p, id, [0, 0]);
          processProperty('Rotation', shape.r, id, 0);
          if (shape.sy === 1) {
            processProperty('Inner Radius', shape.ir, id, 50);
            processProperty('Inner Roundness', shape.is, id, 0);
          }
          processProperty('Outer Radius', shape.or, id, 100);
          processProperty('Outer Roundness', shape.os, id, 0);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'sh') {
          id = random(10);
          sendCommand('createShape', [id, parentId]);
          processProperty('ADBE Vector Shape', shape.ks, id, null);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'rp') {
          id = random(10);
          sendCommand('createRepeater', [id, parentId]);
          processProperty('Copies', shape.c, id);
          processProperty('Offset', shape.o, id, 0);
          processProperty('Composite', shape.m, id);
          writeNameIfPresent(shape.nm, id);
          processTransform(shape.tr, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'rd') {
          id = random(10);
          sendCommand('createRoundedCorners', [id, parentId]);
          processProperty('Radius', shape.r, id);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'tm') {
          id = random(10);
          sendCommand('createTrimPath', [id, parentId]);
          processProperty('Start', shape.s, id, 0);
          processProperty('End', shape.e, id, 100);
          processProperty('Offset', shape.o, id, 0);
          processProperty('Trim Multiple Shapes', shape.m, id);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'gf') {
          id = random(10);
          sendCommand('createGradientFill', [id, parentId]);
          if (shape.g && shape.g.p) {
            processProperty('Gradient Point Count', shape.g.p, id);
          }
          processProperty('Colors', shape.g.k, id, 100);
          processProperty('Opacity', shape.o, id, 100);
          processProperty('Start Point', shape.s, id);
          processProperty('End Point', shape.e, id);
          processProperty('Type', shape.t, id);
          if (shape.h) {
            processProperty('Highlight Length', shape.h, id);
          }
          if (shape.a) {
            processProperty('Highlight Angle', shape.a, id);
          }
          processProperty('Fill Rule', shape.r, id, 1);
          processProperty('Blend Mode', shape.bm, id, 0);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        } else if (shape.ty === 'gs') {
          id = random(10);
          sendCommand('createGradientStroke', [id, parentId]);
          if (shape.g && shape.g.p) {
            processProperty('Gradient Point Count', shape.g.p, id);
          }
          processProperty('Colors', shape.g.k, id, 100);
          processProperty('Opacity', shape.o, id, 100);
          processProperty('Start Point', shape.s, id);
          processProperty('End Point', shape.e, id);
          processProperty('Type', shape.t, id);
          if (shape.h) {
            processProperty('Highlight Length', shape.h, id);
          }
          if (shape.a) {
            processProperty('Highlight Angle', shape.a, id);
          }
          processProperty('Stroke Width', shape.w, id, 1);
          processProperty('Line Cap', shape.lc, id, 1);
          processProperty('Line Join', shape.lj, id, 1);
          if (shape.lj === 1) {
            processProperty('Miter Limit', shape.ml, id, 4);
          }
          processStrokeDashes(shape.d, id);
          processProperty('Fill Rule', shape.r, id, 1);
          processProperty('Blend Mode', shape.bm, id, 0);
          writeNameIfPresent(shape.nm, id);
          processCommonProperties(shape, id);
        }
      });
    }

    iterateShapes(layerData.shapes || [], layerId, gradientImportPolicy);
  }

  function ensureTempImportRoot() {
    var fs = window.__fs;
    var tempRoot = joinPath(getExtensionPath(), 'tmp_lottie_import');
    if (!fs.existsSync(tempRoot)) {
      fs.mkdirSync(tempRoot);
    }
    return tempRoot;
  }

  function saveBase64Asset(base64Data, assetName) {
    var fs = window.__fs;
    var tempRoot = ensureTempImportRoot();
    var filePath = joinPath(tempRoot, assetName);
    fs.writeFileSync(filePath, base64Data, 'base64');
    return tempRoot;
  }

  function importLottieAssetsFromPath(assets, jsonPath) {
    var normalizedJsonPath = normalizePickedPath(jsonPath);
    if (!assets) {
      return Promise.resolve();
    }
    assets.filter(function (asset) { return asset.id && asset.w; }).forEach(function (asset) {
      var assetId = random(10);
      var animationPath;
      var assetName;
      if (!asset.e) {
        animationPath = dirname(normalizedJsonPath) + getSeparator();
        assetName = (asset.u || '') + asset.p;
      } else {
        var data = asset.p;
        var prefix = data.substr(0, data.indexOf(','));
        var extension = prefix.substr(prefix.indexOf('/') + 1, prefix.indexOf(';') - prefix.indexOf('/') - 1);
        var base64Data = data.substr(data.indexOf(',') + 1);
        assetName = assetId + '.' + extension;
        animationPath = saveBase64Asset(base64Data, assetName) + getSeparator();
      }
      sendCommand('importFile', [encodeURIComponentSafe(animationPath), encodeURIComponentSafe(assetName), assetId]);
      asset.__sourceId = assetId;
    });
    return Promise.resolve();
  }

  function importLottieAssetsFromUrl(assets, jsonUrl) {
    if (!assets) {
      return Promise.resolve();
    }
    var fs = window.__fs;
    var tempRoot = ensureTempImportRoot();
    return Promise.all(assets.filter(function (asset) { return asset.id && asset.w; }).map(function (asset) {
      return new Promise(function (resolve, reject) {
        var assetId = random(10);
        var animationPath = jsonUrl.substr(0, jsonUrl.lastIndexOf('/') + 1);
        var assetName;
        if (asset.e) {
          var data = asset.p;
          var prefix = data.substr(0, data.indexOf(','));
          var extension = prefix.substr(prefix.indexOf('/') + 1, prefix.indexOf(';') - prefix.indexOf('/') - 1);
          var base64Data = data.substr(data.indexOf(',') + 1);
          assetName = assetId + '.' + extension;
          saveBase64Asset(base64Data, assetName);
          sendCommand('importFile', [encodeURIComponentSafe(tempRoot), encodeURIComponentSafe(assetName), assetId]);
          asset.__sourceId = assetId;
          resolve();
          return;
        }
        assetName = asset.p;
        fetch(animationPath + asset.u + asset.p).then(function (response) {
          return response.arrayBuffer();
        }).then(function (buffer) {
          var localPath = joinPath(tempRoot, assetName);
          fs.writeFileSync(localPath, new Uint8Array(buffer));
          sendCommand('importFile', [encodeURIComponentSafe(tempRoot), encodeURIComponentSafe(assetName), assetId]);
          asset.__sourceId = assetId;
          resolve();
        }).catch(reject);
      });
    }));
  }

  var updateListeners = [];
  var endListeners = [];
  var failedListeners = [];
  var hasEnded = false;
  var currentConversionId = '';

  function notifyUpdate(pendingCommands) {
    updateListeners.forEach(function (listener) {
      listener({ state: 'processing', pendingCommands: pendingCommands });
    });
  }

  function consumeBufferedGradientAlerts() {
    var alerts = gradientAlertBuffer.slice();
    gradientAlertBuffer.length = 0;
    return alerts;
  }

  function mergeUniqueAlerts(baseAlerts, extraAlerts) {
    var merged = (baseAlerts || []).slice();
    var seen = {};
    merged.forEach(function (alert) {
      seen[JSON.stringify(alert || {})] = true;
    });
    (extraAlerts || []).forEach(function (alert) {
      var key = JSON.stringify(alert || {});
      if (!seen[key]) {
        seen[key] = true;
        merged.push(alert);
      }
    });
    return merged;
  }

  function collectFinalAlerts() {
    var alerts = mergeUniqueAlerts(getAlerts(), consumeBufferedGradientAlerts());
    return evalScript('$.__bodymovin.JSON.stringify($.__bodymovin.bm_lottieImporter.consumeGradientImportAlerts())').then(function (result) {
      try {
        var parsed = result ? JSON.parse(result) : [];
        if (parsed && parsed.length) {
          alerts = mergeUniqueAlerts(alerts, parsed);
        }
      } catch (error) {
      }
      return alerts;
    }).catch(function () {
      return alerts;
    });
  }

  function notifyEnd() {
    if (hasEnded) {
      collectFinalAlerts().then(function (alerts) {
        endListeners.forEach(function (listener) {
          listener({ state: 'ended', alerts: alerts });
        });
      });
    }
  }

  function notifyFailed(error) {
    return collectFinalAlerts().then(function (alerts) {
      failedListeners.forEach(function (listener) {
        listener({ state: 'failed', message: error && error.message ? error.message : 'There has been an error', alerts: alerts });
      });
      return alerts;
    });
  }

  function registerHandlers(localOnUpdate, localOnEnd, localOnFailed) {
    registerUpdate(notifyUpdate);
    registerEnd(notifyEnd);
    updateListeners.push(localOnUpdate);
    endListeners.push(localOnEnd);
    failedListeners.push(localOnFailed);
  }

  function resetImportState() {
    hasEnded = false;
    updateListeners.length = 0;
    endListeners.length = 0;
    failedListeners.length = 0;
    currentConversionId = '';
    gradientAlertBuffer.length = 0;
    resetAlerts();
    clearCommands();
  }

  function processLayerExtraProps(layerData, layerId) {
    if (layerData.ip - layerData.st !== 0) {
      sendCommand('setLayerInPoint', [layerId, layerData.ip - layerData.st]);
    }
    if (layerData.st !== 0) {
      sendCommand('setLayerStartTime', [layerId, layerData.st]);
    }
    if (layerData.sr !== 1) {
      sendCommand('setLayerStretch', [layerId, layerData.sr * 100]);
    }
    if (layerData.nm) {
      sendCommand('setLayerName', [layerId, encodeURIComponentSafe(layerData.nm)]);
    }
    if (layerData.hd === true) {
      sendCommand('setElementAsDisabled', [layerId]);
    }
    sendCommand('setLayerOutPoint', [layerId, layerData.op]);
  }

  function createSolid(layerData, compId) {
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('createSolid', [hexToRgbAsNormalizedArray(layerData.sc), layerData.nm, layerData.sw, layerData.sh, layerData.op - layerData.ip, layerId, compId]);
    processLayerExtraProps(layerData, layerId);
    processTransform(layerData.ks, layerId);
    processMasks(layerData.masksProperties, layerId);
  }

  function createImageLayer(layerData, compId, assets) {
    var imageSourceData = assets.find(function (asset) { return asset.id === layerData.refId; });
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('addImageLayer', [imageSourceData.__sourceId, compId, layerId]);
    processLayerExtraProps(layerData, layerId);
    processTransform(layerData.ks, layerId);
    processMasks(layerData.masksProperties, layerId);
  }

  function createNull(layerData, compId) {
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('createNull', [layerData.op - layerData.ip, layerId, compId]);
    processLayerExtraProps(layerData, layerId);
    processTransform(layerData.ks, layerId);
  }

  function createShapeLayer(layerData, compId) {
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('createShapeLayer', [layerId, compId]);
    processLayerExtraProps(layerData, layerId);
    processShape(layerData, layerId);
    processTransform(layerData.ks, layerId);
    processMasks(layerData.masksProperties, layerId);
  }

  function createTextLayer(layerData, compId) {
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('createTextLayer', [layerId, compId]);
    processLayerExtraProps(layerData, layerId);
    processText(layerData.t, layerId);
    processTransform(layerData.ks, layerId);
    processMasks(layerData.masksProperties, layerId);
    addAlert({ type: 'message', message: 'Text layers are not fully supported' });
  }

  function createComp(name, width, height, duration, compId) {
    sendCommand('createComp', [name, width, height, duration, compId]);
  }

  function setCompWorkArea(inPoint, outPoint, compId) {
    sendCommand('setCompWorkArea', [inPoint, outPoint, compId]);
  }

  function createCompositionLayer(layerData, parentCompId, assets) {
    var compositionSourceData = assets.find(function (asset) { return asset.id === layerData.refId; });
    if (!compositionSourceData.__created) {
      compositionSourceData.__created = true;
      var sourceCompId = random(10);
      compositionSourceData.__sourceId = sourceCompId;
      createComp(layerData.nm, layerData.w, layerData.h, 9999, sourceCompId);
      pushComp(layerData.nm);
      iterateLayers(compositionSourceData.layers, sourceCompId, assets);
      popComp();
    }
    var layerId = random(10);
    layerData.__importId = layerId;
    sendCommand('addComposition', [compositionSourceData.__sourceId, parentCompId, layerId]);
    processLayerExtraProps(layerData, layerId);
    processTransform(layerData.ks, layerId);
    processMasks(layerData.masksProperties, layerId);
  }

  function createLayer(layerData, compId, assets) {
    setLayer(layerData.nm);
    switch (layerData.ty) {
      case 0:
        createCompositionLayer(layerData, compId, assets);
        break;
      case 1:
        createSolid(layerData, compId);
        break;
      case 2:
        createImageLayer(layerData, compId, assets);
        break;
      case 3:
        createNull(layerData, compId);
        break;
      case 4:
        createShapeLayer(layerData, compId);
        break;
      case 5:
        createTextLayer(layerData, compId);
        break;
      default:
        break;
    }
  }

  function findLayerByIndexProperty(layers, index) {
    return layers.find(function (layer) { return layer.ind === index; });
  }

  function iterateLayers(layers, compId, assets) {
    layers.slice().reverse().forEach(function (layer) {
      createLayer(layer, compId, assets);
    });
    layers.forEach(function (layer) {
      if ('parent' in layer) {
        var parentLayer = findLayerByIndexProperty(layers, layer.parent);
        if (parentLayer) {
          sendCommand('setLayerParent', [layer.__importId, parentLayer.__importId]);
        }
      }
      if ('tt' in layer) {
        sendCommand('setTrackMatte', [layer.__importId, layer.tt]);
      }
    });
  }

  function addFootageToMainFolder(assets) {
    var footageIds = (assets || []).filter(function (asset) {
      return asset.id && asset.w && asset.__sourceId;
    }).map(function (asset) {
      return asset.__sourceId;
    });
    if (footageIds.length) {
      sendCommand('addFootageToMainFolder', [footageIds]);
    }
  }

  function convert(lottieData) {
    setFrameRate(lottieData.fr);
    sendCommand('setFrameRate', [lottieData.fr]);
    pushComp(lottieData.nm || 'Main Comp');
    sendCommand('createFolder', [lottieData.nm || 'Imported Lottie Animation']);
    var mainCompId = random(10);
    addFootageToMainFolder(lottieData.assets);
    createComp(lottieData.nm, lottieData.w, lottieData.h, lottieData.op, mainCompId);
    setCompWorkArea(lottieData.ip / lottieData.fr, lottieData.op / lottieData.fr, mainCompId);
    iterateLayers(lottieData.layers, mainCompId, lottieData.assets || []);
  }

  function loadAnimationDataFromUrl(path) {
    return fetch(path, {
      method: 'get'
    }).then(function (response) {
      return response.arrayBuffer();
    }).then(function (arrayBuffer) {
      var bytes = Buffer.from(arrayBuffer);
      if (hasGzipMagic(bytes)) {
        return normalizeAnimationData(decodeBufferToJson(window.__zlib.gunzipSync(bytes)));
      }
      return normalizeAnimationData(decodeBufferToJson(bytes));
    });
  }

  function convertFromPath(path, localOnUpdate, localOnEnd, localOnFailed) {
    var localConversionId = random(10);
    resetImportState();
    currentConversionId = localConversionId;
    registerHandlers(localOnUpdate, localOnEnd, localOnFailed);
    sendCommand('reset', []);
    return loadAnimationDataFromPath(path).then(function (lottieData) {
      return importLottieAssetsFromPath(lottieData.assets, path).then(function () {
        convert(lottieData);
        hasEnded = true;
      });
    }).catch(function (err) {
      if (currentConversionId === localConversionId) {
        return notifyFailed(err).then(function () {
          resetImportState();
          throw err;
        });
      }
      throw err;
    });
  }

  function convertFromUrl(path, localOnUpdate, localOnEnd, localOnFailed) {
    var localConversionId = random(10);
    resetImportState();
    currentConversionId = localConversionId;
    registerHandlers(localOnUpdate, localOnEnd, localOnFailed);
    sendCommand('reset', []);
    return loadAnimationDataFromUrl(path).then(function (lottieData) {
      return importLottieAssetsFromUrl(lottieData.assets, path).then(function () {
        convert(lottieData);
        hasEnded = true;
      });
    }).catch(function (err) {
      if (currentConversionId === localConversionId) {
        return notifyFailed(err).then(function () {
          resetImportState();
          throw err;
        });
      }
      throw err;
    });
  }

  function cancelImport() {
    resetImportState();
  }

  function browseFile(path) {
    return new Promise(function (resolve, reject) {
      function onUri(ev) {
        removeListeners();
        resolve(ev.data);
      }
      function onCancel() {
        removeListeners();
        reject(new Error('File selection cancelled'));
      }
      function removeListeners() {
        getCSInterface().removeEventListener('bm:file:uri', onUri);
        getCSInterface().removeEventListener('bm:file:cancel', onCancel);
      }
      getCSInterface().addEventListener('bm:file:uri', onUri);
      getCSInterface().addEventListener('bm:file:cancel', onCancel);
      ensureExtensionLoader().then(function () {
        var safePath = path ? String(path).replace(/\\/g, '\\\\') : '';
        getCSInterface().evalScript('$.__bodymovin.bm_main.browseFile("' + safePath + '")');
      });
    });
  }

  function renderAlerts(container, alerts) {
    container.innerHTML = '';
    if (!alerts || !alerts.length) {
      return;
    }
    var title = createNode('div', 'tg-native-import__title', 'Alerts');
    container.appendChild(title);
    alerts.forEach(function (alert) {
      var item = createNode('div', 'tg-native-import__alert');
      item.appendChild(createNode('div', 'tg-native-import__alert-title', alert.message || 'Alert'));
      if (alert.layer) {
        item.appendChild(createNode('div', '', 'Layer: ' + alert.layer));
      }
      if (alert.comp) {
        item.appendChild(createNode('div', '', 'Composition: ' + alert.comp));
      }
      if (alert.type === 'gradient' && alert.colorData) {
        var pre = createNode('div', 'tg-native-import__mono');
        pre.textContent = JSON.stringify(alert.colorData, null, 2);
        item.appendChild(pre);
      }
      container.appendChild(item);
    });
  }

  function mount(host) {
    injectStyles();
    currentHost = host;
    host.innerHTML = '';

    var state = {
      mode: 'idle',
      pendingCommands: 0,
      alerts: [],
      errorMessage: '',
      url: 'https://'
    };

    var root = createNode('div', 'tg-native-import');
    var header = createNode('div', 'tg-native-import__header');
    var body = createNode('div', 'tg-native-import__body');
    var separator = createNode('div', 'tg-native-import__separator');
    var content = createNode('div', '');
    var alertsContainer = createNode('div', 'tg-native-import__alerts');
    var urlInput = document.createElement('input');
    var localButton;
    var urlButton;
    var cancelButton;

    function navigateToRoute(route) {
      if (window.__tgStore && window.__tgStore.dispatch) {
        window.__tgStore.dispatch({ type: 'CHANGE_VIEW', route: route });
      }
    }

    function goToComps() {
      navigateToRoute(ROUTE_COMPS);
    }

    function rerender() {
      var tabs = createNode('div', 'tg-native-import__tabs');
      var controls = createNode('div', 'tg-native-import__controls');
      header.innerHTML = '';
      tabs.appendChild(createTab('Render', false, goToComps));
      tabs.appendChild(createTab('Import Lottie Animation', true, function () {
        navigateToRoute(ROUTE_IMPORT);
      }));
      header.appendChild(tabs);
      if (state.mode === 'processing' || state.mode === 'loading') {
        cancelButton = createButton('Cancel Import', 'tg-native-import__button tg-native-import__button--green', function () {
          activeToken = '';
          cancelImport();
          state.mode = 'idle';
          state.pendingCommands = 0;
          state.errorMessage = '';
          rerender();
        });
        controls.appendChild(cancelButton);
      } else {
        localButton = createButton('Import Local File', 'tg-native-import__button tg-native-import__button--green', function () {
          var token = random(12);
          activeToken = token;
          state.alerts = [];
          state.errorMessage = '';
          browseFile('').then(function (path) {
            if (activeToken !== token) {
              return;
            }
            state.mode = 'processing';
            rerender();
            return convertFromPath(path, function (update) {
              if (activeToken !== token) {
                return;
              }
              state.mode = update.state;
              state.pendingCommands = update.pendingCommands || 0;
              rerender();
            }, function (endData) {
              if (activeToken !== token) {
                return;
              }
              state.mode = endData.state;
              state.pendingCommands = 0;
              state.alerts = endData.alerts || [];
              rerender();
            }, function (error) {
              if (activeToken !== token) {
                return;
              }
              state.mode = 'failed';
              state.alerts = error && error.alerts ? error.alerts : [];
              state.errorMessage = error && error.message ? error.message : 'Import failed';
              rerender();
            });
          }).catch(function (error) {
            if (activeToken !== token) {
              return;
            }
            if (error && error.message === 'File selection cancelled') {
              state.mode = 'idle';
            } else {
              state.mode = 'failed';
              state.errorMessage = error && error.message ? error.message : 'Import failed';
            }
            rerender();
          });
        });
        controls.appendChild(localButton);

        urlInput.className = 'tg-native-import__input';
        urlInput.value = state.url;
        urlInput.placeholder = 'https://';
        urlInput.oninput = function () {
          state.url = urlInput.value;
        };
        controls.appendChild(urlInput);

        urlButton = createButton('Import From Url', 'tg-native-import__button tg-native-import__button--green', function () {
          var token = random(12);
          activeToken = token;
          state.mode = 'loading';
          state.alerts = [];
          state.errorMessage = '';
          rerender();
          ensureExtensionLoader().then(function () {
            return convertFromUrl(state.url, function (update) {
              if (activeToken !== token) {
                return;
              }
              state.mode = update.state;
              state.pendingCommands = update.pendingCommands || 0;
              rerender();
            }, function (endData) {
              if (activeToken !== token) {
                return;
              }
              state.mode = endData.state;
              state.pendingCommands = 0;
              state.alerts = endData.alerts || [];
              rerender();
            }, function (error) {
              if (activeToken !== token) {
                return;
              }
              state.mode = 'failed';
              state.alerts = error && error.alerts ? error.alerts : [];
              state.errorMessage = error && error.message ? error.message : 'Import failed';
              rerender();
            });
          }).catch(function (error) {
            if (activeToken !== token) {
              return;
            }
            state.mode = 'failed';
            state.errorMessage = error && error.message ? error.message : 'Import failed';
            rerender();
          });
        });
        controls.appendChild(urlButton);
      }
      header.appendChild(controls);

      content.innerHTML = '';
      alertsContainer.innerHTML = '';

      if (state.mode === 'idle') {
        content.appendChild(createNode('div', 'tg-native-import__title', 'Import Lottie / TGS'));
        content.appendChild(createNode('div', 'tg-native-import__card', 'To import a Lottie JSON or Telegram TGS file choose one of the two options above.'));
        var note = createNode('div', 'tg-native-import__muted');
        note.innerHTML = 'This is the native Lottie/TGS importer inside the TG plugin.<br/>If something is missing in the import, open an issue at <a class="tg-native-import__link" href="https://github.com/airbnb/lottie-web/issues">Lottie on github</a>.';
        content.appendChild(note);
      } else if (state.mode === 'loading') {
        content.appendChild(createNode('div', 'tg-native-import__title', 'Loading File'));
        content.appendChild(createNode('div', 'tg-native-import__card', 'Preparing import…'));
      } else if (state.mode === 'processing') {
        content.appendChild(createNode('div', 'tg-native-import__title', 'Importing'));
        var pending = createNode('div', 'tg-native-import__card tg-native-import__pending');
        pending.innerHTML = 'Pending Commands: ' + state.pendingCommands + '<br/>Estimated remaining time: ' + Math.ceil(state.pendingCommands * 50 / 1000) + ' seconds';
        content.appendChild(pending);
      } else if (state.mode === 'ended') {
        content.appendChild(createNode('div', 'tg-native-import__title', 'Import Finished'));
        if (!state.alerts.length) {
          content.appendChild(createNode('div', 'tg-native-import__card', 'Import completed successfully.'));
        }
        renderAlerts(alertsContainer, state.alerts);
      } else if (state.mode === 'failed') {
        content.appendChild(createNode('div', 'tg-native-import__title', 'Import Failed'));
        content.appendChild(createNode('div', 'tg-native-import__card', state.errorMessage || 'Import failed.'));
        renderAlerts(alertsContainer, state.alerts);
      }
    }

    body.appendChild(content);
    body.appendChild(alertsContainer);
    root.appendChild(header);
    root.appendChild(separator);
    root.appendChild(body);
    host.appendChild(root);
    ensureExtensionLoader();
    rerender();

    currentUnmount = function () {
      activeToken = '';
      cancelImport();
      host.innerHTML = '';
    };
  }

  function unmount() {
    if (currentUnmount) {
      currentUnmount();
      currentUnmount = null;
    }
    currentHost = null;
  }

  function syncMount() {
    var host = document.getElementById('tg-native-import-root');
    if (host) {
      if (currentHost !== host) {
        unmount();
        mount(host);
      }
    } else if (currentHost) {
      unmount();
    }
  }

  window.__tgNativeImportApi = {
    prime: ensureExtensionLoader,
    browseFile: browseFile,
    importFromPath: convertFromPath,
    importFromUrl: convertFromUrl,
    cancelImport: cancelImport
  };
}());
