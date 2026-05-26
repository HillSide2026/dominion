import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Services',
      links: [
        {
          text: 'Trade Advisory',
          href: getPermalink('/trade-advisory'),
        },
        {
          text: 'Trade Defence',
          href: getPermalink('/defence'),
        },
        {
          text: 'Market Access',
          href: '#',
        },
        {
          text: 'Treasury Advisory',
          href: getPermalink('/treasury'),
        },
      ],
    },
    {
      text: 'Industries',
      links: [
        {
          text: 'Manufacturing',
          href: '#',
        },
        {
          text: 'Energy',
          href: '#',
        },
        {
          text: 'Financial Services',
          href: '#',
        },
        {
          text: 'Technology',
          href: '#',
        },
      ],
    },
    {
      text: 'Global Partners',
      href: '#',
    },
    {
      text: 'Insights',
      links: [
        {
          text: 'Trade Intelligence',
          href: '#',
        },
        {
          text: 'Regulatory Updates',
          href: '#',
        },
        {
          text: 'Market Analysis',
          href: '#',
        },
      ],
    },
    {
      text: 'About',
      href: getPermalink('/about'),
    },
  ],
  actions: [{ text: 'Client Portal', href: getPermalink('/sign-in') }],
};

export const footerData = {
  links: [
    {
      title: 'Services',
      links: [
        { text: 'Trade Advisory', href: getPermalink('/trade-advisory') },
        { text: 'Trade Defence', href: getPermalink('/defence') },
        { text: 'Treasury Advisory', href: getPermalink('/treasury') },
        { text: 'Financial Regulation', href: getPermalink('/finreg') },
        { text: 'Market Entry', href: '#' },
      ],
    },
    {
      title: 'Industries',
      links: [
        { text: 'Energy', href: '#' },
        { text: 'Financial Services', href: '#' },
        { text: 'Manufacturing', href: '#' },
        { text: 'Mining', href: '#' },
        { text: 'Technology', href: '#' },
      ],
    },
    {
      title: 'Insights',
      links: [
        { text: 'Trade Intelligence', href: '#' },
        { text: 'Market Analysis', href: '#' },
        { text: 'Regulatory Updates', href: '#' },
        { text: 'Publications', href: '#' },
      ],
    },
    {
      title: 'Firm',
      links: [
        { text: 'About Dominion', href: getPermalink('/about') },
        { text: 'Leadership', href: '#' },
        { text: 'Careers', href: '#' },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Client Portal', href: getPermalink('/sign-in') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [],
  footNote: '',
};
