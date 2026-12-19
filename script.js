const indexPhotos = [
    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1791383391/index-1-scan_ixieiw.png',
    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1791383389/index-2-scan_tx37b9.png',
    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1791383389/index-3-scan_llevbf.png'
];

const printers = {
    b7640dw: {
        spec: {
            '기본 정보': {
                '제품 유형': '복합기',
                '인쇄 방식': '레이저',
                '출력 색상': '흑백(모노)',
                '복합기 기능': '복사, 스캔'
            },
            '출력 및 스캔': {
                '흑백 출력 속도': '34 ppm',
                '첫 장 인쇄 시간': '8.5초',
                '인쇄 해상도': '1,200 × 1,200 dpi',
                '광학 스캔 해상도': '1,200 dpi'
            },
            '용지 및 소모품': {
                '지원 용지': 'A4 지원',
                '용지함 용량': '250매',
                '카트리지 구성': '흑백 1개'
            },
            '기능': {
                '인쇄 기능': '자동 양면 인쇄',
                '급지 기능': '자동 급지 장치',
                '원격 인쇄': '모바일 프린팅, 에어 프린팅'
            },
            '연결 및 사양': {
                '연결 방식': 'USB, Wi-Fi, 유선 LAN(RJ-45)',
                '메모리': 'RAM 256 MB',
                '조작 화면': '일반 LCD',
                '크기': '가로 410 mm × 세로 399 mm × 높이 319 mm'
            }
        },
        projects: [
            { id: 'index56', title: 'index 5-6호', photos: indexPhotos },
            {
                id: 'stick',
                title: 'stick',
                photos: [
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797705894/stick-scan_1_tkhurp.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797705894/stick-scan_2_pttk5m.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797705892/stick-scan_3_ep4cyx.png'
                ]
            }
        ]
    },

    c3822: {
        spec: {
            '기본 정보': {
                '제품 유형': '컬러 디지털 복합기',
                '인쇄 방식': '레이저',
                '복합기 기능': '인쇄, 복사, 스캔'
            },
            '출력 및 스캔': {
                '컬러 출력 속도': '22 ppm',
                '흑백 출력 속도': '22 ppm',
                '인쇄 해상도': '1,200 × 600 dpi',
                '광학 스캔 해상도': '600 dpi'
            },
            '용지 및 소모품': {
                '지원 용지': 'A3 출력',
                '기본 급지 용량': '1,200매',
                '용지함 구성': '최대 4단'
            },
            '기능': {
                '급지 기능': '자동 급지 장치',
                '인쇄 기능': '자동 양면 인쇄, 다이렉트 USB',
                '전송 기능': 'SEND 기능',
                '운영체제': 'Mac 지원'
            },
            '연결 및 사양': {
                '연결 방식': 'Wi-Fi, 유선 LAN(RJ-45)',
                '메모리': 'RAM 3.5 GB',
                '조작 화면': '컬러 터치 LCD',
                '크기': '가로 565 mm × 세로 719 mm × 높이 787.1 mm'
            }
        },
        projects: [
            {
                id: 'event',
                title: '장승 상영회 팜플렛',
                photos: [
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_1_fbjuyk.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706343/jangseung-pamphlet_2_qjomop.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_3_tpgbtz.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_4_z8z9gc.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706342/jangseung-pamphlet_5_ubbbcm.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706342/jangseung-pamphlet_6_cy6xq2.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_7_hadyl3.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_8_mhmeo2.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706342/jangseung-pamphlet_9_rkijnh.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706344/jangseung-pamphlet_10_e4rnt1.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706345/jangseung-pamphlet_11_ikdalo.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706345/jangseung-pamphlet_12_hii5y2.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706348/jangseung-pamphlet_13_seoynx.jpg',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1797706347/jangseung-pamphlet_14_u8dkpz.jpg'
                ]
            }
        ]
    },

    m706n: {
        spec: {
            '기본 정보': {
                '제품 유형': '프린터',
                '인쇄 방식': '레이저',
                '출력 색상': '흑백(모노)',
                '모델명': 'B6S02A',
                '출시가': '781,000원'
            },
            '출력': {
                '흑백 출력 속도': '35 ppm',
                '첫 장 인쇄 시간': '9초',
                '인쇄 해상도': '1,200 × 1,200 dpi'
            },
            '용지 및 소모품': {
                '지원 용지': 'A3 지원',
                '용지함 용량': '250매',
                '카트리지 구성': '흑백 1개'
            },
            '기능': {
                '전원 관리': '자동 꺼짐',
                '운영체제': 'Mac 지원'
            },
            '연결 및 사양': {
                '연결 방식': '유선 LAN(RJ-45), USB',
                '메모리': 'RAM 256 MB',
                '조작 화면': '일반 LCD',
                '월 최대 인쇄량': '65,000매',
                '크기': '가로 500 mm × 세로 425 mm × 높이 295 mm'
            }
        },
        projects: [
            {
                id: 'show',
                title: '나는 시시하게 보고 지나쳤다 전시 소책자',
                video: 'https://res.cloudinary.com/dcyuf1hqs/video/upload/v1785602273/' +
                    encodeURIComponent('나시보-웹영상_e7n2ai.mp4'.normalize('NFD')),
                photos: [
                    cloudPhoto('v1785602149', '나시보-다섯권_표지_촬영_pzvxmx.png'),
                    cloudPhoto('v1785601848', '나시보-표지-1권_oaemya.png'),
                    cloudPhoto('v1785601849', '나시보-표지-2권_ppis0k.png'),
                    cloudPhoto('v1785601848', '나시보-표지-3권_lcl7bm.png'),
                    cloudPhoto('v1785601850', '나시보-표지-4권_svarhd.png'),
                    cloudPhoto('v1785601851', '나시보-표지-5권_hwyowe.png'),
                    cloudPhoto('v1785602027', '나시보-내지-1_oh4hbz.png'),
                    cloudPhoto('v1785602017', '나시보-내지-2_fnl4qm.png'),
                    cloudPhoto('v1785602021', '나시보-내지-4_dvdfue.png'),
                    cloudPhoto('v1785602032', '나시보-내지-5_zidcqd.png'),
                    cloudPhoto('v1785602038', '나시보-내지-6_j7xutw.png'),
                    cloudPhoto('v1785602035', '나시보-내지-7_nl5i6s.png')
                ]
            },
            {
                id: 'cd',
                title: '소리마당 CD 커버',
                photos: [
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210883/Artboard_6_copy_sey8g6.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210883/Artboard_6_copy_2_gpi9gw.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210884/Artboard_6_copy_3_ciweol.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210882/Artboard_6_copy_5_kaqzdg.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210881/Artboard_6_copy_6_oriwqg.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210882/Artboard_6_copy_8_crazqx.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793210883/Artboard_6_copy_10_c2ol72.png'
                ]
            }
        ]
    },

    l14150: {
        spec: {
            '기본 정보': {
                '제품 유형': '복합기',
                '인쇄 방식': '잉크젯 · 정품 무한 잉크',
                '복합기 기능': '컬러 출력, 복사, 스캔, 팩스'
            },
            '출력': {
                '컬러 출력 속도': '24 ppm (9 ipm)',
                '흑백 출력 속도': '38 ppm (17 ipm)',
                '인쇄 해상도': '4,800 × 1,200 dpi'
            },
            '용지 및 소모품': {
                '지원 용지': 'A3 지원',
                '용지함 용량': '270매',
                '카트리지 구성': '흑백 1개 + 컬러 3개',
                '잉크 용량': '흑백 127 mL, 컬러 70 mL',
                '흑백 출력 매수': '7,500매',
                '컬러 출력 매수': '6,000매'
            },
            '기능': {
                '인쇄 기능': '자동 양면 인쇄, 여백 없는 인쇄',
                '급지 기능': '자동 급지 장치',
                '원격 인쇄': '모바일 프린팅, 에어 프린팅, 이메일 프린팅',
                '운영체제': 'Mac 지원'
            },
            '연결 및 사양': {
                '연결 방식': 'USB, Wi-Fi, 유선 LAN(RJ-45)',
                '조작 화면': '터치스크린 LCD',
                '크기': '가로 498 mm × 세로 385 mm × 높이 245 mm'
            }
        },
        projects: [
            {
                id: 'index14',
                title: 'index 1-4호',
                photos: indexPhotos
            },
            {
                id: 'lotto',
                title: 'lotto trip!',
                photos: [
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793791001/lottoTrip_spreadseoulWeb_1_fsxaqp.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790872/lottoTrip_spreadseoulWeb_4_p9gc9n.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790992/lottoTrip_spreadseoulWeb_5_awe0n8.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790994/lottoTrip_spreadseoulWeb_6_n68whl.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790993/lottoTrip_spreadseoulWeb_7_mniwll.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790997/lottoTrip_spreadseoulWeb_10_h6wbfo.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790998/lottoTrip_spreadseoulWeb_11_hhctt9.png',
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1793790991/lottoTrip_spreadseoulWeb_12_xromww.png'
                ]
            },
            {
                id: 'ummi',
                title: '장승대화: 엄미리편',
                photos: [
                    'https://res.cloudinary.com/dcyuf1hqs/image/upload/v1778465169/jangseungTalk_front_web_qqxyo1.jpg',
                    ummiPhoto('v1793253683', '2_klwvui.jpg'),
                    ummiPhoto('v1793253683', '3_iuqup6.jpg'),
                    ummiPhoto('v1793253683', '4_v6ye09.jpg'),
                    ummiPhoto('v1793253683', '5_iikbh0.jpg'),
                    ummiPhoto('v1793253684', '6_gyzfyt.jpg'),
                    ummiPhoto('v1793253686', '7_icg9mr.jpg'),
                    ummiPhoto('v1793253684', '8_ohfa0j.jpg'),
                    ummiPhoto('v1793253683', '9_hz6n2k.jpg'),
                    ummiPhoto('v1793253684', '11_qjd3wk.jpg'),
                    ummiPhoto('v1793253685', '13_ilkptz.jpg'),
                    ummiPhoto('v1793253684', '15_klu4tg.jpg')
                ]
            }
        ]
    },

    l8180: {
        spec: {
            '기본 정보': {
                '제품 유형': '포토프린터 겸 복합기',
                '인쇄 방식': '잉크젯 · 정품 무한 잉크',
                '복합기 기능': '컬러 출력, 복사, 스캔'
            },
            '출력 및 스캔': {
                '컬러 출력 속도': '32 ppm (12 ipm)',
                '흑백 출력 속도': '32 ppm (16 ipm)',
                '인쇄 해상도': '5,760 × 1,440 dpi',
                '광학 스캔 해상도': '1,200 dpi'
            },
            '용지 및 소모품': {
                '지원 용지': 'A3 지원',
                '용지함 용량': '150매',
                '카트리지 구성': '흑백 2개 + 컬러 4개',
                '잉크 용량': '흑백 70 mL, 컬러 70 mL',
                '흑백 출력 매수': '안료 6,700매, 염료 7,300매',
                '컬러 출력 매수': '6,200매',
                '회색 출력 매수': '46,600매'
            },
            '기능': {
                '인쇄 기능': '자동 양면 인쇄, 여백 없는 인쇄, CD 표면 인쇄',
                '직접 인쇄': '다이렉트 USB, 메모리 리더기',
                '원격 인쇄': '모바일 프린팅, 이메일 프린팅',
                '운영체제': 'Mac 지원'
            },
            '연결 및 사양': {
                '연결 방식': 'USB, Wi-Fi, 유선 LAN(RJ-45)',
                '조작 화면': '터치스크린 LCD',
                '크기': '가로 523 mm × 세로 379 mm × 높이 169 mm'
            }
        },
        projects: [
            {
                id: 'card',
                title: 'spreadseoul 명함',
                photos: [
                    cloudPhoto('v1797704741', '명함_3종_스캔_lobni0.png'),
                    cloudPhoto('v1797704745', '명함_스캔본__000_igsyon.png'),
                    cloudPhoto('v1797704743', '명함_스캔본__001_wyi8cx.png'),
                    cloudPhoto('v1797704751', '명함_스캔본__002_unzovk.png'),
                    cloudPhoto('v1797704738', '명함_스캔본_003_uq5bpj.png')
                ]
            }
        ]
    }
};

const links = document.querySelectorAll('#printers a');
const start = document.querySelector('#start');
const aboutLink = document.querySelector('#aboutLink');
const intro = document.querySelector('#intro');
let previousPage = '#menu';
let previousScroll = 0;
const menu = document.querySelector('#printers');
const projects = document.querySelector('#projects');
const list = document.querySelector('#list');
const detail = document.querySelector('#detail');
const gallery = document.querySelector('#gallery');
const model = document.querySelector('#model');
const track = document.querySelector('#track');
let selectModel;
let offset = 0;
let width = 0;
let frame = 0;
let lastTime = 0;
let drag = null;
let moved = false;

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function moveGallery(distance){
    if(!width) return;

    offset = ((offset + distance) % width + width) % width;
    track.style.transform = 'translateX(' + (-offset) + 'px)';
}

function scrollGallery(time){
    const seconds = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    if(!drag && !reduced.matches){
        moveGallery(seconds * 28);
    }

    frame = requestAnimationFrame(scrollGallery);
}

function resizeGallery(){
    width = track.firstElementChild?.getBoundingClientRect().width || 0;
    moveGallery(0);
}

new ResizeObserver(resizeGallery).observe(gallery);

gallery.addEventListener('wheel', event => {
    if(event.ctrlKey) return;
    if(!event.shiftKey && Math.abs(event.deltaY) >= Math.abs(event.deltaX)) return;

    event.preventDefault();
    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? gallery.clientWidth : 1;
    const distance = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    moveGallery(distance * scale);
}, { passive: false });

gallery.addEventListener('dragstart', event => event.preventDefault());

gallery.addEventListener('pointerdown', event => {
    if(event.button !== 0 || !event.isPrimary) return;

    moved = false;
    drag = { id: event.pointerId, x: event.clientX };
});

gallery.addEventListener('pointermove', event => {
    if(drag?.id !== event.pointerId) return;

    const distance = drag.x - event.clientX;
    if(!moved && Math.abs(distance) < 5) return;

    if(!moved) gallery.setPointerCapture(event.pointerId);
    moved = true;
    moveGallery(distance);
    drag.x = event.clientX;
});

function endDrag(event){
    if(drag?.id === event.pointerId) drag = null;
}

window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
window.addEventListener('blur', () => drag = null);

gallery.addEventListener('click', event => {
    if(moved && event.detail > 0) event.preventDefault();
});

gallery.addEventListener('focusin', event => {
    if(event.target.matches(':focus-visible')){
        moveGallery(event.target.getBoundingClientRect().left - gallery.getBoundingClientRect().left);
    }
});

function cloudPhoto(version, file){
    const name = encodeURIComponent(file.normalize('NFD'));
    return 'https://res.cloudinary.com/dcyuf1hqs/image/upload/' + version + '/' + name;
}

function ummiPhoto(version, file){
    const name = encodeURIComponent('장승대화_압축'.normalize('NFD'));
    return 'https://res.cloudinary.com/dcyuf1hqs/image/upload/' + version + '/' + name + '_' + file;
}

function projectImage(work, file){
    const image = document.createElement('img');
    const scan = file.match(/index-(\d+)-scan/);

    if(file.startsWith('https://')){
        image.className = 'scan';
        image.decoding = 'async';
        image.src = file;
        image.alt = scan ? 'index ' + scan[1] + '호 스캔' : work.title;
        if(work.id === 'stick'){
            image.alt = 'stick 스캔 ' + (work.photos.indexOf(file) + 1);
        }

        if(work.id === 'show'){
            const name = decodeURIComponent(file.split('/').pop()).normalize('NFC');
            const label = name.split('_')[0].replace('나시보-', '').replace('-', ' ');
            image.alt = work.title + ' ' + (label === '다섯권' ? '다섯 권 표지' : label);
        }

        if(work.id === 'card'){
            const number = work.photos.indexOf(file);
            image.alt = number === 0 ? 'spreadseoul 명함 3종' : 'spreadseoul 명함 스캔 ' + number;
        }

        if(['lotto', 'cd', 'event'].includes(work.id)){
            image.alt = work.title + ' 이미지 ' + (work.photos.indexOf(file) + 1);
        }

        if(work.id === 'ummi'){
            const number = work.photos.indexOf(file) + 1;
            image.alt = work.title + (number === 1 ? ' 표지' : ' 사진 ' + number);
        }
    }else{
        image.src = 'data/img/' + file + '.jpg';
        image.alt = work.title + ' 샘플 이미지';
    }

    return image;
}

function showGallery(id, projects){
    const strip = document.createElement('div');
    strip.className = 'strip';

    for(const work of projects){
        for(const file of work.photos || [work.id]){
            const link = document.createElement('a');
            link.href = '#' + id + '/' + work.id;
            link.append(projectImage(work, file));
            strip.append(link);
        }
    }

    const photos = Array.from(strip.children);

    while(strip.children.length < Math.max(5, gallery.clientWidth / 110 + 1)){
        for(const photo of photos){
            const copy = photo.cloneNode(true);
            copy.tabIndex = -1;
            copy.setAttribute('aria-hidden', 'true');
            strip.append(copy);
        }
    }

    const repeat = strip.cloneNode(true);
    repeat.setAttribute('aria-hidden', 'true');
    repeat.querySelectorAll('a').forEach(link => link.tabIndex = -1);
    track.replaceChildren(strip, repeat);
    offset = 0;
    resizeGallery();
    lastTime = performance.now();
    frame = requestAnimationFrame(scrollGallery);
}

function showSpec(spec){
    const box = document.querySelector('#spec');
    box.replaceChildren();

    if(typeof spec === 'string'){
        box.textContent = spec;
        return;
    }

    for(const [group, items] of Object.entries(spec)){
        const title = document.createElement('h3');
        const list = document.createElement('dl');
        title.textContent = group;

        for(const [label, value] of Object.entries(items)){
            const term = document.createElement('dt');
            const description = document.createElement('dd');
            term.textContent = label;
            description.textContent = value;
            list.append(term, description);
        }

        box.append(title, list);
    }
}

function projectVideo(work){
    const video = document.createElement('video');
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    video.loop = true;
    video.controls = true;
    video.preload = 'auto';
    video.src = work.video;
    video.setAttribute('aria-label', work.title + ' 영상');
    return video;
}

function showPage(){
    const video = document.querySelector('#photos video');
    if(video){
        video.pause();
        video.remove();
    }

    const [key, page] = location.hash.slice(1).split('/');
    const id = Object.hasOwn(printers, key) ? key : '';
    cancelAnimationFrame(frame);
    drag = null;
    const about = key === 'about';
    const returning = !intro.hidden && location.hash === previousPage;
    intro.hidden = !about;
    document.querySelector('#title').hidden = about;

    if(about){
        previousScroll = detail.scrollTop;
        aboutLink.setAttribute('aria-current', 'page');
        detail.hidden = false;
        document.querySelector('#printer').hidden = true;
        document.querySelector('#project').hidden = true;
        detail.scrollTop = 0;
        return;
    }

    previousPage = location.hash || '#menu';
    aboutLink.removeAttribute('aria-current');
    menu.hidden = key === 'closed';
    projects.hidden = !id;
    detail.hidden = !id || page === 'list';
    start.setAttribute('aria-expanded', String(!menu.hidden));

    if(!id){
        links.forEach(link => link.removeAttribute('aria-current'));
        return;
    }

    const printer = printers[id];
    const work = printer.projects.find(item => item.id === page);
    let name = '';

    for(const link of links){
        link.removeAttribute('aria-current');

        if(link.hash === '#' + id){
            link.setAttribute('aria-current', 'true');
            name = link.textContent;
        }
    }

    list.replaceChildren();

    for(const item of printer.projects){
        const link = document.createElement('a');
        link.href = '#' + id + '/' + item.id;
        link.textContent = item.title;

        if(item === work){
            link.setAttribute('aria-current', 'page');
        }

        list.append(link);
    }

    if(detail.hidden) return;
    detail.scrollTop = 0;
    if(returning){
        requestAnimationFrame(() => detail.scrollTop = previousScroll);
    }

    document.querySelector('#printer').hidden = Boolean(work);
    document.querySelector('#project').hidden = !work;
    document.querySelector('#title').textContent = work ? work.title : name;

    if(work){
        const back = document.querySelector('#back');
        const photos = document.querySelector('#photos');
        back.href = '#' + id;
        back.textContent = '← ' + name;
        photos.replaceChildren();

        for(const file of work.photos || [work.id]){
            photos.append(projectImage(work, file));
        }

        if(work.video){
            const player = projectVideo(work);
            const firstRowEnd = photos.children[1] || photos.firstElementChild;
            firstRowEnd.after(player);
            player.play().catch(() => {
                player.controls = true;
            });
        }

        document.querySelector('#project p').hidden = Boolean(photos.querySelector('.scan'));

        return;
    }

    showSpec(printer.spec);
    showGallery(id, printer.projects);

    model.setAttribute('aria-label', name + ' 입체 모형');

    try{
        if(!selectModel) selectModel = showModel(model);
        selectModel(id);
    }catch(error){
        model.textContent = 'WebGL 모델을 불러올 수 없습니다.';
        console.error(error);
    }
}

menu.querySelector('.close').onclick = () => {
    location.hash = 'closed';
    start.focus();
};

projects.querySelector('.close').onclick = () => {
    location.hash = 'menu';
    menu.querySelector('[aria-current]')?.focus();
};

detail.querySelector('.close').onclick = () => {
    if(!intro.hidden){
        location.hash = previousPage;
        aboutLink.focus({ preventScroll: true });
        return;
    }

    const link = menu.querySelector('[aria-current]');
    location.hash = link.hash + '/list';
    link.focus();
};

window.addEventListener('hashchange', showPage);
showPage();
