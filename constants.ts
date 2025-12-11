import { Memory } from './types';

export const HERO_NAME = "农秋敏";

export const INTRO_TEXT = "To My Dearest Girl";

export const CONFESSION_TEXT = `
亲爱的秋敏：

其实我关注你很久了。
在这个喧嚣的世界里，遇到你是我最大的幸运。
你的笑容像秋日的暖阳，温暖了我的四季。
我不善言辞，但我想用行动告诉你：
我不仅想参与你的过去，更想缺席你的未来。

做我女朋友，好吗？
`;

// Placeholder memories - You can customize these strings
export const MEMORIES: Memory[] = [
  {
    id: 1,
    date: "初遇",
    title: "美好的开始",
    description: "记得我们要第一次见面的时候，我的心跳得好快。",
    image: "https://picsum.photos/400/300?random=1"
  },
  {
    id: 2,
    date: "现在",
    title: "心动的每一刻",
    description: "和你在一起的每一分钟，空气都是甜的。",
    image: "https://picsum.photos/400/300?random=2"
  },
  {
    id: 3,
    date: "未来",
    title: "共同的旅程",
    description: "我想和你一起去看海，去看日出，去经历所有的美好。",
    image: "https://picsum.photos/400/300?random=3"
  }
];
