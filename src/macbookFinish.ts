export const macbookFinishes = {
  black: {
    top: '#27282c',
    side: '#141519',
    ink: '#f1f1f3',
    plate: '#35363b',
    shell: '#a5a8b0',
    base: '#737781',
    bezel: '#b2b5bd',
  },
  white: {
    top: '#f7f7f5',
    side: '#c2c5c8',
    ink: '#2b3036',
    plate: '#9a9ea4',
    shell: '#d5d8da',
    base: '#a7adb1',
    bezel: '#e0e2e3',
  },
};

export interface HeroPalette {
  top: string;
  side: string;
  ink: string;
  plate: string;
  shell: string;
  base: string;
  bezel: string;
  shadow: string;
  mouseRim: string;
  mousePalmTop: string;
  mousePalmBottom: string;
  mouseButton: string;
  mouseWheelWell: string;
  mouseWheel: string;
  mouseStroke: string;
}

/** 王者桌宠：键盘鼠标主题色跟随当前英雄 */
export const heroPalettes: Record<'daji' | 'xiaoqiao' | 'duoduo' | 'quaner' | 'xiangxiang', HeroPalette> = {
  daji: {
    top: '#F6E4C8',
    side: '#C98C3C',
    ink: '#7A1E17',
    plate: '#D89A4A',
    shell: '#E8B96F',
    base: '#B46A2E',
    bezel: '#F3D6A8',
    shadow: 'rgba(122, 30, 23, 0.22)',
    mouseRim: '#D9A05B',
    mousePalmTop: '#FFF2DC',
    mousePalmBottom: '#FFE6BE',
    mouseButton: '#FFF8EA',
    mouseWheelWell: '#7A1E17',
    mouseWheel: '#C8322A',
    mouseStroke: '#7A1E17',
  },
  xiaoqiao: {
    top: '#FFE4F1',
    side: '#F48FB1',
    ink: '#AD1457',
    plate: '#F8BBD0',
    shell: '#F06292',
    base: '#C2185B',
    bezel: '#FCE4EC',
    shadow: 'rgba(173, 20, 87, 0.22)',
    mouseRim: '#F48FB1',
    mousePalmTop: '#FFF0F7',
    mousePalmBottom: '#FBD9E8',
    mouseButton: '#FFF5FA',
    mouseWheelWell: '#AD1457',
    mouseWheel: '#F06292',
    mouseStroke: '#AD1457',
  },
  duoduo: {
    top: '#E3F4FF',
    side: '#7FC4E8',
    ink: '#3A4B8C',
    plate: '#B9E2F5',
    shell: '#8FD0F0',
    base: '#4A9CC7',
    bezel: '#EAF8FF',
    shadow: 'rgba(58, 75, 140, 0.22)',
    mouseRim: '#7FC4E8',
    mousePalmTop: '#F2FBFF',
    mousePalmBottom: '#D9F0FA',
    mouseButton: '#F7FDFF',
    mouseWheelWell: '#3A4B8C',
    mouseWheel: '#7FC4E8',
    mouseStroke: '#3A4B8C',
  },

  quaner: {
    top: '#E8E4F5',
    side: '#4B3B8C',
    ink: '#2B1B6B',
    plate: '#B7A9E8',
    shell: '#8A78CF',
    base: '#5B45A8',
    bezel: '#F2EEFF',
    shadow: 'rgba(43, 27, 107, 0.22)',
    mouseRim: '#8A78CF',
    mousePalmTop: '#F5F1FF',
    mousePalmBottom: '#E4DCFA',
    mouseButton: '#FBF9FF',
    mouseWheelWell: '#2B1B6B',
    mouseWheel: '#6C5BC0',
    mouseStroke: '#2B1B6B',
  },

  xiangxiang: {
    top: '#E8F6D8',
    side: '#3C8A2E',
    ink: '#1B4D1A',
    plate: '#A9D68C',
    shell: '#6DAF52',
    base: '#3C7A2E',
    bezel: '#F6FFEB',
    shadow: 'rgba(127, 196, 232, 0.22)',
    mouseRim: '#6DAF52',
    mousePalmTop: '#F4FFE8',
    mousePalmBottom: '#DFF2C8',
    mouseButton: '#FBFFF5',
    mouseWheelWell: '#1B4D1A',
    mouseWheel: '#59A63F',
    mouseStroke: '#1B4D1A',
  },
};

export function getHeroPalette(breedId: string): HeroPalette {
  if (breedId.startsWith('xiaoqiao')) return heroPalettes.xiaoqiao;
  if (breedId.startsWith('duoduo')) return heroPalettes.duoduo;
  if (breedId.startsWith('quaner')) return heroPalettes.quaner;
  if (breedId.startsWith('xiangxiang')) return heroPalettes.xiangxiang;
  return heroPalettes.daji;
}
