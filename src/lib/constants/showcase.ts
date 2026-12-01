import type { PortalKey, ShowcaseSlide } from '@/types/auth'

const photo = (id: string) => `https://images.unsplash.com/${id}?w=1200&h=1600&fit=crop&auto=format`

export const SHOWCASE_SLIDES: Record<PortalKey, readonly ShowcaseSlide[]> = {
  customer: [
    {
      image: photo('photo-1414235077428-338989a2e8c0'),
      imageAlt: 'A plated dish on a restaurant table',
      headline: 'Your next favourite plate',
      caption: 'See every place you have visited and what you ordered there.',
      cardTitle: 'Table 7',
      cardText: 'Your order is on its way'
    },
    {
      image: photo('photo-1565299624946-b28f40a0ae38'),
      imageAlt: 'A freshly baked pizza',
      headline: 'See it before ordering',
      caption: 'Place dishes on your table in AR to check their real size.',
      cardTitle: 'AR preview',
      cardText: 'Point your camera at the table'
    },
    {
      image: photo('photo-1467003909585-2f8a72700288'),
      imageAlt: 'Grilled salmon with greens',
      headline: 'Scan, order, relax',
      caption: 'Order from your table and follow each dish as it is made.',
      cardTitle: 'Kitchen update',
      cardText: 'Your salmon is being plated'
    }
  ],
  staff: [
    {
      image: photo('photo-1556910103-1c02745aae4d'),
      imageAlt: 'Cooks preparing food in a kitchen',
      headline: 'Service, in sync',
      caption: 'Menu, tables and kitchen tickets, shared by the whole team.',
      cardTitle: 'Kitchen',
      cardText: 'New tickets arrive live'
    },
    {
      image: photo('photo-1552566626-52f8b828add9'),
      imageAlt: 'A restaurant dining room ready for service',
      headline: 'Every table at a glance',
      caption: 'Seat guests, track orders and clear tables from one board.',
      cardTitle: 'Floor',
      cardText: 'Table status updates live'
    },
    {
      image: photo('photo-1600891964092-4316c288032e'),
      imageAlt: 'A steak dinner',
      headline: 'Menus without the wait',
      caption: 'Draft dishes with AI, check them, then publish.',
      cardTitle: 'Menu Builder',
      cardText: 'Drafts wait for your approval'
    }
  ],
  admin: [
    {
      image: photo('photo-1517248135467-4c7edcad34c4'),
      imageAlt: 'A warmly lit restaurant dining room',
      headline: 'Every restaurant, one view',
      caption: 'Approve registrations, set plans and support restaurants.',
      cardTitle: 'Approvals',
      cardText: 'Review new restaurants'
    },
    {
      image: photo('photo-1608032077018-c9aad9565d29'),
      imageAlt: 'A fresh burrata salad',
      headline: 'Plans that fit',
      caption: 'Set staff, menu and AI limits for each plan.',
      cardTitle: 'Plans',
      cardText: 'Limits apply per restaurant'
    }
  ]
}
