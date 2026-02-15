import { StorefrontHeader } from '@/components/storefront/storefront-header';
import { StorefrontFooter } from '@/components/storefront/storefront-footer';
import { CartProvider } from '@/components/providers/cart-provider';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import { getThemeConfig } from '@/lib/themes';
import type { Store, StoreTheme } from '@/types';

export default async function StorefrontLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;

  const store = await prisma.store.findUnique({
    where: { slug: storeSlug, isPublished: true },
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
      logo: true,
      primaryColor: true,
      fontFamily: true,
      customDomain: true,
      isPublished: true,
      createdAt: true,
      updatedAt: true,
      ownerId: true,
      theme: true,
      heroStyle: true,
      heroVideoUrl: true,
      heroImageUrl: true,
      heroTitle: true,
      heroSubtitle: true,
      layoutStyle: true,
      accentColor: true,
      secondaryColor: true,
      fontHeading: true,
      fontBody: true,
      borderRadius: true,
      cardStyle: true,
      showAnimations: true,
      customCss: true,
    },
  });

  if (!store) {
    notFound();
  }

  const storeData = store as unknown as Store;

  const themeConfig = getThemeConfig(store.theme);

  const storeTheme: StoreTheme = {
    primaryColor: store.primaryColor,
    fontFamily: store.fontFamily,
    theme: store.theme,
    heroStyle: store.heroStyle,
    heroVideoUrl: store.heroVideoUrl,
    heroImageUrl: store.heroImageUrl,
    heroTitle: store.heroTitle,
    heroSubtitle: store.heroSubtitle,
    layoutStyle: store.layoutStyle,
    accentColor: store.accentColor,
    secondaryColor: store.secondaryColor,
    fontHeading: store.fontHeading,
    fontBody: store.fontBody,
    borderRadius: store.borderRadius,
    cardStyle: store.cardStyle,
    showAnimations: store.showAnimations,
    customCss: store.customCss,
  };

  return (
    <ThemeProvider initialTheme={storeTheme}>
      <CartProvider>
        <div className={`min-h-screen flex flex-col ${themeConfig.bg}`}>
          <StorefrontHeader store={storeData} />
          <main className="flex-1">
            <div className="container mx-auto px-4 py-8">
              {children}
            </div>
          </main>
          <StorefrontFooter store={storeData} />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}
