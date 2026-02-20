import type {ContactInformaton} from '../types/types';
import {FacebookIcon} from '../components/footer/facebook-icon';
import {XIcon} from '../components/footer/x-icon';
import {InstagramIcon} from '../components/footer/instagram-icon';
import type {Media} from '../types/types';
import type {Feature} from '../types/types';
import type {Testimonial} from '../types/types';

export const contactInformaton : ContactInformaton[] = [
  {
    text:'Lorem ipsum dolor sit amet consectetur adipisicing elit. sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    alt:'location',
    iconUrl:'/images/icon-location.svg'
  },
  {
    text:'+1-543-123-4567',
    alt:'icon phone',
    iconUrl:'/images/icon-phone.svg'
  },
  {
    text:'example@fylo.com',
    alt:'icon email',
    iconUrl:'/images/icon-email.svg'
  }
]

export const pages: string[]=[
  'About us',
  'Jobs',
  'Press',
  'Blog'
]

export const conditions: string[]=[
  'Conditions',
  'Terms',
  'Privacy'
]


export const medias: Media[]=[
  {
    text: 'facebook',
    icon: <FacebookIcon />
  },
  {
    text: 'x',
    icon: <XIcon />
  },
  {
    text: 'instagram',
    icon: <InstagramIcon />
  }
]


export const features: Feature[] = [
    {
        title: "Access your files, anywhere",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
        iconURL: "/images/icon-access-anywhere.svg"
    },
    {
        title: "Real-time collaboration",
        description: "Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.",
        iconURL: "/images/icon-collaboration.svg"
    },
    {
        title: "Store any type of file",
        description: "Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.",
        iconURL: "/images/icon-any-file.svg"
    },
    {
        title: "Security you can trust",
        description: "2-Factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files",
        iconURL: "/images/icon-security.svg"
    },
]


export const testimonials: Testimonial[] = [
  {
    name: 'Satish Patel',
    role: 'Founder & CEO, Huddle',
    image: '/images/profile-1.jpg',
    quote:
      'Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.',
  },
  {
    name: 'Bruce McKenzie',
    role: 'Founder & CEO, Huddle',
    image: '/images/profile-2.jpg',
    quote:
      'Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.',
  },
  {
    name: 'Iva Boyd',
    role: 'Founder & CEO, Huddle',
    image: '/images/profile-1.jpg',
    quote:
      'Fylo has improved our team productivity by an order of magnitude. Since making the switch our team has become a well-oiled collaboration machine.',
  },
];