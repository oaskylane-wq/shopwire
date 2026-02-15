'use client';

import React, { useState, useEffect, use } from 'react';
import { Save, Check, Palette, Loader2, Grid3X3, List, LayoutGrid, Columns3, Type, Sparkles, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { themes, fontOptions } from '@/lib/themes';
import { cn } from '@/lib/utils';

interface DesignState {
  theme: string;
  heroStyle: string;
  heroVideoUrl: string;
  heroImageUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  layoutStyle: string;
  accentColor: string;
  secondaryColor: string;
  fontHeading: string;
  fontBody: string;
  borderRadius: string;
  cardStyle: string;
  showAnimations: boolean;
  customCss: string;
}

const defaultDesign: DesignState = {
  theme: 'modern-dark',
  heroStyle: 'gradient',
  heroVideoUrl: '',
  heroImageUrl: '',
  heroTitle: '',
  heroSubtitle: '',
  layoutStyle: 'grid',
  accentColor: '#8b5cf6',
  secondaryColor: '#06b6d4',
  fontHeading: 'Inter',
  fontBody: 'Inter',
  borderRadius: 'rounded',
  cardStyle: 'glass',
  showAnimations: true,
  customCss: '',
};

const heroStyleOptions = [
  { value: 'gradient', label: 'Gradient' },
  { value: 'video', label: 'Video' },
  { value: 'image', label: 'Image' },
  { value: 'minimal', label: 'Minimal' },
];

const layoutOptions = [
  { value: 'grid', label: 'Grid', icon: Grid3X3 },
  { value: 'bento', label: 'Bento', icon: LayoutGrid },
  { value: 'list', label: 'List', icon: List },
  { value: 'masonry', label: 'Masonry', icon: Columns3 },
];

const borderRadiusOptions = [
  { value: 'sharp', label: 'Sharp', radius: '0px' },
  { value: 'rounded', label: 'Rounded', radius: '12px' },
  { value: 'pill', label: 'Pill', radius: '9999px' },
];

const cardStyleOptions = [
  { value: 'glass', label: 'Glass' },
  { value: 'solid', label: 'Solid' },
  { value: 'outline', label: 'Outline' },
  { value: 'floating', label: 'Floating' },
];

export default function StoreDesignPage({ params }: { params: Promise<{ storeId: string }> }) {
  const { storeId } = use(params);
  const [design, setDesign] = useState<DesignState>(defaultDesign);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState('');
  const [storeName, setStoreName] = useState('');

  useEffect(() => {
    async function loadStore() {
      try {
        const res = await fetch(`/api/stores/${storeId}`);
        const json = await res.json();
        const store = json.data ?? json;

        if (res.ok && store) {
          setStoreName(store.name || '');
          setDesign({
            theme: store.theme || 'modern-dark',
            heroStyle: store.heroStyle || 'gradient',
            heroVideoUrl: store.heroVideoUrl || '',
            heroImageUrl: store.heroImageUrl || '',
            heroTitle: store.heroTitle || '',
            heroSubtitle: store.heroSubtitle || '',
            layoutStyle: store.layoutStyle || 'grid',
            accentColor: store.accentColor || '#8b5cf6',
            secondaryColor: store.secondaryColor || '#06b6d4',
            fontHeading: store.fontHeading || 'Inter',
            fontBody: store.fontBody || 'Inter',
            borderRadius: store.borderRadius || 'rounded',
            cardStyle: store.cardStyle || 'glass',
            showAnimations: store.showAnimations ?? true,
            customCss: store.customCss || '',
          });
        } else {
          setError('Store not found');
        }
      } catch {
        setError('Failed to load store data');
      } finally {
        setIsLoading(false);
      }
    }
    loadStore();
  }, [storeId]);

  const updateDesign = <K extends keyof DesignState>(key: K, value: DesignState[K]) => {
    setDesign((prev) => ({ ...prev, [key]: value }));
    setSaveSuccess(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setError('');
    setSaveSuccess(false);

    try {
      // Clean up empty strings to null for optional URL fields
      const cleanedDesign = {
        ...design,
        heroVideoUrl: design.heroVideoUrl || null,
        heroImageUrl: design.heroImageUrl || null,
        heroTitle: design.heroTitle || null,
        heroSubtitle: design.heroSubtitle || null,
        customCss: design.customCss || null,
      };

      const res = await fetch(`/api/stores/${storeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cleanedDesign),
      });

      const json = await res.json();

      if (!res.ok) {
        setError(json.error || 'Failed to save design settings');
        return;
      }

      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const selectedTheme = themes[design.theme] || themes['modern-dark'];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-violet-500" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-fade-in max-w-6xl">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20">
            <Palette className="h-5 w-5 text-violet-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-zinc-100">Store Design</h1>
            <p className="text-sm text-zinc-500 mt-0.5">
              Customize the look and feel of {storeName || 'your store'}
            </p>
          </div>
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : saveSuccess ? (
            <>
              <Check className="h-4 w-4" />
              Saved
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Design
            </>
          )}
        </Button>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Success Banner */}
      {saveSuccess && (
        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
          <Check className="h-4 w-4" />
          Design settings saved successfully.
        </div>
      )}

      {/* =====================================================================
          SECTION 1: Theme Selector
          ===================================================================== */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-400" />
            Theme
          </CardTitle>
          <p className="text-sm text-zinc-500">
            Choose a base theme for your storefront. Each theme sets the overall mood and visual direction.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.values(themes).map((theme) => {
              const isActive = design.theme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => updateDesign('theme', theme.id)}
                  className={cn(
                    'group relative text-left rounded-xl border transition-all duration-200 overflow-hidden',
                    'hover:border-zinc-600 hover:bg-zinc-800/70',
                    isActive
                      ? 'border-violet-500 ring-2 ring-violet-500/30 bg-zinc-800/70'
                      : 'border-zinc-700/50 bg-zinc-800/30'
                  )}
                >
                  {/* Theme Preview Area */}
                  <div
                    className="relative h-24 w-full flex items-end justify-start p-3 gap-2"
                    style={{ backgroundColor: theme.previewBg }}
                  >
                    {/* Preview Card Element */}
                    <div
                      className="w-16 h-12 rounded-md"
                      style={{ backgroundColor: theme.previewCard }}
                    />
                    <div
                      className="w-12 h-12 rounded-md"
                      style={{ backgroundColor: theme.previewCard }}
                    />
                    {/* Accent Dot */}
                    <div
                      className="absolute top-3 right-3 w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.previewAccent }}
                    />
                  </div>

                  {/* Theme Info */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-zinc-100 text-sm">{theme.name}</h3>
                      {isActive && (
                        <div className="flex items-center justify-center w-5 h-5 rounded-full bg-violet-500">
                          <Check className="h-3 w-3 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                      {theme.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* =====================================================================
          SECTION 2: Theme Customizer
          ===================================================================== */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Palette className="h-5 w-5 text-violet-400" />
            Customization
          </CardTitle>
          <p className="text-sm text-zinc-500">
            Fine-tune your storefront appearance with these options.
          </p>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* ---------- Hero Style ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Hero Style</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Set the style for your store&apos;s hero section at the top of the page.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="heroStyle">Style</Label>
                <Select
                  value={design.heroStyle}
                  onValueChange={(val) => updateDesign('heroStyle', val)}
                >
                  <SelectTrigger id="heroStyle">
                    <SelectValue placeholder="Select hero style" />
                  </SelectTrigger>
                  <SelectContent>
                    {heroStyleOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {design.heroStyle === 'video' && (
                <div className="space-y-2">
                  <Label htmlFor="heroVideoUrl">Video URL</Label>
                  <Input
                    id="heroVideoUrl"
                    placeholder="https://example.com/video.mp4"
                    value={design.heroVideoUrl}
                    onChange={(e) => updateDesign('heroVideoUrl', e.target.value)}
                  />
                </div>
              )}

              {design.heroStyle === 'image' && (
                <div className="space-y-2">
                  <Label htmlFor="heroImageUrl">Image URL</Label>
                  <Input
                    id="heroImageUrl"
                    placeholder="https://example.com/hero.jpg"
                    value={design.heroImageUrl}
                    onChange={(e) => updateDesign('heroImageUrl', e.target.value)}
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="heroTitle">Hero Title</Label>
                <Input
                  id="heroTitle"
                  placeholder="Welcome to our store"
                  value={design.heroTitle}
                  onChange={(e) => updateDesign('heroTitle', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                <Input
                  id="heroSubtitle"
                  placeholder="Discover amazing products"
                  value={design.heroSubtitle}
                  onChange={(e) => updateDesign('heroSubtitle', e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Product Layout ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Product Layout</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Choose how products are displayed on your storefront.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {layoutOptions.map((opt) => {
                const isActive = design.layoutStyle === opt.value;
                const IconComp = opt.icon;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateDesign('layoutStyle', opt.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200',
                      'hover:border-zinc-600 hover:bg-zinc-800/70',
                      isActive
                        ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30'
                        : 'border-zinc-700/50 bg-zinc-800/30'
                    )}
                  >
                    <IconComp
                      className={cn(
                        'h-6 w-6',
                        isActive ? 'text-violet-400' : 'text-zinc-500'
                      )}
                    />
                    <span
                      className={cn(
                        'text-xs font-medium',
                        isActive ? 'text-violet-300' : 'text-zinc-400'
                      )}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Colors ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Colors</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Set the accent and secondary colors used throughout your store.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Accent Color */}
              <div className="space-y-2">
                <Label htmlFor="accentColor">Accent Color</Label>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input
                      type="color"
                      id="accentColor"
                      value={design.accentColor}
                      onChange={(e) => updateDesign('accentColor', e.target.value)}
                      className="h-10 w-14 rounded-lg cursor-pointer border border-zinc-700 bg-zinc-900 p-1"
                    />
                  </div>
                  <Input
                    value={design.accentColor}
                    onChange={(e) => updateDesign('accentColor', e.target.value)}
                    className="flex-1 font-mono text-xs"
                    placeholder="#8b5cf6"
                  />
                </div>
              </div>

              {/* Secondary Color */}
              <div className="space-y-2">
                <Label htmlFor="secondaryColor">Secondary Color</Label>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <input
                      type="color"
                      id="secondaryColor"
                      value={design.secondaryColor}
                      onChange={(e) => updateDesign('secondaryColor', e.target.value)}
                      className="h-10 w-14 rounded-lg cursor-pointer border border-zinc-700 bg-zinc-900 p-1"
                    />
                  </div>
                  <Input
                    value={design.secondaryColor}
                    onChange={(e) => updateDesign('secondaryColor', e.target.value)}
                    className="flex-1 font-mono text-xs"
                    placeholder="#06b6d4"
                  />
                </div>
              </div>
            </div>

            {/* Color Swatches Preview */}
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-zinc-500">Preview:</span>
              <div
                className="w-8 h-8 rounded-lg border border-zinc-700"
                style={{ backgroundColor: design.accentColor }}
                title="Accent"
              />
              <div
                className="w-8 h-8 rounded-lg border border-zinc-700"
                style={{ backgroundColor: design.secondaryColor }}
                title="Secondary"
              />
              <div
                className="w-8 h-8 rounded-lg border border-zinc-700"
                style={{
                  background: `linear-gradient(135deg, ${design.accentColor}, ${design.secondaryColor})`,
                }}
                title="Gradient"
              />
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Typography ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold flex items-center gap-2">
                <Type className="h-4 w-4 text-violet-400" />
                Typography
              </Label>
              <p className="text-xs text-zinc-500 mt-1">
                Select fonts for headings and body text.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fontHeading">Heading Font</Label>
                <Select
                  value={design.fontHeading}
                  onValueChange={(val) => updateDesign('fontHeading', val)}
                >
                  <SelectTrigger id="fontHeading">
                    <SelectValue placeholder="Select heading font" />
                  </SelectTrigger>
                  <SelectContent>
                    {fontOptions.heading.map((font) => (
                      <SelectItem key={font} value={font}>
                        {font}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fontBody">Body Font</Label>
                <Select
                  value={design.fontBody}
                  onValueChange={(val) => updateDesign('fontBody', val)}
                >
                  <SelectTrigger id="fontBody">
                    <SelectValue placeholder="Select body font" />
                  </SelectTrigger>
                  <SelectContent>
                    {fontOptions.body.map((font) => (
                      <SelectItem key={font} value={font}>
                        {font}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Typography Preview */}
            <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-700/30">
              <p
                className="text-lg font-bold text-zinc-100"
                style={{ fontFamily: design.fontHeading }}
              >
                Heading Preview
              </p>
              <p
                className="text-sm text-zinc-400 mt-1"
                style={{ fontFamily: design.fontBody }}
              >
                This is how your body text will look with {design.fontBody}. Clean, readable, and professional.
              </p>
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Border Radius ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Border Radius</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Control the roundness of cards, buttons, and inputs.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {borderRadiusOptions.map((opt) => {
                const isActive = design.borderRadius === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateDesign('borderRadius', opt.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 px-5 py-3 rounded-xl border transition-all duration-200',
                      'hover:border-zinc-600 hover:bg-zinc-800/70',
                      isActive
                        ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30'
                        : 'border-zinc-700/50 bg-zinc-800/30'
                    )}
                  >
                    <div
                      className="w-10 h-10 border-2 border-zinc-400"
                      style={{ borderRadius: opt.radius }}
                    />
                    <span
                      className={cn(
                        'text-xs font-medium',
                        isActive ? 'text-violet-300' : 'text-zinc-400'
                      )}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Card Style ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Card Style</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Choose the visual style for product cards and content containers.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {cardStyleOptions.map((opt) => {
                const isActive = design.cardStyle === opt.value;

                const getCardPreviewStyle = (): React.CSSProperties => {
                  switch (opt.value) {
                    case 'glass':
                      return {
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                      };
                    case 'solid':
                      return {
                        background: '#27272a',
                        border: '1px solid #3f3f46',
                      };
                    case 'outline':
                      return {
                        background: 'transparent',
                        border: '2px solid #52525b',
                      };
                    case 'floating':
                      return {
                        background: '#27272a',
                        border: '1px solid #3f3f46',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                      };
                    default:
                      return {};
                  }
                };

                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateDesign('cardStyle', opt.value)}
                    className={cn(
                      'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200',
                      'hover:border-zinc-600 hover:bg-zinc-800/70',
                      isActive
                        ? 'border-violet-500 bg-violet-500/10 ring-1 ring-violet-500/30'
                        : 'border-zinc-700/50 bg-zinc-800/30'
                    )}
                  >
                    <div
                      className="w-14 h-10 rounded-lg"
                      style={getCardPreviewStyle()}
                    />
                    <span
                      className={cn(
                        'text-xs font-medium',
                        isActive ? 'text-violet-300' : 'text-zinc-400'
                      )}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Animations Toggle ---------- */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-zinc-200 font-semibold">Animations</Label>
                <p className="text-xs text-zinc-500 mt-1">
                  Enable or disable page transitions and hover animations on the storefront.
                </p>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                role="switch"
                aria-checked={design.showAnimations}
                onClick={() => updateDesign('showAnimations', !design.showAnimations)}
                className={cn(
                  'relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50',
                  design.showAnimations ? 'bg-violet-500' : 'bg-zinc-700'
                )}
              >
                <span
                  className={cn(
                    'inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200',
                    design.showAnimations ? 'translate-x-6' : 'translate-x-1'
                  )}
                />
              </button>
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-zinc-700/50" />

          {/* ---------- Custom CSS ---------- */}
          <div className="space-y-4">
            <div>
              <Label className="text-zinc-200 font-semibold">Custom CSS</Label>
              <p className="text-xs text-zinc-500 mt-1">
                Add your own CSS rules for advanced customization. These styles will be injected into your storefront.
              </p>
            </div>
            <Textarea
              value={design.customCss}
              onChange={(e) => updateDesign('customCss', e.target.value)}
              placeholder={`/* Example: */\n.product-card {\n  box-shadow: 0 4px 20px rgba(0,0,0,0.3);\n}`}
              rows={6}
              className="font-mono text-xs"
            />
          </div>
        </CardContent>
      </Card>

      {/* =====================================================================
          SECTION 3: Live Preview
          ===================================================================== */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Eye className="h-5 w-5 text-violet-400" />
            Live Preview
          </CardTitle>
          <p className="text-sm text-zinc-500">
            A mini mockup showing how your storefront will look with the current settings.
          </p>
        </CardHeader>
        <CardContent>
          <div
            className="rounded-xl overflow-hidden border border-zinc-700/50"
            style={{
              backgroundColor: selectedTheme.previewBg,
              fontFamily: design.fontBody,
            }}
          >
            {/* Preview Hero */}
            <div
              className="relative px-6 py-10 flex flex-col items-center justify-center text-center"
              style={{
                background:
                  design.heroStyle === 'gradient'
                    ? `linear-gradient(135deg, ${design.accentColor}22, ${design.secondaryColor}22)`
                    : design.heroStyle === 'image' && design.heroImageUrl
                      ? `url(${design.heroImageUrl}) center/cover no-repeat`
                      : design.heroStyle === 'minimal'
                        ? selectedTheme.previewBg
                        : `linear-gradient(135deg, ${design.accentColor}15, ${design.secondaryColor}15)`,
              }}
            >
              {design.heroStyle === 'video' && design.heroVideoUrl && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="w-10 h-10 rounded-full border-2 border-white/50 flex items-center justify-center">
                    <div className="w-0 h-0 border-l-[8px] border-l-white/70 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent ml-1" />
                  </div>
                </div>
              )}
              <h2
                className="text-xl font-bold relative z-10"
                style={{
                  color: selectedTheme.previewBg === '#09090b' || selectedTheme.previewBg === '#1a0533'
                    ? '#fafafa'
                    : '#18181b',
                  fontFamily: design.fontHeading,
                }}
              >
                {design.heroTitle || 'Welcome to Our Store'}
              </h2>
              <p
                className="text-sm mt-2 relative z-10"
                style={{
                  color: selectedTheme.previewBg === '#09090b' || selectedTheme.previewBg === '#1a0533'
                    ? '#a1a1aa'
                    : '#52525b',
                  fontFamily: design.fontBody,
                }}
              >
                {design.heroSubtitle || 'Discover our curated collection of products'}
              </p>
              <button
                className="mt-4 px-5 py-2 text-xs font-medium text-white relative z-10 transition-transform hover:scale-105"
                style={{
                  backgroundColor: design.accentColor,
                  borderRadius:
                    design.borderRadius === 'sharp'
                      ? '0px'
                      : design.borderRadius === 'pill'
                        ? '9999px'
                        : '8px',
                }}
              >
                Shop Now
              </button>
            </div>

            {/* Preview Product Grid */}
            <div className="p-6">
              <p
                className="text-sm font-semibold mb-4"
                style={{
                  color: selectedTheme.previewBg === '#09090b' || selectedTheme.previewBg === '#1a0533'
                    ? '#fafafa'
                    : '#18181b',
                  fontFamily: design.fontHeading,
                }}
              >
                Featured Products
              </p>
              <div
                className={cn(
                  'gap-3',
                  design.layoutStyle === 'list'
                    ? 'flex flex-col'
                    : design.layoutStyle === 'bento'
                      ? 'grid grid-cols-3'
                      : design.layoutStyle === 'masonry'
                        ? 'columns-3 gap-3 space-y-3'
                        : 'grid grid-cols-3'
                )}
              >
                {[
                  { name: 'Product One', price: '$29.99', height: design.layoutStyle === 'bento' ? '120px' : design.layoutStyle === 'masonry' ? '100px' : '90px' },
                  { name: 'Product Two', price: '$49.99', height: design.layoutStyle === 'bento' ? '140px' : design.layoutStyle === 'masonry' ? '130px' : '90px' },
                  { name: 'Product Three', price: '$19.99', height: design.layoutStyle === 'bento' ? '120px' : design.layoutStyle === 'masonry' ? '80px' : '90px' },
                ].map((product) => {
                  const getBorderRadius = () => {
                    switch (design.borderRadius) {
                      case 'sharp': return '0px';
                      case 'pill': return '24px';
                      default: return '12px';
                    }
                  };

                  const getPreviewCardStyle = (): React.CSSProperties => {
                    const base: React.CSSProperties = {
                      borderRadius: getBorderRadius(),
                    };
                    switch (design.cardStyle) {
                      case 'glass':
                        return {
                          ...base,
                          background: 'rgba(255, 255, 255, 0.06)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                        };
                      case 'solid':
                        return {
                          ...base,
                          backgroundColor: selectedTheme.previewCard,
                          border: `1px solid ${selectedTheme.previewBg === '#09090b' ? '#3f3f46' : '#e4e4e7'}`,
                        };
                      case 'outline':
                        return {
                          ...base,
                          background: 'transparent',
                          border: `2px solid ${selectedTheme.previewBg === '#09090b' ? '#52525b' : '#d4d4d8'}`,
                        };
                      case 'floating':
                        return {
                          ...base,
                          backgroundColor: selectedTheme.previewCard,
                          border: `1px solid ${selectedTheme.previewBg === '#09090b' ? '#3f3f46' : '#e4e4e7'}`,
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)',
                        };
                      default:
                        return {
                          ...base,
                          backgroundColor: selectedTheme.previewCard,
                        };
                    }
                  };

                  return (
                    <div
                      key={product.name}
                      className={cn(
                        'overflow-hidden',
                        design.layoutStyle === 'list' && 'flex items-center gap-3',
                        design.layoutStyle === 'masonry' && 'break-inside-avoid'
                      )}
                      style={getPreviewCardStyle()}
                    >
                      {/* Product Image Placeholder */}
                      <div
                        className={cn(
                          design.layoutStyle === 'list' ? 'w-16 h-16 flex-shrink-0' : 'w-full'
                        )}
                        style={{
                          height: design.layoutStyle === 'list' ? '64px' : product.height,
                          backgroundColor: `${design.secondaryColor}15`,
                          borderRadius:
                            design.layoutStyle === 'list'
                              ? getBorderRadius()
                              : `${getBorderRadius()} ${getBorderRadius()} 0 0`,
                        }}
                      />
                      {/* Product Info */}
                      <div className="p-2">
                        <p
                          className="text-xs font-medium"
                          style={{
                            color:
                              selectedTheme.previewBg === '#09090b' || selectedTheme.previewBg === '#1a0533'
                                ? '#e4e4e7'
                                : '#27272a',
                            fontFamily: design.fontBody,
                          }}
                        >
                          {product.name}
                        </p>
                        <p
                          className="text-xs font-semibold mt-0.5"
                          style={{ color: design.accentColor }}
                        >
                          {product.price}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* =====================================================================
          Bottom Save Button
          ===================================================================== */}
      <div className="flex items-center justify-between pt-2 pb-8">
        <p className="text-xs text-zinc-500">
          Changes are not saved automatically. Click save to apply your design.
        </p>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2">
          {isSaving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : saveSuccess ? (
            <>
              <Check className="h-4 w-4" />
              Saved
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Design
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
