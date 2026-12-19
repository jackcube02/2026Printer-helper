function showModel(box) {
    const T = THREE;
    const { RoundedBoxGeometry, OrbitControls } = T;
    const scene = new T.Scene();
    let model;
    const models = new Map();
    const cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.01, 10);
    const r = new T.WebGLRenderer({ alpha: true, antialias: true });
    box.replaceChildren(r.domElement);
    const body = 0x323336,
        edge = 0x212225,
        dark = 0x111215,
        black = 0x08090a,
        top = 0x393a3c;
    function mesh(g, c, x, y, z, name = 'Housing') {
        let m = new T.Mesh(
            g,
            c.isMaterial
                ? c
                : new T.MeshStandardMaterial({ color: c, roughness: 0.66 }),
        );
        m.position.set(x, y, z);
        m.name = name;
        model.add(m);
        return m;
    }
    function b(x, y, z, w, h, d, c = body, a = 1, n) {
        return mesh(
            a
                ? new RoundedBoxGeometry(w, h, d, a > 3 ? 4 : 2, a)
                : new T.BoxGeometry(w, h, d),
            c,
            x,
            y,
            z,
            n,
        );
    }
    function disc(x, y, z, a, c) {
        let m = mesh(new T.CylinderGeometry(a, a, 1, 48), c, x, y, z, 'Key');
        m.rotation.x = Math.PI / 2;
        return m;
    }
    function decal(x, y, z, w, h, draw, k = 8) {
        let cv = document.createElement('canvas');
        cv.width = w * k;
        cv.height = h * k;
        let ctx = cv.getContext('2d');
        ctx.scale(k, k);
        draw(ctx);
        let map = new T.CanvasTexture(cv);
        map.colorSpace = T.SRGBColorSpace;
        map.anisotropy = 8;
        return mesh(
            new T.PlaneGeometry(w, h),
            new T.MeshBasicMaterial({
                map,
                transparent: true,
                depthWrite: false,
            }),
            x,
            y,
            z,
            'Marking',
        );
    }
    function screen(x, y, z, width, height, lcd = false){
        return decal(x, y, z, width, height, c => {
            const light = c.createLinearGradient(0, 0, width * 0.6, height);
            light.addColorStop(0, lcd ? '#638697' : '#101419');
            light.addColorStop(0.45, lcd ? '#a1c4ce' : '#2c333d');
            light.addColorStop(0.46, lcd ? '#9abdc8' : '#222933');
            light.addColorStop(1, lcd ? '#7297a5' : '#0e1015');
            c.fillStyle = light;
            c.fillRect(0, 0, width, height);
        }, 4);
    }

    function makeEpson(){
        b(0, 6, 0, 487, 11, 347, dark, 5);
        b(0, 100, -26, 498, 186, 304, body, 9);
        b(-222, 100, 145, 54, 186, 70, body, 7);
        b(126, 36, 144, 71, 60, 71, body, 5);
        b(-118, 36, 144, 162, 60, 71, body, 5);
        b(-19, 124, 136, 354, 134, 23, black, 4);
        b(-19, 63, 151, 353, 6, 53, dark, 2);
        for (let i = 0; i < 3; i++) b(-19, 73 + i * 6, 151, 333, 2, 12, edge, 0.6);
        for (let i = -4; i <= 4; i++) b(-18 + i * 34, 76, 157, 11, 9, 7, dark, 2);
        b(-28, 24, 168, 237, 34, 39, body, 5, 'Paper cassette');
        b(-28, 36, 187, 89, 14, 3, edge, 1.5);
        b(-28, 39, 189, 82, 6, 1, dark, 0.4);
        b(-28, 51, 166, 238, 18, 43, body, 3, 'Output tray');
        b(-28, 60, 165, 179, 1, 36, edge, 0.4);
        b(0, 194, 0, 491, 5, 352, black, 2);
        b(0, 218, 0, 498, 46, 360, top, 7, 'Scanner');
        b(-20, 202, 179, 351, 14, 3, edge, 1.5);
        b(-20, 197, 180, 348, 4, 2, dark, 0.8);
        b(-158, 241, 0, 175, 4, 349, top, 2);
        b(85, 241, -2, 309, 3, 328, dark, 1);
        b(84, 242, -154, 313, 6, 23, body, 3);
        b(84, 242, 154, 313, 6, 23, body, 3);
        b(233, 242, 0, 15, 6, 309, body, 3);
        b(30, 245, 0, 203, 7, 282, top, 3);
        let ramp = b(174, 246, 0, 98, 3, 266, edge, 1.4);
        ramp.rotation.z = 0.081;
        b(68, 249, 0, 12, 2, 99, edge, 0.8);
        b(62, 250, 0, 2, 3, 159, body, 1);
        for (let i of [-1, 1]) b(-54, 249, i * 122, 34, 6, 6, edge, 2);
        b(0, 240, -171, 390, 4, 7, dark, 2);
        b(-20, 142, 165, 350, 100, 36, dark, 4);
        b(-20, 143, 181, 347, 96, 8, body, 2, 'Control panel');
        b(-28, 143, 185, 85, 56, 3, edge, 1);
        b(-28, 143, 187, 76, 50, 2, black, 1);
        screen(-28, 143, 188.1, 54, 40);

        for(const x of [-141, -96, 40]){
            disc(x, 143, 185.5, 7.3, dark);
            disc(x, 143, 186.1, 6.9, top);
        }

        disc(-141, 143, 186.7, 8.2, 0xe1e2e4);
        disc(-141, 143, 187, 7, top);

        b(203, 99, 156, 92, 192, 67, edge, 6);
        b(203, 72, 161, 91, 136, 63, 0x292a2d, 4, 'Ink tank');
        b(203, 167, 161, 91, 53, 63, body, 4, 'Ink tank cover');
        for(const [x, w, c, h] of [
            [180, 22, 0x38393b, 42],
            [201, 11, 0x315868, 40],
            [216, 11, 0x633e53, 37],
            [231, 11, 0x786643, 43]
        ]){
            b(x, 41, 192.6, w, 53, 2, dark, 1);
            b(x, 41, 193.6, w - 2, 50, 1, 0x5b5b5b, 0.5);
            b(x, 16 + h / 2, 194.2, w - 2, h, 1, c, 0.4);
        }
        for (let i of [-1, 1]) {
            for (let j = 0; j < 15; j++)
                b(i * 249, 135, -138 + j * 5, 0.7, 48, 2.6, dark, 0.3);
            b(i * 249, 45, -20, 0.9, 13, 77, edge, 0.4);
            b(i * 249, 103, 115, 0.4, 166, 1, edge, 0.2);
        }
        b(0, 104, -179, 374, 155, 6, dark, 3);
        b(0, 104, -183, 369, 150, 5, body, 2);
        b(0, 158, -186, 90, 15, 3, edge, 1);
        for (let i = -3; i <= 3; i++) b(0, 89 + 8 * i, -186, 320, 2, 2, edge, 0.8);
        for (let x of [-211, 211]) b(x, 55, -179, 31, 40, 4, dark, 2);
    }

    function makeCanon(){
        const white = 0xe2e1dd;
        const trim = 0xd1d1ce;
        const seam = 0x515157;
        const tray = 0x232429;
        const ink = 0x121317;

        for(const x of [-203, 203]){
            for(const z of [-191, 191]){
                b(x, 17, z, 28, 27, 29, seam, 4);
                b(x, 8, z, 35, 16, 34, ink, 7);
            }
        }

        b(0, 40, 0, 517, 27, 492, trim, 10);
        b(0, 206, -2, 508, 310, 482, seam, 6);
        b(0, 126, 0, 520, 144, 496, white, 9, 'Cabinet');

        for(const y of [314, 239]){
            b(0, y, -10, 520, 73, 476, white, 5);
            b(0, y, 236, 517, 73, 23, white, 4);
            b(0, y + 17, 248, 96, 37, 2, seam, 1);
            b(0, y + 14, 249, 92, 30, 2, 0xacacab, 1);
            b(0, y + 30, 251, 89, 9, 6, trim, 2);
        }

        b(-64, 314, 248, 2, 71, 1, seam, 0);
        b(0, 471, 0, 520, 236, 496, white, 9, 'Front door');
        for(const side of [-1, 1]){
            const x = side * 260;
            b(x, 475, -4, 2, 204, 415, seam, 1);
            b(x + side, 475, -4, 3, 201, 412, white, 1);
            b(x + 3 * side, 537, 138, 3, 20, 95, seam, 1);

            for(let i = 0; i < 10; i++){
                b(x + 3 * side, 396 + i * 5, -137, 2, 2, 86, 0x8a8a88, 0);
            }

            for(const y of [240, 314]){
                b(x, y, 145, 3, 24, 84, 0x888888, 1);
                b(x + side, y + 6, 145, 4, 11, 80, trim, 1);
            }
        }

        b(-272, 359, -80, 27, 82, 171, trim, 4);
        b(-272, 401, -80, 21, 3, 162, tray, 1);

        b(0, 683, -159, 516, 213, 175, white, 7);
        b(-64, 687, -68, 385, 203, 15, tray, 3);
        b(191, 687, 85, 138, 211, 326, white, 8);
        b(122, 693, 75, 9, 182, 306, ink, 3);
        b(-66, 591, 85, 382, 20, 327, ink, 6);
        b(-67, 608, 73, 379, 12, 316, tray, 4).rotation.x = 0.078;
        b(-65, 652, -52, 344, 24, 25, ink, 3);
        b(82, 730, 59, 75, 10, 230, tray, 3);
        for(let i = 0; i < 12; i++){
            b(-215 + 27 * i, 649, -37, 15, 12, 6, seam, 1);
        }

        b(0, 814, 0, 514, 52, 490, white, 7);
        b(0, 841, 0, 501, 5, 475, tray, 2);
        b(0, 855, 0, 511, 23, 487, white, 6);
        b(-168, 904, 0, 176, 94, 461, white, 12);
        b(83, 872, 0, 333, 14, 392, trim, 5);
        b(63, 890, 0, 300, 15, 321, tray, 4).rotation.z = 0.105;
        b(-33, 923, 0, 112, 39, 338, ink, 7);
        b(66, 942, 0, 295, 10, 339, tray, 3).rotation.z = 0.17;

        for(const side of [-1, 1]){
            b(33, 944, side * 132, 175, 17, 10, ink, 2).rotation.z = 0.17;
            b(74, 888, side * 192, 331, 21, 11, white, 4).rotation.z = 0.08;
        }

        for(let i = 0; i < 3; i++){
            b(-201, 809 + i * 5, 245, 17, 2, 1, ink, 0);
        }

        b(47, 801, 252, 96, 31, 64, tray, 5);
        const panel = new T.Group();
        panel.position.set(47, 810, 293);
        panel.rotation.x = -0.47;
        model.add(panel);
        panel.add(b(0, 0, 0, 240, 116, 18, white, 8));
        panel.add(b(0, 3, 9, 224, 94, 4, ink, 2));
        panel.add(b(0, -48, 9, 146, 4, 2, tray, 1));
        panel.add(b(49, -48, 11, 9, 2, 1, 0x00b680, 0));
        panel.add(screen(0, 3, 11.2, 210, 84));
    }

    function makeHP(){
        function plastic(color, roughness){
            const material = new T.MeshStandardMaterial({ color, roughness });

            material.onBeforeCompile = shader => {
                shader.fragmentShader = shader.fragmentShader.replace(
                    '#include <opaque_fragment>',
                    `
                    vec3 hpPoint = -vViewPosition;
                    vec3 hpLocal = transpose(mat3(viewMatrix)) * (hpPoint + viewMatrix[3].xyz * -1.0);
                    vec3 hpGrain = fract(hpLocal * vec3(4271.7, 4397.3, 4339.1));
                    hpGrain += dot(hpGrain, hpGrain.yzx + 19.19);
                    float hpNoise = fract((hpGrain.x + hpGrain.y) * hpGrain.z);
                    float hpDetail = 1.0 - smoothstep(0.0002, 0.0015, length(fwidth(hpLocal)));
                    outgoingLight *= 1.0 + (hpNoise - 0.5) * (0.04 + 0.18 * hpDetail);
                    vec3 hpRay = reflect(vec3(0., 0., -1.), normal);
                    float hpSoftbox = exp(-5.0 * pow(abs(hpRay.x + hpLocal.x * 2.0 + 0.16), 2.0));
                    outgoingLight += vec3(0.012, 0.012, 0.013) * hpSoftbox * (0.55 + hpLocal.y);
                    outgoingLight *= 0.82 + 0.18 * smoothstep(0., 0.16, hpLocal.y);
                    #include <opaque_fragment>
                    `
                );
            };

            return material;
        }

        const shell = plastic(0x303033, 0.52);
        const door = plastic(0x39393b, 0.62);
        const base = plastic(0x29292c, 0.58);
        const satin = plastic(0x424245, 0.43);
        const glass = new T.MeshStandardMaterial({color: 0x101114, roughness: 0.22});
        const gap = 0x090a0c;
        const rubber = 0x1c1c20;

        function panel(name, outline, z, depth, material, bevel = 1){
            const shape = new T.Shape();
            shape.moveTo(...outline[0]);

            for(const point of outline.slice(1)){
                if(point.length === 4) shape.quadraticCurveTo(...point);
                else shape.lineTo(...point);
            }

            shape.closePath();
            const geometry = new T.ExtrudeGeometry(shape, {
                depth,
                curveSegments: 14,
                bevelEnabled: true,
                bevelSegments: 5,
                bevelThickness: bevel,
                bevelSize: bevel
            });

            return mesh(geometry, material, 0, 0, z, name);
        }

        b(0, 153, -13, 500, 155, 374, shell, 9);
        b(0, 167, 175, 491, 181, 27, gap, 5);
        b(0, 75, -5, 490, 3, 395, gap, 1);
        b(0, 40, -16, 500, 68, 368, base, 8);
        b(0, 39, 169, 491, 68, 20, gap, 5);

        panel('Upper surround', [
            [-247, 79], [-155, 79], [-119, 225],
            [-114, 248, -91, 248], [245, 248], [245, 260],
            [-239, 260], [-247, 260, -247, 252]
        ], 174, 23, shell, 1.9);

        panel('Multipurpose tray', [
            [-149, 79], [-113, 224], [-108, 243, -90, 243],
            [238, 243], [248, 243, 248, 233], [248, 86],
            [248, 79, 241, 79]
        ], 183, 15, door, 1.8);

        panel('Status light housing', [
            [-247, 8], [-171, 8], [-156, 72], [-247, 72]
        ], 165, 32, base, 1.7);
        panel('Cassette end cap', [
            [199, 8], [247, 8], [247, 72], [214, 72]
        ], 165, 32, base, 1.7);
        panel('Recessed drawer handle', [
            [-165, 8], [-76, 8], [-74, 20], [-73, 27, -65, 27],
            [65, 27], [73, 27, 74, 20], [76, 8],
            [193, 8], [208, 72], [-150, 72]
        ], 176, 22, base, 1.8);
        b(0, 16, 186, 146, 19, 14, gap, 3);
        b(0, 23, 190, 135, 3, 14, rubber, 1);

        for(const side of [-1, 1]){
            b(side * 244, 167, 177, 12, 183, 37, shell, 5);
            b(side * 244, 40, 176, 12, 67, 38, base, 5);
            for(const z of [-156, 153]){
                b(side * 205, 4, z, 58, 8, 53, rubber, 3);
            }
        }

        b(-190, 31, 199, 6, 35, 2, gap, 1);
        b(-190, 41, 200, 3, 6, 1, new T.MeshBasicMaterial({color: 0xb2d6ff}), 0.5);

        decal(55, 186, 200, 241, 108, (c) => {
            for(let row = 0; row < 13; row++){
                for(let col = 0; col < 29; col++){
                    const x = col * 8 + (row % 2) * 4;
                    const y = row * 7.5 + 3;
                    c.globalAlpha = Math.sin(col / 29 * Math.PI) ** 2 * Math.sin((row + 1) / 15 * Math.PI);
                    c.lineWidth = 0.65;
                    c.strokeStyle = '#15151899';
                    c.beginPath();
                    c.moveTo(x, y);
                    c.lineTo(x + 3.5, y + 6);
                    c.lineTo(x + 7, y);
                    c.stroke();
                    c.strokeStyle = '#eeeeee29';
                    c.beginPath();
                    c.moveTo(x, y + 0.5);
                    c.lineTo(x + 7, y + 0.5);
                    c.stroke();
                }
            }
        }, 4);

        b(-226, 244, -10, 48, 35, 376, shell, 5);
        b(192, 244, -10, 116, 35, 376, shell, 5);
        b(-34, 244, -166, 347, 35, 68, shell, 5);
        b(0, 262, 190, 489, 3, 15, gap, 1);
        b(0, 268, 180, 495, 10, 37, shell, 4);
        b(-225, 268, -15, 45, 10, 360, shell, 3);
        b(192, 268, -15, 111, 10, 360, shell, 3);
        b(-33, 268, -163, 346, 10, 70, shell, 3);
        b(-33, 231, 14, 341, 5, 297, gap, 1);
        b(-33, 252, -126, 338, 36, 11, gap, 2);
        b(-33, 267, -113, 338, 11, 32, base, 2);
        b(-33, 259, -98, 330, 3, 5, rubber, 1);
        b(-33, 246, 21, 331, 6, 183, edge, 2).rotation.x = -0.134;
        b(-33, 261, 135, 332, 7, 60, base, 2).rotation.x = -0.09;
        b(-33, 269, 129, 325, 5, 60, satin, 2);
        b(-33, 271, 155, 87, 2, 6, dark, 1);
        for(const x of [-198, 132]){
            b(x, 252, 9, 7, 34, 305, base, 2);
            b(x, 267, 136, 4, 6, 58, rubber, 1);
        }

        function roller(x, y, z, radius, length, material){
            const cylinder = new T.CylinderGeometry(radius, radius, length, 32);
            const part = mesh(cylinder, material, x, y, z, 'Exit roller');
            part.rotation.z = Math.PI / 2;
        }

        roller(-33, 244, -86, 2, 327, 0x838385);
        for(let i = 0; i < 9; i++){
            const x = -177 + i * 36;
            roller(x, 244, -86, 6.4, 17, rubber);
            roller(x, 254, -86, 3.5, 13, i % 2 ? 0x6c6d70 : base);
            for(const dx of [-10, 10]){
                b(x + dx, 252, -94, 2.4, 12, 18, edge, 0.7);
            }
            b(x, 258, -95, 17, 1.3, 6, 0x898a8d, 0.4);
            b(x, 246.5, 11, 1.5, 3, 151, body, 0.7).rotation.x = -0.134;
        }
        for(const x of [-144, 77]){
            roller(x, 241, -61, 6.5, 33, 0x69696c);
            for(const dx of [-18, 18]) b(x + dx, 240, -62, 3, 12, 21, dark, 1);
        }

        b(190, 273, -37, 93, 3, 162, dark, 1);
        b(190, 275, -37, 90, 3, 159, base, 1);
        b(190, 283, -78, 78, 16, 32, dark, 3);
        const panelLCD = new T.Group();
        panelLCD.position.set(190, 288.5, -64);
        panelLCD.rotation.x = -0.91;
        model.add(panelLCD);
        panelLCD.add(b(0, 0, 0, 82, 38, 8, glass, 3.5));
        panelLCD.add(b(0, 0, 4, 56, 15, 1, 0x545b66, 0.4));
        panelLCD.add(screen(0, 0, 4.7, 53, 12, true));

        for(let i = 0; i < 5; i++){
            const x = 157 + i * 16.5;
            b(x, 277, -15, 15, 2, 15, gap, 1);
            b(x, 278, -15, 13, 3, 13, i === 2 ? satin : shell, 1.4);
        }

        for(const [x, color] of [[156, 0x9cbe68], [168, 0xd18848]]){
            b(x, 277, 14, 5, 1.8, 2.5, new T.MeshBasicMaterial({color}), 0.7);
        }

        for(const side of [-1, 1]){
            b(250 * side, 153, -121, 1, 92, 141, dark, 0.4);
            for(let i = 0; i < 23; i++){
                b(250.5 * side, 153, -187 + i * 6, 2, 92, 3.8, shell, 0.9);
            }
            b(250 * side, 220, -10, 0.6, 1, 351, edge, 0);
            b(250 * side, 32, -74, 1, 22, 106, dark, 0.5);
            b(250.7 * side, 37, -74, 2, 13, 100, edge, 1);
        }

        b(0, 154, -200, 377, 135, 5, gap, 2);
        b(0, 154, -203, 371, 130, 4, base, 2);
        b(0, 201, -205, 95, 16, 2, gap, 1);
        b(0, 205, -207, 89, 6, 3, body, 1);
        for(const x of [-146, 146]) roller(x, 93, -205, 5, 48, edge);
        for(let i = 0; i < 7; i++) b(0, 126 + i * 6, -205, 237, 2, 1.5, dark, 0.6);

        b(214, 141, -200, 33, 91, 3, dark, 1);
        for(const [y, w, h] of [[166, 17, 15], [135, 13, 12]]){
            b(214, y, -202, w + 3, h + 3, 3, 0x858589, 0.7);
            b(214, y, -204, w, h, 2, gap, 0.5);
        }
        b(-207, 43, -201, 45, 31, 5, dark, 2);
        for(const x of [-216, -207, -198]) b(x, 43, -204, 2, 8, 4, 0xaaa9a7, 0.5);
    }

    function makeBrother(){
        const white = new T.MeshStandardMaterial({ color: 0xd8d8d7, roughness: 0.54 });
        const cover = 0xcdcdce;
        const trim = 0xbdbec0;
        const seam = 0x747477;
        const graphite = 0x29292d;
        const recess = 0x17171b;

        function part(name, path, depth, radius, material, x, y, z){
            const shape = new T.Shape();
            shape.moveTo(...path[0]);

            for(const point of path.slice(1)){
                if(point.length === 4) shape.quadraticCurveTo(...point);
                else shape.lineTo(...point);
            }

            shape.closePath();
            const geometry = new T.ExtrudeGeometry(shape, {
                depth,
                bevelSize: radius,
                bevelThickness: radius,
                bevelSegments: 5,
                curveSegments: 12
            });

            return mesh(geometry, material, x, y, z, name);
        }

        function housing(y, height, notch, material, scale = 1){
            const outline = [
                [-196, 177], [-196, -171], [-196, -196, -170, -196]
            ];

            if(notch){
                outline.push([-56, -196], [-53, -196, -53, -192],
                    [-53, -173], [-53, -166, -46, -166],
                    [46, -166], [53, -166, 53, -173],
                    [53, -192], [53, -196, 56, -196]);
            }

            outline.push([170, -196], [196, -196, 196, -171],
                [196, 177], [196, 187, 186, 187],
                [-186, 187], [-196, 187, -196, 177]);

            const panel = part('Cassette shell', outline, height, 1.4, material, 0, y, 0);
            panel.rotation.x = -Math.PI / 2;
            panel.scale.set(scale, scale, 1);
        }

        housing(5, 24, true, cover);
        housing(29, 60, false, cover);
        housing(90.8, 1.4, false, seam, 0.993);
        housing(94, 77, false, white);
        b(0, 28, 180, 99, 2, 22, trim, 1);
        for(const x of [-152, 152]){
            for(const z of [-152, 152]) b(x, 2, z, 42, 4, 37, edge, 2);
        }

        b(0, 134, 197.5, 311, 56, 2.2, graphite, 1);
        b(0, 134, 198.6, 308, 53.5, 2, cover, 1);
        b(0, 165, 198, 107, 9, 2, seam, 1);
        b(0, 166, 198.7, 104, 6, 2, trim, 0.9);

        b(0, 195, -93, 397, 49, 190, white, 4);
        b(0, 195, 0, 280, 44, 12, black, 2);
        b(0, 173, 69, 273, 3, 144, recess, 1);
        b(0, 216, 73, 278, 4, 146, dark, 1);
        for(const side of [-1, 1]){
            b(side * 169, 193, 69, 59, 43, 147, white, 3);
            b(side * 139, 194, 70, 3, 41, 145, graphite, 1);
            b(side * 169, 207, 71, 58, 1, 144, seam, 0);
            b(side * 71, 176, 163, 6, 9, 42, white, 2).rotation.x = 0.1;
        }

        for(let i = -3; i <= 3; i++){
            const roller = mesh(new T.CylinderGeometry(5, 5, 22, 24),
                body, i * 33, 189, 11, 'Exit roller');
            roller.rotation.z = Math.PI / 2;
        }

        b(0, 173, 162, 98, 2, 48, seam, 1);
        b(0, 174, 163, 78, 3, 48, cover, 1);
        b(0, 176, 165, 72, 2, 46, white, 1).rotation.x = 0.06;
        b(-129, 194, 148, 62, 37, 20, graphite, 3).rotation.z = -0.12;

        b(0, 224, -22, 410, 29, 350, white, 5);
        b(0, 246, -22, 410, 17, 350, graphite, 3);
        b(0, 261, -22, 409, 16, 349, white, 4);
        for(const x of [-149, 149]) b(x, 249, -197, 53, 31, 13, trim, 3);

        const feeder = [
            [-201, 256], [-201, 295], [-201, 321, -176, 321],
            [-37, 321], [-19, 321, -6, 311], [39, 277],
            [50, 268, 67, 268], [196, 268], [201, 268, 201, 259],
            [201, 256], [49, 256], [49, 261], [49, 269, 40, 269],
            [-45, 269], [-54, 269, -54, 261], [-54, 256]
        ];
        part('ADF front frame', feeder, 14, 1.4, white, 0, 0, 142);
        part('ADF rear frame', feeder, 13, 1.4, white, 0, 0, -195);
        part('Feeder cover', [
            [-201, 265], [-201, 294], [-201, 320, -176, 320],
            [-49, 320], [-49, 265]
        ], 321, 1.1, white, 0, 0, -181);
        b(-202, 284, -20, 1.5, 1.6, 318, seam, 0.6);
        b(-46, 291, -20, 6, 52, 316, trim, 2);
        b(-40, 290, -20, 8, 30, 269, graphite, 2);
        b(77, 269, -20, 231, 3, 275, cover, 1);
        b(74, 271, -20, 165, 2, 202, white, 1);
        b(156, 272, -20, 1, 1, 133, trim, 0.4);

        const tray = new T.Group();
        tray.position.set(47, 296, -19);
        tray.rotation.z = 0.24;
        model.add(tray);
        tray.add(b(0, 0, 0, 179, 6, 245, white, 3));
        tray.add(b(72, 2.7, 0, 32, 2, 236, white, 1));
        tray.add(b(-37, 3.1, 0, 2, 0.5, 230, trim, 0.2));

        for(const side of [-1, 1]){
            tray.add(b(-56, 6, side * 98, 58, 6, 19, cover, 2));
            tray.add(b(-57, 14, side * 105, 57, 20, 4, white, 2));
            for(let i = 0; i < 4; i++){
                tray.add(b(-70 + i * 4, 14, side * 107, 1, 9, 1, trim, 0.4));
            }
        }

        const controls = new T.Group();
        controls.position.set(-65, 229, 181);
        controls.rotation.x = 0.145;
        model.add(controls);
        const outline = [
            [-133, 44], [-133, -20], [-133, -40, -111, -40],
            [111, -40], [133, -40, 133, -20], [133, 44]
        ];

        for(const [y, height, color] of [[-15, 14, white], [0, 11, graphite]]){
            const layer = part('Control panel', outline, height, 1, color, 0, y, 0);
            layer.rotation.x = -Math.PI / 2;
            controls.add(layer);
        }

        controls.add(b(-93, 12, 2, 66, 2, 33, black, 1));
        controls.add(b(-93, 13, 2, 55, 1, 17, 0x56636d, 0.5));
        const display = screen(-93, 13.6, 2, 51, 14, true);
        display.rotation.x = -Math.PI / 2;
        controls.add(display);

        const keys = [
            [-45, -7], [-45, 13], [-21, -8], [-21, 6],
            [-21, 20], [4, -8], [4, 14], [28, -8],
            [28, 14], [53, -8], [53, 14], [89, 2]
        ];

        for(const [x, z] of keys){
            const width = x === -21 ? 11 : 17;
            const color = x === 28 && z === 14 ? 0x95e3ab : 0x454549;
            controls.add(b(x, 12, z, width + 2, 2, 11, dark, 1));
            controls.add(b(x, 13.5, z, width, 2.8, 9, color, 1.3));
        }

        for(const side of [-1, 1]){
            const x = side * 198;
            b(x, 128, 88, 1, 66, 87, trim, 0.5);
            for(let i = 0; i < 12; i++){
                b(x + side * 0.7, 99 + i * 5, 88, 1, 2.1, 79, 0x98989a, 0.45);
            }
            for(let i = 0; i < 5; i++){
                b(x + side * 1.4, 127, 58 + i * 15, 1, 61, 2.5, cover, 0.4);
            }
            b(side * 205, 223, -26, 1, 13, 96, trim, 0.4);
            b(side * 205.5, 226, -26, 1, 5, 89, seam, 0.4);
        }

        b(0, 145, -190, 307, 114, 4, seam, 2);
        b(0, 145, -192, 302, 110, 4, cover, 2);
        b(0, 184, -194, 89, 12, 2, trim, 1);
        for(let i = 0; i < 7; i++) b(0, 108 + i * 6, -194, 206, 2, 1, seam, 0.4);
        b(-171, 132, -189, 29, 67, 3, graphite, 1);
        for(const y of [118, 145]){
            b(-171, y, -191, 16, 14, 2, seam, 1);
            b(-171, y, -193, 13, 11, 2, dark, 1);
        }
    }

    function makeL8180(){
        const shell = new T.MeshStandardMaterial({color: 0x25262a, roughness: 0.52});
        const cover = new T.MeshStandardMaterial({color: 0x303136, roughness: 0.59});
        const glass = new T.MeshStandardMaterial({color: 0x121419, roughness: 0.21});
        const inset = 0x101114;
        const trim = 0x1b1c20;
        const steel = 0x74777e;

        b(0, 7, -6, 510, 13, 350, inset, 6);
        b(0, 84, -41, 522, 153, 290, shell, 10);
        b(-227, 84, 135, 68, 152, 101, shell, 8);
        b(211, 83, 134, 100, 152, 105, shell, 8);
        b(-16, 42, 106, 360, 62, 15, black, 3);
        b(-16, 66, 147, 363, 8, 88, inset, 2);
        b(-16, 15, 148, 362, 12, 90, trim, 3);
        b(-16, 50, 113, 347, 6, 9, edge, 1);
        b(-16, 35, 117, 347, 3, 9, trim, 1);

        for(let i = 0; i < 10; i++){
            const x = -169 + i * 34;
            const roller = mesh(new T.CylinderGeometry(5, 5, 16, 20),
                0x28292d, x, 42, 119, 'Output roller');
            roller.rotation.z = Math.PI / 2;
            b(x, 31, 140, 2, 3, 45, edge, 0.8);
        }

        b(-16, 14, 186, 355, 8, 86, shell, 2);
        b(-16, 19, 180, 340, 3, 91, trim, 1);
        b(-16, 13, 228, 222, 7, 27, edge, 2);
        b(-16, 17, 237, 89, 4, 14, cover, 1);
        for(const side of [-1, 1]){
            b(-16 + side * 174, 21, 183, 3, 8, 88, body, 1);
            b(-16 + side * 120, 21, 179, 1.5, 1.4, 87, body, 0.6);
        }

        b(-63, 114, 147, 397, 90, 80, shell, 8);
        b(-64, 112, 185, 393, 84, 10, cover, 4);
        b(-7, 151, 190, 120, 4, 1.4, trim, 0.6);
        disc(-206, 113, 190.4, 12.1, inset);
        disc(-206, 113, 191, 10.9, new T.MeshBasicMaterial({color: 0xd5dfe8}));
        disc(-206, 113, 191.6, 9.4, shell);
        b(-228, 41, 185, 55, 53, 4, edge, 2);
        b(-228, 49, 187, 31, 7, 2, black, 1);
        b(-228, 49, 188.2, 26, 3, 1, 0x3d7e9a, 0.4);
        b(-228, 28, 187, 16, 8, 2, steel, 0.6);
        b(-228, 28, 188.2, 14, 6, 1, black, 0.4);
        b(-228, 29, 188.9, 11, 1.6, 1, 0x92969b, 0.3);

        b(0, 158, -1, 518, 10, 366, trim, 4);
        b(0, 163, -2, 507, 5, 357, shell, 2);
        b(-29, 166, 0, 417, 2, 304, glass, 1);
        b(193, 166, 0, 15, 2, 304, glass, 0.7);
        for(const x of [-186, 186]){
            b(x, 169, -172, 44, 21, 21, trim, 3);
            const hinge = mesh(new T.CylinderGeometry(7, 7, 39, 24),
                edge, x, 175, -174, 'Lid hinge');
            hinge.rotation.z = Math.PI / 2;
        }

        const lid = new T.Group();
        lid.position.set(0, 176, -174);
        lid.rotation.x = -0.123;
        model.add(lid);
        lid.add(b(0, 1, 176, 522, 17, 369, shell, 8));
        lid.add(b(0, -7, 176, 513, 4, 361, inset, 2));
        lid.add(b(-28, -10, 175, 420, 3, 303, 0x38393c, 1));
        lid.add(b(0, 9, 176, 509, 2, 354, body, 1));
        lid.add(b(156, 2, 360, 53, 5, 2, inset, 1));
        lid.add(b(156, 1, 361, 43, 1, 1, steel, 0.4));

        b(209, 48, 180, 103, 85, 21, trim, 5);
        b(149, 111, 139, 37, 90, 85, inset, 4);
        const levels = [36, 32, 35, 30, 34, 37];
        const ink = [0x34363a, 0x56585c, 0x304753, 0x55404c, 0x655d46, 0x3e4044];

        for(let i = 0; i < 6; i++){
            const x = 171 + i * 15.4;
            b(x, 39, 191, 12.5, 47, 3, black, 1.4);
            b(x, 39, 192.4, 9.8, 42, 2, steel, 0.9);
            b(x, 18 + levels[i] / 2, 193.4, 8.7, levels[i], 1, ink[i], 0.4);
            b(x - 3.5, 39, 194, 0.6, 39, 0.4, 0x95999e, 0.15);
            disc(x, 72, 191, 4.2, black);
            disc(x, 72, 191.6, 3.1, cover);
        }

        b(198, 120, 179, 119, 75, 28, inset, 6);
        const panel = new T.Group();
        panel.position.set(198, 123, 204);
        panel.rotation.x = -0.56;
        model.add(panel);
        panel.add(b(0, 0, 0, 133, 86, 14, trim, 5));
        panel.add(b(0, 0, 7, 128, 81, 3, glass, 1.4));
        panel.add(b(0, 0, 8.5, 106, 57, 1.2, inset, 0.5));
        panel.add(screen(0, 0, 9.3, 102, 53));

        for(const side of [-1, 1]){
            for(let i = 0; i < 18; i++){
                b(side * 261, 105, -155 + i * 5, 0.8, 48, 2.6, inset, 0.3);
            }
            b(side * 261, 48, -9, 1, 16, 95, inset, 0.5);
            b(side * 261.5, 51, -9, 1, 8, 90, trim, 0.4);
        }
        b(0, 93, -186, 413, 104, 8, inset, 4);
        b(0, 93, -190, 408, 98, 5, shell, 2);
        b(0, 130, -193, 97, 13, 3, trim, 1);
        b(0, 155, -185, 345, 8, 15, inset, 3);
        for(let i = 0; i < 6; i++) b(0, 57 + i * 8, -193, 335, 2, 2, trim, 0.8);
    }

    const hemi = new T.HemisphereLight(0xffffff, 0xe7e8f0, 1.38);
    scene.add(hemi);
    for (let [x, y, z, p] of [
        [-5, 6, 4, 2],
        [4, 2, 1, 0.67],
        [1, 4, -6, 2.1],
    ]) {
        let light = new T.DirectionalLight(0xffffff, p);
        light.position.set(x, y, z);
        scene.add(light);
    }
    let cv = document.createElement('canvas');
    cv.width = cv.height = 512;
    let g = cv.getContext('2d');
    g.filter = 'blur(21px)';
    g.fillStyle = '#12141c';
    g.fillRect(75, 75, 362, 362);
    let shade = new T.Mesh(
        new T.PlaneGeometry(0.69, 0.515),
        new T.MeshBasicMaterial({
            map: new T.CanvasTexture(cv),
            transparent: true,
            opacity: 0.25,
            depthWrite: false,
        }),
    );
    shade.rotation.x = -Math.PI / 2;
    scene.add(shade);
    let ctl = new OrbitControls(cam, r.domElement);
    const views = {
        b7640dw: {
            name: 'Brother B7640DW', build: makeBrother, scale: 0.001,
            center: 0.162, radius: 0.314, height: 0.171, width: 0.665, span: 0.55,
            shadow: [0.81, 1], camera: [0.31, 0.455, 0.91]
        },
        c3822: {
            name: 'Canon C3822', build: makeCanon, scale: 0.0005,
            center: 0.243, radius: 0.19, height: 0.25, width: 0.49, span: 0.69,
            shadow: [0.53, 0.69], camera: [0.48, 0.49, 0.86]
        },
        m706n: {
            name: 'HP M706n', build: makeHP, scale: 0.001,
            center: 0.15, radius: 0.323, height: 0.171, width: 0.75, span: 0.55,
            shadow: [1, 1.12], camera: [-0.23, 0.39, 0.86]
        },
        l14150: {
            name: 'Epson L14150', build: makeEpson, scale: 0.001,
            center: 0.124, radius: 0.314, height: 0.13, width: 0.75, span: 0.55,
            shadow: [1, 1], camera: [0.48, 0.44, 0.86]
        },
        l8180: {
            name: 'Epson L8180', build: makeL8180, scale: 0.001,
            center: 0.113, radius: 0.36, height: 0.121, width: 0.76, span: 0.49,
            shadow: [1.05, 1.04], camera: [0.265, 0.328, 0.94]
        }
    };
    let view;
    ctl.enablePan = false;
    ctl.maxPolarAngle = Math.PI * 0.499;
    ctl.minZoom = 0.62;
    ctl.maxZoom = 4;

    r.domElement.addEventListener('wheel', event => {
        if(!event.altKey && !event.ctrlKey) event.stopImmediatePropagation();
    }, { capture: true, passive: true });

    r.domElement.addEventListener('dblclick', () => ctl.reset());
    function draw(){
        const w = box.clientWidth;
        const h = box.clientHeight;
        if(!model || !w || !h) return;

        const angle = ctl.getPolarAngle();
        const projected = view.height * Math.sin(angle) + view.radius * Math.cos(angle);
        const span = Math.max(view.width * h / w, view.span, projected * 2.08);

        cam.top = span / 2;
        cam.bottom = -cam.top;
        cam.right = (span * w) / h / 2;
        cam.left = -cam.right;
        cam.updateProjectionMatrix();
        r.render(scene, cam);
    }

    function resize(){
        const w = box.clientWidth;
        const h = box.clientHeight;
        if(!w || !h) return;
        r.setPixelRatio(Math.min(2, devicePixelRatio));
        r.setSize(w, h);
        draw();
    }
    ctl.enableDamping = false;
    ctl.addEventListener('change', draw);
    new ResizeObserver(resize).observe(box);

    return function selectModel(id){
        if(model) scene.remove(model);
        view = views[id];
        model = models.get(id);

        if(!model){
            model = new T.Group();
            model.name = view.name;
            model.scale.setScalar(view.scale);
            view.build();
            models.set(id, model);
        }

        scene.add(model);
        shade.scale.set(...view.shadow, 1);
        ctl.target.set(0, view.center, 0);
        cam.zoom = 1;
        cam.position.set(...view.camera);
        ctl.update();
        ctl.saveState();
        resize();
    };
}
