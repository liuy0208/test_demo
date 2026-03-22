import { Milestone, Story, Meetup } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: '1',
    date: '11月 12日',
    title: '第一次在公园跑步',
    imageUrl: 'https://picsum.photos/seed/dog1/800/600',
    size: 'large'
  },
  {
    id: '2',
    date: '10月 28日',
    title: '学会了坐下',
    imageUrl: 'https://picsum.photos/seed/dog2/400/400',
    size: 'small'
  },
  {
    id: '3',
    date: '10月 15日',
    title: '换了新项圈',
    imageUrl: 'https://picsum.photos/seed/dog3/400/400',
    size: 'small'
  }
];

export const STORIES: Story[] = [
  {
    id: '1',
    author: '豆奶麻麻',
    authorAvatar: 'https://picsum.photos/seed/avatar1/100/100',
    location: '北京',
    time: '2小时前',
    title: '分享一下豆奶最近的“社恐”名场面 🐱',
    content: '今天带豆奶去洗澡，结果这只平时在家里称王称霸的小猫咪，一到店里就钻进我怀里死活不肯出来，真的太怂了哈哈。',
    imageUrl: 'https://picsum.photos/seed/cat1/800/800',
    likes: '1.2k',
    comments: 84
  },
  {
    id: '2',
    author: '阿亮与修修',
    authorAvatar: 'https://picsum.photos/seed/avatar2/100/100',
    location: '上海',
    time: '5小时前',
    title: '又是被大金毛治愈的一天 ☀️',
    content: '早起带修修去公园晨跑，阳光洒在它金色的毛发上，那一刻觉得所有的工作压力都消失了。狗狗真的是世界上最温柔的生物。',
    imageUrl: 'https://picsum.photos/seed/dog4/800/600',
    likes: '856',
    comments: 32
  }
];

export const MEETUPS: Meetup[] = [
  {
    id: '1',
    title: '奥森公园萨摩耶大聚会',
    location: '奥林匹克森林公园 · 北园',
    time: '本周六 14:00',
    imageUrl: 'https://picsum.photos/seed/meetup1/600/400'
  },
  {
    id: '2',
    title: '猫咪摄影分享交流沙龙',
    location: '三里屯 喵呜咖啡馆',
    time: '本周日 10:00',
    imageUrl: 'https://picsum.photos/seed/meetup2/600/400'
  }
];
