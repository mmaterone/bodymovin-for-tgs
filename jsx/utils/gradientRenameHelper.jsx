/*jslint vars: true , plusplus: true, devel: true, nomen: true, regexp: true, indent: 4, maxerr: 50 */
/*global app, CompItem, PropertyType*/

$.__bodymovin.bm_gradientRenameHelper = (function () {
    'use strict';
    var ob = {};

    /**
     * Переименовывает все градиенты в композиции и всех вложенных композициях
     * @param {CompItem} comp - Композиция для обработки
     */
    function renameGradientsInComp(comp) {
        if (!comp || !(comp instanceof CompItem)) {
            return;
        }

        var allGrad = [];
        var processedComps = [];
        allGrad = getGradsFromCompRecursive(comp, allGrad, processedComps);

        var arr = [];
        var i, len = allGrad.length;
        for (i = 0; i < len; i += 1) {
            var randVal = randomNaming(arr);
            var newName = "Gradient_" + randVal;
            arr.push(randVal);
            allGrad[i].name = newName;
        }
    }

    /**
     * Рекурсивно получает все градиенты из композиции и вложенных композиций
     * @param {CompItem} comp - Композиция для обработки
     * @param {Array} arr - Массив для накопления градиентов
     * @param {Array} processedComps - Массив обработанных композиций (для предотвращения циклов)
     * @returns {Array} Массив градиентов
     */
    function getGradsFromCompRecursive(comp, arr, processedComps) {
        if (!comp || !(comp instanceof CompItem)) {
            return arr;
        }

        // Проверка на циклические ссылки
        var i, len = processedComps.length;
        for (i = 0; i < len; i += 1) {
            if (processedComps[i] === comp) {
                return arr;
            }
        }
        processedComps.push(comp);
        
        // Получаем градиенты из текущей композиции
        var j, jLen = comp.numLayers;
        for (j = 1; j <= jLen; j += 1) {
            var layer = comp.layer(j);
            arr = findProperties_gradients(layer, arr);
            
            // Если слой - вложенная композиция, обрабатываем её рекурсивно
            if (layer.source && layer.source instanceof CompItem) {
                arr = getGradsFromCompRecursive(layer.source, arr, processedComps);
            }
        }
        return arr;
    }

    /**
     * Находит все свойства градиентов в группе свойств
     * @param {PropertyGroup} propGroup - Группа свойств
     * @param {Array} getClrsArr - Массив для накопления градиентов
     * @returns {Array} Массив градиентов
     */
    function findProperties_gradients(propGroup, getClrsArr) {
        if (!propGroup) {
            return getClrsArr;
        }

        var propIter, numProps = propGroup.numProperties;
        for (propIter = 1; propIter <= numProps; propIter += 1) {
            var curProp = propGroup.property(propIter);

            if (curProp.matchName === "ADBE Vector Graphic - G-Fill" || 
                curProp.matchName === "ADBE Vector Graphic - G-Stroke") {
                getClrsArr.push(curProp);
            }

            if (
                curProp.propertyType === PropertyType.INDEXED_GROUP ||
                curProp.propertyType === PropertyType.NAMED_GROUP
            ) {
                findProperties_gradients(curProp, getClrsArr);
            }
        }
        return getClrsArr;
    }

    /**
     * Генерирует случайное уникальное имя
     * @param {Array} arr - Массив существующих имен для проверки уникальности
     * @returns {string} Случайная строка из 10 символов
     */
    function randomNaming(arr) {
        var text = "";
        var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        var i;

        for (i = 0; i < 10; i += 1) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }

        if (indexOf(arr, text) === -1) {
            return text;
        } else {
            return randomNaming(arr);
        }
    }

    /**
     * Поиск индекса элемента в массиве
     * @param {Array} arr - Массив для поиска
     * @param {*} val - Значение для поиска
     * @returns {number} Индекс элемента или -1 если не найдено
     */
    function indexOf(arr, val) {
        var i, len = arr.length;
        for (i = 0; i < len; i += 1) {
            if (arr[i] === val) {
                return i;
            }
        }
        return -1;
    }

    ob.renameGradientsInComp = renameGradientsInComp;
    
    return ob;
}());

