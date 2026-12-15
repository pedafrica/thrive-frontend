// routes
import { PATH_PAGE } from '../../../routes/paths';

// ----------------------------------------------------------------------

const navConfig = [
  {
    title: 'Home',
    path: '/',
  },
  {
    title: 'About',
    path: PATH_PAGE.about,
  },
  {
    title: 'THRIVE Space',
    path: PATH_PAGE.ecosystem,
    children: [
      {
        subheader: 'Other',
        items: [
          { title: 'Entrepreneurship Space', path: PATH_PAGE.ecosystem },
          { title: 'Announcements', path: PATH_PAGE.announcement },
          { title: 'Marketplace', path: PATH_PAGE.marketplace },
          {
            title: 'ACCI Signage Booking',
            path: 'https://acci.thrivebiz.africa',
          },
        ],
      },
    ],
  },
  {
    title: 'Services',
    path: PATH_PAGE.services,
    children: [
      {
        subheader: 'Business Services',
        items: [
          {
            title: 'Business Registration',
            path: '/business-formalisation',
          },
          {
            title: 'Legal Support',
            path: '/business-legal-support',
          },
        ],
      },
    ],
  },
  {
    title: 'Partner With Us',
    path: '/partner-with-us',
  },
  {
    title: 'Contact',
    path: PATH_PAGE.contact,
  },
];

export default navConfig;
