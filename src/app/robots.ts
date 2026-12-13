import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://torquecare.in').replace(/\/$/, '');

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/service_partner/login',
          '/service_partner/profile-creation',
          '/service_partner/dashboard',
          '/service_partner/operations',
          '/service_partner/complaints',
          '/service_partner/customers',
          '/service_partner/washers',
          '/service_partner/societies',
          '/service_partner/analytics',
          '/service_partner/settings',
          '/owner/',
          '/washer/',
          '/api/',
          '/auth/verify',
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
